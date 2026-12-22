import * as THREE from 'three';
import { G } from './gfx/env.js';
import { PREC, NOISE, AIR, SHADOW, LIGHT, PATH } from './gfx/glsl.js';
import { raw, VS_HEAD, OUT, shared, LIT } from './gfx/materials.js';
import { hexLin } from './lib/math.js';

const col = c => new THREE.Vector3(...hexLin(c));

// All track is drawn from fixed templates bent along the path texture, so its cost
// never changes however far the train goes.
export class Track {
  constructor(ride) {
    this.ride = ride; const env = ride.env.u; this.group = new THREE.Group(); this.group.matrixAutoUpdate = false;
    this.u = { uBase: { value: 0 }, uTrain: { value: 0 }, uSpeed: { value: 0 }, uBalA: { value: col('#8d8578') }, uBalB: { value: col('#6e675d') }, uTie: { value: col('#5b4531') }, uGlow: { value: new THREE.Vector3(1, .72, .34) }, uTrail: { value: 0 }, uKnit: { value: new THREE.Vector4(700, 1500, 0, 0) }, uStyle: { value: 0 } };
    const P = ['uPath', 'uPathI', 'uPathO', 'uPx'];
    const uni = () => ({ ...shared(...LIT, ...P), ...env, ...this.u });
    // stations along the strip: fine nearby, long in the distance
    const st = []; let s = -72, d = 4; while (s < 3600) { st.push(s); if (s > 260) d = Math.min(26, d * 1.045); s += d; }
    const strip = (prof, closed) => { // prof: [x, y, nx, ny]
      const p = [], n = [], I = [], m = prof.length; st.forEach((q, i) => { for (const a of prof) { p.push(q, a[0], a[1]); n.push(a[2], a[3], a[4] || 0); } if (i) for (let j = 0; j < m - 1; j++) { const A = (i - 1) * m + j, B = A + 1, C = A + m, D = C + 1; I.push(A, B, D, A, D, C); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n), 3)); g.setIndex(I); return g;
    };
    const add = (g, m, o = 0) => { const x = new THREE.Mesh(g, m); x.frustumCulled = false; x.matrixAutoUpdate = false; x.renderOrder = o; this.group.add(x); return x; };
    // --- trackbed
    const bed = [[-3.7, -.95, -.7, .7], [-2.55, -.27, -.5, .85], [-2.2, -.24, 0, 1], [0, -.25, 0, 1], [2.2, -.24, 0, 1], [2.55, -.27, .5, .85], [3.7, -.95, .7, .7]];
    this.bed = add(strip(bed), raw({
      uniforms: uni(), side: THREE.DoubleSide,
      vertexShader: VS_HEAD + PATH + `in vec3 position; in vec3 normal; uniform float uBase; out vec3 vP; out vec3 vN; out vec3 vK; out vec2 vS;
        void main(){ float s=uBase+position.x; Rail r=railAt(s); vec3 w=r.p+r.b*position.y+r.u*position.z; vP=w; vN=normalize(r.b*normal.x+r.u*normal.y); vK=r.k; vS=vec2(s,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(r.k.x>.02) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + `in vec3 vP; in vec3 vN; in vec3 vK; in vec2 vS; uniform vec3 uBalA,uBalB,uTie; uniform float uStyle; ${OUT}
        void main(){ if(vK.x>.012) discard; vec3 q=vec3(vS.x*.35,vS.y*.35,.5); vec4 a=nz(q),b=nz(q*3.1); float d=length(vP); Surf s; vec3 c=mix(uBalB,uBalA,smoothstep(.3,.7,a.w*.6+b.x*.5)); c*=.75+.5*b.w; 
          float tie=smoothstep(140.,260.,d)*step(abs(vS.y),1.6)*.32; c=mix(c,uTie,tie); c*=mix(1.,.72,smoothstep(1.2,.9,abs(vS.y))*step(.6,abs(vS.y))*.6);
          s.alb=c; s.N=normalize(vN+(b.xyw-.5)*.5); s.rough=.95; s.metal=0.; s.emi=vec3(0.); s.ao=.9; s.trans=0.; oCol=vec4(hazed(shade(s,vP),vP),1.); }`
    }));
    // --- sleepers
    const T = 1.32, N = 330, bx = [], bn = [], bi = []; { const X = .21, Y0 = -.42, Y1 = -.15, Z = 1.62, f = [[[X, Y0, -Z], [X, Y1, -Z], [X, Y1, Z], [X, Y0, Z], [1, 0, 0]], [[-X, Y0, Z], [-X, Y1, Z], [-X, Y1, -Z], [-X, Y0, -Z], [-1, 0, 0]], [[-X, Y1, Z], [X, Y1, Z], [X, Y1, -Z], [-X, Y1, -Z], [0, 1, 0]], [[-X, Y0, Z], [X, Y0, Z], [X, Y1, Z], [-X, Y1, Z], [0, 0, 1]], [[X, Y0, -Z], [-X, Y0, -Z], [-X, Y1, -Z], [X, Y1, -Z], [0, 0, -1]], [[-X, Y0, -Z], [X, Y0, -Z], [X, Y0, Z], [-X, Y0, Z], [0, -1, 0]]]; for (const q of f) { const b = bx.length / 3; for (let k = 0; k < 4; k++) { bx.push(...q[k]); bn.push(...q[4]); } bi.push(b, b + 1, b + 2, b, b + 2, b + 3); } }
    const tg = new THREE.InstancedBufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bx), 3)); tg.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(bn), 3)); tg.setAttribute('iK', new THREE.InstancedBufferAttribute(new Float32Array(N).map((_, i) => i), 1)); tg.setIndex(bi); tg.instanceCount = N;
    this.u.uTieB = { value: 0 };
    this.ties = add(tg, raw({
      uniforms: { ...uni(), uTieB: this.u.uTieB }, transparent: true,
      vertexShader: VS_HEAD + PATH + NOISE + `in vec3 position; in vec3 normal; in float iK; uniform float uTieB,uSpeed,uTrain; uniform vec4 uKnit; out vec3 vP; out vec3 vN; out vec4 vK; out vec3 vO;
        void main(){ float s=(uTieB+iK)*${T.toFixed(3)}; Rail r=railAt(s); float air=r.k.x; float h=h11(mod(uTieB+iK,4096.)); vec3 p=position; float a=smoothstep(.02,.12,air);
          p.x*=mix(1.,.8,a); p.y=mix(p.y,p.y*.55-.10,a); vec3 w=r.p+r.t*p.x+r.u*p.y+r.b*p.z*(1.+(h-.5)*.06*(1.-a)); vP=w; vN=normalize(r.t*normal.x+r.u*normal.y+r.b*normal.z); vK=vec4(air,h,1.-smoothstep(60.,150.,uSpeed)*a,a); vO=vec3(s*.7,p.y,p.z); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); float d=length(w); if(d>420.) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + `in vec3 vP; in vec3 vN; in vec4 vK; in vec3 vO; uniform vec3 uTie,uGlow; uniform float uTrail; ${OUT}
        void main(){ Surf s; vec4 g=nz(vO*vec3(.6,2.,.5)); s.alb=mix(uTie*(.7+.45*vK.y+.4*(g.x-.5)),vec3(.82,.76,.64),vK.w); s.N=normalize(vN); s.rough=mix(.9,.35,vK.w); s.metal=0.; s.ao=.85; s.trans=0.; float edge=smoothstep(1.28,1.5,abs(vO.z)); s.emi=uGlow*edge*vK.w*2.2; vec3 c=hazed(shade(s,vP),vP); float d=length(vP); float al=vK.z*(1.-smoothstep(300.,400.,d)); if(al<.01) discard; oCol=vec4(c,al); }`
    }), 1);
    // --- rails: kept at least a pixel wide so they never crawl
    const rp = []; for (const x of [-.95, .95]) rp.push([[x, -.17, -1, 0, x], [x, -.02, -1, 0, x], [x, 0, 0, 1, x], [x, 0, 0, 1, x], [x, -.02, 1, 0, x], [x, -.17, 1, 0, x]]);
    const railMat = raw({
      uniforms: uni(), transparent: true, side: THREE.DoubleSide,
      vertexShader: VS_HEAD + PATH + NOISE + `in vec3 position; in vec3 normal; uniform float uBase,uPx,uTrain; uniform vec4 uKnit; out vec3 vP; out vec3 vN; out vec4 vK; out float vS;
        void main(){ float s=uBase+position.x; Rail r=railAt(s); float d=length(r.p); float sd=normal.x!=0.?sign(normal.x):(position.y>0.?1.:-1.); float w0=.075, w1=max(w0,d*uPx*.62); float side=normal.x!=0.?normal.x:0.;
          float gx=position.y+(abs(normal.x)>.5?normal.x*w1:0.); vec3 w=r.p+r.b*gx+r.u*position.z; vP=w; vN=normalize(r.b*normal.x*.6+r.u*max(normal.y,.4)); vK=vec4(r.k.x,min(1.,w0/w1*1.8),r.k.y,d); vS=s; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: PREC + NOISE + AIR + SHADOW + LIGHT + `in vec3 vP; in vec3 vN; in vec4 vK; in float vS; uniform vec3 uGlow; uniform float uTrain,uTrail,uSpeed; uniform vec4 uKnit; ${OUT}
        void main(){ Surf s; float air=smoothstep(.0,.35,vK.x); s.alb=mix(vec3(.42,.40,.38),vec3(1.,.74,.36),air*.8); s.N=normalize(vN); s.rough=.24; s.metal=.95; s.ao=1.; s.trans=0.; float ah=vS-uTrain;
          float run=pow(max(0.,sin(vS*.012-uTime*5.)),24.)*step(0.,ah); float gl=air*(.55+2.6*run); s.emi=uGlow*gl*mix(1.,1.7,smoothstep(100.,900.,vK.w));
          float knit=1.-smoothstep(uKnit.x,uKnit.y,ah)*uKnit.z; vec3 c=hazed(shade(s,vP),vP); oCol=vec4(c,vK.y*knit); }`
    });
    { const p = [], n = [], I = []; let base = 0; for (const prof of rp) { const m = prof.length; st.forEach((q, i) => { for (const a of prof) { p.push(q, a[0], a[1]); n.push(a[2], a[3], 0); } if (i) for (let j = 0; j < m - 1; j++) { const A = base + (i - 1) * m + j, B = A + 1, C = A + m, D = C + 1; I.push(A, B, D, A, D, C); } }); base += st.length * m; }
      // the two top vertices need opposite offsets
      for (let k = 0; k < p.length / 3; k++) { const j = k % 6; if (j === 2) n[k * 3] = -1; if (j === 3) n[k * 3] = 1; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n), 3)); g.setIndex(I); this.rails = add(g, railMat, 2); }
    // --- glowing web between the rails above the ground, where single sleepers would blur together. Its lamps blur together too, close by and at speed: they would strobe
    this.web = add(strip([[-1.62, -.2, 0, 1], [-.95, -.2, 0, 1], [.95, -.2, 0, 1], [1.62, -.2, 0, 1]]), raw({
      uniforms: uni(), transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: VS_HEAD + PATH + `in vec3 position; in vec3 normal; uniform float uBase; out vec3 vP; out vec3 vK; out vec2 vS; void main(){ float s=uBase+position.x; Rail r=railAt(s); vec3 w=r.p+r.b*position.y+r.u*position.z; vP=w; vK=r.k; vS=vec2(s,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: PREC + NOISE + AIR + `uniform Air uAir; in vec3 vP; in vec3 vK; in vec2 vS; uniform vec3 uGlow; uniform vec4 uKnit; uniform float uSpeed,uTrain; ${OUT}
        void main(){ float a=smoothstep(.03,.2,vK.x); if(a<.01) discard; float d=length(vP), ah=vS.x-uTrain; float blur=max(smoothstep(60.,150.,uSpeed),smoothstep(280.,420.,d)); float edge=smoothstep(1.2,1.62,abs(vS.y));
          float beat=mix(smoothstep(.86,1.,cos(vS.x*.0982))*.8,.11,smoothstep(110.,320.,uSpeed)*(1.-smoothstep(120.,420.,d))); vec3 c=vec3(.5,.45,.36)*.35+uGlow*(edge*1.5+beat*.9+.10); float knit=1.-smoothstep(uKnit.x*.8,uKnit.y*.9,ah)*uKnit.z; vec4 f=airFog(uAir,vP); c=mix(c,f.rgb,f.a); oCol=vec4(c,a*(blur*.42+edge*.35+beat*.35)*knit); }`
    }), 1);
  }
  look(W) { this.bed.visible = !W.noBed; const s = (u, c) => u.value.set(...hexLin(c)); s(this.u.uBalA, W.ballast || '#8d8578'); s(this.u.uBalB, W.ballastB || '#6e675d'); s(this.u.uTie, W.sleeper || '#5b4531'); }
  update(S, camS, speed) {
    const i = this.ride.pathInfo, u = this.u; u.uBase.value = Math.floor((camS - i.start) / 4) * 4; u.uTrain.value = S - i.start; u.uSpeed.value = speed; u.uTieB.value = Math.floor((camS - 24 - i.start) / 1.32);
  }
}
