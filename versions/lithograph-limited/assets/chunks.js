/* The Lithograph Limited — the permanent way: ballast bed, rails, telegraph line, signals,
   fences, bridges and stations, built in 80 m stretches ahead of the train and recycled behind. */
(function (LL) {
  'use strict';
  const { lerp, c255, h01 } = LL;
  const T = LL.track, G = LL.gfx, defs = LL.biomes.defs, P = LL.protos;
  const DS = T.DS, CH = 20, LEN = CH * DS, BSTRIDE = 28;
  const SEC = [[-4.0, -1.9], [-2.9, -0.74], [-1.6, -0.2], [1.6, -0.2], [2.9, -0.74], [4.0, -1.9]];
  const NSTRIP = 5, BVERTS = NSTRIP * 2 * (CH + 1);

  const chunks = new Map();
  const pool = [];
  const bake = new LL.Bake(40000, 120000);
  const bbuf = new ArrayBuffer(BVERTS * BSTRIDE);
  const bf32 = new Float32Array(bbuf), bi8 = new Int8Array(bbuf), bu8 = new Uint8Array(bbuf);
  let bedIbo = null;
  const featTmp = [];
  const bm = { a: 0, b: 0, w: 0 };

  const RAIL_TOP = c255('#C9D1DB'), RAIL_SIDE = c255('#4A4448'), WIRE = c255('#3B3338');
  const FENCE = { shires: c255('#E9E0CC'), plain: c255('#8A7358'), coast: c255('#F4EFE2') };
  const WHITE = [255, 255, 255];

  // ---------------------------------------------------------------- track frame at arc length s
  const fo = {};
  let ox = 0, oz = 0;          // origin of the chunk being built (world)
  function frame(s, f) {
    T.pos(s, fo);
    const st = Math.sin(fo.th), ct = Math.cos(fo.th), cr = Math.cos(fo.cant), sr = Math.sin(fo.cant);
    const il = 1 / Math.hypot(1, fo.slope);
    f.x = fo.x - ox; f.y = fo.y; f.z = fo.z - oz; f.wx = fo.x; f.wz = fo.z;
    f.fx = st * il; f.fy = fo.slope * il; f.fz = ct * il;
    f.rx = ct * cr; f.ry = -sr; f.rz = -st * cr;
    f.ux = ct * sr; f.uy = cr; f.uz = -st * sr;
    f.th = fo.th;
    return f;
  }
  const pt = (f, u, v) => [f.x + u * f.rx + v * f.ux, f.y + u * f.ry + v * f.uy, f.z + u * f.rz + v * f.uz];
  const newF = () => ({ x: 0, y: 0, z: 0, wx: 0, wz: 0, fx: 0, fy: 0, fz: 1, rx: 1, ry: 0, rz: 0, ux: 0, uy: 1, uz: 0, th: 0 });
  const fA = newF(), fB = newF(), fC = newF();
  const shade = (c, k) => [Math.min(255, c[0] * k), Math.min(255, c[1] * k), Math.min(255, c[2] * k)];
  // flat quads whose lit side is stated outright: up, down, or toward sg * right / forward of frame f
  const qUp = (a, b, c2, d, col) => bake.quadP(a, b, c2, d, col, 0, 0, 1, 0);
  const qDown = (a, b, c2, d, col) => bake.quadP(a, b, c2, d, col, 0, 0, -1, 0);
  const qSide = (a, b, c2, d, col, f, sg) => bake.quadP(a, b, c2, d, col, 0, sg * f.rx, sg * f.ry, sg * f.rz);
  const qAlong = (a, b, c2, d, col, f, sg) => bake.quadP(a, b, c2, d, col, 0, sg * f.fx, sg * f.fy, sg * f.fz);

  function deckAt(s) {
    const fs = T.feats;
    for (let i = 0; i < fs.length; i++) if (fs[i].gap && s > fs[i].s0 - 0.5 && s < fs[i].s1 + 0.5) return fs[i];
    return null;
  }
  // ground height at a point given in chunk-local coordinates
  const groundAt = (lx, lz) => LL.terrain.heightAt(lx + ox, lz + oz);

  // box between two points (a beam): half width hw (sideways), half thickness ht (in the up-ish direction)
  function beam(p0, p1, hw, ht, col, upx, upy, upz) {
    let zx = p1[0] - p0[0], zy = p1[1] - p0[1], zz = p1[2] - p0[2];
    const len = Math.hypot(zx, zy, zz);
    if (len < 1e-4) return;
    zx /= len; zy /= len; zz /= len;
    let axx = upy * zz - upz * zy, axy = upz * zx - upx * zz, axz = upx * zy - upy * zx;
    let l = Math.hypot(axx, axy, axz);
    if (l < 1e-4) { axx = 1; axy = 0; axz = 0; l = 1; }
    axx /= l; axy /= l; axz /= l;
    const ayx = zy * axz - zz * axy, ayy = zz * axx - zx * axz, ayz = zx * axy - zy * axx;
    bake.obox((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2, [axx, axy, axz], [ayx, ayy, ayz], [zx, zy, zz], hw, ht, len / 2, col, 16 | 32);
  }

  // ---------------------------------------------------------------- bridges
  function buildArch(f, cs0, cs1) {
    const len = f.s1 - f.s0, n = Math.max(1, Math.round(len / 13)), L = len / n;
    const col = c255(f.col), colIn = shade(col, 0.78), colTop = shade(col, 1.07), colPier = shade(col, 0.93);
    const W = 3.25, VT = -0.76, VP = 0.5, VC = -1.75, pierHalf = 1.15;
    const rise = Math.min(L / 2 - pierHalf, 5.6), VS = VC - rise;
    const M = 10;
    for (let k = 0; k < n; k++) {
      const sa = f.s0 + k * L;
      if (sa < cs0 || sa >= cs1) continue;
      let prev = null, prevV = 0;
      for (let i = 0; i <= M; i++) {
        const t = i / M, s = sa + t * L;
        const fr = frame(s, i & 1 ? fA : fB);
        const tp = pierHalf / L;
        let va = VS;
        if (t > tp && t < 1 - tp) {
          const q = ((t - tp) / (1 - 2 * tp)) * 2 - 1;
          va = VS + rise * Math.sqrt(Math.max(0, 1 - q * q));
        }
        if (prev) {
          for (const sg of [-1, 1]) {
            qSide(pt(prev, sg * W, prevV), pt(fr, sg * W, va), pt(fr, sg * W, VP), pt(prev, sg * W, VP), col, fr, sg);
            qUp(pt(prev, sg * W, VP), pt(fr, sg * W, VP), pt(fr, sg * (W - 0.32), VP), pt(prev, sg * (W - 0.32), VP), colTop);
            qSide(pt(prev, sg * (W - 0.32), VP), pt(fr, sg * (W - 0.32), VP), pt(fr, sg * (W - 0.32), VT), pt(prev, sg * (W - 0.32), VT), col, fr, -sg);
          }
          qUp(pt(prev, -W, VT), pt(prev, W, VT), pt(fr, W, VT), pt(fr, -W, VT), colTop);
          qDown(pt(prev, -W, prevV), pt(fr, -W, va), pt(fr, W, va), pt(prev, W, prevV), colIn);
        }
        prev = { x: fr.x, y: fr.y, z: fr.z, rx: fr.rx, ry: fr.ry, rz: fr.rz, ux: fr.ux, uy: fr.uy, uz: fr.uz };
        prevV = va;
      }
      // pier at the start of this span (and one at the very end of the bridge)
      for (const sp of k === n - 1 ? [sa, sa + L] : [sa]) {
        const fr = frame(sp, fC);
        const gy = groundAt(fr.x, fr.z) - 2.5;
        const top = fr.y + VS + 0.2;
        if (top - gy < 0.4) continue;
        const cy = (top + gy) / 2, hy = (top - gy) / 2;
        bake.obox(fr.x, cy, fr.z, [fr.rx, 0, fr.rz], [0, 1, 0], [fr.fx, 0, fr.fz], W + 0.25, hy, pierHalf + 0.15, colPier, 4 | 8);
        bake.obox(fr.x, top + 0.05, fr.z, [fr.rx, 0, fr.rz], [0, 1, 0], [fr.fx, 0, fr.fz], W + 0.5, 0.28, pierHalf + 0.42, colTop, 0);
      }
    }
  }

  function buildTrestle(f, cs0, cs1) {
    const len = f.s1 - f.s0, n = Math.max(2, Math.round(len / 5.5)), L = len / n;
    const col = c255(f.col), colD = shade(col, 0.82), colL = shade(col, 1.15);
    for (let k = 0; k <= n; k++) {
      const s = f.s0 + k * L;
      if (s < cs0 || s >= cs1) continue;
      const fr = frame(s, fA);
      // deck to the next bent
      if (k < n) {
        const f2 = frame(s + L, fB);
        qUp(pt(fr, -2.5, -0.78), pt(fr, 2.5, -0.78), pt(f2, 2.5, -0.78), pt(f2, -2.5, -0.78), colD);
        for (const u of [-2.4, -0.75, 0.75, 2.4]) beam(pt(fr, u, -1.05), pt(f2, u, -1.05), 0.16, 0.24, col, fr.ux, fr.uy, fr.uz);
        for (const u of [-2.5, 2.5]) beam(pt(fr, u, -0.55), pt(f2, u, -0.55), 0.1, 0.1, colL, fr.ux, fr.uy, fr.uz);
      }
      const gy = groundAt(fr.x, fr.z) - 0.6;
      const top = fr.y - 1.3, h = top - gy;
      if (h < 0.5) continue;
      const cap0 = pt(fr, -2.7, -1.3), cap1 = pt(fr, 2.7, -1.3);
      beam(cap0, cap1, 0.17, 0.17, col, fr.fx, fr.fy, fr.fz);
      const bat = 0.13;
      const foot = (u) => { const p = pt(fr, u + Math.sign(u) * h * bat, -1.3); p[1] = gy; return p; };
      for (const u of [-2.2, -0.75, 0.75, 2.2]) beam(pt(fr, u, -1.3), foot(u), 0.14, 0.14, col, fr.fx, fr.fy, fr.fz);
      const tiers = Math.floor(h / 4.2);
      for (let q = 1; q <= tiers; q++) {
        const a = q * 4.2, w = 2.2 + a * bat + 0.3;
        const y = top - a;
        const pl = pt(fr, -w, -1.3), pr = pt(fr, w, -1.3);
        pl[1] = y; pr[1] = y;
        beam(pl, pr, 0.1, 0.12, colL, fr.fx, fr.fy, fr.fz);
        const yu = y + 4.2, wu = w - 4.2 * bat;
        const a0 = pt(fr, q & 1 ? -wu : wu, -1.3), a1 = pt(fr, q & 1 ? w : -w, -1.3);
        a0[1] = yu; a1[1] = y;
        beam(a0, a1, 0.07, 0.1, colD, fr.fx, fr.fy, fr.fz);
      }
    }
  }

  function buildTruss(f, cs0, cs1) {
    const len = f.s1 - f.s0, n = Math.max(2, Math.round(len / 8)), L = len / n;
    const col = c255(f.col), colD = shade(col, 0.8), colL = shade(col, 1.18), stone = c255('#B9B2A6');
    const W = 3.35, VB = -0.95, VT = 6.3;
    for (let k = 0; k < n; k++) {
      const s = f.s0 + k * L;
      if (s < cs0 || s >= cs1) continue;
      const a = frame(s, fA), b = frame(s + L, fB);
      qUp(pt(a, -W, -0.78), pt(a, W, -0.78), pt(b, W, -0.78), pt(b, -W, -0.78), colD);
      const first = k === 0, last = k === n - 1;
      for (const sg of [-1, 1]) {
        const u = sg * W;
        beam(pt(a, u, VB), pt(b, u, VB), 0.2, 0.3, col, a.ux, a.uy, a.uz);
        if (!first && !last) beam(pt(a, u, VT), pt(b, u, VT), 0.2, 0.22, col, a.ux, a.uy, a.uz);
        if (first) beam(pt(a, u, VB), pt(b, u, VT), 0.2, 0.2, colL, a.rx, a.ry, a.rz);
        else if (last) beam(pt(a, u, VT), pt(b, u, VB), 0.2, 0.2, colL, a.rx, a.ry, a.rz);
        else {
          beam(pt(a, u, VB), pt(a, u, VT), 0.13, 0.13, col, a.rx, a.ry, a.rz);
          if (k & 1) beam(pt(a, u, VB), pt(b, u, VT), 0.11, 0.11, colL, a.rx, a.ry, a.rz);
          else beam(pt(a, u, VT), pt(b, u, VB), 0.11, 0.11, colL, a.rx, a.ry, a.rz);
        }
      }
      if (!first) {
        beam(pt(a, -W, VT), pt(a, W, VT), 0.12, 0.14, col, a.fx, a.fy, a.fz);
        if (!last) beam(pt(a, -W, VT), pt(b, W, VT), 0.07, 0.07, colD, a.ux, a.uy, a.uz);
      }
      // stone piers every sixth panel and at both ends
      if (k % 6 === 0 || last) {
        for (const sp of last && k % 6 !== 0 ? [s + L] : last ? [s, s + L] : [s]) {
          const fr = frame(sp, fC);
          const gy = groundAt(fr.x, fr.z) - 2.5, top = fr.y + VB - 0.3;
          if (top - gy < 0.4) continue;
          bake.obox(fr.x, (top + gy) / 2, fr.z, [fr.rx, 0, fr.rz], [0, 1, 0], [fr.fx, 0, fr.fz], W + 0.5, (top - gy) / 2, 1.2, stone, 4);
        }
      }
    }
  }

  function buildGirder(f, cs0, cs1) {
    const len = f.s1 - f.s0, n = Math.max(1, Math.round(len / 11)), L = len / n;
    const col = c255(f.col), colD = shade(col, 0.8), colL = shade(col, 1.2), stone = c255('#A9A6B0');
    const W = 2.95;
    for (let k = 0; k < n; k++) {
      const s = f.s0 + k * L;
      if (s < cs0 || s >= cs1) continue;
      const M = 3;
      for (let i = 0; i < M; i++) {
        const a = frame(s + (i / M) * L, fA), b = frame(s + ((i + 1) / M) * L, fB);
        qUp(pt(a, -W, -0.78), pt(a, W, -0.78), pt(b, W, -0.78), pt(b, -W, -0.78), colD);
        for (const sg of [-1, 1]) {
          beam(pt(a, sg * W, -0.9), pt(b, sg * W, -0.9), 0.14, 0.75, col, a.ux, a.uy, a.uz);
          beam(pt(a, sg * W, 0.35), pt(b, sg * W, 0.35), 0.06, 0.06, colL, a.ux, a.uy, a.uz);
          beam(pt(a, sg * W, -0.2), pt(a, sg * W, 0.35), 0.05, 0.05, colL, a.rx, a.ry, a.rz);
        }
      }
      for (const sp of k === n - 1 ? [s, s + L] : [s]) {
        const fr = frame(sp, fC);
        const gy = groundAt(fr.x, fr.z) - 2.5, top = fr.y - 1.6;
        if (top - gy < 0.4) continue;
        bake.obox(fr.x, (top + gy) / 2, fr.z, [fr.rx, 0, fr.rz], [0, 1, 0], [fr.fx, 0, fr.fz], W - 0.2, (top - gy) / 2, 0.8, stone, 4);
        bake.obox(fr.x, top, fr.z, [fr.rx, 0, fr.rz], [0, 1, 0], [fr.fx, 0, fr.fz], W + 0.25, 0.22, 1.1, colL, 0);
      }
    }
  }

  // ---------------------------------------------------------------- stations
  function buildStation(f, cs0, cs1) {
    const b = defs[f.bi];
    const night = b.env.lit[2];
    const top = c255(b.key === 'night' ? '#DCE6FA' : b.key === 'city' ? '#8A84A8' : '#D9CFBC');
    const edge = c255('#FFFDF4'), wall = shade(top, 0.74);
    const VT = 0.3;
    const sA = Math.max(f.s0, cs0), sB = Math.min(f.s1, cs1);
    if (sB <= sA) return;
    const steps = Math.max(1, Math.round((sB - sA) / DS));
    for (let i = 0; i < steps; i++) {
      const a = frame(sA + ((sB - sA) * i) / steps, fA), c = frame(sA + ((sB - sA) * (i + 1)) / steps, fB);
      for (const sg of [-1, 1]) {
        const u0 = sg * 1.95, u1 = sg * 2.3, u2 = sg * 6.3;
        qUp(pt(a, u0, VT), pt(c, u0, VT), pt(c, u1, VT), pt(a, u1, VT), edge);
        qUp(pt(a, u1, VT), pt(c, u1, VT), pt(c, u2, VT), pt(a, u2, VT), top);
        qSide(pt(a, u0, VT), pt(a, u0, -0.75), pt(c, u0, -0.75), pt(c, u0, VT), wall, a, -sg);
        qSide(pt(a, u2, VT), pt(c, u2, VT), pt(c, u2, -1.7), pt(a, u2, -1.7), wall, a, sg);
      }
    }
    // end ramps
    for (const se of [f.s0, f.s1]) {
      if (se < cs0 || se >= cs1) continue;
      const dir = se === f.s0 ? -1 : 1;
      const a = frame(se, fA), c = frame(se + dir * 3.2, fB);
      for (const sg of [-1, 1]) {
        qUp(pt(a, sg * 1.95, VT), pt(a, sg * 6.3, VT), pt(c, sg * 6.3, -0.7), pt(c, sg * 1.95, -0.7), top);
      }
    }
    // furniture, keyed to absolute positions along the platform so chunks agree
    const roofC = c255(b.key === 'night' ? '#EEF3FF' : b.key === 'city' ? '#3F3A70' : b.key === 'coast' ? '#DA6A3C' : '#B5463A');
    const wallC = c255(b.key === 'city' ? '#6A5A9A' : b.key === 'night' ? '#8A3A34' : b.key === 'coast' ? '#FFFDF5' : '#F3E3C8');
    const trimC = c255(b.key === 'coast' ? '#3F78B8' : '#3F6B4F');
    for (let s = f.s0 + 6; s < f.s1 - 3; s += 13) {
      if (s < cs0 || s >= cs1) continue;
      const fr = frame(s, fA);
      for (const sg of [-1, 1]) {
        const p = pt(fr, sg * 5.75, VT);
        bake.add(P.lamp, p[0], p[1], p[2], fr.th - sg * Math.PI / 2, 1, 1, 1, WHITE, WHITE, WHITE);
      }
      const hb = h01(Math.floor(s), 3, 17);
      if (hb < 0.6) {
        const sg = hb < 0.3 ? -1 : 1;
        const p = pt(fr, sg * 5.3, VT);
        bake.add(P.bench, p[0], p[1], p[2] , fr.th - sg * Math.PI / 2, 1, 1, 1, WHITE, WHITE, WHITE);
      }
    }
    const coats = ['#D8402B', '#2F6FA8', '#F0B63A', '#3F6B4F', '#6A4A8A', '#F4EFE2', '#3A3A44'].map((c) => c255(c));
    for (let s = f.s0 + 4; s < f.s1 - 4; s += 3.7) {
      if (s < cs0 || s >= cs1) continue;
      const h1 = h01(Math.floor(s * 10), 5, 23), h2 = h01(Math.floor(s * 10), 6, 29);
      if (h1 > 0.42) continue;
      const fr = frame(s, fA);
      const sg = h2 < 0.6 ? -1 : 1;
      const p = pt(fr, sg * (3.0 + h1 * 6), VT);
      const sc = 0.92 + h2 * 0.2;
      bake.add(P.person, p[0], p[1], p[2], h1 * 20, sc, sc, sc, coats[Math.floor(h2 * 70) % coats.length], coats[Math.floor(h1 * 90) % coats.length], WHITE);
    }
    // the station house and its canopy stand on the left, mid-platform
    const mid = (f.s0 + f.s1) / 2;
    if (mid >= cs0 && mid < cs1) {
      const fr = frame(mid, fA);
      const p = pt(fr, -11.4, 0);
      const gy = Math.min(groundAt(p[0], p[2]), fr.y + VT) - 0.15;
      bake.add(P.station, p[0], gy, p[2], fr.th + Math.PI, 1, 1, 1, wallC, roofC, trimC);
      const c0 = frame(mid - 15, fB), c1 = frame(mid + 15, fC);
      const up = [0, 1, 0];
      const q = (g, u, v) => pt(g, u, v);
      qUp(q(c0, -6.5, 4.15), q(c0, -2.25, 4.3), q(c1, -2.25, 4.3), q(c1, -6.5, 4.15), roofC);
      qSide(q(c0, -2.25, 4.3), q(c0, -2.25, 4.05), q(c1, -2.25, 4.05), q(c1, -2.25, 4.3), shade(roofC, 0.8), fr, 1);
      qDown(q(c0, -6.5, 3.95), q(c1, -6.5, 3.95), q(c1, -2.25, 4.1), q(c0, -2.25, 4.1), shade(roofC, 0.7));
      for (let i = 0; i <= 4; i++) {
        const g = frame(mid - 15 + i * 7.5, fB);
        beam(q(g, -3.1, VT), q(g, -3.1, 4.1), 0.09, 0.09, c255('#3F4A4A'), g.fx, g.fy, g.fz);
      }
      // a small shelter on the far platform
      const s0 = frame(mid - 5, fB), s1 = frame(mid + 5, fC);
      qUp(q(s0, 3.3, 3.2), q(s1, 3.3, 3.2), q(s1, 6.1, 2.9), q(s0, 6.1, 2.9), roofC);
      qSide(q(s0, 6.0, VT), q(s0, 6.0, 2.9), q(s1, 6.0, 2.9), q(s1, 6.0, VT), wallC, fr, 1);
      qAlong(q(s0, 4.2, VT), q(s0, 4.2, 3.1), q(s0, 6.0, 2.9), q(s0, 6.0, VT), shade(wallC, 0.92), fr, -1);
      qAlong(q(s1, 4.2, VT), q(s1, 4.2, 3.1), q(s1, 6.0, 2.9), q(s1, 6.0, VT), shade(wallC, 0.92), fr, 1);
      void up; void night;
    }
  }

  // ---------------------------------------------------------------- one stretch of line
  function newChunk() {
    const gl = G.gl;
    const c = { ci: 0, s0: 0, ox: 0, oz: 0, nP: 0, nL: 0, x0: 0, x1: 0, z0: 0, z1: 0, y0: 0, y1: 0 };
    c.vaoB = gl.createVertexArray();
    gl.bindVertexArray(c.vaoB);
    c.vboB = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, c.vboB);
    gl.bufferData(gl.ARRAY_BUFFER, bbuf.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, BSTRIDE, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, BSTRIDE, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.BYTE, true, BSTRIDE, 20);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, BSTRIDE, 24);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bedIbo);
    c.vaoP = gl.createVertexArray();
    gl.bindVertexArray(c.vaoP);
    c.vboP = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, c.vboP);
    G.propAttribs();
    c.iboP = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, c.iboP);
    gl.bindVertexArray(null);
    return c;
  }

  function init() {
    const gl = G.gl;
    const idx = new Uint16Array(NSTRIP * CH * 6);
    let q = 0;
    for (let k = 0; k < NSTRIP; k++) {
      for (let j = 0; j < CH; j++) {
        const a = (k * (CH + 1) + j) * 2, b = a + 1, c = a + 2, d = a + 3;
        idx[q++] = a; idx[q++] = b; idx[q++] = c; idx[q++] = b; idx[q++] = d; idx[q++] = c;
      }
    }
    bedIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bedIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);
  }

  function buildChunk(ci) {
    const gl = G.gl;
    const s0 = ci * LEN, s1 = s0 + LEN;
    T.ensure(s1 + 120);
    T.pos(s0, fo);
    ox = Math.round(fo.x); oz = Math.round(fo.z);
    const c = pool.pop() || newChunk();
    c.ci = ci; c.s0 = s0; c.ox = ox; c.oz = oz;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y0 = 1e9, y1 = -1e9;

    // ---- ballast bed
    const f = fA;
    for (let j = 0; j <= CH; j++) {
      const s = s0 + j * DS;
      frame(s, f);
      const deck = deckAt(s);
      T.biomeAt(s, bm);
      const ba = defs[bm.a].ballast, bb = defs[bm.b].ballast;
      const cr = lerp(ba[0], bb[0], bm.w) * 255, cg = lerp(ba[1], bb[1], bm.w) * 255, cb = lerp(ba[2], bb[2], bm.w) * 255;
      if (f.x < x0) x0 = f.x; if (f.x > x1) x1 = f.x;
      if (f.z < z0) z0 = f.z; if (f.z > z1) z1 = f.z;
      if (f.y < y0) y0 = f.y; if (f.y > y1) y1 = f.y;
      for (let k = 0; k < NSTRIP; k++) {
        let a = SEC[k], b = SEC[k + 1];
        if (deck) { if (k === 0) a = b; else if (k === 4) b = a; }
        const dx = (b[0] - a[0]) * f.rx + (b[1] - a[1]) * f.ux, dy = (b[0] - a[0]) * f.ry + (b[1] - a[1]) * f.uy, dz = (b[0] - a[0]) * f.rz + (b[1] - a[1]) * f.uz;
        let nx = f.fy * dz - f.fz * dy, ny = f.fz * dx - f.fx * dz, nz = f.fx * dy - f.fy * dx;
        const l = Math.hypot(nx, ny, nz);
        if (l < 1e-5) { nx = 0; ny = 1; nz = 0; } else { nx /= l; ny /= l; nz /= l; }
        const k2 = k === 2 ? 1 : k === 1 || k === 3 ? 0.93 : 0.84;
        for (let e = 0; e < 2; e++) {
          const p = e ? b : a;
          const v = (k * (CH + 1) + j) * 2 + e, o = v * 7, ob = v * BSTRIDE;
          bf32[o] = f.x + p[0] * f.rx + p[1] * f.ux;
          bf32[o + 1] = f.y + p[0] * f.ry + p[1] * f.uy;
          bf32[o + 2] = f.z + p[0] * f.rz + p[1] * f.uz;
          bf32[o + 3] = j * DS; bf32[o + 4] = p[0];
          bi8[ob + 20] = nx * 127; bi8[ob + 21] = ny * 127; bi8[ob + 22] = nz * 127; bi8[ob + 23] = 0;
          bu8[ob + 24] = cr * k2; bu8[ob + 25] = cg * k2; bu8[ob + 26] = cb * k2; bu8[ob + 27] = k === 2 ? 255 : 0;
        }
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, c.vboB);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, bu8);

    // ---- rails
    bake.reset();
    for (const sg of [-1, 1]) {
      let prev = -1;
      for (let j = 0; j <= CH; j++) {
        frame(s0 + j * DS, f);
        const u0 = sg * 0.75 - 0.07, u1 = sg * 0.75 + 0.07;
        const A = pt(f, u0, -0.2), B = pt(f, u0, 0), C = pt(f, u1, 0), D = pt(f, u1, -0.2);
        const i0 = bake.nv;
        bake.v(A[0], A[1], A[2], -f.rx, -f.ry, -f.rz, RAIL_SIDE[0], RAIL_SIDE[1], RAIL_SIDE[2]);
        bake.v(B[0], B[1], B[2], -f.rx, -f.ry, -f.rz, RAIL_SIDE[0], RAIL_SIDE[1], RAIL_SIDE[2]);
        bake.v(B[0], B[1], B[2], f.ux, f.uy, f.uz, RAIL_TOP[0], RAIL_TOP[1], RAIL_TOP[2]);
        bake.v(C[0], C[1], C[2], f.ux, f.uy, f.uz, RAIL_TOP[0], RAIL_TOP[1], RAIL_TOP[2]);
        bake.v(C[0], C[1], C[2], f.rx, f.ry, f.rz, RAIL_SIDE[0], RAIL_SIDE[1], RAIL_SIDE[2]);
        bake.v(D[0], D[1], D[2], f.rx, f.ry, f.rz, RAIL_SIDE[0], RAIL_SIDE[1], RAIL_SIDE[2]);
        if (prev >= 0) {
          bake.quad(prev, prev + 1, i0 + 1, i0);
          bake.quad(prev + 2, prev + 3, i0 + 3, i0 + 2);
          bake.quad(prev + 4, prev + 5, i0 + 5, i0 + 4);
        }
        prev = i0;
      }
    }

    // ---- structures
    T.featuresIn(s0 - 30, s1 + 30, featTmp);
    for (let i = 0; i < featTmp.length; i++) {
      const ft = featTmp[i];
      if (ft.type === 'station') buildStation(ft, s0, s1);
      else if (ft.kind === 'arch') buildArch(ft, s0, s1);
      else if (ft.kind === 'trestle') buildTrestle(ft, s0, s1);
      else if (ft.kind === 'truss') buildTruss(ft, s0, s1);
      else buildGirder(ft, s0, s1);
    }

    // ---- telegraph line (left side), poles every 44 m
    const POLE = 44, PU = -6.4;
    const polePos = (k, out) => {
      const s = k * POLE;
      const fr = frame(s, fB);
      const deck = deckAt(s);
      const p = pt(fr, PU, 0);
      out.ok = !deck;
      out.x = p[0]; out.z = p[2]; out.th = fr.th; out.rx = Math.cos(fr.th); out.rz = -Math.sin(fr.th);
      out.y = deck ? fr.y - 1.2 : groundAt(p[0], p[2]) - 0.05;
      return out;
    };
    const pa = {}, pb = {};
    for (let k = Math.ceil(s0 / POLE); k * POLE < s1; k++) {
      polePos(k, pa);
      if (!pa.ok) continue;
      bake.add(P.pole, pa.x, pa.y + 1.2, pa.z, pa.th, 1, 1, 1, WHITE, WHITE, WHITE);
      let kn = k + 1;
      polePos(kn, pb);
      while (!pb.ok && kn < k + 8) { kn++; polePos(kn, pb); }
      const span = (kn - k) * POLE, sag = 0.5 * (span / POLE) * (span / POLE);
      const wires = [[-0.9, 6.9], [-0.35, 6.9], [0.35, 6.9], [0.9, 6.9], [-0.65, 6.2], [0.65, 6.2]];
      const SEG = kn - k > 1 ? 10 : 5;
      for (const w of wires) {
        let lx = pa.x + pa.rx * w[0], ly = pa.y + 1.2 + w[1], lz = pa.z + pa.rz * w[0];
        const ex = pb.x + pb.rx * w[0], ey = pb.y + 1.2 + w[1], ez = pb.z + pb.rz * w[0];
        const sx = lx, sy = ly, sz = lz;
        for (let q = 1; q <= SEG; q++) {
          const t = q / SEG;
          const nx = sx + (ex - sx) * t, ny = sy + (ey - sy) * t - sag * 4 * t * (1 - t), nz = sz + (ez - sz) * t;
          bake.line(lx, ly, lz, nx, ny, nz, WIRE);
          lx = nx; ly = ny; lz = nz;
        }
      }
    }

    // ---- signals and mileposts
    for (let k = Math.ceil(s0 / 640); k * 640 < s1; k++) {
      const s = k * 640 + 90;
      if (s < s0 || s >= s1 || deckAt(s)) continue;
      const fr = frame(s, fB);
      const p = pt(fr, 4.6, 0);
      bake.add(P.signal, p[0], groundAt(p[0], p[2]) + 0.9, p[2], fr.th, 1, 1, 1, WHITE, WHITE, WHITE);
    }
    for (let k = Math.ceil(s0 / 200); k * 200 < s1; k++) {
      const s = k * 200 + 20;
      if (s >= s1 || deckAt(s)) continue;
      const fr = frame(s, fB);
      const p = pt(fr, 3.7, 0);
      bake.add(P.milepost, p[0], groundAt(p[0], p[2]), p[2], fr.th, 1, 1, 1, WHITE, WHITE, WHITE);
    }

    // ---- lineside fences in the settled plates
    T.biomeAt(s0 + LEN / 2, bm);
    const fb = defs[bm.w > 0.5 ? bm.b : bm.a];
    const fcol = FENCE[fb.key];
    if (fcol) {
      const dark = shade(fcol, 0.8);
      for (const sg of [-1, 1]) {
        if (fb.key === 'coast' && sg > 0) continue;
        let pp = null;
        for (let j = 0; j <= CH; j++) {
          const s = s0 + j * DS;
          const fr = frame(s, fB);
          const p = pt(fr, sg * 8.6, 0);
          const gy = groundAt(p[0], p[2]);
          const ok = !deckAt(s) && LL.terrain.ev.hw > 0.6 && Math.abs(gy - fr.y) < 3.2 && !(T.flat[Math.round(s / DS) & T.MASK] > 0.5);
          const cur = ok ? [p[0], gy, p[2]] : null;
          if (cur && j < CH) bake.obox(cur[0], gy + 0.45, cur[2], [fr.rx, 0, fr.rz], [0, 1, 0], [fr.fx, 0, fr.fz], 0.06, 0.62, 0.06, dark, 4);
          if (cur && pp) {
            beam([pp[0], pp[1] + 0.85, pp[2]], [cur[0], cur[1] + 0.85, cur[2]], 0.03, 0.05, fcol, 0, 1, 0);
            beam([pp[0], pp[1] + 0.45, pp[2]], [cur[0], cur[1] + 0.45, cur[2]], 0.03, 0.05, fcol, 0, 1, 0);
          }
          pp = cur;
        }
      }
    }

    // ---- upload
    c.nP = bake.ni; c.nL = bake.nl;
    gl.bindBuffer(gl.ARRAY_BUFFER, c.vboP);
    gl.bufferData(gl.ARRAY_BUFFER, bake.u8.subarray(0, bake.nv * 20), gl.STATIC_DRAW);
    const all = new Uint16Array(bake.ni + bake.nl);
    all.set(bake.idx.subarray(0, bake.ni), 0);
    all.set(bake.lines.subarray(0, bake.nl), bake.ni);
    gl.bindVertexArray(c.vaoP);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, c.iboP);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, all, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    c.x0 = x0 - 24; c.x1 = x1 + 24; c.z0 = z0 - 24; c.z1 = z1 + 24;
    c.y0 = Math.min(y0 - 3, bake.ymin); c.y1 = Math.max(y1 + 1, bake.ymax);
    return c;
  }

  // keep chunks covering [sFrom, sTo]; build at most `budget` new ones per call
  function update(sFrom, sTo, budget) {
    const c0 = Math.floor(sFrom / LEN), c1 = Math.floor(sTo / LEN);
    for (const [k, c] of chunks) if (k < c0 || k > c1 + 1) { chunks.delete(k); pool.push(c); }
    let n = 0;
    for (let ci = Math.max(0, c0); ci <= c1 && n < budget; ci++) {
      if (chunks.has(ci)) continue;
      chunks.set(ci, buildChunk(ci));
      n++;
    }
    return n;
  }

  const tmpM = LL.m4.create();
  function drawBed(planes, wx, wz) {
    const gl = G.gl, p = G.prog.bed;
    gl.useProgram(p.p);
    for (const c of chunks.values()) {
      const x = c.ox - wx, z = c.oz - wz;
      if (!LL.boxVisible(planes, c.x0 + x, c.y0, c.z0 + z, c.x1 + x, c.y1, c.z1 + z)) continue;
      gl.uniform3f(p.u.uOrigin, x, 0, z);
      gl.bindVertexArray(c.vaoB);
      gl.drawElements(gl.TRIANGLES, NSTRIP * CH * 6, gl.UNSIGNED_SHORT, 0);
      G.stats.draws++; G.stats.tris += NSTRIP * CH * 2;
    }
  }
  function drawProps(prog, planes, wx, wz, withLines) {
    const gl = G.gl;
    for (const c of chunks.values()) {
      const x = c.ox - wx, z = c.oz - wz;
      if (!LL.boxVisible(planes, c.x0 + x, c.y0, c.z0 + z, c.x1 + x, c.y1, c.z1 + z)) continue;
      LL.m4.translation(tmpM, x, 0, z);
      gl.uniformMatrix4fv(prog.u.uModel, false, tmpM);
      gl.bindVertexArray(c.vaoP);
      if (c.nP) gl.drawElements(gl.TRIANGLES, c.nP, gl.UNSIGNED_SHORT, 0);
      if (withLines && c.nL) gl.drawElements(gl.LINES, c.nL, gl.UNSIGNED_SHORT, c.nP * 2);
      G.stats.draws++; G.stats.tris += c.nP / 3;
    }
  }
  function reset() {
    for (const c of chunks.values()) pool.push(c);
    chunks.clear();
  }

  LL.chunks = { init, update, drawBed, drawProps, reset, chunks, LEN };
})(window.LL);
