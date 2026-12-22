import * as THREE from 'three';
import { PREC, NOISE, AIR, SHADOW, LIGHT, PATH } from '../gfx/glsl.js';
import { raw, VS_HEAD, OUT, shared, LIT } from '../gfx/materials.js';
import { G } from '../gfx/env.js';

// The airtight capsule. Two leaves of curved glass slide up out of the sills on either side of the
// train, like the shutter of a roll-top desk, and meet along the roof, front to back. Both ends are
// rounded; the banking engine takes hold of the back one. The sill rails are part of the train and stay
// put: only their curved ends run out, telescope fashion, before the glass follows them.
// Its shape is a function of distance along the line, so it bends with the track.
export const TAIL = -48.9, NOSE = 6.2, BORE = 3.4;
const VAULT = `
uniform float uHead; uniform float uClose;
const float A0=-.733, TOP=1.5707963, TL=${TAIL.toFixed(1)}, NS=${NOSE.toFixed(1)}, TB=${BORE.toFixed(1)};
float leaf(float o){ float x=(o-TL)/(NS-TL); float w=clamp(uClose*1.95-.12-(1.-x)*.83,0.,1.); return w*w*(3.-2.*w); }
float nose(float o){ return clamp((o+3.4)/(NS+3.4),0.,1.); }
float stern(float o){ return clamp((TL+TB-o)/TB,0.,1.); }
float ogive(float o){ float n=max(nose(o),stern(o)); return sqrt(max(1.-n*n,0.0)); }
vec3 vaultN; vec4 vaultK;
vec3 vault(float o,float u,float side,vec2 off){ // off: out from the skin, along the line
  float c=leaf(o), q=max(u-1.+c,0.), a=A0+q*(TOP-A0), k=ogive(o); Rail r=railAt(uHead+o+off.y);
  float cy=mix(2.0,2.7,smoothstep(0.,.9,k)); vec2 e=vec2(cos(a)*2.42,sin(a)*2.72); vec2 n=normalize(vec2(cos(a)/2.42,sin(a)/2.72));
  float fwd=(nose(o)*.62-stern(o)*.75)/max(k,.12);
  vaultN=normalize(r.b*side*n.x+r.u*n.y+r.t*fwd); vaultK=vec4(o,q,c,k);
  return r.p+r.b*side*(e.x*k+n.x*off.x)+r.u*(cy+e.y*k+n.y*off.x);
}`;

