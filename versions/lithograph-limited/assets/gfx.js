/* The Lithograph Limited — renderer: WebGL2 context, shaders, shared frame uniforms, shadow map.
   The look is a flat-colour print: two-tone light, hard cast shadows, stepped skies, crisp
   noise-cut colour patches and a paper grain laid over everything. All shading happens in the
   forward pass, straight to the antialiased back buffer — no post-processing chain. */
(function (LL) {
  'use strict';
  const { startProgram, finishProgram, m4 } = LL;

  // ---------------------------------------------------------------- frame uniform block
  // every member is a mat4 or vec4, so std140 offsets are simply consecutive floats
  const F = {
    VP: 0, SHADOW: 16, CAM: 32, SUN: 36, LIGHT: 40, SHADE: 44, FOG: 48, FOG2: 52,
    SKYTOP: 56, SKYMID: 60, SKYHOR: 64, SUNCOL: 68, SKY2: 72, CLOUDLIT: 76, CLOUDSHADE: 80,
    WIND: 84, OFF: 88, GLOW: 92, HEADPOS: 96, HEADDIR: 100, RIDGENEAR: 104, RIDGEFAR: 108,
    RIDGE2: 112, MISC: 116, CAMR: 120, CAMU: 124, CAMF: 128, TR0: 132, TR1: 136, TR2: 140,
    PATCOL: 144, PAT2: 148, SIZE: 152,
  };

  const FRAME = `
layout(std140) uniform Frame {
  mat4 uVP; mat4 uShadowVP;
  vec4 uCam; vec4 uSun; vec4 uLight; vec4 uShade; vec4 uFog; vec4 uFog2;
  vec4 uSkyTop; vec4 uSkyMid; vec4 uSkyHor; vec4 uSunCol; vec4 uSky2;
  vec4 uCloudLit; vec4 uCloudShade; vec4 uWind; vec4 uOff; vec4 uGlow;
  vec4 uHeadPos; vec4 uHeadDir; vec4 uRidgeNear; vec4 uRidgeFar; vec4 uRidge2; vec4 uMisc;
  vec4 uCamR; vec4 uCamU; vec4 uCamF; vec4 uTr0; vec4 uTr1; vec4 uTr2;
  vec4 uPatCol; vec4 uPat2;
};
`;
  const HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
` + FRAME;

  // shared fragment helpers: lighting bands, cast + cloud shadow, haze, paper finish
  const FRAG = `
uniform sampler2D uNoise;
uniform sampler2DShadow uShadow;

float aastep(float th, float v) {
  float w = fwidth(v) * 0.75 + 1e-5;
  return smoothstep(th - w, th + w, v);
}
float hash1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }

vec3 hazeCol(vec3 dir) {
  vec2 a = normalize(dir.xz + vec2(1e-5)), b = normalize(uSun.xz + vec2(1e-5));
  float s = max(dot(a, b), 0.0);
  return mix(uFog.rgb, uSunCol.rgb, s * s * s * s * uFog2.y);
}
vec3 fog(vec3 c, vec3 wp) {
  vec3 v = wp - uCam.xyz;
  float d = length(v);
  float f = smoothstep(uFog2.x, uFog.a, d);
  f = mix(f, floor(f * 6.0 + 0.5) / 6.0, uFog2.z);
  // low mist that pools below the line
  f = max(f, uFog2.w * smoothstep(60.0, 260.0, d) * smoothstep(uCam.y - 4.0, uCam.y - 26.0, wp.y));
  return mix(c, hazeCol(v / max(d, 1e-3)), f);
}
float shadowAt(vec3 wp, vec3 n) {
  vec4 sc = uShadowVP * vec4(wp + n * 0.22, 1.0);
  vec2 e = abs(sc.xy - 0.5) * 2.0;
  float edge = max(e.x, e.y);
  if (edge >= 1.0 || sc.z >= 1.0 || sc.z <= 0.0) return 1.0;
  float s = texture(uShadow, vec3(sc.xy, sc.z - uMisc.z));
  s = mix(s, 1.0, smoothstep(0.82, 1.0, edge));
  return mix(1.0, s, uSun.w);
}
float cloudSh(vec2 xz) {
  float n = texture(uNoise, (xz + uOff.xy + uWind.xy) / 640.0).r;
  float th = 0.84 - 0.5 * uSky2.w;
  return 1.0 - uShade.a * smoothstep(th, th + 0.015, n);
}
vec3 lightIt(vec3 alb, vec3 n, float sh) {
  float ndl = dot(n, uSun.xyz);
  float lit = smoothstep(uLight.a - 0.03, uLight.a + 0.03, ndl) * sh;
  vec3 dark = alb * uShade.rgb * (0.9 + 0.2 * clamp(n.y, 0.0, 1.0));
  return mix(dark, alb * uLight.rgb, lit);
}
float glowSeg(vec3 p, vec3 a, vec3 b) {
  vec3 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  vec3 q = pa - ba * h;
  float d = length(q.xz);
  float g = 0.5 * (1.0 - smoothstep(4.7, 5.0, d)) + 0.5 * (1.0 - smoothstep(2.9, 3.1, d));
  return g * (1.0 - smoothstep(-1.6, -0.4, q.y));
}
// headlamp cone and the warm spill from the carriage windows (after sundown): the lit colour
// is pulled toward lamp-warm rather than added to, so pale ground keeps its shape
vec3 lamps(vec3 c, vec3 alb, vec3 wp, vec3 n) {
  float night = uGlow.a;
  if (night < 0.02) return c;
  vec3 L = wp - uHeadPos.xyz;
  float d = length(L);
  L /= max(d, 1e-3);
  float cone = smoothstep(uHeadDir.w, uHeadDir.w + 0.02, dot(L, uHeadDir.xyz));
  float att = 1.0 - smoothstep(uHeadPos.w * 0.7, uHeadPos.w, d);
  float head = cone * att * step(0.0, dot(n, -L) + 0.25);
  float g = max(glowSeg(wp, uTr0.xyz, uTr1.xyz), glowSeg(wp, uTr1.xyz, uTr2.xyz));
  float k = clamp(head + g * 0.5, 0.0, 1.0) * smoothstep(0.02, 0.6, night);
  return mix(c, max(c, alb * uGlow.rgb * 1.1), k);
}
vec3 finish(vec3 c) {
  vec2 fc = gl_FragCoord.xy / uMisc.w;
  float g = texture(uNoise, fc / 256.0).a - 0.5;
  float b = texture(uNoise, fc / 1100.0).g - 0.5;
  c *= 1.0 + g * uMisc.x + b * uMisc.x * 1.3;
  vec2 q = gl_FragCoord.xy / uOff.zw - 0.5;
  c *= 1.0 - dot(q, q) * uMisc.y;
  return c;
}
`;

  // far geometry is pressed down to the horizon plane and stands up as it nears, so new
  // scenery grows out of the haze instead of popping in at the edge of the built world
  const RISE = `
vec3 rise(vec3 wp) {
  float d = distance(wp.xz, uCam.xz);
  wp.y = mix(wp.y, uPat2.y, smoothstep(uFog.a * 0.66, uFog.a * 0.985, d));
  return wp;
}`;

  // ---------------------------------------------------------------- terrain
  const TERRAIN_VS = HEAD + RISE + `
layout(location=0) in vec3 aPos;
layout(location=1) in vec4 aNrm;
layout(location=2) in vec4 aA;
layout(location=3) in vec4 aB;
layout(location=4) in vec4 aC;
uniform vec3 uOrigin;
out vec3 vPos; out vec3 vNrm; out float vF1; out vec4 vA; out vec4 vB; out vec4 vC;
void main() {
  vec3 wp = rise(aPos + uOrigin);
  vPos = wp; vNrm = aNrm.xyz; vF1 = aNrm.w; vA = aA; vB = aB; vC = aC;
  gl_Position = uVP * vec4(wp, 1.0);
}`;
  const TERRAIN_FS = HEAD + FRAG + `
uniform sampler2D uCrop;
uniform int uPattern;
in vec3 vPos; in vec3 vNrm; in float vF1; in vec4 vA; in vec4 vB; in vec4 vC;
out vec4 o;

// the field lattice: 71.6 m × 35.8 m cells, turned 26.6°, bricked by half a cell every other row.
// It is periodic over 5120 m, which the floating origin relies on.
void lattice(vec2 wp, out vec2 id, out vec2 f) {
  float a = dot(wp, vec2(2.0, 1.0)) / 160.0;
  float b = dot(wp, vec2(-1.0, 2.0)) / 80.0;
  float row = floor(b);
  a += 0.5 * mod(row, 2.0);
  id = vec2(floor(a), row);
  f = vec2(a, b) - id;
}
vec3 fields(vec3 alb, vec2 wp, float f4, vec4 nA) {
  float mask = aastep(0.5, f4 + (nA.b - 0.5) * 0.3);
  if (mask < 0.002) return alb;
  vec2 id, f;
  lattice(wp, id, f);
  vec4 k = texture(uCrop, (mod(id, vec2(32.0, 64.0)) + 0.5) / vec2(32.0, 64.0));
  vec3 crop = k.r < 0.36 ? vA.rgb : (k.r < 0.7 ? vB.rgb : vC.rgb);
  crop *= 0.93 + 0.14 * k.b;
  float sv = k.g > 0.5 ? f.x * 30.0 : f.y * 15.0;
  float stripe = aastep(0.5, abs(fract(sv) - 0.5) * 2.0);
  float vis = 1.0 - smoothstep(0.3, 0.8, fwidth(sv));
  float rc = uPat2.x * (0.5 + k.a);
  crop *= 1.0 - rc * stripe * vis - rc * 0.5 * (1.0 - vis);
  float edge = min(min(f.x, 1.0 - f.x) * 71.55, min(f.y, 1.0 - f.y) * 35.78);
  crop = mix(uPatCol.rgb, crop, aastep(uPatCol.a, edge));
  return mix(alb, crop, mask);
}
vec3 blocks(vec3 alb, vec2 wp, float f4) {
  float mask = aastep(0.5, f4);
  if (mask < 0.002) return alb;
  vec2 id, f;
  lattice(wp, id, f);
  vec4 k = texture(uCrop, (mod(id, vec2(32.0, 64.0)) + 0.5) / vec2(32.0, 64.0));
  vec3 lot = mix(alb, vC.rgb, step(0.55, k.r)) * (0.94 + 0.12 * k.b);
  float edge = min(min(f.x, 1.0 - f.x) * 71.55, min(f.y, 1.0 - f.y) * 35.78);
  vec3 c = mix(lot * 1.16, lot, aastep(uPatCol.a + 1.1, edge));
  c = mix(uPatCol.rgb, c, aastep(uPatCol.a, edge));
  return mix(alb, c, mask);
}
void main() {
  vec2 wp = vPos.xz + uOff.xy;
  vec4 nA = texture(uNoise, wp / 128.0);
  vec4 nB = texture(uNoise, wp / 512.0);
  float pa = aastep(0.5, vF1 + (nB.g - 0.5) * 0.85 + (nA.r - 0.5) * 0.3);
  vec3 alb = mix(vA.rgb, vB.rgb, pa);
  if (uPattern == 1) alb = fields(alb, wp, vC.a, nA);
  else if (uPattern == 2) alb = blocks(alb, wp, vC.a);
  vec3 cC = vC.rgb;
  float f3 = vB.a;
  if (f3 > 0.01) {
    float sy = vPos.y / 3.4 + (nA.b - 0.5) * 0.8;
    float bi = floor(sy);
    vec3 st = cC * (0.8 + 0.42 * hash1(bi));
    st = mix(st, cC * 0.64, aastep(0.86, sy - bi));
    cC = mix(cC, st, f3);
  }
  float ov = aastep(0.5, vA.a + (nA.g - 0.5) * 0.42);
  alb = mix(alb, cC, ov);
  vec3 n = normalize(vNrm);
  float sh = shadowAt(vPos, n) * cloudSh(vPos.xz);
  vec3 c = lamps(lightIt(alb, n, sh), alb, vPos, n);
  o = vec4(finish(fog(c, vPos)), 1.0);
}`;

  // ---------------------------------------------------------------- props (scenery, structures, train)
  const SWAY = `
vec3 swayed(vec3 wp, float w) {
  if (w <= 0.0) return wp;
  float ph = dot(wp.xz + uOff.xy, vec2(0.13, 0.09));
  float a = w * uWind.w;
  wp.x += sin(uWind.z * 1.7 + ph) * a;
  wp.z += cos(uWind.z * 1.3 + ph * 1.4) * a * 0.6;
  return wp;
}`;
  const PROP_VS = HEAD + SWAY + RISE + `
layout(location=0) in vec3 aPos;
layout(location=1) in vec4 aNrm;
layout(location=2) in vec4 aCol;
uniform mat4 uModel;
out vec3 vPos; out vec3 vNrm; out vec4 vCol;
void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  wp.xyz = rise(swayed(wp.xyz, aNrm.w));
  vPos = wp.xyz; vNrm = mat3(uModel) * aNrm.xyz; vCol = aCol;
  gl_Position = uVP * wp;
}`;
  const PROP_FS = HEAD + FRAG + `
