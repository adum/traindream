import * as THREE from 'three';
import { lighten } from './lib/mesher.js';
import { clamp, lerp, sstep, Rng, PI, TAU } from './lib/math.js';
import { groundMaterial, propMaterial, propDepth, waterMaterial } from './gfx/materials.js';
import { Env } from './gfx/env.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const PAD = 1400, STEP = 8;
export const CL = 128;                       // chunk length along the line
const _a = V(), _b = V(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4();

// A small round world. The railway follows its equator; `s` is distance along it,
// `t` is distance to the right. Everything on it is a function of (s, t).
export class Planet {
  constructor(world, k, seed, ride, quality) {
    this.world = world; this.k = k; this.seed = seed; this.ride = ride; this.q = quality;
    this.R = world.R || 3000; this.center = V(); this.quat = new THREE.Quaternion(); this.placed = false;
    this.group = new THREE.Group(); this.far = new THREE.Group(); this.group.matrixAutoUpdate = this.far.matrixAutoUpdate = false;
    this.rng = new Rng(seed); this.uShow = { value: 0 }; this.chunks = new Map(); this.keep = new Map(); this.disposed = false; this.live = false;
    this.off = [this.rng.range(-400, 400), this.rng.range(-400, 400), this.rng.range(-400, 400)];
    const r = this.rng, A = world.wiggle ?? 34;
    this.w1 = [A * r.range(0.8, 1.1), TAU / r.range(560, 720), r.range(0, TAU)]; this.w2 = [A * 0.35, TAU / r.range(260, 340), r.range(0, TAU)];
    this.site = world.site ? world.site(this, r) : {};
    this.profile();
    this.env = new Env(world, this);
  }
  // ---- line across this planet
  latRaw(s) {
    if (this.world.lat) return this.world.lat(s, this);
    const W = this.world, e = sstep(40, 380, s) * (1 - sstep(this.ride - 520, this.ride - 200, s)) * (W.steady ? W.steady(s, this) : 1);
    return e * (this.w1[0] * Math.sin(this.w1[1] * s + this.w1[2]) + this.w2[0] * Math.sin(this.w2[1] * s + this.w2[2]));
  }
  profile() {
    const n = this.nP = Math.ceil((this.ride + PAD * 2) / STEP) + 1, W = this.world;
    this.pL = new Float64Array(n); this.pH = new Float64Array(n); this.pS = new Float64Array(n);
    const raw = new Float64Array(n), nat = new Float64Array(n);
    for (let i = 0; i < n; i++) { const s = i * STEP - PAD; this.pL[i] = this.latRaw(s); nat[i] = this.natural(s, this.pL[i]); raw[i] = Math.max(nat[i], W.minTrack ?? -1e9); }
    const sig = (W.smooth ?? 70) / STEP, rad = Math.ceil(sig * 2.6), ker = []; let sum = 0; for (let j = -rad; j <= rad; j++) { const w = Math.exp(-0.5 * (j / sig) ** 2); ker.push(w); sum += w; }
    const sm = new Float64Array(n);
    for (let i = 0; i < n; i++) { let a = 0; for (let j = -rad; j <= rad; j++) a += raw[clamp(i + j, 0, n - 1)] * ker[j + rad]; sm[i] = a / sum + (W.lift ?? 1.2); }
    const iA = Math.round((PAD + 40) / STEP), iB = Math.round((PAD + this.ride - 120) / STEP), h0 = sm[iA], h1 = sm[iB];
    for (let i = 0; i < n; i++) {
      const s = i * STEP - PAD; let h = sm[i]; if (W.track) h = W.track(s, h, this);
      h = lerp(W.track ? W.track(0, h0, this) : h0, h, sstep(40, 300, s)); h = lerp(h, W.track ? W.track(this.ride, h1, this) : h1, sstep(this.ride - 420, this.ride - 130, s)); this.pH[i] = h;
    }
    for (let i = 0; i < n; i++) this.pS[i] = sstep(W.bridgeAt ?? 5, (W.bridgeAt ?? 5) + 4, this.pH[i] - nat[i]);
  }
  _lk(arr, s) { // cubic lookup, smooth in slope
    const f = clamp((s + PAD) / STEP, 1, this.nP - 2.001), i = Math.floor(f), x = f - i, a = arr[i - 1], b = arr[i], c = arr[i + 1], d = arr[i + 2] ?? c;
    return b + 0.5 * x * (c - a + x * (2 * a - 5 * b + 4 * c - d + x * (3 * (b - c) + d - a)));
  }
  Lat(s) { return this._lk(this.pL, s); }
  Hat(s) { return this._lk(this.pH, s); }
  span(s) { return this._lk(this.pS, s); }
  // ---- ground
  natural(s, t) {
    const th = s / this.R, ph = t / this.R, c = Math.cos(ph), x = Math.sin(th) * c * this.R, y = Math.cos(th) * c * this.R, z = Math.sin(ph) * this.R;
    return this.world.height(s, t, x + this.off[0], y + this.off[1], z + this.off[2], this);
  }
  farH(s, t) { const th = s / this.R, ph = t / this.R, c = Math.cos(ph); return this.world.farHeight(s, t, Math.sin(th) * c * this.R + this.off[0], Math.cos(th) * c * this.R + this.off[1], Math.sin(ph) * this.R + this.off[2], this); }
  ground(s, t) {
    let h = this.natural(s, t); if (Math.abs(t) > 420 || s < -PAD + 20 || s > this.ride + PAD - 20) return h;
    const L = this.Lat(s), d = Math.abs(t - L), W = this.world, H = this.Hat(s), bed = H - (W.bed ?? 0.62);
    const apron = sstep(140, 0, s) * sstep(-700, -160, s) + sstep(this.ride - 160, this.ride, s) * (1 - sstep(this.ride + 160, this.ride + 700, s));
    if (W.freeTrack) return Math.min(h, bed - (W.clear ?? 2.4) + d * 0.6 + 0);
    const w0 = 4.2 + apron * 6, slope = W.slope ?? 1.7, w1 = w0 + 5 + Math.abs(h - bed) * slope + apron * 40;
    const k = 1 - sstep(w0, w1, d); if (k <= 0) return h;
    const inRide = s > -40 && s < this.ride + 60, sp = inRide ? this.span(s) : 0;
    let q = h; const target = inRide ? bed : Math.min(bed, h);
    if (h > target) q = lerp(h, target - sp * 2.2, k); else q = lerp(h, target, k * (1 - sp));
    return q;
  }
  pos(s, t, h, o = V()) { const th = s / this.R, ph = t / this.R, c = Math.cos(ph), r = this.R + h; return o.set(Math.sin(th) * c * r, Math.cos(th) * c * r, Math.sin(ph) * r); }
  // Local axes (planet space): up, forward, right
  axes(s, t) { const th = s / this.R, ph = t / this.R, c = Math.cos(ph), sn = Math.sin(ph); return { up: V(Math.sin(th) * c, Math.cos(th) * c, sn), f: V(Math.cos(th), -Math.sin(th), 0), r: V(-Math.sin(th) * sn, -Math.cos(th) * sn, c) }; }
  lineFrame(s) { // frame of the track in planet space
    const p = this.pos(s, this.Lat(s), this.Hat(s)), t = this.pos(s + 1, this.Lat(s + 1), this.Hat(s + 1)).sub(this.pos(s - 1, this.Lat(s - 1), this.Hat(s - 1))).normalize(), u = p.clone().normalize(); u.addScaledVector(t, -u.dot(t)).normalize();
    return { p, t, u, b: V().crossVectors(t, u) };
  }

  // ---- whole-planet mesh, seen on approach and beyond the detailed strip
  *buildFar() {
    const W = this.world, q = this.q, nx = q.farX, ny = q.farY, th0 = this.ride * 0.5 / this.R;
    const cnt = (nx + 1) * (ny + 1), P = new Float32Array(cnt * 3), N = new Int16Array(cnt * 4), M = new Uint8Array(cnt * 4), S = new Float32Array(cnt * 4), H = new Float32Array(cnt), sx = new Float64Array(nx + 1), ty = new Float64Array(ny + 1);
    for (let i = 0; i <= nx; i++) { const u = i / nx * 2 - 1; sx[i] = (th0 + PI * (0.42 * u + 0.58 * u * u * u)) * this.R; }
    for (let j = 0; j <= ny; j++) { const v = j / ny * 2 - 1; ty[j] = PI / 2 * (0.34 * v + 0.66 * v * v * v) * this.R; }
    const o = V(), mk = [0, 0, 0, 0];
    for (let j = 0; j <= ny; j++) {
      this.coarse = true;
      for (let i = 0; i <= nx; i++) {
        const k = j * (nx + 1) + i, s = sx[i], t = ty[j], h = W.farHeight ? this.farH(s, t) : this.ground(s, t); H[k] = h; this.pos(s, t, h, o);
        P[k * 3] = o.x; P[k * 3 + 1] = o.y; P[k * 3 + 2] = o.z;
        mk[0] = mk[1] = mk[2] = mk[3] = 0; if (W.mask) W.mask(s, t, h, this, mk); for (let c = 0; c < 4; c++) M[k * 4 + c] = clamp(mk[c]) * 255;
        S[k * 4] = s; S[k * 4 + 1] = t; S[k * 4 + 2] = Math.abs(t - this.Lat(s)); S[k * 4 + 3] = h;
      }
      this.coarse = false; if (j % 2) yield;
    }
    const a = V(), b = V(), c = V();
    for (let j = 0; j <= ny; j++) { for (let i = 0; i <= nx; i++) {
      const k = j * (nx + 1) + i, i0 = Math.max(0, i - 1), i1 = Math.min(nx, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(ny, j + 1), g = (x, y) => (y * (nx + 1) + x) * 3;
      a.fromArray(P, g(i1, j)).sub(b.fromArray(P, g(i0, j))); c.fromArray(P, g(i, j1)).sub(b.fromArray(P, g(i, j0)));
      b.crossVectors(c, a); if (b.lengthSq() < 1e-9) b.fromArray(P, k * 3); b.normalize();
      N[k * 4] = b.x * 32767; N[k * 4 + 1] = b.y * 32767; N[k * 4 + 2] = b.z * 32767;
    } if (j % 8 === 7) yield; }
    const I = new Uint32Array(nx * ny * 6); let w = 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const A = j * (nx + 1) + i, B = A + 1, C = A + nx + 1, D = C + 1; I[w++] = A; I[w++] = D; I[w++] = B; I[w++] = A; I[w++] = C; I[w++] = D; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aMask', new THREE.BufferAttribute(M, 4, true)); g.setAttribute('aSt', new THREE.BufferAttribute(S, 4));
    g.setIndex(new THREE.BufferAttribute(I, 1)); g.boundingSphere = new THREE.Sphere(V(), this.R + 400);
    this.farMat = groundMaterial(this, true); const m = this.farMesh = new THREE.Mesh(g, this.farMat); m.matrixAutoUpdate = false; this.far.add(m);
    yield;
    if (W.farExtras) W.farExtras(this, this.far);
  }
  // ---- detailed strip near the line
  ensureModels() {
    const W = this.world; if (!W._models) W._models = { list: {}, gen: W.models ? W.models(W._store = {}) : null };
    return W._models;
  }
  *prepare() { const M = this.ensureModels(); if (M.gen && !M.ready) { for (const step of M.gen) { if (step) Object.assign(M.list, step); yield; } for (const n in M.list) { const d = M.list[n], b = d.geo.boundingSphere, tris = d.geo.index.count / 3; if (!d.far && !d.anim && tris > 420 && b.radius < 15) { for (let c = clamp(b.radius * 2.2, 9, 26); c > 4.5; c *= .75) { const g = lighten(d.geo, c); if (g.index.count / 3 < tris * .5) { d.far = g; d.auto = true; d.latLod ??= 130; break; } } yield; } } { const seen = new Map(); for (const n in M.list) { const d = M.list[n], k = d.far && seen.get(d.far); if (k) d.twin = M.list[k].twin = k; else if (d.far) seen.set(d.far, n); } } M.kinds = {}; for (const n in M.list) { const d = M.list[n], k = d.kind || (d.double ? 'double' : 'std'); if (!M.kinds[k] || (!M.kinds[k].user && d.user)) M.kinds[k] = d; } M.ready = true; } this.models = M.list; if (this.world.works && !this.works && !this.raising) { yield; const w = this.raising = new this.world.works(this); if (w.build) yield* w.build(); this.works = w; this.raising = null; } } // what is a lot of work to put up takes its time over it
  // One of each material this world will need, so shaders can compile before anything is drawn
  materials() {
    const W = this.world, out = [this.nearMat ||= groundMaterial(this, false), this.farMat, this.towerMat ||= propMaterial(this.env, { grain: .06, rim: .3, kind: 'tower' })]; if (W.water !== undefined) out.push(this.waterMat ||= waterMaterial(this));
    for (const n in this.models) { const d = this.models[n]; out.push(this.propMat(d)); if (d.shadow !== false) out.push(propDepth(true, d, this)); } if (this.works) out.push(this.works.gl.mesh.material, ...(this.works.mats || [])); return [...new Set(out)].filter(Boolean);
  }
  chunkRange(sp, ahead, behind) { return [Math.floor((sp - behind) / CL), Math.floor((sp + ahead) / CL)]; }
  stream(sp, ahead, behind, jobs, camH) {
    if (this.disposed) return; const [a, b] = this.chunkRange(sp, ahead, behind);
    for (const [c, ch] of this.chunks) if (c < a - 1 || c > b + 1) this.dropChunk(ch);
    for (let c = a; c <= b; c++) if (!this.chunks.has(c)) { const ch = { c, group: new THREE.Group(), items: [], ready: false, job: null, geos: [] }; ch.group.matrixAutoUpdate = false; this.chunks.set(c, ch); ch.job = jobs.add(this.buildChunk(ch), 5 - Math.abs(c * CL - sp) / CL * 0.1); }
    for (const ch of this.chunks.values()) if (ch.ready) this.lod(ch, sp);
  }
  lod(ch, sp) { // how far away a stretch is: from the engine if it lies ahead, from the camera, which hangs back, if it lies behind
    const mid = (ch.c + 0.5) * CL, d = Math.max(0, mid - sp - CL * 0.5, sp - 75 - mid - CL * 0.5);
    for (const it of ch.items) { const on = !it.range || d < it.range, near = d < it.lodAt; if (it.mesh) it.mesh.visible = on; if (it.near) it.near.visible = on && near; if (it.farM) it.farM.visible = on && !near; if (it.sh) it.sh.visible = on && d < it.shadowAt; }
  }
  dropChunk(ch) { if (ch.job) ch.job.cancelled = true; this.group.remove(ch.group); for (const g of ch.geos) g.dispose(); this.chunks.delete(ch.c); }
  *buildChunk(ch) {
    if (!this.models) yield* this.prepare();
    const W = this.world, q = this.q, s0 = ch.c * CL, ns = q.gridS, nt = q.gridT, org = this.pos(s0 + CL / 2, 0, 0);
    ch.org = org; ch.s0 = s0; ch.s1 = s0 + CL; ch.group.position.copy(org); ch.group.updateMatrix();
    const nx = ns + 3, ny = nt + 1, H = new Float32Array(nx * ny), T = new Float64Array(nx * ny), o = V(), ds = CL / ns;
    const tq = u => { const a = Math.abs(u); return Math.sign(u) * (W.halfWidth ?? 640) * (0.10 * a + 0.30 * a * a * a + 0.60 * a * a * a * a * a); };
    for (let i = 0; i < nx; i++) {
      const s = s0 + (i - 1) * ds, L = this.Lat(s);
      for (let j = 0; j < ny; j++) { const u = j / nt * 2 - 1, t = tq(u) + L * (1 - Math.min(1, Math.abs(u) * 1.15) ** 2); T[i * ny + j] = t; H[i * ny + j] = this.ground(s, t); }
      if (i % 3 === 2) yield;
    }
    const cnt = (ns + 1) * ny, P = new Float32Array(cnt * 3), N = new Int16Array(cnt * 4), M = new Uint8Array(cnt * 4), S = new Float32Array(cnt * 4), mk = [0, 0, 0, 0], a = V(), b = V(), c = V(), d = V();
    for (let i = 0; i <= ns; i++) {
      const s = s0 + i * ds, L = this.Lat(s);
      for (let j = 0; j < ny; j++) {
        const g = (i + 1) * ny + j, k = i * ny + j, t = T[g], h = H[g]; this.pos(s, t, h, o).sub(org); P[k * 3] = o.x; P[k * 3 + 1] = o.y; P[k * 3 + 2] = o.z;
        const j0 = Math.max(0, j - 1), j1 = Math.min(ny - 1, j + 1);
        this.pos(s + ds, T[g + ny], H[g + ny], a); this.pos(s - ds, T[g - ny], H[g - ny], b); a.sub(b); this.pos(s, T[(i + 1) * ny + j1], H[(i + 1) * ny + j1], c); this.pos(s, T[(i + 1) * ny + j0], H[(i + 1) * ny + j0], d); c.sub(d);
        b.crossVectors(c, a).normalize(); N[k * 4] = b.x * 32767; N[k * 4 + 1] = b.y * 32767; N[k * 4 + 2] = b.z * 32767;
        mk[0] = mk[1] = mk[2] = mk[3] = 0; if (W.mask) W.mask(s, t, h, this, mk); for (let x = 0; x < 4; x++) M[k * 4 + x] = clamp(mk[x]) * 255;
        S[k * 4] = s; S[k * 4 + 1] = t; S[k * 4 + 2] = Math.abs(t - L); S[k * 4 + 3] = h;
      }
      if (i % 6 === 5) yield;
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); geo.setAttribute('aMask', new THREE.BufferAttribute(M, 4, true)); geo.setAttribute('aSt', new THREE.BufferAttribute(S, 4));
    geo.setIndex(this.gridIndex(ns, nt)); geo.boundingSphere = new THREE.Sphere(V(), 700); ch.geos.push(geo);
    this.nearMat ||= groundMaterial(this, false);
    const mesh = new THREE.Mesh(geo, this.nearMat); mesh.matrixAutoUpdate = false; if (!W.noGround) ch.group.add(mesh);
    ch.grid = { H, T, ny, ds, s0, ns, nt }; yield;
    if (W.water !== undefined) { const wm = this.waterChunk(ch, H, T, ny, ns, nt, ds, org); if (wm) ch.group.add(wm); yield; }
    // scenery
    const lists = {}, self = this, rng = new Rng(this.seed ^ Math.imul(ch.c + 5000, 0x9e3779b1));
    const api = {
      rng, ch, s0, s1: s0 + CL, planet: this, L: s => this.Lat(s), H: s => this.Hat(s), h: (s, t) => this.sampleGrid(ch, s, t), inRide: s => s > 0 && s < this.ride,
      n: (s, t) => { const e = 1.5; return [-(self.sampleGrid(ch, s + e, t) - self.sampleGrid(ch, s - e, t)) / (2 * e), 1, -(self.sampleGrid(ch, s, t + e) - self.sampleGrid(ch, s, t - e)) / (2 * e)]; },
      put(type, s, t, p = {}) {
        const y = p.y !== undefined ? p.y : self.sampleGrid(ch, s, t) + (p.lift || 0); self.pos(s, t, y, o).sub(org);
        const ax = self.axes(s, t); _m.makeBasis(ax.f, ax.up, ax.r); _q.setFromRotationMatrix(_m);
        if (p.lean) { const n = api.n(s, t), l = Math.hypot(...n), k = p.lean; _q2.setFromUnitVectors(_a.set(0, 1, 0), _b.set(n[0] / l * k, 1 - k + n[1] / l * k, n[2] / l * k).normalize()); _q.multiply(_q2); }
        if (p.yaw) { _q2.setFromAxisAngle(_a.set(0, 1, 0), p.yaw); _q.multiply(_q2); }
        if (p.rx) { _q2.setFromAxisAngle(_a.set(1, 0, 0), p.rx); _q.multiply(_q2); } if (p.rz) { _q2.setFromAxisAngle(_a.set(0, 0, 1), p.rz); _q.multiply(_q2); }
        const df = self.models[type], key = df && df.far && Math.abs(t - self.Lat(s)) > (df.latLod ?? 62) * (q.lod ?? 1) * Math.max(1, (p.scale ?? 1) * .8) ? (df.twin || type) + '~' : type;
        const c = p.tint || [1, 1, 1]; (lists[key] ||= []).push(o.x, o.y, o.z, p.scale ?? 1, _q.x, _q.y, _q.z, _q.w, c[0], c[1], c[2], p.glow ?? 1, p.sy ?? 1, p.phase ?? rng.next() * 6.283, p.far ?? 1e5, p.trans ?? 0);
      },
      // place on the track's own frame: x right, y up, z forward offset
      onLine(type, s, x, y, p = {}) {
        const f = self.lineFrame(s); o.copy(f.p).addScaledVector(f.b, x).addScaledVector(f.u, y).sub(org); _m.makeBasis(f.t, f.u, f.b); _q.setFromRotationMatrix(_m);
        if (p.yaw) { _q2.setFromAxisAngle(_a.set(0, 1, 0), p.yaw); _q.multiply(_q2); }
        const c = p.tint || [1, 1, 1]; (lists[type] ||= []).push(o.x, o.y, o.z, p.scale ?? 1, _q.x, _q.y, _q.z, _q.w, c[0], c[1], c[2], p.glow ?? 1, p.sy ?? 1, p.phase ?? rng.next() * 6.283, p.far ?? 1e5, p.trans ?? 0);
      },
      mesh(m, o = {}) { m.matrixAutoUpdate = false; ch.group.add(m); if (m.geometry && !o.shared) ch.geos.push(m.geometry); if (o.range) ch.items.push({ mesh: m, range: o.range, lodAt: 0, shadowAt: 0 }); }
    };
    if (W.scatter) { let c = 0; for (const _ of W.scatter(api)) { if (++c % (q.slice || 1) === 0) yield; } }
    yield;
    const sets = new Map(); for (const key in lists) { const type = key.replace('~', ''), d = this.models[type]; if (!d) { console.warn('missing model', type); continue; } const k = d.twin || type; if (!sets.has(k)) sets.set(k, []); sets.get(k).push(key); }
    for (const keys of sets.values()) { this.instance(ch, keys, lists); yield; }
    this.group.add(ch.group); ch.ready = true; this.lod(ch, this.lastSp ?? s0);
  }
  gridIndex(ns, nt) {
    const key = ns + ':' + nt; Planet.idx ||= {}; if (Planet.idx[key]) return Planet.idx[key];
    const I = new Uint32Array(ns * nt * 6), ny = nt + 1; let w = 0;
    for (let i = 0; i < ns; i++) for (let j = 0; j < nt; j++) { const A = i * ny + j, B = A + 1, C = A + ny, D = C + 1; if ((i + j) & 1) { I[w++] = A; I[w++] = B; I[w++] = C; I[w++] = B; I[w++] = D; I[w++] = C; } else { I[w++] = A; I[w++] = B; I[w++] = D; I[w++] = A; I[w++] = D; I[w++] = C; } }
    return (Planet.idx[key] = new THREE.BufferAttribute(I, 1));
  }
  sampleGrid(ch, s, t) { // height of the drawn mesh at (s, t), so nothing floats
    const g = ch.grid, f = clamp((s - g.s0) / g.ds + 1, 0, g.ns + 1.999), i = Math.floor(f), w = f - i, ny = g.ny;
    const row = r => { const b = r * ny; let lo = 0, hi = ny - 1; if (t <= g.T[b]) return g.H[b]; if (t >= g.T[b + hi]) return g.H[b + hi]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (g.T[b + m] <= t) lo = m; else hi = m; } const a = (t - g.T[b + lo]) / (g.T[b + hi] - g.T[b + lo]); return lerp(g.H[b + lo], g.H[b + hi], a); };
    return lerp(row(i), row(i + 1), w);
  }
  waterChunk(ch, H, T, ny, ns, nt, ds, org) {
    const W = this.world, lvl = W.water, step = W.waterStep || 1; let any = false; for (let k = 0; k < H.length && !any; k++) any = H[k] < lvl + 0.4; if (!any) return null;
    const P = [], A = [], I = [], id = new Int32Array((ns + 1) * ny).fill(-1), o = V();
    const vert = (i, j) => { const k = i * ny + j; if (id[k] >= 0) return id[k]; const g = (i + 1) * ny + j, s = ch.s0 + i * ds, t = T[g]; this.pos(s, t, lvl, o).sub(org); id[k] = P.length / 3; P.push(o.x, o.y, o.z); A.push(s, t, lvl - H[g], Math.abs(t - this.Lat(s))); return id[k]; };
    for (let i = 0; i < ns; i++) for (let j = 0; j < nt; j++) {
      const g = (i + 1) * ny + j; if (Math.min(H[g], H[g + 1], H[g + ny], H[g + ny + 1]) > lvl + 0.3) continue;
      const a = vert(i, j), b = vert(i, j + 1), c = vert(i + 1, j), d = vert(i + 1, j + 1); I.push(a, b, d, a, d, c);
    }
    if (!I.length) return null;
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); geo.setAttribute('aSt', new THREE.BufferAttribute(new Float32Array(A), 4)); geo.setIndex(I); geo.boundingSphere = new THREE.Sphere(V(), 700); ch.geos.push(geo);
    this.waterMat ||= waterMaterial(this); const m = new THREE.Mesh(geo, this.waterMat); m.matrixAutoUpdate = false; m.renderOrder = 5; m.layers.set(2); return m;
  }
  // The copies of one kind in a chunk, with those of any other kinds that look the same from far away (the men in a crowd, say).
  // Close by, each kind is drawn as itself, and copies far out to the side (~) in their light version; farther along the line all of them are drawn at once
  instance(ch, keys, lists) {
    const lod = this.q.lod ?? 1, defs = keys.map(k => this.models[k.replace('~', '')]), def = defs[0], side = keys.map(k => k.endsWith('~')), mat = this.propMat(def), only = keys.length === 1, ball = g => g.boundingSphere.radius + g.boundingSphere.center.length(), made = new Map();
    const lay = (data, d) => { const n = data.length / 16, reach = d.r || Math.max(ball(d.geo), d.far ? ball(d.far) : 0); let r = 0; for (let k = 0; k < n; k++) r = Math.max(r, Math.hypot(data[k * 16], data[k * 16 + 1], data[k * 16 + 2]) + reach * data[k * 16 + 3] * Math.max(1, data[k * 16 + 12])); return { n, r, buf: new THREE.InstancedInterleavedBuffer(new Float32Array(data), 16, 1) }; };
    const make = (geo, set) => {
      let m = made.get(geo); if (!m) made.set(geo, m = new Map()); if (m.has(set)) return m.get(set);
      const g = new THREE.InstancedBufferGeometry(); for (const a of ['position', 'normal', 'aCol', 'aMat']) g.setAttribute(a, geo.getAttribute(a)); g.setIndex(geo.index); ['iPos', 'iRot', 'iTint', 'iMisc'].forEach((a, i) => g.setAttribute(a, new THREE.InterleavedBufferAttribute(set.buf, 4, i * 4)));
      g.instanceCount = set.n; g.boundingSphere = new THREE.Sphere(V(), set.r); g.free = () => { g.deleteAttribute('position'); g.deleteAttribute('normal'); g.deleteAttribute('aCol'); g.deleteAttribute('aMat'); g.setIndex(null); g.dispose(); }; ch.geos.push({ dispose: () => { if (![...this.keep.values()].includes(g)) g.free(); } }); m.set(set, g); return g;
    };
    const add = (g, m, layer) => { const x = new THREE.Mesh(g, m); x.matrixAutoUpdate = false; if (layer) x.layers.set(layer); if (def.order) x.renderOrder = def.order; ch.group.add(x); const id = g.index?.uuid || g.getAttribute('position').data?.uuid || g.getAttribute('position').uuid; if (!this.keep.has(id)) x.onAfterRender = () => { x.onAfterRender = () => {}; if (!this.keep.has(id)) this.keep.set(id, g); }; return x; };
    const far = lod < 1 ? 1 : 1.5; // at full quality things are given their details, and their shadows, half as far away again, where the change cannot be seen
    const item = (o, d) => ch.items.push({ shadowAt: (lod < .4 && d.shadowNear) || (d.shadowAt ?? 260) * far, range: d.range && d.range * (lod < .4 ? .55 : 1), ...o }), sets = keys.map((k, i) => lay(lists[k], defs[i])), all = only ? sets[0] : lay(keys.flatMap(k => lists[k]), def), lodAt = def.far && !(only && side[0]) ? (def.lodAt ?? 230) * far : 1e9;
    const layer = def.small ? 3 : 0; sets.forEach((set, i) => item({ near: add(make(side[i] ? defs[i].far : defs[i].geo, set), mat, layer), lodAt }, defs[i])); if (lodAt < 1e9) item({ farM: add(make(def.far, all), mat, layer), lodAt }, def);
    if (def.shadow === false) return; const depth = propDepth(true, def, this);
    if (def.cast || def.far && !def.shadowFull && !(def.auto && lod > .6)) item({ sh: add(make(def.cast || def.far, all), depth, 1) }, def); else sets.forEach((set, i) => item({ sh: add(make(side[i] ? defs[i].far : defs[i].geo, set), depth, 1) }, defs[i]));
  }

  propMat(def) { this.mats ||= new Map(); const key = def.kind || (def.double ? 'double' : 'std'); if (!this.mats.has(key)) this.mats.set(key, propMaterial(this.env, { inst: true, planet: this, ...(this.world._models.kinds[key] || def) })); return this.mats.get(key); }
  dispose() {
    this.disposed = true; for (const ch of [...this.chunks.values()]) this.dropChunk(ch); if (this.extras) for (const e of this.extras) { e.geometry?.dispose(); } (this.works || this.raising)?.dispose();
    for (const g of this.keep.values()) g.dispose(); this.keep.clear(); this.farMesh?.geometry.dispose(); // programs are left in the cache: the line comes back this way
    this.group.removeFromParent(); this.far.removeFromParent();
  }
}
