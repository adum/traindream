/* The Lithograph Limited — moving details: the locomotive's smoke (flat-shaded balls that
   swell, drift and shrink away), weather motes around the camera, and the sails of windmills. */
(function (LL) {
  'use strict';
  const G = LL.gfx, m4 = LL.m4;
  const MAXP = 112;

  // puff state (world space, doubles)
  const px = new Float64Array(MAXP), py = new Float64Array(MAXP), pz = new Float64Array(MAXP);
  const vx = new Float32Array(MAXP), vy = new Float32Array(MAXP), vz = new Float32Array(MAXP);
  const age = new Float32Array(MAXP), life = new Float32Array(MAXP), rad = new Float32Array(MAXP);
  const tone = new Float32Array(MAXP), kind = new Uint8Array(MAXP);
  let np = 0;
  const ibuf = new ArrayBuffer(MAXP * 20);
  const if32 = new Float32Array(ibuf), iu8 = new Uint8Array(ibuf);
  let puffVao = null, puffIbo = null, puffInst = null, puffTris = 0, shadowProg = null;
  let moteVao = null, moteN = 0;
  const R = LL.rng(77);
  const M = m4.create();

  // icosphere, one subdivision: 42 vertices, 80 faces
  function sphere() {
    const t = (1 + Math.sqrt(5)) / 2;
    let v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
    let f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    const norm = (p) => { const l = 1 / Math.hypot(p[0], p[1], p[2]); return [p[0] * l, p[1] * l, p[2] * l]; };
    v = v.map(norm);
    const cache = new Map();
    const mid = (a, b) => {
      const k = a < b ? a * 1000 + b : b * 1000 + a;
      if (cache.has(k)) return cache.get(k);
      v.push(norm([(v[a][0] + v[b][0]) / 2, (v[a][1] + v[b][1]) / 2, (v[a][2] + v[b][2]) / 2]));
      cache.set(k, v.length - 1);
      return v.length - 1;
    };
    const f2 = [];
    for (const [a, b, c] of f) {
      const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
      f2.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    return { pos: new Float32Array(v.flat()), idx: new Uint16Array(f2.flat()) };
  }

  const fx = {
    get count() { return np; },
    init(opts) {
      const gl = G.gl;
      const s = sphere();
      puffTris = s.idx.length;
      puffVao = gl.createVertexArray();
      gl.bindVertexArray(puffVao);
      const vb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vb);
      gl.bufferData(gl.ARRAY_BUFFER, s.pos, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
      puffInst = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, puffInst);
      gl.bufferData(gl.ARRAY_BUFFER, ibuf.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 20, 0); gl.vertexAttribDivisor(1, 1);
      gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 20, 16); gl.vertexAttribDivisor(2, 1);
      puffIbo = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, puffIbo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, s.idx, gl.STATIC_DRAW);
      gl.bindVertexArray(null);

      shadowProg = G.addProgram('puffShadow', `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec4 iPosR;
uniform mat4 uLightVP;
void main() { gl_Position = uLightVP * vec4(iPosR.xyz + aPos * iPosR.w, 1.0); }`, `#version 300 es
precision mediump float;
void main() {}`);

      // weather motes: one instanced quad
      moteN = opts.preview ? 320 : 640;
      const seeds = new Float32Array(moteN * 4);
      const r = LL.rng(31337);
      for (let i = 0; i < seeds.length; i++) seeds[i] = r();
      moteVao = gl.createVertexArray();
      gl.bindVertexArray(moteVao);
      const qb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, qb);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
      const sb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, sb);
      gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(1, 1);
      gl.bindVertexArray(null);
    },

    // kind 0: stack smoke, 1: whistle / cylinder steam (small, quick)
    emit(x, y, z, ux, uy, uz, r, lf, k) {
      let i = np;
      if (np >= MAXP) {
        // recycle the oldest
        let best = 0, bv = -1;
        for (let j = 0; j < np; j++) { const a = age[j] / life[j]; if (a > bv) { bv = a; best = j; } }
        i = best;
      } else np++;
      px[i] = x; py[i] = y; pz[i] = z; vx[i] = ux; vy[i] = uy; vz[i] = uz;
      age[i] = 0; life[i] = lf; rad[i] = r; tone[i] = R(); kind[i] = k || 0;
    },

    update(dt, wx, wz) {
      for (let i = 0; i < np; i++) {
        age[i] += dt;
        if (age[i] >= life[i]) {
          np--;
          px[i] = px[np]; py[i] = py[np]; pz[i] = pz[np]; vx[i] = vx[np]; vy[i] = vy[np]; vz[i] = vz[np];
          age[i] = age[np]; life[i] = life[np]; rad[i] = rad[np]; tone[i] = tone[np]; kind[i] = kind[np];
          i--;
          continue;
        }
        // drag toward the wind, buoyancy that tires
        const k = Math.exp(-dt * 1.9);
        vx[i] = wx + (vx[i] - wx) * k;
        vz[i] = wz + (vz[i] - wz) * k;
        vy[i] = 1.1 + (vy[i] - 1.1) * Math.exp(-dt * 1.2);
        px[i] += vx[i] * dt; py[i] += vy[i] * dt; pz[i] += vz[i] * dt;
      }
    },

    // write instances relative to the floating origin; day = 1 in daylight, 0 at night
    upload(ox, oz, night) {
      if (!np) return;
      const gl = G.gl;
      for (let i = 0; i < np; i++) {
        const a = age[i] / life[i];
        const grow = 1 - Math.exp(-age[i] * (kind[i] ? 5 : 2.4));
        const fade = a > 0.58 ? 1 - (a - 0.58) / 0.42 : 1;
        const r = rad[i] * (0.3 + 0.7 * grow) * (1 + 0.55 * a) * Math.sqrt(Math.max(fade, 0));
        const o = i * 5, ob = i * 20;
        if32[o] = px[i] - ox; if32[o + 1] = py[i]; if32[o + 2] = pz[i] - oz; if32[o + 3] = r;
        // smoke leaves the stack grey and bleaches as it thins; steam is white
        const w = kind[i] ? 1 : 0.72 + 0.28 * Math.min(1, age[i] / 0.9);
        const t = 0.94 + 0.06 * tone[i];
        const dim = 1;
        iu8[ob + 16] = 255 * w * t * dim; iu8[ob + 17] = 252 * w * t * dim; iu8[ob + 18] = 244 * (0.96 * w + 0.04) * t * dim; iu8[ob + 19] = 255;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, puffInst);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, iu8.subarray(0, np * 20));
    },
    drawPuffs() {
      if (!np) return;
      const gl = G.gl;
      gl.useProgram(G.prog.puff.p);
      gl.bindVertexArray(puffVao);
      gl.drawElementsInstanced(gl.TRIANGLES, puffTris, gl.UNSIGNED_SHORT, 0, np);
      G.stats.draws++; G.stats.tris += (puffTris / 3) * np;
    },
    drawPuffShadows(lightVP) {
      if (!np) return;
      const gl = G.gl;
      gl.useProgram(shadowProg.p);
      gl.uniformMatrix4fv(shadowProg.u.uLightVP, false, lightVP);
      gl.bindVertexArray(puffVao);
      gl.drawElementsInstanced(gl.TRIANGLES, puffTris, gl.UNSIGNED_SHORT, 0, np);
    },

    drawMotes(kindId, amount) {
      if (amount < 0.01 || !kindId) return;
      const gl = G.gl, p = G.prog.mote;
      gl.useProgram(p.p);
      gl.uniform4f(p.u.uP, kindId, amount, 0, 0);
      gl.bindVertexArray(moteVao);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, moteN);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      G.stats.draws++;
    },

    // windmill sails and wind-pump rotors on the visible tiles
    drawDyn(prog, planes, ox, oz, time) {
      const gl = G.gl, P = LL.protos;
      if (!fx.sails) {
        fx.sails = G.meshFromProto(P.sails);
        fx.rotor = G.meshFromProto(P.pumpRotor);
      }
      const TILE = LL.terrain.TILE;
      for (const t of LL.terrain.tiles.values()) {
        if (!t.dyn.length) continue;
        const x = t.x0 - ox, z = t.z0 - oz;
        if (!LL.boxVisible(planes, x - 8, t.ymin - 2, z - 8, x + TILE + 8, t.pmax + 8, z + TILE + 8)) continue;
        for (let i = 0; i < t.dyn.length; i++) {
          const d = t.dyn[i];
          const sails = d.kind === 'sails';
          const me = sails ? fx.sails : fx.rotor;
          const hy = sails ? 9.9 : 8.9, hz = sails ? 2.92 : 0.42;
          const a = time * (sails ? 0.55 : 2.6) + d.ph;
          const c = Math.cos(d.yaw), s = Math.sin(d.yaw), ca = Math.cos(a) * d.s, sa = Math.sin(a) * d.s;
          m4.basis(M, c * ca, sa, -s * ca, -c * sa, ca, s * sa, s * d.s, 0, c * d.s,
            d.x + hz * s * d.s - ox, d.y + hy * d.s, d.z + hz * c * d.s - oz);
          gl.uniformMatrix4fv(prog.u.uModel, false, M);
          gl.bindVertexArray(me.vao);
          gl.drawElements(gl.TRIANGLES, me.n, me.type, 0);
          G.stats.draws++;
        }
      }
    },
    reset() { np = 0; },
  };
  LL.fx = fx;
})(window.LL);
