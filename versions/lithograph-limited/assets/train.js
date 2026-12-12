/* The Lithograph Limited — the train: a streamlined steam locomotive in vermilion and cream,
   its tender, two coaches and a round-tailed observation car. Each vehicle rides the line on
   two pivots, leans with the cant, and the driving wheels and coupling rods turn with speed. */
(function (LL) {
  'use strict';
  const { m4, rng } = LL;
  const T = LL.track, G = LL.gfx;

  const RED = '#D8402B', RED_D = '#B93425', RED_R = '#C93A27', CREAM = '#F6E7C4', DARK = '#2A2A33', DARK2 = '#3A3440';
  const BRASS = '#DDA83F', STEEL = '#B9BEC8', GLASSLIT = '#FFD98A';

  // half cross-section shared by every vehicle (x, y), bottom to roof centre
  const HALF = [[1.38, 0.55], [1.45, 0.78], [1.45, 1.55], [1.45, 2.65], [1.45, 3.02], [1.33, 3.4], [1.0, 3.67], [0.5, 3.82], [0, 3.87]];
  function sec(sx, sy) {
    const pts = [];
    for (let i = 0; i < 9; i++) pts.push([HALF[i][0] * sx, 0.55 + (HALF[i][1] - 0.55) * sy]);
    for (let i = 7; i >= 0; i--) pts.push([-HALF[i][0] * sx, 0.55 + (HALF[i][1] - 0.55) * sy]);
    return pts;
  }
  const band = (j) => (j === 16 ? -1 : j < 8 ? j : 15 - j);   // 0 skirt, 1 lower side, 2 window band, 3 upper side, 4-6 roof, 7 roof centre

  function wheel(b, x, y, z, r, w, col) {
    b.push().translate(x, y, z).rotZ(-Math.PI / 2);
    b.col(col || '#3A3A44').cyl(0, -w / 2, 0, r, r, w, 10, true, true);
    b.pop();
  }
  function bogie(b, z, r) {
    b.col(DARK).cbox(0, 0.52, z, 1.02, 0.13, 1.45);
    for (const dz of [-0.9, 0.9]) for (const sx of [-1, 1]) wheel(b, sx * 0.76, r, z + dz, r, 0.14);
  }

  function buildCoach(obs) {
    const b = new LL.Builder();
    const HL = 6.3;
    const rings = [];
    if (obs) {
      rings.push({ z: -HL, pts: sec(0.34, 0.97) }, { z: -HL + 0.3, pts: sec(0.58, 0.99) }, { z: -HL + 0.85, pts: sec(0.8, 1) },
        { z: -HL + 1.7, pts: sec(0.94, 1) }, { z: -HL + 2.8, pts: sec(1, 1) });
    } else {
      rings.push({ z: -HL, pts: sec(1, 1) });
    }
    rings.push({ z: HL, pts: sec(1, 1) });
    const nTail = obs ? 4 : 0;
    b.loft(rings, (i, j) => {
      const k = band(j);
      b.emis(0);
      if (k < 0) b.col(DARK);
      else if (k === 0) b.col(DARK2);
      else if (k === 1 || k === 3) b.col(RED);
      else if (k === 2) { if (i < nTail) b.col(GLASSLIT).emis(0.06); else b.col(CREAM); }
      else if (k === 7) b.col(CREAM);
      else b.col(RED_R);
    }, true, true, true);
    b.emis(0);
    // windows and doors
    const zs = obs ? [-2.5, -1.0, 0.5, 2.0, 3.5] : [-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2];
    const R = rng(obs ? 5 : 9);
    for (const sx of [-1, 1]) {
      for (const z of zs) {
        b.col(GLASSLIT).emis(0.05 + R() * 0.1).panelX(sx * 1.45, sx, 1.74, 2.5, z - 0.5, z + 0.5);
      }
      b.emis(0).col(RED_D).panelX(sx * 1.45, sx, 0.85, 2.9, 5.2, 5.95);
      b.col(GLASSLIT).emis(0.12).panelX(sx * 1.46, sx, 1.9, 2.5, 5.36, 5.8);
      b.emis(0);
      if (!obs) {
        b.col(RED_D).panelX(sx * 1.45, sx, 0.85, 2.9, -5.95, -5.2);
        b.col(GLASSLIT).emis(0.12).panelX(sx * 1.46, sx, 1.9, 2.5, -5.8, -5.36);
        b.emis(0);
      }
    }
    // gangways, roof vents, running gear
    b.col(DARK).cbox(0, 2.0, HL + 0.17, 0.7, 1.15, 0.2);
    if (!obs) b.col(DARK).cbox(0, 2.0, -HL - 0.17, 0.7, 1.15, 0.2);
    for (const z of [-3.6, -1.2, 1.2, 3.6]) b.col('#5E5866').cbox(0, 3.93, z, 0.17, 0.07, 0.32);
    b.col(DARK).cbox(0, 0.62, 0, 0.9, 0.16, 2.4);
    bogie(b, -4.3, 0.45); bogie(b, 4.3, 0.45);
    if (obs) {
      // the drumhead: a lit roundel on the tail, with red marker lamps
      b.push().translate(0, 2.05, -HL - 0.03).rotX(-Math.PI / 2);
      b.col(DARK).disc(0, 0, 0, 0.43, 12, 1);
      b.col('#FFE9A8').emis(1).disc(0, 0.02, 0, 0.35, 12, 1);
      b.col(RED).emis(1).disc(0, 0.04, 0, 0.19, 10, 1);
      b.pop();
      for (const sx of [-1, 1]) {
        b.push().translate(sx * 0.3, 3.15, -HL - 0.03).rotX(-Math.PI / 2);
        b.col('#FF4A3A').emis(1).disc(0, 0, 0, 0.09, 6, 1);
        b.pop();
      }
      b.emis(0);
    }
    return b.build();
  }

  function buildLoco() {
    const b = new LL.Builder();
    const RG = [[-6.8, 1, 1], [-2.6, 1, 1], [3.4, 1, 1], [4.2, 0.97, 0.965], [5.2, 0.88, 0.89], [6.0, 0.7, 0.77], [6.5, 0.46, 0.62], [6.8, 0.15, 0.42]];
    const rings = RG.map((r) => ({ z: r[0], pts: sec(r[1], r[2]) }));
    b.loft(rings, (i, j) => {
      const k = band(j);
      if (i === 1 && (k === 0 || k === 1)) return false;        // the valance is cut away over the driving wheels
      if (k < 0) b.col(DARK);
      else if (k === 0) b.col(RED_D);
      else if (k === 1 || k === 3) b.col(RED);
      else if (k === 2) b.col(CREAM);
      else if (k === 7) b.col(i < 2 ? RED_R : DARK2);
      else b.col(RED_R);
    }, true, true, true);
    // frames behind the wheels
    b.col(DARK).box(-0.62, 0.35, -2.7, 0.62, 1.75, 3.5);
    b.col(DARK2).box(-1.44, 1.5, -2.6, 1.44, 1.58, 3.4);
    // stack, dome, whistle, headlamp
    b.col(DARK).cyl(0, 3.78, 3.7, 0.36, 0.43, 0.46, 10, true);
    b.col(BRASS).cyl(0, 4.22, 3.7, 0.46, 0.46, 0.09, 10, true);
    b.col(BRASS).blob(0, 3.84, 1.5, 0.42, 0.33, 0.62, 8, 4);
    b.col(BRASS).cyl(0.5, 3.74, -2.3, 0.07, 0.07, 0.46, 5, true);
    b.col(RED_D).cbox(0, 3.3, 5.5, 0.26, 0.2, 0.34);
    b.push().translate(0, 3.3, 5.85).rotX(Math.PI / 2);
    b.col('#FFF6D0').emis(1).disc(0, 0, 0, 0.17, 9, 1);
    b.pop();
    b.emis(0);
    // cab windows glow with the fire
    for (const sx of [-1, 1]) {
      b.col('#FFB45A').emis(0.05).panelX(sx * 1.45, sx, 2.5, 3.0, -5.9, -4.5);
      b.emis(0).col(RED_D).cbox(sx * 1.3, 0.95, 4.35, 0.2, 0.36, 0.78);
    }
    b.col(DARK).cbox(0, 2.0, -6.97, 0.75, 1.2, 0.18);
    // carrying wheels
    b.col(DARK).cbox(0, 0.52, 5.1, 1.0, 0.13, 1.2);
    for (const z of [4.6, 5.6]) for (const sx of [-1, 1]) wheel(b, sx * 0.76, 0.45, z, 0.45, 0.14);
    for (const sx of [-1, 1]) wheel(b, sx * 0.76, 0.55, -3.8, 0.55, 0.14);
    return b.build();
  }

  function buildTender() {
    const b = new LL.Builder();
    const R = rng(17);
    b.loft([{ z: -3.4, pts: sec(1, 1) }, { z: 3.4, pts: sec(1, 1) }], (i, j) => {
      const k = band(j);
      if (k < 0) b.col(DARK);
      else if (k === 0) b.col(RED_D);
      else if (k === 1 || k === 3) b.col(RED);
      else if (k === 2) b.col(CREAM);
      else if (k >= 6) b.col(DARK2);
      else b.col(RED_R);
    }, true, true, true);
    b.col('#24242A').blob(0, 3.82, 0.9, 0.95, 0.3, 2.1, 7, 3, 0.18, R);
    b.col(BRASS).cyl(0, 3.84, -2.2, 0.3, 0.3, 0.08, 8, true);
    b.col(DARK).cbox(0, 2.0, 3.57, 0.7, 1.15, 0.2).cbox(0, 2.0, -3.57, 0.7, 1.15, 0.2);
    b.col(DARK).cbox(0, 0.55, 0, 1.0, 0.15, 2.9);
    for (const z of [-2.1, 0, 2.1]) for (const sx of [-1, 1]) wheel(b, sx * 0.76, 0.5, z, 0.5, 0.14);
    return b.build();
  }

  const RD = 0.9, PIN = 0.42;
  function buildDriver() {
    const b = new LL.Builder();
    for (const sx of [-1, 1]) {
      b.push().translate(sx * 0.8, 0, 0).rotZ(-Math.PI / 2);
      b.col(STEEL).cyl(0, -0.08, 0, RD, RD, 0.16, 14);
      b.col('#8F2A22').disc(0, 0.08, 0, RD - 0.07, 14, 1).disc(0, -0.08, 0, RD - 0.07, 14, -1);
      b.col(STEEL).disc(0, 0.085, 0, 0.2, 8, 1).disc(0, -0.085, 0, 0.2, 8, -1);
      b.pop();
      // crank pin and counterweight; the two sides are quartered
      const py = sx > 0 ? PIN : 0, pz = sx > 0 ? 0 : PIN;
      b.col(STEEL).cbox(sx * 0.93, py, pz, 0.05, 0.1, 0.1);
      b.col('#5E1E1A').cbox(sx * 0.895, -py * 1.2, -pz * 1.2, 0.012, sx > 0 ? 0.2 : 0.42, sx > 0 ? 0.42 : 0.2);
    }
    b.col(DARK).cbox(0, 0, 0, 0.8, 0.07, 0.07);
    return b.build();
  }
  function buildRod() {
    const b = new LL.Builder();
    b.col('#D2D6DE').cbox(0, 0, 0, 0.035, 0.075, 2.2);
    for (const z of [-1.95, 0, 1.95]) b.col(STEEL).cbox(0, 0, z, 0.045, 0.13, 0.13);
    return b.build();
  }

  // ---------------------------------------------------------------- consist
  const cars = [
    { key: 'loco', off: 0, pf: 4.6, pr: 2.6 },
    { key: 'tender', off: -10.7, pf: 2.1, pr: 2.1 },
    { key: 'coach', off: -21.0, pf: 4.3, pr: 4.3 },
    { key: 'coach', off: -34.3, pf: 4.3, pr: 4.3 },
    { key: 'obs', off: -47.6, pf: 4.3, pr: 4.3 },
  ];
  const DRV_Z = [-1.55, 0.4, 2.35];
  const mesh = {};
  const pa = {}, pb = {};
  const M = m4.create(), M2 = m4.create(), M3 = m4.create();

  const train = {
    s: 0, length: 60.7, tailOff: -53.9, frontOff: 6.8,
    stack: [0, 0, 0], whistle: [0, 0, 0], head: [0, 0, 0], headDir: [0, 0, 1], glow: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
    fwd: [0, 0, 1],
    init() {
      mesh.loco = G.meshFromProto(buildLoco());
      mesh.tender = G.meshFromProto(buildTender());
      mesh.coach = G.meshFromProto(buildCoach(false));
      mesh.obs = G.meshFromProto(buildCoach(true));
      mesh.driver = G.meshFromProto(buildDriver());
      mesh.rod = G.meshFromProto(buildRod());
      for (const c of cars) { c.p = [0, 0, 0]; c.r = [1, 0, 0]; c.u = [0, 1, 0]; c.f = [0, 0, 1]; }
    },
    // place every vehicle for the locomotive centre at arc length s
    place(s) {
      this.s = s;
      for (const c of cars) {
        const sc = s + c.off;
        T.pos(sc + c.pf, pa);
        T.pos(sc - c.pr, pb);
        let fx = pa.x - pb.x, fy = pa.y - pb.y, fz = pa.z - pb.z;
        const l = 1 / Math.hypot(fx, fy, fz);
        fx *= l; fy *= l; fz *= l;
        const t = c.pr / (c.pf + c.pr);
        c.p[0] = pb.x + (pa.x - pb.x) * t; c.p[1] = pb.y + (pa.y - pb.y) * t; c.p[2] = pb.z + (pa.z - pb.z) * t;
        const cant = (pa.cant + pb.cant) * 0.5 * 1.15;
        // up leaning into the curve, then an orthonormal frame around the forward axis
        const hx = fz, hz = -fx;                      // flat right
        const hl = 1 / Math.hypot(hx, hz);
        let ux = hx * hl * Math.sin(cant), uy = Math.cos(cant), uz = hz * hl * Math.sin(cant);
        let rx = uy * fz - uz * fy, ry = uz * fx - ux * fz, rz = ux * fy - uy * fx;
        const rl = 1 / Math.hypot(rx, ry, rz);
        rx *= rl; ry *= rl; rz *= rl;
        ux = fy * rz - fz * ry; uy = fz * rx - fx * rz; uz = fx * ry - fy * rx;
        c.r[0] = rx; c.r[1] = ry; c.r[2] = rz; c.u[0] = ux; c.u[1] = uy; c.u[2] = uz; c.f[0] = fx; c.f[1] = fy; c.f[2] = fz;
      }
      const L = cars[0];
      const at = (c, x, y, z, o) => {
        o[0] = c.p[0] + c.r[0] * x + c.u[0] * y + c.f[0] * z;
        o[1] = c.p[1] + c.r[1] * x + c.u[1] * y + c.f[1] * z;
        o[2] = c.p[2] + c.r[2] * x + c.u[2] * y + c.f[2] * z;
      };
      at(L, 0, 4.35, 3.7, this.stack);
      at(L, 0.5, 4.3, -2.3, this.whistle);
      at(L, 0, 3.3, 6.2, this.head);
      this.fwd[0] = L.f[0]; this.fwd[1] = L.f[1]; this.fwd[2] = L.f[2];
      const dl = 1 / Math.hypot(L.f[0], L.f[1] - 0.1, L.f[2]);
      this.headDir[0] = L.f[0] * dl; this.headDir[1] = (L.f[1] - 0.1) * dl; this.headDir[2] = L.f[2] * dl;
      at(cars[4], 0, 1.6, -6.0, this.glow[0]);
      at(cars[3], 0, 1.6, 0, this.glow[1]);
      at(cars[2], 0, 1.6, 6.3, this.glow[2]);
    },
    draw(prog, ox, oz) {
      const gl = G.gl;
      for (const c of cars) {
        m4.basis(M, c.r[0], c.r[1], c.r[2], c.u[0], c.u[1], c.u[2], c.f[0], c.f[1], c.f[2], c.p[0] - ox, c.p[1], c.p[2] - oz);
        gl.uniformMatrix4fv(prog.u.uModel, false, M);
        const me = mesh[c.key];
        gl.bindVertexArray(me.vao);
        gl.drawElements(gl.TRIANGLES, me.n, me.type, 0);
        G.stats.draws++; G.stats.tris += me.n / 3;
        if (c.key === 'loco') {
          const ph = this.s / RD;
          gl.bindVertexArray(mesh.driver.vao);
          for (const z of DRV_Z) {
            m4.rotXT(M2, ph, 0, RD, z);
            m4.mul(M3, M, M2);
            gl.uniformMatrix4fv(prog.u.uModel, false, M3);
            gl.drawElements(gl.TRIANGLES, mesh.driver.n, mesh.driver.type, 0);
          }
          gl.bindVertexArray(mesh.rod.vao);
          for (const sx of [-1, 1]) {
            const a = sx > 0 ? ph : ph + Math.PI / 2;
            m4.translation(M2, sx * 1.0, RD + PIN * Math.cos(a), DRV_Z[1] + PIN * Math.sin(a));
            m4.mul(M3, M, M2);
            gl.uniformMatrix4fv(prog.u.uModel, false, M3);
            gl.drawElements(gl.TRIANGLES, mesh.rod.n, mesh.rod.type, 0);
          }
          G.stats.draws += 5;
        }
      }
    },
  };
  LL.train = train;
})(window.LL);
