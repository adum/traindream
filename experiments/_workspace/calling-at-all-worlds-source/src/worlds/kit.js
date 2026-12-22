import { Mesher } from '../lib/mesher.js';
import { Rng, TAU, PI, lerp, clamp, hexLin, mixc, sstep, noise3 } from '../lib/math.js';

// ---- shared props used by several worlds. y is up; sizes are world units (a carriage is about 10 long).
export function tree(r, kind, detail) {
  const m = new Mesher(); m.mat(0.92, 0, 0, 0).tint('#5a4330');
  const H = [5.2, 6.4, 4.4][kind], lean = r.range(-0.3, 0.3);
  m.tube([[0, -0.6, 0], [lean * 0.3, H * 0.4, 0.1], [lean, H * 0.8, 0]], t => lerp(0.62, 0.3, t) * (1 + 0.5 * Math.pow(1 - t, 6)), detail > 1 ? 7 : 4, { cap: false });
  for (let k = 0; k < (detail > 1 ? 4 : 0); k++) { const a = r.range(0, TAU), l = r.range(1.6, 2.6); m.tube([[lean * 0.6, H * 0.55, 0], [lean * 0.7 + Math.cos(a) * l * 0.5, H * 0.72, Math.sin(a) * l * 0.5], [lean + Math.cos(a) * l, H * 0.95, Math.sin(a) * l]], t => lerp(0.24, 0.08, t), 5, { cap: false }); }
  const n = [7, 8, 6][kind], lo = hexLin('#24400f'), hi = hexLin('#8fae38'), from = m.count, R = [3.5, 3.1, 3.7][kind], cy = H + R * 0.55;
  m.mat(0.9, 0, 0, 0.10);
  for (let k = 0; k < n; k++) {
    const a = k / n * TAU * 2.4 + r.range(-0.3, 0.3), q = k === 0 ? 0 : r.range(0.45, 0.95) * R * 0.86, y = k === 0 ? cy + R * 0.42 : cy + r.range(-0.42, 0.46) * R, rad = (k === 0 ? 0.86 : r.range(0.52, 0.78)) * R;
    m.push(lean + Math.cos(a) * q, y, Math.sin(a) * q, { ry: r.range(0, TAU) }); m.blob(rad, detail > 1 ? 2 : 1, 0.26, 1.7, r.range(0, 50), { sy: 0.84, puff: 0.35 }); if (detail > 1) leaves(m, r, rad, 58, 0.84); m.pop();
  }
  m.repaint(from, (x, y, z, c, nx, ny, nz) => { const k = clamp((y - (cy - R)) / (R * 2.3)), d = clamp(Math.hypot(x - lean, z) / (R * 1.5)); const q = clamp(k * 0.75 + ny * 0.22 + 0.06); return [...mixc(lo, hi, q), clamp(0.35 + 0.45 * k + 0.4 * d)]; });
  return m.build();
}
// small tilted leaf sprays around a crown, lit with the crown's own normals so the edge looks soft
function leaves(m, r, rad, n, sy, size = 0.42) {
  for (let k = 0; k < n; k++) {
    const u = r.range(-0.75, 1), a = r.range(0, TAU), q = Math.sqrt(1 - u * u), d = [q * Math.cos(a), u, q * Math.sin(a)], R = rad * r.range(0.93, 1.12), s = size * r.range(0.6, 1.25), b = r.range(0, TAU), c = Math.cos(b), z = Math.sin(b);
    const tx = -d[2], tz = d[0], l = Math.hypot(tx, tz) || 1, T = [tx / l, 0, tz / l], B = [d[1] * T[2], d[2] * T[0] - d[0] * T[2], -d[1] * T[0]], P = [d[0] * R, d[1] * R * sy, d[2] * R], X = [0, 1, 2].map(i => T[i] * c + B[i] * z + d[i] * 0.35), Y = [0, 1, 2].map(i => -T[i] * z + B[i] * c + d[i] * 0.2);
    const id = [[-1, 0], [0, -0.55], [1, 0], [0, 0.55]].map(([x, y]) => m.v(P[0] + (X[0] * x + Y[0] * y) * s, P[1] + (X[1] * x + Y[1] * y) * s, P[2] + (X[2] * x + Y[2] * y) * s, d[0], d[1] + 0.15, d[2], m.col, 1, [0.9, 0, 0, 0.2])); m.quad(...id); m.tri(id[0], id[2], id[1]); m.tri(id[0], id[3], id[2]);
  }
}
export function poplar(r, detail) {
  const m = new Mesher(); m.mat(0.92, 0, 0, 0).tint('#5b4a36'); m.cyl(0.42, 0.25, 4, detail > 1 ? 6 : 4, { cap: false }); const from = m.count; m.mat(0.9, 0, 0, 0.16);
  const n = detail > 1 ? 7 : 5; for (let k = 0; k < n; k++) { const t = k / (n - 1), y = 2.6 + t * 12, w = Math.sin(PI * clamp(t * 0.86 + 0.14)) * 1.75 + 0.3; m.push(r.range(-0.3, 0.3), y, r.range(-0.3, 0.3), { ry: r.range(0, 6) }); m.blob(w, detail > 1 ? 2 : 1, 0.3, 1.6, k * 3.1, { sy: 1.75, puff: 0.3 }); if (detail > 1) leaves(m, r, w, 30, 1.75, 0.34); m.pop(); }
  const lo = hexLin('#1f3a10'), hi = hexLin('#7f9f3a'); m.repaint(from, (x, y, z, c, nx, ny) => [...mixc(lo, hi, clamp(y / 17 * 0.7 + ny * 0.2 + 0.1)), clamp(0.5 + Math.hypot(x, z) * 0.3)]); return m.build();
}
export function hedge(r) { const m = new Mesher(); m.mat(0.92, 0, 0, 0.04); for (let k = 0; k < 3; k++) { m.push(r.range(-1.3, 1.3), 0.75 + r.range(-0.1, 0.35), r.range(-0.7, 0.7), { ry: r.range(0, 6) }); m.blob(r.range(1.1, 1.6), 1, 0.3, 1.7, k * 5, { sy: 0.8, puff: 0.35 }); m.pop(); } const lo = hexLin('#1d3310'), hi = hexLin('#6d8c2c'); m.repaint(0, (x, y, z, c, nx, ny) => [...mixc(lo, hi, clamp(y / 2.4 * 0.7 + ny * 0.25)), clamp(0.35 + y * 0.4)]); return m.build(); }
export function boulder(r, col, detail = 2) { const m = new Mesher(); m.mat(0.93, 0, 0, 0).tint(col); m.push(0, 0.5, 0); m.blob(1.3, detail, 0.42, 1.1, r.range(0, 90), { sy: 0.72 }); m.pop(); m.repaint(0, (x, y, z, c, nx, ny) => { const k = 0.6 + 0.45 * clamp(y / 1.6) + 0.15 * ny; return [c[0] * k, c[1] * k, c[2] * k, clamp(0.4 + y * 0.6)]; }); return m.build(); }

