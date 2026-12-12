/* The Lithograph Limited — scenery tiles.
   The world is a grid of 64 m tiles. Each tile holds a small terrain mesh, a water mesh and
   one baked mesh of every tree, rock and building standing on it. Ground height is defined
   relative to the nearest point of the railway, so the line always sits naturally in the land:
   level formation beside the rails, relief growing with distance, channels where bridges go.
   Tiles are built a few per frame ahead of the train and recycled behind it. */
(function (LL) {
  'use strict';
  const { smooth, lerp, sat, noise2, hashI } = LL;
  const T = LL.track, defs = LL.biomes.defs, G = LL.gfx;
  const DS = T.DS, MASK = T.MASK;

  const TILE = 64, N = 24, NV = N + 1, CELL = TILE / N, NB = NV + 2;
  const TSTRIDE = 28, WSTRIDE = 24;
  const MAX_TILES = 420;

  // ---------------------------------------------------------------- scratch (reused for every build)
  const gY = new Float32Array(NB * NB);       // absolute height
  const gH = new Float32Array(NB * NB);       // height relative to rail level
  const gHW = new Float32Array(NB * NB);      // height above local water level
  const gD = new Float32Array(NB * NB);       // signed distance from the line (+ = right)
  const gFi = new Float64Array(NB * NB);      // nearest track sample (fractional index)
  const gWL = new Float32Array(NB * NB);      // absolute water level
  const gA = new Uint8Array(NB * NB), gB = new Uint8Array(NB * NB);
  const gW = new Float32Array(NB * NB);       // biome mix (weight of gB)
  const gNY = new Float32Array(NB * NB);      // normal.y
  const gF4 = new Float32Array(NB * NB);      // field / block mask
  const tbuf = new ArrayBuffer(NV * NV * TSTRIDE);
  const tf32 = new Float32Array(tbuf), ti8 = new Int8Array(tbuf), tu8 = new Uint8Array(tbuf);
  const wbuf = new ArrayBuffer(N * N * 4 * WSTRIDE);
  const wf32 = new Float32Array(wbuf), wu8 = new Uint8Array(wbuf);
  const bake = new LL.Bake(52000, 150000);

  const cand = new Int32Array(2048);
  let nc = 0;
  const nr = { fi: 0, d: 0 };
  const bm = { a: 0, b: 0, w: 0 };
  const ctx = { x: 0, z: 0, s: 0, d: 0, ad: 0, nL: 0, nR: 0, nM: 0, flat: 0, h: 0, hw: 0, slope: 0 };
  const pA = { A: [0, 0, 0], B: [0, 0, 0], C: [0, 0, 0], f1: 0, f2: 0, f3: 0, f4: 0 };
  const pB = { A: [0, 0, 0], B: [0, 0, 0], C: [0, 0, 0], f1: 0, f2: 0, f3: 0, f4: 0 };

  const ix = (j) => (j < T.tail ? T.tail : j > T.head - 1 ? T.head - 1 : j) & MASK;

  // ---------------------------------------------------------------- nearest point on the line
  function gather(cx, cz, spread) {
    const tail = T.tail, head = T.head, X = T.x, Z = T.z;
    let bd = Infinity;
    for (let i = tail; i < head; i += 2) {
      const a = i & MASK, dx = X[a] - cx, dz = Z[a] - cz, d2 = dx * dx + dz * dz;
      if (d2 < bd) bd = d2;
    }
    const dc = Math.sqrt(bd);
    const rad = dc + spread * 2 + 4, r2 = rad * rad;
    const stride = dc > 190 ? 4 : dc > 100 ? 2 : 1;
    nc = 0;
    for (let i = tail; i < head && nc < 2048; i += stride) {
      const a = i & MASK, dx = X[a] - cx, dz = Z[a] - cz;
      if (dx * dx + dz * dz <= r2) cand[nc++] = i;
    }
    return dc;
  }
  function nearest(x, z, o) {
    const X = T.x, Z = T.z;
    let bd = Infinity, bi = cand[0];
    for (let k = 0; k < nc; k++) {
      const i = cand[k], a = i & MASK, dx = x - X[a], dz = z - Z[a], d2 = dx * dx + dz * dz;
      if (d2 < bd) { bd = d2; bi = i; }
    }
    let best = Infinity, bf = bi, sd = 0;
    const lo = bi > T.tail ? bi - 1 : bi, hi = bi + 1 < T.head ? bi : bi - 1;
    for (let i = lo; i <= hi; i++) {
      const a = i & MASK, b = (i + 1) & MASK;
      const ax = X[a], az = Z[a], ex = X[b] - ax, ez = Z[b] - az;
      let t = ((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const dx = x - (ax + ex * t), dz = z - (az + ez * t), d2 = dx * dx + dz * dz;
      if (d2 < best) { best = d2; bf = i + t; sd = dx * ez - dz * ex; }
    }
    o.fi = bf;
    o.d = sd < 0 ? -Math.sqrt(best) : Math.sqrt(best);
    return o;
  }

  function biomeMix(a, b, f, o) {
    let A = T.bA[a], B = T.bB[a], w0 = T.bW[a], w1 = T.bW[b];
    const A2 = T.bA[b], B2 = T.bB[b];
    if (A === B) {
      if (A2 !== B2) { w0 = A === B2 ? 1 : 0; A = A2; B = B2; }
      else if (A2 !== A) { B = A2; w0 = 0; w1 = 1; }
      else { w0 = 0; w1 = 0; }
    } else if (A2 === B2) {
      w1 = A2 === B ? 1 : 0;
    }
    o.a = A; o.b = B; o.w = w0 + (w1 - w0) * f;
  }

  /* Evaluate the land at world (x, z). Fills ctx (and bm) and returns the absolute height.
     out, when given, receives {y, h, hw, wl, d, fi}. */
  const ev = { y: 0, h: 0, hw: 0, wl: 0, d: 0, fi: 0 };
  function evalAt(x, z) {
    nearest(x, z, nr);
    const i = Math.floor(nr.fi), f = nr.fi - i, a = ix(i), b = ix(i + 1);
    const y0 = lerp(T.y[a], T.y[b], f);
    ctx.x = x; ctx.z = z; ctx.s = nr.fi * DS; ctx.d = nr.d; ctx.ad = nr.d < 0 ? -nr.d : nr.d;
    ctx.nL = lerp(T.nL[a], T.nL[b], f); ctx.nR = lerp(T.nR[a], T.nR[b], f); ctx.nM = lerp(T.nM[a], T.nM[b], f);
    ctx.flat = lerp(T.flat[a], T.flat[b], f);
    biomeMix(a, b, f, bm);
    let h = defs[bm.a].shape(ctx);
    if (bm.w > 0.999) h = defs[bm.b].shape(ctx);
    else if (bm.w > 0.001) h = lerp(h, defs[bm.b].shape(ctx), bm.w);
    let gc = 0;
    const gf = T.gapF[a] >= 0 ? T.gapF[a] : T.gapF[b];
    if (gf >= 0) {
      const ft = T.featById(gf);
      if (ft) {
        const g = T.gapAt(ft, ctx.s, ctx.d);
        if (g > 0) h = lerp(h, -ft.depth - 1.5 * noise2(x / 23, z / 23, 7), g);
        gc = T.gapAt(ft, ctx.s, 0);
      }
    }
    const bed = Math.max(smooth(3.4, 10.5, ctx.ad), gc);
    h = -0.62 + (h + 0.62) * bed;
    const wl = lerp(T.wl[a], T.wl[b], f);
    ev.y = y0 + h; ev.h = h; ev.wl = wl; ev.hw = y0 + h - wl; ev.d = nr.d; ev.fi = nr.fi;
    return ev.y;
  }
  // height query for trackside builders (uses its own candidate gathering)
  function heightAt(x, z) {
    gather(x, z, 0);
    return evalAt(x, z);
  }

  // ---------------------------------------------------------------- the field lattice (matches the terrain shader)
  const lat = { ia: 0, ib: 0, fa: 0, fb: 0, edge: 0 };
  function lattice(x, z, o) {
    let a = (2 * x + z) / 160;
    const b = (-x + 2 * z) / 80;
    const row = Math.floor(b);
    a += 0.5 * (((row % 2) + 2) % 2);
    const ia = Math.floor(a);
    o.ia = ia; o.ib = row; o.fa = a - ia; o.fb = b - row;
    o.edge = Math.min(Math.min(o.fa, 1 - o.fa) * 71.55, Math.min(o.fb, 1 - o.fb) * 35.78);
    return o;
  }
  function cropAt(ia, ib, ch) {
    const c = G.crop;
    return c.data[((((ib % 64) + 64) % 64) * 32 + (((ia % 32) + 32) % 32)) * 4 + ch] / 255;
  }
  const LAT_YAW = Math.atan2(64, 32);

  // ---------------------------------------------------------------- tiles
  const tiles = new Map();
  const pool = [];
  let queue = [];
  let sharedGridIbo = null, sharedQuadIbo = null;
  const tkey = (tx, tz) => (tx + 1048576) * 2097152 + (tz + 1048576);

  function initShared() {
    const gl = G.gl;
    const gi = new Uint16Array(N * N * 6);
    let q = 0;
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const a = j * NV + i, b = a + 1, c = a + NV, d = c + 1;
        gi[q++] = a; gi[q++] = c; gi[q++] = b; gi[q++] = b; gi[q++] = c; gi[q++] = d;
      }
    }
    sharedGridIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sharedGridIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, gi, gl.STATIC_DRAW);
    const qi = new Uint16Array(N * N * 6);
    for (let k = 0; k < N * N; k++) {
      const v = k * 4;
      qi[k * 6] = v; qi[k * 6 + 1] = v + 2; qi[k * 6 + 2] = v + 1; qi[k * 6 + 3] = v + 1; qi[k * 6 + 4] = v + 2; qi[k * 6 + 5] = v + 3;
    }
    sharedQuadIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sharedQuadIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, qi, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);
  }

  function newTile() {
    const gl = G.gl;
    const t = { tx: 0, tz: 0, x0: 0, z0: 0, ymin: 0, ymax: 0, pmax: 0, nP: 0, nW: 0, pattern: 0, dyn: [], near: 0 };
    t.vaoT = gl.createVertexArray();
    gl.bindVertexArray(t.vaoT);
    t.vboT = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, t.vboT);
    gl.bufferData(gl.ARRAY_BUFFER, tbuf.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, TSTRIDE, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.BYTE, true, TSTRIDE, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, TSTRIDE, 16);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, TSTRIDE, 20);
    gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 4, gl.UNSIGNED_BYTE, true, TSTRIDE, 24);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sharedGridIbo);

    t.vaoP = gl.createVertexArray();
    gl.bindVertexArray(t.vaoP);
    t.vboP = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, t.vboP);
    G.propAttribs();
    t.iboP = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, t.iboP);

    t.vaoW = gl.createVertexArray();
    gl.bindVertexArray(t.vaoW);
    t.vboW = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, t.vboW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, WSTRIDE, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, WSTRIDE, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, WSTRIDE, 16);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, WSTRIDE, 20);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sharedQuadIbo);
    gl.bindVertexArray(null);
    return t;
  }

  // bilinear sample of a scratch grid at tile-local (lx, lz)
  function bil(arr, lx, lz) {
    const fx = lx / CELL, fz = lz / CELL;
    let i = Math.floor(fx), j = Math.floor(fz);
    if (i < 0) i = 0; else if (i > N - 1) i = N - 1;
    if (j < 0) j = 0; else if (j > N - 1) j = N - 1;
    const u = fx - i, v = fz - j;
    const k = (j + 1) * NB + (i + 1);
    const a = arr[k], b = arr[k + 1], c = arr[k + NB], d = arr[k + NB + 1];
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }

  function buildTile(tx, tz) {
    const gl = G.gl;
    const x0 = tx * TILE, z0 = tz * TILE;
    const cx = x0 + TILE / 2, cz = z0 + TILE / 2;

    // make sure the line is generated far enough that this tile's nearest point is final
    let dc = gather(cx, cz, 48);
    for (let guard = 0; guard < 200; guard++) {
      const hz = T.z[(T.head - 1) & MASK];
      if (hz - (z0 + TILE) >= dc + 120) break;
      T.ensure((T.head + 60) * DS);
      dc = gather(cx, cz, 48);
    }

    // ---- pass 1: heights and line-relative data on the bordered grid
    let ymin = 1e9, ymax = -1e9, anyWater = false, pattern = 0;
    let pairA = -1, pairB = -1;
    for (let j = 0; j < NB; j++) {
      const z = z0 + (j - 1) * CELL;
      for (let i = 0; i < NB; i++) {
        const x = x0 + (i - 1) * CELL, k = j * NB + i;
        const y = evalAt(x, z);
        gY[k] = y; gH[k] = ev.h; gHW[k] = ev.hw; gD[k] = ev.d; gFi[k] = ev.fi; gWL[k] = ev.wl;
        gA[k] = bm.a; gB[k] = bm.b; gW[k] = bm.w;
        if (bm.a !== bm.b && pairA < 0) { pairA = bm.a; pairB = bm.b; }
        if (y < ymin) ymin = y;
        if (y > ymax) ymax = y;
        if (ev.hw < 0.3) anyWater = true;
      }
    }
    if (pairA < 0) { pairA = pairB = gA[(NB * NB) >> 1]; }
    // canonical weights against the tile's biome pair
    for (let k = 0; k < NB * NB; k++) {
      if (gA[k] === pairA && gB[k] === pairB) continue;
      const dom = gW[k] > 0.5 ? gB[k] : gA[k];
      gW[k] = dom === pairB && pairB !== pairA ? 1 : 0;
    }
    const bioA = defs[pairA], bioB = defs[pairB];
    pattern = Math.max(bioA.pattern, bioB.pattern);

    // ---- pass 2: normals, paint, terrain vertices
    for (let j = 0; j < NV; j++) {
      const z = z0 + j * CELL;
      for (let i = 0; i < NV; i++) {
        const x = x0 + i * CELL, k = (j + 1) * NB + (i + 1);
        let nx = gY[k - 1] - gY[k + 1], nz = gY[k - NB] - gY[k + NB], ny = 2 * CELL;
        const l = 1 / Math.hypot(nx, ny, nz);
        nx *= l; ny *= l; nz *= l;
        gNY[k] = ny;
        const fi = gFi[k], si = Math.floor(fi), sf = fi - si, sa = ix(si), sb = ix(si + 1);
        ctx.x = x; ctx.z = z; ctx.s = fi * DS; ctx.d = gD[k]; ctx.ad = Math.abs(gD[k]);
        ctx.nL = lerp(T.nL[sa], T.nL[sb], sf); ctx.nR = lerp(T.nR[sa], T.nR[sb], sf); ctx.nM = lerp(T.nM[sa], T.nM[sb], sf);
        ctx.flat = lerp(T.flat[sa], T.flat[sb], sf);
        ctx.h = gH[k]; ctx.hw = gHW[k]; ctx.slope = 1 - ny;
        let w = gW[k];
        if (w > 0.001 && w < 0.999) w = smooth(0.32, 0.68, w + 0.34 * noise2(x / 74, z / 74, 901));
        let P = pA;
        if (w <= 0.001) bioA.paint(ctx, pA);
        else if (w >= 0.999) { bioB.paint(ctx, pB); P = pB; }
        else {
          bioA.paint(ctx, pA); bioB.paint(ctx, pB);
          for (let c = 0; c < 3; c++) {
            pA.A[c] += (pB.A[c] - pA.A[c]) * w; pA.B[c] += (pB.B[c] - pA.B[c]) * w; pA.C[c] += (pB.C[c] - pA.C[c]) * w;
          }
          pA.f1 += (pB.f1 - pA.f1) * w; pA.f2 += (pB.f2 - pA.f2) * w; pA.f3 += (pB.f3 - pA.f3) * w; pA.f4 += (pB.f4 - pA.f4) * w;
        }
        gF4[k] = P.f4;
        const v = j * NV + i, o = v * 7, ob = v * TSTRIDE;
        tf32[o] = i * CELL; tf32[o + 1] = gY[k]; tf32[o + 2] = j * CELL;
        ti8[ob + 12] = nx * 127; ti8[ob + 13] = ny * 127; ti8[ob + 14] = nz * 127; ti8[ob + 15] = sat(P.f1) * 127;
        tu8[ob + 16] = P.A[0] * 255; tu8[ob + 17] = P.A[1] * 255; tu8[ob + 18] = P.A[2] * 255; tu8[ob + 19] = sat(P.f2) * 255;
        tu8[ob + 20] = P.B[0] * 255; tu8[ob + 21] = P.B[1] * 255; tu8[ob + 22] = P.B[2] * 255; tu8[ob + 23] = sat(P.f3) * 255;
        tu8[ob + 24] = P.C[0] * 255; tu8[ob + 25] = P.C[1] * 255; tu8[ob + 26] = P.C[2] * 255; tu8[ob + 27] = sat(P.f4) * 255;
      }
    }

    const t = pool.pop() || newTile();
    t.tx = tx; t.tz = tz; t.x0 = x0; t.z0 = z0; t.ymin = ymin; t.ymax = ymax; t.pattern = pattern;
    t.dyn.length = 0;
    t.near = dc;
    gl.bindBuffer(gl.ARRAY_BUFFER, t.vboT);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, tu8);

    // ---- water
    let nw = 0;
    if (anyWater) {
      const envA = bioA.env, envB = bioB.env;
      for (let j = 0; j < N; j++) {
        for (let i = 0; i < N; i++) {
          const k = (j + 1) * NB + (i + 1);
          if (gHW[k] > 0.3 && gHW[k + 1] > 0.3 && gHW[k + NB] > 0.3 && gHW[k + NB + 1] > 0.3) continue;
          for (let c = 0; c < 4; c++) {
            const kk = k + (c & 1) + (c >> 1) * NB;
            const o = nw * 6, ob = nw * WSTRIDE, w = gW[kk];
            wf32[o] = (i + (c & 1)) * CELL; wf32[o + 1] = gWL[kk]; wf32[o + 2] = (j + (c >> 1)) * CELL;
            wf32[o + 3] = -gHW[kk];
            for (let q = 0; q < 3; q++) {
              wu8[ob + 16 + q] = lerp(envA.waterDeep[q], envB.waterDeep[q], w) * 255;
              wu8[ob + 20 + q] = lerp(envA.waterShal[q], envB.waterShal[q], w) * 255;
            }
            wu8[ob + 19] = 255;
            wu8[ob + 23] = lerp(envA.cloud[3], envB.cloud[3], w) * 255;
            nw++;
          }
        }
      }
      if (nw > 0) {
        gl.bindBuffer(gl.ARRAY_BUFFER, t.vboW);
        gl.bufferData(gl.ARRAY_BUFFER, wu8.subarray(0, nw * WSTRIDE), gl.STATIC_DRAW);
      }
    }
    t.nW = (nw / 4) * 6;

    // ---- scenery
    bake.reset();
    if (LL.flora) scatter(t, bioA, bioB, pairA !== pairB);
    t.nP = bake.ni;
    t.pmax = Math.max(ymax, bake.ymax);
    if (bake.ni > 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, t.vboP);
      gl.bufferData(gl.ARRAY_BUFFER, bake.u8.subarray(0, bake.nv * 20), gl.STATIC_DRAW);
      gl.bindVertexArray(t.vaoP);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, t.iboP);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, bake.idx.subarray(0, bake.ni), gl.STATIC_DRAW);
      gl.bindVertexArray(null);
    }
    stats.built++;
    return t;
  }

  // ---------------------------------------------------------------- scatter
  const sp = { x: 0, z: 0, y: 0, d: 0, ad: 0, hw: 0, ny: 0, f4: 0, w: 0, bio: null, s: 0, r: null, lod: 0, th: 0 };
  const rnd = { v: 0 };
  // tiny per-point random stream
  function rr() {
    let a = (rnd.v = (rnd.v + 0x6d2b79f5) | 0);
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function scatter(t, bioA, bioB, mixed) {
    const lists = mixed ? [bioA, bioB] : [bioA];
    for (let li = 0; li < lists.length; li++) {
      const bio = lists[li];
      const rules = LL.flora[bio.key];
      if (!rules) continue;
      for (let ri = 0; ri < rules.length; ri++) {
        const R = rules[ri];
        if (R.custom) { R.custom(t, bio, li, mixed, api); continue; }
        if (R.maxNear !== undefined && t.near > R.maxNear + 46) continue;
        const cs = R.cell;
        const gx0 = Math.floor(t.x0 / cs), gx1 = Math.floor((t.x0 + TILE) / cs);
        const gz0 = Math.floor(t.z0 / cs), gz1 = Math.floor((t.z0 + TILE) / cs);
        for (let gz = gz0; gz <= gz1; gz++) {
          for (let gx = gx0; gx <= gx1; gx++) {
            rnd.v = hashI(gx, gz, R.seed);
            const px = (gx + rr()) * cs, pz = (gz + rr()) * cs;
            const lx = px - t.x0, lz = pz - t.z0;
            if (lx < 0 || lz < 0 || lx >= TILE || lz >= TILE) continue;
            if (rr() > R.prob) continue;
            if (!pointInfo(lx, lz, px, pz, bio, li, mixed)) continue;
            if (sp.ad < R.minD || sp.ad > R.maxD) continue;
            if (R.camClear && sp.d > 0 && sp.ad < R.minD + R.camClear) continue;
            if (R.side && sp.d * R.side < 0) continue;
            if (1 - sp.ny > R.slope) continue;
            if (sp.hw < R.hw0 || sp.hw > R.hw1) continue;
            if (R.fld === 1 && sp.f4 > 0.45) continue;
            if (R.fld >= 2) {
              if (sp.f4 < 0.55) continue;
              lattice(px, pz, lat);
              if (R.fld === 2 && lat.edge > R.edge) continue;
              if (R.fld === 3 && lat.edge < 5) continue;
              if (R.crop) { const cr = cropAt(lat.ia, lat.ib, 0); if (cr < R.crop[0] || cr >= R.crop[1]) continue; }
            }
            if (R.mask) {
              const m = smooth(R.mask[2], R.mask[3], noise2(px / R.mask[0], pz / R.mask[0], R.mask[1]));
              if (rr() > m) continue;
            }
            if (R.h1 !== undefined && (sp.h < R.h0 || sp.h > R.h1)) continue;
            // thin out the far field
            const lod = sp.ad < R.lod1 ? 0 : sp.ad < R.lod2 ? 1 : 2;
            if (lod === 2 && rr() > R.farKeep) continue;
            const proto = R.p[Math.min(lod, R.p.length - 1)];
            if (!proto) continue;
            let sc = lerp(R.s0, R.s1, rr());
            if (lod === 2) sc *= R.farScale;
            const sy = sc * lerp(R.sy0, R.sy1, rr());
            const yaw = R.yaw === 1 ? LAT_YAW + (rr() < 0.5 ? 0 : Math.PI / 2) : R.yaw === 2 ? sp.th + (R.yawOff || 0) : rr() * 6.2832;
            const tint = R.tints[Math.floor(rr() * R.tints.length)];
            const y = sp.y - R.sink * sc - (1 - sp.ny) * R.sinkSlope * sc;
            if (!bake.add(proto, lx, R.float ? sp.y - sp.hw + R.float : y, lz, yaw, sc, sy, sc, tint[0], tint[1], tint[2])) return;
            if (R.dyn && lod < 2) t.dyn.push({ kind: R.dyn, x: px, y: y, z: pz, yaw, s: sc, ph: rr() * 6.28 });
          }
        }
      }
    }
  }
  // gather terrain facts at a scatter point; false if the point belongs to the other biome of a transition
  function pointInfo(lx, lz, px, pz, bio, li, mixed) {
    if (mixed) {
      let w = bil(gW, lx, lz);
      w = smooth(0.32, 0.68, w + 0.34 * noise2(px / 74, pz / 74, 901));
      if ((rr() < w ? 1 : 0) !== li) return false;
    }
    sp.x = px; sp.z = pz;
    sp.y = bil(gY, lx, lz); sp.d = bil(gD, lx, lz); sp.ad = Math.abs(sp.d);
    sp.hw = bil(gHW, lx, lz); sp.ny = bil(gNY, lx, lz); sp.f4 = bil(gF4, lx, lz); sp.h = bil(gH, lx, lz);
    const fi = bil(gFi, lx, lz);
    sp.s = fi * DS;
    sp.th = T.th[ix(Math.round(fi))];
    return true;
  }
  const api = { bake, pointInfo, sp, rr, rnd, lattice, lat, cropAt, LAT_YAW, TILE, bil, hashI };

  // ---------------------------------------------------------------- streaming
  const stats = { built: 0, tiles: 0, queued: 0 };
  let frameNo = 0;

  /* (camX, camZ) camera position; (fx, fz) unit view direction on the ground; far: radius;
     cosHalf: cosine of the wedge half angle; maxMs / maxN: time and count budget for building. */
  function update(camX, camZ, fx, fz, far, cosHalf, maxMs, maxN) {
    frameNo++;
    if ((frameNo & 3) === 1 || maxN > 8) {
      const R = far + 46;
      const tx0 = Math.floor((camX - R) / TILE), tx1 = Math.floor((camX + R) / TILE);
      const tz0 = Math.floor((camZ - R) / TILE), tz1 = Math.floor((camZ + R) / TILE);
      queue.length = 0;
      for (let tz = tz0; tz <= tz1; tz++) {
        for (let tx = tx0; tx <= tx1; tx++) {
          const dx = (tx + 0.5) * TILE - camX, dz = (tz + 0.5) * TILE - camZ;
          const dist = Math.hypot(dx, dz);
          if (dist > R) continue;
          let want = dist < 150;
          if (!want) want = (dx * fx + dz * fz) / dist > cosHalf;
          if (want && !tiles.has(tkey(tx, tz))) queue.push({ tx, tz, pr: dist - 60 * ((dx * fx + dz * fz) / dist) });
        }
      }
      queue.sort((a, b) => b.pr - a.pr);
      // retire tiles that have fallen well outside the view wedge
      const cosLoose = Math.cos(Math.min(Math.PI, Math.acos(cosHalf) + 0.32));
      for (const [k, t] of tiles) {
        const dx = t.x0 + TILE / 2 - camX, dz = t.z0 + TILE / 2 - camZ;
        const dist = Math.hypot(dx, dz);
        if (dist < 230) continue;
        if (dist > far + 150 || (dx * fx + dz * fz) / dist < cosLoose) { tiles.delete(k); pool.push(t); }
      }
    }
    let n = 0;
    const t0 = performance.now();
    while (queue.length && n < maxN && tiles.size < MAX_TILES) {
      const q = queue.pop();
      const k = tkey(q.tx, q.tz);
      if (tiles.has(k)) continue;
      tiles.set(k, buildTile(q.tx, q.tz));
      n++;
      if (performance.now() - t0 > maxMs) break;
    }
    stats.tiles = tiles.size; stats.queued = queue.length;
    return n;
  }

  // ---------------------------------------------------------------- drawing
  const tmpM = LL.m4.create();
  function drawTerrain(planes, ox, oz) {
    const gl = G.gl, p = G.prog.terrain;
    gl.useProgram(p.p);
    let n = 0, lastPat = -1;
    for (const t of tiles.values()) {
      const x = t.x0 - ox, z = t.z0 - oz;
      if (!LL.boxVisible(planes, x, t.ymin, z, x + TILE, t.ymax, z + TILE)) continue;
      if (t.pattern !== lastPat) { gl.uniform1i(p.u.uPattern, t.pattern); lastPat = t.pattern; }
      gl.uniform3f(p.u.uOrigin, x, 0, z);
      gl.bindVertexArray(t.vaoT);
      gl.drawElements(gl.TRIANGLES, N * N * 6, gl.UNSIGNED_SHORT, 0);
      n++;
    }
    G.stats.draws += n; G.stats.tris += n * N * N * 2;
  }
  function drawProps(prog, planes, ox, oz, maxNear) {
    const gl = G.gl;
    let n = 0;
    for (const t of tiles.values()) {
      if (!t.nP) continue;
      if (maxNear !== undefined && t.near > maxNear) continue;
      const x = t.x0 - ox, z = t.z0 - oz;
      if (!LL.boxVisible(planes, x - 8, t.ymin - 2, z - 8, x + TILE + 8, t.pmax + 2, z + TILE + 8)) continue;
      LL.m4.translation(tmpM, x, 0, z);
      gl.uniformMatrix4fv(prog.u.uModel, false, tmpM);
      gl.bindVertexArray(t.vaoP);
      gl.drawElements(gl.TRIANGLES, t.nP, gl.UNSIGNED_SHORT, 0);
      n++;
      G.stats.tris += t.nP / 3;
    }
    G.stats.draws += n;
  }
  function drawWater(planes, ox, oz) {
    const gl = G.gl, p = G.prog.water;
    gl.useProgram(p.p);
    let n = 0;
    for (const t of tiles.values()) {
      if (!t.nW) continue;
      const x = t.x0 - ox, z = t.z0 - oz;
      if (!LL.boxVisible(planes, x, t.ymin, z, x + TILE, t.ymax + 1, z + TILE)) continue;
      gl.uniform3f(p.u.uOrigin, x, 0, z);
      gl.bindVertexArray(t.vaoW);
      gl.drawElements(gl.TRIANGLES, t.nW, gl.UNSIGNED_SHORT, 0);
      n++;
      G.stats.tris += t.nW / 3;
    }
    G.stats.draws += n;
  }

  function reset() {
    for (const t of tiles.values()) pool.push(t);
    tiles.clear();
    queue.length = 0;
  }

  LL.terrain = {
    TILE, init: initShared, update, drawTerrain, drawProps, drawWater, heightAt, evalAt, gather, ev, ctx, lattice, cropAt,
    tiles, stats, reset, LAT_YAW,
    get biomeMixOut() { return bm; },
  };
})(window.LL);
