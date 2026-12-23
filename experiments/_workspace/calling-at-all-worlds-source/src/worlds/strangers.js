import * as THREE from 'three';
import { propDepth } from '../gfx/materials.js';
import { Glows } from '../gfx/particles.js';
import { G } from '../gfx/env.js';
import { V, copies, mesh, group, facing, like } from '../meet/tools.js';
import { clamp, lerp, sstep, sstep5, smin, smax, Rng, TAU, PI } from '../lib/math.js';
import { HOOP, STRIDE, COPY } from './oddfolk.js';

// Everything on Stranger Still that gets about, and what is so big that it has to be there from the start. Where each of them is
// depends only on the clock and on how far our train has come. `now` is that distance as the traffic counts it (see Route.evenly).
// Feet are worked out from the ground they have covered, so a foot that is down stays down.
const Q = THREE.Quaternion, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), M = new THREE.Matrix4(), about = (ax, a) => new Q().setFromAxisAngle(ax, a), PACE = 42, HIDE = V(0, -400, 0), NONE = new Q(), WHITE = [1, 1, 1];
const mix = (a, b, k) => a.clone().lerp(b, k);
// A limb of two bones, a and b long, from H to F, with its joint out toward `pole`
const joint = (H, F, a, b, pole) => { const d = F.clone().sub(H), l = clamp(d.length(), Math.abs(a - b) + .02, a + b - .02); d.normalize(); const c = (a * a + l * l - b * b) / (2 * a * l), w = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(); return H.clone().addScaledVector(d, a * c).addScaledVector(w, a * Math.sqrt(Math.max(0, 1 - c * c))); };
// The end of a limb L long that would like to be at F: it slows down as it runs out of reach, so the limb never snaps straight
const within = (H, F, L) => { const l = F.distanceTo(H), l0 = L * .86, m = L * .12; return l > l0 ? F.sub(H).multiplyScalar((l0 + m * (1 - Math.exp((l0 - l) / m))) / l).add(H) : F; };
// A curve from A, setting out along a, to B, arriving along b, that is L long: its handles are drawn out until it is
const curve = (A, a, B, b, h) => { const C = A.clone().addScaledVector(a, h), D = B.clone().addScaledVector(b, -h); return (t, o = V()) => { const u = 1 - t; return o.copy(A).multiplyScalar(u * u * u).addScaledVector(C, 3 * u * u * t).addScaledVector(D, 3 * u * t * t).addScaledVector(B, t * t * t); }; };
const measure = (f, n, out) => { const p = V(), q = f(0); let l = 0; if (out) out[0] = 0; for (let i = 1; i <= n; i++) { f(i / n, p); l += p.distanceTo(q); q.copy(p); if (out) out[i] = l; } return l; };
const drawn = (A, a, B, b, L) => { let lo = .2, hi = L * 1.2; for (let i = 0; i < 11; i++) { const m = (lo + hi) / 2; if (measure(curve(A, a, B, b, m), 14) < L) lo = m; else hi = m; } return curve(A, a, B, b, (lo + hi) / 2); };

const HOOPS = [[-15, 15.5, 1], [1, 11.8, .80], [13, 17.5, 1.16], [25, 12.6, .58], [36, 16, .92]]; // [metres in front of the pack, metres from the line, size]
const FEET = [[22, 32], [0, 38], [-22, 32], [-22, -32], [0, -38], [22, -32]], TURN = [0, 3, 1, 4, 2, 5]; // where a strider likes its feet, ahead and to the right (wide enough apart for the camera to follow the train between them), and in what order they take their steps
const STEP = 27, DOWN = .225, RINGS = 8, PUFF = .60, FACE = 1.3;