in vec3 vPos; in vec3 vNrm; in vec4 vCol;
out vec4 o;
void main() {
  vec3 n = normalize(vNrm);
  vec3 alb = vCol.rgb;
  float e = vCol.a;
  vec3 c;
  if (e > 0.9) {
    c = alb;                                   // lamps and wires: unlit ink
  } else {
    float sh = shadowAt(vPos, n) * cloudSh(vPos.xz);
    if (e > 0.02) {                            // windows: glass by day, lit after dusk
      vec3 day = lightIt(vec3(0.17, 0.23, 0.36), n, sh);
      c = mix(day, alb, step(e * 1.55, uGlow.a));
    } else {
      c = lamps(lightIt(alb, n, sh), alb, vPos, n);
    }
  }
  o = vec4(finish(fog(c, vPos)), 1.0);
}`;
  const SHADOW_VS = HEAD + SWAY + `
layout(location=0) in vec3 aPos;
layout(location=1) in vec4 aNrm;
uniform mat4 uModel;
uniform mat4 uLightVP;
void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  wp.xyz = swayed(wp.xyz, aNrm.w);
  gl_Position = uLightVP * wp;
}`;
  const SHADOW_FS = `#version 300 es
precision mediump float;
void main() {}`;

  // ---------------------------------------------------------------- track bed (ballast, sleepers painted in the shader)
  const BED_VS = HEAD + RISE + `
layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aSU;
layout(location=2) in vec4 aNrm;
layout(location=3) in vec4 aCol;
uniform vec3 uOrigin;
out vec3 vPos; out vec3 vNrm; out vec2 vSU; out vec4 vCol;
void main() {
  vec3 wp = rise(aPos + uOrigin);
  vPos = wp; vNrm = aNrm.xyz; vSU = aSU; vCol = aCol;
  gl_Position = uVP * vec4(wp, 1.0);
}`;
  const BED_FS = HEAD + FRAG + `
in vec3 vPos; in vec3 vNrm; in vec2 vSU; in vec4 vCol;
out vec4 o;
void main() {
  float s = vSU.x, u = abs(vSU.y);
  vec3 alb = vCol.rgb;
  float top = vCol.a;                               // 1 on the flat ballast top
  // ballast speckle
  alb *= 0.95 + 0.1 * step(0.5, texture(uNoise, vSU / 5.0).a);
  // sleepers
  float sp = s / 0.64;
  float w = fwidth(sp);
  float sl = 1.0 - smoothstep(0.2 - w, 0.2 + w, abs(fract(sp) - 0.5));
  sl = mix(sl, 0.4, smoothstep(0.35, 0.9, w));
  sl *= (1.0 - aastep(1.28, u)) * top;
  vec3 tie = mix(vec3(0.33, 0.24, 0.19), alb * 0.6, 0.25);
  alb = mix(alb, tie, sl);
  // the rails' foot: a dark line under each rail keeps them readable far down the line
  float rl = (1.0 - aastep(0.11, abs(u - 0.75))) * top;
  alb = mix(alb, vec3(0.2, 0.18, 0.2), rl * 0.8);
  vec3 n = normalize(vNrm);
  float sh = shadowAt(vPos, n) * cloudSh(vPos.xz);
  vec3 c = lamps(lightIt(alb, n, sh), alb, vPos, n);
  o = vec4(finish(fog(c, vPos)), 1.0);
}`;

  // ---------------------------------------------------------------- water
  const WATER_VS = HEAD + RISE + `
