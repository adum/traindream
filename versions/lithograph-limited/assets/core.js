/* The Lithograph Limited — core: scalar maths, noise, colour, matrices, WebGL helpers.
   Everything hangs off one global namespace, LL, shared by the classic scripts. */
(function (LL) {
  'use strict';

  // ---------------------------------------------------------------- scalars
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const sat = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, x) => {
    const t = sat((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const smoother = (t) => {
    t = sat(t);
    return t * t * t * (t * (t * 6 - 15) + 10);
  };
  // derivative of smoother()
  const smootherD = (t) => {
    if (t <= 0 || t >= 1) return 0;
    const u = t * (1 - t);
    return 30 * u * u;
  };
  // smooth bump: 1 at centre c, 0 beyond half-width w
  const bump = (x, c, w) => {
    const t = 1 - Math.abs(x - c) / w;
    return t <= 0 ? 0 : t * t * (3 - 2 * t);
  };

  // ---------------------------------------------------------------- random
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashI(ix, iy, seed) {
    let h = Math.imul(ix | 0, 0x27d4eb2d) ^ Math.imul(iy | 0, 0x165667b1) ^ Math.imul(seed | 0, 0x9e3779b1);
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
    h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
    return (h ^ (h >>> 15)) >>> 0;
  }
  const h01 = (ix, iy, seed) => hashI(ix, iy, seed) / 4294967296;

  // ---------------------------------------------------------------- noise
  const GX = new Float64Array([1, 0.7071, 0, -0.7071, -1, -0.7071, 0, 0.7071]);
  const GY = new Float64Array([0, 0.7071, 1, 0.7071, 0, -0.7071, -1, -0.7071]);

  // 2-D gradient noise, roughly in [-1, 1]
  function noise2(x, y, seed) {
    const xf = Math.floor(x), yf = Math.floor(y);
    const fx = x - xf, fy = y - yf;
    const x0 = xf | 0, y0 = yf | 0;
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
    const v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    let h = hashI(x0, y0, seed) >>> 29;
    const n00 = GX[h] * fx + GY[h] * fy;
    h = hashI(x0 + 1, y0, seed) >>> 29;
    const n10 = GX[h] * (fx - 1) + GY[h] * fy;
    h = hashI(x0, y0 + 1, seed) >>> 29;
    const n01 = GX[h] * fx + GY[h] * (fy - 1);
    h = hashI(x0 + 1, y0 + 1, seed) >>> 29;
    const n11 = GX[h] * (fx - 1) + GY[h] * (fy - 1);
    const a = n00 + (n10 - n00) * u;
    const b = n01 + (n11 - n01) * u;
    return (a + (b - a) * v) * 1.4142;
  }

  // 1-D gradient noise, roughly in [-1, 1]
  function noise1(x, seed) {
    const xf = Math.floor(x);
    const f = x - xf;
    const i = xf | 0;
    const g0 = h01(i, 7, seed) * 2 - 1;
    const g1 = h01(i + 1, 7, seed) * 2 - 1;
    const u = f * f * f * (f * (f * 6 - 15) + 10);
    return (g0 * f + (g1 * (f - 1) - g0 * f) * u) * 2.2;
  }

  function fbm(x, y, oct, seed) {
    let a = 1, s = 0, n = 0;
    for (let i = 0; i < oct; i++) {
      s += a * noise2(x, y, seed + i * 131);
      n += a;
      a *= 0.5;
      x = x * 2.03 + 17.1;
      y = y * 2.03 - 9.3;
    }
    return s / n;
  }

  // ridged multifractal in [0, 1]
  function ridged(x, y, oct, seed) {
    let a = 1, s = 0, n = 0, w = 1;
    for (let i = 0; i < oct; i++) {
      let r = 1 - Math.abs(noise2(x, y, seed + i * 97));
      r *= r;
      s += a * r * w;
      n += a;
      w = sat(r * 1.6);
      a *= 0.5;
      x = x * 2.07 + 31.7;
      y = y * 2.07 + 11.9;
    }
    return s / n;
  }

  // ---------------------------------------------------------------- colour
  function hex(h) {
    const n = parseInt(h.charAt(0) === '#' ? h.slice(1) : h, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const mulc = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

  // ---------------------------------------------------------------- matrices (column-major)
  const m4 = {
    create() {
      const m = new Float32Array(16);
      m[0] = m[5] = m[10] = m[15] = 1;
      return m;
    },
    identity(o) {
      o.fill(0);
      o[0] = o[5] = o[10] = o[15] = 1;
      return o;
    },
    perspective(o, fovy, aspect, n, f) {
      const t = 1 / Math.tan(fovy / 2);
      o.fill(0);
      o[0] = t / aspect;
      o[5] = t;
      o[10] = (f + n) / (n - f);
      o[11] = -1;
      o[14] = (2 * f * n) / (n - f);
      return o;
    },
    ortho(o, l, r, b, t, n, f) {
      o.fill(0);
      o[0] = 2 / (r - l);
      o[5] = 2 / (t - b);
      o[10] = -2 / (f - n);
      o[12] = -(r + l) / (r - l);
      o[13] = -(t + b) / (t - b);
      o[14] = -(f + n) / (f - n);
      o[15] = 1;
      return o;
    },
    // view matrix looking from eye toward target
    lookAt(o, ex, ey, ez, tx, ty, tz, ux, uy, uz) {
      let fx = tx - ex, fy = ty - ey, fz = tz - ez;
      let l = 1 / Math.hypot(fx, fy, fz);
      fx *= l; fy *= l; fz *= l;
      let sx = fy * uz - fz * uy, sy = fz * ux - fx * uz, sz = fx * uy - fy * ux;
      l = 1 / Math.hypot(sx, sy, sz);
      sx *= l; sy *= l; sz *= l;
      const vx = sy * fz - sz * fy, vy = sz * fx - sx * fz, vz = sx * fy - sy * fx;
      o[0] = sx; o[1] = vx; o[2] = -fx; o[3] = 0;
      o[4] = sy; o[5] = vy; o[6] = -fy; o[7] = 0;
      o[8] = sz; o[9] = vz; o[10] = -fz; o[11] = 0;
      o[12] = -(sx * ex + sy * ey + sz * ez);
      o[13] = -(vx * ex + vy * ey + vz * ez);
      o[14] = fx * ex + fy * ey + fz * ez;
      o[15] = 1;
      return o;
    },
    mul(o, a, b) {
      const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3], a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11], a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      for (let c = 0; c < 4; c++) {
        const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
        o[c * 4] = a00 * b0 + a10 * b1 + a20 * b2 + a30 * b3;
        o[c * 4 + 1] = a01 * b0 + a11 * b1 + a21 * b2 + a31 * b3;
        o[c * 4 + 2] = a02 * b0 + a12 * b1 + a22 * b2 + a32 * b3;
        o[c * 4 + 3] = a03 * b0 + a13 * b1 + a23 * b2 + a33 * b3;
      }
      return o;
    },
    // model matrix from basis vectors (right, up, forward) and position
    basis(o, rx, ry, rz, ux, uy, uz, fx, fy, fz, px, py, pz) {
      o[0] = rx; o[1] = ry; o[2] = rz; o[3] = 0;
      o[4] = ux; o[5] = uy; o[6] = uz; o[7] = 0;
      o[8] = fx; o[9] = fy; o[10] = fz; o[11] = 0;
      o[12] = px; o[13] = py; o[14] = pz; o[15] = 1;
      return o;
    },
    translation(o, x, y, z) {
      o.fill(0);
      o[0] = o[5] = o[10] = o[15] = 1;
      o[12] = x; o[13] = y; o[14] = z;
      return o;
    },
    // rotation about X by angle a, then translation
    rotXT(o, a, x, y, z) {
      const c = Math.cos(a), s = Math.sin(a);
      o.fill(0);
      o[0] = 1; o[5] = c; o[6] = s; o[9] = -s; o[10] = c; o[15] = 1;
      o[12] = x; o[13] = y; o[14] = z;
      return o;
    },
    // rotation about Y by angle a (heading: +Z toward +X), uniform scale s, then translation
    rotYT(o, a, s, x, y, z) {
      const c = Math.cos(a) * s, sn = Math.sin(a) * s;
      o.fill(0);
      o[0] = c; o[2] = -sn; o[5] = s; o[8] = sn; o[10] = c; o[15] = 1;
      o[12] = x; o[13] = y; o[14] = z;
      return o;
    },
  };

  // frustum planes (a,b,c,d)*6 from a view-projection matrix
  function frustumPlanes(vp, out) {
    const m = vp;
    const set = (i, a, b, c, d) => {
      const l = 1 / Math.hypot(a, b, c);
      out[i * 4] = a * l; out[i * 4 + 1] = b * l; out[i * 4 + 2] = c * l; out[i * 4 + 3] = d * l;
    };
    set(0, m[3] + m[0], m[7] + m[4], m[11] + m[8], m[15] + m[12]);
    set(1, m[3] - m[0], m[7] - m[4], m[11] - m[8], m[15] - m[12]);
    set(2, m[3] + m[1], m[7] + m[5], m[11] + m[9], m[15] + m[13]);
    set(3, m[3] - m[1], m[7] - m[5], m[11] - m[9], m[15] - m[13]);
    set(4, m[3] + m[2], m[7] + m[6], m[11] + m[10], m[15] + m[14]);
    set(5, m[3] - m[2], m[7] - m[6], m[11] - m[10], m[15] - m[14]);
    return out;
  }
  function boxVisible(pl, x0, y0, z0, x1, y1, z1) {
    for (let i = 0; i < 24; i += 4) {
      const a = pl[i], b = pl[i + 1], c = pl[i + 2];
      const d = a * (a > 0 ? x1 : x0) + b * (b > 0 ? y1 : y0) + c * (c > 0 ? z1 : z0) + pl[i + 3];
      if (d < 0) return false;
    }
    return true;
  }

  // ---------------------------------------------------------------- WebGL helpers
  // A program is started without asking how the compile went, so the browser is free to build it on
  // another thread (KHR_parallel_shader_compile); finishProgram asks, and collects the uniforms.
  function startProgram(gl, name, vs, fs) {
    const p = gl.createProgram(), shaders = [];
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
      shaders.push(s);
    }
    gl.linkProgram(p);
    return { p, u: {}, name, shaders, done: false };
  }
  function finishProgram(gl, prog) {
    if (prog.done) return prog;
    const p = prog.p;
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
      const logs = prog.shaders.map((s) => gl.getShaderInfoLog(s) || '').join('\n');
      console.error('[LL] shader program failed: ' + prog.name + '\n' + gl.getProgramInfoLog(p) + '\n' + logs);
      throw new Error('program ' + prog.name + ': ' + gl.getProgramInfoLog(p) + ' ' + logs);
    }
    for (const s of prog.shaders) { gl.detachShader(p, s); gl.deleteShader(s); }
    prog.shaders = null;
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(p, i);
      const loc = gl.getUniformLocation(p, info.name);
      if (loc) prog.u[info.name.replace(/\[0\]$/, '')] = loc;
    }
    const bi = gl.getUniformBlockIndex(p, 'Frame');
    if (bi !== gl.INVALID_INDEX) gl.uniformBlockBinding(p, bi, 0);
    prog.done = true;
    return prog;
  }

  Object.assign(LL, {
    clamp, sat, lerp, smooth, smoother, smootherD, bump,
    rng, hashI, h01, noise1, noise2, fbm, ridged,
    hex, mixc, mulc, m4, frustumPlanes, boxVisible,
    startProgram, finishProgram,
  });
})((window.LL = window.LL || {}));
