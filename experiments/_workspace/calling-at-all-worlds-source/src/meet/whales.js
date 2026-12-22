import { Mesher } from '../lib/mesher.js';
import { propMaterial, raw, VS_HEAD, OUT, shared } from '../gfx/materials.js';
import { PREC, NOISE } from '../gfx/glsl.js';
import { TAU, PI, clamp, lerp, sstep, noise3 } from '../lib/math.js';
import { THREE, V, copies, mesh, path, facing, HUED, HUE_GL, hued } from './tools.js';

// Star whales. The line skims a sea of mist and starlight; a pod comes up through it, the calf to look in at the
// windows, its mother in one long leap over the train and down again on the other side.
const BODY = path([[0, .05, .16, -.04], [.03, .98, .56, -.90], [.10, 1.80, 1.02, -1.92], [.20, 2.42, 1.52, -2.76], [.32, 2.78, 1.98, -3.06], [.45, 2.70, 2.18, -2.74], [.58, 2.18, 2.10, -2.04], [.70, 1.50, 1.72, -1.30], [.82, .87, 1.20, -.68], [.92, .50, .84, -.26], [1, .24, .58, -.02]]), AT = v => 13 - 24 * v;
// vertex colour carries: r how pale the belly is, g fins and flukes; metal marks the eyes
export function* whale(nu = 40, nv = 54) {
  const m = new Mesher(), k = V(); m.mat(.42);
  m.surf(nu, nv, (u, v) => { const q = Math.pow(v, 1.12), a = u * TAU, S = Math.sin(a), C = Math.cos(a); BODY(q, k); const mid = lerp(k.z, k.y, .56); return [AT(q), S > 0 ? mid + (k.y - mid) * S : mid + (mid - k.z) * S, C * k.x]; }, { closeU: true, color: (u, v, p) => { const y = p[1] - .55 * v + .42 * noise3(p[0] * .5, p[1] * .8, p[2] * .8); return [sstep(.10, -.85, y) * (1 - sstep(.62, .95, v)), 0, 0, .72 + .28 * sstep(-3, 1, p[1])]; } }); yield;
  const foil = (P, side, n = 14) => { for (const s of [1, -1]) m.surf(n, 7, (u, v) => { const [x0, x1, y, z, h] = P(u), c = s * h * Math.sin(PI * Math.pow(v, .7)); return side ? [lerp(x0, x1, v), y + c, z] : [lerp(x0, x1, v), y, c]; }, { flip: side ? s * side > 0 : s < 0, color: () => [side && s < 0 ? .55 : .04, 1, 0, .9] }); };
  for (const s of [-1, 1]) {
    // long arms with a knobbly leading edge
    foil(u => { const w = 1.32 * Math.pow(Math.sin(PI * clamp(.16 + u * .84)), .62), b = .13 * Math.max(0, Math.sin(u * 27)) * (1 - u * .5), x = 6.0 - u * 4.2 - u * u * 1.4; return [x + w * .62 + b, x - w * .75, -1.75 - 1.1 * u + .5 * u * u, s * (2.05 + 6.0 * u), .24 * (1 - u) + .03]; }, s, 20);
    // flukes, swept back to a notch in the middle
    foil(u => { const lead = -9.7 - 3.5 * Math.pow(u, 1.7), trail = -12.0 - 1.35 * sstep(0, .34, u) - .15 * u; return [lead, Math.min(lead - .04, trail), .30 + .12 * u, s * 4.7 * u, .20 * (1 - u) + .02]; }, s, 12);
    m.tint([0, 0, 0]).mat(.05, 1).push(7.9, -.52, s * 2.30).ball(.20, 10, 8).pop().mat(.42); yield;
  }
  foil(u => [-2.6 - 1.9 * u, -4.3 - 1.0 * u, 1.9 + 1.15 * u, 0, .12 * (1 - u) + .02], 0, 5); return m.build();
}
const SWIM = `void anim(inout vec3 p,inout vec3 n,float ph){ float x=p.x, k=clamp((7.-x)/20.,0.,1.15), a=uTime*iMisc.w+ph, A=.12+2.3*k*k, c=cos(a+x*.17); p.y+=A*sin(a+x*.17); float d=A*.17*c-.23*k*sin(a+x*.17);
  float w=max(abs(p.z)-2.1,0.)*step(-6.,x), f=.42*sin(a*.5+1.2)+.10; p.y+=w*f; p.x-=w*w*.018*cos(a*.5+1.2); n.y-=sign(p.z)*0.; n.z-=sign(p.z)*f*step(.01,w)*n.y; float b=iTint.b-1., q=x-1.5; p.y-=b*q*q*.5; d-=b*q; n.x-=d*n.y; n=normalize(n); }`;
