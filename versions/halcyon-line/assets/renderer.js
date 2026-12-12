(function () {
  'use strict';

  var HL = (window.HL = window.HL || {});
  var M = HL.math;
  var W = HL.world;
  var MS = HL.meshes;

  function compileShader(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      var info = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error('Shader compile error: ' + info);
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    var vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      var info = gl.getProgramInfoLog(prog);
      gl.deleteProgram(prog);
      throw new Error('Program link error: ' + info);
    }
    return prog;
  }

  function getUniforms(gl, prog, names) {
    var u = {};
    for (var i = 0; i < names.length; i++) {
      u[names[i]] = gl.getUniformLocation(prog, names[i]);
    }
    return u;
  }

  // =========================================================================
  // GLSL ES 3.00 SHADERS
  // =========================================================================

  // 1. Procedural Sky Dome + Clouds + Sun + Stars
  var SKY_VS = [
    '#version 300 es',
    'precision highp float;',
    'out vec2 vNdc;',
    'void main() {',
    '  vec2 pos = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);',
    '  vNdc = pos;',
    '  gl_Position = vec4(pos, 0.9999, 1.0);',
    '}'
  ].join('\n');

  var SKY_FS = [
    '#version 300 es',
    'precision highp float;',
    'in vec2 vNdc;',
    'out vec4 fragColor;',
    'uniform mat4 uInvViewProjRot;',
    'uniform vec3 uSkyZenith;',
    'uniform vec3 uSkyHorizon;',
    'uniform vec3 uSkyGlow;',
    'uniform vec3 uSunDir;',
    'uniform vec3 uSunColor;',
    'uniform float uStarVis;',
    'uniform float uTime;',
    '',
    'float hash21(vec2 p) {',
    '  p = fract(p * vec2(234.34, 435.345));',
    '  p += dot(p, p + 34.23);',
    '  return fract(p.x * p.y);',
    '}',
    '',
    'float vnoise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  float a = hash21(i);',
    '  float b = hash21(i + vec2(1.0, 0.0));',
    '  float c = hash21(i + vec2(0.0, 1.0));',
    '  float d = hash21(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);',
    '}',
    '',
    'float cloudFbm(vec2 p) {',
    '  float s = 0.0;',
    '  float a = 0.52;',
    '  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);',
    '  for (int i = 0; i < 4; i++) {',
    '    s += a * vnoise(p);',
    '    p = rot * p * 2.05 + vec2(13.1, 7.7);',
    '    a *= 0.5;',
    '  }',
    '  return s;',
    '}',
    '',
    'void main() {',
    '  vec4 worldDir4 = uInvViewProjRot * vec4(vNdc, 1.0, 1.0);',
    '  vec3 dir = normalize(worldDir4.xyz / max(worldDir4.w, 1e-5));',
    '  float elev = clamp(dir.y, -0.2, 1.0);',
    '  float hFactor = pow(1.0 - clamp(elev, 0.0, 1.0), 2.25);',
    '  vec3 zenL = pow(max(uSkyZenith, vec3(0.0)), vec3(2.0));',
    '  vec3 horL = pow(max(uSkyHorizon, vec3(0.0)), vec3(2.0));',
    '  vec3 glowL = pow(max(uSkyGlow, vec3(0.0)), vec3(1.8));',
    '  vec3 sunCL = pow(max(uSunColor, vec3(0.0)), vec3(1.5));',
    '  vec3 sky = mix(zenL, horL, hFactor);',
    '',
    '  float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);',
    '  // Anisotropic horizon & solar scatter',
    '  float horizonBand = exp(-abs(elev) * 7.5);',
    '  sky += glowL * (pow(sunDot, 4.0) * 0.45 + horizonBand * pow(sunDot, 1.8) * 0.30);',
    '',
    '  // Twinkling stars in upper sky during twilight/alpine biome',
    '  if (uStarVis > 0.01 && elev > 0.04) {',
    '    vec2 starUv = dir.xz / (dir.y + 0.35) * 95.0;',
    '    vec2 cell = floor(starUv);',
    '    vec2 gv = fract(starUv) - 0.5;',
    '    float rnd = hash21(cell);',
    '    if (rnd > 0.962) {',
    '      vec2 jit = vec2(hash21(cell + 4.1), hash21(cell + 9.7)) - 0.5;',
    '      float d = length(gv - jit * 0.55);',
    '      float tw = 0.65 + 0.35 * sin(uTime * (2.0 + rnd * 4.0) + rnd * 40.0);',
    '      float spark = smoothstep(0.12, 0.01, d) * tw * smoothstep(0.04, 0.28, elev);',
    '      sky += vec3(0.90, 0.95, 1.05) * spark * uStarVis * 1.8;',
    '    }',
    '  }',
    '',
    '  // Solar disc & soft corona',
    '  float corona = pow(sunDot, 64.0) * 0.75;',
    '  float disc = smoothstep(0.9986, 0.9994, sunDot) * 2.8;',
    '  sky += sunCL * (corona + disc);',
    '',
    '  // Painterly drifting cloud layer',
    '  if (elev > 0.015) {',
    '    vec2 cUv = dir.xz / (elev + 0.16) * 1.15 + vec2(uTime * 0.009, -uTime * 0.005);',
    '    float cVal = cloudFbm(cUv);',
    '    float cVal2 = cloudFbm(cUv * 1.8 + vec2(4.2, -2.1));',
    '    float density = smoothstep(0.50, 0.80, cVal * 0.72 + cVal2 * 0.28);',
    '    float fadeH = smoothstep(0.015, 0.18, elev);',
    '    float litEdge = smoothstep(0.45, 0.82, cVal2);',
    '    vec3 cloudShadow = mix(zenL * 0.85 + 0.04, horL, 0.65);',
    '    vec3 cloudLit = mix(vec3(0.95, 0.93, 0.90), glowL, 0.42) * (0.65 + 0.55 * length(sunCL) * 0.577);',
    '    vec3 cloudCol = mix(cloudShadow, cloudLit, 0.45 + 0.55 * litEdge + 0.25 * pow(sunDot, 3.0));',
    '    sky = mix(sky, cloudCol, density * fadeH * (0.65 - 0.30 * uStarVis));',
    '  }',
    '',
    '  // Below horizon guard',
    '  if (elev < 0.0) {',
    '    sky = mix(sky, horL * 0.82, clamp(-elev * 6.0, 0.0, 1.0));',
    '  }',
    '',
    '  fragColor = vec4(sky, 1.0);',
    '}'
  ].join('\n');

  // 2. Shadow Depth Shaders (Direct Mesh & Hardware Instanced)
  var SHADOW_VS = [
    '#version 300 es',
    'precision highp float;',
    'layout(location = 0) in vec3 aPos;',
    'uniform mat4 uLightViewProj;',
    'uniform mat4 uModel;',
    'void main() {',
    '  gl_Position = uLightViewProj * (uModel * vec4(aPos, 1.0));',
    '}'
  ].join('\n');

  var SHADOW_INST_VS = [
    '#version 300 es',
    'precision highp float;',
    'layout(location = 0) in vec3 aPos;',
    'layout(location = 4) in vec4 aInstPosYaw;',   // xyz = renderRelPos, w = yaw
    'layout(location = 5) in vec4 aInstScaleCol;', // x = scale, yzw = tint
    'uniform mat4 uLightViewProj;',
    'uniform int uAnimMode;',
    'uniform float uTime;',
    'void main() {',
    '  vec3 p = aPos;',
    '  float phase = aInstPosYaw.w * 3.7 + aInstPosYaw.x * 0.11;',
    '  if (uAnimMode == 1) {',
    '    float ang = uTime * 0.72 + phase;',
    '    float ca = cos(ang), sa = sin(ang);',
    '    vec2 d = vec2(p.x, p.y - 8.2);',
    '    p.x = d.x * ca - d.y * sa;',
    '    p.y = 8.2 + d.x * sa + d.y * ca;',
    '  } else if (uAnimMode == 3) {',
    '    p.y += sin(uTime * 5.2 + phase) * 0.22 * abs(p.x);',
    '  }',
    '  p *= aInstScaleCol.x;',
    '  float cy = cos(aInstPosYaw.w), sy = sin(aInstPosYaw.w);',
    '  vec3 wp = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy) + aInstPosYaw.xyz;',
    '  if (uAnimMode == 3) {',
    '    float oa = uTime * 0.42 + phase;',
    '    wp.x += cos(oa) * 8.0;',
    '    wp.z += sin(oa) * 8.0;',
    '  }',
    '  gl_Position = uLightViewProj * vec4(wp, 1.0);',
    '}'
  ].join('\n');

  var SHADOW_FS = [
    '#version 300 es',
    'precision mediump float;',
    'void main() {}'
  ].join('\n');

  // 3. Shared Lit & Shadowed Fragment Shader (Terrain, Track, Viaduct, Train, Props)
  var LIT_COMMON_FS = [
    '#version 300 es',
    'precision highp float;',
    'in vec3 vPosRel;',
    'in vec3 vWorldMod;',
    'in vec3 vNormal;',
    'in vec3 vColor;',
    'in vec3 vParams;', // x = ao, y = roughness, z = emissiveMode
    'in vec4 vShadowCoord;',
    'out vec4 fragColor;',
    '',
    'uniform highp sampler2DShadow uShadowMap;',
    'uniform vec3 uCamPosRel;',
    'uniform vec3 uSunDir;',
    'uniform vec3 uSunColor;',
    'uniform vec3 uHemiSky;',
    'uniform vec3 uHemiGround;',
    'uniform vec3 uFogColor;',
    'uniform vec3 uSkyGlow;',
    'uniform float uFogDensity;',
    'uniform float uNightGlow;',
    'uniform float uMicroGrain;',
    '',
    'float hash31(vec3 p) {',
    '  p = fract(p * 0.1031);',
    '  p += dot(p, p.yzx + 33.33);',
    '  return fract((p.x + p.y) * p.z);',
    '}',
    '',
    'float sampleSoftShadow(vec4 sc, float ndotl) {',
    '  vec3 proj = sc.xyz / max(sc.w, 1e-5);',
    '  proj = proj * 0.5 + 0.5;',
    '  if (proj.x <= 0.01 || proj.x >= 0.99 || proj.y <= 0.01 || proj.y >= 0.99 || proj.z >= 0.998) {',
    '    return 1.0;',
    '  }',
    '  float bias = max(0.0016 * (1.0 - ndotl), 0.00055);',
    '  float zRef = proj.z - bias;',
    '  vec2 texel = 1.0 / vec2(textureSize(uShadowMap, 0));',
    '  float sum = 0.0;',
    '  sum += texture(uShadowMap, vec3(proj.xy + vec2(-0.9, -0.4) * texel, zRef));',
    '  sum += texture(uShadowMap, vec3(proj.xy + vec2( 0.9, -0.4) * texel, zRef));',
    '  sum += texture(uShadowMap, vec3(proj.xy + vec2( 0.0,  0.0) * texel, zRef));',
    '  sum += texture(uShadowMap, vec3(proj.xy + vec2(-0.4,  0.9) * texel, zRef));',
    '  sum += texture(uShadowMap, vec3(proj.xy + vec2( 0.6,  0.8) * texel, zRef));',
    '  float edgeFade = smoothstep(0.49, 0.41, max(abs(proj.x - 0.5), abs(proj.y - 0.5)));',
    '  return mix(1.0, sum * 0.2, edgeFade);',
    '}',
    '',
    'void main() {',
    '  vec3 N = normalize(vNormal);',
    '  vec3 V = normalize(uCamPosRel - vPosRel);',
    '  vec3 L = normalize(uSunDir);',
    '  float ao = vParams.x;',
    '  float rough = clamp(vParams.y, 0.08, 1.0);',
    '  float emMode = vParams.z;',
    '',
    '  vec3 albedo = pow(max(vColor, vec3(0.0)), vec3(1.95));',
    '  if (uMicroGrain > 0.01 && emMode < 0.1) {',
    '    float g1 = hash31(floor(vWorldMod * 1.8));',
    '    float g2 = hash31(floor(vWorldMod * 0.45));',
    '    float grain = (g1 * 0.5 + g2 * 0.5 - 0.5) * uMicroGrain;',
    '    albedo *= (1.0 + grain);',
    '  }',
    '',
    '  vec3 sunCL = pow(max(uSunColor, vec3(0.0)), vec3(1.5)) * 1.48;',
    '  vec3 hemiSkyL = pow(max(uHemiSky, vec3(0.0)), vec3(1.75)) * 0.82;',
    '  vec3 hemiGndL = pow(max(uHemiGround, vec3(0.0)), vec3(1.75)) * 0.72;',
    '  vec3 fogCL = pow(max(uFogColor, vec3(0.0)), vec3(2.0));',
    '  vec3 glowCL = pow(max(uSkyGlow, vec3(0.0)), vec3(1.8));',
    '',
    '  float rawNdotL = dot(N, L);',
    '  float wrapDiff = clamp((rawNdotL + 0.12) / 1.12, 0.0, 1.0);',
    '  float shadow = (rawNdotL > -0.08) ? sampleSoftShadow(vShadowCoord, max(rawNdotL, 0.0)) : 0.0;',
    '  float sunTerm = wrapDiff * (0.10 + 0.90 * shadow);',
    '',
    '  // Hemisphere sky-ground ambient',
    '  float hemiT = N.y * 0.5 + 0.5;',
    '  vec3 ambient = mix(hemiGndL, hemiSkyL, hemiT) * ao;',
    '',
    '  // Specular highlight (sharp & gleaming on rails/brass, soft on paint/rock)',
    '  vec3 H = normalize(L + V);',
    '  float shininess = mix(140.0, 10.0, rough);',
    '  float specStrength = mix(0.95, 0.025, rough);',
    '  float spec = pow(max(dot(N, H), 0.0), shininess) * specStrength * shadow * step(0.0, rawNdotL);',
    '',
    '  // Subtle atmospheric rim backlight',
    '  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.5);',
    '  vec3 rim = hemiSkyL * fres * (0.20 * ao);',
    '',
    '  vec3 lit = albedo * (ambient + sunCL * sunTerm) + sunCL * spec + rim;',
    '',
    '  // Emissive windows, headlamp, ruby tail lights, signals & lighthouse beacon',
    '  if (emMode > 0.5) {',
    '    vec3 emCol = pow(max(vColor, vec3(0.0)), vec3(1.6));',
    '    float boost = (emMode > 1.5) ? (1.85 + 1.10 * uNightGlow) : (0.42 + 2.15 * uNightGlow);',
    '    lit = mix(lit, emCol * boost, 0.94);',
    '  }',
    '',
    '  // Dual-tone aerial perspective distance fog',
    '  float dist = length(uCamPosRel - vPosRel);',
    '  float fogF = 1.0 - exp(-pow(dist * uFogDensity * 0.78, 1.75));',
    '  float sunAlign = pow(max(dot(-V, L), 0.0), 5.0);',
    '  vec3 fogTint = mix(fogCL, glowCL, sunAlign * 0.38);',
    '  vec3 finalCol = mix(lit, fogTint, clamp(fogF, 0.0, 0.95));',
    '',
    '  fragColor = vec4(finalCol, 1.0);',
    '}'
  ].join('\n');

  var MAIN_VS = [
    '#version 300 es',
    'precision highp float;',
    'layout(location = 0) in vec3 aPos;',
    'layout(location = 1) in vec3 aNormal;',
    'layout(location = 2) in vec3 aColor;',
    'layout(location = 3) in vec3 aParams;',
    'uniform mat4 uViewProj;',
    'uniform mat4 uLightViewProj;',
    'uniform mat4 uModel;',
    'uniform vec3 uWorldModOffset;',
    'out vec3 vPosRel;',
    'out vec3 vWorldMod;',
    'out vec3 vNormal;',
    'out vec3 vColor;',
    'out vec3 vParams;',
    'out vec4 vShadowCoord;',
    'void main() {',
    '  vec4 wp = uModel * vec4(aPos, 1.0);',
    '  vPosRel = wp.xyz;',
    '  vWorldMod = aPos + uWorldModOffset;',
    '  vNormal = mat3(uModel) * aNormal;',
    '  vColor = aColor;',
    '  vParams = aParams;',
    '  vShadowCoord = uLightViewProj * wp;',
    '  gl_Position = uViewProj * wp;',
    '}'
  ].join('\n');

  var INST_VS = [
    '#version 300 es',
    'precision highp float;',
    'layout(location = 0) in vec3 aPos;',
    'layout(location = 1) in vec3 aNormal;',
    'layout(location = 2) in vec3 aColor;',
    'layout(location = 3) in vec3 aParams;',
    'layout(location = 4) in vec4 aInstPosYaw;',   // xyz = renderRelPos, w = yaw
    'layout(location = 5) in vec4 aInstScaleCol;', // x = scale, yzw = tint
    'uniform mat4 uViewProj;',
    'uniform mat4 uLightViewProj;',
    'uniform int uAnimMode;',
    'uniform float uWindSway;',
    'uniform float uTime;',
    'out vec3 vPosRel;',
    'out vec3 vWorldMod;',
    'out vec3 vNormal;',
    'out vec3 vColor;',
    'out vec3 vParams;',
    'out vec4 vShadowCoord;',
    'void main() {',
    '  vec3 p = aPos;',
    '  vec3 n = aNormal;',
    '  float yaw = aInstPosYaw.w;',
    '  float phase = yaw * 3.7 + aInstPosYaw.x * 0.11 + aInstPosYaw.z * 0.07;',
    '',
    '  if (uAnimMode == 1) {',
    '    // Rotating windmill sails around hub (0, 8.2)',
    '    float ang = uTime * 0.72 + phase;',
    '    float ca = cos(ang), sa = sin(ang);',
    '    vec2 d = vec2(p.x, p.y - 8.2);',
    '    p.x = d.x * ca - d.y * sa;',
    '    p.y = 8.2 + d.x * sa + d.y * ca;',
    '    vec2 dn = n.xy;',
    '    n.x = dn.x * ca - dn.y * sa;',
    '    n.y = dn.x * sa + dn.y * ca;',
    '  } else if (uAnimMode == 2) {',
    '    // Gently rocking sailboat on fjord waves',
    '    float roll = sin(uTime * 1.55 + phase) * 0.065;',
    '    float cr = cos(roll), sr = sin(roll);',
    '    vec2 pr = vec2(p.x * cr - p.y * sr, p.x * sr + p.y * cr);',
    '    p.x = pr.x; p.y = pr.y + sin(uTime * 1.9 + phase) * 0.08;',
    '    vec2 nr = vec2(n.x * cr - n.y * sr, n.x * sr + n.y * cr);',
    '    n.x = nr.x; n.y = nr.y;',
    '  } else if (uAnimMode == 3) {',
    '    // Soaring bird wing flap + tangent heading',
    '    float oa = uTime * 0.42 + phase;',
    '    p.y += sin(uTime * 5.2 + phase) * 0.22 * abs(p.x);',
    '    yaw = -oa;',
    '  } else if (uWindSway > 0.01 && p.y > 1.2) {',
    '    p.x += sin(uTime * 1.7 + phase) * 0.045 * (p.y - 1.2) * uWindSway;',
    '  }',
    '',
    '  p *= aInstScaleCol.x;',
    '  float cy = cos(yaw), sy = sin(yaw);',
    '  vec3 wp = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy) + aInstPosYaw.xyz;',
    '  if (uAnimMode == 3) {',
    '    float oa2 = uTime * 0.42 + phase;',
    '    wp.x += cos(oa2) * 8.0;',
    '    wp.z += sin(oa2) * 8.0;',
    '  }',
    '  vec3 wn = vec3(n.x * cy + n.z * sy, n.y, -n.x * sy + n.z * cy);',
    '  vPosRel = wp;',
    '  vWorldMod = p;',
    '  vNormal = wn;',
    '  // Preserve emissive window/lamp colors untouched; tint non-emissive surfaces!',
    '  vColor = (aParams.z > 0.5) ? aColor : (aColor * aInstScaleCol.yzw);',
    '  vParams = aParams;',
    '  vShadowCoord = uLightViewProj * vec4(wp, 1.0);',
    '  gl_Position = uViewProj * vec4(wp, 1.0);',
    '}'
  ].join('\n');

  // 4. Animated Reflective/Refractive Water Shader
  var WATER_VS = [
    '#version 300 es',
    'precision highp float;',
    'layout(location = 0) in vec4 aWaterVert;', // xyz = chunkRelPos, w = waterDepth
    'uniform mat4 uViewProj;',
    'uniform mat4 uLightViewProj;',
    'uniform vec3 uChunkOffsetRel;',
    'uniform vec3 uWorldModOffset;',
    'out vec3 vPosRel;',
    'out vec2 vWorldXZ;',
    'out float vDepth;',
    'out vec4 vShadowCoord;',
    'void main() {',
    '  vec3 wp = aWaterVert.xyz + uChunkOffsetRel;',
    '  vPosRel = wp;',
    '  vWorldXZ = aWaterVert.xz + uWorldModOffset.xz;',
    '  vDepth = aWaterVert.w;',
    '  vShadowCoord = uLightViewProj * vec4(wp, 1.0);',
    '  gl_Position = uViewProj * vec4(wp, 1.0);',
    '}'
  ].join('\n');

  var WATER_FS = [
    '#version 300 es',
    'precision highp float;',
    'in vec3 vPosRel;',
    'in vec2 vWorldXZ;',
    'in float vDepth;',
    'in vec4 vShadowCoord;',
    'out vec4 fragColor;',
    '',
    'uniform highp sampler2DShadow uShadowMap;',
    'uniform vec3 uCamPosRel;',
    'uniform vec3 uSunDir;',
    'uniform vec3 uSunColor;',
    'uniform vec3 uSkyZenith;',
    'uniform vec3 uSkyHorizon;',
    'uniform vec3 uSkyGlow;',
    'uniform vec3 uWaterShallow;',
    'uniform vec3 uWaterDeep;',
    'uniform vec3 uFogColor;',
    'uniform float uFogDensity;',
    'uniform float uTime;',
    '',
    'float hashW(vec2 p) {',
    '  p = fract(p * vec2(123.34, 345.45));',
    '  p += dot(p, p + 34.345);',
    '  return fract(p.x * p.y);',
    '}',
    'float noiseW(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hashW(i), hashW(i + vec2(1.0, 0.0)), u.x),',
    '             mix(hashW(i + vec2(0.0, 1.0)), hashW(i + vec2(1.0, 1.0)), u.x), u.y);',
    '}',
    'float rippleHeight(vec2 p, float t) {',
    '  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);',
    '  float h = noiseW(p * 0.28 + vec2(t * 0.32, -t * 0.21)) * 0.55;',
    '  p = rot * p;',
    '  h += noiseW(p * 0.62 + vec2(-t * 0.41, t * 0.29)) * 0.30;',
    '  p = rot * p;',
    '  h += noiseW(p * 1.35 + vec2(t * 0.55, t * 0.37)) * 0.15;',
    '  return h;',
    '}',
    '',
    'void main() {',
    '  if (vDepth <= -0.02) discard;',
    '',
    '  // Organic multi-scale non-periodic water ripple normals (zero sine-bar striping!)',
    '  vec2 p = vWorldXZ;',
    '  float eps = 0.22;',
    '  float hC = rippleHeight(p, uTime);',
    '  float hX = rippleHeight(p + vec2(eps, 0.0), uTime);',
    '  float hZ = rippleHeight(p + vec2(0.0, eps), uTime);',
    '  vec3 N = normalize(vec3((hC - hX) * 0.36, 1.0, (hC - hZ) * 0.36));',
    '',
    '  vec3 V = normalize(uCamPosRel - vPosRel);',
    '  vec3 L = normalize(uSunDir);',
    '',
    '  vec3 zenL = pow(max(uSkyZenith, vec3(0.0)), vec3(2.0));',
    '  vec3 horL = pow(max(uSkyHorizon, vec3(0.0)), vec3(2.0));',
    '  vec3 glowL = pow(max(uSkyGlow, vec3(0.0)), vec3(1.8));',
    '  vec3 sunCL = pow(max(uSunColor, vec3(0.0)), vec3(1.5)) * 1.45;',
    '  vec3 shL = pow(max(uWaterShallow, vec3(0.0)), vec3(1.95));',
    '  vec3 dpL = pow(max(uWaterDeep, vec3(0.0)), vec3(1.95));',
    '  vec3 fogCL = pow(max(uFogColor, vec3(0.0)), vec3(2.0));',
    '',
    '  // Shadow lookup on water surface',
    '  vec3 proj = (vShadowCoord.xyz / max(vShadowCoord.w, 1e-5)) * 0.5 + 0.5;',
    '  float shadow = 1.0;',
    '  if (proj.x > 0.01 && proj.x < 0.99 && proj.y > 0.01 && proj.y < 0.99 && proj.z < 0.998) {',
    '    shadow = texture(uShadowMap, vec3(proj.xy, proj.z - 0.0012));',
    '  }',
    '',
    '  float depthT = clamp(vDepth / 4.0, 0.0, 1.0);',
    '  vec3 bodyCol = mix(shL, dpL, depthT) * (0.38 + 0.72 * shadow);',
    '',
    '  // Fresnel sky reflection',
    '  vec3 R = reflect(-V, N);',
    '  float rElev = clamp(R.y, 0.0, 1.0);',
    '  vec3 skyRefl = mix(horL, zenL, pow(rElev, 0.65));',
    '  skyRefl += glowL * pow(max(dot(R, L), 0.0), 5.0) * 0.35;',
    '  float fresnel = 0.06 + 0.72 * pow(1.0 - max(dot(N, V), 0.0), 3.8);',
    '  vec3 col = mix(bodyCol, skyRefl, fresnel);',
    '',
    '  // Sparkling sun glitter',
    '  vec3 H = normalize(L + V);',
    '  float spec = pow(max(dot(N, H), 0.0), 170.0) * 2.4 * shadow;',
    '  col += sunCL * spec;',
    '',
    '  // Animated shoreline lacy white foam',
    '  float foamWave = 0.38 + 0.22 * hC;',
    '  float foam = (1.0 - smoothstep(0.03, foamWave, vDepth)) * smoothstep(-0.02, 0.05, vDepth);',
    '  col = mix(col, vec3(0.88, 0.94, 0.98) * (0.55 + 0.45 * shadow), foam * 0.85);',
    '',
    '  // Aerial perspective fog',
    '  float dist = length(uCamPosRel - vPosRel);',
    '  float fogF = 1.0 - exp(-pow(dist * uFogDensity * 0.78, 1.75));',
    '  float sunAlign = pow(max(dot(-V, L), 0.0), 5.0);',
    '  vec3 fogTint = mix(fogCL, glowL, sunAlign * 0.38);',
    '  col = mix(col, fogTint, clamp(fogF, 0.0, 0.95));',
    '',
    '  float alpha = clamp(0.74 + 0.22 * depthT + foam * 0.25, 0.0, 0.97) * smoothstep(0.0, 0.09, vDepth);',
    '  fragColor = vec4(col, alpha);',
    '}'
  ].join('\n');

  // 5. Volumetric-Look 3D Soft Steam Plume Shader
  var STEAM_VS = [
    '#version 300 es',
    'precision highp float;',
    'layout(location = 0) in vec3 aPos;',
    'layout(location = 1) in vec3 aNormal;',
    'layout(location = 4) in vec4 aSteamPosRad;', // xyz = posRel, w = radius
    'layout(location = 5) in vec4 aSteamParams;', // x = alpha, y = seed
    'uniform mat4 uViewProj;',
    'out vec3 vPosRel;',
    'out vec3 vNormal;',
    'out float vAlpha;',
    'void main() {',
    '  // Subtle organic puff wobble',
    '  float wob = 1.0 + 0.14 * sin(aPos.x * 4.0 + aSteamParams.y) * cos(aPos.z * 4.0 - aSteamParams.y);',
    '  vec3 wp = aSteamPosRad.xyz + aPos * (aSteamPosRad.w * wob);',
    '  vPosRel = wp;',
    '  vNormal = aNormal;',
    '  vAlpha = aSteamParams.x;',
    '  gl_Position = uViewProj * vec4(wp, 1.0);',
    '}'
  ].join('\n');

  var STEAM_FS = [
    '#version 300 es',
    'precision highp float;',
    'in vec3 vPosRel;',
    'in vec3 vNormal;',
    'in float vAlpha;',
    'out vec4 fragColor;',
    'uniform vec3 uCamPosRel;',
    'uniform vec3 uSunDir;',
    'uniform vec3 uSunColor;',
    'uniform vec3 uHemiSky;',
    'uniform vec3 uFogColor;',
    'uniform float uFogDensity;',
    'void main() {',
    '  vec3 N = normalize(vNormal);',
    '  vec3 V = normalize(uCamPosRel - vPosRel);',
    '  vec3 L = normalize(uSunDir);',
    '  float edgeSoft = pow(max(dot(N, V), 0.0), 1.35);',
    '  float alpha = vAlpha * edgeSoft;',
    '  if (alpha < 0.005) discard;',
    '  float sunLit = clamp(dot(N, L) * 0.5 + 0.55, 0.0, 1.0);',
    '  vec3 hemiL = pow(max(uHemiSky, vec3(0.0)), vec3(1.8));',
    '  vec3 sunL = pow(max(uSunColor, vec3(0.0)), vec3(1.5));',
    '  vec3 fogCL = pow(max(uFogColor, vec3(0.0)), vec3(2.0));',
    '  vec3 shadowTone = hemiL * 0.65 + vec3(0.14);',
    '  vec3 brightTone = vec3(0.95, 0.94, 0.92) * (0.55 + 0.55 * sunL);',
    '  vec3 col = mix(shadowTone, brightTone, sunLit);',
    '  float dist = length(uCamPosRel - vPosRel);',
    '  float fogF = 1.0 - exp(-pow(dist * uFogDensity * 0.78, 1.75));',
    '  col = mix(col, fogCL, clamp(fogF, 0.0, 0.95));',
    '  fragColor = vec4(col, clamp(alpha, 0.0, 0.88));',
    '}'
  ].join('\n');

  // 6. Additive Volumetric Headlamp Cone Shader
  var BEAM_VS = [
    '#version 300 es',
    'precision highp float;',
    'layout(location = 0) in vec3 aPos;',
    'layout(location = 1) in vec3 aNormal;',
    'layout(location = 2) in vec3 aColor;',
    'layout(location = 3) in vec3 aParams;', // x = longitudinal fade [1 at lamp -> 0 at tip]
    'uniform mat4 uViewProj;',
    'uniform mat4 uModel;',
    'out vec3 vPosRel;',
    'out vec3 vNormal;',
    'out vec3 vColor;',
    'out float vFade;',
    'void main() {',
    '  vec4 wp = uModel * vec4(aPos, 1.0);',
    '  vPosRel = wp.xyz;',
    '  vNormal = normalize(mat3(uModel) * aNormal);',
    '  vColor = aColor;',
    '  vFade = aParams.x;',
    '  gl_Position = uViewProj * wp;',
    '}'
  ].join('\n');

  var BEAM_FS = [
    '#version 300 es',
    'precision highp float;',
    'in vec3 vPosRel;',
    'in vec3 vNormal;',
    'in vec3 vColor;',
    'in float vFade;',
    'out vec4 fragColor;',
    'uniform vec3 uCamPosRel;',
    'uniform float uBeamIntensity;',
    'void main() {',
    '  vec3 V = normalize(uCamPosRel - vPosRel);',
    '  float softCyl = pow(abs(dot(normalize(vNormal), V)), 1.6);',
    '  float intensity = vFade * vFade * softCyl * uBeamIntensity;',
    '  fragColor = vec4(vColor * intensity, 1.0);',
    '}'
  ].join('\n');

  // 7. Post-Processing: Bright-Pass Extract, Blur, and ACES Composite
  var POST_VS = [
    '#version 300 es',
    'precision highp float;',
    'out vec2 vUv;',
    'void main() {',
    '  vec2 pos = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);',
    '  vUv = pos * 0.5 + 0.5;',
    '  gl_Position = vec4(pos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var BLOOM_EXTRACT_FS = [
    '#version 300 es',
    'precision highp float;',
    'in vec2 vUv;',
    'out vec4 fragColor;',
    'uniform sampler2D uSceneTex;',
    'void main() {',
    '  vec3 c = texture(uSceneTex, vUv).rgb;',
    '  float lum = max(c.r, max(c.g, c.b));',
    '  float knee = smoothstep(0.82, 1.35, lum);',
    '  fragColor = vec4(c * knee * 0.65, 1.0);',
    '}'
  ].join('\n');

  var BLUR_FS = [
    '#version 300 es',
    'precision highp float;',
    'in vec2 vUv;',
    'out vec4 fragColor;',
    'uniform sampler2D uTex;',
    'uniform vec2 uDir;',
    'void main() {',
    '  vec3 sum = texture(uTex, vUv).rgb * 0.227027;',
    '  vec2 off1 = uDir * 1.384615;',
    '  vec2 off2 = uDir * 3.230769;',
    '  sum += texture(uTex, vUv + off1).rgb * 0.316216;',
    '  sum += texture(uTex, vUv - off1).rgb * 0.316216;',
    '  sum += texture(uTex, vUv + off2).rgb * 0.070270;',
    '  sum += texture(uTex, vUv - off2).rgb * 0.070270;',
    '  fragColor = vec4(sum, 1.0);',
    '}'
  ].join('\n');

  var COMPOSITE_FS = [
    '#version 300 es',
    'precision highp float;',
    'in vec2 vUv;',
    'out vec4 fragColor;',
    'uniform sampler2D uSceneTex;',
    'uniform sampler2D uBloomTex;',
    '',
    'vec3 acesFilm(vec3 x) {',
    '  float a = 2.51;',
    '  float b = 0.03;',
    '  float c = 2.43;',
    '  float d = 0.59;',
    '  float e = 0.14;',
    '  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);',
    '}',
    '',
    'void main() {',
    '  vec3 hdr = texture(uSceneTex, vUv).rgb + texture(uBloomTex, vUv).rgb * 0.75;',
    '  // Subtle warm exposure & ACES tone mapping',
    '  vec3 mapped = acesFilm(hdr * 0.96);',
    '  // Subtle lens vignette',
    '  vec2 d = vUv - 0.5;',
    '  float vig = 1.0 - dot(d, d) * 0.24;',
    '  mapped *= vig;',
    '  // Linear -> sRGB',
    '  vec3 srgb = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));',
    '  fragColor = vec4(srgb, 1.0);',
    '}'
  ].join('\n');

  // =========================================================================
  // GPU MESH HELPERS
  // =========================================================================
  function createStaticMeshVAO(gl, geo) {
    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    var vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, geo.verts, gl.STATIC_DRAW);

    var stride = MS.VERT_FLOATS * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, stride, 36);

    var ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.indices, gl.STATIC_DRAW);

    gl.bindVertexArray(null);
    return {
      vao: vao,
      vbo: vbo,
      ibo: ibo,
      count: geo.iCount,
      indexType: gl.UNSIGNED_INT
    };
  }

  function createInstancedProtoGPU(gl, protoDef, maxInstances) {
    var geo = protoDef.geo;
    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    var vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, geo.verts, gl.STATIC_DRAW);

    var stride = MS.VERT_FLOATS * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, stride, 36);

    var ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.indices, gl.STATIC_DRAW);

    var cap = maxInstances || 2048;
    var instData = new Float32Array(cap * 8);
    var instVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instVbo);
    gl.bufferData(gl.ARRAY_BUFFER, instData.byteLength, gl.DYNAMIC_DRAW);

    // Location 4: vec4 (relX, wy, relZ, yaw), Location 5: vec4 (scale, r, g, b)
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 32, 0);
    gl.vertexAttribDivisor(4, 1);

    gl.enableVertexAttribArray(5);
    gl.vertexAttribPointer(5, 4, gl.FLOAT, false, 32, 16);
    gl.vertexAttribDivisor(5, 1);

    gl.bindVertexArray(null);

    var isFoliage =
      protoDef.name === 'pine' ||
      protoDef.name === 'snowPine' ||
      protoDef.name === 'deciduous' ||
      protoDef.name === 'shrub';

    return {
      name: protoDef.name,
      animMode: protoDef.animMode || 0,
      windSway: isFoliage ? 1.0 : 0.0,
      castsShadow: protoDef.name !== 'bird',
      vao: vao,
      vbo: vbo,
      ibo: ibo,
      instVbo: instVbo,
      instData: instData,
      maxInstances: cap,
      instanceCount: 0,
      indexCount: geo.iCount
    };
  }

  // Build soft 3D sphere mesh for steam puffs + headlamp beam cone mesh
  function buildSteamSphereGeo() {
    var mb = new MS.MeshBuilder(128, 384);
    var lat = 8, lon = 12;
    for (var i = 0; i <= lat; i++) {
      var phi = (i / lat) * Math.PI;
      var sp = Math.sin(phi), cp = Math.cos(phi);
      for (var j = 0; j <= lon; j++) {
        var th = (j / lon) * Math.PI * 2;
        var nx = Math.cos(th) * sp;
        var ny = cp;
        var nz = Math.sin(th) * sp;
        mb.pushVert(nx, ny, nz, nx, ny, nz, 1, 1, 1, 1, 0.9, 0);
      }
    }
    var row = lon + 1;
    for (var a = 0; a < lat; a++) {
      for (var b = 0; b < lon; b++) {
        var i0 = a * row + b;
        var i1 = i0 + 1;
        var i2 = i0 + row;
        var i3 = i2 + 1;
        mb.pushTri(i0, i3, i2);
        mb.pushTri(i0, i1, i3);
      }
    }
    return mb.toGeometry();
  }

  function buildHeadlampConeGeo() {
    // Open cone extending from (0, 3.24, -4.52) out to (0, 1.3, -29.0)
    var mb = new MS.MeshBuilder(64, 192);
    var segs = 16;
    var r0 = 0.22, r1 = 3.6;
    var y0 = 3.24, z0 = -4.52;
    var y1 = 1.45, z1 = -28.5;
    var col = [1.0, 0.88, 0.56];
    for (var i = 0; i <= segs; i++) {
      var ang = (i / segs) * Math.PI * 2;
      var ca = Math.cos(ang), sa = Math.sin(ang);
      mb.pushVert(ca * r0, y0 + sa * r0, z0, ca, sa, 0.12, col[0], col[1], col[2], 1.0, 0, 0);
      mb.pushVert(ca * r1, y1 + sa * r1, z1, ca, sa, 0.12, col[0], col[1], col[2], 0.0, 0, 0);
    }
    for (var j = 0; j < segs; j++) {
      var k = j * 2;
      mb.pushTri(k, k + 1, k + 3);
      mb.pushTri(k, k + 3, k + 2);
      // Double-sided so visible from outside and oblique behind
      mb.pushTri(k, k + 3, k + 1);
      mb.pushTri(k, k + 2, k + 3);
    }
    return mb.toGeometry();
  }

  // Create pre-allocated GPU buffers for one reusable chunk slot
  function createChunkGPUSlot(gl, cpuSlot) {
    // 1. Terrain VAO (fixed vertex & index count every chunk!)
    var terrVao = gl.createVertexArray();
    gl.bindVertexArray(terrVao);
    var terrVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, terrVbo);
    gl.bufferData(gl.ARRAY_BUFFER, cpuSlot.terrainVerts.byteLength, gl.DYNAMIC_DRAW);
    var stride = MS.VERT_FLOATS * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, stride, 36);

    var terrIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, terrIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, cpuSlot.terrainIndices, gl.STATIC_DRAW);

    // 2. Water VAO (fixed vertex & index count every chunk!)
    var watVao = gl.createVertexArray();
    gl.bindVertexArray(watVao);
    var watVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, watVbo);
    gl.bufferData(gl.ARRAY_BUFFER, cpuSlot.waterVerts.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, terrIbo);

    // 3. Track & Viaduct VAO (variable triangle count up to pre-allocated capacity)
    var trkVao = gl.createVertexArray();
    gl.bindVertexArray(trkVao);
    var trkVboCap = 96000 * 4;
    var trkIboCap = 24000 * 4;
    var trkVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, trkVbo);
    gl.bufferData(gl.ARRAY_BUFFER, trkVboCap, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, stride, 36);

    var trkIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, trkIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, trkIboCap, gl.DYNAMIC_DRAW);

    gl.bindVertexArray(null);

    return {
      cpu: cpuSlot,
      terrVao: terrVao,
      terrVbo: terrVbo,
      terrIbo: terrIbo,
      watVao: watVao,
      watVbo: watVbo,
      trkVao: trkVao,
      trkVbo: trkVbo,
      trkIbo: trkIbo,
      trkVboCap: trkVboCap,
      trkIboCap: trkIboCap
    };
  }

  function uploadChunkGPUSlot(gl, gpuSlot) {
    var cpu = gpuSlot.cpu;
    gl.bindBuffer(gl.ARRAY_BUFFER, gpuSlot.terrVbo);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, cpu.terrainVerts);

    if (cpu.hasWater) {
      gl.bindBuffer(gl.ARRAY_BUFFER, gpuSlot.watVbo);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, cpu.waterVerts);
    }

    var tvBytes = cpu.trackVertCount * MS.VERT_FLOATS * 4;
    var tiBytes = cpu.trackIndexCount * 4;
    gl.bindBuffer(gl.ARRAY_BUFFER, gpuSlot.trkVbo);
    if (tvBytes > gpuSlot.trkVboCap) {
      gpuSlot.trkVboCap = tvBytes * 2;
      gl.bufferData(gl.ARRAY_BUFFER, gpuSlot.trkVboCap, gl.DYNAMIC_DRAW);
    }
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, cpu.trackVerts.subarray(0, cpu.trackVertCount * MS.VERT_FLOATS));

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gpuSlot.trkIbo);
    if (tiBytes > gpuSlot.trkIboCap) {
      gpuSlot.trkIboCap = tiBytes * 2;
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, gpuSlot.trkIboCap, gl.DYNAMIC_DRAW);
    }
    gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, cpu.trackIndices.subarray(0, cpu.trackIndexCount));
  }

  // =========================================================================
  // MAIN RENDERER CLASS
  // =========================================================================
  function Renderer(canvas, isPreview) {
    this.canvas = canvas;
    this.isPreview = !!isPreview;
    var gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false, // We use our own 4x MSAA HDR/post-FX FBO!
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false
    });
    if (!gl) {
      throw new Error('WebGL2 not available');
    }
    this.gl = gl;
    this.hasFloatColor = !!gl.getExtension('EXT_color_buffer_float');

    // Compile all shader programs
    this.skyProg = createProgram(gl, SKY_VS, SKY_FS);
    this.skyU = getUniforms(gl, this.skyProg, [
      'uInvViewProjRot', 'uSkyZenith', 'uSkyHorizon', 'uSkyGlow',
      'uSunDir', 'uSunColor', 'uStarVis', 'uTime'
    ]);

    this.shadowProg = createProgram(gl, SHADOW_VS, SHADOW_FS);
    this.shadowU = getUniforms(gl, this.shadowProg, ['uLightViewProj', 'uModel']);

    this.shadowInstProg = createProgram(gl, SHADOW_INST_VS, SHADOW_FS);
    this.shadowInstU = getUniforms(gl, this.shadowInstProg, [
      'uLightViewProj', 'uAnimMode', 'uTime'
    ]);

    this.mainProg = createProgram(gl, MAIN_VS, LIT_COMMON_FS);
    this.mainU = getUniforms(gl, this.mainProg, [
      'uViewProj', 'uLightViewProj', 'uModel', 'uWorldModOffset',
      'uShadowMap', 'uCamPosRel', 'uSunDir', 'uSunColor',
      'uHemiSky', 'uHemiGround', 'uFogColor', 'uSkyGlow',
      'uFogDensity', 'uNightGlow', 'uMicroGrain'
    ]);

    this.instProg = createProgram(gl, INST_VS, LIT_COMMON_FS);
    this.instU = getUniforms(gl, this.instProg, [
      'uViewProj', 'uLightViewProj', 'uAnimMode', 'uWindSway', 'uTime',
      'uShadowMap', 'uCamPosRel', 'uSunDir', 'uSunColor',
      'uHemiSky', 'uHemiGround', 'uFogColor', 'uSkyGlow',
      'uFogDensity', 'uNightGlow', 'uMicroGrain'
    ]);

    this.waterProg = createProgram(gl, WATER_VS, WATER_FS);
    this.waterU = getUniforms(gl, this.waterProg, [
      'uViewProj', 'uLightViewProj', 'uChunkOffsetRel', 'uWorldModOffset',
      'uShadowMap', 'uCamPosRel', 'uSunDir', 'uSunColor',
      'uSkyZenith', 'uSkyHorizon', 'uSkyGlow',
      'uWaterShallow', 'uWaterDeep', 'uFogColor', 'uFogDensity', 'uTime'
    ]);

    this.steamProg = createProgram(gl, STEAM_VS, STEAM_FS);
    this.steamU = getUniforms(gl, this.steamProg, [
      'uViewProj', 'uCamPosRel', 'uSunDir', 'uSunColor',
      'uHemiSky', 'uFogColor', 'uFogDensity'
    ]);

    this.beamProg = createProgram(gl, BEAM_VS, BEAM_FS);
    this.beamU = getUniforms(gl, this.beamProg, [
      'uViewProj', 'uModel', 'uCamPosRel', 'uBeamIntensity'
    ]);

    this.bloomExtractProg = createProgram(gl, POST_VS, BLOOM_EXTRACT_FS);
    this.bloomExtractU = getUniforms(gl, this.bloomExtractProg, ['uSceneTex']);

    this.blurProg = createProgram(gl, POST_VS, BLUR_FS);
    this.blurU = getUniforms(gl, this.blurProg, ['uTex', 'uDir']);

    this.compositeProg = createProgram(gl, POST_VS, COMPOSITE_FS);
    this.compositeU = getUniforms(gl, this.compositeProg, ['uSceneTex', 'uBloomTex']);

    this.emptyVao = gl.createVertexArray();

    // Build Train GPU Meshes
    var tm = MS.buildTrainMeshes();
    this.trainGPU = {
      locoBody: createStaticMeshVAO(gl, tm.locoBody),
      driveWheel: createStaticMeshVAO(gl, tm.driveWheel),
      sideRods: createStaticMeshVAO(gl, tm.sideRods),
      bogie: createStaticMeshVAO(gl, tm.bogie),
      tenderBody: createStaticMeshVAO(gl, tm.tenderBody),
      coachBody: createStaticMeshVAO(gl, tm.coachBody),
      observationBody: createStaticMeshVAO(gl, tm.observationBody),
      gangway: createStaticMeshVAO(gl, tm.gangway),
      headlampCone: createStaticMeshVAO(gl, buildHeadlampConeGeo())
    };

    // Build Instanced Prop GPU Prototypes
    var protos = MS.buildPropPrototypes();
    this.protoGPUs = [];
    for (var pi = 0; pi < protos.length; pi++) {
      this.protoGPUs.push(createInstancedProtoGPU(gl, protos[pi], 2048));
    }

    // Build Fixed Ring-Buffer Pool of 14 World Chunks (-2 behind .. +11 ahead = 672m total span!)
    this.numChunkSlots = 14;
    this.chunkBehind = 2;
    this.chunkSlots = [];
    for (var ci = 0; ci < this.numChunkSlots; ci++) {
      var cpuSlot = MS.createChunkSlot(protos.length);
      this.chunkSlots.push(createChunkGPUSlot(gl, cpuSlot));
    }
    this.currentBaseChunk = -999999;

    // Anchor origin in Float64 for all render-space coordinates (rebased seamlessly every 2000m!)
    this.anchorX = 0.0;
    this.anchorZ = 0.0;

    // Build Steam Plume Instanced Ring Buffer (96 max puffs, zero GC!)
    this.maxSteam = 96;
    this._initSteamGPU();

    // Shadow map FBO
    this.shadowSize = this.isPreview ? 1024 : 2048;
    this._initShadowFBO();

    // Screen & Post-FX FBOs
    this.width = 0;
    this.height = 0;
    this.msaaFbo = null;

    // Pre-allocated scratch matrices
    this.mProj = M.mat4.create();
    this.mView = M.mat4.create();
    this.mViewProj = M.mat4.create();
    this.mViewRotOnly = M.mat4.create();
    this.mViewProjRot = M.mat4.create();
    this.mInvViewProjRot = M.mat4.create();
    this.mLightView = M.mat4.create();
    this.mLightProj = M.mat4.create();
    this.mLightViewProj = M.mat4.create();
    this.mChunkModel = M.mat4.create();
    this.mPartModel = M.mat4.create();
  }

  Renderer.prototype._initSteamGPU = function () {
    var gl = this.gl;
    var geo = buildSteamSphereGeo();
    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    var vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, geo.verts, gl.STATIC_DRAW);
    var stride = MS.VERT_FLOATS * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);

    var ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.indices, gl.STATIC_DRAW);

    var instData = new Float32Array(this.maxSteam * 8);
    var instVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instVbo);
    gl.bufferData(gl.ARRAY_BUFFER, instData.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 32, 0);
    gl.vertexAttribDivisor(4, 1);
    gl.enableVertexAttribArray(5);
    gl.vertexAttribPointer(5, 4, gl.FLOAT, false, 32, 16);
    gl.vertexAttribDivisor(5, 1);

    gl.bindVertexArray(null);
    this.steamGPU = {
      vao: vao,
      instVbo: instVbo,
      instData: instData,
      indexCount: geo.iCount
    };
  };

  Renderer.prototype._initShadowFBO = function () {
    var gl = this.gl;
    var sz = this.shadowSize;
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, sz, sz, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);

    var fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    this.shadowFbo = fbo;
    this.shadowTex = tex;
  };

  Renderer.prototype._resizePostFBOs = function (w, h) {
    var gl = this.gl;
    if (w === this.width && h === this.height && this.msaaFbo) return;
    this.width = w;
    this.height = h;

    // Clean up previous resizeable FBOs/textures
    if (this.msaaFbo) {
      gl.deleteFramebuffer(this.msaaFbo);
      gl.deleteRenderbuffer(this.msaaColorRb);
      gl.deleteRenderbuffer(this.msaaDepthRb);
      gl.deleteFramebuffer(this.resolveFbo);
      gl.deleteTexture(this.sceneTex);
      gl.deleteFramebuffer(this.bloomFboA);
      gl.deleteTexture(this.bloomTexA);
      gl.deleteFramebuffer(this.bloomFboB);
      gl.deleteTexture(this.bloomTexB);
    }

    var maxSamples = gl.getParameter(gl.MAX_SAMPLES) || 1;
    var samples = Math.min(this.isPreview ? 4 : 4, maxSamples);

    var tryBuildTargets = function (useFloat) {
      var internalFmt = useFloat ? gl.RGBA16F : gl.RGBA8;
      var texFmt = gl.RGBA;
      var texType = useFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;

      var msaaFbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, msaaFbo);

      var colorRb = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, colorRb);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, internalFmt, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, colorRb);

      var depthRb = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, depthRb);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRb);

      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        gl.deleteFramebuffer(msaaFbo);
        gl.deleteRenderbuffer(colorRb);
        gl.deleteRenderbuffer(depthRb);
        return null;
      }

      function makeTexFbo(tw, th) {
        var t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, internalFmt, tw, th, 0, texFmt, texType, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        var f = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
        return { tex: t, fbo: f };
      }

      var resolved = makeTexFbo(w, h);
      var bw = Math.max(16, w >> 2);
      var bh = Math.max(16, h >> 2);
      var bloomA = makeTexFbo(bw, bh);
      var bloomB = makeTexFbo(bw, bh);
      var ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      if (!ok) {
        gl.deleteFramebuffer(msaaFbo);
        gl.deleteRenderbuffer(colorRb);
        gl.deleteRenderbuffer(depthRb);
        gl.deleteFramebuffer(resolved.fbo); gl.deleteTexture(resolved.tex);
        gl.deleteFramebuffer(bloomA.fbo); gl.deleteTexture(bloomA.tex);
        gl.deleteFramebuffer(bloomB.fbo); gl.deleteTexture(bloomB.tex);
        return null;
      }

      return {
        msaaFbo: msaaFbo,
        colorRb: colorRb,
        depthRb: depthRb,
        resolveFbo: resolved.fbo,
        sceneTex: resolved.tex,
        bloomFboA: bloomA.fbo,
        bloomTexA: bloomA.tex,
        bloomFboB: bloomB.fbo,
        bloomTexB: bloomB.tex,
        bloomW: bw,
        bloomH: bh
      };
    };

    var targets = (this.hasFloatColor && tryBuildTargets(true)) || tryBuildTargets(false);
    this.msaaFbo = targets.msaaFbo;
    this.msaaColorRb = targets.colorRb;
    this.msaaDepthRb = targets.depthRb;
    this.resolveFbo = targets.resolveFbo;
    this.sceneTex = targets.sceneTex;
    this.bloomFboA = targets.bloomFboA;
    this.bloomTexA = targets.bloomTexA;
    this.bloomFboB = targets.bloomFboB;
    this.bloomTexB = targets.bloomTexB;
    this.bloomW = targets.bloomW;
    this.bloomH = targets.bloomH;

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  // Stream & recycle world chunks in a bounded 14-slot ring buffer
  Renderer.prototype.updateWorldChunks = function (trainS, trainX, trainZ) {
    W.ensureSplineWindow(trainS);

    var headChunk = Math.floor(trainS / W.CHUNK_LEN);
    var desiredBase = headChunk - this.chunkBehind;
    if (desiredBase === this.currentBaseChunk) return;

    this.currentBaseChunk = desiredBase;
    var gl = this.gl;

    // Rebase Float64 render anchor seamlessly every 2000m so float32 stays < 0.25mm forever
    if (Math.hypot(trainX - this.anchorX, trainZ - this.anchorZ) > 2000.0 ||
        (this.anchorX === 0.0 && this.anchorZ === 0.0 && headChunk > 1)) {
      this.anchorX = trainX;
      this.anchorZ = trainZ;
    }

    for (var i = 0; i < this.numChunkSlots; i++) {
      var cIdx = desiredBase + i;
      var slotIdx = ((cIdx % this.numChunkSlots) + this.numChunkSlots) % this.numChunkSlots;
      var gpuSlot = this.chunkSlots[slotIdx];
      if (gpuSlot.cpu.chunkIdx !== cIdx) {
        MS.populateChunkSlot(gpuSlot.cpu, cIdx);
        uploadChunkGPUSlot(gl, gpuSlot);
      }
    }

    // Repack active chunks' scenery instances relative to (anchorX, anchorZ) once per chunk step
    for (var p = 0; p < this.protoGPUs.length; p++) {
      var pg = this.protoGPUs[p];
      var dst = pg.instData;
      var count = 0;
      for (var s = 0; s < this.numChunkSlots; s++) {
        var slot = this.chunkSlots[s].cpu;
        if (slot.chunkIdx < desiredBase || slot.chunkIdx >= desiredBase + this.numChunkSlots) continue;
        var dxAnchor = slot.originX - this.anchorX;
        var dzAnchor = slot.originZ - this.anchorZ;
        var bucket = slot.propBuckets[p];
        for (var b = 0; b < bucket.length; b += 8) {
          if (count >= pg.maxInstances) break;
          var o = count * 8;
          dst[o] = bucket[b] + dxAnchor;
          dst[o + 1] = bucket[b + 1];
          dst[o + 2] = bucket[b + 2] + dzAnchor;
          dst[o + 3] = bucket[b + 3];
          dst[o + 4] = bucket[b + 4];
          dst[o + 5] = bucket[b + 5];
          dst[o + 6] = bucket[b + 6];
          dst[o + 7] = bucket[b + 7];
          count++;
        }
      }
      pg.instanceCount = count;
      if (count > 0) {
        gl.bindBuffer(gl.ARRAY_BUFFER, pg.instVbo);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, dst.subarray(0, count * 8));
      }
    }
  };

  Renderer.prototype._drawStaticPart = function (progU, mesh, modelMat) {
    var gl = this.gl;
    gl.uniformMatrix4fv(progU.uModel, false, modelMat);
    gl.bindVertexArray(mesh.vao);
    gl.drawElements(gl.TRIANGLES, mesh.count, mesh.indexType, 0);
  };

  Renderer.prototype._drawTrainParts = function (progU, trainDrawList) {
    for (var i = 0; i < trainDrawList.length; i++) {
      var item = trainDrawList[i];
      this._drawStaticPart(progU, item.mesh, item.matrix);
    }
  };

  Renderer.prototype.render = function (frameState) {
    var gl = this.gl;
    var w = this.canvas.width;
    var h = this.canvas.height;
    if (w <= 0 || h <= 0) return;

    this._resizePostFBOs(w, h);

    var atm = frameState.atmosphere;
    var time = frameState.time;
    var ax = this.anchorX;
    var az = this.anchorZ;

    var camRel = [
      frameState.camPos[0] - ax,
      frameState.camPos[1],
      frameState.camPos[2] - az
    ];
    var tgtRel = [
      frameState.camTarget[0] - ax,
      frameState.camTarget[1],
      frameState.camTarget[2] - az
    ];

    var aspect = w / h;
    var fovY = M.computeResponsiveFovY(aspect, 45.0, 52.0);
    M.mat4.perspective(this.mProj, fovY, aspect, 0.8, 720.0);
    M.mat4.lookAt(this.mView, camRel, tgtRel, [0, 1, 0]);
    M.mat4.multiply(this.mViewProj, this.mProj, this.mView);

    // Rotation-only inverse ViewProj for Sky Dome ray reconstruction
    this.mViewRotOnly.set(this.mView);
    this.mViewRotOnly[12] = 0;
    this.mViewRotOnly[13] = 0;
    this.mViewRotOnly[14] = 0;
    M.mat4.multiply(this.mViewProjRot, this.mProj, this.mViewRotOnly);
    M.mat4.invert(this.mInvViewProjRot, this.mViewProjRot);

    // Texel-snapped directional shadow frustum centered ahead of train
    var shadowFocus = [
      frameState.shadowCenter[0] - ax,
      frameState.shadowCenter[1],
      frameState.shadowCenter[2] - az
    ];
    var sunD = atm.sunDir;
    var lightEye = [
      shadowFocus[0] + sunD[0] * 140.0,
      shadowFocus[1] + sunD[1] * 140.0,
      shadowFocus[2] + sunD[2] * 140.0
    ];
    M.mat4.lookAt(this.mLightView, lightEye, shadowFocus, [0, 1, 0]);
    var orthoR = 82.0;
    // Snap light-space translation to shadow texel grid so terrain/tree shadows never shimmer!
    var worldUnitsPerTexel = (orthoR * 2.0) / this.shadowSize;
    this.mLightView[12] = Math.floor(this.mLightView[12] / worldUnitsPerTexel) * worldUnitsPerTexel;
    this.mLightView[13] = Math.floor(this.mLightView[13] / worldUnitsPerTexel) * worldUnitsPerTexel;
    M.mat4.ortho(this.mLightProj, -orthoR, orthoR, -orthoR, orthoR, 15.0, 295.0);
    M.mat4.multiply(this.mLightViewProj, this.mLightProj, this.mLightView);

    // =====================================================================
    // PASS 1: DIRECTIONAL SHADOW DEPTH MAP
    // =====================================================================
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo);
    gl.viewport(0, 0, this.shadowSize, this.shadowSize);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.clear(gl.DEPTH_BUFFER_BIT);

    gl.useProgram(this.shadowProg);
    gl.uniformMatrix4fv(this.shadowU.uLightViewProj, false, this.mLightViewProj);

    // Draw chunks into shadow map
    for (var s = 0; s < this.numChunkSlots; s++) {
      var gs = this.chunkSlots[s];
      var cpu = gs.cpu;
      if (cpu.chunkIdx < this.currentBaseChunk) continue;
      M.mat4.identity(this.mChunkModel);
      this.mChunkModel[12] = cpu.originX - ax;
      this.mChunkModel[14] = cpu.originZ - az;
      gl.uniformMatrix4fv(this.shadowU.uModel, false, this.mChunkModel);

      gl.bindVertexArray(gs.terrVao);
      gl.drawElements(gl.TRIANGLES, cpu.terrainIndexCount, gl.UNSIGNED_SHORT, 0);

      if (cpu.trackIndexCount > 0) {
        gl.bindVertexArray(gs.trkVao);
        gl.drawElements(gl.TRIANGLES, cpu.trackIndexCount, gl.UNSIGNED_INT, 0);
      }
    }

    // Draw train parts into shadow map
    this._drawTrainParts(this.shadowU, frameState.trainDrawList);

    // Draw instanced props into shadow map
    gl.useProgram(this.shadowInstProg);
    gl.uniformMatrix4fv(this.shadowInstU.uLightViewProj, false, this.mLightViewProj);
    gl.uniform1f(this.shadowInstU.uTime, time);
    for (var pi = 0; pi < this.protoGPUs.length; pi++) {
      var pg = this.protoGPUs[pi];
      if (pg.instanceCount <= 0 || !pg.castsShadow) continue;
      gl.uniform1i(this.shadowInstU.uAnimMode, pg.animMode);
      gl.bindVertexArray(pg.vao);
      gl.drawElementsInstanced(gl.TRIANGLES, pg.indexCount, gl.UNSIGNED_INT, 0, pg.instanceCount);
    }

    // =====================================================================
    // PASS 2: MAIN 4X MSAA HDR SCENE PASS
    // =====================================================================
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.msaaFbo);
    gl.viewport(0, 0, w, h);
    gl.clear(gl.DEPTH_BUFFER_BIT);

    // 2A. Sky Dome
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);
    gl.disable(gl.CULL_FACE);
    gl.useProgram(this.skyProg);
    gl.uniformMatrix4fv(this.skyU.uInvViewProjRot, false, this.mInvViewProjRot);
    gl.uniform3fv(this.skyU.uSkyZenith, atm.skyZenith);
    gl.uniform3fv(this.skyU.uSkyHorizon, atm.skyHorizon);
    gl.uniform3fv(this.skyU.uSkyGlow, atm.skyGlow);
    gl.uniform3fv(this.skyU.uSunDir, atm.sunDir);
    gl.uniform3fv(this.skyU.uSunColor, atm.sunColor);
    gl.uniform1f(this.skyU.uStarVis, atm.starVis);
    gl.uniform1f(this.skyU.uTime, time);
    gl.bindVertexArray(this.emptyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 2B. Opaque Lit Terrain, Track/Viaducts, and Train Consist
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);

    gl.useProgram(this.mainProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
    gl.uniform1i(this.mainU.uShadowMap, 0);
    gl.uniformMatrix4fv(this.mainU.uViewProj, false, this.mViewProj);
    gl.uniformMatrix4fv(this.mainU.uLightViewProj, false, this.mLightViewProj);
    gl.uniform3fv(this.mainU.uCamPosRel, camRel);
    gl.uniform3fv(this.mainU.uSunDir, atm.sunDir);
    gl.uniform3fv(this.mainU.uSunColor, atm.sunColor);
    gl.uniform3fv(this.mainU.uHemiSky, atm.hemiSky);
    gl.uniform3fv(this.mainU.uHemiGround, atm.hemiGround);
    gl.uniform3fv(this.mainU.uFogColor, atm.fogColor);
    gl.uniform3fv(this.mainU.uSkyGlow, atm.skyGlow);
    gl.uniform1f(this.mainU.uFogDensity, atm.fogDensity);
    gl.uniform1f(this.mainU.uNightGlow, atm.nightGlow);

    // Chunks (with subtle painter's surface micro-grain)
    gl.uniform1f(this.mainU.uMicroGrain, 0.065);
    for (var s2 = 0; s2 < this.numChunkSlots; s2++) {
      var gs2 = this.chunkSlots[s2];
      var cpu2 = gs2.cpu;
      if (cpu2.chunkIdx < this.currentBaseChunk) continue;
      M.mat4.identity(this.mChunkModel);
      this.mChunkModel[12] = cpu2.originX - ax;
      this.mChunkModel[14] = cpu2.originZ - az;
      gl.uniformMatrix4fv(this.mainU.uModel, false, this.mChunkModel);

      // Wrapped world offset for jitter-free micro-grain
      var modOx = ((cpu2.originX % 512.0) + 512.0) % 512.0;
      var modOz = ((cpu2.originZ % 512.0) + 512.0) % 512.0;
      gl.uniform3f(this.mainU.uWorldModOffset, modOx, 0.0, modOz);

      gl.bindVertexArray(gs2.terrVao);
      gl.drawElements(gl.TRIANGLES, cpu2.terrainIndexCount, gl.UNSIGNED_SHORT, 0);

      if (cpu2.trackIndexCount > 0) {
        gl.bindVertexArray(gs2.trkVao);
        gl.drawElements(gl.TRIANGLES, cpu2.trackIndexCount, gl.UNSIGNED_INT, 0);
      }
    }

    // Train consist (crisp smooth coach work without grain)
    gl.uniform1f(this.mainU.uMicroGrain, 0.0);
    gl.uniform3f(this.mainU.uWorldModOffset, 0, 0, 0);
    this._drawTrainParts(this.mainU, frameState.trainDrawList);

    // 2C. Instanced Scenery Props
    gl.useProgram(this.instProg);
    gl.uniform1i(this.instU.uShadowMap, 0);
    gl.uniformMatrix4fv(this.instU.uViewProj, false, this.mViewProj);
    gl.uniformMatrix4fv(this.instU.uLightViewProj, false, this.mLightViewProj);
    gl.uniform3fv(this.instU.uCamPosRel, camRel);
    gl.uniform3fv(this.instU.uSunDir, atm.sunDir);
    gl.uniform3fv(this.instU.uSunColor, atm.sunColor);
    gl.uniform3fv(this.instU.uHemiSky, atm.hemiSky);
    gl.uniform3fv(this.instU.uHemiGround, atm.hemiGround);
    gl.uniform3fv(this.instU.uFogColor, atm.fogColor);
    gl.uniform3fv(this.instU.uSkyGlow, atm.skyGlow);
    gl.uniform1f(this.instU.uFogDensity, atm.fogDensity);
    gl.uniform1f(this.instU.uNightGlow, atm.nightGlow);
    gl.uniform1f(this.instU.uMicroGrain, 0.035);
    gl.uniform1f(this.instU.uTime, time);

    for (var pi2 = 0; pi2 < this.protoGPUs.length; pi2++) {
      var pg2 = this.protoGPUs[pi2];
      if (pg2.instanceCount <= 0) continue;
      // Sailboat sails & bird wings are double-sided triangles, keep cull enabled safely as both windings were emitted
      gl.uniform1i(this.instU.uAnimMode, pg2.animMode);
      gl.uniform1f(this.instU.uWindSway, pg2.windSway);
      gl.bindVertexArray(pg2.vao);
      gl.drawElementsInstanced(gl.TRIANGLES, pg2.indexCount, gl.UNSIGNED_INT, 0, pg2.instanceCount);
    }

    // 2D. Transparent Animated Water Surface
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    gl.disable(gl.CULL_FACE);

    gl.useProgram(this.waterProg);
    gl.uniform1i(this.waterU.uShadowMap, 0);
    gl.uniformMatrix4fv(this.waterU.uViewProj, false, this.mViewProj);
    gl.uniformMatrix4fv(this.waterU.uLightViewProj, false, this.mLightViewProj);
    gl.uniform3fv(this.waterU.uCamPosRel, camRel);
    gl.uniform3fv(this.waterU.uSunDir, atm.sunDir);
    gl.uniform3fv(this.waterU.uSunColor, atm.sunColor);
    gl.uniform3fv(this.waterU.uSkyZenith, atm.skyZenith);
    gl.uniform3fv(this.waterU.uSkyHorizon, atm.skyHorizon);
    gl.uniform3fv(this.waterU.uSkyGlow, atm.skyGlow);
    gl.uniform3fv(this.waterU.uWaterShallow, atm.waterShallow);
    gl.uniform3fv(this.waterU.uWaterDeep, atm.waterDeep);
    gl.uniform3fv(this.waterU.uFogColor, atm.fogColor);
    gl.uniform1f(this.waterU.uFogDensity, atm.fogDensity);
    gl.uniform1f(this.waterU.uTime, time);

    for (var sw = 0; sw < this.numChunkSlots; sw++) {
      var gsw = this.chunkSlots[sw];
      var cpuw = gsw.cpu;
      if (cpuw.chunkIdx < this.currentBaseChunk || !cpuw.hasWater) continue;
      gl.uniform3f(this.waterU.uChunkOffsetRel, cpuw.originX - ax, 0.0, cpuw.originZ - az);
      var wModX = ((cpuw.originX % 1024.0) + 1024.0) % 1024.0;
      var wModZ = ((cpuw.originZ % 1024.0) + 1024.0) % 1024.0;
      gl.uniform3f(this.waterU.uWorldModOffset, wModX, 0.0, wModZ);
      gl.bindVertexArray(gsw.watVao);
      gl.drawElements(gl.TRIANGLES, cpuw.terrainIndexCount, gl.UNSIGNED_SHORT, 0);
    }

    // 2E. Soft 3D Steam Plumes
    if (frameState.steamCount > 0) {
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      gl.useProgram(this.steamProg);
      gl.uniformMatrix4fv(this.steamU.uViewProj, false, this.mViewProj);
      gl.uniform3fv(this.steamU.uCamPosRel, camRel);
      gl.uniform3fv(this.steamU.uSunDir, atm.sunDir);
      gl.uniform3fv(this.steamU.uSunColor, atm.sunColor);
      gl.uniform3fv(this.steamU.uHemiSky, atm.hemiSky);
      gl.uniform3fv(this.steamU.uFogColor, atm.fogColor);
      gl.uniform1f(this.steamU.uFogDensity, atm.fogDensity);

      gl.bindBuffer(gl.ARRAY_BUFFER, this.steamGPU.instVbo);
      gl.bufferSubData(
        gl.ARRAY_BUFFER,
        0,
        frameState.steamBuffer.subarray(0, frameState.steamCount * 8)
      );
      gl.bindVertexArray(this.steamGPU.vao);
      gl.drawElementsInstanced(
        gl.TRIANGLES,
        this.steamGPU.indexCount,
        gl.UNSIGNED_INT,
        0,
        frameState.steamCount
      );
    }

    // 2F. Additive Volumetric Golden Headlamp Cone (brightens smoothly at dusk & twilight!)
    var beamStrength = 0.04 + 0.34 * atm.nightGlow;
    if (beamStrength > 0.05 && frameState.locoMatrix) {
      gl.disable(gl.CULL_FACE);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(this.beamProg);
      gl.uniformMatrix4fv(this.beamU.uViewProj, false, this.mViewProj);
      gl.uniformMatrix4fv(this.beamU.uModel, false, frameState.locoMatrix);
      gl.uniform3fv(this.beamU.uCamPosRel, camRel);
      gl.uniform1f(this.beamU.uBeamIntensity, beamStrength);
      gl.bindVertexArray(this.trainGPU.headlampCone.vao);
      gl.drawElements(
        gl.TRIANGLES,
        this.trainGPU.headlampCone.count,
        this.trainGPU.headlampCone.indexType,
        0
      );
    }

    gl.disable(gl.BLEND);
    gl.depthMask(true);

    // =====================================================================
    // PASS 3: MSAA RESOLVE + SOFT BLOOM + ACES COMPOSITE
    // =====================================================================
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.msaaFbo);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.resolveFbo);
    gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);

    gl.disable(gl.DEPTH_TEST);
    gl.bindVertexArray(this.emptyVao);

    // 3A. Extract bright/emissive highlights to quarter-res bloomFboA
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboA);
    gl.viewport(0, 0, this.bloomW, this.bloomH);
    gl.useProgram(this.bloomExtractProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
    gl.uniform1i(this.bloomExtractU.uSceneTex, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 3B. Two-pass separable Gaussian blur
    gl.useProgram(this.blurProg);
    gl.uniform1i(this.blurU.uTex, 0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboB);
    gl.bindTexture(gl.TEXTURE_2D, this.bloomTexA);
    gl.uniform2f(this.blurU.uDir, 1.0 / this.bloomW, 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboA);
    gl.bindTexture(gl.TEXTURE_2D, this.bloomTexB);
    gl.uniform2f(this.blurU.uDir, 0.0, 1.0 / this.bloomH);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 3C. Final ACES Tone-Mapped Composite to Screen Canvas
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(this.compositeProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
    gl.uniform1i(this.compositeU.uSceneTex, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.bloomTexA);
    gl.uniform1i(this.compositeU.uBloomTex, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindVertexArray(null);
  };

  HL.Renderer = Renderer;
})();
