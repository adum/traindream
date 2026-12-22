import * as THREE from 'three';
import { Mesher } from '../lib/mesher.js';
import { hexLin, lerp, clamp, PI, TAU, Rng, mixc } from '../lib/math.js';

// Livery: cobalt enamel, ivory porcelain, gold leaf.
export const LIV = { cobalt: hexLin('#17348f'), deep: hexLin('#0b1a4a'), ivory: hexLin('#f6ecd8'), gold: hexLin('#f0b44c'), iron: hexLin('#1b1d24'), steel: hexLin('#aeb4bd'), red: hexLin('#a81f1c'), copper: hexLin('#d9784a'), warm: hexLin('#ffc36b'), roof: hexLin('#e9e2d2') };
const ENAMEL = [0.16, 0, 0, 0], PORC = [0.22, 0, 0, 0], GOLD = [0.22, 1, 0, 0], IRON = [0.55, 0.4, 0, 0], STEEL = [0.25, 0.9, 0, 0];
const use = (m, c, mt) => m.tint(LIV[c] || c).mat(...mt);
export const CAR_L = 8.8;

const arc = (r, y0, h, n, z0 = 1, z1 = -1) => Array.from({ length: n + 1 }, (_, k) => { const a = lerp(0, PI, k / n); return [Math.cos(a) * r, y0 + Math.sin(a) * h]; });
function archWin(w, h, n = 6) { const p = [[-w / 2, 0], [w / 2, 0]]; for (let k = 0; k <= n; k++) { const a = k / n * PI; p.push([Math.cos(a) * w / 2, h - w / 2 + Math.sin(a) * w / 2]); } return p; }

function underframe(m, L, bog) {
  use(m, 'iron', IRON); m.push(0, 0.72, 0).box(L - 0.3, 0.26, 2.5).pop();
  for (const x of [-0.9, 0.9]) m.push(x, 0.42, 0).box(1.2, 0.34, 2.1, { bevel: 0.05 }).pop();
  for (const x of bog) { for (const z of [-1.12, 1.12]) { use(m, 'iron', IRON); m.push(x, 0.36, z).box(2.5, 0.34, 0.16, { bevel: 0.05 }).pop(); use(m, 'gold', GOLD); for (const q of [-0.78, 0.78]) m.push(x + q, 0.5, z + Math.sign(z) * 0.08, { rx: PI / 2 }).cyl(0.13, 0.13, 0.1, 8).pop(); } use(m, 'iron', IRON); m.push(x, 0.5, 0).box(0.7, 0.24, 2.2).pop(); }
}
function bodyShell(m, L, o = {}) {
  const W = 1.56, x0 = -L / 2 + (o.tail || 0), x1 = L / 2, C = LIV.cobalt, I = LIV.ivory, G = LIV.gold, g = GOLD;
  const side = [[W - 0.10, 0.86, C, ENAMEL], [W, 1.05, C, ENAMEL], [W, 1.72, G, g], [W + 0.035, 1.735, G, g], [W + 0.035, 1.80, G, g], [W, 1.815, I, PORC], [W - 0.03, 3.16, G, g], [W + 0.05, 3.2, G, g], [W + 0.05, 3.3, G, g], [W - 0.02, 3.34, LIV.roof, PORC]];
  const roof = []; for (let k = 1; k <= 7; k++) { const a = k / 7 * 1.17; roof.push([W * Math.cos(a) * 0.99, 3.34 + Math.sin(a) * 0.74, LIV.roof, PORC]); }
  const half = [...side, ...roof], full = [...half, ...half.slice(0, -1).reverse().map((p, i, A) => { const nx = A[i + 1] || p; return [-p[0], p[1], (i < A.length - 1 ? A[i + 1][2] : p[2]), (i < A.length - 1 ? A[i + 1][3] : p[3])]; })];
  full[half.length - 1] = [-half[half.length - 1][0], half[half.length - 1][1], LIV.roof, PORC]; full.splice(half.length - 1, 0, [half[half.length - 1][0], half[half.length - 1][1], LIV.roof, PORC]);
  const b = 0.24; m.prism(full, x0 + b, x1 - b); m.prism(full, x1 - b, x1, { s1: 0.9, cy: 2.2, slant: 0.5 }); m.prism(full, x0, x0 + b, { s0: 0.9, cy: 2.2, slant: 0.5 });
  const caps = full.map(p => [p[0] * 0.9, 2.2 + (p[1] - 2.2) * 0.9]); use(m, 'cobalt', ENAMEL); m.prism(caps, x1 - 0.02, x1, { cap1: true }); m.prism(caps, x0, x0 + 0.02, { cap0: true });
  // raised clerestory with little lit panes
  if (!o.noClere) {
    const c0 = x0 + 0.75, c1 = x1 - 0.75, z = 0.62, y = 3.86, sec = [[z, y, LIV.cobalt, ENAMEL], [z, y + 0.34, LIV.gold, GOLD], [z + 0.1, y + 0.36, LIV.gold, GOLD], [z + 0.1, y + 0.42, LIV.cobalt, ENAMEL]]; for (let k = 1; k < 8; k++) { const a = k / 8 * PI; sec.push([Math.cos(a) * (z + 0.08), y + 0.42 + Math.sin(a) * 0.2, LIV.cobalt, ENAMEL]); } sec.push([-z - 0.1, y + 0.42, LIV.gold, GOLD], [-z - 0.1, y + 0.36, LIV.gold, GOLD], [-z, y + 0.34, LIV.cobalt, ENAMEL], [-z, y]);
    use(m, 'cobalt', ENAMEL); m.prism(sec, c0, c1, { cap0: true, cap1: true }); m.tint(LIV.warm).mat(0.2, 0, 0.42); const n = Math.round((c1 - c0) / 0.62); for (let k = 0; k < n; k++) for (const s of [-1, 1]) m.push(lerp(c0 + 0.35, c1 - 0.35, k / (n - 1)), y + 0.08, s * (z + 0.012)).box(0.4, 0.2, 0.03).pop();
    use(m, 'gold', GOLD); const nv = o.vents ?? 4; for (let k = 0; k < nv; k++) m.push(nv > 1 ? lerp(c0 + 0.9, c1 - 0.9, k / (nv - 1)) : (c0 + c1) / 2, y + 0.6, 0).lathe([[0.05, 0], [0.06, 0.07], [0.17, 0.1], [0.15, 0.17], [0, 0.22]], 10).pop();
  }
  use(m, 'gold', GOLD); for (const x of [x0 + 0.5, x1 - 0.5]) { const p = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * PI; p.push([x, 3.34 + Math.sin(a) * 0.74, Math.cos(a) * W * 0.995]); } m.tube(p, 0.035, 5, { cap: false }); }
}
function windows(m, L, n, x0, x1, o = {}) {
  for (const s of [-1, 1]) for (let k = 0; k < n; k++) {
    const x = lerp(x0, x1, n > 1 ? k / (n - 1) : 0.5); m.push(x, 1.98, s * 1.545, { ry: s > 0 ? 0 : PI });
    use(m, 'gold', GOLD); m.slab(archWin(o.w ? o.w + 0.14 : 1.0, 1.12), 0.05); m.push(0, 0.06, 0.015); m.tint(LIV.warm).mat(0.08, 0, 0.36); m.slab(archWin(o.w || 0.86, 1.0), 0.05); m.pop();
    use(m, 'gold', GOLD); m.push(0, 0.62, 0.05).box(o.w || 0.86, 0.03, 0.02).pop(); m.pop();
  }
}
function gangway(m, x, dir) { m.tint([0.03, 0.028, 0.03]).mat(0.9, 0, 0, 0); for (let k = 0; k < 4; k++) m.push(x + dir * (0.06 + k * 0.11), 0.95, 0).box(0.06, 2.25 + (k % 2) * 0.1, 1.5 + (k % 2) * 0.12).pop(); m.push(x + dir * 0.2, 1.0, 0).box(0.44, 2.1, 1.35).pop(); }

