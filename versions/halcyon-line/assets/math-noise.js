(function () {
  'use strict';

  var HL = (window.HL = window.HL || {});

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(e0, e1, x) {
    var t = clamp((x - e0) / (e1 - e0 || 1e-6), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function smootherstep(e0, e1, x) {
    var t = clamp((x - e0) / (e1 - e0 || 1e-6), 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  function lerp3(out, a, b, t) {
    out[0] = a[0] + (b[0] - a[0]) * t;
    out[1] = a[1] + (b[1] - a[1]) * t;
    out[2] = a[2] + (b[2] - a[2]) * t;
    return out;
  }

  // Deterministic seeded PRNG (Mulberry32)
  function createRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Fast deterministic integer hash -> [0, 1)
  function hash2i(ix, iz) {
    var h = Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263) + 1442695041;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function hash2f(x, z) {
    return hash2i(Math.floor(x * 100), Math.floor(z * 100));
  }

  // Precomputed permutation table for fast gradient noise
  var PERM = new Uint8Array(512);
  var GRADX = new Float32Array(256);
  var GRADZ = new Float32Array(256);
  (function initNoise() {
    var rng = createRng(20261211);
    var p = new Uint8Array(256);
    for (var i = 0; i < 256; i++) p[i] = i;
    for (var j = 255; j > 0; j--) {
      var k = Math.floor(rng() * (j + 1));
      var tmp = p[j];
      p[j] = p[k];
      p[k] = tmp;
    }
    for (var m = 0; m < 512; m++) {
      PERM[m] = p[m & 255];
    }
    for (var n = 0; n < 256; n++) {
      var ang = (n / 256) * Math.PI * 2;
      GRADX[n] = Math.cos(ang);
      GRADZ[n] = Math.sin(ang);
    }
  })();

  // 2D Perlin-style gradient noise returning roughly [-1, 1]
  function noise2(x, z) {
    var xi = Math.floor(x);
    var zi = Math.floor(z);
    var xf = x - xi;
    var zf = z - zi;
    var X = xi & 255;
    var Z = zi & 255;

    var u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
    var v = zf * zf * zf * (zf * (zf * 6 - 15) + 10);

    var h00 = PERM[X + PERM[Z]];
    var h10 = PERM[X + 1 + PERM[Z]];
    var h01 = PERM[X + PERM[Z + 1]];
    var h11 = PERM[X + 1 + PERM[Z + 1]];

    var n00 = GRADX[h00] * xf + GRADZ[h00] * zf;
    var n10 = GRADX[h10] * (xf - 1) + GRADZ[h10] * zf;
    var n01 = GRADX[h01] * xf + GRADZ[h01] * (zf - 1);
    var n11 = GRADX[h11] * (xf - 1) + GRADZ[h11] * (zf - 1);

    var nx0 = n00 + u * (n10 - n00);
    var nx1 = n01 + u * (n11 - n01);
    return (nx0 + v * (nx1 - nx0)) * 1.4142;
  }

  // Domain-rotated multi-octave FBM to eliminate grid axis bias
  function fbm2(x, z, octaves) {
    var sum = 0;
    var amp = 0.5;
    var norm = 0;
    var px = x;
    var pz = z;
    var count = octaves || 4;
    for (var i = 0; i < count; i++) {
      sum += amp * noise2(px, pz);
      norm += amp;
      // Rotate ~37 deg and scale by ~2.03
      var nx = (px * 0.8 - pz * 0.6) * 2.03 + 17.13;
      var nz = (px * 0.6 + pz * 0.8) * 2.03 + 31.71;
      px = nx;
      pz = nz;
      amp *= 0.5;
    }
    return sum / norm;
  }

  // Sharp mountain ridge FBM returning [0, 1]
  function ridged2(x, z, octaves) {
    var sum = 0;
    var amp = 0.55;
    var weight = 1.0;
    var norm = 0;
    var px = x;
    var pz = z;
    var count = octaves || 4;
    for (var i = 0; i < count; i++) {
      var n = 1.0 - Math.abs(noise2(px, pz));
      n = n * n * weight;
      weight = clamp(n * 1.8, 0.15, 1.0);
      sum += n * amp;
      norm += amp;
      var nx = (px * 0.8 - pz * 0.6) * 2.07 + 11.3;
      var nz = (px * 0.6 + pz * 0.8) * 2.07 + 23.9;
      px = nx;
      pz = nz;
      amp *= 0.5;
    }
    return clamp(sum / norm, 0, 1);
  }

  // 4x4 column-major matrix helpers for WebGL2
  var mat4 = {
    create: function () {
      var m = new Float32Array(16);
      m[0] = 1; m[5] = 1; m[10] = 1; m[15] = 1;
      return m;
    },
    identity: function (out) {
      out.fill(0);
      out[0] = 1; out[5] = 1; out[10] = 1; out[15] = 1;
      return out;
    },
    multiply: function (out, a, b) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];

      var b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
      out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
      out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
      out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
      out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;

      b0 = b[4]; b1 = b[5]; b2 = b[6]; b3 = b[7];
      out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
      out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
      out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
      out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;

      b0 = b[8]; b1 = b[9]; b2 = b[10]; b3 = b[11];
      out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
      out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
      out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
      out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;

      b0 = b[12]; b1 = b[13]; b2 = b[14]; b3 = b[15];
      out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
      out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
      out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
      out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
      return out;
    },
    perspective: function (out, fovy, aspect, near, far) {
      var f = 1.0 / Math.tan(fovy * 0.5);
      var nf = 1.0 / (near - far);
      out.fill(0);
      out[0] = f / aspect;
      out[5] = f;
      out[10] = (far + near) * nf;
      out[11] = -1;
      out[14] = 2 * far * near * nf;
      return out;
    },
    ortho: function (out, left, right, bottom, top, near, far) {
      var lr = 1 / (left - right);
      var bt = 1 / (bottom - top);
      var nf = 1 / (near - far);
      out.fill(0);
      out[0] = -2 * lr;
      out[5] = -2 * bt;
      out[10] = 2 * nf;
      out[12] = (left + right) * lr;
      out[13] = (top + bottom) * bt;
      out[14] = (far + near) * nf;
      out[15] = 1;
      return out;
    },
    lookAt: function (out, eye, center, up) {
      var zx = eye[0] - center[0];
      var zy = eye[1] - center[1];
      var zz = eye[2] - center[2];
      var len = Math.hypot(zx, zy, zz);
      if (len < 1e-6) {
        return mat4.identity(out);
      }
      zx /= len; zy /= len; zz /= len;

      var xx = up[1] * zz - up[2] * zy;
      var xy = up[2] * zx - up[0] * zz;
      var xz = up[0] * zy - up[1] * zx;
      len = Math.hypot(xx, xy, xz);
      if (len < 1e-6) {
        xx = 1; xy = 0; xz = 0;
      } else {
        xx /= len; xy /= len; xz /= len;
      }

      var yx = zy * xz - zz * xy;
      var yy = zz * xx - zx * xz;
      var yz = zx * xy - zy * xx;

      out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
      out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
      out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
      out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
      out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
      out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
      out[15] = 1;
      return out;
    },
    invert: function (out, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];

      var b00 = a00 * a11 - a01 * a10;
      var b01 = a00 * a12 - a02 * a10;
      var b02 = a00 * a13 - a03 * a10;
      var b03 = a01 * a12 - a02 * a11;
      var b04 = a01 * a13 - a03 * a11;
      var b05 = a02 * a13 - a03 * a12;
      var b06 = a20 * a31 - a21 * a30;
      var b07 = a20 * a32 - a22 * a30;
      var b08 = a20 * a33 - a23 * a30;
      var b09 = a21 * a32 - a22 * a31;
      var b10 = a21 * a33 - a23 * a31;
      var b11 = a22 * a33 - a23 * a32;

      var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      if (!det) return mat4.identity(out);
      det = 1.0 / det;

      out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
      out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
      out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
      out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
      out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
      out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
      out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
      out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
      out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
      out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
      out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
      out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
      out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
      out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
      out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
      out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
      return out;
    },
    fromBasisTranslation: function (out, rx, ry, rz, ux, uy, uz, fx, fy, fz, tx, ty, tz) {
      out[0] = rx; out[1] = ry; out[2] = rz; out[3] = 0;
      out[4] = ux; out[5] = uy; out[6] = uz; out[7] = 0;
      out[8] = fx; out[9] = fy; out[10] = fz; out[11] = 0;
      out[12] = tx; out[13] = ty; out[14] = tz; out[15] = 1;
      return out;
    }
  };

  // Compute responsive vertical FOV so both horizontal and vertical minimums are preserved
  function computeResponsiveFovY(aspect, minVertDeg, minHorizDeg) {
    var minVert = (minVertDeg * Math.PI) / 180;
    var minHoriz = (minHorizDeg * Math.PI) / 180;
    var safeAspect = Math.max(aspect || 1, 0.35);
    var neededVertForHoriz = 2 * Math.atan(Math.tan(minHoriz * 0.5) / safeAspect);
    return clamp(Math.max(minVert, neededVertForHoriz), minVert, (86 * Math.PI) / 180);
  }

  HL.math = {
    clamp: clamp,
    lerp: lerp,
    lerp3: lerp3,
    smoothstep: smoothstep,
    smootherstep: smootherstep,
    createRng: createRng,
    hash2i: hash2i,
    hash2f: hash2f,
    noise2: noise2,
    fbm2: fbm2,
    ridged2: ridged2,
    mat4: mat4,
    computeResponsiveFovY: computeResponsiveFovY
  };
})();
