/* The Lithograph Limited — scenery prototypes: trees, rocks, buildings, boats, trackside furniture.
   Each is modelled once with the Builder; tiles stamp copies with per-instance tints.
   Tint slots: 1 = main colour (foliage / walls), 2 = second colour (highlights / roof), 3 = trim. */
(function (LL) {
  'use strict';
  const { lerp, rng } = LL;
  const B = () => new LL.Builder();
  const make = (fn) => { const b = B(); fn(b); return b.build(); };
  const P = {};

  const TRUNK = '#6B4A35', TRUNK_D = '#4F3B30', GLASS = '#2C3A5E';
  const WIN = ['#FFD98A', '#FFE7A8', '#FFC96A', '#FFE0B0'];
  // a lit window: random warmth and a random "switch-on" level (lower = lights earlier at dusk)
  const lit = (b, R) => b.col(WIN[Math.floor(R() * WIN.length)]).emis(0.07 + R() * 0.45);
  const dark = (b) => b.col(GLASS).emis(0);

  // ---------------------------------------------------------------- trees
  P.oak = [
    make((b) => {
      b.col(TRUNK).cyl(0, 0, 0, 0.32, 0.22, 2.5, 5);
      b.sway(1, 1.5, 7);
      b.tint(1).blob(0, 4.7, 0, 2.8, 2.4, 2.8, 7, 5);
      b.tint(1, 0.9).blob(1.6, 3.7, 0.7, 1.8, 1.5, 1.8, 6, 4);
      b.tint(2).blob(-1.2, 4.2, -0.9, 1.8, 1.6, 1.8, 6, 4);
    }),
    make((b) => {
      b.col(TRUNK).cyl(0, 0, 0, 0.32, 0.22, 2.5, 4);
      b.sway(1, 1.5, 7);
      b.tint(1).blob(0, 4.4, 0, 3.0, 2.5, 3.0, 6, 4);
    }),
    make((b) => { b.tint(1).blob(0, 3.3, 0, 3.1, 3.3, 3.1, 5, 3); }),
  ];

  const tier = (b, y0, y1, r, n, two) => {
    if (!two) { b.tint(1).cyl(0, y0, 0, r, 0, y1 - y0, n); return; }
    const ym = lerp(y0, y1, 0.52), rm = r * 0.47;
    b.tint(1).cyl(0, y0, 0, r, rm, ym - y0, n);
    b.tint(2).cyl(0, ym, 0, rm, 0, y1 - ym, n);
  };
  P.pine = [
    make((b) => {
      b.col(TRUNK_D).cyl(0, 0, 0, 0.24, 0.17, 1.7, 4);
      b.sway(0.6, 1, 8);
      tier(b, 1.1, 3.7, 2.1, 6, true); tier(b, 2.8, 5.4, 1.6, 6, true); tier(b, 4.4, 7.6, 1.1, 6, true);
    }),
    make((b) => {
      b.col(TRUNK_D).cyl(0, 0, 0, 0.24, 0.17, 1.5, 3);
      b.sway(0.6, 1, 8);
      tier(b, 1.0, 4.4, 2.1, 5, true); tier(b, 3.3, 7.6, 1.4, 5, true);
    }),
    make((b) => { tier(b, 0.6, 7.8, 2.3, 4, true); }),
  ];

  P.poplar = [
    make((b) => {
      b.col(TRUNK).cyl(0, 0, 0, 0.22, 0.16, 2.2, 4);
      b.sway(1, 1.5, 10);
      b.tint(1).blob(0, 6.0, 0, 1.25, 4.9, 1.25, 6, 5);
      b.tint(2).blob(0.35, 7.2, 0.2, 0.8, 3.0, 0.8, 5, 4);
    }),
    make((b) => { b.sway(1, 1.5, 10); b.tint(1).blob(0, 5.7, 0, 1.3, 5.2, 1.3, 5, 4); }),
    make((b) => { b.tint(1).blob(0, 5.6, 0, 1.4, 5.4, 1.4, 4, 3); }),
  ];

  P.birch = [
    make((b) => {
      b.col('#EFEADF').cyl(0, 0, 0, 0.14, 0.09, 4.6, 4);
      b.sway(1, 2, 8);
      b.tint(1).blob(0, 5.6, 0, 1.7, 2.1, 1.7, 6, 4);
      b.tint(2).blob(0.7, 4.5, 0.4, 1.15, 1.2, 1.15, 5, 3);
      b.tint(1, 0.92).blob(-0.6, 4.8, -0.5, 1.0, 1.1, 1.0, 5, 3);
    }),
    make((b) => {
      b.col('#EFEADF').cyl(0, 0, 0, 0.14, 0.09, 4.4, 3);
      b.sway(1, 2, 8);
      b.tint(1).blob(0, 5.3, 0, 1.8, 2.2, 1.8, 5, 3);
    }),
    make((b) => { b.tint(1).blob(0, 4.6, 0, 2.0, 3.0, 2.0, 4, 3); }),
  ];

  P.umbrella = [
    make((b) => {
      b.col(TRUNK).cyl(0, 0, 0, 0.26, 0.2, 5.4, 5);
      b.sway(0.8, 3, 8);
      b.tint(1).blob(0, 6.3, 0, 3.4, 1.25, 3.4, 8, 4);
      b.tint(2).blob(1.3, 6.9, 0.5, 1.9, 0.8, 1.9, 6, 3);
    }),
    make((b) => {
      b.col(TRUNK).cyl(0, 0, 0, 0.26, 0.2, 5.4, 3);
      b.sway(0.8, 3, 8);
      b.tint(1).blob(0, 6.4, 0, 3.4, 1.3, 3.4, 6, 3);
    }),
    make((b) => { b.tint(1).blob(0, 5.8, 0, 3.4, 1.8, 3.4, 5, 3); }),
  ];

  P.palm = [
    make((b) => {
      b.col('#8A6A4A');
      b.cyl(0, 0, 0, 0.24, 0.2, 2.2, 5);
      b.cyl(0.18, 2.2, 0, 0.2, 0.17, 2.2, 5);
      b.cyl(0.5, 4.4, 0, 0.17, 0.14, 2.0, 5);
      b.sway(1, 4, 8);
      for (let i = 0; i < 7; i++) {
        b.push().translate(0.7, 6.4, 0).rotY((i / 7) * 6.2832 + 0.3);
        b.tint(i & 1 ? 1 : 2);
        b.quad(-0.35, 0, 0, 0.35, 0, 0, 0.5, 0.5, 1.6, -0.5, 0.5, 1.6);
        b.quad(-0.5, 0.5, 1.6, 0.5, 0.5, 1.6, 0.12, -0.5, 3.4, -0.12, -0.5, 3.4);
        b.pop();
      }
    }),
  ];
  P.palm.push(P.palm[0], make((b) => { b.col('#8A6A4A').cyl(0, 0, 0, 0.22, 0.14, 6.4, 3); b.tint(1).blob(0.3, 6.6, 0, 2.6, 0.7, 2.6, 5, 3); }));

  const cactusArm = (b, side, y, len, up) => {
    b.push().translate(side * 0.3, y, 0).rotZ(-side * Math.PI / 2);
    b.cyl(0, 0, 0, 0.24, 0.24, len, 5);
    b.pop();
    b.cyl(side * (0.3 + len), y - 0.2, 0, 0.24, 0.22, up, 5);
    b.blob(side * (0.3 + len), y - 0.2 + up, 0, 0.22, 0.26, 0.22, 5, 3);
  };
  P.cactus = [
    make((b) => {
      b.tint(1);
      b.cyl(0, 0, 0, 0.42, 0.38, 4.6, 6);
      b.blob(0, 4.6, 0, 0.38, 0.5, 0.38, 6, 3);
      cactusArm(b, 1, 2.0, 0.9, 1.9);
      cactusArm(b, -1, 2.8, 0.8, 1.3);
    }),
    make((b) => {
      b.tint(1);
      b.cyl(0, 0, 0, 0.44, 0.38, 4.8, 4);
      cactusArm(b, 1, 2.2, 0.9, 1.8);
    }),
    make((b) => { b.tint(1).cyl(0, 0, 0, 0.5, 0.4, 5.0, 3); }),
  ];

  P.bush = [
    make((b) => { b.sway(0.4, 0, 1.6); b.tint(1).blob(0, 0.75, 0, 1.3, 0.95, 1.3, 6, 3); b.tint(2).blob(0.7, 0.6, 0.3, 0.8, 0.65, 0.8, 5, 3); }),
    make((b) => { b.tint(1).blob(0, 0.75, 0, 1.35, 1.0, 1.35, 5, 3); }),
    make((b) => { b.tint(1).blob(0, 0.8, 0, 1.5, 1.1, 1.5, 4, 3); }),
  ];
  // a hedge segment: long low blob, aligned by yaw
  P.hedge = [
    make((b) => { b.tint(1).blob(0, 0.8, 0, 0.95, 1.0, 3.3, 5, 3); }),
    make((b) => { b.tint(1).blob(0, 0.8, 0, 1.0, 1.05, 3.4, 4, 3); }),
  ];
  P.hedge.push(P.hedge[1]);

  P.deadTree = [
    make((b) => {
      b.col('#6A4F45').cyl(0, 0, 0, 0.2, 0.1, 3.6, 4);
      b.push().translate(0, 2.0, 0).rotZ(0.9).cyl(0, 0, 0, 0.09, 0.04, 1.8, 3).pop();
      b.push().translate(0, 2.7, 0).rotZ(-0.8).rotY(1.2).cyl(0, 0, 0, 0.08, 0.03, 1.5, 3).pop();
    }),
  ];
  P.deadTree.push(P.deadTree[0], make((b) => { b.col('#6A4F45').cyl(0, 0, 0, 0.2, 0.08, 3.4, 3); }));

  {
    const R = rng(7);
    const rock = (n, m) => make((b) => { b.tint(1).blob(0, 0.45, 0, 1.25, 0.85, 1.0, n, m, 0.22, R); });
    P.rock = [rock(6, 4), rock(5, 3), rock(4, 3)];
    P.crag = [
      make((b) => {
        b.tint(1).blob(0, 1.4, 0, 1.5, 2.3, 1.3, 6, 4, 0.2, R);
        b.tint(1, 0.9).blob(1.3, 0.8, 0.5, 1.1, 1.3, 1.0, 5, 3, 0.2, R);
        b.tint(1, 1.06).blob(-0.9, 0.7, -0.7, 0.9, 1.0, 1.0, 5, 3, 0.2, R);
      }),
      make((b) => { b.tint(1).blob(0, 1.3, 0, 1.9, 2.2, 1.6, 5, 3, 0.2, R); }),
    ];
    P.crag.push(P.crag[1]);
  }

  P.haystack = [make((b) => { b.tint(1).cyl(0, 0, 0, 1.25, 1.15, 1.1, 7).blob(0, 1.1, 0, 1.15, 0.85, 1.15, 7, 3); })];
  P.haystack.push(P.haystack[0], P.haystack[0]);
  P.sheep = [make((b) => {
    b.col('#FBF7EC').blob(0, 0.62, 0, 0.42, 0.36, 0.62, 5, 3);
    b.col('#3A3238').cbox(0, 0.72, 0.66, 0.14, 0.14, 0.17);
    b.col('#3A3238').cbox(0.2, 0.16, 0.3, 0.05, 0.16, 0.05).cbox(-0.2, 0.16, 0.3, 0.05, 0.16, 0.05).cbox(0.2, 0.16, -0.3, 0.05, 0.16, 0.05).cbox(-0.2, 0.16, -0.3, 0.05, 0.16, 0.05);
  })];
  P.sheep.push(make((b) => { b.col('#FBF7EC').blob(0, 0.6, 0, 0.45, 0.4, 0.65, 4, 3); }), null);

  // ---------------------------------------------------------------- buildings
  P.cottage = [
    make((b) => {
      const R = rng(21), w = 3.3, d = 4.5, h = 2.9;
      b.tint(1).box(-w, -0.6, -d, w, h, d, 4 | 8);
      b.tint(1, 0.93).gables(-w, w, h, -d, d, 2.6);
      b.tint(2).roof(-w, w, h, -d, d, 2.6, 0.5);
      b.col('#9A6A52').box(1.3, h + 0.5, -1.4, 2.1, h + 3.2, -0.6);
      b.tint(3).panelX(w, 1, 0, 2.05, -0.5, 0.5);
      for (const z of [-3.0, 2.4]) { lit(b, R); b.panelX(w, 1, 1.1, 2.1, z - 0.6, z + 0.6); }
      for (const z of [-2.6, 0, 2.6]) { (R() < 0.6 ? lit(b, R) : dark(b)); b.panelX(-w, -1, 1.1, 2.1, z - 0.6, z + 0.6); }
      lit(b, R); b.panelZ(d, 1, -0.7, 0.7, 1.1, 2.1);
      dark(b); b.panelZ(-d, -1, -0.7, 0.7, 1.1, 2.1);
      b.emis(0);
    }),
    make((b) => {
      const w = 3.3, d = 4.5, h = 2.9;
      b.tint(1).box(-w, -0.6, -d, w, h, d, 4 | 8);
      b.tint(1, 0.93).gables(-w, w, h, -d, d, 2.6);
      b.tint(2).roof(-w, w, h, -d, d, 2.6, 0.5);
      b.col(WIN[0]).emis(0.2).panelX(w, 1, 1.1, 2.1, 1.6, 3.0).panelX(-w, -1, 1.1, 2.1, -1.2, 0.2);
      b.emis(0);
    }),
  ];
  P.cottage.push(P.cottage[1]);

  P.barn = [
    make((b) => {
      const w = 5, d = 7.5, h = 4.6;
      b.tint(1).box(-w, -0.6, -d, w, h, d, 4 | 8);
      b.tint(1, 0.92).gables(-w, w, h, -d, d, 3.4);
      b.tint(2).roof(-w, w, h, -d, d, 3.4, 0.5);
      b.tint(3).panelZ(d, 1, -1.9, 1.9, 0, 3.6).panelZ(-d, -1, -1.9, 1.9, 0, 3.6);
      b.tint(3).panelX(w, 1, 2.2, 3.2, -4, -2.6).panelX(w, 1, 2.2, 3.2, 2.6, 4);
    }),
  ];
  P.barn.push(P.barn[0], P.barn[0]);

  P.silo = [
    make((b) => {
      b.tint(1).cyl(0, -0.5, 0, 2.1, 2.1, 10.5, 9);
      b.tint(2).cyl(0, 10, 0, 2.2, 0.3, 1.9, 9).blob(0, 11.9, 0, 0.35, 0.3, 0.35, 5, 3);
      b.tint(1, 0.86).cyl(0, 3.2, 0, 2.16, 2.16, 0.3, 9).cyl(0, 6.6, 0, 2.16, 2.16, 0.3, 9);
    }),
  ];
  P.silo.push(P.silo[0], P.silo[0]);

  P.church = [
    make((b) => {
      const R = rng(31);
      b.tint(1).box(-3.6, -0.6, -8, 3.6, 5.2, 6, 4 | 8);
      b.tint(1, 0.93).gables(-3.6, 3.6, 5.2, -8, 6, 3.6);
      b.tint(2).roof(-3.6, 3.6, 5.2, -8, 6, 3.6, 0.4);
      b.tint(1).box(-2.3, -0.6, 6, 2.3, 12.5, 10.4, 4);
      b.tint(2).cyl(0, 12.5, 8.2, 3.3, 0, 8.5, 4, false, false, Math.PI / 4);
      for (const z of [-5.5, -2.2, 1.1, 4.2]) {
        lit(b, R); b.panelX(3.6, 1, 1.4, 4.0, z - 0.55, z + 0.55);
        lit(b, R); b.panelX(-3.6, -1, 1.4, 4.0, z - 0.55, z + 0.55);
      }
      b.col('#FFF3C8').emis(1).panelZ(10.4, 1, -0.75, 0.75, 9.3, 10.8);
      b.emis(0).tint(3).panelZ(10.4, 1, -0.9, 0.9, 0, 2.6);
    }),
  ];
  P.church.push(P.church[0], P.church[0]);

  P.windmill = [
    make((b) => {
      const R = rng(41);
      b.tint(1).cyl(0, -0.6, 0, 2.9, 1.8, 10.2, 8);
      b.tint(2).cyl(0, 9.6, 0, 2.15, 0.2, 2.5, 8);
      b.tint(3).panelZ(2.75, 1, -0.6, 0.6, 0, 2.2);
      lit(b, R); b.panelZ(2.3, 1, -0.4, 0.4, 5.0, 6.0);
      b.emis(0).col('#5A4636').cbox(0, 9.9, 2.0, 0.18, 0.18, 0.7);
    }),
  ];
  P.windmill.push(P.windmill[0], P.windmill[0]);
  // the sails: hub at the origin, turning about +Z
  P.sails = make((b) => {
    for (let i = 0; i < 4; i++) {
      b.push().rotZ((i * Math.PI) / 2);
      b.col('#5A4636').cbox(0, 3.3, 0, 0.09, 3.3, 0.09);
      b.col('#F6EEDC').quad(0.12, 1.3, 0.05, 1.5, 1.3, 0.05, 1.5, 6.4, 0.05, 0.12, 6.4, 0.05);
      b.col('#D9CDB4').quad(0.12, 1.3, -0.05, 0.12, 6.4, -0.05, 1.5, 6.4, -0.05, 1.5, 1.3, -0.05);
      b.pop();
    }
    b.col('#5A4636').cbox(0, 0, 0, 0.3, 0.3, 0.25);
  });

  P.windpump = [
    make((b) => {
      b.col('#7A6A5C');
      for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        b.quad(sx * 1.2, -0.5, sz * 1.2, sx * 1.2 + 0.14, -0.5, sz * 1.2, sx * 0.25 + 0.14, 8.6, sz * 0.25, sx * 0.25, 8.6, sz * 0.25);
        b.quad(sx * 1.2, -0.5, sz * 1.2, sx * 1.2, -0.5, sz * 1.2 + 0.14, sx * 0.25, 8.6, sz * 0.25 + 0.14, sx * 0.25, 8.6, sz * 0.25);
      }
      b.cbox(0, 3.0, 0, 0.85, 0.06, 0.85).cbox(0, 6.0, 0, 0.5, 0.06, 0.5);
      b.col('#B5463A').quad(0, 8.4, -0.3, 0, 9.5, -2.4, 0, 8.3, -2.4, 0, 8.9, -0.3);
    }),
  ];
  P.windpump.push(P.windpump[0], null);
  P.pumpRotor = make((b) => {
    for (let i = 0; i < 10; i++) {
      b.push().rotZ((i / 10) * 6.2832);
      b.col(i & 1 ? '#E9E2D2' : '#C9C0B0').quad(-0.12, 0.3, 0, 0.12, 0.3, 0, 0.42, 1.7, 0, -0.3, 1.7, 0);
      b.pop();
    }
    b.col('#5A4636').cbox(0, 0, 0, 0.2, 0.2, 0.12);
  });

  P.lighthouse = [
    make((b) => {
      const r = (y) => lerp(2.3, 1.45, y / 15);
      for (let i = 0; i < 5; i++) b.tint(i & 1 ? 2 : 1).cyl(0, i * 3 - 0.6, 0, r(i * 3), r(i * 3 + 3), 3, 9);
      b.col('#3A3A48').cyl(0, 14.4, 0, 2.1, 2.1, 0.3, 9, true, true);
      b.col('#FFF2B8').emis(1).cyl(0, 14.7, 0, 1.05, 1.05, 1.9, 8);
      b.emis(0).tint(2).cyl(0, 16.6, 0, 1.4, 0.1, 1.4, 8);
    }),
  ];
  P.lighthouse.push(P.lighthouse[0], P.lighthouse[0]);

  P.chalet = [
    make((b) => {
      const R = rng(51), w = 4.6, d = 3.8;
      b.col('#F1EDE2').box(-w, -0.8, -d, w, 2.4, d, 4 | 8);
      b.tint(1).box(-w - 0.1, 2.4, -d - 0.1, w + 0.1, 5.0, d + 0.1, 4 | 8);
      b.tint(1, 0.9).gables(-w - 0.1, w + 0.1, 5.0, -d - 0.1, d + 0.1, 2.2);
      b.tint(2).roof(-w - 0.1, w + 0.1, 5.0, -d - 0.1, d + 0.1, 2.2, 1.3);
      b.tint(1, 0.78).box(-w, 2.4, d, w, 2.6, d + 1.0).box(-w, 3.3, d + 0.9, w, 3.42, d + 1.0);
      for (const x of [-2.9, -0.9, 1.1, 3.0]) {
        (R() < 0.75 ? lit(b, R) : dark(b)); b.panelZ(d + 0.1, 1, x - 0.55, x + 0.55, 3.0, 4.3);
        (R() < 0.5 ? lit(b, R) : dark(b)); b.panelZ(d, 1, x - 0.55, x + 0.55, 0.6, 1.8);
      }
      b.emis(0);
    }),
  ];
  P.chalet.push(P.chalet[0], P.chalet[0]);

  P.cabin = [
    make((b) => {
      const R = rng(61), w = 2.7, d = 3.4, h = 2.5;
      b.tint(1).box(-w, -0.6, -d, w, h, d, 4 | 8);
      b.tint(1, 0.9).gables(-w, w, h, -d, d, 2.2);
      b.tint(2).roof(-w, w, h, -d, d, 2.2, 0.55);
      b.col('#7A6258').box(-1.9, h + 0.4, 1.0, -1.2, h + 2.7, 1.7);
      b.tint(3).panelX(w, 1, 0, 1.95, -0.45, 0.45);
      b.col('#FFD27A').emis(0.08).panelX(w, 1, 1.0, 1.9, 1.2, 2.3).panelX(w, 1, 1.0, 1.9, -2.4, -1.3);
      lit(b, R); b.panelZ(d, 1, -0.6, 0.6, 1.0, 1.9);
      lit(b, R); b.panelX(-w, -1, 1.0, 1.9, -0.6, 0.6);
      b.emis(0);
    }),
  ];
  P.cabin.push(P.cabin[0], P.cabin[0]);

  // whitewashed coast houses: stacked cubes, flat or tiled roofs
  P.casa = [
    make((b) => {
      const R = rng(71);
      b.tint(1).box(-3.4, -0.8, -3.2, 3.4, 3.3, 3.2, 4);
      b.tint(1, 0.96).box(-3.4, 3.3, -3.2, 0.4, 6.0, 1.2, 4);
      b.tint(2).box(-3.6, 6.0, -3.4, 0.6, 6.25, 1.4);
      b.tint(3).panelX(3.4, 1, 0, 2.0, -0.5, 0.5).panelZ(3.2, 1, -2.4, -1.4, 1.0, 2.1);
      lit(b, R); b.panelX(3.4, 1, 1.1, 2.1, 1.3, 2.3);
      lit(b, R); b.panelZ(3.2, 1, 0.9, 1.9, 1.0, 2.1);
      lit(b, R); b.panelX(0.4, 1, 4.0, 5.1, -1.6, -0.5);
      dark(b); b.panelX(-3.4, -1, 1.1, 2.1, -0.6, 0.6).panelX(-3.4, -1, 4.0, 5.1, -1.2, -0.1);
      b.emis(0);
    }),
    make((b) => {
      const R = rng(72);
      b.tint(1).box(-2.8, -0.8, -3.8, 2.8, 3.1, 3.8, 4 | 8);
      b.tint(1, 0.95).gables(-2.8, 2.8, 3.1, -3.8, 3.8, 1.3);
      b.tint(2).roof(-2.8, 2.8, 3.1, -3.8, 3.8, 1.3, 0.35);
      b.tint(3).panelX(2.8, 1, 0, 2.0, -0.5, 0.5);
      lit(b, R); b.panelX(2.8, 1, 1.1, 2.1, 1.6, 2.7);
      lit(b, R); b.panelX(2.8, 1, 1.1, 2.1, -2.7, -1.6);
      dark(b); b.panelX(-2.8, -1, 1.1, 2.1, -0.6, 0.6);
      b.emis(0);
    }),
  ];
  P.casa.push(P.casa[1]);

  P.watertower = [
    make((b) => {
      b.col('#6A4F40');
      for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) b.cbox(sx * 1.3, 2.6, sz * 1.3, 0.14, 3.2, 0.14);
      b.cbox(0, 2.6, 1.3, 1.3, 0.07, 0.07).cbox(0, 2.6, -1.3, 1.3, 0.07, 0.07).cbox(1.3, 2.6, 0, 0.07, 0.07, 1.3).cbox(-1.3, 2.6, 0, 0.07, 0.07, 1.3);
      b.tint(1).cyl(0, 5.8, 0, 2.0, 2.0, 2.8, 9, false, true);
      b.tint(2).cyl(0, 8.6, 0, 2.2, 0.1, 1.2, 9);
      b.tint(1, 0.8).cyl(0, 6.6, 0, 2.05, 2.05, 0.2, 9).cyl(0, 7.7, 0, 2.05, 2.05, 0.2, 9);
    }),
  ];
  P.watertower.push(P.watertower[0], P.watertower[0]);

  // ---------------------------------------------------------------- boats
  const hull = (b, w, l, h) => {
    b.quad(-w, 0, -l * 0.7, -w, h, -l * 0.7, -w, h, l * 0.45, -w * 0.8, 0, l * 0.4);
    b.quad(w * 0.8, 0, l * 0.4, w, h, l * 0.45, w, h, -l * 0.7, w, 0, -l * 0.7);
    b.quad(w, 0, -l * 0.7, w, h, -l * 0.7, -w, h, -l * 0.7, -w, 0, -l * 0.7);
    b.tri(-w, h, l * 0.45, 0, h, l, -w * 0.8, 0, l * 0.4);
    b.tri(0, h, l, w, h, l * 0.45, w * 0.8, 0, l * 0.4);
    b.tri(-w * 0.8, 0, l * 0.4, 0, h, l, w * 0.8, 0, l * 0.4);
  };
  P.sailboat = [
    make((b) => {
      b.tint(1); hull(b, 1.0, 3.4, 0.8);
      b.col('#E9E2D0').quad(-1.0, 0.8, -2.38, 1.0, 0.8, -2.38, 1.0, 0.8, 1.5, -1.0, 0.8, 1.5).tri(-1.0, 0.8, 1.5, 1.0, 0.8, 1.5, 0, 0.8, 3.4);
      b.col('#6B4A35').cyl(0, 0.8, 0.4, 0.07, 0.05, 6.4, 4);
      b.sway(0.25, 1, 8);
      b.col('#FFFDF4').tri(0.03, 1.5, 0.3, 0.03, 7.0, 0.3, 0.03, 1.5, -2.6);
      b.tint(2).tri(0.03, 1.4, 0.55, 0.03, 6.2, 0.5, 0.03, 1.4, 3.1);
    }),
  ];
  P.sailboat.push(P.sailboat[0], P.sailboat[0]);
  P.rowboat = [make((b) => { b.tint(1); hull(b, 0.62, 2.1, 0.5); b.col('#D9C7A4').quad(-0.62, 0.34, -1.47, 0.62, 0.34, -1.47, 0.62, 0.34, 0.9, -0.62, 0.34, 0.9); })];
  P.rowboat.push(P.rowboat[0], null);

  // ---------------------------------------------------------------- the city: towers with window grids
  function tower(seed, hw, hd, H, style, far) {
    return make((b) => {
      const R = rng(seed);
      const shaft = (x0, z0, x1, z1, y0, y1, k) => {
        b.tint(1, k).emis(0).box(x0, y0, z0, x1, y1, z1, 4);
        const fl = far ? 6.8 : 3.4, pitch = far ? 4.8 : 2.4, wh = far ? 3.6 : 1.8, ww = far ? 2.8 : 1.3;
        const floors = Math.floor((y1 - y0 - 1.6) / fl);
        for (let f = 0; f < floors; f++) {
          const wy0 = y0 + 1.5 + f * fl, wy1 = wy0 + wh;
          const nz = Math.floor((z1 - z0 - 1.0) / pitch), nx = Math.floor((x1 - x0 - 1.0) / pitch);
          const oz = (z0 + z1) / 2 - ((nz - 1) * pitch) / 2, ox = (x0 + x1) / 2 - ((nx - 1) * pitch) / 2;
          for (let i = 0; i < nz; i++) {
            const c = oz + i * pitch;
            (R() < 0.66 ? lit(b, R) : dark(b)); b.panelX(x1, 1, wy0, wy1, c - ww / 2, c + ww / 2);
            (R() < 0.66 ? lit(b, R) : dark(b)); b.panelX(x0, -1, wy0, wy1, c - ww / 2, c + ww / 2);
          }
          for (let i = 0; i < nx; i++) {
            const c = ox + i * pitch;
            (R() < 0.66 ? lit(b, R) : dark(b)); b.panelZ(z1, 1, c - ww / 2, c + ww / 2, wy0, wy1);
            (R() < 0.66 ? lit(b, R) : dark(b)); b.panelZ(z0, -1, c - ww / 2, c + ww / 2, wy0, wy1);
          }
        }
        b.emis(0);
      };
      if (style === 0) {                       // plain slab with a cornice
        shaft(-hw, -hd, hw, hd, -0.6, H, 1);
        b.tint(2).box(-hw - 0.3, H, -hd - 0.3, hw + 0.3, H + 0.5, hd + 0.3);
        b.tint(1, 0.8).box(-hw * 0.3, H + 0.5, -hd * 0.3, hw * 0.3, H + 2.2, hd * 0.2);
      } else if (style === 1) {                // stepped deco tower with a lit spire
        const h1 = H * 0.55, h2 = H * 0.85;
        shaft(-hw, -hd, hw, hd, -0.6, h1, 1);
        shaft(-hw * 0.72, -hd * 0.72, hw * 0.72, hd * 0.72, h1, h2, 0.93);
        shaft(-hw * 0.46, -hd * 0.46, hw * 0.46, hd * 0.46, h2, H, 0.86);
        b.tint(2).box(-hw * 0.5, H, -hd * 0.5, hw * 0.5, H + 0.5, hd * 0.5);
        b.tint(2).cyl(0, H + 0.5, 0, Math.min(hw, hd) * 0.3, 0.12, 6.5, 4, false, false, Math.PI / 4);
        b.col('#FFE9A8').emis(1).cbox(0, H + 7.3, 0, 0.28, 0.4, 0.28);
      } else if (style === 2) {                // twin-block
        shaft(-hw, -hd, hw * 0.1, hd, -0.6, H, 1);
        shaft(hw * 0.1, -hd * 0.7, hw, hd * 0.7, -0.6, H * 0.62, 0.9);
        b.tint(2).box(-hw - 0.2, H, -hd - 0.2, hw * 0.1 + 0.2, H + 0.45, hd + 0.2);
        b.col('#4A4468').cyl(-hw * 0.45, H + 0.45, 0, 1.5, 1.5, 2.4, 7, true);
      } else {                                 // works: saw-tooth sheds and a stack
        b.tint(1).box(-hw, -0.6, -hd, hw, 6.5, hd, 4);
        for (let i = 0; i < 4; i++) {
          const z0 = -hd + (i * 2 * hd) / 4, z1 = z0 + (2 * hd) / 4;
          b.tint(2).quad(-hw, 6.5, z0, hw, 6.5, z0, hw, 9.0, z1, -hw, 9.0, z1);
          b.col(WIN[i & 3]).emis(0.12 + 0.1 * i).quad(-hw, 6.5, z1, -hw, 9.0, z1, hw, 9.0, z1, hw, 6.5, z1);
          b.emis(0);
        }
        lit(b, R); b.panelX(hw, 1, 1.4, 4.4, -hd + 2, hd - 2);
        b.emis(0).tint(1, 0.8).cyl(hw * 0.5, -0.6, -hd * 0.55, 1.5, 1.0, H, 8);
        b.col('#FF6A4A').emis(1).cyl(hw * 0.5, H - 0.6, -hd * 0.55, 1.05, 1.05, 0.5, 8, true);
        b.emis(0);
      }
    });
  }
  const specs = [
    [9, 10, 13, 0], [8, 11, 18, 0], [10, 10, 24, 2], [9, 11, 30, 0], [10, 11, 38, 1], [9, 9, 48, 1], [10, 10, 60, 1], [11, 12, 22, 3],
  ];
  P.towers = specs.map((s, i) => [tower(500 + i, s[0], s[1], s[2], s[3], false), tower(600 + i, s[0], s[1], s[2], s[3], true)]);
  P.towerSpecs = specs;

  // ---------------------------------------------------------------- trackside furniture
  P.pole = make((b) => {
    b.col('#5A4636').cyl(0, -1.2, 0, 0.13, 0.1, 8.6, 4);
    b.cbox(0, 6.6, 0, 1.05, 0.07, 0.07).cbox(0, 5.9, 0, 0.8, 0.07, 0.07);
    b.col('#E9F1EE');
    for (const x of [-0.9, -0.35, 0.35, 0.9]) b.cbox(x, 6.78, 0, 0.05, 0.1, 0.05);
    for (const x of [-0.65, 0.65]) b.cbox(x, 6.08, 0, 0.05, 0.1, 0.05);
  });
  P.signal = make((b) => {
    b.col('#ECE7DA').cyl(0, -1, 0, 0.12, 0.1, 7.2, 5);
    b.col('#3A3A44').cbox(0, 6.3, 0, 0.16, 0.16, 0.16);
    b.col('#D8402B').quad(0.1, 5.75, 0.1, 1.9, 6.35, 0.1, 1.9, 6.75, 0.1, 0.1, 6.15, 0.1);
    b.col('#FFFDF4').quad(1.35, 6.17, 0.11, 1.6, 6.26, 0.11, 1.6, 6.66, 0.11, 1.35, 6.57, 0.11);
    b.col('#6AF0A0').emis(1).cbox(-0.24, 6.0, 0.12, 0.13, 0.13, 0.05);
    b.emis(0).col('#3A3A44').cbox(0, 3.0, 0, 0.3, 0.02, 0.3);
  });
  P.lamp = make((b) => {
    b.col('#3F4A4A').cyl(0, 0, 0, 0.08, 0.06, 3.6, 4);
    b.cbox(0, 3.6, 0.3, 0.04, 0.04, 0.3);
    b.col('#FFF1C0').emis(1).blob(0, 3.5, 0.6, 0.2, 0.24, 0.2, 5, 3);
    b.emis(0);
  });
  P.bench = make((b) => {
    b.col('#7A4A34').cbox(0, 0.45, 0, 0.9, 0.04, 0.22).cbox(0, 0.75, -0.2, 0.9, 0.2, 0.03);
    b.col('#3F4A4A').cbox(-0.75, 0.22, 0, 0.04, 0.22, 0.2).cbox(0.75, 0.22, 0, 0.04, 0.22, 0.2);
  });
  P.person = make((b) => {
    b.tint(1).cyl(0, 0, 0, 0.2, 0.17, 1.05, 5);
    b.tint(1, 0.82).cyl(0, 1.05, 0, 0.19, 0.12, 0.4, 5);
    b.col('#EBC7A8').blob(0, 1.6, 0, 0.13, 0.15, 0.13, 5, 3);
    b.tint(2).cyl(0, 1.7, 0, 0.19, 0.13, 0.1, 5, true);
  });
  P.milepost = make((b) => { b.col('#F4EFE2').cbox(0, 0.5, 0, 0.1, 0.6, 0.1); b.col('#2B2B33').cbox(0, 0.9, 0, 0.105, 0.08, 0.105); });
  P.fencepost = make((b) => { b.tint(1).cbox(0, 0.45, 0, 0.06, 0.65, 0.06); });
  // station building: a long low hall with a clock gable, walls slot 1, roof slot 2, trim slot 3
  P.station = make((b) => {
    const R = rng(81), w = 3.6, d = 9, h = 3.6;
    b.tint(1).box(-w, 0, -d, w, h, d, 4 | 8);
    b.tint(1, 0.93).gables(-w, w, h, -d, d, 2.4);
    b.tint(2).roof(-w, w, h, -d, d, 2.4, 0.7);
    b.tint(1).box(-w - 1.2, 0, -2.2, -w, h + 2.6, 2.2, 4 | 2);
    b.tint(2).quad(-w - 1.5, h + 2.5, -2.6, -w + 0.2, h + 2.5, -2.6, -w + 0.2, h + 2.5, 2.6, -w - 1.5, h + 2.5, 2.6);
    b.tint(2).cyl(-w - 0.6, h + 2.5, 0, 2.2, 0, 2.0, 4, false, false, Math.PI / 4);
    b.col('#FFF8E0').emis(1).panelX(-w - 1.2, -1, h + 0.7, h + 2.0, -0.65, 0.65);
    b.emis(0).tint(3).panelX(-w - 1.2, -1, 0, 2.3, -0.7, 0.7);
    for (const z of [-7, -4.6, 4.6, 7]) { lit(b, R); b.panelX(-w, -1, 1.2, 2.6, z - 0.7, z + 0.7); }
    for (const z of [-7, -4.6, -2.2, 0.2, 2.6, 5, 7.4]) { (R() < 0.7 ? lit(b, R) : dark(b)); b.panelX(w, 1, 1.2, 2.6, z - 0.7, z + 0.7); }
    b.emis(0).col('#8A5A44').box(1.4, h + 0.8, 5.5, 2.2, h + 3.4, 6.3);
  });

  LL.protos = P;
})(window.LL);
