import * as THREE from 'three';
import { clamp, lerp, sstep, sstep5, Rng, PI } from './lib/math.js';
import { Planet } from './planet.js';
import { meeting } from './meet/plan.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const DS = 4;                 // spacing of stored samples along the line
const LAUNCH = 1980, LANDING = 2700; // length of the two great curves
// Everything done before a launch and after a landing is timed in paces along the line. More paces to the metre: a brisker routine.
export const PACE = 1.22;

// Heading of the line on the way up: pitch and yaw as functions of distance from the foot of the ramp.
export function launchAngles(x, side) {
  const pitch = 1.03 * sstep5(0, 640, x) - 0.80 * sstep5(900, 1900, x);
  const yaw = side * 0.42 * sstep5(120, 1500, x);
  return [pitch, yaw];
}
// ...and on the way down, measured backwards from touchdown.
export function landingAngles(x, side) {
  const pitch = -(0.62 * sstep5(0, 900, x) + 0.26 * sstep5(1100, 2700, x));
  const yaw = side * 0.40 * sstep5(240, 2100, x);
  return [pitch, yaw];
}

// The endless line: a chain of legs. Each leg is a ride across one planet, the
// climb off it, a crossing, and the descent that defines where the next planet hangs.
export class Route {
  constructor(opts) {
    this.o = opts; this.legs = []; this.planets = []; this.shift = opts.first || 0;
    this.rng = new Rng(opts.seed);
    const p0 = this.makePlanet(0);
    p0.center.set(0, 0, 0); p0.quat.identity(); p0.placed = true;
    this.planets.push(p0);
    this.buildLeg(0);
  }
  // Which world is stop number k? They come round in order, starting from wherever the passenger last chose.
  worldAt(k) { const { worlds } = this.o; return this.planets[k]?.world || worlds[(k + this.shift) % worlds.length]; }
  makePlanet(k) {
    const { worlds, rideLen, seed } = this.o, n = worlds.length;
    return new Planet(this.worldAt(k), k, (seed * 131 + k * 7919 + Math.floor(k / n) * 104729) >>> 0, rideLen(k), this.o.quality);
  }
  // Local frame at a point of a planet's equator
  static frame(pl, sp) {
    const th = sp / pl.R, up = V(Math.sin(th), Math.cos(th), 0), f = V(Math.cos(th), -Math.sin(th), 0), r = V(0, 0, 1);
    return { up, f, r, p: up.clone().multiplyScalar(pl.R + pl.Hat(sp)) };
  }
  curve(pl, sp, length, dir, angles, side) { // integrate away from the surface; returns samples ordered outward
    const { up, f, r, p } = Route.frame(pl, sp), out = [], pos = p.clone(), R1 = pl.R + pl.Hat(sp), n = Math.round(length / DS), T = V(), U = V(), sub = 4;
    const ang = x => { const [a, b] = angles(x, side); return [a - dir * x / R1 * (1 - sstep(0, 420, x)) - dir * (x > 420 ? 0 : 0), b]; };
    const eval_ = x => {
      const [a, b] = ang(x), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      T.set(0, 0, 0).addScaledVector(f, ca * cb).addScaledVector(r, ca * sb).addScaledVector(up, sa);
      U.set(0, 0, 0).addScaledVector(f, -sa * cb).addScaledVector(r, -sa * sb).addScaledVector(up, ca);
    };
    for (let i = 1; i <= n; i++) {
      const x0 = (i - 1) * DS;
      for (let j = 0; j < sub; j++) { eval_(x0 + (j + 0.5) * DS / sub); pos.addScaledVector(T, dir * DS / sub); }
      const x = i * DS; eval_(x);
      const k = (ang(x + 8)[1] - ang(x - 8)[1]) / 16 * dir, bank = clamp(k * 520, -0.5, 0.5);
      const B = V().crossVectors(T, U), Ub = U.clone().multiplyScalar(Math.cos(bank)).addScaledVector(B, Math.sin(bank));
      out.push({ p: pos.clone(), t: T.clone(), u: Ub, x });
    }
    return out;
  }

