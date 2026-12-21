/*! Running Stitch. An endless railway sewn across a quilt.
    Hand-written WebGL2 and Web Audio, no dependencies. */
(() => {
'use strict';

/* ---- 00-util.js ---- */
const TAU = Math.PI * 2;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const sat = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mod = (a, n) => ((a % n) + n) % n;

/* ---- deterministic randomness: the whole world is a function of the seed ---- */
let WORLD_SEED = 7;

function hash2(ix, iz, salt) {
  let h = (Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263) + Math.imul((salt | 0) + WORLD_SEED * 7919, 1274126177)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), -2048144777);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}

function makeRng(a, b) {
  let s = (hash2(a, b, 991) * 4294967296) >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (lo, hi) => lo + (hi - lo) * next();
  next.int = (lo, hi) => Math.floor(lo + (hi - lo + 1) * next());
  next.pick = (arr) => arr[Math.floor(next() * arr.length) % arr.length];
  next.chance = (p) => next() < p;
  next.sign = () => (next() < 0.5 ? -1 : 1);
  return next;
}

/* C2 value noise in 1D, range -1..1 (the railway's curves come from this) */
function noise1(x, salt) {
  const i = Math.floor(x), f = x - i;
  const a = hash2(i, 17, salt) * 2 - 1, b = hash2(i + 1, 17, salt) * 2 - 1;
  return a + (b - a) * f * f * f * (f * (f * 6 - 15) + 10);
}
/* and its derivative */
function noise1d(x, salt) {
  const i = Math.floor(x), f = x - i;
  const a = hash2(i, 17, salt) * 2 - 1, b = hash2(i + 1, 17, salt) * 2 - 1;
  return (b - a) * 30 * f * f * (f * (f - 2) + 1);
}

/* gradient noise in 2D, roughly -1..1 */
function grad2(ix, iz, salt, dx, dz) {
  const a = hash2(ix, iz, salt) * TAU;
  return Math.cos(a) * dx + Math.sin(a) * dz;
}
function noise2(x, z, salt) {
  const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
  const a = grad2(ix, iz, salt, fx, fz), b = grad2(ix + 1, iz, salt, fx - 1, fz);
  const c = grad2(ix, iz + 1, salt, fx, fz - 1), d = grad2(ix + 1, iz + 1, salt, fx - 1, fz - 1);
  return 1.5 * (a + (b - a) * u + (c - a + (a - b - c + d) * u) * v);
}

/* ---- colour ---- */
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const toLin = (c) => c.map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
const lin = (h) => toLin(hex(h));
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const scale3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
/* nudge a colour's value and warmth so no two bits of cloth match exactly */
function vary(c, r, amt) {
  const v = 1 + (r() - 0.5) * 2 * amt, w = (r() - 0.5) * amt * 0.5;
  return [sat(c[0] * v * (1 + w)), sat(c[1] * v), sat(c[2] * v * (1 - w))];
}

/* ---- vectors and matrices (left-handed: x right, y up, z ahead) ---- */
const v3 = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
};

/* column-major 4x4 */
const m4 = {
  ident: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  mul(a, b, out = new Float32Array(16)) {
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return out;
  },
  /* z runs forward, so w = +z */
  persp(fovY, aspect, near, far) {
    const f = 1 / Math.tan(fovY / 2), d = far - near, m = new Float32Array(16);
    m[0] = f / aspect; m[5] = f; m[10] = (far + near) / d; m[11] = 1; m[14] = (-2 * far * near) / d;
    return m;
  },
  ortho(hw, hh, near, far) {
    const m = new Float32Array(16);
    m[0] = 1 / hw; m[5] = 1 / hh; m[10] = 2 / (far - near); m[14] = -(far + near) / (far - near); m[15] = 1;
    return m;
  },
  look(eye, fwd, up) {
    const z = v3.norm(fwd), x = v3.norm(v3.cross(up, z)), y = v3.cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -v3.dot(x, eye), -v3.dot(y, eye), -v3.dot(z, eye), 1]);
  },
  /* columns from three axes and an origin */
  basis: (x, y, z, o) => new Float32Array([x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, o[0], o[1], o[2], 1]),
  trans: (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
  scale: (x, y, z) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]),
  rotX: (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  rotY: (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); },
  rotZ: (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
};
/* transform a point / direction */
const mp = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
const md = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2], m[1] * p[0] + m[5] * p[1] + m[9] * p[2], m[2] * p[0] + m[6] * p[1] + m[10] * p[2]];

/* ---- 10-gl.js ---- */
/* A very small WebGL2 layer: programs, meshes, targets. */
let gl = null;
const GLX = { aniso: null, par: null, hdr: false, maxAniso: 1 };

function initGL(canvas) {
  const g = canvas.getContext('webgl2', {
    alpha: false, antialias: false, depth: false, stencil: false,
    powerPreference: 'high-performance', preserveDrawingBuffer: false,
  });
  if (!g) return false;
  gl = g;
  GLX.hdr = !!(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float'));
  GLX.aniso = g.getExtension('EXT_texture_filter_anisotropic');
  GLX.maxAniso = GLX.aniso ? g.getParameter(GLX.aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 1;
  GLX.par = g.getExtension('KHR_parallel_shader_compile');
  return true;
}

const GLSL_HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
`;

/* Programs are created all at once and linked in parallel; uniforms are looked up lazily. */
class Program {
  constructor(name, vs, fs, defines = '') {
    this.name = name;
    const mk = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, GLSL_HEAD + defines + src);
      gl.compileShader(s);
      return s;
    };
    this.v = mk(gl.VERTEX_SHADER, vs);
    this.f = mk(gl.FRAGMENT_SHADER, fs);
    this.p = gl.createProgram();
    gl.attachShader(this.p, this.v);
    gl.attachShader(this.p, this.f);
    gl.linkProgram(this.p);
    this.u = new Map();
    this.ok = false;
  }
  ready() { return !GLX.par || gl.getProgramParameter(this.p, GLX.par.COMPLETION_STATUS_KHR); }
  finish() {
    if (this.ok) return;
    if (!gl.getProgramParameter(this.p, gl.LINK_STATUS) && !gl.isContextLost()) {
      const log = [gl.getShaderInfoLog(this.v), gl.getShaderInfoLog(this.f), gl.getProgramInfoLog(this.p)].filter(Boolean).join('\n');
      throw new Error(`shader "${this.name}" failed\n${log}`);
    }
    gl.deleteShader(this.v); gl.deleteShader(this.f);
    this.ok = true;
  }
  use() { gl.useProgram(this.p); return this; }
  loc(n) {
    let l = this.u.get(n);
    if (l === undefined) { l = gl.getUniformLocation(this.p, n); this.u.set(n, l); }
    return l;
  }
  i(n, x) { const l = this.loc(n); if (l) gl.uniform1i(l, x); return this; }
  f1(n, x) { const l = this.loc(n); if (l) gl.uniform1f(l, x); return this; }
  f2(n, x, y) { const l = this.loc(n); if (l) gl.uniform2f(l, x, y); return this; }
  i2(n, x, y) { const l = this.loc(n); if (l) gl.uniform2i(l, x, y); return this; }
  f3(n, v) { const l = this.loc(n); if (l) gl.uniform3f(l, v[0], v[1], v[2]); return this; }
  f4(n, a, b, c, d) { const l = this.loc(n); if (l) gl.uniform4f(l, a, b, c, d); return this; }
  fv4(n, arr) { const l = this.loc(n); if (l) gl.uniform4fv(l, arr); return this; }
  fv1(n, arr) { const l = this.loc(n); if (l) gl.uniform1fv(l, arr); return this; }
  m4(n, m) { const l = this.loc(n); if (l) gl.uniformMatrix4fv(l, false, m); return this; }
}

function bindTex(unit, target, tex) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(target, tex); }

function tex2D(w, h, ifmt, fmt, type, { filter = gl.LINEAR, min = filter, wrap = gl.CLAMP_TO_EDGE, data = null } = {}) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  return t;
}

function fboFor(tex) {
  const f = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  return f;
}

/* interleaved vertex: pos 3f, normal 3xi8 + glow i8, uv 2f, colourA+tint 4u8, colourB+print 4u8, material 4u8 */
const VSTRIDE = 36;
class Mesh {
  constructor(vbuf, ibuf, count) {
    this.count = count;
    this.vb = gl.createBuffer(); this.ib = gl.createBuffer();
    this.itype = ibuf instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vb); gl.bufferData(gl.ARRAY_BUFFER, vbuf, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ibuf, gl.STATIC_DRAW);
  }
  /* a VAO that pairs this mesh with an instance buffer */
  vao(inst) {
    const a = gl.createVertexArray();
    gl.bindVertexArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vb);
    const at = (loc, n, type, norm, off) => { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, type, norm, VSTRIDE, off); };
    at(0, 3, gl.FLOAT, false, 0);
    at(1, 4, gl.BYTE, true, 12);
    at(2, 2, gl.FLOAT, false, 16);
    at(3, 4, gl.UNSIGNED_BYTE, true, 24);
    at(4, 4, gl.UNSIGNED_BYTE, true, 28);
    at(5, 4, gl.UNSIGNED_BYTE, false, 32);
    if (inst) {
      gl.bindBuffer(gl.ARRAY_BUFFER, inst);
      for (let k = 0; k < 3; k++) {
        gl.enableVertexAttribArray(6 + k); gl.vertexAttribPointer(6 + k, 4, gl.FLOAT, false, 64, k * 16); gl.vertexAttribDivisor(6 + k, 1);
      }
      gl.enableVertexAttribArray(9); gl.vertexAttribPointer(9, 4, gl.FLOAT, false, 64, 48); gl.vertexAttribDivisor(9, 1);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ib);
    gl.bindVertexArray(null);
    return a;
  }
}

/* growable instance list: 3 rows of a 3x4 matrix, then tint rgb + phase */
const IFLOATS = 16;
class Instances {
  constructor(cap = 16, dynamic = false) {
    this.cap = cap; this.n = 0; this.dirty = true; this.dynamic = dynamic;
    this.data = new Float32Array(cap * IFLOATS);
    this.buf = gl.createBuffer(); this.alloc = 0;
  }
  clear() { this.n = 0; this.dirty = true; }
  room(k) {
    if (this.n + k <= this.cap) return;
    while (this.n + k > this.cap) this.cap *= 2;
    const d = new Float32Array(this.cap * IFLOATS); d.set(this.data.subarray(0, this.n * IFLOATS)); this.data = d;
  }
  push(m, tint, phase = 0) {
    this.room(1);
    const d = this.data, o = this.n++ * IFLOATS;
    d[o] = m[0]; d[o + 1] = m[4]; d[o + 2] = m[8]; d[o + 3] = m[12];
    d[o + 4] = m[1]; d[o + 5] = m[5]; d[o + 6] = m[9]; d[o + 7] = m[13];
    d[o + 8] = m[2]; d[o + 9] = m[6]; d[o + 10] = m[10]; d[o + 11] = m[14];
    if (tint) { d[o + 12] = tint[0]; d[o + 13] = tint[1]; d[o + 14] = tint[2]; } else { d[o + 12] = d[o + 13] = d[o + 14] = 1; }
    d[o + 15] = phase;
    this.dirty = true;
  }
  upload() {
    if (!this.dirty) return;
    this.dirty = false;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    if (this.alloc < this.cap || this.dynamic) { gl.bufferData(gl.ARRAY_BUFFER, this.cap * IFLOATS * 4, gl.DYNAMIC_DRAW); this.alloc = this.cap; }
    if (this.n) gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.data, 0, this.n * IFLOATS);
  }
}

/* ---- 20-fabrics.js ---- */
/* Every cloth in the quilt is woven here at load time: no image files.
   One texture-array layer each. rg = normal, b = height, a = tone. */
const FAB = {
  COTTON: 0, DENIM: 1, CORD: 2, BURLAP: 3, FELT: 4, KNIT: 5, VELVET: 6, THREAD: 7,
  SMOOTH: 8, WOOD: 9, CABLE: 10, ROPE: 11, TWEED: 12, METAL: 13, FLUFF: 14, WRINKLE: 15,
};
/* tiles per unit, relief, tone contrast, cavity darkening */
const FAB_P = new Float32Array([
  0.50, 0.75, 0.55, 0.45, /* cotton */
  0.36, 0.80, 0.80, 0.45, /* denim */
  0.26, 1.15, 0.45, 0.75, /* corduroy */
  0.40, 1.10, 0.85, 0.85, /* burlap */
  0.42, 0.62, 0.50, 0.30, /* felt */
  0.34, 1.10, 0.45, 0.80, /* knit */
  0.22, 0.35, 0.55, 0.10, /* velvet */
  0.62, 0.95, 0.65, 0.60, /* wound thread */
  0.30, 0.15, 0.10, 0.00, /* smooth */
  0.22, 0.45, 0.85, 0.20, /* wood */
  0.135, 1.20, 0.35, 0.85, /* cable knit */
  0.80, 1.10, 0.50, 0.75, /* rope */
  0.36, 0.85, 1.00, 0.50, /* tweed */
  0.30, 0.20, 0.20, 0.00, /* metal */
  0.20, 1.00, 0.40, 0.35, /* fluff */
  0.10, 1.00, 0.30, 0.00, /* wrinkle */
]);

const FS_FABRIC = `
uniform int uLayer; in vec2 vUv; out vec4 o;
const float PI = 3.14159265;
float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p, vec2 per){
  vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  vec2 a = mod(i, per), b = mod(i + 1., per);
  return mix(mix(h2(a), h2(vec2(b.x, a.y)), f.x), mix(h2(vec2(a.x, b.y)), h2(b), f.x), f.y);
}
float fbm(vec2 uv, vec2 f){ float s = 0., a = .5; for (int k = 0; k < 4; k++){ s += a * vn(uv * f, f); f *= 2.; a *= .5; } return s / .9375; }
float clamp01(float x){ return clamp(x, 0., 1.); }
float ridge(float n, float k){ return pow(1. - abs(2.*n - 1.), k); }
/* a tangle of fibres: stretched noise in several (integer, so still tileable) directions */
float fibres(vec2 uv, float f, float k){
  vec2 w = uv + .035 * vec2(vn(uv*5., vec2(5.)), vn(uv*5. + 2.5, vec2(5.)));
  float h = 0.;
  h = max(h, ridge(vn(w * vec2(f, 5.*f), vec2(f, 5.*f)), k));
  h = max(h, ridge(vn(w * vec2(5.*f, f) + .3, vec2(5.*f, f)), k) * .95);
  vec2 q = vec2(uv.x + uv.y, uv.y - uv.x) + (w - uv);
  h = max(h, ridge(vn(q * vec2(f, 4.*f), vec2(f, 4.*f)), k) * .9);
  h = max(h, ridge(vn(q * vec2(4.*f, f) + .7, vec2(4.*f, f)), k) * .9);
  q = vec2(2.*uv.x + uv.y, 2.*uv.y - uv.x) + (w - uv);
  h = max(h, ridge(vn(q * vec2(f, 3.*f), vec2(f, 3.*f)), k) * .85);
  return h;
}
vec2 plain(vec2 uv, vec2 n, float irr){
  vec2 p = uv * n;
  p.x += irr * (vn(uv * vec2(n.x, n.y*.25), vec2(n.x, n.y*.25)) - .5);
  p.y += irr * (vn(uv * vec2(n.x*.25, n.y) + .5, vec2(n.x*.25, n.y)) - .5);
  vec2 c = floor(p), f = fract(p) - .5;
  float s = mod(c.x + c.y, 2.) < 1. ? 1. : -1.;
  float kx = 4.2 + irr*3.*h2(vec2(mod(c.x, n.x), 7.)), ky = 4.2 + irr*3.*h2(vec2(mod(c.y, n.y), 3.));
  float warp = sqrt(max(0., 1. - kx*f.x*f.x)) * (.5 + .5*s*cos(PI*f.y));
  float weft = sqrt(max(0., 1. - ky*f.y*f.y)) * (.5 - .5*s*cos(PI*f.x));
  float tone = warp > weft ? h2(vec2(mod(c.x, n.x), 1.)) : h2(vec2(mod(c.y, n.y), 2.));
  return vec2(max(warp, weft), tone);
}
vec2 lobe(vec2 uv, vec2 n){            /* stockinette: columns of V */
  vec2 p = uv * n; float cx = floor(p.x), x = fract(p.x) - .5, sd = sign(x); x = abs(x);
  float v = p.y + x*1.05, best = 0., tw = 0.;
  for (int k = -1; k <= 1; k++){
    float t = fract(v) - .5 + float(k);
    float e = 1. - pow((x - .25)/.255, 2.) - pow(t/.80, 2.);
    float h = sqrt(max(e, 0.)) * (1. - .22*t);
    if (h > best) { best = h; tw = t; }
  }
  float ply = .5 + .5*sin((x*2.2 + tw*1.6)*PI*3.2);
  return vec2(best * (.88 + .12*ply), .35 + .3*ply + .35*h2(vec2(mod(cx, n.x), mod(floor(v), n.y))));
}
vec2 cloth(vec2 uv){                   /* height, tone */
  uv = fract(uv);
  if (uLayer == 0) { vec2 w = plain(uv, vec2(32.), .5); return vec2(w.x + .10*fbm(uv, vec2(64.)), .3 + .4*w.y + .3*fbm(uv, vec2(24., 64.))); }
  if (uLayer == 1) {
    vec2 n = vec2(40.), p = uv*n; p.x += .25*(vn(uv*vec2(40., 10.), vec2(40., 10.)) - .5);
    float c = floor(p.x), fx = fract(p.x) - .5, fy = fract(p.y) - .5;
    float t = mod(p.y + c, 4.), d = min(abs(t - .5), 4. - abs(t - .5));
    float over = smoothstep(.25, .85, d);
    float warp = sqrt(max(0., 1. - 4.1*fx*fx)) * (.35 + .65*over);
    float weft = sqrt(max(0., 1. - 4.4*fy*fy)) * .62 * (1. - over);
    float fleck = step(warp, weft) * .85;
    float slub = h2(vec2(mod(c, 40.), 5.));
    return vec2(max(warp, weft), clamp01(1. - fleck - .30*slub*vn(uv*vec2(40., 12.), vec2(40., 12.)) - .12*fbm(uv, vec2(16.))));
  }
  if (uLayer == 2) {
    float x = uv.x*8. + .10*(vn(uv*vec2(8., 6.), vec2(8., 6.)) - .5), r = abs(fract(x) - .5)*2.;
    float prof = sqrt(max(0., 1. - pow(r, 2.4)));
    float nap = vn(uv*vec2(64., 192.), vec2(64., 192.))*.55 + vn(uv*vec2(128., 96.), vec2(128., 96.))*.45;
    return vec2(prof*(.86 + .14*nap), .25 + .45*nap + .3*fbm(uv, vec2(8., 24.)));
  }
  if (uLayer == 3) {
    vec2 w = plain(uv, vec2(14.), .95); float fb = fibres(uv, 7., 3.);
    return vec2(w.x*.88 + .12*fb*step(.05, w.x), .15 + .55*w.y + .3*fb);
  }
  if (uLayer == 4) {
    float a = fibres(uv, 5., 5.), b = fibres(uv + .37, 11., 4.), m = fbm(uv, vec2(9.));
    return vec2(.45*a + .35*b + .35*m, .25*a + .25*b + .5*m);
  }
  if (uLayer == 5) return lobe(uv, vec2(10., 14.));
  if (uLayer == 6) { float m = fbm(uv, vec2(3.)), f = fbm(uv, vec2(60.)); return vec2(m*.8 + f*.12, smoothstep(.3, .7, m)*.8 + .2*f); }
  if (uLayer == 7) {
    float v = uv.y*20. + .30*(vn(uv*vec2(4., 20.), vec2(4., 20.)) - .5), c = floor(v), f = fract(v) - .5;
    float ply = .5 + .5*sin((uv.x*46. + f*1.4)*2.*PI);
    return vec2(sqrt(max(0., 1. - 4.*f*f))*(.86 + .14*ply), .2 + .5*h2(vec2(mod(c, 20.), 9.)) + .3*ply);
  }
  if (uLayer == 8) { float m = fbm(uv, vec2(12.)); return vec2(m*.3, m); }
  if (uLayer == 9) {
    float w = fbm(uv, vec2(2., 6.));
    float g = vn(vec2(uv.x*3., uv.y*46. + w*4.), vec2(3., 46.))*.6 + vn(vec2(uv.x*6., uv.y*110.), vec2(6., 110.))*.4;
    float ring = .5 + .5*sin((uv.y*5. + w*1.6)*2.*PI);
    return vec2(g*.5, .15 + .5*g + .35*ring);
  }
  if (uLayer == 10) {
    float u = fract(uv.x*2.), y = uv.y, s = sin(2.*PI*y*2.), c = cos(2.*PI*y*2.);
    float best = 0., tone = .5;
    /* purl ground: rows of little bumps */
    vec2 pb = vec2(uv.x*36., uv.y*40.); vec2 pf = fract(pb + vec2(.5*mod(floor(pb.y), 2.), 0.)) - .5;
    float purl = sqrt(max(0., 1. - pf.x*pf.x*4.6 - pf.y*pf.y*4.6));
    best = .30*purl; tone = .3 + .3*purl;
    for (int k = 0; k < 2; k++) {
      float sg = k == 0 ? 1. : -1., cx = .5 + sg*.145*s, r = (u - cx)/.150;
      float e = sqrt(max(0., 1. - r*r));
      float st = abs(fract(y*30. + abs(r)*.9*1. ) - .5)*2.;
      float vee = 1. - pow(st, 3.);
      float col = 1. - .5*pow(abs(fract(r*1.0 + .5) - .5)*2., 6.);
      float h = e*(.72 + .24*sg*c)*(.80 + .20*vee)*(.9 + .1*col);
      if (h > best) { best = h; tone = .45 + .35*vee; }
    }
    /* a plain rib between cables */
    float ru = abs(fract(uv.x*2. + .5) - .5)/.055;
    float rib = sqrt(max(0., 1. - ru*ru))*.55*(.75 + .25*(1. - pow(abs(fract(y*30. + ru*.7) - .5)*2., 3.)));
    if (rib > best) { best = rib; tone = .7; }
    return vec2(best, tone);
  }
  if (uLayer == 11) {
    float t = fract(uv.x*4. + uv.y*2.) - .5, r = sqrt(max(0., 1. - 3.8*t*t));
    float f = vn(vec2(uv.x*8. - uv.y*4., uv.y*24. + uv.x*24.), vec2(8., 24.));
    return vec2(r*(.88 + .12*f), .3 + .4*f + .3*r);
  }
  if (uLayer == 12) {
    vec2 n = vec2(32.), p = uv*n; float c = floor(p.x), g = mod(floor(c/8.), 2.) < 1. ? 1. : -1.;
    float fx = fract(p.x) - .5, fy = fract(p.y) - .5, t = mod(p.y + g*c, 4.);
    float over = step(2., t);
    float a = sqrt(max(0., 1. - 4.*fx*fx)), b = sqrt(max(0., 1. - 4.*fy*fy));
    float neps = step(.965, h2(floor(uv*vec2(48.)) + 3.));
    return vec2(mix(b, a, over)*(.75 + .25*fibres(uv, 7., 3.)), mix(.16, .74, over) + neps*.26 + .12*(fbm(uv, vec2(32.)) - .5));
  }
  if (uLayer == 13) { float m = vn(uv*vec2(4., 160.), vec2(4., 160.)); return vec2(m*.25, m); }
  if (uLayer == 14) { float m = fbm(uv, vec2(5.)), f = fibres(uv, 6., 3.); return vec2(m*.8 + f*.25, .3*f + .7*m); }
  float w = fbm(uv, vec2(6.)); return vec2(w, fbm(uv + .5, vec2(4.)));
}
void main(){ vec2 c = clamp(cloth(vUv), 0., 1.); float q = c.x*255.; o = vec4(floor(q)/255., fract(q), c.y, 1.); }`;

/* second pass: relief to normals, so the weave itself is only evaluated once a texel */
const FS_FABRIC_N = `
uniform sampler2D uH; uniform int uLayer; uniform float uRes; out vec4 o;
float h(ivec2 p){ int n = int(uRes); vec4 t = texelFetch(uH, (p + n) % n, 0); return t.r + t.g/255.; }
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy); vec4 t = texelFetch(uH, p, 0);
  float hx = h(p + ivec2(1, 0)) - h(p - ivec2(1, 0)), hy = h(p + ivec2(0, 1)) - h(p - ivec2(0, 1));
  float K[16] = float[16](9., 8., 18., 14., 14., 13., 40., 12., 12., 10., 22., 34., 12., 12., 26., 50.);
  float k = K[uLayer]*uRes/512.;
  vec3 n = normalize(vec3(-hx*k, -hy*k, 1.));
  o = vec4(n.xy*.5 + .5, t.r + t.g/255., t.b);
}`;

const VS_FULL = `
out vec2 vUv;
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); vUv = p; gl_Position = vec4(p*2. - 1., 0., 1.); }`;

function bakeFabrics(prog, progN, size) {
  const n = 16, levels = Math.floor(Math.log2(size)) + 1;
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, t);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, levels, gl.RGBA8, size, size, n);
  const f = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.viewport(0, 0, size, size);
  gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  gl.bindVertexArray(null);
  const ht = tex2D(size, size, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, { filter: gl.NEAREST }), hf = fboFor(ht);
  for (let k = 0; k < n; k++) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, hf);
    bindTex(0, gl.TEXTURE_2D, null);
    prog.use().i('uLayer', k);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, t, 0, k);
    bindTex(0, gl.TEXTURE_2D, ht);
    progN.use().i('uH', 0).i('uLayer', k).f1('uRes', size);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  gl.deleteFramebuffer(f); gl.deleteFramebuffer(hf); gl.deleteTexture(ht);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, t);
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.REPEAT);
  if (GLX.aniso) gl.texParameterf(gl.TEXTURE_2D_ARRAY, GLX.aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, GLX.maxAniso));
  return t;
}

/* ---- printed cotton: red = second colour, green = third colour, blue = dark ink ---- */
const PRINT = {
  NONE: 0, DOTS: 1, GINGHAM: 2, TICKING: 3, DITSY: 4, PLAID: 5, CHEVRON: 6, LEAVES: 7, STARS: 8, BLOOMS: 9,
  WAVES: 10, HEMP: 11, HITOMEZASHI: 12, LABEL: 13, TAPE: 14, LACE: 15, SPOOLTOP: 16, GEESE: 17, BED: 18, NAMES: 19, ZIP: 20, DIGITS: 21,
};
const PRINT_N = 22;

function bakePrints(size) {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d', { willReadFrequently: false });
  const R = '#f00', G = '#0f0', B = '#00f', K = '#000';
  /* repeat a drawing at the tile edges so prints wrap */
  const wrap = (x, y, r, fn) => {
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
      if (x + dx > -r && x + dx < S + r && y + dy > -r && y + dy < S + r) { c.save(); c.translate(x + dx, y + dy); fn(); c.restore(); }
    }
  };
  const disc = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  const leaf = (len, w, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -w, len, 0); c.quadraticCurveTo(len * 0.5, w, 0, 0); c.fill(); };
  const flower = (r, petals, col, eye) => {
    for (let k = 0; k < petals; k++) { c.save(); c.rotate((k / petals) * TAU); c.fillStyle = col; c.beginPath(); c.ellipse(r * 0.58, 0, r * 0.46, r * 0.33, 0, 0, TAU); c.fill(); c.restore(); }
    disc(0, 0, r * 0.27, eye);
  };
  const star = (r, k, col) => { c.fillStyle = col; c.beginPath(); for (let q = 0; q < k * 2; q++) { const a = (q / (k * 2)) * TAU, rr = q & 1 ? r * 0.45 : r; c.lineTo(Math.sin(a) * rr, -Math.cos(a) * rr); } c.fill(); };
  const rnd = makeRng(4, 4);
  const spread = (n, gap) => { const p = []; let guard = 0; while (p.length < n && guard++ < 6000) { const x = rnd() * S, y = rnd() * S; if (p.every((q) => { const dx = Math.abs(q[0] - x), dy = Math.abs(q[1] - y); return Math.hypot(Math.min(dx, S - dx), Math.min(dy, S - dy)) > gap; })) p.push([x, y]); } return p; };

  const draw = {
    [PRINT.DOTS]() { for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) wrap((x + (y & 1) * 0.5 + 0.25) * 128, (y + 0.5) * 64, 24, () => disc(0, 0, 19, R)); },
    [PRINT.GINGHAM]() {
      c.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 8; k++) { c.fillStyle = 'rgb(118,0,0)'; c.fillRect(k * 64, 0, 32, S); c.fillRect(0, k * 64, S, 32); }
      c.globalCompositeOperation = 'source-over';
    },
    [PRINT.TICKING]() { for (let k = 0; k < 4; k++) { const x = k * 128; c.fillStyle = R; c.fillRect(x + 30, 0, 34, S); c.fillRect(x + 12, 0, 7, S); c.fillRect(x + 75, 0, 7, S); c.fillStyle = G; c.fillRect(x + 104, 0, 6, S); } },
    [PRINT.DITSY]() {
      for (const [x, y] of spread(34, 66)) { const a = rnd() * TAU, r = 17 + rnd() * 10; wrap(x, y, 60, () => { c.rotate(a); for (let k = 0; k < 3; k++) { c.save(); c.rotate(k * 2.1 + 0.5); c.translate(r * 0.7, 0); leaf(24, 8, G); c.restore(); } flower(r, 5, R, G); }); }
      for (const [x, y] of spread(60, 40)) wrap(x, y, 8, () => disc(0, 0, 3.6, G));
    },
    [PRINT.PLAID]() {
      c.globalCompositeOperation = 'lighter';
      const bar = (p, w, col) => { c.fillStyle = col; c.fillRect(p, 0, w, S); c.fillRect(0, p, S, w); };
      for (let k = 0; k < 2; k++) { const o = k * 256; bar(o + 30, 84, 'rgb(105,0,0)'); bar(o + 150, 12, 'rgb(0,150,0)'); bar(o + 176, 12, 'rgb(0,150,0)'); bar(o + 66, 10, 'rgb(0,0,120)'); bar(o + 226, 6, 'rgb(150,0,0)'); }
      c.globalCompositeOperation = 'source-over';
    },
    [PRINT.CHEVRON]() { c.lineWidth = 26; c.lineJoin = 'miter'; for (let k = -1; k < 9; k++) { c.strokeStyle = k & 1 ? R : R; c.beginPath(); for (let x = -1; x <= 9; x++) c.lineTo(x * 64, k * 64 + (x & 1 ? 0 : 42)); c.stroke(); } },
    [PRINT.LEAVES]() {
      for (const [x, y] of spread(15, 104)) { const a = rnd() * TAU; wrap(x, y, 90, () => { c.rotate(a); c.strokeStyle = R; c.lineWidth = 4; c.beginPath(); c.moveTo(-58, 0); c.quadraticCurveTo(0, 14, 58, 0); c.stroke(); for (let k = -2; k <= 2; k++) for (const s of [-1, 1]) { c.save(); c.translate(k * 22, 5); c.rotate(s * 0.95); leaf(30, 11, R); c.restore(); } c.translate(58, 0); leaf(26, 10, R); }); }
      for (const [x, y] of spread(26, 60)) wrap(x, y, 8, () => disc(0, 0, 5, G));
    },
    [PRINT.STARS]() { for (const [x, y] of spread(22, 84)) { const a = rnd() * TAU, r = 12 + rnd() * 18; wrap(x, y, 40, () => { c.rotate(a); star(r, 5, R); }); } for (const [x, y] of spread(60, 40)) wrap(x, y, 6, () => disc(0, 0, 2.6 + rnd() * 0, G)); },
    [PRINT.BLOOMS]() {
      for (const [x, y] of spread(8, 156)) { const a = rnd() * TAU, r = 58 + rnd() * 22; wrap(x, y, 150, () => { c.rotate(a); for (let k = 0; k < 4; k++) { c.save(); c.rotate(k * 1.57 + 0.4); c.translate(r * 0.8, 0); leaf(56, 18, B); c.restore(); } flower(r, 8, R, G); c.scale(0.55, 0.55); c.rotate(0.4); flower(r, 7, '#f60', G); }); }
      for (const [x, y] of spread(26, 70)) wrap(x, y, 14, () => { flower(12, 5, G, R); });
    },
    [PRINT.WAVES]() { /* seigaiha, in running stitch */
      c.lineCap = 'round';
      const W = 128, H = 64;
      for (let row = -1; row <= 9; row++) for (let col = -1; col <= 5; col++) {
        const x = col * W + (row & 1 ? W / 2 : 0), y = row * H + H;
        c.fillStyle = K; c.beginPath(); c.arc(x, y, W / 2, 0, TAU); c.fill();
        for (const r of [58, 42, 26, 10]) { const arc = Math.PI * r, n = Math.max(2, Math.round(arc / 21)); c.strokeStyle = R; c.lineWidth = 6.5; c.setLineDash([(arc / n) * 0.52, (arc / n) * 0.48]); c.beginPath(); c.arc(x, y, r, Math.PI, TAU); c.stroke(); }
      }
      c.setLineDash([]);
    },
    [PRINT.HEMP]() { /* asanoha, in running stitch */
      c.strokeStyle = R; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([13, 12]);
      const W = 128, H = 128;
      const ln = (a, b, p, q) => { c.beginPath(); c.moveTo(a, b); c.lineTo(p, q); c.stroke(); };
      for (let y = -1; y < 5; y++) for (let x = -1; x < 5; x++) { const ox = x * W, oy = y * H; ln(ox, oy, ox + W, oy + H); ln(ox + W, oy, ox, oy + H); ln(ox + W / 2, oy, ox + W / 2, oy + H); ln(ox, oy + H / 2, ox + W, oy + H / 2); ln(ox, oy, ox + W / 2, oy + H / 2 - 40); ln(ox + W, oy, ox + W / 2, oy + 24); ln(ox, oy + H, ox + W / 2, oy + H - 24); ln(ox + W, oy + H, ox + W / 2, oy + H - 24); ln(ox, oy, ox + W / 2, oy + 24); }
      c.setLineDash([]);
    },
    [PRINT.HITOMEZASHI]() { /* one-stitch sashiko: the pattern falls out of coin tosses */
      const n = 16, u = S / n; c.strokeStyle = R; c.lineWidth = 6.5; c.lineCap = 'round';
      const a = [...Array(n)].map(() => rnd() < 0.5), b = [...Array(n)].map(() => rnd() < 0.5);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        if (((j & 1) === 1) === a[i]) { c.beginPath(); c.moveTo(j * u + 7, i * u); c.lineTo((j + 1) * u - 7, i * u); c.stroke(); }
        if (((j & 1) === 1) === b[i]) { c.beginPath(); c.moveTo(i * u, j * u + 7); c.lineTo(i * u, (j + 1) * u - 7); c.stroke(); }
      }
    },
    [PRINT.LABEL]() { /* the woven label on the last coach */
      c.fillStyle = R; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.save(); c.translate(256, 128); c.scale(0.94, 1); c.font = 'bold 74px Georgia, "Times New Roman", serif'; c.fillText('Running', 0, -36); c.fillText('Stitch', 0, 42); c.restore();
      c.strokeStyle = R; c.lineWidth = 6; c.setLineDash([22, 14]); c.strokeRect(20, 20, 472, 216); c.setLineDash([]);
      /* lower half: number plate */
      c.font = 'bold 190px Georgia, "Times New Roman", serif'; c.fillText('7', 256, 392);
    },
    [PRINT.TAPE]() { /* measuring tape, ten marks a tile */
      c.fillStyle = R;
      for (let k = 0; k < 40; k++) { const y = (k * S) / 40, L = k % 20 === 0 ? 150 : k % 10 === 0 ? 110 : k % 5 === 0 ? 80 : 46; c.fillRect(0, y, L, k % 10 === 0 ? 6 : 4); c.fillRect(S - L, y, L, k % 10 === 0 ? 6 : 4); }
    },
    [PRINT.DIGITS]() { /* four to a row, for the tape to count with */
      c.fillStyle = R; c.font = 'bold 116px Arial, Helvetica, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let d = 0; d < 10; d++) c.fillText(String(d), (d & 3) * 128 + 64, (d >> 2) * 128 + 70);
    },
    [PRINT.LACE]() { /* a doily: red is thread, black is hole */
      c.translate(256, 256); c.strokeStyle = R; c.fillStyle = R; c.lineCap = 'round';
      disc(0, 0, 34, R); disc(0, 0, 13, K);
      const ring = (r, w) => { c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); };
      ring(56, 9);
      for (let k = 0; k < 12; k++) { c.save(); c.rotate((k / 12) * TAU); c.lineWidth = 9; c.beginPath(); c.moveTo(56, 0); c.lineTo(112, 0); c.stroke(); c.beginPath(); c.ellipse(86, 0, 26, 12, 0, 0, TAU); c.fill(); c.fillStyle = K; c.beginPath(); c.ellipse(86, 0, 12, 4, 0, 0, TAU); c.fill(); c.fillStyle = R; c.restore(); }
      ring(114, 12);
      for (let k = 0; k < 24; k++) { c.save(); c.rotate(((k + 0.5) / 24) * TAU); c.lineWidth = 6; c.beginPath(); c.moveTo(114, 0); c.lineTo(158, 0); c.stroke(); c.restore(); }
      ring(160, 14);
      for (let k = 0; k < 16; k++) { c.save(); c.rotate((k / 16) * TAU); c.lineWidth = 9; c.beginPath(); c.arc(186, 0, 26, 0, TAU); c.stroke(); disc(186, 0, 9, R); c.restore(); }
      ring(214, 9);
      for (let k = 0; k < 24; k++) { c.save(); c.rotate((k / 24) * TAU); c.lineWidth = 10; c.beginPath(); c.arc(222, 0, 24, -1.7, 1.7); c.stroke(); disc(238, 0, 6, R); c.restore(); }
      c.setTransform(1, 0, 0, 1, 0, 0);
    },
    [PRINT.SPOOLTOP]() { /* paper label on the end of a spool */
      c.fillStyle = R; c.beginPath(); c.arc(256, 256, 196, 0, TAU); c.fill(); c.strokeStyle = G; c.lineWidth = 10; c.beginPath(); c.arc(256, 256, 168, 0, TAU); c.stroke();
      c.save(); c.translate(256, 256); for (let k = 0; k < 28; k++) { c.rotate(TAU / 28); c.fillStyle = G; c.fillRect(136, -4, 18, 8); } c.restore(); disc(256, 256, 78, G); disc(256, 256, 54, B);
    },
    [PRINT.BED]() { /* grain-sack linen with pinked edges; blue marks the way out */
      c.fillStyle = B; const n = 14, h = S / n; for (const s of [0, 1]) { c.beginPath(); c.moveTo(s * S, 0); for (let k = 0; k < n; k++) { c.lineTo(Math.abs(s * S - 5), k * h); c.lineTo(Math.abs(s * S - 21), (k + 0.5) * h); } c.lineTo(Math.abs(s * S - 5), S); c.lineTo(s * S, S); c.fill(); }
      c.fillStyle = R; for (const x of [52, 68]) { c.fillRect(x, 0, x === 52 ? 9 : 4, S); c.fillRect(S - x - (x === 52 ? 9 : 4), 0, x === 52 ? 9 : 4, S); }
      c.strokeStyle = G; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([26, 38]); for (const x of [156, 356]) { c.beginPath(); c.moveTo(x, 13); c.lineTo(x, S); c.stroke(); } c.setLineDash([]);
    },
    [PRINT.NAMES]() { /* one row per country */
      c.fillStyle = R; c.textAlign = 'center'; c.textBaseline = 'middle'; COUNTRIES.forEach((o, k) => { c.font = 'bold 56px Georgia, "Times New Roman", serif'; const w = c.measureText(o.name).width; c.save(); c.translate(256, (k + 0.52) * (S / 6)); c.scale(Math.min(1, 486 / w), 1); c.fillText(o.name, 0, 0); c.restore(); });
    },
    [PRINT.ZIP]() { c.fillStyle = R; const n = 14, h = S / n; for (let k = 0; k < n; k++) { c.fillRect(196, k * h + 3, 74, h * 0.42); c.fillRect(242, (k + 0.5) * h + 3, 74, h * 0.42); } c.fillStyle = B; c.fillRect(120, 0, 5, S); c.fillRect(387, 0, 5, S); c.fillRect(66, 0, 3, S); c.fillRect(443, 0, 3, S); },
    [PRINT.GEESE]() { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) & 1 ? R : G; c.beginPath(); c.moveTo(x * 128 + 8, y * 128 + 120); c.lineTo(x * 128 + 64, y * 128 + 14); c.lineTo(x * 128 + 120, y * 128 + 120); c.fill(); } },
  };

  const levels = Math.floor(Math.log2(size)) + 1;
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, t);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, levels, gl.RGBA8, size, size, PRINT_N);
  let src = cv, small = null, sc = null;
  if (size !== S) { small = document.createElement('canvas'); small.width = small.height = size; sc = small.getContext('2d'); sc.imageSmoothingQuality = 'high'; src = small; }
  for (let k = 0; k < PRINT_N; k++) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.fillStyle = K; c.fillRect(0, 0, S, S);
    if (draw[k]) { c.save(); draw[k](); c.restore(); }
    if (sc) sc.drawImage(cv, 0, 0, size, size);
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, k, size, size, 1, gl.RGBA, gl.UNSIGNED_BYTE, src);
  }
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.REPEAT);
  if (GLX.aniso) gl.texParameterf(gl.TEXTURE_2D_ARRAY, GLX.aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, GLX.maxAniso));
  cv.width = 1; if (small) small.width = 1;
  return t;
}

/* ---- 30-mesh.js ---- */
/* A little sewing kit for building meshes in code. 1 unit is about 5 mm of real cloth:
   pins are as tall as trees, cotton reels are houses. */
let DETAIL = 1; /* strands per pom-pom, thinned for small pictures */
let LOD = 0;    /* 1 while cutting the plain version of something, for use in the distance; 2 for the plainest, in thumbnails */
class MB {
  constructor() {
    this.b = []; this.i = []; this.n = 0;
    this.m = m4.ident(); this.st = [];
    this.s = { a: [1, 1, 1], b: [1, 1, 1], print: 0, fab: FAB.FELT, gloss: 0, sheen: 0.5, tint: 0, glow: 0, uv: 1, ao: 1 };
    this.aoFn = null; this.colFn = null;
  }
  /* set material; colours are hex strings or [r,g,b] in display space */
  mat(o) {
    const s = { ...this.s, fab: FAB.FELT, print: 0, gloss: 0, sheen: 0.5, tint: 0, glow: 0, uv: 1, ao: 1, ...o };
    if (typeof s.a === 'string') s.a = hex(s.a);
    if (typeof s.b === 'string') s.b = hex(s.b);
    this.s = s; return this;
  }
  push(m) { this.st.push(this.m); this.m = m4.mul(this.m, m); return this; }
  pop() { this.m = this.st.pop(); return this; }
  at(x, y, z, fn) { this.push(m4.trans(x, y, z)); fn(this); return this.pop(); }
  dirN(n) {
    const m = this.m, c0 = [m[0], m[1], m[2]], c1 = [m[4], m[5], m[6]], c2 = [m[8], m[9], m[10]];
    const a = v3.cross(c1, c2), b = v3.cross(c2, c0), c = v3.cross(c0, c1);
    return v3.norm([a[0] * n[0] + b[0] * n[1] + c[0] * n[2], a[1] * n[0] + b[1] * n[1] + c[1] * n[2], a[2] * n[0] + b[2] * n[1] + c[2] * n[2]]);
  }
  vert(p, n, u, v, ao = 1) {
    const s = this.s, P = mp(this.m, p), N = this.dirN(n);
    let col = s.a; if (this.colFn) col = this.colFn(p, col) || col;
    let A = s.ao * ao; if (this.aoFn) A *= this.aoFn(P, N);
    this.b.push(P[0], P[1], P[2], N[0], N[1], N[2], s.glow, u * s.uv, v * s.uv, col[0], col[1], col[2], s.tint, s.b[0], s.b[1], s.b[2], s.print, s.fab, s.gloss, s.sheen, A);
    return this.n++;
  }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  /* patch of vertices laid out rows x cols; flip reverses the outside */
  grid(rows, cols, base, flip = false) {
    for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) {
      const a = base + r * cols + c, b = a + 1, d = a + cols, e = d + 1;
      if (flip) { this.tri(a, b, d); this.tri(b, e, d); } else { this.tri(a, d, b); this.tri(b, d, e); }
    }
  }
  /* revolve smooth runs of [r, y] about y; each run is shaded smoothly, seams between runs stay crisp */
  lathe(runs, seg = 16, o = {}) {
    if (LOD && !o.rfn) seg = Math.max(o.to ? 2 : 5, Math.round(seg * (LOD > 1 ? 0.4 : 0.55)));
    if (typeof runs[0][0] === 'number') runs = [runs];
    const a0 = o.from ?? 0, a1 = o.to ?? TAU; let v = 0;
    for (const run of runs) {
      const base = this.n, k = run.length;
      for (let t = 0; t < k; t++) {
        const p = run[t], q0 = run[Math.max(0, t - 1)], q1 = run[Math.min(k - 1, t + 1)];
        let nx = q1[1] - q0[1], ny = -(q1[0] - q0[0]); const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
        if (t) v += Math.hypot(p[0] - run[t - 1][0], p[1] - run[t - 1][1]);
        for (let s = 0; s <= seg; s++) {
          const th = a0 + ((a1 - a0) * s) / seg, c = Math.cos(th), S = Math.sin(th);
          const wob = o.rfn ? o.rfn(th, t / (k - 1)) : 1;
          if (o.disc) this.vert([p[0] * c * wob, p[1], p[0] * S * wob], [nx * c, ny, nx * S], (p[0] * c) / o.disc * 0.5 + 0.5, (p[0] * S) / o.disc * 0.5 + 0.5);
          else this.vert([p[0] * c * wob, p[1], p[0] * S * wob], [nx * c, ny, nx * S], (th - a0) * (o.ur ?? Math.max(...run.map((q) => q[0]))), v);
        }
      }
      this.grid(k, seg + 1, base);
    }
    return this;
  }
  sphere(r, seg = 14, rings = 8, sy = 1, o = {}) {
    if (LOD) rings = Math.max(LOD > 1 ? 3 : 4, Math.round(rings * (LOD > 1 ? 0.45 : 0.6)));
    const run = []; for (let k = 0; k <= rings; k++) { const a = -Math.PI / 2 + (Math.PI * k) / rings; run.push([Math.cos(a) * r, Math.sin(a) * r * sy]); }
    return this.lathe(run, seg, { ur: r, ...o });
  }
  dome(r, h, seg = 14, rings = 5, o = {}) {
    const run = []; for (let k = 0; k <= rings; k++) { const a = (Math.PI / 2 * k) / rings; run.push([Math.cos(a) * r, Math.sin(a) * h]); }
    return this.lathe(run, seg, { ur: r, ...o });
  }
  cyl(r, y0, y1, seg = 12, o = {}) {
    const runs = [[[r, y0], [r, y1]]];
    if (o.bot) runs.unshift([[0, y0], [r, y0]]);
    if (o.top !== false) runs.push([[r, y1], [0, y1]]);
    return this.lathe(runs, seg, { ur: r, ...o });
  }
  /* stuffed box: rounded corners, faces plumped out by `puff` */
  box(w, h, l, r = 0.1, o = {}) {
    const puff = o.puff ?? 0, mid = o.mid ?? (puff ? 5 : 1), H = [w / 2, h / 2, l / 2];
    r = Math.min(r, H[0] * 0.999, H[1] * 0.999, H[2] * 0.999);
    const samples = (s) => { if (o.lo || LOD) return [-s, -s + r, s - r, s]; const a = [-s, -s + r * 0.29, -s + r]; for (let k = 1; k < mid; k++) a.push(lerp(-s + r, s - r, k / mid)); a.push(s - r, s - r * 0.29, s); return a; };
    const F = [[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [1, 2, 0, -1], [2, 0, 1, 1], [2, 0, 1, -1]]; /* u, v, normal axis, sign */
    const skip = o.skip || '';
    const names = ['f', 'b', 'r', 'l', 't', 'd'];
    F.forEach(([ua, va, na, sg], fi) => {
      if (skip.includes(names[fi])) return;
      if (LOD > 1 && !o.bend) { const b0 = this.n, nn = [0, 0, 0]; nn[na] = sg; for (const v of [-H[va], H[va]]) for (const u of [-H[ua], H[ua]]) { const P = [0, 0, 0]; P[ua] = u; P[va] = v; P[na] = sg * H[na]; this.vert(P, nn, fi >= 2 && fi < 4 ? v : u, fi >= 2 && fi < 4 ? u : v); } this.grid(2, 2, b0, sg > 0); return; }
      const us = samples(H[ua]), vs = samples(H[va]), base = this.n;
      for (const v of vs) for (const u of us) {
        const P = [0, 0, 0]; P[ua] = u; P[va] = v; P[na] = sg * H[na];
        const Q = P.map((x, k) => clamp(x, -(H[k] - r), H[k] - r));
        let d = v3.norm(v3.sub(P, Q)); const p = v3.add(Q, v3.mul(d, r));
        const uu = clamp(u / (H[ua] - r * 0.5), -1, 1), vv = clamp(v / (H[va] - r * 0.5), -1, 1);
        const pf = o.puffFace ? (o.puffFace[names[fi]] ?? puff) : puff;
        if (pf) {
          p[na] += sg * pf * (1 - uu * uu) * (1 - vv * vv);
          const g = [0, 0, 0]; g[na] = 0; g[ua] = (2 * uu * (1 - vv * vv) * pf) / H[ua]; g[va] = (2 * vv * (1 - uu * uu) * pf) / H[va];
          d = v3.norm(v3.add(d, g));
        }
        if (o.bend) o.bend(p, d);
        this.vert(p, d, fi >= 2 && fi < 4 ? v : u, fi >= 2 && fi < 4 ? u : v);
      }
      /* (u,v,n) right-handed when sg > 0 */
      this.grid(vs.length, us.length, base, sg > 0);
    });
    return this;
  }
  /* sweep a circle along points */
  tube(pts, r, seg = 6, o = {}) {
    if (LOD) { seg = Math.max(3, Math.round(seg * 0.6)); if (pts.length > 12) pts = pts.filter((_, k) => k % 2 === 0); }
    const n = pts.length, closed = !!o.closed, base = this.n; let N = null, len = 0;
    for (let k = 0; k < n + (closed ? 1 : 0); k++) {
      const p = pts[k % n], a = closed ? pts[(k - 1 + n) % n] : pts[Math.max(0, k - 1)], b = closed ? pts[(k + 1) % n] : pts[Math.min(n - 1, k + 1)];
      const T = v3.norm(v3.sub(b, a));
      if (!N) N = v3.norm(v3.cross(T, Math.abs(T[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
      else N = v3.norm(v3.sub(N, v3.mul(T, v3.dot(N, T))));
      const B = v3.cross(T, N), R = typeof r === 'function' ? r(k / (n - 1)) : r;
      if (k) len += v3.len(v3.sub(p, pts[(k - 1) % n]));
      for (let s = 0; s <= seg; s++) {
        const th = (s / seg) * TAU, c = Math.cos(th), S = Math.sin(th), d = v3.add(v3.mul(N, c), v3.mul(B, S * (o.flat ?? 1)));
        this.vert(v3.add(p, v3.mul(d, R)), v3.norm(v3.add(v3.mul(N, c), v3.mul(B, S / (o.flat ?? 1)))), len, (s / seg) * R * TAU);
      }
    }
    this.grid(n + (closed ? 1 : 0), seg + 1, base, true);
    return this;
  }
  /* one embroidery stitch lying on a surface */
  stitch(a, b, n, w = 0.07, h = 0.05) {
    const T = v3.sub(b, a), L = v3.len(T), t = v3.mul(T, 1 / (L || 1)), side = v3.norm(v3.cross(n, t)), base = this.n;
    if (LOD) { for (const f of [0.08, 0.92]) for (const k of [-0.8, 0.8]) this.vert(v3.add(v3.add(v3.add(a, v3.mul(t, L * f)), v3.mul(side, k * w)), v3.mul(n, h * 0.6)), n, L * f, k * w * 1.6); this.grid(2, 2, base); return this; }
    const st = [[0, 0.12, -0.35], [0.16, 0.8, 0.55], [0.5, 1, 1], [0.84, 0.8, 0.55], [1, 0.12, -0.35]];
    for (const [f, ww, hh] of st) {
      const c = v3.add(a, v3.mul(t, L * f)), tilt = (f - 0.5) * 0.9;
      for (let k = -1; k <= 1; k++) {
        const p = v3.add(v3.add(c, v3.mul(side, k * w * ww)), v3.mul(n, (k ? -0.02 : hh * h) - (k ? h * 0.1 : 0)));
        this.vert(p, v3.norm(v3.add(v3.add(v3.mul(n, k ? 0.45 : 1), v3.mul(side, k * 0.9)), v3.mul(t, tilt))), L * f, k * w * 1.6);
      }
    }
    this.grid(5, 3, base);
    return this;
  }
  /* running stitch along a polyline, on the outside of a surface with normals ns (one or per-point) */
  running(pts, ns, o = {}) {
    const gap = o.gap ?? 0.3, len = o.len ?? 0.2, seg = []; let tot = 0;
    for (let k = 1; k < pts.length; k++) { const l = v3.len(v3.sub(pts[k], pts[k - 1])); seg.push(l); tot += l; }
    const n = Math.max(1, Math.round(tot / (gap))), step = tot / n;
    const at = (d) => { let k = 0; while (k < seg.length - 1 && d > seg[k]) d -= seg[k++]; const f = seg[k] ? d / seg[k] : 0; return [pts[k].map((x, q) => lerp(x, pts[k + 1][q], f)), typeof ns[0] === 'number' ? ns : v3.norm(ns[k].map((x, q) => lerp(x, ns[k + 1][q], f)))]; };
    for (let k = 0; k < n; k++) { const m = (k + 0.5) * step, h = Math.min(len, step * 0.9) / 2, [a, na] = at(m - h), [b] = at(m + h); this.stitch(a, b, na, o.w ?? 0.045, o.h ?? 0.035); }
    return this;
  }
  /* blanket stitch: a run along the edge plus little legs reaching in along `inward` */
  blanket(pts, n, inward, o = {}) {
    const gap = o.gap ?? 0.34, leg = o.leg ?? 0.2;
    for (let k = 1; k < pts.length; k++) {
      const A = pts[k - 1], B = pts[k], L = v3.len(v3.sub(B, A)), c = Math.max(1, Math.round(L / gap));
      for (let q = 0; q < c; q++) {
        const f0 = q / c, p = A.map((x, w) => lerp(x, B[w], f0 + 0.5 / c)), inn = typeof inward === 'function' ? inward(p) : inward, nn = typeof n === 'function' ? n(p) : n;
        this.stitch(p, v3.add(p, v3.mul(inn, leg)), nn, o.w ?? 0.045, o.h ?? 0.035);
        if (o.edge !== false) this.stitch(A.map((x, w) => lerp(x, B[w], f0 + 0.04)), A.map((x, w) => lerp(x, B[w], f0 + 0.96 / c)), nn, (o.w ?? 0.045) * 0.9, o.h ?? 0.035);
      }
    }
    return this;
  }
  /* a flat pane facing +x: lit windows */
  pane(w, h) { const k = this.n; for (const [y, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) this.vert([0.05, (y * h) / 2, (z * w) / 2], [1, 0, 0], z * w, y * h); this.grid(2, 2, k, true); return this; }
  /* sew-through button lying in xz, face up */
  button(r, t = 0.16, o = {}) {
    const holes = o.holes ?? 4, seg = o.seg ?? 20, face = this.s;
    if (o.small || LOD) this.lathe([[[r * 0.96, 0], [r, t * 0.55], [r * 0.88, t]], [[r * 0.88, t], [r * 0.64, t * 0.64], [0, t * 0.60]]], seg);
    else this.lathe([[[r * 0.86, 0], [r * 0.97, t * 0.25], [r, t * 0.55], [r * 0.95, t * 0.92], [r * 0.86, t]], [[r * 0.86, t], [r * 0.76, t * 0.95], [r * 0.68, t * 0.72], [r * 0.60, t * 0.62], [0, t * 0.60]]], seg);
    const hr = r * 0.115, hd = r * (holes === 2 ? 0.2 : 0.235), P = [];
    for (let k = 0; k < holes; k++) { const a = (k / holes) * TAU + Math.PI / 4; P.push([Math.cos(a) * hd, Math.sin(a) * hd]); }
    this.mat({ a: '#1c1613', fab: FAB.SMOOTH, sheen: 0 });
    for (const [x, z] of P) this.at(x, t * 0.605, z, () => this.lathe([[hr, 0], [0, 0.004]], o.small ? 5 : 8));
    if (o.thread) {
      this.mat({ a: o.thread, fab: FAB.THREAD, sheen: 0.6 });
      const y = t * 0.62, w = r * 0.055, h = r * 0.09;
      if (holes === 4) { this.stitch([P[0][0], y, P[0][1]], [P[2][0], y, P[2][1]], [0, 1, 0], w, h); this.stitch([P[1][0], y, P[1][1]], [P[3][0], y, P[3][1]], [0, 1, 0], w, h * 1.5); }
      else this.stitch([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [0, 1, 0], w * 1.4, h);
    }
    this.s = face;
    return this;
  }
  /* wooden cotton reel standing on y=0 */
  spool(r, h, thread, o = {}) {
    const wood = o.wood ?? '#c99a63', f = Math.min(h * 0.13, r * 0.3), seg = o.seg ?? 18, tr = r * (o.full ?? 0.86);
    this.mat({ a: wood, b: '#8f5f35', fab: FAB.WOOD, sheen: 0.2, gloss: 0.12, uv: 1 });
    this.lathe([[[0, 0], [r * 0.96, 0]], [[r * 0.96, 0], [r, f * 0.25], [r, f * 0.6]], [[r, f * 0.6], [r * 0.62, f * 1.5]]], seg);
    this.lathe([[[r * 0.62, h - f * 1.5], [r, h - f * 0.6]], [[r, h - f * 0.6], [r, h - f * 0.25], [r * 0.96, h]]], seg);
    if (o.top) { this.mat({ a: wood, b: o.top, print: PRINT.SPOOLTOP, fab: FAB.WOOD, sheen: 0.2 }); this.lathe([[r * 0.96, h], [r * 0.2, h]], seg, { disc: r * 0.96 }); }
    else this.lathe([[r * 0.96, h], [r * 0.2, h]], seg);
    this.mat({ a: '#3a2718', fab: FAB.WOOD, sheen: 0 }); this.lathe([[[r * 0.2, h], [0, h - 0.02]]], 8);
    const y0 = f * 1.05, y1 = h - f * 1.05, bulge = (x) => tr * (0.965 + 0.035 * Math.sin(x * Math.PI));
    const run = []; for (let k = 0; k <= 5; k++) run.push([bulge(k / 5), lerp(y0, y1, k / 5)]);
    this.mat({ a: thread, fab: FAB.THREAD, sheen: 0.9, gloss: 0.1, tint: o.tint ?? 0 });
    this.lathe(run, seg);
    return this;
  }
  /* dressmaking pin standing in the cloth */
  pin(h, headR, head, o = {}) {
    this.mat({ a: '#c9ccd2', fab: FAB.METAL, gloss: 0.9, sheen: 0 });
    this.lathe([[o.w ?? 0.075, -0.3], [o.w ?? 0.075, h]], 6);
    this.mat({ a: head, fab: FAB.SMOOTH, gloss: 0.85, sheen: 0, tint: o.tint ?? 0, glow: o.glow ?? 0 });
    this.at(0, h, 0, () => this.sphere(headR, o.seg ?? 12, o.rings ?? 8));
    return this;
  }
  /* yarn pom-pom: dark core plus a few hundred cut strands */
  pompom(r, n, o = {}) {
    const rnd = o.rnd || makeRng(3, 9), a = this.s, core = o.core ?? 0.78; let w = (o.w ?? 0.13) / Math.sqrt(DETAIL); n = Math.round(n * DETAIL * (LOD > 1 ? 0.2 : LOD ? 0.26 : 1)); if (LOD) w *= LOD > 1 ? 2.2 : 1.9;
    this.mat({ ...a, ao: 0.42 }); this.sphere(r * core, o.seg ?? 9, o.rings ?? 6);
    for (let k = 0; k < n; k++) {
      const y = 1 - (2 * (k + 0.5)) / n, R = Math.sqrt(1 - y * y), th = k * 2.39996;
      let d = [Math.cos(th) * R, y, Math.sin(th) * R]; d = v3.norm([d[0] + (rnd() - 0.5) * 0.3, d[1] + (rnd() - 0.5) * 0.3, d[2] + (rnd() - 0.5) * 0.3]);
      const s = v3.norm(v3.cross(d, [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5])), L = r * (0.93 + rnd() * 0.16), b = r * core * 0.92, ww = w * (0.7 + rnd() * 0.6);
      const col = vary(a.a, rnd, 0.09), base = this.n; this.s = { ...a, a: col };
      const bend = v3.mul(s, (rnd() - 0.5) * 0.1 * r), n1 = v3.norm(v3.add(d, v3.mul(s, 0.28))), n0 = v3.norm(v3.add(d, v3.mul(s, -0.28)));
      this.vert(v3.add(v3.mul(d, b), v3.mul(s, ww * 0.35)), n1, 0, 0, 0.30); this.vert(v3.add(v3.mul(d, b), v3.mul(s, -ww * 0.35)), n0, 0, ww, 0.30);
      this.vert(v3.add(v3.add(v3.mul(d, L), bend), v3.mul(s, ww * 0.5)), n1, L - b, 0, 1); this.vert(v3.add(v3.add(v3.mul(d, L), bend), v3.mul(s, -ww * 0.5)), n0, L - b, ww, 1);
      this.tri(base, base + 2, base + 1); this.tri(base + 1, base + 2, base + 3);
    }
    this.s = a;
    return this;
  }
  /* felt cut-out: polygon in xy (counter-clockwise), thickness along z, softened edge */
  cutout(poly, d, o = {}) {
    const e = o.edge ?? Math.min(0.06, d * 0.4), n = poly.length, inset = poly.map((p, k) => {
      const a = poly[(k - 1 + n) % n], b = poly[(k + 1) % n]; let e1 = [p[0] - a[0], p[1] - a[1]], e2 = [b[0] - p[0], b[1] - p[1]];
      const l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1; const nx = e1[1] / l1 + e2[1] / l2, ny = -e1[0] / l1 - e2[0] / l2, l = Math.hypot(nx, ny) || 1;
      return [nx / l, ny / l];
    });
    const tris = earcut(poly), rings = [[-1, e, -d / 2], [-0.6, 0, -d / 2 + e], [0.6, 0, d / 2 - e], [1, e, d / 2]];
    for (const sg of [-1, 1]) {
      const base = this.n;
      for (let k = 0; k < n; k++) this.vert([poly[k][0] - inset[k][0] * e, poly[k][1] - inset[k][1] * e, (sg * d) / 2], [0, 0, sg], poly[k][0], poly[k][1]);
      for (const [a, b, c] of tris) sg > 0 ? this.tri(base + a, base + b, base + c) : this.tri(base + a, base + c, base + b);
    }
    let len = 0; const base = this.n;
    for (let k = 0; k <= n; k++) { const q = k % n; if (k) len += Math.hypot(poly[q][0] - poly[k - 1][0], poly[q][1] - poly[k - 1][1]); for (const [nz, inn, z] of rings) { const N = v3.norm([inset[q][0], inset[q][1], nz * 0.9]); this.vert([poly[q][0] - inset[q][0] * inn, poly[q][1] - inset[q][1] * inn, z], N, len, z); } }
    this.grid(n + 1, 4, base, false);
    return this;
  }
  /* cone of felt with a pinking-shears hem */
  pinked(r0, y0, r1, y1, teeth = 14, o = {}) {
    if (LOD) teeth = Math.round(teeth * 0.7);
    const n = teeth * 2, base = this.n, sl = Math.hypot(r0 - r1, y1 - y0), ny = (r0 - r1) / sl, nr = (y1 - y0) / sl, rows = LOD ? 2 : 4;
    for (let q = 0; q <= rows; q++) for (let k = 0; k <= n; k++) {
      const f = q / rows, th = (k / n) * TAU + (o.spin ?? 0), hem = q === 0 ? (k & 1 ? 1.0 : 0.88) : 1, sag = 1 - 0.10 * Math.sin(f * Math.PI);
      const r = lerp(r0, r1, f) * hem * sag, y = lerp(y0, y1, f) + (q === 0 ? (k & 1 ? -0.05 : 0.10) : 0);
      this.vert([Math.cos(th) * r, y, Math.sin(th) * r], v3.norm([Math.cos(th) * nr, ny, Math.sin(th) * nr]), th * r0 * 0.8, f * sl, 0.62 + 0.38 * (1 - f * 0.7));
    }
    this.grid(rows + 1, n + 1, base);
    const c = this.vert([0, y0 + 0.12, 0], [0, -1, 0], 0, 0, 0.3), ring = this.n;
    for (let k = 0; k <= n; k++) { const th = (k / n) * TAU + (o.spin ?? 0), r = r0 * (k & 1 ? 1 : 0.88); this.vert([Math.cos(th) * r, y0 + (k & 1 ? -0.05 : 0.10), Math.sin(th) * r], [0, -1, 0], Math.cos(th) * r, Math.sin(th) * r, 0.3); }
    for (let k = 0; k < n; k++) this.tri(c, ring + k, ring + k + 1);
    return this;
  }
  /* pack to GPU buffers */
  build() {
    const F = 21, n = this.n, buf = new ArrayBuffer(n * VSTRIDE), f = new Float32Array(buf), i8 = new Int8Array(buf), u8 = new Uint8Array(buf), s = this.b;
    const q = (x) => Math.round(sat(x) * 255);
    let rad = 0, top = 0;
    for (let k = 0; k < n; k++) {
      const o = k * F, w = k * 9, b = k * VSTRIDE;
      f[w] = s[o]; f[w + 1] = s[o + 1]; f[w + 2] = s[o + 2];
      rad = Math.max(rad, Math.hypot(s[o], s[o + 2])); top = Math.max(top, s[o + 1]);
      i8[b + 12] = Math.round(s[o + 3] * 127); i8[b + 13] = Math.round(s[o + 4] * 127); i8[b + 14] = Math.round(s[o + 5] * 127); i8[b + 15] = Math.round(sat(s[o + 6]) * 127);
      f[w + 4] = s[o + 7]; f[w + 5] = s[o + 8];
      u8[b + 24] = q(s[o + 9]); u8[b + 25] = q(s[o + 10]); u8[b + 26] = q(s[o + 11]); u8[b + 27] = q(s[o + 12]);
      u8[b + 28] = q(s[o + 13]); u8[b + 29] = q(s[o + 14]); u8[b + 30] = q(s[o + 15]); u8[b + 31] = s[o + 16];
      u8[b + 32] = s[o + 17]; u8[b + 33] = q(s[o + 18]); u8[b + 34] = q(s[o + 19]); u8[b + 35] = q(s[o + 20]);
    }
    const idx = n > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i);
    const m = new Mesh(new Uint8Array(buf), idx, this.i.length);
    m.radius = rad; m.top = top; m.tris = this.i.length / 3;
    return m;
  }
}

/* small ear-clipping triangulator for the felt cut-outs */
function earcut(P) {
  const idx = P.map((_, k) => k), out = [];
  const area = (a, b, c) => (P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[c][0] - P[a][0]);
  let guard = 0;
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false;
    for (let k = 0; k < idx.length; k++) {
      const a = idx[(k - 1 + idx.length) % idx.length], b = idx[k], c = idx[(k + 1) % idx.length];
      if (area(a, b, c) <= 1e-9) continue;
      let ok = true;
      for (const q of idx) if (q !== a && q !== b && q !== c && area(a, b, q) >= 0 && area(b, c, q) >= 0 && area(c, a, q) >= 0) { ok = false; break; }
      if (ok) { out.push([a, b, c]); idx.splice(k, 1); cut = true; break; }
    }
    if (!cut) break;
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]]);
  return out;
}
/* outline helpers */
const arcPts = (cx, cy, rx, ry, a0, a1, n) => Array.from({ length: n + 1 }, (_, k) => { const a = lerp(a0, a1, k / n); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });

/* ---- 40-shaders.js ---- */
/* ---------- shared GLSL ---------- */
const GL_BEND = `
uniform vec4 uBend; uniform vec2 uFwd;
/* the quilt rolls away like cloth on a bolt */
vec3 bend(vec3 p){ vec2 d = p.xz - uBend.xy; float a = dot(d, uFwd), b = dot(d, vec2(uFwd.y, -uFwd.x)); p.y -= uBend.z*a*a + uBend.w*b*b; return p; }
`;

const GL_LIGHT = `
uniform vec3 uEye, uSunDir, uSunCol, uSky, uGnd, uTop, uHor, uFogSun, uLampP, uLampD, uLampC;
uniform vec4 uFog, uShP; uniform float uTime, uNight, uGlowK;
uniform vec4 uCars[6];
uniform mat4 uShM; uniform highp sampler2DShadow uShadow;
uniform sampler2DArray uFab, uPrints;
uniform vec4 uFP[16];
const vec3 LUM = vec3(.2126, .7152, .0722);

float shadowAt(vec3 p, vec3 n){
  vec4 q = uShM * vec4(p + n*uShP.w, 1.);
  float edge = max(abs(q.x), abs(q.y));
  if (edge > .985 || q.z > 1.) return 1.;
  vec3 s = q.xyz*.5 + .5; s.z -= uShP.y;
  float r = 0., t = uShP.x;
#ifdef LOWSHADOW
  r += texture(uShadow, vec3(s.xy + vec2(-.6, -.2)*t, s.z)); r += texture(uShadow, vec3(s.xy + vec2(.2, -.6)*t, s.z));
  r += texture(uShadow, vec3(s.xy + vec2(.6, .2)*t, s.z)); r += texture(uShadow, vec3(s.xy + vec2(-.2, .6)*t, s.z)); r *= .25;
#else
  r += texture(uShadow, s) * 2.;
  r += texture(uShadow, vec3(s.xy + vec2(-1.5, -.6)*t, s.z)); r += texture(uShadow, vec3(s.xy + vec2(.6, -1.5)*t, s.z));
  r += texture(uShadow, vec3(s.xy + vec2(1.5, .6)*t, s.z)); r += texture(uShadow, vec3(s.xy + vec2(-.6, 1.5)*t, s.z));
  r += texture(uShadow, vec3(s.xy + vec2(-2.4, 1.4)*t, s.z)) * .5; r += texture(uShadow, vec3(s.xy + vec2(-1.4, -2.4)*t, s.z)) * .5;
  r += texture(uShadow, vec3(s.xy + vec2(2.4, -1.4)*t, s.z)) * .5; r += texture(uShadow, vec3(s.xy + vec2(1.4, 2.4)*t, s.z)) * .5;
  r *= .125;
#endif
  return mix(r, 1., smoothstep(.85, .985, edge));
}
/* a cheap studio: sky card, ground card, one soft window where the sun is */
vec3 studio(vec3 r){
  vec3 c = mix(uHor, uTop, smoothstep(0., .8, r.y)); c = mix(c, uGnd*.7, smoothstep(.06, -.3, r.y));
  float s = max(dot(r, uSunDir), 0.);
  return c + uSunCol*(pow(s, 220.)*5. + pow(s, 18.)*.30);
}
/* night: headlamp down the line, and a warm spill beside each coach */
vec3 lamps(vec3 p, vec3 n){
  vec3 c = vec3(0.);
  if (uNight > .01) {
    vec3 d = p - uLampP; float r = length(d); d /= r;
    float cone = smoothstep(.80, .985, dot(d, uLampD));
    c += uLampC * cone * (.25 + .75*max(dot(n, -d), 0.)) * 34. / (18. + r*r*.55) * smoothstep(70., 10., r);
    for (int k = 0; k < 6; k++) { vec3 e = uCars[k].xyz - p; float q = dot(e, e); c += uLampC * uCars[k].w * max(dot(n, e)/sqrt(q)*.8 + .2, 0.) * 2.2 / (1.4 + q) * smoothstep(90., 4., q); }
    c *= uNight;
  }
  return c;
}
/* cloth: soft wrapped diffuse, a bloom of light along the grazing edge, and a little shine if asked */
vec3 clothLight(vec3 alb, vec3 N, vec3 V, vec3 P, float ao, float sheen, float gloss, float sh, int fab){
  float nl = dot(N, uSunDir), nv = clamp(dot(N, V), 0., 1.); /* a hair over 1 would make the powers below undefined */
  float wrap = clamp((nl + .22)/1.22, 0., 1.);
  vec3 amb = mix(uGnd, uSky, N.y*.5 + .5) * ao;
  vec3 direct = uSunCol * wrap * wrap * sh * mix(.55, 1., ao);
  vec3 lp = lamps(P, N);
  vec3 col = alb * (amb + direct + lp*ao);
  /* light that got into the cloth and came out again, warmer */
  col += alb*alb * uSunCol * sh * .10 * smoothstep(-.5, .4, nl) * (1. - wrap);
  float rim = pow(1. - nv, 3.5);
  col += sheen * rim * (mix(alb, vec3(dot(alb, LUM)), .3) + .06) * (amb*1.1 + uSunCol*sh*.45*clamp(nl + .6, 0., 1.) + lp*.5);
  if (gloss > .01) {
    vec3 R = reflect(-V, N), H = normalize(V + uSunDir); vec3 e = studio(R);
    if (fab == 13) e = mix(e, vec3(dot(e, LUM)), .55); if (fab == 13) col = mix(col*.25, e*alb*1.15*mix(.6, 1., ao), gloss) + alb*uSunCol*sh*pow(max(dot(N, H), 0.), 90.)*3. + alb*lp*pow(max(dot(N, V), 0.), 2.);
    else { float f = .04 + .96*pow(1. - nv, 5.); col += gloss*(e*f*1.4*ao + uSunCol*sh*pow(max(dot(N, H), 0.), 70.)*.9 + lp*.12); }
  }
  return col;
}
vec3 haze(vec3 col, vec3 p, vec3 V){
  float d = length(uEye - p), f = 1. - exp(-pow(d*uFog.x, uFog.y));
  float s = pow(max(dot(-V, uSunDir), 0.), 5.);
  return clamp(mix(col, mix(uHor, uFogSun, s*.7), clamp(f, 0., 1.)*uFog.z), 0., 64.);
}
vec3 bump(vec4 t, float k){ vec2 n = (t.xy*2. - 1.)*k; return vec3(n, sqrt(max(.05, 1. - dot(n, n)))); }
`;

/* ---------- props, train, rails: one vertex format, one material model ---------- */
const VS_PROP = `
layout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec2 aUv;
layout(location=3) in vec4 aColA; layout(location=4) in vec4 aColB; layout(location=5) in vec4 aMat;
layout(location=6) in vec4 iR0; layout(location=7) in vec4 iR1; layout(location=8) in vec4 iR2; layout(location=9) in vec4 iTint;
uniform mat4 uVP, uLocal; uniform vec4 uAnim; uniform float uTime;
${GL_BEND}
#ifdef DEPTH
uniform mat4 uShM;
#else
out vec4 vPg, vNo, vUs; out vec3 vA; flat out uvec2 vK; /* packed tight: small graphics chips pay for every number handed on */
#endif
void main(){
  vec4 l = uLocal * vec4(aPos, 1.);
  /* 1 sway, 2 bob, 3 waddle */
  if (uAnim.x == 1.) { float h = max(l.y, 0.); vec2 w = vec2(sin(uTime*1.3 + iTint.w*6.28), cos(uTime*1.1 + iTint.w*9.)) * uAnim.y * h*h; l.xz += w; }
  if (uAnim.x == 2.) { float a = sin(uTime*1.1 + iTint.w*6.28)*uAnim.y, b = cos(uTime*.9 + iTint.w*6.28)*uAnim.y; l.xyz = vec3(l.x - l.y*a, l.y + l.x*a - l.z*b + b*uAnim.z, l.z + l.y*b); }
  vec3 p = vec3(dot(iR0, l), dot(iR1, l), dot(iR2, l));
#ifdef DEPTH
  gl_Position = uShM * vec4(p, 1.); gl_Position.z = max(gl_Position.z, -1.);
#else
  vec3 n = mat3(uLocal) * aNor.xyz;
  vPg = vec4(p, aMat.y/255.); vNo = vec4(vec3(dot(iR0.xyz, n), dot(iR1.xyz, n), dot(iR2.xyz, n)) / max(dot(iR1.xyz, iR1.xyz), 1e-6), aMat.w/255.); vUs = vec4(aUv, aMat.z/255., aNor.w);
  vec3 a = pow(aColA.rgb, vec3(2.2)); vA = mix(a, iTint.rgb*mix(1., dot(a, vec3(.33))*1.6, .35), aColA.a);
  uvec4 b = uvec4(aColB*255. + .5); vK = uvec2(uint(aMat.x + .5) | b.a << 8u, b.r | b.g << 8u | b.b << 16u);
  gl_Position = uVP * vec4(bend(p), 1.);
#endif
}`;

const FS_PROP = `
in vec4 vPg, vNo, vUs; in vec3 vA; flat in uvec2 vK; out vec4 o;
uniform vec3 uFwd3;
#define FAB_WOOD ${FAB.WOOD}
${GL_LIGHT}
/* the running numbers on a tape measure (they read across it) or a wooden rule (they read along it) */
float count(vec2 uv, vec2 dx, vec2 dy, bool rule){
  float k = uv.y*2.; vec2 s = rule ? vec2(4.7, 2.) : vec2(2., 3.3), q = vec2(fract(k) - .5, uv.x - .5); q = (rule ? q.yx : q)*s;
  int N = int(mod(floor(k), 99.)) + 1; float two = N > 9 ? 1. : 0., H = 1.5, A = .80, x = q.x/A + .5 + .5*two, y = .5 - q.y/H;
  if (x < 0. || x > 1. + two || y < 0. || y > 1.) return 0.;
  int d = two > .5 ? (x < 1. ? N/10 : N % 10) : N; vec2 c = vec2(float(d & 3), float(d >> 2)) + vec2(.5 + (fract(x) - .5)*A/H, y);
  dx = (rule ? dx : dx.yx*vec2(2., 1.))*s; dy = (rule ? dy : dy.yx*vec2(2., 1.))*s; if (rule) { dx.y *= 2.; dy.y *= 2.; }
  return textureGrad(uPrints, vec3(c*.25, 21.), dx*vec2(1., -1.)/(4.*H), dy*vec2(1., -1.)/(4.*H)).r;
}
void main(){
  vec3 vP = vPg.xyz, vN = vNo.xyz; vec2 vUv = vUs.xy; vec4 vM = vec4(vPg.w, vUs.z, vNo.w, vUs.w);
  int fab = int(vK.x & 255u), pr = int(vK.x >> 8u); vec4 fp = uFP[fab]; vec3 vB = pr > 0 ? pow(vec3(float(vK.y & 255u), float(vK.y >> 8u & 255u), float(vK.y >> 16u))/255., vec3(2.2)) : vec3(0.);
  vec3 N = normalize(vN), V = normalize(uEye - vP), alb = vA;
  float cut = 1.; vec2 du1 = dFdx(vUv), du2 = dFdy(vUv);
  if (pr > 0) {
    float ps = pr >= 13 && pr != 17 ? 1. : .22; vec4 m = texture(uPrints, vec3(vUv*ps, float(pr)));
    if (pr == 14) m.r = max(m.r, count(vUv, du1, du2, fab == FAB_WOOD));
    if (pr == 15) { cut = m.r; if (cut < .42) discard; }
    else if (pr == 18) { if (m.b > .5) discard; alb = mix(alb, vB, m.r*.8); alb = mix(alb, vec3(.16, .32, .58), m.g*.55); }
    else { alb = mix(alb, vB, m.r); alb = mix(alb, mix(vec3(.80, .74, .62), alb, .15), pr == 13 ? 0. : m.g*.85); alb *= 1. - .6*m.b; }
  }
  vec2 fuv = vUv; if (pr == 13 || pr == 16) fuv = vUv*2.5; else if (pr == 19) fuv = vUv*vec2(8., 48.); else if (pr == 18 || pr == 14 || pr == 20) fuv = vUv.yx*4.;
  vec4 t = texture(uFab, vec3(fuv*fp.x, float(fab)));
  /* tangent frame from derivatives: no tangents to store */
  vec3 dp1 = dFdx(vP), dp2 = dFdy(vP);
  vec3 q1 = cross(dp2, N), q2 = cross(N, dp1); vec3 T = q1*du1.x + q2*du2.x, B = q1*du1.y + q2*du2.y;
  float mm = max(dot(T, T), dot(B, B)); vec3 n = bump(t, fp.y);
  if (mm > 1e-12) { float iv = 1./sqrt(mm); N = normalize(T*iv*n.x + B*iv*n.y + N*n.z); }
  alb *= mix(1., .50 + t.a, fp.z);
  if (fab == 1) alb = mix(alb, vec3(.62, .68, .74), (1. - t.a)*.42);
  float ao = vM.z * mix(1., smoothstep(-.1, .75, t.b), fp.w);
  float sh = shadowAt(vP, normalize(vN));
  vec3 col = clothLight(alb, N, V, vP, ao, vM.y*1.6, vM.x, sh, fab);
  if (vM.w > .004) { float g = vM.w*uGlowK; col += (pr > 0 ? alb : vA) * g * (.75 + .5*t.a); }
  o = vec4(haze(col, vP, V), dot(vP - uEye, uFwd3));
}`;

const FS_DEPTH = `void main(){}`;

/* ---------- the quilt ---------- */
const VS_GROUND = `
layout(location=0) in vec2 aG; layout(location=1) in vec2 iT;
uniform mat4 uVP; uniform sampler2D uH; uniform ivec2 uHB; uniform vec4 uHO; /* origin xz, texel, - */
uniform float uTime;
${GL_BEND}
#ifdef DEPTH
uniform mat4 uShM;
#else
uniform vec4 uCM, uCO, uWp; /* cell matrix, offset; warp phases */
out vec3 vP, vN; out vec2 vQ; out float vSea;
#endif
uniform vec3 uWv; /* wave phases, wrapped on the CPU so they stay exact for ever */
vec4 H(ivec2 i){ return texelFetch(uH, (i + uHB) & 255, 0); }
void main(){
  vec2 g = iT + aG; ivec2 i = ivec2(floor(g)); vec2 f = g - vec2(i);
  vec4 a = H(i);
  if (f.x > 0. || f.y > 0.) { vec4 b = H(i + ivec2(1, 0)), c = H(i + ivec2(0, 1)), d = H(i + ivec2(1, 1)); a = mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
  vec3 p = vec3(g.x*uHO.z + uHO.x, a.x, g.y*uHO.z + uHO.y), n = vec3(a.y, 1., a.z);
  /* the denim sea is shaken from the wings, like cloth on a stage */
  if (a.w > 0.) {
    vec3 w = vec3(p.x*.23 + uWv.x, p.z*.19 + uWv.y, (p.x + p.z)*.11 + uWv.z);
    vec3 sn = sin(w), cs = cos(w); p.y += a.w*(sn.x*.34 + sn.y*.34 + sn.z*.46);
    n.x -= a.w*(cs.x*.34*.23 + cs.z*.46*.11); n.z -= a.w*(cs.y*.34*.19 + cs.z*.46*.11);
  }
#ifdef DEPTH
  gl_Position = uShM * vec4(p, 1.); gl_Position.z = max(gl_Position.z, -1.);
#else
  vP = p; vN = n; vSea = a.w;
  vec2 q = vec2(dot(uCM.xy, p.xz), dot(uCM.zw, p.xz)) + uCO.xy;
  /* pieced fields are never quite square */
  q += vec2(.26*sin(p.z*.067 + uWp.x + 1.3) + .16*sin(p.x*.121 + p.z*.053 + uWp.y), .26*sin(p.x*.071 + 4.1) + .16*sin(p.z*.113 - p.x*.061 + uWp.z));
  vQ = q;
  gl_Position = uVP * vec4(bend(p), 1.);
#endif
}`;

const FS_GROUND = `
in vec3 vP, vN; in vec2 vQ; in float vSea; out vec4 o;
uniform vec3 uFwd3; uniform ivec2 uCell; uniform vec4 uCM; uniform sampler2D uPC; uniform highp usampler2D uPI; uniform vec3 uThr[4]; uniform float uCS;
${GL_LIGHT}
void near(inout vec4 s, float x, vec2 n, float t){ if (abs(x) < s.x) s = vec4(abs(x), n*(x < 0. ? -1. : 1.), t); }
float ln(float p, float w, float n){ return p - clamp(floor(p/w + .5), 1., n - 1.)*w; }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

/* the classic pieced blocks. returns which cloth; s collects the nearest inner seam */
int block(int k, vec2 P, float b, vec2 seed, inout vec4 s){
  vec2 p = P/b; const float R = .70710678;
  if (k == 1) { near(s, (P.x + P.y - b)*R, vec2(R), (P.x - P.y)*R); return p.x + p.y < 1. ? 0 : 1; }
  if (k == 2) { float w = b/3.; near(s, ln(P.x, w, 3.), vec2(1., 0.), P.y); near(s, ln(P.y, w, 3.), vec2(0., 1.), P.x); vec2 g = floor(p*3.); return g == vec2(1.) ? 2 : int(mod(g.x + g.y, 2.)); }
  if (k == 3) { vec2 c = P - b*.5; near(s, c.x, vec2(1., 0.), P.y); near(s, c.y, vec2(0., 1.), P.x); near(s, (c.x - c.y)*R, vec2(R, -R), c.x + c.y); near(s, (c.x + c.y)*R, vec2(R), c.x - c.y);
    return ((c.x > 0.) != (c.y > 0.)) != (abs(c.x) > abs(c.y)) ? 1 : 0; }
  if (k == 4) { vec2 c = P - b*.5, a = abs(c); float m = max(a.x, a.y), w = b*.125, r = floor(m/w); bool hx = a.x > a.y; near(s, m - max(1., floor(m/w + .5))*w, hx ? vec2(sign(c.x), 0.) : vec2(0., sign(c.y)), hx ? c.y : c.x);
    if (r < 1.) return 2; near(s, (a.x - a.y)*R, vec2(sign(c.x), -sign(c.y))*R, a.x + a.y); bool lit = hx ? c.x > 0. : c.y > 0.; return lit ? 0 : 1; }
  if (k == 5) { vec2 c = P - b*.5; near(s, (c.x - c.y)*R, vec2(R, -R), c.x + c.y); near(s, (c.x + c.y)*R, vec2(R), c.x - c.y); return abs(c.x) > abs(c.y) ? 1 : 0; }
  if (k == 6) { float w = b*.25, r = floor(p.y*4.); near(s, ln(P.y, w, 4.), vec2(0., 1.), P.x); float fy = P.y - r*w, cx = P.x - b*.5; vec2 n = normalize(vec2(w, b*.5)*vec2(sign(cx), 1.)); float x = dot(vec2(cx, fy - w), n); near(s, x, n, fy); return x < 0. ? (mod(r, 2.) < 1. ? 1 : 2) : 0; }
  if (k == 7) { float w = b*.25; near(s, ln(P.x, w, 4.), vec2(1., 0.), P.y); return int(mod(floor(p.x*4.), 3.)); }
  if (k == 8) { vec2 c = P - b*.5, a = abs(c); near(s, (a.x + a.y - b*.5)*R, sign(c)*R, a.x - a.y); float m = max(a.x, a.y); near(s, m - b*.25, a.x > a.y ? vec2(sign(c.x), 0.) : vec2(0., sign(c.y)), min(a.x, a.y)); return m < b*.25 ? 2 : a.x + a.y < b*.5 ? 1 : 0; }
  if (k == 9) { vec2 c = P - b*.5, a = abs(c); float q = b*.25; near(s, a.x - q, vec2(sign(c.x), 0.), P.y); near(s, a.y - q, vec2(0., sign(c.y)), P.x);
    float M = max(a.x, a.y), m = min(a.x, a.y); if (M < q) return 2; if (m > q) return 0; float t = M - q; bool hx = a.x > a.y; vec2 n = hx ? vec2(-sign(c.x), sign(c.y)) : vec2(sign(c.x), -sign(c.y)); near(s, (m - t)*R, n*R, m + t); return m < t ? 0 : 1; }
  if (k == 10) { vec2 f = fract(p*2.), g = floor(p*2.); vec2 c = vec2(g.x == g.y ? 0. : 1., g.x == g.y ? 0. : 1.); c.y = g.y > 0. ? 1. - c.y : c.y; vec2 d = f - c; float r = length(d); near(s, ln(P.x, b*.5, 2.), vec2(1., 0.), P.y); near(s, ln(P.y, b*.5, 2.), vec2(0., 1.), P.x); near(s, (r - .66)*b*.5, d/max(r, .01), atan(d.y, d.x)*b*.33); return r < .66 ? 1 : 0; }
  if (k == 11) { /* crazy patchwork: shards */
    vec2 g = P/(b*.36) + seed*17., i = floor(g), f = g - i; float d1 = 9., d2 = 9.; vec2 c1 = vec2(0.), c2 = vec2(0.), id = vec2(0.);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 q = i + vec2(x, y), c = vec2(x, y) + .15 + .7*vec2(h21(q), h21(q + 31.7)) - f; float d = dot(c, c); if (d < d1) { d2 = d1; c2 = c1; d1 = d; c1 = c; id = q; } else if (d < d2) { d2 = d; c2 = c; } }
    vec2 e = normalize(c1 - c2 + 1e-5); float x = dot(-(c1 + c2)*.5, e)*b*.36; near(s, max(x, 0.) , e, dot(vec2(-e.y, e.x), g)*b*.36); return int(h21(id + 5.)*2.999); }
  return 0;
}
/* one row of running stitch a distance x from its line. rgb: slope.xy, coverage */
vec3 dash(float x, float t, float pitch, float r, float fw){
  float len = pitch*.58, u = (fract(t/pitch) - .5)*pitch, ex = max(abs(u) - len*.5 + r, 0.)*sign(u), q = length(vec2(ex, x))/r;
  float w = clamp(fw/r, .05, 4.), c = (1. - smoothstep(1. - w, 1. + w, q)) * min(1., 1.6/w);
  return vec3(vec2(x, ex)/r * c, c);
}
void main(){
  vec2 cf = floor(vQ); ivec2 c = (ivec2(cf) + uCell) & 63;
  vec4 cA = texelFetch(uPC, ivec2(c.x*3, c.y), 0), cB = texelFetch(uPC, ivec2(c.x*3 + 1, c.y), 0), cC = texelFetch(uPC, ivec2(c.x*3 + 2, c.y), 0);
  uvec4 I = texelFetch(uPI, ivec2(c.x*2, c.y), 0), J = texelFetch(uPI, ivec2(c.x*2 + 1, c.y), 0);
  int fab = int(cA.a*255. + .5), pr = int(cB.a*255. + .5), bk = int(cC.a*255. + .5), quilt = int(I.x >> 4u);
  vec2 off = vec2(I.x & 1u, (I.x >> 1u) & 1u), sz = vec2(1u + ((I.x >> 2u) & 1u), 1u + ((I.x >> 3u) & 1u));
  vec2 P = (vQ - cf + off)*uCS, B = sz*uCS, sd = vec2(J.xy)/255.;
  vec2 dqx = dFdx(vQ)*uCS, dqy = dFdy(vQ)*uCS; float fw = max(length(dqx), length(dqy)), fwm = .5*(length(dqx) + length(dqy));

  /* seams */
  vec4 so = vec4(1e3, 0., 0., 0.), si = so;
  near(so, P.x, vec2(1., 0.), P.y); near(so, B.x - P.x, vec2(1., 0.), P.y + 3.7); so.yz *= (so.y != 0. && P.x > B.x*.5) ? -1. : 1.;
  if (P.y < so.x) so = vec4(P.y, 0., 1., P.x); if (B.y - P.y < so.x) so = vec4(B.y - P.y, 0., -1., P.x + 1.9);
  int ci = bk > 0 ? block(bk, P, B.x, sd, si) : 0;

  /* quilting: lines that pin the wadding down */
  vec4 q = vec4(1e3, 0., 0., 0.); const float R = .70710678; vec2 C = P - B*.5;
  if (quilt == 1) { float w = uCS*R/3.; vec2 r = vec2(C.x + C.y, C.x - C.y)*R; near(q, r.x - floor(r.x/w + .5)*w, vec2(R), r.y); near(q, r.y - floor(r.y/w + .5)*w, vec2(R, -R), r.x); }
  else if (quilt == 2) { float w = uCS*.25; near(q, C.x - floor(C.x/w + .5)*w, vec2(1., 0.), C.y); near(q, C.y - floor(C.y/w + .5)*w, vec2(0., 1.), C.x); }
  else if (quilt == 3) { float w = 1.75; near(q, so.x - max(1., floor(so.x/w + .5))*w, so.yz, so.w); }
  else if (quilt == 4) { float w = uCS*.2; near(q, C.x - (floor(C.x/w) + .5)*w, vec2(1., 0.), C.y); }
  else if (quilt == 5) { float r = length(C), w = 1.55; near(q, r - max(.5, floor(r/w) + .5)*w, C/max(r, .01), atan(C.y, C.x)*floor(r/w + 1.)*w); }
  else if (quilt == 6) { float w = uCS*.22, y = C.y + sin(C.x*.75)*.55; near(q, y - (floor(y/w) + .5)*w, normalize(vec2(cos(C.x*.75)*.41, 1.)), C.x); }

  /* wadding: cloth swells away from every seam and stitch line */
  vec2 sl = -so.yz*exp(-so.x/.62)*.95; sl -= si.yz*exp(-si.x/.40)*.62; sl -= q.yz*exp(-q.x/.42)*.60;
  float far = smoothstep(.9, .15, fwm);
  float ao = 1. - far*(.62*exp(-so.x/.20) + .46*exp(-si.x/.15) + .34*exp(-q.x/.16));
  ao *= 1. - .20*exp(-so.x/1.1);

  /* cloth */
  vec4 fp = uFP[fab]; float a = float(I.y)*.024543693, sc = fp.x*(.6 + float(I.w)/255.*.8); mat2 M = mat2(cos(a), sin(a), -sin(a), cos(a))*sc;
  if (ci == 1) M = mat2(0., 1., -1., 0.)*M;
  vec4 t = textureGrad(uFab, vec3(M*C + sd*7., float(fab)), M*dqx, M*dqy);
  vec3 pk = texture(uFab, vec3(so.w*.16 + sd.x, so.x*.03 + sd.y, 15.)).xyz;
  vec3 pk2 = texture(uFab, vec3(q.w*.20 + sd.y, q.x*.04, 15.)).xyz;
  vec2 pucker = (pk.x*2. - 1.)*vec2(-so.z, so.y)*exp(-so.x/.9)*1.1 + (pk2.x*2. - 1.)*vec2(-q.z, q.y)*exp(-q.x/.6)*.8;

  vec3 alb = ci == 0 ? cA.rgb : ci == 1 ? cB.rgb : cC.rgb;
  float th = 0.;
  if (pr > 0 && (ci == 0 || pr >= 10)) {
    float ps = pr >= 10 && pr <= 12 ? .105 : .16; mat2 K = mat2(cos(a), sin(a), -sin(a), cos(a))*ps*(.75 + float(I.w)/255.*.5);
    vec4 m = textureGrad(uPrints, vec3(K*C + .5, float(pr)), K*dqx, K*dqy);
    if (pr >= 10 && pr <= 12) { th = m.r*(1. - .25*vSea); alb = mix(alb, uThr[0], th*.88); } else { alb = mix(alb, cB.rgb, m.r); alb = mix(alb, cC.rgb, m.g); alb *= 1. - .55*m.b; }
  }
  /* every piece is a slightly different dye lot */
  alb *= .93 + .14*h21(vec2(c) + float(ci)*7.3);
  /* seam fold: both sides fall to the same shade, which also hides the join at a distance */
  if (bk > 0) { vec3 avg = (cA.rgb + cB.rgb + (bk == 2 || bk == 7 || bk == 11 ? cC.rgb : cB.rgb))/3.; alb = mix(alb, avg, .5*(1. - smoothstep(0., max(.07, fw*1.1), si.x))); }
  alb *= mix(1., .50 + t.a, fp.z);
  if (fab == 1) alb = mix(alb, vec3(.60, .67, .74), (1. - t.a)*.40);
  ao *= mix(1., smoothstep(-.1, .75, t.b), fp.w*mix(.6, 1., far));

  /* top-stitching beside the seams, and along the quilting lines */
  vec3 thr = uThr[int(I.z) & 3]; float stitched = 0.;
  if (fwm < .16) {
    float r = .062; vec3 d1 = vec3(0.), d2 = vec3(0.);
    if (int(I.z) < 128) { d1 = dash(so.x - .40, so.w, .74, r, fwm); }
    if (quilt > 0) d2 = dash(q.x*2. - 0., q.w, .62, r*1.7, fwm*2.);
    if (quilt > 0 && so.x < .8) d2 *= smoothstep(.55, .8, so.x);
    stitched = max(d1.z, d2.z);
    float k = smoothstep(.16, .06, fwm);
    alb = mix(alb, thr*(.80 + .2*sin(so.w*60.)), stitched*k); ao = mix(ao, 1., stitched*.8*k); t.xy = mix(t.xy, vec2(.5), stitched*k);
    sl += (d1.x*so.yz + d1.y*vec2(-so.z, so.y))*.9*k + (d2.x*q.yz + d2.y*vec2(-q.z, q.y))*.7*k;
    /* a thread bites into the cloth around it */
    ao *= 1. - .30*k*exp(-abs(so.x - .40)/.09)*(1. - stitched)*(int(I.z) < 128 ? 1. : 0.);
  }

  vec3 n = bump(t, fp.y);
  n.xy = transpose(mat2(cos(a), sin(a), -sin(a), cos(a)))*n.xy;
  n.xy += sl*mix(.35, 1., far) + pucker*far;
  /* cell axes back to the world */
  vec3 U = vec3(uCM.x, 0., uCM.y)*uCS, W = vec3(uCM.z, 0., uCM.w)*uCS, N0 = normalize(vN);
  vec3 N = normalize(N0*n.z + U*n.x + W*n.y);
  vec3 V = normalize(uEye - vP); float sh = shadowAt(vP, N0);
  float sheen = fab == 6 ? 2.6 : fab == 2 ? 1.1 : .55, gloss = fab == 7 ? .35 : 0.;
  vec3 col = clothLight(alb, N, V, vP, ao, sheen, gloss, sh, fab);
  if (fab == 6) { /* sequins on the velvet */
    vec2 g = P*.62, gi = floor(g), gf = g - gi; vec2 e = vec2(h21(gi + sd*91.), h21(gi + 7.7 + sd*13.)); float rr = length(gf - .2 - .6*e)/.62, rad = .07 + .05*e.y, w = max(fwm, .02);
    float k = (1. - smoothstep(rad - w, rad + w, rr))*step(.62, e.x)*min(1., .12/w);
    if (k > .001) { vec3 sn = normalize(vec3(h21(gi + 1.) - .5, 1.5, h21(gi + 2.) - .5)); float tw = pow(max(dot(sn, normalize(V + normalize(uSunDir + vec3(.0, .5, .0)))), 0.), 24.); vec3 sc2 = e.y < .75 ? vec3(1., .72, .30) : vec3(1., .5, .62);
      col = mix(col, sc2*(.12*uSky + .25*uSunCol*sh + tw*(1.6 + 1.2*sin(uTime*2.1 + e.x*40.))*(.4 + uNight)), k); }
  }
  o = vec4(haze(col, vP, V), dot(vP - uEye, uFwd3));
}`;

/* ---- 45-post.js ---- */
/* ---------- sky, soft decals, cotton-wool sprites, post ---------- */
const FS_SKY = `
in vec2 vUv; out vec4 o;
uniform vec3 uTop, uHor, uFogSun, uSunDir, uFwd3, uRight, uUp; uniform vec4 uView; uniform float uTime, uNight; uniform sampler2DArray uFab;
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  vec2 p = vUv*2. - 1.; vec3 d = normalize(uFwd3 + uRight*p.x*uView.x + uUp*p.y*uView.y);
  /* the horizon sits below eye level because the ground rolls away */
  float e = d.y + uView.z; float h = clamp(e/.62, 0., 1.);
  vec3 c = mix(uHor, uTop, 1. - exp(-h*2.6));
  vec3 s = normalize(vec3(uSunDir.x, 0., uSunDir.z)); float a = max(dot(normalize(vec3(d.x, 0., d.z)), s), 0.);
  c = mix(c, uFogSun, pow(a, 7.)*.62*exp(-max(e, 0.)*5.5));
  /* dip-dyed linen */
  vec2 q = vec2(atan(d.x, d.z)*9., d.y*9.); vec4 t = texture(uFab, vec3(q*1.1, 0.)), w = texture(uFab, vec3(q*.05 + .3, 14.));
  c *= .93 + .10*t.a + .05*t.b; c *= .96 + .08*w.a;
  if (uNight > .02) { /* sequin stars */
    vec2 g = q*2.3, gi = floor(g), gf = g - gi; vec2 r = vec2(h21(gi), h21(gi + 9.1)); float dd = length(gf - .2 - .6*r), rad = .035 + .05*r.y*r.y;
    float k = step(.45, h21(gi + 3.3))*(1. - smoothstep(rad*.6, rad, dd)); c += uNight*k*vec3(1., .93, .78)*(.5 + .5*sin(uTime*(1. + r.x) + r.y*40.))*1.7*smoothstep(.02, .15, e);
  }
  o = vec4(c, 400.);
}`;

/* soft contact shade under things: multiplies what is beneath */
const VS_DECAL = `
layout(location=0) in vec2 aP; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; /* centre + rx, normal.xz + rz + yaw */
uniform mat4 uVP; ${GL_BEND} out vec2 vD; out float vK;
void main(){
  #ifdef POOL
  float c = 1., s = 0., K = iB.w;
#else
  float c = cos(iB.w), s = sin(iB.w), K = 1.;
#endif
  vec2 q = aP*vec2(abs(iA.w), iB.z); vec2 r = vec2(q.x*c + q.y*s, -q.x*s + q.y*c);
  vec3 p = vec3(iA.x + r.x, iA.y - r.x*iB.x - r.y*iB.y + .07, iA.z + r.y); vD = aP; vK = K;
  vec4 h = uVP*vec4(bend(p), 1.); h.z -= .0006*h.w; gl_Position = h;
}`;
/* and its opposite: a pool of lamplight, which brightens the cloth rather than painting over it */
const FS_POOL = `in vec2 vD; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = dot(vD, vD); float a = max(1. - r, 0.); a = a*a*a + .9*exp(-r*22.); o = vec4(uCol*a*vK, 1.); }`;
const FS_DECAL = `in vec2 vD; in float vK; out vec4 o; uniform float uK; void main(){ float r = length(vD); float a = smoothstep(1., .15, r); a *= a; o = vec4(vec3(1. - a*uK), 1.); }`;

/* billboards of teased cotton: steam, chimney smoke, clouds */
const VS_PUFF = `
layout(location=0) in vec2 aP; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; /* centre + size, spin, variant, alpha, shade */
uniform mat4 uVP; uniform vec3 uRight, uUp; uniform float uFlat; ${GL_BEND} out vec2 vT; out vec2 vQ; out vec3 vP; flat out vec4 vB;
void main(){
  float c = cos(iB.x), s = sin(iB.x); vec2 q = vec2(aP.x*c - aP.y*s, aP.x*s + aP.y*c);
  vec3 b = uFlat > .5 ? iA.xyz : bend(iA.xyz); vec3 p = b + (uRight*q.x + uUp*q.y*(uFlat > .5 ? .80 : 1.))*iA.w;
  vT = aP*.5 + .5; vQ = q; vP = p; vB = iB; gl_Position = uVP*vec4(p, 1.); if (uFlat > .5) gl_Position.z = gl_Position.w*.9999;
}`;
const FS_PUFF = `
in vec2 vT, vQ; in vec3 vP; flat in vec4 vB; out vec4 o;
uniform sampler2DArray uCot; uniform vec3 uSunDir, uSunCol, uSky, uGnd, uEye, uFwd3, uRight, uUp, uTop, uHor, uLampC; uniform vec4 uFog; uniform float uNight, uFlat;
void main(){
  vec4 t = texture(uCot, vec3(vT, vB.y)); float a = smoothstep(.04, uFlat > .5 ? .75 : .5, t.a)*vB.z; if (a < .01) discard;
  float r2 = dot(vQ, vQ); vec3 V = normalize(uEye - vP);
  vec3 n = normalize(uRight*vQ.x + uUp*vQ.y + V*sqrt(max(.05, 1.1 - r2)) + (t.r - .5)*1.2*uRight + (t.g - .5)*1.2*uUp);
  float l = clamp(dot(n, uSunDir)*.5 + .5, 0., 1.); float back = pow(max(dot(-V, uSunDir), 0.), 3.)*(1. - t.a*.6);
  vec3 c = vec3(1., .985, .96)*(mix(uGnd*1.2, uSky, n.y*.5 + .5)*1.35 + uSunCol*(l*.72 + back*.5)); c *= .74 + .42*t.b;
  float d = length(uEye - vP), f = (1. - exp(-pow(d*uFog.x, uFog.y)))*uFog.z;
  if (uFlat > .5) {
    float up = vB.w + vQ.y*.62, k = smoothstep(-.75, .75, up*.7 + (l - .5)*1.1 + (t.b - .6)*.7);
    vec3 lit = mix(vec3(1.), uSunCol/max(max(uSunCol.r, uSunCol.b), .01), .30)*mix(2.35, .20, uNight), low = mix(uHor, uTop, .38)*.80;
    c = mix(low, lit, k); f = .06;
  }
  c = mix(c, uHor, clamp(f, 0., 1.)); o = vec4(c*a, a);
}`;

/* half-size copy with the blur radius each pixel wants (in alpha) */
const GL_COC = `
uniform vec4 uLens; /* near focus, far focus, near strength, far strength */
float coc(float z){ return z < uLens.x ? -uLens.z*(uLens.x - z)/max(z, 1.) : z > uLens.y ? uLens.w*(z - uLens.y)/z : 0.; }
`;
const FS_HALF = `
in vec2 vUv; out vec4 o; uniform sampler2D uS; uniform vec2 uPx; ${GL_COC}
void main(){
  vec4 a = texture(uS, vUv + uPx*vec2(-.5, -.5)), b = texture(uS, vUv + uPx*vec2(.5, -.5)), c = texture(uS, vUv + uPx*vec2(-.5, .5)), d = texture(uS, vUv + uPx*vec2(.5, .5));
  vec3 s = (min(a.rgb, 12.) + min(b.rgb, 12.) + min(c.rgb, 12.) + min(d.rgb, 12.))*.25; float z = min(min(a.a, b.a), min(c.a, d.a)); o = vec4(s, coc(z));
}`;
const FS_DOF = `
in vec2 vUv; out vec4 o; uniform sampler2D uS; uniform vec2 uPx; uniform float uMax;
void main(){
  vec4 c = texture(uS, vUv); float cc = abs(c.a); vec3 s = c.rgb; float w = 1., nr = 0.; float R = uMax;
  for (int k = 0; k < TAPS; k++) {
    float f = (float(k) + .6)/float(TAPS), r = sqrt(f)*R, a = float(k)*2.39996; vec2 u = vec2(cos(a), sin(a))*r;
    vec4 t = texture(uS, vUv + u*uPx); float tc = t.a, reach = tc < 0. ? -tc : min(tc, max(cc, 0.) + .35);
    float g = smoothstep(r - 1., r + 1., reach*R); s += t.rgb*g; w += g; if (tc < 0.) nr += g;
  }
  o = vec4(s/w, max(cc, clamp(nr/float(TAPS)*2.2, 0., 1.)));
}`;
const FS_FINAL = `
in vec2 vUv; out vec4 o; uniform sampler2D uS, uB; uniform vec2 uPx; uniform vec4 uGrade; uniform vec3 uTintLo, uTintHi; uniform float uSeed, uDof; ${GL_COC}
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  vec4 s = texture(uS, vUv); vec2 q = uPx*2.; vec4 b = (texture(uB, vUv + q*vec2(.9, .35)) + texture(uB, vUv + q*vec2(-.35, .9)) + texture(uB, vUv + q*vec2(-.9, -.35)) + texture(uB, vUv + q*vec2(.35, -.9)))*.25; vec3 c = s.rgb;
  if (uDof > .5) c = mix(c, b.rgb, smoothstep(.06, .42, max(abs(coc(s.a)), b.a)));
  vec3 g = textureLod(uB, vUv, 2.).rgb*.34 + textureLod(uB, vUv, 3.5).rgb*.33 + textureLod(uB, vUv, 5.).rgb*.33;
  c = mix(c, g, uGrade.w); c += max(g - 1.1, 0.)*.35;
  c *= uGrade.x;
  /* a gentle film shoulder that keeps dyed colours dyed */
  c = max(c, 0.); float l = dot(c, vec3(.2126, .7152, .0722)); vec3 t1 = c*(1. + c/9.)/(1. + c); float tl = l*(1. + l/9.)/(1. + l); vec3 t2 = c*(tl/max(l, 1e-4)); c = mix(t2, t1, .72);
  c = pow(max(c, 0.), vec3(1./2.2));
  c = mix(c, c*c*(3. - 2.*c), uGrade.y);
  float y = dot(c, vec3(.299, .587, .114)); c = mix(vec3(y), c, uGrade.z);
  c += uTintLo*(1. - y)*(1. - y) + uTintHi*y*y;
  vec2 v = vUv - .5; c *= 1. - .26*pow(dot(v, v)*1.7, 1.5);
  c += (h21(gl_FragCoord.xy + uSeed) - .5)*.016;
  o = vec4(c, 1.);
}`;

/* ---- 50-world.js ---- */
/* ---------- the line ---------- */
/* x and height are functions of z, so the railway never crosses itself and never ends. */
const Track = {
  X: (z) => 40 * noise1(z / 178, 11) + 8.5 * noise1(z / 73, 12),
  dX: (z) => (40 / 178) * noise1d(z / 178, 11) + (8.5 / 73) * noise1d(z / 73, 12),
  Y: (z) => 2.1 * noise1(z / 128, 13),
  dY: (z) => (2.1 / 128) * noise1d(z / 128, 13),
};
const JOINT = 6;        /* a rail is one long running stitch */
const SPEED = 9;        /* units a second: 1.5 stitches a second, 90 beats a minute */

/* distance-along-the-line, tabulated and forgotten as the train moves on */
class Line {
  constructor(z0) {
    this.ds = 0.5; this.N = 2048; this.z = new Float64Array(this.N); this.k0 = 0; this.k1 = 0;
    this.z[0] = z0;
  }
  step(z) { const d = (y) => 1 / Math.sqrt(1 + Track.dX(y) ** 2), h = this.ds, a = d(z), b = d(z + a * h * 0.5); return z + b * h; }
  extend(s) { const k = Math.ceil(s / this.ds) + 2; while (this.k1 < k) { this.z[(this.k1 + 1) % this.N] = this.step(this.z[this.k1 % this.N]); this.k1++; } }
  Z(s) {
    this.extend(s);
    const f = s / this.ds, k = Math.floor(f), t = f - k, h = this.ds;
    const a = this.z[mod(k, this.N)], b = this.z[mod(k + 1, this.N)];
    const da = h / Math.sqrt(1 + Track.dX(a) ** 2), db = h / Math.sqrt(1 + Track.dX(b) ** 2), t2 = t * t, t3 = t2 * t;
    return a * (2 * t3 - 3 * t2 + 1) + da * (t3 - 2 * t2 + t) + b * (3 * t2 - 2 * t3) + db * (t3 - t2);
  }
  at(s) { const z = this.Z(s); return [Track.X(z), Track.Y(z), z]; }
  heading(s) { return Math.atan(Track.dX(this.Z(s))); }
}

/* ---------- the countries ---------- */
const K = { MEADOW: 0, CORDUROY: 1, CANYON: 2, VELVET: 3, SEA: 4, WOOL: 5 };
const L = (h, k) => scale3(lin(h), k);
const COUNTRIES = [
  { id: 'meadow', name: 'Patchwork Meadows', care: 'Wash with April showers',
    az: -58, el: 40, saz: -21, sel: 7.4, sun: L('#ffe3b4', 3.15), sky: L('#bccfe4', 0.74), gnd: L('#a39c68', 0.44), top: L('#54aae8', 1.95), hor: L('#f7ecd6', 1.75), fog: [0.0046, 3.1, 0.88], night: 0, exp: 0.98,
    thr: ['#fbf4e4', '#fbf4e4', '#d9705a', '#f0c25a'] },
  { id: 'corduroy', name: 'Corduroy County', care: 'Iron along the furrows',
    az: -72, el: 27, saz: -25, sel: 5.6, sun: L('#ffc97c', 3.15), sky: L('#b0bcd0', 0.62), gnd: L('#a06a38', 0.46), top: L('#5fa9dc', 1.75), hor: L('#ffdb98', 1.85), fog: [0.0047, 3.0, 0.88], night: 0, exp: 1.0,
    thr: ['#f6e6c0', '#f0c25a', '#fbf4e4', '#b9502f'] },
  { id: 'canyon', name: 'Hessian Canyon', care: 'Dry clean only',
    az: -34, el: 17, saz: -13, sel: 3.2, sun: L('#ff9f58', 3.3), sky: L('#9d9cc8', 0.62), gnd: L('#a8583a', 0.5), top: L('#5a72c8', 1.35), hor: L('#ffb27c', 2.0), fog: [0.0048, 2.8, 0.88], night: 0.12, exp: 1.0,
    thr: ['#fff0d0', '#3f8f8a', '#fff0d0', '#8f3f2c'] },
  { id: 'velvet', name: 'Velvet After Dark', care: 'Keep away from moths',
    az: 44, el: 46, sun: L('#c2ccf6', 0.80), sky: L('#5a629c', 0.46), gnd: L('#553052', 0.32), top: L('#0e1236', 0.9), hor: L('#453f7c', 0.60), fog: [0.0050, 2.7, 0.86], night: 1, exp: 1.22,
    thr: ['#f2c766', '#f2c766', '#f2c766', '#e9d9ff'] },
  { id: 'denim', name: 'The Denim Sea', care: 'Colours may run',
    az: -16, el: 19, saz: -5, sel: 2.6, sun: L('#ffc09a', 2.7), sky: L('#93b2df', 0.78), gnd: L('#4d6a94', 0.42), top: L('#5f9ce0', 1.7), hor: L('#ffd3b4', 2.0), fog: [0.0045, 2.9, 0.88], night: 0.1, exp: 1.02,
    thr: ['#f7f6f1', '#e58b3a', '#f7f6f1', '#e58b3a'] },
  { id: 'wool', name: 'The Aran Heights', care: 'Do not tumble',
    az: 62, el: 32, saz: 23, sel: 7, sun: L('#fff0d8', 2.45), sky: L('#b3cbee', 0.90), gnd: L('#a8b4c8', 0.52), top: L('#7fbcf0', 1.85), hor: L('#eef4f8', 1.95), fog: [0.0050, 2.7, 0.90], night: 0, exp: 0.94,
    thr: ['#fdfbf5', '#c8503f', '#fdfbf5', '#5f86a5'] },
];
for (const c of COUNTRIES) { c.thrL = c.thr.map(lin); }

const FIRST_LEN = 330, SEG_LEN = 372;
const START_Z = 0;
/* where each country begins; the order is one long day */
const Atlas = {
  begin: (n) => (n <= 0 ? START_Z - 400 + (n * SEG_LEN) : START_Z + FIRST_LEN + (n - 1) * SEG_LEN + 26 * noise1(n * 3.7, 41)),
  index(z) { let n = Math.max(0, Math.floor((z - START_Z - FIRST_LEN) / SEG_LEN) + 1); while (n > 0 && z < Atlas.begin(n)) n--; while (z >= Atlas.begin(n + 1)) n++; return n; },
  kind: (n) => mod(n, COUNTRIES.length),
  /* [index, how far through, weight of the next/previous country's landscape] */
  blend(z, w) {
    const n = Atlas.index(z), a = Atlas.begin(n), b = Atlas.begin(n + 1);
    if (z - a < w && n > 0) return [n, n - 1, 0.5 - 0.5 * smooth(0, w, z - a)];
    if (b - z < w) return [n, n + 1, 0.5 - 0.5 * smooth(0, w, b - z)];
    return [n, n, 0];
  },
};
/* mid-canyon gorge */
const gorgeAt = (n) => lerp(Atlas.begin(n), Atlas.begin(n + 1), 0.52);
const SEA_Y = -5.6;

/* ---------- the lie of the land ---------- */
function landOf(kind, n, x, z, d) {
  switch (kind) {
    case K.MEADOW: {
      const far = smooth(42, 120, d);
      return 0.4 + 3.9 * noise2(x / 56, z / 56, 21) + 1.5 * noise2(x / 23, z / 23, 22) + far * (4 + 7 * noise2(x / 74, z / 74, 23));
    }
    case K.CORDUROY: return 0.2 + 2.6 * noise2(x / 72, z / 72, 24) + 0.7 * noise2(x / 27, z / 27, 25) + smooth(50, 130, d) * (3 + 6 * noise2(x / 80, z / 80, 26));
    case K.CANYON: {
      const dune = 1 - Math.abs(noise2(x / 44 + 0.3 * noise2(x / 30, z / 30, 27), z / 66, 28)), g = z - gorgeAt(n) - 13 * noise2(x / 46, 3.3, 29) - 4 * noise2(x / 15, 9.1, 30);
      const cut = 1 - smooth(10, 17, Math.abs(g));
      return lerp(-0.8 + 4.2 * dune * dune + 1.1 * noise2(x / 21, z / 21, 31) + smooth(50, 120, d) * 5, -14.5 + 0.7 * noise2(x / 12, z / 12, 32), cut);
    }
    case K.VELVET: return -0.1 + 1.3 * noise2(x / 52, z / 52, 33) + smooth(45, 130, d) * (2 + 7 * noise2(x / 66, z / 66, 34));
    case K.SEA: { const isl = smooth(0.22, 0.52, noise2(x / 38, z / 38, 35)) * smooth(13, 30, d); return SEA_Y + isl * (5.5 + 5 * noise2(x / 17, z / 17, 36)); }
    default: {
      const r = 1 - Math.abs(noise2(x / 66, z / 66, 37)), m = smooth(17, 84, d);
      return 0.4 + 2.1 * noise2(x / 34, z / 34, 38) + m * (3 + 25 * r * r * r + 3.5 * noise2(x / 24, z / 24, 39));
    }
  }
}
/* 1 where the line is carried on a viaduct instead of on the cloth */
function bridgeAt(z) {
  const [n, m, w] = Atlas.blend(z, 34), k = Atlas.kind(n);
  let b = 0;
  if (k === K.SEA) b = 1 - w; else if (Atlas.kind(m) === K.SEA) b = w;
  b = smooth(0.62, 0.86, b);
  if (k === K.CANYON) b = Math.max(b, 1 - smooth(13, 20, Math.abs(z - gorgeAt(n) - 13 * noise2(Track.X(z) / 46, 3.3, 29))));
  return b;
}
const railDist = (x, z) => Math.abs(x - Track.X(z)) / Math.sqrt(1 + Track.dX(z) ** 2);
/* ground height; the cloth is pressed flat under the line */
function heightAt(x, z) {
  const d = railDist(x, z), [n, m, w] = Atlas.blend(z + 9 * noise2(x / 40, z / 40, 40), 34);
  let h = landOf(Atlas.kind(n), n, x, z, d);
  if (w > 0) h = lerp(h, landOf(Atlas.kind(m), m, x, z, d), w);
  const press = 1 - smooth(3.9, 27, d);
  if (press > 0) h = lerp(h, Track.Y(z) - 0.12, press * (1 - bridgeAt(z)));
  return h;
}

/* ---------- the quilt: which cloth goes where ---------- */
const CS = 11, QA = 0.42, QC = Math.cos(QA) / CS, QS = Math.sin(QA) / CS;
function quiltQ(x, z) {
  return [QC * x + QS * z + 0.26 * Math.sin(z * 0.067 + 1.3) + 0.16 * Math.sin(x * 0.121 + z * 0.053),
    -QS * x + QC * z + 0.26 * Math.sin(x * 0.071 + 4.1) + 0.16 * Math.sin(z * 0.113 - x * 0.061)];
}
function quiltInv(qx, qz) {
  let x = 0, z = 0; const S2 = CS * CS;
  let u = qx, v = qz;
  for (let k = 0; k < 4; k++) { x = (QC * u - QS * v) * S2; z = (QS * u + QC * v) * S2; const q = quiltQ(x, z); u += qx - q[0]; v += qz - q[1]; }
  return [x, z];
}
const CLOTH = {
  meadow: { base: ['#8cb35f', '#aec673', '#6b9950', '#cfd98b', '#4f824a', '#93ba79', '#74a87c', '#bccb70'], accent: ['#f6e9cc', '#f5cbbb', '#ee988a', '#f4c653', '#86c5d2', '#fbf2de', '#e27a68'] },
  meadow2: { base: ['#c9a24e', '#b98a3f', '#a8a95c', '#d8b96a', '#8c8f4e', '#c77f45', '#d9c78a'], accent: ['#f3e2c0', '#c8553a', '#e9a35c', '#8f3f3a', '#f6ecd4', '#6f7f4a'] },
  corduroy: { base: ['#cb9448', '#a96a32', '#dcb064', '#857b44', '#b75f34', '#e2c68c', '#74502f', '#95914f', '#cf7f3e'], accent: ['#f0dcae', '#8a3f28', '#5c6a3c', '#f3cf7a', '#3f4f45'] },
  canyon: { base: ['#e2c69c', '#d6ab7a', '#cb8d60', '#ecd9b6', '#b8714b', '#dfa270', '#cfb891', '#efdfc4'], accent: ['#4f9f97', '#9c4a33', '#f3e6cc', '#d97b4f', '#2f6f74'] },
  velvet: { base: ['#262c5a', '#3d2762', '#17384e', '#4e2150', '#154743', '#5c2140', '#2f3768', '#1f2342'], accent: ['#6e387c', '#2c5f82', '#8f385a', '#387672'] },
  denim: { base: ['#41648f', '#304e78', '#5479a6', '#7096be', '#263d61', '#90afce', '#3a5c87'], accent: ['#e8eef2', '#c9d7e2', '#b9593f'] },
  sand: { base: ['#ead8b2', '#e0c898', '#f1e4c8', '#d8c3a0'], accent: ['#f7efdd', '#c9a97a'] },
  wool: { base: ['#f3eee4', '#e6e2da', '#d8e0e5', '#c6d3db', '#f8f5ee', '#b7c6d0', '#ecdcd5'], accent: ['#c8503f', '#8fb0c4', '#f8f5ee', '#a9bccb', '#7d99ab'] },
};
for (const k in CLOTH) { CLOTH[k].base = CLOTH[k].base.map(hex); CLOTH[k].accent = CLOTH[k].accent.map(hex); }

/* whole-number description of one patch of the quilt */
function sewPatch(i, j, size, r) {
  const [x, z] = quiltInv(i + size[0] / 2, j + size[1] / 2);
  /* countries meet along a ragged edge: one patch at a time */
  const zz = z + 15 * noise2(x / 34, z / 34, 42) + (hash2(i, j, 43) - 0.5) * 20, n = Atlas.index(zz), kind = Atlas.kind(n), cyc = Math.floor(n / COUNTRIES.length);
  const h = heightAt(x, z), square = size[0] === size[1], big = size[0] + size[1] > 2;
  const P = { fab: FAB.COTTON, print: 0, block: 0, quilt: 0, rot: r.int(0, 3) * 64, thr: r.int(0, 3), sc: r.range(0.35, 0.65), a: null, b: null, c: null };
  let pal = CLOTH.meadow, amt = 0.07;
  if (kind === K.MEADOW) {
    pal = cyc % 2 ? CLOTH.meadow2 : CLOTH.meadow;
    const t = r();
    if (square && t < 0.60) { P.block = r.pick(big ? [9, 4, 9, 3, 8, 6] : [2, 3, 8, 9, 4, 5, 1, 10, 6, 7]); if (r.chance(0.5)) P.print = r.pick([PRINT.DITSY, PRINT.LEAVES, PRINT.DOTS, PRINT.GINGHAM]); P.quilt = big ? r.pick([0, 0, 3]) : 0; }
    else { P.print = r.pick([PRINT.DITSY, PRINT.LEAVES, PRINT.DOTS, PRINT.GINGHAM, PRINT.BLOOMS, PRINT.TICKING, PRINT.DITSY, PRINT.LEAVES]); P.quilt = r.pick([1, 3, 3, 2, 5, 1]); }
    P.a = r.pick(pal.base); P.b = r.chance(0.72) ? r.pick(pal.accent) : r.pick(pal.base); P.c = r.pick(r.chance(0.5) ? pal.accent : pal.base);
    if (P.print === PRINT.GINGHAM || P.print === PRINT.TICKING) P.b = pal.accent[0];
    if (P.print === PRINT.BLOOMS) { P.b = r.pick([pal.accent[2], pal.accent[3], pal.accent[6 % pal.accent.length]]); P.c = pal.accent[0]; }
  } else if (kind === K.CORDUROY) {
    pal = CLOTH.corduroy; const t = r();
    P.a = r.pick(pal.base); P.b = r.pick(pal.accent); P.c = r.pick(pal.base); P.sc = r.range(0.25, 0.8); P.rot = r.pick([0, 64, 0, 64, 32, 96]);
    if (t < 0.78) { P.fab = FAB.CORD; P.quilt = r.pick([0, 0, 0, 3]); if (square && !big && r.chance(0.18)) { P.block = r.pick([1, 5, 7]); P.b = r.pick(pal.base); } }
    else if (t < 0.9) { P.fab = FAB.TWEED; P.quilt = r.pick([2, 1, 3]); }
    else { P.print = PRINT.PLAID; P.quilt = 0; P.b = pal.accent[1]; P.c = pal.accent[3]; }
  } else if (kind === K.CANYON) {
    pal = CLOTH.canyon; P.a = r.pick(pal.base); P.b = r.pick(pal.accent); P.c = r.pick(pal.base); P.fab = FAB.BURLAP; P.sc = r.range(0.3, 0.6); P.rot = r.int(0, 255); P.quilt = r.pick([0, 0, 6, 6, 3]);
    if (h < -9) { P.fab = FAB.THREAD; P.a = hex(r.pick(['#4fa3ad', '#3f8f9f', '#66b5b8'])); P.b = P.a; P.c = P.a; P.quilt = 6; P.rot = 27; P.sc = 0.5; }
    else if (h > -3 && square && r.chance(0.22)) { P.block = r.pick(big ? [8, 6] : [6, 8, 3, 5]); P.quilt = 0; }
    else if (h > -3 && r.chance(0.10)) { P.print = PRINT.CHEVRON; P.fab = FAB.COTTON; }
  } else if (kind === K.VELVET) {
    pal = CLOTH.velvet; P.a = r.pick(pal.base); P.b = r.pick(pal.base); P.c = r.pick(r.chance(0.3) ? pal.accent : pal.base); P.fab = FAB.VELVET; P.quilt = 0; P.thr = 0; P.rot = r.int(0, 255);
    if (square && r.chance(0.62)) P.block = big ? 11 : r.pick([11, 11, 5, 8, 9]); else P.quilt = r.pick([1, 5, 2]);
    amt = 0.05;
  } else if (kind === K.SEA) {
    if (h < SEA_Y + 1.1) {
      pal = CLOTH.denim; P.fab = FAB.DENIM; P.a = r.pick(pal.base); P.b = r.pick(pal.base); P.c = r.pick(pal.base); P.sc = r.range(0.4, 0.6); P.rot = r.pick([0, 64, 128, 192]); P.thr = r.int(0, 3);
      const t = r(); if (t < 0.62) { P.print = r.pick([PRINT.WAVES, PRINT.WAVES, PRINT.WAVES, PRINT.HEMP, PRINT.HITOMEZASHI]); P.rot = r.pick([248, 0, 8, 4]); } else if (t < 0.75 && square) P.block = r.pick([5, 1, 10]); else P.quilt = 6;
    } else if (h < SEA_Y + 3.0) { pal = CLOTH.sand; P.fab = FAB.BURLAP; P.a = r.pick(pal.base); P.b = pal.accent[0]; P.c = pal.accent[1]; P.quilt = 3; }
    else { pal = CLOTH.meadow; P.a = r.pick(pal.base); P.b = r.pick(pal.accent); P.c = r.pick(pal.base); P.print = r.pick([PRINT.LEAVES, PRINT.DITSY, PRINT.DOTS]); P.quilt = 1; }
  } else {
    pal = CLOTH.wool; const t = r(), hi = smooth(4, 20, h); P.a = mix3(r.pick(pal.base), hex('#fbf9f4'), hi * 0.6); P.b = r.pick(pal.accent); P.c = r.pick(pal.base); P.sc = r.range(0.35, 0.6); P.rot = r.pick([0, 64]);
    P.fab = t < 0.52 ? FAB.CABLE : FAB.KNIT; P.quilt = 0;
    if (P.fab === FAB.KNIT && square && !big && r.chance(0.25) && h < 8) { P.block = r.pick([2, 7, 1]); P.b = r.pick([pal.base[3], pal.base[5], pal.accent[3], pal.accent[4]]); }
    if (P.fab === FAB.KNIT && !P.block && r.chance(0.16) && h < 8) { P.print = r.pick([PRINT.STARS, PRINT.CHEVRON]); P.b = r.pick([pal.accent[0], pal.accent[4], pal.accent[1]]); P.c = pal.base[4]; }
    amt = 0.04;
  }
  P.a = vary(P.a, r, amt); P.b = vary(P.b, r, amt); P.c = vary(P.c, r, amt);
  return P;
}

const QN = 64;
class Quilt {
  constructor() {
    this.col = new Uint8Array(QN * 3 * QN * 4); this.par = new Uint8Array(QN * 2 * QN * 4);
    this.cx = null; this.cy = null; this.dirty = true;
  }
  init() {
    const mk = (w, ifmt, fmt) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, ifmt, w, QN); for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST); return t; };
    gl.activeTexture(gl.TEXTURE0);
    this.tc = mk(QN * 3, gl.SRGB8_ALPHA8); this.tp = mk(QN * 2, gl.RGBA8UI); this.dirty = true;
  }
  /* blocks of 2x2 cells are cut as one, two, three or four patches */
  root(i, j) {
    const I = Math.floor(i / 2), J = Math.floor(j / 2), u = i - I * 2, v = j - J * 2, t = hash2(I, J, 51);
    if (t < 0.17) return [I * 2, J * 2, 2, 2];
    if (t < 0.36) return [I * 2, j, 2, 1];
    if (t < 0.55) return [i, J * 2, 1, 2];
    if (t < 0.64) return u ? [i, j, 1, 1] : [i, J * 2, 1, 2];
    if (t < 0.73) return v ? [i, j, 1, 1] : [I * 2, j, 2, 1];
    return [i, j, 1, 1];
  }
  cell(i, j) {
    const [ri, rj, sx, sy] = this.root(i, j), r = makeRng(ri * 3 + 1, rj * 5 + 2), P = sewPatch(ri, rj, [sx, sy], r);
    const a = ((j & 63) * QN * 3 + (i & 63) * 3) * 4, b = ((j & 63) * QN * 2 + (i & 63) * 2) * 4, q = (v) => Math.round(sat(v) * 255);
    const put = (o, c, w) => { this.col[o] = q(c[0]); this.col[o + 1] = q(c[1]); this.col[o + 2] = q(c[2]); this.col[o + 3] = w; };
    put(a, P.a, P.fab); put(a + 4, P.b, P.print); put(a + 8, P.c, P.block);
    this.par[b] = (i - ri) | ((j - rj) << 1) | ((sx - 1) << 2) | ((sy - 1) << 3) | (P.quilt << 4);
    this.par[b + 1] = P.rot & 255; this.par[b + 2] = P.thr | (P.block && P.fab !== FAB.VELVET ? 128 : 0); this.par[b + 3] = q(P.sc);
    this.par[b + 4] = (hash2(ri, rj, 52) * 255) | 0; this.par[b + 5] = (hash2(ri, rj, 53) * 255) | 0;
  }
  /* keep a 64 x 64 window of cells centred on the view; only the new edge is sewn */
  follow(x, z) {
    const q = quiltQ(x, z), cx = Math.floor(q[0]), cy = Math.floor(q[1]), H = QN / 2;
    if (this.cx === null || Math.abs(cx - this.cx) > H || Math.abs(cy - this.cy) > H) { for (let j = cy - H; j < cy + H; j++) for (let i = cx - H; i < cx + H; i++) this.cell(i, j); this.cx = cx; this.cy = cy; this.dirty = true; return; }
    while (this.cx !== cx) { const s = Math.sign(cx - this.cx), i = s > 0 ? this.cx + H : this.cx - H - 1; for (let j = this.cy - H; j < this.cy + H; j++) this.cell(i, j); this.cx += s; this.dirty = true; }
    while (this.cy !== cy) { const s = Math.sign(cy - this.cy), j = s > 0 ? this.cy + H : this.cy - H - 1; for (let i = this.cx - H; i < this.cx + H; i++) this.cell(i, j); this.cy += s; this.dirty = true; }
  }
  upload() {
    if (!this.dirty) return; this.dirty = false;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tc); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, QN * 3, QN, gl.RGBA, gl.UNSIGNED_BYTE, this.col);
    gl.bindTexture(gl.TEXTURE_2D, this.tp); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, QN * 2, QN, gl.RGBA_INTEGER, gl.UNSIGNED_BYTE, this.par);
  }
}

/* ---------- height window: a 256 x 256 torus of samples that scrolls with the train ---------- */
const HN = 256, HT = 1.5;
class Relief {
  constructor() { this.d = new Float32Array(HN * HN * 4); this.ix = null; this.iz = null; this.rows = new Set(); this.all = true; }
  init() { gl.activeTexture(gl.TEXTURE0); this.tex = tex2D(HN, HN, gl.RGBA32F, gl.RGBA, gl.FLOAT, { filter: gl.NEAREST, wrap: gl.REPEAT }); this.all = true; }
  o(i, j) { return ((j & 255) * HN + (i & 255)) * 4; }
  sample(i, j) { const h = heightAt(i * HT, j * HT), o = this.o(i, j); this.d[o] = h; this.d[o + 3] = smooth(SEA_Y + 0.9, SEA_Y + 0.1, h) * (h < SEA_Y + 1 ? this.seaAt(j * HT) : 0); }
  seaAt(z) { const [n, m, w] = Atlas.blend(z, 34); return (Atlas.kind(n) === K.SEA ? 1 - w : 0) + (Atlas.kind(m) === K.SEA ? w : 0); }
  slope(i, j) { const d = this.d, o = this.o(i, j); d[o + 1] = (d[this.o(i - 1, j)] - d[this.o(i + 1, j)]) / (2 * HT); d[o + 2] = (d[this.o(i, j - 1)] - d[this.o(i, j + 1)]) / (2 * HT); }
  row(j) { for (let i = this.ix - 128; i < this.ix + 128; i++) this.sample(i, j); for (const q of [j - 1, j, j + 1]) { if (q < this.iz - 128 || q >= this.iz + 128) continue; for (let i = this.ix - 127; i < this.ix + 127; i++) this.slope(i, q); this.rows.add(q & 255); } }
  col(i) { for (let j = this.iz - 128; j < this.iz + 128; j++) this.sample(i, j); for (const q of [i - 1, i, i + 1]) for (let j = this.iz - 127; j < this.iz + 127; j++) this.slope(q, j); this.all = true; }
  /* returns false while still catching up */
  follow(x, z, budget = 3) {
    const ix = Math.round(x / HT), iz = Math.round(z / HT);
    if (this.ix === null || Math.abs(ix - this.ix) > 100 || Math.abs(iz - this.iz) > 100) {
      this.ix = ix; this.iz = iz;
      for (let j = iz - 128; j < iz + 128; j++) for (let i = ix - 128; i < ix + 128; i++) this.sample(i, j);
      for (let j = iz - 127; j < iz + 127; j++) for (let i = ix - 127; i < ix + 127; i++) this.slope(i, j);
      this.all = true; return true;
    }
    while (budget > 0 && (this.iz !== iz || Math.abs(this.ix - ix) > 3)) {
      if (this.iz !== iz) { const s = Math.sign(iz - this.iz); this.iz += s; this.row(s > 0 ? this.iz + 127 : this.iz - 128); }
      else { const s = Math.sign(ix - this.ix); this.ix += s; this.col(s > 0 ? this.ix + 127 : this.ix - 128); }
      budget--;
    }
    return this.iz === iz;
  }
  upload() {
    if (!this.all && !this.rows.size) return;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    if (this.all) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, HN, HN, gl.RGBA, gl.FLOAT, this.d);
    else for (const r of this.rows) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, r, HN, 1, gl.RGBA, gl.FLOAT, this.d, r * HN * 4);
    this.all = false; this.rows.clear();
  }
}

/* ---- 52-props.js ---- */
/* ---------- the haberdashery: everything the quilt is dressed with ---------- */
const Props = {
  pom() { const b = new MB(); b.mat({ a: '#9a7148', fab: FAB.WOOD, sheen: 0.2 }); b.lathe([[0.17, -0.4], [0.14, 2.4]], 7); b.mat({ a: '#cfcfcf', fab: FAB.ROPE, tint: 1, sheen: 1 }); b.at(0, 3.25, 0, () => b.pompom(1.55, 900, { w: 0.095 })); return b.build(); },
  bush() { const b = new MB(); b.mat({ a: '#cfcfcf', fab: FAB.ROPE, tint: 1, sheen: 1 }); b.at(0, 0.5, 0, () => b.pompom(0.8, 300, { w: 0.085, seg: 7, rings: 5 })); return b.build(); },
  fir() { const b = new MB(); b.mat({ a: '#8a6440', fab: FAB.WOOD }); b.lathe([[0.2, -0.4], [0.18, 1.1]], 6); [[1.75, 0.8, 0.55, 2.7], [1.38, 2.0, 0.4, 3.8], [1.0, 3.15, 0.04, 5.2]].forEach(([r0, y0, r1, y1], k) => { b.mat({ a: ['#bdbdbd', '#d0d0d0', '#e2e2e2'][k], tint: 1, sheen: 0.8 }); b.pinked(r0, y0, r1, y1, 11, { spin: k * 0.3 }); }); return b.build(); },
  /* a snow-topped one for the heights */
  firsnow() { const b = new MB(); b.mat({ a: '#8a6440', fab: FAB.WOOD }); b.lathe([[0.2, -0.4], [0.18, 1.1]], 6); [[1.75, 0.8, 0.55, 2.7], [1.38, 2.0, 0.4, 3.8], [1.0, 3.15, 0.04, 5.2]].forEach(([r0, y0, r1, y1], k) => { b.mat({ a: ['#bdbdbd', '#d0d0d0', '#e2e2e2'][k], tint: 1, sheen: 0.8 }); b.pinked(r0, y0, r1, y1, 11, { spin: k * 0.3 }); b.mat({ a: '#fbf9f4', fab: FAB.FLUFF, sheen: 1 }); b.pinked(lerp(r1, r0, 0.56), lerp(y1, y0, 0.52), Math.max(0.02, r1 * 0.98), y1 + 0.09, 8, { spin: k * 0.5 }); }); return b.build(); },
  button() { const b = new MB(); b.mat({ a: '#f2f2f2', fab: FAB.SMOOTH, gloss: 0.7, sheen: 0, tint: 1 }); b.button(1, 0.17, { thread: '#fbf4e4', seg: 20 }); return b.build(); },
  pin() { const b = new MB(); b.pin(4.4, 0.42, '#f0f0f0', { tint: 1 }); return b.build(); },
  pinlit() { const b = new MB(); b.pin(4.6, 0.46, '#ffffff', { tint: 1, glow: 1 }); return b.build(); },
  /* a French knot */
  knot() { const b = new MB(); b.mat({ a: '#e8e8e8', fab: FAB.THREAD, tint: 1, sheen: 1 }); b.at(0, 0.08, 0, () => b.lathe([[0.24, -0.06], [0.3, 0.08], [0.24, 0.22], [0.1, 0.25], [0.05, 0.18]], 8)); return b.build(); },
  cottage() { return house('#f4ead4', '#d9543c', '#f5e8cd', PRINT.GINGHAM, '#2f8f88'); },
  cottage2() { return house('#f0c9b4', '#33507a', '#f5e8cd', PRINT.DOTS, '#d9a441'); },
  chalet() { return house('#c8553f', '#fbf9f4', '#e7eef4', 0, '#33507a', { snow: true }); },
  sheep() { const b = new MB(); b.mat({ a: '#f7f1e4', fab: FAB.FLUFF, sheen: 1 }); b.push(m4.trans(0, 0.72, 0)); b.push(m4.scale(0.72, 0.68, 1)); b.pompom(0.78, 260, { w: 0.12, seg: 7, rings: 5 }); b.pop(); b.pop(); b.mat({ a: '#33302f' }); b.at(0, 0.86, 0.82, () => b.box(0.34, 0.38, 0.42, 0.14)); for (const s of [-1, 1]) { b.at(s * 0.25, 0.98, 0.76, () => b.box(0.2, 0.1, 0.14, 0.04)); for (const z of [-0.36, 0.36]) b.lathe([[0.07, 0], [0.06, 0.45]].map(([r, y]) => [r, y]), 5, {}); } for (const s of [-0.24, 0.24]) for (const z of [-0.36, 0.36]) b.at(s, 0, z, () => b.lathe([[0.075, -0.1], [0.07, 0.45]], 5)); return b.build(); },
  /* a hot-air balloon pieced from scraps */
  balloon() {
    const b = new MB(), C = ['#d9452b', '#f5e8cd', '#2f8f88', '#f4b73a', '#d8608c', '#f5e8cd', '#33507a', '#f4b73a', '#d9452b', '#f5e8cd', '#8bb04a', '#f4b73a'].map(hex), n = 12;
    const prof = []; for (let k = 0; k <= 10; k++) { const t = k / 10, a = lerp(-1.18, 1.57, t); prof.push([4.4 * Math.cos(a) * (t < 0.35 ? lerp(0.74, 1, t / 0.35) : 1), 4.7 * Math.sin(a) + 9.6]); }
    for (let g = 0; g < n; g++) { b.mat({ a: C[g], b: g % 3 ? '#fbf4e4' : '#2b3a57', print: [PRINT.DOTS, 0, PRINT.GINGHAM, 0][g % 4], fab: FAB.COTTON, uv: 1, sheen: 0.8 }); b.lathe(prof, 4, { from: (g / n) * TAU, to: ((g + 1) / n) * TAU, rfn: (th) => 1 + 0.045 * Math.sin(((th / TAU) * n % 1) * Math.PI) }); }
    b.mat({ a: '#fbf4e4', fab: FAB.THREAD }); for (let g = 0; g < n; g++) { const th = (g / n) * TAU, pts = prof.slice(1, 10).map(([r, y]) => [Math.cos(th) * (r + 0.02), y, Math.sin(th) * (r + 0.02)]); b.running(pts, pts.map((p) => v3.norm([p[0], (p[1] - 9.6) * 0.9, p[2]])), { gap: 0.8, len: 0.55, w: 0.09, h: 0.06 }); }
    b.mat({ a: '#c79a5c', fab: FAB.BURLAP, uv: 1.6 }); b.at(0, 2.4, 0, () => b.box(1.5, 1.2, 1.5, 0.2, { puff: 0.05 })); b.mat({ a: '#d9452b', fab: FAB.THREAD }); b.at(0, 3.0, 0, () => b.box(1.7, 0.18, 1.7, 0.08));
    b.mat({ a: '#7a5638', fab: FAB.ROPE }); for (const x of [-0.7, 0.7]) for (const z of [-0.7, 0.7]) b.tube([[x, 3, z], [x * 1.35, 5.2, z * 1.35]], 0.05, 4);
    return b.build();
  },
  windmill() {
    const b = new MB(); b.mat({ a: '#f3e4c4', b: '#c0532f', print: PRINT.TICKING, fab: FAB.COTTON, uv: 1.2 }); b.lathe([[1.75, -0.4], [1.5, 2.4], [1.12, 6.4]], 16);
    b.mat({ a: '#7d4a2a' }); b.lathe([[[1.5, 6.3], [1.35, 6.7], [0.85, 7.5], [0.3, 7.95], [0, 8.0]]], 16); b.mat({ a: INK.cream, fab: FAB.THREAD }); for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU; b.stitch([Math.cos(a) * 1.42, 6.42, Math.sin(a) * 1.42], [Math.cos(a) * 1.28, 6.85, Math.sin(a) * 1.28], [Math.cos(a), 0.4, Math.sin(a)], 0.06, 0.05); }
    b.mat({ a: '#7d4a2a', fab: FAB.WOOD }); b.at(0, 0.75, -1.66, () => b.box(0.95, 1.6, 0.25, 0.1)); for (const [y, r] of [[3.1, 1.42], [4.8, 1.26]]) windowPatch(b, 0, y, -r - 0.02, 0.55, 0.6, 'z');
    b.push(m4.trans(0, 6.6, -1.2)); b.push(m4.rotX(-Math.PI / 2)); b.mat({ a: '#7d4a2a', fab: FAB.WOOD }); b.cyl(0.13, 0, 0.6, 8); b.pop(); b.pop(); return b.build();
  },
  sails() {
    const b = new MB(); b.push(m4.trans(0, 6.6, -1.75)); b.push(m4.rotX(-Math.PI / 2)); b.mat({ a: INK.gold, fab: FAB.SMOOTH, gloss: 0.6 }); b.button(0.42, 0.16, { thread: INK.cream, seg: 14 }); b.pop();
    const C = ['#d9543c', '#f5e8cd', '#2f8f88', '#f5e8cd']; for (let k = 0; k < 4; k++) { b.push(m4.rotZ((k / 4) * TAU + 0.35)); b.mat({ a: '#d3a669', fab: FAB.WOOD }); b.at(0, 2.1, 0, () => b.box(0.2, 4.2, 0.1, 0.045)); b.mat({ a: C[k], b: '#33507a', print: k % 2 ? PRINT.DOTS : 0, fab: FAB.COTTON, uv: 1.8 }); b.at(0.55, 2.55, 0.02, () => b.box(1.0, 3.1, 0.07, 0.03)); b.mat({ a: INK.cream, fab: FAB.THREAD }); b.running([[0.13, 1.1, -0.05], [0.13, 4.0, -0.05]], [0, 0, -1], { gap: 0.4, len: 0.26, w: 0.05 }); b.pop(); } b.pop(); return b.build();
  },
  /* round bales are rolls of golden thread */
  bale() { const b = new MB(); b.push(m4.trans(-0.95, 0.98, 0)); b.push(m4.rotZ(-Math.PI / 2)); b.mat({ a: '#e3b54e', fab: FAB.THREAD, sheen: 1, tint: 0 }); b.lathe([[[0, 0], [0.9, 0.0]], [[0.94, 0], [1.03, 0.25], [1.05, 0.95], [1.03, 1.65], [0.94, 1.9]], [[0.9, 1.9], [0, 1.9]]], 16); b.pop(); b.pop(); return b.build(); },
  /* the tomato every sewing box has: a field of them passes for pumpkins */
  tomato() {
    const b = new MB(), run = [], kn = LOD > 1 ? 5 : LOD ? 6 : 10; for (let k = 0; k <= kn; k++) { const a = -Math.PI / 2 + (Math.PI * k) / kn; run.push([Math.cos(a) * 1.3 + 0.02, Math.sin(a) * 0.92 + 0.8 - 0.16 * Math.exp(-((Math.cos(a) / 0.4) ** 2)) * Math.sign(Math.sin(a))]); }
    b.mat({ a: '#e2572f', fab: FAB.COTTON, sheen: 0.8, tint: 1 }); b.lathe(run, LOD > 1 ? 11 : LOD ? 16 : 32, { rfn: (th, t) => 1 - 0.10 * Math.pow(Math.abs(Math.cos(th * 4)), 9) * Math.sin(t * Math.PI) }); b.mat({ a: '#7a9a4a' });
    for (let k = 0; k < 6; k++) { b.push(m4.mul(m4.rotY((k / 6) * TAU), m4.trans(0, 1.62, 0))); b.push(m4.mul(m4.rotX(Math.PI / 2 + 0.24), m4.ident())); b.cutout([[-0.14, 0.05], [0.14, 0.05], [0.17, 0.42], [0, 0.95], [-0.17, 0.42]], 0.07); b.pop(); b.pop(); }
    [['#f6f1e6', 0.5, 0.4], ['#3f8fbf', -0.5, 0.2], ['#f2c93f', 0.1, -0.55]].forEach(([c, x, z]) => { b.push(m4.mul(m4.trans(x, 1.35, z), m4.mul(m4.rotZ(-x * 0.7), m4.rotX(z * 0.7)))); b.pin(1.15, 0.2, c, { w: 0.04, seg: 7, rings: 5 }); b.pop(); });
    return b.build();
  },
  /* mesas are piles of folded linen */
  mesa() { return foldedPile(3, 9, 11, 8); }, mesa2() { return foldedPile(9, 6, 8, 7.5); }, mesa3() { return foldedPile(21, 13, 7.6, 6.6); },
  cactus() {
    const b = new MB(), lob = (n) => (th) => 1 - 0.13 * Math.pow(Math.abs(Math.cos(th * n / 2)), 6); b.mat({ a: '#5f9a63', fab: FAB.FELT, sheen: 1, tint: 1 });
    b.lathe([[0.72, -0.3], [0.8, 1], [0.82, 2.8], [0.74, 4.1], [0.5, 4.75], [0.2, 5.0], [0.02, 5.02]], LOD > 1 ? 11 : LOD ? 16 : 28, { rfn: lob(8) });
    const arm = (s, y, h, r) => { const pts = [[s * 0.55, y, 0], [s * 1.15, y + 0.02, 0], [s * 1.55, y + 0.3, 0], [s * 1.68, y + 0.8, 0], [s * 1.7, y + h, 0], [s * 1.7, y + h + 0.22, 0], [s * 1.7, y + h + 0.3, 0]]; b.tube(pts, (f) => r * (f > 0.98 ? 0.12 : f > 0.86 ? 0.72 : 1), 10); }; arm(1, 1.9, 1.7, 0.4); arm(-1, 2.6, 1.3, 0.36);
    b.mat({ a: '#fbf4e4', fab: FAB.THREAD }); for (let k = 0; k < 8; k++) { const a = ((k + 0.5) / 8) * TAU, c = Math.cos(a), s = Math.sin(a); for (let y = 0.5; y < 4.1; y += 0.62) { const p = [c * 0.81, y, s * 0.81]; b.stitch([p[0] - s * 0.1, y - 0.1, p[2] + c * 0.1], [p[0] + s * 0.1, y + 0.1, p[2] - c * 0.1], [c, 0, s], 0.035, 0.03); b.stitch([p[0] + s * 0.1, y - 0.1, p[2] - c * 0.1], [p[0] - s * 0.1, y + 0.1, p[2] + c * 0.1], [c, 0, s], 0.035, 0.03); } }
    b.mat({ a: '#e8568a', fab: FAB.ROPE, sheen: 1 }); b.at(0, 5.05, 0, () => b.pompom(0.34, 40, { w: 0.1, seg: 6, rings: 4 })); b.at(1.7, 3.95, 0, () => b.pompom(0.24, 26, { w: 0.09, seg: 6, rings: 4 }));
    for (const [y, a, c] of [[3.2, 0.6, '#f2c93f'], [2.4, 2.4, '#f6f1e6'], [3.7, 4.4, '#3f8fbf'], [1.6, 5.4, '#e4533a']]) { b.push(m4.mul(m4.trans(Math.cos(a) * 0.7, y, Math.sin(a) * 0.7), m4.mul(m4.rotY(-a), m4.rotZ(-1.15)))); b.pin(0.85, 0.15, c, { w: 0.03, seg: 7, rings: 5 }); b.pop(); }
    return b.build();
  },
  /* safety pin, standing with its point in the cloth */
  safetypin() {
    const b = new MB(); b.mat({ a: '#e9edf3', fab: FAB.METAL, gloss: 0.95, sheen: 0 }); b.tube([[-0.75, 7.0, 0], [-0.78, 4, 0], [-0.62, 1.0, 0], [-0.5, 0.35, 0]], 0.13, 7); b.tube([[0.75, 6.6, 0], [0.8, 4, 0], [0.62, 1.0, 0], [0.5, 0.35, 0]], (f) => 0.13, 7);
    b.tube(arcPts(0, 0.35, 0.5, 0.5, Math.PI * 1.02, TAU * 1.0 + Math.PI * 0.98, 24).map(([x, y], k) => [x, y, (k / 24 - 0.5) * 0.3]), 0.13, 7); b.mat({ a: '#dfe5ee', fab: FAB.METAL, gloss: 0.95 }); b.at(0, 7.1, 0, () => b.box(2.0, 1.35, 0.42, 0.2, { puff: 0.12 })); return b.build();
  },
  /* tumbleweed: a snarl of thread */
  snarl() { const b = new MB(), r = makeRng(33, 4); b.mat({ a: '#c98f55', fab: FAB.ROPE, sheen: 1 }); for (let k = 0; k < 9; k++) { const m = m4.mul(m4.rotX(r() * 6), m4.rotY(r() * 6)), R = 0.75 + r() * 0.3, w = r.range(0.1, 0.3), f = r.int(2, 4); b.push(m); b.tube(Array.from({ length: 22 }, (_, q) => { const a = (q / 22) * TAU; return [Math.cos(a) * R * (1 + 0.12 * Math.sin(a * f)), Math.sin(a) * R * (1 + 0.1 * Math.cos(a * f + 1)), w * Math.sin(a * f + k)]; }), 0.055, 4, { closed: true }); b.pop(); } return b.build(); },
  /* the town after dark */
  tower() { return spoolTower([['#d8608c', 1.75, 3.6], ['#f4b73a', 1.5, 3.2], ['#2fa39b', 1.2, 2.8]]); },
  tower2() { return spoolTower([['#5b8fd0', 2.0, 4.6], ['#e4533a', 1.55, 3.4]]); },
  tower3() { return spoolTower([['#8f6fd0', 1.6, 3.0], ['#2f8f88', 1.45, 3.0], ['#f08a4b', 1.3, 2.8], ['#f5e8cd', 1.05, 2.4]]); },
  stack() { const b = new MB(), r = makeRng(14, 6), C = ['#e4533a', '#f3b63f', '#2f9c95', '#f5e8cd', '#d8608c', '#5b8fd0', '#8bb04a', '#f08a4b', '#7a5bb0']; let y = 0; for (let k = 0; k < 13; k++) { const R = lerp(1.9, 0.9, k / 12) * r.range(0.86, 1.1), t = r.range(0.42, 0.7); b.mat({ a: r.pick(C), fab: FAB.SMOOTH, gloss: 0.75, sheen: 0 }); b.at(r.range(-0.1, 0.1), y, r.range(-0.1, 0.1), () => { b.push(m4.rotY(r() * 3)); b.button(R, t, { seg: 18, thread: k === 12 ? '#f5e8cd' : null }); b.pop(); if (k % 2 === 1 && k < 12) for (let q = 0; q < 5; q++) { const a = (q / 5) * TAU + k; b.push(m4.rotY(-a)); b.mat({ a: '#ffd98a', glow: 1 }); b.at(R * 0.985, t * 0.52, 0, () => b.pane(0.3, t * 0.42)); b.pop(); } }); y += t * 0.93; } b.at(0, y, 0, () => b.pin(1.8, 0.24, '#ffe7b0', { w: 0.05, glow: 1 })); return b.build(); },
  thimble() {
    const b = new MB(); b.mat({ a: '#e2e6ee', b: '#79829a', print: PRINT.DOTS, fab: FAB.METAL, gloss: 0.9, sheen: 0, uv: 0.9 }); b.lathe([[[2.1, -0.3], [2.18, 0], [2.24, 0.2], [2.1, 0.42]], [[2.1, 0.42], [1.98, 1.8], [1.82, 3.0], [1.45, 3.8], [0.8, 4.2], [0, 4.3]]], 28);
    for (let q = 0; q < 7; q++) { const a = (q / 7) * TAU + 0.3; b.push(m4.rotY(-a)); b.mat({ a: '#ffd98a', glow: 1 }); b.at(2.02, 1.35, 0, () => { b.push(m4.rotZ(0.09)); b.pane(0.52, 0.95); b.pop(); }); b.pop(); } b.mat({ a: '#7d4a2a' }); return b.build();
  },
  /* machine bobbin: pressed steel and one bright thread */
  bobbin() { const b = new MB(), thr = '#e9e9e9'; b.mat({ a: '#dfe3ea', fab: FAB.METAL, gloss: 0.95, sheen: 0 }); for (const y of [0, 2.3]) { b.lathe([[[0, y], [2.0, y]], [[2.0, y], [2.06, y + 0.07], [2.0, y + 0.14]], [[2.0, y + 0.14], [0.5, y + 0.14]]], 26); } b.mat({ a: thr, fab: FAB.THREAD, tint: 1, sheen: 1, gloss: 0.2 }); b.lathe([[1.62, 0.12], [1.72, 0.7], [1.74, 1.6], [1.64, 2.32]], 24); b.mat({ a: '#2a2a33', fab: FAB.SMOOTH }); for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; b.at(Math.cos(a) * 1.18, 2.45, Math.sin(a) * 1.18, () => b.lathe([[0.27, 0], [0, 0.003]], 10)); } b.at(0, 2.45, 0, () => b.lathe([[0.42, 0], [0, 0.003]], 12)); return b.build(); },
  /* gilt embroidery scissors, planted like a tower */
  scissors() {
    const b = new MB(), G = { a: '#e8bb55', fab: FAB.METAL, gloss: 0.95, sheen: 0 }; for (const s of [-1, 1]) { b.push(m4.mul(m4.trans(0, 7.6, s * 0.16), m4.rotZ(s * 0.15))); b.mat({ ...G, a: '#e3e8f0' }); b.cutout([[-0.42, 0.6], [-0.5, -1.2], [-0.12, -8.2], [0.06, -8.2], [0.52, -1.2], [0.46, 0.6]], 0.24); b.mat(G); b.tube([[0, 0.4, 0], [s * 0.22, 2.2, 0], [s * 0.7, 4.3, 0], [s * 1.0, 5.4, 0]], (f) => 0.34 - 0.08 * f, 8); b.tube(arcPts(s * 1.75, 7.0, 1.35, 1.8, 0, TAU * (23 / 24), 23).map(([x, y]) => [x, y, 0]), 0.27, 8, { closed: true }); b.pop(); }
    b.push(m4.trans(0, 7.6, -0.32)); b.push(m4.rotX(-Math.PI / 2)); b.mat({ ...G, a: '#f4d58a' }); b.dome(0.34, 0.2, 14, 4); b.pop(); b.pop(); return b.build();
  },
  coil() { const b = new MB(); b.mat({ a: '#f3cf45', b: '#2b2b2b', print: PRINT.TAPE, fab: FAB.COTTON, sheen: 0.4 }); for (let k = 0; k < 4; k++) { const R = 2.0 - k * 0.32, base = b.n, n = 26; for (let q = 0; q <= n; q++) { const a = (q / n) * TAU, r = R - 0.32 * (q / n); for (const [y, v] of [[0, 0], [1.9, 1]]) b.vert([Math.cos(a) * r, y, Math.sin(a) * r], [Math.cos(a), 0, Math.sin(a)], v, a * R * 0.25); } for (let q = 0; q < n; q++) { const A = base + q * 2; b.tri(A, A + 1, A + 2); b.tri(A + 1, A + 3, A + 2); } } return b.build(); },
  /* the denim sea */
  boat() {
    const b = new MB(); b.mat({ a: '#f5e8cd', tint: 1 }); const hull = (t) => { const w = Math.sin(Math.PI * Math.pow(t, 0.8)) * 0.95 + 0.05; return w; }, rows = 9, base = b.n;
    for (let r = 0; r <= rows; r++) { const t = r / rows, z = lerp(-1.9, 2.3, t), w = hull(t), up = 0.25 * (t - 0.4) ** 2 * 4; for (let c = 0; c <= 8; c++) { const a = lerp(-1, 1, c / 8), x = w * Math.sin(a * 1.57), y = up + 0.75 - 0.95 * Math.cos(a * 1.57) * Math.min(1, w * 1.3); b.vert([x, y, z], v3.norm([Math.sin(a * 1.57), -Math.cos(a * 1.57) * 0.8, 0]), z, a); } } b.grid(rows + 1, 9, base, false);
    b.mat({ a: '#b98a57', fab: FAB.WOOD }); const d0 = b.n; for (let r = 0; r <= rows; r++) { const t = r / rows, z = lerp(-1.9, 2.3, t), w = hull(t) * 0.94, up = 0.25 * (t - 0.4) ** 2 * 4; b.vert([-w, up + 0.62, z], [0, 1, 0], z, -w); b.vert([w, up + 0.62, z], [0, 1, 0], z, w); } for (let r = 0; r < rows; r++) { const A = d0 + r * 2; b.tri(A, A + 2, A + 1); b.tri(A + 1, A + 2, A + 3); }
    b.at(0, 0.6, 0.2, () => b.pin(4.6, 0.2, '#e4533a', { w: 0.055, seg: 8, rings: 5 })); b.mat({ a: '#fbf6ea', b: '#d9452b', print: PRINT.TICKING, fab: FAB.COTTON, uv: 1.3 }); b.push(m4.rotY(-Math.PI / 2)); b.at(0, 0, 0, () => { b.cutout([[0.05, 1.5], [0.05, 4.9], [-1.95, 1.35]], 0.07); b.mat({ a: '#f4d58a', fab: FAB.COTTON }); b.cutout([[0.35, 4.4], [0.35, 1.5], [1.95, 1.2]].reverse(), 0.07); }); b.pop(); return b.build();
  },
  lighthouse() {
    const b = new MB(); let y = 0; [['#f6f1e6', 1.9, 3.0], ['#d9452b', 1.65, 2.8], ['#f6f1e6', 1.4, 2.6], ['#d9452b', 1.2, 2.2]].forEach(([c, r, h]) => { b.at(0, y, 0, () => b.spool(r, h, c, { seg: 18, full: 0.9 })); y += h - 0.02; });
    b.mat({ a: '#fff0c0', fab: FAB.SMOOTH, glow: 1, gloss: 0.7 }); b.at(0, y, 0, () => b.cyl(0.62, 0, 1.0, 12)); b.mat({ a: '#d9452b' }); b.at(0, y + 0.95, 0, () => b.pinked(1.02, 0, 0.05, 1.0, 10)); b.mat({ a: '#d8a94c', fab: FAB.METAL, gloss: 0.9 }); b.at(0, y + 1.95, 0, () => b.sphere(0.2, 8, 6)); return b.build();
  },
  whale() {
    const b = new MB(), rows = 18, seg = 16, base = b.n, sp = (t) => [0, 0.9 * Math.sin(t * 1.9) - 0.4 * t, lerp(4.2, -4.6, t)], rad = (t) => 1.75 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(t, 0.004, 0.996), 0.62)), 0.75) * (1 - 0.35 * t) + 0.05;
    b.mat({ a: '#8fb9dc', fab: FAB.FELT, sheen: 1 }); b.colFn = (p) => (p[1] < -0.5 ? hex('#f3efe4') : null);
    for (let r = 0; r <= rows; r++) { const t = r / rows, c = sp(t), R0 = rad(t); for (let s = 0; s <= seg; s++) { const a = (s / seg) * TAU, n = [Math.cos(a), Math.sin(a) * 0.86, (rad(t + 0.02) - rad(t - 0.02)) * 1.2]; const p = [c[0] + Math.cos(a) * R0, c[1] + Math.sin(a) * R0 * 0.86, c[2]]; b.s.a = Math.sin(a) < -0.35 && t < 0.66 ? hex('#f3efe4') : hex('#8fb9dc'); b.colFn = null; b.vert(p, v3.norm(n), a * 1.4, c[2]); } } b.grid(rows + 1, seg + 1, base, false);
    b.mat({ a: '#8fb9dc' }); b.push(m4.trans(0, 1.02, -4.5)); b.push(m4.rotX(-Math.PI / 2 + 0.55)); b.cutout([[0.0, -0.3], [0.32, 0.1], [1.5, 1.0], [1.75, 1.75], [0.9, 1.5], [0, 0.95], [-0.9, 1.5], [-1.75, 1.75], [-1.5, 1.0], [-0.32, 0.1]], 0.26); b.pop(); b.pop();
    for (const s of [-1, 1]) { b.push(m4.mul(m4.trans(s * 1.35, -0.55, 1.6), m4.mul(m4.rotZ(-s * 0.55), m4.rotX(-Math.PI / 2 + 0.2)))); b.cutout(s > 0 ? [[0, -0.5], [1.5, -1.0], [1.75, -0.55], [0.6, 0.45], [0, 0.5]] : [[0, 0.5], [-0.6, 0.45], [-1.75, -0.55], [-1.5, -1.0], [0, -0.5]], 0.2); b.pop(); b.push(m4.mul(m4.trans(s * 1.42, 0.42, 2.7), m4.rotZ(-s * Math.PI / 2))); b.mat({ a: '#1d2330', fab: FAB.SMOOTH, gloss: 0.8 }); b.button(0.26, 0.1, { seg: 12, holes: 2, thread: '#f5e8cd' }); b.pop(); b.mat({ a: '#8fb9dc' }); }
    b.mat({ a: '#c8402c', fab: FAB.THREAD }); for (const s of [-1, 1]) b.running(Array.from({ length: 9 }, (_, k) => { const t = 0.05 + k * 0.03, c = sp(t), a = -0.32; return [c[0] + s * Math.cos(a) * rad(t) * 1.01, c[1] + Math.sin(a) * rad(t), c[2]]; }), [s, 0, 0.2], { gap: 0.34, len: 0.24, w: 0.05 });
    return b.build();
  },
  spout() { const b = new MB(); b.mat({ a: '#eaf3fb', fab: FAB.THREAD, sheen: 1 }); for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU, c = Math.cos(a), s = Math.sin(a), h = 1.6 + (k % 3) * 0.3; b.tube([[0, 0, 0], [c * 0.1, h * 0.7, s * 0.1], [c * 0.42, h, s * 0.42], [c * 0.85, h * 0.82, s * 0.85], [c * 1.05, h * 0.5, s * 1.05]], (f) => 0.06 * (1 - f * 0.5), 4); } return b.build(); },
  gull() { const b = new MB(); b.mat({ a: '#fbf8f0', sheen: 0.8, glow: 0.7 }); b.push(m4.scale(0.5, 0.45, 1)); b.sphere(0.55, 8, 6); b.pop(); b.mat({ a: '#f0a03c' }); b.at(0, 0.02, 0.6, () => b.box(0.1, 0.08, 0.22, 0.03)); return b.build(); },
  wing() { const b = new MB(); b.mat({ a: '#fbf8f0', sheen: 0.8, glow: 0.7 }); b.push(m4.rotX(-Math.PI / 2)); b.cutout([[0, 0.28], [0, -0.3], [0.7, -0.34], [1.5, -0.02], [0.75, 0.2]], 0.06); b.pop(); return b.build(); },
  buoy() { const b = new MB(); b.mat({ a: '#e4533a', fab: FAB.SMOOTH, gloss: 0.8, tint: 1 }); b.at(0, 0.3, 0, () => b.sphere(0.62, 14, 9)); b.at(0, 0.7, 0, () => b.pin(1.4, 0.16, '#f5e8cd', { w: 0.04 })); return b.build(); },
  /* the heights */
  yarn() {
    const b = new MB(), r = makeRng(41, 2); b.mat({ a: '#a8a8a8', fab: FAB.THREAD, tint: 1, uv: 0.5 }); b.at(0, 2.7, 0, () => { b.sphere(2.75, 16, 10); b.mat({ a: '#e6e6e6', fab: FAB.ROPE, tint: 1, sheen: 1, uv: 0.7 }); for (let g = 0; g < 5; g++) { const m = m4.mul(m4.rotX(r() * 6), m4.rotZ(r() * 6)); b.push(m); for (let q = -2; q <= 2; q++) { const h = q * 0.42, R = Math.sqrt(2.86 ** 2 - h * h); b.tube(Array.from({ length: 26 }, (_, k) => { const a = (k / 26) * TAU; return [Math.cos(a) * R, h, Math.sin(a) * R]; }), 0.2, 5, { closed: true }); } b.pop(); } });
    for (const s of [-1, 1]) { b.push(m4.mul(m4.trans(-s * 1.0, 1.6, s * 0.3), m4.rotZ(-s * 0.62))); b.mat({ a: '#d3a669', fab: FAB.WOOD, sheen: 0.3, gloss: 0.15 }); b.lathe([[0.17, 0], [0.17, 8.4]], 8); b.mat({ a: '#c8553f', fab: FAB.SMOOTH, gloss: 0.6 }); b.at(0, 8.4, 0, () => b.sphere(0.4, 10, 7)); b.pop(); } return b.build();
  },
  doily() { const b = new MB(); b.mat({ a: '#ffffff', print: PRINT.LACE, fab: FAB.THREAD, sheen: 0.8 }); const n = 28, base = b.n; b.vert([0, 0.05, 0], [0, 1, 0], 0.5, 0.5); for (let k = 0; k <= n; k++) { const a = (k / n) * TAU; b.vert([Math.cos(a), 0.05, Math.sin(a)], [0, 1, 0], Math.cos(a) * 0.5 + 0.5, Math.sin(a) * 0.5 + 0.5); } for (let k = 1; k <= n; k++) b.tri(base, base + k + 1, base + k); return b.build(); },
  ice() { const b = new MB(); b.mat({ a: '#a9d3ea', fab: FAB.SMOOTH, gloss: 0.9, sheen: 0 }); b.lathe([[0.97, 0.01], [0, 0.02]], 28); return b.build(); },
  snowman() {
    const b = new MB(); b.mat({ a: '#fbf9f4', fab: FAB.FLUFF, sheen: 1 }); b.at(0, 1.25, 0, () => b.pompom(1.5, 620, { w: 0.16 })); b.at(0, 3.25, 0, () => b.pompom(1.1, 420, { w: 0.14 })); b.at(0, 4.75, 0, () => b.pompom(0.8, 300, { w: 0.12 }));
    b.mat({ a: '#1d2330', fab: FAB.SMOOTH, gloss: 0.8 }); for (const [x, y, z, r] of [[-0.28, 4.95, -0.78, 0.13], [0.28, 4.95, -0.78, 0.13], [0, 3.6, -1.16, 0.17], [0, 3.0, -1.18, 0.17]]) { b.push(m4.mul(m4.trans(x, y, z), m4.rotX(-Math.PI / 2))); b.button(r, 0.09, { seg: 10 }); b.pop(); } b.mat({ a: '#f08a3c' }); b.push(m4.mul(m4.trans(0, 4.7, -0.75), m4.rotX(-Math.PI / 2))); b.lathe([[0.15, 0], [0.02, 0.85]], 7); b.pop();
    b.mat({ a: '#d9452b', fab: FAB.KNIT, sheen: 0.8 }); b.tube(arcPts(0, 0, 0.92, 0.92, 0, TAU * (17 / 18), 17).map(([x, z]) => [x, 4.05 + 0.05 * Math.sin(x * 4), z]), 0.23, 8, { closed: true }); b.tube([[0.5, 4.0, -0.8], [0.7, 3.4, -1.1], [0.75, 2.7, -1.25]], 0.2, 6, { flat: 0.5 }); b.mat({ a: '#33507a', fab: FAB.KNIT }); b.lathe([[[0.74, 5.2], [0.78, 5.35], [0.74, 5.5]], [[0.7, 5.5], [0.6, 6.0], [0.3, 6.35], [0, 6.45]]], 16); b.mat({ a: '#f5e8cd', fab: FAB.ROPE }); b.at(0, 6.6, 0, () => b.pompom(0.3, 50, { w: 0.09, seg: 6, rings: 4 })); return b.build();
  },
  /* the line's furniture */
  pole() { const b = new MB(); b.pin(6.6, 0.4, '#f0f0f0', { tint: 1, w: 0.085 }); b.mat({ a: '#c99a63', fab: FAB.WOOD }); b.at(0, 5.7, 0, () => b.box(1.7, 0.16, 0.18, 0.05)); return b.build(); },
  wire() { const b = new MB(); b.mat({ a: '#3a3f4d', fab: FAB.ROPE, sheen: 0.6 }); for (const x of [-0.7, 0.7]) b.tube(Array.from({ length: 9 }, (_, k) => { const t = k / 8; return [x, -4 * t * (1 - t), t]; }), 0.034, 4); return b.build(); },
  pier() { const b = new MB(); b.spool(1.75, 4, '#f0f0f0', { seg: 18, full: 0.82, tint: 1 }); return b.build(); },
  /* embroidery hoop: the frontier between two countries */
  hoop() {
    const b = new MB(), R0 = 17.5, seg = 72, ring = (r, w, d, col) => { b.mat({ a: col, fab: FAB.WOOD, sheen: 0.25, gloss: 0.15, uv: 0.7 }); const P = [[r - w, -d], [r - w, d], [r + w, d], [r + w, -d]], base = b.n; [[0, 1, -1, 0], [1, 2, 0, 1], [2, 3, 1, 0], [3, 0, 0, -1]].forEach(([p, q, nr, nz]) => { const B = b.n; for (let s = 0; s <= seg; s++) { const a = (s / seg) * TAU, c = Math.cos(a), S = Math.sin(a); for (const k of [p, q]) b.vert([c * P[k][0], S * P[k][0], P[k][1]], [c * nr, S * nr, nz], a * r, P[k][1] + P[k][0]); } for (let s = 0; s < seg; s++) { const A = B + s * 2; b.tri(A, A + 1, A + 2); b.tri(A + 1, A + 3, A + 2); } }); };
    ring(R0, 0.42, 0.75, '#dcae72'); ring(R0 + 0.95, 0.42, 0.75, '#cf9d60');
    b.mat({ a: '#e0b65a', fab: FAB.METAL, gloss: 0.92, sheen: 0 }); for (const s of [-1, 1]) b.at(s * 0.85, R0 + 1.75, 0, () => b.box(0.7, 1.7, 1.35, 0.2)); b.push(m4.mul(m4.trans(-2.7, R0 + 1.9, 0), m4.rotZ(-Math.PI / 2))); b.cyl(0.24, 0, 4.4, 10); b.lathe([[[0, 4.4], [0.62, 4.4]], [[0.62, 4.4], [0.68, 4.6], [0.68, 5.3], [0.62, 5.5]], [[0.62, 5.5], [0, 5.5]]], 14); b.pop();
    return b.build();
  },
  /* station board: a woven label on two pins */
  board() { const b = new MB(), w = 13, h = 3.0, y = 5.6; for (const s of [-1, 1]) b.at(s * 5.6, 0, 0.18, () => b.pin(7.9, 0.45, '#d9452b', { w: 0.11 })); b.mat({ a: '#f7efdc', fab: FAB.THREAD, sheen: 0.8 }); b.at(0, y, 0, () => b.box(w, h, 0.14, 0.06)); b.mat({ a: INK.red, fab: FAB.THREAD, sheen: 0.9 }); b.running([[-w / 2 + 0.25, y - h / 2 + 0.25, -0.08], [w / 2 - 0.25, y - h / 2 + 0.25, -0.08], [w / 2 - 0.25, y + h / 2 - 0.25, -0.08], [-w / 2 + 0.25, y + h / 2 - 0.25, -0.08], [-w / 2 + 0.25, y - h / 2 + 0.25, -0.08]], [0, 0, -1], { gap: 0.55, len: 0.36, w: 0.06, h: 0.05 }); return b.build(); },
};

function house(wall, roof, trim, print, door, o = {}) {
  const b = new MB(), W = 3.4, H = 2.3, D = 3.0, g = 1.55; b.mat({ a: wall, tint: 0, sheen: 0.7 }); b.at(0, H / 2 - 0.15, 0, () => b.box(W, H + 0.3, D, 0.18, { puff: 0.07 }));
  for (const s of [-1, 1]) b.at(0, 0, s * (D / 2 - 0.12), () => b.cutout([[-W / 2 + 0.1, H - 0.1], [W / 2 - 0.1, H - 0.1], [0, H + g]], 0.24));
  const sl = Math.hypot(W / 2 + 0.35, g + 0.32), an = Math.atan2(g + 0.32, W / 2 + 0.35);
  for (const s of [-1, 1]) { b.push(m4.mul(m4.trans(s * (W / 4 + 0.13), H + g / 2 + 0.06, 0), m4.rotZ(-s * an))); b.mat({ a: roof, b: trim, print, fab: o.snow ? FAB.FLUFF : FAB.COTTON, uv: 1.7, sheen: 0.8 }); b.box(sl, o.snow ? 0.34 : 0.2, D + 0.7, 0.09, { puffFace: { t: 0.07 }, puff: 0.001, mid: 3 }); b.mat({ a: trim, fab: FAB.THREAD }); b.blanket([[s * sl / 2, 0.06, -D / 2 - 0.3], [s * sl / 2, 0.06, D / 2 + 0.3]], [s * 0.4, 1, 0], [-s, 0.05, 0], { gap: 0.42, leg: 0.26, w: 0.05, h: 0.04 }); b.pop(); }
  b.mat({ a: door }); b.at(-0.75, 0.68, -D / 2 - 0.06, () => b.box(0.78, 1.4, 0.12, 0.05)); windowPatch(b, 0.72, 1.25, -D / 2 - 0.07, 0.78, 0.78, 'z', { frame: door }); windowPatch(b, 0, H + 0.55, -D / 2 - 0.02, 0.5, 0.5, 'z', { frame: door, bar: false });
  for (const s of [-1, 1]) for (const z of [-0.7, 0.7]) windowPatch(b, s * (W / 2 + 0.06), 1.25, z, 0.7, 0.78, 'x', { frame: door });
  b.at(0.9, H + g * 0.55, 0.6, () => b.spool(0.3, 1.15, o.snow ? '#33507a' : '#d9a441', { seg: 10, full: 0.8 })); return b.build();
}
function foldedPile(seed, n, w, d) {
  const b = new MB(), r = makeRng(seed, 8), C = ['#c9794f', '#e6c79a', '#b25a3c', '#efe0c4', '#d99a62', '#8f4a36', '#dcb98a', '#4f9f97', '#c98a5c', '#f0e4cc']; let y = -0.6;
  for (let k = 0; k < n; k++) {
    const f = 1 - 0.34 * Math.pow(k / n, 1.6), ww = w * f * r.range(0.9, 1.04), dd = d * f * r.range(0.9, 1.04), h = r.range(1.05, 1.65), c = C[k === 0 ? 0 : r.int(0, 9)], pr = r.chance(0.3) ? r.pick([PRINT.TICKING, PRINT.CHEVRON, PRINT.DOTS]) : 0, fold = r.int(2, 3);
    b.push(m4.mul(m4.trans(r.range(-0.5, 0.5), y, r.range(-0.4, 0.4)), m4.rotY(r.range(-0.13, 0.13))));
    for (let q = 0; q < fold; q++) { const hh = h / fold; b.mat({ a: vary(hex(c), r, 0.05), b: pr === PRINT.TICKING ? '#8f3f2c' : '#f3e6cc', print: pr, fab: r.chance(0.5) ? FAB.BURLAP : FAB.COTTON, uv: 0.8, sheen: 0.6 }); b.at(q % 2 ? 0.12 : 0, hh * (q + 0.5), 0, () => b.box(ww, hh * 1.04, dd, hh * 0.49, { puff: 0.001, puffFace: k === n - 1 && q === fold - 1 ? { t: 0.25 } : {}, mid: 2 })); }
    b.pop(); y += h * 0.985;
  }
  return b.build();
}
function spoolTower(list) {
  const b = new MB(); let y = 0; list.forEach(([c, r, h], k) => {
    b.at(0, y, 0, () => { b.spool(r, h, c, { seg: 18, full: 0.88 }); const n = Math.max(5, Math.round(r * 4)), rows = h > 3 ? 2 : 1; for (let q = 0; q < n; q++) for (let w = 0; w < rows; w++) { if (hash2(q, w + k * 7, 81) < 0.25) continue; const a = ((q + w * 0.5) / n) * TAU; b.push(m4.rotY(-a)); b.mat({ a: hash2(q, w, 82) < 0.8 ? '#ffd98a' : '#ffb06a', glow: 1 }); b.at(r * 0.885, h * (rows > 1 ? 0.36 + w * 0.28 : 0.5), 0, () => b.pane(0.36, 0.52)); b.pop(); } }); y += h - 0.02;
  });
  b.mat({ a: '#d9452b' }); const top = list[list.length - 1][1]; b.at(0, y, 0, () => b.pinked(top * 1.05, 0, 0.05, top * 1.5, 10)); b.at(0, y + top * 1.45, 0, () => b.pin(1.0, 0.2, '#ffe7b0', { w: 0.05, glow: 1 })); return b.build();
}

/* ---- 55-train.js ---- */
/* ---------- the train ---------- */
const RAIL_X = 0.78, RAIL_R = 0.125, BED_Y = 0.05, RAIL_TOP = BED_Y + RAIL_R * 1.75;
const INK = { red: '#d9452b', dred: '#b23320', navy: '#2b3a57', cream: '#f5e8cd', gold: '#dba543', brass: '#d8a94c', steel: '#cfd5de', mustard: '#e0a233', teal: '#2f8f88', wood: '#d3a669' };

/* a lit window: a patch of yellow felt, sewn on */
function windowPatch(b, x, y, z, w, h, side, o = {}) {
  b.mat({ a: '#ffd98a', fab: FAB.FELT, glow: 1, sheen: 0.4 });
  const t = 0.07;
  if (side === 'x') { b.at(x, y, z, () => b.box(t, h, w, 0.03, { lo: true })); } else b.at(x, y, z, () => b.box(w, h, t, 0.03, { lo: true }));
  b.mat({ a: o.frame || INK.cream, fab: FAB.THREAD, sheen: 0.8 });
  const s = side === 'x' ? Math.sign(x) : Math.sign(z), e = 0.045, P = side === 'x' ? (u, v) => [x + s * e, y + v, z + u] : (u, v) => [x + u, y + v, z + s * e];
  const N = side === 'x' ? [s, 0, 0] : [0, 0, s];
  b.running([P(-w / 2, -h / 2), P(w / 2, -h / 2), P(w / 2, h / 2), P(-w / 2, h / 2), P(-w / 2, -h / 2)], N, { gap: 0.2, len: 0.15, w: 0.032, h: 0.03 });
  if (o.bar !== false) { b.stitch(P(0, -h / 2 + 0.05), P(0, h / 2 - 0.05), N, 0.03, 0.025); }
}
const curveRoof = (k, hw) => (p, d) => { const f = p[0] / hw; p[1] -= k * f * f; d[0] += (2 * k * f) / hw * d[1]; const l = Math.hypot(d[0], d[1], d[2]); d[0] /= l; d[1] /= l; d[2] /= l; };

/* blanket stitch round the eaves */
function eaves(b, hw, hl, y, drop, col) {
  b.mat({ a: col, fab: FAB.THREAD, sheen: 0.8 });
  for (const s of [-1, 1]) {
    const nx = v3.norm([s * 0.55, 1, 0]);
    b.blanket([[s * hw, y - drop, -hl], [s * hw, y - drop, hl]], nx, [-s * 0.94, 0.30, 0], { gap: 0.36, leg: 0.24, w: 0.042, h: 0.035 });
    const pts = []; for (let k = 0; k <= 6; k++) { const f = -1 + k / 3; pts.push([f * hw * 0.96, y - drop * f * f + 0.005, s * hl]); }
    b.blanket(pts, [0, 0.95, s * 0.35], [0, 0, -s], { gap: 0.36, leg: 0.24, w: 0.042, h: 0.035 });
  }
}
function underframe(b, len, col = '#33302e') {
  b.mat({ a: col, fab: FAB.FELT, ao: 0.7 }); b.at(0, 0.74, 0, () => b.box(1.75, 0.34, len - 0.1, 0.09));
  b.mat({ a: '#4a4038', fab: FAB.FELT, ao: 0.6 });
  for (const s of [-1, 1]) for (const z of [-1, 1]) b.at(s * 0.86, 0.52, z * (len * 0.5 - 0.95), () => b.box(0.22, 0.36, 0.5, 0.08));
}
/* hook and eye */
function coupling(b, z) {
  b.mat({ a: INK.steel, fab: FAB.METAL, gloss: 0.85, sheen: 0 });
  const ring = arcPts(0, 0, 0.15, 0.2, 0, TAU * (15 / 16), 15).map(([x, y]) => [x, 0.72, z + y]);
  b.tube(ring, 0.032, 5, { closed: true });
  b.tube([[0, 0.72, z + 0.2], [0, 0.72, z + 0.42]], 0.035, 5);
}
const wheelsOf = (len) => [-1, 1].map((s) => s * (len * 0.5 - 0.95));

function buildLoco() {
  const b = new MB(), X = (z) => m4.mul(m4.trans(0, 0, z), m4.rotX(Math.PI / 2));
  /* frame and footplate */
  b.mat({ a: INK.navy }); b.at(0, 0.98, 0.1, () => b.box(2.12, 0.3, 5.5, 0.11, { puff: 0.02 }));
  b.mat({ a: '#2a2725', ao: 0.6 }); b.at(0, 0.66, 0.1, () => b.box(1.2, 0.5, 4.8, 0.1));
  b.mat({ a: INK.cream, fab: FAB.THREAD, sheen: 0.8 });
  for (const s of [-1, 1]) b.running([[s * 1.065, 0.98, -2.5], [s * 1.065, 0.98, 2.7]], [s, 0, 0], { gap: 0.34, len: 0.23 });
  /* buffer beam, press-stud buffers, brass comb for a cow-catcher */
  b.mat({ a: INK.red }); b.at(0, 0.84, 2.92, () => b.box(2.25, 0.5, 0.24, 0.09));
  b.mat({ a: INK.steel, fab: FAB.METAL, gloss: 0.9, sheen: 0 });
  for (const s of [-1, 1]) { b.push(m4.trans(s * 0.74, 0.86, 0)); b.push(X(3.02)); b.lathe([[0.16, 0], [0.13, 0.05], [0.13, 0.18], [0.24, 0.2], [0.24, 0.25], [0.12, 0.3], [0, 0.3]], 12); b.pop(); b.pop(); }
  b.mat({ a: INK.brass, fab: FAB.METAL, gloss: 0.85, sheen: 0 });
  for (let k = -4; k <= 4; k++) b.tube([[k * 0.2, 0.62, 2.98], [k * 0.225, 0.3, 3.2], [k * 0.24, 0.12, 3.42 - Math.abs(k) * 0.05]], (f) => 0.05 - 0.02 * f, 5);
  /* boiler: a roll of felt tied with ribbon */
  b.push(m4.trans(0, 2.02, 0)); b.push(X(-0.75));
  b.mat({ a: INK.red, uv: 1 }); b.lathe([[0.84, 0], [0.885, 0.3], [0.9, 1.3], [0.885, 2.3], [0.86, 2.6]], 26);
  b.mat({ a: INK.navy }); b.lathe([[[0.86, 2.5], [0.945, 2.56], [0.96, 2.72], [0.96, 3.2], [0.93, 3.36], [0.82, 3.46], [0.5, 3.5], [0, 3.52]]], 26);
  b.mat({ a: INK.gold, fab: FAB.THREAD, sheen: 1, gloss: 0.4 });
  for (const y of [0.32, 1.12, 1.92, 2.52]) b.lathe([[0.88, y - 0.1], [0.935, y - 0.07], [0.94, y], [0.935, y + 0.07], [0.88, y + 0.1]], 26);
  /* smokebox door: one good button */
  b.mat({ a: INK.cream, fab: FAB.SMOOTH, gloss: 0.5 }); b.at(0, 3.46, 0, () => b.button(0.66, 0.16, { thread: INK.red }));
  b.pop(); b.pop();
  b.mat({ a: INK.cream, fab: FAB.THREAD, sheen: 0.8 });
  for (const s of [-1, 1]) { const a = 0.62, n = [s * Math.sin(a), Math.cos(a), 0]; b.running([[n[0] * 0.905, 2.02 + n[1] * 0.905, -0.7], [n[0] * 0.905, 2.02 + n[1] * 0.905, 1.75]], n, { gap: 0.32, len: 0.21 }); }
  /* safety-pin handrails */
  b.mat({ a: '#e2c069', fab: FAB.METAL, gloss: 0.95, sheen: 0 });
  for (const s of [-1, 1]) {
    const x = s * 1.03; b.tube([[x, 2.32, -0.55], [x, 2.34, 1.0], [x, 2.36, 2.1]], 0.035, 6); b.tube([[x, 2.12, -0.55], [x, 2.13, 1.0], [x, 2.2, 2.06]], 0.035, 6);
    b.tube(arcPts(-0.62, 2.22, 0.13, 0.13, 0.5, TAU - 0.5, 12).map(([z, y]) => [x, y, z]), 0.036, 6);
    b.at(x, 2.29, 2.14, () => b.box(0.13, 0.32, 0.34, 0.06));
    b.mat({ a: '#e2c069', fab: FAB.METAL, gloss: 0.95, sheen: 0 });
  }
  /* chimney is a cotton reel, dome is a thimble, bell is a bell */
  b.at(0, 2.86, 2.05, () => b.spool(0.47, 1.12, INK.navy, { seg: 18, full: 0.8 }));
  b.mat({ a: '#1a1513', fab: FAB.FELT, sheen: 0, ao: 0.3 }); b.at(0, 3.985, 2.05, () => b.lathe([[0.3, 0], [0, -0.02]], 12));
  b.mat({ a: '#dfe3ea', b: '#8b93a3', print: PRINT.DOTS, fab: FAB.METAL, gloss: 0.9, sheen: 0, uv: 2.4 });
  b.at(0, 2.84, 0.75, () => b.lathe([[[0.42, 0], [0.45, 0.05], [0.42, 0.11]], [[0.42, 0.11], [0.385, 0.45], [0.34, 0.68], [0.24, 0.83], [0.1, 0.9], [0, 0.91]]], 20));
  b.mat({ a: INK.gold, fab: FAB.METAL, gloss: 0.9, sheen: 0 }); b.at(0, 3.13, -0.18, () => b.sphere(0.2, 12, 8)); b.at(0, 2.9, -0.18, () => b.cyl(0.05, 0, 0.12, 6));
  /* headlamp */
  b.mat({ a: INK.brass, fab: FAB.METAL, gloss: 0.9, sheen: 0 }); b.push(m4.trans(0, 3.08, 0)); b.push(X(2.55)); b.lathe([[[0, 0], [0.2, 0]], [[0.2, 0], [0.24, 0.1], [0.24, 0.3]]], 12); b.mat({ a: '#fff3cf', fab: FAB.SMOOTH, glow: 1, gloss: 0.6 }); b.at(0, 0.24, 0, () => b.sphere(0.2, 10, 6)); b.pop(); b.pop();
  /* cylinders */
  b.mat({ a: INK.dred }); for (const s of [-1, 1]) { b.push(m4.trans(s * 0.98, 0.74, 0)); b.push(X(1.55)); b.lathe([[[0, 0], [0.2, 0], [0.29, 0.06]], [[0.29, 0.06], [0.31, 0.5], [0.29, 0.94]], [[0.29, 0.94], [0.2, 1.0], [0, 1.0]]], 14); b.pop(); b.pop(); }
  /* cab */
  b.mat({ a: INK.red }); b.at(0, 2.06, -1.62, () => b.box(2.2, 1.85, 1.72, 0.14, { puff: 0.05 }));
  for (const s of [-1, 1]) windowPatch(b, s * 1.14, 2.36, -1.62, 0.92, 0.78, 'x', { bar: false });
  for (const s of [-1, 1]) windowPatch(b, s * 0.52, 2.42, -2.5, 0.62, 0.62, 'z', { bar: false });
  b.mat({ a: INK.cream, fab: FAB.THREAD, sheen: 0.8 });
  for (const s of [-1, 1]) for (const z of [-2.44, -0.8]) b.running([[s * 1.06, 1.25, z], [s * 1.06, 2.85, z]], v3.norm([s, 0, z < -1.6 ? -1 : 1]), { gap: 0.28, len: 0.2 });
  b.mat({ a: INK.navy, b: INK.cream, print: PRINT.DOTS, uv: 2.1, fab: FAB.COTTON }); b.at(0, 3.14, -1.66, () => b.box(2.62, 0.2, 2.3, 0.09, { mid: 6, bend: curveRoof(0.2, 1.31) }));
  eaves(b, 1.29, 1.13, 3.245, 0.2, INK.cream);
  /* bunker of black beads */
  b.mat({ a: INK.navy }); b.at(0, 1.56, -2.86, () => b.box(2.06, 0.95, 0.86, 0.1));
  const r = makeRng(5, 1); b.mat({ a: '#23242a', fab: FAB.SMOOTH, gloss: 0.9, sheen: 0 });
  for (let k = 0; k < 34; k++) b.at(r.range(-0.82, 0.82), 2.04 + r() * 0.14, r.range(-3.16, -2.6), () => b.sphere(0.13 + r() * 0.05, 7, 5));
  coupling(b, -3.52);
  return b.build();
}

function buildCoach() {
  const b = new MB(), L2 = 2.25; underframe(b, 4.5);
  b.mat({ a: INK.cream }); b.at(0, 1.78, 0, () => b.box(2.16, 1.78, 4.4, 0.16, { puff: 0.05 }));
  b.mat({ a: INK.teal }); b.at(0, 1.2, 0, () => b.box(2.25, 0.6, 4.46, 0.14, { puff: 0.02 }));
  b.mat({ a: INK.gold, fab: FAB.THREAD, sheen: 1, gloss: 0.3 }); b.at(0, 1.55, 0, () => b.box(2.27, 0.1, 4.48, 0.04));
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) windowPatch(b, s * 1.12, 2.08, -1.56 + k * 1.04, 0.66, 0.66, 'x', { frame: INK.red });
  for (const s of [-1, 1]) windowPatch(b, 0, 2.08, s * 2.22, 0.7, 0.72, 'z', { frame: INK.red });
  b.mat({ a: INK.red, fab: FAB.THREAD, sheen: 0.8 }); for (const s of [-1, 1]) b.running([[s * 1.14, 1.06, -2.1], [s * 1.14, 1.06, 2.1]], [s, 0, 0], { gap: 0.3, len: 0.2 });
  b.mat({ a: INK.cream, b: INK.red, print: PRINT.GINGHAM, uv: 2.0, fab: FAB.COTTON }); b.at(0, 2.8, 0, () => b.box(2.56, 0.24, 4.86, 0.11, { mid: 8, puffFace: { t: 0.05 }, bend: curveRoof(0.26, 1.28) }));
  eaves(b, 1.25, 2.4, 2.925, 0.26, INK.navy);
  for (const [z, c] of [[-1.35, INK.navy], [0, INK.mustard], [1.35, INK.navy]]) { b.mat({ a: c, fab: FAB.SMOOTH, gloss: 0.55, sheen: 0 }); b.at(0, 2.95, z, () => b.button(0.36, 0.13, { thread: INK.cream })); }
  coupling(b, -2.62); return b.build();
}

/* a jeans pocket on wheels, full of buttons */
function buildButtonWagon() {
  const b = new MB(), H = 1.1, y = 0.98 + H / 2, W = 2.2, D = 3.5; underframe(b, 3.6);
  b.mat({ a: '#41628f', fab: FAB.DENIM });
  for (const s of [-1, 1]) { b.at(s * (W / 2 - 0.09), y, 0, () => b.box(0.19, H, D, 0.08, { puff: 0.03 })); b.at(0, y, s * (D / 2 - 0.09), () => b.box(W - 0.2, H, 0.19, 0.08, { puff: 0.03 })); }
  b.mat({ a: '#7f9cc0', fab: FAB.DENIM }); for (const s of [-1, 1]) { b.at(s * (W / 2 - 0.09), y + H / 2, 0, () => b.box(0.27, 0.14, D + 0.1, 0.06)); b.at(0, y + H / 2, s * (D / 2 - 0.09), () => b.box(W - 0.1, 0.14, 0.27, 0.06)); }
  b.mat({ a: '#e58f32', fab: FAB.THREAD, sheen: 0.8 });
  for (const s of [-1, 1]) {
    const x = s * (W / 2 + 0.035), z = s * (D / 2 + 0.035), yb = y - H / 2 + 0.14, yt = y + H / 2 - 0.2, o = { gap: 0.2, len: 0.14, w: 0.03, h: 0.03 };
    for (const dy of [0, -0.12]) { b.running([[x, yt + dy, -1.6], [x, yt + dy, 1.6]], [s, 0, 0], o); b.running([[-0.95, yt + dy, z], [0.95, yt + dy, z]], [0, 0, s], o); }
    b.running([[x, yt, -1.6], [x, yb, -1.6], [x, yb, 1.6], [x, yt, 1.6]], [s, 0, 0], o);
    /* the arcs every back pocket has */
    for (const q of [0, 0.13]) b.running(arcPts(-0.5, yb + 0.44 - q, 0.5, 0.3, Math.PI, TAU, 8).concat(arcPts(0.5, yb + 0.44 - q, 0.5, 0.3, Math.PI, TAU, 8).slice(1)).map(([u, v]) => [u * 0.9, v, z]), [0, 0, s], o);
  }
  b.mat({ a: '#c9824f', fab: FAB.METAL, gloss: 0.9, sheen: 0 });
  for (const s of [-1, 1]) for (const e of [-1, 1]) { b.push(m4.trans(s * (W / 2 + 0.01), y + 0.36, e * 1.6)); b.push(m4.rotZ(-s * Math.PI / 2)); b.dome(0.085, 0.06, 10, 3); b.pop(); b.pop(); }
  /* the load */
  const r = makeRng(8, 2), C = ['#e4533a', '#f3b63f', '#2f9c95', '#f5e8cd', '#d8608c', '#5b8fd0', '#8bb04a', '#f08a4b', '#f7f3ea', '#7a5bb0'];
  b.mat({ a: '#6b5140', ao: 0.4 }); b.at(0, y + 0.1, 0, () => b.box(W - 0.35, 0.5, D - 0.35, 0.2, { puff: 0.001, puffFace: { t: 0.35 }, mid: 5 }));
  for (let k = 0; k < 62; k++) {
    const x = r.range(-0.86, 0.86), z = r.range(-1.45, 1.45), top = y + 0.38 + 0.42 * (1 - (x / 1.05) ** 2) * (1 - (z / 1.7) ** 2) + r() * 0.08;
    b.mat({ a: r.pick(C), fab: FAB.SMOOTH, gloss: 0.75, sheen: 0 });
    b.push(m4.mul(m4.trans(x, top, z), m4.mul(m4.rotX(r.range(-0.6, 0.6)), m4.mul(m4.rotZ(r.range(-0.6, 0.6)), m4.rotY(r() * 6)))));
    b.button(r.range(0.2, 0.36), 0.1, { small: true, seg: 11, holes: r.chance(0.7) ? 4 : 2 }); b.pop();
  }
  coupling(b, -2.17); return b.build();
}

function buildSpoolWagon() {
  const b = new MB(); underframe(b, 3.9);
  /* lolly-stick deck */
  b.mat({ a: '#e2bd84', fab: FAB.WOOD, sheen: 0.2 });
  for (let k = -2; k <= 2; k++) b.at(k * 0.44, 0.98, 0, () => b.box(0.41, 0.12, 3.9, 0.05));
  for (const z of [-1.86, 1.86]) b.at(0, 1.12, z, () => b.box(2.2, 0.2, 0.16, 0.06));
  const C = [['#2fa39b', '#16605c'], ['#e0527f', '#8f2450'], ['#f4b73a', '#a86e14']];
  C.forEach(([c, t], k) => {
    const z = -1.18 + k * 1.18; b.push(m4.mul(m4.trans(-0.98, 1.66, z), m4.mul(m4.rotZ(-Math.PI / 2), m4.rotY(k * 1.1)))); b.spool(0.62, 1.96, c, { top: t, seg: 20, full: 0.93 }); b.pop();
    b.mat({ a: c, fab: FAB.THREAD, sheen: 0.9 }); /* a loose end */
    b.tube([[0.3 - k * 0.3, 2.22, z + 0.1], [0.36 - k * 0.3, 2.16, z + 0.42], [0.5 - k * 0.3, 1.7, z + 0.6], [0.42 - k * 0.3, 1.2, z + 0.52], [0.62 - k * 0.3, 1.06, z + 0.4]], 0.028, 4);
  });
  coupling(b, -2.32); return b.build();
}

/* the guard's van: knitted, with a patchwork roof and the maker's label on the back */
function buildVan() {
  const b = new MB(); underframe(b, 4.2);
  b.mat({ a: '#7a5638', fab: FAB.WOOD, sheen: 0.2 }); b.at(0, 0.98, 0, () => b.box(2.2, 0.14, 4.3, 0.05));
  b.mat({ a: INK.mustard, fab: FAB.KNIT, sheen: 0.8, uv: 1.15 }); b.at(0, 1.86, 0.32, () => b.box(2.1, 1.66, 3.5, 0.2, { puff: 0.05 }));
  for (const s of [-1, 1]) for (const z of [-0.65, 0.35, 1.35]) windowPatch(b, s * 1.1, 2.06, z, 0.62, 0.62, 'x', { frame: INK.cream });
  windowPatch(b, 0.0, 2.33, -1.5, 0.92, 0.42, 'z', { frame: INK.cream });
  /* woven label */
  const lw = 1.5, lh = 0.72, ly = 1.62, lz = -1.545, q = (u, v) => [u, v];
  b.mat({ a: '#f7efdc', b: '#c2331f', print: PRINT.LABEL, fab: FAB.THREAD, sheen: 0.9, gloss: 0.12 });
  { const B = b.n, n = [0, 0, -1]; b.vert([-lw / 2, ly - lh / 2, lz], n, ...q(0, 0.5)); b.vert([lw / 2, ly - lh / 2, lz], n, ...q(1, 0.5)); b.vert([-lw / 2, ly + lh / 2, lz], n, ...q(0, 0)); b.vert([lw / 2, ly + lh / 2, lz], n, ...q(1, 0)); b.tri(B, B + 2, B + 1); b.tri(B + 1, B + 2, B + 3); }
  b.mat({ a: INK.red, fab: FAB.THREAD, sheen: 0.8 }); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) b.stitch([s * (lw / 2 - 0.05), ly - 0.27 + k * 0.18, lz - 0.01], [s * (lw / 2 + 0.09), ly - 0.27 + k * 0.18, lz + 0.02], [0, 0, -1], 0.03, 0.03);
  /* patchwork roof */
  const C = [[INK.red, INK.cream, PRINT.DOTS], [INK.teal, INK.cream, 0], [INK.cream, '#7fa565', PRINT.DITSY], [INK.navy, INK.cream, PRINT.STARS], ['#e9a35c', INK.cream, 0], [INK.cream, INK.red, PRINT.GINGHAM], ['#8bb04a', INK.cream, PRINT.DOTS], ['#d8608c', INK.cream, 0], [INK.navy, INK.mustard, 0], [INK.teal, INK.cream, PRINT.CHEVRON], [INK.cream, INK.navy, PRINT.TICKING], [INK.red, INK.cream, 0]];
  const ro = curveRoof(0.27, 1.3); b.mat({ a: INK.navy }); b.at(0, 2.76, 0.05, () => b.box(2.52, 0.14, 4.6, 0.06, { mid: 6, bend: ro }));
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    const [a, c, p] = C[(i * 4 + j * 5) % 12], cx = (i - 1) * 0.84, cz = 0.05 + (j - 1.5) * 1.14;
    b.mat({ a, b: c, print: p, uv: p === PRINT.CHEVRON ? 2.2 : 2.6, fab: FAB.COTTON });
    b.at(cx, 2.86, cz, () => b.box(0.83, 0.16, 1.13, 0.075, { mid: 4, puffFace: { t: 0.06 }, bend: (pt, d) => { pt[0] += cx; ro(pt, d); pt[0] -= cx; } }));
  }
  eaves(b, 1.27, 2.3, 2.945, 0.27, INK.cream);
  /* back porch: matchstick rail, two red beads for tail lamps */
  b.mat({ a: INK.wood, fab: FAB.WOOD, sheen: 0.2 });
  for (const x of [-0.98, 0.98]) b.tube([[x, 1.02, -2.06], [x, 2.66, -2.06]], 0.055, 6);
  b.tube([[-0.98, 1.36, -2.06], [0.98, 1.36, -2.06]], 0.04, 6);
  b.mat({ a: '#ff4a36', fab: FAB.SMOOTH, gloss: 0.8, glow: 0.8, sheen: 0 }); for (const x of [-0.92, 0.92]) b.at(x, 1.18, -2.2, () => b.sphere(0.15, 12, 8));
  /* stovepipe */
  b.at(0.62, 2.8, 1.2, () => b.spool(0.2, 0.62, INK.red, { seg: 12, full: 0.8 }));
  return b.build();
}

/* button wheel, facing +x */
function buildWheel(r, col, thread) { const b = new MB(); b.push(m4.rotZ(-Math.PI / 2)); b.mat({ a: col, fab: FAB.SMOOTH, gloss: 0.55, sheen: 0.1 }); b.button(r, 0.2, { thread, seg: 24 }); b.mat({ a: '#4a4038', fab: FAB.FELT, ao: 0.6 }); b.lathe([[0, 0], [r * 0.86, 0]], 20); b.pop(); return b.build(); }
function buildRod() { const b = new MB(); b.mat({ a: '#e2c069', fab: FAB.METAL, gloss: 0.95, sheen: 0 }); b.tube([[0, 0, -1.7], [0, 0, 1.7]], 0.06, 6); for (const z of [-1.6, 0, 1.6]) b.at(0, 0, z, () => b.sphere(0.12, 8, 6)); return b.build(); }

/* two needles, sewing the line */
function buildNeedle() {
  const b = new MB(); b.push(m4.rotX(Math.PI / 2)); b.push(m4.scale(1.3, 1, 1.3)); /* point along +z */
  b.mat({ a: '#eef1f6', fab: FAB.METAL, gloss: 1, sheen: 0 });
  b.lathe([[0, 4.6], [0.05, 4.2], [0.12, 3.2], [0.165, 1.6], [0.175, -1.2], [0.18, -2.6]].reverse(), 12);
  /* the eye */
  const eye = arcPts(0, -3.35, 0.17, 0.78, 0, TAU * (19 / 20), 19).map(([x, y]) => [x, y, 0]); b.tube(eye, 0.082, 8, { closed: true });
  b.at(0, -4.22, 0, () => b.sphere(0.13, 8, 6));
  b.pop(); b.pop(); return b.build();
}

const CARS = [
  { key: 'loco', build: buildLoco, len: 6.2, bogie: 1.7, wheels: [-1.6, 0, 1.6], wr: 0.66, wx: 0.98, glow: 1.0 },
  { key: 'coach', build: buildCoach, len: 4.86, bogie: 1.3, wheels: wheelsOf(4.5), wr: 0.45, wx: 0.88, glow: 1.25 },
  { key: 'buttons', build: buildButtonWagon, len: 3.7, bogie: 0.85, wheels: wheelsOf(3.6), wr: 0.45, wx: 0.88, glow: 0 },
  { key: 'spools', build: buildSpoolWagon, len: 3.95, bogie: 1.0, wheels: wheelsOf(3.9), wr: 0.45, wx: 0.88, glow: 0 },
  { key: 'van', build: buildVan, len: 4.6, bogie: 1.15, wheels: wheelsOf(4.2), wr: 0.45, wx: 0.88, glow: 1.1 },
];
{ let o = 0; for (const c of CARS) { c.off = o + c.len / 2; o += c.len + 0.42; } CARS.total = o - 0.42; }

const Train = {
  init() {
    LOD = R.q.low ? 1 : 0; /* thumbnails get the plain cut of everything */
    for (const c of CARS) c.proto = addProto('car:' + c.key, c.build(), { cap: 1, dynamic: true });
    this.wheel = addProto('wheel', buildWheel(0.45, '#f3e2bf', INK.red), { cap: 16, dynamic: true });
    this.driver = addProto('driver', buildWheel(0.66, '#dba543', INK.navy), { cap: 8, dynamic: true });
    this.rod = addProto('rod', buildRod(), { cap: 2, dynamic: true });
    this.needle = addProto('needle', buildNeedle(), { cap: 2, dynamic: true }); LOD = 0;
  },
  /* sit every coach on the line by its two bogies */
  place(J) {
    const L = J.line, zb = J.V.zb, V = J.V; this.wheel.inst.clear(); this.driver.inst.clear(); this.rod.inst.clear(); R.trainDecals.clear(); let g = 0;
    CARS.forEach((c, q) => {
      const s = J.s - c.off, a = L.at(s + c.bogie), b = L.at(s - c.bogie), f = v3.norm(v3.sub(a, b));
      const cur = L.heading(s + 3) - L.heading(s - 3), t = J.t, ph = s / JOINT * TAU;
      /* lean into bends, nod over each stitch */
      const roll = clamp(-cur * 0.30, -0.09, 0.09) + 0.011 * Math.sin(t * 2.3 + q * 1.7) + 0.006 * Math.sin(ph * 2 + q), bob = 0.022 * Math.pow(Math.max(0, Math.sin(ph + q)), 6) + 0.012 * Math.sin(t * 3.1 + q * 2.1);
      let x = v3.norm(v3.cross([0, 1, 0], f)), y = v3.cross(f, x); const cr = Math.cos(roll), sr = Math.sin(roll), X = v3.add(v3.mul(x, cr), v3.mul(y, sr)), Y = v3.sub(v3.mul(y, cr), v3.mul(x, sr));
      const o = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + RAIL_TOP + bob, (a[2] + b[2]) / 2 - zb];
      const M = m4.basis(X, Y, f, o); c.M = M; c.pos = o; c.proto.inst.clear();
      if (c.key === 'loco') { const k = 1 + 0.012 * Math.sin(J.s / (0.66 * TAU) * TAU * 2); c.proto.inst.push(m4.mul(M, m4.scale(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)))); } else c.proto.inst.push(M);
      const M0 = m4.basis(x, y, f, [o[0], o[1] - bob, o[2]]), spin = -(s / c.wr);
      for (const wz of c.wheels) for (const sd of [-1, 1]) { const w = m4.mul(M0, m4.trans(sd * c.wx, c.wr, wz)), r = m4.mul(w, m4.mul(m4.rotX(-spin), m4.rotY(sd > 0 ? 0 : Math.PI))); (c.wr > 0.5 ? this.driver : this.wheel).inst.push(r); }
      if (c.key === 'loco') for (const sd of [-1, 1]) { const an = -spin + (sd > 0 ? 0 : Math.PI / 2); this.rod.inst.push(m4.mul(M0, m4.trans(sd * (c.wx + 0.24), c.wr + Math.sin(an) * -0.34, Math.cos(an) * 0.34))); }
      R.trainDecals.push(o[0], o[1] - RAIL_TOP + BED_Y, o[2], 1.75, -f[1] * f[0], -f[1] * f[2], c.len * 0.62, Math.atan2(f[0], f[2]));
      if (c.glow) { V.cars[g++] = o[0]; V.cars[g++] = o[1] + 1.7; V.cars[g++] = o[2]; V.cars[g++] = c.glow; }
    });
    while (g < 24) V.cars[g++] = 0;
    const lo = CARS[0].M; V.lampP = mp(lo, [0, 3.0, 2.9]); V.lampD = v3.norm(md(lo, [0, -0.13, 1])); V.chim = mp(lo, [0, 4.0, 2.05]);
  },
};

/* ---- 57-track.js ---- */
/* ---------- the line itself: linen tape, two red threads, a satin-stitch sleeper every 1.2 ---------- */
class VW { /* writes vertices in the shared 36-byte format */
  constructor(n) { this.n = n; const b = new ArrayBuffer(n * VSTRIDE); this.f = new Float32Array(b); this.i = new Int8Array(b); this.u = new Uint8Array(b); }
  mat(a, b, o = {}) { const q = (x) => Math.round(sat(x) * 255); this.m = [q(a[0]), q(a[1]), q(a[2]), 0, q(b[0]), q(b[1]), q(b[2]), o.print || 0, o.fab ?? FAB.FELT, q(o.gloss || 0), q(o.sheen ?? 0.5), 255]; this.g = Math.round((o.glow || 0) * 127); return this; }
  set(k, x, y, z, nx, ny, nz, u, v, ao = 1) {
    const w = k * 9, b = k * VSTRIDE, f = this.f, U = this.u, m = this.m; f[w] = x; f[w + 1] = y; f[w + 2] = z; f[w + 4] = u; f[w + 5] = v;
    this.i[b + 12] = nx * 127; this.i[b + 13] = ny * 127; this.i[b + 14] = nz * 127; this.i[b + 15] = this.g;
    for (let q = 0; q < 12; q++) U[b + 24 + q] = m[q]; U[b + 35] = ao * 255;
  }
}
/* fixed-size blocks, one per rail length, written round-robin: memory never grows */
class Ring {
  constructor(nv, idx, N) {
    this.nv = nv; this.N = N; this.ni = idx.length; const all = new Uint32Array(idx.length * N);
    for (let k = 0; k < N; k++) for (let q = 0; q < idx.length; q++) all[k * idx.length + q] = idx[q] + k * nv;
    this.w = new VW(nv * N); this.mesh = new Mesh(new Uint8Array(nv * N * VSTRIDE), all, all.length); this.inst = new Instances(1, true); this.vao = this.mesh.vao(this.inst.buf); this.lo = 0; this.hi = -1; this.cull = true; this.shadow = true; this.last = 1e9;
  }
  write(k, fn) { const b = mod(k, this.N) * this.nv; fn(this.w, b, k); gl.bindBuffer(gl.ARRAY_BUFFER, this.mesh.vb); gl.bufferSubData(gl.ARRAY_BUFFER, b * VSTRIDE, this.w.u, b * VSTRIDE, this.nv * VSTRIDE); }
  draw() { /* blocks lo..min(hi,last), possibly wrapping */
    const a = this.lo, e = Math.min(this.hi, this.last); if (e < a) return; const N = this.N, s = mod(a, N), n = e - a + 1, n1 = Math.min(n, N - s); gl.bindVertexArray(this.vao);
    gl.drawElementsInstanced(gl.TRIANGLES, n1 * this.ni, gl.UNSIGNED_INT, s * this.ni * 4, 1); if (n > n1) gl.drawElementsInstanced(gl.TRIANGLES, (n - n1) * this.ni, gl.UNSIGNED_INT, 0, 1);
  }
}
const TAPE_COL = {
  [K.MEADOW]: ['#f0e6cf', '#5b86a8'], [K.CORDUROY]: ['#ecdcb8', '#7d4a2a'], [K.CANYON]: ['#f3e4c6', '#3f8f8a'], [K.VELVET]: ['#cfc6dc', '#c99a3c'], [K.SEA]: ['#e8c37c', '#4a3420'], [K.WOOL]: ['#f6f1e6', '#5f86a5'],
};
const SLEEPER_GAP = 1.2, LEAD = 31, LOOSE = 24, BEHIND = 7;

const Rails = {
  init() {
    /* tape: 9 rows of 6 */
    const grid = (rows, cols, off = 0) => { const o = []; for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) { const a = off + r * cols + c, b = a + 1, d = a + cols, e = d + 1; o.push(a, d, b, b, d, e); } return o; };
    this.bedRows = 9; this.N = 50; this.bed = new Ring(this.bedRows * 6, grid(this.bedRows, 6), this.N);
    this.prof = [0, 0.10, 0.22, 0.40, 0.8, 1.8, 3.0, 4.2, 5.2, 5.6, 5.78, 5.9, 6.0]; const nr = this.prof.length;
    this.rail = new Ring(nr * 6 * 2, [...grid(nr, 6), ...grid(nr, 6, nr * 6)], this.N);
    /* the slack thread between needles and line */
    this.nl = 64; const li = new Uint16Array([...grid(this.nl, 6), ...grid(this.nl, 6, this.nl * 6)]); this.lw = new VW(this.nl * 12); this.lw.mat(hex('#d13a26'), [1, 1, 1], { fab: FAB.ROPE, sheen: 1 });
    this.lm = new Mesh(new Uint8Array(this.nl * 12 * VSTRIDE), li, li.length); this.li = new Instances(1, true); this.li.push(IDENT);
    R.order.push({ inst: this.bed.inst, draw: () => this.bed.draw(), cull: true, shadow: false }, { inst: this.rail.inst, draw: () => this.rail.draw(), cull: true, shadow: true }, { inst: this.li, vao: this.lm.vao(this.li.buf), mesh: this.lm, cull: true, shadow: true });
    /* sleepers */
    const b = new MB(); b.mat({ a: '#8a5a3a', fab: FAB.THREAD, sheen: 0.9, gloss: 0.08, tint: 1 }); b.box(2.95, 0.21, 0.5, 0.095, { lo: true }); this.sleeper = addProto('sleeper', b.build(), { cap: 256, dynamic: true });
    this.origin = null; this.sl = new Map();
  },
  place(J) {
    const L = J.line, zb = J.V.zb, k0 = Math.floor(J.s / JOINT) - BEHIND, k1 = k0 + this.N - 1;
    if (this.origin === null || Math.abs(zb - this.origin) > 1900) { this.origin = zb; this.bed.hi = this.rail.hi = k0 - 1; this.bed.lo = this.rail.lo = k0; }
    const O = this.origin;
    while (this.bed.hi < k1) { const k = ++this.bed.hi; this.rail.hi = k; this.bed.write(k, (w, b) => this.tape(w, b, k, L, O)); this.rail.write(k, (w, b) => this.thread(w, b, k, L, O)); }
    this.bed.lo = this.rail.lo = k0;
    const T = m4.trans(0, 0, O - zb); for (const r of [this.bed, this.rail]) { r.inst.clear(); r.inst.push(T); }
    this.sew(J, L, zb, k0);
  },
  frameAt(L, s) { const z = L.Z(s), d = Track.dX(z), dy = Track.dY(z), h = Math.sqrt(1 + d * d); return { z, x: Track.X(z), y: Track.Y(z), rx: 1 / h, rz: -d / h, fx: d / h, fz: 1 / h, fy: dy / h }; },
  tape(w, b, k, L, O) {
    const n = this.bedRows, mid = this.frameAt(L, (k + 0.5) * JOINT), br = bridgeAt(mid.z) > 0.42, kind = br ? K.SEA : Atlas.kind(Atlas.index(mid.z)), [c, e] = TAPE_COL[kind];
    w.mat(hex(c), hex(e), br ? { print: PRINT.TAPE, fab: FAB.WOOD, sheen: 0.2, gloss: 0.08 } : { print: PRINT.BED, fab: FAB.COTTON, sheen: 0.5 });
    const hw = br ? 2.35 : 2.0, P = [[-hw, -0.5, -1, 0], [-hw, -0.02, -0.8, 0.6], [-hw + 0.06, BED_Y, 0, 1], [hw - 0.06, BED_Y, 0, 1], [hw, -0.02, 0.8, 0.6], [hw, -0.5, 1, 0]];
    for (let r = 0; r < n; r++) { const s = (k + r / (n - 1)) * JOINT, F = this.frameAt(L, s); P.forEach(([x, y, nx, ny], q) => w.set(b + r * 6 + q, F.x + F.rx * x, F.y + y, F.z + F.rz * x - O, F.rx * nx - F.fx * F.fy * ny, ny, F.rz * nx - F.fz * F.fy * ny, q < 2 ? 0.02 : q > 3 ? 0.98 : (x + hw) / (2 * hw), (s - this.far(k)) / 4)); }
  },
  /* patterns are measured from the last whole 9900 units (every weave and print repeats evenly in that), so they stay sharp however long the ride */
  far: (k) => 9900 * Math.floor((k * JOINT) / 9900),
  dip: (t) => { const d = Math.min(t, JOINT - t) / 0.2; return -0.26 * Math.exp(-d * d); },
  thread(w, b, k, L, O) {
    w.mat(hex('#d13a26'), [1, 1, 1], { fab: FAB.ROPE, sheen: 1, gloss: 0 }); const nr = this.prof.length;
    for (let side = 0; side < 2; side++) for (let r = 0; r < nr; r++) { const t = this.prof[r], s = k * JOINT + t, F = this.frameAt(L, s), sx = (side ? 1 : -1) * RAIL_X, y = BED_Y + RAIL_R * 0.8 + this.dip(t); this.hoop(w, b + (side * nr + r) * 6, F, sx, y, O, s - this.far(k), 0); }
  },
  hoop(w, b, F, sx, y, O, s, slope) {
    for (let q = 0; q < 6; q++) { const a = Math.PI * 1.15 - (q / 5) * Math.PI * 1.3, c = Math.cos(a), S = Math.sin(a); w.set(b + q, F.x + F.rx * (sx + c * RAIL_R), F.y + y + S * RAIL_R, F.z + F.rz * (sx + c * RAIL_R) - O, F.rx * c - F.fx * slope * S, S, F.rz * c - F.fz * slope * S, s, (q / 5) * 0.5, S < 0 ? 0.55 : 1); }
  },
  /* where the needles have got to, and the thread they trail */
  sew(J, L, zb, k0) {
    const sN = J.s + LEAD, A = 3.0, W = 17; const inst = Train.needle.inst; inst.clear();
    const kl = Math.floor((sN - 6 - LOOSE) / JOINT); this.rail.last = kl - 1; const s0 = kl * JOINT; let endMin = 1e9;
    this.tips = [];
    for (let side = 0; side < 2; side++) {
      const ph = side * 2.3, sx = (side ? 1 : -1) * RAIL_X, sc = sN + side * 1.6, br = bridgeAt(L.Z(sc));
      const yAt = (s) => { const v = A * (Math.sin((s / W) * TAU + ph) + 0.30); return lerp(v, 0.95 + 0.35 * Math.sin((s / W) * TAU + ph), br); };
      const F = this.frameAt(L, sc), dy = (yAt(sc + 0.6) - yAt(sc - 0.6)) / 1.2 * 0.92 + F.fy, f = v3.norm([F.fx, dy, F.fz]), x = v3.norm(v3.cross([0, 1, 0], f)), y = v3.cross(f, x);
      const c = [F.x + F.rx * sx, F.y + yAt(sc) + 0.2, F.z + F.rz * sx - zb]; inst.push(m4.basis(x, y, f, c));
      const eye = v3.sub(c, v3.mul(f, 3.35)), sE = sc - 3.35 * Math.hypot(f[0], f[2]); endMin = Math.min(endMin, sE);
      this.tips.push({ under: yAt(sc + 3.4) < 0, x: c[0], z: c[2] });
      const eF = this.frameAt(L, sE), pathE = [eF.x + eF.rx * sx, eF.y + yAt(sE), eF.z + eF.rz * sx - zb], off = v3.sub(eye, pathE), n = this.nl;
      for (let r = 0; r < n; r++) {
        const u = r / (n - 1), s = lerp(s0, sE, 1 - Math.pow(1 - u, 1.25)), b = sE - s, Fr = this.frameAt(L, s), w = Math.exp(-b / 5.2), t = mod(s, JOINT), base = BED_Y + RAIL_R * 0.8 + this.dip(t);
        const yy = lerp(base, yAt(s), w) + off[1] * Math.exp(-b / 1.1), sl = (lerp(base, yAt(s + 0.1), w) - lerp(base, yAt(s - 0.1), w)) / 0.2;
        const ex = Math.exp(-b / 1.1), G = { ...Fr, x: Fr.x + off[0] * ex, z: Fr.z + off[2] * ex }; this.hoop(this.lw, (side * n + r) * 6, G, sx, yy, zb, s - this.far(kl), clamp(sl, -2, 2));
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.lm.vb); gl.bufferData(gl.ARRAY_BUFFER, this.lw.u, gl.DYNAMIC_DRAW);
    /* sleepers pop up as the needles pass */
    const si = this.sleeper.inst; si.clear(); const q0 = Math.ceil((k0 * JOINT) / SLEEPER_GAP), q1 = Math.floor((sN - 1) / SLEEPER_GAP);
    for (let q = q0; q <= q1; q++) {
      let e = this.sl.get(q);
      if (!e) { const s = (q + 0.5) * SLEEPER_GAP, F = this.frameAt(L, s), kind = Atlas.kind(Atlas.index(F.z)), y = hash2(q, 5, 61); const col = scale3(lin({ [K.MEADOW]: '#8d5b3c', [K.CORDUROY]: '#6b3f28', [K.CANYON]: '#a5583a', [K.VELVET]: '#d9a441', [K.SEA]: '#7a4a2c', [K.WOOL]: '#8c6a58' }[kind]), 0.85 + 0.3 * y); e = { F, col, tw: (y - 0.5) * 0.05, z: F.z }; this.sl.set(q, e); if (this.sl.size > 420) this.sl.delete(this.sl.keys().next().value); }
      const F = e.F, age = (sN - 1 - (q + 0.5) * SLEEPER_GAP) / 7, g = age >= 1 ? 1 : age <= 0 ? 0.001 : 1 + 2.4 * Math.pow(age - 1, 3) + 1.4 * Math.pow(age - 1, 2), f = v3.norm([F.fx + e.tw, F.fy, F.fz - e.tw * F.fx]), x = v3.norm(v3.cross([0, 1, 0], f)), y = v3.cross(f, x);
      si.push(m4.basis(v3.mul(x, g), v3.mul(y, g), v3.mul(f, g), [F.x, F.y + BED_Y + 0.035, F.z - zb]), e.col, 0);
    }
  },
};

/* ---- 58-scatter.js ---- */
/* ---------- dressing the land, one 24-unit strip at a time ---------- */
const CH = 24, NEAR_BACK = 2, FAR_AHEAD = 8;
const pal = (...h) => h.map(lin);
const TINT = {
  spring: pal('#8fc46a', '#6fb06a', '#a9d07a', '#5f9f62', '#c6de8a', '#f4aebd', '#fbd0d6', '#fff3dc'),
  autumn: pal('#e8893a', '#d9602f', '#f0b545', '#b8452c', '#c9a23f', '#8f8a3f'),
  flowers: pal('#ffffff', '#f2705a', '#ffd45a', '#c99be0', '#7fb8e8', '#ff9fb4'), pins: pal('#e4533a', '#ffd23f', '#f7f3ea', '#3f8fbf', '#e8568a', '#4fae7f'),
  fir: pal('#3f7f74', '#4f8f7f', '#6fa39a', '#2f6a68', '#7fa8a8'), tomato: pal('#e2572f', '#e8742f', '#d9452b', '#f0913a'), cactus: pal('#5f9a63', '#4f8a6a', '#7aa85a', '#4f8f86'),
  yarn: pal('#d9452b', '#4f86b8', '#f0b545', '#8fb0a0', '#e88fa0'), lamp: pal('#ffd98a', '#ffc46a', '#ffe7b0'), neon: pal('#ffd98a', '#ff9fb4', '#8fd0ff', '#ffc46a', '#c9a0ff'), bobbin: pal('#e4533a', '#f3b63f', '#2fa39b', '#d8608c', '#5b8fd0', '#8f6fd0'),
  boat: pal('#f5e8cd', '#d9452b', '#ffffff', '#f4b73a', '#2f8f88'), pearl: pal('#f7efe6', '#ffe0d6', '#e2eef4'), pier: pal('#d9452b', '#f3e6cc', '#f4b73a', '#2f8f88', '#f3e6cc', '#5b8fd0'), snowy: pal('#fbf9f4', '#eef3f7'),
};
/* contact-shade radius, animation */
const SPEC = {
  pom: { ao: 1.5, anim: [1, 0.006] }, bush: { ao: 1.0 }, fir: { ao: 1.9, anim: [1, 0.004] }, firsnow: { ao: 1.9, anim: [1, 0.004] }, button: { ao: 1.25 }, pin: { ao: 0.45, anim: [1, 0.0035] }, pinlit: { ao: 0.45, anim: [1, 0.0025] }, knot: {}, cottage: { ao: 2.9 }, cottage2: { ao: 2.9 }, chalet: { ao: 2.9 },
  sheep: { ao: 0.95 }, balloon: { anim: [2, 0.045, 0] }, windmill: { ao: 2.4 }, sails: {}, bale: { ao: 1.5 }, tomato: { ao: 1.6 }, mesa: { ao: 8 }, mesa2: { ao: 6.5 }, mesa3: { ao: 6 }, cactus: { ao: 1.4 }, safetypin: { ao: 1.1 }, snarl: { ao: 0.9 }, tower: { ao: 2.5 }, tower2: { ao: 2.7 }, tower3: { ao: 2.4 }, stack: { ao: 2.5 }, thimble: { ao: 3.0 }, bobbin: { ao: 2.8 }, scissors: { ao: 2.0 }, coil: { ao: 2.7, cull: false },
  boat: { anim: [2, 0.09, 0.8], cull: false }, lighthouse: { ao: 2.6 }, buoy: { anim: [2, 0.14, 0.5] }, yarn: { ao: 3.0 }, doily: { cull: false }, ice: {}, snowman: { ao: 1.9 }, pole: { ao: 0.45 }, wire: { shadow: false, cull: false, r: 17 }, pier: { ao: 2.4 }, hoop: { cull: false }, board: { ao: 0 }, whale: {}, spout: { shadow: false }, gull: {}, wing: { cull: false },
};
/* warm pools on the cloth round anything lit: radius, strength */
const POOL = { pinlit: [6.2, 1], tower: [5.4, 0.42], tower2: [5.8, 0.42], tower3: [5.2, 0.42], thimble: [6.2, 0.5], stack: [5, 0.4] };
const FUZZY = new Set(['pom', 'bush', 'sheep', 'snowman', 'cactus']);

/* models are cut twice: once properly, and once plainly for the far half of the view */
function proto(name) {
  if (R.protos[name]) return R.protos[name];
  const o = { cap: 16, dynamic: true, ...(SPEC[name] || {}) }; if (FUZZY.has(name)) o.cull = false; const cut = name.startsWith('name') ? () => nameTape(+name.slice(4)) : Props[name];
  LOD = 0; const mesh = cut(), p = addProto(name, mesh, o); p.world = true; p.all = new Flock(); p.rad = Math.max(o.r || 0, mesh.radius); p.top = mesh.top; p.far = null;
  if (mesh.tris > 50) { LOD = R.q.low ? 2 : 1; const m2 = cut(); LOD = 0; if (m2.tris < mesh.tris * 0.8) { p.far = addProto(name + '~', m2, o); } }
  return p;
}
/* the name on a station board */
function nameTape(k) {
  const b = new MB(), w = 12.2, h = w / 6, y = 5.6; const dark = k === K.VELVET; b.mat({ a: dark ? '#2a2358' : '#f7efdc', b: dark ? '#ffd98a' : '#a01f10', print: PRINT.NAMES, fab: FAB.THREAD, sheen: 0.8, glow: dark ? 0.22 : 0.13 });
  const n = v3.norm([0, 1, -0.75]), /* leans back a little, to catch the sky */ q = [[-w / 2, y - h / 2, 0, (k + 1) / 6], [w / 2, y - h / 2, 1, (k + 1) / 6], [-w / 2, y + h / 2, 0, k / 6], [w / 2, y + h / 2, 1, k / 6]].map(([x, Y, u, v]) => b.vert([x, Y, -0.085], n, u, v)); b.tri(q[0], q[2], q[1]); b.tri(q[1], q[2], q[3]); return b.build();
}
/* everything of one kind that exists; the camera picks from it */
class Flock { constructor() { this.cap = 16; this.n = 0; this.data = new Float32Array(16 * IFLOATS); } clear() { this.n = 0; } }
Flock.prototype.room = Instances.prototype.room; Flock.prototype.push = Instances.prototype.push;

class Strip { /* one chunk of scenery */
  constructor(k) { this.k = k; this.items = []; this.occ = []; this.r = makeRng(k, 303); }
}

const Scatter = {
  strips: new Map(), dirty: true, warm: [], sailsAt: [],
  init() { this.strips.clear(); this.dirty = true; this.laid = undefined; this.ribbons = []; Ribbons.init(); this.warm = Object.keys(Props).filter((n) => !['whale', 'spout', 'gull', 'wing'].includes(n)); Actors.init(); },
  /* a point d units to the side of the line at height-of-land */
  side(z, d) { const h = Math.sqrt(1 + Track.dX(z) ** 2); return [Track.X(z) + d * h, z]; },
  free(st, x, z, r) {
    for (const s of [st, this.strips.get(st.k - 1), this.strips.get(st.k + 1)]) if (s) for (const o of s.occ) { const q = o[2] + r; if ((o[0] - x) ** 2 + (o[1] - z) ** 2 < q * q) return false; }
    for (const b of this.ribbons) if (Math.abs(z - b.zAt(x)) < b.w / 2 + r) return false;
    return true;
  },
  add(st, name, x, z, o = {}) {
    const s = o.s ?? 1, r = o.r ?? 0; if (r && !this.free(st, x, z, r)) return false;
    const y = (o.y ?? heightAt(x, z)) - (o.sink ?? 0.08) * s + (o.up || 0); let N = [0, 1, 0], nx = 0, nz = 0;
    if (o.align || (SPEC[name] && SPEC[name].ao)) { const e = 0.7, dx = (heightAt(x - e, z) - heightAt(x + e, z)) / (2 * e), dz = (heightAt(x, z - e) - heightAt(x, z + e)) / (2 * e); nx = dx; nz = dz; if (o.align) N = v3.norm([dx * o.align, 1, dz * o.align]); }
    if (o.maxSlope && Math.hypot(nx, nz) > o.maxSlope) return false;
    const a = o.yaw ?? st.r() * TAU, f0 = [Math.sin(a), 0, Math.cos(a)], X = v3.norm(v3.cross(N, f0)), F = v3.cross(X, N), sy = s * (o.sy ?? 1);
    const m = m4.basis(v3.mul(X, s), v3.mul(N, sy), v3.mul(F, s * (o.sz ?? 1)), [x, y, z - st.k * CH]);
    st.items.push([name, m, o.tint || null, st.r()]); if (r) st.occ.push([x, z, r]);
    const ao = SPEC[name] && SPEC[name].ao; if (ao && !o.noAO) st.items.push(['@', [x, y + 0.08 * s, z - st.k * CH, ao * s, nx, nz, ao * s, 0]]);
    return true;
  },
  /* sprinkle: n tries between two distances from the line, leaning towards it by p */
  many(st, name, n, d0, d1, o, each) {
    const r = st.r, c = Math.floor(n) + (r() < n % 1 ? 1 : 0); let made = 0;
    for (let q = 0; q < c * (o.tries || 2) && made < c; q++) { const z = (st.k + r()) * CH, d = lerp(d0, d1, Math.pow(r(), o.p ?? 1.4)) * (o.left ? -1 : r.sign()), [x] = this.side(z, d), s = o.s ? r.range(o.s[0], o.s[1]) * (1 + (o.grow || 0) * Math.abs(d) / 100) : 1; if (o.ok && !o.ok(x, z, d)) continue; if (this.add(st, name, x, z, { ...o, s, r: (o.r || 0) * s, tint: o.tints ? r.pick(o.tints) : null })) { made++; if (each) each(x, z, s, d); } }
  },
  /* a drift: clusters of things gathered round a few points */
  drift(st, name, groups, per, spread, d0, d1, o) {
    const r = st.r, g = Math.floor(groups) + (r() < groups % 1 ? 1 : 0);
    for (let q = 0; q < g; q++) {
      const z = (st.k + r()) * CH, d = lerp(d0, d1, Math.pow(r(), o.p ?? 1.3)) * r.sign(), [cx] = this.side(z, d), t1 = o.tints ? r.pick(o.tints) : null, t2 = o.tints ? r.pick(o.tints) : null, n = r.int(per[0], per[1]), wide = spread * (1 + (o.grow || 0) * Math.abs(d) / 100);
      for (let k = 0; k < n; k++) { const a = r() * TAU, w = Math.sqrt(r()) * wide, x = cx + Math.cos(a) * w, zz = z + Math.sin(a) * w * 0.8; if (railDist(x, zz) < (o.min ?? d0)) continue; if (o.ok && !o.ok(x, zz)) continue; const s = (o.s ? r.range(o.s[0], o.s[1]) : 1) * (1 + (o.grow || 0) * Math.abs(d) / 100); this.add(st, name, x, zz, { ...o, s, r: (o.r || 0) * s, tint: r.chance(0.75) ? t1 : t2 }); }
    }
  },
  dress(k) {
    const st = new Strip(k), r = st.r; this.strips.set(k, st);
    const zm = (k + 0.5) * CH, n = Atlas.index(zm), kind = Atlas.kind(n), a = Atlas.begin(n), b = Atlas.begin(n + 1), u = (zm - a) / (b - a), T = TINT, i = k - Math.floor(a / CH);
    const dry = (x, z) => bridgeAt(z) < 0.1 && heightAt(x, z) > SEA_Y + 2.2;
    /* frontier: hoop and name board */
    for (const m of [n, n + 1]) { const zb = Atlas.begin(m); if (m > 0 && Math.floor(zb / CH) === k) { const h = Math.atan(Track.dX(zb)), x = Track.X(zb); this.add(st, 'hoop', x, zb, { yaw: h, y: Track.Y(zb) + 7.6, sink: 0 }); for (const s of [-1, 1]) { const [bx] = this.side(zb, s * 15.8); st.occ.push([bx, zb, 4]); } } const zs = zb + 21; if (m >= 0 && Math.floor(zs / CH) === k && m > 0) { const [x] = this.side(zs, 13.5), h = Math.atan(Track.dX(zs)); const yaw = h + 0.30; st.occ.push([x, zs, 7]); this.add(st, 'board', x, zs, { yaw, y: Track.Y(zs) - 0.4, sink: 0 }); this.add(st, 'name' + Atlas.kind(m), x, zs, { yaw, y: Track.Y(zs) - 0.4, sink: 0 }); } }
    /* telegraph: pins and a slack thread */
    if (kind !== K.VELVET) for (let q = Math.ceil((k * CH) / 16); q * 16 < (k + 1) * CH; q++) { const z = q * 16, z2 = z + 16; if (bridgeAt(z) > 0.05) continue; const [x] = this.side(z, -5.6), [x2] = this.side(z2, -5.6), h = Math.atan(Track.dX(z)), y = Track.Y(z) - 0.15; this.add(st, 'pole', x, z, { yaw: h, y, sink: 0, r: 0.6, tint: T.pins[mod(q, 6)] }); if (bridgeAt(z2) <= 0.05 && Atlas.kind(Atlas.index(z2)) !== K.VELVET) { const y2 = Track.Y(z2) - 0.15, d = [x2 - x, y2 - y, z2 - z], X = v3.norm([d[2], 0, -d[0]]); st.items.push(['wire', m4.basis(X, [0, 0.95, 0], d, [x, y + 5.86, z - k * CH]), null, 0]); } }
    /* viaducts stand on cotton reels */
    for (let q = Math.ceil((k * CH) / 11); q * 11 < (k + 1) * CH; q++) { const z = q * 11; if (bridgeAt(z) < 0.35) continue; const x = Track.X(z), y0 = Math.min(heightAt(x, z), Track.Y(z) - 1) - 0.8, top = Track.Y(z) - 0.42, H = top - y0; if (H < 1.6) continue; const c = Math.max(1, Math.round(H / 4.4)), h = H / c; for (let w = 0; w < c; w++) this.add(st, 'pier', x, z, { y: y0 + w * h, sink: 0, sy: h / 4, noAO: w > 0, yaw: r() * 6, tint: T.pier[mod(q * 2 + w, 6)] }); st.occ.push([x, z, 3]); }

    if (kind === K.MEADOW) {
      const leaf = Math.floor(n / 6) % 2 ? T.autumn : T.spring;
      if (i % 4 === 1) this.hamlet(st, r, ['cottage', 'cottage2'], 12, 30);
      if (i % 3 === 2) this.drift(st, 'sheep', 1, [5, 9], 6, 9, 26, { s: [0.9, 1.15], r: 1.1, align: 0.6 });
      this.drift(st, 'pom', 3.2, [3, 6], 6.5, 9, 105, { s: [0.75, 1.3], r: 1.35, tints: leaf, grow: 0.6, p: 1.1 });
      this.many(st, 'bush', 9, 5, 60, { s: [0.7, 1.3], r: 0.9, tints: leaf });
      this.drift(st, 'knot', 4, [12, 20], 3.4, 4.2, 34, { s: [0.7, 1.25], r: 0.3, tints: T.flowers, align: 1, min: 3 });
      this.drift(st, 'pin', 1.6, [4, 8], 2.6, 6, 38, { s: [0.45, 0.8], r: 0.6, tints: T.pins, min: 4 });
      this.drift(st, 'button', 1.4, [2, 4], 4, 7, 44, { s: [0.6, 1.15], r: 1.1, tints: T.flowers, align: 1, sink: -0.03, min: 4.5 });
      if (i % 5 === 0) this.many(st, 'balloon', 1, 26, 62, { s: [1, 1.35], sink: -r.range(7, 13) });
    } else if (kind === K.CORDUROY) {
      if (i % 3 === 1) this.many(st, 'windmill', 1, 15, 34, { s: [1.15, 1.6], r: 4.5, yaw: Math.atan(Track.dX(zm)) + r.range(-0.6, 0.6) }, null);
      if (i % 5 === 3) this.hamlet(st, r, ['cottage', 'cottage2'], 14, 32);
      this.rows(st, 'bale', 1.7, 3, 4, 3.6, 7, 52, { s: [0.9, 1.15], r: 1.5, jig: 0.6 });
      this.rows(st, 'tomato', 1.0, 3, 5, 3.4, 6.5, 30, { s: [0.8, 1.15], r: 1.4, tints: T.tomato, align: 0.5, jig: 0.4 });
      this.rows(st, 'pin', 0.8, 4, 6, 1.7, 6, 30, { s: [0.5, 0.62], r: 0.5, tints: [T.pins[1]], jig: 0.2 });
      this.drift(st, 'pom', 2.2, [2, 5], 6, 10, 105, { s: [0.75, 1.25], r: 1.35, tints: T.autumn, grow: 0.6, p: 1.1 });
      this.many(st, 'bush', 5, 5, 50, { s: [0.7, 1.2], r: 0.9, tints: T.autumn }); this.many(st, 'coil', 0.35, 10, 30, { s: [0.9, 1.3], r: 2.6 });
      if (i % 6 === 4) this.many(st, 'balloon', 1, 30, 60, { s: [1, 1.35], sink: -r.range(7, 13) });
    } else if (kind === K.CANYON) {
      const g = gorgeAt(n), rim = (x, z) => heightAt(x, z) > -4 && Math.abs(z - g) > 4;
      for (const m of ['mesa', 'mesa2', 'mesa3']) this.many(st, m, 0.95, 21, 112, { s: [0.8, 1.35], r: 5.5, grow: 0.9, p: 0.9, ok: rim, sink: 0.7 });
      this.many(st, 'cactus', 5, 6.5, 60, { s: [0.65, 1.25], r: 1.8, tints: T.cactus, ok: rim }); this.many(st, 'safetypin', 0.42, 11, 36, { s: [0.9, 1.4], r: 1.6, ok: rim });
      this.many(st, 'snarl', 1.6, 5, 34, { s: [0.7, 1.3], r: 1, sink: -0.75, ok: rim }); this.drift(st, 'knot', 1.6, [6, 11], 3, 4.5, 30, { s: [0.8, 1.2], r: 0.3, tints: [T.flowers[1], T.flowers[2], T.flowers[5]], align: 1, ok: rim }); this.drift(st, 'pin', 0.7, [3, 5], 2.2, 7, 34, { s: [0.5, 0.8], r: 0.6, tints: T.pins, ok: rim });
    } else if (kind === K.VELVET) {
      for (let q = Math.ceil((k * CH) / 12); q * 12 < (k + 1) * CH; q++) for (const s of [-1, 1]) { const z = q * 12 + (s > 0 ? 6 : 0), [x] = this.side(z, s * 4.9); this.add(st, 'pinlit', x, z, { s: 0.86, r: 0.5, tint: T.lamp[mod(q, 3)], sink: 0 }); }
      if (Math.floor(lerp(a, b, 0.47) / CH) === k) { const z = lerp(a, b, 0.47), [x] = this.side(z, -21); this.add(st, 'scissors', x, z, { s: 1.35, r: 4, yaw: Math.atan(Track.dX(z)) + 0.25, sink: 0.35 }); }
      this.many(st, 'thimble', 0.9, 12, 50, { s: [0.85, 1.4], r: 3 }); this.many(st, 'bobbin', 1.2, 10, 48, { s: [0.7, 1.2], r: 2.6, tints: T.bobbin });
      for (const m of ['tower', 'tower2', 'tower3', 'stack']) { this.many(st, m, 1.3, 11, 40, { s: [0.75, 1.1], r: 2.5 }); this.many(st, m, 1.6, 36, 112, { s: [1.0, 1.7], r: 2.8, p: 1 }); }
      this.many(st, 'coil', 0.5, 9, 30, { s: [0.7, 1], r: 2.4 }); this.many(st, 'pinlit', 7, 8, 80, { s: [0.7, 1.2], r: 0.8, tints: T.neon }); this.drift(st, 'button', 1.2, [2, 4], 3.5, 8, 34, { s: [0.6, 1.3], r: 1.2, tints: T.pearl, align: 1, sink: -0.03, min: 5 });
    } else if (kind === K.SEA) {
      const wet = (x, z) => heightAt(x, z) < SEA_Y + 0.4, isle = (x, z) => heightAt(x, z) > SEA_Y + 3.2 && railDist(x, z) > 10;
      this.many(st, 'boat', 3.4, 9, 80, { s: [0.85, 1.5], r: 3.5, tints: T.boat, ok: wet, y: SEA_Y, sink: 0.05 }); this.many(st, 'buoy', 1.4, 7, 36, { s: [0.8, 1.2], r: 1.4, ok: wet, tints: T.pins, y: SEA_Y, sink: 0.1 });
      if (i % 3 !== 1) this.many(st, 'lighthouse', 1, 14, 66, { s: [0.95, 1.3], r: 3.4, ok: isle, sink: 0.3, tries: 26, p: 1.1 }); this.many(st, 'cottage2', 1.2, 14, 60, { r: 3.2, ok: isle, sink: 0.25, yaw: r.range(-0.7, 0.7), tries: 12 });
      this.drift(st, 'pom', 5, [4, 8], 8, 13, 85, { s: [0.7, 1.15], r: 1.3, tints: T.spring, ok: isle, p: 1 }); this.many(st, 'bush', 10, 11, 70, { s: [0.7, 1.2], r: 0.8, tints: T.spring, ok: isle });
      if (bridgeAt(zm) < 0.05) this.drift(st, 'knot', 2, [8, 14], 3, 4.5, 30, { s: [0.8, 1.2], r: 0.3, tints: T.flowers, align: 1, ok: dry });
    } else {
      if (i % 4 === 2) this.hamlet(st, r, ['chalet'], 12, 26); if (i % 3 === 1) this.many(st, 'snowman', 1, 8.5, 15, { s: [0.8, 1.05], r: 2, yaw: Math.atan(Track.dX(zm)) + r.range(-0.4, 0.4), align: 0.3, maxSlope: 0.6 });
      this.many(st, 'yarn', 0.55, 16, 62, { s: [0.95, 1.6], r: 4, tints: T.yarn, sink: 0.5, yaw: r.range(-0.8, 0.8) });
      if (i % 3 === 0) this.many(st, 'ice', 1, 14, 34, { s: [4.4, 6.4], r: 1.0, align: 1, maxSlope: 0.34, sink: -0.045 }, (x, z, s) => { const l = st.items.pop(), m = new Float32Array(l[1]); st.items.push(l); m[13] += 0.05; st.items.push(['doily', m, null, 0]); st.occ.push([x, z, s]); });
      this.drift(st, 'fir', 3.4, [3, 7], 6.5, 9, 110, { s: [0.7, 1.35], r: 1.5, tints: T.fir, grow: 0.7, p: 1.0 }); this.drift(st, 'firsnow', 3.8, [3, 7], 6.5, 8, 110, { s: [0.7, 1.4], r: 1.5, tints: T.fir, grow: 0.7, p: 1.0 }); this.many(st, 'bush', 7, 5, 50, { s: [0.6, 1.2], r: 0.9, tints: T.snowy });
    }
    /* windmills get their sails from a separate, turning, mesh */
    for (const it of [...st.items]) if (it[0] === 'windmill') st.items.push(['sails', it[1], null, 0]);
    return st;
  },
  hamlet(st, r, kinds, d0, d1) { const z = (st.k + 0.5) * CH, sd = r.sign(), d = r.range(d0 + 4, d1), n = r.int(3, 5); for (let q = 0; q < n; q++) { const zz = z + (q - (n - 1) / 2) * 6.4 + r.range(-1, 1), dd = sd * (d + (q % 2) * 7 + r.range(-1.5, 1.5)), [x] = this.side(zz, dd); this.add(st, r.pick(kinds), x, zz, { s: r.range(0.95, 1.2), r: 3.1, sink: 0.22, yaw: Math.atan(Track.dX(zz)) + sd * -0.45 + r.range(-0.35, 0.35), tint: null }); } },
  rows(st, name, g, a, b, gap, d0, d1, o) { const r = st.r, c = Math.floor(g) + (r() < g % 1 ? 1 : 0); for (let q = 0; q < c; q++) { const z = (st.k + r()) * CH, d = lerp(d0 + gap * a * 0.5, d1, Math.pow(r(), 1.3)) * r.sign(), [cx] = this.side(z, d), an = QA + (r.chance(0.5) ? 0 : Math.PI / 2), C = Math.cos(an), S = Math.sin(an); for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { if (r.chance(0.12)) continue; const p = (i - (a - 1) / 2) * gap + r.range(-o.jig, o.jig), w = (j - (b - 1) / 2) * gap + r.range(-o.jig, o.jig), x = cx + p * C - w * S, zz = z + p * S + w * C; if (railDist(x, zz) < 5) continue; const s = r.range(o.s[0], o.s[1]); this.add(st, name, x, zz, { ...o, s, r: o.r * s, yaw: name === 'bale' ? an + r.range(-0.2, 0.2) : r() * 6, tint: o.tints ? r.pick(o.tints) : null }); } } },

  /* roads and rivers belong to the strip they cross in, but must exist before anything is planted */
  lay(k) {
    const n = Atlas.index((k + 0.5) * CH), kind = Atlas.kind(n), i = k - Math.floor(Atlas.begin(n) / CH), last = Math.floor(Atlas.begin(n + 1) / CH) - k; if (i < 2 || last < 2) return;
    if (kind === K.MEADOW && i % 7 === 3) this.ribbons.push(Ribbons.add(k, 'river')); else if (kind === K.MEADOW && i % 7 === 6) this.ribbons.push(Ribbons.add(k, 'tape')); else if (kind === K.CORDUROY && i % 6 === 2) this.ribbons.push(Ribbons.add(k, 'tape')); else if (kind === K.VELVET && i % 6 === 3) this.ribbons.push(Ribbons.add(k, 'zip')); else if (kind === K.WOOL && i % 7 === 4) this.ribbons.push(Ribbons.add(k, 'river'));
  },
  follow(J, all) {
    const V = J.V, c = Math.floor(V.Fabs[2] / CH), k0 = c - NEAR_BACK, k1 = c + FAR_AHEAD; let budget = all ? 99 : 1;
    for (const k of [...this.strips.keys()]) if (k < k0) { this.strips.delete(k); this.dirty = true; }
    const old = this.ribbons.length; this.ribbons = this.ribbons.filter((b) => b.k >= k0 - 1); if (this.ribbons.length !== old) this.dirty = true;
    if (this.laid === undefined || this.laid < k0 - 2 || this.laid > k1 + 4) this.laid = k0 - 2;
    while (this.laid < k1 + 1 && budget > 0) { this.lay(++this.laid); }
    for (let k = k0; k <= k1 && budget > 0; k++) if (!this.strips.has(k)) { this.dress(k); this.dirty = true; budget--; }
    if (this.dirty || this.zb !== V.zb) { this.fill(V.zb); this.stale = true; }
    /* build the remaining models quietly, one now and then */
    if (!all && this.warm.length && J.frames % 5 === 0) { const nm = this.warm.shift(); proto(nm); }
  },
  /* keep what the camera can see, or whose shadow it can see, and choose which cut of it to draw */
  cull(V, L) {
    const ex = V.eye[0], ez = V.eye[2], fx = V.fx, fz = V.fz, hl = Math.hypot(V.fwd[0], V.fwd[2]), k0 = 19 * Math.abs(V.fwd[1]) + 3, tx = V.tx, sl = Math.min(3.2, Math.hypot(L.dir[0], L.dir[2]) / L.dir[1]) / Math.hypot(L.dir[0], L.dir[2]), sx = -L.dir[0] * sl, sz = -L.dir[2] * sl, sa = sx * fx + sz * fz, sb = sx * fz - sz * fx, near = R.q.lod, far = R.q.far, speck = ((R.T ? R.T.h : 720) / (2 * V.ty)) / R.q.speck; /* anything that would be smaller than a speck on screen is left out */
    for (const p of R.order) {
      if (!p.world) continue; const A = p.all, S = A.data, N = p.inst, F = p.far ? p.far.inst : null; N.clear(); if (F) F.clear(); N.room(A.n); if (F) F.room(A.n);
      for (let i = 0, o = 0; i < A.n; i++, o += 16) {
        const s = Math.hypot(S[o], S[o + 4], S[o + 8]), r = p.rad * s + 1, h = p.shadow ? p.top * Math.hypot(S[o + 1], S[o + 5], S[o + 9]) : 0, x = S[o + 3] - ex, z = S[o + 11] - ez, a = x * fx + z * fz, b = x * fz - z * fx, a2 = a + sa * h, b2 = b + sb * h;
        if ((a < -r && a2 < -r) || a - r > far || (r - 1) * speck < a) continue; const l = (a * hl + k0) * tx + r, l2 = (a2 * hl + k0) * tx + r; if ((b > l && b2 > l2) || (-b > l && -b2 > l2)) continue;
        const T = F && a - r > near ? F : N, D = T.data, q = T.n++ * 16; for (let w = 0; w < 16; w++) D[q + w] = S[o + w];
      }
      N.dirty = true; if (F) F.dirty = true;
    }
  },
  fill(zb) {
    this.dirty = false; this.zb = zb; const D = R.decals, G = R.pools; D.clear(); G.clear();
    for (const q of R.order) if (q.world) q.all.clear();
    for (const [k, st] of this.strips) { const dz = k * CH - zb; for (const [name, m, tint, ph] of st.items) { if (name === '@') { D.push(m[0], m[1], m[2] + dz, m[3], m[4], m[5], m[6], m[7]); continue; } const p = proto(name); const lit = POOL[name]; if (lit) { const sc = Math.hypot(m[4], m[5], m[6]); G.push(m[12], m[13] + 0.1, m[14] + dz, lit[0] * sc, 0, 0, lit[0] * sc, lit[1]); } const z = m[14]; m[14] = z + dz; p.all.push(m, tint, ph); m[14] = z; } }
    /* lamps standing close together share the light, so their pools never pile up into a hot spot */
    const d = G.d, n = G.n, near = new Float32Array(n);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = i * 8, b = j * 8, dz = d[a + 2] - d[b + 2], R2 = (d[a + 3] + d[b + 3]) * 0.62; if (dz > R2 || dz < -R2) continue; const q = 1 - Math.hypot(d[a] - d[b], dz) / R2; if (q > 0) { near[i] += q * d[b + 7]; near[j] += q * d[a + 7]; } }
    for (let i = 0; i < n; i++) d[i * 8 + 7] /= 1 + 2.4 * near[i];
    Ribbons.show(this.ribbons, zb);
  },
};

/* the surface as drawn: the same two triangles per 1.5-unit square that the GPU uses */
function groundAt(x, z) {
  const u = x / HT, v = z / HT, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, b = heightAt((i + 1) * HT, j * HT), c = heightAt(i * HT, (j + 1) * HT);
  if (f + g < 1) { const a = heightAt(i * HT, j * HT); return a + (b - a) * f + (c - a) * g; }
  const d = heightAt((i + 1) * HT, (j + 1) * HT); return d + (c - d) * (1 - f) + (b - d) * (1 - g);
}

/* ---------- things laid across the quilt: satin rivers, tape-measure roads, a zip ---------- */
const Ribbons = {
  rows: 132, cols: 6, N: 5,
  init() { const idx = []; for (let r = 0; r < this.rows - 1; r++) for (let c = 0; c < this.cols - 1; c++) { const a = r * this.cols + c, b = a + 1, d = a + this.cols, e = d + 1; idx.push(a, d, b, b, d, e); } this.ring = new Ring(this.rows * this.cols, idx, this.N); this.seq = 0; this.O = null; this.set = []; const me = this; R.order.push({ inst: this.ring.inst, cull: false, shadow: false, draw() { for (const b of me.set) { me.ring.lo = me.ring.hi = b.slot; me.ring.draw(); } } }); },
  add(k, type) {
    const zc = (k + 0.5) * CH, w = { river: 5.6, tape: 3.3, zip: 2.4 }[type], amp = type === 'river' ? 15 : 9, x0 = Track.X(zc), base = noise1(x0 / 36, k + 500) , sl = (hash2(k, 7, 91) - 0.5) * 0.5; const zAt = (x) => zc + amp * (noise1(x / 36, k + 500) - base) + (x - x0) * sl;
    const b = { k, type, w, zAt, slot: this.seq++, x0, z0: zc }; if (this.O === null || Math.abs(zc - this.O) > 1500) { this.O = zc; for (const o of Scatter.ribbons) this.write(o); } this.write(b); return b;
  },
  write(b) {
    const { rows, cols } = this, mats = { river: [hex(Atlas.kind(Atlas.index(b.z0)) === K.WOOL ? '#a9cfe0' : '#58a6c9'), hex('#ffffff'), { fab: FAB.THREAD, sheen: 1, gloss: 0.55 }], tape: [hex('#f5d24a'), hex('#2f2a26'), { print: PRINT.TAPE, fab: FAB.COTTON, sheen: 0.5 }], zip: [hex('#6a2f5f'), hex('#e6c36a'), { print: PRINT.ZIP, fab: FAB.COTTON, sheen: 0.7, gloss: 0.3 }] }[b.type];
    const O = this.O, X = (r) => { const e = (r / (rows - 1) - 0.5) * 2; return b.x0 + (e * 0.62 + 0.38 * e * e * e) * 125; }, run = [0]; for (let r = 1; r < rows; r++) { const x = X(r), y = X(r - 1); run.push(run[r - 1] + Math.hypot(x - y, b.zAt(x) - b.zAt(y))); }
    /* tape numbers are 2 apart and the line crosses between two of them, so each is either in plain view or wholly under the track */
    const v0 = b.type === 'tape' ? 49.5 + 0.5 * Math.floor(hash2(b.k, 5, 91) * 99) - (run[rows / 2 - 1] + run[rows / 2]) / 8 : 0;
    this.ring.write(b.slot, (w, o) => { w.mat(...mats); for (let r = 0; r < rows; r++) { const len = run[r], x = X(r), z = b.zAt(x), dz = (b.zAt(x + 0.5) - b.zAt(x - 0.5)), l = Math.hypot(1, dz), nx = -dz / l, nz = 1 / l; const hs = []; for (let c = 0; c < cols; c++) { const f = (c / (cols - 1) - 0.5) * b.w; hs.push(groundAt(x + nx * f, z + nz * f)); } for (let c = 0; c < cols; c++) { const t = c / (cols - 1), f = (t - 0.5) * b.w, sx = (hs[Math.min(cols - 1, c + 1)] - hs[Math.max(0, c - 1)]) / (b.w / (cols - 1) * (c && c < cols - 1 ? 2 : 1)), edge = c === 0 || c === cols - 1, off = smooth(2.3, 5, railDist(x + nx * f, z + nz * f)), puff = b.type === 'river' ? off * 0.22 * Math.sin(len * 0.5 + t * 3) * Math.sin(t * Math.PI) : 0, N = v3.norm([-nx * sx, 1, -nz * sx + (edge ? (c ? 0.5 : -0.5) : 0)]); const scale = b.type === 'tape' ? 4 : b.type === 'zip' ? 2.4 : 1; w.set(o + r * cols + c, x + nx * f, hs[c] + (edge ? -0.06 : lerp(0.10, 0.24, off)) + puff, z + nz * f - O, N[0], N[1], N[2], b.type === 'river' ? len : t, b.type === 'river' ? f : v0 + len / scale); } } });
  },
  show(list, zb) { this.set = list; this.ring.inst.clear(); if (list.length) this.ring.inst.push(m4.trans(0, 0, this.O - zb)); },
};

/* ---------- moving things ---------- */
const Actors = {
  init() { for (const [n, c] of [['whale', 1], ['spout', 1], ['gull', 8], ['wing', 16]]) { if (R.protos[n]) continue; const p = addProto(n, Props[n](), { cap: c, dynamic: true, ...(SPEC[n] || {}) }); p.live = true; } const s = addProto('tumble', Props.snarl(), { cap: 4, dynamic: true }); s.live = true; this.w = { t: -3 }; },
  place(J, dt) {
    const V = J.V, zb = V.zb, z = V.Fabs[2], n = Atlas.index(z), kind = Atlas.kind(n), P = R.protos, t = J.t;
    for (const k of ['whale', 'spout', 'gull', 'wing', 'tumble']) P[k].inst.clear();
    /* windmills, all in the same breeze */
    if (P.sails) { P.sails.local = m4.mul(m4.trans(0, 6.6, 0), m4.mul(m4.rotZ(t * 0.75), m4.trans(0, -6.6, 0))); if (P['sails~']) P['sails~'].local = P.sails.local; }
    const seaA = kind === K.SEA ? Math.min(smooth(34, 60, z - Atlas.begin(n)), smooth(10, 60, Atlas.begin(n + 1) - z)) : 0;
    /* the whale: up through the denim, over, and back under */
    const w = this.w; w.t += dt;
    if (w.t > 5.2 && seaA > 0.4) { for (let q = 0; q < 8; q++) { const zz = z + 35 + hash2(J.frames, q, 95) * 18, sd = hash2(J.frames, q, 96) < 0.7 ? 1 : -1, [x] = Scatter.side(zz, sd * (13 + hash2(J.frames, q, 97) * 11)); if (heightAt(x, zz) < SEA_Y + 0.3 && heightAt(x, zz + 9) < SEA_Y + 0.3 && heightAt(x + sd * 5, zz + 5) < SEA_Y + 0.3) { w.t = 0; w.x = x; w.z = zz; w.a = Math.atan(Track.dX(zz)) + sd * 0.5; w.on = true; break; } } if (w.t > 0) w.t = 5; }
    if (w.on && w.t < 4) { const f = w.t / 3.6, run = lerp(-10, 11, f), y = SEA_Y - 5 + 12.4 * Math.sin(Math.PI * clamp(f, 0, 1)), dy = 12.4 * Math.PI * Math.cos(Math.PI * clamp(f, 0, 1)) / 21, F = v3.norm([Math.sin(w.a), dy, Math.cos(w.a)]), X = v3.norm(v3.cross([0, 1, 0], F)), Y = v3.cross(F, X), o = [w.x + Math.sin(w.a) * run, y, w.z + Math.cos(w.a) * run - zb]; P.whale.inst.push(m4.basis(v3.mul(X, 1.6), v3.mul(Y, 1.6), v3.mul(F, 1.6), o)); if (f > 0.25 && f < 0.72) { const g = Math.sin(((f - 0.25) / 0.47) * Math.PI), b = mp(m4.basis(X, Y, F, o), [0, 2.6, 3.1]); P.spout.inst.push(m4.basis([g * 1.4, 0, 0], [0, g * 1.7, 0], [0, 0, g * 1.4], b)); } }
    /* gulls pace the train across the water */
    if (seaA > 0.02) for (let q = 0; q < 7; q++) { const h = hash2(q, 1, 98), g = hash2(q, 2, 98), s = J.s - 4 + h * 22 + 3 * Math.sin(t * 0.23 + q), F0 = J.line.at(s), hd = J.line.heading(s), d = -15 + g * 9 + 2.4 * Math.sin(t * 0.31 + q * 2) + (q > 4 ? 26 : 0), y = F0[1] + lerp(26, 5.5 + g * 5, seaA) + Math.sin(t * 0.7 + q * 1.3) * 0.9, bank = 0.22 * Math.cos(t * 0.31 + q * 2), M = m4.mul(m4.basis([Math.cos(hd), 0, -Math.sin(hd)], [0, 1, 0], [Math.sin(hd), 0, Math.cos(hd)], [F0[0] + Math.cos(hd) * d, y, F0[2] - Math.sin(hd) * d - zb]), m4.mul(m4.rotZ(-bank), m4.scale(1.3, 1.3, 1.3))); P.gull.inst.push(M); const gl2 = 0.5 + 0.5 * Math.sin(t * 0.5 + q * 1.9), fl = Math.sin(t * 7.5 + q * 2.2) * 0.62 * smooth(0.25, 0.6, gl2) + 0.16; P.wing.inst.push(m4.mul(M, m4.mul(m4.trans(0.12, 0.05, 0), m4.rotZ(fl)))); P.wing.inst.push(m4.mul(M, m4.mul(m4.rotY(0), m4.mul(m4.trans(-0.12, 0.05, 0), m4.mul(m4.rotZ(-fl), m4.scale(-1, 1, 1)))))); }
    /* snarls of thread blow across the hessian */
    if (kind === K.CANYON) for (let q = 0; q < 4; q++) { const cyc = 24, p = t / cyc + hash2(q, 3, 99), f = p % 1, id = Math.floor(p), zz = z + 12 + hash2(q, id, 100) * 46, x = Track.X(zz) + lerp(-62, 62, f), g = heightAt(x, zz); if (zz > Atlas.begin(n + 1) - 6 || zz < Atlas.begin(n) + 6 || g < -4) continue; const s = 0.9 + 0.5 * hash2(q, 4, 99), hop = Math.abs(Math.sin(f * 62 + q)) * 0.9; P.tumble.inst.push(m4.mul(m4.trans(x, g + 0.85 * s + hop + (Math.abs(x - Track.X(zz)) < 3 ? 0.5 : 0), zz - zb), m4.mul(m4.rotZ(-f * 124 / (0.95 * s)), m4.scale(s, s, s)))); }
  },
};

/* ---------- lint: the weather of a cloth country ---------- */
const VS_LINT = `
layout(location=0) in vec2 aP; layout(location=1) in vec4 iS; uniform mat4 uVP; uniform vec3 uRight, uUp, uC, uBox, uDrift; uniform vec4 uL; uniform float uTime; ${GL_BEND} out vec2 vT; out float vA;
void main(){ vec3 q = fract(iS.xyz + uDrift + vec3(sin(uTime*.7 + iS.w*40.), 0., cos(uTime*.6 + iS.w*31.))*.012) - .5; vec3 p = uC + q*uBox; float s = uL.x*(.5 + iS.w); float e = 1. - smoothstep(.38, .5, max(abs(q.x), max(abs(q.y), abs(q.z))));
  float tw = uL.y > 0. ? .35 + .65*pow(.5 + .5*sin(uTime*(1. + floor(iS.w*3.)*.5) + iS.w*60.), 2.) : 1.; vT = aP; vA = e*tw*uL.z; float a = iS.w*6.28 + uTime*(iS.w > .5 ? .5 : -.5); vec2 r = vec2(aP.x*cos(a) - aP.y*sin(a), aP.x*sin(a) + aP.y*cos(a)); gl_Position = uVP*vec4(bend(p) + (uRight*r.x + uUp*r.y)*s, 1.); }`;
const FS_LINT = `in vec2 vT; in float vA; out vec4 o; uniform vec4 uCol; void main(){ float r = length(vT); float a = (1. - smoothstep(.25, 1., r))*vA; vec3 c = uCol.rgb; o = vec4(c*a, a*uCol.a); }`;
const Lint = {
  init(n) { this.n = n; const d = new Float32Array(n * 4), r = makeRng(9, 9); for (let k = 0; k < d.length; k++) d[k] = r(); this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao); const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1); gl.bindVertexArray(null); this.off = [0, 0, 0]; },
  /* wind, size, twinkle, strength, colour (rgb, opacity) */
  kinds: [
    { v: [0.9, 0.12, -0.3], l: [0.055, 0, 0.75], c: [1.5, 1.45, 1.25, 0.9], n: 0.35 }, { v: [1.2, 0.05, -0.2], l: [0.06, 0, 0.7], c: [1.7, 1.25, 0.6, 0.8], n: 0.4 }, { v: [4.5, -0.1, -0.6], l: [0.05, 0, 0.6], c: [1.6, 1.05, 0.65, 0.8], n: 0.55 },
    { v: [0.15, 0.22, 0.1], l: [0.10, 1, 0.9], c: [4.2, 2.6, 0.9, 0.0], n: 0.30 }, { v: [1.6, 0.0, -0.4], l: [0.05, 0, 0.5], c: [1.6, 1.4, 1.3, 0.8], n: 0.3 }, { v: [-0.9, -2.6, -0.7], l: [0.115, 0, 0.95], c: [1.75, 1.8, 1.9, 1], n: 1 },
  ],
  draw(P, V, L) {
    const k = this.kinds[Atlas.kind(L.n)], w = L.mix === 0 ? 1 : Math.abs(2 * L.mix - 1), n = Math.floor(this.n * k.n * w), dt = V.dt, B = [74, 34, 74]; for (let q = 0; q < 3; q++) this.off[q] = (this.off[q] + (k.v[q] * dt) / B[q]) % 1; if (!n) return;
    const C = [V.F[0] + V.fx * 14, V.F[1] + 13, V.F[2] + V.fz * 14], abs = [C[0], C[1], C[2] + V.zb], dr = abs.map((v, q) => (((this.off[q] - v / B[q]) % 1) + 1) % 1);
    P.lint.use().m4('uVP', V.VP).f4('uBend', V.bx, V.bz, V.k, V.kl).f2('uFwd', V.fx, V.fz).f3('uRight', V.right).f3('uUp', V.up).f3('uC', C).f3('uBox', B).f3('uDrift', dr).f1('uTime', V.time).f4('uL', k.l[0], k.l[1], k.l[2], 0).f4('uCol', k.c[0], k.c[1], k.c[2], k.c[3]);
    gl.bindVertexArray(this.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
  },
};

/* ---- 60-render.js ---- */
/* ---------- the renderer ---------- */
const R = {
  P: {}, tex: {}, w: 0, h: 0, scale: 1, q: null, view: null, light: null, ready: false,
  protos: {}, order: [], decals: null, puffs: null, clouds: null,
};

/* quality: the same picture, cheaper. chosen by size at start, then steered by measured frame time */
const QUALITY = {
  full: { fab: 512, prints: 512, shadow: 2048, taps: 26, msaa: 4, low: false, lod: 48, cast: 1, far: 222, speck: 1.3 }, /* cast: shadows are redrawn every so many frames */
  small: { fab: 256, prints: 256, shadow: 1024, taps: 18, msaa: 4, low: true, lod: 38, cast: 2, far: 190, speck: 1.8 },
};

function rendererPrograms() {
  const low = R.q.low ? '#define LOWSHADOW\n' : '';
  R.P = {
    fab: new Program('weave', VS_FULL, FS_FABRIC), fabN: new Program('weave normals', VS_FULL, FS_FABRIC_N),
    ground: new Program('quilt', VS_GROUND, FS_GROUND, low), prop: new Program('props', VS_PROP, FS_PROP, low),
    groundD: new Program('quilt depth', VS_GROUND, FS_DEPTH, '#define DEPTH\n'), propD: new Program('props depth', VS_PROP, FS_DEPTH, '#define DEPTH\n'),
    sky: new Program('sky', VS_FULL.replace('0., 1.)', '1., 1.)'), FS_SKY), decal: new Program('decal', VS_DECAL, FS_DECAL), pool: new Program('lamplight', VS_DECAL, FS_POOL, '#define POOL\n'), puff: new Program('cotton', VS_PUFF, FS_PUFF),
    lint: new Program('lint', VS_LINT, FS_LINT), half: new Program('half', VS_FULL, FS_HALF), dof: new Program('lens', VS_FULL, FS_DOF, `#define TAPS ${R.q.taps}\n`), final: new Program('print', VS_FULL, FS_FINAL),
  };
}
const programsReady = () => Object.values(R.P).every((p) => p.ready());

function rendererInit() {
  for (const p of Object.values(R.P)) p.finish();
  R.tex.fab = bakeFabrics(R.P.fab, R.P.fabN, R.q.fab);
  R.tex.prints = bakePrints(R.q.prints);
  R.tex.cotton = bakeCotton(R.q.low ? 128 : 256);
  /* ground tile: 16 x 16 samples, drawn many times */
  const N = 16, v = new Float32Array((N + 1) * (N + 1) * 2), ix = new Uint16Array(N * N * 6); let k = 0;
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { v[k++] = i; v[k++] = j; }
  k = 0; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; ix[k++] = a; ix[k++] = c; ix[k++] = b; ix[k++] = b; ix[k++] = c; ix[k++] = d; }
  const G = (R.ground = { n: N, tiles: new Float32Array(512), ib: gl.createBuffer() });
  G.vao = gl.createVertexArray(); gl.bindVertexArray(G.vao);
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, G.ib); gl.bufferData(gl.ARRAY_BUFFER, G.tiles.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1);
  const eb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW); gl.bindVertexArray(null); G.count = ix.length;
  /* unit quads with two vec4 instance attributes */
  const quadVao = (buf) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, buf); for (const [l, o] of [[1, 0], [2, 16]]) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 32, o); gl.vertexAttribDivisor(l, 1); } gl.bindVertexArray(null); return a; };
  const list = (cap) => { const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, cap * 32, gl.DYNAMIC_DRAW); return { buf, cap, n: 0, d: new Float32Array(cap * 8), dirty: true, vao: quadVao(buf), push(a, b, c, d, e, f, g, h) { if (this.n >= this.cap) return; const o = this.n++ * 8, D = this.d; D[o] = a; D[o + 1] = b; D[o + 2] = c; D[o + 3] = d; D[o + 4] = e; D[o + 5] = f; D[o + 6] = g; D[o + 7] = h; this.dirty = true; }, clear() { this.n = 0; this.dirty = true; }, up() { if (!this.dirty) return; this.dirty = false; gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); if (this.n) gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.d, 0, this.n * 8); } }; };
  R.decals = list(1400); R.pools = list(420); R.trainDecals = list(16); R.puffs = list(220); R.clouds = list(72);
  /* shadow map */
  const S = R.q.shadow, t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, S, S);
  for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
  const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  R.shadow = { tex: t, fbo: f, size: S };
  gl.frontFace(gl.CW); /* left-handed world */
  R.T = null; R.ready = true;
}

/* cotton wool, teased out with a few thousand curved strokes. r,g = lean of the fibres, b = shade, a = thickness */
function bakeCotton(size) {
  const n = 4, S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d', { willReadFrequently: true });
  const levels = Math.floor(Math.log2(size)) + 1, t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, levels, gl.RGBA8, size, size, n);
  const out = document.createElement('canvas'); out.width = out.height = size; const oc = out.getContext('2d', { willReadFrequently: true });
  for (let k = 0; k < n; k++) {
    const r = makeRng(77, k), blobs = Array.from({ length: 9 }, (_, q) => { const a = r() * TAU, d = q ? 34 + r() * 26 : 0; return [128 + Math.cos(a) * d, 128 + Math.sin(a) * d * 0.9, q ? 30 + r() * 22 : 54]; });
    c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, S, S); c.globalCompositeOperation = 'lighter';
    for (const [x, y, q] of blobs) { const g = c.createRadialGradient(x, y, 0, x, y, q * 1.25); g.addColorStop(0, 'rgba(150,150,150,.75)'); g.addColorStop(0.6, 'rgba(90,90,90,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, S, S); }
    c.lineCap = 'round';
    for (let q = 0; q < 1500; q++) { const b = blobs[q % blobs.length], a = r() * TAU, d = Math.sqrt(r()) * b[2] * 1.18, x = b[0] + Math.cos(a) * d, y = b[1] + Math.sin(a) * d, l = 7 + r() * 17, w = a + 1.57 + (r() - 0.5) * 2; c.strokeStyle = `rgba(255,255,255,${0.05 + r() * 0.13})`; c.lineWidth = 0.6 + r() * 1.3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(w) * l * 0.6, y + Math.sin(w) * l * 0.6, x + Math.cos(w + 0.9) * l, y + Math.sin(w + 0.9) * l); c.stroke(); }
    oc.globalCompositeOperation = 'copy'; oc.imageSmoothingQuality = 'high'; oc.drawImage(cv, 0, 0, size, size);
    const im = oc.getImageData(0, 0, size, size), D = im.data, H = new Float32Array(size * size); for (let q = 0; q < H.length; q++) H[q] = D[q * 4] / 255;
    const at = (x, y) => H[clamp(y, 0, size - 1) * size + clamp(x, 0, size - 1)], px = new Uint8Array(size * size * 4), e = size > 200 ? 2 : 1;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const q = (y * size + x) * 4, h = at(x, y); px[q] = clamp(128 + (at(x - e, y) - at(x + e, y)) * 210, 0, 255); px[q + 1] = clamp(128 + (at(x, y + e) - at(x, y - e)) * -210, 0, 255); px[q + 2] = clamp(h * 255, 0, 255); px[q + 3] = clamp((h - 0.10) * 420, 0, 255); }
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, k, size, size, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  }
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, a, b);
  return t;
}

/* a kind of thing the world can hold many of */
function addProto(name, mesh, o = {}) {
  const p = { name, mesh, inst: new Instances(o.cap || 32, !!o.dynamic), local: o.local || null, anim: o.anim || null, cull: o.cull !== false, shadow: o.shadow !== false, ao: o.ao ?? 0, sky: !!o.sky, world: false };
  p.vao = mesh.vao(p.inst.buf);
  R.protos[name] = p; R.order.push(p);
  return p;
}

/* render targets at the current internal size */
function targets(w, h) {
  if (R.T && R.T.w === w && R.T.h === h) return R.T;
  if (R.T) { const o = R.T; for (const x of [o.col, o.half, o.blur]) gl.deleteTexture(x); for (const x of [o.msC, o.msD]) if (x) gl.deleteRenderbuffer(x); for (const x of [o.fms, o.fcol, o.fhalf, o.fblur]) gl.deleteFramebuffer(x); }
  const T = (R.T = { w, h, hw: Math.max(1, w >> 1), hh: Math.max(1, h >> 1) });
  const ifmt = GLX.hdr ? gl.RGBA16F : gl.RGBA8, type = GLX.hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
  gl.activeTexture(gl.TEXTURE0);
  T.col = tex2D(w, h, ifmt, gl.RGBA, type); T.fcol = fboFor(T.col);
  T.half = tex2D(T.hw, T.hh, ifmt, gl.RGBA, type); T.fhalf = fboFor(T.half);
  T.blur = tex2D(T.hw, T.hh, ifmt, gl.RGBA, type, { min: gl.LINEAR_MIPMAP_LINEAR }); T.fblur = fboFor(T.blur);
  let ms = R.q.msaa; const ok = gl.getInternalformatParameter(gl.RENDERBUFFER, ifmt, gl.SAMPLES); ms = Math.min(ms, ok && ok.length ? ok[0] : 0); if (w * h > 5.2e6) ms = Math.min(ms, 2);
  T.fms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, T.fms);
  T.msC = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.msC); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, ifmt, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, T.msC);
  T.msD = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.msD); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, T.msD);
  T.ms = ms;
  return T;
}

const IDENT = m4.ident();

/* uniforms every lit program shares */
function setLit(p) {
  const V = R.view, L = R.light;
  p.use().m4('uVP', V.VP).f4('uBend', V.bx, V.bz, V.k, V.kl).f2('uFwd', V.fx, V.fz).f3('uEye', V.eye).f3('uFwd3', V.fwd).f1('uTime', V.time)
    .f3('uSunDir', L.dir).f3('uSunCol', L.sun).f3('uSky', L.sky).f3('uGnd', L.gnd).f3('uTop', L.top).f3('uHor', L.hor).f3('uFogSun', L.fogSun)
    .f4('uFog', L.fog[0], L.fog[1], L.fog[2], 0).f1('uNight', L.night).f1('uGlowK', L.glow)
    .f3('uLampP', V.lampP).f3('uLampD', V.lampD).f3('uLampC', L.lamp).fv4('uCars', V.cars)
    .m4('uShM', V.shM).f4('uShP', 1 / R.shadow.size, V.shBias, 1, V.shOff).i('uShadow', 0).i('uFab', 1).i('uPrints', 2).fv4('uFP', FAB_P);
  return p;
}

function setGround(p) {
  const V = R.view, r = V.relief;
  p.i('uH', 3).i2('uHB', mod(V.hx0, 256), mod(V.hz0, 256)).f4('uHO', V.hx0 * HT, V.hz0 * HT - V.zb, HT, 0).f3('uWv', V.wave)
    .f4('uCM', QC, QS, -QS, QC).f4('uCO', V.cq[0], V.cq[1], 0, 0).f4('uWp', V.warp[0], V.warp[1], V.warp[2], 0);
}

function drawGround(p, n) { gl.bindVertexArray(R.ground.vao); gl.drawElementsInstanced(gl.TRIANGLES, R.ground.count, gl.UNSIGNED_SHORT, 0, n); }

function drawProps(p, depth) {
  p.m4('uLocal', IDENT); let local = false, anim = false, cull = true; gl.enable(gl.CULL_FACE);
  for (const q of R.order) {
    if (!q.inst.n || q.sky || (depth && !q.shadow)) continue;
    if (q.cull !== cull) { cull = q.cull; cull ? gl.enable(gl.CULL_FACE) : gl.disable(gl.CULL_FACE); }
    if (q.local) { p.m4('uLocal', q.local); local = true; } else if (local) { p.m4('uLocal', IDENT); local = false; }
    if (q.anim) { p.f4('uAnim', q.anim[0], q.anim[1], q.anim[2] || 0, 0); anim = true; } else if (anim || !p.seen) { p.f4('uAnim', 0, 0, 0, 0); anim = false; p.seen = true; }
    if (q.draw) { q.draw(); continue; }
    gl.bindVertexArray(q.vao); gl.drawElementsInstanced(gl.TRIANGLES, q.mesh.count, q.mesh.itype, 0, q.inst.n);
  }
  if (anim) p.f4('uAnim', 0, 0, 0, 0);
}

function renderFrame(W, H) {
  const V = R.view, L = R.light, P = R.P, T = targets(Math.max(8, Math.round(W * R.scale)), Math.max(8, Math.round(H * R.scale)));
  for (const q of R.order) q.inst.upload();
  R.decals.up(); R.pools.up(); R.trainDecals.up(); R.puffs.up(); R.clouds.up(); V.quilt.upload(); V.relief.upload();
  /* choose ground tiles */
  const G = R.ground, tl = G.tiles, N = G.n, ts = N * HT; let n = 0;
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
    const x = (V.hx0 + (i + 0.5) * N) * HT - V.eye[0], z = (V.hz0 + (j + 0.5) * N) * HT - V.zb - V.eye[2], a = x * V.fx + z * V.fz, b = Math.abs(x * V.fz - z * V.fx);
    if (a < -ts || a > 232 || b > (a + ts * 1.5) * V.spread + ts) continue;
    if (i === 15 || j === 15) continue;
    tl[n * 2] = i * N; tl[n * 2 + 1] = j * N; n++;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, G.ib); gl.bufferSubData(gl.ARRAY_BUFFER, 0, tl, 0, n * 2);

  gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
  /* 1. shadows */
  if (V.cast) {
  bindTex(0, gl.TEXTURE_2D, null); bindTex(3, gl.TEXTURE_2D, V.relief.tex);
  gl.bindFramebuffer(gl.FRAMEBUFFER, R.shadow.fbo); gl.viewport(0, 0, R.shadow.size, R.shadow.size); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.6, 2);
  P.groundD.use().m4('uShM', V.shM); setGround(P.groundD); gl.enable(gl.CULL_FACE); drawGround(P.groundD, n);
  P.propD.use().m4('uShM', V.shM).f1('uTime', V.time); drawProps(P.propD, true);
  gl.disable(gl.POLYGON_OFFSET_FILL);
  }
  /* 2. the scene */
  bindTex(3, gl.TEXTURE_2D, V.relief.tex); gl.bindFramebuffer(gl.FRAMEBUFFER, T.fms); gl.viewport(0, 0, T.w, T.h); gl.clear(gl.DEPTH_BUFFER_BIT);
  bindTex(0, gl.TEXTURE_2D, R.shadow.tex); bindTex(1, gl.TEXTURE_2D_ARRAY, R.tex.fab); bindTex(2, gl.TEXTURE_2D_ARRAY, R.tex.prints);
  bindTex(4, gl.TEXTURE_2D, V.quilt.tc); bindTex(5, gl.TEXTURE_2D, V.quilt.tp); bindTex(6, gl.TEXTURE_2D_ARRAY, R.tex.cotton);
  setLit(P.prop); drawProps(P.prop, false);
  gl.enable(gl.CULL_FACE);
  setLit(P.ground); setGround(P.ground); P.ground.i('uPC', 4).i('uPI', 5).i2('uCell', V.cn[0], V.cn[1]).f1('uCS', CS); for (let k = 0; k < 4; k++) P.ground.f3(`uThr[${k}]`, L.thr[k]);
  drawGround(P.ground, n);
  /* 3. sky behind everything */
  gl.disable(gl.CULL_FACE); gl.depthFunc(gl.LEQUAL);
  P.sky.use().f3('uTop', L.top).f3('uHor', L.hor).f3('uFogSun', L.fogSun).f3('uSunDir', L.dir).f3('uFwd3', V.fwd).f3('uRight', V.right).f3('uUp', V.up).f4('uView', V.tx, V.ty, V.dip, 0).f1('uTime', V.time).f1('uNight', L.night).i('uFab', 1);
  gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3);
  /* 4. soft things */
  gl.enable(gl.CULL_FACE); setLit(P.prop).f4('uBend', 0, 0, 0, 0).f4('uFog', 0, 1, 0, 0).m4('uLocal', IDENT).f4('uAnim', 0, 0, 0, 0).f1('uGlowK', L.sunGlow);
  for (const q of R.order) if (q.sky && q.inst.n) { gl.bindVertexArray(q.vao); gl.drawElementsInstanced(gl.TRIANGLES, q.mesh.count, q.mesh.itype, 0, q.inst.n); }
  gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.depthMask(false);
  gl.blendFuncSeparate(gl.ZERO, gl.SRC_COLOR, gl.ZERO, gl.ONE);
  P.decal.use().m4('uVP', V.VP).f4('uBend', V.bx, V.bz, V.k, V.kl).f2('uFwd', V.fx, V.fz).f1('uK', 0.42);
  for (const D of [R.decals, R.trainDecals]) if (D.n) { gl.bindVertexArray(D.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, D.n); }
  if (L.night > 0.02 && R.pools.n) { gl.blendFuncSeparate(gl.DST_COLOR, gl.ONE, gl.ZERO, gl.ONE); P.pool.use().m4('uVP', V.VP).f4('uBend', V.bx, V.bz, V.k, V.kl).f2('uFwd', V.fx, V.fz).f3('uCol', [6.5 * L.night, 3.9 * L.night, 1.5 * L.night]); gl.bindVertexArray(R.pools.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, R.pools.n); }
  gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
  setLit(P.puff).f3('uRight', V.right).f3('uUp', V.up).i('uCot', 6);
  if (R.clouds.n) { P.puff.f1('uFlat', 1); gl.bindVertexArray(R.clouds.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, R.clouds.n); }
  if (R.puffs.n) { P.puff.f1('uFlat', 0); gl.bindVertexArray(R.puffs.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, R.puffs.n); }
  Lint.draw(P, V, L);
  gl.disable(gl.BLEND); gl.depthMask(true);
  /* 5. lens and print */
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.fms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.fcol); gl.blitFramebuffer(0, 0, T.w, T.h, 0, 0, T.w, T.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, T.fms); gl.invalidateFramebuffer(gl.FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
  gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(null);
  const lens = (p) => p.f4('uLens', V.lens[0], V.lens[1], V.lens[2], V.lens[3]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, T.fhalf); gl.viewport(0, 0, T.hw, T.hh); bindTex(0, gl.TEXTURE_2D, T.col); lens(P.half.use().i('uS', 0).f2('uPx', 1 / T.w, 1 / T.h)); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, T.fblur); bindTex(0, gl.TEXTURE_2D, T.half); P.dof.use().i('uS', 0).f2('uPx', 1 / T.hw, 1 / T.hh).f1('uMax', Math.max(2.5, T.hh * 0.0125)); gl.drawArrays(gl.TRIANGLES, 0, 3);
  bindTex(1, gl.TEXTURE_2D, T.blur); gl.generateMipmap(gl.TEXTURE_2D);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); bindTex(0, gl.TEXTURE_2D, T.col);
  lens(P.final.use().i('uS', 0).i('uB', 1)).f2('uPx', 1 / T.w, 1 / T.h).f4('uGrade', L.exp, 0.46, 1.16, 0.045).f3('uTintLo', L.lo).f3('uTintHi', L.hi).f1('uSeed', (V.time * 60) % 97).f1('uDof', GLX.hdr ? 1 : 0); /* the lens needs depth, which only fits in a float target */
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

/* ---- 65-air.js ---- */
/* ---------- things in the air: steam, clouds, the button in the sky ---------- */
const Air = {
  steam: [], next: 0, seq: 0,
  init() {
    /* sun and moon are both sewn on */
    const mk = (a, thr, glow) => { const b = new MB(); b.push(m4.rotX(-Math.PI / 2)); b.mat({ a, fab: FAB.SMOOTH, gloss: 0.35, sheen: 0.2, glow }); b.button(1, 0.16, { seg: 40, thread: null });
      const hd = 0.235, P = [0, 1, 2, 3].map((k) => { const t = (k / 4) * TAU + Math.PI / 4; return [Math.cos(t) * hd, 0.115, Math.sin(t) * hd]; }); b.mat({ a: thr, fab: FAB.THREAD, sheen: 0.8, glow: glow * 0.5 });
      for (const dx of [-0.03, 0.03]) { b.stitch(v3.add(P[0], [dx, 0, 0]), v3.add(P[2], [dx, 0, 0]), [0, 1, 0], 0.035, 0.06); b.stitch(v3.add(P[1], [dx, 0.02, 0]), v3.add(P[3], [dx, 0.02, 0]), [0, 1, 0], 0.035, 0.07); }
      b.pop(); return b.build(); };
    this.sun = addProto('sun', mk('#ffc857', '#d9452b', 1), { cap: 1, dynamic: true, shadow: false, sky: true }); this.moon = addProto('moon', mk('#e9e4ff', '#6f66b8', 0.5), { cap: 1, dynamic: true, shadow: false, sky: true });
    /* each cloud is a handful of cotton-wool balls with a flat bottom */
    const r = makeRng(12, 3); this.cl = Array.from({ length: 9 }, (_, k) => { const n = r.int(3, 4), b = []; for (let q = 0; q < n; q++) b.push([(q - (n - 1) / 2) * 0.62 + r.range(-0.08, 0.08), 0, r.range(0.50, 0.66), r.int(0, 3), r() * 6]); for (let q = 0; q < n - 1; q++) b.push([(q - (n - 2) / 2) * 0.60 + r.range(-0.12, 0.12), r.range(0.26, 0.46), r.range(0.42, 0.58), r.int(0, 3), r() * 6]); return { a: ((k + r() * 0.7) / 9 - 0.5) * 2.9, e: r.range(0.10, 0.25), s: r.range(8.5, 15), b, drift: r.range(0.0011, 0.0024) }; });
  },
  place(J, L, dt) {
    const V = J.V, P = R.puffs; P.clear();
    /* steam: a puff every quarter wheel-turn, carried back over the coaches */
    const beat = JOINT / 4; if (J.s - this.next > 40 || this.next > J.s + 40) this.next = J.s;
    while (this.next <= J.s) { this.seq++; const h = hash2(this.seq, 3, 71), g = hash2(this.seq, 4, 71), c = V.chim; this.steam.push({ x: c[0], y: c[1], z: c[2] + V.zb, vx: -1.5 + (h - 0.5) * 1.0, vy: 3.6 + g * 0.9, age: 0, life: 2.1 + h * 0.9, size: 0.46 + g * 0.2, spin: h * 6, w: (g - 0.5) * 1.4, v: this.seq & 3, big: this.seq % 4 === 0 ? 1.25 : 1 }); this.next += beat; }
    this.steam = this.steam.filter((p) => (p.age += dt) < p.life);
    for (const p of this.steam) { const f = p.age / p.life; p.vy += (0.55 - p.vy) * dt * 1.6; p.x += (p.vx + 0.35 * Math.sin(p.spin + p.age * 2)) * dt; p.y += p.vy * dt; p.z += SPEED * 0.45 * Math.exp(-p.age * 1.3) * dt * V.fz; p.x += SPEED * 0.45 * Math.exp(-p.age * 1.3) * dt * V.fx; const s = p.size * p.big * (0.6 + 1.75 * Math.pow(f, 0.6)) * (1 - 0.75 * smooth(0.72, 1, f)), al = smooth(0, 0.05, f) * (1 - smooth(0.82, 1, f)); P.push(p.x, p.y, p.z - V.zb, s, p.spin + p.w * p.age, p.v, al * 0.96, 0); }
    /* farthest first */
    this.sort(P, V);
    /* clouds hang in the backdrop, not in the world, so they never run out */
    const C = R.clouds; C.clear(); const base = Math.atan2(V.fx, V.fz), D = 190;
    for (const c of this.cl) { let a = mod(c.a + J.t * c.drift - base + Math.PI, TAU) - Math.PI; const w = 1.75; a = mod(a + w, 2 * w) - w; const A = base + a, e = c.e - V.dip * 0.80, X = V.eye[0] + Math.sin(A) * D, Y = V.eye[1] + e * D, Z = V.eye[2] + Math.cos(A) * D; for (const [dx, dy, q, v, sp] of c.b) C.push(X + Math.cos(A) * dx * c.s, Y + dy * c.s, Z - Math.sin(A) * dx * c.s, q * c.s, sp, v, 1 - 0.55 * L.night, dy * 1.6 - 0.35); }
    /* the sun button keeps to its own part of the sky; the moon has the other */
    this.sun.inst.clear(); this.moon.inst.clear();
    const hang = (q, az, el, size, show) => { if (show < 0.01) return; const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180 - 0.30 - (1 - show) * 0.35, D2 = 230, p = [V.eye[0] + Math.sin(a) * D2, V.eye[1] + Math.tan(e) * D2, V.eye[2] + Math.cos(a) * D2], f = v3.norm(v3.sub(V.eye, p)), x = v3.norm(v3.cross([0, 1, 0], v3.mul(f, -1))), y = v3.cross(v3.mul(f, -1), x), t = 0.12, c = Math.cos(t), s = Math.sin(t); q.inst.push(m4.basis(v3.mul(v3.add(v3.mul(x, c), v3.mul(y, s)), size), v3.mul(v3.sub(v3.mul(y, c), v3.mul(x, s)), size), v3.mul(v3.mul(f, -1), size), p)); };
    hang(this.sun, L.sunAz, L.sunEl, 13, 1 - L.night); hang(this.moon, 15, 8.6, 9.5, smooth(0.5, 1, L.night));
  },
  sort(P, V) { const n = P.n, o = Array.from({ length: n }, (_, k) => k), d = P.d, key = (k) => (d[k * 8] - V.eye[0]) * V.fwd[0] + (d[k * 8 + 1] - V.eye[1]) * V.fwd[1] + (d[k * 8 + 2] - V.eye[2]) * V.fwd[2]; const kk = o.map(key); o.sort((a, b) => kk[b] - kk[a]); const c = d.slice(0, n * 8); o.forEach((k, q) => d.set(c.subarray(k * 8, k * 8 + 8), q * 8)); },
};

/* ---- 70-view.js ---- */
/* ---------- light and camera ---------- */
const dirOf = (az, el) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)]; };
function lightOf(c) {
  const d = dirOf(c.az, c.el), warm = mix3(c.hor, c.sun, 0.32);
  return { dir: d, sunAz: c.saz ?? c.az, sunEl: c.sel ?? 13, sunGlow: c.night > 0.5 ? 0.85 : 1.5, sun: c.sun, sky: c.sky, gnd: c.gnd, top: c.top, hor: c.hor, fogSun: warm.map((v) => Math.min(v * 1.25, 1.7)), fog: c.fog, night: c.night, glow: 0.28 + 2.9 * c.night, lamp: [2.5, 1.65, 0.8], thr: c.thrL, exp: c.exp,
    lo: c.night > 0.5 ? [0.004, 0.0, 0.022] : [0.012, 0.004, 0.012], hi: c.night > 0.5 ? [0, 0, 0] : [0.008, 0.002, -0.012] };
}
const LIGHTS = COUNTRIES.map(lightOf);

/* the lighting changes like a theatre cue as the train goes through a hoop: down, across, and up again */
function lightAt(z) {
  const n = Atlas.index(z), a = Atlas.begin(n), b = Atlas.begin(n + 1), W = 30; let i = n, j = n, t = 0;
  if (n > 0 && z - a < W) { i = n - 1; t = 0.5 + 0.5 * (z - a) / W; } else if (b - z < W) { j = n + 1; t = 0.5 - 0.5 * (b - z) / W; }
  const A = LIGHTS[Atlas.kind(i)], B = LIGHTS[Atlas.kind(j)]; if (i === j) return { ...A, n, mix: 0, dip: 1 };
  t = smooth(0, 1, t); const dip = Math.pow(Math.abs(2 * t - 1), 0.8), first = t < 0.5, M = first ? A : B, m = (k) => mix3(A[k], B[k], t), s = (k) => lerp(A[k], B[k], t);
  return { dir: M.dir, sunAz: M.sunAz, sunEl: M.sunEl, sunGlow: M.sunGlow, sun: scale3(M.sun, dip), sky: scale3(m('sky'), 1 + 0.35 * (1 - dip)), gnd: m('gnd'), top: m('top'), hor: m('hor'), fogSun: mix3(m('hor'), M.fogSun, dip), fog: m('fog'),
    night: s('night'), glow: s('glow'), lamp: A.lamp, thr: A.thr.map((c, k) => mix3(c, B.thr[k], t)), exp: s('exp'), dip, lo: m('lo'), hi: m('hi'), n, mix: t };
}

/* fixed distance, above and behind, a little off the right-hand rail */
const CAM = { back: 30.5, up: 17.2, side: 8.6, focus: -12 };
function viewAt(J, W, H) {
  const V = J.V, L = J.line, sF = J.s + CAM.focus, asp = W / H;
  const F = L.at(sF), a = L.at(sF - 13), b = L.at(sF + 17), th = Math.atan2(b[0] - a[0], b[2] - a[2]), S = Math.sin(th), C = Math.cos(th);
  /* narrow windows lose the sides first, so open the lens to keep the coaches and the line ahead */
  const tall = smooth(1.15, 0.5, asp), wide = smooth(2.3, 3.7, asp); let fov = lerp(43, 64, tall) - 4 * wide;
  const side = CAM.side * lerp(1, 0.62, tall);
  const eye = [F[0] + C * side - S * CAM.back, F[1] + CAM.up, F[2] - S * side - C * CAM.back];
  const T = L.at(sF + lerp(7.5, 7, tall)), look = [T[0], T[1] + lerp(0.5, 0, tall) - 1.5 * wide, T[2]];
  if (DEBUG && window.__cam) { const c = window.__cam, G = L.at(J.s + (c.s || 0)), H2 = L.heading(J.s + (c.s || 0)), r = (v) => [G[0] + Math.cos(H2) * v[0] + Math.sin(H2) * v[2], G[1] + v[1], G[2] - Math.sin(H2) * v[0] + Math.cos(H2) * v[2]]; const e = r(c.eye), l = r(c.look); for (let k = 0; k < 3; k++) { eye[k] = e[k]; look[k] = l[k]; } if (c.fov) fov = c.fov; }
  V.zb = Math.floor(F[2] / 96) * 96;
  V.eye = [eye[0], eye[1], eye[2] - V.zb]; V.F = [F[0], F[1], F[2] - V.zb]; V.Fabs = F;
  const f = v3.norm(v3.sub(look, eye)); V.fwd = f;
  V.right = v3.norm(v3.cross([0, 1, 0], f)); V.up = v3.cross(f, V.right);
  const hl = Math.hypot(f[0], f[2]); V.fx = f[0] / hl; V.fz = f[2] / hl;
  const fr = (fov * Math.PI) / 180; V.ty = Math.tan(fr / 2); V.tx = V.ty * asp; V.spread = Math.max(0.9, V.tx * 1.25);
  V.VP = m4.mul(m4.persp(fr, asp, 1.2, 420), m4.look(V.eye, f, [0, 1, 0]));
  V.bx = V.F[0]; V.bz = V.F[2]; V.k = 0.00125; V.kl = 0.00075; V.dip = 0.30;
  V.lens = DEBUG && window.__cam ? [0, 400, 0, 0] : [17, 72, 1.1, 0.62];
  /* height window sits ahead of the camera */
  const cx = F[0] + V.fx * 72, cz = F[2] + V.fz * 72; V.look = [cx, cz];
  return V;
}
/* everything that depends on where the world window has got to */
function bindWorld(J) {
  const V = J.V, zb = V.zb, r = V.relief, q0 = [QS * zb, QC * zb], n = [Math.floor(q0[0]), Math.floor(q0[1])];
  V.hx0 = r.ix - 128; V.hz0 = r.iz - 128; V.cn = [mod(n[0], 64), mod(n[1], 64)]; V.cq = [q0[0] - n[0], q0[1] - n[1]];
  V.warp = [(zb * 0.067) % TAU, (zb * 0.053) % TAU, (zb * 0.113) % TAU];
  V.wave = waveAt(J.t, zb);
}
const waveAt = (t, zb) => [(t * 0.9) % TAU, (zb * 0.19 - t * 0.7) % TAU, (zb * 0.11 + t * 0.5) % TAU];
/* same swell, for boats */
function swell(x, z, t) { const s = [Math.sin(x * 0.23 + t * 0.9), Math.sin(z * 0.19 - t * 0.7), Math.sin((x + z) * 0.11 + t * 0.5)]; return s[0] * 0.34 + s[1] * 0.34 + s[2] * 0.46; }

function shadowView(J, L) {
  const V = J.V, d = L.dir, el = d[1], c = [V.F[0] + V.fx * 40, 0, V.Fabs[2] + V.fz * 40];
  const z = v3.mul(d, -1), x = v3.norm(v3.cross([0, 1, 0], z)), y = v3.cross(z, x), hw = 74, hh = 74 * el + 20, S = R.shadow.size;
  /* step in whole texels so shadow edges don't crawl */
  const tx = (2 * hw) / S, ty = (2 * hh) / S, lx = Math.round(v3.dot(c, x) / tx) * tx, ly = Math.round(v3.dot(c, y) / ty) * ty, lz = v3.dot(c, z);
  const o = v3.add(v3.add(v3.mul(x, lx), v3.mul(y, ly)), v3.mul(z, lz)); o[2] -= V.zb;
  const vm = new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -v3.dot(x, o), -v3.dot(y, o), -v3.dot(z, o), 1]);
  V.shM = m4.mul(m4.ortho(hw, hh, -120, 120), vm); V.shBias = 0.0005; V.shOff = 0.05;
}

/* ---- 80-audio.js ---- */
/* ---------- sound ----------
   Nothing here exists until the viewer asks for it. Every sound is computed, and everything keeps
   time with the railway: one rail joint is one beat, so the wheels, the needles and the band agree. */
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

/* one tune per country: [bass, four-note voicing] a bar, and the notes a melody may use */
const SONGS = {
  [K.MEADOW]: { chords: [[43, 59, 62, 67, 71], [40, 59, 62, 64, 67], [48, 60, 62, 64, 67], [42, 57, 62, 66, 69], [43, 59, 62, 67, 71], [47, 57, 59, 62, 66], [48, 60, 62, 64, 67], [38, 57, 62, 67, 69]], scale: [67, 69, 71, 74, 76, 79, 81, 83],
    pick: [0, 2, 3, 1, 2, 3, 1, 2], arp: 'uke', lead: 'box', pad: 0.55, swing: 0.10, rev: 0.22, air: { birds: 1, wind: 0.10 } },
  [K.CORDUROY]: { chords: [[38, 57, 62, 66, 69], [38, 55, 60, 64, 67], [43, 55, 59, 62, 67], [38, 57, 62, 66, 69], [35, 54, 59, 62, 66], [43, 55, 59, 62, 67], [40, 55, 59, 62, 64], [33, 55, 57, 62, 64]], scale: [62, 64, 66, 69, 71, 74, 76, 78],
    pick: [3, 1, 2, 3, 0, 2, 3, 1], arp: 'uke', lead: 'reed', pad: 0.65, swing: 0.16, rev: 0.16, air: { birds: 0.35, wind: 0.18 } },
  [K.CANYON]: { chords: [[33, 57, 60, 64, 69], [33, 57, 60, 64, 67], [41, 57, 60, 65, 69], [40, 56, 59, 64, 68], [33, 57, 60, 64, 69], [43, 55, 59, 62, 67], [41, 53, 57, 60, 65], [40, 56, 59, 62, 64]], scale: [69, 72, 74, 76, 79, 81, 84, 86],
    pick: [0, -1, 1, 2, -1, 3, 2, -1], arp: 'gut', lead: 'whistle', pad: 0.5, swing: 0, rev: 0.5, air: { wind: 0.75 } },
  [K.VELVET]: { chords: [[36, 58, 62, 63, 67], [41, 57, 60, 63, 67], [34, 57, 60, 62, 65], [39, 55, 58, 62, 65], [33, 55, 60, 63, 67], [38, 54, 57, 60, 63], [43, 53, 57, 58, 62], [31, 53, 59, 63, 65]], scale: [67, 70, 72, 74, 77, 79, 82, 84],
    pick: [-1, 0, 2, -1, 3, -1, 1, 2], arp: 'vibes', lead: 'vibes', pad: 0.45, swing: 0.20, rev: 0.34, brush: 1, air: { crickets: 1 } },
  [K.SEA]: { chords: [[36, 55, 60, 64, 67], [35, 55, 59, 62, 67], [33, 55, 60, 64, 69], [40, 55, 59, 62, 64], [41, 53, 57, 60, 64], [40, 55, 60, 64, 67], [38, 57, 60, 62, 65], [43, 55, 60, 62, 67]], scale: [67, 69, 72, 74, 76, 79, 81, 84],
    pick: [0, 1, 2, 3, 2, 1, 3, 2], arp: 'uke', lead: 'reed', pad: 0.8, swing: 0.06, rev: 0.30, air: { waves: 1, gulls: 1, wind: 0.15 } },
  [K.WOOL]: { chords: [[33, 56, 61, 64, 69], [42, 57, 61, 64, 66], [38, 57, 61, 62, 66], [40, 56, 59, 61, 64], [33, 56, 61, 64, 69], [37, 56, 59, 61, 64], [38, 57, 61, 64, 66], [40, 57, 59, 64, 71]], scale: [69, 71, 73, 76, 78, 81, 83, 85],
    pick: [3, 1, 2, 0, 3, 2, 1, 2], arp: 'box', lead: 'box', pad: 0.7, swing: 0.04, rev: 0.42, bells: 1, air: { wind: 0.5 } },
};
/* bar-long rhythms a melody can be cut from, in beats: [start, length] */
const PHRASES = [[[0, 1.5], [1.5, 0.5], [2, 2]], [[0, 1], [1, 1], [2, 1.5], [3.5, 0.5]], [[0.5, 0.5], [1, 1], [2.5, 0.5], [3, 1]], [[0, 0.5], [0.5, 0.5], [1, 1], [2, 2]], [[0, 3]], [[1, 0.5], [1.5, 0.5], [2, 0.5], [2.5, 1.5]]];

const Sound = {
  on: false, ctx: null, ready: false, lost: false, weights: {},

  /* ---- instruments, rendered once into short buffers ---- */
  buffer(sec, fn, ch = 1) { const sr = this.ctx.sampleRate, n = Math.floor(sec * sr), b = this.ctx.createBuffer(ch, n, sr); for (let c = 0; c < ch; c++) fn(b.getChannelData(c), sr, n, c); return b; },
  strings(f, sec, bright, damp, seed) { /* a plucked string, by Karplus and Strong */
    const sr = this.ctx.sampleRate, N = Math.round(sr / f - 0.5), b = this.buffer(sec, (y, _, n) => {
      const r = makeRng(seed, 1), d = new Float32Array(N); let lp = 0, mean = 0; for (let k = 0; k < N; k++) { lp += ((r() * 2 - 1) - lp) * bright; d[k] = lp; mean += lp; } mean /= N;
      const c = new Float32Array(N), off = Math.floor(N * 0.22); let top = 0; for (let k = 0; k < N; k++) { c[k] = (d[k] - mean) - 0.85 * (d[(k + off) % N] - mean); top = Math.max(top, Math.abs(c[k])); }
      let p = 0, body = 0; for (let k = 0; k < n; k++) { const v = c[p] / top, q = (p + 1) % N; c[p] = (c[p] * 0.5 + c[q] * 0.5) * damp; p = q; body += (v - body) * 0.35; y[k] = (v * 0.45 + body * 0.75) * Math.min(1, k / 40) * Math.min(1, (n - k) / 2000); }
    });
    return { b, f: sr / (N + 0.5) };
  },
  chime(f, sec, parts) { return { f, b: this.buffer(sec, (y, sr, n) => { for (const [m, a, t] of parts) { const w = (TAU * f * m) / sr; if (f * m > sr * 0.45) continue; for (let k = 0; k < n; k++) y[k] += Math.sin(w * k) * a * Math.exp(-k / (t * sr)); } for (let k = 0; k < n; k++) y[k] *= Math.min(1, k / 30) * Math.min(1, (n - k) / 2000); }) }; },
  *craft() {
    const B = (this.B = {});
    B.noise = this.buffer(4, (y, sr, n, c) => { const r = makeRng(5, c); for (let k = 0; k < n; k++) y[k] = r() * 2 - 1; }, 2); yield;
    B.uke = [this.strings(130.8, 1.9, 0.55, 0.9955, 3), this.strings(261.6, 1.6, 0.6, 0.9945, 4)]; yield;
    B.gut = [this.strings(98, 2.8, 0.35, 0.9975, 6), this.strings(196, 2.4, 0.4, 0.9970, 7)]; yield;
    B.box = [this.chime(523.25, 2.2, [[1, 0.6, 0.55], [2.0, 0.12, 0.3], [3.01, 0.10, 0.16], [6.27, 0.10, 0.05]]), this.chime(1046.5, 1.8, [[1, 0.6, 0.42], [2.0, 0.1, 0.2], [6.27, 0.05, 0.03]])]; yield;
    B.vibes = [this.chime(261.6, 2.8, [[1, 0.6, 0.9], [4, 0.16, 0.24], [10, 0.05, 0.03]]), this.chime(523.25, 2.4, [[1, 0.6, 0.75], [4, 0.13, 0.16], [9.9, 0.04, 0.02]])]; yield;
    /* felt on thread on wood: what a wheel makes of a stitch */
    B.clack = [0, 1, 2, 3].map((v) => this.buffer(0.16, (y, sr, n) => { const r = makeRng(9, v); let a = 0, b = 0; for (let k = 0; k < n; k++) { const t = k / sr, w = r() * 2 - 1; a += (w - a) * 0.22; b += (a - b) * 0.10; y[k] = (a - b) * 2.3 * Math.exp(-t * 90) + Math.sin(TAU * (92 + v * 7) * t * (1 - t * 1.4)) * 0.62 * Math.exp(-t * 34) * Math.min(1, k / 20); } }));
    B.chuff = this.buffer(0.22, (y, sr, n) => { const r = makeRng(9, 77); let a = 0, b = 0; for (let k = 0; k < n; k++) { const t = k / sr; a += ((r() * 2 - 1) - a) * 0.16; b += (a - b) * 0.02; y[k] = (a - b) * 2.4 * Math.min(1, t / 0.012) * Math.exp(-t * 21); } });
    B.tick = this.buffer(0.09, (y, sr, n) => { const r = makeRng(9, 78); for (let k = 0; k < n; k++) { const t = k / sr; y[k] = (Math.sin(TAU * 2350 * t) * 0.35 + Math.sin(TAU * 3720 * t) * 0.2 + (r() * 2 - 1) * 0.2) * Math.exp(-t * 130); } });
    B.bell = this.buffer(0.5, (y, sr, n) => { for (const [f, a] of [[4120, 0.3], [5230, 0.28], [6610, 0.2], [7480, 0.14]]) for (let k = 0; k < n; k++) y[k] += Math.sin((TAU * f * k) / sr) * a * Math.exp((-k / sr) * (15 + f / 900)) * Math.min(1, k / 60); }); yield;
    /* a small soft room, lined with cloth */
    const c = this.ctx, ir = this.buffer(2.4, (y, sr, n, q) => { const r = makeRng(5, 20 + q); let lp = 0; for (let k = 0; k < n; k++) { const t = k / sr; lp += ((r() * 2 - 1) - lp) * lerp(0.55, 0.10, Math.min(1, t / 1.2)); y[k] = lp * Math.exp(-t * 2.7) * Math.min(1, t / 0.012); } }, 2);
    this.wet.buffer = ir; yield;
    /* air: one loop of noise, through three windows */
    const nz = c.createBufferSource(); nz.buffer = B.noise; nz.loop = true; this.loops = { nz };
    const band = (type, f, q, dest) => { const fl = c.createBiquadFilter(), g = c.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; nz.connect(fl); fl.connect(g); g.connect(dest); return { fl, g }; };
    this.wind = band('bandpass', 420, 0.8, this.airBus); this.waves = band('lowpass', 620, 0.3, this.airBus); this.roll = band('lowpass', 150, 0.6, this.trainBus); this.roll.g.gain.value = 0.17;
    const lfo = (f, depth, param) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.value = depth; o.connect(g); g.connect(param); o.start(); return o; };
    this.loops.a = lfo(0.13, 190, this.wind.fl.frequency); this.loops.b = lfo(0.11, 260, this.waves.fl.frequency); nz.start();
    this.trem = c.createGain(); this.trem.gain.value = 0.82; this.trem.connect(this.music); this.loops.c = lfo(4.6, 0.18, this.trem.gain);
    this.ready = true;
  },
  rig(ctx) {
    this.ctx = ctx; const g = (v, to) => { const x = ctx.createGain(); x.gain.value = v; if (to) x.connect(to); return x; };
    this.lim = ctx.createDynamicsCompressor(); this.lim.threshold.value = -15; this.lim.knee.value = 12; this.lim.ratio.value = 5; this.lim.attack.value = 0.004; this.lim.release.value = 0.18; this.master = g(0, ctx.destination); this.lim.connect(this.master);
    this.music = g(0.62, this.lim); this.trainBus = g(0.92, this.lim); this.airBus = g(0.62, this.lim);
    this.wet = ctx.createConvolver(); this.wetOut = g(0.9, this.lim); this.wet.connect(this.wetOut); this.send = g(0.25, this.wet); this.music.connect(this.send); this.far = g(0.6, this.wet); this.far.connect(this.lim);
  },

  /* ---- playing one note ---- */
  hit(buf, t, v, { rate = 1, pan = 0, to = this.trainBus, cut = 0 } = {}) {
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = buf; s.playbackRate.value = rate; g.gain.value = v; s.connect(g); let o = g;
    if (cut) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; o.connect(f); o = f; } if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; o.connect(p); o = p; } o.connect(to); s.start(t); return { s, g };
  },
  pluck(kind, m, t, v, len, pan) {
    const L = this.B[kind], f = hz(m), i = L.length > 1 && f > L[1].f * 0.8 ? 1 : 0, n = this.hit(L[i].b, t, v, { rate: f / L[i].f, pan, to: kind === 'vibes' ? this.trem : this.music }); if (len) n.g.gain.setTargetAtTime(0, t + len, 0.09);
  },
  tone(t, len, f, v, { type = 'triangle', a = 0.05, r = 0.2, cut = 1600, det = 0, to = this.music, vib = 0, pan = 0, bend = 0 } = {}) {
    const c = this.ctx, g = c.createGain(), fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = cut; fl.Q.value = 0.4; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, Math.max(t + a, t + len)); g.gain.linearRampToValueAtTime(0, t + len + r);
    for (const d of det ? [-det, det] : [0]) { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f * (bend ? 1 - bend : 1), t); if (bend) o.frequency.exponentialRampToValueAtTime(f, t + 0.09); o.detune.value = d; if (vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.3; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(vib, t + Math.min(0.5, len)); l.connect(lg); lg.connect(o.detune); l.start(t); l.stop(t + len + r + 0.05); } o.connect(fl); o.start(t); o.stop(t + len + r + 0.05); }
    fl.connect(g); if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(to); } else g.connect(to);
  },
  lead(kind, m, t, v, len) {
    if (kind === 'whistle') { this.tone(t, len * 0.92, hz(m), v * 0.125, { type: 'sine', a: 0.07, r: 0.16, cut: 5000, vib: 22, bend: 0.03 }); return; }
    if (kind === 'reed') { this.tone(t, len * 0.86, hz(m), v * 0.10, { type: 'sawtooth', a: 0.05, r: 0.10, cut: 1500 + 500 * v, det: 5, vib: 6 }); return; }
    this.pluck(kind, kind === 'box' && m < 79 ? m + 12 : m, t, v * (kind === 'vibes' ? 0.42 : 0.36), 0, 0.18);
  },

  /* ---- the score, one beat at a time ---- */
  beat(k, t, dt, J) {
    const S = this, bar = Math.floor(k / 4), q = k - bar * 4;
    if (q === 0 || !this.song) { /* the band changes tune on the first bar line after a hoop */
      const n = Atlas.index(J.line.Z(k * JOINT)); if (this.n !== n) { this.n = n; this.bar0 = bar; this.song = SONGS[Atlas.kind(n)]; this.motif = null; } this.left = Math.floor((Atlas.begin(n + 1) - J.line.Z(k * JOINT)) / 24);
      const b = bar - this.bar0, g = this.song, ch = g.chords[mod(b, 8)], r = (this.r = makeRng(this.n * 64 + b, 505)); this.ch = ch; const bl = dt * 4;
      this.send.gain.setTargetAtTime(g.rev, t, 0.6);
      /* pad: soft reeds breathing behind everything */
      for (let w = 1; w < 5; w++) S.tone(t + 0.02 * w, bl * 0.93, hz(ch[w] - (w > 2 ? 12 : 0)), 0.034 * g.pad, { type: g.lead === 'reed' ? 'sawtooth' : 'triangle', a: bl * 0.28, r: bl * 0.35, cut: g.lead === 'reed' ? 620 : 900, det: 5, pan: (w - 2.5) * 0.28 });
      /* a two-bar tune, answered, then turned round at the end of eight */
      if (b % 2 === 0) { const turn = Math.floor(b / 2) % 4; if (!this.motif || turn === 0) this.motif = { a: r.pick(PHRASES), b: r.pick(PHRASES), start: r.int(2, 5), steps: Array.from({ length: 10 }, () => r.pick([-1, 1, 1, -1, 2, -2, 0])) }; this.turn = turn; }
      const rest = b < 2 || this.left < 1 || (this.turn === 3 && b % 2) || (g.lead === 'whistle' && this.turn % 2 === 1); this.tune = [];
      if (!rest) { const M = this.motif, P = b % 2 ? M.b : M.a; let deg = M.start + (this.turn === 2 ? 2 : 0) + (b % 2 ? -1 : 0); P.forEach(([s, l], w) => { deg = clamp(deg + (w ? M.steps[(w + (b % 2) * 5) % 10] : 0), 0, g.scale.length - 1); let m = g.scale[deg]; if (s === 0 || w === P.length - 1) m = this.near(m, ch); this.tune.push([s, l, m]); }); }
      if (b === 0) this.curtain(t, dt);
    }
    const g = this.song, r = this.r, b = bar - this.bar0, ch = this.ch, sw = g.swing * dt, hum = () => (r() - 0.5) * 0.010;
    /* bass: root, then fifth */
    if (q === 0 || q === 2 || (g.brush && q % 2 === 1 && b > 0)) { const m = q === 0 ? ch[0] : q === 2 ? ch[0] + 7 : ch[0] + (q === 1 ? 12 : 5); this.tone(t, dt * (g.brush ? 0.7 : 1.1), hz(m < 31 ? m + 12 : m), 0.115 * (q === 0 ? 1 : 0.7), { type: 'triangle', a: 0.012, r: 0.22, cut: 420 }); }
    /* picking, in quavers */
    if (b > 0 || g.arp === 'vibes') for (const e of [0, 1]) { const i = g.pick[q * 2 + e]; if (i < 0 || r.chance(0.08)) continue; const oct = g.arp === 'box' ? 12 : g.arp === 'gut' ? -12 : 0, v = (g.arp === 'box' ? 0.15 : g.arp === 'vibes' ? 0.20 : g.arp === 'gut' ? 0.34 : 0.31) * (e ? 0.72 : 1) * r.range(0.82, 1.1) * (this.left < 1 ? 0.6 : 1); this.pluck(g.arp, ch[1 + i] + oct, t + (e ? dt / 2 + sw : 0) + hum(), v, 0, e ? 0.32 : -0.28); }
    for (const [s, l, m] of this.tune) if (Math.floor(s) === q) { const f = s - q; this.lead(g.lead, m, t + f * dt + (f === 0.5 ? sw : 0) + hum(), r.range(0.85, 1.05), l * dt); }
    if (g.brush) { this.hit(this.B.chuff, t + (q % 2 ? 0 : dt / 2 + sw), 0.10, { rate: 2.6, to: this.music }); if (q % 2) this.hit(this.B.chuff, t, 0.13, { rate: 1.9, to: this.music }); }
    if (g.bells) for (const e of [0, 0.5]) this.hit(this.B.bell, t + e * dt + hum(), (e ? 0.022 : 0.036) * (q % 2 ? 0.8 : 1), { rate: r.range(0.94, 1.05), to: this.music, pan: 0.2 });
    this.nature(t, dt, r);
  },
  near(m, ch) { let best = m, d = 99; for (let o = 0; o <= 36; o += 12) for (let w = 1; w < 5; w++) { const c = ch[w] + o, e = Math.abs(c - m); if (e < d) { d = e; best = c; } } return best; },
  /* the hoop: a run of chimes, like a curtain going up */
  curtain(t, dt) { const s = this.song.scale; for (let k = 0; k < 12; k++) this.pluck('box', s[k % s.length] + 12 * (1 + Math.floor(k / s.length)) - (k < 4 ? 0 : 0), t + k * dt * 0.125, 0.05 + 0.006 * k, 0, -0.6 + k * 0.1); },

  /* ---- birds, crickets, gulls ---- */
  nature(t, dt, r) {
    const W = this.weights, at = () => t + r() * dt;
    if (r.chance(0.42 * (W.birds || 0))) { const p = r.range(-0.8, 0.8), f = r.range(2600, 4300), n = r.int(2, 5), kind = r.int(0, 2); let q = at(); for (let k = 0; k < n; k++) { this.chirp(q, f * r.range(0.94, 1.06), kind === 0 ? 1.35 : kind === 1 ? 0.72 : 1.12, 0.055, 0.125 * W.birds, p); q += kind === 2 ? 0.075 : 0.12; } }
    if ((W.crickets || 0) > 0.05) for (const [f, p, o] of [[4350, -0.5, 0], [4720, 0.55, 0.5]]) if (r.chance(0.85)) for (let k = 0; k < 3; k++) this.chirp(t + dt * o + k * 0.034, f, 1, 0.022, 0.075 * W.crickets, p);
    if (r.chance(0.10 * (W.gulls || 0))) { const p = r.range(-0.7, 0.7), n = r.int(2, 4); let q = at(); for (let k = 0; k < n; k++) { this.chirp(q, r.range(1250, 1450), 0.66, 0.20, 0.055 * W.gulls, p, 'triangle'); q += 0.27 + r() * 0.05; } }
  },
  chirp(t, f, to, len, v, pan, type = 'sine') { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * 0.25); g.gain.linearRampToValueAtTime(0, t + len); o.connect(g); let q = g; if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); q = p; } q.connect(this.far); o.start(t); o.stop(t + len + 0.02); },

  /* two short, one long */
  whistle(t) { for (const [d, l] of [[0, 0.20], [0.34, 0.75]]) for (const [f, v] of [[587, 0.075], [740, 0.055], [880, 0.045]]) this.tone(t + d, l, f, v, { type: 'triangle', a: 0.05, r: 0.16, cut: 2200, det: 4, to: this.far, bend: 0.05 }); this.hit(this.B.chuff, t, 0.12, { to: this.far, rate: 0.8 }); },

  /* everything between two points on the line, given the clock time at which the train reaches s = 0 */
  score(s0, s1, clock, J) {
    const at = (s) => clock + s / SPEED, each = (step, off, fn) => { for (let k = Math.ceil((s0 - off) / step); k * step + off < s1; k++) fn(k, at(k * step + off)); };
    each(JOINT, 0, (k, t) => this.beat(k, t, JOINT / SPEED, J));
    /* each axle over each joint; the guard's van is nearest, so loudest */
    CARS.forEach((c, q) => { const v = Math.pow(0.56, CARS.length - 1 - q); for (const e of [-1, 1]) each(JOINT, c.off + e * c.bogie, (k, t) => this.hit(this.B.clack[mod(k * 3 + q + e, 4)], t, 0.30 * v * (e < 0 ? 1 : 0.74), { rate: 0.94 + 0.12 * hash2(k, q, 88), pan: 0.05 * e, cut: 900 + 1500 * v })); });
    each(JOINT / 4, 0, (k, t) => this.hit(this.B.chuff, t, [0.115, 0.04, 0.075, 0.04][mod(k, 4)], { rate: 0.95 + 0.1 * hash2(k, 1, 89), pan: -0.08 }));
    /* the needles going in and coming out */
    for (const sd of [0, 1]) for (const [x, v] of [[0.5485, 0.05], [0.9515, 0.032]]) each(17, 17 * x - (sd * 2.3 / TAU) * 17 - LEAD - sd * 1.6 - 3.4, (k, t) => this.hit(this.B.tick, t, v, { rate: sd ? 1.12 : 1, pan: sd ? 0.22 : -0.22, to: this.far }));
    /* and a whistle for every hoop */
    for (let n = Atlas.index(J.line.Z(s0)); n <= Atlas.index(J.line.Z(s1)); n++) { const z = Atlas.begin(n) - 14; if (n > 0 && J.line.Z(s0) <= z && J.line.Z(s1) > z) this.whistle(at(s0 + (z - J.line.Z(s0)))); }
  },
  /* the weather of wherever we are */
  weather(z, t, quick) {
    const [n, m, w] = Atlas.blend(z, 40), A = SONGS[Atlas.kind(n)].air, B = SONGS[Atlas.kind(m)].air, W = this.weights, k = quick ? 0.01 : 0.5; for (const x of ['birds', 'crickets', 'gulls', 'wind', 'waves']) W[x] = lerp(A[x] || 0, B[x] || 0, w);
    this.wind.g.gain.setTargetAtTime(W.wind * 0.20, t, k); this.waves.g.gain.setTargetAtTime(W.waves * (0.13 + 0.06 * Math.sin(t * 0.7)), t, k);
  },

  /* ---- running alongside the picture ---- */
  AHEAD: 0.45,
  tick(J) {
    if (!this.on || !this.ready || this.ctx.state !== 'running') { this.upto = null; return; }
    const now = this.ctx.currentTime, clock = now - J.s / SPEED - Math.min(0.18, this.ctx.outputLatency || 0);
    /* follow the picture's clock, but smoothly, so frame jitter never reaches the drums */
    if (this.upto === null || Math.abs(clock - this.clock) > 0.09) { this.clock = clock; this.upto = J.s + (0.06 + now - J.s / SPEED - clock) * SPEED; } else this.clock += (clock - this.clock) * 0.03;
    const to = J.s + this.AHEAD * SPEED; if (to > this.upto) { this.score(this.upto, to, this.clock, J); this.upto = to; }
    if ((this.wx = (this.wx || 0) + 1) % 20 === 1) this.weather(J.V.Fabs[2], now);
  },
  upto: null, clock: 0,
  async play() {
    this.on = true;
    if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; let c = null; try { c = AC ? new AC({ latencyHint: 'balanced' }) : null; } catch (e) { c = null; } if (!c) { this.lost = true; this.on = false; return false; } this.rig(c); const it = this.craft(); const go = () => { if (!it.next().done) setTimeout(go, 0); }; go(); }
    try { await this.ctx.resume(); } catch (e) { /* tried again at the next click */ }
    if (this.on) { const g = this.master.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.95, t + 0.9); }
    return this.on;
  },
  stop() {
    this.on = false; if (!this.ctx) return; const g = this.master.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.35);
    clearTimeout(this.off); this.off = setTimeout(() => { if (!this.on && this.ctx) this.ctx.suspend(); }, 450);
  },
  hush(hidden) { if (!this.ctx) return; if (hidden) { this.upto = null; this.ctx.suspend(); } else if (this.on) this.ctx.resume(); },
};

/* ---- 85-ui.js ---- */
/* ---------- the garment label and the sound button, both woven ---------- */
/* draw something flat, then pull it through a loom: weft rows wander a little, threads catch the light */
function weave(cv, w, h, seed, paint) {
  const d = clamp(window.devicePixelRatio || 1, 1, 3), W = Math.round(w * d), H = Math.round(h * d), a = document.createElement('canvas'); a.width = W; a.height = H; cv.width = W; cv.height = H; cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const c = a.getContext('2d'), o = cv.getContext('2d'), r = makeRng(seed, 17); c.scale(d, d); paint(c, w, h);
  const row = Math.max(2, Math.round(1.4 * d)); for (let y = 0; y < H; y += row) o.drawImage(a, 0, y, W, row, (r() - 0.5) * 0.75 * d, y, W, row);
  o.globalCompositeOperation = 'source-atop'; for (let y = 0; y < H; y += row) { o.fillStyle = `rgba(60,30,10,${0.05 + r() * 0.07})`; o.fillRect(0, y + row - 1, W, Math.max(1, d * 0.5)); o.fillStyle = `rgba(255,255,255,${r() * 0.16})`; o.fillRect(0, y, W, Math.max(1, d * 0.5)); }
  const step = Math.max(2, Math.round(2 * d)); o.fillStyle = 'rgba(60,30,10,.045)'; for (let x = 0; x < W; x += step) o.fillRect(x, 0, 1, H);
}
/* laundry symbols, 16 px square */
const CARE = {
  tub(c, s) { c.beginPath(); c.moveTo(0, 3); c.lineTo(2.6, 14); c.lineTo(13.4, 14); c.lineTo(16, 3); c.stroke(); c.beginPath(); c.moveTo(0.8, 6); c.quadraticCurveTo(3.4, 3.6, 5.6, 6); c.quadraticCurveTo(8, 8.4, 10.4, 6); c.quadraticCurveTo(12.6, 3.6, 15.2, 6); c.stroke(); if (s) { c.beginPath(); for (const x of [6, 8, 10]) { c.moveTo(x + 0.7, 0.2); c.lineTo(x - 0.2, 2.6); } c.stroke(); } },
  tri(c) { c.beginPath(); c.moveTo(8, 1.6); c.lineTo(15.2, 14); c.lineTo(0.8, 14); c.closePath(); c.stroke(); },
  ring(c, s) { c.beginPath(); c.arc(8, 8, 6.6, 0, TAU); c.stroke(); if (s) { c.font = 'bold 8.5px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 8, 8.4); } },
  iron(c, s) { c.beginPath(); c.moveTo(0.8, 13); c.quadraticCurveTo(2, 7.4, 8, 7.4); c.lineTo(12.6, 7.4); c.lineTo(14.6, 13); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(5, 4.2); c.lineTo(12, 4.2); c.lineTo(12.6, 7.4); c.stroke(); for (let k = 0; k < (s || 0); k++) { c.beginPath(); c.arc(6.6 + k * 2.6, 10.4, 0.9, 0, TAU); c.fill(); } },
  box(c, s) { c.strokeRect(1.4, 1.8, 13.2, 12.4); c.beginPath(); if (s === 'o') c.arc(8, 8, 4.8, 0, TAU); if (s === 'drip') for (const x of [5, 8, 11]) { c.moveTo(x, 4.4); c.lineTo(x, 11.6); } if (s === 'line') { c.moveTo(1.4, 2.2); c.quadraticCurveTo(8, 9.6, 14.6, 2.2); } if (s === 'flat') { c.moveTo(4, 8); c.lineTo(12, 8); } c.stroke(); },
  moon(c) { c.beginPath(); c.arc(8, 8, 6.6, 0.9, TAU - 1.2); c.quadraticCurveTo(4.6, 7.4, 12, 13.1); c.stroke(); },
};
const LABELS = { [K.MEADOW]: [['tub', 1], ['tri'], ['box', 'line']], [K.CORDUROY]: [['iron', 3], ['tub'], ['ring', 'F']], [K.CANYON]: [['ring', 'P'], ['tub', 0, 1], ['tri', 0, 1]], [K.VELVET]: [['moon'], ['iron', 0, 1], ['ring', 'P']], [K.SEA]: [['tub'], ['box', 'drip'], ['tri', 0, 1]], [K.WOOL]: [['box', 'o', 1], ['iron', 1], ['box', 'flat']] };
const SERIF = 'Georgia, "Times New Roman", "Noto Serif", serif';

const UI = {
  kind: -1,
  init() {
    const $ = (q) => document.querySelector(q); this.root = $('#ui'); this.label = $('#label'); this.face = $('#label canvas'); this.words = $('#label .words'); this.btn = $('#sound'); this.bf = $('#sound canvas'); if (!this.root) return;
    this.root.hidden = false; this.btn.addEventListener('click', () => this.toggle()); this.btn.addEventListener('pointerenter', () => this.sound(true)); this.btn.addEventListener('pointerleave', () => this.sound(false));
    addEventListener('keydown', (e) => { if ((e.key === 'm' || e.key === 'M') && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) this.toggle(); });
    addEventListener('resize', () => { this.draw(); this.sound(); }); this.sound();
  },
  async toggle() { if (Sound.on) Sound.stop(); else { const p = Sound.play(); this.sound(); await p; } this.sound(); },
  stitches(c, pts, col) { c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = 2; for (const [x, y, u, v] of pts) { c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.stroke(); } },
  sound(hot) {
    const on = Sound.on, b = this.btn; if (hot !== undefined) this.hot = hot; b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on); if (Sound.lost) { b.disabled = true; b.title = 'This browser has no Web Audio'; }
    const text = Sound.lost ? 'No sound' : on ? 'Sound on' : 'Sound off', bg = on ? '#b5301f' : this.hot ? '#fffaf0' : '#f6ecd6', ink = on ? '#fff3dc' : '#9c2718', S = this.scale(0.92);
    weave(this.bf, 138 * S, 48 * S, on ? 5 : 6, (c) => {
      c.scale(S, S); c.fillStyle = bg; c.fillRect(6, 3, 126, 42); c.fillStyle = on ? '#f3c24a' : '#b5301f'; c.fillRect(6, 7, 126, 1.6); c.fillRect(6, 39.4, 126, 1.6);
      c.fillStyle = c.strokeStyle = ink; c.lineWidth = 2; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(18, 20.5); c.lineTo(22, 20.5); c.lineTo(28, 15); c.lineTo(28, 33); c.lineTo(22, 27.5); c.lineTo(18, 27.5); c.closePath(); c.fill();
      if (on) { c.beginPath(); c.arc(28.5, 24, 6, -0.75, 0.75); c.stroke(); c.beginPath(); c.arc(28.5, 24, 10.6, -0.75, 0.75); c.stroke(); } else { c.beginPath(); c.moveTo(33, 20.2); c.lineTo(40, 27.8); c.moveTo(40, 20.2); c.lineTo(33, 27.8); c.stroke(); }
      c.font = `bold 16px ${SERIF}`; c.textBaseline = 'middle'; c.fillText(text, 48, 24.6, 78);
      this.stitches(c, [[2, 14, 10, 14], [2, 34, 10, 34], [128, 14, 136, 14], [128, 34, 136, 34]], on ? '#f3c24a' : '#2b4a78');
    });
  },
  scale(least = 0.6) { return clamp(Math.min(innerWidth / 900, innerHeight / 560), least, 1.12); },
  draw() {
    if (this.kind < 0) return; const o = COUNTRIES[this.kind], S = this.scale(), night = this.kind === K.VELVET, bg = night ? '#241f4a' : '#f6ecd6', ink = night ? '#f3d48a' : '#9c2718', ink2 = night ? '#cfc6ea' : '#2b4a78';
    weave(this.face, 284 * S, 86 * S, 3 + this.kind, (c) => {
      c.scale(S, S); c.fillStyle = bg; c.fillRect(7, 3, 270, 80); c.fillStyle = ink; c.fillRect(7, 8, 270, 2); c.fillRect(7, 76, 270, 2); c.fillStyle = ink2; c.fillRect(7, 11.6, 270, 0.9); c.fillRect(7, 73.4, 270, 0.9);
      c.fillStyle = ink; c.font = `bold 25px ${SERIF}`; c.textBaseline = 'alphabetic'; c.fillText(o.name, 22, 42, 240);
      let x = 22; c.lineWidth = 1.35; c.lineJoin = c.lineCap = 'round'; for (const [k, v, no] of LABELS[this.kind]) { c.save(); c.translate(x, 50); c.strokeStyle = c.fillStyle = ink2; CARE[k](c, v); if (no) { c.beginPath(); c.moveTo(0.6, 0.6); c.lineTo(15.4, 15.4); c.moveTo(15.4, 0.6); c.lineTo(0.6, 15.4); c.stroke(); } c.restore(); x += 21; }
      c.fillStyle = ink2; c.font = `italic 14px ${SERIF}`; c.fillText(o.care, x + 5, 63, 262 - x);
      this.stitches(c, [[2, 16, 12, 16], [2, 43, 12, 43], [2, 70, 12, 70], [272, 16, 282, 16], [272, 43, 282, 43], [272, 70, 282, 70]], night ? '#e9a35c' : '#d9452b');
    });
    this.words.textContent = `${o.name}. ${o.care}.`;
  },
  /* the label is turned over when the train crosses into somewhere new */
  tick(n) {
    const k = Atlas.kind(n); if (!this.root || k === this.kind) return; const first = this.kind < 0; this.kind = k; if (first) { this.draw(); this.label.classList.add('in'); return; }
    this.label.classList.remove('in'); clearTimeout(this.wait); this.wait = setTimeout(() => { this.draw(); this.label.classList.add('in'); }, 360);
  },
};

/* ---- 90-main.js ---- */
/* ---------- the journey ---------- */
const params = new URLSearchParams(location.search);
const PREVIEW = params.get('preview') === '1';
const DEBUG = params.has('debug');
const page = document.documentElement;
if (PREVIEW) page.classList.add('preview');

const J = {
  t: 0, s: 0, frames: 0, line: null, V: { relief: null, quilt: null, cars: new Float32Array(24), lampP: [0, 0, 0], lampD: [0, 0, 1], time: 0 },
};

function startJourney() {
  const z0 = START_Z - 80; J.line = new Line(z0);
  const at = DEBUG ? parseFloat(params.get('z') || '0') : 0; let s = 80; while (J.line.Z(s) < START_Z + 24 + at) { s += 1; if (s > 1e6) break; }
  J.s = s; J.V.relief = new Relief(); J.V.quilt = new Quilt();
}

function frame(dt, W, H) {
  J.t += dt; J.s += SPEED * dt;
  const V = J.V; V.time = J.t % (200 * Math.PI); V.dt = dt;
  viewAt(J, W, H);
  V.relief.follow(V.look[0], V.look[1]); V.quilt.follow(V.look[0], V.look[1]);
  bindWorld(J); Train.place(J); Rails.place(J); Scatter.follow(J, J.frames === 0); Actors.place(J, dt); J.frames++;
  const L = lightAt(V.Fabs[2]); if (Scatter.stale || J.frames % 3 === 0) { Scatter.stale = false; Scatter.cull(V, L); } V.cast = J.frames % R.q.cast === 0 || V.castZ !== V.zb; if (V.cast) { shadowView(J, L); V.castZ = V.zb; } Air.place(J, L, dt); R.view = V; R.light = L;
  renderFrame(W, H);
  if (!PREVIEW) { Sound.tick(J); if (J.frames % 12 === 1) UI.tick(Atlas.index(J.line.Z(J.s))); }
}

/* everything that lives on the graphics card; made again from scratch if the card forgets it */
function furnish() {
  rendererInit(); J.frames = 0; J.V.castZ = NaN; J.V.relief.init(); J.V.quilt.init(); Train.init(); Rails.init(); Air.init(); Scatter.init(); Lint.init(PREVIEW ? 130 : 420);
}

/* Keeps the ride at 60 or better by drawing fewer pixels when a machine is struggling, and more again when it
   isn't. If fewer pixels make no difference (a 30 Hz screen, a busy processor), it puts them back. Thumbnails cost
   mostly geometry, so a crowded gallery on a small machine has them take turns first: a steady 30, not a ragged 20. */
const Governor = {
  sum: 0, n: 0, good: 0, patience: 6, last: 0, futile: 0, rest: 2, calm: 45, wasUp: false, want: 1, every: 1, turn: Math.random() < 0.5 ? 0 : 1,
  frame(ms) {
    if (ms > 250) { this.sum = this.n = 0; return; } this.sum += ms; this.n++; if (this.sum < 650 || this.n < 10) return;
    const avg = this.sum / this.n; this.sum = this.n = 0; if (this.rest > 0) { this.rest--; return; }
    if (avg > 17.6) {
      this.good = 0; if (this.wasUp) { this.patience = Math.min(90, this.patience * 2); this.wasUp = false; }
      if (PREVIEW && this.every === 1 && avg > 21) { this.every = 2; this.rest = 1; return; }
      if (this.last && avg > this.last * 0.93) this.futile++; else this.futile = 0;
      if (this.futile >= 3) { this.want = Math.min(1, this.want / 0.55); this.futile = 0; this.last = 0; this.rest = this.calm = Math.min(1500, this.calm * 2); return; }
      this.last = avg; this.want = Math.max(0.42, this.want * clamp(Math.sqrt(16 / avg), 0.74, 0.93));
    } else {
      this.last = 0; this.futile = 0; if (++this.good > 3) this.wasUp = false;
      if (this.good >= this.patience) { if (this.want < 1) { this.want = Math.min(1, this.want * 1.09); this.wasUp = true; } else if (this.every > 1) { this.every = 1; this.wasUp = true; } this.good = 0; }
    }
    if (!R.q.low) { const thrift = this.want < 0.85; R.q.lod = thrift ? 28 : 48; R.q.cast = thrift ? 2 : 1; R.q.speck = thrift ? 2.2 : 1.3; }
  },
  /* never more than about a 4K picture, however wide the window */
  scale(W, H) { const s = Math.min(this.want, Math.sqrt((PREVIEW ? 0.82e6 : 8.4e6) / (W * H))); return s > 0.97 ? 1 : s; },
};

(function boot() {
  const canvas = document.getElementById('ride');
  const sorry = () => { page.classList.add('no-gl'); const p = document.getElementById('sorry'); p.textContent = 'This ride is drawn with WebGL\u00a02, which this browser has switched off or doesn\u2019t have. Here is a photograph instead.'; p.hidden = false; };
  try { if (!initGL(canvas)) return sorry(); } catch (e) { return sorry(); }
  R.q = { ...(PREVIEW ? QUALITY.small : QUALITY.full) }; if (PREVIEW) DETAIL = 0.45;
  rendererPrograms(); startJourney();
  let raf = 0, last = 0, owed = 0, away = false, lost = false, ready = false;
  const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 2), W = Math.max(2, Math.round(canvas.clientWidth * d)), H = Math.max(2, Math.round(canvas.clientHeight * d)); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } R.scale = Governor.scale(W, H); };
  const tick = (now) => {
    raf = requestAnimationFrame(tick); if (DEBUG && window.__hold) { last = now; return; }
    const ms = last ? now - last : 16.7; if (ms < 1.5) return; /* a browser may call several times for one refresh of the screen */
    last = now; owed += ms; Governor.frame(ms); if (PREVIEW && owed < 11) return; /* 60 or so is plenty for a thumbnail */
    if (Governor.every > 1 && ++Governor.turn % Governor.every) return;
    fit(); const W = canvas.width, H = canvas.height, dt = clamp(owed / 1000, 0, 0.05); owed = 0;
    if (DEBUG && window.__s.onframe) window.__s.onframe(() => frame(dt, W, H)); else frame(dt, W, H);
  };
  /* no frames, no sums and no sound while nobody can see the page */
  const wake = () => { const go = ready && !document.hidden && !away && !lost; if (go && !raf) { last = owed = 0; raf = requestAnimationFrame(tick); } if (!go && raf) { cancelAnimationFrame(raf); raf = 0; } if (!PREVIEW) Sound.hush(!go); };
  document.addEventListener('visibilitychange', wake); addEventListener('pageshow', wake);
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { away = !e[e.length - 1].isIntersecting; wake(); }).observe(canvas);
  const open = () => {
    if (lost) return; if (!programsReady()) return setTimeout(open, 16);
    furnish(); ready = true; if (!PREVIEW && UI.kind < 0) UI.init(); wake(); page.classList.add('ready');
  };
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; ready = false; wake(); });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; R.protos = {}; R.order.length = 0; R.T = null; initGL(canvas); rendererPrograms(); open(); });
  if (DEBUG) window.__s = { viewAt, Actors, J, R, Rails, Train, Scatter, Sound, SONGS, UI, Governor, frame, canvas, gl, Atlas, heightAt, Track, get awake() { return !!raf; }, get ready() { return ready; }, step(dt, n = 1) { fit(); for (let k = 0; k < n; k++) frame(dt, canvas.width, canvas.height); gl.finish(); } };
  open();
})();

})();
