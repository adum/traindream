import * as THREE from 'three';
import { propDepth } from '../gfx/materials.js';
import { Glows } from '../gfx/particles.js';
import { V, copies, mesh, group, facing } from '../meet/tools.js';
import { clamp, lerp, sstep, sstep5, smin, Rng, TAU, PI } from '../lib/math.js';
import { SHIP, SITE, WHEEL, GREAT, HOT } from './moonkit.js';

// Everything at the moon base that moves, and the things so tall that they have to be there from the start. Where each of them is
// depends only on the clock and on how far along the line our train has come, so a ship always comes down just as we go by.
// `now` is that same distance as the traffic counts it: see Route.evenly.
const Q = THREE.Quaternion, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), M = new THREE.Matrix4(), about = (ax, a) => new Q().setFromAxisAngle(ax, a), PACE = 42, HIDE = V(0, -400, 0), NONE = new Q();
const CARS = 7, LIVERY = [[.92, .93, .95], [1, .42, .10], [.92, .93, .95], [.12, .52, .56], [1, .66, .14], [.92, .93, .95], [.55, .60, .68]];

export class Works {
  constructor(P) {
    this.P = P; const S = this.S = P.site, { side } = S, far = -side; this.org = P.pos(P.ride * .5, 0, 0); this.g = group(); this.g.matrix.makeTranslation(this.org.x, this.org.y, this.org.z); P.group.add(this.g); this.all = [];
    const of = k => S.items.find(q => q.kind === k), one = (name, q, o = {}) => { const a = this.set(name, 1, false, q.s - (o.r ?? 60), q.s + (o.r ?? 60)); a.put(0, this.at(q.s, q.t, (q.h ?? 0) + (o.y || 0)), 1, this.face(q.s, q.t, o.yaw || 0), o.tint, o.glow); return a; };
    const great = of('great'), mine = of('mine'), smelt = of('smelt'), ore = S.ore; one('great', great, { r: 90 }); one('greatGlass', great, { r: 90 }); this.film = this.set('film', 2, true, great.s - 90, great.s + 90); this.great = great;
    // the mine: a hill with a bite out of it, the digger in the bite, and a belt up to the loader over the ore line
    const flip = side > 0 ? 0 : PI; one('quarry', mine, { yaw: flip, r: 230 }); one('digger', mine, { yaw: flip, r: 60 }); this.boom = this.set('boom', 1, true, mine.s - 60, mine.s + 60); this.wheel = this.set('wheel', 1, true, mine.s - 60, mine.s + 60); this.mine = mine; this.flip = flip;
    const lo = { s: ore.mine, t: ore.at(ore.mine), h: this.bed(ore.mine) }; one('loader', lo, { yaw: this.along(lo.s) }); const a = this.at(mine.s + 9, mine.t - side * 13, mine.h + 3.4), b = this.at(lo.s, lo.t, lo.h + 16.6), belt = this.set('belt', 1, false, mine.s - 60, mine.s + 60); belt.put(0, a, 1, facing(b.clone().sub(a), P.axes(mine.s, mine.t).up));
    // the works, where the ore ends up
    one('furnace', smelt, { yaw: side * PI / 2 }); const hall = this.set('hall', 2, false, ore.smelt - 40, ore.smelt + 40); [-19, 19].forEach((d, i) => { const s = ore.smelt + d; hall.put(i, this.at(s, ore.at(s), this.bed(s)), 1, this.face(s, ore.at(s), this.along(s))); });
    // the dome that is going up, and the crane with the next pane of it. Both stand so that the gap faces the line
    const R = S.rise, dir = Math.atan2(side * .87, -.5), yaw = Math.atan2(SITE.slot[2], SITE.slot[0]) - dir, cs = R.s + Math.cos(dir) * 47, ct = R.t + Math.sin(dir) * 47; one('rise', R, { yaw }); one('riseGlass', R, { yaw }); one('mast', { s: cs, t: ct, h: R.h }); for (const k of ['jib', 'trolley', 'hook', 'rope', 'slotFrame', 'slotGlass']) this[k] = this.set(k, 1, true, R.s - 80, R.s + 80);
    const mp = this.at(cs, ct, R.h), mq = this.face(cs, ct), dq = this.face(R.s, R.t, yaw), slot = this.at(R.s, R.t, R.h).add(V(...SITE.slot).applyQuaternion(dq)), rel = slot.clone().addScaledVector(Y.clone().applyQuaternion(dq), 7).sub(mp).applyQuaternion(mq.clone().invert()); this.crane = { mp, mq, dq, slot, up: Y.clone().applyQuaternion(dq), b0: Math.atan2(rel.z, rel.x), reach: Math.hypot(rel.x, rel.z), y0: rel.y, s: R.s };
    one('tower', S.tower, { r: 30 }); this.radar = this.set('radar', 1, true, S.tower.s - 30, S.tower.s + 30); if (S.dish) this.dish = this.set('dish', 1, true, S.dish.s - 20, S.dish.s + 20); if (S.print) { one('print', S.print, { r: 30 }); this.bridge = this.set('bridge', 1, true, S.print.s - 30, S.print.s + 30); this.nozzle = this.set('nozzle', 1, true, S.print.s - 30, S.print.s + 30); }
    this.dozer = this.set('dozer', 2, true, S.rise.s - 90, (S.print || S.rise).s + 60);
    // ships, one to a pad. land and lift are how far our train has come when each comes down and goes up
    const [p0, p1, p2, p3] = S.pads, k = P.ride; this.ships = [{ q: p0, land: p0.s - 58 }, { q: p1 }, { q: p2, lift: p2.s - 128 }, { q: p3, land: k * .47, lift: k - 142 }]; const n = 4, s0 = p2.s - 60, s1 = p3.s + 60; this.ship = this.set('ship', n, true, s0, s1); this.legs = this.set('leg', n * 4, true, s0, s1); this.rods = this.set('sleeve0', n * 12, true, s0, s1); this.door = this.set('door', n, true, s0, s1); this.flame = this.set('flame', n * 2, true, s0, s1); this.dust = this.set('dust', n, true, s0, s1);
    // the ore line: two trains with full tubs going down to the works, two coming back empty on the other track
    const r = new Rng(P.seed + 5); this.runs = [{ from: .20, pace: .5, start: ore.mine, end: ore.smelt + 32, z: 2.4, full: 1, to: 1 }, { from: .475, pace: .5, end: ore.smelt + 34, z: 2.4, full: 1, to: 1 }, { from: 1.015, pace: -.45, end: ore.mine - 30, z: -2.4, full: 0, to: -1, start: ore.smelt - 30 }, { from: .406, pace: -.45, end: ore.mine - 34, z: -2.4, full: 0, to: -1 }].map(o => ({ ...o, cols: Array.from({ length: CARS }, () => r.pick(LIVERY)), lead: r.pick([[.92, .93, .95], [1, .82, .30], [.62, .80, .92]]) })); const o0 = ore.a - 40, o1 = ore.b + 40; this.mule = this.set('mule', 4, true, o0, o1); this.tubs = this.set('tub', 4 * CARS, true, o0, o1); this.heaps = this.set('heap', 2 * CARS, true, o0, o1);
    // traffic on the road beside the line: it goes our way, and we go by it
    this.cars = [[.365, 0, 0], [.365, 13, 0], [.365, 28, 1], [.735, 0, 1], [.735, 17, 0], [.735, 30, 0]].map(([m, d, big]) => ({ m: m * k, d, big, col: r.pick([[.95, .95, .96], [1, .74, .30], [.70, .84, .90], [1, .55, .28]]) })); this.rover = this.set('rover', 4, true, -400, k); this.hauler = this.set('hauler', 2, true, -400, k);
    this.star = V(); this.heed = 0; this.mood = ''; this.films = [-99, -99]; this.roar = 0; this.pan = 0; this.weld = 0; this.inside = 0; this.gl = new Glows(14); this.g.add(this.gl.mesh); for (const q of this.all) q.sent();
  }
  // ---- helpers
  at(s, t, h) { return this.P.pos(s, t, h).sub(this.org); }
  face(s, t, yaw = 0) { const a = this.P.axes(s, t), q = new Q().setFromRotationMatrix(M.makeBasis(a.f, a.up, a.r)); return yaw ? q.multiply(about(Y, yaw)) : q; }
  bed(s) { return this.P.Hat(s) - .62; } // the ore line keeps level with ours
  along(s) { const o = this.S.ore; return -Math.atan((o.at(s + 2) - o.at(s - 2)) / 4); }
  set(name, n, moving, s0, s1) { const P = this.P, d = P.models[name], g = copies(d.geo, n, moving), m = mesh(g, P.propMat(d), d.order || 0); this.g.add(m); let x = null; if (d.shadow !== false) { x = mesh(g, propDepth(true, d, P)); x.layers.set(1); this.g.add(x); } for (let i = 0; i < n; i++) g.put(i, HIDE, 0, NONE); g.see = sp => { m.visible = sp > s0 - 1500 && sp < s1 + 90; if (x) x.visible = sp > s0 - 430 && sp < s1 + 110; }; this.all.push(g); return g; }
  // Halfway between two bogies, so that wagons take the bends one at a time
  wagon(x, z) { const { P, S } = this, o = S.ore, m = this.along(x), l = Math.cos(m), on = s => this.at(s + z * Math.sin(m), o.at(s) + z * l, this.bed(s) + .30), a = on(x - 2 * l), b = on(x + 2 * l); return { p: a.clone().add(b).multiplyScalar(.5), d: b.sub(a), l, u: P.axes(x, o.at(x)).up }; }
  // How far the wheels of vehicle i have turned, now that it is at p. Roads and rails wind and climb, so this goes by the ground it has really covered
  // and not by how far along the line that is
  spun(i, p, r) { const all = this.odo ||= [], o = all[i] ||= { p, a: 0 }, d = o.p.distanceTo(p); if (d < 5) o.a = (o.a + d / r) % TAU; o.p = p; return o.a; }
  // ---- once a frame
  update(time, sp, C, now = sp) {
    if (sp < -4200 || sp > this.P.ride + 1800) return; const { P, S } = this, t = time, T = s => (now - s) / PACE; for (const g of this.all) g.see(sp); const G = this.great, up = V(), cam = p => p.clone().add(this.org).applyQuaternion(P.quat).add(P.center).sub(C); let gi = 0; const glow = (p, size, c, k) => { if (gi < 14) this.gl.set(gi++, cam(p), k > .003 ? size : 0, c, k); };
    // whatever is most worth looking at just now, for the passengers: where it is, how much it matters, what sort of thing
    this.heed = 0; this.mood = ''; const see = this.see = (mood, w, p) => { if (w > this.heed + .001) { this.heed = w; this.mood = mood; this.star.copy(cam(p)); } }; { const x = sp - 26, m = S.items.find(q => q.kind === 'smelt'); see('green', sstep(G.s - 66, G.s - 44, x) * (1 - sstep(G.s + 60, G.s + 80, x)), this.at(x + 34, 9 * Math.sin(t * .8), G.h + 27)); see('sun', sstep(m.s - 170, m.s - 130, sp) * (1 - sstep(m.s - 6, m.s + 16, sp)), this.at(m.s, m.t, m.h + HOT)); }
    for (let i = 0; i < 2; i++) { const s = G.s + (i ? 1 : -1) * GREAT.film, a = (sp + 7 - s) / PACE; this.films[i] = a; this.film.put(i, this.at(s, 0, G.h), 1, this.face(s, 0), [1, 1, 1], 1, a > 0 ? a : -1); } this.film.sent();
    this.inside = sstep(-GREAT.film - 4, -GREAT.film + 10, sp - 16 - G.s) * (1 - sstep(GREAT.film - 4, GREAT.film + 14, sp - 16 - G.s)); // how much of our train has air round it again
    // the digger swings along the face it is cutting
    { const m = this.mine, y = this.flip - PI / 2 + .72 * Math.sin(t * .10), q = this.face(m.s, m.t, y), p = this.at(m.s, m.t, m.h + 5.6); this.boom.put(0, p, 1, q); this.wheel.put(0, p.clone().add(V(WHEEL.x, WHEEL.y, 0).applyQuaternion(q)), 1, q.clone().multiply(about(Z, -t * .85))); this.boom.sent(); this.wheel.sent(); }
    this.cranes(t, T(this.crane.s - 92), glow); this.fly(t, sp, now, glow); this.haul(t, now); this.drive(now);
    { const q = S.tower; this.radar.put(0, this.at(q.s, q.t, q.h + 25.9), 1, this.face(q.s, q.t, t * .8)); this.radar.sent(); } if (S.dish) { const q = S.dish; this.dish.put(0, this.at(q.s, q.t, q.h), 1, this.face(q.s, q.t, .6 * Math.sin(t * .09) + (S.side > 0 ? -2.4 : 2.4))); this.dish.sent(); }
    if (S.print) { const q = S.print, a = t * .24, x = -6 + 7.5 * Math.cos(a), z = 7.5 * Math.sin(a), f = this.face(q.s, q.t), p = this.at(q.s, q.t, q.h); this.bridge.put(0, p.clone().add(V(x, 0, 0).applyQuaternion(f)), 1, f); this.nozzle.put(0, p.clone().add(V(x, .45, z).applyQuaternion(f)), 1, f); this.bridge.sent(); this.nozzle.sent(); }
    [[S.rise, -52, 0], [S.print || S.rise, 27, 1.9]].forEach(([q, off, ph], i) => { const w = t * .17 + ph, x = 17 * Math.sin(w), s = q.s + (i ? x : off), tt = q.t + (i ? S.side * -off * .9 : S.side * x * .8); this.dozer.put(i, this.at(s, tt, P.ground(s, tt)), 1, this.face(s, tt, i ? 0 : -S.side * PI / 2)); }); this.dozer.sent();
    while (gi < 14) this.gl.set(gi++, HIDE, 0, [0, 0, 0], 0);
  }
  // T: seconds since the pane went home. Until then it is on its way there under the jib
  cranes(t, T, glow) {
    const c = this.crane, sway = .05 * Math.sin(t * .9) * (1 - sstep(-5, -1.5, T)), on = T < .9, b = c.b0 + 1.05 * (1 - sstep5(-12.5, -4.6, T)) - .75 * sstep5(3.6, 13, T), reach = lerp(lerp(42, c.reach, sstep5(-11, -4.2, T)), 34, sstep5(4, 12, T)), y = c.y0 + 13 * (1 - sstep5(-4.8, 0, T)) + 14 * sstep5(1.2, 5.5, T);
    const w = v => c.mp.clone().add(v.applyQuaternion(c.mq)), dx = Math.cos(b), dz = Math.sin(b), jq = c.mq.clone().multiply(about(Y, -b)); this.jib.put(0, w(V(0, 50.4, 0)), 1, jq); const tr = w(V(dx * reach, 51.7, dz * reach)), hk = w(V(dx * reach, y, dz * reach)), L = tr.distanceTo(hk) - .6; this.trolley.put(0, tr, 1, jq); this.hook.put(0, hk, 1, jq); this.rope.put(0, tr, .07, jq, [1, 1, 1], 1, 0, 0, L / .07);
    const pq = c.dq.clone().multiply(about(Y, (c.b0 - b) * (on ? 1 : 0) + sway)), pp = on && T < 0 ? hk.clone().addScaledVector(c.up, -7) : c.slot; this.slotFrame.put(0, pp, 1, T < 0 ? pq : c.dq); this.slotGlass.put(0, pp, 1, T < 0 ? pq : c.dq); for (const k of ['jib', 'trolley', 'hook', 'rope', 'slotFrame', 'slotGlass']) this[k].sent();
    this.see('build', sstep(-4.2, -3.2, T) * (1 - sstep(2.4, 3.2, T)), c.slot); const weld = this.weld = sstep(.8, 1.4, T) * (1 - sstep(9, 11, T)); if (weld > 0) for (let i = 0; i < 2; i++) { const f = .45 + .55 * Math.abs(Math.sin(t * (9.1 + i * 2.3)) * Math.sin(t * 3.7 + i)); glow(c.slot.clone().add(V(i ? 3 : -4, i ? 1.5 : -3.5, i ? 5 : -3).applyQuaternion(c.dq)), 3.4, [.62, .80, 1], weld * f * 1.5); }
  }
  fly(t, sp, now, glow) {
    const { P } = this, face = this.S.side > 0 ? PI : 0; this.roar = 0; this.ships.forEach((o, i) => {
      const q = o.q, T = o.land !== undefined ? (now - o.land) / PACE : 99, U = o.lift !== undefined ? (now - o.lift) / PACE : -99, A = 5.4, B = 6.2, D = 9; let h = 0;
      if (T < 0) h = T > -D ? .5 * A * T * T : .5 * A * D * D + A * D * (-T - D); if (U > 0) h = U < D ? .5 * B * U * U : .5 * B * D * D + B * D * (U - D); const gone = h > 1100, on = T < 0 ? 1 : U > -1.1 ? sstep(-1.1, -.1, U) : 1 - sstep(0, .35, T), legs = sstep5(-6.4, -3.4, T) * (1 - sstep5(1.4, 3.8, U)), door = sstep5(1.5, 4.2, T) * (1 - sstep5(-6.5, -3.8, U));
      const squash = T >= 0 ? .34 * (1 - Math.exp(-2.9 * T) * (Math.cos(6 * T) + 2.9 / 6 * Math.sin(6 * T))) * (1 - sstep(-.6, .5, U)) : 0, wob = Math.min(1, h / 30) * .02, s = q.s, tt = q.t, sq = this.face(s, tt, face + i * .0).multiply(about(X, wob * Math.sin(t * 1.3 + i))).multiply(about(Z, wob * Math.sin(t * 1.7 + i * 2))), p = this.at(s, tt, q.h + .1 + h - squash), size = gone ? 0 : 1, loc = v => p.clone().add(v.applyQuaternion(sq)); this.ship.put(i, p, size, sq, [1, 1, 1], 1);
      const drop = Math.acos(clamp(-(5.09 - squash) / SHIP.len, -1, 0)), a = lerp(SHIP.up, drop, legs);
      for (let k = 0; k < 4; k++) { const lq = about(Y, PI / 4 + k * PI / 2), hinge = V(SHIP.leg[0], SHIP.leg[1], 0).applyQuaternion(lq), q2 = lq.clone().multiply(about(Z, -a)); this.legs.put(i * 4 + k, loc(hinge.clone()), size, sq.clone().multiply(q2)); const knee = V(.1, SHIP.knee, 0).applyQuaternion(q2).add(hinge), top = V(SHIP.strut[0], SHIP.strut[1], 0).applyQuaternion(lq), d = knee.clone().sub(top), l = d.length(), rq = new Q().setFromUnitVectors(Y, d.clone().divideScalar(l)); d.divideScalar(l); for (let j = 0; j < 3; j++) { const z = [1, .74, .5][j], off = Math.max(0, l - 4) * j / 2; this.rods.put(i * 12 + k * 3 + j, loc(top.clone().addScaledVector(d, off)), size * z, sq.clone().multiply(rq), [1, 1, 1], 1, 0, 0, 1 / z); } }
      const dq = sq.clone().multiply(about(Y, PI / 2)); this.door.put(i, p.clone().add(V(2.72, 4.9, 0).applyQuaternion(dq)), size, dq.multiply(about(Z, -lerp(.06, 2.66, door)))); const pw = on * (gone ? 0 : 1), fl = .9 + .1 * Math.sin(t * 31 + i * 2); this.flame.put(i * 2, loc(V(0, 2.5, 0)), pw > .01 ? 24 * (.45 + .55 * pw) * fl : 0, sq, [1, 1, 1], pw, i * .37); this.flame.put(i * 2 + 1, loc(V(0, 2.5, 0)), pw > .01 ? 13 * pw * fl : 0, sq, [1, 1, 1], pw * 1.3, i * .37 + .5);
      if (i === 0) { this.ship0 = T; this.see('ship', sstep(-6, -5, T) * (1 - sstep(1.9, 2.9, T)), loc(V(0, 12, 0))); } if (i === 3) { this.ship3 = U; this.see('ship', sstep(-1, .2, U) * (1 - sstep(5, 6, U)), loc(V(0, 12, 0))); } { const dx = s - sp, d = Math.hypot(dx, tt, h), n = pw / (1 + (d / 150) ** 2); if (n > this.roar) { this.roar = n; this.pan = clamp(tt / (d + 20)) * .8; } } if (i === 2) this.ship2 = U; const low = pw * (1 - sstep(4, 46, h)); this.dust.put(i, this.at(s, tt, q.h + .1), low > .01 ? 1 : 0, this.face(s, tt, t * .05), [1, 1, 1], low * 1.15); glow(loc(V(0, .6, 0)), 34, [1, .62, .30], pw * .55);
    }); for (const g of [this.ship, this.legs, this.rods, this.door, this.flame, this.dust]) g.sent();
  }
  // The ore trains. They take ninety metres to come to a stand, and as long to get going
  haul(t, now) {
    const k = this.P.ride; let tub = 0, heap = 0; this.runs.forEach((o, i) => { let x = (o.from * k) + o.pace * now; if (o.to > 0) { x = smin(x, o.end, 90); if (o.start) x = -smin(-x, -o.start, 90); } else { x = -smin(-x, -o.end, 90); if (o.start) x = smin(x, o.start, 90); } x = clamp(x, this.S.ore.a + 6, this.S.ore.b - 6);
      const w = this.wagon(x, o.z), q = facing(o.to > 0 ? w.d : w.d.clone().negate(), w.u); this.mule.put(i, w.p, 1, q, o.lead, 1, this.spun(6 + i, w.p, .42)); for (let c = 0; c < CARS; c++) { const xc = x - o.to * (7.9 + c * 7.15) * w.l, v = this.wagon(xc, o.z), f = facing(o.to > 0 ? v.d : v.d.clone().negate(), v.u); this.tubs.put(tub, v.p, 1, f, o.cols[c], 1, this.spun(10 + tub++, v.p, .42)); if (o.full) this.heaps.put(heap++, v.p, 1, f, [1, 1, 1], .85 + .25 * Math.sin(t * 1.3 + c * 1.7 + i)); }
    }); this.mule.sent(); this.tubs.sent(); this.heaps.sent();
  }
  drive(now) {
    const { P, S } = this; let a = 0, b = 0; this.cars.forEach((o, i) => { const s = o.m + .32 * (now - o.m) + o.d, on = u => { const v = S.road(u); return this.at(u, v, P.ground(u, v) + .02); }, p0 = on(s - 1.9), p1 = on(s + 1.9), q = facing(p1.clone().sub(p0), P.axes(s, S.road(s)).up), p = p0.add(p1).multiplyScalar(.5), r = o.big ? 1 : .62; (o.big ? this.hauler : this.rover).put(o.big ? b++ : a++, p, 1, q, o.col, 1, this.spun(i, p, r)); }); this.rover.sent(); this.hauler.sent();
  }
  dispose() { for (const g of this.all) g.free(); this.gl.mesh.geometry.dispose(); this.gl.mesh.material.dispose(); this.g.removeFromParent(); }
}
