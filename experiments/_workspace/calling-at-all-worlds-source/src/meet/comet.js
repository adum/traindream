import { Mesher } from '../lib/mesher.js';
import { propMaterial, raw, VS_HEAD, OUT, shared } from '../gfx/materials.js';
import { PREC, NOISE } from '../gfx/glsl.js';
import { Glows } from '../gfx/particles.js';
import { Rng, TAU, PI, clamp, lerp, sstep } from '../lib/math.js';
import { THREE, V, copies, mesh, path, specks, HUED, HUE_GL, hued } from './tools.js';

// A comet comes up from behind with a roar, so near that everybody ducks, and swings across the line ahead; its tail
// trails back over the train, which rides on through it for a while with ice ticking on the glass.
const R0 = 50, LONG = 3300, WIDE = 46, SPREAD = .165;
// both in the train's own axes: seconds, right, up, ahead
const HEAD = path([[-.3, 360, 250, -980], [.42, 214, 152, -250], [.78, 150, 108, 40], [1.08, 110, 74, 205], [1.5, 70, 64, 420], [2.0, -30, 86, 760], [2.6, -240, 142, 1260], [3.3, -660, 262, 1960], [4.3, -1500, 520, 3000]]);
const HEEL = path([[-.3, 900, 460, -2900], [.9, 330, 210, -1700], [1.5, 76, 74, -1500], [2.1, -24, 6, -1300], [2.7, -190, 20, -1000], [3.4, -560, 130, -260], [4.3, -1150, 330, 900]]);

