import { Mesher } from '../lib/mesher.js';
import { propMaterial } from '../gfx/materials.js';
import { Glows } from '../gfx/particles.js';
import { Rng, TAU, PI, clamp, lerp, sstep, hexLin } from '../lib/math.js';
import { THREE, V, copies, mesh, specks, facing } from './tools.js';

// The star fleet: old wooden ships under battened sails, rowing in time, on their way to somewhere else. The train runs
// through the middle of them and right under the keel of the biggest.
const B = x => 6.3 * Math.pow(Math.max(0, 1 - Math.abs(x) ** 2.8), .6) + .14, S = x => 2.7 + 2.6 * x * x + (x < -.45 ? 2.6 * ((-x - .45) / .55) ** 1.4 : 0) + (x > .55 ? 2.4 * ((x - .55) / .45) ** 1.8 : 0), KEEL = x => 5.4 * Math.pow(Math.max(0, 1 - Math.abs(x * .97) ** 3.4), .75);
const MASTS = [[15, 33, .82], [-1.5, 43, 1.08], [-17.5, 29, .70]], OARS = 9, OX = i => -14 + 3.6 * i;
function hull(d) {
  const m = new Mesher(), dark = hexLin('#5b2f1a'), mid = hexLin('#8a4a26'), gold = hexLin('#f0b44c'), red = hexLin('#a2281d'), teal = hexLin('#123f52'), cream = hexLin('#f3e2bd'); m.mat(.62);
  m.surf(d ? 26 : 14, d ? 44 : 18, (u, v) => { const x = v * 2 - 1, f = PI * u, c = Math.cos(f), s = Math.sin(f), up = S(x); return [x * 29 + (x > .6 ? 3.2 * ((x - .6) / .4) ** 2 * (1 - s) : 0), up - (up + KEEL(x)) * Math.pow(s, .82), B(x) * Math.sign(c) * Math.abs(c) ** .74]; }, { color: (u, v, p) => { const h = S(v * 2 - 1) - p[1]; return h < 1.0 ? [...teal, 1, [.5, 0, 0, 0]] : h < 1.45 ? [...gold, 1, [.3, 1, 0, 0]] : h < 3.0 ? [...red, .95, [.5, 0, 0, 0]] : [...(p[1] < -3 ? dark : mid), clamp(.75 + p[1] * .05), [.68, 0, 0, 0]]; } });
  // deck, a rail with lamps, and the lit keel that holds her up
  m.tint('#a8713f').mat(.8).surf(6, 24, (u, v) => { const x = v * 1.9 - .95; return [x * 29, S(x) - 1.0, B(x) * (u * 2 - 1) * -.95]; }, { flip: true }); m.tint([.25, .95, .90]).mat(.4, 0, .75).tube(Array.from({ length: 13 }, (_, i) => { const x = (i / 12 * 1.7 - .85); return [x * 29, -KEEL(x) - .05, 0]; }), .42, 6);
  for (const s of [-1, 1]) { m.tint(gold).mat(.3, 1).tube(Array.from({ length: 15 }, (_, i) => { const x = i / 14 * 1.86 - .93; return [x * 29, S(x) + .95, s * B(x) * .97]; }), .11, 5); for (let i = 0; i < 15; i++) { const x = i / 14 * 1.7 - .85; m.tint(gold).mat(.3, 1).beam([x * 29, S(x) - .4, s * B(x) * .97], [x * 29, S(x) + .95, s * B(x) * .97], .07, 4); if (i % 2) m.tint('#ffc56a').mat(.4, 0, .9).push(x * 29, S(x) + 1.3, s * B(x) * .97).ball(.30, 7, 5).pop(); } }
  // the captain's house at the stern with its great window, and the bowsprit
  const ys = S(-.8) - 1; m.tint(red).mat(.5).push(-22.6, ys, 0).box(9.4, 5.0, 7.4, { bevel: .25 }).pop(); m.tint(teal).mat(.45).push(-22.6, ys + 5.0, 0).box(10.8, .7, 8.8, { bevel: .2 }).pop().push(-22.6, ys + 5.7, 0).box(7.4, 1.5, 5.6, { bevel: .5 }).pop(); m.tint('#ffbe5c').mat(.3, 0, .62); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) m.push(-25.7 + i * 2.1, ys + 2.0, s * 3.74).box(1.35, 1.9, .12).pop(); for (let i = 0; i < 3; i++) m.push(-27.36, ys + 1.7, (i - 1) * 2.1).box(.12, 2.3, 1.5).pop();
  m.tint(mid).mat(.65).beam([27, S(.93) - .3, 0], [41, S(.93) + 4.6, 0], .55, 7, .2); m.tint('#ffc56a').mat(.4, 0, 1).push(-28.4, ys + 8.4, 0).ball(.95, 10, 8).pop().tint(gold).mat(.3, 1).beam([-27.4, ys + 5.6, 0], [-28.4, ys + 7.6, 0], .16, 5).push(-28.4, ys + 9.3, 0).cyl(.55, .02, .8, 8).pop();
  for (const [x, h, k] of MASTS) { m.tint(mid).mat(.65).beam([x, 1, 0], [x - h * .045, h + 3.4, 0], .62, 8, .22); m.tint(gold).mat(.25, 1).push(x - h * .046, h + 3.7, 0).ball(.55, 8, 6).pop(); if (d) for (let j = 0; j <= 6; j++) { const [a, b] = batten(x, h, k, j); m.tint('#6b3a1e').mat(.6).beam([...a, .12], [...b, .12], .20, 5, .11); } }
  if (d) { const r = new Rng(4); for (let i = 0; i < 12; i++) { const x = lerp(-.42, .72, (i + .5) / 12), s = i % 2 ? 1 : -1, y = S(x) - 1; m.tint(r.pick(['#e0502c', '#2c7fb8', '#f2c14a', '#3f9a6b', '#efe2c4', '#8b3fa0'])).mat(.7).push(x * 29, y, s * B(x) * .80).cyl(.42, .28, 1.35, 7).tint('#d9a27c').push(0, 1.62, 0).ball(.30, 7, 5).pop().tint(i % 3 ? '#a2281d' : '#f3e2bd').push(0, 1.76, 0).cyl(.32, .10, .30, 7).pop().tint('#d9a27c').beam([0, 1.2, 0], [s * .1, 2.2, s * .55], .10, 4).pop(); } }
  // oars; the shader swings everything marked as flexible about its own thole
  for (let i = 0; i < OARS; i++) for (const s of [-1, 1]) { const x = OX(i); m.tint('#c98d52').mat(.6, 0, 0, 1).beam([x, 1.2, s * 5.0], [x, -3.0, s * 21], .17, 5, .12); m.tint(cream).mat(.5, 0, .10, 1).surf(3, 6, (u, v) => { const l = lerp(19.5, 26, v), w = .95 * Math.pow(Math.sin(PI * clamp(.06 + v * .9)), .6); return [x + (u * 2 - 1) * w, 1.2 - (l - 5) * .2625, s * l]; }, { double: true }); }
  return m.build();
}
// a batten: from the leading edge, forward of the mast, up and back to the trailing edge; they fan out towards the top
function batten(x, h, k, j) { const u = j / 6, y0 = 6.5 + (h - 9) * u * .80, a = [x + (4.2 - 2.4 * u) * k, y0], f = .10 + .52 * u, l = (17.5 - 6.8 * u) * k; return [a, [a[0] - Math.cos(f) * l, a[1] + Math.sin(f) * l * .9]]; }
function sails(d) {
  const m = new Mesher(); for (const [x, h, k] of MASTS) {
    for (let j = 0; j < 6; j++) { const [a, b] = batten(x, h, k, j), [c, e] = batten(x, h, k, j + 1); m.mat(.8).surf(d ? 9 : 4, d ? 4 : 1, (u, v) => { const bow = Math.sin(PI * v), X = lerp(lerp(a[0], b[0], u), lerp(c[0], e[0], u), v), Y = lerp(lerp(a[1], b[1], u), lerp(c[1], e[1], u), v); return [X + bow * (u - .15) * -.0 + (u > .9 ? bow * .55 : 0), Y, (Math.sin(PI * Math.pow(u, .8)) * 2.3 + .35 * bow) * k]; }, { color: (u, v) => { const q = .80 + .20 * Math.sin(PI * v); return [q, q, q, 1]; } }); }
    // streamer from the truck; its length along is kept in the occlusion channel
    const px = x - h * .046, py = h + 3.2, L = 13 + 9 * k; m.mat(.7, 0, 0, 1).surf(d ? 18 : 8, 1, (u, v) => [px - u * L, py + (v - .5) * lerp(2.1, .12, u), 0], { color: u => [1, 1, 1, u] });
  } return m.build();
}
const ROW = `void anim(inout vec3 p,inout vec3 n,float ph){ if(aMat.w<.5) return; float z=sign(p.z), x0=floor((p.x+14.)/3.6+.5)*3.6-14., w=uTime*2.9+ph+x0*.055, a=.46*sin(w)*z, b=(.19*cos(w)+.04)*z; vec3 q=p-vec3(x0,1.2,z*5.6); float c=cos(b),s=sin(b); q.zy=vec2(c*q.z-s*q.y,s*q.z+c*q.y); n.zy=vec2(c*n.z-s*n.y,s*n.z+c*n.y); c=cos(a); s=sin(a); q.xz=vec2(c*q.x+s*q.z,c*q.z-s*q.x); n.xz=vec2(c*n.x+s*n.z,c*n.z-s*n.x); p=q+vec3(x0,1.2,z*5.6); }`;
const WOOD = `void user(inout Surf s){ if(vM.z>.05||vM.y>.5) return; float r=vO.y*1.25+.10*sin(vO.x*.21), e=abs(fract(r)-.5); vec4 g=nz(vec3(vO.x*.045,vO.y*.55,vO.z*.55)), h=nz(vec3(floor(r)*.37,vO.x*.018,.3)); float fw=clamp(length(vP)*.0011,.02,.4); s.alb*=(.70+.42*g.x+.32*(h.x-.5))*mix(1.,smoothstep(.0,.10+fw,.5-e)*.55+.45,1.-fw*2.); s.rough=clamp(s.rough+.2*(g.w-.5),.2,1.); }`;
const BILLOW = `void anim(inout vec3 p,inout vec3 n,float ph){ if(aMat.w>.5){ float l=aCol.a; p.z+=sin(l*7.-uTime*8.5+ph)*l*3.4; p.y+=cos(l*5.-uTime*6.3+ph*2.)*l*1.5-l*l*1.2; n.x+=cos(l*7.-uTime*8.5+ph)*.7; n=normalize(n); } else { float a=p.x*.21+p.y*.10+uTime*2.1+ph; p.z+=.38*sin(a); n.x-=.08*cos(a); } }`;
// cloth: lit through from behind, warm at the foot where the deck lamps shine, with a rising sun on the mainsail
const CLOTH = `void user(inout Surf s){ if(vC.a<.999&&vO.y>28.){ s.ao=1.; } vec4 g=nz(vO*.09+vI.x), w=nz(vec3(vO.xy*.9,.2)); float lamp=exp(-max(vO.y-5.,0.)*.085); vec2 q=vO.xy-vec2(-5.4,21.5); float r=length(q), a=atan(q.y,q.x), sun=smoothstep(4.0,3.75,r)+smoothstep(.22,.05,abs(r-4.75))*.9+smoothstep(.0,.25,cos(a*14.)-.2)*smoothstep(5.2,5.35,r)*smoothstep(7.4,7.2,r); sun*=step(abs(vO.x+5.),9.5)*step(vO.y,31.); vec3 c=mix(vC.rgb,vec3(1.,.90,.66),clamp(sun,0.,1.)*.92); s.alb=c*(.72+.36*g.x+.12*(w.x-.5)); s.ao=1.; s.rough=.85; s.trans=.95; s.emi=c*(vec3(1.,.62,.28)*lamp*.75+vec3(.22,.20,.24)*(.5+.6*g.y))*.62; }`;
// size, colour of the sails, phase, and where: right, up, ahead at two seconds, and how fast that changes
const FLEET = [
  [2.75, '#e8482a', 0, [22, 66, 214], [-34, -2, -128]], [1.9, '#f2a52c', 1.3, [-176, 8, 300], [-20, 3, -84]], [2.05, '#f4e3bf', 2.2, [236, 84, 400], [-44, 0, -96]], [1.8, '#1fa396', 3.4, [146, -118, 330], [-30, 2, -76]],
  [2.2, '#c93a6e', 4.1, [-352, 128, 640], [-26, 0, -92]], [2.0, '#e8482a', 5.0, [470, -40, 700], [-46, 0, -88]], [1.9, '#7a5bd0', .7, [-250, -176, 560], [-18, 4, -80]], [2.1, '#f2a52c', 2.9, [90, 214, 860], [-34, 0, -104]]
];
const WAKE = `uniform vec4 uShip[8]; uniform vec3 uBow,uSide,uTop; uniform float uRun;\nvoid anim(inout vec3 p,float ph){ int i=int(p.x+.5); float k=fract(p.y+uRun*.55+ph*.3), l=k*150.; vec4 s=uShip[i]; float w=1.5+l*.11; p=s.xyz-uBow*(s.w*20.+l*s.w*.7)+uSide*p.z*w*s.w*.55+uTop*(-s.w*3.+sin(ph*50.+k*5.)*w*.35*s.w); }`;