layout(location=0) in vec3 aPos;
layout(location=1) in float aDepth;
layout(location=2) in vec4 aDeep;
layout(location=3) in vec4 aShal;
uniform vec3 uOrigin;
out vec3 vPos; out float vDepth; out vec3 vDeep; out vec4 vShal;
void main() {
  vec3 wp = rise(aPos + uOrigin);
  vPos = wp; vDepth = aDepth; vDeep = aDeep.rgb; vShal = aShal;
  gl_Position = uVP * vec4(wp, 1.0);
}`;
  const WATER_FS = HEAD + FRAG + `
in vec3 vPos; in float vDepth; in vec3 vDeep; in vec4 vShal;
out vec4 o;
void main() {
  if (vDepth < -0.25) discard;
  vec2 wp = vPos.xz + uOff.xy;
  float t = uCam.w;
  float ice = vShal.a;
  vec4 nA = texture(uNoise, wp / 64.0 + vec2(t * 0.006, t * 0.004) * (1.0 - ice));
  vec4 nB = texture(uNoise, wp / 256.0);
  float wob = nA.r - 0.5;
  float d = vDepth;
  // depth bands: shallows, mid, deep
  vec3 col = mix(vShal.rgb, mix(vShal.rgb, vDeep, 0.62), aastep(0.9, d + wob * 1.2));
  col = mix(col, vDeep, aastep(2.6, d + wob * 3.0));
  col = mix(col, vDeep * 0.88, aastep(7.5, d + (nB.g - 0.5) * 8.0) * (1.0 - ice));
  vec3 n = vec3(0.0, 1.0, 0.0);
  vec3 V = normalize(uCam.xyz - vPos);
  // wave strokes: short light dashes in drifting rows
  float zz = wp.y / 2.56 + sin(wp.x * 0.0736 + t * 0.35) * 0.3;
  float ri = floor(zz), rf = zz - ri;
  float hs = hash1(mod(ri, 2000.0));
  float xx = wp.x / 8.0 + hs * 16.0 + t * (0.05 + 0.09 * hs);
  float seg = texture(uNoise, vec2(xx / 16.0, hs)).b;
  vec3 R = reflect(-V, n);
  float glit = pow(max(dot(normalize(R.xz + vec2(1e-4)), normalize(uSun.xz + vec2(1e-4))), 0.0), 24.0) * step(0.0, uSun.y);
  float dash = aastep(0.7 - glit * 0.42, seg) * (1.0 - aastep(0.15 + glit * 0.14, abs(rf - 0.5)));
  dash *= (1.0 - smoothstep(0.2, 0.55, fwidth(zz))) * (1.0 - ice);
  float sh = shadowAt(vPos, n) * cloudSh(vPos.xz);
  vec3 c = lightIt(col, n, sh);
  // sky colour at grazing angles, in two flat steps
  float fr = 1.0 - V.y;
  c = mix(c, hazeCol(-V), 0.34 * aastep(0.9, fr + wob * 0.05) + 0.22 * aastep(0.965, fr));
  c = mix(c, mix(c + 0.1, uSunCol.rgb, 0.35 + 0.65 * glit), dash * (0.55 + 0.45 * glit) * sh);
  // ice: pale sheet with drifted snow patches and a few long cracks
  if (ice > 0.01) {
    float drift = aastep(0.6, nB.r + (nA.g - 0.5) * 0.3);
    vec3 ic = mix(col, vec3(0.95, 0.97, 1.0), drift * 0.8);
    float crack = 1.0 - aastep(0.012, abs(nB.b - 0.5));
    ic = mix(ic, vDeep * 0.8, crack * 0.5 * (1.0 - drift));
    c = mix(c, lamps(lightIt(ic, n, sh), ic, vPos, n), ice);
  }
  // foam line breathing at the waterline
  float foam = 1.0 - aastep(0.26 + 0.1 * sin(t * 0.8 + wp.x * 0.05 + wp.y * 0.07), d + wob * 0.25);
  c = mix(c, lightIt(vec3(1.0), n, sh), foam * (1.0 - ice) * 0.92);
  o = vec4(finish(fog(c, vPos)), 1.0);
}`;

  // ---------------------------------------------------------------- sky
  const SKY_VS = `#version 300 es
