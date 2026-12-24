import { clamp, lerp, PI, TAU } from '../lib/math.js';
import { TREB, TOW, PIECES, CONE } from './siegekit.js';

// How the heavy things in the siege move. Nothing here is drawn: each of these works a movement out from its weights and lengths once, before the planet
// is reached, and hands back a table to read the places from
const G = 9.81, { sin, cos, hypot, atan2, sqrt } = Math;

// a table of n numbers for every sixtieth of a second, read off smoothly in between
export const reel = (rows, dt) => { const n = rows.length, w = rows[0].length, a = new Float32Array(n * w); rows.forEach((q, i) => a.set(q, i * w)); return (t, k) => { const x = clamp(t / dt, 0, n - 1.0001), i = Math.floor(x), f = x - i, p = a[Math.max(0, i - 1) * w + k], q = a[i * w + k], r = a[(i + 1) * w + k], s = a[Math.min(n - 1, i + 2) * w + k]; return q + f * .5 * (r - p + f * (2 * p - 5 * q + 4 * r - s + f * (3 * (q - r) + s - p))); }; };
const solve = (A, b, n) => { for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; if (p !== i) { [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]]; } for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; if (!f) continue; for (let k = i; k < n; k++) A[j][k] -= f * A[i][k]; b[j] -= f * b[i]; } } for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let k = i + 1; k < n; k++) s -= A[i][k] * b[k]; b[i] = s / A[i][i]; } return b; };

// ---- a trebuchet: a beam on an axle, a box of stones hanging from its short end, a sling from its long one. The stone is dragged back along a trough under the
// machine, swung round behind it and over the top, and leaves the sling when it is going the right way. All angles are measured up from straight ahead
function throwOne(mc, want, record) {
  const { A, L1, L2, Ls, Lc, y0 } = TREB, mb = 1100, db = 2.3, I = mb * ((L1 + L2) ** 2 / 12 + db * db), dt = 1 / 480, floor = y0 + .42 - A; let mp = 95, held = true, slides = true, t = 0, out = null; const th0 = PI - Math.asin((y0 + .50 - A) / L1); let q = [th0, Math.asin((floor - L1 * sin(th0)) / Ls), -PI / 2, 0, 0, 0]; const rows = [];
  const rate = s => { const [a, b, c, u, v, w] = s, k = mp * L1 * Ls, j = mc * L2 * Lc, sab = sin(a - b), cab = cos(a - b), sac = sin(a - c), cac = cos(a - c), drag = held ? 0 : 1; const M = [[I + mp * L1 * L1 + mc * L2 * L2, k * cab, -j * cac], [k * cab, mp * Ls * Ls, 0], [-j * cac, 0, mc * Lc * Lc]], f = [-k * sab * v * v + j * sac * w * w - G * cos(a) * (mb * db + mp * L1 - mc * L2) - drag * u * .55 * (I + mc * L2 * L2), k * sab * u * u - mp * G * Ls * cos(b) - drag * .62 * mp * Ls * Ls * v, -j * sac * u * u - mc * G * Lc * cos(c) - .5 * mc * Lc * Lc * (w - 0) * (held ? .1 : 1)];
    if (!slides) { solve(M, f, 3); return [u, v, w, f[0], f[1], f[2]]; } const J = [L1 * cos(a), Ls * cos(b), 0], B = M.map((m, i) => [...m, -J[i]]); B.push([...J, 0]); f.push(L1 * sin(a) * u * u + Ls * sin(b) * v * v); solve(B, f, 4); push = f[3]; return [u, v, w, f[0], f[1], f[2]]; };
  let push = 1; const add = (s, d, h) => s.map((x, i) => x + d[i] * h);
  while (t < (record ? 15 : 4)) {
    if (record && Math.round(t * 480) === rows.length * 8) rows.push(q.slice(0, 3)); const k1 = rate(q); if (slides && push < 0) { slides = false; continue; } const k2 = rate(add(q, k1, dt / 2)), k3 = rate(add(q, k2, dt / 2)), k4 = rate(add(q, k3, dt)); q = q.map((x, i) => x + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); t += dt;
    if (held) { const vx = -L1 * sin(q[0]) * q[3] - Ls * sin(q[1]) * q[4], vy = L1 * cos(q[0]) * q[3] + Ls * cos(q[1]) * q[4]; if (vx > 12 && !slides && atan2(vy, vx) < want) { out = { t, x: L1 * cos(q[0]) + Ls * cos(q[1]), y: A + L1 * sin(q[0]) + Ls * sin(q[1]), vx, vy }; if (!record) return out; held = false; mp = 4; } }
  }
  return out ? { ...out, at: reel(rows, 1 / 60), end: 15 } : null;
}
// what the box has to weigh for a stone to come down `range` metres ahead of the axle and `rise` metres above the foot of the machine
export function* trebuchet(range, rise, want) {
  const miss = m => { const o = throwOne(m, want, false); if (!o) return -1e3; const T = (range - o.x) / o.vx; return o.y + o.vy * T - G * T * T / 2 - rise; }; let a = 1500, b = 26000; for (let i = 0; i < 15; i++) { const m = (a + b) / 2; if (miss(m) < 0) a = m; else b = m; yield; } const o = throwOne((a + b) / 2, want, true); o.mc = (a + b) / 2; o.T = (range - o.x) / o.vx; return o;
}