export class Capsule {
  constructor(ride) {
    this.group = new THREE.Group(); this.group.matrixAutoUpdate = false; const env = ride.env.u;
    this.u = { uHead: { value: 0 }, uClose: { value: 0 }, uHeat: { value: 0 }, uSeal: { value: -1 }, uStarN: { value: 0 }, uEngine: { value: 0 }, uHoop: { value: new THREE.Vector3(.94, .66, .27) } };
    const P = ['uPath', 'uPathI', 'uPathO', 'uPx'], uni = { ...shared(...LIT, ...P), ...env, ...this.u };
    // --- glass skin
    const nu = 16, p = [], I = [], xs = [], H = Math.PI / 2; for (let i = 0; i < 14; i++) xs.push(TAIL + BORE * (1 - Math.cos(i / 14 * H))); for (let i = 0; i < 46; i++) xs.push(TAIL + BORE + (-3.4 - TAIL - BORE) * i / 46); for (let i = 0; i <= 26; i++) xs.push(-3.4 + (NOSE + 3.4) * Math.sin(i / 26 * H)); const nx = xs.length - 1;
    for (const s of [1, -1]) { const b = p.length / 3; for (let i = 0; i <= nx; i++) for (let j = 0; j <= nu; j++) p.push(xs[i], j / nu, s); for (let i = 0; i < nx; i++) for (let j = 0; j < nu; j++) { const A = b + i * (nu + 1) + j, B = A + 1, C = A + nu + 1, D = C + 1; if (s > 0) I.push(A, C, D, A, D, B); else I.push(A, D, C, A, B, D); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(I);
    const glass = side => raw({
      uniforms: uni, transparent: true, depthWrite: false, side, defines: { ON_TRAIN: 1, NO_SHADOW: 1, INNER: side === THREE.BackSide ? 1 : 0 },
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
      vertexShader: VS_HEAD + PATH + VAULT + `in vec3 position; out vec3 vP; out vec3 vN; out vec4 vK; out vec3 vT; void main(){ vec3 w=vault(position.x,position.y,position.z,vec2(0.)); vP=w; vN=vaultN; vK=vaultK; vT=railAt(uHead+position.x).t; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(vK.z<.004) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + `in vec3 vP; in vec3 vN; in vec4 vK; in vec3 vT; uniform float uHeat,uSeal,uStarN,uEngine; ${OUT}
        void main(){ vec3 N=normalize(vN), V=-normalize(vP); if(INNER==1) N=-N; float nv=clamp(abs(dot(N,V)),0.,1.); float fr=.035+.9*pow(1.-nv,3.4);
          vec3 R=reflect(-V,N); vec3 env=envAt(R,.06);
          vec3 q=R*2.1; vec4 st=nz(q*3.); env+=uStarN*(vec3(.30,.34,.60)*pow(st.x,3.)*1.4+vec3(1.)*smoothstep(.80,.92,nz(R*9.).w)*1.2);
          float th=nv*1.7+nz(vec3(vK.x*.05,vK.y*1.4,uTime*.02)).x*1.1; vec3 film=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+th)); env*=mix(vec3(1.),film*1.7,.42);
          vec3 H=normalize(uKeyDir+V); float nh=max(dot(N,H),0.); float sp=(pow(nh,900.)*42.+pow(nh,70.)*.55)*(INNER==1?.35:1.); float deck=1.-smoothstep(-42.,-36.,vK.x); sp*=1.-deck; fr*=1.-.35*deck; // coated where people sit behind it
          vec3 c=env*fr+uKeyCol*sp; float al=fr*.72+.03;
          float pane=abs(fract((vK.x+60.)/2.86)-.5)*2.; float frost=smoothstep(.30,.0,vK.y+.25*nz(vec3(vK.x*.35,vK.y*3.,1.)).x)*(.25+.5*nz(vec3(vK.x*1.1,vK.y*6.,2.)).w); frost+=smoothstep(.9,1.,pane)*.10; c+=(uAmbSky*.8+uKeyCol*.12)*frost*.42; al+=frost*.36;
          float sw=vK.x-uSeal; c+=vec3(1.,.93,.8)*exp(-sw*sw*.10)*step(-60.,uSeal)*(.35+2.4*fr);
          c+=vec3(1.,.55,.25)*uEngine*smoothstep(-30.,-47.,vK.x)*fr*1.5;
          if(uHeat>.002){ float f=max(dot(N,vT),0.); float a=atan(dot(N,uUp),dot(N,normalize(cross(vT,uUp)))); vec4 n=nz(vec3(vK.x*.045+uTime*2.6,a*.55,uTime*.35)), n2=nz(vec3(vK.x*.11+uTime*5.,a*1.3,4.)); float low=smoothstep(.55,-.9,dot(N,uUp)); float hot=pow(f,.7)*1.8+low*.8*smoothstep(-52.,4.,vK.x)+.16; hot*=.35+1.5*n.x*n2.x*2.; hot*=uHeat; vec3 fl=mix(vec3(1.,.20,.12),vec3(1.,.62,.26),clamp(hot,0.,1.)); fl=mix(fl,vec3(1.,.9,.8),smoothstep(1.2,2.6,hot)); c+=fl*hot*hot*2.6; al+=clamp(hot*.28,0.,.5); }
          float edge=smoothstep(.0,.05,vK.z); oCol=vec4(c*edge,clamp(al,0.,.9)*edge); }`
    });
    const add = (geo, m, o) => { const x = new THREE.Mesh(geo, m); x.frustumCulled = false; x.matrixAutoUpdate = false; x.renderOrder = o; this.group.add(x); return x; };
    this.inner = add(g, glass(THREE.BackSide), 40); this.outer = add(g, glass(THREE.FrontSide), 60);
    // --- goldwork: hoops, sills, meeting edges, stringers
    const q = [], K = [], J = []; const bar = (stations, fixed, r, along) => { // along=true: runs the length at angle u; else a hoop at x
      const b = q.length / 3, m = stations.length, S = 6; for (const st of stations) for (let j = 0; j <= S; j++) { const a = j / S * Math.PI * 2; q.push(along ? st : fixed.x, along ? fixed.u : st, fixed.s); K.push(Math.cos(a) * r, Math.sin(a) * r, along ? 1 : 0); }
      for (let i = 0; i < m - 1; i++) for (let j = 0; j < S; j++) { const A = b + i * (S + 1) + j; J.push(A, A + 1, A + S + 2, A, A + S + 2, A + S + 1); } };
    const us = Array.from({ length: 19 }, (_, i) => i / 18), hoops = []; for (let o = TAIL + BORE; o < 2.6; o += 2.86) hoops.push(o); hoops.push(4.5, TAIL + 1.15);
    for (const s of [1, -1]) { hoops.forEach((x, i) => bar(us, { x, s }, i === 0 ? .11 : i % 4 === 0 ? .085 : .055)); bar(xs, { u: 0, s }, .13, true); bar(xs, { u: 1, s }, .075, true); bar(xs, { u: .36, s }, .03, true); bar(xs, { u: .68, s }, .03, true); }
    const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.BufferAttribute(new Float32Array(q), 3)); h.setAttribute('aK', new THREE.BufferAttribute(new Float32Array(K), 3)); h.setIndex(J);
    this.gold = add(h, raw({
      uniforms: uni, side: THREE.DoubleSide, defines: { ON_TRAIN: 1 },
      vertexShader: VS_HEAD + PATH + VAULT + `in vec3 position; in vec3 aK; out vec3 vP; out vec3 vN; uniform float uPx; void main(){ float w=max(1.,0.); vec2 of=vec2(aK.x,aK.z>.5?0.:aK.y); float px=position.x; if(aK.z>.5&&position.y<.01) px=clamp(px,mix(-46.2,TL,smoothstep(.34,.47,uClose)),mix(-.55,NS,smoothstep(0.,.055,uClose))); vec3 p=vault(px,position.y,position.z,of); vec3 n=vaultN; vec3 t=railAt(uHead+px).t; vec3 x=aK.z>.5?normalize(cross(n,t)):t; if(aK.z>.5) p+=x*aK.y; float r=length(aK.xy); vP=p; vN=normalize(n*aK.x/r+x*aK.y/r); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(vaultK.z<.004&&position.y>.01) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + `in vec3 vP; in vec3 vN; uniform float uHeat; uniform vec3 uHoop; ${OUT} void main(){ Surf s; s.alb=uHoop; s.N=normalize(vN); if(dot(s.N,vP)>0.) s.N=-s.N; s.rough=.24; s.metal=1.; s.emi=vec3(1.,.35,.12)*uHeat*.5; s.ao=1.; s.trans=0.; oCol=vec4(shade(s,vP),1.); }`
    }), 5);
  }
  update(head, close, heat, seal, space, engine) { const u = this.u; u.uHead.value = head; u.uClose.value = close; u.uHeat.value = heat; u.uSeal.value = seal; u.uStarN.value = space; u.uEngine.value = engine; const v = close > .002; this.inner.visible = this.outer.visible = v; }
}