precision highp float;
out vec2 vNdc;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 1.0, 1.0);
}`;
  const SKY_FS = HEAD + FRAG + `
in vec2 vNdc;
out vec4 o;
const float TAU = 6.2831853;
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec3 dir = normalize(uCamF.xyz + vNdc.x * uCamR.w * uCamR.xyz + vNdc.y * uCamU.w * uCamU.xyz);
  float e = dir.y;
  float az = atan(dir.x, dir.z);
  float azn = az / TAU;
  vec3 hz = hazeCol(dir);
  vec3 sunR = normalize(cross(uSun.xyz, vec3(0.0, 1.0, 0.0)));
  vec3 sunU = cross(sunR, uSun.xyz);
  float sd = acos(clamp(dot(dir, uSun.xyz), -1.0, 1.0));
  float sz = uSunCol.a;
  float moon = uCloudLit.a;

  // stepped gradient: flat bands that bow gently around the sun
  float t = clamp(e * 2.4 + 0.16 * (1.0 - smoothstep(0.0, 0.9, sd)) * step(0.001, sz) * (1.0 - moon), 0.0, 1.0);
  t = pow(t, 0.62);
  float nb = 10.0;
  float tq = (floor(t * nb) + smoothstep(0.38, 0.62, fract(t * nb))) / nb;
  vec3 sky = tq < 0.5 ? mix(hz, uSkyMid.rgb, tq * 2.0) : mix(uSkyMid.rgb, uSkyTop.rgb, tq * 2.0 - 1.0);

  // stars
  if (uSky2.y > 0.01) {
    vec2 sp = vec2(azn * 240.0, asin(clamp(e, -1.0, 1.0)) * 46.0);
    vec2 ci = floor(sp), cf = fract(sp) - 0.5;
    float h = hash2(ci);
    vec2 jo = (vec2(fract(h * 31.7), fract(h * 57.3)) - 0.5) * 0.6;
    float star = step(0.9, h) * (1.0 - smoothstep(0.03, 0.09 + 0.07 * fract(h * 13.0), length(cf - jo)));
    float tw = 0.65 + 0.35 * sin(uCam.w * (1.0 + 3.0 * fract(h * 91.0)) + h * 40.0);
    sky += star * tw * uSky2.y * vec3(1.0, 0.96, 0.82) * smoothstep(0.02, 0.12, e);
  }
  // aurora: stepped curtains
  if (uSky2.z > 0.01) {
    float x = azn * 5.0;
    float wav = texture(uNoise, vec2(x * 0.6 + uCam.w * 0.003, 0.3)).r;
    float base = 0.07 + 0.13 * wav + 0.02 * sin(az * 5.0 + uCam.w * 0.11);
    float hg = e - base;
    float cur = smoothstep(0.0, 0.012, hg) * (1.0 - smoothstep(0.02, 0.2, hg));
    float ray = 0.5 + 0.5 * texture(uNoise, vec2(x * 7.0 + uCam.w * 0.012, 0.7)).g;
    float v = floor(cur * ray * 3.999) / 3.0;
    vec3 ac = mix(vec3(0.3, 0.95, 0.68), vec3(0.62, 0.45, 0.98), smoothstep(0.02, 0.17, hg));
    sky = mix(sky, ac, v * uSky2.z * 0.62);
  }

  // sun: halo rings, rays, disc (or a crescent moon)
  if (sz > 0.001) {
    float u2 = dot(dir, sunR), v2 = dot(dir, sunU);
    if (moon < 0.5) {
      sky = mix(sky, uSunCol.rgb, 0.16 * (1.0 - aastep(sz * 3.4, sd)));
      sky = mix(sky, uSunCol.rgb, 0.26 * (1.0 - aastep(sz * 2.0, sd)));
      if (uSky2.x > 0.01) {
        float ang = atan(v2, u2);
        float wedge = aastep(0.5, abs(fract(ang * 14.0 / TAU + uCam.w * 0.002) - 0.5) * 2.0);
        float fade = (1.0 - smoothstep(sz * 1.5, sz * 9.0, sd));
        sky = mix(sky, uSunCol.rgb, wedge * fade * uSky2.x * 0.3);
      }
      sky = mix(sky, uSunCol.rgb, 1.0 - aastep(sz, sd));
    } else {
      sky = mix(sky, uSunCol.rgb, 0.1 * (1.0 - aastep(sz * 2.6, sd)));
      float disc = 1.0 - aastep(sz, sd);
      float cut = 1.0 - aastep(sz * 0.92, length(vec2(u2, v2) - vec2(sz * 0.55, sz * 0.25)));
      sky = mix(sky, uSunCol.rgb, disc * (1.0 - cut * 0.86));
    }
  }

  // clouds: flat two-tone shapes on a high plane, stretched toward the horizon
  if (e > 0.01 && uSky2.w > 0.01) {
    vec2 cw = dir.xz / (e + 0.05) * 1300.0 + uCam.xz + uOff.xy + uWind.xy * 5.0;
    float cn = texture(uNoise, cw / 5120.0).r * 0.62 + texture(uNoise, cw / 1280.0).g * 0.38;
    float th = 0.8 - uSky2.w * 0.5;
    float fade = smoothstep(0.01, 0.06, e);
    float c1 = aastep(th, cn) * fade;
    float c2 = aastep(th + 0.075, cn);
    sky = mix(sky, uCloudShade.rgb, c1);
    sky = mix(sky, uCloudLit.rgb, c1 * c2);
  }

  // far ranges: two flat silhouettes rising out of the haze
  float rh = uRidgeNear.a;
  if (rh > 0.001 && e < rh * 1.4) {
    float jag = uRidgeFar.a, mesa = uRidge2.y, drift = uRidge2.z;
    for (int i = 0; i < 2; i++) {
      float fi = float(i);
      float x = azn + drift * (0.6 + fi * 0.5) + fi * 0.37;
      float n1 = texture(uNoise, vec2(x * (i == 0 ? 3.0 : 2.0), 0.21 + fi * 0.43)).r;
      float n2 = texture(uNoise, vec2(x * 9.0, 0.63 - fi * 0.2)).g;
      float n3 = texture(uNoise, vec2(x * 31.0, 0.83 - fi * 0.5)).b;
      float p = n1 * 0.72 + n2 * 0.28;
      p += (n3 - 0.5) * 0.3 * jag;
      if (mesa > 0.5 && mesa < 1.5) {
        float q = p * 3.2;
        p = (floor(q) + smoothstep(0.8, 0.98, fract(q))) / 3.2;
      } else if (mesa > 1.5) {
        // a far skyline: blocks of unequal height
        float cell = floor(x * 900.0), cell2 = floor(x * 2300.0);
        p = 0.25 + 0.75 * pow(hash1(cell + fi * 77.0), 3.0) * (0.4 + 0.6 * n1) + 0.14 * step(0.7, hash1(cell2 + 9.0));
      }
      float H = rh * (i == 0 ? 1.0 : 0.6) * (0.3 + 0.7 * clamp(p, 0.0, 1.2));
      float inside = 1.0 - aastep(H, e);
      vec3 col = i == 0 ? uRidgeFar.rgb : uRidgeNear.rgb;
      if (mesa > 1.5) {
        vec2 wv = vec2(x * 9000.0, e * 900.0);
        float lit = step(0.62, hash2(floor(wv))) * step(0.3, fract(wv.x)) * step(0.35, fract(wv.y));
        col = mix(col, uGlow.rgb, lit * uGlow.a * 0.85);
      }
      float sn = uRidge2.x;
      if (sn > 0.01) col = mix(col, vec3(1.0), aastep(H * (1.0 - 0.34 * sn) + (n3 - 0.5) * rh * 0.2, e) * step(0.45, p) * min(1.0, sn * 2.0));
      col = mix(hz, col, 0.25 + 0.75 * smoothstep(0.0, H * 0.7 + 0.003, e));
      sky = mix(sky, col, inside);
    }
  }
  if (e < 0.0) sky = hz;
  o = vec4(finish(sky), 1.0);
}`;

  // ---------------------------------------------------------------- smoke puffs (instanced shaded balls)
  const PUFF_VS = HEAD + `