export function coach() {
  const m = new Mesher(), L = CAR_L; underframe(m, L, [-L / 2 + 1.9, L / 2 - 1.9]); bodyShell(m, L); windows(m, L, 6, -L / 2 + 1.15, L / 2 - 1.15); gangway(m, L / 2, 1); gangway(m, -L / 2, -1);
  use(m, 'gold', GOLD); for (const s of [-1, 1]) m.push(0, 1.36, s * 1.575, { rx: PI / 2 }).torus(0.22, 0.025, 18, 5).pop(); return m.build();
}
export function garden() { // a rolling greenhouse: low walls, open to the light. The glazing is drawn separately.
  const m = new Mesher(), L = CAR_L, W = 1.56; underframe(m, L, [-L / 2 + 1.9, L / 2 - 1.9]); const C = LIV.cobalt, G = LIV.gold;
  const wall = [[W - 0.1, 0.86, C, ENAMEL], [W, 1.05, C, ENAMEL], [W, 1.72, G, GOLD], [W + 0.05, 1.74, G, GOLD], [W + 0.05, 1.84, G, GOLD], [W - 0.1, 1.86, LIV.deep, ENAMEL], [W - 0.12, 1.2, LIV.deep, ENAMEL]], left = wall.slice().reverse().map((p, i, A) => [-p[0], p[1], A[Math.min(i + 1, A.length - 1)][2], A[Math.min(i + 1, A.length - 1)][3]]);
  m.prism(wall, -L / 2, L / 2); m.prism(left, -L / 2, L / 2); m.tint(hexLin('#3a2415')).mat(0.95); m.push(0, 1.1, 0).box(L - 0.3, 0.45, 2.8).pop();
  for (const x of [-1, 1]) { use(m, 'cobalt', ENAMEL); m.push(x * (L / 2 - 0.12), 0.86, 0).box(0.24, 1.0, 3.1).pop(); }
  // ribs of the glasshouse
  use(m, 'gold', GOLD); const rib = (x, r) => { const p = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * PI; p.push([x, 1.82 + Math.sin(a) * 2.42, Math.cos(a) * W]); } m.tube(p, r, 5, { cap: false }); }; for (let k = 0; k <= 8; k++) rib(lerp(-L / 2 + 0.1, L / 2 - 0.1, k / 8), k % 8 ? 0.032 : 0.07);
  for (const a of [0.5, 1.05, PI / 2, PI - 1.05, PI - 0.5]) m.beam([-L / 2 + 0.1, 1.82 + Math.sin(a) * 2.42, Math.cos(a) * W], [L / 2 - 0.1, 1.82 + Math.sin(a) * 2.42, Math.cos(a) * W], a === PI / 2 ? 0.055 : 0.025, 5);
  gangway(m, L / 2, 1); gangway(m, -L / 2, -1); return m.build();
}
export function gardenPlants() { // cuttings from every world; each pops up once its world has been visited
  const m = new Mesher(), r = new Rng(3), leaf = hexLin('#2f7d2a'), lt = hexLin('#8fc04a'), L = CAR_L; const f = m.count;
  for (let k = 0; k < 26; k++) { const x = r.range(-L / 2 + 0.5, L / 2 - 0.5), z = r.range(-1.2, 1.2), s = r.range(0.24, 0.5); m.mat(0.85, 0, 0, 0.1).push(x, 1.55 + s * 0.4, z).blob(s, 1, 0.35, 2, k, { sy: 0.9, puff: 0.3 }).pop(); }
  m.repaint(f, (x, y, z, c, nx, ny) => mixc(leaf, lt, clamp(ny * 0.4 + 0.4)));
  m.mat(0.9).tint('#6a4a2c').push(-2.6, 1.5, 0).tube([[0, 0, 0], [0.1, 0.7, 0.05], [-0.05, 1.3, 0]], 0.09, 6).pop(); const q = m.count; for (const [x, y, z, s] of [[-2.7, 3.1, 0, 0.62], [-2.2, 2.85, 0.4, 0.42], [-3.05, 2.8, -0.35, 0.44]]) m.mat(0.85, 0, 0, 0.1).push(x, y, z).blob(s, 2, 0.3, 2, x, { puff: 0.3 }).pop(); m.repaint(q, (x, y, z, c, nx, ny) => mixc(hexLin('#3b7a22'), hexLin('#a9cc4c'), clamp(ny * 0.4 + 0.45)));
  for (let k = 0; k < 18; k++) { const c = r.pick(['#ff5a4a', '#ffd24a', '#f4f0ff', '#c77dff', '#ff8fb8']); m.tint(c).mat(0.6, 0, 0.12).push(r.range(-3.9, 3.9), r.range(1.75, 2.15), r.range(-1.2, 1.2)).blob(0.12, 1, 0.1, 1, k).pop(); }
  m.tint(LIV.warm).mat(0.3, 0, 0.6); for (let k = 0; k < 7; k++) { const x = lerp(-3.7, 3.7, k / 6); m.push(x, 3.86 + 0.1 * Math.cos(k * 2), (k % 2 ? 0.3 : -0.3)).ball(0.085, 8, 6).pop(); } return m.build();
}
export function glasshouse() { const m = new Mesher(), L = CAR_L; m.tint([0.8, 0.95, 1]).mat(0.05); m.surf(24, 8, (u, v) => { const a = u * PI; return [lerp(-L / 2 + 0.1, L / 2 - 0.1, v), 1.82 + Math.sin(a) * 2.4, Math.cos(a) * 1.54]; }, { flip: true }); for (const s of [-1, 1]) { const p = [[s * (L / 2 - 0.1), 1.82, 1.5]]; for (let k = 1; k <= 14; k++) { const a = k / 14 * PI; p.push([s * (L / 2 - 0.1), 1.82 + Math.sin(a) * 2.4, Math.cos(a) * 1.54]); } m.poly(s > 0 ? p.slice().reverse() : p); } return m.build(); }

