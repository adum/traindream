/*
 * The Amber Line — an endless procedural railway journey.
 * Pure WebGL 1 renderer, no external dependencies.
 */
(function () {
  'use strict';

  // ---------------------------------------------------------------- math ----
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smoothstep(a, b, x) { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerp3(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  function hash2(x, z) { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function m4identity(o) {
    o[0] = 1; o[1] = 0; o[2] = 0; o[3] = 0; o[4] = 0; o[5] = 1; o[6] = 0; o[7] = 0;
    o[8] = 0; o[9] = 0; o[10] = 1; o[11] = 0; o[12] = 0; o[13] = 0; o[14] = 0; o[15] = 1; return o;
  }
  function m4mul(out, a, b) {
    const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3], a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11], a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[4]; b1 = b[5]; b2 = b[6]; b3 = b[7];
    out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[8]; b1 = b[9]; b2 = b[10]; b3 = b[11];
    out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[12]; b1 = b[13]; b2 = b[14]; b3 = b[15];
    out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    return out;
  }
  function m4perspective(out, fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2);
    out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
    out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
    out[8] = 0; out[9] = 0; out[10] = (far + near) / (near - far); out[11] = -1;
    out[12] = 0; out[13] = 0; out[14] = (2 * far * near) / (near - far); out[15] = 0;
    return out;
  }
  function m4lookAt(out, eye, center, up) {
    let z0 = eye[0] - center[0], z1 = eye[1] - center[1], z2 = eye[2] - center[2];
    let len = Math.hypot(z0, z1, z2) || 1; z0 /= len; z1 /= len; z2 /= len;
    let x0 = up[1] * z2 - up[2] * z1, x1 = up[2] * z0 - up[0] * z2, x2 = up[0] * z1 - up[1] * z0;
    len = Math.hypot(x0, x1, x2);
    if (!len) { x0 = 1; x1 = 0; x2 = 0; } else { x0 /= len; x1 /= len; x2 /= len; }
    const y0 = z1 * x2 - z2 * x1, y1 = z2 * x0 - z0 * x2, y2 = z0 * x1 - z1 * x0;
    out[0] = x0; out[1] = y0; out[2] = z0; out[3] = 0;
    out[4] = x1; out[5] = y1; out[6] = z1; out[7] = 0;
    out[8] = x2; out[9] = y2; out[10] = z2; out[11] = 0;
    out[12] = -(x0 * eye[0] + x1 * eye[1] + x2 * eye[2]);
    out[13] = -(y0 * eye[0] + y1 * eye[1] + y2 * eye[2]);
    out[14] = -(z0 * eye[0] + z1 * eye[1] + z2 * eye[2]);
    out[15] = 1;
    return out;
  }
  function m4compose(out, tx, ty, tz, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    out[0] = c; out[1] = 0; out[2] = -s; out[3] = 0;
    out[4] = 0; out[5] = 1; out[6] = 0; out[7] = 0;
    out[8] = s; out[9] = 0; out[10] = c; out[11] = 0;
    out[12] = tx; out[13] = ty; out[14] = tz; out[15] = 1;
    return out;
  }
  function m3rotY(out, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    out[0] = c; out[1] = 0; out[2] = -s;
    out[3] = 0; out[4] = 1; out[5] = 0;
    out[6] = s; out[7] = 0; out[8] = c;
    return out;
  }
  function rotXZ(x, z, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return [x * c + z * s, -x * s + z * c];
  }

  // ------------------------------------------------------------- geometry ----
  function Builder() { this.v = []; }
  Builder.prototype.push = function (p, n, c) {
    this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2]);
  };
  function pushTri(B, a, b, c, n, col) {
    B.push(a, n, col); B.push(b, n, col); B.push(c, n, col);
  }
  function pushQuad(B, a, b, c, d, n, col) {
    pushTri(B, a, b, c, n, col); pushTri(B, a, c, d, n, col);
  }
  function addBox(B, cx, cy, cz, sx, sy, sz, col, yaw) {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const c = Math.cos(yaw || 0), s = Math.sin(yaw || 0);
    const P = (x, y, z) => [cx + x * c + z * s, cy + y, cz - x * s + z * c];
    const R = (nx, ny, nz) => [nx * c + nz * s, ny, -nx * s + nz * c];
    const p000 = P(-hx, -hy, -hz), p100 = P(hx, -hy, -hz), p110 = P(hx, hy, -hz), p010 = P(-hx, hy, -hz);
    const p001 = P(-hx, -hy, hz), p101 = P(hx, -hy, hz), p111 = P(hx, hy, hz), p011 = P(-hx, hy, hz);
    pushQuad(B, p100, p000, p010, p110, R(0, 0, -1), col);
    pushQuad(B, p001, p101, p111, p011, R(0, 0, 1), col);
    pushQuad(B, p000, p001, p011, p010, R(-1, 0, 0), col);
    pushQuad(B, p101, p100, p110, p111, R(1, 0, 0), col);
    pushQuad(B, p000, p100, p101, p001, R(0, -1, 0), col);
    pushQuad(B, p010, p011, p111, p110, R(0, 1, 0), col);
  }
  function addCone(B, cx, cy, cz, r, h, col, seg) {
    seg = seg || 7;
    const apex = [cx, cy + h, cz];
    const base = [];
    for (let i = 0; i < seg; i++) { const a = (i / seg) * Math.PI * 2; base.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]); }
    for (let i = 0; i < seg; i++) {
      const p0 = base[i], p1 = base[(i + 1) % seg];
      const mx = (p0[0] + p1[0]) / 2 - cx, mz = (p0[2] + p1[2]) / 2 - cz;
      const nl = Math.hypot(mx, mz) || 1;
      let n = [mx / nl, r / h, mz / nl];
      const nn = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / nn, n[1] / nn, n[2] / nn];
      pushTri(B, apex, p1, p0, n, col);
    }
    for (let i = 1; i < seg - 1; i++) pushTri(B, base[0], base[i], base[i + 1], [0, -1, 0], col);
  }
  function addCyl(B, cx, cy, cz, r, h, col, seg, yaw) {
    seg = seg || 7;
    const c = Math.cos(yaw || 0), s = Math.sin(yaw || 0);
    const at = (a, y) => { const lx = Math.cos(a) * r, lz = Math.sin(a) * r; return [cx + lx * c + lz * s, cy + y, cz - lx * s + lz * c]; };
    const bot = [], top = [];
    for (let i = 0; i < seg; i++) { const a = (i / seg) * Math.PI * 2; bot.push(at(a, 0)); top.push(at(a, h)); }
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      const mx = (bot[i][0] + bot[j][0]) / 2 - cx, mz = (bot[i][2] + bot[j][2]) / 2 - cz;
      const nl = Math.hypot(mx, mz) || 1;
      pushQuad(B, bot[i], bot[j], top[j], top[i], [mx / nl, 0, mz / nl], col);
      pushTri(B, top[0], top[i], top[j], [0, 1, 0], col);
      pushTri(B, bot[0], bot[j], bot[i], [0, -1, 0], col);
    }
  }
  function addSphere(B, cx, cy, cz, r, col, segU, segV, sy) {
    segU = segU || 7; segV = segV || 5; sy = sy === undefined ? 1 : sy;
    const P = (th, ph) => [cx + r * Math.sin(th) * Math.cos(ph), cy + r * Math.cos(th) * sy, cz + r * Math.sin(th) * Math.sin(ph)];
    const N = (pt) => { const n = [pt[0] - cx, (pt[1] - cy) / (sy || 1), pt[2] - cz]; const l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l]; };
    for (let v = 0; v < segV; v++) {
      const th0 = (v / segV) * Math.PI, th1 = ((v + 1) / segV) * Math.PI;
      for (let u = 0; u < segU; u++) {
        const ph0 = (u / segU) * Math.PI * 2, ph1 = ((u + 1) / segU) * Math.PI * 2;
        const a = P(th0, ph0), b = P(th1, ph0), c = P(th1, ph1), d = P(th0, ph1);
        pushTri(B, a, b, c, N(a), col); pushTri(B, a, c, d, N(a), col);
      }
    }
  }
  function addWheel(B, cx, cy, cz, r, w, col) {
    const seg = 12, half = w / 2;
    const ring = (x) => { const pts = []; for (let i = 0; i < seg; i++) { const a = (i / seg) * Math.PI * 2; pts.push([cx + x, cy + Math.cos(a) * r, cz + Math.sin(a) * r]); } return pts; };
    const A = ring(-half), D = ring(half);
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      const ny = (A[i][1] - cy) / r + (A[j][1] - cy) / r, nz = (A[i][2] - cz) / r + (A[j][2] - cz) / r;
      const nl = Math.hypot(ny, nz) || 1, n = [0, ny / nl, nz / nl];
      pushQuad(B, A[i], A[j], D[j], D[i], n, col);
      pushTri(B, [cx - half, cy, cz], A[j], A[i], [-1, 0, 0], col);
      pushTri(B, [cx + half, cy, cz], D[i], D[j], [1, 0, 0], col);
    }
  }

  // --------------------------------------------------------------- biomes ----
  const BL = 340, TW = 0.34;
  const BIOMES = [
    { type: 'plains', g: [0.30, 0.48, 0.23], g2: [0.44, 0.60, 0.29], fol: [0.15, 0.38, 0.19], trunk: [0.30, 0.22, 0.14], sky: [0.58, 0.75, 0.91], fog: [0.80, 0.88, 0.95], hill: [0.42, 0.55, 0.40] },
    { type: 'desert', g: [0.78, 0.66, 0.42], g2: [0.89, 0.79, 0.53], fol: [0.40, 0.54, 0.30], trunk: [0.50, 0.40, 0.25], sky: [0.92, 0.83, 0.62], fog: [0.94, 0.86, 0.68], hill: [0.83, 0.69, 0.47] },
    { type: 'snow', g: [0.87, 0.91, 0.95], g2: [0.97, 0.99, 1.0], fol: [0.14, 0.34, 0.28], trunk: [0.35, 0.28, 0.22], sky: [0.78, 0.86, 0.95], fog: [0.90, 0.94, 0.98], hill: [0.80, 0.86, 0.93] },
    { type: 'autumn', g: [0.50, 0.40, 0.22], g2: [0.66, 0.50, 0.26], fol: [0.82, 0.42, 0.16], trunk: [0.32, 0.24, 0.16], sky: [0.70, 0.78, 0.86], fog: [0.87, 0.81, 0.73], hill: [0.60, 0.48, 0.32] },
    { type: 'canyon', g: [0.68, 0.38, 0.24], g2: [0.80, 0.50, 0.30], fol: [0.42, 0.50, 0.28], trunk: [0.40, 0.30, 0.20], sky: [0.86, 0.78, 0.62], fog: [0.89, 0.77, 0.61], hill: [0.72, 0.42, 0.28] },
    { type: 'forest', g: [0.20, 0.36, 0.20], g2: [0.28, 0.46, 0.26], fol: [0.10, 0.32, 0.16], trunk: [0.26, 0.20, 0.13], sky: [0.60, 0.74, 0.88], fog: [0.76, 0.84, 0.90], hill: [0.26, 0.40, 0.28] }
  ];
  function biomeIndexAt(z) { return Math.floor(z / BL); }
  function biomeAt(z) {
    const pos = z / BL, i0 = Math.floor(pos), frac = pos - i0;
    const a = BIOMES[((i0 % BIOMES.length) + BIOMES.length) % BIOMES.length];
    const b = BIOMES[(((i0 + 1) % BIOMES.length) + BIOMES.length) % BIOMES.length];
    const t = smoothstep(1 - TW, 1, frac);
    return {
      type: t < 0.5 ? a.type : b.type,
      g: lerp3(a.g, b.g, t), g2: lerp3(a.g2, b.g2, t), fol: lerp3(a.fol, b.fol, t),
      trunk: lerp3(a.trunk, b.trunk, t), sky: lerp3(a.sky, b.sky, t),
      fog: lerp3(a.fog, b.fog, t), hill: lerp3(a.hill, b.hill, t)
    };
  }

  // ---------------------------------------------------------------- track ----
  function cx(z) { return 12 * Math.sin(z * 0.012) + 5 * Math.sin(z * 0.031 + 1.3); }
  function cdx(z) { return 12 * 0.012 * Math.cos(z * 0.012) + 5 * 0.031 * Math.cos(z * 0.031 + 1.3); }
  function yawAt(z) { return Math.atan2(cdx(z), 1); }
  function terrain(x, z) {
    const base = Math.sin(x * 0.028 + 1.7) * Math.cos(z * 0.021) * 2.2 +
      Math.sin(x * 0.011 - 0.6) * Math.cos(z * 0.017 + 1.1) * 3.0 +
      Math.sin((x + z) * 0.006) * 2.0;
    const dc = Math.abs(x - cx(z));
    return base * smoothstep(7, 26, dc);
  }
  function terrainN(x, z) {
    const e = 1.5, hx = terrain(x + e, z) - terrain(x - e, z), hz = terrain(x, z + e) - terrain(x, z - e);
    let n = [-hx, 2 * e, -hz]; const l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l];
  }
  function groundColor(x, z, pal) {
    const t = clamp(0.5 + 0.34 * Math.sin(x * 0.05 + 1.3) * Math.cos(z * 0.04 - 0.7) + 0.16 * Math.sin((x + z) * 0.09), 0, 1);
    const c = lerp3(pal.g, pal.g2, t);
    const shade = 0.9 + 0.12 * Math.sin(x * 0.021 - 0.4) * Math.cos(z * 0.017 + 0.9);
    return [c[0] * shade, c[1] * shade, c[2] * shade];
  }
  function pushQuadVC(B, p0, n0, c0, p1, n1, c1, p2, n2, c2, p3, n3, c3) {
    B.push(p0, n0, c0); B.push(p1, n1, c1); B.push(p2, n2, c2);
    B.push(p0, n0, c0); B.push(p2, n2, c2); B.push(p3, n3, c3);
  }

  const RAIL = [0.55, 0.55, 0.58], TIE = [0.34, 0.25, 0.16], BALLAST = [0.30, 0.29, 0.27];

  function buildGround(B, z0, z1) {
    const stepX = 11, stepZ = 5;
    for (let z = z0; z < z1; z += stepZ) {
      for (let x = -110; x < 110; x += stepX) {
        const x1 = x + stepX, z1c = z + stepZ;
        const p00 = [x, terrain(x, z), z], p10 = [x1, terrain(x1, z), z];
        const p11 = [x1, terrain(x1, z1c), z1c], p01 = [x, terrain(x, z1c), z1c];
        const n00 = terrainN(x, z), n10 = terrainN(x1, z), n11 = terrainN(x1, z1c), n01 = terrainN(x, z1c);
        const c00 = groundColor(x, z, biomeAt(z)), c10 = groundColor(x1, z, biomeAt(z));
        const c11 = groundColor(x1, z1c, biomeAt(z1c)), c01 = groundColor(x, z1c, biomeAt(z1c));
        pushQuadVC(B, p00, n00, c00, p10, n10, c10, p11, n11, c11, p01, n01, c01);
      }
    }
  }

  function buildTrack(B, z0, z1) {
    for (let z = z0; z < z1; z += 2) {
      const x = cx(z), yw = yawAt(z);
      addBox(B, x, 0.10, z, 2.6, 0.22, 0.55, TIE, yw);
    }
    for (let z = z0; z + 2 <= z1; z += 2) {
      const xa = cx(z), xb = cx(z + 2);
      const dx = xb - xa, dz = 2, len = Math.hypot(dx, dz), yw = Math.atan2(dx, dz);
      const px = dz / len, pz = -dx / len;
      const mx = (xa + xb) / 2, mz = z + 1;
      addBox(B, mx, 0.05, mz, 3.6, 0.12, len, BALLAST, yw);
      for (const off of [-0.72, 0.72]) {
        addBox(B, mx + px * off, 0.26, mz + pz * off, 0.14, 0.16, len + 0.06, RAIL, yw);
      }
    }
  }

  // ------------------------------------------------------------- scenery ----
  function addTree(B, x, y, z, s, pal, rng) {
    addCyl(B, x, y, z, 0.16 * s, 1.5 * s, pal.trunk, 6);
    const fol = [pal.fol[0] * (0.85 + rng() * 0.3), pal.fol[1] * (0.85 + rng() * 0.3), pal.fol[2] * (0.85 + rng() * 0.3)];
    addSphere(B, x, y + 2.2 * s, z, 1.25 * s, fol, 7, 5, 1.15);
    addSphere(B, x + 0.7 * s, y + 2.0 * s, z + 0.4 * s, 0.9 * s, fol, 6, 4, 1.1);
    addSphere(B, x - 0.6 * s, y + 2.4 * s, z - 0.5 * s, 0.85 * s, fol, 6, 4, 1.1);
  }
  function addPine(B, x, y, z, s, pal, rng) {
    addCyl(B, x, y, z, 0.14 * s, 1.0 * s, pal.trunk, 6);
    const snow = [0.95, 0.97, 1.0];
    let base = y + 0.7 * s;
    for (let i = 0; i < 3; i++) {
      const r = (1.5 - i * 0.35) * s, h = (1.7 - i * 0.25) * s;
      addCone(B, x, base, z, r, h, pal.fol, 7);
      addCone(B, x, base + h * 0.62, z, r * 0.5, h * 0.5, snow, 7);
      base += h * 0.55;
    }
  }
  function addBush(B, x, y, z, s, pal, rng) {
    const c = [pal.fol[0] * 0.95, pal.fol[1] * 0.95, pal.fol[2] * 0.95];
    addSphere(B, x, y + 0.5 * s, z, 0.8 * s, c, 6, 4, 0.75);
    addSphere(B, x + 0.6 * s, y + 0.4 * s, z - 0.3 * s, 0.55 * s, c, 6, 4, 0.75);
  }
  function addRock(B, x, y, z, s, rng) {
    const g = 0.4 + rng() * 0.25;
    const c = [g, g * 0.96, g * 0.9];
    addSphere(B, x, y + 0.3 * s, z, s, c, 6, 4, 0.75);
    addSphere(B, x + 0.5 * s, y + 0.2 * s, z + 0.4 * s, s * 0.6, c, 5, 4, 0.8);
  }
  function addCactus(B, x, y, z, s, pal, rng) {
    const c = [0.22, 0.45, 0.26];
    addCyl(B, x, y, z, 0.28 * s, 2.4 * s, c, 7);
    addCyl(B, x + 0.5 * s, y + 1.3 * s, z, 0.18 * s, 1.0 * s, c, 6);
    addBox(B, x + 0.5 * s, y + 1.2 * s, z, 1.0 * s, 0.36 * s, 0.36 * s, c, 0);
    addCyl(B, x - 0.5 * s, y + 1.0 * s, z, 0.18 * s, 0.9 * s, c, 6);
    addBox(B, x - 0.5 * s, y + 0.9 * s, z, 1.0 * s, 0.36 * s, 0.36 * s, c, 0);
  }
  function addMesa(B, x, y, z, s, pal, rng) {
    const c = pal.hill, top = [c[0] * 1.05, c[1] * 0.98, c[2] * 0.92];
    addCyl(B, x, y, z, 3.2 * s, 4.5 * s, c, 9);
    addCyl(B, x, y + 4.5 * s, z, 3.4 * s, 0.8 * s, top, 9);
  }
  function addDune(B, x, y, z, s, pal) {
    addSphere(B, x, y, z, 4.5 * s, pal.g2, 8, 5, 0.35);
  }
  function addFlower(B, x, y, z, rng) {
    addCyl(B, x, y, z, 0.05, 0.5, [0.3, 0.5, 0.2], 4);
    const hue = rng();
    const c = hue < 0.5 ? [0.9, 0.75, 0.3] : [0.85, 0.4, 0.5];
    addSphere(B, x, y + 0.55, z, 0.14, c, 5, 4, 1);
  }

  function buildScenery(B, z0, z1, rng, ci) {
    const pal0 = biomeAt(z0 + (z1 - z0) / 2);
    const type = pal0.type;
    const count = 9 + Math.floor(rng() * 6);
    for (let i = 0; i < count; i++) {
      const side = rng() < 0.5 ? -1 : 1;
      const z = z0 + rng() * (z1 - z0);
      const x = cx(z) + side * (11 + rng() * 82);
      const y = terrain(x, z);
      const pal = biomeAt(z);
      const s = 0.7 + rng() * 0.9;
      const r = rng();
      switch (type) {
        case 'desert':
          if (r < 0.4) addCactus(B, x, y, z, s, pal, rng);
          else if (r < 0.8) addRock(B, x, y, z, s * 1.1, rng);
          else addDune(B, x, y, z, s, pal);
          break;
        case 'snow':
          if (r < 0.55) addPine(B, x, y, z, s, pal, rng);
          else if (r < 0.8) addRock(B, x, y, z, s, rng);
          else addBush(B, x, y, z, s, { fol: [0.85, 0.9, 0.95] }, rng);
          break;
        case 'autumn':
          if (r < 0.6) addTree(B, x, y, z, s, pal, rng);
          else if (r < 0.82) addBush(B, x, y, z, s, pal, rng);
          else addRock(B, x, y, z, s, rng);
          break;
        case 'canyon':
          if (r < 0.45) addMesa(B, x, y, z, s, pal, rng);
          else if (r < 0.75) addRock(B, x, y, z, s * 1.3, rng);
          else addCactus(B, x, y, z, s, pal, rng);
          break;
        case 'forest':
          if (r < 0.72) addTree(B, x, y, z, s, pal, rng);
          else if (r < 0.9) addBush(B, x, y, z, s, pal, rng);
          else addRock(B, x, y, z, s, rng);
          break;
        default:
          if (r < 0.42) addTree(B, x, y, z, s, pal, rng);
          else if (r < 0.66) addBush(B, x, y, z, s, pal, rng);
          else if (r < 0.86) addFlower(B, x, y, z, rng);
          else addRock(B, x, y, z, s, rng);
      }
    }
    // distant hills
    const hills = 1 + Math.floor(rng() * 2);
    for (let i = 0; i < hills; i++) {
      const side = rng() < 0.5 ? -1 : 1;
      const x = cx(z0) + side * (130 + rng() * 110);
      const z = z0 + rng() * (z1 - z0);
      addSphere(B, x, -22 - rng() * 10, z, 45 + rng() * 55, biomeAt(z).hill, 10, 6, 0.55);
    }
    // a couple of clouds
    if (rng() < 0.8) {
      const n = 2 + Math.floor(rng() * 3);
      const bx = cx(z0) + (rng() - 0.5) * 140, bz = z0 + rng() * (z1 - z0);
      for (let i = 0; i < n; i++) {
        addSphere(B, bx + (rng() - 0.5) * 30, 52 + rng() * 10, bz + (rng() - 0.5) * 24, 9 + rng() * 8, [0.98, 0.99, 1.0], 8, 5, 0.6);
      }
    }
  }

  // ---------------------------------------------------------------- train ----
  function buildEngine() {
    const B = new Builder();
    const red = [0.72, 0.22, 0.16], dark = [0.24, 0.25, 0.28], gold = [0.90, 0.72, 0.34], roof = [0.34, 0.28, 0.24];
    addBox(B, 0, 1.0, 0.2, 2.5, 1.2, 9.4, dark, 0);
    addBox(B, 0, 2.1, -1.2, 2.1, 2.0, 6.0, red, 0);
    addBox(B, 0, 2.0, -1.2, 2.16, 0.5, 6.1, gold, 0);
    addCyl(B, 0, 2.9, -4.1, 0.34, 1.5, dark, 8);
    addCyl(B, 0, 3.0, -4.1, 0.5, 0.3, gold, 8);
    addBox(B, 0, 2.7, 3.2, 2.5, 2.6, 3.0, red, 0);
    addBox(B, 0, 4.05, 3.2, 2.72, 0.32, 3.22, roof, 0);
    addBox(B, 0, 3.1, 3.25, 2.54, 0.9, 2.2, [0.22, 0.30, 0.38], 0);
    addBox(B, 0, 1.2, -4.7, 2.2, 1.4, 0.9, dark, 0);
    addSphere(B, 0, 2.0, -4.75, 0.34, [1.0, 0.92, 0.6], 7, 5, 1);
    for (const zz of [-2.6, -0.4, 2.2]) for (const s of [-1, 1]) addWheel(B, s * 1.15, 0.62, zz, 0.62, 0.28, [0.14, 0.14, 0.16]);
    return B.v;
  }
  function buildCarriage(colTop) {
    const B = new Builder();
    const body = colTop || [0.86, 0.78, 0.60], dark = [0.24, 0.25, 0.28], win = [0.24, 0.34, 0.44], roof = [0.38, 0.32, 0.27];
    addBox(B, 0, 0.7, 0, 2.4, 0.6, 8.2, dark, 0);
    addBox(B, 0, 2.1, 0, 2.4, 2.4, 8.0, body, 0);
    addBox(B, 0, 2.65, 0, 2.44, 0.85, 6.6, win, 0);
    addBox(B, 0, 2.1, 0, 2.46, 0.16, 8.05, [0.72, 0.60, 0.36], 0);
    addBox(B, 0, 3.45, 0, 2.62, 0.4, 8.2, roof, 0);
    for (const zz of [-2.6, 2.6]) for (const s of [-1, 1]) addWheel(B, s * 1.1, 0.55, zz, 0.55, 0.26, [0.14, 0.14, 0.16]);
    return B.v;
  }

  // -------------------------------------------------------------- webgl -----
  const canvas = document.getElementById('scene');
  const gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' })
    || canvas.getContext('experimental-webgl');

  if (!gl) { startFallback2D(); return; }

  const sceneVS = 'attribute vec3 aPos;attribute vec3 aNormal;attribute vec3 aColor;uniform mat4 uViewProj;uniform mat4 uModel;uniform mat3 uNormal;varying vec3 vN;varying vec3 vC;varying vec3 vW;void main(){vec4 wp=uModel*vec4(aPos,1.0);vW=wp.xyz;vN=uNormal*aNormal;vC=aColor;gl_Position=uViewProj*wp;}';
  const sceneFS = 'precision mediump float;varying vec3 vN;varying vec3 vC;varying vec3 vW;uniform vec3 uLightDir;uniform vec3 uCam;uniform vec3 uFogColor;uniform float uFogDensity;uniform vec3 uAmbient;void main(){vec3 n=normalize(vN);float d=max(dot(n,normalize(-uLightDir)),0.0);vec3 col=vC*(uAmbient+vec3(1.0,0.97,0.9)*d*0.9);float dist=length(vW-uCam);float f=1.0-exp(-uFogDensity*dist);col=mix(col,uFogColor,clamp(f,0.0,1.0));gl_FragColor=vec4(col,1.0);}';
  const skyVS = 'attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*0.5+0.5;gl_Position=vec4(aPos,0.0,1.0);}';
  const skyFS = 'precision mediump float;varying vec2 vUv;uniform vec3 uTop;uniform vec3 uHorizon;void main(){float t=pow(clamp(vUv.y,0.0,1.0),0.75);vec3 c=mix(uHorizon,uTop,t);gl_FragColor=vec4(c,1.0);}';

  function compile(type, src) {
    const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || 'shader');
    return sh;
  }
  function program(vs, fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
    return p;
  }
  const prog = program(sceneVS, sceneFS);
  const skyProg = program(skyVS, skyFS);
  const loc = {
    aPos: gl.getAttribLocation(prog, 'aPos'), aNormal: gl.getAttribLocation(prog, 'aNormal'), aColor: gl.getAttribLocation(prog, 'aColor'),
    uViewProj: gl.getUniformLocation(prog, 'uViewProj'), uModel: gl.getUniformLocation(prog, 'uModel'), uNormal: gl.getUniformLocation(prog, 'uNormal'),
    uLightDir: gl.getUniformLocation(prog, 'uLightDir'), uCam: gl.getUniformLocation(prog, 'uCam'), uFogColor: gl.getUniformLocation(prog, 'uFogColor'),
    uFogDensity: gl.getUniformLocation(prog, 'uFogDensity'), uAmbient: gl.getUniformLocation(prog, 'uAmbient')
  };
  const skyLoc = {
    aPos: gl.getAttribLocation(skyProg, 'aPos'), uTop: gl.getUniformLocation(skyProg, 'uTop'), uHorizon: gl.getUniformLocation(skyProg, 'uHorizon')
  };

  const skyBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  function upload(v) {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    return { buf, count: v.length / 9 };
  }

  const engine = upload(buildEngine());
  const carA = upload(buildCarriage([0.86, 0.78, 0.60]));
  const carB = upload(buildCarriage([0.46, 0.33, 0.26]));

  const CHUNK_LEN = 40;
  const chunks = new Map();
  function buildChunk(ci) {
    const B = new Builder();
    const z0 = ci * CHUNK_LEN, z1 = z0 + CHUNK_LEN;
    const rng = mulberry32((ci * 1013904223 + 12345) | 0);
    buildGround(B, z0, z1);
    buildTrack(B, z0, z1);
    buildScenery(B, z0, z1, rng, ci);
    return upload(B.v);
  }
  function ensureChunks(d) {
    const ci = Math.floor(d / CHUNK_LEN);
    const min = ci - 2, max = ci + 8;
    for (let i = min; i <= max; i++) if (!chunks.has(i)) chunks.set(i, buildChunk(i));
    for (const [i, ch] of chunks) if (i < min || i > max) { gl.deleteBuffer(ch.buf); chunks.delete(i); }
  }

  // -------------------------------------------------------------- camera ----
  const view = new Float32Array(16), proj = new Float32Array(16), viewProj = new Float32Array(16);
  const modelM = new Float32Array(16), normM = new Float32Array(9);
  const identity = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  const identity3 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  let aspect = 1;
  let camEye = [6.5, 13.5, -26], camTarget = [0.5, 2.6, 10];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
  }
  window.addEventListener('resize', resize);

  function updateCamera(dt, d) {
    const y = yawAt(d);
    const off = rotXZ(6.5, -26, y);
    const desiredEye = [cx(d) + off[0], 13.5, d + off[1]];
    const toff = rotXZ(0.5, 10, y);
    const desiredTarget = [cx(d) + toff[0], 2.6, d + toff[1]];
    const k = 1 - Math.pow(0.0009, dt);
    camEye = lerp3(camEye, desiredEye, k);
    camTarget = lerp3(camTarget, desiredTarget, k);
    m4lookAt(view, camEye, camTarget, [0, 1, 0]);
    m4perspective(proj, 0.95, aspect, 0.4, 1400);
    m4mul(viewProj, proj, view);
  }

  // --------------------------------------------------------------- render ---
  const ambient = [0.34, 0.36, 0.42];
  const lightDir = (function () { const v = [-0.45, -0.85, -0.35]; const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; })();

  function drawBuffer(obj, model, nm) {
    gl.uniformMatrix4fv(loc.uModel, false, model);
    gl.uniformMatrix3fv(loc.uNormal, false, nm);
    gl.bindBuffer(gl.ARRAY_BUFFER, obj.buf);
    gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 36, 0);
    gl.vertexAttribPointer(loc.aNormal, 3, gl.FLOAT, false, 36, 12);
    gl.vertexAttribPointer(loc.aColor, 3, gl.FLOAT, false, 36, 24);
    gl.drawArrays(gl.TRIANGLES, 0, obj.count);
  }

  function render(d) {
    resize();
    gl.viewport(0, 0, canvas.width, canvas.height);
    const pal = biomeAt(d);
    gl.clearColor(pal.fog[0], pal.fog[1], pal.fog[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // sky
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
    gl.useProgram(skyProg);
    gl.uniform3fv(skyLoc.uTop, pal.sky);
    gl.uniform3fv(skyLoc.uHorizon, pal.fog);
    gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf);
    gl.enableVertexAttribArray(skyLoc.aPos);
    gl.vertexAttribPointer(skyLoc.aPos, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.disableVertexAttribArray(skyLoc.aPos);
    gl.depthMask(true); gl.enable(gl.DEPTH_TEST);

    // world
    gl.useProgram(prog);
    gl.enableVertexAttribArray(loc.aPos); gl.enableVertexAttribArray(loc.aNormal); gl.enableVertexAttribArray(loc.aColor);
    gl.uniformMatrix4fv(loc.uViewProj, false, viewProj);
    gl.uniform3fv(loc.uCam, camEye);
    gl.uniform3fv(loc.uLightDir, lightDir);
    gl.uniform3fv(loc.uAmbient, ambient);
    gl.uniform3fv(loc.uFogColor, pal.fog);
    gl.uniform1f(loc.uFogDensity, 0.0075);

    for (const ch of chunks.values()) drawBuffer(ch, identity, identity3);

    function car(obj, z) {
      const x = cx(z), y = yawAt(z);
      m4compose(modelM, x, 0, z, y);
      m3rotY(normM, y);
      drawBuffer(obj, modelM, normM);
    }
    car(engine, d);
    car(carA, d - 9.6);
    car(carB, d - 18.6);
  }

  // --------------------------------------------------------------- audio ----
  const soundBtn = document.getElementById('soundToggle');
  const soundLabel = soundBtn ? soundBtn.querySelector('.label') : null;
  let audio = null;

  function startAudio() {
    if (audio) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = new AC();
      const master = ctx.createGain(); master.gain.value = 0.0; master.connect(ctx.destination);
      const chug = ctx.createGain(); chug.gain.value = 0.65; chug.connect(master);
      const bufLen = 2 * ctx.sampleRate;
      const nbuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = nbuf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource(); noise.buffer = nbuf; noise.loop = true;
      const nf = ctx.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 720;
      const ng = ctx.createGain(); ng.gain.value = 0.5;
      noise.connect(nf); nf.connect(ng); ng.connect(chug);
      const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 54;
      const olp = ctx.createBiquadFilter(); olp.type = 'lowpass'; olp.frequency.value = 190;
      const og = ctx.createGain(); og.gain.value = 0.22;
      osc.connect(olp); olp.connect(og); og.connect(chug);
      const lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 2.1;
      const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.28;
      lfo.connect(lfoGain); lfoGain.connect(chug.gain);
      noise.start(); osc.start(); lfo.start();
      master.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.7);
      audio = { ctx, master };
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) { audio = null; }
  }
  function stopAudio() {
    if (!audio) return;
    const { ctx, master } = audio; audio = null;
    try { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3); } catch (e) {}
    setTimeout(() => { try { ctx.close(); } catch (e) {} }, 420);
  }
  function setSound(on) {
    if (!soundBtn) return;
    soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    soundBtn.setAttribute('aria-label', on ? 'Mute sound' : 'Unmute sound');
    if (soundLabel) soundLabel.textContent = on ? 'Sound on' : 'Sound off';
    if (on) startAudio(); else stopAudio();
  }
  if (soundBtn) soundBtn.addEventListener('click', () => setSound(soundBtn.getAttribute('aria-pressed') !== 'true'));

  document.addEventListener('visibilitychange', () => {
    if (!audio) return;
    try { if (document.hidden) audio.ctx.suspend(); else audio.ctx.resume(); } catch (e) {}
  });

  // ------------------------------------------------------------- fallback ---
  function startFallback2D() {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let d = 0, last = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      d += 22 * dt;
      resize();
      const W = canvas.width, H = canvas.height;
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
      sky.addColorStop(0, '#9ec2e6'); sky.addColorStop(1, '#e6d6ad');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.6);
      ctx.fillStyle = '#6f8f4a'; ctx.fillRect(0, H * 0.6, W, H * 0.4);
      const horizon = H * 0.6, cxp = W / 2;
      ctx.strokeStyle = '#3a3a3c'; ctx.lineWidth = Math.max(2, W * 0.004);
      ctx.beginPath(); ctx.moveTo(cxp - W * 0.03, horizon); ctx.lineTo(cxp - W * 0.32, H); ctx.moveTo(cxp + W * 0.03, horizon); ctx.lineTo(cxp + W * 0.32, H); ctx.stroke();
      const off = (d % 4) / 4;
      for (let i = 0; i < 22; i++) {
        const t = (i + off) / 22; const y = horizon + (H - horizon) * t * t; const w = 4 + 120 * t * t;
        ctx.strokeStyle = 'rgba(60,45,30,0.85)'; ctx.lineWidth = 1 + 6 * t;
        ctx.beginPath(); ctx.moveTo(cxp - w, y); ctx.lineTo(cxp + w, y); ctx.stroke();
      }
      const tw = W * 0.26, th = H * 0.16, ty = H - th - H * 0.02;
      ctx.fillStyle = '#8c2a20'; ctx.fillRect(cxp - tw / 2, ty, tw, th);
      ctx.fillStyle = '#2b2f36'; ctx.fillRect(cxp - tw / 2, ty + th, tw, th * 0.28);
      ctx.fillStyle = '#edc582'; ctx.beginPath(); ctx.arc(cxp - tw / 2 + tw * 0.12, ty + th * 0.5, th * 0.14, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  // ----------------------------------------------------------------- run ----
  let d = 0, last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = now; return; }
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    d += 22 * dt;
    ensureChunks(d);
    updateCamera(dt, d);
    render(d);
  }
  ensureChunks(0);
  updateCamera(0.016, 0);
  requestAnimationFrame(frame);
})();
