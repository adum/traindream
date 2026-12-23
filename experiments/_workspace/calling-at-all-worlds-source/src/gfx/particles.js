import * as THREE from 'three';
import { PREC, NOISE, AIR, SHADOW, LIGHT } from './glsl.js';
import { raw, VS_HEAD, OUT, shared, LIT } from './materials.js';
import { G } from './env.js';

const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };

// Lit, soft puffs of steam and smoke in a fixed ring buffer. Written once at birth;
// the GPU moves them afterwards.
export class Puffs {
  constructor(ride, n) {
    this.n = n; this.i = 0; this.org = new THREE.Vector3(); this.set = false; this.buf = new THREE.InstancedInterleavedBuffer(new Float32Array(n * 16), 16, 1).setUsage(THREE.DynamicDrawUsage);
    const g = quad(); ['iP', 'iV', 'iC', 'iD'].forEach((k, j) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(this.buf, 4, j * 4))); g.instanceCount = n; this.buf.array.fill(-1e4);
    this.u = { uOrg: { value: new THREE.Vector3() }, uNow: { value: 0 } };
    const m = raw({
      uniforms: { ...shared(...LIT, 'uDots'), ...ride.env.u, ...this.u }, transparent: true, depthWrite: false, defines: { NO_SHADOW: 1 }, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: VS_HEAD + `in vec3 position; in vec4 iP; in vec4 iV; in vec4 iC; in vec4 iD; uniform vec3 uOrg; uniform float uNow; uniform vec4 uWind; out vec2 vQ; out vec4 vC; out vec4 vK; out vec3 vP; out vec3 vR; out vec3 vU; out vec3 vF;
        void main(){ float age=uNow-iP.w, life=iV.w, t=age/life; if(t<0.||t>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec3 c=iP.xyz+uOrg+iV.xyz*(1.-exp(-age*iD.z))/iD.z; float sz=mix(iD.x,iD.y,1.-pow(1.-t,2.2)); vec3 f=normalize(c), r=normalize(cross(f,vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]))), u=cross(r,f); float a=iD.w+age*.25*sin(iD.w*7.), ca=cos(a), sa=sin(a); vec2 q=position.xy; vec2 w=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca); vP=c+(r*w.x+u*w.y)*sz; vQ=q; vR=r*ca+u*sa; vU=u*ca-r*sa; vF=f; vC=iC; vK=vec4(t,iD.w,smoothstep(1.5,7.,length(c)-sz*.5),sz); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + `in vec2 vQ; in vec4 vC; in vec4 vK; in vec3 vP; in vec3 vR; in vec3 vU; in vec3 vF; uniform float uDots; ${OUT}
        void main(){ float r2=dot(vQ,vQ); if(r2>1.) discard; vec3 q=vec3(vQ*.42,vK.y*3.1+vK.x*.35); vec4 n=nz(q), m=nz(q*2.6+n.xyz*.2); float d=1.-sqrt(r2); float a=smoothstep(.02,.62,d+(n.x-.5)*1.05+(m.y-.5)*.45-.06), thin=smoothstep(0.,.07,vK.x)*pow(1.-vK.x,1.25)*min(abs(vC.a),1.)*vK.z;
          // where the picture is made of big dots, so is the steam: hard at the edge, in three shades, and going to pieces as it gets older
          bool dots=uDots>1.5; if(dots){ ivec2 g=ivec2(floor(gl_FragCoord.xy/uDots))&3; int x=g.x^g.y; float e=mix(.36,1.02,vK.x*vK.x*.7+vK.x*.3), j=(float(((x&1)<<3)|((g.y&1)<<2)|(x&2)|(g.y>>1))+.5)/16.-.5; a=step(e+j*.16,a)*step(.02,thin); } else a*=thin; if(a<.004) discard;
          float z=sqrt(max(1.-r2,0.)); vec3 N=normalize(vR*(vQ.x+(n.y-.5)*1.1)+vU*(vQ.y+(n.w-.5)*1.1)-vF*z*.9); float nl=dot(N,uKeyDir); float w=clamp(nl*.55+.45,0.,1.); vec3 c=vec3(0.); float hl=uHall.x>0.?mix(.62,hallLight(vP,1.2),.35):1.;
          if(vC.a>=0.) c=vC.rgb*(uKeyCol*w*w*.9*hl+mix(uAmbGnd,uAmbSky,dot(N,uUp)*.5+.5)*1.15+trainLight(vP,N,.6)*1.2); else c=vC.rgb*(.4+m.x*1.4); if(dots&&vC.a>=0.){ float k=w+(n.z-.5)*.3-vK.x*.42; c=vC.rgb*(k>.58?vec3(1.05):k>.34?vec3(.40,.54,1.):vec3(.13,.16,.70)); }
          if(uJam.x>0.) c=jam(c,vP); vec4 f=airFog(uAir,vP); c=mix(c,f.rgb,f.a); oCol=vec4(c*a,vC.a<0.?a*.35:a); }`
    });
    m.uniforms.uWind = G.uWind; this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.renderOrder = 45;
  }
  // p, v in universe space; colour alpha < 0 means self-lit fire
  emit(p, v, life, s0, s1, col, drag = 1.2) {
    const a = this.buf.array; if (!this.set) { this.org.copy(p); this.set = true; }
    if (p.distanceTo(this.org) > 3000) { const d = p.clone().sub(this.org); for (let k = 0; k < this.n; k++) { a[k * 16] -= d.x; a[k * 16 + 1] -= d.y; a[k * 16 + 2] -= d.z; } this.org.copy(p); this.full = true; }
    const k = this.i * 16; this.i = (this.i + 1) % this.n; a[k] = p.x - this.org.x; a[k + 1] = p.y - this.org.y; a[k + 2] = p.z - this.org.z; a[k + 3] = this.now; a[k + 4] = v.x; a[k + 5] = v.y; a[k + 6] = v.z; a[k + 7] = life; a[k + 8] = col[0]; a[k + 9] = col[1]; a[k + 10] = col[2]; a[k + 11] = col[3]; a[k + 12] = s0; a[k + 13] = s1; a[k + 14] = drag; a[k + 15] = Math.random() * 6.283; this.dirty = true;
  }
  update(now, cam) { this.now = now; this.u.uNow.value = now; this.u.uOrg.value.copy(this.org).sub(cam); if (this.dirty) { this.buf.needsUpdate = true; this.dirty = false; } }
  clear() { this.buf.array.fill(-1e4); this.buf.needsUpdate = true; this.set = false; }
}

// Additive light sprites: lamps, engine flare, the star's halo.
export class Glows {
  constructor(n) {
    this.n = n; const g = quad(); this.a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); this.b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', this.a); g.setAttribute('iB', this.b); g.instanceCount = n;
    const m = raw({ uniforms: { ...shared('uNoise', 'uTime') }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: VS_HEAD + `in vec3 position; in vec4 iA; in vec4 iB; out vec2 vQ; out vec4 vC; void main(){ vec3 f=normalize(iA.xyz), r=normalize(cross(f,vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]))), u=cross(r,f); vQ=position.xy; vC=iB; vec3 w=iA.xyz-f*min(iA.w*.3,.6)+(r*position.x+u*position.y)*iA.w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(iA.w<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: PREC + NOISE + `in vec2 vQ; in vec4 vC; ${OUT} void main(){ float r=length(vQ); if(r>1.) discard; float g=pow(1.-r,3.)*.9+pow(max(1.-r*2.6,0.),2.)*1.6; if(vC.a>.5){ float a=atan(vQ.y,vQ.x); float ray=nz(vec3(a*.8,uTime*.07,.3)).x*nz(vec3(-a*1.7,uTime*.05,.7)).y*4.; g*=.55+ray*.6; } oCol=vec4(vC.rgb*g,1.); }` });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.renderOrder = 50;
  }
  set(i, p, size, c, k = 1, rays = 0) { this.a.setXYZW(i, p.x, p.y, p.z, size); this.b.setXYZW(i, c[0] * k, c[1] * k, c[2] * k, rays); this.a.needsUpdate = this.b.needsUpdate = true; }
}

