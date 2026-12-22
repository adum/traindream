import { Mesher } from '../lib/mesher.js';
import { propMaterial } from '../gfx/materials.js';
import { Rng, TAU, PI, clamp, lerp, sstep, hexLin, mixc, mulc } from '../lib/math.js';
import { THREE, V, copies, mesh, specks, aboard } from './tools.js';

// Somebody's festival: thousands of paper lanterns let go into the dark, all drifting the same way, and the
// train slowly overtaking them.
const DRIFT = 390, LONG = 2050, PAPERS = [
  [['#ff9a3d', 9], ['#ffb84f', 7], ['#ff6a3a', 4], ['#ff5d7a', 3], ['#ffd98a', 3], ['#5fe0d0', 1.2], ['#b98cff', 1.2]],
  [['#7fc8ff', 7], ['#a98cff', 6], ['#5fe0d0', 5], ['#d8e8ff', 3], ['#ffb84f', 1.5]],
  [['#ff5d9a', 9], ['#ff9ad0', 6], ['#ffd0e0', 3], ['#ffb84f', 3], ['#b98cff', 2]],
  [['#ff4d4d', 4], ['#ffb02e', 4], ['#ffe45c', 3], ['#4fe08a', 4], ['#3fb8ff', 4], ['#b06bff', 4]],
  [['#ffd98a', 9], ['#ffb84f', 5], ['#fff0d0', 4], ['#ff8a3a', 2]],
  [['#5fe0a0', 7], ['#5fe0d0', 6], ['#b6f26b', 3], ['#ffd98a', 3]],
].map(p => p.map(([c, w]) => [hexLin(c), w]));
function sky(d) { const m = new Mesher(), n = d ? 20 : 10; m.tint([1, 1, 1]).mat(.7).lathe(d ? [[.60, 0], [.76, .42], [.92, .95], [1.0, 1.45], [.97, 1.85], [.80, 2.16], [.48, 2.36], [0, 2.42]] : [[.60, 0], [.94, 1.0], [.98, 1.8], [.60, 2.3], [0, 2.42]], n, { crease: 9, wave: a => 1 + .045 * Math.cos(a * 4) }); m.tint([.25, .12, .05]).torus(.60, .035, n, 4); if (d) { for (const a of [0, PI / 2]) m.push(0, .02, 0, { ry: a }).box(1.18, .025, .025, { mid: true }).pop(); m.tint([1, .9, .7]).mat(.4, 0, .9).push(0, .02, 0).lathe([[.13, 0], [.16, .10], [.07, .34], [0, .46]], 8).pop(); } return m.build(); }
function globe(d) { const m = new Mesher(), n = d ? 22 : 10, k = d ? 18 : 6, p = []; for (let i = 0; i <= k; i++) { const a = lerp(.32, PI - .32, i / k); p.push([Math.sin(a) * 1.06 * (1 + (d ? .022 * Math.cos(i * PI) : 0)), 1.22 - Math.cos(a) * 1.0]); } m.tint([1, 1, 1]).mat(.6).lathe(p, n, { crease: 9 }); m.tint([.10, .05, .03]).mat(.4); m.push(0, .20, 0).cyl(.36, .36, .12, n).pop().push(0, 2.13, 0).cyl(.36, .30, .12, n).pop(); if (d) { m.push(0, 2.4, 0, { rx: PI / 2 }).torus(.15, .02, 12, 4).pop(); m.tint([.95, .55, .12]).mat(.6, 0, .25).tube([[0, .22, 0], [.02, -.25, 0]], .025, 4).push(.02, -.36, 0).ball(.09, 8, 6).pop(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; m.tube([[.02 + Math.cos(a) * .04, -.42, Math.sin(a) * .04], [.02 + Math.cos(a) * .09, -1.15, Math.sin(a) * .09]], .018, 3); } } return m.build(); }
const SWAY = `void anim(inout vec3 p,inout vec3 n,float ph){ float a=.10*sin(uTime*1.1+ph)+.04*sin(uTime*2.7+ph*2.), b=.09*cos(uTime*.9+ph*1.7); p.y-=2.4; p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy; p.zy=mat2(cos(b),sin(b),-sin(b),cos(b))*p.zy; p.y+=1.2+.5*sin(uTime*.8+ph*3.); }`;
const PAPER = `void user(inout Surf s){ vec3 c=vC.rgb; if(vM.z>.05||vC.r+vC.g<.3*vI.y) return; float h=vO.y*.42, nv=abs(dot(s.N,-normalize(vP))); float fl=.90+.07*sin(uTime*11.+vI.x*17.)+.05*sin(uTime*23.+vI.x*5.); vec2 q=vec2((h-.20)*1.25,(1.-nv)*.62); float heart=exp(-dot(q,q)*5.2); vec4 g=nz(vO*.45+vI.x*3.1), f=nz(vec3(vO.x*1.7,vO.y*.35,vO.z*1.7)+vI.x); float paper=.74+.36*g.x+.22*(f.x-.5);
  vec3 hot=mix(c,vec3(1.,.86,.52),heart*.62); s.emi=hot*(.16+1.55*heart+.16*nv)*paper*fl*vM.w*1.25*mix(.3,1.,smoothstep(12.,80.,length(vP))); s.alb=c*.42; s.trans=0.; s.rough=.85; }`;

