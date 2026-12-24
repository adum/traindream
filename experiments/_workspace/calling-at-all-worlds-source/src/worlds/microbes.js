import * as THREE from 'three';
import { propMaterial, propDepth } from '../gfx/materials.js';
import { Glows } from '../gfx/particles.js';
import { G, jamLook } from '../gfx/env.js';
import { V, copies, mesh, group, facing, like } from '../meet/tools.js';
import { Route, launchAngles, landingAngles } from '../route.js';
import { clamp, lerp, sstep, sstep5, smin, smax, Rng, TAU, PI } from '../lib/math.js';
import { dishWall, dishRim, PANE, EDGE, TINT } from './cellkit.js';
import { BEAR, CELL, DNA, FOLDED, KNOB, HOLE, MAW, SHUT, HULL, JELLY, hull } from './cellfolk.js';

// Everything in our dish that gets about, and what is so big that it has to be there from the start. Where each of them is depends only on the clock
// and on how far our train has come. `now` is that distance as the traffic counts it (see Route.evenly)
const Q = THREE.Quaternion, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), M = new THREE.Matrix4(), about = (ax, a) => new Q().setFromAxisAngle(ax, a), PACE = 42, HIDE = V(0, -400, 0), NONE = new Q(), WHITE = [1, 1, 1];
const { CORAL, PINK, HONEY, LEMON, LIME, JADE, AQUA, SEA, GRAPE, PLUM, CREAM } = TINT, basis = (x, y, z) => new Q().setFromRotationMatrix(M.makeBasis(x, y, z));
const SHOAL = [[20, 25, 1, 7], [-16, 33, .84, 10], [4, 50, 1.12, 8], [-44, 24, .62, 6.4], [46, 41, .72, 12]]; // the slippers: [metres in front of the middle of them, metres from the line, size, how high they swim]
const FALL = 1.2, EACH = .47, FIRST = .18, GENS = 4; // seconds: how long the drop falls, how long it takes a germ to become two, when the first does, how many times they do it
const STEP = 6.6, DOWN = .58; // the bear: how far a step takes it, and for how much of the time a paw is on the ground