layout(location=0) in vec3 aPos;
layout(location=1) in vec4 iPosR;
layout(location=2) in vec4 iCol;
out vec3 vPos; out vec3 vNrm; out vec4 vCol;
void main() {
  vec3 wp = iPosR.xyz + aPos * iPosR.w;
  vPos = wp; vNrm = aPos; vCol = iCol;
  gl_Position = uVP * vec4(wp, 1.0);
}`;
  const PUFF_FS = HEAD + FRAG + `
in vec3 vPos; in vec3 vNrm; in vec4 vCol;
out vec4 o;
void main() {
  vec3 n = normalize(vNrm);
  vec3 c = lightIt(vCol.rgb, n, 1.0);
  c = mix(c, vCol.rgb * mix(uLight.rgb, vec3(1.0), 0.35 * uGlow.a), 0.25 + 0.3 * uGlow.a);
  o = vec4(finish(fog(c, vPos)), 1.0);
}`;

  // ---------------------------------------------------------------- weather motes (snow, leaves, dust, pollen, fireflies)
  const MOTE_VS = HEAD + `
layout(location=0) in vec2 aQ;
layout(location=1) in vec4 aSeed;
uniform vec4 uP;        // kind, amount, _, _
out vec2 vQ; out vec4 vCol;
void main() {
  float kind = uP.x, t = uCam.w;
  vec3 B = vec3(80.0, 40.0, 80.0);
  vec3 vel = vec3(0.6, -0.4, 0.3);
  float size = 0.05;
  vec4 col = vec4(1.0);
  float ph = aSeed.w * 6.2831;
  vec3 wob = vec3(0.0);
  if (kind < 1.5) {              // snow
    vel = vec3(1.6 + aSeed.w, -2.4 - aSeed.x * 1.4, 0.7);
    wob = vec3(sin(t * 1.3 + ph), 0.0, cos(t * 1.1 + ph)) * 0.5;
    size = 0.06 + 0.05 * aSeed.y; col = vec4(1.0, 1.0, 1.0, 0.95);
  } else if (kind < 2.5) {       // falling leaves
    vel = vec3(1.2 + aSeed.w * 1.5, -0.9 - aSeed.x * 0.7, 0.5);
    wob = vec3(sin(t * 2.1 + ph), 0.3 * sin(t * 3.3 + ph), cos(t * 1.7 + ph)) * 0.9;
    size = 0.11 + 0.07 * aSeed.y;
    col = vec4(mix(vec3(0.86, 0.33, 0.14), vec3(0.96, 0.72, 0.2), aSeed.z), 1.0);
  } else if (kind < 3.5) {       // desert dust
    vel = vec3(3.0 + aSeed.w * 2.0, 0.12, 1.0);
    wob = vec3(0.0, sin(t * 0.7 + ph) * 0.6, 0.0);
    size = 0.05 + 0.04 * aSeed.y; col = vec4(1.0, 0.86, 0.62, 0.5);
  } else if (kind < 4.5) {       // fireflies
    vel = vec3(0.2, 0.0, 0.1);
    wob = vec3(sin(t * 0.9 + ph), 0.5 * sin(t * 1.3 + ph * 2.0), cos(t * 0.7 + ph)) * 1.6;
    size = 0.09; col = vec4(1.0, 0.95, 0.5, 0.5 + 0.5 * sin(t * 2.0 + ph * 3.0));
    B.y = 14.0;
  } else {                       // pollen / seed fluff
    vel = vec3(0.7 + aSeed.w * 0.6, 0.1, 0.3);
    wob = vec3(sin(t * 0.8 + ph), sin(t * 1.1 + ph * 1.7), cos(t * 0.6 + ph)) * 0.8;
    size = 0.045 + 0.03 * aSeed.y; col = vec4(1.0, 1.0, 0.92, 0.75);
  }
  vec3 camTrue = uCam.xyz + vec3(uOff.x, 0.0, uOff.y);
  vec3 rel = mod(aSeed.xyz * B + vel * t - camTrue, B) - B * 0.5;
  vec3 e3 = abs(rel) / (B * 0.5);
  float fade = 1.0 - smoothstep(0.7, 1.0, max(e3.x, max(e3.y, e3.z)));
  vec3 wp = uCam.xyz + rel + wob;
  float show = step(fract(aSeed.x * 7.31 + aSeed.w * 3.17), uP.y);
  float sq = 1.0;
  if (kind > 1.5 && kind < 2.5) sq = 0.35 + 0.65 * abs(sin(t * 4.0 + ph * 5.0));
  wp += (aQ.x * uCamR.xyz + aQ.y * sq * uCamU.xyz) * size * show;
  vQ = aQ; vCol = vec4(col.rgb, col.a * fade * show);
  gl_Position = uVP * vec4(wp, 1.0);
}`;
  const MOTE_FS = HEAD + FRAG + `
