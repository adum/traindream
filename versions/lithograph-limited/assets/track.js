/* The Lithograph Limited — the route: an endless sequence of plates (biomes), the features
   scheduled inside them (bridges, stations) and the track centre line itself.
   The line is generated sample by sample (every DS metres) into ring buffers, so memory
   stays fixed however far the train runs. Heading stays within ±60° of north, which keeps
   the line monotonic in +Z: scenery tiles never have to worry about track doubling back. */
(function (LL) {
  'use strict';
  const { rng, noise1, smoother, smootherD, clamp, lerp, smooth } = LL;
  const defs = LL.biomes.defs;

  const DS = 4;            // sample spacing, metres
  const CAP = 2048;        // ring capacity (≈ 8 km of line)
  const MASK = CAP - 1;
  const TW = 130;          // half width of a biome transition, metres
  const Y_FLAT = 24;       // rail level used by the "level" (watery) biomes

  const T = {
    DS, CAP, MASK, TW,
    head: 0, tail: 0,
    x: new Float64Array(CAP), z: new Float64Array(CAP),
    y: new Float32Array(CAP), th: new Float32Array(CAP), k: new Float32Array(CAP),
    wl: new Float32Array(CAP),
    bA: new Uint8Array(CAP), bB: new Uint8Array(CAP), bW: new Float32Array(CAP),
    nL: new Float32Array(CAP), nR: new Float32Array(CAP), nM: new Float32Array(CAP),
    flat: new Float32Array(CAP), gapF: new Int32Array(CAP),
  };

  let R = null, seed = 1;
  let segs = [];
  let feats = [], featBase = 0, featNext = 0;
  let hs = null;

  // ------------------------------------------------------------------ plates and features
  function addSeg() {
    const prev = segs[segs.length - 1];
    const n = prev ? prev.n + 1 : 1;
    const bi = (n - 1) % defs.length;
    const b = defs[bi];
    const s0 = prev ? prev.s1 : 0;
    const len = prev ? lerp(b.len[0], b.len[1], R()) : 1500;
    const seg = { n, bi, s0, s1: s0 + len };
    segs.push(seg);
    if (!prev) {
      // The opening minute is composed by hand: a river bridge, then a village halt.
      addFeat('river', bi, 640, 26);
      addFeat('station', bi, 1060, 46);
      return;
    }
    const list = [];
    for (const type in b.feats) {
      const [lo, hi] = b.feats[type];
      const cnt = lo + Math.floor(R() * (hi - lo + 1));
      for (let i = 0; i < cnt; i++) list.push(type);
    }
    const placed = [];
    for (const type of list) {
      const half = type === 'station' ? 46 : type === 'gorge' ? lerp(60, 92, R()) : type === 'inlet' ? lerp(42, 60, R())
        : type === 'gulch' ? lerp(30, 48, R()) : type === 'narrows' ? lerp(30, 44, R()) : lerp(22, 34, R());
      for (let tries = 0; tries < 12; tries++) {
        const mid = lerp(seg.s0 + 300 + half, seg.s1 - 300 - half, R());
        let ok = true;
        for (const p of placed) if (Math.abs(mid - p.mid) < half + p.half + 200) ok = false;
        if (ok) { placed.push({ type, mid, half }); break; }
      }
    }
    placed.sort((a, c) => a.mid - c.mid);
    for (const p of placed) addFeat(p.type, bi, p.mid, p.half);
  }

  function addFeat(type, bi, mid, half) {
    const b = defs[bi];
    const f = { id: featNext++, type, bi, mid, half, seed: R() * 100, kind: b.bridge, col: b.bridgeCol };
    if (type === 'station') {
      f.s0 = mid - half; f.s1 = mid + half; f.reach = half + 110;
      f.gap = false;
    } else {
      f.gap = true;
      f.vee = type === 'gorge' ? 1 : 0;
      f.depth = type === 'gorge' ? lerp(30, 44, R()) : type === 'gulch' ? lerp(13, 19, R()) : b.drop + (type === 'inlet' ? 4.5 : 3.2);
      f.meander = type === 'gorge' ? 30 : type === 'inlet' ? 22 : 42;
      f.s0 = mid - half * 1.25 - 5; f.s1 = mid + half * 1.25 + 5;   // bridge deck extent
      f.reach = half * 1.3 + 120;
    }
    feats.push(f);
    return f;
  }

  const featById = (id) => feats[id - featBase];

  // channel profile of a gap feature at arc length s and signed lateral distance d: 0 (bank) … 1 (floor)
  function gapAt(f, s, d) {
    const ad = d < 0 ? -d : d;
    const m = f.meander * noise1(d / 95 + f.seed, 5) * smooth(8, 90, ad);
    const t = Math.abs(s + m - f.mid) / f.half;
    return f.vee ? 1 - smooth(0.08, 1.18, t) : 1 - smooth(0.5, 1.2, t);
  }

  function segAt(s) {
    for (let i = segs.length - 1; i >= 0; i--) if (s >= segs[i].s0) return segs[i];
    return segs[0];
  }
  function segIndexAt(s) {
    for (let i = segs.length - 1; i >= 0; i--) if (s >= segs[i].s0) return i;
    return 0;
  }

  // biome mix at arc length s: o.a, o.b (indices) and o.w (weight of b)
  function biomeAt(s, o) {
    const i = segIndexAt(s);
    const g = segs[i];
    if (i > 0 && s < g.s0 + TW) {
      o.a = segs[i - 1].bi; o.b = g.bi; o.w = smooth(-TW, TW, s - g.s0);
    } else if (s > g.s1 - TW && i + 1 < segs.length) {
      o.a = g.bi; o.b = segs[i + 1].bi; o.w = smooth(-TW, TW, s - g.s1);
    } else {
      o.a = o.b = g.bi; o.w = 0;
    }
    return o;
  }

  // ------------------------------------------------------------------ heading: straights joined by eased curves
  function nextTurn(sFrom) {
    const cur = defs[segAt(sFrom).bi].curvy;
    const straight = lerp(300, 30, cur) * (0.35 + R() * 1.3);
    let d = (R() < 0.5 ? -1 : 1) * lerp(0.22, 0.8, R()) * lerp(0.7, 1.15, cur);
    const base = hs.base;
    if (R() < 0.45 * Math.abs(base)) d = -Math.sign(base) * Math.abs(d);
    if (Math.abs(base + d) > 1.02) d = -d;
    if (Math.abs(base + d) > 1.02) d = clamp(base + d, -1.02, 1.02) - base;
    const rmin = lerp(430, 265, cur);
    const L = Math.max(150, 1.875 * Math.abs(d) * rmin) * (1 + R() * 0.45);
    hs = { s0: sFrom + straight, L, d, base };
  }
  function headingAt(s) {
    while (s > hs.s0 + hs.L) {
      hs.base += hs.d;
      nextTurn(hs.s0 + hs.L);
    }
    const t = (s - hs.s0) / hs.L;
    return t <= 0 ? hs.base : hs.base + hs.d * smoother(t);
  }
  const curvAt = (s) => (hs.d * smootherD((s - hs.s0) / hs.L)) / hs.L;

  // ------------------------------------------------------------------ sample generation
  const bm = { a: 0, b: 0, w: 0 };
  function gen() {
    const i = T.head, s = i * DS, a = i & MASK;
    while (segs[segs.length - 1].s1 < s + TW + 700) addSeg();
    if (i === 0) {
      T.x[a] = 0; T.z[a] = 0;
    } else {
      const p = (i - 1) & MASK;
      const thm = headingAt(s - DS * 0.5);
      T.x[a] = T.x[p] + Math.sin(thm) * DS;
      T.z[a] = T.z[p] + Math.cos(thm) * DS;
    }
    T.th[a] = headingAt(s);
    T.k[a] = curvAt(s);
    biomeAt(s, bm);
    T.bA[a] = bm.a; T.bB[a] = bm.b; T.bW[a] = bm.w;
    const A = defs[bm.a], B = defs[bm.b];
    const lvl = lerp(A.level, B.level, bm.w);
    const yRaw = Y_FLAT + 7 * noise1(s / 1300, seed + 1) + 2 * noise1(s / 470, seed + 2);
    T.y[a] = lerp(yRaw, Y_FLAT, lvl);
    T.wl[a] = T.y[a] - lerp(A.drop, B.drop, bm.w);
    T.nL[a] = noise1(s / 430, seed + 3);
    T.nR[a] = noise1(s / 430 + 71.3, seed + 4);
    T.nM[a] = noise1(s / 700, seed + 5);
    let flat = 0, gf = -1;
    for (let j = 0; j < feats.length; j++) {
      const f = feats[j];
      const ds = Math.abs(s - f.mid);
      if (ds > f.reach) continue;
      if (f.gap) gf = f.id;
      else flat = Math.max(flat, 1 - smooth(f.half + 18, f.reach, ds));
    }
    T.flat[a] = flat;
    T.gapF[a] = gf;
    T.head++;
  }

  function ensure(sMax) {
    const need = Math.ceil(sMax / DS) + 3;
    while (T.head < need) gen();
  }

  // forget everything behind sMin
  function trim(sMin) {
    const t = Math.floor(sMin / DS) - 2;
    if (t > T.tail) T.tail = Math.min(t, T.head - 8);
    while (segs.length > 2 && segs[1].s1 < sMin - TW) segs.shift();
    while (feats.length && feats[0].mid + feats[0].reach + 300 < sMin) { feats.shift(); featBase++; }
  }

  // ------------------------------------------------------------------ queries
  const ix = (j) => (j < T.tail ? T.tail : j > T.head - 1 ? T.head - 1 : j) & MASK;

  // position and frame at arc length s
  function pos(s, o) {
    const fi = s / DS;
    const i = Math.floor(fi);
    const f = fi - i;
    const a = ix(i), b = ix(i + 1);
    const tha = T.th[a], thb = T.th[b];
    const f2 = f * f, f3 = f2 * f;
    const h00 = 2 * f3 - 3 * f2 + 1, h10 = f3 - 2 * f2 + f, h01 = -2 * f3 + 3 * f2, h11 = f3 - f2;
    o.x = h00 * T.x[a] + h10 * Math.sin(tha) * DS + h01 * T.x[b] + h11 * Math.sin(thb) * DS;
    o.z = h00 * T.z[a] + h10 * Math.cos(tha) * DS + h01 * T.z[b] + h11 * Math.cos(thb) * DS;
    const y0 = T.y[ix(i - 1)], y1 = T.y[a], y2 = T.y[b], y3 = T.y[ix(i + 2)];
    const c1 = -y0 + y2, c2 = 2 * y0 - 5 * y1 + 4 * y2 - y3, c3 = -y0 + 3 * y1 - 3 * y2 + y3;
    o.y = 0.5 * (2 * y1 + c1 * f + c2 * f2 + c3 * f3);
    o.slope = (0.5 * (c1 + 2 * c2 * f + 3 * c3 * f2)) / DS;
    o.th = tha + (thb - tha) * f;
    o.k = T.k[a] + (T.k[b] - T.k[a]) * f;
    o.cant = clamp(o.k * 26, -0.085, 0.085);
    return o;
  }

  // index of the sample nearest to (x, z); scans the live window with the given stride
  function nearestIndex(x, z, stride) {
    let best = T.tail, bd = Infinity;
    for (let i = T.tail; i < T.head; i += stride) {
      const a = i & MASK;
      const dx = T.x[a] - x, dz = T.z[a] - z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bd) { bd = d2; best = i; }
    }
    return best;
  }

  function init(seed_) {
    seed = seed_ | 0;
    R = rng(seed * 7919 + 13);
    segs = []; feats = []; featBase = 0; featNext = 0;
    T.head = 0; T.tail = 0;
    hs = { s0: 250, L: 420, d: -0.46, base: 0.2 };
    addSeg();
  }

  Object.assign(T, {
    init, ensure, trim, pos, biomeAt, segAt, gapAt, featById, nearestIndex,
    featuresIn(s0, s1, out) {
      out.length = 0;
      for (let j = 0; j < feats.length; j++) if (feats[j].s1 > s0 && feats[j].s0 < s1) out.push(feats[j]);
      return out;
    },
  });
  // live views (Object.assign would have copied the arrays as they were at load time)
  Object.defineProperty(T, 'feats', { get: () => feats });
  Object.defineProperty(T, 'segs', { get: () => segs });
  LL.track = T;
})(window.LL);
