import { propMaterial, raw } from '../gfx/materials.js';
import { Plumes } from '../train/capsule.js';
import { Glows } from '../gfx/particles.js';
import { frameObj } from '../route.js';
import { BANK, BELLS, podAt, wingAt } from '../train/model.js';
import { TAU, clamp, lerp, sstep, sstep5 } from '../lib/math.js';
import { THREE, V, group } from './tools.js';

const DS = 4, N = 4096;
// Another railway: its own samples in its own texture, laid out just as ours is, so that everything
// that bends along our line (rails, glass, flames, carriages) bends along this one instead.
class Line {
  constructor() { const t = this.tex = new THREE.DataTexture(new Float32Array(1024 * 12 * 4), 1024, 12, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; this.d = new Float64Array(N * 9); this.org = V(); this.u = { uPath: { value: t }, uPathI: { value: new THREE.Vector4(0, DS, N, 0) }, uPathO: { value: V() } }; }
  // shape(x, f, p, u): where the line is, given ours there (f) and how far along we are (0 to 1)
  *lay(route, a, b, shape) {
    const n = this.n = Math.min(N - 2, Math.ceil((b - a) / DS)), d = this.d, f = frameObj(), p = V(), u = V(), t = V(), q = V(), T = this.tex.image.data; this.a = a; route.at((a + b) / 2, f); this.org.copy(f.p);
    for (let i = 0; i <= n; i++) { route.at(a + i * DS, f); shape(i / n, f, p, u); d.set([p.x, p.y, p.z, u.x, u.y, u.z], i * 9); if (i % 400 === 399) yield; }
    for (let i = 0; i < N; i++) { const k = clamp(i, 0, n), k0 = Math.max(0, k - 1) * 9, k1 = Math.min(n, k + 1) * 9; t.set(d[k1] - d[k0], d[k1 + 1] - d[k0 + 1], d[k1 + 2] - d[k0 + 2]).normalize(); u.fromArray(d, k * 9 + 3); q.crossVectors(t, u).normalize(); u.crossVectors(q, t); const x = i & 1023, y = (i >> 10) * 3, set = (r, v, w) => { const j = ((y + r) * 1024 + x) * 4; T[j] = v.x; T[j + 1] = v.y; T[j + 2] = v.z; T[j + 3] = w; }; set(0, p.fromArray(d, k * 9).sub(this.org), 1); set(1, t, 9999); set(2, u, 2); if (i <= n) d.set([u.x, u.y, u.z, t.x, t.y, t.z], i * 9 + 3); if (i % 800 === 799) yield; }
    this.tex.needsUpdate = true;
  }
  at(s, o) {
    const x = clamp((s - this.a) / DS, 0, this.n - 1.001), i = Math.floor(x), w = x - i, a = i * 9, b = a + 9, d = this.d, w2 = w * w, w3 = w2 * w, h = 3 * w2 - 2 * w3, L = Math.hypot(d[b] - d[a], d[b + 1] - d[a + 1], d[b + 2] - d[a + 2]), g0 = (w3 - 2 * w2 + w) * L, g1 = (w3 - w2) * L;
    o.p.set(lerp(d[a], d[b], h) + g0 * d[a + 6] + g1 * d[b + 6], lerp(d[a + 1], d[b + 1], h) + g0 * d[a + 7] + g1 * d[b + 7], lerp(d[a + 2], d[b + 2], h) + g0 * d[a + 8] + g1 * d[b + 8]); o.u.set(lerp(d[a + 3], d[b + 3], w), lerp(d[a + 4], d[b + 4], w), lerp(d[a + 5], d[b + 5], w)); return o;
  }
}

// Someone else's train, as good as ours: it borrows every mesh of our own, and only the livery is new
class Twin {
  constructor(ride) {
    this.ride = ride; const T = ride.train, env = ride.env, g = this.group = group(); this.line = new Line(); this.f = frameObj(); this.a = frameObj(); this.b = frameObj(); this.m = new THREE.Matrix4(); const L = this.line.u;
    const u = this.u = { uHead: { value: 0 }, uClose: { value: 1 }, uHeat: { value: 0 }, uSeal: { value: -999 }, uStarN: { value: 1 }, uEngine: { value: 1 }, uHoop: { value: V() } }; this.flame = { value: V() };
    const twin = (mesh, own = {}) => { const m = mesh.material, x = new THREE.Mesh(mesh.geometry, raw({ uniforms: { ...m.uniforms, ...own, ...L }, vertexShader: m.vertexShader, fragmentShader: m.fragmentShader, defines: { ...m.defines }, transparent: m.transparent, depthWrite: m.depthWrite, side: m.side, blending: m.blending, blendSrc: m.blendSrc, blendDst: m.blendDst, blendEquation: m.blendEquation })); x.frustumCulled = false; x.matrixAutoUpdate = false; x.renderOrder = mesh.renderOrder - 1; g.add(x); return x; };
    twin(ride.track.rails); twin(ride.track.web); for (const m of [T.cap.inner, T.cap.outer, T.cap.gold]) twin(m, u);
    this.livery = { value: V() }; const paint = `uniform vec3 uLivery,uHoop; void user(inout Surf s){ float hi=max(s.alb.r,max(s.alb.g,s.alb.b)), lo=min(s.alb.r,min(s.alb.g,s.alb.b)), b=smoothstep(.02,.10,s.alb.b-max(s.alb.r,s.alb.g)), pale=smoothstep(.45,.62,lo)*(1.-s.metal)*step(vM.z,.05); s.alb=mix(s.alb,uLivery*s.alb.b*4.4,b); s.alb=mix(s.alb,uLivery*.45+.03,pale); s.alb=mix(s.alb,uHoop*hi,s.metal*.92); s.emi+=s.alb*b*.22; }`;
    this.mat = propMaterial(env, { onTrain: true, noShadow: true, grain: .05, grainScale: .3, rim: .35, user: paint, uniforms: { uLivery: this.livery, uHoop: u.uHoop }, glowGain: 1.3 }); const add = (geo, m = this.mat) => { const x = new THREE.Mesh(geo, m); x.matrixAutoUpdate = false; x.frustumCulled = false; g.add(x); return x; };
    this.cars = Object.values(T.cars).map(c => ({ m: add(c.m.geometry), at: c.at, b: c.b })); this.star = add(T.star.geometry, T.star.material); this.pods = T.pods.map(p => { const q = { m: add(p.m.geometry), at: p.at, s: p.s }; podAt(q, 1); return q; }); this.bank = this.cars[this.cars.length - 1].m; this.fixed = [T.bells, ...T.wings.map(w => w.m), T.bub, T.bubF].map((x, i) => ({ m: add(x.geometry, x === T.bub ? x.material : this.mat), l: new THREE.Matrix4(), s: [0, 1, -1][i] })); this.fixed.forEach((x, i) => { if (x.s) { wingAt({ m: { matrix: x.l }, s: x.s }, 1); } else if (i > 2) x.l.makeTranslation(BANK.seat[0], BANK.y + 1.07, 0); });
    this.keyed = Object.fromEntries(Object.keys(T.cars).map((k, i) => [k, this.cars[i]])); const folk = T.crew.twin(); folk.matrixAutoUpdate = false; folk.frustumCulled = false; g.add(folk);
    this.pl = new Plumes(ride, 9, { TINT: 1 }, { ...L, uFlame: this.flame }); this.pl.mesh.renderOrder = 29; g.add(this.pl.mesh); this.gl = new Glows(3); this.gl.mesh.renderOrder = 49; g.add(this.gl.mesh);
  }
  frame(s, h, o) { const { a, b, line } = this; line.at(s + h, a); line.at(s - h, b); o.p.copy(a.p).add(b.p).multiplyScalar(.5); o.t.copy(a.p).sub(b.p).normalize(); o.u.copy(a.u).add(b.u).normalize(); o.b.crossVectors(o.t, o.u).normalize(); o.u.crossVectors(o.b, o.t); return o; }
  // the front of the train at S on its own line
  drive(S, C) {
    const R = this.ride, f = this.f, m = this.m, L = this.line; L.u.uPathO.value.copy(L.org).sub(C); const put = (o, h, y = 0, z = 0) => { this.frame(S - o, h, f); return m.makeBasis(f.t, f.u, f.b).setPosition(f.p.addScaledVector(f.u, y).addScaledVector(f.b, z).sub(C)); };
    for (const c of this.cars) c.m.matrix.copy(put(c.at, c.b)); this.star.matrix.copy(put(14.35, 1.7, 3.05)); this.gl.set(0, f.p, 5, [1, .62, .24], .8, 1); for (const p of this.pods) p.m.matrix.copy(put(p.at, 1.6)).multiply(p.l);
    for (const x of this.fixed) x.m.matrix.copy(this.bank.matrix).multiply(x.l); put(BANK.at + 4, .4, BANK.y); this.gl.set(1, f.p, 9, this.flame.value.toArray(), .8); const [w, k0] = R.train.crew.other(this.keyed); this.gl.set(2, V(...w), k0 > 0 ? 2.6 : 0, [.8, .93, 1], 2.4 * k0);
    const fl = .92 + .08 * Math.sin(R.time * 37), P = this.pl; P.set(0, -BANK.at - 3.05, BANK.y, 0, .80, 34, .95 * fl, .4); for (let k = 0; k < 4; k++) { const [y, z] = BELLS[k], p = this.pods[k]; P.set(k + 1, -BANK.at - 2.38, BANK.y + y, z, .30, 12, .6 * fl, .7 + k * .17); P.set(k + 5, -p.at - 2.3, p.y, p.z, .46, 17, .7 * fl, .2 + k * .2); } P.commit(S - L.a, 1); this.u.uHead.value = S - L.a;
  }
}

// paint, hoops, flames
const LIVERY = [[[.52, .014, .012], [.80, .87, .96], [.08, .85, .80]], [[.012, .21, .075], [.96, .50, .30], [1, .20, .62]], [[.62, .27, .008], [.40, .45, .62], [.50, .32, 1]], [[.23, .014, .27], [1, .62, .50], [.30, 1, .22]], [[.52, .09, .17], [.92, .94, 1], [.20, .50, 1]], [[.02, .26, .32], [.98, .72, .30], [1, .36, .16]]];
// Ways for one line to meet another. Each says where the other line runs, x being how far along the meeting we are,
// and where its train is from ours: metres ahead at each moment.
const WAYS = {
  // swings in beside ours, draws level, and bends away towards some other world
  beside: { shape: (e, side, high) => (x, f, p, u) => { const a = clamp(1 - x / .40), b = clamp((x - .66) / .34), k = a * a * a + b * b * b; p.copy(f.p).addScaledVector(f.b, side * (e.off + 1400 * k)).addScaledVector(f.u, high * (4 + 560 * k)); u.copy(f.u).addScaledVector(f.b, -side * .10); }, lead: x => lerp(-60, 14, sstep(.15, .42, x)) + 130 * sstep(.58, 1, x), far: 28, heed: x => sstep(.33, .41, x) * (1 - sstep(.62, .70, x)) },
  // winds once round ours like a vine, wheels always outwards: up one side, over the top upside down, and down the other
  round: { shape: (e, side) => (x, f, p, u) => { const a = clamp(1 - x / .30), b = clamp((x - .80) / .20), k = a * a * a + b * b * b, q = side * (-2.25 + (TAU + .9) * sstep5(.20, .88, x)), r = 21 + 1300 * k, c = Math.sin(q), s = -Math.cos(q); p.copy(f.p).addScaledVector(f.b, c * r).addScaledVector(f.u, 1.5 + s * r); u.set(0, 0, 0).addScaledVector(f.b, -c).addScaledVector(f.u, -s); }, lead: x => lerp(-34, 40, sstep(.10, .55, x)) + 210 * sstep(.62, 1, x), heed: x => sstep(.24, .32, x) * (1 - sstep(.72, .80, x)) }
};
export class Express {
  constructor(meet, g) { this.from = -2.2; this.to = 6; this.way = WAYS[g.meet.id === 'twist' ? 'round' : 'beside']; }
  *build() {
    const wide = this.wide = sstep(.8, 1.5, this.R.eng.asp); this.off = lerp(18.5, 25, wide); const X = this.X = this.meet.keep('twin', () => new Twin(this.R)), g = this.g, p = this.p, a = this.a = g.space - 900, b = this.b = g.approach + 1300; [X.livery.value, X.u.uHoop.value, X.flame.value].forEach((o, i) => o.set(...LIVERY[(p.v + (p.id === 'twist' ? 1 : 0)) % LIVERY.length][i])); yield; yield* X.line.lay(this.R.route, a, b, this.way.shape(this, p.side, p.v % 2 ? -1 : 1)); this.near.add(X.group);
  }
  update(t, dt, C) {
    const R = this.R, x = (R.S - this.a) / (this.b - this.a), X = this.X; X.group.visible = x > 0 && x < 1; if (!X.group.visible) { this.heed = 0; return; } X.drive(R.S + this.way.lead(x) + (this.way.far || 0) * (1 - this.wide), C); const P = X.cars[2].m.matrix.elements; this.look.set(P[12], P[13], P[14]); this.heed = this.way.heed(x); this.mood = 'hail'; this.x = x;
  }
}