// ---- the tower that has been undermined. Everything above the lowest piece tips over its outer edge, the way a tree does; as it goes it breaks into its pieces, and each of them
// falls, hits the bank or the bed of the river with its corners, and rolls until it lies still. Seen from the side: x outwards, y up from the water
export const FALL = { hinge: [6.4, 2.75], keep: 1 }; // the edge it goes over: metres out from the middle of the tower, and up
export function* topple(ground, dt = 1 / 240) { // ground(x): how high the land is, x metres out from the middle of the tower
  const YARD = 10, parts = [...PIECES.slice(1).map(([a, b]) => ({ y: YARD + (a + b) / 2, h: (b - a) / 2, w: TOW.R + .1, m: (b - a) })), { y: YARD + TOW.roof + .25 + CONE.H * .30, h: CONE.H * .5, w: CONE.R, m: 3.2, cone: true }], n = parts.length, [hx, hy] = FALL.hinge, rows = parts.map(() => []);
  let a = 0, va = 0, t = 0; const loose = []; // the angle of the whole stack while it holds together. Its weight and how hard it is to turn, about the edge:
  const rod = k => { let M = 0, X = 0, Y = 0, I = 0; for (let i = k; i < n; i++) { const p = parts[i], x = -hx, y = p.y - hy; M += p.m; X += p.m * x; Y += p.m * y; I += p.m * (x * x + y * y + (p.w * p.w + p.h * p.h) / 3); } return { X, Y, I }; };
  const start = rod(0), free = [1.95, 1.52, 1.24, 1.02, .82]; // at which angle each piece lets go of what is below it, from the bottom up
  const place = (p, a) => { const x = -hx, y = p.y - hy; return [hx + x * cos(a) + y * sin(a), hy - x * sin(a) + y * cos(a)]; }; let holding = n; const crush = u => 1 - Math.exp(-u * 1.5), end = 11; let s = 0;
  // first the foot gives way: the edge on the river's side is crushed, and that tilts the stack until its weight is past the edge. Then it goes by itself
  while (t < end) {
    if (Math.round(t / dt) % 4 === 0) for (let i = 0; i < n; i++) { const p = parts[i]; if (p.free) rows[i].push([p.x, p.y2, p.a]); else { const [x, y] = place(p, a); rows[i].push([x, y, a]); } }
    if (holding) { const R = start, lean = Math.atan2(-R.X, R.Y), gav = G * (R.X * cos(a) + R.Y * sin(a)) / R.I, squash = a < lean + .05 ? .16 * crush(t) + .012 : 0; va += (gav > 0 ? gav : 0) * dt; if (squash) { va = Math.max(va, .30 * crush(t) + .012); } a += va * dt; for (let i = 0; i < n; i++) { const p = parts[i]; if (!p.free && a > free[i]) { let q = i; p.free = true; const [x, y] = place(p, a); p.x = x; p.y2 = y; p.a = a; p.vx = va * (y - hy); p.vy = -va * (x - hx); p.va = va * (p.cone ? .9 : 1); } } holding = parts.filter(p => !p.free).length; }
    for (const p of parts) if (p.free) { // corners against the ground: springs that push, and rub
      const I = (p.w * p.w + p.h * p.h) / 3, c = cos(p.a), q = sin(p.a); let fx = 0, fy = -G, ta = 0; const wet = clamp((3 - p.y2) / 6); let down = 0; fx -= p.vx * wet * 1.4; fy -= p.vy * wet * 2.0; ta -= p.va * wet * 1.2;
      const C = p.cone ? [[-p.w, -p.h * .6], [p.w, -p.h * .6], [0, p.h * 1.4]] : [[-p.w, -p.h], [p.w, -p.h], [-p.w, p.h], [p.w, p.h]]; for (const [u, v] of C) { const X = u * c + v * q, Y = -u * q + v * c, x = p.x + X, y = p.y2 + Y, g = ground(x), d = g - y; if (d <= 0) continue; const vx = p.vx + p.va * Y, vy = p.vy - p.va * X, N = Math.max(0, d * 95 - vy * 13), F = -clamp(vx * 9, -.85 * N, .85 * N); down = 1; if (!p.hit) p.hit = [t, x, Math.max(g, 0), Math.hypot(p.vx, p.vy)]; fx += F; fy += N; ta += (F * Y - N * X) / I; }
      ta -= p.va * down * 2.2; const e1 = p => Math.abs(sin(p.a)) * p.h * (p.cone ? 1 : 1) + Math.abs(cos(p.a)) * p.w, e2 = p => Math.abs(cos(p.a)) * p.h + Math.abs(sin(p.a)) * p.w, i = parts.indexOf(p); // and against the pieces next to it, which came down in a row
      for (const [o, s] of [[parts[i - 1], 1], [parts[i + 1], -1]]) if (o?.free && Math.abs(o.y2 - p.y2) < .8 * (e2(o) + e2(p))) { const d = .74 * (e1(o) + e1(p)) - s * (p.x - o.x); if (d > 0) fx += s * Math.min(d, 1.4) * 9 - (p.vx - o.vx) * 2.4; }
      p.vx += fx * dt; p.vy += fy * dt; p.va += ta * dt; if (t > end - 3) { const e = Math.exp(-dt * 2.2 * (t - end + 3)); p.vx *= e; p.vy *= e; p.va *= e; } p.x += p.vx * dt; p.y2 += p.vy * dt; p.a += p.va * dt; }
    t += dt; if (++s % 400 === 0) yield;
  }
  return parts.map((p, i) => ({ at: reel(rows[i], 4 * dt), cone: !!p.cone, hit: p.hit || [end, p.x, 0, 0], w: p.w, h: p.h }));
}