export class Strangers {
  constructor(P) {
    this.P = P; const S = this.S = P.site, k = P.ride, { side } = S, r = new Rng(P.seed + 9); this.org = P.pos(k * .5, 0, 0); this.g = group(); this.g.matrix.makeTranslation(this.org.x, this.org.y, this.org.z); P.group.add(this.g); this.all = []; this.spare = []; const L = s => P.Lat(s), H = s => P.Hat(s);
    // the great knot, standing in the ground with the line through the middle of it
    { const f = P.lineFrame(S.knot), a = this.set('great', 1, false, S.knot - 20, S.knot + 20); a.put(0, f.p.clone().addScaledVector(f.u, 11).sub(this.org), 1, new Q().setFromRotationMatrix(M.makeBasis(f.t, f.u, f.b)), WHITE, 1, .37); }
    this.waters(r); this.hoops = this.set('hoop', HOOPS.length, true, 0, k * .5);
    // striders: one over the line, the others out on the hills
    this.tall = [{ main: 1 }, { s0: k * .10, t: side * 190, v: .10, phase: .2 }, { s0: k * .52, t: -side * 215, v: .085, phase: .6 }].slice(0, (P.q.lod ?? 1) > .4 ? 3 : 2); const n = this.tall.length, a0 = -500, a1 = k + 700; for (const [name, c, model] of [['pod', 1], ['thigh', 6], ['shin', 6], ['foot', 6], ['bead', STRIDE.beads], ['face', 1], ['eyes', 2, 'eye1']]) this['t_' + name] = this.set(model || name, n * c, true, a0, a1);
    // the Copycat
    const c0 = k * .60, c1 = k * .99; for (const [name, c, model] of [['head', 1, 'copyHead'], ['segs', COPY.n, 'copySeg'], ['tail', 1, 'copyTail'], ['thighs', (COPY.n + 2) * 2, 'copyThigh'], ['shins', (COPY.n + 2) * 2, 'copyShin'], ['stalks', 2, 'eye0'], ['smoke', RINGS, 'puff']]) this['c_' + name] = this.set(model, c, true, c0, c1); this.road = new Map();
    // the hills that are not hills
    this.eyes = S.mounds.map((m, i) => { const h = P.ground(m.s, m.t) - m.R * .10, p = this.at(m.s, m.t, h), to = m.s - m.R * (m.wake ? 1.6 : .8), d = this.at(to, L(to), H(to)).sub(p), a = P.axes(m.s, m.t), yaw = Math.atan2(-d.dot(a.r), d.dot(a.f)); return { ...m, p, q: this.face(m.s, m.t, yaw), hue: r.next(), open: 262 - 70 * r.next(), ph: r.next() * 9 }; }); const e0 = Math.min(...S.mounds.map(m => m.s), 0) - 40, e1 = k * 1.2; for (const key of ['lidU', 'lidL', 'orb']) this[key] = this.set(key, this.eyes.length, true, e0, e1);
    this.kites = [[.10, 34, 25], [.13, -58, 31], [.34, -40, 27], [.37, 62, 36], [.56, -36, 30], [.74, 40, 27], [.78, 74, 38]].map(([a, d, h], i) => ({ s: k * a, d: d * side, h, ph: i * 1.7, size: r.range(.85, 1.5), col: r.pick([WHITE, [.35, 1, 1.3], [1.1, .7, 1.4]]) })); this.ribbon = this.set('ribbon', this.kites.length, true, 0, k);
    this.star = V(); this.heed = 0; this.mood = ''; this.inside = 0; this.lat = 0; this.gl = new Glows(3); this.g.add(this.gl.mesh);
    // what is heard, where: [how far along, what, on which side]
    this.pan = 0; this.patter = 0; this.cues = [[S.knot - 26, 'under', 0], [S.roll - 26, 'wheee', .7 * side], [S.roll + 40, 'wheee', .7 * side], [S.fall - 96, 'upward', 0], [S.fall - 6, 'upward', 0], [S.stride - 124, 'stilts', 0], [S.stride - 20, 'hello', 0], [S.stride + 40, 'stilts', 0], [k - 338, 'mimic', -.6 * side], ...this.eyes.filter(o => o.wake).map(o => [o.s - o.open + 40, 'lid', clamp((o.t - L(o.s)) / 90, -.8, .8)])]; for (const q of this.all) q.sent();
  }
  // ---- helpers
  at(s, t, h) { return this.P.pos(s, t, h).sub(this.org); }
  by(s, o, h) { return this.at(s, this.P.Lat(s) + o, this.P.Hat(s) + h); } // from the rails: metres to the right, metres up
  face(s, t, yaw = 0) { const a = this.P.axes(s, t), q = new Q().setFromRotationMatrix(M.makeBasis(a.f, a.up, a.r)); return yaw ? q.multiply(about(Y, yaw)) : q; }
  set(name, n, moving, s0, s1, light) { const P = this.P, d = P.models[name], g = copies(light && d.far || d.geo, n, moving), m = mesh(g, P.propMat(d), d.order || 0); this.g.add(m); let x = null; if (d.shadow !== false) { let h = g; if (d.far && !light) { h = like(g, d.far); this.spare.push(h); } x = mesh(h, propDepth(true, d, P)); x.layers.set(1); this.g.add(x); } for (let i = 0; i < n; i++) g.put(i, HIDE, 0, NONE); g.see = sp => { m.visible = sp > s0 - 1500 && sp < s1 + 90; if (x) x.visible = sp > s0 - 430 && sp < s1 + 110; }; this.all.push(g); return g; }
  // How far roller i has turned, now that it touches the ground at p: by the ground it has really covered
  spun(i, p, r) { const all = this.odo ||= [], o = all[i] ||= { p, a: 0 }, d = o.p.distanceTo(p); if (d < 5) o.a = (o.a + d / r) % TAU; o.p = p; return o.a; }
  // ---- water that falls up out of the pools, into islands that hang the wrong way up
  waters(r) {
    const { P, S } = this, c = S.fall, { side } = S, L = P.Lat(c), columns = [], isles = [[c - 4, 0, 47, 44, 9], [c - 8, 84, 38, 27, 3], [c + 20, -104, 54, 32, 4], [c + 100, 46, 29, 17, 1], [c - 108, -50, 25, 15, 1], [c + 84, -158, 60, 15, 0], [c - 190, 88, 58, 19, 0], [c + 60, 170, 74, 30, 0], [c - 70, -190, 66, 24, 0]].map(([s, o, h, R, n], i) => ({ s, t: L + o * side, h: P.Hat(c) + h, R, n, i })), wet = (s, t) => { let d = 1e3; for (const p of S.pools) d = Math.min(d, Math.hypot(p[0] - s, p[1] - t) - p[2]); return d; };
    const sets = [0, 1].map(j => this.set('islet' + j, isles.filter(o => o.i % 2 === j).length, false, c - 200, c + 200)), hung = []; isles.forEach(o => { const q = this.face(o.s, o.t, r.range(0, TAU)), p = this.at(o.s, o.t, o.h); sets[o.i % 2].put(o.i >> 1, p, o.R, q, WHITE, 1, r.next(), o.R);
      for (let j = 0, tries = 0; j < o.n && tries < 90; tries++) { const a = r.range(0, TAU), d = o.R * .50 * Math.sqrt(r.next()), s = o.s + Math.cos(a) * d, t = o.t + Math.sin(a) * d, w = o.R > 40 ? r.range(1.5, 3.4) : r.range(1.1, 2.2); if (wet(s, t) > -3 || Math.abs(t - P.Lat(s)) < 8.5 + w * 2 || columns.some(b => Math.hypot(b.s - s, b.t - t) < 5 + w + b.w)) continue; columns.push({ s, t, w, h: o.h - .02 * o.R, drops: 1 }); j++; }
      const n = Math.round(o.R * (o.R > 20 ? .85 : .6)); for (let j = 0; j < n; j++) { const a = r.range(0, TAU), d = o.R * Math.sqrt(lerp(.56, .86, r.next())), k = r.next(); hung.push({ s: o.s + Math.cos(a) * d, t: o.t + Math.sin(a) * d, h: o.h + .015 * o.R, kind: k < .50 ? 'gazer' : k < .72 ? 'bellows' : k < .86 ? 'loop0' : 'loop2', size: r.range(.9, 1.6) * (k < .72 ? 1.25 : .55) }); } });
    // the small pools blow bubbles of water
    const globes = S.pools.slice(6).map(p => ({ s: p[0], t: p[1], h: r.range(8, 15), R: Math.min(2.6, p[2] * .22) })); for (const g of globes) columns.push({ s: g.s, t: g.t, w: g.R * .42, h: g.h - g.R * .75, drops: 0 });
    const s0 = Math.min(...columns.map(q => q.s)) - 10, s1 = Math.max(...columns.map(q => q.s)) + 10, f = this.set('fall', columns.length, false, s0, s1), b = this.set('globe', globes.length, false, s0, s1), dr = this.set('drops', columns.filter(q => q.drops).length, false, c - 160, c + 160); let j = 0;
    columns.forEach((q, i) => { f.put(i, this.at(q.s, q.t, -.25), q.w, this.face(q.s, q.t, r.range(0, TAU)), WHITE, 1, r.next() * 9, q.h + .25, (q.h + .25) / q.w); if (q.drops) dr.put(j++, this.at(q.s, q.t, 0), 1, this.face(q.s, q.t, r.range(0, TAU)), WHITE, 1, r.next(), q.h); }); globes.forEach((g, i) => b.put(i, this.at(g.s, g.t, g.h), g.R, this.face(g.s, g.t), WHITE, 1, r.next()));
    for (const kind of ['gazer', 'bellows', 'loop0', 'loop2']) { const list = hung.filter(q => q.kind === kind), a = this.set(kind, list.length, false, c - 200, c + 200, true); list.forEach((q, i) => a.put(i, this.at(q.s, q.t, q.h), q.size, this.face(q.s, q.t, r.range(0, TAU)).multiply(about(X, PI)), kind === 'gazer' ? r.pick([[1, .42, .30], [1, .60, .24], [1, .42, .62]]) : WHITE, 1, r.next() * 6.28)); }
    this.isle = this.at(c - 4, L, P.Hat(c) + 34);
  }
  // ---- once a frame
  update(time, sp, C, now = sp) {
    if (sp < -4200 || sp > this.P.ride + 1800) return; const { P, S } = this, t = time; for (const g of this.all) g.see(sp); const cam = this.cam = p => p.clone().add(this.org).applyQuaternion(P.quat).add(P.center).sub(C), back = P.quat.clone().invert(), here = p => p.clone().add(C).sub(P.center).applyQuaternion(back).sub(this.org);
    // whatever is most worth looking at just now, for the passengers: where it is, how much it matters, what sort of thing
    this.heed = 0; this.mood = ''; const see = this.see = (mood, w, p) => { if (w > this.heed + .001) { this.heed = w; this.mood = mood; this.star.copy(cam(p)); } }, span = (a, b, c, d) => sstep(a, b, sp) * (1 - sstep(c, d, sp));
    this.deck = here(G.uL0a.value); this.front = here(G.uL0b.value.clone().multiplyScalar(1.7).addScaledVector(G.uL0a.value, -.7)); { const c = this.eyeAt = here(V()), w = c.clone().add(this.org).normalize(); this.camOff = Math.asin(w.z) * P.R - P.Lat(Math.atan2(w.x, w.y) * P.R); }
    see('knot', span(S.knot - 100, S.knot - 40, S.knot + 40, S.knot + 62), this.by(S.knot, 0, 40)); see('rise', span(S.fall - 120, S.fall - 60, S.fall + 62, S.fall + 96), this.isle);
    this.hush = span(S.stride - 185, S.stride - 145, S.stride + 24, S.stride + 64); // the driver shuts off steam there, so as not to blow smoke in anyone's face
    this.roll(now, sp); this.tall.forEach((o, i) => this.strider(o, i, t, now, sp)); for (const k in this) if (k.startsWith('t_')) this[k].sent(); this.copycat(t, now, sp); this.hills(t, now, sp);
    this.kites.forEach((o, i) => { const s = o.s + 20 * Math.sin(t * .22 + o.ph), q = this.face(s, 0, t * .35 + o.ph).multiply(about(X, .75 + .35 * Math.sin(t * .5 + o.ph))); this.ribbon.put(i, this.by(s, o.d + 11 * Math.sin(t * .31 + o.ph * 2), o.h + 4 * Math.sin(t * .43 + o.ph)), o.size, q, o.col, 1, o.ph); }); this.ribbon.sent();
  }
  // The hoops go our way at a little under half our pace, leaning into the bends
  roll(now, sp) {
    const { P, S } = this, G9 = 9.8, v = .45 * PACE; let best = 1e9, bp = null; HOOPS.forEach(([d, off, size], i) => { const s = S.roll + .45 * (now - S.roll) + d, behind = now - s, R = HOOP.R * size, on = u => { const t = P.Lat(u) + S.side * (off + 1.3 * Math.sin(u / 38 + i * 2.1)); let h = 0; for (const q of [-2.4, -1.2, 0, 1.2, 2.4]) h += P.ground(u + q * size, t) / 5; return this.at(u, t, h); }; if (behind > 130 || s < -300) { this.hoops.put(i, HIDE, 0, NONE); return; }
      const p = on(s), a = on(s - 7), b = on(s + 7), dir = b.clone().sub(a), up = P.axes(s, P.Lat(s)).up, r = V().crossVectors(dir, up).normalize(), pull = a.add(b).multiplyScalar(.5).sub(p).dot(r) * 2 / 49 * v * v, lean = Math.atan(pull / G9), q = facing(dir, up, lean), c = p.clone().addScaledVector(Y.clone().applyQuaternion(q), R); this.hoops.put(i, c, size, q.multiply(about(Z, -this.spun(i, p, R))), WHITE, 1, i * .4);
      const m = Math.abs(behind - 30); if (m < best) { best = m; bp = c; } }); this.hoops.sent(); if (bp) this.see('roll', .9 * (1 - sstep(38, 70, best)) * sstep(60, 110, sp), bp);
  }
  strider(o, i, t, now, sp) {
    const { P, S } = this, main = !!o.main, sec = now / PACE; let x, line, yaw, step, crouch = 0;
    // x: how far it has walked. line(x): where its body then is
    if (main) { const n = S.stride - 150; x = .06 * smax(0, n - now, 60); step = 9; line = u => [S.stride + u, P.Lat(S.stride + u)]; yaw = PI; crouch = sstep5(S.stride - 200, S.stride - 80, now) * (1 - sstep5(S.stride + 34, S.stride + 130, now)); } else { x = o.v * now + 200; step = 13; line = u => [o.s0 + u - 200, o.t]; yaw = 0; }
    const [s, tt] = line(x), ax = P.axes(s, tt), foot = (j, u) => { const [a, b] = line(u), s2 = a + (main ? -1 : 1) * FEET[j][0], t2 = b + (main ? -1 : 1) * FEET[j][1]; return [s2, t2, P.ground(s2, t2)]; }, plant = (j, n) => { const key = j, had = (o.had ||= {})[key]; if (had && had.n === n) return had; const ph = TURN[j] / 7.5, u = m => (m + .40 - ph) * step; return o.had[key] = { n, a: foot(j, u(n)), b: foot(j, u(n + 1)) }; };
    const legs = FEET.map((_, j) => { const q = x / step + TURN[j] / 7.5, n = Math.floor(q), f = q - n, e = plant(j, n), w = sstep5(.80, 1, f), lift = f > .8 ? Math.sin(PI * (f - .8) / .2) ** 2 : 0; return { s: lerp(e.a[0], e.b[0], w), t: lerp(e.a[1], e.b[1], w), h: lerp(e.a[2], e.b[2], w) + lift * 5 }; });
    const h = legs.reduce((a, l) => a + l.h, 0) / 6 + STRIDE.body - 6 * crouch + .35 * Math.sin(t * .9 + i * 2), body = this.at(s, tt, h).addScaledVector(ax.r, .5 * Math.sin(t * .6 + i)), bq = this.face(s, tt, yaw).multiply(about(Z, -.20 * crouch + .03 * Math.sin(t * .7 + i))).multiply(about(X, .04 * Math.sin(t * .53 + i))), loc = v => v.applyQuaternion(bq).add(body); this.t_pod.put(i, body, 1, bq, o.main ? WHITE : [.92, .95, 1], 1, i * .3);
    legs.forEach((l, j) => { const a = (j + .5) / 6 * TAU, hip = loc(V(Math.cos(a) * STRIDE.hip, -.9, Math.sin(a) * STRIDE.hip)), F = this.at(l.s, l.t, l.h + .72), out = F.clone().sub(hip); out.addScaledVector(ax.up, -out.dot(ax.up)).normalize(); const K = joint(hip, F, STRIDE.thigh, STRIDE.shin, ax.up.clone().multiplyScalar(1).addScaledVector(out, .7)), n = V().crossVectors(out, ax.up).normalize(); this.t_thigh.put(i * 6 + j, hip, 1, facing(K.clone().sub(hip), n), WHITE, 1, j * .2); this.t_shin.put(i * 6 + j, K, 1, facing(F.clone().sub(K), n), WHITE, 1, j * .2); this.t_foot.put(i * 6 + j, this.at(l.s, l.t, l.h), 1, this.face(l.s, l.t, j), WHITE, 1, j * .2); });
    // its face. The one over the line hangs its head down beside the rails, on the side the camera is not, and watches us go by
    const w = crouch, base = loc(V(4.9, .9, 0)), bf = X.clone().applyQuaternion(bq), up = ax.up; let P1, look; const P0 = body.clone().addScaledVector(bf, 14 + 1.2 * Math.sin(t * .5 + i * 3)).addScaledVector(up, 9 + 1.5 * Math.sin(t * .37 + i)).addScaledVector(ax.r, 2.6 * Math.sin(t * .29 + i * 2));
    if (main) { if (w < .001 || !this.lat) this.lat = this.camOff > 0 ? -1 : 1; const fs = s - 14.5, f = P.lineFrame(fs), th = 1.28 * Math.tanh((now - 30 - fs) / 17); P1 = this.by(fs, this.lat * (8.2 + .3 * Math.sin(t * 1.1)), 8.0 + .35 * Math.sin(t * .8)); look = f.b.clone().multiplyScalar(-this.lat * Math.cos(th)).addScaledVector(f.t, Math.sin(th)).addScaledVector(f.u, -.26); this.stoop = w; } else { P1 = P0; look = this.deck.clone().sub(P0); look.addScaledVector(up, -look.dot(up) * .5).normalize(); look.lerp(bf, 1 - .55 * sstep(-.95, -.1, look.dot(bf))); }
    look.normalize(); const f0 = mix(P0, P1, w), arrive = main ? mix(look, up.clone().multiplyScalar(-1).addScaledVector(look, .35), Math.min(1, w * 1.3)).normalize() : look, fq = facing(look, up, .18 * Math.sin(t * .8 + i) * (1 - w * .5)), end = f0.clone().addScaledVector(arrive, -1.7 * FACE);
    const size = j => lerp(1.42, 1.02, j / (STRIDE.beads - 1)), gaps = Array.from({ length: STRIDE.beads }, (_, j) => 1.20 * size(j)), LEN = gaps.reduce((a, b) => a + b, 0), neck = drawn(base, bf.clone().addScaledVector(up, .8 - 1.1 * w).normalize(), end, arrive, LEN), run = new Float32Array(41), total = measure(neck, 40, run); let d = 0, c = 0; const pt = l => { l = clamp(l, 0, total); while (c < 39 && run[c + 1] < l) c++; while (c > 0 && run[c] > l) c--; return neck((c + (l - run[c]) / Math.max(1e-4, run[c + 1] - run[c])) / 40); };
    for (let j = 0; j < STRIDE.beads; j++) { const m = (d + gaps[j] * .5) / LEN * total, p = pt(m), e = pt(m + .5).sub(pt(m - .5)); this.t_bead.put(i * STRIDE.beads + j, p, size(j), facing(e, ax.r), j & 1 ? [.80, 1, .92] : WHITE, 1, j * .37); d += gaps[j]; }
    this.t_face.put(i, f0, FACE, fq, WHITE, 1, i * .4); for (const z of [0, 1]) { const p = V(-.7, 1.78, z ? 1.35 : -1.35).multiplyScalar(FACE).applyQuaternion(fq).add(f0), e = this.deck.clone().lerp(this.front, .4).sub(p).normalize(), fw = X.clone().applyQuaternion(fq), g = e.dot(fw); if (g < .35) e.addScaledVector(fw, .35 - g).normalize(); this.t_eyes.put(i * 2 + z, p, .88 * FACE, facing(e, Y.clone().applyQuaternion(fq)), WHITE, 1, i * .31 + .1); }
    if (main) { this.see('stoop', sstep(S.stride - 134, S.stride - 84, sp) * (1 - sstep(S.stride + 42, S.stride + 70, sp)), f0); this.head = f0; }
  }
  // The Copycat's road, measured along itself. Rows are worked out as it gets to them
  way(u) {
    const get = i => { let r = this.road.get(i); if (r) return r; const { P, S } = this, e = i ? this.road.get(i - 1) : null; let s; if (!i) s = S.den; else { if (!e) get(i - 1); const q = this.road.get(i - 1).s, m = (S.copy(q + 1) - S.copy(q - 1)) / 2; s = q + 1 / Math.sqrt(1 + m * m); } const off = q => P.Lat(q) - S.side * S.copy(q), t = off(s); let h = 0; for (const a of [-7, -3.5, 0, 3.5, 7]) h += P.ground(s + a, off(s + a)) / 5; r = { s, t, h }; this.road.set(i, r); return r; }; u = Math.max(0, u); const i = Math.floor(u); if (!this.road.has(i + 1)) for (let j = Math.max(0, this.road.size - 1); j <= i + 1; j++) get(j); const a = get(i), b = get(i + 1), k = u - i; return { s: lerp(a.s, b.s, k), t: lerp(a.t, b.t, k), h: lerp(a.h, b.h, k) };
  }
  // ...and how far along it place s is
  along(s) { this.way(0); let lo = 0, hi = 900; while (hi - lo > 1) { const m = (lo + hi) >> 1; this.way(m); if (this.road.get(m).s < s) lo = m; else hi = m; } const a = this.road.get(lo).s; this.way(lo + 1); return lo + clamp((s - a) / (this.road.get(lo + 1).s - a)); }
  // It lies in wait until we are nearly level, gallops down to us, keeps us company as long as it can, and runs out of puff
  headAt(now) { const k = this.P.ride, S = this.S, tired = Math.max(k * .82, S.with + 40); return this.along(smin(smax(S.lair, now + 7 + 54 * (1 - sstep(S.from - 70, S.with, now)) - 100 * sstep(tired, tired + k * .18, now) + 1.6 * Math.sin(now / 44), 36), k * .955, 40)); }
  copycat(t, now, sp) {
    const { P, S } = this, k = P.ride, sets = ['head', 'segs', 'tail', 'thighs', 'shins', 'stalks', 'smoke'].map(n => this['c_' + n]); if (sp < -900 || sp > k + 400) { if (this.ran !== false) { for (const g of sets) { for (let i = 0; i < g.instanceCount; i++) g.put(i, HIDE, 0, NONE); g.sent(); } this.ran = false; } return; } this.ran = true;
    const U = this.headAt(now), body = u => { const c = this.way(u), a = this.way(u - 1.9), b = this.way(u + 1.9), up = P.axes(c.s, c.t).up; return { p: this.at(c.s, c.t, (a.h + b.h) / 2 + COPY.high), q: facing(this.at(b.s, b.t, b.h).sub(this.at(a.s, a.t, a.h)), up), up }; }, off = q => P.Lat(q) - S.side * S.copy(q);
    for (let i = 0; i < COPY.n + 2; i++) {
      const u = U - i * COPY.gap, B = body(u), g = i === 0 ? this.c_head : i > COPY.n ? this.c_tail : this.c_segs; g.put(i === 0 || i > COPY.n ? 0 : i - 1, B.p, 1, B.q, WHITE, 1, i * .23); if (i === 0) this.cab = B;
      for (const z of [0, 1]) { const w = z ? 1 : -1, ph = i * .155 + z * .5, q = u / STEP + ph, n = Math.floor(q), f = q - n, at = m => { const c = this.way((m + DOWN / 2 - ph) * STEP), a = this.way((m + DOWN / 2 - ph) * STEP + 1), dx = a.s - c.s, dz = a.t - c.t, l = Math.hypot(dx, dz) || 1, s2 = c.s - dz / l * COPY.foot * w, t2 = c.t + dx / l * COPY.foot * w; return this.at(s2, t2, P.ground(s2, t2) + .28); };
        const a = at(n), e = (f - DOWN) / (1 - DOWN), F = f < DOWN ? a : a.lerp(at(n + 1), e * e * (3 - 2 * e)).addScaledVector(B.up, .90 * Math.sin(PI * e) ** 2).addScaledVector(Z.clone().applyQuaternion(B.q), .75 * w * Math.sin(PI * e) ** 2), hip = V(COPY.hip[0], COPY.hip[1], COPY.hip[2] * w).applyQuaternion(B.q).add(B.p); within(hip, F, COPY.thigh + COPY.shin); const side = Z.clone().multiplyScalar(w).applyQuaternion(B.q), fw = X.clone().applyQuaternion(B.q), K = joint(hip, F, COPY.thigh, COPY.shin, side.clone().multiplyScalar(1.1).addScaledVector(B.up, .75).addScaledVector(fw, .35)), j = i * 2 + z;
        this.c_thighs.put(j, hip, 1, facing(K.clone().sub(hip), B.up)); this.c_shins.put(j, K, 1, facing(F.clone().sub(K), side)); }
    }
    { const B = this.cab, fw = X.clone().applyQuaternion(B.q); for (const z of [0, 1]) { const p = V(COPY.eye[0], COPY.eye[1], z ? COPY.eye[2] : -COPY.eye[2]).applyQuaternion(B.q).add(B.p), e = this.front.clone().sub(p).normalize(), g = e.dot(fw); if (g < .1) e.addScaledVector(fw, .1 - g).normalize(); this.c_stalks.put(z, p, .66, facing(e, B.up), WHITE, 1, .27); } }
    // smoke rings: one every so often, from wherever its funnel was just then
    const sec = now / PACE, n0 = Math.floor(sec / PUFF); this.poof = n0; for (let i = 0; i < RINGS; i++) { const n = n0 - i, born = n * PUFF, age = sec - born, B = body(this.headAt(born * PACE)), p = V(COPY.funnel[0], COPY.funnel[1] + .3, 0).applyQuaternion(B.q).add(B.p), T = RINGS * PUFF, fw = X.clone().applyQuaternion(B.q); p.addScaledVector(B.up, 1.6 * age + 2.4 * (1 - Math.exp(-2.2 * age))).addScaledVector(fw, 9 * (1 - Math.exp(-1.3 * age))); this.c_smoke.put(((n % RINGS) + RINGS) % RINGS, p, .50 + 1.05 * (1 - Math.exp(-1.1 * age)) + .16 * age, new Q().setFromUnitVectors(Y, B.up.clone().multiplyScalar(1.1 - .75 * sstep(0, 1.6, age)).addScaledVector(fw, -.95 * sstep(0, 1.6, age)).addScaledVector(V(0, 0, 1).applyQuaternion(B.q), .22 * Math.sin(n * 2.4)).normalize()), [1, .86, .92], 1, (n * .37) % 1, sstep(0, .18, age) * Math.pow(1 - clamp(age / T), 1.3) * .95); }
    for (const g of sets) g.sent(); { const near = this.cab.p.distanceTo(this.front); this.patter = sstep(130, 18, near) * sstep(S.lair - 80, S.lair, now) * (1 - sstep(k * .95, k * 1.02, sp)); this.pan = -.6 * S.side * sstep(150, 30, near); }
    this.see('copy', .95 * sstep(S.stride + 48, S.stride + 84, sp) * (1 - sstep(k * .88, k * .92, sp)), this.cab.p.clone().addScaledVector(this.cab.up, 2));
  }
  hills(t, now, sp) {
    let best = 1e9, bp = null; this.eyes.forEach((o, i) => {
      const x = o.s - now, blink = () => { const f = (t * (.13 + .02 * (i % 4)) + o.ph) % 1; return sstep5(0, .07, f) * (1 - sstep5(.085, .20, f)); }, big = o.wake ? sstep5(o.open, o.open - 105, x) * (1 - sstep5(-150, -260, x)) : .30 * sstep5(120, 84, x) * (1 - sstep5(6, -22, x)), a = big * (1 - blink()), q = o.q.clone(); this.lidU.put(i, o.p, o.R, q.clone().multiply(about(Z, .80 * a)), WHITE, 1, o.hue, o.R); this.lidL.put(i, o.p, o.R, q.clone().multiply(about(Z, -.36 * a)), WHITE, 1, o.hue, o.R);
      // the eye keeps on us, as far round as it can go
      const d = this.front.clone().lerp(this.deck, .5).sub(o.p).applyQuaternion(o.q.clone().invert()).normalize(), th = clamp(Math.atan2(d.z, d.x), -PI, PI), y = 1.18 * Math.tanh(th / 1.18), e = clamp(Math.asin(clamp(d.y, -1, 1)) + .20, .22, 1.0) + .05 * Math.sin(t * .7 + o.ph); this.orb.put(i, o.p, o.R, q.multiply(facing(V(Math.cos(e) * Math.cos(y), Math.sin(e), Math.cos(e) * Math.sin(y)), Y)), WHITE, 1, o.hue);
      if (o.wake && big > .5 && Math.abs(x + 20) < best) { best = Math.abs(x + 20); bp = o.p; }
    }); for (const g of [this.lidU, this.lidL, this.orb]) g.sent(); if (bp) this.see('eyes', .8 * (1 - sstep(110, 190, best)), bp);
  }
  dispose() { for (const g of this.spare) g.free(); for (const g of this.all) g.free(); this.gl.mesh.geometry.dispose(); this.gl.mesh.material.dispose(); this.g.removeFromParent(); }
}
