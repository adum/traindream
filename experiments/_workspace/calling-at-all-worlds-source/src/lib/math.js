export const PI = Math.PI;
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, x) => clamp((x - a) / (b - a));
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sstep5 = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };
export const pulse = (a, b, c, d, x) => sstep(a, b, x) * (1 - sstep(c, d, x));
export const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
export const mod = (a, n) => ((a % n) + n) % n;
export const smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };
export const smax = (a, b, k) => -smin(-a, -b, k);

export class Rng {
  constructor(seed = 1) { this.a = (Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0) || 1; for (let i = 0; i < 3; i++) this.next(); }
  next() {
    this.a = (this.a + 0x6d2b79f5) >>> 0;
    let t = this.a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a, b) { return a + (b - a) * this.next(); }
  int(a, b) { return Math.floor(this.range(a, b + 1)); }
  chance(p) { return this.next() < p; }
  pick(list) { return list[Math.floor(this.next() * list.length)]; }
  sign() { return this.next() < 0.5 ? -1 : 1; }
  gauss() { return (this.next() + this.next() + this.next() + this.next() - 2) * 0.86; }
}

export function hash3(x, y = 0, z = 0) {
  let h = Math.imul(x | 0, 0x8da6b343) ^ Math.imul(y | 0, 0xd8163841) ^ Math.imul(z | 0, 0xcb1ab31f);
  h = Math.imul(h ^ (h >>> 13), 0x5bd1e995);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

// ---------------------------------------------------------------- noise
const perm = new Uint8Array(1024);
{
  const r = new Rng(77);
  const base = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(r.next() * (i + 1)); [base[i], base[j]] = [base[j], base[i]]; }
  for (let i = 0; i < 1024; i++) perm[i] = base[i & 255];
}
const gx = new Float32Array(256), gy = new Float32Array(256), gz = new Float32Array(256);
{
  const r = new Rng(1234);
  for (let i = 0; i < 256; i++) {
    let x, y, z, l;
    do { x = r.range(-1, 1); y = r.range(-1, 1); z = r.range(-1, 1); l = x * x + y * y + z * z; } while (l > 1 || l < 0.05);
    l = 1.52 / Math.sqrt(l);
    gx[i] = x * l; gy[i] = y * l; gz[i] = z * l;
  }
}
// Gradient noise, roughly -1..1
export function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const fx = x - xi, fy = y - yi, fz = z - zi;
  const X = xi & 255, Y = yi & 255, Z = zi & 255;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const w = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
  const A = perm[X] + Y, B = perm[X + 1] + Y;
  const AA = perm[A] + Z, AB = perm[A + 1] + Z, BA = perm[B] + Z, BB = perm[B + 1] + Z;
  const fx1 = fx - 1, fy1 = fy - 1, fz1 = fz - 1;
  let g = perm[AA]; const n000 = gx[g] * fx + gy[g] * fy + gz[g] * fz;
  g = perm[BA]; const n100 = gx[g] * fx1 + gy[g] * fy + gz[g] * fz;
  g = perm[AB]; const n010 = gx[g] * fx + gy[g] * fy1 + gz[g] * fz;
  g = perm[BB]; const n110 = gx[g] * fx1 + gy[g] * fy1 + gz[g] * fz;
  g = perm[AA + 1]; const n001 = gx[g] * fx + gy[g] * fy + gz[g] * fz1;
  g = perm[BA + 1]; const n101 = gx[g] * fx1 + gy[g] * fy + gz[g] * fz1;
  g = perm[AB + 1]; const n011 = gx[g] * fx + gy[g] * fy1 + gz[g] * fz1;
  g = perm[BB + 1]; const n111 = gx[g] * fx1 + gy[g] * fy1 + gz[g] * fz1;
  const a = n000 + u * (n100 - n000), b = n010 + u * (n110 - n010);
  const c = n001 + u * (n101 - n001), d = n011 + u * (n111 - n011);
  const e = a + v * (b - a), f = c + v * (d - c);
  return e + w * (f - e);
}
export function fbm3(x, y, z, oct = 4, lac = 2.03, gain = 0.5) {
  let a = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) {
    s += a * noise3(x, y, z); n += a;
    a *= gain; x = x * lac + 17.13; y = y * lac + 3.71; z = z * lac + 9.17;
  }
  return s / n;
}
export function ridged3(x, y, z, oct = 4, lac = 2.07, gain = 0.5) {
  let a = 1, s = 0, n = 0, prev = 1;
  for (let i = 0; i < oct; i++) {
    let r = 1 - Math.abs(noise3(x, y, z)) * 1.25; r = r < 0 ? 0 : r * r;
    s += a * r * prev; n += a; prev = clamp(r * 1.4, 0.15, 1);
    a *= gain; x = x * lac + 11.3; y = y * lac + 5.9; z = z * lac + 21.7;
  }
  return s / n;
}
export function billow3(x, y, z, oct = 4, lac = 2.05, gain = 0.5) {
  let a = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) {
    s += a * Math.min(1, Math.abs(noise3(x, y, z)) * 1.6); n += a;
    a *= gain; x = x * lac + 7.7; y = y * lac + 13.1; z = z * lac + 2.9;
  }
  return s / n;
}
// 2D cellular noise. Writes nearest distance, second distance, cell hash and centre.
export function cell2(x, y, out, jitter = 0.85, seed = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  let d1 = 9, d2 = 9, id = 0, cx = 0, cy = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const ix = xi + i, iy = yi + j;
    const px = ix + 0.5 + (hash3(ix, iy, seed) - 0.5) * jitter;
    const py = iy + 0.5 + (hash3(ix, iy, seed + 101) - 0.5) * jitter;
    const d = Math.hypot(px - x, py - y);
    if (d < d1) { d2 = d1; d1 = d; id = hash3(ix, iy, seed + 202); cx = px; cy = py; } else if (d < d2) d2 = d;
  }
  out.d1 = d1; out.d2 = d2; out.id = id; out.x = cx; out.y = cy;
  return out;
}

// ---------------------------------------------------------------- colour
export function hexLin(hex) {
  const n = typeof hex === 'number' ? hex : parseInt(hex.replace('#', ''), 16);
  const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return [f((n >> 16) & 255), f((n >> 8) & 255), f(n & 255)];
}
export const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const mulc = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const lumc = c => c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
// The colour c with its hue turned: 120 degrees takes red to green. Brightness stays about the same.
export const hueRows = deg => { const a = deg * PI / 180, C = Math.cos(a), k = (1 - C) / 3, s = Math.sin(a) / Math.sqrt(3); return [C + k, k - s, k + s, k + s, C + k, k - s, k - s, k + s, C + k]; };
export function turnHue(c, deg) { if (!deg) return c; const m = hueRows(deg), h = [0, 3, 6].map(i => Math.max(0, m[i] * c[0] + m[i + 1] * c[1] + m[i + 2] * c[2])); return mulc(h, Math.sqrt((lumc(c) + 1e-4) / (lumc(h) + 1e-4))); }