export class Regatta {
  constructor() { this.from = -2.2; this.to = 5; this.mood = 'hail'; this.fade = 1.1; }
  *build() {
    const R = this.R, K = (k, f) => this.meet.keep('re' + k, f), sh = this.sh = K('show', () => ({ value: 0 })), n = FLEET.length, r = new Rng(this.p.seed), M = (k, o) => K('m' + k, () => propMaterial(R.env, { inst: true, noShadow: true, noHaze: true, show: sh, sway: 0, grain: .1, rim: .35, glowGain: 1.2, kind: 're' + k, ...o }));
    const h1 = K('hull', () => hull(1)); yield; const h0 = K('hull0', () => hull(0)); yield; const s1 = K('sails', () => sails(1)), s0 = K('sails0', () => sails(0)); yield; const a = 4; this.sets = [[copies(h1, a, true), 'w', { anim: ROW, user: WOOD }, 0], [copies(h0, n - a, true), 'w', { anim: ROW, user: WOOD }, a], [copies(s1, a, true), 'c', { anim: BILLOW, user: CLOTH, double: true }, 0], [copies(s0, n - a, true), 'c', { anim: BILLOW, user: CLOTH, double: true }, a]]; for (const [g, k, o] of this.sets) this.near.add(mesh(g, M(k, o)));
    this.ships = FLEET.map(([s, c, ph, p, v], i) => ({ s, c: hexLin(c), ph, p, v, pos: V(), q: new THREE.Quaternion() })); if (this.p.v) { const cs = this.ships.map(x => x.c); this.ships.forEach((x, i) => { x.c = cs[(i + this.p.v) % n]; }); }
    this.u = K('u', () => ({ uShip: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uBow: { value: V() }, uSide: { value: V() }, uTop: { value: V() }, uRun: { value: 0 } })); const N = Math.round(120 + 280 * R.q.density) >> 3 << 3; this.wake = specks(N, { anim: WAKE, uniforms: this.u, soft: 2.4, core: 1.8 }); for (let i = 0; i < N; i++) this.wake.put(i, i % 8, r.next(), r.range(-1, 1), lerp(.5, 1.5, r.next() ** 2), [[.3, 1, .95], [1, .78, .42], [.6, .85, 1]][i % 3].map(x => x * .55), r.next()); this.wake.sent(); this.near.add(this.wake);
    this.gl = K('glow', () => new Glows(16)); this.near.add(this.gl.mesh); this.own = [...this.sets.map(x => x[0]), this.wake]; this.a = V(); this.f = V(); this.w = V(); yield;
  }
  update(t, dt, C) {
    const R = this.R, { t: T, u: U, b: Bn } = R.midF, m = this.a.copy(R.mid).sub(C), sd = this.p.side, k = this.sh.value = this.show.value, thin = lerp(.62, 1, sstep(.8, 1.5, R.eng.asp)), now = R.time, bow = this.f.set(0, 0, 0).addScaledVector(Bn, -sd * .86).addScaledVector(T, .50).normalize(), side = this.w.crossVectors(bow, U).normalize(), W = [1, 1, 1];
    this.ships.forEach((s, i) => { const x = t - 2, X = (s.p[0] + s.v[0] * x) * sd * (i ? thin : 1), Y = s.p[1] + s.v[1] * x + Math.sin(now * 1.15 + s.ph) * s.s * 1.1, Z = s.p[2] + s.v[2] * x; s.pos.copy(m).addScaledVector(Bn, X).addScaledVector(U, Y).addScaledVector(T, Z); facing(V().copy(bow).addScaledVector(U, Math.cos(now * 1.15 + s.ph) * .035), U, Math.sin(now * .9 + s.ph * 2) * .07 - .04 * sd, s.q); this.u.uShip.value[i].set(s.pos.x, s.pos.y, s.pos.z, s.s);
      this.gl.set(i * 2, V(-28.4, 13.2, 0).multiplyScalar(s.s).applyQuaternion(s.q).add(s.pos), 9 * s.s, [1, .58, .22], .55 * k, 0); this.gl.set(i * 2 + 1, V(0, -7, 0).multiplyScalar(s.s).applyQuaternion(s.q).add(s.pos), 21 * s.s, [.12, .80, .78], .20 * k, 0); });
    for (const [g, c, , o] of this.sets) { for (let j = 0; j < g.instanceCount; j++) { const s = this.ships[o + j]; g.put(j, s.pos, s.s, s.q, c === 'c' ? s.c : W, 1, s.ph, c === 'c' ? .95 : 0); } g.sent(); }
    this.u.uBow.value.copy(bow); this.u.uSide.value.copy(side); this.u.uTop.value.copy(U); this.u.uRun.value = now; this.wake.u.uK.value = k; const big = this.ships[0].pos; this.look.copy(big); this.heed = sstep(0, .6, t) * (1 - sstep(2.9, 3.4, t)); this.mood = t < 2.1 ? 'hail' : 'awe';
  }
  light(sp, t) { const k = sstep(.6, 1.8, t) * (1 - sstep(2.9, 3.8, t)); sp.sky.lerp(V(.16, .42, .44), k * .55); sp.gnd.lerp(V(.16, .12, .10), k * .5); }
}