const SKIN = HUE_GL + `void user(inout Surf s){ vec3 o=vO,v=-normalize(vP); float nv=max(dot(s.N,v),0.), pale=vC.r, fin=vC.g; if(vM.y>.5){ s.alb=vec3(.004); s.metal=0.; s.rough=.04; s.emi=vec3(.10,.22,.34)*pow(1.-nv,2.); return; }
  float g=atan(o.z,-o.y+.2)*21., gm=smoothstep(.12,.55,pale)*(1.-fin)*smoothstep(1.5,5.,o.x)*smoothstep(12.9,11.,o.x); float cr=cos(g); s.N=normalize(s.N+normalize(cross(s.N,vec3(1.,0.,0.))+1e-4)*sin(g)*.42*gm); 
  vec4 a=nz(o*.040+vI.x*.13), b=nz(o*.115+a.xyz*.35); float dust=smoothstep(.42,.72,b.x*.65+a.y*.5);
  vec3 back=mix(vec3(.010,.020,.070),vec3(.050,.016,.125),smoothstep(.35,.65,a.x)), low=vec3(.085,.17,.30)*(1.-.65*smoothstep(.2,-.8,cr)*gm); s.alb=mix(back,low,pale*.9)*(.75+.5*b.w); s.rough=.62;
  vec3 e=vec3(.05,.13,.42)*dust*(1.-pale)+vec3(.30,.06,.40)*smoothstep(.55,.75,b.y)*(1.-pale)*.6; 
  for(int i=0;i<2;i++){ vec3 q=o*(i==0?1.55:3.4)+float(i)*9.; vec3 c=floor(q), h=h33(c+3.); vec3 d=fract(q)-.25-.5*h; float r=mix(.07,.20,h.y*h.y); float st=smoothstep(r,r*.15,length(d))*step(i==0?.74:.80,h.x); float tw=.55+.45*sin(uTime*(1.5+4.*h.z)+h.y*40.); e+=mix(vec3(.55,.80,1.),vec3(1.,.82,.60),step(.8,h.z))*st*tw*(i==0?3.2:1.5)*(1.-.8*pale); }
  float side=abs(o.y-.25-.012*(o.x-2.)*(o.x-2.)*0.), row=(1.-fin)*smoothstep(.95,.2,abs(o.y+.35-.03*o.x))*step(abs(o.x+1.),9.); float dot_=smoothstep(.34,.10,length(vec2(fract(o.x*.62)-.5,(o.y+.35-.03*o.x)*.62*1.1))); float song=.35+1.65*pow(.5+.5*sin(uTime*3.2+o.x*.42+vI.x),4.); e+=vec3(.25,.95,1.)*row*dot_*song*2.1;
  e+=mix(vec3(.12,.42,1.),vec3(.62,.34,1.),a.w)*pow(1.-nv,2.6)*1.05+vec3(.05,.30,.46)*pale*(.25+.75*b.x)*(1.-.6*smoothstep(.2,-.8,cr)*gm)*.45; s.emi=hued(e)*vM.w; s.alb=hued(s.alb); s.ao=vC.a; }`;

