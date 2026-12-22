import * as THREE from 'three';
import { TAU, PI, clamp, lerp, noise3, hexLin } from './math.js';

const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _e = new THREE.Euler(), _q = new THREE.Quaternion();
const _s = new THREE.Vector3(), _t = new THREE.Vector3();

// A small modelling kit. Everything in the ride that is not terrain, water or a
// particle is built with it, then drawn by one shared material.
// Vertex data: position, normal, colour (+ ambient occlusion), and
// material (roughness, metalness, glow, flex).
export class Mesher {
  constructor() {
    this.p = []; this.n = []; this.c = []; this.m = []; this.i = [];
    this.M = new THREE.Matrix4(); this.N = new THREE.Matrix3(); this.stack = [];
    this.col = [1, 1, 1]; this.occ = 1; this.mt = [0.8, 0, 0, 0]; this.flip = false;
  }
  tint(c) { this.col = Array.isArray(c) ? c : hexLin(c); return this; }
  mat(rough = 0.8, metal = 0, glow = 0, flex = 0) { this.mt = [rough, metal, glow, flex]; return this; }
  ao(v) { this.occ = v; return this; }
  push(x = 0, y = 0, z = 0, o = {}) {
    this.stack.push(this.M.clone());
    _e.set(o.rx || 0, o.ry || 0, o.rz || 0, o.order || 'YXZ'); _q.setFromEuler(_e);
    const s = o.s ?? 1; _s.set(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1)); _t.set(x, y, z);
    this.M.multiply(new THREE.Matrix4().compose(_t, _q, _s)); this._sync(); return this;
  }
  pushM(m) { this.stack.push(this.M.clone()); this.M.multiply(m); this._sync(); return this; }
  pop() { this.M = this.stack.pop(); this._sync(); return this; }
  _sync() { this.N.getNormalMatrix(this.M); this.flip = this.M.determinant() < 0; }
  at(x, y, z, o, fn) { this.push(x, y, z, o); fn(this); return this.pop(); }
  get count() { return this.p.length / 3; }

  v(x, y, z, nx, ny, nz, col = this.col, occ = this.occ, mt = this.mt) {
    _v.set(x, y, z).applyMatrix4(this.M); _n.set(nx, ny, nz).applyMatrix3(this.N).normalize();
    this.p.push(_v.x, _v.y, _v.z); this.n.push(_n.x, _n.y, _n.z);
    this.c.push(col[0], col[1], col[2], occ); this.m.push(mt[0], mt[1], mt[2], mt[3]);
    return this.p.length / 3 - 1;
  }
  tri(a, b, c) { if (this.flip) this.i.push(a, c, b); else this.i.push(a, b, c); return this; }
  quad(a, b, c, d) { return this.tri(a, b, c).tri(a, c, d); }

  // Flat polygon from 3D points (convex, counter-clockwise from the front)
  poly(pts, double = false) {
    const [a, b, c] = pts;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const id = pts.map(q => this.v(q[0], q[1], q[2], nx, ny, nz));
    for (let k = 1; k < id.length - 1; k++) this.tri(id[0], id[k], id[k + 1]);
    if (double) { const jd = pts.map(q => this.v(q[0], q[1], q[2], -nx, -ny, -nz)); for (let k = 1; k < jd.length - 1; k++) this.tri(jd[0], jd[k + 1], jd[k]); }
    return this;
  }

  // Box centred on x/z, resting on y=0 unless `mid`. Optional chamfer.
  box(w, h, d, o = {}) {
    const b = Math.min(o.bevel || 0, w * 0.49, h * 0.49, d * 0.49), y0 = o.mid ? -h / 2 : 0;
    const X = w / 2, Z = d / 2, Y0 = y0, Y1 = y0 + h;
    const x = X - b, z = Z - b, l = Y0 + b, u = Y1 - b;
    const P = (...a) => a;
    if (!o.noTop) this.poly([P(-x, Y1, z), P(x, Y1, z), P(x, Y1, -z), P(-x, Y1, -z)]);
    if (!o.noBottom) this.poly([P(-x, Y0, -z), P(x, Y0, -z), P(x, Y0, z), P(-x, Y0, z)]);
    this.poly([P(-x, l, Z), P(x, l, Z), P(x, u, Z), P(-x, u, Z)]);
    this.poly([P(x, l, -Z), P(-x, l, -Z), P(-x, u, -Z), P(x, u, -Z)]);
    this.poly([P(X, l, z), P(X, l, -z), P(X, u, -z), P(X, u, z)]);
    this.poly([P(-X, l, -z), P(-X, l, z), P(-X, u, z), P(-X, u, -z)]);
    if (b > 0) {
      this.poly([P(-x, u, Z), P(x, u, Z), P(x, Y1, z), P(-x, Y1, z)]);
      this.poly([P(x, u, -Z), P(-x, u, -Z), P(-x, Y1, -z), P(x, Y1, -z)]);
      this.poly([P(X, u, z), P(X, u, -z), P(x, Y1, -z), P(x, Y1, z)]);
      this.poly([P(-X, u, -z), P(-X, u, z), P(-x, Y1, z), P(-x, Y1, -z)]);
      this.poly([P(-x, Y0, z), P(x, Y0, z), P(x, l, Z), P(-x, l, Z)]);
      this.poly([P(x, Y0, -z), P(-x, Y0, -z), P(-x, l, -Z), P(x, l, -Z)]);
      this.poly([P(x, Y0, z), P(x, Y0, -z), P(X, l, -z), P(X, l, z)]);
      this.poly([P(-x, Y0, -z), P(-x, Y0, z), P(-X, l, z), P(-X, l, -z)]);
      this.poly([P(x, l, Z), P(X, l, z), P(X, u, z), P(x, u, Z)]);
      this.poly([P(-X, l, z), P(-x, l, Z), P(-x, u, Z), P(-X, u, z)]);
      this.poly([P(X, l, -z), P(x, l, -Z), P(x, u, -Z), P(X, u, -z)]);
      this.poly([P(-x, l, -Z), P(-X, l, -z), P(-X, u, -z), P(-x, u, -Z)]);
      this.poly([P(x, u, Z), P(X, u, z), P(x, Y1, z)]); this.poly([P(-X, u, z), P(-x, u, Z), P(-x, Y1, z)]);
      this.poly([P(X, u, -z), P(x, u, -Z), P(x, Y1, -z)]); this.poly([P(-x, u, -Z), P(-X, u, -z), P(-x, Y1, -z)]);
    }
    return this;
  }

  // Grid surface from fn(u, v) -> [x, y, z]; u, v in 0..1. Normals by differences.
  // opts: closeU (seam in u), color(u,v,p,n) -> [r,g,b,(ao),(mat)], double, flip
  surf(nu, nv, fn, o = {}) {
    const E = 1e-3, ids = [], g = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, p = fn(u, v);
      const uA = o.closeU ? u - E : Math.max(0, u - E), uB = o.closeU ? u + E : Math.min(1, u + E);
      const vA = Math.max(0, v - E), vB = Math.min(1, v + E);
      const a = fn(uA, v), b = fn(uB, v), c = fn(u, vA), d = fn(u, vB);
      let ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], bx = d[0] - c[0], by = d[1] - c[1], bz = d[2] - c[2];
      if (Math.hypot(ax, ay, az) < 1e-7) { // pole: borrow the direction from just inside
        const vv = clamp(v, 0.02, 0.98), a2 = fn(uA, vv), b2 = fn(uB, vv); ax = b2[0] - a2[0]; ay = b2[1] - a2[1]; az = b2[2] - a2[2];
      }
      let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; let l = Math.hypot(nx, ny, nz) || 1; if (o.flip) l = -l;
      g.push([p, [nx / l, ny / l, nz / l], u, v]);
    }
    const emit = sgn => {
      const base = [];
      for (const [p, n, u, v] of g) {
        const cr = o.color ? o.color(u, v, p, n) : null;
        base.push(this.v(p[0], p[1], p[2], n[0] * sgn, n[1] * sgn, n[2] * sgn, cr || this.col, cr && cr[3] !== undefined ? cr[3] : this.occ, cr && cr[4] ? cr[4] : this.mt));
      }
      const f = (o.flip ? -1 : 1) * sgn;
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const a = base[j * (nu + 1) + i], b = base[j * (nu + 1) + i + 1], c = base[(j + 1) * (nu + 1) + i + 1], d = base[(j + 1) * (nu + 1) + i];
        if (f > 0) this.quad(a, b, c, d); else this.quad(a, d, c, b);
      }
      ids.push(base);
    };
    emit(1); if (o.double) emit(-1);
    return this;
  }

  // Revolve [r, y] pairs about the y axis. Creases sharper than `crease` radians are split.
  lathe(prof, seg = 16, o = {}) {
    const crease = o.crease ?? 0.7, n = prof.length, sn = [];
    for (let k = 0; k < n - 1; k++) { const dr = prof[k + 1][0] - prof[k][0], dy = prof[k + 1][1] - prof[k][1], l = Math.hypot(dr, dy) || 1; sn.push([dy / l, -dr / l]); }
    const a0 = o.from ?? 0, a1 = o.to ?? TAU;
    const ring = (k, nr) => {
      const id = [];
      const r0 = prof[k][0], y = prof[k][1], pc = prof[k][2];
      for (let i = 0; i <= seg; i++) {
        const a = a0 + (a1 - a0) * i / seg, w = o.wave ? o.wave(a, k / (n - 1)) : 1, r = r0 * w, c = Math.cos(a), s = Math.sin(a);
        const col = o.color ? o.color(k / (n - 1), a, y) : (pc && !(typeof pc === 'number') ? pc : this.col);
        id.push(this.v(c * r, y, -s * r, c * nr[0], nr[1], -s * nr[0], col, col[3] !== undefined ? col[3] : this.occ, col[4] || this.mt));
      }
      return id;
    };
    for (let k = 0; k < n - 1; k++) {
      const cur = sn[k];
      const sm = other => other && Math.acos(clamp(cur[0] * other[0] + cur[1] * other[1], -1, 1)) < crease;
      const avg = other => { const x = cur[0] + other[0], y = cur[1] + other[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
      const A = ring(k, sm(sn[k - 1]) ? avg(sn[k - 1]) : cur), B = ring(k + 1, sm(sn[k + 1]) ? avg(sn[k + 1]) : cur);
      for (let i = 0; i < seg; i++) {
        if (prof[k][0] > 1e-5) this.tri(A[i], A[i + 1], B[i + 1]);
        if (prof[k + 1][0] > 1e-5) this.tri(A[i], B[i + 1], B[i]);
      }
    }
    return this;
  }
  cyl(r0, r1, h, seg = 12, o = {}) {
    const p = [];
    if (o.cap !== false && !o.openBottom) p.push([0, 0]);
    p.push([r0, 0], [r1, h]);
    if (o.cap !== false && !o.openTop) p.push([0, h]);
    return this.lathe(p, seg, o);
  }
  ball(r, seg = 16, rings = 10, o = {}) {
    const sy = o.sy ?? 1, from = o.from ?? 0, to = o.to ?? 1, p = [];
    for (let k = 0; k <= rings; k++) { const a = -PI / 2 + PI * lerp(from, to, k / rings); p.push([Math.max(0, Math.cos(a) * r), Math.sin(a) * r * sy]); }
    return this.lathe(p, seg, { crease: 9, ...o, from: undefined, to: undefined }); // the range is up and down here, not round
  }
  torus(R, r, seg = 24, side = 8, o = {}) {
    const a1 = o.arc ?? TAU;
    return this.surf(seg, side, (u, v) => { const a = u * a1, b = -v * TAU, q = R + r * Math.cos(b); return [Math.cos(a) * q, r * Math.sin(b), Math.sin(a) * q]; }, { closeU: a1 === TAU, ...o });
  }
  // Tube along points (array of [x,y,z]); radius number or fn(t, angle)
  tube(pts, rad, seg = 8, o = {}) {
    const V = pts.map(p => new THREE.Vector3(...p)), n = V.length, T = [], U = [];
    for (let k = 0; k < n; k++) T.push(new THREE.Vector3().subVectors(V[Math.min(n - 1, k + 1)], V[Math.max(0, k - 1)]).normalize());
    let up = Math.abs(T[0].y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0); if (o.up) up = new THREE.Vector3(...o.up);
    let u = up.clone().addScaledVector(T[0], -up.dot(T[0])).normalize(); U.push(u);
    for (let k = 1; k < n; k++) { u = u.clone().addScaledVector(T[k], -u.dot(T[k])).normalize(); U.push(u); }
    const R = typeof rad === 'function' ? rad : () => rad, rows = [];
    for (let k = 0; k < n; k++) {
      const w = new THREE.Vector3().crossVectors(T[k], U[k]), t = k / (n - 1), row = [];
      const r1 = R(Math.min(1, t + 0.01), 0), r0 = R(Math.max(0, t - 0.01), 0), sl = (r1 - r0) / (0.02 * (o.len || 1) * 6 + 1e-5);
      for (let j = 0; j <= seg; j++) {
        const a = j / seg * TAU, c = Math.cos(a), s = Math.sin(a), r = R(t, a);
        const nx = U[k].x * c + w.x * s, ny = U[k].y * c + w.y * s, nz = U[k].z * c + w.z * s, q = clamp(-sl, -1, 1) * 0.35;
        const cr = o.color ? o.color(t, a, [V[k].x, V[k].y, V[k].z]) : this.col;
        row.push(this.v(V[k].x + nx * r, V[k].y + ny * r, V[k].z + nz * r, nx + T[k].x * q, ny + T[k].y * q, nz + T[k].z * q, cr, cr[3] !== undefined ? cr[3] : this.occ, cr[4] || this.mt));
      }
      rows.push(row);
    }
    for (let k = 0; k < n - 1; k++) for (let j = 0; j < seg; j++) this.quad(rows[k][j], rows[k][j + 1], rows[k + 1][j + 1], rows[k + 1][j]);
    if (o.cap !== false) for (const [k, s] of [[0, -1], [n - 1, 1]]) {
      const t = k / (n - 1); if (R(t, 0) < 1e-3) continue;
      const cr = o.color ? o.color(t, 0, [V[k].x, V[k].y, V[k].z]) : this.col;
      const c = this.v(V[k].x, V[k].y, V[k].z, T[k].x * s, T[k].y * s, T[k].z * s, cr, 1, cr[4] || this.mt), id = [];
      const w = new THREE.Vector3().crossVectors(T[k], U[k]);
      for (let j = 0; j <= seg; j++) { const a = j / seg * TAU, x = Math.cos(a) * R(t, a), y = Math.sin(a) * R(t, a); id.push(this.v(V[k].x + U[k].x * x + w.x * y, V[k].y + U[k].y * x + w.y * y, V[k].z + U[k].z * x + w.z * y, T[k].x * s, T[k].y * s, T[k].z * s, cr, 1, cr[4] || this.mt)); }
      for (let j = 0; j < seg; j++) if (s > 0) this.tri(c, id[j], id[j + 1]); else this.tri(c, id[j + 1], id[j]);
    }
    return this;
  }
  // Beam between two points with a square or round section
  beam(a, b, r, seg = 4, r2 = r) { return this.tube([a, b], t => lerp(r, r2, t), seg); }
  // Extrude a 2D outline [[x,y]..] (ccw) along z, centred
  slab(outline, depth, o = {}) {
    const n = outline.length, z0 = -depth / 2, z1 = depth / 2;
    const tris = THREE.ShapeUtils.triangulateShape(outline.map(p => new THREE.Vector2(p[0], p[1])), []);
    const F = outline.map(p => this.v(p[0], p[1], z1, 0, 0, 1)), B = outline.map(p => this.v(p[0], p[1], z0, 0, 0, -1));
    for (const [a, b, c] of tris) { this.tri(F[a], F[b], F[c]); this.tri(B[a], B[c], B[b]); }
    const nrm = []; for (let k = 0; k < n; k++) { const p = outline[k], q = outline[(k + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1; nrm.push([dy / l, -dx / l]); }
    for (let k = 0; k < n; k++) {
      const p = outline[k], q = outline[(k + 1) % n], N0 = nrm[k]; let na = N0, nb = N0;
      if (o.smooth) { const pr = nrm[(k + n - 1) % n], nx = nrm[(k + 1) % n]; if (pr[0] * N0[0] + pr[1] * N0[1] > 0.6) na = [pr[0] + N0[0], pr[1] + N0[1]]; if (nx[0] * N0[0] + nx[1] * N0[1] > 0.6) nb = [nx[0] + N0[0], nx[1] + N0[1]]; }
      const a = this.v(p[0], p[1], z1, na[0], na[1], 0), b = this.v(q[0], q[1], z1, nb[0], nb[1], 0), c = this.v(q[0], q[1], z0, nb[0], nb[1], 0), d = this.v(p[0], p[1], z0, na[0], na[1], 0);
      this.quad(a, d, c, b);
    }
    return this;
  }
  // Sweep a section [[z, y, colour?, mat?]..] along x. Order: up the right side, over the top, down the left.
  prism(prof, x0, x1, o = {}) {
    const n = prof.length, cr = Math.cos(o.crease ?? 0.6), sn = [];
    for (let k = 0; k < n - 1; k++) { const dz = prof[k + 1][0] - prof[k][0], dy = prof[k + 1][1] - prof[k][1], l = Math.hypot(dz, dy) || 1; sn.push([dy / l, -dz / l]); }
    const avg = (a, b) => { if (!b || a[0] * b[0] + a[1] * b[1] < cr) return a; const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y); return [x / l, y / l]; };
    const s0 = o.s0 ?? 1, s1 = o.s1 ?? 1, cy = o.cy ?? 0;
    for (let k = 0; k < n - 1; k++) {
      const a = prof[k], b = prof[k + 1], na = avg(sn[k], sn[k - 1]), nb = avg(sn[k], sn[k + 1]), c = a[2] || this.col, m = a[3] || this.mt, sl = o.slant ?? 0, Y = (y, s) => cy + (y - cy) * s;
      const A = this.v(x0, Y(a[1], s0), a[0] * s0, sl * -1, na[1], na[0], c, this.occ, m), B = this.v(x1, Y(a[1], s1), a[0] * s1, sl, na[1], na[0], c, this.occ, m), C = this.v(x1, Y(b[1], s1), b[0] * s1, sl, nb[1], nb[0], c, this.occ, m), D = this.v(x0, Y(b[1], s0), b[0] * s0, sl * -1, nb[1], nb[0], c, this.occ, m);
      this.quad(A, B, C, D);
    }
    for (const [x, s, on, k] of [[x1, 1, o.cap1, s1], [x0, -1, o.cap0, s0]]) if (on) {
      const tr = THREE.ShapeUtils.triangulateShape(prof.map(p => new THREE.Vector2(p[0], p[1])), []), id = prof.map(p => this.v(x, cy + (p[1] - cy) * k, p[0] * k, s, 0, 0));
      for (const [a, b, c] of tr) { const A = prof[a], B = prof[b], C = prof[c], w = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if ((w < 0) === (s > 0)) this.tri(id[a], id[b], id[c]); else this.tri(id[a], id[c], id[b]); }
    }
    return this;
  }
  // Icosphere pushed around by noise. detail 1..4
  blob(r, detail = 2, amp = 0.2, freq = 1.2, seed = 0, o = {}) {
    const ico = icosphere(detail), id = [], pos = [];
    for (const d of ico.v) {
      let k = 1 + amp * noise3(d[0] * freq + seed * 7.1, d[1] * freq + seed * 3.3, d[2] * freq - seed * 5.7) + amp * 0.45 * noise3(d[0] * freq * 2.3 + seed, d[1] * freq * 2.3, d[2] * freq * 2.3 + 9);
      if (o.shape) k *= o.shape(d);
      pos.push([d[0] * r * k * (o.sx ?? 1), d[1] * r * k * (o.sy ?? 1), d[2] * r * k * (o.sz ?? 1)]);
    }
    const nr = pos.map(() => [0, 0, 0]);
    for (const [a, b, c] of ico.f) {
      const A = pos[a], B = pos[b], C = pos[c], ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], wx = C[0] - A[0], wy = C[1] - A[1], wz = C[2] - A[2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      for (const k of [a, b, c]) { nr[k][0] += nx; nr[k][1] += ny; nr[k][2] += nz; }
    }
    if (o.flat) {
      for (const [a, b, c] of ico.f) this.poly([pos[a], pos[b], pos[c]]);
      return this;
    }
    pos.forEach((p, k) => {
      const n = nr[k], l = Math.hypot(...n) || 1, nn = [n[0] / l, n[1] / l, n[2] / l], cr = o.color ? o.color(p, nn) : this.col;
      if (o.puff) { const d = ico.v[k]; nn[0] = lerp(nn[0], d[0], o.puff); nn[1] = lerp(nn[1], d[1], o.puff); nn[2] = lerp(nn[2], d[2], o.puff); }
      id.push(this.v(p[0], p[1], p[2], nn[0], nn[1], nn[2], cr, cr[3] !== undefined ? cr[3] : this.occ, cr[4] || this.mt));
    });
    for (const [a, b, c] of ico.f) this.tri(id[a], id[b], id[c]);
    return this;
  }
  // Repaint vertices added since `from`
  repaint(from, fn) {
    for (let k = from; k < this.count; k++) {
      const r = fn(this.p[k * 3], this.p[k * 3 + 1], this.p[k * 3 + 2], [this.c[k * 4], this.c[k * 4 + 1], this.c[k * 4 + 2]], this.n[k * 3], this.n[k * 3 + 1], this.n[k * 3 + 2], this.c[k * 4 + 3]);
      if (!r) continue;
      this.c[k * 4] = r[0]; this.c[k * 4 + 1] = r[1]; this.c[k * 4 + 2] = r[2]; if (r[3] !== undefined) this.c[k * 4 + 3] = r[3];
    }
    return this;
  }
  setMat(from, fn) { for (let k = from; k < this.count; k++) { const r = fn(this.p[k * 3], this.p[k * 3 + 1], this.p[k * 3 + 2]); if (r) for (let j = 0; j < 4; j++) if (r[j] !== undefined && r[j] !== null) this.m[k * 4 + j] = r[j]; } return this; }
  add(other, x = 0, y = 0, z = 0, o = {}) {
    this.push(x, y, z, o); const b = this.count;
    for (let k = 0; k < other.count; k++) this.v(other.p[k * 3], other.p[k * 3 + 1], other.p[k * 3 + 2], other.n[k * 3], other.n[k * 3 + 1], other.n[k * 3 + 2], o.tint || [other.c[k * 4], other.c[k * 4 + 1], other.c[k * 4 + 2]], other.c[k * 4 + 3], [other.m[k * 4], other.m[k * 4 + 1], other.m[k * 4 + 2], other.m[k * 4 + 3]]);
    for (let k = 0; k < other.i.length; k += 3) this.tri(b + other.i[k], b + other.i[k + 1], b + other.i[k + 2]);
    return this.pop();
  }
  build(o) { const g = this.buildSlowly(o); let r; do r = g.next(); while (!r.done); return r.value; }
  // the same with a pause now and then, for big models made while the train is running
  *buildSlowly(o = {}) {
    let { p, n, c, m, i } = this;
    if (o.flat) {
      const P = [], N = [], C = [], K = [], I = [];
      for (let t = 0; t < i.length; t += 3) {
        if (t % 9000 === 8997) yield; const [a, b, d] = [i[t], i[t + 1], i[t + 2]];
        const ux = p[b * 3] - p[a * 3], uy = p[b * 3 + 1] - p[a * 3 + 1], uz = p[b * 3 + 2] - p[a * 3 + 2], wx = p[d * 3] - p[a * 3], wy = p[d * 3 + 1] - p[a * 3 + 1], wz = p[d * 3 + 2] - p[a * 3 + 2];
        let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz); if (l < 1e-9) continue; nx /= l; ny /= l; nz /= l;
        for (const k of [a, b, d]) { I.push(P.length / 3); P.push(p[k * 3], p[k * 3 + 1], p[k * 3 + 2]); N.push(nx, ny, nz); C.push(c[k * 4], c[k * 4 + 1], c[k * 4 + 2], c[k * 4 + 3]); K.push(m[k * 4], m[k * 4 + 1], m[k * 4 + 2], m[k * 4 + 3]); }
      }
      p = P; n = N; c = C; m = K; i = I;
    }
    const cnt = p.length / 3, g = new THREE.BufferGeometry();
    const N8 = new Int8Array(cnt * 4), C8 = new Uint8Array(cnt * 4), M8 = new Uint8Array(cnt * 4);
    let r2 = 0, cx = 0, cy = 0, cz = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let k = 0; k < cnt; k++) {
      if (k % 9000 === 8999) yield; const x = p[k * 3], y = p[k * 3 + 1], z = p[k * 3 + 2];
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z;
      for (let j = 0; j < 3; j++) { N8[k * 4 + j] = Math.round(clamp(n[k * 3 + j], -1, 1) * 127); C8[k * 4 + j] = Math.round(Math.sqrt(clamp(c[k * 4 + j])) * 255); }
      C8[k * 4 + 3] = Math.round(clamp(c[k * 4 + 3]) * 255);
      for (let j = 0; j < 4; j++) M8[k * 4 + j] = Math.round(clamp(m[k * 4 + j]) * 255);
    }
    yield; cx = (x0 + x1) / 2; cy = (y0 + y1) / 2; cz = (z0 + z1) / 2;
    for (let k = 0; k < cnt; k++) r2 = Math.max(r2, (p[k * 3] - cx) ** 2 + (p[k * 3 + 1] - cy) ** 2 + (p[k * 3 + 2] - cz) ** 2);
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(N8, 4, true));
    g.setAttribute('aCol', new THREE.BufferAttribute(C8, 4, true));
    g.setAttribute('aMat', new THREE.BufferAttribute(M8, 4, true));
    g.setIndex(new THREE.BufferAttribute(cnt > 65535 ? new Uint32Array(i) : new Uint16Array(i), 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, cy, cz), Math.sqrt(r2));
    g.boundingBox = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1));
    return g;
  }
}