export class Microbes {
  constructor(P) {
    this.P = P; const S = this.S = P.site; this.org = P.pos(S.mid, 0, 0); this.g = group(); this.g.matrix.makeTranslation(this.org.x, this.org.y, this.org.z); P.group.add(this.g); this.all = []; this.spare = []; this.mats = [];
    this.star = V(); this.heed = 0; this.mood = ''; this.inside = 0; this.pan = 0; this.patter = 0; this.clock = -1e9; this.gl = new Glows(3); this.g.add(this.gl.mesh);
  }
  *build() { // a piece at a time, for the train is on its way here and nothing may hold it up
    const { P, S } = this, { side } = S, r = new Rng(P.seed + 9), lod = P.q.lod ?? 1; yield; yield* this.wall(); yield; this.slips = this.set('slipper', lod > .4 ? SHOAL.length : 3, true, S.oars[0] - 100, S.oars[1] + 120); yield; yield* this.swallower(r, lod); yield; yield* this.dropping(r); yield; this.ladder(); yield;
    for (const [n, c, m] of [['body', 1, 'bearBody'], ['legs', 8, 'bearLeg'], ['paws', 8, 'bearPaw']]) this['b_' + n] = this.set(m, c, true, S.bear - 100, S.bear + 60);
    const g0 = S.gulp - MAW.half, g1 = S.gulp + MAW.half, d0 = this.land * PACE + this.from;
    this.cues = [[d0, 'plop', .5 * side], ...[0, 1, 2, 3].map(i => [d0 + (FIRST + EACH * (i + .45)) * PACE, 'split', .5 * side, i]), [S.oars[0] - 40, 'oars', -.6 * side], [S.oars[0] + 60, 'oars', -.6 * side], [g0 - 88, 'yawn', 0], [g0 + 6, 'swallow', 0], [g1 - 18, 'spat', 0], [S.bear - 66, 'bear', .5 * side], [S.zip[0] - 30, 'unzip', 0], [S.zip[0] + 34, 'unzip', 0]]; for (const q of this.all) q.sent();
  }
  // ---- helpers
  at(s, t, h) { return this.P.pos(s, t, h).sub(this.org); }
  by(s, o, h) { return this.at(s, this.P.Lat(s) + o, this.P.Hat(s) + h); } // from the rails: metres to the right, metres up
  face(s, t, yaw = 0) { const a = this.P.axes(s, t), q = basis(a.f, a.up, a.r); return yaw ? q.multiply(about(Y, yaw)) : q; }
  set(name, n, moving, s0, s1, light) { const P = this.P, d = P.models[name], g = copies(light && d.far || (P.q.lod ?? 1) < .4 && d.far || d.geo, n, moving), m = mesh(g, P.propMat(d), d.order || 0); this.g.add(m); let x = null; if (d.shadow !== false) { let h = g; if (d.far) { h = like(g, d.far); this.spare.push(h); } x = mesh(h, propDepth(true, d, P)); x.layers.set(1); this.g.add(x); } for (let i = 0; i < n; i++) g.put(i, HIDE, 0, NONE); g.see = sp => { m.visible = sp > s0 - 900 && sp < s1 + 90; if (x) x.visible = sp > s0 - 430 && sp < s1 + 110; }; this.all.push(g); return g; }
  // ---- the glass wall of our dish, and the holes in it for the line
  gap(dir) { // where the line goes in through the glass, or comes out again. Beyond the ends of our ride it is a curve in the air
    const { P, S } = this, c = P.pos(S.mid, 0, 0).normalize(), pts = Route.prototype.curve.call(null, P, dir > 0 ? P.ride : 0, 420, dir, dir > 0 ? launchAngles : landingAngles, P.k % 2 ? -1 : 1); let i = 0; while (i < pts.length - 2 && P.R * Math.acos(clamp(pts[i].p.clone().normalize().dot(c), -1, 1)) < S.rad) i++; const o = pts[i]; return { p: o.p.clone().addScaledVector(o.u, 6.5).sub(this.org), t: o.t, u: o.u };
  }
  *wall() {
    const { P, S } = this, near = (P.q.lod ?? 1) > .4, seg = near ? 288 : 160, th = S.mid / P.R, q = basis(V(Math.cos(th), -Math.sin(th), 0), V(Math.sin(th), Math.cos(th), 0), V(0, 0, 1)), gaps = this.gaps = [this.gap(-1), this.gap(1)], inv = q.clone().invert(), uGap = { value: gaps.map(o => { const p = o.p.clone().applyQuaternion(inv); return new THREE.Vector4(p.x, p.y, p.z, HOLE); }) };
    const pane = propMaterial(P.env, { inst: true, glaze: true, double: true, rim: 0, grain: 0, kind: 'wall', uniforms: { uGap }, user: 'uniform vec4 uGap[2]; ' + PANE.replace('GAPS', 'for(int i=0;i<2;i++) if(length(vO-uGap[i].xyz)<uGap[i].w) discard;') }), rim = propMaterial(P.env, { inst: true, glaze: true, rim: 0, grain: 0, kind: 'rim', uniforms: { uGap }, user: 'uniform vec4 uGap[2]; ' + EDGE.replace('GAPS', 'for(int i=0;i<2;i++) if(length(vO-uGap[i].xyz)<uGap[i].w) discard;') }); pane.depthWrite = false; this.mats.push(pane, rim); yield;
    this.shell = [dishWall, dishRim].map((f, j) => { const g = copies(f(S.rad, P.R, seg, 1.4, P.R), 1, false); g.put(0, V(), 1, q); const m = mesh(g, j ? rim : pane, j ? 5 : 6); this.g.add(m); this.all.push(g); return m; });
    // the glass stands upright, so the collar round a hole faces the middle of the dish
    const mid = P.pos(S.mid, 0, 0).normalize(), ring = this.set('collar', 2, false, -200, P.ride + 200); gaps.forEach((o, i) => { const out = o.p.clone().add(this.org); out.addScaledVector(mid, -out.dot(mid)).normalize(); ring.put(i, o.p, 1, facing(out, mid)); });
  }
  // ---- once a frame
  update(time, sp, C, now = sp) {
    if (sp < -4200 || sp > this.P.ride + 1800) { this.near(false); this.deep = 0; this.tinge(0); return; } this.near(true); const { P, S } = this, t = time; for (const g of this.all) g.see?.(sp); const cam = this.cam = p => p.clone().add(this.org).applyQuaternion(P.quat).add(P.center).sub(C), back = P.quat.clone().invert(), here = p => p.clone().add(C).sub(P.center).applyQuaternion(back).sub(this.org);
    // whatever is most worth looking at just now, for the passengers: where it is, how much it matters, what sort of thing, how long since it last did something, how far it has got
    this.heed = 0; this.mood = ''; this.beat = -99; this.part = 0; this.clock = now; this.see = (mood, w, p, beat = -99, part = 0) => { if (w > this.heed + .001) { this.heed = w; this.mood = mood; this.beat = beat; this.part = part; this.star.copy(cam(p)); } }; this.span = (a, b, c, d) => sstep(a, b, sp) * (1 - sstep(c, d, sp)); this.deck = here(G.uL0a.value); this.front = here(G.uL0b.value.clone().multiplyScalar(1.7).addScaledVector(G.uL0a.value, -.7)); { const w = here(V()).add(this.org).normalize(); this.camS = Math.atan2(w.x, w.y) * P.R; }
    this.drip(t, now, sp); this.row(t, now, sp); this.swallow(t, sp); this.amble(t, now, sp); this.zip(t, sp);
  }
  // Our own dish is there twice: with the globe, for the view from space, and in full with everything else that is near. One at a time
  near(on) { if (this.isNear === on) return; this.isNear = on; for (const g of this.P.home || []) g.instanceCount = on ? 0 : 1; }