// Tail car: a small saloon in front and, behind it, an open deck where the passengers sit.
export const DECK = { y: 1.72, x0: -4.3, x1: 1.5, post: -2.98, seats: [[0.72, 0.84], [0.72, -0.84], [-0.7, 0.84], [-0.7, -0.84], [-2.12, 0.84], [-2.12, -0.84]] };
export function observation() {
  const m = new Mesher(), L = CAR_L, W = 1.56, X = DECK.x1, ex = -L / 2, Y = DECK.y, C = LIV.cobalt, G = LIV.gold; underframe(m, L, [-2.5, 2.5]); bodyShell(m, L, { tail: L / 2 + X, vents: 1 }); windows(m, L, 2, X + 0.92, L / 2 - 0.92); gangway(m, L / 2, 1);
  // sides of the deck, with the same mouldings as the coaches
  const wall = [[W - 0.1, 0.86, C, ENAMEL], [W, 1.05, C, ENAMEL], [W, 1.66, G, GOLD], [W + 0.04, 1.68, G, GOLD], [W + 0.04, 1.78, G, GOLD], [W - 0.1, 1.8, LIV.ivory, PORC], [W - 0.13, Y - 0.05, LIV.ivory, PORC]], left = wall.slice().reverse().map((p, i, A) => { const q = A[Math.min(i + 1, A.length - 1)]; return [-p[0], p[1], q[2], q[3]]; }); m.prism(wall, ex, X + 0.04); m.prism(left, ex, X + 0.04);
  use(m, 'cobalt', ENAMEL); m.push(ex + 0.08, 0.84, 0).box(0.16, 0.84, 3.06, { bevel: 0.04 }).pop(); use(m, 'gold', GOLD); m.push(ex + 0.06, 1.66, 0).box(0.24, 0.13, 3.2, { bevel: 0.03 }).pop(); m.push(ex + 0.02, 0.84, 0).box(0.1, 0.06, 3.1).pop();
  for (const z of [-0.85, 0.85]) { use(m, 'iron', IRON); m.push(ex - 0.05, 0.68, z, { rz: PI / 2 }).cyl(0.13, 0.11, 0.1, 12).pop(); }
  // teak planks and a red runner down the aisle
  const n = 11, w = 2.86 / n, r = new Rng(11); for (let k = 0; k < n; k++) { const t = r.range(0.78, 1.12), z = (k - (n - 1) / 2) * w; m.tint(hexLin('#a9703f').map(v => v * t)).mat(0.6); m.push((ex + X) / 2, Y - 0.12, z).box(X - ex - 0.16, 0.12, w - 0.014).pop(); } m.tint([0.03, 0.018, 0.01]).mat(0.9).push((ex + X) / 2, Y - 0.16, 0).box(X - ex - 0.16, 0.08, 2.86).pop();
  m.tint('#a3201f').mat(0.92).push(-0.8, Y, 0).box(4.3, 0.012, 0.62).pop(); use(m, 'gold', [0.5, 0.6, 0, 0]); for (const z of [-0.27, 0.27]) m.push(-0.8, Y + 0.004, z).box(4.3, 0.012, 0.03).pop();
  // railing: open enough to see everyone through
  use(m, 'gold', GOLD); const top = 2.44, zr = 1.45, rail = (y, q, seg) => m.tube([[X, y, -zr], [ex + 0.4, y, -zr], [ex + 0.14, y, -zr + 0.08], [ex + 0.06, y, -zr + 0.34], [ex + 0.06, y, zr - 0.34], [ex + 0.14, y, zr - 0.08], [ex + 0.4, y, zr], [X, y, zr]], q, seg); rail(top, 0.042, 7); rail(2.14, 0.018, 5);
  for (const z of [-zr, zr]) for (let k = 0; k <= 16; k++) { const x = lerp(ex + 0.42, X - 0.06, k / 16), p = k % 4 === 0; m.beam([x, 1.78, z], [x, top, z], p ? 0.032 : 0.013, p ? 6 : 4); if (p) m.push(x, top + 0.05, z).ball(0.055, 8, 6).pop(); } for (let k = 0; k <= 9; k++) { const z = lerp(-1.12, 1.12, k / 9); m.beam([ex + 0.06, 1.78, z], [ex + 0.06, top, z], 0.013, 4); }
  // lamp standard: the guard's favourite thing to hold on to
  m.push(DECK.post, Y, 0).lathe([[0.17, 0], [0.16, 0.05], [0.07, 0.1], [0.045, 0.2], [0.036, 0.26], [0.034, 2.04], [0.07, 2.08], [0.05, 2.14], [0.12, 2.2], [0.13, 2.23]], 12).pop(); m.push(DECK.post, Y + 2.56, 0).lathe([[0.15, -0.02], [0.13, 0.05], [0.03, 0.09], [0, 0.16]], 12).pop(); m.tint(LIV.warm).mat(0.2, 0, 0.66).push(DECK.post, Y + 2.38, 0).ball(0.18, 14, 9).pop();
  // saloon door and portholes
  for (const [z, q, h, y] of [[0, 0.74, 1.62, Y], [-0.95, 0.5, 0.5, 2.5], [0.95, 0.5, 0.5, 2.5]]) { m.push(X - 0.01, y, z, { ry: -PI / 2 }); use(m, 'gold', GOLD); m.slab(z ? disc(q / 2 + 0.06) : archWin(q + 0.12, h + 0.06), 0.06); m.push(0, z ? 0 : 0.04, 0.02).tint(LIV.warm).mat(0.1, 0, 0.42).slab(z ? disc(q / 2) : archWin(q, h - 0.04), 0.05).pop(); m.pop(); } use(m, 'gold', GOLD); m.push(X - 0.08, Y + 0.02, 0).box(0.05, 1.5, 0.03).pop();
  // headboard: a ringed world in gold on a lit disc
  m.push(ex - 0.02, 1.27, 0, { ry: -PI / 2 }); use(m, 'gold', GOLD); m.push(0, 0, 0, { rx: PI / 2 }).cyl(0.52, 0.52, 0.08, 28).pop(); m.push(0, 0, 0.07, { rx: PI / 2 }).mat(0.3, 0, 0.16).tint(LIV.cobalt).cyl(0.45, 0.45, 0.04, 28).pop(); m.push(0, 0, 0.13).mat(0.3, 0, 0.42).tint(LIV.warm).ball(0.2, 14, 8).pop(); m.push(0, 0, 0.14, { rx: PI / 2 - 0.5, ry: 0.35 }).mat(0.2, 1, 0.2).tint(LIV.gold).torus(0.33, 0.028, 26, 5).pop(); m.pop();
  for (const z of [-1.28, 1.28]) { use(m, 'gold', GOLD); m.push(ex - 0.05, 1.1, z).box(0.2, 0.38, 0.3, { bevel: 0.05 }).pop(); m.tint('#ff2a18').mat(0.15, 0, 0.78); m.push(ex - 0.15, 1.29, z, { rz: PI / 2 }).cyl(0.11, 0.09, 0.09, 12).pop(); }
  return m.build();
}
const disc = (r, n = 18) => Array.from({ length: n }, (_, k) => [Math.cos(k / n * TAU) * r, Math.sin(k / n * TAU) * r]);
export function tender() { // cobalt tub with a brass cradle for the star
  const m = new Mesher(), L = 5.6, W = 1.55, C = LIV.cobalt, G = LIV.gold; use(m, 'iron', IRON); m.push(0, 0.7, 0).box(L, 0.3, 2.4).pop(); for (const z of [-1.1, 1.1]) m.push(0, 0.36, z).box(4.6, 0.4, 0.16, { bevel: 0.05 }).pop();
  const wall = [[W, 0.95, C, ENAMEL], [W, 2.15, G, GOLD], [W + 0.05, 2.2, G, GOLD], [W + 0.05, 2.32, G, GOLD], [W - 0.14, 2.34, LIV.ivory, PORC], [W - 0.16, 1.5]], left = wall.slice().reverse().map((p, i, A) => { const q = A[Math.min(i + 1, A.length - 1)]; return [-p[0], p[1], q[2], q[3]]; });
  m.prism(wall, -L / 2, L / 2); m.prism(left, -L / 2, L / 2); for (const s of [-1, 1]) { use(m, 'cobalt', ENAMEL); m.push(s * (L / 2 - 0.1), 0.95, 0).box(0.2, 1.38, 3.1, { bevel: 0.04 }).pop(); use(m, 'gold', GOLD); m.push(s * (L / 2 - 0.1), 2.32, 0).box(0.26, 0.08, 3.16).pop(); }
  use(m, 'ivory', PORC); m.push(0, 1.45, 0).box(L - 0.4, 0.12, 2.8).pop(); use(m, 'gold', GOLD); for (const s of [-1, 1]) { m.push(0, 1.35, s * 1.575, { rx: PI / 2 }).torus(0.34, 0.03, 20, 5).pop(); for (const x of [-1.9, 1.9]) m.push(x, 1.57, s * 0.9).lathe([[0.3, 0], [0.3, 0.5], [0.2, 0.72], [0, 0.78]], 12).pop(); }
  m.push(0, 1.57, 0).lathe([[1.15, 0], [1.1, 0.12], [0.62, 0.22], [0.5, 0.42], [0.62, 0.6]], 24).pop(); for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; m.tube([[Math.cos(a) * 1.05, 1.65, Math.sin(a) * 1.05], [Math.cos(a) * 1.5, 2.3, Math.sin(a) * 1.3], [Math.cos(a) * 1.5, 3.1, Math.sin(a) * 1.3]], t => 0.07 - 0.02 * t, 6); } return m.build();
}
export function starRing(R, r) { const m = new Mesher(); use(m, 'gold', [0.18, 1, 0.12, 0]); m.lathe([[R - r, -r * .55], [R + r, -r * .55], [R + r, r * .55], [R - r, r * .55], [R - r, -r * .55]], 56); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; m.push(Math.cos(a) * R, 0, Math.sin(a) * R).ball(r * 0.75, 6, 5).pop(); } return m.build(); }

