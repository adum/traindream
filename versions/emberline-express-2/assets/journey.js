(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const PREVIEW = params.get('preview') === '1';
  const canvas = document.getElementById('scene');
  const gl = canvas.getContext('webgl', { antialias: true, alpha: false, depth: true, powerPreference: 'high-performance' })
    || canvas.getContext('experimental-webgl', { antialias: true, alpha: false, depth: true });
  if (!gl) {
    document.getElementById('fallback').style.display = 'grid';
    return;
  }

  const V = 27;
  const DS = 4;
  const CHUNK = 64;
  const FOG_NEAR = 90;
  const FOG_FAR = 330;
  const BIOME_LEN = 1000;
  const SUN_DIR = norm3([0.62, 0.17, 0.75]);

  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const lerp = (a, b, t) => a + (b - a) * t;
  function smoothstep(a, b, x) { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function norm3(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function cross3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function mix3(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash2(x, y) {
    let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }
  function vnoise(x, z) {
    const ix = Math.floor(x), iz = Math.floor(z);
    const fx = x - ix, fz = z - iz;
    const sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
    const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
    return lerp(lerp(a, b, sx), lerp(c, d, sx), sz);
  }
  function fbm(x, z) {
    return 0.55 * vnoise(x * 0.006, z * 0.006) + 0.3 * vnoise(x * 0.017 + 31.7, z * 0.017 + 7.3) + 0.15 * vnoise(x * 0.05 + 71.1, z * 0.05 + 13.9);
  }

  function perspective(out, fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2);
    out.fill(0);
    out[0] = f / aspect; out[5] = f;
    out[10] = (far + near) / (near - far); out[11] = -1;
    out[14] = 2 * far * near / (near - far);
    return out;
  }
  function lookAt(out, eye, center, up) {
    const z = norm3([eye[0] - center[0], eye[1] - center[1], eye[2] - center[2]]);
    const x = norm3(cross3(up, z));
    const y = cross3(z, x);
    out[0] = x[0]; out[1] = y[0]; out[2] = z[0]; out[3] = 0;
    out[4] = x[1]; out[5] = y[1]; out[6] = z[1]; out[7] = 0;
    out[8] = x[2]; out[9] = y[2]; out[10] = z[2]; out[11] = 0;
    out[12] = -(x[0] * eye[0] + x[1] * eye[1] + x[2] * eye[2]);
    out[13] = -(y[0] * eye[0] + y[1] * eye[1] + y[2] * eye[2]);
    out[14] = -(z[0] * eye[0] + z[1] * eye[1] + z[2] * eye[2]);
    out[15] = 1;
    return out;
  }
  function mul4(out, a, b) {
    for (let c = 0; c < 4; c++) {
      const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
      out[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
      out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
      out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return out;
  }
  function composeModel(out, r, u, f, p) {
    out[0] = r[0]; out[1] = r[1]; out[2] = r[2]; out[3] = 0;
    out[4] = u[0]; out[5] = u[1]; out[6] = u[2]; out[7] = 0;
    out[8] = f[0]; out[9] = f[1]; out[10] = f[2]; out[11] = 0;
    out[12] = p[0]; out[13] = p[1]; out[14] = p[2]; out[15] = 1;
    return out;
  }
  const IDENT = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  function translateModel(out, p) { composeModel(out, [1, 0, 0], [0, 1, 0], [0, 0, 1], p); return out; }

  const VS = `
attribute vec3 aPos;
attribute vec3 aNormal;
attribute vec4 aColor;
attribute float aMisc;
uniform mat4 uVP;
uniform mat4 uModel;
uniform float uTime;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vColor;
void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  wp.y += sin(uTime * 1.7 + wp.x * 0.11 + wp.z * 0.08) * 0.16 * aMisc;
  vWorld = wp.xyz;
  vNormal = mat3(uModel) * aNormal;
  vColor = aColor;
  gl_Position = uVP * wp;
}`;
  const FS = `
precision highp float;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vColor;
uniform vec3 uCamPos;
uniform vec3 uLightDir;
uniform vec3 uSunCol;
uniform vec3 uSkyCol;
uniform vec3 uGroundCol;
uniform vec3 uFogCol;
uniform vec3 uSkyTop;
uniform float uFogNear;
uniform float uFogFar;
uniform float uFogScale;
uniform float uSky;
void main() {
  if (uSky > 0.5) {
    vec3 dir = normalize(vWorld - uCamPos);
    float t = clamp(dir.y * 1.7 + 0.1, 0.0, 1.0);
    vec3 col = mix(uFogCol, uSkyTop, pow(t, 0.85));
    col = mix(col, uFogCol * 0.93, clamp(-dir.y * 4.0, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
    return;
  }
  vec3 n = normalize(vNormal);
  float ndl = max(dot(n, uLightDir), 0.0);
  vec3 hemi = mix(uGroundCol, uSkyCol, n.y * 0.5 + 0.5);
  vec3 lit = vColor.rgb * (hemi + uSunCol * ndl);
  lit = mix(lit, vColor.rgb * 1.06, vColor.a);
  float d = length(vWorld - uCamPos);
  float f = smoothstep(uFogNear, uFogFar, d) * uFogScale;
  gl_FragColor = vec4(mix(lit, uFogCol, f), 1.0);
}`;

  function makeProgram(vsSrc, fsSrc) {
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, vsSrc); gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(vs));
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, fsSrc); gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(fs));
    const p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs);
    gl.bindAttribLocation(p, 0, 'aPos');
    gl.bindAttribLocation(p, 1, 'aNormal');
    gl.bindAttribLocation(p, 2, 'aColor');
    gl.bindAttribLocation(p, 3, 'aMisc');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }
  const prog = makeProgram(VS, FS);
  gl.useProgram(prog);
  const U = {};
  ['uVP', 'uModel', 'uTime', 'uCamPos', 'uLightDir', 'uSunCol', 'uSkyCol', 'uGroundCol', 'uFogCol', 'uSkyTop', 'uFogNear', 'uFogFar', 'uFogScale', 'uSky']
    .forEach(n => { U[n] = gl.getUniformLocation(prog, n); });
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(1);
  gl.enableVertexAttribArray(2);
  gl.enableVertexAttribArray(3);
  gl.enable(gl.DEPTH_TEST);
  gl.disable(gl.CULL_FACE);
  gl.uniform3fv(U.uLightDir, SUN_DIR);
  gl.uniform3fv(U.uSunCol, [1.05, 0.82, 0.58]);
  gl.uniform3fv(U.uSkyCol, [0.5, 0.57, 0.68]);
  gl.uniform3fv(U.uGroundCol, [0.38, 0.32, 0.26]);
  gl.uniform3fv(U.uSkyTop, [0.16, 0.36, 0.58]);
  gl.uniform1f(U.uFogNear, FOG_NEAR);
  gl.uniform1f(U.uFogFar, FOG_FAR);

  const STRIDE = 44;
  function bindMesh(buf) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, STRIDE, 0);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, STRIDE, 12);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, STRIDE, 24);
    gl.vertexAttribPointer(3, 1, gl.FLOAT, false, STRIDE, 40);
  }
  function upload(m) {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.a), gl.STATIC_DRAW);
    return { buf, n: m.a.length / 11 };
  }
  const modelMat = new Float32Array(16);
  function drawMesh(mesh, model, fogScale, sky) {
    gl.uniformMatrix4fv(U.uModel, false, model || IDENT);
    gl.uniform1f(U.uFogScale, fogScale === undefined ? 1 : fogScale);
    gl.uniform1f(U.uSky, sky ? 1 : 0);
    bindMesh(mesh.buf);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.n);
  }

  class Mesh {
    constructor() { this.a = []; this.t = null; }
    vert(x, y, z, nx, ny, nz, c, e, misc) {
      const t = this.t;
      if (t) {
        const o = t.o, r = t.r, u = t.u, f = t.f;
        this.a.push(
          o[0] + r[0] * x + u[0] * y + f[0] * z,
          o[1] + r[1] * x + u[1] * y + f[1] * z,
          o[2] + r[2] * x + u[2] * y + f[2] * z,
          r[0] * nx + u[0] * ny + f[0] * nz,
          r[1] * nx + u[1] * ny + f[1] * nz,
          r[2] * nx + u[2] * ny + f[2] * nz,
          c[0], c[1], c[2], e || 0, misc || 0);
      } else {
        this.a.push(x, y, z, nx, ny, nz, c[0], c[1], c[2], e || 0, misc || 0);
      }
    }
    tri(p1, p2, p3, c, e, misc) {
      const ax = p2[0] - p1[0], ay = p2[1] - p1[1], az = p2[2] - p1[2];
      const bx = p3[0] - p1[0], by = p3[1] - p1[1], bz = p3[2] - p1[2];
      const n = norm3([ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx]);
      this.vert(p1[0], p1[1], p1[2], n[0], n[1], n[2], c, e, misc);
      this.vert(p2[0], p2[1], p2[2], n[0], n[1], n[2], c, e, misc);
      this.vert(p3[0], p3[1], p3[2], n[0], n[1], n[2], c, e, misc);
    }
    quad(p1, p2, p3, p4, c, e, misc) { this.tri(p1, p2, p3, c, e, misc); this.tri(p1, p3, p4, c, e, misc); }
  }
  function box(m, cx, cy, cz, wx, wy, wz, c, e) {
    const x0 = cx - wx / 2, x1 = cx + wx / 2, y0 = cy - wy / 2, y1 = cy + wy / 2, z0 = cz - wz / 2, z1 = cz + wz / 2;
    const v000 = [x0, y0, z0], v100 = [x1, y0, z0], v110 = [x1, y1, z0], v010 = [x0, y1, z0];
    const v001 = [x0, y0, z1], v101 = [x1, y0, z1], v111 = [x1, y1, z1], v011 = [x0, y1, z1];
    m.quad(v001, v101, v111, v011, c, e);
    m.quad(v100, v000, v010, v110, c, e);
    m.quad(v101, v100, v110, v111, c, e);
    m.quad(v000, v001, v011, v010, c, e);
    m.quad(v010, v011, v111, v110, c, e);
    m.quad(v000, v100, v101, v001, c, e);
  }
  function cone(m, cx, cy, cz, r, h, n, c, e) {
    const apex = [cx, cy + h, cz];
    for (let j = 0; j < n; j++) {
      const a0 = j / n * Math.PI * 2, a1 = (j + 1) / n * Math.PI * 2;
      m.tri(apex,
        [cx + r * Math.cos(a1), cy, cz + r * Math.sin(a1)],
        [cx + r * Math.cos(a0), cy, cz + r * Math.sin(a0)], c, e);
    }
  }
  function wheel(m, cx, cy, cz, r, w, c) {
    const n = 10;
    const cp = [cx + w / 2, cy, cz], cm = [cx - w / 2, cy, cz];
    for (let j = 0; j < n; j++) {
      const a0 = j / n * Math.PI * 2, a1 = (j + 1) / n * Math.PI * 2;
      const y0 = cy + r * Math.cos(a0), z0 = cz + r * Math.sin(a0);
      const y1 = cy + r * Math.cos(a1), z1 = cz + r * Math.sin(a1);
      m.quad([cx - w / 2, y0, z0], [cx - w / 2, y1, z1], [cx + w / 2, y1, z1], [cx + w / 2, y0, z0], c);
      m.tri(cp, [cx + w / 2, y0, z0], [cx + w / 2, y1, z1], c);
      m.tri(cm, [cx - w / 2, y1, z1], [cx - w / 2, y0, z0], c);
    }
  }
  const ICO_V = (() => {
    const t = (1 + Math.sqrt(5)) / 2;
    const raw = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
    return raw.map(norm3);
  })();
  const ICO_F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  function blob(m, cx, cy, cz, rx, ry, rz, c, e, rng, jit) {
    const pts = ICO_V.map(v => {
      const k = 1 + (rng() - 0.5) * (jit || 0);
      return [cx + v[0] * rx * k, cy + v[1] * ry * k, cz + v[2] * rz * k];
    });
    for (const f of ICO_F) m.tri(pts[f[0]], pts[f[1]], pts[f[2]], c, e);
  }
  function roofPrism(m, cx, cy, cz, w, h, d, c) {
    const A = [cx - w / 2, cy, cz - d / 2], B = [cx + w / 2, cy, cz - d / 2];
    const C = [cx + w / 2, cy, cz + d / 2], D = [cx - w / 2, cy, cz + d / 2];
    const E = [cx, cy + h, cz - d / 2], F = [cx, cy + h, cz + d / 2];
    m.quad(A, D, F, E, c);
    m.quad(B, E, F, C, c);
    m.tri(A, E, B, c);
    m.tri(D, C, F, c);
  }
  function extrudeProfile(m, prof, halfW, c, e) {
    let cz = 0, cy = 0;
    for (const p of prof) { cz += p[0]; cy += p[1]; }
    cz /= prof.length; cy /= prof.length;
    for (let j = 0; j < prof.length; j++) {
      const p1 = prof[j], p2 = prof[(j + 1) % prof.length];
      m.quad([-halfW, p1[1], p1[0]], [halfW, p1[1], p1[0]], [halfW, p2[1], p2[0]], [-halfW, p2[1], p2[0]], c, e);
      m.tri([halfW, cy, cz], [halfW, p2[1], p2[0]], [halfW, p1[1], p1[0]], c, e);
      m.tri([-halfW, cy, cz], [-halfW, p1[1], p1[0]], [-halfW, p2[1], p2[0]], c, e);
    }
  }

  function curvature(s) {
    return 0.0016 * Math.sin(s * 0.0019 + 1.3) + 0.0010 * Math.sin(s * 0.00063 + 4.1) + 0.0006 * Math.sin(s * 0.0043 + 2.2);
  }
  function elevation(s) {
    return 7 * Math.sin(s * 0.0009 + 0.6) + 4 * Math.sin(s * 0.00031 + 2.9) + 2.2 * Math.sin(s * 0.0027 + 1.7);
  }
  function basisFrom(h, p, k) {
    const ch = Math.cos(h), sh = Math.sin(h), cp = Math.cos(p), sp = Math.sin(p);
    const f = [sh * cp, sp, ch * cp];
    const r0 = [ch, 0, -sh];
    const u0 = [-sp * sh, cp, -sp * ch];
    const b = clamp(k * 42, -0.13, 0.13);
    const cb = Math.cos(b), sb = Math.sin(b);
    const r = [r0[0] * cb - u0[0] * sb, r0[1] * cb - u0[1] * sb, r0[2] * cb - u0[2] * sb];
    const u = [u0[0] * cb + r0[0] * sb, u0[1] * cb + r0[1] * sb, u0[2] * cb + r0[2] * sb];
    return { f, r, u };
  }

  const samples = new Map();
  let head = 0;
  function makeSample(i, prev) {
    const s = i * DS;
    const k = curvature(s);
    const h = prev ? prev.h + curvature(s - DS / 2) * DS : 0;
    const x = prev ? prev.x + Math.sin(h) * DS : 0;
    const z = prev ? prev.z + Math.cos(h) * DS : 0;
    const y = elevation(s);
    const p = prev ? Math.atan2(y - prev.y, DS) : 0;
    const b = basisFrom(h, p, k);
    const sm = { x, y, z, h, p, k, fx: b.f[0], fy: b.f[1], fz: b.f[2], rx: b.r[0], ry: b.r[1], rz: b.r[2], ux: b.u[0], uy: b.u[1], uz: b.u[2] };
    samples.set(i, sm);
    return sm;
  }
  function ensure(i) {
    while (head < i) { head++; makeSample(head, samples.get(head - 1)); }
  }
  function pathAt(s) {
    const i = Math.floor(s / DS);
    ensure(i + 1);
    const a = samples.get(i), b = samples.get(i + 1);
    const f = s / DS - i;
    const h = lerp(a.h, b.h, f), p = lerp(a.p, b.p, f), k = lerp(a.k, b.k, f);
    const bas = basisFrom(h, p, k);
    return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), z: lerp(a.z, b.z, f), h, k, f: bas.f, r: bas.r, u: bas.u };
  }

  const BIOMES = [
    { name: 'Wildflower Meadow', grass: [0.45, 0.62, 0.28], grass2: [0.56, 0.69, 0.33], rock: [0.47, 0.45, 0.42], amp: 7, mount: 0.7, fog: [0.92, 0.8, 0.64] },
    { name: 'Pine Hollow', grass: [0.26, 0.44, 0.27], grass2: [0.33, 0.52, 0.3], rock: [0.42, 0.42, 0.44], amp: 11, mount: 0.85, fog: [0.85, 0.8, 0.68] },
    { name: 'Ember Canyon', grass: [0.72, 0.42, 0.26], grass2: [0.63, 0.35, 0.22], rock: [0.55, 0.3, 0.2], amp: 10, mount: 1.45, fog: [0.93, 0.74, 0.55] },
    { name: 'Snowfield', grass: [0.88, 0.91, 0.95], grass2: [0.79, 0.85, 0.92], rock: [0.55, 0.58, 0.64], amp: 12, mount: 1.25, fog: [0.88, 0.87, 0.88] },
    { name: 'Lavender Highlands', grass: [0.44, 0.5, 0.44], grass2: [0.54, 0.58, 0.5], rock: [0.5, 0.47, 0.52], amp: 8, mount: 0.75, fog: [0.9, 0.8, 0.72] }
  ];
  function biomeAt(s) {
    const u = (((s % (BIOME_LEN * 5)) + BIOME_LEN * 5) % (BIOME_LEN * 5)) / BIOME_LEN;
    const i = Math.floor(u) % 5;
    const f = u - Math.floor(u);
    const t = smoothstep(0.82, 1, f);
    return { i, j: (i + 1) % 5, t, a: BIOMES[i], b: BIOMES[(i + 1) % 5] };
  }
  function biomeWeight(b, idx) { return (b.i === idx ? 1 - b.t : 0) + (b.j === idx ? b.t : 0); }

  function lakeStrength(s, b) {
    const w = biomeWeight(b, 0);
    if (w <= 0.02) return 0;
    return w * smoothstep(0.52, 0.68, vnoise(s * 0.0035 + 5.1, 3.3));
  }
  function heightAt(s, lat, x, z, b) {
    const trackY = elevation(s);
    const corridor = smoothstep(14, 58, Math.abs(lat));
    if (corridor <= 0) return trackY - 0.8;
    const amp = lerp(b.a.amp, b.b.amp, b.t);
    const mount = lerp(b.a.mount, b.b.mount, b.t);
    const hills = (fbm(x, z) - 0.45) * 2 * amp;
    const ridge = 1 - Math.abs(2 * vnoise(x * 0.0032 + 91.3, z * 0.0032 + 47.7) - 1);
    const far = smoothstep(85, 205, Math.abs(lat));
    let y = trackY - 0.8 + corridor * (hills + far * (ridge * ridge * 52 + 22) * mount);
    const ls = lakeStrength(s, b);
    if (ls > 0.02 && lat > 0) {
      const width = 95 * ls;
      const prof = smoothstep(18, 30, lat) * (1 - smoothstep(18 + width, 30 + width, lat));
      y -= 5.5 * ls * prof;
    }
    return y;
  }
  function terrainColor(s, lat, x, z, y, b) {
    const trackY = elevation(s);
    const mot = hash2(Math.floor(x * 0.8), Math.floor(z * 0.8)) * 0.6 + hash2(Math.floor(x * 0.18) + 7, Math.floor(z * 0.18) + 3) * 0.4;
    let c = mix3(mix3(b.a.grass, b.b.grass, b.t), mix3(b.a.grass2, b.b.grass2, b.t), mot);
    const rocky = smoothstep(trackY + 16, trackY + 34, y);
    c = mix3(c, mix3(b.a.rock, b.b.rock, b.t), rocky);
    const cw = biomeWeight(b, 2);
    if (cw > 0.01) {
      c = mix3(c, [0.76, 0.52, 0.33], cw * (1 - smoothstep(trackY + 2, trackY + 10, y)) * 0.8);
      const band = Math.floor((y - trackY + 40) / 3.2) % 2;
      c = mix3(c, band ? [0.66, 0.36, 0.24] : [0.77, 0.47, 0.29], cw * smoothstep(trackY + 4, trackY + 14, y) * (1 - rocky * 0.3));
    }
    const lw = biomeWeight(b, 4);
    if (lw > 0.01 && Math.abs(lat) < 78) {
      const d0 = (((Math.abs(lat) - 22) % 5) + 5) % 5;
      const d = Math.min(d0, 5 - d0);
      const row = smoothstep(1.7, 0.9, d);
      c = mix3(c, [0.56, 0.42, 0.74], lw * row * 0.75);
    }
    const ls = lakeStrength(s, b);
    if (ls > 0.05 && lat > 0) {
      const wet = smoothstep(trackY - 0.9, trackY - 1.8, y);
      c = mix3(c, [0.72, 0.64, 0.48], wet * ls);
    }
    return c;
  }

  const LATS = [-210, -158, -120, -90, -66, -48, -34, -24, -16, -10, -5, 0, 5, 10, 16, 24, 34, 48, 66, 90, 120, 158, 210];
  const BALLAST = [0.46, 0.43, 0.4];
  const SLEEPER = [0.36, 0.28, 0.22];
  const RAIL = [0.66, 0.68, 0.72];

  function buildTrack(m, i0) {
    for (let r = 0; r < 16; r++) {
      const pa = pathAt((i0 + r) * DS), pb = pathAt((i0 + r + 1) * DS);
      const topA = 2.4, botA = 3.3;
      const at = (sm, lat, dy) => [sm.x + sm.r[0] * lat, sm.y + dy + sm.r[1] * lat, sm.z + sm.r[2] * lat];
      m.quad(at(pa, -topA, -0.35), at(pb, -topA, -0.35), at(pb, topA, -0.35), at(pa, topA, -0.35), BALLAST);
      m.quad(at(pa, -botA, -0.85), at(pb, -botA, -0.85), at(pb, -topA, -0.35), at(pa, -topA, -0.35), BALLAST);
      m.quad(at(pa, topA, -0.35), at(pb, topA, -0.35), at(pb, botA, -0.85), at(pa, botA, -0.85), BALLAST);
      for (const side of [-0.72, 0.72]) {
        const w = 0.05;
        m.quad(at(pa, side - w, 0), at(pb, side - w, 0), at(pb, side + w, 0), at(pa, side + w, 0), RAIL, 0.3);
        m.quad(at(pa, side - w, -0.17), at(pb, side - w, -0.17), at(pb, side - w, 0), at(pa, side - w, 0), RAIL, 0.15);
        m.quad(at(pa, side + w, 0), at(pb, side + w, 0), at(pb, side + w, -0.17), at(pa, side + w, -0.17), RAIL, 0.15);
      }
    }
    const sStart = Math.ceil(i0 * DS / 2.8) * 2.8;
    for (let s = sStart; s < (i0 + 16) * DS; s += 2.8) {
      const p = pathAt(s);
      m.t = { o: [p.x, p.y, p.z], r: p.r, u: p.u, f: p.f };
      box(m, 0, -0.24, 0, 2.6, 0.14, 0.28, SLEEPER);
      m.t = null;
    }
  }

  function place(m, x, y, z, r, f) {
    m.t = { o: [x, y, z], r, u: [0, 1, 0], f };
  }
  function unplace(m) { m.t = null; }
  function horizBasis(sm) {
    const r = norm3([sm.rx, 0, sm.rz]);
    const f = norm3([sm.fx, 0, sm.fz]);
    return { r, f };
  }
  function conifer(m, x, y, z, h, rng, snow) {
    const trunk = [0.36, 0.27, 0.2];
    box(m, x, y + h * 0.12, z, 0.34, h * 0.26, 0.34, trunk);
    for (let k = 0; k < 3; k++) {
      const g = 0.28 + rng() * 0.1;
      let c = [0.13 + g * 0.2, 0.3 + g * 0.35, 0.16 + g * 0.15];
      if (snow && k === 2) c = [0.86, 0.9, 0.94];
      else if (snow && k === 1) c = mix3(c, [0.8, 0.85, 0.9], 0.45);
      cone(m, x, y + h * (0.16 + k * 0.24), z, h * (0.34 - k * 0.075), h * 0.36, 7, c);
    }
  }
  function roundTree(m, x, y, z, h, rng) {
    box(m, x, y + h * 0.22, z, 0.3, h * 0.46, 0.3, [0.4, 0.3, 0.22]);
    const g = rng();
    const c = [0.3 + g * 0.16, 0.5 + g * 0.16, 0.22 + g * 0.1];
    blob(m, x, y + h * 0.66, z, h * 0.34, h * 0.32, h * 0.34, c, 0, rng, 0.3);
    if (rng() < 0.5) blob(m, x + h * 0.18, y + h * 0.52, z - h * 0.1, h * 0.2, h * 0.18, h * 0.2, mix3(c, [0.2, 0.3, 0.15], 0.3), 0, rng, 0.3);
  }
  function rock(m, x, y, z, r, rng, c) {
    blob(m, x, y + r * 0.18, z, r, r * 0.62, r * 0.82, c, 0, rng, 0.4);
  }
  function bush(m, x, y, z, r, rng, c) {
    blob(m, x, y + r * 0.4, z, r, r * 0.72, r, c, 0, rng, 0.35);
  }
  function cactus(m, x, y, z, h, rng) {
    const c = [0.33, 0.48, 0.28];
    box(m, x, y + h / 2, z, 0.5, h, 0.5, c);
    if (rng() < 0.75) {
      box(m, x - 0.55, y + h * 0.55, z, 0.3, h * 0.34, 0.3, c);
      box(m, x - 0.4, y + h * 0.42, z, 0.36, 0.24, 0.3, c);
    }
    if (rng() < 0.6) {
      box(m, x + 0.55, y + h * 0.68, z, 0.3, h * 0.3, 0.3, c);
      box(m, x + 0.4, y + h * 0.56, z, 0.36, 0.24, 0.3, c);
    }
  }
  function flower(m, x, y, z, c) {
    const q = 0.18, h = 0.42;
    m.quad([x - q, y, z], [x + q, y, z], [x + q, y + h, z], [x - q, y + h, z], c, 0.4);
    m.quad([x, y, z - q], [x, y, z + q], [x, y + h, z + q], [x, y + h, z - q], c, 0.4);
  }
  function mesa(m, x, y, z, w, h, d, rng) {
    const c1 = [0.66, 0.37, 0.24], c2 = [0.74, 0.45, 0.28], c3 = [0.8, 0.52, 0.33];
    box(m, x, y + h * 0.27, z, w, h * 0.56, d, c1);
    box(m, x + (rng() - 0.5) * 2, y + h * 0.68, z + (rng() - 0.5) * 2, w * 0.78, h * 0.3, d * 0.78, c2);
    box(m, x, y + h * 0.9, z, w * 0.6, h * 0.16, d * 0.6, c3);
  }
  function house(m, x, y, z, w, d, h, rng, wall, roofC) {
    box(m, x, y + h / 2, z, w, h, d, wall);
    roofPrism(m, x, y + h, z, w * 1.16, h * 0.52, d * 1.1, roofC);
    box(m, x, y + 0.68, z + d / 2 + 0.03, 0.7, 1.35, 0.06, [0.35, 0.26, 0.2]);
    box(m, x - w * 0.28, y + h * 0.58, z + d / 2 + 0.03, 0.6, 0.6, 0.05, [1, 0.85, 0.55], 0.85);
    box(m, x + w * 0.28, y + h * 0.58, z + d / 2 + 0.03, 0.6, 0.6, 0.05, [1, 0.85, 0.55], 0.85);
    box(m, x + w * 0.26, y + h + h * 0.35, z - d * 0.15, 0.42, h * 0.7, 0.42, [0.5, 0.42, 0.38]);
  }
  function fenceRun(m, x, y, z, len, r, f) {
    place(m, x, y, z, r, f);
    const n = Math.floor(len / 3);
    for (let k = 0; k <= n; k++) box(m, 0, 0.5, -len / 2 + k * 3, 0.12, 1.0, 0.12, [0.42, 0.33, 0.25]);
    box(m, 0, 0.55, 0, 0.06, 0.08, len, [0.46, 0.37, 0.28]);
    box(m, 0, 0.86, 0, 0.06, 0.08, len, [0.46, 0.37, 0.28]);
    unplace(m);
  }
  function telegraphPole(m, x, y, z) {
    box(m, x, y + 3.6, z, 0.18, 7.2, 0.18, [0.35, 0.28, 0.22]);
    box(m, x, y + 6.8, z, 2.2, 0.12, 0.12, [0.32, 0.26, 0.2]);
    for (const dx of [-0.9, 0, 0.9]) box(m, x + dx, y + 6.95, z, 0.1, 0.18, 0.1, [0.5, 0.52, 0.54]);
  }
  function windmillTower(m, x, y, z, rng) {
    cone(m, x, y, z, 2.5, 10, 6, [0.9, 0.86, 0.78]);
    cone(m, x, y + 9.9, z, 2.7, 1.9, 6, [0.55, 0.3, 0.24]);
    box(m, x, y + 1.0, z + 2.2, 0.7, 2.0, 0.5, [0.4, 0.3, 0.24]);
  }
  function buildBlades() {
    const m = new Mesh();
    const c = [0.85, 0.8, 0.7];
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const rot = (px, py) => [px * ca - py * sa, px * sa + py * ca];
      const p = [[-0.16, 0.5], [0.16, 0.5], [0.3, 5.6], [-0.3, 5.6]].map(q => rot(q[0], q[1]));
      const z0 = -0.06, z1 = 0.06;
      m.quad([p[0][0], p[0][1], z1], [p[1][0], p[1][1], z1], [p[2][0], p[2][1], z1], [p[3][0], p[3][1], z1], c);
      m.quad([p[1][0], p[1][1], z0], [p[0][0], p[0][1], z0], [p[3][0], p[3][1], z0], [p[2][0], p[2][1], z0], c);
      m.quad([p[0][0], p[0][1], z0], [p[1][0], p[1][1], z0], [p[1][0], p[1][1], z1], [p[0][0], p[0][1], z1], c);
      m.quad([p[2][0], p[2][1], z0], [p[3][0], p[3][1], z0], [p[3][0], p[3][1], z1], [p[2][0], p[2][1], z1], c);
    }
    box(m, 0, 0, 0.1, 0.7, 0.7, 0.5, [0.45, 0.4, 0.35]);
    return upload(m);
  }
  const bladesMesh = buildBlades();

  function decorateChunk(m, ci, i0, extras) {
    const rng = mulberry32((Math.imul(ci, 2654435761) ^ 0x9E3779B9) >>> 0);
    const sMid = (i0 + 8) * DS;
    const bMid = biomeAt(sMid);
    const density = [40, 34, 18, 18, 16];
    const attempts = Math.round(lerp(density[bMid.i], density[bMid.j], bMid.t));
    for (let k = 0; k < attempts; k++) {
      const b = rng() < bMid.t ? biomeAt(sMid + 500) : bMid;
      const bi = rng() < b.t ? b.j : b.i;
      const s = (i0 + rng() * 16) * DS;
      const lat = (rng() < 0.5 ? -1 : 1) * (12 + Math.pow(rng(), 1.6) * 168);
      const sm = samples.get(Math.floor(s / DS));
      const hb = horizBasis(sm);
      const x = sm.x + sm.rx * lat, z = sm.z + sm.rz * lat;
      const bb = biomeAt(s);
      const y = heightAt(s, lat, x, z, bb);
      const r = rng();
      if (bi === 0) {
        if (y < elevation(s) - 1.2) continue;
        if (r < 0.16) roundTree(m, x, y, z, 5 + rng() * 4, rng);
        else if (r < 0.3) bush(m, x, y, z, 0.7 + rng() * 0.7, rng, [0.35, 0.52, 0.26]);
        else if (r < 0.8) {
          const fc = [[0.85, 0.25, 0.25], [0.95, 0.8, 0.3], [0.92, 0.9, 0.88], [0.85, 0.45, 0.65]][Math.floor(rng() * 4)];
          for (let f = 0; f < 3; f++) flower(m, x + (rng() - 0.5) * 2.4, y, z + (rng() - 0.5) * 2.4, fc);
        } else if (r < 0.86) rock(m, x, y, z, 0.5 + rng() * 0.5, rng, [0.5, 0.48, 0.44]);
        else cone(m, x, y, z, 0.3, 0.55, 5, [0.4, 0.58, 0.28]);
      } else if (bi === 1) {
        if (r < 0.68) conifer(m, x, y, z, 6 + rng() * 7, rng, false);
        else if (r < 0.84) rock(m, x, y, z, 0.6 + rng() * 1.2, rng, [0.44, 0.44, 0.46]);
        else bush(m, x, y, z, 0.6 + rng() * 0.8, rng, [0.22, 0.4, 0.24]);
      } else if (bi === 2) {
        if (r < 0.16 && Math.abs(lat) > 40) mesa(m, x, y - 1, z, 10 + rng() * 14, 14 + rng() * 18, 8 + rng() * 10, rng);
        else if (r < 0.4) cactus(m, x, y, z, 2.5 + rng() * 2.5, rng);
        else if (r < 0.62) bush(m, x, y, z, 0.5 + rng() * 0.6, rng, [0.5, 0.48, 0.3]);
        else rock(m, x, y, z, 0.6 + rng() * 1.4, rng, [0.6, 0.36, 0.25]);
      } else if (bi === 3) {
        if (r < 0.5) conifer(m, x, y, z, 5 + rng() * 6, rng, true);
        else if (r < 0.72) rock(m, x, y, z, 0.6 + rng() * 1.3, rng, [0.6, 0.63, 0.68]);
        else bush(m, x, y, z, 0.6 + rng() * 0.9, rng, [0.85, 0.89, 0.94]);
      } else {
        if (r < 0.14) roundTree(m, x, y, z, 5 + rng() * 3.5, rng);
        else if (r < 0.34) bush(m, x, y, z, 0.6 + rng() * 0.7, rng, [0.52, 0.4, 0.68]);
        else flower(m, x, y, z, [0.62, 0.45, 0.8]);
      }
    }
    const lw = biomeWeight(bMid, 4);
    if (lw > 0.45) {
      const sm = samples.get(i0 + 8);
      const hb = horizBasis(sm);
      for (let lat = 22; lat < 70; lat += 5) {
        for (const side of [-1, 1]) {
          for (let seg = 0; seg < 10; seg++) {
            if (rng() < 0.06) continue;
            const s = (i0 + seg * 1.6 + 0.8) * DS;
            const sm2 = samples.get(Math.floor(s / DS));
            const x = sm2.x + sm2.rx * lat * side, z = sm2.z + sm2.rz * lat * side;
            const y = heightAt(s, lat * side, x, z, biomeAt(s));
            place(m, x, y, z, hb.r, hb.f);
            const c = mix3([0.5, 0.36, 0.66], [0.62, 0.48, 0.78], rng());
            box(m, 0, 0.26, 0, 0.72, 0.56, 6.8, c);
            unplace(m);
          }
        }
      }
      if (hash2(ci, 23) < 0.3) {
        const s = (i0 + 8) * DS;
        const sm = samples.get(i0 + 8);
        const lat = (hash2(ci, 29) < 0.5 ? -1 : 1) * (34 + hash2(ci, 31) * 16);
        const x = sm.x + sm.rx * lat, z = sm.z + sm.rz * lat;
        const y = heightAt(s, lat, x, z, bMid);
        windmillTower(m, x, y, z, rng);
        const hb = horizBasis(sm);
        const sign = lat > 0 ? 1 : -1;
        const f = [-hb.r[0] * sign, 0, -hb.r[2] * sign];
        const r = cross3([0, 1, 0], f);
        extras.windmills.push({ p: [x + f[0] * 2.9, y + 10.4, z + f[2] * 2.9], r, u: [0, 1, 0], f });
      }
    }
    const mw = biomeWeight(bMid, 0);
    if (mw > 0.5 && hash2(ci, 11) < 0.4) {
      const s = (i0 + 6 + rng() * 4) * DS;
      const sm = samples.get(Math.floor(s / DS));
      const hb = horizBasis(sm);
      const side = hash2(ci, 13) < 0.5 ? -1 : 1;
      const lat = side * (26 + rng() * 14);
      const x = sm.x + sm.rx * lat, z = sm.z + sm.rz * lat;
      const y = heightAt(s, lat, x, z, biomeAt(s));
      if (y > elevation(s) - 1.2) {
        const sign = lat > 0 ? 1 : -1;
        const f = [-hb.r[0] * sign, 0, -hb.r[2] * sign];
        const r = cross3([0, 1, 0], f);
        place(m, x, y, z, r, f);
        const wall = rng() < 0.5 ? [0.9, 0.85, 0.74] : [0.82, 0.62, 0.45];
        house(m, 0, 0, 0, 4.5 + rng() * 2, 5 + rng() * 2, 2.8 + rng() * 0.8, rng, wall, [0.55, 0.3, 0.24]);
        if (rng() < 0.6) house(m, 8 + rng() * 4, 0, -3 + rng() * 6, 3.6, 4.2, 2.5, rng, [0.88, 0.82, 0.7], [0.4, 0.42, 0.45]);
        unplace(m);
        fenceRun(m, x - hb.f[0] * 9, y, z - hb.f[2] * 9, 20, hb.r, hb.f);
      }
    }
    const pStart = Math.ceil(i0 * DS / 48) * 48;
    for (let sp = pStart; sp < (i0 + 16) * DS; sp += 48) {
      const p = pathAt(sp);
      telegraphPole(m, p.x + p.r[0] * 6.2, p.y - 0.8, p.z + p.r[2] * 6.2);
      for (const off of [-0.9, 0.9]) {
        let prev = null;
        for (let k = 0; k <= 4; k++) {
          const q = pathAt(sp + k * 12);
          const sag = Math.sin(k / 4 * Math.PI) * 0.85;
          const pt = [q.x + q.r[0] * (6.2 + off), q.y + 6.15 - sag, q.z + q.r[2] * (6.2 + off)];
          if (prev) {
            m.quad([prev[0], prev[1] - 0.02, prev[2]], [pt[0], pt[1] - 0.02, pt[2]], [pt[0], pt[1] + 0.02, pt[2]], [prev[0], prev[1] + 0.02, prev[2]], [0.22, 0.22, 0.24]);
          }
          prev = pt;
        }
      }
    }
  }

  function buildChunk(ci) {
    const i0 = ci * 16;
    ensure(i0 + 17);
    const m = new Mesh();
    const rows = [];
    for (let r = 0; r <= 16; r++) {
      const sm = samples.get(i0 + r);
      const s = (i0 + r) * DS;
      const b = biomeAt(s);
      const row = [];
      for (const lat of LATS) {
        const x = sm.x + sm.rx * lat, z = sm.z + sm.rz * lat;
        const y = heightAt(s, lat, x, z, b);
        row.push({ p: [x, y, z], c: terrainColor(s, lat, x, z, y, b) });
      }
      rows.push(row);
    }
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < LATS.length - 1; c++) {
        const v1 = rows[r][c], v2 = rows[r][c + 1], v3 = rows[r + 1][c + 1], v4 = rows[r + 1][c];
        const col1 = mix3(mix3(v1.c, v2.c, 0.5), v3.c, 1 / 3);
        const col2 = mix3(mix3(v1.c, v3.c, 0.5), v4.c, 1 / 3);
        m.tri(v1.p, v3.p, v2.p, col1);
        m.tri(v1.p, v4.p, v3.p, col2);
      }
    }
    for (let r = 0; r < 16; r++) {
      const s1 = (i0 + r) * DS, s2 = (i0 + r + 1) * DS;
      const l1 = lakeStrength(s1, biomeAt(s1)), l2 = lakeStrength(s2, biomeAt(s2));
      if (l1 < 0.12 || l2 < 0.12) continue;
      const sm1 = samples.get(i0 + r), sm2 = samples.get(i0 + r + 1);
      const P = (sm, lat, wl) => [sm.x + sm.rx * lat, wl, sm.z + sm.rz * lat];
      const v1 = P(sm1, 24, elevation(s1) - 1.5), v2 = P(sm1, 30 + 95 * l1, elevation(s1) - 1.5);
      const v3 = P(sm2, 30 + 95 * l2, elevation(s2) - 1.5), v4 = P(sm2, 24, elevation(s2) - 1.5);
      const wc = [0.24, 0.44, 0.52];
      m.tri(v1, v3, v2, wc, 0.25, 1);
      m.tri(v1, v4, v3, wc, 0.25, 1);
    }
    buildTrack(m, i0);
    const extras = { windmills: [] };
    decorateChunk(m, ci, i0, extras);
    const up = upload(m);
    up.windmills = extras.windmills;
    return up;
  }

  const chunks = new Map();
  function updateChunks(all) {
    const lo = Math.floor((s - 100) / CHUNK), hi = Math.floor((s + 372) / CHUNK);
    for (const [ci, ch] of chunks) {
      if (ci < lo || ci > hi) { gl.deleteBuffer(ch.buf); chunks.delete(ci); }
    }
    let budget = all ? 99 : 1;
    for (let ci = lo; ci <= hi && budget > 0; ci++) {
      if (!chunks.has(ci)) { chunks.set(ci, buildChunk(ci)); budget--; }
    }
    const minI = Math.floor((s - 170) / DS);
    for (const key of samples.keys()) if (key < minI) samples.delete(key);
  }

  const CREAM = [0.93, 0.87, 0.74];
  const TEAL = [0.15, 0.36, 0.4];
  const EMBER = [0.91, 0.38, 0.17];
  const DARK = [0.18, 0.18, 0.2];
  const GLASS = [0.16, 0.24, 0.3];

  function buildBogies(m, zPos) {
    box(m, 0, 0.85, 0, 2.9, 0.35, 13.4, DARK);
    for (const bz of zPos) {
      box(m, 0, 0.62, bz, 2.5, 0.55, 2.9, [0.15, 0.15, 0.17]);
      for (const dz of [-0.95, 0.95]) {
        box(m, 0, 0.55, bz + dz, 1.6, 0.12, 0.12, [0.25, 0.25, 0.27]);
        for (const dx of [-0.72, 0.72]) wheel(m, dx, 0.55, bz + dz, 0.55, 0.2, [0.32, 0.32, 0.35]);
      }
    }
  }
  function buildLoco() {
    const m = new Mesh();
    const prof = [[-6.9, 1.05], [6.0, 1.05], [7.1, 1.7], [7.1, 2.9], [6.2, 3.75], [-6.9, 3.75]];
    extrudeProfile(m, prof, 1.5, CREAM);
    box(m, 0, 3.8, -0.5, 2.9, 0.14, 12.4, TEAL);
    box(m, -1.53, 2.15, -0.4, 0.05, 0.5, 12.6, EMBER);
    box(m, 1.53, 2.15, -0.4, 0.05, 0.5, 12.6, EMBER);
    box(m, 0, 2.35, 7.12, 2.4, 0.42, 0.06, EMBER);
    box(m, -1.54, 2.95, 5.1, 0.04, 0.66, 1.7, GLASS, 0.15);
    box(m, 1.54, 2.95, 5.1, 0.04, 0.66, 1.7, GLASS, 0.15);
    box(m, -1.54, 2.95, 2.4, 0.04, 0.5, 1.1, GLASS, 0.15);
    box(m, 1.54, 2.95, 2.4, 0.04, 0.5, 1.1, GLASS, 0.15);
    const noseGlass = [[-1.2, 3.3, 6.55], [1.2, 3.3, 6.55], [1.2, 2.75, 7.0], [-1.2, 2.75, 7.0]];
    m.quad(noseGlass[0], noseGlass[3], noseGlass[2], noseGlass[1], GLASS, 0.2);
    box(m, -0.85, 1.95, 7.12, 0.36, 0.22, 0.08, [1, 0.93, 0.7], 1);
    box(m, 0.85, 1.95, 7.12, 0.36, 0.22, 0.08, [1, 0.93, 0.7], 1);
    box(m, -1.0, 2.2, -6.94, 0.24, 0.16, 0.05, [0.85, 0.16, 0.1], 0.9);
    box(m, 1.0, 2.2, -6.94, 0.24, 0.16, 0.05, [0.85, 0.16, 0.1], 0.9);
    box(m, 0, 3.95, -3.4, 1.7, 0.1, 1.3, DARK);
    box(m, -0.55, 4.5, -3.4, 0.07, 1.0, 0.07, DARK);
    box(m, 0.55, 4.5, -3.4, 0.07, 1.0, 0.07, DARK);
    box(m, 0, 5.02, -3.4, 1.9, 0.06, 0.1, [0.4, 0.4, 0.42]);
    box(m, 0, 3.98, 1.8, 1.2, 0.22, 2.2, [0.55, 0.55, 0.56]);
    buildBogies(m, [-4.3, 4.3]);
    return upload(m);
  }
  function buildCoach() {
    const m = new Mesh();
    box(m, 0, 2.35, 0, 3.0, 2.3, 12.4, CREAM);
    box(m, 0, 3.6, 0, 2.8, 0.2, 12.2, TEAL);
    box(m, -1.53, 2.75, 0, 0.04, 0.8, 11.2, GLASS, 0.15);
    box(m, 1.53, 2.75, 0, 0.04, 0.8, 11.2, GLASS, 0.15);
    for (let z = -5.2; z <= 5.2; z += 1.6) {
      box(m, -1.55, 2.75, z, 0.03, 0.84, 0.14, CREAM);
      box(m, 1.55, 2.75, z, 0.03, 0.84, 0.14, CREAM);
    }
    box(m, -1.53, 1.72, 0, 0.05, 0.34, 12.0, EMBER);
    box(m, 1.53, 1.72, 0, 0.05, 0.34, 12.0, EMBER);
    box(m, -1.54, 2.1, 4.9, 0.03, 1.9, 0.9, [0.85, 0.78, 0.65]);
    box(m, 1.54, 2.1, 4.9, 0.03, 1.9, 0.9, [0.85, 0.78, 0.65]);
    box(m, -1.54, 2.1, -4.9, 0.03, 1.9, 0.9, [0.85, 0.78, 0.65]);
    box(m, 1.54, 2.1, -4.9, 0.03, 1.9, 0.9, [0.85, 0.78, 0.65]);
    box(m, 0, 0.95, 6.35, 1.4, 0.3, 0.5, DARK);
    box(m, 0, 0.95, -6.35, 1.4, 0.3, 0.5, DARK);
    box(m, -1.0, 1.5, -6.24, 0.2, 0.14, 0.05, [0.85, 0.16, 0.1], 0.9);
    box(m, 1.0, 1.5, -6.24, 0.2, 0.14, 0.05, [0.85, 0.16, 0.1], 0.9);
    buildBogies(m, [-4.0, 4.0]);
    return upload(m);
  }
  const locoMesh = buildLoco();
  const coachMesh = buildCoach();
  const VEHICLES = [
    { mesh: locoMesh, off: 0, phase: 0.4 },
    { mesh: coachMesh, off: -14.6, phase: 1.7 },
    { mesh: coachMesh, off: -28.3, phase: 2.9 },
    { mesh: coachMesh, off: -42.0, phase: 4.2 }
  ];

  function buildDome() {
    const m = new Mesh();
    const R = 900, NX = 20, NY = 12;
    const pt = (iy, ix) => {
      const th = iy / NY * Math.PI, a = ix / NX * Math.PI * 2;
      return [R * Math.sin(th) * Math.cos(a), R * Math.cos(th), R * Math.sin(th) * Math.sin(a)];
    };
    for (let iy = 0; iy < NY; iy++) {
      for (let ix = 0; ix < NX; ix++) {
        m.quad(pt(iy, ix), pt(iy, ix + 1), pt(iy + 1, ix + 1), pt(iy + 1, ix), [1, 1, 1], 1);
      }
    }
    return upload(m);
  }
  function buildDisc(r, c) {
    const m = new Mesh();
    const n = 22;
    for (let j = 0; j < n; j++) {
      const a0 = j / n * Math.PI * 2, a1 = (j + 1) / n * Math.PI * 2;
      m.tri([0, 0, 0], [r * Math.cos(a0), r * Math.sin(a0), 0], [r * Math.cos(a1), r * Math.sin(a1), 0], c, 1);
    }
    return upload(m);
  }
  const domeMesh = buildDome();
  const sunMeshes = [buildDisc(60, [0.98, 0.72, 0.45]), buildDisc(34, [1, 0.85, 0.6]), buildDisc(16, [1, 0.97, 0.88])];

  function buildCloud() {
    const m = new Mesh();
    const rng = mulberry32(1234);
    const c = [0.98, 0.94, 0.88];
    blob(m, 0, 0, 0, 14, 6.5, 10, c, 0.65, rng, 0.25);
    blob(m, 11, 2, 3, 10, 5, 8, c, 0.65, rng, 0.25);
    blob(m, -10, 1.5, -2, 9, 4.5, 7, c, 0.65, rng, 0.25);
    blob(m, 3, 4.5, -3, 8, 4.5, 6, c, 0.65, rng, 0.25);
    return upload(m);
  }
  const cloudMesh = buildCloud();
  const CLOUDS = [];
  {
    const rng = mulberry32(777);
    for (let i = 0; i < 12; i++) {
      CLOUDS.push({ bx: (rng() - 0.5) * 700, bz: (rng() - 0.5) * 700, y: 75 + rng() * 40, sc: 1 + rng() * 1.2, dx: 0.6 + rng() * 0.8 });
    }
  }
  const birdBuf = gl.createBuffer();
  const birdArr = new Float32Array(7 * 2 * 3 * 11);
  function drawBirds() {
    const c = pathAt(s + 34);
    let o = 0;
    const col = [0.22, 0.2, 0.22];
    const put = (p1, p2, p3) => {
      const ax = p2[0] - p1[0], ay = p2[1] - p1[1], az = p2[2] - p1[2];
      const bx = p3[0] - p1[0], by = p3[1] - p1[1], bz = p3[2] - p1[2];
      const n = norm3([ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx]);
      for (const p of [p1, p2, p3]) {
        birdArr[o++] = p[0]; birdArr[o++] = p[1]; birdArr[o++] = p[2];
        birdArr[o++] = n[0]; birdArr[o++] = n[1]; birdArr[o++] = n[2];
        birdArr[o++] = col[0]; birdArr[o++] = col[1]; birdArr[o++] = col[2];
        birdArr[o++] = 0.3; birdArr[o++] = 0;
      }
    };
    for (let i = 0; i < 7; i++) {
      const a = t * 0.32 + i * 2.399;
      const rad = 13 + (i % 4) * 4;
      const px = c.x + Math.cos(a) * rad, pz = c.z + Math.sin(a) * rad * 0.7;
      const py = c.y + 20 + Math.sin(t * 0.7 + i * 1.3) * 2.5 + (i % 3) * 2;
      const flap = Math.sin(t * 6.5 + i * 1.7) * 0.55;
      const hx = -Math.sin(a), hz = Math.cos(a) * 0.7;
      const wx = -hz, wz = hx, wl = 1.15;
      const B = [px, py, pz], T = [px - hx * 0.55, py, pz - hz * 0.55];
      const W1 = [px + wx * wl, py + flap, pz + wz * wl];
      const W2 = [px - wx * wl, py + flap, pz - wz * wl];
      put(B, W1, T);
      put(B, T, W2);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, birdBuf);
    gl.bufferData(gl.ARRAY_BUFFER, birdArr.subarray(0, o), gl.DYNAMIC_DRAW);
    drawMesh({ buf: birdBuf, n: o / 11 }, IDENT, 1, false);
  }

  const AudioSys = {
    ctx: null, master: null, enabled: false, noiseBuf: null, timer: 0, nextJoint: 0, suspendTimer: 0, nextHorn: 0,
    ensure() {
      if (this.ctx) return true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try { this.ctx = new AC(); } catch (e) { return false; }
      const ctx = this.ctx;
      this.master = ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(ctx.destination);
      const len = ctx.sampleRate * 2;
      this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; data[i] = last * 3.5 + w * 0.4; }
      const engineFilter = ctx.createBiquadFilter();
      engineFilter.type = 'lowpass'; engineFilter.frequency.value = 180;
      const engineGain = ctx.createGain(); engineGain.gain.value = 0.055;
      const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 54;
      o1.connect(engineFilter); engineFilter.connect(engineGain); engineGain.connect(this.master); o1.start();
      const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 108;
      const g2 = ctx.createGain(); g2.gain.value = 0.03;
      o2.connect(g2); g2.connect(this.master); o2.start();
      const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = 216;
      const g3 = ctx.createGain(); g3.gain.value = 0.011;
      const vib = ctx.createOscillator(); vib.frequency.value = 5.1;
      const vibG = ctx.createGain(); vibG.gain.value = 2.4;
      vib.connect(vibG); vibG.connect(o3.frequency); vib.start();
      o3.connect(g3); g3.connect(this.master); o3.start();
      const wind = ctx.createBufferSource(); wind.buffer = this.noiseBuf; wind.loop = true;
      const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 430; wf.Q.value = 0.5;
      const wg = ctx.createGain(); wg.gain.value = 0.05;
      const wlfo = ctx.createOscillator(); wlfo.frequency.value = 0.07;
      const wlfoG = ctx.createGain(); wlfoG.gain.value = 0.022;
      wlfo.connect(wlfoG); wlfoG.connect(wg.gain); wlfo.start();
      wind.connect(wf); wf.connect(wg); wg.connect(this.master); wind.start();
      return true;
    },
    enable() {
      if (!this.ensure()) return;
      clearTimeout(this.suspendTimer);
      this.ctx.resume();
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.55, now, 0.09);
      this.enabled = true;
      this.nextJoint = s + 13.5 - (s % 13.5);
      this.nextHorn = this.ctx.currentTime + 25 + Math.random() * 20;
      clearInterval(this.timer);
      this.timer = setInterval(() => this.schedule(), 90);
    },
    disable() {
      this.enabled = false;
      clearInterval(this.timer);
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0, now, 0.07);
      this.suspendTimer = setTimeout(() => { if (!this.enabled && this.ctx) this.ctx.suspend(); }, 450);
    },
    schedule() {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running' || document.hidden) return;
      const now = this.ctx.currentTime;
      if (now > this.nextHorn) {
        this.horn(now + 0.05);
        this.nextHorn = now + 40 + Math.random() * 30;
      }
      for (;;) {
        const t = now + (this.nextJoint - s) / V;
        if (t > now + 0.35) break;
        if (t >= now - 0.02) this.clack(Math.max(t, now + 0.01));
        this.nextJoint += 13.5;
      }
    },
    clack(t) {
      const ctx = this.ctx;
      for (const dt of [0, 0.115]) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuf;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900 + Math.random() * 700; bp.Q.value = 1.1;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.3, t + dt);
        g.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.05);
        src.connect(bp); bp.connect(g); g.connect(this.master);
        src.start(t + dt, Math.random() * 1.5, 0.07);
        const osc = ctx.createOscillator(); osc.type = 'sine';
        osc.frequency.setValueAtTime(120, t + dt);
        osc.frequency.exponentialRampToValueAtTime(62, t + dt + 0.08);
        const og = ctx.createGain();
        og.gain.setValueAtTime(0.2, t + dt);
        og.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.09);
        osc.connect(og); og.connect(this.master);
        osc.start(t + dt); osc.stop(t + dt + 0.1);
      }
    },
    horn(t) {
      const ctx = this.ctx;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
      lp.connect(this.master);
      [[311, 0.05], [370, 0.045], [622, 0.016]].forEach(([f, g0]) => {
        const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = f;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(g0, t + 0.1);
        g.gain.setValueAtTime(g0, t + 0.55);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
        osc.connect(g); g.connect(lp);
        osc.start(t); osc.stop(t + 1.1);
      });
    },
    chime() {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const ctx = this.ctx, t = ctx.currentTime + 0.02;
      [[523.25, 0.05], [659.25, 0.04], [783.99, 0.028]].forEach(([f, g0], i) => {
        const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = f;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + i * 0.09);
        g.gain.exponentialRampToValueAtTime(g0, t + i * 0.09 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 1.5);
        osc.connect(g); g.connect(this.master);
        osc.start(t + i * 0.09); osc.stop(t + i * 0.09 + 1.6);
      });
    }
  };

  let soundOn = false;
  const soundBtn = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');
  if (!PREVIEW) {
    soundBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      soundBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      soundLabel.textContent = soundOn ? 'Sound on' : 'Sound off';
      if (soundOn) AudioSys.enable(); else AudioSys.disable();
    });
  }

  const proj = new Float32Array(16);
  const view = new Float32Array(16);
  const vp = new Float32Array(16);
  function fit() {
    const dpr = Math.min(window.devicePixelRatio || 1, PREVIEW ? 1.5 : 1.75);
    const w = Math.max(1, Math.round(window.innerWidth * dpr));
    const h = Math.max(1, Math.round(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    perspective(proj, 62 * Math.PI / 180, w / h, 0.5, 1600);
  }
  window.addEventListener('resize', fit);
  fit();

  let s = clamp(Number(params.get('start')) || 60, 0, 1e7);
  let t = 0;
  const iInit = Math.floor(s / DS);
  head = iInit - 40;
  makeSample(head, null);
  ensure(iInit + 110);
  updateChunks(true);

  const biomeLabel = document.getElementById('biomeName');
  let shownBiome = -1;
  function updateBiomeHud() {
    const b = biomeAt(s);
    const idx = b.t > 0.5 ? b.j : b.i;
    if (idx !== shownBiome) {
      shownBiome = idx;
      if (!PREVIEW) {
        biomeLabel.classList.add('fade');
        setTimeout(() => { biomeLabel.textContent = BIOMES[idx].name; biomeLabel.classList.remove('fade'); }, 260);
        AudioSys.chime();
      }
    }
    return b;
  }

  const camPos = [0, 0, 0];
  const fogCol = [0.92, 0.8, 0.64];
  function updateCamera() {
    const eyeP = pathAt(s - 50);
    const tgtP = pathAt(s + 20);
    const swayR = Math.sin(t * 0.63) * 0.18, swayU = Math.sin(t * 0.41 + 1.7) * 0.12;
    camPos[0] = eyeP.x + eyeP.r[0] * (2.8 + swayR) + eyeP.u[0] * (9.6 + swayU);
    camPos[1] = eyeP.y + eyeP.r[1] * (2.8 + swayR) + eyeP.u[1] * (9.6 + swayU);
    camPos[2] = eyeP.z + eyeP.r[2] * (2.8 + swayR) + eyeP.u[2] * (9.6 + swayU);
    const target = [tgtP.x + tgtP.u[0] * 2.6, tgtP.y + tgtP.u[1] * 2.6, tgtP.z + tgtP.u[2] * 2.6];
    const up = norm3(mix3([0, 1, 0], eyeP.u, 0.5));
    lookAt(view, camPos, target, up);
    mul4(vp, proj, view);
    gl.uniformMatrix4fv(U.uVP, false, vp);
    gl.uniform3fv(U.uCamPos, camPos);
  }

  function render() {
    gl.uniform1f(U.uTime, t);
    gl.uniform3fv(U.uFogCol, fogCol);
    gl.clearColor(fogCol[0], fogCol[1], fogCol[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.depthMask(false);
    translateModel(modelMat, camPos);
    drawMesh(domeMesh, modelMat, 0, true);
    const sr = norm3(cross3([0, 1, 0], SUN_DIR));
    const su = cross3(SUN_DIR, sr);
    const sunPos = [camPos[0] + SUN_DIR[0] * 850, camPos[1] + SUN_DIR[1] * 850, camPos[2] + SUN_DIR[2] * 850];
    composeModel(modelMat, sr, su, [-SUN_DIR[0], -SUN_DIR[1], -SUN_DIR[2]], sunPos);
    for (const sm of sunMeshes) drawMesh(sm, modelMat, 0, false);
    gl.depthMask(true);

    const anchor = pathAt(s);
    for (const cl of CLOUDS) {
      let wx = cl.bx + t * cl.dx - anchor.x;
      let wz = cl.bz - anchor.z;
      wx = ((wx + 360) % 720 + 720) % 720 - 360;
      wz = ((wz + 360) % 720 + 720) % 720 - 360;
      composeModel(modelMat, [cl.sc, 0, 0], [0, cl.sc * 0.8, 0], [0, 0, cl.sc], [anchor.x + wx, anchor.y + cl.y, anchor.z + wz]);
      drawMesh(cloudMesh, modelMat, 0, false);
    }

    for (const ch of chunks.values()) {
      drawMesh(ch, IDENT, 1, false);
      for (const wm of ch.windmills) {
        const a = t * 0.7;
        const ca = Math.cos(a), sa = Math.sin(a);
        const r = [wm.r[0] * ca + wm.u[0] * sa, wm.r[1] * ca + wm.u[1] * sa, wm.r[2] * ca + wm.u[2] * sa];
        const u = [-wm.r[0] * sa + wm.u[0] * ca, -wm.r[1] * sa + wm.u[1] * ca, -wm.r[2] * sa + wm.u[2] * ca];
        composeModel(modelMat, r, u, wm.f, wm.p);
        drawMesh(bladesMesh, modelMat, 1, false);
      }
    }

    for (const veh of VEHICLES) {
      const p = pathAt(s + veh.off);
      const roll = Math.sin(t * 2.3 + veh.phase) * 0.01 + p.k * 8;
      const pitch = Math.sin(t * 1.7 + veh.phase * 1.3) * 0.004;
      const cr = Math.cos(roll), srr = Math.sin(roll);
      const r = [p.r[0] * cr - p.u[0] * srr, p.r[1] * cr - p.u[1] * srr, p.r[2] * cr - p.u[2] * srr];
      const u = [p.u[0] * cr + p.r[0] * srr, p.u[1] * cr + p.r[1] * srr, p.u[2] * cr + p.r[2] * srr];
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const f = [p.f[0] * cp + u[0] * sp, p.f[1] * cp + u[1] * sp, p.f[2] * cp + u[2] * sp];
      composeModel(modelMat, r, u, f, [p.x, p.y, p.z]);
      drawMesh(veh.mesh, modelMat, 1, false);
    }
    drawBirds();
  }

  let last = performance.now();
  let raf = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    s += V * dt;
    t += dt;
    updateChunks(false);
    const b = updateBiomeHud();
    const targetFog = mix3(b.a.fog, b.b.fog, b.t);
    fogCol[0] = lerp(fogCol[0], targetFog[0], Math.min(1, dt * 1.5));
    fogCol[1] = lerp(fogCol[1], targetFog[1], Math.min(1, dt * 1.5));
    fogCol[2] = lerp(fogCol[2], targetFog[2], Math.min(1, dt * 1.5));
    updateCamera();
    render();
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      if (soundOn && AudioSys.ctx) AudioSys.ctx.suspend();
    } else {
      last = performance.now();
      if (soundOn && AudioSys.ctx) AudioSys.ctx.resume();
      if (!raf) raf = requestAnimationFrame(frame);
    }
  });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; });
  updateBiomeHud();
  updateCamera();
  render();
  raf = requestAnimationFrame(frame);
})();