// Drifting specks in a box that wraps around the camera: spores, snow, embers, leaves, rain, plankton.
export class Motes {
  constructor(o) {
    const n = o.n, g = quad(), a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = Math.random(); g.setAttribute('iA', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
    this.u = { uBox: { value: new THREE.Vector3(...(o.box || [90, 50, 90])) }, uCam: { value: new THREE.Vector3() }, uX: { value: new THREE.Vector3(1, 0, 0) }, uY: { value: new THREE.Vector3(0, 1, 0) }, uZ: { value: new THREE.Vector3(0, 0, 1) }, uVel: { value: new THREE.Vector3(...(o.vel || [0, 0, 0])) }, uSize: { value: new THREE.Vector4(...(o.size || [.05, .12, 0, 0])) }, uC0: { value: new THREE.Vector3(...o.c0) }, uC1: { value: new THREE.Vector3(...(o.c1 || o.c0)) }, uAl: { value: 0 }, uSwirl: { value: o.swirl ?? 1 }, uStreak: { value: new THREE.Vector3() } };
    const m = raw({ uniforms: { ...shared('uNoise', 'uTime', 'uPx'), ...this.u }, transparent: true, depthWrite: false, defines: { SHAPE: o.shape || 0 }, blending: o.lit ? THREE.NormalBlending : THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: VS_HEAD + NOISE + `in vec3 position; in vec4 iA; uniform vec3 uBox,uCam,uX,uY,uZ,uVel,uC0,uC1,uStreak; uniform vec4 uSize; uniform float uSwirl,uPx,uAl; out vec2 vQ; out vec4 vC;
        void main(){ float t=uTime; vec3 p=iA.xyz*uBox+uVel*t*(.7+.6*iA.w); p+=vec3(sin(t*.7+iA.w*40.),sin(t*.9+iA.x*50.)*.6,cos(t*.6+iA.y*40.))*uSwirl; p=mod(p-uCam+uBox*.5,uBox)-uBox*.5; vec3 w=uX*p.x+uY*p.y+uZ*p.z; float d=length(w), s=mix(uSize.x,uSize.y,iA.w*iA.w), s1=max(s,d*uPx*.7); vec3 f=normalize(w); vec2 q=position.xy; vQ=q; vec3 o;
          #if SHAPE==1
          float a=t*(1.5+iA.x*3.)+iA.y*30.; vec3 r=normalize(vec3(cos(a),sin(a*.7),sin(a))), u=normalize(cross(r,vec3(sin(a*.37),1.,cos(a*.53)))); o=(r*q.x*.75+u*q.y)*s1;
          #elif SHAPE==2
          vec3 v=uStreak; float l=length(v); vec3 dn=v/max(l,1e-4), sd=normalize(cross(f,dn)); o=sd*q.x*s1+dn*q.y*(s1+l*.5);
          #else
          vec3 r=normalize(cross(f,uY)), u=cross(r,f); o=(r*q.x+u*q.y)*s1;
          #endif
          vec3 e=abs(p)/(uBox*.5); float al=uAl*(1.-smoothstep(.72,1.,max(e.x,max(e.y,e.z))))*smoothstep(1.,4.,d)*min(1.,s*s/(s1*s1)*1.6); al*=.65+.35*sin(t*(1.+iA.x*3.)+iA.z*60.); vC=vec4(mix(uC0,uC1,iA.y),al); gl_Position=projectionMatrix*viewMatrix*vec4(w+o,1.); }`,
      fragmentShader: PREC + `in vec2 vQ; in vec4 vC; ${OUT} void main(){
          #if SHAPE==1
          float d=1.-smoothstep(.75,1.,length(vQ*vec2(1.+.5*vQ.y,1.)));
          #elif SHAPE==2
          float d=(1.-abs(vQ.x))*(1.-abs(vQ.y));
          #elif SHAPE==3
          float r=length(vQ); float d=smoothstep(1.,.88,r)*(.12+.88*smoothstep(.55,.95,r))+smoothstep(.30,.05,length(vQ-vec2(-.35,.38)))*1.4;
          #else
          float d=pow(max(1.-length(vQ),0.),1.6);
          #endif
          if(d<.01) discard; oCol=vec4(vC.rgb,vC.a*d); }` });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.renderOrder = 48; this.o = o;
  }
}
