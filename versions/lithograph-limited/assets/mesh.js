/* The Lithograph Limited — mesh construction.
   Builder: a small immediate-mode modeller (boxes, cylinders, blobs, roofs, lofts) used once
   at start-up to make prototypes.  Bake: an interleaved vertex buffer that prototypes and
   loose primitives are stamped into when a scenery tile or a stretch of track is built.
   Vertex layout (20 bytes): position f32×3 | normal i8×3 + sway i8 | colour u8×3 + emissive u8. */
(function (LL) {
  'use strict';
  const { sat, hex } = LL;
  const TAU = Math.PI * 2;

  class Builder {
    constructor() {
      this.P = []; this.N = []; this.C = []; this.S = []; this.I = [];
      this.m = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
      this.st = [];
      this.cr = 255; this.cg = 255; this.cb = 255; this.ce = 0; this.cs = 0;
      this.swMax = 0; this.swY0 = 0; this.swY1 = 1;
    }
    // colour: [r,g,b] in 0..1 or '#hex'; slot 0 = baked colour, 1..3 = multiplied by a tint at bake time
    col(c, slot) {
      if (typeof c === 'string') c = hex(c);
      this.cr = Math.round(sat(c[0]) * 255); this.cg = Math.round(sat(c[1]) * 255); this.cb = Math.round(sat(c[2]) * 255);
      this.cs = slot || 0;
      return this;
    }
    tint(slot, k) { const v = Math.round((k === undefined ? 1 : k) * 255); this.cr = this.cg = this.cb = v; this.cs = slot; return this; }
    emis(e) { this.ce = Math.round(sat(e) * 255); return this; }
    sway(max, y0, y1) { this.swMax = max; this.swY0 = y0 || 0; this.swY1 = y1 === undefined ? 1 : y1; return this; }
    push() { this.st.push(this.m.slice()); return this; }
    pop() { this.m = this.st.pop(); return this; }
    translate(x, y, z) {
      const m = this.m;
      m[9] += m[0] * x + m[3] * y + m[6] * z; m[10] += m[1] * x + m[4] * y + m[7] * z; m[11] += m[2] * x + m[5] * y + m[8] * z;
      return this;
    }
    rotY(a) {
      const c = Math.cos(a), s = Math.sin(a), m = this.m;
      for (let i = 0; i < 3; i++) { const x = m[i], z = m[6 + i]; m[i] = x * c - z * s; m[6 + i] = x * s + z * c; }
      return this;
    }
    rotX(a) {
      const c = Math.cos(a), s = Math.sin(a), m = this.m;
      for (let i = 0; i < 3; i++) { const y = m[3 + i], z = m[6 + i]; m[3 + i] = y * c + z * s; m[6 + i] = -y * s + z * c; }
      return this;
    }
    rotZ(a) {
      const c = Math.cos(a), s = Math.sin(a), m = this.m;
      for (let i = 0; i < 3; i++) { const x = m[i], y = m[3 + i]; m[i] = x * c + y * s; m[3 + i] = -x * s + y * c; }
      return this;
    }
    scale(x, y, z) {
      const m = this.m;
      if (y === undefined) { y = x; z = x; }
      for (let i = 0; i < 3; i++) { m[i] *= x; m[3 + i] *= y; m[6 + i] *= z; }
      return this;
    }
    vert(x, y, z, nx, ny, nz) {
      const m = this.m;
      const X = m[0] * x + m[3] * y + m[6] * z + m[9];
      const Y = m[1] * x + m[4] * y + m[7] * z + m[10];
      const Z = m[2] * x + m[5] * y + m[8] * z + m[11];
      const NX = m[0] * nx + m[3] * ny + m[6] * nz, NY = m[1] * nx + m[4] * ny + m[7] * nz, NZ = m[2] * nx + m[5] * ny + m[8] * nz;
      const l = 1 / (Math.hypot(NX, NY, NZ) || 1);
      const sw = this.swMax > 0 ? this.swMax * sat((Y - this.swY0) / (this.swY1 - this.swY0)) : 0;
      this.P.push(X, Y, Z);
      this.N.push(NX * l, NY * l, NZ * l, sw);
      this.C.push(this.cr, this.cg, this.cb, this.ce);
      this.S.push(this.cs);
      return this.P.length / 3 - 1;
    }
    // flat quad a,b,c,d (normal = (b-a)×(d-a))
    quad(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz) {
      const ux = bx - ax, uy = by - ay, uz = bz - az, vx = dx - ax, vy = dy - ay, vz = dz - az;
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const a = this.vert(ax, ay, az, nx, ny, nz), b = this.vert(bx, by, bz, nx, ny, nz);
      const c = this.vert(cx, cy, cz, nx, ny, nz), d = this.vert(dx, dy, dz, nx, ny, nz);
      this.I.push(a, b, c, a, c, d);
      return this;
    }
    tri(ax, ay, az, bx, by, bz, cx, cy, cz) {
      const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      this.I.push(this.vert(ax, ay, az, nx, ny, nz), this.vert(bx, by, bz, nx, ny, nz), this.vert(cx, cy, cz, nx, ny, nz));
      return this;
    }
    // skip bitmask: 1 -x, 2 +x, 4 -y, 8 +y, 16 -z, 32 +z
    box(x0, y0, z0, x1, y1, z1, skip) {
      skip = skip || 0;
      if (!(skip & 1)) this.quad(x0, y0, z1, x0, y1, z1, x0, y1, z0, x0, y0, z0);
      if (!(skip & 2)) this.quad(x1, y0, z0, x1, y1, z0, x1, y1, z1, x1, y0, z1);
      if (!(skip & 4)) this.quad(x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1);
      if (!(skip & 8)) this.quad(x0, y1, z1, x1, y1, z1, x1, y1, z0, x0, y1, z0);
      if (!(skip & 16)) this.quad(x1, y0, z0, x0, y0, z0, x0, y1, z0, x1, y1, z0);
      if (!(skip & 32)) this.quad(x0, y0, z1, x1, y0, z1, x1, y1, z1, x0, y1, z1);
      return this;
    }
    // box given centre and half sizes
    cbox(cx, cy, cz, hx, hy, hz, skip) { return this.box(cx - hx, cy - hy, cz - hz, cx + hx, cy + hy, cz + hz, skip); }
    // cylinder / cone frustum along +Y with smooth side normals
    cyl(cx, y0, cz, r0, r1, h, n, capTop, capBot, a0) {
      a0 = a0 || 0;
      const sl = (r0 - r1) / h;
      const lo = [], hi = [];
      for (let i = 0; i < n; i++) {
        const a = a0 + (i / n) * TAU, c = Math.cos(a), s = Math.sin(a);
        lo.push(this.vert(cx + c * r0, y0, cz + s * r0, c, sl, s));
        hi.push(this.vert(cx + c * r1, y0 + h, cz + s * r1, c, sl, s));
      }
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        if (r1 > 0) this.I.push(lo[i], hi[i], hi[j], lo[i], hi[j], lo[j]);
        else this.I.push(lo[i], hi[i], lo[j]);
      }
      if (capTop && r1 > 0) this.disc(cx, y0 + h, cz, r1, n, 1, a0);
      if (capBot && r0 > 0) this.disc(cx, y0, cz, r0, n, -1, a0);
      return this;
    }
    disc(cx, y, cz, r, n, ny, a0) {
      a0 = a0 || 0;
      const c0 = this.vert(cx, y, cz, 0, ny, 0);
      const ring = [];
      for (let i = 0; i < n; i++) {
        const a = a0 + (i / n) * TAU;
        ring.push(this.vert(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r, 0, ny, 0));
      }
      for (let i = 0; i < n; i++) this.I.push(c0, ring[i], ring[(i + 1) % n]);
      return this;
    }
    // ellipsoid with smooth normals; n slices, m stacks; jit = radial jitter using rnd()
    blob(cx, cy, cz, rx, ry, rz, n, m, jit, rnd) {
      const top = this.vert(cx, cy + ry, cz, 0, 1, 0), bot = this.vert(cx, cy - ry, cz, 0, -1, 0);
      const rings = [];
      for (let k = 1; k < m; k++) {
        const ph = (k / m) * Math.PI, sp = Math.sin(ph), cp = Math.cos(ph);
        const ring = [];
        for (let i = 0; i < n; i++) {
          const a = ((i + (k & 1) * 0.5) / n) * TAU;
          const x = sp * Math.cos(a), z = sp * Math.sin(a);
          const j = jit ? 1 + jit * (rnd() * 2 - 1) : 1;
          ring.push(this.vert(cx + x * rx * j, cy + cp * ry * j, cz + z * rz * j, x / rx, cp / ry, z / rz));
        }
        rings.push(ring);
      }
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        this.I.push(top, rings[0][i], rings[0][j]);
        this.I.push(bot, rings[m - 2][j], rings[m - 2][i]);
      }
      for (let k = 0; k < m - 2; k++) {
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          this.I.push(rings[k][i], rings[k + 1][i], rings[k + 1][j], rings[k][i], rings[k + 1][j], rings[k][j]);
        }
      }
      return this;
    }
    // gable roof: ridge along Z, eaves at y, overhang o
    roof(x0, x1, y, z0, z1, rise, o) {
      const xm = (x0 + x1) / 2, yr = y + rise, k = rise / (xm - x0);
      const ex0 = x0 - o, ex1 = x1 + o, ey = y - o * k, ez0 = z0 - o, ez1 = z1 + o;
      this.quad(ex0, ey, ez1, xm, yr, ez1, xm, yr, ez0, ex0, ey, ez0);
      this.quad(xm, yr, ez1, ex1, ey, ez1, ex1, ey, ez0, xm, yr, ez0);
      return this;
    }
    gables(x0, x1, y, z0, z1, rise) {
      const xm = (x0 + x1) / 2, yr = y + rise;
      this.tri(x0, y, z1, x1, y, z1, xm, yr, z1);
      this.tri(x1, y, z0, x0, y, z0, xm, yr, z0);
      return this;
    }
    // window / panel on a wall facing ±X (dir) at x, or ±Z at z; pushed out a little to avoid z-fighting
    panelX(x, dir, y0, y1, z0, z1) {
      const xx = x + dir * 0.045;
      if (dir > 0) this.quad(xx, y0, z0, xx, y1, z0, xx, y1, z1, xx, y0, z1);
      else this.quad(xx, y0, z1, xx, y1, z1, xx, y1, z0, xx, y0, z0);
      return this;
    }
    panelZ(z, dir, x0, x1, y0, y1) {
      const zz = z + dir * 0.045;
      if (dir > 0) this.quad(x0, y0, zz, x1, y0, zz, x1, y1, zz, x0, y1, zz);
      else this.quad(x1, y0, zz, x0, y0, zz, x0, y1, zz, x1, y1, zz);
      return this;
    }
    /* Loft: rings[i] = { z, pts: [[x,y],…] } all with the same point count, joined along Z.
       colour(i, j) is called per quad (ring i→i+1, point j→j+1) and should call this.col()/emis().
       Normals are smooth; closed=true wraps the section, caps close the ends. */
    loft(rings, colour, closed, capStart, capEnd) {
      const nr = rings.length, np = rings[0].pts.length;
      const nrm = [];
      for (let i = 0; i < nr; i++) {
        const row = [];
        const r0 = rings[Math.max(0, i - 1)], r1 = rings[Math.min(nr - 1, i + 1)];
        let cx = 0, cy = 0;
        for (let j = 0; j < np; j++) { cx += rings[i].pts[j][0]; cy += rings[i].pts[j][1]; }
        cx /= np; cy /= np;
        for (let j = 0; j < np; j++) {
          const ja = closed ? (j + np - 1) % np : Math.max(0, j - 1), jb = closed ? (j + 1) % np : Math.min(np - 1, j + 1);
          const tx = rings[i].pts[jb][0] - rings[i].pts[ja][0], ty = rings[i].pts[jb][1] - rings[i].pts[ja][1];
          const lx = r1.pts[j][0] - r0.pts[j][0], ly = r1.pts[j][1] - r0.pts[j][1], lz = r1.z - r0.z;
          let nx = ty * lz, ny = -tx * lz, nz = tx * ly - ty * lx;
          const ox = rings[i].pts[j][0] - cx, oy = rings[i].pts[j][1] - cy;
          if (nx * ox + ny * oy < 0) { nx = -nx; ny = -ny; nz = -nz; }
          const l = 1 / (Math.hypot(nx, ny, nz) || 1);
          row.push([nx * l, ny * l, nz * l]);
        }
        nrm.push(row);
      }
      const lim = closed ? np : np - 1;
      for (let i = 0; i < nr - 1; i++) {
        for (let j = 0; j < lim; j++) {
          const j2 = (j + 1) % np;
          if (colour(i, j) === false) continue;
          const A = rings[i], B = rings[i + 1];
          const a = this.vert(A.pts[j][0], A.pts[j][1], A.z, nrm[i][j][0], nrm[i][j][1], nrm[i][j][2]);
          const b = this.vert(B.pts[j][0], B.pts[j][1], B.z, nrm[i + 1][j][0], nrm[i + 1][j][1], nrm[i + 1][j][2]);
          const c = this.vert(B.pts[j2][0], B.pts[j2][1], B.z, nrm[i + 1][j2][0], nrm[i + 1][j2][1], nrm[i + 1][j2][2]);
          const d = this.vert(A.pts[j2][0], A.pts[j2][1], A.z, nrm[i][j2][0], nrm[i][j2][1], nrm[i][j2][2]);
          this.I.push(a, b, c, a, c, d);
        }
      }
      const cap = (ring, nz) => {
        let cx = 0, cy = 0;
        for (let j = 0; j < np; j++) { cx += ring.pts[j][0]; cy += ring.pts[j][1]; }
        const c0 = this.vert(cx / np, cy / np, ring.z, 0, 0, nz);
        const vs = ring.pts.map((p) => this.vert(p[0], p[1], ring.z, 0, 0, nz));
        for (let j = 0; j < lim; j++) this.I.push(c0, vs[j], vs[(j + 1) % np]);
      };
      if (capStart) cap(rings[0], -1);
      if (capEnd) cap(rings[nr - 1], 1);
      return this;
    }
    // freeze into compact typed arrays
    build() {
      const nv = this.P.length / 3, ni = this.I.length;
      const pos = new Float32Array(this.P);
      const nrm = new Int8Array(nv * 4);
      for (let i = 0; i < nv; i++) {
        nrm[i * 4] = Math.round(this.N[i * 4] * 127); nrm[i * 4 + 1] = Math.round(this.N[i * 4 + 1] * 127);
        nrm[i * 4 + 2] = Math.round(this.N[i * 4 + 2] * 127); nrm[i * 4 + 3] = Math.round(sat(this.N[i * 4 + 3]) * 127);
      }
      let r = 0, top = 0;
      for (let i = 0; i < nv; i++) {
        r = Math.max(r, Math.hypot(pos[i * 3], pos[i * 3 + 2]));
        top = Math.max(top, pos[i * 3 + 1]);
      }
      return {
        nv, ni, pos, nrm, col: new Uint8Array(this.C), slot: new Uint8Array(this.S),
        idx: nv > 65535 ? new Uint32Array(this.I) : new Uint16Array(this.I), radius: r, top,
      };
    }
  }

  // ------------------------------------------------------------------ Bake target
  class Bake {
    constructor(maxVerts, maxIdx) {
      this.maxV = maxVerts; this.maxI = maxIdx;
      this.buf = new ArrayBuffer(maxVerts * 20);
      this.f32 = new Float32Array(this.buf);
      this.i8 = new Int8Array(this.buf);
      this.u8 = new Uint8Array(this.buf);
      this.idx = new Uint16Array(maxIdx);
      this.nv = 0; this.ni = 0;
      this.lines = new Uint16Array(4096); this.nl = 0;
      this.ymin = 1e9; this.ymax = -1e9;
    }
    reset() { this.nv = 0; this.ni = 0; this.nl = 0; this.ymin = 1e9; this.ymax = -1e9; }
    room(nv, ni) { return this.nv + nv <= this.maxV && this.ni + ni <= this.maxI; }
    /* stamp a prototype: position, heading (yaw), scale; t1..t3 are 0..255 tint triples for slots 1..3 */
    add(p, x, y, z, yaw, sx, sy, sz, t1, t2, t3) {
      const nv = p.nv, ni = p.ni;
      if (!this.room(nv, ni)) return false;
      const c = Math.cos(yaw), s = Math.sin(yaw);
      const f32 = this.f32, i8 = this.i8, u8 = this.u8;
      const pp = p.pos, pn = p.nrm, pc = p.col, ps = p.slot;
      const base = this.nv;
      let o = base * 5, ob = base * 20;
      for (let i = 0; i < nv; i++, o += 5, ob += 20) {
        const px = pp[i * 3] * sx, py = pp[i * 3 + 1] * sy, pz = pp[i * 3 + 2] * sz;
        f32[o] = x + px * c + pz * s;
        f32[o + 1] = y + py;
        f32[o + 2] = z - px * s + pz * c;
        const nx = pn[i * 4], nz = pn[i * 4 + 2];
        i8[ob + 12] = nx * c + nz * s;
        i8[ob + 13] = pn[i * 4 + 1];
        i8[ob + 14] = -nx * s + nz * c;
        i8[ob + 15] = pn[i * 4 + 3];
        const sl = ps[i];
        if (sl === 0) {
          u8[ob + 16] = pc[i * 4]; u8[ob + 17] = pc[i * 4 + 1]; u8[ob + 18] = pc[i * 4 + 2];
        } else {
          const t = sl === 1 ? t1 : sl === 2 ? t2 : t3;
          const k = pc[i * 4] / 255;
          u8[ob + 16] = t[0] * k; u8[ob + 17] = t[1] * k; u8[ob + 18] = t[2] * k;
        }
        u8[ob + 19] = pc[i * 4 + 3];
      }
      const idx = this.idx, pi = p.idx;
      let q = this.ni;
      for (let i = 0; i < ni; i++) idx[q++] = pi[i] + base;
      this.nv += nv; this.ni += ni;
      if (y < this.ymin) this.ymin = y;
      if (y + p.top * sy > this.ymax) this.ymax = y + p.top * sy;
      return true;
    }
    // loose vertex; colour 0..255
    v(x, y, z, nx, ny, nz, r, g, b, e, sw) {
      const k = this.nv, o = k * 5, ob = k * 20;
      this.f32[o] = x; this.f32[o + 1] = y; this.f32[o + 2] = z;
      this.i8[ob + 12] = nx * 127; this.i8[ob + 13] = ny * 127; this.i8[ob + 14] = nz * 127; this.i8[ob + 15] = sw || 0;
      this.u8[ob + 16] = r; this.u8[ob + 17] = g; this.u8[ob + 18] = b; this.u8[ob + 19] = e || 0;
      if (y < this.ymin) this.ymin = y;
      if (y > this.ymax) this.ymax = y;
      this.nv++;
      return k;
    }
    tri(a, b, c) { const q = this.ni; this.idx[q] = a; this.idx[q + 1] = b; this.idx[q + 2] = c; this.ni += 3; }
    quad(a, b, c, d) {
      const q = this.ni, I = this.idx;
      I[q] = a; I[q + 1] = b; I[q + 2] = c; I[q + 3] = a; I[q + 4] = c; I[q + 5] = d;
      this.ni += 6;
    }
    // flat quad from four points (array triples), colour col (0..255 triple); the optional
    // hint (hx, hy, hz) is the side the face should be lit from, whatever the winding
    quadP(a, b, c, d, col, e, hx, hy, hz) {
      if (!this.room(4, 6)) return;
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = 1 / (Math.hypot(nx, ny, nz) || 1);
      nx *= l; ny *= l; nz *= l;
      if (hx !== undefined && nx * hx + ny * hy + nz * hz < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const i0 = this.v(a[0], a[1], a[2], nx, ny, nz, col[0], col[1], col[2], e);
      this.v(b[0], b[1], b[2], nx, ny, nz, col[0], col[1], col[2], e);
      this.v(c[0], c[1], c[2], nx, ny, nz, col[0], col[1], col[2], e);
      this.v(d[0], d[1], d[2], nx, ny, nz, col[0], col[1], col[2], e);
      this.quad(i0, i0 + 1, i0 + 2, i0 + 3);
    }
    /* oriented box: centre c, unit axes ax (right), ay (up), az (forward), half sizes; col 0..255 triple.
       skip bitmask as Builder.box in the box's own frame. */
    obox(cx, cy, cz, ax, ay, az, hx, hy, hz, col, skip, e) {
      if (!this.room(24, 36)) return;
      skip = skip || 0;
      const r = col[0], g = col[1], b = col[2];
      const X = [ax[0] * hx, ax[1] * hx, ax[2] * hx], Y = [ay[0] * hy, ay[1] * hy, ay[2] * hy], Z = [az[0] * hz, az[1] * hz, az[2] * hz];
      const face = (n, u, w, sn) => {
        // face centre = c + sn*n ; corners ± u ± w
        const px = cx + sn * n[0], py = cy + sn * n[1], pz = cz + sn * n[2];
        const l = 1 / (Math.hypot(n[0], n[1], n[2]) || 1);
        const nx = sn * n[0] * l, ny = sn * n[1] * l, nz = sn * n[2] * l;
        const i0 = this.v(px - u[0] - w[0], py - u[1] - w[1], pz - u[2] - w[2], nx, ny, nz, r, g, b, e);
        this.v(px + u[0] - w[0], py + u[1] - w[1], pz + u[2] - w[2], nx, ny, nz, r, g, b, e);
        this.v(px + u[0] + w[0], py + u[1] + w[1], pz + u[2] + w[2], nx, ny, nz, r, g, b, e);
        this.v(px - u[0] + w[0], py - u[1] + w[1], pz - u[2] + w[2], nx, ny, nz, r, g, b, e);
        this.quad(i0, i0 + 1, i0 + 2, i0 + 3);
      };
      if (!(skip & 1)) face(X, Y, Z, -1);
      if (!(skip & 2)) face(X, Y, Z, 1);
      if (!(skip & 4)) face(Y, X, Z, -1);
      if (!(skip & 8)) face(Y, X, Z, 1);
      if (!(skip & 16)) face(Z, X, Y, -1);
      if (!(skip & 32)) face(Z, X, Y, 1);
    }
    // a 1-pixel line segment (telegraph wires); drawn with gl.LINES from the same vertex buffer
    line(x0, y0, z0, x1, y1, z1, col) {
      if (!this.room(2, 0) || this.nl + 2 > this.lines.length) return;
      const a = this.v(x0, y0, z0, 0, 1, 0, col[0], col[1], col[2], 255);
      const b = this.v(x1, y1, z1, 0, 1, 0, col[0], col[1], col[2], 255);
      this.lines[this.nl++] = a; this.lines[this.nl++] = b;
    }
  }

  const c255 = (c) => {
    if (typeof c === 'string') c = hex(c);
    return [Math.round(c[0] * 255), Math.round(c[1] * 255), Math.round(c[2] * 255)];
  };

  LL.Builder = Builder;
  LL.Bake = Bake;
  LL.c255 = c255;
})(window.LL);
