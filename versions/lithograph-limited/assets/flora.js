/* The Lithograph Limited — what grows and stands where: per-plate scatter rules.
   A rule lays a jittered grid over the world (cell metres apart) and keeps a point when the
   ground there suits it: distance from the line, slope, height above water, noise clumps,
   field edges. Custom rules place structured things: hedgerows, farmsteads, city blocks. */
(function (LL) {
  'use strict';
  const { c255, noise2 } = LL;
  const P = LL.protos;
  const W = [255, 255, 255];
  const t3 = (a, b, c) => [a ? c255(a) : W, b ? c255(b) : W, c ? c255(c) : W];
  let seed = 100;
  const CAM_SIDE_MIN = 18;
  const rule = (o) => {
    const r = Object.assign({
      seed: seed++, cell: 8, prob: 1, minD: 9.5, maxD: 1e9, side: 0, slope: 0.3, hw0: 0.9, hw1: 1e9, fld: 0, edge: 1.5,
      mask: null, lod1: 85, lod2: 200, farKeep: 0.55, farScale: 1.25, s0: 0.85, s1: 1.25, sy0: 0.9, sy1: 1.15, yaw: 0,
      sink: 0.12, sinkSlope: 1.6, tints: [[W, W, W]], dyn: null, float: 0,
    }, o);
    // the camera rides a few metres out on the +d side of the line: anything tall stands further back there
    if (r.camClear === undefined) r.camClear = r.p && r.p[0] && r.p[0].top > 4.5 && r.minD < CAM_SIDE_MIN ? CAM_SIDE_MIN - r.minD : 0;
    return r;
  };

  /* Hedgerows and tree lines along the field lattice. opts: {hedge tint list, tree rule, treeEvery, lineProb} */
  function rows(opts) {
    return {
      custom(t, bio, li, mixed, api) {
        const { bake, sp, rr, rnd, TILE } = api;
        const x0 = t.x0, z0 = t.z0;
        // lattice bounds of the tile
        let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
        for (let c = 0; c < 4; c++) {
          const x = x0 + (c & 1) * TILE, z = z0 + (c >> 1) * TILE;
          const a = (2 * x + z) / 160, b = (-x + 2 * z) / 80;
          a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b);
        }
        for (let ib = Math.floor(b0) - 1; ib <= Math.floor(b1) + 1; ib++) {
          const off = 0.5 * (((ib % 2) + 2) % 2);
          for (let ia = Math.floor(a0) - 1; ia <= Math.floor(a1) + 2; ia++) {
            const a = ia - off;
            const ox = 64 * a - 16 * ib, oz = 32 * a + 32 * ib;
            for (let e = 0; e < 2; e++) {
              const ex = e ? -16 : 64, ez = 32, len = e ? 35.78 : 71.55;
              rnd.v = api.hashI(ia * 2 + e, ib, 7711);
              const kind = rr() < opts.lineProb ? 1 : 0;       // 1 = a line of trees instead of a hedge
              const step = kind ? opts.treeStep : 6.2;
              const n = Math.floor(len / step);
              for (let k = 0; k < n; k++) {
                const tt = (k + 0.5) / n;
                const px = ox + ex * tt, pz = oz + ez * tt;
                const lx = px - x0, lz = pz - z0;
                const r1 = rr(), r2 = rr(), r3 = rr();
                if (lx < 0 || lz < 0 || lx >= TILE || lz >= TILE) continue;
                if (!api.pointInfo(lx, lz, px, pz, bio, li, mixed)) continue;
                if (sp.f4 < 0.55 || sp.ad < 11 || sp.hw < 0.8) continue;
                const near = sp.d > 0 && sp.ad < CAM_SIDE_MIN;
                const lod = sp.ad < 85 ? 0 : sp.ad < 200 ? 1 : 2;
                const yaw = api.LAT_YAW + (e ? -Math.PI / 2 : 0);
                if (kind || r1 < opts.treeEvery) {
                  if (near) continue;
                  const tr = opts.tree;
                  const tint = tr.tints[Math.floor(r2 * tr.tints.length)];
                  const sc = tr.s0 + (tr.s1 - tr.s0) * r3;
                  if (!bake.add(tr.p[Math.min(lod, tr.p.length - 1)], lx, sp.y - 0.15, lz, r2 * 6.28, sc, sc * (0.9 + 0.25 * r1), sc, tint[0], tint[1], tint[2])) return;
                } else if (opts.hedge) {
                  if (lod === 2 && (k & 1)) continue;
                  const tint = opts.hedge[Math.floor(r2 * opts.hedge.length)];
                  const sc = 0.9 + 0.3 * r3;
                  if (!bake.add(P.hedge[lod], lx, sp.y - 0.15, lz, yaw, sc, sc, 1.0, tint[0], tint[1], tint[2])) return;
                }
              }
            }
          }
        }
      },
    };
  }

  /* A farmstead: barn, silo and house grouped on the lattice axes. */
  function farm(cell, prob, tints) {
    const sd = seed++;
    return {
      custom(t, bio, li, mixed, api) {
        const { bake, sp, rr, rnd, TILE } = api;
        const gx0 = Math.floor(t.x0 / cell), gx1 = Math.floor((t.x0 + TILE) / cell);
        const gz0 = Math.floor(t.z0 / cell), gz1 = Math.floor((t.z0 + TILE) / cell);
        for (let gz = gz0; gz <= gz1; gz++) {
          for (let gx = gx0; gx <= gx1; gx++) {
            rnd.v = api.hashI(gx, gz, sd);
            const px = (gx + 0.2 + 0.6 * rr()) * cell, pz = (gz + 0.2 + 0.6 * rr()) * cell;
            const lx = px - t.x0, lz = pz - t.z0;
            if (lx < 10 || lz < 10 || lx >= TILE - 10 || lz >= TILE - 10) continue;
            if (rr() > prob) continue;
            if (!api.pointInfo(lx, lz, px, pz, bio, li, mixed)) continue;
            if (sp.ad < 34 || sp.hw < 1.5 || 1 - sp.ny > 0.08) continue;
            const yaw = api.LAT_YAW + Math.floor(rr() * 4) * (Math.PI / 2);
            const c = Math.cos(yaw), s = Math.sin(yaw);
            const tn = tints[Math.floor(rr() * tints.length)];
            const put = (proto, ox, oz, dy, tt) => bake.add(proto, lx + ox * c + oz * s, sp.y, lz - ox * s + oz * c, yaw + dy, 1, 1, 1, tt[0], tt[1], tt[2]);
            put(P.barn[0], 0, 0, 0, tn.barn);
            put(P.silo[0], 8.2, -4, 0, tn.silo);
            if (rr() < 0.6) put(P.silo[0], 8.2, 1.2, 0, tn.silo);
            put(P.cottage[sp.ad < 110 ? 0 : 1], -9.5, 6, Math.PI / 2, tn.house);
          }
        }
      },
    };
  }

  /* City blocks: two buildings per lattice cell, taller toward the "downtown" noise peaks. */
  function city(tints) {
    return {
      custom(t, bio, li, mixed, api) {
        const { bake, sp, rr, rnd, TILE } = api;
        const x0 = t.x0, z0 = t.z0;
        let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
        for (let c = 0; c < 4; c++) {
          const x = x0 + (c & 1) * TILE, z = z0 + (c >> 1) * TILE;
          const a = (2 * x + z) / 160, b = (-x + 2 * z) / 80;
          a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b);
        }
        for (let ib = Math.floor(b0) - 1; ib <= Math.floor(b1) + 1; ib++) {
          const off = 0.5 * (((ib % 2) + 2) % 2);
          for (let ia = Math.floor(a0) - 1; ia <= Math.floor(a1) + 2; ia++) {
            for (let k = 0; k < 2; k++) {
              const a = ia - off + (k ? 0.74 : 0.26), b = ib + 0.5;
              const px = 64 * a - 16 * b, pz = 32 * a + 32 * b;
              const lx = px - x0, lz = pz - z0;
              if (lx < 0 || lz < 0 || lx >= TILE || lz >= TILE) continue;
              rnd.v = api.hashI(ia * 2 + k, ib, 9917);
              const r1 = rr(), r2 = rr(), r3 = rr();
              if (!api.pointInfo(lx, lz, px, pz, bio, li, mixed)) continue;
              if (sp.f4 < 0.6 || sp.ad < 27 || sp.hw < 1.2) continue;
              if (r3 < 0.07) continue;                            // the odd empty lot
              const dn = noise2(px / 430, pz / 430, 66) * 0.5 + 0.5;
              let lvl = dn * 5.2 + r1 * 2.6 - 0.9;
              let idx = lvl < 0 ? 0 : lvl > 6.99 ? 6 : Math.floor(lvl);
              if (r2 < 0.09) idx = 7;                             // works with a chimney
              if (sp.ad < 40 && idx > 3 && idx < 7) idx = 3;      // keep the tallest towers back from the line
              const tn = tints[Math.floor(r2 * tints.length)];
              const lod = sp.ad < 130 ? 0 : 1;
              const yaw = api.LAT_YAW + (r3 < 0.5 ? 0 : Math.PI);
              if (!bake.add(P.towers[idx][lod], lx, sp.y, lz, yaw, 1, 1, 1, tn[0], tn[1], tn[2])) return;
            }
          }
        }
      },
    };
  }

  const F = {};

  // ---------------------------------------------------------------- I. shires
  {
    const oakT = [t3('#4F9A3E', '#6DB24A'), t3('#458F3B', '#62A846'), t3('#5AA443', '#7CBB52'), t3('#3F8A40', '#5BA04A')];
    const hedgeT = [t3('#3F7F3B'), t3('#468A3F'), t3('#3A7739')];
    const oak = rule({ p: P.oak, tints: oakT, s0: 0.8, s1: 1.35 });
    F.shires = [
      rows({ hedge: hedgeT, tree: oak, treeEvery: 0.11, lineProb: 0.0, treeStep: 9 }),
      rule({ p: P.oak, cell: 7.5, prob: 0.9, mask: [170, 201, 0.14, 0.3], fld: 1, tints: oakT, s0: 0.8, s1: 1.4 }),
      rule({ p: P.oak, cell: 34, prob: 0.5, fld: 1, tints: oakT, s0: 1.0, s1: 1.5 }),
      rule({ p: P.poplar, cell: 30, prob: 0.3, fld: 1, tints: [t3('#4C9440', '#69AE4B')], s0: 0.85, s1: 1.2 }),
      rule({ p: P.bush, cell: 11, prob: 0.4, fld: 1, tints: hedgeT.concat([t3('#5AA443', '#7CBB52')]), minD: 7.5 }),
      rule({ p: P.cottage, cell: 62, prob: 0.55, minD: 27, slope: 0.09, hw0: 1.6, lod1: 120, lod2: 1e9, sink: 0, sinkSlope: 0, s0: 1, s1: 1.12, sy0: 1, sy1: 1,
        tints: [t3('#F7ECD2', '#D2503A', '#5A7FA8'), t3('#FFFDF4', '#8A8F9E', '#B5463A'), t3('#EEDDBB', '#B5643A', '#3F6B4F'), t3('#F3E3C8', '#C9553D', '#6B4A35')] }),
      rule({ p: P.church, cell: 330, prob: 0.6, minD: 44, maxD: 190, slope: 0.08, hw0: 2, lod1: 1e9, sink: 0, sinkSlope: 0, s0: 1, s1: 1, sy0: 1, sy1: 1, farKeep: 1,
        tints: [t3('#EFE4CC', '#7F8494', '#5A4636')] }),
      rule({ p: P.windmill, cell: 250, prob: 0.6, minD: 36, maxD: 150, slope: 0.1, hw0: 2, lod1: 1e9, sink: 0, sinkSlope: 0, s0: 1, s1: 1, sy0: 1, sy1: 1, dyn: 'sails', yaw: 2, yawOff: 2.2,
        tints: [t3('#FBF5E6', '#B5463A', '#5A4636'), t3('#F3E8D2', '#5E6B8A', '#5A4636')] }),
      rule({ p: P.sheep, cell: 6.5, prob: 0.55, fld: 3, crop: [0, 0.36], mask: [55, 202, 0.2, 0.4], minD: 13, lod1: 70, lod2: 150, s0: 0.9, s1: 1.2, sink: 0, sinkSlope: 0 }),
      rule({ p: P.haystack, cell: 12, prob: 0.3, fld: 3, crop: [0.7, 1], tints: [t3('#E2B84A'), t3('#D9AC42')], sink: 0, lod2: 170 }),
    ];
  }

  // ---------------------------------------------------------------- II. high pass
  {
    const pineT = [t3('#2F6D52', '#3F8563'), t3('#2A6249', '#3A7C5C'), t3('#357558', '#478E69'), t3('#27583F', '#356F52')];
    const rockT = [t3('#8E97AB'), t3('#9AA2B4'), t3('#808AA0')];
    F.pass = [
      rule({ p: P.pine, cell: 5.4, prob: 0.92, mask: [150, 211, -0.2, 0.2], slope: 0.52, h0: -200, h1: 60, tints: pineT, s0: 0.85, s1: 1.6, sy0: 0.9, sy1: 1.3, farKeep: 0.6, farScale: 1.5 }),
      rule({ p: P.pine, cell: 13, prob: 0.5, slope: 0.6, h0: 55, h1: 82, tints: pineT, s0: 0.6, s1: 0.95 }),
      rule({ p: P.crag, cell: 24, prob: 0.55, slope: 0.8, tints: rockT, s0: 1.0, s1: 2.4, sink: 0.4, minD: 12 }),
      rule({ p: P.rock, cell: 13, prob: 0.45, slope: 0.8, tints: rockT, s0: 0.6, s1: 1.6, sink: 0.25, minD: 7 }),
      rule({ p: P.bush, cell: 14, prob: 0.3, tints: [t3('#4F8F5A', '#69A866')], minD: 7.5 }),
      rule({ p: P.chalet, cell: 72, prob: 0.55, minD: 30, slope: 0.15, hw0: 2, h0: -200, h1: 34, lod1: 1e9, sink: 0, sinkSlope: 0, s0: 1, s1: 1.1, sy0: 1, sy1: 1, farKeep: 1,
        tints: [t3('#7A4F38', '#5E4034'), t3('#8A5A3C', '#4F5A6B'), t3('#6E4632', '#7A3F34')] }),
    ];
  }

  // ---------------------------------------------------------------- III. salt coast
  {
    const cyT = [t3('#2E6B4A', '#3F7F58'), t3('#285F42', '#37744F')];
    const upT = [t3('#3E7F4F', '#5A9A5E'), t3('#37744A', '#4F8E57')];
    const olT = [t3('#8FA05A', '#A9B86A'), t3('#7F9455', '#9AAE62')];
    F.coast = [
      rule({ p: P.poplar, cell: 15, prob: 0.5, side: -1, minD: 12, tints: cyT, s0: 0.8, s1: 1.25, sy0: 0.95, sy1: 1.3 }),
      rule({ p: P.umbrella, cell: 19, prob: 0.55, side: -1, minD: 13, tints: upT, s0: 0.85, s1: 1.3 }),
      rule({ p: P.bush, cell: 8.5, prob: 0.55, side: -1, mask: [90, 221, -0.1, 0.25], tints: olT, s0: 0.9, s1: 1.7, minD: 7.5 }),
      rule({ p: P.palm, cell: 13, prob: 0.6, side: 1, hw0: 1.3, hw1: 3.6, minD: 9.5, tints: [t3('#4F9A4A', '#6DB24F'), t3('#458F45', '#5FA64B')], s0: 0.85, s1: 1.25, lod1: 110 }),
      rule({ p: P.casa, cell: 12.5, prob: 0.85, side: -1, mask: [125, 222, 0.22, 0.4], minD: 30, slope: 0.24, lod1: 130, lod2: 1e9, sink: 0, sinkSlope: 0.6, s0: 1, s1: 1.15, sy0: 1, sy1: 1, farKeep: 1, yaw: 1,
        tints: [t3('#FFFDF5', '#DA6A3C', '#3F78B8'), t3('#FBF3E2', '#C9583A', '#2F8F8A'), t3('#FFF8EA', '#E07A44', '#3F78B8'), t3('#F6EAD6', '#D2603A', '#B5463A')] }),
      rule({ p: P.lighthouse, cell: 460, prob: 0.8, side: 1, hw0: 1.6, hw1: 40, minD: 24, slope: 0.5, lod1: 1e9, sink: 0, sinkSlope: 0, s0: 1, s1: 1.1, sy0: 1, sy1: 1, farKeep: 1,
        tints: [t3('#FFFDF5', '#D8402B')] }),
      rule({ p: P.sailboat, cell: 64, prob: 0.6, side: 1, hw0: -1e9, hw1: -2.2, minD: 55, slope: 2, float: 0.02, sink: 0, sinkSlope: 0, s0: 0.95, s1: 1.3, sy0: 1, sy1: 1, lod1: 1e9, farKeep: 1,
        tints: [t3('#B5463A', '#E8523A'), t3('#2F6FA8', '#F0B63A'), t3('#F4EFE2', '#2F8F8A'), t3('#3A4A6B', '#FFFDF4')] }),
      rule({ p: P.rock, cell: 16, prob: 0.4, hw0: 0.2, hw1: 3, slope: 0.9, tints: [t3('#E6D9BE'), t3('#D9CBAE')], s0: 0.7, s1: 1.8, sink: 0.3, minD: 8 }),
    ];
  }

  // ---------------------------------------------------------------- IV. patchwork plain
  {
    const popT = [t3('#6F9A3F', '#8FB24A'), t3('#648F3C', '#84A848')];
    const poplar = rule({ p: P.poplar, tints: popT, s0: 0.9, s1: 1.3 });
    F.plain = [
      rows({ hedge: null, tree: poplar, treeEvery: 0.0, lineProb: 0.2, treeStep: 8.5 }),
      farm(170, 0.6, [
        { barn: t3('#B5372A', '#6E5A54', '#F6EEDC'), silo: t3('#D9D4C8', '#8F8A84'), house: t3('#FBF3E2', '#6E5A54', '#B5372A') },
        { barn: t3('#9A3A2C', '#4F5560', '#F6EEDC'), silo: t3('#C9CED4', '#7A828C'), house: t3('#F3E8D2', '#4F5560', '#3F6B4F') },
      ]),
      rule({ p: P.windpump, cell: 190, prob: 0.6, minD: 20, maxD: 120, slope: 0.08, lod1: 150, sink: 0, sinkSlope: 0, s0: 1, s1: 1, sy0: 1, sy1: 1, dyn: 'pump', yaw: 2, yawOff: 1.9 }),
      rule({ p: P.haystack, cell: 11, prob: 0.3, fld: 3, crop: [0, 0.36], tints: [t3('#E9BE45'), t3('#DDB040')], sink: 0, lod2: 170 }),
      rule({ p: P.oak, cell: 60, prob: 0.4, fld: 0, tints: [t3('#6F9A3F', '#8FB24A')], s0: 1.0, s1: 1.5, minD: 12 }),
      rule({ p: P.bush, cell: 12, prob: 0.3, fld: 1, tints: [t3('#7F9A3F', '#9AB24A')], minD: 7.5 }),
    ];
  }

  // ---------------------------------------------------------------- V. red mesa
  {
    const cacT = [t3('#3F6E55'), t3('#487A58'), t3('#3A654F')];
    const redT = [t3('#C4543C'), t3('#B34A38'), t3('#D0603F')];
    F.mesa = [
      rule({ p: P.cactus, cell: 13, prob: 0.6, slope: 0.12, h0: -50, h1: 7, tints: cacT, s0: 0.75, s1: 1.45, sink: 0.05, minD: 9 }),
      rule({ p: P.bush, cell: 7.5, prob: 0.5, slope: 0.2, h0: -50, h1: 9, mask: [70, 231, -0.2, 0.3], tints: [t3('#8F7A4A', '#A99058'), t3('#7A8A55', '#93A262'), t3('#A0704A', '#B5855A')], s0: 0.5, s1: 1.0, minD: 6.5 }),
      rule({ p: P.rock, cell: 11, prob: 0.5, slope: 0.9, tints: redT, s0: 0.6, s1: 2.0, sink: 0.25, minD: 7 }),
      rule({ p: P.crag, cell: 30, prob: 0.5, slope: 0.9, tints: redT, s0: 1.0, s1: 2.2, sink: 0.4, minD: 12 }),
      rule({ p: P.deadTree, cell: 38, prob: 0.5, slope: 0.15, h0: -50, h1: 8, s0: 0.8, s1: 1.3 }),
      rule({ p: P.watertower, cell: 420, prob: 0.8, minD: 13, maxD: 24, slope: 0.1, lod1: 1e9, sink: 0, sinkSlope: 0, s0: 1, s1: 1, sy0: 1, sy1: 1, farKeep: 1, tints: [t3('#8A5A44', '#6A4234')] }),
    ];
  }

  // ---------------------------------------------------------------- VI. electric city
  F.city = [
    city([t3('#4E4686', '#3A3468'), t3('#5A4A8E', '#3F376E'), t3('#463F7C', '#322D5E'), t3('#6A4F8A', '#473A6E'), t3('#55508A', '#3A3668')]),
    rule({ p: P.oak, cell: 9, prob: 0.7, fld: 1, tints: [t3('#3F7F6A', '#4F9478'), t3('#387460', '#478A70')], s0: 0.8, s1: 1.3, minD: 11 }),
    rule({ p: P.bush, cell: 12, prob: 0.4, fld: 1, tints: [t3('#3F7F6A', '#4F9478')], minD: 7.5 }),
  ];

  // ---------------------------------------------------------------- VII. northern night
  {
    const firT = [t3('#27485A', '#F2F6FF'), t3('#22404F', '#E6EEFF'), t3('#2D5163', '#FFFFFF')];
    F.night = [
      rule({ p: P.pine, cell: 5.6, prob: 0.9, mask: [150, 241, -0.05, 0.3], slope: 0.4, tints: firT, s0: 0.85, s1: 1.55, sy0: 0.95, sy1: 1.3, hw0: 0.7, farScale: 1.45 }),
      rule({ p: P.pine, cell: 24, prob: 0.5, tints: firT, s0: 0.9, s1: 1.4, hw0: 0.7 }),
      rule({ p: P.cabin, cell: 78, prob: 0.6, minD: 26, maxD: 220, slope: 0.12, hw0: 1.2, lod1: 1e9, sink: 0, sinkSlope: 0, s0: 1, s1: 1.15, sy0: 1, sy1: 1, farKeep: 1,
        tints: [t3('#8A3A34', '#EEF3FF', '#F6EEDC'), t3('#6B4A3A', '#EEF3FF', '#B5463A'), t3('#3F5A7A', '#E6EEFF', '#F6EEDC')] }),
      rule({ p: P.rock, cell: 17, prob: 0.4, slope: 0.9, tints: [t3('#5A6690'), t3('#6A76A0')], s0: 0.7, s1: 1.8, sink: 0.3, minD: 7, hw0: 0.3 }),
    ];
  }

  // ---------------------------------------------------------------- VIII. copper lakes
  {
    const mapleT = [t3('#D9542B', '#EE7A32'), t3('#C8462A', '#E0672E'), t3('#E98A2C', '#F6B53A'), t3('#B83F2C', '#D95A30'), t3('#F0B03A', '#F8CF55')];
    const birchT = [t3('#F0B63A', '#F8D25A'), t3('#E8A232', '#F5C048')];
    const sprT = [t3('#2F5A4A', '#3F7058'), t3('#294F42', '#37654F')];
    F.lakes = [
      rule({ p: P.oak, cell: 6.6, prob: 0.85, mask: [130, 251, -0.25, 0.15], hw0: 0.7, tints: mapleT, s0: 0.75, s1: 1.35 }),
      rule({ p: P.birch, cell: 7.5, prob: 0.6, mask: [95, 252, -0.1, 0.3], hw0: 0.6, tints: birchT, s0: 0.85, s1: 1.4 }),
      rule({ p: P.pine, cell: 11, prob: 0.55, hw0: 0.6, tints: sprT, s0: 0.9, s1: 1.5 }),
      rule({ p: P.bush, cell: 6.5, prob: 0.55, hw0: 0.15, hw1: 1.3, tints: [t3('#B58A3A', '#D0A548'), t3('#A0703A', '#BB8A48')], s0: 0.5, s1: 1.0, minD: 7 }),
      rule({ p: P.cabin, cell: 84, prob: 0.6, minD: 24, hw0: 1.0, hw1: 5, slope: 0.12, lod1: 1e9, sink: 0, sinkSlope: 0, s0: 1, s1: 1.15, sy0: 1, sy1: 1, farKeep: 1,
        tints: [t3('#8F2F2A', '#3F3A40', '#F6EEDC'), t3('#7A2A28', '#4A444A', '#F6EEDC')] }),
      rule({ p: P.rowboat, cell: 58, prob: 0.5, hw0: -1e9, hw1: -1.0, minD: 20, slope: 2, float: 0.02, sink: 0, sinkSlope: 0, lod1: 160, tints: [t3('#8F2F2A'), t3('#2F5A7A'), t3('#E9E2D0')] }),
      rule({ p: P.rock, cell: 20, prob: 0.4, slope: 0.9, hw0: 0.1, tints: [t3('#8F8478'), t3('#A0958A')], s0: 0.6, s1: 1.6, sink: 0.3, minD: 7 }),
    ];
  }

  LL.flora = F;
})(window.LL);
