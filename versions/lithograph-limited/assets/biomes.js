/* The Lithograph Limited — the eight "plates": palettes, light, terrain shape and ground paint.
   The route visits them in a fixed order that follows one long day:
   morning → noon → afternoon → golden hour → sundown → dusk → midnight → first light. */
(function (LL) {
  'use strict';
  const { hex, smooth, lerp, sat, noise1, noise2, fbm, ridged } = LL;

  const D2R = Math.PI / 180;
  const dirFrom = (azDeg, elDeg) => {
    const a = azDeg * D2R, e = elDeg * D2R;
    return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)];
  };
  const set3 = (o, c) => { o[0] = c[0]; o[1] = c[1]; o[2] = c[2]; };

  // weather kinds
  const WX = { none: 0, snow: 1, leaves: 2, dust: 3, fireflies: 4, pollen: 5 };

  const defs = [];

  // ------------------------------------------------------------------ I. THE GREEN SHIRES
  (function () {
    const g = {
      A: hex('#96CC56'), B: hex('#77B74A'), crop: hex('#EDCB57'), rock: hex('#A9A090'), sand: hex('#EADBA6'),
      vergeA: hex('#8CC453'), vergeB: hex('#79B94B'),
    };
    defs.push({
      key: 'shires', name: 'The Green Shires', time: 'Morning',
      len: [1500, 1850], curvy: 0.45, level: 0, drop: 8.5,
      env: {
        skyTop: hex('#2C82D4'), skyMid: hex('#7CC2EE'), skyHor: hex('#DDF1EA'),
        sunCol: hex('#FFF7DC'), sunDir: dirFrom(118, 37), sun: [0.05, 0.0, 0, 0],   // size, rays, stars, aurora
        cloudLit: hex('#FFFEF6'), cloudShade: hex('#BFD8EC'), cloud: [0.46, 0.36, 0, 0], // cover, ground shadow, moon, ice
        light: hex('#FFFBF0'), shade: hex('#6B7AC4'), lit: [0.04, 1.0, 0, 0],            // terminator, shadow strength, night, sway
        fog: [170, 640, 0.0, 0],
        glow: hex('#FFD27A'),
        ridgeNear: hex('#8CC4B2'), ridgeFar: hex('#B4DBD3'), ridge: [0.055, 0.1, 0.0, 0.0],  // height(rad), jag, snow, mesa
        waterDeep: hex('#3691CE'), waterShal: hex('#90D5E7'),
        patCol: hex('#3F7F3B'), pat: [1.6, 0.16, 0, 0],                                   // border width (m), row contrast
      },
      ballast: hex('#B9B0A2'), pattern: 1, sway: 0.12,
      wx: WX.pollen, wxAmt: 0.35,
      bridge: 'arch', bridgeCol: hex('#D9CDB8'),
      feats: { river: [1, 2], station: [1, 1] },
      shape(c) {
        const env = smooth(6, 72, c.ad);
        const roll = 10 * fbm(c.x / 230, c.z / 230, 3, 11) + 2.4 * noise2(c.x / 61, c.z / 61, 12);
        const side = (c.d > 0 ? c.nR : c.nL) * 7 * smooth(8, 110, c.ad);
        const far = 15 * smooth(150, 430, c.ad) * (0.6 + 0.4 * noise2(c.x / 510, c.z / 510, 13));
        return -0.62 + (roll + side) * env * (1 - 0.8 * c.flat) + far;
      },
      paint(c, o) {
        const fm = smooth(-0.25, 0.05, noise2(c.x / 390, c.z / 390, 15)) * smooth(11, 24, c.ad) *
          smooth(0.2, 0.09, c.slope) * smooth(0.8, 2.4, c.hw);
        o.f4 = fm;
        if (c.ad < 13) { set3(o.A, g.vergeA); set3(o.B, g.vergeB); } else { set3(o.A, g.A); set3(o.B, g.B); }
        o.f1 = 0.5 + 0.5 * noise2(c.x / 150, c.z / 150, 14);
        if (c.hw < 1.0) { set3(o.C, g.sand); o.f2 = smooth(1.0, 0.25, c.hw); }
        else if (fm > 0.3) { set3(o.C, g.crop); o.f2 = 0; }
        else { set3(o.C, g.rock); o.f2 = smooth(0.3, 0.48, c.slope); }
        o.f3 = 0;
      },
    });
  })();

  // ------------------------------------------------------------------ II. THE HIGH PASS
  (function () {
    const g = {
      A: hex('#7DBE6A'), B: hex('#5FA45F'), rock: hex('#8E97AB'), snow: hex('#FFFFFF'), sand: hex('#C9CBBE'),
    };
    defs.push({
      key: 'pass', name: 'The High Pass', time: 'Noon',
      len: [1500, 1900], curvy: 0.9, level: 0, drop: 17,
      env: {
        skyTop: hex('#1765C0'), skyMid: hex('#55A4E4'), skyHor: hex('#D3EAF8'),
        sunCol: hex('#FFFFF0'), sunDir: dirFrom(200, 54), sun: [0.045, 0.0, 0, 0],
        cloudLit: hex('#FFFFFF'), cloudShade: hex('#B5CFEA'), cloud: [0.3, 0.3, 0, 0],
        light: hex('#FFFFFF'), shade: hex('#5D6DB8'), lit: [0.06, 1.0, 0, 0],
        fog: [210, 660, 0.0, 0],
        glow: hex('#FFD27A'),
        ridgeNear: hex('#7C9FD0'), ridgeFar: hex('#A8C4E6'), ridge: [0.2, 0.95, 0.5, 0.0],
        waterDeep: hex('#1F7FB6'), waterShal: hex('#6DCAD6'),
        patCol: hex('#3F7F3B'), pat: [1.6, 0.16, 0, 0],
      },
      ballast: hex('#B3B6BC'), pattern: 0, sway: 0.08,
      wx: WX.none, wxAmt: 0,
      bridge: 'arch', bridgeCol: hex('#C9CCD4'),
      feats: { gorge: [1, 2], river: [0, 1] },
      shape(c) {
        const env = smooth(6, 95, c.ad);
        const rg = ridged(c.x / 560, c.z / 560, 4, 21);
        const mount = 175 * Math.pow(rg, 1.7) * smooth(34, 340, c.ad);
        const hills = 15 * fbm(c.x / 150, c.z / 150, 3, 22) * env;
        const shelf = (c.d > 0 ? c.nR : c.nL) * 27 * smooth(8, 150, c.ad) * (1 - 0.7 * c.flat);
        return -0.62 + hills + shelf + mount;
      },
      paint(c, o) {
        set3(o.A, g.A); set3(o.B, g.B);
        o.f1 = 0.5 + 0.5 * noise2(c.x / 120, c.z / 120, 24);
        const snowLine = 58 + 16 * noise2(c.x / 170, c.z / 170, 25);
        const sn = smooth(snowLine - 6, snowLine + 6, c.h) * smooth(0.75, 0.5, c.slope);
        if (sn > 0.25) { set3(o.C, g.snow); o.f2 = Math.max(sn, 0.52); }
        else if (c.hw < 0.8) { set3(o.C, g.sand); o.f2 = smooth(0.9, 0.2, c.hw); }
        else { set3(o.C, g.rock); o.f2 = Math.max(smooth(0.3, 0.46, c.slope), smooth(34, 60, c.h) * 0.75); }
        o.f3 = 0.35; o.f4 = 0;
      },
    });
  })();

  // ------------------------------------------------------------------ III. THE SALT COAST
  (function () {
    const g = { A: hex('#DCCB7A'), B: hex('#A9BC5B'), rock: hex('#EFE3C8'), sand: hex('#F6E7B8') };
    defs.push({
      key: 'coast', name: 'The Salt Coast', time: 'Afternoon',
      len: [1600, 2000], curvy: 0.55, level: 1, drop: 4.4,
      env: {
        skyTop: hex('#1A80CC'), skyMid: hex('#5DBAE6'), skyHor: hex('#E6F4EC'),
        sunCol: hex('#FFF4D0'), sunDir: dirFrom(246, 41), sun: [0.05, 0.0, 0, 0],
        cloudLit: hex('#FFFDF2'), cloudShade: hex('#C4DDEA'), cloud: [0.22, 0.25, 0, 0],
        light: hex('#FFF8E8'), shade: hex('#6A80C6'), lit: [0.04, 1.0, 0, 0],
        fog: [190, 660, 0.0, 0],
        glow: hex('#FFD27A'),
        ridgeNear: hex('#8FBFD0'), ridgeFar: hex('#BCDDE2'), ridge: [0.045, 0.3, 0.0, 0.0],
        waterDeep: hex('#1B79B8'), waterShal: hex('#58CBD2'),
        patCol: hex('#3F7F3B'), pat: [1.6, 0.16, 0, 0],
      },
      ballast: hex('#C9BFA8'), pattern: 0, sway: 0.16,
      wx: WX.none, wxAmt: 0,
      bridge: 'arch', bridgeCol: hex('#EFE6D2'),
      feats: { inlet: [1, 1], station: [0, 1] },
      shape(c) {
        const shore = 31 + 15 * c.nR + 9 * noise1(c.s / 95, 31);
        if (c.d > 0) {
          const t = smooth(shore - 20, shore + 14, c.d);
          let h = lerp(-0.62, -9.5, t) - 6 * smooth(shore, shore + 240, c.d);
          const isl = noise2(c.x / 150, c.z / 150, 32);
          h += 36 * smooth(0.5, 0.82, isl) * smooth(shore + 45, shore + 120, c.d);
          return h;
        }
        const env = smooth(6, 60, c.ad);
        const bench = (9 + 7 * c.nL) * smooth(10, 48, c.ad);
        const hills = 26 * (fbm(c.x / 210, c.z / 210, 3, 33) + 0.3) * smooth(42, 250, c.ad);
        return -0.62 + (bench + 2.6 * noise2(c.x / 41, c.z / 41, 34)) * env * (1 - 0.7 * c.flat) + hills;
      },
      paint(c, o) {
        set3(o.A, g.A); set3(o.B, g.B);
        o.f1 = 0.42 + 0.5 * noise2(c.x / 110, c.z / 110, 35) + (c.d < 0 ? 0.12 : -0.3);
        if (c.hw < 1.9) { set3(o.C, g.sand); o.f2 = smooth(2.0, 0.9, c.hw); }
        else { set3(o.C, g.rock); o.f2 = smooth(0.26, 0.42, c.slope); }
        o.f3 = 0.2; o.f4 = 0;
      },
    });
  })();

  // ------------------------------------------------------------------ IV. THE PATCHWORK PLAIN
  (function () {
    const g = { A: hex('#F1C64B'), B: hex('#8E6BC6'), C: hex('#9FBF4C'), verge: hex('#B8C356'), verge2: hex('#A5B74D'), sand: hex('#E3CF93') };
    defs.push({
      key: 'plain', name: 'The Patchwork Plain', time: 'Golden hour',
      len: [1500, 1900], curvy: 0.2, level: 0, drop: 7,
      env: {
        skyTop: hex('#4F95C8'), skyMid: hex('#BFD8C4'), skyHor: hex('#FFE9B4'),
        sunCol: hex('#FFE7A0'), sunDir: dirFrom(282, 17), sun: [0.06, 0.25, 0, 0],
        cloudLit: hex('#FFF3D0'), cloudShade: hex('#D9B9B4'), cloud: [0.34, 0.22, 0, 0],
        light: hex('#FFE9B8'), shade: hex('#75609F'), lit: [0.03, 1.0, 0.1, 0],
        fog: [180, 660, 0.0, 0],
        glow: hex('#FFD27A'),
        ridgeNear: hex('#D9B98C'), ridgeFar: hex('#F0D6A6'), ridge: [0.03, 0.05, 0.0, 0.0],
        waterDeep: hex('#4F8FBE'), waterShal: hex('#B5D9C8'),
        patCol: hex('#C9A866'), pat: [1.1, 0.3, 0, 0],
      },
      ballast: hex('#C2B59C'), pattern: 1, sway: 0.14,
      wx: WX.pollen, wxAmt: 0.6,
      bridge: 'truss', bridgeCol: hex('#7A3B34'),
      feats: { river: [1, 1], station: [0, 1] },
      shape(c) {
        const env = smooth(6, 80, c.ad);
        const roll = 3.2 * fbm(c.x / 340, c.z / 340, 2, 41) + 0.6 * noise2(c.x / 70, c.z / 70, 42);
        const far = 10 * smooth(260, 520, c.ad) * (0.5 + 0.5 * noise2(c.x / 600, c.z / 600, 43));
        return -0.62 + (roll + (c.d > 0 ? c.nR : c.nL) * 2) * env + far;
      },
      paint(c, o) {
        const fm = smooth(9, 19, c.ad) * smooth(0.22, 0.1, c.slope) * smooth(0.6, 2.0, c.hw);
        o.f4 = fm;
        if (c.ad < 12) { set3(o.A, g.verge); set3(o.B, g.verge2); set3(o.C, g.C); }
        else { set3(o.A, g.A); set3(o.B, g.B); set3(o.C, g.C); }
        o.f1 = 0.5 + 0.5 * noise2(c.x / 130, c.z / 130, 44);
        o.f2 = 0;
        if (c.hw < 0.9) { set3(o.C, g.sand); o.f2 = smooth(1.0, 0.25, c.hw); }
        o.f3 = 0;
      },
    });
  })();

  // ------------------------------------------------------------------ V. RED MESA
  (function () {
    const g = { A: hex('#E59A57'), B: hex('#D5814A'), rock: hex('#C4543C'), top: hex('#EBAA63'), sand: hex('#F0B777') };
    defs.push({
      key: 'mesa', name: 'Red Mesa', time: 'Sundown',
      len: [1500, 1900], curvy: 0.6, level: 0, drop: 60,
      env: {
        skyTop: hex('#5B3A92'), skyMid: hex('#E7634C'), skyHor: hex('#FFC56A'),
        sunCol: hex('#FFF0B0'), sunDir: dirFrom(338, 6.5), sun: [0.115, 0.6, 0, 0],
        cloudLit: hex('#FFB86A'), cloudShade: hex('#B5507A'), cloud: [0.26, 0.0, 0, 0],
        light: hex('#FFC08A'), shade: hex('#6E4396'), lit: [0.02, 1.0, 0.28, 0],
        fog: [150, 650, 0.0, 0],
        glow: hex('#FFD27A'),
        ridgeNear: hex('#93486F'), ridgeFar: hex('#C7607A'), ridge: [0.11, 0.25, 0.0, 1.0],
        waterDeep: hex('#7A5A9A'), waterShal: hex('#E8A070'),
        patCol: hex('#3F7F3B'), pat: [1.6, 0.16, 0, 0],
      },
      ballast: hex('#C99A78'), pattern: 0, sway: 0.05,
      wx: WX.dust, wxAmt: 0.5,
      bridge: 'trestle', bridgeCol: hex('#7A4A34'),
      feats: { gulch: [1, 2] },
      shape(c) {
        const env = smooth(6, 60, c.ad);
        const floor = 2.2 * fbm(c.x / 160, c.z / 160, 2, 51);
        const m = fbm(c.x / 380, c.z / 380, 3, 52) + 0.36 * smooth(30, 260, c.ad) - 0.14 + (c.d > 0 ? c.nR : c.nL) * 0.16;
        const q = Math.max(0, m) * 150 / 16;
        const qi = Math.floor(q);
        const terr = 16 * (qi + smooth(0.6, 0.95, q - qi));
        return -0.62 + floor * env + terr * smooth(14, 46, c.ad) * (1 - 0.8 * c.flat);
      },
      paint(c, o) {
        if (c.h > 9) { set3(o.A, g.top); set3(o.B, g.A); } else { set3(o.A, g.A); set3(o.B, g.B); }
        o.f1 = 0.5 + 0.5 * noise2(c.x / 100, c.z / 100, 54);
        set3(o.C, g.rock);
        o.f2 = smooth(0.2, 0.36, c.slope);
        o.f3 = 1; o.f4 = 0;
      },
    });
  })();

  // ------------------------------------------------------------------ VI. THE ELECTRIC CITY
  (function () {
    const g = { A: hex('#6A6490'), B: hex('#5A557F'), C: hex('#7A749C'), park: hex('#4F7F6A'), park2: hex('#447060'), sand: hex('#8A84A8') };
    defs.push({
      key: 'city', name: 'The Electric City', time: 'Dusk',
      len: [1400, 1750], curvy: 0.25, level: 1, drop: 6.5,
      env: {
        skyTop: hex('#23246A'), skyMid: hex('#8B4C9E'), skyHor: hex('#FF9E6C'),
        sunCol: hex('#FFD9A0'), sunDir: dirFrom(318, 9), sun: [0.0, 0.0, 0.35, 0],
        cloudLit: hex('#FF9E7A'), cloudShade: hex('#6A4A9A'), cloud: [0.36, 0.0, 0, 0],
        light: hex('#F2A6A0'), shade: hex('#4A4690'), lit: [0.02, 0.5, 0.8, 0],
        fog: [120, 580, 0.0, 0],
        glow: hex('#FFD27A'),
        ridgeNear: hex('#5A3F8C'), ridgeFar: hex('#9A5AA0'), ridge: [0.06, 0.0, 0.0, 2.0],
        waterDeep: hex('#3A3A8A'), waterShal: hex('#C8789A'),
        patCol: hex('#3B3868'), pat: [3.4, 0.0, 0, 0],
      },
      ballast: hex('#8D86A6'), pattern: 2, sway: 0.05,
      wx: WX.none, wxAmt: 0,
      bridge: 'truss', bridgeCol: hex('#3F3A70'),
      feats: { river: [1, 1], station: [1, 1] },
      shape(c) {
        const env = smooth(6, 70, c.ad);
        return -0.62 + (0.7 * noise2(c.x / 140, c.z / 140, 61)) * env;
      },
      paint(c, o) {
        const pk = smooth(0.25, 0.4, noise2(c.x / 260, c.z / 260, 62));
        if (pk > 0.5) { set3(o.A, g.park); set3(o.B, g.park2); } else { set3(o.A, g.A); set3(o.B, g.B); }
        set3(o.C, g.C);
        o.f1 = 0.5 + 0.5 * noise2(c.x / 90, c.z / 90, 63);
        o.f2 = 0; o.f3 = 0;
        o.f4 = smooth(9, 20, c.ad) * (1 - pk) * smooth(0.5, 1.6, c.hw);
        if (c.hw < 0.8) { set3(o.C, g.sand); o.f2 = smooth(0.9, 0.2, c.hw); }
      },
    });
  })();

  // ------------------------------------------------------------------ VII. THE NORTHERN NIGHT
  (function () {
    const g = { A: hex('#F2F6FF'), B: hex('#D5E2FA'), rock: hex('#5A6690'), sand: hex('#C9D8F5') };
    defs.push({
      key: 'night', name: 'The Northern Night', time: 'Midnight',
      len: [1500, 1900], curvy: 0.45, level: 1, drop: 4.6,
      env: {
        skyTop: hex('#090E34'), skyMid: hex('#172768'), skyHor: hex('#2F4688'),
        sunCol: hex('#F4F1D8'), sunDir: dirFrom(24, 12.5), sun: [0.05, 0.0, 1.0, 1.0],
        cloudLit: hex('#3A4F98'), cloudShade: hex('#1F2D6A'), cloud: [0.16, 0.0, 1, 1],
        light: hex('#93AEEC'), shade: hex('#333F86'), lit: [0.03, 0.85, 1.0, 0],
        fog: [100, 540, 0.0, 0],
        glow: hex('#FFCB6A'),
        ridgeNear: hex('#16235C'), ridgeFar: hex('#243876'), ridge: [0.075, 0.5, 0.0, 0.0],
        waterDeep: hex('#9DB8EE'), waterShal: hex('#C8DAFA'),
        patCol: hex('#3F7F3B'), pat: [1.6, 0.16, 0, 0],
      },
      ballast: hex('#C5D0EA'), pattern: 0, sway: 0.06,
      wx: WX.snow, wxAmt: 0.9,
      bridge: 'girder', bridgeCol: hex('#4A5890'),
      feats: { river: [1, 1], station: [0, 1] },
      shape(c) {
        const env = smooth(6, 80, c.ad);
        const roll = 9 * fbm(c.x / 250, c.z / 250, 3, 71) + 2 * noise2(c.x / 55, c.z / 55, 72);
        const basin = -8 * smooth(0.1, 0.5, noise2(c.x / 330, c.z / 330, 73));
        const side = (c.d > 0 ? c.nR : c.nL) * 6 * smooth(8, 120, c.ad);
        const far = 26 * smooth(160, 460, c.ad) * (0.5 + 0.5 * noise2(c.x / 420, c.z / 420, 74));
        return -0.62 + (roll + basin + side) * env * (1 - 0.8 * c.flat) + far;
      },
      paint(c, o) {
        set3(o.A, g.A); set3(o.B, g.B);
        o.f1 = 0.5 + 0.5 * noise2(c.x / 80, c.z / 80, 75);
        if (c.hw < 0.5) { set3(o.C, g.sand); o.f2 = smooth(0.6, 0.1, c.hw); }
        else { set3(o.C, g.rock); o.f2 = smooth(0.36, 0.52, c.slope); }
        o.f3 = 0; o.f4 = 0;
      },
    });
  })();

  // ------------------------------------------------------------------ VIII. THE COPPER LAKES
  (function () {
    const g = { A: hex('#D3B24F'), B: hex('#B59A45'), rock: hex('#8F8478'), sand: hex('#D9C59A'), litter: hex('#C7682F') };
    defs.push({
      key: 'lakes', name: 'The Copper Lakes', time: 'First light',
      len: [1500, 1900], curvy: 0.6, level: 1, drop: 3.0,
      env: {
        skyTop: hex('#5E86B4'), skyMid: hex('#E9B9A6'), skyHor: hex('#FBE6C6'),
        sunCol: hex('#FFE3A8'), sunDir: dirFrom(52, 9.5), sun: [0.075, 0.4, 0, 0],
        cloudLit: hex('#FFD9B8'), cloudShade: hex('#B99AB8'), cloud: [0.3, 0.0, 0, 0],
        light: hex('#FFE2BC'), shade: hex('#6C6AA6'), lit: [0.02, 1.0, 0.3, 0],
        fog: [55, 450, 0.0, 0],
        glow: hex('#FFD27A'),
        ridgeNear: hex('#C9A9B0'), ridgeFar: hex('#E7C9BE'), ridge: [0.06, 0.2, 0.0, 0.0],
        waterDeep: hex('#5F86A8'), waterShal: hex('#E0BFA6'),
        patCol: hex('#3F7F3B'), pat: [1.6, 0.16, 0, 0],
      },
      ballast: hex('#B7A99A'), pattern: 0, sway: 0.1,
      wx: WX.leaves, wxAmt: 0.7,
      bridge: 'girder', bridgeCol: hex('#6E4A3C'),
      feats: { narrows: [2, 2] },
      shape(c) {
        const env = smooth(5, 55, c.ad);
        const n = fbm(c.x / 270, c.z / 270, 3, 81);
        const land = -3.6 + 15 * n + 2.2 * noise2(c.x / 60, c.z / 60, 82);
        const far = 13 * smooth(180, 460, c.ad) * (0.5 + 0.5 * noise2(c.x / 500, c.z / 500, 83));
        return -0.62 + land * env + far;
      },
      paint(c, o) {
        set3(o.A, g.A); set3(o.B, g.B);
        o.f1 = 0.5 + 0.5 * noise2(c.x / 100, c.z / 100, 84);
        if (c.hw < 0.7) { set3(o.C, g.sand); o.f2 = smooth(0.8, 0.2, c.hw); }
        else if (c.slope > 0.34) { set3(o.C, g.rock); o.f2 = smooth(0.34, 0.5, c.slope); }
        else { set3(o.C, g.litter); o.f2 = 0.5 + 0.42 * noise2(c.x / 46, c.z / 46, 85) - 0.14; }
        o.f3 = 0; o.f4 = 0;
      },
    });
  })();

  defs.forEach((b, i) => { b.index = i; });

  // ---------------------------------------------------------------- blended environment
  const ENV_KEYS = Object.keys(defs[0].env);
  function newEnv() {
    const e = {};
    for (const k of ENV_KEYS) e[k] = defs[0].env[k].slice();
    return e;
  }
  // out = lerp(defs[a].env, defs[b].env, w)
  function blendEnv(a, b, w, out) {
    const ea = defs[a].env, eb = defs[b].env;
    for (let i = 0; i < ENV_KEYS.length; i++) {
      const k = ENV_KEYS[i];
      const va = ea[k], vb = eb[k], o = out[k];
      for (let j = 0; j < va.length; j++) o[j] = va[j] + (vb[j] - va[j]) * w;
    }
    const d = out.sunDir;
    const l = 1 / Math.hypot(d[0], d[1], d[2]);
    d[0] *= l; d[1] *= l; d[2] *= l;
    return out;
  }

  LL.biomes = { defs, WX, blendEnv, newEnv, count: defs.length };
})(window.LL);