  buildLeg(k) {
    const A = this.planets[k], rng = new Rng(this.o.seed * 31 + k * 977);
    const side = k % 2 ? -1 : 1, prev = this.legs[k - 1];
    const s0 = prev ? prev.s1 : 0;
    const pts = [];
    const push = (p, t, u, air, alt, sp, zone) => pts.push(p.x, p.y, p.z, t.x, t.y, t.z, u.x, u.y, u.z, air, alt, sp, zone);
    const toWorld = (pl, v) => v.applyQuaternion(pl.quat).add(pl.center);
    // --- across the planet
    const P = sp => { const th = sp / A.R, ph = A.Lat(sp) / A.R, c = Math.cos(ph); return V(Math.sin(th) * c, Math.cos(th) * c, Math.sin(ph)).multiplyScalar(A.R + A.Hat(sp)); };
    const end = A.ride, arc = [0]; // length of rail up to every half metre of ground
    for (let sp = 0, last = P(0); sp < end - 1e-6;) { const n = Math.min(end, sp + 0.5), q = P(n); arc.push(arc[arc.length - 1] + q.distanceTo(last)); sp = n; last = q; }
    const emit = q => {
      const e = 1.5, t = P(q + e).sub(P(q - e)).normalize(), p = P(q), up = p.clone().normalize();
      const l2 = (A.Lat(q + 12) - 2 * A.Lat(q) + A.Lat(q - 12)) / 144, bank = clamp(l2 * 46, -0.16, 0.16);
      const u = up.addScaledVector(t, -up.dot(t)).normalize(), b = V().crossVectors(t, u); u.multiplyScalar(Math.cos(bank)).addScaledVector(b, Math.sin(bank));
      push(toWorld(A, p), t.applyQuaternion(A.quat), u.applyQuaternion(A.quat), 0, A.Hat(q) - A.natural(q, A.Lat(q)), q, 0);
    };
    // samples at equal lengths of rail, the last one exactly at the foot of the ramp: a gap there would pull the cars apart
    const all = arc[arc.length - 1], nS = Math.round(all / DS);
    for (let i = 0, j = 0; i <= nS; i++) { const a = all * i / nS; while (j < arc.length - 2 && arc[j + 1] < a) j++; emit(Math.min(end, (j + clamp((a - arc[j]) / (arc[j + 1] - arc[j]))) * 0.5)); }
    const nSurf = pts.length / 13;
    // --- up
    const up = this.curve(A, end, LAUNCH, 1, launchAngles, side), frEnd = Route.frame(A, end);
    for (const q of up) { const alt = q.p.length() - A.R - A.Hat(end); push(toWorld(A, q.p), q.t.applyQuaternion(A.quat), q.u.applyQuaternion(A.quat), sstep(20, 420, q.x), alt, end + q.x, 1); }
    const nLaunch = pts.length / 13;
    // --- across: a free curve through space, shaped to suit whatever is met on the way
    const L = pts.length - 13, F = { p: V(pts[L], pts[L + 1], pts[L + 2]), t: V(pts[L + 3], pts[L + 4], pts[L + 5]), u: V(pts[L + 6], pts[L + 7], pts[L + 8]) };
    const M = meeting(k, this.o.seed, this.o.asked, this.o.turn), len = this.o.crossing * M.len * rng.range(0.97, 1.03), n = Math.round(len / DS), vary = () => rng.range(0.85, 1.15);
    const yaw = (M.toward ? M.toward * M.side : -side) * M.yaw * vary(), pitch = M.pitch * vary(), wob = M.rise * vary(), weave = M.weave * M.side * vary(), roll = M.roll * M.side * vary();
    const p = F.p.clone(), t = F.t.clone(), u = F.u.clone(), b = V(), q = new THREE.Quaternion(), ub = V();
    for (let i = 1; i <= n; i++) {
      const x = i / n, w = 30 * x * x * (1 - x) * (1 - x) / n, w2 = Math.sin(x * PI * 2) * Math.sin(x * PI) ** 2 * 4 / n;
      b.crossVectors(t, u);
      q.setFromAxisAngle(u, -(yaw * w + weave * Math.sin(x * PI * 2 * M.waves) * Math.sin(x * PI) ** 2 * 4 * M.waves / n)); t.applyQuaternion(q);
      q.setFromAxisAngle(b, pitch * w + wob * w2); t.applyQuaternion(q); u.applyQuaternion(q);
      u.addScaledVector(t, -u.dot(t)).normalize(); p.addScaledVector(t, DS);
      const a = roll * Math.sin(x * PI) ** 2 * Math.sin(x * PI * 1.5); b.crossVectors(t, u); ub.copy(u).multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a));
      push(p, t, ub, 1, 9999, x, 2);
    }
    const nCross = pts.length / 13;
    // --- down: the descent is designed from the next planet's surface upward, and the planet is hung to meet it
    if (!this.planets[k + 1]) this.planets.push(this.makePlanet(k + 1));
    const B = this.planets[k + 1], side2 = (k + 1) % 2 ? -1 : 1;
    const down = this.curve(B, 0, LANDING, -1, landingAngles, side2), top = down[down.length - 1];
    if (!B.placed) {
      const m1 = new THREE.Matrix4().makeBasis(t, u, V().crossVectors(t, u)), m0 = new THREE.Matrix4().makeBasis(top.t, top.u, V().crossVectors(top.t, top.u));
      B.quat.setFromRotationMatrix(m1.multiply(m0.transpose()));
      B.center.copy(p).sub(top.p.clone().applyQuaternion(B.quat)); B.placed = true;
    }
    for (let i = down.length - 2; i >= 0; i--) { const d = down[i], alt = d.p.length() - B.R - B.Hat(0); push(toWorld(B, d.p.clone()), d.t.clone().applyQuaternion(B.quat), d.u.clone().applyQuaternion(B.quat), sstep(20, 420, d.x), alt, -d.x, 3); }
    const cnt = pts.length / 13;
    const leg = { k, side, s0, s1: s0 + cnt * DS, n: cnt, d: new Float64Array(pts), launch: s0 + nSurf * DS, space: s0 + nLaunch * DS, approach: s0 + nCross * DS, land: s0 + cnt * DS, planet: A, next: B, meet: M };
    this.legs[k] = leg;
    this.speedTable(leg);
    return leg;
  }

  // Forget whatever was due after planet k, and lay that leg again so that it ends at world w.
  divert(k, w) {
    const n = this.o.worlds.length; this.shift = ((w - k - 1) % n + n) % n;
    this.legs.length = k; this.planets.length = k + 1; return this.buildLeg(k);
  }

  // Speed is a function of place, so every event on the line happens at a fixed spot.
  speedTable(g) {
    const v0 = this.o.speed, f = g.launch, k = [];
    const add = (s, v) => k.push([s, v]), land = s => { add(s - LANDING, 920); add(s - 1500, 490); add(s - 620, 230); add(s - 60, 100); add(s + 170, v0 * 1.12); add(s + 290, v0); };
    land(g.s0);
    add(f - 420 / PACE, v0); add(f - 210 / PACE, v0 * 0.76); add(f - 60 / PACE, v0 * 0.74); add(f + 90, 94); add(f + 330, 192); add(f + 760, 345); add(f + 1400, 495); add(g.space, 690);
    const c = g.approach - g.space, M = g.meet;
    add(g.space + c * M.in, M.warp); add(g.space + c * M.out, M.warp);
    land(g.land);
    g.speed = k;
  }
  legAt(s) { for (let i = this.legs.length - 1; i >= 0; i--) if (this.legs[i] && s >= this.legs[i].s0) return this.legs[i]; return this.legs.find(Boolean); }
  speedAt(s) {
    const k = this.legAt(s).speed; let i = 0; while (i < k.length - 2 && s > k[i + 1][0]) i++;
    const [a, va] = k[i], [b, vb] = k[i + 1], x = clamp((s - a) / (b - a)), e = x * x * (3 - 2 * x);
    return Math.sqrt(lerp(va * va, vb * vb, lerp(x, e, 0.6)));
  }
  // Seconds since the top of the climb for a place on leg g (negative on the way up)
  clock(g, s) { const k = g.clk ||= this.timetable(g), x = (s - k.a) / 10, i = clamp(Math.floor(x), 0, k.t.length - 2); return lerp(k.t[i], k.t[i + 1], x - i); }
  // ...and the place for a number of seconds
  placeAt(g, t) { const k = g.clk ||= this.timetable(g); let a = 0, b = k.t.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (k.t[m] > t) b = m; else a = m; } return k.a + 10 * (a + (t - k.t[a]) / (k.t[b] - k.t[a])); }
  timetable(g) { const a = g.launch, n = Math.floor((g.land - a) / 10), t = new Float64Array(n); for (let i = 1; i < n; i++) t[i] = t[i - 1] + 10 / this.speedAt(a + i * 10 - 5); const x = (g.space - a) / 10, i = Math.floor(x), z = lerp(t[i], t[i + 1], x - i); return { a, t: t.map(v => v - z) }; }
  // What moves about on the planet of leg g goes by a clock of its own, told in metres of our ride. In the middle of the ride it is simply how far
  // along we are, so whatever is due as we go by is there. While our own train brakes from the landing or gathers speed for the launch it runs on
  // at the same even rate, so that the traffic down there keeps to its own speed instead of racing and stopping along with us.
  evenly(g, s) {
    const a = g.s0 + 290, b = Math.max(a, g.launch - 420 / PACE), f = this.ev ||= frameObj(); if (s >= a && s <= b) return this.at(s, f).sp;
    const d = s < a ? -1 : 1, k = g[d < 0 ? 'before' : 'after'] ||= this.outward(d < 0 ? a : b, d), x = Math.min((s - k.s) * d / k.h, k.t.length - 1), i = Math.min(Math.floor(x), k.t.length - 2), u = x - i, u2 = u * u, u3 = u2 * u;
    return k.y + d * k.v * ((2 * u3 - 3 * u2 + 1) * k.t[i] + (u3 - 2 * u2 + u) * k.h * k.p[i] + (3 * u2 - 2 * u3) * k.t[i + 1] + (u3 - u2) * k.h * k.p[i + 1]);
  }
  // Seconds from place s to places further and further out on one side of it, and seconds to the metre at each
  outward(s, d) {
    const h = 10, n = 560, t = new Float64Array(n), p = new Float64Array(n), slow = x => 1 / this.speedAt(s + d * x), f = this.ev, y = this.at(s, f).sp; p[0] = slow(0);
    for (let i = 1; i < n; i++) { p[i] = slow(i * h); t[i] = t[i - 1] + h / 6 * (p[i - 1] + 4 * slow((i - .5) * h) + p[i]); }
    return { s, h, t, p, y, v: this.o.speed * (this.at(s - d * DS, f).sp - y) / -d / DS };
  }
  // Interpolated frame at arc length s
  at(s, o) {
    let g = this.legAt(s); const f = (s - g.s0) / DS; let i = Math.floor(f); const w = f - i;
    const d0 = g.d, a = clamp(i, 0, g.n - 1) * 13; let d1 = d0, b = a + 13;
    if (i + 1 >= g.n) { const h = this.legs[g.k + 1]; if (h) { d1 = h.d; b = 0; } else b = a; }
    if (i < 0) b = a;
    // a true curve through the samples: along straight pieces the whole train would give a little start at every one of them
    const w2 = w * w, w3 = w2 * w, h1 = 3 * w2 - 2 * w3, h0 = 1 - h1, same = d0 === d1 && a === b, g0 = same ? 0 : (w3 - 2 * w2 + w) * DS, g1 = same ? 0 : (w3 - w2) * DS;
    o.p.set(h0 * d0[a] + h1 * d1[b] + g0 * d0[a + 3] + g1 * d1[b + 3], h0 * d0[a + 1] + h1 * d1[b + 1] + g0 * d0[a + 4] + g1 * d1[b + 4], h0 * d0[a + 2] + h1 * d1[b + 2] + g0 * d0[a + 5] + g1 * d1[b + 5]);
    o.t.set(lerp(d0[a + 3], d1[b + 3], w), lerp(d0[a + 4], d1[b + 4], w), lerp(d0[a + 5], d1[b + 5], w)).normalize();
    o.u.set(lerp(d0[a + 6], d1[b + 6], w), lerp(d0[a + 7], d1[b + 7], w), lerp(d0[a + 8], d1[b + 8], w));
    o.b.crossVectors(o.t, o.u).normalize(); o.u.crossVectors(o.b, o.t);
    o.air = lerp(d0[a + 9], d1[b + 9], w); o.alt = lerp(d0[a + 10], d1[b + 10], w); o.zone = d0[a + 12]; o.leg = g;
    const z = d1[b + 12]; o.sp = o.zone === z || o.zone + z === 1 || o.zone - z === 3 ? lerp(d0[a + 11], d1[b + 11], w) : d0[a + 11]; // it starts afresh where the crossing begins and ends
    return o;
  }
  advance(s) { // keep one leg ahead, forget what is far behind
    const g = this.legAt(s);
    let built = null;
    if (!this.legs[g.k + 1] && s > g.space - 200) built = this.buildLeg(g.k + 1);
    for (let i = 0; i < g.k - 1; i++) if (this.legs[i]) this.legs[i] = null;
    return built;
  }
  // Copy the stretch of line near the train into the GPU path texture
  fillTexture(tex, s, info) {
    const g = this.legAt(s), start = g.s0 - 1200, C = 8192, a = tex.image.data, o = { p: V(), t: V(), u: V(), b: V() }, org = info.origin.copy(s > g.space ? g.next.center : g.planet.center);
    let first = start; const hasPrev = this.legs[g.k - 1]; if (!hasPrev) first = start;
    for (let i = 0; i < C; i++) {
      const q = first + i * DS; this.at(q, o);
      if (!hasPrev && q < g.s0) o.p.addScaledVector(o.t, q - g.s0);
      const x = i & 1023, y = (i >> 10) * 3;
      const set = (row, v, w) => { const j = ((y + row) * 1024 + x) * 4; a[j] = v.x; a[j + 1] = v.y; a[j + 2] = v.z; a[j + 3] = w; };
      set(0, o.p.sub(org), o.air); set(1, o.t, o.alt); set(2, o.u, o.zone);
    }
    tex.needsUpdate = true; info.start = first; info.end = first + (C - 1) * DS; info.leg = g.k;
  }
}
export const frameObj = () => ({ p: V(), t: V(), u: V(), b: V(), air: 0, alt: 0, sp: 0, zone: 0, leg: null });