function gable(m, w, h, d, over, roofCol, thick = 0.3) { // pitched roof along x (length d)
  m.tint(roofCol); const a = Math.atan2(h, w / 2), L = Math.hypot(w / 2 + over, h * (1 + over / (w / 2)));
  for (const s of [-1, 1]) m.at(0, h, 0, { ry: s > 0 ? 0 : PI }, q => q.at(0, 0, 0, { rx: a }, z => { z.push(0, 0, L / 2); z.box(d + over * 2, thick, L); z.pop(); }));
}
export function cottage(r, kind) {
  const m = new Mesher(), w = 5, d = kind ? 9.5 : 7.5, h = kind ? 3.6 : 3.1, wall = kind ? '#e9dcc0' : '#c9b08c', roof = kind ? '#5d6470' : '#9b5a3c';
  m.mat(0.9).tint(wall).box(d, h, w, { bevel: 0.08 });
  for (const s of [-1, 1]) { const c = hexLin(wall); m.tint(c); m.push(s * d / 2 - s * 0.01, h - 0.02, 0, { ry: s > 0 ? PI / 2 : -PI / 2 }); m.poly([[-w / 2, 0, 0], [w / 2, 0, 0], [0, 2.5, 0]]); m.pop(); }
  m.mat(0.85); m.push(0, h - 0.05, 0); gable(m, w, 2.5, d, 0.55, roof); m.pop();
  m.tint('#8a6a52').mat(0.9); m.push(d * 0.32, h + 1.2, 0.6); m.box(0.9, 2.6, 0.9, { bevel: 0.05 }); m.tint('#a3573a'); m.push(0, 2.6, 0); m.cyl(0.24, 0.2, 0.6, 6); m.pop(); m.pop();
  for (const s of [-1, 1]) for (let k = 0; k < (kind ? 4 : 3); k++) { const x = lerp(-d / 2 + 1.3, d / 2 - 1.3, k / (kind ? 3 : 2)); const door = k === 1 && s > 0; m.push(x, door ? 0 : 1.15, s * w / 2); m.tint('#fff6e2').mat(0.7).box(door ? 1.2 : 1.15, door ? 2.2 : 1.25, 0.16, { mid: false }); m.push(0, door ? 0.08 : 0.12, s * 0.05); if (door) m.tint('#3f6d6b').mat(0.5); else m.tint('#ffd38a').mat(0.12, 0, 0.32); m.box(door ? 0.9 : 0.86, door ? 1.95 : 1.0, 0.16); m.pop(); m.pop(); }
  m.repaint(0, (x, y, z, c, nx, ny, nz, a) => [c[0], c[1], c[2], a * clamp(0.55 + y * 0.35)]); return m.build();
}
export function church() {
  const m = new Mesher(); const st = '#b8ab93'; m.mat(0.92).tint(st).box(16, 5.6, 7, { bevel: 0.1 });
  for (const s of [-1, 1]) { m.tint(st); m.push(s * 8, 5.6, 0, { ry: s > 0 ? PI / 2 : -PI / 2 }); m.poly([[-3.5, 0, 0], [3.5, 0, 0], [0, 4, 0]]); m.pop(); }
  m.push(0, 5.55, 0); gable(m, 7, 4, 16, 0.4, '#5b6069', 0.32); m.pop();
  m.tint(st).push(-9.6, 0, 0).box(5, 13, 5, { bevel: 0.15 }); m.push(0, 13, 0); m.tint('#a79a83').box(5.7, 0.8, 5.7, { bevel: 0.1 }); for (const a of [-1, 1]) for (const b of [-1, 1]) m.at(a * 2.4, 0.8, b * 2.4, {}, q => q.cyl(0.42, 0.02, 2.2, 6)); m.tint('#4d565f').mat(0.6, 0.1); m.push(0, 0.7, 0, { ry: PI / 4 }); m.lathe([[3.3, 0], [2.6, 1.6], [0.02, 11.5]], 4, { crease: 0.1 }); m.pop(); m.tint('#e2b04a').mat(0.25, 1); m.at(0, 12, 0, {}, q => { q.cyl(0.08, 0.08, 1.7, 5); q.at(0, 1, 0, {}, z => z.box(0.12, 0.16, 1.1, { mid: true })); }); m.pop();
  m.mat(0.15, 0, 0.12).tint('#4b6f8f'); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) m.at(-4.6 + k * 3.4, 1.5, s * 3.52, {}, q => q.box(0.9, 2.7, 0.1)); for (const s of [-1, 1]) m.at(0, 9, s * 2.52, {}, q => q.box(1, 2.4, 0.1)); m.pop();
  m.repaint(0, (x, y, z, c, nx, ny, nz, a) => [c[0], c[1], c[2], a * clamp(0.55 + y * 0.2)]); return m.build();
}
export function windmill() {
  const m = new Mesher(); m.mat(0.88).tint('#efe6d2'); m.lathe([[3.6, 0], [3.3, 3], [2.5, 10.5], [2.45, 11.4]], 14); m.tint('#7a4d36'); m.at(0, 0, 0, {}, q => q.lathe([[3.75, 0], [3.7, 0.9], [3.4, 1]], 14));
  m.tint('#5b6572').mat(0.7); m.at(0, 11.2, 0, {}, q => q.lathe([[2.9, 0], [2.8, 0.5], [2.1, 2.4], [0.8, 3.7], [0.02, 4]], 14)); m.tint('#6b4a33').mat(0.85); m.at(-1.5, 13.4, 0, { rz: PI / 2 }, q => q.cyl(0.35, 0.28, 2.3, 8)); for (const a of [0.6, 2.2, 3.9]) m.at(Math.cos(a) * 3, 3.4, Math.sin(a) * 3, { ry: -a + PI / 2 }, q => { q.tint('#ffd48f').mat(0.15, 0, 0.3); q.box(0.8, 1.1, 0.4); });
  m.at(0, 0, 0, {}, q => { q.tint('#5e3f2b').mat(0.85); });
  const f = m.count; m.push(-3.6, 13.4, 0); for (let k = 0; k < 4; k++) { m.push(0, 0, 0, { rx: k * PI / 2 }); m.tint('#6b4a33').mat(0.85, 0, 0, 1); m.box(0.24, 10.4, 0.3); m.tint('#f6ecd6'); m.push(0.05, 2.2, 0.75, { ry: 0.18 }); m.box(0.07, 7.8, 1.45); m.tint('#6b4a33'); for (let j = 0; j < 7; j++) m.at(0.02, j * 1.28, 0, {}, z => z.box(0.13, 0.1, 1.6)); m.pop(); m.pop(); } m.tint('#4a3526'); m.push(-0.3, 0, 0); m.ball(0.55, 8, 6); m.pop(); m.pop(); m.setMat(f, () => [null, null, null, 1]);
  return m.build();
}
export function bale() { const m = new Mesher(); m.mat(0.95).tint('#d9ad4e'); m.push(0, 0.85, -0.7, { rx: PI / 2 }); m.lathe([[0, 0], [0.55, 0.0], [0.86, 0.06], [0.9, 0.7], [0.86, 1.34], [0.55, 1.4], [0, 1.4]], 14, { crease: 0.6 }); m.pop(); m.repaint(0, (x, y, z, c, nx, ny) => { const k = 0.7 + 0.3 * clamp(y / 1.7) + (Math.abs(nx) + Math.abs(ny) < 0.5 ? -0.12 : 0); return [c[0] * k, c[1] * k, c[2] * k, clamp(0.5 + y * 0.5)]; }); return m.build(); }
export function sheep() { const m = new Mesher(); m.mat(0.98).tint('#f3ead8'); m.push(0, 0.95, 0); m.blob(0.72, 2, 0.12, 3.5, 3, { sx: 1.35, sy: 0.92 }); m.pop(); m.tint('#2d2622').mat(0.9); m.push(1.02, 1.18, 0); m.blob(0.3, 1, 0.05, 1, 1, { sx: 1.3 }); m.pop(); for (const a of [-0.5, 0.5]) for (const b of [-0.3, 0.3]) m.at(a, 0, b, {}, q => q.cyl(0.09, 0.09, 0.6, 5, { cap: false })); return m.build(); }
export function balloon() {
  const m = new Mesher(), A = [1, 1, 1], B = hexLin('#fff4dd'); m.mat(0.55, 0, 0.0, 0);
  m.surf(24, 14, (u, v) => { const a = -u * TAU, y = v; const r = 6.2 * Math.sin(PI * Math.pow(y, 0.72)) * (1 + 0.025 * Math.cos(a * 12)) + (y < 0.02 ? 0.8 : 0) + 0.7 * (1 - y); return [Math.cos(a) * r, 4 + y * 14.5, Math.sin(a) * r]; }, { closeU: true, color: (u, v) => { const k = Math.floor(u * 12) % 2; const band = v > 0.52 && v < 0.62; return band ? hexLin('#e9b94f') : k ? A : B; } });
  m.tint('#8a5b34').mat(0.9); m.push(0, 0, 0).box(1.7, 1.3, 1.7, { bevel: 0.12 }).pop(); m.tint('#5a4632'); for (const a of [-1, 1]) for (const b of [-1, 1]) m.beam([a * 0.75, 1.2, b * 0.75], [a * 0.8, 4.4, b * 0.8], 0.04, 3); m.tint('#ffb84a').mat(0.5, 0, 0.6); m.at(0, 2.6, 0, {}, q => q.cyl(0.16, 0.05, 1, 6)); return m.build();
}
export function pole() { const m = new Mesher(); m.mat(0.92).tint('#5c4a38').cyl(0.16, 0.12, 8.6, 6); for (const y of [7.2, 8]) { m.at(0, y, 0, {}, q => q.box(0.14, 0.16, 2.3)); m.tint('#dfeee6').mat(0.15); for (const z of [-1, -0.45, 0.45, 1]) m.at(0, y + 0.16, z, {}, q => q.cyl(0.07, 0.05, 0.22, 5)); m.tint('#5c4a38').mat(0.92); } return m.build(); }
export function birds() { const m = new Mesher(), r = new Rng(9); for (let k = 0; k < 11; k++) { const x = -Math.abs(k - 5) * 2.4 + r.range(-1, 1), z = (k - 5) * 2.6 + r.range(-1, 1), y = r.range(-1.5, 1.5), w = [0.9, 0, 0, k / 20]; m.tint('#2b2b33'); m.mat(...w); const a = m.v(x + 0.6, y, z, 0, 1, 0, m.col, 0), b = m.v(x - 0.5, y, z, 0, 1, 0, m.col, 0), c = m.v(x - 0.2, y + 0.1, z + 1.5, 0, 1, 0, m.col, 1), d = m.v(x - 0.2, y + 0.1, z - 1.5, 0, 1, 0, m.col, 1); m.tri(a, b, c); m.tri(a, d, b); } return m.build(); }
export function tuft(r, base, tip, kind) {
  const m = new Mesher(), lo = mixc(hexLin(base), [0, 0, 0], 0.45), mid = hexLin(base), hi = hexLin(tip), n = kind === 0 ? 9 : 6;
  for (let k = 0; k < n; k++) { const a = r.range(0, TAU), q = r.range(0, 0.55), x = Math.cos(a) * q, z = Math.sin(a) * q, h = r.range(0.5, 1.05), b = r.range(0, TAU), w = 0.055, lx = Math.cos(a) * h * 0.35, lz = Math.sin(a) * h * 0.35, dx = Math.cos(b) * w, dz = Math.sin(b) * w; const c1 = kind === 0 ? mixc(mid, hi, 0.55) : mid; const N = [Math.sin(b), 0.6, -Math.cos(b)];
    const A = m.v(x - dx, -0.05, z - dz, ...N, lo, 0.4, [0.9, 0, 0, 0]), B = m.v(x + dx, -0.05, z + dz, ...N, lo, 0.4, [0.9, 0, 0, 0]), C = m.v(x + lx * 0.4 + dx * 0.8, h * 0.6, z + lz * 0.4 + dz * 0.8, ...N, mid, 0.9, [0.9, 0, 0, 0.14]), D = m.v(x + lx * 0.4 - dx * 0.8, h * 0.6, z + lz * 0.4 - dz * 0.8, ...N, mid, 0.9, [0.9, 0, 0, 0.14]), E = m.v(x + lx, h, z + lz, ...N, c1, 1, [0.9, 0, 0, 0.3]); m.quad(A, B, C, D); m.tri(D, C, E); }
  if (kind > 0) for (let k = 0; k < 5; k++) { const a = r.range(0, TAU), q = r.range(0.05, 0.6), x = Math.cos(a) * q, z = Math.sin(a) * q, h = r.range(0.7, 1.15); m.mat(0.8, 0, 0, 0.28).tint(hi); if (kind === 1) { const s = 0.16; for (let j = 0; j < 3; j++) { const b = j * PI / 3 + a; m.poly([[x - Math.cos(b) * s, h, z - Math.sin(b) * s], [x + Math.cos(b) * s, h, z + Math.sin(b) * s], [x + Math.cos(b) * s * 0.7, h + 0.2, z + Math.sin(b) * s * 0.7], [x - Math.cos(b) * s * 0.7, h + 0.2, z - Math.sin(b) * s * 0.7]]); } } else { m.poly([[x - 0.07, h - 0.45, z], [x + 0.07, h - 0.45, z], [x + 0.03, h + 0.1, z], [x - 0.03, h + 0.1, z]]); m.poly([[x, h - 0.45, z - 0.07], [x, h - 0.45, z + 0.07], [x, h + 0.1, z + 0.03], [x, h + 0.1, z - 0.03]]); } }
  return m.build();
}
// one 13-unit stone arch, crown at y = 0 (deck), springing at y = -7.4
export function viaductSpan(col) {
  const m = new Mesher(), W = 3.1, S = 6.5, c = hexLin(col), dk = mulc3(c, 0.72); m.mat(0.93).tint(c);
  const n = 12, ar = 5.3, sp = -7.4, pts = []; for (let k = 0; k <= n; k++) { const a = PI - PI * k / n; pts.push([Math.cos(a) * ar, sp + Math.sin(a) * ar]); }
  for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const a = pts[k], b = pts[k + 1]; const q = [[a[0], a[1], s * W], [b[0], b[1], s * W], [b[0], -0.05, s * W], [a[0], -0.05, s * W]]; m.poly(s > 0 ? q : q.reverse()); }
  for (const s of [-1, 1]) { for (const e of [-1, 1]) { const q = [[e * S, sp, s * W], [e * ar, sp, s * W], [e * ar, -0.05, s * W], [e * S, -0.05, s * W]]; m.poly(s * e < 0 ? q : q.reverse()); } }
  m.tint(dk); for (let k = 0; k < n; k++) { const a = pts[k], b = pts[k + 1]; m.poly([[a[0], a[1], W], [a[0], a[1], -W], [b[0], b[1], -W], [b[0], b[1], W]].reverse()); }
  m.tint(mulc3(c, 1.12)); for (const s of [-1, 1]) { m.push(0, -0.1, s * (W + 0.05)); m.box(13, 0.36, 0.62, { bevel: 0.05 }); m.push(0, 0.36, s * 0.05); m.tint(c).box(13, 0.85, 0.34); m.push(0, 0.85, 0); m.tint(mulc3(c, 1.18)).box(13, 0.16, 0.5); m.pop(); m.pop(); m.pop(); }
  for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const a = PI - PI * (k + 0.5) / n; m.tint(mulc3(c, k % 2 ? 1.1 : 0.94)); m.push(Math.cos(a) * (ar + 0.36), sp + Math.sin(a) * (ar + 0.36), s * W, { rz: a - PI / 2 }); m.box(1.36, 0.72, 0.18, { mid: true }); m.pop(); }
  m.repaint(0, (x, y, z, q, nx, ny, nz, a) => [q[0], q[1], q[2], a * (Math.abs(z) < W - 0.1 ? 0.55 : clamp(1.05 + y * 0.03))]); return m.build();
}
export function viaductPier(col) { const m = new Mesher(), c = hexLin(col); m.mat(0.93).tint(c); m.box(2.4, 10, 6.2, { noTop: true, noBottom: true }); m.tint(mulc3(c, 1.1)); m.push(0, 9.6, 0).box(2.9, 0.4, 6.8).pop(); return m.build(); }
export const mulc3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export { gable };
// Timber trestle: bents every step, scaled to reach the ground, with a deck between them
export function trestleBent(col) { const m = new Mesher(); m.tint(col).mat(0.92); for (const [a, b] of [[-1.2, -3.1], [1.2, 3.1], [-0.45, -1.0], [0.45, 1.0]]) m.beam([0, 0, b], [0, 10, a], 0.24, 6, 0.2); for (const y of [0.4, 3.4, 6.6]) m.push(0, y, 0).box(0.3, 0.3, lerp(5.8, 3.2, y / 10)).pop(); for (const [y0, y1] of [[0.6, 3.5], [3.7, 6.7]]) { const w = y => lerp(2.9, 1.4, y / 10); m.beam([0.2, y0, -w(y0)], [0.2, y1, w(y1)], 0.11, 4); m.beam([-0.2, y0, w(y0)], [-0.2, y1, -w(y1)], 0.11, 4); } m.push(0, 9.7, 0).box(0.5, 0.42, 4.6).pop(); return m.build(); }
export function trestleDeck(col) { const m = new Mesher(), c = hexLin(col); m.mat(0.92); for (const z of [-1.5, -0.6, 0.6, 1.5]) { m.tint(mulc3(c, 0.85)); m.push(0, -0.62, z).box(8, 0.5, 0.3).pop(); } m.tint(c); for (const s of [-1, 1]) { m.push(0, -0.1, s * 2.5).box(8, 0.14, 1.1).pop(); m.push(0, 0.95, s * 3.0).box(8, 0.12, 0.12).pop(); for (const x of [-3, -1, 1, 3]) m.push(x, 0, s * 3.0).box(0.13, 1, 0.13).pop(); } return m.build(); }
export function* trestle(A, bent, deck, step) {
  const { planet: P, s0, s1 } = A; let c = 0;
  for (let i = Math.ceil(s0 / step); i * step < s1; i++) { const s = i * step; if (P.span(s + step / 2) > 0.3) A.onLine(deck, s + step / 2, 0, -0.32); if (P.span(s) > 0.25) { const drop = A.H(s) - 1.0 - A.h(s, A.L(s)); if (drop > 0.3) A.onLine(bent, s, 0, -1.0 - drop - 0.8, { sy: (drop + 0.8) / 10 }); } if (++c % 6 === 0) yield; }
}