in vec2 vQ; in vec4 vCol;
uniform vec4 uP;
out vec4 o;
void main() {
  float r = length(vQ);
  float a = vCol.a * (1.0 - smoothstep(0.7, 1.0, r));
  if (a < 0.01) discard;
  vec3 c = vCol.rgb;
  if (uP.x < 3.5 || uP.x > 4.5) c *= mix(uShade.rgb, uLight.rgb, 0.75);
  o = vec4(c, a);
}`;

  // ---------------------------------------------------------------- noise textures
  function makeNoise(gl) {
    const N = 256;
    const data = new Uint8Array(N * N * 4);
    const chan = (seed, startPeriod) => {
      const f = new Float32Array(N * N);
      let amp = 1, P = startPeriod;
      for (let o = 0; o < 5 && P <= N; o++, P *= 2, amp *= 0.5) {
        const r = LL.rng(seed + o * 101);
        const g = new Float32Array(P * P);
        for (let i = 0; i < g.length; i++) g[i] = r();
        const sc = P / N;
        for (let y = 0; y < N; y++) {
          const fy = y * sc, y0 = Math.floor(fy), ty = fy - y0, v = ty * ty * (3 - 2 * ty);
          const r0 = (y0 % P) * P, r1 = ((y0 + 1) % P) * P;
          for (let x = 0; x < N; x++) {
            const fx = x * sc, x0 = Math.floor(fx), tx = fx - x0, u = tx * tx * (3 - 2 * tx);
            const c0 = x0 % P, c1 = (x0 + 1) % P;
            const a = g[r0 + c0], b = g[r0 + c1], c = g[r1 + c0], d = g[r1 + c1];
            f[y * N + x] += amp * (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v);
          }
        }
      }
      // equalise so that a threshold t leaves a fraction (1 - t) above it
      const order = new Uint32Array(N * N);
      for (let i = 0; i < order.length; i++) order[i] = i;
      const sorted = Array.from(order).sort((p, q) => f[p] - f[q]);
      const out = new Uint8Array(N * N);
      for (let i = 0; i < sorted.length; i++) out[sorted[i]] = Math.floor((i / sorted.length) * 256);
      return out;
    };
    const r = chan(11, 4), g = chan(23, 4), b = chan(37, 8);
    const w = LL.rng(99);
    for (let i = 0; i < N * N; i++) {
      data[i * 4] = r[i]; data[i * 4 + 1] = g[i]; data[i * 4 + 2] = b[i]; data[i * 4 + 3] = Math.floor(w() * 256);
    }
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    return tex;
  }

  // per-field lookup shared by the terrain shader and the scenery scatter (so hedges match crops)
  function makeCrop(gl) {
    const W = 32, H = 64;
    const data = new Uint8Array(W * H * 4);
    const r = LL.rng(4242);
    for (let i = 0; i < data.length; i++) data[i] = Math.floor(r() * 256);
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    return { tex, data, W, H };
  }

  // ---------------------------------------------------------------- init
  const G = { F, frame: new Float32Array(F.SIZE), gl: null, prog: {}, stats: { draws: 0, tris: 0 } };

  G.init = function (canvas, opts) {
    const gl = canvas.getContext('webgl2', {
      antialias: true, alpha: false, depth: true, stencil: false,
      powerPreference: opts.preview ? 'default' : 'high-performance',
      preserveDrawingBuffer: false,
    });
    if (!gl) return null;
    G.gl = gl;
    G.shadowSize = opts.shadowSize || 2048;

    // the shaders build in the background while the first view is laid out: see programsReady()
    G.parallel = gl.getExtension('KHR_parallel_shader_compile');
    G.prog.terrain = G.addProgram('terrain', TERRAIN_VS, TERRAIN_FS);
    G.prog.prop = G.addProgram('prop', PROP_VS, PROP_FS);
    G.prog.shadow = G.addProgram('shadow', SHADOW_VS, SHADOW_FS);
    G.prog.bed = G.addProgram('bed', BED_VS, BED_FS);
    G.prog.water = G.addProgram('water', WATER_VS, WATER_FS);
    G.prog.sky = G.addProgram('sky', SKY_VS, SKY_FS);
    G.prog.puff = G.addProgram('puff', PUFF_VS, PUFF_FS);
    G.prog.mote = G.addProgram('mote', MOTE_VS, MOTE_FS);

    G.noise = makeNoise(gl);
    G.crop = makeCrop(gl);

    // shadow map
    const S = G.shadowSize;
    G.shadowTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, G.shadowTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, S, S, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    G.shadowFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, G.shadowFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, G.shadowTex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    // frame UBO
    G.ubo = gl.createBuffer();
    gl.bindBuffer(gl.UNIFORM_BUFFER, G.ubo);
    gl.bufferData(gl.UNIFORM_BUFFER, G.frame.byteLength, gl.DYNAMIC_DRAW);
    gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, G.ubo);

    // fixed texture units: 0 noise, 1 shadow, 2 crop lookup (the samplers are pointed at them in programsReady)
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.noise);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, G.shadowTex);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, G.crop.tex);
    gl.activeTexture(gl.TEXTURE0);

    G.skyVao = gl.createVertexArray();
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    return gl;
  };

  // start a program; it may not be used until programsReady() has returned true
  const pending = [];
  G.addProgram = function (name, vs, fs) {
    const p = startProgram(G.gl, name, vs, fs);
    pending.push(p);
    return p;
  };
  // true once every program is built. Polled once a frame; with force it waits for the compiler instead.
  G.programsReady = function (force) {
    if (!pending.length) return true;
    const gl = G.gl;
    if (G.parallel && !force) {
      for (const p of pending) if (!gl.getProgramParameter(p.p, G.parallel.COMPLETION_STATUS_KHR)) return false;
    }
    for (const p of pending) {
      finishProgram(gl, p);
      gl.useProgram(p.p);
      if (p.u.uNoise) gl.uniform1i(p.u.uNoise, 0);
      if (p.u.uShadow) gl.uniform1i(p.u.uShadow, 1);
      if (p.u.uCrop) gl.uniform1i(p.u.uCrop, 2);
    }
    pending.length = 0;
    return true;
  };

  G.uploadFrame = function () {
    const gl = G.gl;
    gl.bindBuffer(gl.UNIFORM_BUFFER, G.ubo);
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, G.frame);
  };

  // a static mesh in the 20-byte prop layout, from a Builder prototype
  G.meshFromProto = function (p) {
    const gl = G.gl;
    const buf = new ArrayBuffer(p.nv * 20);
    const f32 = new Float32Array(buf), i8 = new Int8Array(buf), u8 = new Uint8Array(buf);
    for (let i = 0; i < p.nv; i++) {
      f32[i * 5] = p.pos[i * 3]; f32[i * 5 + 1] = p.pos[i * 3 + 1]; f32[i * 5 + 2] = p.pos[i * 3 + 2];
      const o = i * 20;
      i8[o + 12] = p.nrm[i * 4]; i8[o + 13] = p.nrm[i * 4 + 1]; i8[o + 14] = p.nrm[i * 4 + 2]; i8[o + 15] = p.nrm[i * 4 + 3];
      u8[o + 16] = p.col[i * 4]; u8[o + 17] = p.col[i * 4 + 1]; u8[o + 18] = p.col[i * 4 + 2]; u8[o + 19] = p.col[i * 4 + 3];
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
    G.propAttribs();
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, p.idx, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, n: p.ni, type: p.idx instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT };
  };
  G.propAttribs = function () {
    const gl = G.gl;
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 20, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 20, 16);
  };

  LL.gfx = G;
})(window.LL);