export class Lanterns {
  constructor() { this.from = -1.5; this.to = 5.0; }
  *build() {
    const R = this.R, r = new Rng(this.p.seed), q = R.q.density, wide = clamp(R.eng.asp, .7, 1.7), geo = this.meet.keep('lantern', () => ({ s1: sky(1), s0: sky(0), g1: globe(1), g0: globe(0) })), sets = { s1: [], s0: [], g1: [], g0: [] }, HUES = PAPERS[this.p.v], W = HUES.reduce((a, h) => a + h[1], 0), mean = HUES.reduce((a, [c, w]) => a.map((x, i) => x + c[i] * w), [0, 0, 0]), top = Math.max(...mean); this.air = this.p.v ? [mulc(mean, .60 / top), mulc(mean, .56 / top), mixc([1.4, 1.2, 1.1], mulc(mean, 1.4 / top), .6)] : [[.60, .27, .10], [.58, .24, .07], [1.5, 1.05, .70]]; yield;
    const n = Math.round(420 + 900 * q), halo = this.halo = specks(n, { soft: 2.6, core: .7 }), mid = this.mid = []; let k = 0;
    for (let i = 0; i < n; i++) {
      const u = r.next(), rad = 13.5 + 430 * Math.pow(u, 1.55), a = r.range(0, TAU), x = r.range(90, LONG), y = Math.sin(a) * rad * .72 + (Math.sin(a) > 0 ? 1.5 : -3), z = Math.cos(a) * rad * wide * .82; if (Math.hypot(y - 2, z) < 11 || Math.hypot(y - 8, z - 6.5 * this.p.side) < 14.5) { i--; continue; } // clear of the train, and of the camera
      let w = r.next() * W, h = 0; while (w > HUES[h][1]) w -= HUES[h++][1]; const c = mixc(HUES[h][0], [1, .8, .5], r.range(0, .18)), s = lerp(1.15, 2.7, r.next() ** 1.6) * (1 + rad / 420), glo = r.chance(.42), near = rad < 62; sets[(glo ? 'g' : 's') + (near ? 1 : 0)].push([V(x, y, z), s, c, r.range(.8, 1.25), r.range(0, TAU)]);
      halo.put(k++, x, y + s * .1, z, s * 3.4, c.map(v => v * .17), r.next()); if (near && rad < 34) mid.push(V(x, y, z));
    } halo.sent(); yield; this.own = [halo]; this.mat = this.meet.keep('paper', () => propMaterial(R.env, { inst: true, noShadow: true, noHaze: true, anim: SWAY, user: PAPER, grain: 0, rim: 0, double: true, glowGain: 2, kind: 'paper' })); const Q = new THREE.Quaternion(), Y = V(0, 1, 0);
    for (const [key, list] of Object.entries(sets)) { if (!list.length) continue; const g = copies(geo[key], list.length); list.forEach(([p, s, c, k1, a], i) => g.put(i, p, s, Q.setFromAxisAngle(Y, a), c, k1, a * 1.7, 1)); this.own.push(g); this.near.add(mesh(g, this.mat)); yield; } this.near.add(halo); mid.sort((a, b) => a.x - b.x);
  }
  update(t, dt, C) {
    const x0 = -DRIFT * (t + .55); aboard(this.near, this.R, C, x0); const k = this.k = sstep(this.from, -.3, t) * (1 - sstep(4.3, this.to, t)); this.halo.u.uK.value = k; this.near.matrix.scale(V(1, 1, 1));
    // everybody watches the nearest one coming up
    let b = null; for (const p of this.mid) { const x = p.x + x0; if (x > -14 && x < 70) { b = p; break; } } if (b) { this.eyes ||= V(20, 8, 16); this.eyes.lerp(V(b.x + x0, b.y, b.z), 1 - Math.exp(-dt * 6)); } if (this.eyes) this.look.copy(this.eyes).applyMatrix4(this.near.matrix.clone().setPosition(this.R.mid.clone().sub(C))); this.heed = b || this.eyes ? sstep(.1, .8, t) * (1 - sstep(3.4, 4.0, t)) : 0; this.mood = 'reach';
  }
  light(sp, t) { const k = sstep(-.6, .7, t) * (1 - sstep(3.7, 4.6, t)), f = 1 + .10 * Math.sin(t * 13) * Math.sin(t * 5.3); const [a, b, c] = this.air; sp.key.lerp(V(...c), k * .7); sp.sky.lerp(V(...a).multiplyScalar(f), k * .85); sp.gnd.lerp(V(...b).multiplyScalar(f), k * .85); }
}
