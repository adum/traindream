import * as THREE from 'three';
import { G } from './env.js';
import { PREC, NOISE } from './glsl.js';
import { raw } from './materials.js';
import { clamp } from '../lib/math.js';

const FSV = `${PREC} in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
const OUT = `layout(location=0) out highp vec4 oCol; in vec2 vUv;`;
const _m = new THREE.Matrix4(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _c = new THREE.Vector3();

export class Engine {
  constructor(canvas, q) {
    this.q = q;
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!q.keep });
    this.brewing = 0; r.autoClear = false; r.info.autoReset = false; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = false; r.sortObjects = true; r.debug.checkShaderErrors = !!q.keep;
    this.far = new THREE.Scene(); this.near = new THREE.Scene(); this.far.matrixWorldAutoUpdate = this.near.matrixWorldAutoUpdate = false;
    this.cam = new THREE.PerspectiveCamera(50, 1, 0.4, 5200); this.cam.matrixAutoUpdate = false; this.cam.layers.enable(2); this.cam.layers.enable(3); this.camFar = this.cam.clone(); this.camFar.near = 40; this.camFar.far = 90000;
    this.fs = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), null); this.fs.frustumCulled = false;
    this.fsScene = new THREE.Scene(); this.fsScene.add(this.fs); this.fsCam = new THREE.Camera();
    // shadows: a tight map around the train and a wide one for the countryside
    const sm = n => { const t = new THREE.WebGLRenderTarget(n, n, { depthBuffer: true, generateMipmaps: false }); const d = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; t.depthTexture = d; return t; };
    this.shA = sm(q.shadow); this.shB = sm(q.shadow); G.uShA.value = this.shA.depthTexture; G.uShB.value = this.shB.depthTexture; G.uShP.value.w = 1 / q.shadow;
    this.scA = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 900); this.scB = this.scA.clone(); this.scA.layers.set(1); this.scB.layers.set(1);
    this.post = { exposure: { value: 1 }, bloom: { value: .13 }, vig: { value: .28 }, warp: { value: 0 }, sat: { value: 1.06 }, con: { value: 1.02 }, lift: { value: new THREE.Vector3() }, gain: { value: new THREE.Vector3(1, 1, 1) }, flash: { value: 0 }, flashC: { value: new THREE.Vector3(1, .86, .66) }, rays: { value: 0 }, sun: { value: new THREE.Vector3(.5, .5, 0) }, center: { value: new THREE.Vector2(.5, .5) }, fade: { value: 0 }, iris: { value: 9 }, irisC: { value: new THREE.Vector2(.5, .5) }, grain: { value: .014 }, wet: { value: 0 }, pix: { value: 1 }, inks: { value: 32 }, lines: { value: 0 }, board: { value: null }, boardOn: { value: 0 } };
    this.gpuMs = 0; const gl = r.getContext(); this.tq = gl.getExtension('EXT_disjoint_timer_query_webgl2'); this.buildPost(); this.size(300, 300, 1);
  }
  mat(fs, u) { return raw({ uniforms: u, vertexShader: FSV, fragmentShader: PREC + OUT + fs, depthTest: false, depthWrite: false }); }
  buildPost() {
    const p = this.post;
    this.mDown = this.mat(`uniform sampler2D uT; uniform vec2 uPxl; uniform float uFirst;
      vec3 s(vec2 o){ vec3 c=texture(uT,vUv+o*uPxl).rgb; if(uFirst>.5){ c=min(max(c,0.),vec3(40.)); float l=max(c.r,max(c.g,c.b)); c*=1./(1.+l*.06); } return c; }
      void main(){ vec3 a=s(vec2(-2,2)),b=s(vec2(0,2)),c=s(vec2(2,2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,-2)),h=s(vec2(0,-2)),i=s(vec2(2,-2)),j=s(vec2(-1,1)),k=s(vec2(1,1)),l=s(vec2(-1,-1)),m=s(vec2(1,-1));
      oCol=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }`, { uT: { value: null }, uPxl: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
    this.mUp = this.mat(`uniform sampler2D uT; uniform vec2 uPxl; uniform float uK;
      void main(){ vec2 p=uPxl; vec3 c=texture(uT,vUv).rgb*4.; c+=(texture(uT,vUv+vec2(p.x,0)).rgb+texture(uT,vUv-vec2(p.x,0)).rgb+texture(uT,vUv+vec2(0,p.y)).rgb+texture(uT,vUv-vec2(0,p.y)).rgb)*2.;
      c+=texture(uT,vUv+p).rgb+texture(uT,vUv-p).rgb+texture(uT,vUv+vec2(p.x,-p.y)).rgb+texture(uT,vUv+vec2(-p.x,p.y)).rgb; oCol=vec4(c/16.*uK,1.); }`, { uT: { value: null }, uPxl: { value: new THREE.Vector2() }, uK: { value: 1 } });
    this.mUp.blending = THREE.CustomBlending; this.mUp.blendSrc = THREE.OneFactor; this.mUp.blendDst = THREE.OneFactor; this.mUp.blendEquation = THREE.AddEquation; this.mUp.transparent = true;
    this.mRays = this.mat(`uniform sampler2D uT; uniform vec3 uSun; uniform float uAsp;
      float hh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){ vec2 d=(uSun.xy-vUv); float len=length(d*vec2(uAsp,1.)); d*=min(1.,.75/max(len,.001)); vec3 c=vec3(0.); float w=1.,t=0.,j=hh(gl_FragCoord.xy);
      for(int i=0;i<18;i++){ vec2 u=vUv+d*((float(i)+j)/18.); vec3 s=texture(uT,clamp(u,.002,.998)).rgb; float l=dot(s,vec3(.3,.5,.2)); c+=s*smoothstep(.7,2.6,l)*w; t+=w; w*=.94; }
      oCol=vec4(c/t*exp(-len*1.9),1.); }`, { uT: { value: null }, uSun: p.sun, uAsp: { value: 1 } });
    this.mFinal = this.mat(`${NOISE}
      uniform sampler2D uHdr,uBl,uRy; uniform float uBlN,exposure,bloom,vig,warp,sat_,con,flash,rays,fade,grain,uAsp,wet; uniform vec3 lift,gain,flashC; uniform vec2 center,irisC; uniform float iris;
      // A picture made of blocks, for worlds that never had more: pix is how many real pixels wide a block is, inks how many shades there are of
      // each colour, lines how dark the gaps are between rows; and the score, one dot to a block (see board.js)
      uniform float pix,inks,lines,boardOn; uniform vec2 uRes; uniform sampler2D board;
      float weave(vec2 p){ ivec2 q=ivec2(p)&3; int x=q.x^q.y, y=q.y; return (float(((x&1)<<3)|((y&1)<<2)|(x&2)|(y>>1))+.5)/16.; }
      vec3 tone(vec3 c){ // filmic curve with a soft shoulder; keeps strong colours from going white too early
        const mat3 A=mat3(.61319,.07021,.02062,.33951,.91634,.10957,.04737,.01345,.86961), B=mat3(1.70505,-.13026,-.02400,-.62179,1.14080,-.12897,-.08326,-.01055,1.15297);
        c=A*c; vec3 a=c*(2.51*c+.03), b=c*(2.43*c+.59)+.14; c=clamp(a/b,0.,1.); return clamp(B*c,0.,1.); }
      void main(){
        vec2 at=vUv, dot_=gl_FragCoord.xy; bool blocks=pix>1.5; if(blocks){ dot_=floor(gl_FragCoord.xy/pix); at=(dot_+.5)*pix/uRes; } vec2 uv=at;
        if(wet>.001){ vec2 q=uv*vec2(uAsp,1.); vec4 n=texture(uNoise,vec3(q*1.4,uTime*.16)); uv+=(n.xy-.5)*.010*wet; }
        vec3 h; vec2 d=uv-center;
        if(warp>.002){ h=vec3(0.); float j=h21(dot_)*.125; float r=dot(d,d);
          for(int i=0;i<12;i++){ float k=(float(i)+j*8.)/12.*warp*.075*smoothstep(.02,.40,r); vec2 u=uv-d*k; h+=vec3(texture(uHdr,u-d*warp*.004*r).r,texture(uHdr,u).g,texture(uHdr,u+d*warp*.004*r).b); } h/=12.;
        } else if(blocks){ // everything a block covers, evenly, so that what glides past goes on gliding
          h=vec3(0.); float n=clamp(floor(pix*.5+.5),1.,4.), w=0.; for(float y=0.;y<n;y++) for(float x=0.;x<n;x++){ vec3 t=min(max(texture(uHdr,uv+((vec2(x,y)+.5)/n-.5)*pix/uRes).rgb,0.),vec3(60.)); float k=1./(1.+.5*max(t.r,max(t.g,t.b))); h+=t*k; w+=k; } h/=w;
        } else h=texture(uHdr,uv).rgb;
        h=min(max(h,0.),vec3(60.));
        h=mix(h,texture(uBl,uv).rgb*uBlN,bloom)+texture(uRy,uv).rgb*rays;
        h*=exposure; h+=flash*flashC;
        // the corners are darkened as light, before the film curve, so pale skies deepen instead of turning grey
        vec2 vq=(at-.5)*vec2(min(uAsp,1.7),1.); float ve=vig*smoothstep(.25,1.05,length(vq)*1.12); h*=mix(vec3(1.),vec3(.86,.98,1.10),ve*.5); h*=1.-ve*.9;
        vec3 c=tone(h);
        c=pow(c,vec3(1./2.2));
        float l=dot(c,vec3(.25,.62,.13)); c=mix(vec3(l),c,sat_); c=(c-.5)*con+.5; c=c*gain+lift*(1.-c);
        if(blocks){
          c=floor(clamp(c,0.,1.)*inks+.5+(weave(dot_)-.5)*.42)/inks;
          if(boardOn>.5){ vec2 R=floor(uRes/pix), q=dot_-R+vec2(60.,56.), m=floor((dot_-floor(R*vec2(.5,.66)))*.5)+vec2(60.,6.); vec4 t=vec4(0.);
            if(q.x>=0.&&q.y>=0.&&q.x<56.&&q.y<52.) t=texelFetch(board,ivec2(q)+ivec2(0,12),0); else if(m.x>=0.&&m.y>=0.&&m.x<120.&&m.y<12.) t=texelFetch(board,ivec2(m),0); c=mix(c,t.rgb,t.a); }
          c*=1.-lines*step(pix-1.,mod(gl_FragCoord.y,pix));
        } else { float n=h21(gl_FragCoord.xy+fract(uTime*7.13)*311.); c+=(n-.5)*(grain+1./255.); }
        const vec3 NIGHT=vec3(.043,.071,.188), GOLD=vec3(.941,.706,.298);
        if(iris<8.){ // one of the line's own hoops, closing on the train and opening on another world
          float q=length((vUv-irisC)*vec2(uAsp,1.)), e=q-iris, a=fwidth(q)+1e-5, on=smoothstep(0.,.14,iris), w=.020*on, x=clamp(e/max(w,1e-4),0.,1.);
          vec3 enamel=vec3(.965,.930,.865)*(.70+.30*sin(x*3.1416)), o=NIGHT+GOLD*on*.40*exp(-max(e-w,0.)*9.);
          o=mix(enamel,o,smoothstep(w-a,w+a,e)); o=mix(o,vec3(1.,.86,.55),on*(1.-smoothstep(w*.30-a,w*.30+a,e)));
          c=mix(o,c+GOLD*on*.45*exp(min(e,0.)*20.),(1.-smoothstep(-a,a,e))*step(1e-4,iris)); }
        oCol=vec4(mix(c,NIGHT,fade),1.); }`, { uHdr: { value: null }, uBl: { value: null }, uRy: { value: null }, uBlN: { value: 1 / 7 }, exposure: p.exposure, bloom: p.bloom, vig: p.vig, warp: p.warp, sat_: p.sat, con: p.con, lift: p.lift, gain: p.gain, flash: p.flash, flashC: p.flashC, rays: p.rays, fade: p.fade, iris: p.iris, irisC: p.irisC, grain: p.grain, wet: p.wet, pix: p.pix, inks: p.inks, lines: p.lines, board: p.board, boardOn: p.boardOn, uRes: G.uRes, center: p.center, uAsp: { value: 1 }, uTime: G.uTime, uNoise: G.uNoise });
  }
  size(w, h, pr) {
    this.r.setPixelRatio(pr); this.r.setSize(w, h, false); const W = Math.max(2, Math.round(w * pr)), H = Math.max(2, Math.round(h * pr)); this.W = W; this.H = H; this.asp = w / h;
    G.uRes.value.set(W, H);
    this.hdr?.dispose(); this.hdr = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: this.q.msaa, depthBuffer: true, stencilBuffer: false, generateMipmaps: false, resolveDepthBuffer: false });
    this.bl?.forEach(t => t.dispose()); this.bl = []; let a = W, b = H; for (let i = 0; i < this.q.bloomLevels; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.bl.push(new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false })); if (Math.min(a, b) < 12) break; }
    this.ry?.dispose(); this.ry = new THREE.WebGLRenderTarget(Math.max(2, W >> 2), Math.max(2, H >> 2), { type: THREE.HalfFloatType, depthBuffer: false });
    if (this.mir) { this.mir.dispose(); this.mir = null; }
    this.mFinal.uniforms.uAsp.value = this.mRays.uniforms.uAsp.value = W / H;
  }
  mirror() { return this.mir ||= new THREE.WebGLRenderTarget(this.W >> 1, this.H >> 1, { type: THREE.HalfFloatType, depthBuffer: true, samples: 0, generateMipmaps: false }); }
  // Draw what still water would show. The view is reflected in the plane through `p`
  // with normal `n` (both relative to the camera) and flipped left to right, so
  // triangle winding stays as authored; the water shader undoes the flip.
  reflect(p, n, sky) {
    const t = this.mirror(), r = this.r, d = p.dot(n), R = new THREE.Matrix4().set(1 - 2 * n.x * n.x, -2 * n.x * n.y, -2 * n.x * n.z, 2 * d * n.x, -2 * n.y * n.x, 1 - 2 * n.y * n.y, -2 * n.y * n.z, 2 * d * n.y, -2 * n.z * n.x, -2 * n.z * n.y, 1 - 2 * n.z * n.z, 2 * d * n.z, 0, 0, 0, 1), F = new THREE.Matrix4().makeScale(-1, 1, 1);
    const set = (src, key, clip) => { const c = this[key] ||= new THREE.PerspectiveCamera(); c.matrixWorldAutoUpdate = c.matrixAutoUpdate = false; c.matrixWorldInverse.copy(src.matrixWorldInverse).multiply(R); c.matrixWorld.copy(c.matrixWorldInverse).invert(); c.projectionMatrix.copy(src.projectionMatrix);
      if (clip) { const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(n, p).applyMatrix4(c.matrixWorldInverse), v = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), e = c.projectionMatrix.elements, q = new THREE.Vector4((Math.sign(v.x) + e[8]) / e[0], (Math.sign(v.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); v.multiplyScalar(2 / v.dot(q)); e[2] = v.x; e[6] = v.y; e[10] = v.z + 1 - .003; e[14] = v.w; }
      c.projectionMatrix.premultiply(F); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); return c; };
    const cn = set(this.cam, 'camM', true), cf = set(this.camFar, 'camMF', false), keep = sky.value.clone(), Rl = R.clone().setPosition(0, 0, 0); sky.value.premultiply(Rl).multiply(F);
    r.setRenderTarget(t); r.setClearColor(0, 1); r.clear(true, true, false); r.render(this.far, cf); r.clearDepth(); r.render(this.near, cn); sky.value.copy(keep); return t;
  }
  // Shaders must be ready before anything is drawn with them, and making them is heavy work. A whole world's worth at once would take the
  // processor away from the ride, so while anybody is watching only two are being made at any time. `rush` says when nobody is, `gone` when they are no longer wanted
  async brew(list, cam, scene, rush, gone) {
    const nap = () => new Promise(k => setTimeout(k, 8)), work = async () => {
      while (list.length && !gone()) {
        const all = rush(); if (this.brewing > 1 && !all) { await nap(); continue; }
        this.brewing++; try { await Promise.all(list.splice(0, all ? list.length : 1).map(o => this.r.compileAsync(o, cam, scene))); } finally { this.brewing--; } if (!all) await nap();
      }
    }; await Promise.all([work(), work()]);
  }
  warm() { const g = new THREE.Scene(); for (const m of [this.mDown, this.mUp, this.mRays, this.mFinal]) g.add(new THREE.Mesh(this.fs.geometry, m)); return this.r.compileAsync(g, this.fsCam); }
  pass(m, t, clear) { this.fs.material = m; this.r.setRenderTarget(t); this.r.render(this.fsScene, this.fsCam); }
  // Position a shadow camera around `c` (universe coordinates) and snap it to whole texels
  fit(sc, c, cam, dir, ext, depth, mat) {
    const z = dir, ref = Math.abs(z.y) < .95 ? _x.set(0, 1, 0) : _x.set(1, 0, 0); const X = new THREE.Vector3().crossVectors(ref, z).normalize(), Y = _y.crossVectors(z, X).normalize(), tx = ext * 2 / this.q.shadow;
    const a = c.dot(X), b = c.dot(Y); _c.copy(c).addScaledVector(X, Math.round(a / tx) * tx - a).addScaledVector(Y, Math.round(b / tx) * tx - b).sub(cam).addScaledVector(z, depth);
    sc.left = sc.bottom = -ext; sc.right = sc.top = ext; sc.near = 1; sc.far = depth * 2; sc.updateProjectionMatrix();
    const m = new THREE.Matrix4().makeBasis(X, Y, z).setPosition(_c); sc.matrixAutoUpdate = false; sc.matrix.copy(m); sc.matrixWorld.copy(m); sc.matrixWorldInverse.copy(m).invert(); sc.matrixWorldAutoUpdate = false;
    mat.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(sc.projectionMatrix).multiply(sc.matrixWorldInverse);
    return tx;
  }
  // One GPU timer in flight at a time; the result arrives a few frames later
  clock(start) {
    const x = this.tq, gl = this.r.getContext(); if (!x) return;
    if (start) { if (this.query) { if (!gl.getQueryParameter(this.query, gl.QUERY_RESULT_AVAILABLE)) return; if (!gl.getParameter(x.GPU_DISJOINT_EXT)) { const ms = gl.getQueryParameter(this.query, gl.QUERY_RESULT) / 1e6; if (ms > this.gpuMs * 3 + 2 && this.gpuMs && !this.odd) this.odd = true; else { this.odd = false; this.gpuMs = this.gpuMs ? this.gpuMs + (Math.min(ms, 120) - this.gpuMs) * .12 : ms; } } gl.deleteQuery(this.query); this.query = null; } this.query = gl.createQuery(); gl.beginQuery(x.TIME_ELAPSED_EXT, this.query); this.timing = true; }
    else if (this.timing) { gl.endQuery(x.TIME_ELAPSED_EXT); this.timing = false; }
  }
  shadows(on, center, wide, camPos, dir, fresh) {
    const r = this.r; G.uShP.value.z = on ? 1 : 0; if (!on) return;
    G.uShP.value.x = this.fit(this.scA, center, camPos, dir, this.q.extA, 260, G.uShMA.value);
    // smaller machines redraw the wide map every other frame and slide the old one along in between, unless a moving shadow that lags would show
    const keep = this.q.alt && !fresh && this.widePos && (this.tick = !this.tick) && camPos.distanceToSquared(this.widePos) < 400; if (keep) { G.uShMB.value.copy(this.wideM).multiply(_m.makeTranslation(camPos.x - this.widePos.x, camPos.y - this.widePos.y, camPos.z - this.widePos.z)); } else { G.uShP.value.y = this.fit(this.scB, wide, camPos, dir, this.q.extB, 520, G.uShMB.value); (this.wideM ||= new THREE.Matrix4()).copy(G.uShMB.value); (this.widePos ||= new THREE.Vector3()).copy(camPos); }
    G.uShA.value = null; G.uShB.value = null;
    r.setRenderTarget(this.shA); r.clear(true, true, false); r.render(this.near, this.scA);
    if (!keep) { r.setRenderTarget(this.shB); r.clear(true, true, false); r.render(this.near, this.scB); }
    G.uShA.value = this.shA.depthTexture; G.uShB.value = this.shB.depthTexture;
  }
  render() {
    const r = this.r; r.setRenderTarget(this.hdr); r.setClearColor(0, 1); r.clear(true, true, false);
    r.render(this.far, this.camFar); r.clearDepth(); r.render(this.near, this.cam);
    this.finish();
  }
  finish() {
    const D = this.mDown.uniforms, U = this.mUp.uniforms, b = this.bl; let src = this.hdr;
    for (let i = 0; i < b.length; i++) { D.uT.value = src.texture; D.uPxl.value.set(1 / src.width, 1 / src.height); D.uFirst.value = i ? 0 : 1; this.pass(this.mDown, b[i]); src = b[i]; }
    if (this.post.rays.value > .001) { this.mRays.uniforms.uT.value = b[Math.min(1, b.length - 1)].texture; this.pass(this.mRays, this.ry); }
    for (let i = b.length - 1; i > 0; i--) { U.uT.value = b[i].texture; U.uPxl.value.set(1 / b[i].width, 1 / b[i].height); U.uK.value = 1; this.pass(this.mUp, b[i - 1]); }
    const F = this.mFinal.uniforms; F.uBlN.value = 1 / b.length; F.uHdr.value = this.hdr.texture; F.uBl.value = b[0].texture; F.uRy.value = this.ry.texture;
    this.pass(this.mFinal, null);
  }
}
