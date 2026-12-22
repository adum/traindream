import * as THREE from 'three';
import { Rng } from '../lib/math.js';

// A tileable 64^3 volume: R soft fbm, G independent fbm, B cells, A fine grain.
export function* noiseVolume(N = 64) {
  const data = new Uint8Array(N * N * N * 4), rng = new Rng(4242);
  const lattice = f => { const g = new Float32Array(f * f * f * 3); for (let i = 0; i < f * f * f; i++) { let x, y, z, l; do { x = rng.range(-1, 1); y = rng.range(-1, 1); z = rng.range(-1, 1); l = x * x + y * y + z * z; } while (l > 1 || l < .01); l = 1 / Math.sqrt(l); g[i * 3] = x * l; g[i * 3 + 1] = y * l; g[i * 3 + 2] = z * l; } return g; };
  const sample = (g, f, x, y, z) => {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), a = x - X, b = y - Y, c = z - Z, u = a * a * a * (a * (a * 6 - 15) + 10), v = b * b * b * (b * (b * 6 - 15) + 10), w = c * c * c * (c * (c * 6 - 15) + 10); let r = 0;
    for (let k = 0; k < 8; k++) { const i = k & 1, j = (k >> 1) & 1, l = k >> 2, q = (((X + i) % f) + ((Y + j) % f) * f + ((Z + l) % f) * f * f) * 3; r += (i ? u : 1 - u) * (j ? v : 1 - v) * (l ? w : 1 - w) * (g[q] * (a - i) + g[q + 1] * (b - j) + g[q + 2] * (c - l)); }
    return r;
  };
  const oct = [4, 8, 16, 32], L1 = oct.map(lattice), L2 = oct.map(lattice), Lg = [lattice(24)], pts = []; const C = 7;
  for (let i = 0; i < C * C * C; i++) pts.push([rng.next(), rng.next(), rng.next()]);
  const inv = 1 / N;
  for (let z = 0; z < N; z++) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = (z * N * N + y * N + x) * 4, X = x * inv, Y = y * inv, Z = z * inv; let a = 0, b = 0, w = .5;
      for (let o = 0; o < 4; o++) { a += w * sample(L1[o], oct[o], X * oct[o], Y * oct[o], Z * oct[o]); b += w * sample(L2[o], oct[o], X * oct[o], Y * oct[o], Z * oct[o]); w *= .5; }
      const cx = X * C, cy = Y * C, cz = Z * C, ix = Math.floor(cx), iy = Math.floor(cy), iz = Math.floor(cz); let d = 9;
      for (let c = -1; c <= 1; c++) for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const A = (ix + p + C) % C, B = (iy + q + C) % C, D = (iz + c + C) % C, h = pts[A + B * C + D * C * C]; const e = ix + p + h[0] - cx, f = iy + q + h[1] - cy, g = iz + c + h[2] - cz; d = Math.min(d, e * e + f * f + g * g); }
      data[i] = Math.max(0, Math.min(255, (a * 1.25 + .5) * 255)); data[i + 1] = Math.max(0, Math.min(255, (b * 1.25 + .5) * 255)); data[i + 2] = Math.min(255, Math.sqrt(d) * 255); data[i + 3] = Math.max(0, Math.min(255, (sample(Lg[0], 24, X * 24, Y * 24, Z * 24) * 1.1 + .5) * 255));
    }
    if (z % 4 === 3) yield;
  }
  const t = new THREE.Data3DTexture(data, N, N, N); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.unpackAlignment = 4; t.needsUpdate = true;
  return t;
}