// The sea: a disc of mist round the train, drifting by underneath
const SEA_VS = `in vec3 position; uniform vec4 uSea; uniform vec3 uB,uU,uT,uM; out vec3 vP; out vec2 vQ; out float vR; float swell(vec2 q){ return sin(q.x*.011+q.y*.007+uTime*1.1)*5.+sin(q.y*.019-q.x*.006-uTime*1.7)*3.; }
void main(){ vec2 q=position.xz; vR=length(q)/uSea.w; vQ=q+vec2(0.,uSea.y); float y=uSea.x+swell(vQ)*smoothstep(1.,.2,vR); vP=uM+uB*q.x+uU*y+uT*q.y; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const SEA_FS = HUE_GL + `in vec3 vP; in vec2 vQ; in float vR; uniform vec4 uSea; uniform vec3 uU; ${OUT}
void main(){ vec3 rd=normalize(vP); float d=length(vP), nv=abs(dot(rd,uU)), far=smoothstep(60.,900.,d); vec4 a=nz(vec3(vQ*.00042,uTime*.012)), b=nz(vec3(vQ*.0016+a.xy*.30,uTime*.022+.4)), c=nz(vec3(vQ*.0061+b.xy*.22,.7-uTime*.05));
  float mist=smoothstep(.30,.78,a.x*.62+b.w*.42+c.x*.12), web=pow(max(1.-abs(b.x-b.y)*3.,0.),6.)*(1.-.6*far)+pow(max(1.-abs(c.x-c.w)*2.2,0.),5.)*.38*(1.-far)*smoothstep(.35,.7,b.w);
  vec3 col=mix(vec3(.003,.012,.055),vec3(.008,.115,.225),mist)+vec3(.17,.02,.27)*smoothstep(.48,.74,a.y)*.75; col+=vec3(.08,.52,.70)*web*(.12+.95*mist);
  vec2 q=vQ*.085, i=floor(q); vec3 h=h33(vec3(i,3.)); float s=smoothstep(.13,.0,length(fract(q)-.2-.6*h.xy))*step(.70,h.z)*pow(.5+.5*sin(uTime*(2.+5.*h.x)+h.y*50.),3.); col+=vec3(.75,.92,1.)*s*2.6*smoothstep(520.,120.,d); vec2 q2=vQ*.018, i2=floor(q2); vec3 h2=h33(vec3(i2,8.)); col+=vec3(.7,.85,1.)*smoothstep(.10,.0,length(fract(q2)-.2-.6*h2.xy))*step(.70,h2.z)*(.55+.45*sin(uTime*3.+h2.x*40.))*3.2*smoothstep(2200.,500.,d);
  float al=uSea.z*smoothstep(1.,.45,vR)*(1.-exp(-(.05+.30*mist)/max(nv,.02)*(.55+.5*far))); al*=smoothstep(8.,40.,d); oCol=vec4(hued(col)*al*1.9,al*.80); }`;
const disc = (R, n = 46, m = 72) => { const p = [], I = []; for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) { const r = R * Math.pow(i / n, 2.1), a = j / m * TAU; p.push(Math.cos(a) * r, 0, Math.sin(a) * r); if (i < n) { const A = i * m + j, B = i * m + (j + 1) % m; I.push(A, A + m, B, B, A + m, B + m); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(I); return g; };

const DEEP = -74;
// size, beats, when it starts, and its way: seconds, right, up, ahead (all measured from the middle of the train)
const POD = [
  { s: 4.5, w: 2.1, ph: 0, bend: 1, way: path([[-.7, -104, -215, -12], [.25, -84, -92, 18], [1.15, -58, 14, 52], [2.0, -12, 57, 88], [2.85, 36, 47, 124], [3.7, 82, -20, 172], [4.5, 116, -120, 232], [5.3, 132, -220, 290]]) },
  { s: 1.45, w: 4.6, ph: 2.1, bend: .4, way: path([[-.4, 40, -168, -16], [.45, 31, -76, -10], [1.05, 25, -2, -6], [1.8, 23.5, 6.5, -7], [2.45, 27, 9, -1], [3.1, 45, 13, 34], [3.75, 66, 2, 88], [4.5, 98, -46, 156], [5.2, 120, -136, 220]]) },
  { s: 3.4, w: 2.5, ph: 4, bend: 1, way: path([[-.3, -300, -190, 170], [.75, -268, -74, 215], [1.55, -236, 14, 262], [2.3, -204, 40, 318], [3.1, -170, -6, 384], [3.9, -140, -100, 460], [4.8, -120, -200, 540]]) },
  { s: 3.0, w: 2.6, ph: 5.2, bend: 1, way: path([[.4, 330, -190, 380], [1.45, 300, -76, 440], [2.25, 272, 12, 500], [3.0, 244, 30, 566], [3.8, 214, -30, 640], [4.6, 190, -140, 720], [5.4, 170, -230, 800]]) },
  { s: 1.9, w: 3.7, ph: 1.2, bend: .8, way: path([[.2, -148, -170, 260], [1.0, -138, -78, 300], [1.6, -126, -10, 345], [2.2, -112, 6, 392], [2.8, -98, -34, 440], [3.5, -86, -110, 500], [4.4, -80, -180, 560]]) }
];

export class Whales {
  constructor(meet, g) { this.from = -.9; this.to = 4.6; this.own = []; }
  *build() {
    const R = this.R, geo = yield* this.meet.keepSlowly('whale', whale); yield; this.mat = this.meet.keep('whaleMat', () => propMaterial(R.env, { inst: true, noShadow: true, noHaze: true, anim: SWIM, user: SKIN, uniforms: HUED, grain: 0, rim: 0, kind: 'whale' }));
    this.set = copies(geo, POD.length, true); this.own.push(this.set); this.near.add(mesh(this.set, this.mat)); this.pods = POD.map(p => ({ ...p, at: V(), was: null, q: new THREE.Quaternion() })); this.a = V(); this.b = V(); this.d = V(); this.foam = [...hued([.22, .62, 1]), -.62]; yield;
    const u = this.u = this.meet.keep('seaU', () => ({ uSea: { value: new THREE.Vector4(DEEP, 0, 0, 3600) }, uB: { value: V() }, uU: { value: V() }, uT: { value: V() }, uM: { value: V() } }));
    const sea = this.meet.keep('sea', () => mesh(disc(3600), raw({ uniforms: { ...shared('uNoise', 'uTime'), ...u, ...HUED }, vertexShader: VS_HEAD + 'uniform float uTime;\n' + SEA_VS, fragmentShader: PREC + NOISE + SEA_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }), 5)); this.near.add(sea);
  }
  update(t, dt, C) {
    const R = this.R, { t: T, u: U, b: B } = R.midF, m = this.a.copy(R.mid).sub(C), sd = this.p.side, w = this.w ??= 0, lat = lerp(.60, 1, sstep(.75, 1.5, R.eng.asp)), P = R.train.puffs, on = Math.min(sstep(this.from, .6, t), 1 - sstep(3.35, 4.35, t)), w0 = t * 1.12 - .06;
    const u = this.u; u.uB.value.copy(B); u.uU.value.copy(U); u.uT.value.copy(T); u.uM.value.copy(m); this.run = (this.run ?? 0) + dt * 430; u.uSea.value.y = this.run; u.uSea.value.z = on;
    this.pods.forEach((p, i) => {
      const k = i === 1 ? lerp(.72, 1, clamp((lat - .6) / .4)) : lat, x = p.way(w0, this.b), y = p.way(w0 + .12, this.d), side = sd; const h = x.y; y.sub(x); const bx = x.x * k * side, dx = y.x * k * side / .12;
      p.at.copy(m).addScaledVector(B, bx).addScaledVector(U, x.y).addScaledVector(T, x.z); const f = this.d, vy = y.y / .12, vz = y.z / .12; f.set(0, 0, 0).addScaledVector(B, dx).addScaledVector(U, vy).addScaledVector(T, vz + 62 * Math.sqrt(p.s)); const lean = clamp(dx * .006, -.5, .5); facing(f, U, lean, p.q);
      this.set.put(i, p.at, p.s, p.q, [1, 1, 1 + .030 * p.bend * sstep(-120, 20, h)], 1, p.ph, p.w); const up = p.was !== null && (p.was - DEEP) * (h - DEEP) < 0 && Math.abs(h - p.was) < 60; p.was = h; // through the surface, one way or the other
      if (up || (p.wet = Math.max(0, (p.wet || 0) - dt)) > 0) { if (up) { p.wet = .32; R.meet.splash = Math.max(R.meet.splash || 0, i < 2 ? 1 : .4); } const n = up ? 26 : 3; for (let j = 0; j < n; j++) { const a = Math.random() * TAU, r = p.s * (1.5 + 3 * Math.random()), q = V().copy(R.mid).addScaledVector(B, bx + Math.cos(a) * r).addScaledVector(U, DEEP).addScaledVector(T, x.z + Math.sin(a) * r * 1.6), v = V().copy(T).multiplyScalar(R.v - 30).addScaledVector(U, p.s * (4 + 11 * Math.random())).addScaledVector(B, Math.cos(a) * p.s * 5).addScaledVector(T, Math.sin(a) * p.s * 5); P.now = R.time; P.emit(q, v, .7 + Math.random() * .8, p.s * .5, p.s * (1.1 + Math.random()), this.foam, .04); } }
    }); this.set.sent();
    const c = sstep(1.45, 1.95, t); this.look.copy(this.pods[1].at).lerp(this.pods[0].at, c); this.heed = sstep(.25, .7, t) * (1 - sstep(3.3, 3.8, t)); this.mood = t < 1.6 ? 'hail' : 'awe';
  }
  light(sp, t) { const k = sstep(-.5, .8, t) * (1 - sstep(3.4, 4.4, t)); sp.gnd.lerp(V(...hued([.05, .30, .42])), k * .8); }
}