const icoCache = {};
export function icosphere(detail) {
  if (icoCache[detail]) return icoCache[detail];
  const t = (1 + Math.sqrt(5)) / 2;
  let v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(a => { const l = Math.hypot(...a); return a.map(x => x / l); });
  let f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let d = 0; d < detail; d++) {
    const mid = new Map(), nf = [];
    const m = (a, b) => { const k = a < b ? a * 65536 + b : b * 65536 + a; if (mid.has(k)) return mid.get(k); const p = [0, 1, 2].map(j => (v[a][j] + v[b][j]) / 2), l = Math.hypot(...p); v.push(p.map(x => x / l)); mid.set(k, v.length - 1); return v.length - 1; };
    for (const [a, b, c] of f) { const x = m(a, b), y = m(b, c), z = m(c, a); nf.push([a, x, z], [b, y, x], [c, z, y], [x, y, z]); }
    f = nf;
  }
  return (icoCache[detail] = { v, f });
}

// A light stand-in for a heavy model: all vertices inside one cell of a coarse grid become one
// point, and triangles that collapse are dropped. Normals stay split by direction, so forms keep their edges.
export function lighten(geo, cells) {
  const P = geo.getAttribute('position'), N = geo.getAttribute('normal'), C = geo.getAttribute('aCol'), K = geo.getAttribute('aMat'), I = geo.index.array, h = geo.boundingSphere.radius * 2 / cells;
  const spot = new Map(), vert = new Map(), sp = [], vs = [], id = new Uint32Array(P.count), at = new Uint32Array(P.count);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = N.getX(i), b = N.getY(i), c = N.getZ(i), key = (Math.floor(x / h) + 512) * 1048576 + (Math.floor(y / h) + 512) * 1024 + Math.floor(z / h) + 512;
    let s = spot.get(key); if (s === undefined) { s = sp.length; spot.set(key, s); sp.push([0, 0, 0, 0]); } const q = sp[s]; q[0] += x; q[1] += y; q[2] += z; q[3]++; at[i] = s;
    const vk = s * 8 + (a > 0 ? 1 : 0) + (b > 0 ? 2 : 0) + (c > 0 ? 4 : 0); let v = vert.get(vk); if (v === undefined) { v = vs.length; vert.set(vk, v); vs.push([s, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]); } const w = vs[v]; w[1] += a; w[2] += b; w[3] += c; w[4] += C.getX(i); w[5] += C.getY(i); w[6] += C.getZ(i); w[7] += C.getW(i); w[8] += K.getX(i); w[9] += K.getY(i); w[10] += K.getZ(i); w[11] += K.getW(i); w[12]++; id[i] = v;
  }
  const out = []; for (let t = 0; t < I.length; t += 3) { const a = at[I[t]], b = at[I[t + 1]], c = at[I[t + 2]]; if (a !== b && b !== c && a !== c) out.push(id[I[t]], id[I[t + 1]], id[I[t + 2]]); }
  const n = vs.length, p = new Float32Array(n * 3), nn = new Int8Array(n * 4), cc = new Uint8Array(n * 4), kk = new Uint8Array(n * 4);
  vs.forEach((w, i) => { const q = sp[w[0]], l = Math.hypot(w[1], w[2], w[3]) || 1, u = v => Math.round(clamp(v / w[12]) * 255); p.set([q[0] / q[3], q[1] / q[3], q[2] / q[3]], i * 3); nn.set([w[1] / l * 127, w[2] / l * 127, w[3] / l * 127, 0], i * 4); cc.set([u(w[4]), u(w[5]), u(w[6]), u(w[7])], i * 4); kk.set([u(w[8]), u(w[9]), u(w[10]), u(w[11])], i * 4); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(cc, 4, true)); g.setAttribute('aMat', new THREE.BufferAttribute(kk, 4, true)); g.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(out) : new Uint16Array(out), 1)); g.boundingSphere = geo.boundingSphere.clone(); return g;
}