// Exhaust: open cones bent along the line behind each engine bell.
export class Plumes {
  constructor(ride, n, defines = {}, more = {}) {
    this.n = n; const nx = 26, na = 14, p = [], I = []; for (let i = 0; i <= nx; i++) for (let j = 0; j <= na; j++) p.push(Math.pow(i / nx, 1.5), j / na * Math.PI * 2, 0); for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const A = i * (na + 1) + j; I.push(A, A + 1, A + na + 2, A, A + na + 2, A + na + 1); }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(I); this.a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); this.b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', this.a); g.setAttribute('iB', this.b); g.instanceCount = n;
    this.u = { uHead: { value: 0 }, uVac: { value: 0 }, uHue: { value: 0 } };
    const m = raw({
      defines, uniforms: { ...shared('uNoise', 'uTime', 'uPath', 'uPathI', 'uPathO'), ...this.u, ...more }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: VS_HEAD + PATH + `in vec3 position; in vec4 iA; in vec4 iB; uniform float uHead,uVac; out vec3 vP; out vec3 vN; out vec4 vK; void main(){ float x=position.x, len=iB.x; Rail r=railAt(uHead+iA.x-x*len*iB.w); float w=iA.w*(1.+x*mix(1.1,5.,uVac)*(1.-x*.25))*(1.-smoothstep(.55,1.,x)*mix(.72,.1,uVac)); w*=1.+.18*sin(x*26.)*exp(-x*5.)*(1.-uVac); float c=cos(position.y),s=sin(position.y); vec3 n=r.b*c+r.u*s; vP=r.p+r.b*iA.z+r.u*iA.y+n*w; vN=n; vK=vec4(x,position.y,iB.y,iB.z); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); if(iB.y<.004) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: PREC + NOISE + `in vec3 vP; in vec3 vN; in vec4 vK; uniform float uVac; uniform vec3 uFlame; ${OUT} void main(){ float x=vK.x; float e=abs(dot(normalize(vN),normalize(vP))); float body=pow(e,mix(1.7,2.6,uVac)); vec3 q=vec3(x*2.2-uTime*3.4,vK.y*.32,vK.w); float n=nz(q).x*.65+nz(q*2.7).y*.5; float fall=exp(-x*mix(3.4,2.4,uVac))*(1.-smoothstep(.75,1.,x)); float dia=pow(.5+.5*cos(x*44.-.6),6.)*exp(-x*6.5)*(1.-uVac)*2.; float core=exp(-x*10.);
        vec3 c=mix(vec3(1.,.34,.10),vec3(1.,.66,.28),smoothstep(.2,.9,fall)); c=mix(c,vec3(.80,.86,1.),core*.85); c=mix(c,vec3(.55,.42,1.),smoothstep(.25,.9,x)*mix(.35,.75,uVac));
        #ifdef TINT
        c=mix(uFlame*1.25,vec3(1.),clamp(core*.9+fall*.12,0.,1.));
        #endif
 float I=(fall*(.55+.95*n)+dia+core*2.2)*body*vK.z; oCol=vec4(c*I*2.7*mix(1.,.62,uVac),1.); }`
    });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.renderOrder = 30;
  }
  set(i, off, y, z, r, len, power, phase, dir = 1) { this.a.setXYZW(i, off, y, z, r); this.b.setXYZW(i, len, power, phase, dir); }
  commit(head, vac) { this.a.needsUpdate = this.b.needsUpdate = true; this.u.uHead.value = head; this.u.uVac.value = vac; }
}