export function loco() {
  const m = new Mesher(), y = 2.42, R = 1.14; // boiler along x, cab at the back
  use(m, 'iron', IRON); m.push(0.2, 0.86, 0).box(10.4, 0.3, 1.5).pop(); m.push(4.75, 0.5, 0).box(0.5, 0.62, 2.5, { bevel: 0.08 }).pop();
  use(m, 'cobalt', ENAMEL); m.push(-1.9, y, 0, { rz: -PI / 2 }).lathe([[0, 0], [R + 0.1, 0], [R + 0.1, 1.9], [R, 2.2], [R, 5.0], [0, 5.0]], 28).pop();
  use(m, 'iron', [0.4, 0.5, 0, 0]); m.push(3.1, y, 0, { rz: -PI / 2 }).lathe([[R + 0.02, 0], [R + 0.05, 1.5], [R - 0.1, 1.68], [0.5, 1.86], [0, 1.9]], 28).pop();
  use(m, 'gold', GOLD); for (const [x, r] of [[-1.88, R + 0.12], [0.0, R + 0.12], [0.35, R + 0.03], [1.5, R + 0.03], [2.6, R + 0.03], [3.12, R + 0.07], [4.62, R + 0.07]]) m.push(x, y, 0, { rz: -PI / 2 }).lathe([[r - 0.05, -0.05], [r + 0.02, -0.05], [r + 0.02, 0.05], [r - 0.05, 0.05]], 28).pop();
  m.push(0.95, y + R - 0.12, 0).lathe([[0.62, 0], [0.5, 0.12], [0.44, 0.5], [0.36, 0.72], [0.18, 0.84], [0, 0.87]], 18).pop(); m.push(2.25, y + R - 0.1, 0).lathe([[0.5, 0], [0.38, 0.1], [0.34, 0.34], [0.2, 0.5], [0, 0.54]], 16).pop();
  use(m, 'cobalt', ENAMEL); m.push(3.95, y + R - 0.1, 0).lathe([[0.52, 0], [0.36, 0.14], [0.31, 0.3], [0.33, 0.95]], 18).pop(); use(m, 'copper', GOLD); m.push(3.95, y + R + 0.82, 0).lathe([[0.33, 0], [0.42, 0.1], [0.46, 0.24], [0.36, 0.28], [0.27, 0.2], [0.25, 0]], 18).pop(); m.tint([0.01, 0.01, 0.012]).mat(1).push(3.95, y + R + 0.9, 0).cyl(0.27, 0.27, 0.02, 14).pop();
  // running boards, pipes, handrails
  for (const s of [-1, 1]) {
    use(m, 'ivory', PORC); m.push(1.6, 1.62, s * 1.3).box(7.0, 0.1, 0.72).pop(); use(m, 'gold', GOLD); m.push(1.6, 1.58, s * 1.67).box(7.0, 0.16, 0.05).pop(); m.beam([-1.6, y + 0.55, s * (R + 0.14)], [4.3, y + 0.55, s * (R + 0.14)], 0.032, 6);
    use(m, 'copper', GOLD); m.tube([[0.9, y + R * 0.95, s * 0.4], [1.3, y + 0.75, s * (R + 0.05)], [2.6, y - 0.1, s * (R + 0.14)], [3.6, 1.75, s * 1.2]], 0.085, 7); use(m, 'cobalt', ENAMEL); m.push(3.75, 0.62, s * 1.32, { rz: -PI / 2 }).push(0, -0.75, 0).cyl(0.42, 0.42, 1.5, 14).pop().pop(); use(m, 'gold', GOLD); for (const q of [-0.76, 0.7]) m.push(3.75 + q, 0.62, s * 1.32, { rz: -PI / 2 }).cyl(0.45, 0.45, 0.07, 14).pop();
    use(m, 'cobalt', ENAMEL); m.push(3.9, 2.0, s * 1.5).box(1.7, 1.75, 0.07, { bevel: 0.03 }).pop(); use(m, 'gold', GOLD); m.push(3.9, 2.95, s * 1.55, { rx: PI / 2 }).torus(0.3, 0.035, 18, 5).pop(); m.push(3.9, 2.95, s * 1.56).ball(0.15, 10, 6).pop();
  }
  use(m, 'red', [0.4, 0, 0, 0]); m.push(5.05, 0.62, 0).box(0.16, 0.62, 2.9, { bevel: 0.05 }).pop(); use(m, 'gold', GOLD); for (let k = -4; k <= 4; k++) m.beam([5.12, 0.62, k * 0.3], [5.75, 0.16, k * 0.19], 0.035, 5); m.push(5.1, y + 0.15, 0, { rz: -PI / 2 }).lathe([[0.4, 0], [0.42, 0.25], [0.36, 0.32]], 18).pop(); m.tint('#fff3cf').mat(0.1, 0, 0.95).push(5.32, y + 0.15, 0, { rz: -PI / 2 }).cyl(0.33, 0.3, 0.06, 18).pop();
  // cab
  const W = 1.56, C = LIV.cobalt, G = LIV.gold, I = LIV.ivory, x0 = -5.2, x1 = -1.95; const sec = [[W, 0.95, C, ENAMEL], [W, 2.0, G, GOLD], [W + 0.03, 2.02, G, GOLD], [W + 0.03, 2.1, I, PORC], [W, 3.35]]; const left = sec.slice().reverse().map((p, i, A) => { const q = A[Math.min(i + 1, A.length - 1)]; return [-p[0], p[1], q[2], q[3]]; }); m.prism(sec, x0 + 0.6, x1); m.prism(left, x0 + 0.6, x1); use(m, 'ivory', PORC); m.push(x1 - 0.05, 0.95, 0).box(0.12, 2.6, 3.08).pop();
  const roof = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * PI; roof.push([Math.cos(a) * 1.72, 3.32 + Math.sin(a) * 0.72, LIV.roof, PORC]); } m.prism(roof, x0 + 0.1, x1 + 0.25); use(m, 'deep', ENAMEL); m.prism(roof.map(p => [p[0] * 0.96, 3.32 + (p[1] - 3.32) * 0.88]).reverse(), x0 + 0.12, x1 + 0.2); use(m, 'gold', GOLD); for (const x of [x0 + 0.1, x1 + 0.25]) m.tube(roof.map(p => [x, p[1], p[0]]), 0.05, 6); m.push(-3.5, 3.98, 0).box(1.3, 0.14, 1.0, { bevel: 0.05 }).pop();
  for (const s of [-1, 1]) { m.push(-3.0, 2.2, s * 1.555, { ry: s > 0 ? 0 : PI }); use(m, 'gold', GOLD); m.slab(archWin(1.24, 1.08), 0.05); m.push(0, 0.06, 0.02).tint(LIV.warm).mat(0.1, 0, 0.4).slab(archWin(1.1, 0.96), 0.05).pop(); m.pop(); }
  m.tint(LIV.warm).mat(0.4, 0, 0.55).push(x1 - 0.14, 1.75, 0).box(0.06, 0.8, 1.0, { bevel: 0.02 }).pop(); use(m, 'iron', IRON); m.push(-3.6, 0.9, 0).box(3.0, 0.12, 2.9).pop(); return m.build();
}
export function wheel(r, spokes, col) { const m = new Mesher(); for (const s of [-1, 1]) { m.push(0, 0, s * 0.95, { rx: PI / 2 }); use(m, 'steel', STEEL); m.lathe([[r - 0.1, -0.07], [r, -0.07], [r, 0.07], [r - 0.1, 0.07], [r - 0.1, -0.07]], 24); m.tint(LIV[col]).mat(0.4); m.cyl(r * 0.2, r * 0.2, 0.16, 10); for (let k = 0; k < spokes; k++) m.push(0, 0.04, 0, { ry: k / spokes * TAU }).push(r * 0.52, 0, 0).box(r * 0.8, 0.07, r * 0.1, { mid: true }).pop().pop(); m.pop(); use(m, 'gold', GOLD); m.push(0, 0, s * 1.06, { rx: PI / 2 }).cyl(r * 0.12, r * 0.12, 0.06, 8).pop(); } use(m, 'iron', IRON); m.push(0, 0, -0.95, { rx: PI / 2 }).cyl(0.08, 0.08, 1.9, 6).pop(); return m.build(); }
export function rod() { const m = new Mesher(); use(m, 'steel', STEEL); for (const s of [-1]) { } m.box(4.4, 0.16, 0.08, { mid: true, bevel: 0.02 }); for (const x of [-2.1, 0, 2.1]) m.push(x, 0, 0, { rx: PI / 2 }).push(0, -0.07, 0).cyl(0.15, 0.15, 0.14, 10).pop().pop(); return m.build(); }

