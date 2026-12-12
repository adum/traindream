(function () {
  'use strict';

  var HL = (window.HL = window.HL || {});
  var M = HL.math;

  var WATER_Y = 6.0;
  var BIOME_LEN = 330.0;
  var BIOME_BLEND = 84.0;
  var CHUNK_LEN = 48.0;

  var BIOMES = [
    {
      id: 0,
      name: 'Emerald Gorge',
      skyZenith: [0.16, 0.42, 0.74],
      skyHorizon: [0.64, 0.83, 0.88],
      skyGlow: [1.0, 0.91, 0.70],
      sunDir: [0.54, 0.56, -0.63],
      sunColor: [1.05, 0.96, 0.82],
      hemiSky: [0.44, 0.62, 0.78],
      hemiGround: [0.20, 0.27, 0.18],
      fogColor: [0.62, 0.80, 0.85],
      fogDensity: 0.0023,
      waterShallow: [0.15, 0.64, 0.60],
      waterDeep: [0.06, 0.30, 0.42],
      groundLow: [0.22, 0.46, 0.23],
      groundHigh: [0.34, 0.53, 0.26],
      rockColor: [0.44, 0.46, 0.48],
      cliffAccent: [0.56, 0.57, 0.55],
      starVis: 0.0,
      nightGlow: 0.18
    },
    {
      id: 1,
      name: 'Red-Rock Badlands',
      skyZenith: [0.15, 0.45, 0.76],
      skyHorizon: [0.92, 0.72, 0.52],
      skyGlow: [1.0, 0.80, 0.48],
      sunDir: [-0.58, 0.62, -0.53],
      sunColor: [1.10, 0.89, 0.68],
      hemiSky: [0.56, 0.58, 0.68],
      hemiGround: [0.42, 0.23, 0.14],
      fogColor: [0.89, 0.69, 0.50],
      fogDensity: 0.0022,
      waterShallow: [0.18, 0.58, 0.50],
      waterDeep: [0.09, 0.32, 0.34],
      groundLow: [0.76, 0.43, 0.25],
      groundHigh: [0.68, 0.33, 0.20],
      rockColor: [0.62, 0.27, 0.17],
      cliffAccent: [0.86, 0.58, 0.34],
      starVis: 0.0,
      nightGlow: 0.15
    },
    {
      id: 2,
      name: 'Lighthouse Fjord',
      skyZenith: [0.12, 0.40, 0.78],
      skyHorizon: [0.66, 0.86, 0.95],
      skyGlow: [1.0, 0.94, 0.78],
      sunDir: [0.62, 0.50, -0.60],
      sunColor: [1.06, 0.98, 0.88],
      hemiSky: [0.45, 0.68, 0.86],
      hemiGround: [0.16, 0.28, 0.32],
      fogColor: [0.65, 0.84, 0.93],
      fogDensity: 0.0020,
      waterShallow: [0.12, 0.63, 0.74],
      waterDeep: [0.04, 0.24, 0.48],
      groundLow: [0.27, 0.50, 0.27],
      groundHigh: [0.38, 0.56, 0.32],
      rockColor: [0.35, 0.39, 0.44],
      cliffAccent: [0.52, 0.55, 0.58],
      starVis: 0.0,
      nightGlow: 0.28
    },
    {
      id: 3,
      name: 'Golden Autumn Valley',
      skyZenith: [0.24, 0.38, 0.68],
      skyHorizon: [0.96, 0.73, 0.48],
      skyGlow: [1.0, 0.76, 0.40],
      sunDir: [-0.66, 0.34, -0.67],
      sunColor: [1.12, 0.80, 0.50],
      hemiSky: [0.58, 0.52, 0.62],
      hemiGround: [0.38, 0.26, 0.14],
      fogColor: [0.93, 0.71, 0.48],
      fogDensity: 0.0024,
      waterShallow: [0.24, 0.52, 0.54],
      waterDeep: [0.11, 0.26, 0.38],
      groundLow: [0.58, 0.50, 0.20],
      groundHigh: [0.72, 0.48, 0.18],
      rockColor: [0.48, 0.43, 0.39],
      cliffAccent: [0.64, 0.55, 0.44],
      starVis: 0.08,
      nightGlow: 0.46
    },
    {
      id: 4,
      name: 'Starlit Alpine Pass',
      skyZenith: [0.06, 0.12, 0.28],
      skyHorizon: [0.36, 0.44, 0.64],
      skyGlow: [0.88, 0.52, 0.46],
      sunDir: [0.52, 0.25, -0.82],
      sunColor: [0.72, 0.68, 0.86],
      hemiSky: [0.28, 0.38, 0.58],
      hemiGround: [0.16, 0.20, 0.28],
      fogColor: [0.32, 0.40, 0.58],
      fogDensity: 0.0023,
      waterShallow: [0.14, 0.36, 0.52],
      waterDeep: [0.05, 0.14, 0.28],
      groundLow: [0.76, 0.82, 0.90],
      groundHigh: [0.90, 0.94, 0.99],
      rockColor: [0.27, 0.31, 0.39],
      cliffAccent: [0.45, 0.51, 0.60],
      starVis: 1.0,
      nightGlow: 1.0
    }
  ];

  // Normalize sun directions once
  for (var bi = 0; bi < BIOMES.length; bi++) {
    var sd = BIOMES[bi].sunDir;
    var sl = Math.hypot(sd[0], sd[1], sd[2]) || 1;
    sd[0] /= sl; sd[1] /= sl; sd[2] /= sl;
  }

  // Analytic track heading, curvature, and vertical profile
  function trackHeading(s) {
    return (
      0.35 * Math.sin(0.0104 * s - 0.32) +
      0.21 * Math.sin(0.0231 * s + 0.85) +
      0.085 * Math.sin(0.0463 * s + 2.1)
    );
  }

  function trackCurvature(s) {
    return (
      0.35 * 0.0104 * Math.cos(0.0104 * s - 0.32) +
      0.21 * 0.0231 * Math.cos(0.0231 * s + 0.85) +
      0.085 * 0.0463 * Math.cos(0.0463 * s + 2.1)
    );
  }

  function trackElevation(s) {
    // Smooth scenic railway grade between ~11.8m and ~19.8m (always above WATER_Y = 6.0)
    // Gentle crown over opening viaduct around s = 76
    var openingArch = 1.6 * Math.exp(-((s - 76) * (s - 76)) / (2 * 52 * 52));
    return (
      14.8 +
      2.9 * Math.sin(0.0063 * s + 0.35) +
      1.5 * Math.sin(0.0151 * s + 1.9) +
      openingArch
    );
  }

  function trackSlope(s) {
    var ds = s - 76;
    var dArch = 1.6 * (-ds / (52 * 52)) * Math.exp(-(ds * ds) / (2 * 52 * 52));
    return (
      2.9 * 0.0063 * Math.cos(0.0063 * s + 0.35) +
      1.5 * 0.0151 * Math.cos(0.0151 * s + 1.9) +
      dArch
    );
  }

  // Sliding Float64 arc-length integration cache (1-meter knot spacing)
  var KNOT_WINDOW = 1600;
  var baseKnot = -240;
  var knotX = new Float64Array(KNOT_WINDOW);
  var knotZ = new Float64Array(KNOT_WINDOW);

  function stepDerivativeXZ(s, out) {
    var th = trackHeading(s);
    var dy = trackSlope(s);
    var horiz = Math.sqrt(Math.max(0.2, 1.0 - dy * dy));
    out[0] = Math.sin(th) * horiz;
    out[1] = -Math.cos(th) * horiz;
  }

  var _dTmp = [0, 0];
  function integrateStep(s0, x0, z0, dir, outXZ) {
    // 2-point Gauss-Legendre / midpoint RK2 over 1m interval is accurate to O(h^3) < 1e-7m
    var mid = s0 + 0.5 * dir;
    stepDerivativeXZ(mid, _dTmp);
    outXZ[0] = x0 + dir * _dTmp[0];
    outXZ[1] = z0 + dir * _dTmp[1];
  }

  (function initKnots() {
    // Anchor s = 0 at (0, 0)
    var zeroIdx = -baseKnot;
    knotX[zeroIdx] = 0.0;
    knotZ[zeroIdx] = 0.0;
    var tmp = [0, 0];
    for (var i = zeroIdx + 1; i < KNOT_WINDOW; i++) {
      var sPrev = baseKnot + i - 1;
      integrateStep(sPrev, knotX[i - 1], knotZ[i - 1], 1, tmp);
      knotX[i] = tmp[0];
      knotZ[i] = tmp[1];
    }
    for (var j = zeroIdx - 1; j >= 0; j--) {
      var sNext = baseKnot + j + 1;
      integrateStep(sNext, knotX[j + 1], knotZ[j + 1], -1, tmp);
      knotX[j] = tmp[0];
      knotZ[j] = tmp[1];
    }
  })();

  // Advance sliding window as train moves forward while keeping memory strictly bounded
  function ensureSplineWindow(centerS) {
    var desiredBase = Math.floor(centerS) - 320;
    if (desiredBase <= baseKnot + 64) return;
    var shift = desiredBase - baseKnot;
    if (shift >= KNOT_WINDOW - 2) {
      // Incremental catch-up if huge jump
      var curEndS = baseKnot + KNOT_WINDOW - 1;
      var curX = knotX[KNOT_WINDOW - 1];
      var curZ = knotZ[KNOT_WINDOW - 1];
      var tmp = [0, 0];
      while (curEndS < desiredBase) {
        integrateStep(curEndS, curX, curZ, 1, tmp);
        curX = tmp[0];
        curZ = tmp[1];
        curEndS++;
      }
      baseKnot = desiredBase;
      knotX[0] = curX;
      knotZ[0] = curZ;
      for (var k = 1; k < KNOT_WINDOW; k++) {
        integrateStep(baseKnot + k - 1, knotX[k - 1], knotZ[k - 1], 1, tmp);
        knotX[k] = tmp[0];
        knotZ[k] = tmp[1];
      }
      return;
    }

    knotX.copyWithin(0, shift);
    knotZ.copyWithin(0, shift);
    var prevEndIdx = KNOT_WINDOW - shift - 1;
    var oldBase = baseKnot;
    baseKnot = desiredBase;
    var stepOut = [0, 0];
    for (var m = prevEndIdx + 1; m < KNOT_WINDOW; m++) {
      var sFrom = baseKnot + m - 1;
      integrateStep(sFrom, knotX[m - 1], knotZ[m - 1], 1, stepOut);
      knotX[m] = stepOut[0];
      knotZ[m] = stepOut[1];
    }
    void oldBase;
  }

  // Evaluate C1 cubic Hermite position + banked Frenet frame at any arc-length s
  var _d0 = [0, 0];
  var _d1 = [0, 0];
  function sampleTrack(s, out) {
    var k = Math.floor(s);
    var idx = k - baseKnot;
    if (idx < 0) idx = 0;
    if (idx > KNOT_WINDOW - 2) idx = KNOT_WINDOW - 2;
    var s0 = baseKnot + idx;
    var t = M.clamp(s - s0, 0, 1);

    var x0 = knotX[idx], z0 = knotZ[idx];
    var x1 = knotX[idx + 1], z1 = knotZ[idx + 1];
    stepDerivativeXZ(s0, _d0);
    stepDerivativeXZ(s0 + 1, _d1);

    var t2 = t * t;
    var t3 = t2 * t;
    var h00 = 2 * t3 - 3 * t2 + 1;
    var h10 = t3 - 2 * t2 + t;
    var h01 = -2 * t3 + 3 * t2;
    var h11 = t3 - t2;

    var px = h00 * x0 + h10 * _d0[0] + h01 * x1 + h11 * _d1[0];
    var pz = h00 * z0 + h10 * _d0[1] + h01 * z1 + h11 * _d1[1];
    var py = trackElevation(s);

    var th = trackHeading(s);
    var dy = trackSlope(s);
    var horiz = Math.sqrt(Math.max(0.2, 1.0 - dy * dy));
    var tx = Math.sin(th) * horiz;
    var ty = dy;
    var tz = -Math.cos(th) * horiz;
    var tLen = Math.hypot(tx, ty, tz) || 1;
    tx /= tLen; ty /= tLen; tz /= tLen;

    // Unbanked horizontal right vector = normalize(T x WorldUp)
    var rx0 = -tz;
    var rz0 = tx;
    var rLen = Math.hypot(rx0, rz0) || 1;
    rx0 /= rLen; rz0 /= rLen;

    // Unbanked up = R0 x T
    var ux0 = rz0 * ty;
    var uy0 = rz0 * tx - rx0 * tz;
    var uz0 = -rx0 * ty;

    // Superelevation banking into curves
    var curv = trackCurvature(s);
    var bank = M.clamp(-curv * 8.5, -0.095, 0.095);
    var cb = Math.cos(bank);
    var sb = Math.sin(bank);

    var rx = rx0 * cb + ux0 * sb;
    var ry = uy0 * sb;
    var rz = rz0 * cb + uz0 * sb;

    var ux = ux0 * cb - rx0 * sb;
    var uy = uy0 * cb;
    var uz = uz0 * cb - rz0 * sb;

    out.s = s;
    out.x = px;
    out.y = py;
    out.z = pz;
    out.tx = tx; out.ty = ty; out.tz = tz;
    out.rx = rx; out.ry = ry; out.rz = rz;
    out.ux = ux; out.uy = uy; out.uz = uz;
    out.heading = th;
    out.curvature = curv;
    out.bank = bank;
    return out;
  }

  function createTrackSample() {
    return {
      s: 0, x: 0, y: 0, z: 0,
      tx: 0, ty: 0, tz: -1,
      rx: 1, ry: 0, rz: 0,
      ux: 0, uy: 1, uz: 0,
      heading: 0, curvature: 0, bank: 0
    };
  }

  // Compute smooth 5-biome blend weights at spline arc-length s
  function getBiomeBlend(s, outWeights) {
    // Shift s slightly so s = 0..290 starts squarely inside Emerald Gorge
    var shifted = Math.max(0, s + 25.0);
    var rawIdx = Math.floor(shifted / BIOME_LEN);
    var local = shifted - rawIdx * BIOME_LEN;
    var b0 = ((rawIdx % 5) + 5) % 5;
    var b1 = (b0 + 1) % 5;

    for (var i = 0; i < 5; i++) outWeights[i] = 0;

    var halfBlend = BIOME_BLEND * 0.5;
    if (local > BIOME_LEN - halfBlend) {
      var t = M.smootherstep(BIOME_LEN - halfBlend, BIOME_LEN + halfBlend, local);
      outWeights[b0] = 1 - t;
      outWeights[b1] = t;
    } else if (local < halfBlend && rawIdx > 0) {
      var prev = ((b0 - 1) % 5 + 5) % 5;
      var t2 = M.smootherstep(-halfBlend, halfBlend, local);
      outWeights[prev] = 1 - t2;
      outWeights[b0] = t2;
    } else {
      outWeights[b0] = 1.0;
    }

    var dom = 0;
    var maxW = -1;
    for (var k = 0; k < 5; k++) {
      if (outWeights[k] > maxW) {
        maxW = outWeights[k];
        dom = k;
      }
    }
    return dom;
  }

  // Interpolate full atmospheric/lighting state at train position s
  var _atmWeights = [0, 0, 0, 0, 0];
  function getAtmosphereState(s, outState) {
    var dom = getBiomeBlend(s, _atmWeights);
    outState.dominantBiome = dom;
    outState.biomeName = BIOMES[dom].name;

    var keys3 = [
      'skyZenith', 'skyHorizon', 'skyGlow', 'sunDir', 'sunColor',
      'hemiSky', 'hemiGround', 'fogColor', 'waterShallow', 'waterDeep'
    ];
    for (var ki = 0; ki < keys3.length; ki++) {
      var key = keys3[ki];
      var dst = outState[key] || (outState[key] = [0, 0, 0]);
      dst[0] = 0; dst[1] = 0; dst[2] = 0;
      for (var b = 0; b < 5; b++) {
        var w = _atmWeights[b];
        if (w <= 0) continue;
        var src = BIOMES[b][key];
        dst[0] += src[0] * w;
        dst[1] += src[1] * w;
        dst[2] += src[2] * w;
      }
    }
    var sd = outState.sunDir;
    var sl = Math.hypot(sd[0], sd[1], sd[2]) || 1;
    sd[0] /= sl; sd[1] /= sl; sd[2] /= sl;

    var fogD = 0, starV = 0, nightG = 0;
    for (var j = 0; j < 5; j++) {
      var wj = _atmWeights[j];
      if (wj <= 0) continue;
      fogD += BIOMES[j].fogDensity * wj;
      starV += BIOMES[j].starVis * wj;
      nightG += BIOMES[j].nightGlow * wj;
    }
    outState.fogDensity = fogD;
    outState.starVis = starV;
    outState.nightGlow = nightG;
    outState.weights = _atmWeights.slice();
    return outState;
  }

  // River / Gorge carve mask returning [0..1] where 1 = deep water gorge
  function riverGorgeFactor(s, u, x, z) {
    // 1. Guaranteed iconic opening river gorge under s ~ 86 meandering laterally with u
    var meanderOpen = 86.0 + 18.0 * Math.sin(u * 0.022) + 8.0 * M.noise2(x * 0.015, z * 0.015);
    var distOpen = Math.abs(s - meanderOpen);
    var gOpen = 1.0 - M.smootherstep(24.0, 50.0, distOpen);

    // 2. Periodic scenic river / canyon gorges every ~235m beyond s = 190
    var gPeriodic = 0.0;
    if (s > 150.0) {
      var period = 235.0;
      var phaseS = s + 20.0 * Math.sin(u * 0.018 + 0.7) + 16.0 * M.noise2(x * 0.012 + 4.1, z * 0.012);
      var cell = Math.floor(phaseS / period);
      var center = (cell + 0.52) * period + (M.hash2i(cell, 91) - 0.5) * 44.0;
      var halfW = 15.0 + 10.0 * M.hash2i(cell, 37);
      var dRiver = Math.abs(phaseS - center);
      gPeriodic = 1.0 - M.smootherstep(halfW, halfW + 24.0, dRiver);
    }

    return Math.max(gOpen, gPeriodic);
  }

  // Natural un-graded landscape height at (s, u, x, z)
  var _terrWeights = [0, 0, 0, 0, 0];
  function evalNaturalHeight(s, u, x, z, dPerp, weightsOpt) {
    var w = weightsOpt || _terrWeights;
    if (!weightsOpt) getBiomeBlend(s, w);

    var nMacro = M.fbm2(x * 0.0055, z * 0.0055, 4);     // [-1, 1]
    var nMid = M.fbm2(x * 0.018 + 13.7, z * 0.018, 3);  // [-1, 1]
    var nRidge = M.ridged2(x * 0.0075 + 5.2, z * 0.0075 + 9.4, 4); // [0, 1]

    // Flank mountain rise as we move laterally away from the railway valley corridor
    var valleyFlank = M.smoothstep(14.0, 135.0, dPerp);
    var farFlank = M.smoothstep(75.0, 270.0, dPerp);

    // Biome 0: Emerald Gorge (lush valley floor + layered granite peaks)
    var h0 =
      9.6 +
      nMacro * 5.5 +
      nMid * 2.1 +
      valleyFlank * (22.0 * nRidge + 14.0 * Math.max(0, nMacro + 0.35)) +
      farFlank * (36.0 * nRidge + 12.0);

    // Biome 1: Red-Rock Badlands (terraced mesas & flat-topped sandstone buttes)
    var rawMesa = M.clamp(0.48 + 0.62 * nMacro + 0.25 * nMid + valleyFlank * 0.55, 0, 1.6);
    // Step/terrace shaping for authentic mesa strata
    var steps = rawMesa * 4.2;
    var stepFloor = Math.floor(steps);
    var stepFrac = M.smoothstep(0.52, 0.88, steps - stepFloor);
    var terraced = (stepFloor + stepFrac) / 4.2;
    var h1 = 9.0 + terraced * (18.0 + 38.0 * valleyFlank + 24.0 * farFlank) + nMid * 0.8;

    // Biome 2: Lighthouse Fjord (dramatic landward cliffs on left u < 0, open sea bay + islands on right u > 0)
    var coastLine = 9.0 + 18.0 * Math.sin(s * 0.017 + 0.4) + 12.0 * nMacro;
    var seaMask = M.smootherstep(coastLine - 14.0, coastLine + 22.0, u);
    var landCliff =
      10.8 +
      nMacro * 5.0 +
      M.smoothstep(12.0, 140.0, Math.max(0, -u)) * (32.0 * nRidge + 18.0);
    // Sea stacks & lighthouse headlands rising out of the bay
    var islandField = M.ridged2(x * 0.013 - 21.0, z * 0.013 + 7.0, 3);
    var islandBump = M.smoothstep(0.60, 0.85, islandField) * (15.5 + 8.0 * nMid);
    // Keep water channel clear near viaducts, place islands further out (u > 28)
    var islandZone = M.smoothstep(22.0, 42.0, u);
    var seaFloor = 1.6 + nMid * 0.8 + islandBump * islandZone;
    var h2 = M.lerp(landCliff, seaFloor, seaMask);

    // Biome 3: Golden Autumn Pastoral Valley (rolling patchwork hills)
    var h3 =
      10.4 +
      nMacro * 6.4 +
      nMid * 1.8 +
      valleyFlank * (16.0 + 14.0 * (0.5 + 0.5 * nMacro)) +
      farFlank * (20.0 * nRidge + 10.0);

    // Biome 4: Starlit Alpine Pass (craggy glaciated snow peaks & deep tarns)
    var h4 =
      9.4 +
      nMacro * 5.8 +
      nMid * 2.4 +
      valleyFlank * (36.0 * nRidge + 14.0) +
      farFlank * (52.0 * nRidge + 18.0);

    var h =
      h0 * w[0] +
      h1 * w[1] +
      h2 * w[2] +
      h3 * w[3] +
      h4 * w[4];

    // Carve river / canyon gorges cleanly down below WATER_Y = 6.0
    var gorge = riverGorgeFactor(s, u, x, z);
    if (gorge > 0.001) {
      var gorgeBed = 1.6 + 1.1 * nMid + 4.5 * farFlank;
      h = M.lerp(h, Math.min(h, gorgeBed), gorge);
    }

    return h;
  }

  var _centerTrackTmp = createTrackSample();

  // Compute civil-engineered bridge factor [0..1] along spline s (1 = on viaduct/bridge)
  function evalBridgeState(s, outInfo) {
    sampleTrack(s, _centerTrackTmp);
    var weights = _terrWeights;
    getBiomeBlend(s, weights);
    var yNatCenter = evalNaturalHeight(s, 0, _centerTrackTmp.x, _centerTrackTmp.z, 0, weights);
    var clearance = _centerTrackTmp.y - yNatCenter;
    var bFactor = M.smootherstep(3.1, 4.7, clearance);
    if (outInfo) {
      outInfo.trackY = _centerTrackTmp.y;
      outInfo.naturalCenterY = yNatCenter;
      outInfo.clearance = clearance;
      outInfo.bridgeFactor = bFactor;
    }
    return bFactor;
  }

  // Final graded terrain height at (s, u) taking railway embankment, rock cutting, and viaduct clearance into account
  var _projTrack = createTrackSample();
  function evalGradedTerrain(s, u, outSample) {
    sampleTrack(s, _centerTrackTmp);
    var x = _centerTrackTmp.x + u;
    var z = _centerTrackTmp.z;

    // 1-step exact closest-point projection onto curved spline for tight lateral corridor accuracy
    var sProj = s + u * Math.sin(_centerTrackTmp.heading);
    sampleTrack(sProj, _projTrack);
    var dPerp = Math.hypot(x - _projTrack.x, z - _projTrack.z);

    var weights = _terrWeights;
    var domBiome = getBiomeBlend(sProj, weights);

    var yNat = evalNaturalHeight(sProj, u, x, z, dPerp, weights);
    var yNatCenter = evalNaturalHeight(sProj, 0, _projTrack.x, _projTrack.z, 0, weights);
    var trackY = _projTrack.y;
    var clearance = trackY - yNatCenter;
    var bridgeFactor = M.smootherstep(3.1, 4.7, clearance);

    // When NOT on a bridge, grade the terrain smoothly to support the ballast bed at (trackY - 0.52)
    // If yNat > shelfY, this carves a dramatic railway cutting so hills NEVER clip onto the track!
    var shelfY = trackY - 0.52;
    var corridorBlend = M.smootherstep(2.5, 14.5, dPerp);
    var gradedLandY = M.lerp(shelfY, yNat, corridorBlend);

    // Even when on a high bridge, ensure no overhanging cliff flank clips into the train envelope
    var minSafeCutY = yNat;
    if (dPerp < 9.0 && yNat > shelfY) {
      var cutT = M.smootherstep(2.6, 9.0, dPerp);
      minSafeCutY = M.lerp(shelfY, yNat, cutT);
    }

    var finalY = M.lerp(gradedLandY, minSafeCutY, bridgeFactor);

    if (outSample) {
      outSample.x = x;
      outSample.y = finalY;
      outSample.z = z;
      outSample.dPerp = dPerp;
      outSample.trackY = trackY;
      outSample.bridgeFactor = bridgeFactor;
      outSample.naturalY = yNat;
      outSample.dominantBiome = domBiome;
      for (var i = 0; i < 5; i++) outSample.weights[i] = weights[i];
    }
    return finalY;
  }

  function createTerrainSample() {
    return {
      x: 0, y: 0, z: 0,
      dPerp: 0, trackY: 15, bridgeFactor: 0, naturalY: 10,
      dominantBiome: 0,
      weights: [1, 0, 0, 0, 0]
    };
  }

  HL.world = {
    WATER_Y: WATER_Y,
    BIOME_LEN: BIOME_LEN,
    CHUNK_LEN: CHUNK_LEN,
    BIOMES: BIOMES,
    ensureSplineWindow: ensureSplineWindow,
    sampleTrack: sampleTrack,
    createTrackSample: createTrackSample,
    getBiomeBlend: getBiomeBlend,
    getAtmosphereState: getAtmosphereState,
    evalNaturalHeight: evalNaturalHeight,
    evalBridgeState: evalBridgeState,
    evalGradedTerrain: evalGradedTerrain,
    createTerrainSample: createTerrainSample
  };
})();