const FIELD = `uniform vec3 uN,uA,uE1,uE2,uBend; uniform vec4 uTail; uniform float uRun;\n`;
const TAIL_VS = `in vec3 position; out vec3 vP; void main(){ vec2 L=1./vec2(projectionMatrix[0][0],projectionMatrix[1][1]); vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),f=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); vP=(f+r*position.x*L.x+u*position.y*L.y)*620.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
// Two tails, added up along the line of sight: dust, wide, pale and curved; and gas, thin, straight and blue
const TAIL_FS = FIELD + HUE_GL + `in vec3 vP; ${OUT} void main(){ vec3 d=normalize(vP); float b=dot(d,uA),D=max(1.-b*b,.0006),dn=dot(d,uN),an=dot(uA,uN), tc=(dn-b*an)/D, sc=clamp(tc*b-an,0.,uTail.x), w=uTail.y+uTail.z*sc, h=2.1*w/sqrt(D); float t0=max(tc-h,5.), t1=min(tc+h,length(uN)+uTail.x); vec3 c=vec3(0.);
  if(t1>t0){ float dt=(t1-t0)/float(STEPS), j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    for(int i=0;i<STEPS;i++){ vec3 p=d*(t0+dt*(float(i)+.2+.6*j))-uN; float s=dot(p,uA), x=max(s,0.)/uTail.x; if(s<-uTail.y||x>1.) continue; float wd=uTail.y+uTail.z*max(s,0.); vec3 a=p-uA*s, q=a-uBend*x*x; vec2 e=vec2(dot(q,uE1),dot(q,uE2))/wd, g=vec2(dot(a,uE1),dot(a,uE2))/wd; float r=dot(e,e), k=dot(g,g), f=(1.-x)*(1.-x)*smoothstep(-uTail.y,uTail.y,s)*dt/wd;
      vec4 n=nz(vec3(e*.62+.13,s*.00036-uRun*.00036)), m=nz(vec3(g*1.5+.5,s*.00070-uRun*.00095)), l=nz(vec3(e*.21+.7,s*.00052-uRun*.00052)); float fil=smoothstep(.47,.74,n.x*.62+n.w*.42)*smoothstep(.34,.62,l.x), ray=smoothstep(.45,.75,m.x*.7+m.y*.35);
      c+=(mix(vec3(.10,.78,.74),vec3(.36,.20,1.),smoothstep(.03,.42,x))*exp(-2.2*r)*(.022+1.7*fil)*.80+vec3(.05,.36,1.)*exp(-k*8.)*(.06+1.9*ray)*.80)*f; } }
  c*=uTail.w; c/=1.+.30*dot(c,vec3(.3,.5,.2)); float nl=length(uN), rc=sqrt(max(nl*nl-dn*dn,0.)), fr=smoothstep(.05,.75,dn/nl); c+=vec3(.20,.92,.90)*(exp(-rc/30.)*1.7+exp(-rc/105.)*.34+exp(-rc/330.)*.055)*uTail.w*fr; oCol=vec4(hued(c),1.); }`;
const CORE = HUE_GL + `void user(inout Surf s){ vec4 a=nz(vO*.33),b=nz(vO*.95+a.xyz*.3),c=nz(vO*2.6+b.xyz*.2); s.N=normalize(s.N+(a.xyw-.5)*.9+(b.yxw-.5)*1.1+(c.xyw-.5)*.6); float ice=smoothstep(.44,.60,b.x*.6+a.y*.5), crack=smoothstep(.055,.0,abs(a.x-.5)*.7+abs(b.w-.5)*.35); s.alb=mix(vec3(.035,.045,.06),vec3(.60,.86,.92),ice)*(.6+.6*c.x); s.rough=mix(.9,.22,ice); float nv=max(dot(s.N,-normalize(vP)),0.); s.emi=vec3(.16,.95,.90)*(crack*3.6+ice*.16)+vec3(.20,.75,.95)*pow(1.-nv,2.5)*1.5; s.emi=hued(s.emi); s.alb=hued(s.alb); }`;
const ICE = HUE_GL + `void user(inout Surf s){ vec4 b=nz(vO*.7+vI.x); float nv=max(dot(s.N,-normalize(vP)),0.); s.alb=mix(vec3(.30,.62,.74),vec3(.85,.97,1.),b.x); s.rough=.16+.3*b.y; s.emi=vec3(.10,.55,.62)*(.25+.55*b.w)+vec3(.45,.9,1.)*pow(1.-nv,3.)*.8; float pass=mix(.3,1.,smoothstep(20.,160.,length(vP))); s.emi=hued(s.emi)*pass; s.alb=hued(s.alb)*pass; }`;
const DUST = FIELD + `void anim(inout vec3 p,float ph){ float s=mod(p.y+uRun,uTail.x),x=s/uTail.x; p=uN+uA*s+uBend*x*x+(uE1*p.x+uE2*p.z)*(uTail.y+uTail.z*s); }`;

export class Comet {
  constructor() { this.from = -.25; this.to = 4.3; this.mood = 'duck'; }
  *build() {
    const R = this.R, K = (k, f) => this.meet.keep('co' + k, f), r = new Rng(this.p.seed), q = R.q.density; this.F = K('u', () => ({ uN: { value: V() }, uA: { value: V(0, 0, 1) }, uE1: { value: V() }, uE2: { value: V() }, uBend: { value: V() }, uTail: { value: new THREE.Vector4(LONG, WIDE, SPREAD, 0) }, uRun: { value: 0 } }));
    const veil = K('tail', () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); return mesh(g, raw({ uniforms: { ...shared('uNoise', 'uTime'), ...this.F, ...HUED }, vertexShader: VS_HEAD + TAIL_VS, fragmentShader: PREC + NOISE + TAIL_FS, defines: { STEPS: q > .7 ? 13 : 9 }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 4); }); this.near.add(veil);
    this.core = mesh(K('core', () => { const m = new Mesher(); m.tint([1, 1, 1]).mat(.7).blob(1, 4, .34, 1.25, 4, { sy: .82, sz: .9 }); return m.build(); }), K('coreMat', () => propMaterial(R.env, { noShadow: true, noHaze: true, user: CORE, uniforms: HUED, grain: 0, rim: 0, kind: 'core' }))); this.near.add(this.core); yield;
    // rubble carried along in the tail, and glitter
    const n = this.n = Math.round(34 + 60 * q); this.ice = copies(K('ice', () => { const m = new Mesher(); m.tint([1, 1, 1]).mat(.2).blob(1, 1, .5, 1.6, 2, { sy: .8 }); return m.build({ flat: true }); }), n, true); this.near.add(mesh(this.ice, K('iceMat', () => propMaterial(R.env, { inst: true, noShadow: true, noHaze: true, user: ICE, uniforms: HUED, grain: 0, rim: 0, kind: 'ice' }))));
    this.bits = []; for (let i = 0; i < n; i++) this.bits.push({ s: r.range(0, LONG * .62), a: r.range(0, TAU), r: Math.sqrt(r.next()) * .95, w: lerp(.5, 7.5, r.next() ** 4), v: r.range(620, 1250), ax: V(r.gauss(), r.gauss(), r.gauss() + .1).normalize(), sp: r.range(1, 5), p: V(), off: V(), vel: V(), goal: V(), k: 0, last: 1e9 }); yield;
    const N = Math.round(300 + 700 * q); this.dust = specks(N, { anim: DUST, uniforms: this.F, soft: 2, core: 2.2 }); for (let i = 0; i < N; i++) { const a = r.range(0, TAU), k = Math.sqrt(r.next()) * 1.05; this.dust.put(i, Math.cos(a) * k, r.range(0, LONG), Math.sin(a) * k, lerp(.10, .42, r.next() ** 2), hued([[.7, 1, .95], [.55, .8, 1], [1, .9, .75]][i % 3]).map(v => v * 1.9), r.next()); } this.dust.sent(); this.near.add(this.dust);
    this.tick = K('tick', () => new Glows(7)); this.near.add(this.tick.mesh); this.hits = Array.from({ length: 7 }, () => ({ k: 0, x: 0, a: 0 })); this.own = [this.ice, this.dust]; this.a = V(); this.b = V(); this.c = V(); this.e = V(); this.o = V(); this.q = new THREE.Quaternion();
  }
  update(t, dt, C) {
    const R = this.R, { t: T, u: U, b: B } = R.midF, m = this.o.copy(R.mid).sub(C), sd = this.p.side, F = this.F, thin = lerp(.62, 1, sstep(.8, 1.5, R.eng.asp)), to = (p, o) => { const x = p.x * sd * thin, y = p.y, z = p.z; return o.copy(m).addScaledVector(B, x).addScaledVector(U, y).addScaledVector(T, z); };
    const N = to(HEAD(t, this.a), F.uN.value), e = to(HEEL(t, this.a), this.b), A = F.uA.value.copy(e).sub(N).normalize(); F.uE1.value.crossVectors(A, U).normalize(); F.uE2.value.crossVectors(F.uE1.value, A); F.uBend.value.copy(F.uE1.value).multiplyScalar(-330 * sd).addScaledVector(F.uE2.value, 190);
    const on = sstep(this.from, .35, t) * (1 - sstep(3.4, this.to, t)); this.run = (this.run ?? 0) + dt * 1500; F.uRun.value = this.run; F.uTail.value.w = on; this.dust.u.uK.value = on; this.dust.u.uStreak.value.copy(A).multiplyScalar(R.calm ? 2 : 9);
    this.core.matrix.makeRotationFromEuler(new THREE.Euler(t * .9, t * 1.4, .4)).scale(V(R0, R0, R0)).setPosition(N);
    // how deep in the tail we are: 1 on its axis
    const s = -this.a.copy(N).sub(m).dot(A), x = clamp(s / LONG), off = this.a.copy(m).sub(N).addScaledVector(A, -s).addScaledVector(F.uBend.value, -x * x).length() / (WIDE + SPREAD * Math.max(s, 0)), deep = this.deep = s > 0 ? on * Math.exp(-off * off * 1.1) : 0; R.meet.deep = deep;
    this.bits.forEach((b, i) => { const s = (b.s + b.v * (t + .3)) % (LONG * .62), x = s / LONG, w = (WIDE + SPREAD * s) * b.r; this.a.copy(N).addScaledVector(A, s + 30).addScaledVector(F.uBend.value, x * x).addScaledVector(F.uE1.value, Math.cos(b.a) * w).addScaledVector(F.uE2.value, Math.sin(b.a) * w);
      // nothing that size may touch the glass: where a piece is going to pass is worked out while it is still far off, and it is eased aside as if on a spring
      const p = this.b.copy(this.a).sub(m).addScaledVector(U, -2), h = this.c.copy(p).sub(b.p), l = h.length(), same = s >= b.last && l > 1e-4; b.last = s; b.p.copy(p); if (same) {
        h.divideScalar(l); const to = -p.dot(h) * dt / l; if (to > .04 && to < .4) { const e = this.e.crossVectors(T, h), c = e.length(); if (c > .25) e.divideScalar(c); else e.copy(p).addScaledVector(h, -p.dot(h)).normalize(); if (e.dot(p) < 0) e.negate(); const k = p.dot(e) - 11 - b.w * 1.5; if (!b.k || b.goal.dot(e) > 0 || p.dot(e) > 5) b.goal.copy(e).multiplyScalar(b.k = .5 * (Math.sqrt(k * k + 30) - k)); }
        const w = 14, ex = Math.exp(-w * dt); for (const j of ['x', 'y', 'z']) { const d = b.off[j] - b.goal[j], q = (b.vel[j] + w * d) * dt; b.off[j] = b.goal[j] + (d + q) * ex; b.vel[j] = (b.vel[j] - w * q) * ex; } this.a.add(b.off);
      } else { b.k = 0; b.off.set(0, 0, 0); b.vel.set(0, 0, 0); b.goal.set(0, 0, 0); }
      this.ice.put(i, this.a, b.w * Math.min(1, s / 120) * sstep(0, .2, on), this.q.setFromAxisAngle(b.ax, t * b.sp), [1, 1, 1], 1, i * 1.7); }); this.ice.sent();
    // the little stuff rattles on the glass, a flash for each
    this.hits.forEach((h, i) => { h.k -= dt * 9; if (h.k < 0 && Math.random() < dt * 9 * deep) { h.k = 1; h.x = lerp(-21, 28, Math.random()); h.a = lerp(-.3, PI - .4, Math.random()); R.meet.ticks = (R.meet.ticks || 0) + 1; } const k = Math.max(h.k, 0), f = R.midF, y = 2.3 + Math.sin(h.a) * 3.45, z = Math.cos(h.a) * 3.45; this.tick.set(i, this.a.copy(m).addScaledVector(f.t, h.x).addScaledVector(f.u, y).addScaledVector(f.b, z), k > 0 ? .55 + .35 * k : 0, [.7, 1, .98], 6 * k, 0); });
    this.look.copy(N); this.heed = sstep(.25, .55, t) * (1 - sstep(3.2, 3.7, t)); this.mood = t < 1.25 ? 'duck' : 'awe'; this.jolt = R.calm ? 0 : 1.3 * Math.exp(-(((t - .95) / .34) ** 2)) + .35 * deep;
  }
  light(sp, t) { const N = this.F?.uN.value; if (!N) return; const d = N.length(), k = this.F.uTail.value.w, near = k * Math.exp(-Math.max(d - 160, 0) / 620); sp.dir.lerp(this.a.copy(N).normalize().addScaledVector(this.R.cam.U, .15), clamp(near * 1.5) * .92).normalize(); sp.key.lerp(V(...hued([1.0, 3.3, 3.1])), clamp(near * 1.15)); sp.sky.lerp(V(...hued([.13, .40, .44])), Math.max(near * .7, this.deep * .8)); sp.gnd.lerp(V(...hued([.07, .24, .30])), Math.max(near * .7, this.deep * .8)); }
}