  // ---- a drop from the giant dropper, with one germ in it that turns into two, and four, and before we are past there are sixteen
  *dropping(r) {
    const { P, S } = this, s = S.drop, t = P.Lat(s) + S.side * 30, h = P.ground(s, t); this.site = { s, t, h, tip: h + 25, q: this.face(s, t), p: this.at(s, t, h) }; this.from = S.drop + 36 - (FALL + FIRST + EACH * GENS) * PACE; this.land = FALL; this.tube = this.set('dropper', 1, false, s, s); this.brew = this.set('brew', 1, false, s, s); const lean = this.face(s, t, .4).multiply(about(Z, -.05)), tip = this.at(s, t, this.site.tip); this.tube.put(0, tip, 1, lean, WHITE); this.brew.put(0, tip, 1, lean, [.035, .30, .72]); this.water = this.set('water', 1 + 22, true, s, s); this.cells = this.set('cell', 1 << GENS, true, s, s); yield;
    // where they lie after each dividing: end to end at first, and then they shove each other aside until there is room
    const len = CELL.L + CELL.R; this.lay = [[[0, 0, .5]]]; this.half = []; this.kin = [[0]];
    for (let g = 0; g < GENS; g++) {
      const a = this.lay[g], b = []; for (const [x, z, a0] of a) for (const e of [-1, 1]) b.push([x + Math.cos(a0) * len * e, z + Math.sin(a0) * len * e, a0]); this.half.push(b.map(q => q.slice())); for (const q of b) q[2] += r.range(-.55, .55);
      for (let i = 0; i < 90; i++) { if (i % 30 === 29) yield; const f = b.map(() => [0, 0, 0]); for (let j = 0; j < b.length; j++) for (let k = j + 1; k < b.length; k++) for (const u of [-1.7, 0, 1.7]) for (const v of [-1.7, 0, 1.7]) { const A = b[j], B = b[k], ax = Math.cos(A[2]) * u, az = Math.sin(A[2]) * u, bx = Math.cos(B[2]) * v, bz = Math.sin(B[2]) * v, dx = A[0] + ax - B[0] - bx, dz = A[1] + az - B[1] - bz, d = Math.hypot(dx, dz) || .01, w = Math.max(0, 2.45 - d) * .22 / d; f[j][0] += dx * w; f[j][1] += dz * w; f[j][2] += (ax * dz - az * dx) * w * .16; f[k][0] -= dx * w; f[k][1] -= dz * w; f[k][2] -= (bx * dz - bz * dx) * w * .16; } b.forEach((q, j) => { q[0] += f[j][0] - q[0] * .004; q[1] += f[j][1] - q[1] * .004; q[2] += clamp(f[j][2], -.1, .1); }); } this.lay.push(b); this.kin.push(this.kin[g].flatMap(n => [n - .9 * .7 ** g, n + .9 * .7 ** g])); // a number to rock by, not far from its parent's
    }
    this.toss = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * TAU + r.range(-.1, .1), v: r.range(7, 11), u: r.range(9, 15), r: r.range(.22, .62) }));
  }
  drip(t, now, sp) {
    const { P, S, site: o } = this; if (sp > S.drop + 140) return; const T = (now - this.from) / PACE, L = T - FALL, up = Y.clone().applyQuaternion(o.q), W = this.water, c = this.cells, tw = L < 0 ? 0 : FALL * .8 + .27 * (1 - Math.exp(-L * 3)), tc = Math.cos(tw), ts = Math.sin(tw), put = (i, x0, z0, a0, y, n = 0) => { const x = x0 * tc - z0 * ts, z = x0 * ts + z0 * tc, a = a0 + tw, q = V(x, 0, z).applyQuaternion(o.q).add(o.p).addScaledVector(up, y + .05 * Math.sin(t * 2.3 + n * 1.7)); c.put(i, q, 1, o.q.clone().multiply(about(Y, -a)).multiply(about(X, .3 * Math.sin(t * .9 + n))), [.10, .62, .56], 1, n * .37); };
    if (T < 0) { const r = 2.4 + 2.6 * sstep(-6.5, 0, T), y = o.tip - o.h - r * 1.12 - .12 * Math.sin(t * 1.9) * sstep(-7, -1, T) * sstep(0, -1, T); W.put(0, o.p.clone().addScaledVector(up, y), r, o.q, WHITE, 1, 0, 1); put(0, 0, 0, .5 + .2 * Math.sin(T * .5), y - r * .1); }
    else if (L < 0) { const y = o.tip - o.h - 5.6 - (o.tip - o.h - 5.6 - 4.2) * (T / FALL) ** 2, k = Math.exp(-T * 5); W.put(0, o.p.clone().addScaledVector(up, y), 5, o.q, WHITE, 1, 0, k); put(0, 0, 0, .5 + T * .8, y - .3 - .2 * Math.exp(-T * 4)); }
    else { const e = 1 - Math.exp(-L * 4.2), R = lerp(5, 15.4, e), v = 2 * (o.tip - o.h - 9.8) / FALL, b = Math.exp(-L * v / 4.2), h = (2.9 + 6.3 * Math.exp(-L * v / 6.3)) * (1 + .10 * Math.exp(-L * 2.4) * (1 - Math.exp(-L * 8)) * Math.cos(L * 13)); W.put(0, o.p.clone().addScaledVector(up, 4.2 * b), R, o.q, WHITE, 1, 0, b - 1, (h - 4.2 * b) / R); // the top comes down as fast as it fell and slows, while the rest of it spreads
      const x = (L - FIRST) / EACH, g = clamp(Math.floor(x), 0, GENS), f = x < 0 ? 0 : g < GENS ? x - g : 0, sink = 1.05 + 2.85 * Math.exp(-L * v / 2.85), kin = this.kin; if (x < 0) put(0, ...this.lay[0][0], sink); else if (g >= GENS) this.lay[GENS].forEach((q, i) => put(i, ...q, sink, kin[GENS][i])); else { const a = this.lay[g], hf = this.half[g], b = this.lay[g + 1], e1 = sstep5(0, .58, f), e2 = sstep5(.42, 1, f); for (let i = 0; i < b.length; i++) put(i, ...lerp3(lerp3(a[i >> 1], hf[i], e1), b[i], e2), sink, lerp(kin[g][i >> 1], kin[g + 1][i], e2)); }
      for (let i = L < FIRST || !g && f <= 0 ? 1 : g >= GENS ? 1 << GENS : 2 << g; i < 1 << GENS; i++) c.put(i, HIDE, 0, NONE); }
    if (L < 0) for (let i = 1; i < 1 << GENS; i++) c.put(i, HIDE, 0, NONE);
    this.toss.forEach((q, i) => { const y = .4 + q.u * L - 11 * L * L, d = 4 + q.v * L; if (L < 0 || y < -.6) W.put(i + 1, HIDE, 0, NONE); else W.put(i + 1, V(Math.cos(q.a) * d, y, Math.sin(q.a) * d).applyQuaternion(o.q).add(o.p), q.r, o.q, WHITE, 1, i, 0); }); W.sent(); c.sent();
    const n = clamp(Math.floor((L - FIRST) / EACH + .55), 0, GENS), beat = L < 0 ? -99 : n ? L - FIRST - EACH * (n - .55) : L; this.see('drop', .9 * sstep(-3, -1, T) * (1 - sstep(.5, .8, L)), o.p.clone().addScaledVector(up, L < 0 ? 14 : 3), L < .9 ? L : -99); this.see('split', .9 * sstep(.4, .7, L) * (1 - sstep(S.drop + 52, S.drop + 74, sp)), o.p.clone().addScaledVector(up, 2), beat, n);
  }

  // ---- the slippers go our way at a little over half our pace, rolling as they go
  row(t, now, sp) {
    const { P, S, slips } = this, c = (S.oars[0] + S.oars[1]) / 2; if (sp > c + 420) return; let best = 1e9, bp = null; for (let i = 0; i < slips.instanceCount; i++) { const [d, off, size, h] = SHOAL[i], s = smin(smax(S.oars[0] - 82, c + .56 * (now - c), 50), S.oars[1] + 95, 50) + d, on = u => this.at(u, P.Lat(u) - S.side * (off + 2.6 * Math.sin(u / 33 + i * 1.9 + t * .1)), P.Hat(u) + h + 1.1 * Math.sin(u / 21 + i * 2.3 + t * .35)), p = on(s), q = facing(on(s + 3).sub(on(s - 3)), P.axes(s, 0).up).multiply(about(X, t * .42 + i * 2.1)); slips.put(i, p, size, q, [[.10, .60, .52], [.96, .46, .07], [.92, .16, .30], [.40, .70, .08], [.26, .30, .86]][i], 1, i * .7); const m = Math.abs(now - 34 - s); if (m < best) { best = m; bp = p; } } slips.sent();
    this.see('row', .8 * (1 - sstep(44, 84, best)) * sstep(S.oars[0] - 110, S.oars[0] - 60, sp), bp);
  }

  // ---- the amoeba lies across the line and takes the train for something to eat
  *swallower(r, lod) {
    const { P, S } = this, n = MAW.n, pts = Array.from({ length: n }, (_, j) => P.lineFrame(S.gulp + (j - (n - 1) / 2) * MAW.gap)), geo = this.skin = hull(lod > .4 ? 112 : 60, lod > .4 ? 72 : 40); yield; this.maw = { value: new THREE.Vector4() }; const uniforms = { uMaw: this.maw, uAx: { value: pts.map(f => f.p.clone().addScaledVector(f.u, MAW.high).sub(this.org)) }, uAu: { value: pts.map(f => f.u.clone()) } }, g = copies(geo, 1, false); g.put(0, V(), 1, NONE); this.all.push(g);
    this.hulls = [THREE.BackSide, THREE.FrontSide].map((sd, i) => { const m = propMaterial(P.env, { inst: true, glaze: true, double: true, anim: HULL, user: JELLY, grain: 0, rim: 0, kind: 'hull', uniforms }); m.side = sd; m.depthWrite = false; this.mats.push(m); const x = mesh(g, m, i ? 14 : 8.5); this.g.add(x); return x; });
    yield; // what is inside it: a nucleus, bubbles with half of somebody's dinner in them, and a great many grains
    const N = lod > .4 ? 130 : 54, a0 = S.gulp - 90, a1 = S.gulp + 90; this.kern = this.set('kernel', 1, true, a0, a1); this.bub = this.set('water', 4, true, a0, a1); this.eaten = ['jewel0', 'phage', 'jewel2', 'heap'].map(k => this.set(k, 1, true, a0, a1)); this.grain = this.set('knob', N, true, a0, a1); this.bits = [];
    for (let i = 0; i < N; i++) { const a = r.range(-.55, PI + .55), x = r.range(-.94, .94) * MAW.half * .92, R = MAW.R * Math.sqrt(Math.max(.05, 1 - Math.pow(Math.abs(x) / MAW.half, 3))), hi = Math.sin(a), d = R * lerp(hi > .2 ? .74 : .58, .95, r.next()); this.bits.push({ x, a, d, r: r.range(.16, .75) * (r.chance(.12) ? 2 : 1), c: r.pick([HONEY, LEMON, CORAL, GRAPE, PINK, LIME]), p: r.range(0, 9) }); }
    this.food = [[-34, .35, 16.5, 4.2], [26, 2.75, 17, 4.6], [48, .5, 14.8, 3.4], [-6, 2.55, 18, 3.5]];
  }
  swallow(t, sp) {
    const { P, S } = this, H = MAW.half, a = S.gulp - H, b = S.gulp + H; const on = sp > a - 900 && sp < b + 420; for (const h of this.hulls) h.visible = on; if (!on) { this.deep = 0; this.tinge(0); return; }
    const m = this.maw.value, cs = this.camS; m.x = sstep5(a - 104, a - 8, sp) * (1 - sstep5(a + 96, a + 150, sp)); m.y = sstep5(b - 96, b - 22, sp) * (1 - sstep5(b + 110, b + 170, sp)); m.z = sstep5(a - 150, a - 62, sp) * (1 - sstep5(a - 40, a + 34, sp)); m.w = sstep(a - 4, a + 20, sp) * (1 - sstep(a + 40, a + 110, sp)) + sstep(b - 24, b, sp) * (1 - sstep(b + 10, b + 90, sp));
    const w = this.deep = sstep(a + 6, a + 24, cs) * (1 - Math.exp(-Math.max(0, S.gulp + H * (1 - SHUT * m.y) - cs) / 150)); this.tinge(w); this.hush = this.span(a - 70, a - 40, b - 20, b + 10); this.ends = [-H * (1 - SHUT * m.x), H * (1 - SHUT * m.y)]; if (sp < a - 420 || sp > b + 130) return;
    const f0 = {}, spot = (x, an, d) => { const s = S.gulp + x, f = P.lineFrame(s); return f.p.clone().addScaledVector(f.u, MAW.high + Math.sin(an) * d).addScaledVector(f.b, Math.cos(an) * d).sub(this.org); };
    this.bits.forEach((o, i) => { const x = o.x + 2.4 * Math.sin(t * .31 + o.p), an = o.a + .05 * Math.sin(t * .4 + o.p * 2); this.grain.put(i, spot(x, an, o.d + .5 * Math.sin(t * .7 + o.p * 3)), o.r / KNOB, NONE, o.c, 1.25, o.p); }); this.grain.sent();
    this.kern.put(0, spot(8 + 2 * Math.sin(t * .2), S.side > 0 ? 2.5 : .64, 17.2), 5.6, about(V(.3, .8, .5).normalize(), t * .12), [.42, .10, .50], 1, .3); this.kern.sent(); this.food.forEach(([x, an, d, r], i) => { const p = spot(x + 1.6 * Math.sin(t * .27 + i * 2), S.side > 0 ? PI - an : an, d), q = about(V(.4, .7, .3 + i * .2).normalize(), t * .3 + i); this.bub.put(i, p, r, NONE, WHITE, 1, i, 0); const k = [1.25, .62, 1.35, .9][i], e = this.eaten[i]; e.put(0, p.clone().addScaledVector(Y.clone().applyQuaternion(q), [-2.2, -1.6, -1.9, -.9][i]), k, q, i === 3 ? HONEY : WHITE, 1, i, i === 0 ? 0 : 0); e.sent(); }); this.bub.sent();
    const inn = this.span(a - 6, a + 8, b - 26, b - 4), out = this.span(b - 20, b + 2, b + 52, b + 80); this.see('maw', .95 * this.span(a - 150, a - 100, a - 12, a + 4), spot(-H, PI / 2, 4), -99, m.x); this.see('inside', inn, spot(clamp(sp - S.gulp + 40, -H, H + 30), PI / 2, 9)); this.see('out', .9 * out, spot(H, PI / 2, 6));
  }
  // From inside we see the sky through raspberry jelly too, as much of it as there still is ahead of us
  tinge(w) {
    const a = this.P.env.air, K = ['zen', 'mid', 'hor', 'glow']; if (!this.plain) { if (!w) return; this.plain = K.map(k => a[k].clone()); this.jam = [V(.17, .006, .060), V(.34, .020, .10), V(.66, .080, .175), V(.3, .06, .10)]; } if (this.tinged === w) return; this.tinged = w; K.forEach((k, i) => a[k].copy(this.plain[i]).lerp(this.jam[i], w));
  }
  overhead(C) { const e = this.ends, { P, S } = this; if (!e || !this.hulls[0].visible) return; const f = this.jamF ||= P.lineFrame(S.gulp); jamLook([1.10, .32, .42], MAW.half, [.66, .080, .175], [.24, .010, .080], 150); G.uJam.value.set(1, e[0], e[1], MAW.R + 1.5); G.uJamT.value.copy(f.t).applyQuaternion(P.quat); G.uJamC.value.copy(f.p).addScaledVector(f.u, MAW.high).applyQuaternion(P.quat).add(P.center).sub(C); }

  // ---- the bear walks beside us for a while, on whichever paws are down, and puts one of them up to wave
  amble(t, now, sp) {
    const { P, S } = this, k0 = S.bear; if (sp < k0 - 1000 || sp > k0 + 190) return; const go = smax(-40, .16 * (now - k0), 26), s = k0 - 22 + go, off = S.side * 27, line = u => [u, P.Lat(u) + off], ph = go / STEP * TAU, wave = sstep5(k0 - 104, k0 - 62, sp) * (1 - sstep5(k0 + 44, k0 + 74, sp));
    const [bs, bt] = line(s), ax = P.axes(bs, bt), a = this.at(...line(s - 6), P.ground(...line(s - 6))), b = this.at(...line(s + 6), P.ground(...line(s + 6))), fw = b.clone().sub(a).normalize(), q = facing(fw, ax.up), up = Y.clone().applyQuaternion(q), rt = Z.clone().applyQuaternion(q), c = a.add(b).multiplyScalar(.5).addScaledVector(up, BEAR.tall + .18 * Math.sin(t * 1.3)), TAN = [.98, .60, .26], body = p => p.applyQuaternion(q).add(c);
    const near = -S.side; this.b_body.put(0, c, 1, q, TAN, 1, ph, near * .62 * sstep5(k0 - 128, k0 - 78, sp) * (1 - .3 * sstep(k0 + 40, k0 + 90, sp))); this.b_body.sent();
    BEAR.hips.forEach(([hx, hz], i) => { for (const z of [0, 1]) { const w = z ? 1 : -1, n = i * 2 + z, f0 = i * .22 + z * .5, hip = body(V(hx, BEAR.hipY + .16 * Math.sin(ph * 2 + hx * .35), hz * .92 * w + .75 * Math.sin(ph + hx * .20))), u = go / STEP + f0, m = Math.floor(u), f = u - m, foot = j => { const x = (j + DOWN / 2 - f0) * STEP - go + s + hx + (i === 3 ? -1.8 : i === 0 ? .9 : 0), [fs, ft] = line(x); return this.at(fs, ft + BEAR.spread * w * (i === 3 ? .8 : 1), P.ground(fs, ft + BEAR.spread * w)); }, e = f < DOWN ? 0 : (f - DOWN) / (1 - DOWN), F = foot(m); if (e) F.lerp(foot(m + 1), sstep5(0, 1, e)).addScaledVector(up, 1.8 * Math.sin(PI * e) ** 2); let toe = fw;
      if (i === 0 && w === near && wave > 0) { const g = body(V(hx + 3.6, 1.6 + 1.0 * Math.sin(t * 7.4), (hz + 4.4 + 1.5 * Math.sin(t * 7.4 + .6)) * w)); F.lerp(g, wave); toe = fw.clone().lerp(up, .85 * wave).normalize(); }
      const d = hip.clone().sub(F), l = d.length(); d.divideScalar(l); const y = d, x = fw.clone().addScaledVector(y, -fw.dot(y)).normalize(), zz = V().crossVectors(x, y); this.b_legs.put(n, hip, 1, basis(x, y, zz), TAN, 1, n * .3, 0, l * .96); const lift = i === 0 && w === near ? wave : 0, py = up.clone().lerp(rt.clone().multiplyScalar(-w), .75 * lift).normalize(), px = toe.clone().addScaledVector(py, -toe.dot(py)).normalize(); this.b_paws.put(n, F, 1, basis(px, py, V().crossVectors(px, py)).multiply(about(Y, i === 3 ? PI * .92 * -w : .25 * -w)), TAN, 1, n * .3); } }); this.b_legs.sent(); this.b_paws.sent();
    this.see('bear', .85 * this.span(k0 - 130, k0 - 84, k0 + 44, k0 + 74), c.clone().addScaledVector(fw, 10));
  }

  // ---- the ladder of life, wound up in the air over the line. The train undoes it like a zip: the ladder has to turn to let its sides go, the rungs
  // part and fold back, and the two sides come down to the left and the right of us. Seen from the train it always looks the same, however fast it runs through
  ladder() {
    const { P, S } = this, n = Math.round((S.zip[1] - S.zip[0]) / DNA.step), [a, b] = S.zip, r = new Rng(P.seed + 77); this.steps = Array.from({ length: n }, (_, j) => { const s = a + j * DNA.step, f = P.lineFrame(s); return { s, t: f.t.clone(), u: f.u.clone(), b: f.b.clone(), p: f.p.clone().sub(this.org), k: r.int(0, 3) }; }); this.sides = this.set('side', (n - 1) * 2, true, a, b); this.knobs = this.set('knob', n * 2, true, a, b); this.teeth = [0, 1].map(i => this.set('rung' + i, n, true, a, b));
  }
  zip(t, sp) {
    const { S, steps } = this, [a, b] = S.zip; if (sp < a - 900 || sp > b + 170) return; const last = [null, null], PAIR = [[CORAL, LIME], [LIME, CORAL], [HONEY, AQUA], [AQUA, HONEY]], W = 4, FORK = 31, wound = x => DNA.turn / DNA.step * (x > 80 ? x : W * Math.log1p(Math.exp(x / W))), free = wound(a - sp - FORK), turn = d => wound(d - FORK) - free;
    steps.forEach((o, j) => {
      const d = o.s - sp, th = turn(d), tw = (turn(d + DNA.step) - turn(d - DNA.step)) / 4, z = Math.sqrt(Math.max(0, FOLDED ** 2 - (DNA.r * Math.sin(tw)) ** 2)) / Math.cos(tw), y = lerp(DNA.low, DNA.high, sstep(4, 35, d)), open = 2.72 * sstep5(37, 11, d);
      for (const i of [0, 1]) {
        const e = th + i * PI, c = Math.cos(e), s = Math.sin(e), R = o.b.clone().multiplyScalar(c).addScaledVector(o.u, s), T = o.b.clone().multiplyScalar(-s).addScaledVector(o.u, c).multiplyScalar(i ? -1 : 1), p = o.p.clone().addScaledVector(o.u, y).addScaledVector(R, DNA.r + ((j + i) % 2 ? z : -z)); this.knobs.put(j * 2 + i, p, 1, NONE, i ? PINK : SEA, 1.1, j * .3);
        if (last[i]) this.sides.put((j - 1) * 2 + i, last[i], 1, facing(p.clone().sub(last[i]), o.u), CREAM, 1, j * .3); last[i] = p; const x = R.multiplyScalar(-Math.cos(open)).addScaledVector(T, Math.sin(open)); this.teeth[(o.k + i) % 2].put(j, p, 1, basis(x, V().crossVectors(o.t, x), o.t), PAIR[o.k][i], 1, j * .3);
      }
    }); for (const g of [this.sides, this.knobs, ...this.teeth]) g.sent();
    const m = steps[clamp(Math.round((sp + 40 - a) / DNA.step), 0, steps.length - 1)]; this.see('zip', .9 * this.span(a - 90, a - 46, b - 4, b + 40), m.p.clone().addScaledVector(m.u, DNA.high));
  }
  dispose() { this.tinge(0); for (const g of this.spare) g.free(); for (const g of this.all) g.free(); this.skin?.dispose(); this.gl.mesh.geometry.dispose(); this.gl.mesh.material.dispose(); this.g.removeFromParent(); }
}
const lerp3 = (a, b, k) => a.map((x, i) => lerp(x, b[i], k));