// Side booster on two rams that slide through pivots in the sill: a big nozzle to the rear and a small
// one in the nose for braking. It is always the same size. s is the side of the train it lives on.
export const RAM = { y: 0.88, z: 1.8, stow: [0.70, -0.75], out: [1.33, 0.35] };
export function pod(s) {
  const m = new Mesher(); m.push(0, 0, 0, { sz: s }); m.push(0, 0, 0, { rz: -PI / 2 }); use(m, 'ivory', PORC); m.lathe([[0.36, -1.5], [0.5, -1.1], [0.54, 0.4], [0.46, 1.1]], 20); use(m, 'cobalt', ENAMEL); m.lathe([[0.46, 1.1], [0.38, 1.5], [0.24, 1.8], [0, 1.84]], 20); use(m, 'gold', GOLD); for (const y of [-1.1, 0.4, 1.1]) m.push(0, y, 0).lathe([[0.45, -0.05], [y === 1.1 ? 0.5 : 0.56, -0.05], [y === 1.1 ? 0.5 : 0.56, 0.05], [0.45, 0.05]], 20).pop(); m.pop();
  bell(m, -1.5, 0.52, 0.8); m.push(0, 0, 0, { ry: PI }); bell(m, -1.76, 0.25, 0.4); m.pop(); use(m, 'gold', GOLD); for (const a of [0.1, PI / 2 + 0.25]) m.push(-0.9, 0, 0, { rx: a }).push(0, 0.5, 0).slab([[-0.7, 0], [0.45, 0], [-0.25, 0.34], [-0.85, 0.4]], 0.05).pop().pop();
  for (const x of [-0.75, 0.75]) { use(m, 'steel', STEEL); m.beam([x, 0, -0.4], [x, 0, -1.36], 0.062, 8); use(m, 'gold', GOLD); m.beam([x, 0, -0.46], [x, 0, -0.62], 0.12, 10); } m.pop(); return m.build();
}
function bell(m, x, r, l) { m.push(x, 0, 0, { rz: PI / 2 }); use(m, 'copper', [0.26, 1, 0, 0]); m.lathe([[r * 0.42, -0.05], [r * 0.45, 0.1 * l], [r * 0.7, 0.45 * l], [r * 0.94, 0.85 * l], [r, l], [r * 0.93, l], [r * 0.84, 0.8 * l], [r * 0.6, 0.42 * l], [r * 0.3, 0.05 * l]], 20, { color: (k, a, y) => k > 0.5 ? [0.15, 0.055, 0.02, clamp((1 - k) * 2.4), [0.7, 0, 1, 0]] : [...LIV.copper, 1, [0.26, 1, 0, 0]] }); use(m, 'gold', GOLD); m.push(0, l, 0).torus(r * 0.97, 0.04, 22, 5).pop(); m.pop(); }
// The banking engine. Railways have always pushed trains up steep hills with a second engine behind;
// this one has a rocket on it. It runs up behind the train, takes the rounded end of the glass in a
// padded cradle, couples on, pushes, and is left behind after the landing. Origin: rail level, mid-wheelbase.
export const BANK = { at: 49.1, y: 1.92, tip: 0.2, bore: 3.4, hinge: 1.12, seat: [-0.36, 2.52] };
export function banker() {
  const m = new Mesher(), Y = BANK.y; // frame, axle guards, buffer beam and drawbar
  use(m, 'iron', IRON); m.push(-0.1, 0.62, 0).box(3.9, 0.24, 1.9, { bevel: 0.04 }).pop(); for (const x of [-1.35, 1.35]) for (const z of [-1.12, 1.12]) { use(m, 'iron', IRON); m.push(x, 0.3, z).box(0.8, 0.36, 0.14, { bevel: 0.04 }).pop(); use(m, 'gold', GOLD); m.push(x, 0.45, z + Math.sign(z) * 0.06, { rx: PI / 2 }).cyl(0.15, 0.15, 0.12, 10).pop(); }
  use(m, 'red', [0.4, 0, 0, 0]); m.push(2.02, 0.5, 0).box(0.18, 0.46, 2.5, { bevel: 0.05 }).pop(); for (const z of [-0.85, 0.85]) { m.push(2.1, 0.68, z, { rz: -PI / 2 }); use(m, 'iron', IRON); m.cyl(0.1, 0.08, 0.45, 10); use(m, 'gold', GOLD); m.push(0, 0.45, 0).cyl(0.2, 0.22, 0.09, 14).pop().pop(); } use(m, 'steel', STEEL); m.beam([2.0, 0.72, 0], [2.74, 0.72, 0], 0.07, 8); m.push(2.74, 0.72, 0, { rx: PI / 2 }).torus(0.12, 0.04, 14, 6).pop();
  for (const x of [-0.9, 0.55]) for (const z of [-0.62, 0.62]) { use(m, 'iron', IRON); m.push(x, 0.86, z).box(0.34, 0.5, 0.3, { bevel: 0.05 }).pop(); }
  // cradle: the same curve as the end of the glass, a finger's breadth outside it, open at the top
  const cup = (g, u, v) => { const n = lerp(0.985, 0.66, v), k = Math.sqrt(1 - n * n), h = clamp(k / 0.9), cy = 2 + 0.7 * h * h * (3 - 2 * h), a = lerp(-0.12, -PI + 0.12, u); return [BANK.tip + (1 - n) * BANK.bore - g * 0.7, cy + Math.sin(a) * (2.72 * k + g), Math.cos(a) * (2.42 * k + g)]; };
  m.tint('#8e1f1b').mat(0.6); m.surf(26, 9, (u, v) => cup(0.05, u, v)); use(m, 'ivory', PORC); m.surf(26, 9, (u, v) => cup(0.17, u, v), { flip: true }); use(m, 'gold', GOLD); m.tube(Array.from({ length: 27 }, (_, k) => cup(0.11, k / 26, 1)), 0.1, 8); for (const u of [0, 1]) m.tube(Array.from({ length: 9 }, (_, k) => cup(0.11, u, k / 8)), 0.075, 7); for (const u of [0.25, 0.5, 0.75]) m.tube(Array.from({ length: 8 }, (_, k) => cup(0.18, u, k / 7)), 0.045, 6);
  // barrel, cowl and engine plate, along -x
  m.push(0, Y, 0, { rz: PI / 2 }); use(m, 'ivory', PORC); m.lathe([[0.5, -0.32], [0.92, -0.1], [1.06, 0.2], [1.08, 0.9], [1.04, 1.2]], 30); use(m, 'cobalt', ENAMEL); m.lathe([[1.04, 1.2], [1.18, 1.5], [1.42, 1.78], [1.44, 1.86]], 30); use(m, 'ivory', PORC); m.lathe([[1.4, 1.86], [0.9, 1.8], [0, 1.72]], 30); use(m, 'gold', GOLD); for (const [r, y, w] of [[1.075, 0.16, 0.05], [1.06, 1.2, 0.06], [1.42, 1.84, 0.055]]) m.push(0, y, 0).lathe([[r - 0.06, -w], [r + 0.03, -w], [r + 0.03, w], [r - 0.06, w]], 30).pop(); for (let k = 0; k < 14; k++) { const a = (k + 0.5) / 14 * TAU; m.push(Math.cos(a) * 1.3, 1.87, Math.sin(a) * 1.3).ball(0.045, 6, 4).pop(); } m.pop();
  // cockpit: coaming, well, headrest
  const [sx] = BANK.seat, top = Y + 1.07; m.tint([0.02, 0.018, 0.02]).mat(0.9).push(sx, top - 0.03, 0, { sx: 1.35 }).cyl(0.36, 0.38, 0.05, 22).pop(); use(m, 'gold', GOLD); m.push(sx, top + 0.01, 0, { sx: 1.35 }).torus(0.39, 0.04, 26, 6).pop(); m.tint('#8e1f1b').mat(0.55).push(sx - 0.46, top + 0.14, 0).ball(0.2, 12, 8, { sy: 1.1 }).pop(); use(m, 'ivory', PORC); m.push(sx - 0.74, top - 0.02, 0, { sx: 1.7, sy: 0.85, sz: 0.72 }).ball(0.3, 14, 8).pop();
  for (const z of [-1, 1]) { use(m, 'gold', GOLD); m.push(-0.9, Y, z * 1.08, { rz: PI / 2 }).push(0, -1.02, 0).cyl(0.085, 0.085, 2.0, 10).pop().pop(); } return m.build();
}
export function bells() { const m = new Mesher(), Y = BANK.y; m.push(0, Y, 0); bell(m, -1.72, 0.86, 1.4); for (const [y, z] of BELLS) { m.push(0, y, z); bell(m, -1.7, 0.34, 0.72); m.pop(); } m.pop(); return m.build(); }
export const BELLS = [[0.80, 0.84], [0.80, -0.84], [-0.80, 0.84], [-0.80, -0.84]];
// a wing of the banking engine, hinged along its root; folded it stands up beside the barrel. The lamp at the tip is red to the left and green to the right
export function wing(s) { const m = new Mesher(); m.push(0, 0, 0, { sz: s }).push(0, 0, 0, { rx: PI / 2 }); use(m, 'cobalt', ENAMEL); m.slab([[0.05, 0.04], [-0.75, 0.86], [-1.75, 1.5], [-2.7, 1.78], [-2.42, 0.95], [-1.95, 0.04]], 0.11); use(m, 'gold', GOLD); m.tube([[0.05, 0.04, 0], [-0.75, 0.86, 0], [-1.75, 1.5, 0], [-2.7, 1.78, 0]], 0.062, 6); m.tint(s > 0 ? '#22ff7a' : '#ff2a18').mat(0.2, 0, 0.8).push(-2.66, 1.8, 0).ball(0.09, 10, 7).pop(); m.pop().pop(); return m.build(); }
// the pilot's bubble, hinged along its left edge
export function bubble() { const m = new Mesher(); m.tint([0.8, 0.95, 1]).mat(0.05).push(0, 0, 0, { sx: 1.3 }).lathe(Array.from({ length: 10 }, (_, k) => { const a = k / 9 * PI / 2; return [Math.cos(a) * 0.4, Math.sin(a) * 0.86]; }), 24).pop(); return m.build(); }
export function bubbleFrame() { const m = new Mesher(); use(m, 'gold', GOLD); m.push(0, 0.01, 0, { sx: 1.3 }).torus(0.4, 0.03, 26, 5).pop(); for (const x of [-0.18, 0.2]) { const w = Math.sqrt(1 - (x / 0.52) ** 2); m.tube(Array.from({ length: 13 }, (_, k) => { const a = k / 12 * PI; return [x, Math.sin(a) * 0.865 * w, Math.cos(a) * 0.405 * w]; }), 0.016, 5); } return m.build(); }

// Where the moving parts sit in the frame of the line under them: e runs from stowed (0) to ready (1)
const _r = new THREE.Matrix4();
export function podAt(p, e) { const r = lerp(RAM.stow[0], RAM.out[0], e), a = lerp(RAM.stow[1], RAM.out[1], e); p.y = RAM.y + Math.sin(a) * r; p.z = p.s * (RAM.z + Math.cos(a) * r); p.l ||= new THREE.Matrix4(); return p.l.makeRotationX(-p.s * a).setPosition(0, p.y, p.z); }
export function wingAt(w, e, shake = 0) { const a = lerp(-1.5, 0.13, e) + shake; return w.m.matrix.makeRotationX(w.s * a).setPosition(0, BANK.y, w.s * BANK.hinge); }
