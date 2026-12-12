(function () {
  'use strict';

  var THREE = window.THREE;

  // ---------------------------------------------------------------- helpers
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(a, b, x) {
    var t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash2(x, y) {
    var s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function argMax(arr) {
    var best = 0;
    for (var i = 1; i < arr.length; i++) { if (arr[i] > arr[best]) best = i; }
    return best;
  }

  // ------------------------------------------------------------- world math
  function centerX(z) {
    return Math.sin(z * 0.0105) * 7 + Math.sin(z * 0.027 + 1.3) * 2.6;
  }
  function centerDX(z) {
    return Math.cos(z * 0.0105) * 7 * 0.0105 + Math.cos(z * 0.027 + 1.3) * 2.6 * 0.027;
  }

  // Four seasons / landscapes that cycle endlessly along the line.
  var BIOME_SOURCE = [
    { name: 'Meadow', ground1: 0x6fa84f, ground2: 0xa3d273, rock: 0x8b8f78, tree: 0x3f7d4e, treeAlt: 0x63a56b, skyTop: 0x74b6e6, skyHorizon: 0xdff0f7, sun: 0xfff2d2, accent: 0xffd166 },
    { name: 'Autumn', ground1: 0x8a5a2b, ground2: 0xc98a4b, rock: 0x7d6b5a, tree: 0xc25b2f, treeAlt: 0xe0a04a, skyTop: 0x7fa7c9, skyHorizon: 0xf6e0c8, sun: 0xffd9a0, accent: 0xe86f3a },
    { name: 'Desert', ground1: 0xc99a5a, ground2: 0xe8c98a, rock: 0xb9794e, tree: 0x7a9a55, treeAlt: 0xd9b26a, skyTop: 0x6bb0e0, skyHorizon: 0xf7e6c4, sun: 0xfff0c2, accent: 0xf0a95a },
    { name: 'Snow', ground1: 0xcbd7e1, ground2: 0xf2f7fb, rock: 0x9fb0bd, tree: 0x3c5b52, treeAlt: 0x5e7d72, skyTop: 0x7fa9cc, skyHorizon: 0xe8f1f5, sun: 0xeaf4ff, accent: 0xbcd6e8 }
  ];
  var PAL_KEYS = ['ground1', 'ground2', 'rock', 'tree', 'treeAlt', 'skyTop', 'skyHorizon', 'sun', 'accent'];
  var BIOMES = BIOME_SOURCE.map(function (b) {
    var out = { name: b.name };
    for (var i = 0; i < PAL_KEYS.length; i++) {
      out[PAL_KEYS[i]] = new THREE.Color(b[PAL_KEYS[i]]);
    }
    return out;
  });

  var TAU = Math.PI * 2;
  function biomeWeights(z) {
    var phase = z * 0.0039;
    var w = [0, 0, 0, 0];
    var sum = 0;
    for (var i = 0; i < 4; i++) {
      var c = Math.cos(phase - i * Math.PI / 2);
      w[i] = c > 0 ? c * c : 0;
      sum += w[i];
    }
    if (sum < 1e-5) { w[0] = 1; sum = 1; }
    for (var j = 0; j < 4; j++) w[j] /= sum;
    return w;
  }

  function makePalette() {
    var p = {};
    for (var i = 0; i < PAL_KEYS.length; i++) p[PAL_KEYS[i]] = new THREE.Color();
    return p;
  }
  function samplePalette(z, out) {
    var w = biomeWeights(z);
    for (var k = 0; k < PAL_KEYS.length; k++) {
      var key = PAL_KEYS[k];
      var c = out[key];
      c.setRGB(0, 0, 0);
      for (var i = 0; i < 4; i++) {
        var b = BIOMES[i][key];
        c.r += b.r * w[i];
        c.g += b.g * w[i];
        c.b += b.b * w[i];
      }
    }
    return out;
  }

  function terrainInfo(lx, z) {
    var w = biomeWeights(z);
    var wx = centerX(z) + lx;
    var d = Math.abs(lx);
    var amp = 2.6 + w[0] * 4.2 + w[1] * 4.6 + w[2] * 2.8 + w[3] * 13.5;
    var flat = smoothstep(6, 44, d);
    var n = Math.sin(wx * 0.026 + z * 0.012) * 0.6 +
            Math.sin(wx * 0.057 - z * 0.021) * 0.3 +
            Math.sin(wx * 0.011 + z * 0.005) * 0.9;
    var h = n * amp * flat;
    var ridge = smoothstep(58, 150, d) *
      (Math.sin(wx * 0.009 + z * 0.004) * 0.7 + Math.sin(wx * 0.02 - z * 0.003) * 0.3);
    h += ridge * (5 + w[3] * 18);
    h -= (1 - smoothstep(3.8, 12, d)) * 1.1;
    return { h: h, w: w, wx: wx };
  }

  // -------------------------------------------------------------- constants
  var CHUNK_L = 60;
  var CHUNK_COUNT = 15;
  var HALF_WIDTH = 150;
  var SEG_X = 26;
  var SEG_Z = 14;
  var CAM_DIST = 30;
  var CAM_H = 16;
  var CAM_LAT = 6;
  var CAM_LOOK = 34;
  var TRAIN_BASE_SPEED = 25.5;
  var START_Z = 30;

  var isPreview = false;
  try {
    isPreview = new URLSearchParams(window.location.search).get('preview') === '1';
  } catch (err) { isPreview = false; }
  if (isPreview) document.body.classList.add('preview');

  // ---------------------------------------------------------------- renderer
  var canvas = document.getElementById('scene');
  var renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(55, 1, 0.5, 5000);

  var skyPalette = makePalette();
  samplePalette(0, skyPalette);
  scene.background = new THREE.Color(skyPalette.skyHorizon.getHex());
  scene.fog = new THREE.Fog(skyPalette.skyHorizon.getHex(), 90, 560);

  // -------------------------------------------------------------------- sky
  var sunDir = new THREE.Vector3(0.36, 0.52, 0.78).normalize();
  var skyUniforms = {
    topColor: { value: new THREE.Color(skyPalette.skyTop.getHex()) },
    horizonColor: { value: new THREE.Color(skyPalette.skyHorizon.getHex()) },
    sunColor: { value: new THREE.Color(skyPalette.sun.getHex()) },
    sunDir: { value: sunDir.clone() }
  };
  var skyMaterial = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: [
      'varying vec3 vDir;',
      'void main() {',
      '  vDir = normalize(position);',
      '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
      '}'
    ].join('\n'),
    fragmentShader: [
      'uniform vec3 topColor;',
      'uniform vec3 horizonColor;',
      'uniform vec3 sunColor;',
      'uniform vec3 sunDir;',
      'varying vec3 vDir;',
      'void main() {',
      '  vec3 dir = normalize(vDir);',
      '  float h = smoothstep(-0.08, 0.72, dir.y);',
      '  vec3 col = mix(horizonColor, topColor, h);',
      '  float s = max(dot(dir, normalize(sunDir)), 0.0);',
      '  col += sunColor * (pow(s, 180.0) * 0.9 + pow(s, 9.0) * 0.10);',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n')
  });
  var sky = new THREE.Mesh(new THREE.SphereGeometry(2200, 32, 20), skyMaterial);
  sky.frustumCulled = false;
  scene.add(sky);

  // ----------------------------------------------------------------- lights
  var hemi = new THREE.HemisphereLight(skyPalette.skyTop.getHex(), 0x556655, 1.15);
  scene.add(hemi);
  var sunLight = new THREE.DirectionalLight(skyPalette.sun.getHex(), 1.85);
  sunLight.position.copy(sunDir).multiplyScalar(140);
  scene.add(sunLight);
  var fill = new THREE.DirectionalLight(0xffe1bb, 0.62);
  fill.position.set(-60, 45, -120);
  scene.add(fill);

  // -------------------------------------------------------------- materials
  var terrainMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  var ballastMat = new THREE.MeshLambertMaterial({ color: 0x7d7367, side: THREE.DoubleSide });
  var sleeperMat = new THREE.MeshLambertMaterial({ color: 0x6a4a33 });
  var railMat = new THREE.MeshStandardMaterial({ color: 0xb2bbc1, metalness: 0.68, roughness: 0.32 });
  var pineMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  var trunkMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  var rockMat = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
  var cactusMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  var flowerMat = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x332200, emissiveIntensity: 0.35 });
  var cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.94 });
  var smokeMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, depthWrite: false });

  // ------------------------------------------------------------- geometries
  var coneGeo = new THREE.ConeGeometry(1, 1, 6);
  var trunkGeo = new THREE.CylinderGeometry(0.13, 0.18, 1, 5);
  var rockGeo = new THREE.DodecahedronGeometry(1, 0);
  var cactusGeo = new THREE.CylinderGeometry(0.34, 0.44, 1, 6);
  var flowerGeo = new THREE.IcosahedronGeometry(0.22, 0);
  var sleeperGeo = new THREE.BoxGeometry(2.9, 0.16, 0.44);
  var railGeo = new THREE.BoxGeometry(0.14, 0.16, 1);
  var cloudGeo = new THREE.SphereGeometry(1, 9, 6);
  var smokeGeo = new THREE.IcosahedronGeometry(0.5, 0);

  var dummy = new THREE.Object3D();
  var SNOW = new THREE.Color(0xf4f8fb);
  var tmpCol = new THREE.Color();
  var tmpCol2 = new THREE.Color();
  var facePal = makePalette();

  // --------------------------------------------------------------- instancing
  function makeInst(geo, mat, cap) {
    var m = new THREE.InstancedMesh(geo, mat, cap);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.frustumCulled = false;
    m.count = 0;
    return { mesh: m, cap: cap, n: 0 };
  }
  function resetInst(inst) { inst.n = 0; }
  function pushInst(inst, x, y, z, sx, sy, sz, rotY, color) {
    if (inst.n >= inst.cap) return;
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, rotY || 0, 0);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    inst.mesh.setMatrixAt(inst.n, dummy.matrix);
    if (color) inst.mesh.setColorAt(inst.n, color);
    inst.n++;
  }
  function finalizeInst(inst) {
    inst.mesh.count = inst.n;
    inst.mesh.instanceMatrix.needsUpdate = true;
    if (inst.mesh.instanceColor) inst.mesh.instanceColor.needsUpdate = true;
  }

  // ------------------------------------------------------------------- chunks
  var chunks = [];

  function makeChunk() {
    var group = new THREE.Group();
    var terrainGeo = new THREE.BufferGeometry();
    var triCount = SEG_X * SEG_Z * 2;
    var vCount = triCount * 3;
    terrainGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vCount * 3), 3));
    terrainGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(vCount * 3), 3));
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(vCount * 3), 3));
    var terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.frustumCulled = false;
    group.add(terrain);

    var ballastGeo = new THREE.BufferGeometry();
    var ballastTris = 12 * 2;
    ballastGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ballastTris * 9), 3));
    ballastGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(ballastTris * 9), 3));
    var ballast = new THREE.Mesh(ballastGeo, ballastMat);
    ballast.frustumCulled = false;
    group.add(ballast);

    var sleepers = makeInst(sleeperGeo, sleeperMat, 34);
    group.add(sleepers.mesh);
    var rails = makeInst(railGeo, railMat, 30);
    group.add(rails.mesh);
    var pines = makeInst(coneGeo, pineMat, 72);
    group.add(pines.mesh);
    var trunks = makeInst(trunkGeo, trunkMat, 72);
    group.add(trunks.mesh);
    var rocks = makeInst(rockGeo, rockMat, 48);
    group.add(rocks.mesh);
    var cacti = makeInst(cactusGeo, cactusMat, 32);
    group.add(cacti.mesh);
    var flowers = makeInst(flowerGeo, flowerMat, 56);
    group.add(flowers.mesh);

    scene.add(group);

    return {
      group: group,
      baseZ: 0,
      terrain: terrain,
      ballast: ballast,
      sleepers: sleepers,
      rails: rails,
      pines: pines,
      trunks: trunks,
      rocks: rocks,
      cacti: cacti,
      flowers: flowers,
      gridX: new Float32Array((SEG_X + 1) * (SEG_Z + 1)),
      gridY: new Float32Array((SEG_X + 1) * (SEG_Z + 1)),
      gridZ: new Float32Array((SEG_X + 1) * (SEG_Z + 1))
    };
  }

  function layoutTerrain(c, base) {
    var gw = SEG_X + 1;
    var gd = SEG_Z + 1;
    var gx = c.gridX, gy = c.gridY, gz = c.gridZ;
    var iz, ix;
    for (iz = 0; iz < gd; iz++) {
      var z = base + (CHUNK_L * iz) / SEG_Z;
      for (ix = 0; ix < gw; ix++) {
        var lx = -HALF_WIDTH + (2 * HALF_WIDTH * ix) / SEG_X;
        var info = terrainInfo(lx, z);
        var idx = iz * gw + ix;
        gx[idx] = info.wx;
        gy[idx] = info.h;
        gz[idx] = z;
      }
    }

    var geo = c.terrain.geometry;
    var pos = geo.attributes.position.array;
    var nrm = geo.attributes.normal.array;
    var col = geo.attributes.color.array;
    var o = 0;

    function addTri(ax, ay, az, bx, by, bz, cx, cy, cz) {
      var ux = bx - ax, uy = by - ay, uz = bz - az;
      var vx = cx - ax, vy = cy - ay, vz = cz - az;
      var nx = uy * vz - uz * vy;
      var ny = uz * vx - ux * vz;
      var nz = ux * vy - uy * vx;
      if (ny < 0) {
        var tx = bx, ty = by, tz = bz;
        bx = cx; by = cy; bz = cz;
        cx = tx; cy = ty; cz = tz;
        nx = -nx; ny = -ny; nz = -nz;
      }
      var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;

      var zc = (az + bz + cz) / 3;
      samplePalette(zc, facePal);
      var avgY = (ay + by + cy) / 3;
      var faceHash = hash2(ax + zc * 0.7, az + bx * 0.3);
      var t = clamp((avgY + 4) / 26, 0, 1);
      var cc = tmpCol.copy(facePal.ground1).lerp(facePal.ground2, t * 0.82 + faceHash * 0.18);
      var slope = 1 - Math.abs(ny);
      if (slope > 0.32) cc.lerp(facePal.rock, smoothstep(0.32, 0.8, slope) * 0.88);
      var snowAmt = smoothstep(12, 26, avgY);
      if (snowAmt > 0) cc.lerp(SNOW, snowAmt * 0.88);
      cc.offsetHSL(0, 0, (faceHash - 0.5) * 0.055);

      var verts = [ax, ay, az, bx, by, bz, cx, cy, cz];
      for (var k = 0; k < 9; k += 3) {
        pos[o] = verts[k]; pos[o + 1] = verts[k + 1]; pos[o + 2] = verts[k + 2];
        nrm[o] = nx; nrm[o + 1] = ny; nrm[o + 2] = nz;
        col[o] = cc.r; col[o + 1] = cc.g; col[o + 2] = cc.b;
        o += 3;
      }
    }

    for (iz = 0; iz < SEG_Z; iz++) {
      for (ix = 0; ix < SEG_X; ix++) {
        var a = iz * gw + ix;
        var b = a + 1;
        var d = (iz + 1) * gw + ix;
        var e = d + 1;
        addTri(gx[a], gy[a], gz[a], gx[b], gy[b], gz[b], gx[e], gy[e], gz[e]);
        addTri(gx[a], gy[a], gz[a], gx[e], gy[e], gz[e], gx[d], gy[d], gz[d]);
      }
    }

    geo.attributes.position.needsUpdate = true;
    geo.attributes.normal.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
    geo.computeBoundingSphere();
  }

  function layoutBallast(c, base) {
    var geo = c.ballast.geometry;
    var pos = geo.attributes.position.array;
    var nrm = geo.attributes.normal.array;
    var segs = 12;
    var width = 2.45;
    var o = 0;
    function quad(l0x, l0z, r0x, r0z, l1x, l1z, r1x, r1z) {
      var verts = [
        l0x, 0.07, l0z, r0x, 0.07, r0z, r1x, 0.07, r1z,
        l0x, 0.07, l0z, r1x, 0.07, r1z, l1x, 0.07, l1z
      ];
      for (var k = 0; k < verts.length; k += 3) {
        pos[o] = verts[k]; pos[o + 1] = verts[k + 1]; pos[o + 2] = verts[k + 2];
        nrm[o] = 0; nrm[o + 1] = 1; nrm[o + 2] = 0;
        o += 3;
      }
    }
    for (var s = 0; s < segs; s++) {
      var z0 = base + (CHUNK_L * s) / segs;
      var z1 = base + (CHUNK_L * (s + 1)) / segs;
      var c0 = centerX(z0), c1 = centerX(z1);
      quad(c0 - width, z0, c0 + width, z0, c1 - width, z1, c1 + width, z1);
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.normal.needsUpdate = true;
    geo.computeBoundingSphere();
  }

  function layoutTrack(c, base) {
    resetInst(c.sleepers);
    resetInst(c.rails);
    var i;
    var sleeperStep = 2.2;
    var n = Math.floor((CHUNK_L - 1) / sleeperStep);
    for (i = 0; i < n; i++) {
      var z = base + 1 + i * sleeperStep;
      var ang = Math.atan(centerDX(z));
      pushInst(c.sleepers, centerX(z), 0.13, z, 1, 1, 1, ang, null);
    }
    finalizeInst(c.sleepers);

    var rsegs = 12;
    var segLen = CHUNK_L / rsegs;
    for (i = 0; i < rsegs; i++) {
      var zc = base + (i + 0.5) * segLen;
      var ang2 = Math.atan(centerDX(zc));
      var xc = centerX(zc);
      var ca = Math.cos(ang2), sa = Math.sin(ang2);
      for (var side = -1; side <= 1; side += 2) {
        pushInst(
          c.rails,
          xc + side * 0.72 * ca,
          0.31,
          zc - side * 0.72 * sa,
          1, 1, segLen + 0.22,
          ang2, null
        );
      }
    }
    finalizeInst(c.rails);
  }

  function layoutDecor(c, base) {
    resetInst(c.pines);
    resetInst(c.trunks);
    resetInst(c.rocks);
    resetInst(c.cacti);
    resetInst(c.flowers);

    var rng = mulberry32((Math.floor(base * 17.3) ^ 0x9e3779b9) >>> 0);
    var treeCount = 17 + Math.floor(rng() * 13);
    var i;

    for (i = 0; i < treeCount; i++) {
      var z = base + 2 + rng() * (CHUNK_L - 4);
      var side = rng() < 0.5 ? -1 : 1;
      var dist = 9 + Math.pow(rng(), 0.72) * 116;
      var lx = side * dist;
      var info = terrainInfo(lx, z);
      var w = info.w;
      var pal = samplePalette(z, facePal);
      var y = info.h;

      if (w[2] > 0.5 && rng() < 0.68) {
        if (rng() < 0.52) {
          var ch = 2.3 + rng() * 3.6;
          var cw = 0.55 + rng() * 0.4;
          tmpCol2.copy(pal.tree).lerp(new THREE.Color(0x8fae5c), 0.4).offsetHSL(0.01, 0, (rng() - 0.5) * 0.08);
          pushInst(c.cacti, info.wx, y + ch * 0.5, z, cw, ch, cw, rng() * TAU, tmpCol2);
        } else {
          var rs = 0.7 + rng() * 2.5;
          tmpCol2.copy(pal.rock).lerp(SNOW, w[3] * 0.3).offsetHSL(0, 0, (rng() - 0.5) * 0.07);
          pushInst(c.rocks, info.wx, y + rs * 0.34, z, rs * (0.9 + rng() * 0.5), rs * (0.6 + rng() * 0.5), rs * (0.9 + rng() * 0.5), rng() * TAU, tmpCol2);
        }
        continue;
      }

      var h = 4 + rng() * 6 + w[1] * 1.8;
      var rad = 1.05 + rng() * 1.5 + w[1] * 0.35;
      var trunkH = 0.8 + rng() * 1.2;
      tmpCol.copy(pal.tree).lerp(SNOW, w[3] * 0.55).offsetHSL((rng() - 0.5) * 0.035, 0, (rng() - 0.5) * 0.08);
      pushInst(c.pines, info.wx, y + trunkH + h * 0.5, z, rad, h, rad, rng() * TAU, tmpCol);
      tmpCol2.copy(pal.tree).multiplyScalar(0.45);
      pushInst(c.trunks, info.wx, y + trunkH * 0.5, z, 1, trunkH, 1, 0, tmpCol2);
    }

    // scattered rocks, cacti and little flowers close to the line
    var scatter = 15;
    for (i = 0; i < scatter; i++) {
      var sz = base + 2 + rng() * (CHUNK_L - 4);
      var sside = rng() < 0.5 ? -1 : 1;
      var sdist = 7 + Math.pow(rng(), 1.4) * 58;
      var sinfo = terrainInfo(sside * sdist, sz);
      var sw = sinfo.w;
      var spal = samplePalette(sz, facePal);
      var sy = sinfo.h;
      var roll = rng();

      if (sw[0] > 0.28 && roll < 0.48) {
        var fs = 0.7 + rng() * 1.1;
        tmpCol2.copy(spal.accent).offsetHSL((rng() - 0.5) * 0.08, 0, (rng() - 0.5) * 0.1);
        pushInst(c.flowers, sinfo.wx, sy + 0.2, sz, fs, fs * 0.7, fs, rng() * TAU, tmpCol2);
      } else if (sw[2] > 0.45 && roll < 0.7) {
        var cch = 1.7 + rng() * 2.6;
        tmpCol2.copy(spal.tree).lerp(new THREE.Color(0x8fae5c), 0.4);
        pushInst(c.cacti, sinfo.wx, sy + cch * 0.5, sz, 0.6 + rng() * 0.3, cch, 0.6 + rng() * 0.3, rng() * TAU, tmpCol2);
      } else {
        var srs = 0.4 + rng() * 1.7;
        tmpCol2.copy(spal.rock).lerp(SNOW, sw[3] * 0.35).offsetHSL(0, 0, (rng() - 0.5) * 0.08);
        pushInst(c.rocks, sinfo.wx, sy + srs * 0.3, sz, srs * (0.8 + rng() * 0.5), srs * (0.55 + rng() * 0.5), srs * (0.8 + rng() * 0.5), rng() * TAU, tmpCol2);
      }
    }

    finalizeInst(c.pines);
    finalizeInst(c.trunks);
    finalizeInst(c.rocks);
    finalizeInst(c.cacti);
    finalizeInst(c.flowers);
  }

  function layoutChunk(c, base) {
    c.baseZ = base;
    layoutTerrain(c, base);
    layoutBallast(c, base);
    layoutTrack(c, base);
    layoutDecor(c, base);
  }

  function initChunks() {
    for (var i = 0; i < CHUNK_COUNT; i++) {
      var c = makeChunk();
      c.baseZ = START_Z - 2 * CHUNK_L + i * CHUNK_L;
      chunks.push(c);
      layoutChunk(c, c.baseZ);
    }
  }

  function updateChunks(trainZ) {
    var maxBase = -Infinity;
    var i;
    for (i = 0; i < chunks.length; i++) {
      if (chunks[i].baseZ > maxBase) maxBase = chunks[i].baseZ;
    }
    for (i = 0; i < chunks.length; i++) {
      var c = chunks[i];
      if (c.baseZ + CHUNK_L < trainZ - 100) {
        maxBase += CHUNK_L;
        layoutChunk(c, maxBase);
      }
    }
  }

  // -------------------------------------------------------------------- train
  var train = new THREE.Group();
  scene.add(train);
  var wheels = [];
  var trainMats = {
    teal: new THREE.MeshStandardMaterial({ color: 0x2d6f68, roughness: 0.44, metalness: 0.36 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x23282b, roughness: 0.62, metalness: 0.5 }),
    red: new THREE.MeshStandardMaterial({ color: 0x8d3a34, roughness: 0.52, metalness: 0.18 }),
    cream: new THREE.MeshStandardMaterial({ color: 0xd9c7a2, roughness: 0.68, metalness: 0.08 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd7a24c, roughness: 0.36, metalness: 0.72 }),
    window: new THREE.MeshStandardMaterial({ color: 0x3a2415, emissive: 0xffb257, emissiveIntensity: 1.15, roughness: 0.4 }),
    wheel: new THREE.MeshStandardMaterial({ color: 0x181c1f, roughness: 0.6, metalness: 0.55 })
  };

  function addBox(parent, w, h, d, mat, x, y, z) {
    var mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function addWheel(parent, x, y, z, r, thick) {
    var g = new THREE.Group();
    g.position.set(x, y, z);
    var cyl = new THREE.CylinderGeometry(r, r, thick, 12);
    cyl.rotateZ(Math.PI / 2);
    g.add(new THREE.Mesh(cyl, trainMats.wheel));
    var hub = new THREE.CylinderGeometry(r * 0.32, r * 0.32, thick + 0.05, 8);
    hub.rotateZ(Math.PI / 2);
    g.add(new THREE.Mesh(hub, trainMats.gold));
    var spoke = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.04, r * 1.32, 0.09), trainMats.gold);
    g.add(spoke);
    var spoke2 = spoke.clone();
    spoke2.rotation.x = Math.PI / 2;
    g.add(spoke2);
    parent.add(g);
    wheels.push(g);
  }

  (function buildTrain() {
    var loco = new THREE.Group();
    train.add(loco);

    addBox(loco, 2.5, 0.5, 9.2, trainMats.dark, 0, 1.02, 0);

    var boilerGeo = new THREE.CylinderGeometry(1.12, 1.12, 5.6, 14, 1);
    boilerGeo.rotateX(Math.PI / 2);
    var boiler = new THREE.Mesh(boilerGeo, trainMats.teal);
    boiler.position.set(0, 2.12, 0.9);
    loco.add(boiler);

    var smokeboxGeo = new THREE.CylinderGeometry(1.19, 1.19, 0.9, 14, 1);
    smokeboxGeo.rotateX(Math.PI / 2);
    var smokebox = new THREE.Mesh(smokeboxGeo, trainMats.dark);
    smokebox.position.set(0, 2.12, 3.85);
    loco.add(smokebox);

    addBox(loco, 2.9, 2.5, 3.0, trainMats.red, 0, 2.35, -3.15);
    addBox(loco, 3.15, 0.22, 3.3, trainMats.dark, 0, 3.72, -3.15);
    addBox(loco, 0.06, 0.8, 1.7, trainMats.window, 1.46, 2.72, -3.15);
    addBox(loco, 0.06, 0.8, 1.7, trainMats.window, -1.46, 2.72, -3.15);
    addBox(loco, 1.8, 0.08, 0.5, trainMats.gold, 0, 3.85, -4.6);

    var chimneyGeo = new THREE.CylinderGeometry(0.36, 0.55, 1.5, 10);
    var chimney = new THREE.Mesh(chimneyGeo, trainMats.dark);
    chimney.position.set(0, 3.68, 2.85);
    loco.add(chimney);
    var chimneyLip = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.4, 0.22, 10), trainMats.gold);
    chimneyLip.position.set(0, 4.48, 2.85);
    loco.add(chimneyLip);

    var domeGeo = new THREE.SphereGeometry(0.58, 10, 8);
    var dome = new THREE.Mesh(domeGeo, trainMats.gold);
    dome.scale.set(1, 0.72, 1);
    dome.position.set(0, 3.28, 1.2);
    loco.add(dome);

    var head = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.34, 10), trainMats.gold);
    head.rotation.x = Math.PI / 2;
    head.position.set(0, 2.86, 4.38);
    loco.add(head);
    var glow = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xfff1c0 }));
    glow.position.set(0, 2.86, 4.54);
    loco.add(glow);

    var cow = addBox(loco, 2.35, 0.7, 1.3, trainMats.dark, 0, 0.78, 4.45);
    cow.rotation.x = -0.3;

    var wheelZ = [3.1, 1.25, -0.6];
    for (var wi = 0; wi < wheelZ.length; wi++) {
      addWheel(loco, 1.44, 0.9, wheelZ[wi], 0.9, 0.22);
      addWheel(loco, -1.44, 0.9, wheelZ[wi], 0.9, 0.22);
    }

    // coupling
    addBox(loco, 0.3, 0.3, 1.7, trainMats.dark, 0, 1.15, -5.1);

    // passenger carriage
    var car = new THREE.Group();
    car.position.set(0, 0, -9.9);
    train.add(car);
    addBox(car, 2.7, 2.15, 7.2, trainMats.red, 0, 1.9, 0);
    addBox(car, 2.74, 0.3, 7.24, trainMats.cream, 0, 1.45, 0);
    addBox(car, 2.95, 0.22, 7.5, trainMats.dark, 0, 3.06, 0);
    addBox(car, 2.4, 0.28, 7.1, trainMats.dark, 0, 0.72, 0);
    addBox(car, 0.3, 0.28, 1.4, trainMats.dark, 0, 1.1, 4.2);
    addBox(car, 1.2, 0.95, 0.07, trainMats.window, 0, 2.2, -3.63);
    addBox(car, 1.6, 0.12, 0.08, trainMats.gold, 0, 1.55, -3.64);
    var tailMat = new THREE.MeshBasicMaterial({ color: 0xff5a3c });
    var tail1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), tailMat);
    tail1.position.set(0.92, 1.02, -3.65);
    car.add(tail1);
    var tail2 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), tailMat);
    tail2.position.set(-0.92, 1.02, -3.65);
    car.add(tail2);

    var winGeo = new THREE.BoxGeometry(0.07, 0.75, 0.95);
    var winMesh = new THREE.InstancedMesh(winGeo, trainMats.window, 8);
    winMesh.frustumCulled = false;
    var wn = 0;
    for (var side = -1; side <= 1; side += 2) {
      for (var k = 0; k < 4; k++) {
        dummy.position.set(side * 1.37, 2.18, -2.35 + k * 1.55);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        winMesh.setMatrixAt(wn++, dummy.matrix);
      }
    }
    winMesh.count = wn;
    winMesh.instanceMatrix.needsUpdate = true;
    car.add(winMesh);

    addWheel(car, 1.4, 0.68, 2.25, 0.68, 0.2);
    addWheel(car, -1.4, 0.68, 2.25, 0.68, 0.2);
    addWheel(car, 1.4, 0.68, -2.25, 0.68, 0.2);
    addWheel(car, -1.4, 0.68, -2.25, 0.68, 0.2);
  })();

  // ------------------------------------------------------------------- smoke
  var smokeCap = 48;
  var smokeMesh = new THREE.InstancedMesh(smokeGeo, smokeMat, smokeCap);
  smokeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  smokeMesh.frustumCulled = false;
  smokeMesh.count = 0;
  scene.add(smokeMesh);
  var smokeParticles = [];
  var smokeTimer = 0;

  // ------------------------------------------------------------------ clouds
  var cloudCount = 15;
  var cloudPuffs = 3;
  var cloudMesh = new THREE.InstancedMesh(cloudGeo, cloudMat, cloudCount * cloudPuffs);
  cloudMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  cloudMesh.frustumCulled = false;
  scene.add(cloudMesh);
  var clouds = [];

  function seedCloudData(trainZ) {
    var rng = mulberry32(0x5eed1234);
    for (var i = 0; i < cloudCount; i++) {
      var cx = -330 + rng() * 660;
      var cy = 58 + rng() * 72;
      var cz = trainZ - 120 + rng() * 1080;
      var sx = 16 + rng() * 42;
      var sy = 3.5 + rng() * 6;
      var sz = 10 + rng() * 20;
      clouds.push({ x: cx, y: cy, z: cz, sx: sx, sy: sy, sz: sz, drift: (rng() - 0.5) * 3.2, tone: rng() });
      for (var p = 0; p < cloudPuffs; p++) {
        tmpCol.setHex(0xfbf7ee).offsetHSL(0, 0, (rng() - 0.5) * 0.035 + (p === 1 ? 0.02 : 0));
        cloudMesh.setColorAt(i * cloudPuffs + p, tmpCol);
      }
    }
    if (cloudMesh.instanceColor) cloudMesh.instanceColor.needsUpdate = true;
    cloudMesh.count = cloudCount * cloudPuffs;
  }

  var CLOUD_OFFSETS = [
    [-0.62, 0.1, 0.05, 0.78],
    [0.0, 0.26, -0.06, 1.0],
    [0.66, 0.02, 0.08, 0.7]
  ];

  function writeCloud(i, cl) {
    for (var p = 0; p < cloudPuffs; p++) {
      var o = CLOUD_OFFSETS[p];
      dummy.position.set(cl.x + o[0] * cl.sx, cl.y + o[1] * cl.sy, cl.z + o[2] * cl.sz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(cl.sx * o[3], cl.sy * (0.8 + o[1]), cl.sz * o[3] * 0.8);
      dummy.updateMatrix();
      cloudMesh.setMatrixAt(i * cloudPuffs + p, dummy.matrix);
    }
  }

  function updateClouds(trainZ, dt) {
    for (var i = 0; i < clouds.length; i++) {
      var cl = clouds[i];
      cl.x += cl.drift * dt;
      if (cl.z < trainZ - 160) {
        var rng = Math.random;
        cl.x = -340 + rng() * 680;
        cl.y = 58 + rng() * 74;
        cl.z = trainZ + 840 + rng() * 260;
        cl.sx = 16 + rng() * 44;
        cl.sy = 3.5 + rng() * 6;
        cl.sz = 10 + rng() * 20;
      }
      writeCloud(i, cl);
    }
    cloudMesh.instanceMatrix.needsUpdate = true;
  }

  // --------------------------------------------------------------- audio
  function RailAudio() {
    this.ctx = null;
    this.master = null;
    this.noise = null;
    this.engineGain = null;
    this.enabled = false;
    this.clickTimer = null;
  }
  RailAudio.prototype.build = function () {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      var ctx = new AC();
      this.ctx = ctx;
      var master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      this.master = master;

      var len = Math.floor(ctx.sampleRate * 2);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noise = buf;

      var eg = ctx.createGain();
      eg.gain.value = 0.15;
      var lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 210;
      lp.Q.value = 0.8;
      var o1 = ctx.createOscillator();
      o1.type = 'sawtooth';
      o1.frequency.value = 41.2;
      var o2 = ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.value = 62.4;
      var o2g = ctx.createGain();
      o2g.gain.value = 0.4;
      o1.connect(lp);
      o2.connect(o2g);
      o2g.connect(lp);
      lp.connect(eg);
      eg.connect(master);
      o1.start();
      o2.start();
      this.engineGain = eg;

      var lfo = ctx.createOscillator();
      lfo.frequency.value = 1.65;
      var lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.05;
      lfo.connect(lfoGain);
      lfoGain.connect(eg.gain);
      lfo.start();

      var wind = ctx.createBufferSource();
      wind.buffer = buf;
      wind.loop = true;
      var wf = ctx.createBiquadFilter();
      wf.type = 'bandpass';
      wf.frequency.value = 520;
      wf.Q.value = 0.55;
      var wg = ctx.createGain();
      wg.gain.value = 0.03;
      wind.connect(wf);
      wf.connect(wg);
      wg.connect(master);
      wind.start();

      return true;
    } catch (err) {
      this.ctx = null;
      return false;
    }
  };
  RailAudio.prototype.setEnabled = function (on) {
    this.enabled = on;
    if (on) {
      if (!this.ctx && !this.build()) return false;
      try { this.ctx.resume(); } catch (err) {}
      var t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setTargetAtTime(0.85, t, 0.16);
      if (!this.clickTimer) {
        var self = this;
        this.clickTimer = setInterval(function () { self.click(); }, 340);
      }
      this.click();
    } else {
      if (this.ctx) {
        var t2 = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(t2);
        this.master.gain.setTargetAtTime(0, t2, 0.12);
      }
      if (this.clickTimer) { clearInterval(this.clickTimer); this.clickTimer = null; }
    }
    return true;
  };
  RailAudio.prototype.click = function () {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    try {
      var ctx = this.ctx;
      var t = ctx.currentTime;
      var src = ctx.createBufferSource();
      src.buffer = this.noise;
      var hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1350 + Math.random() * 700;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.085, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      src.connect(hp);
      hp.connect(g);
      g.connect(this.master);
      src.start(t, Math.random() * 1.2, 0.12);
      src.stop(t + 0.14);
    } catch (err) {}
  };
  RailAudio.prototype.chime = function () {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    try {
      var ctx = this.ctx;
      var notes = [523.25, 659.25, 783.99];
      for (var i = 0; i < notes.length; i++) {
        var t = ctx.currentTime + i * 0.085;
        var o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = notes[i];
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.045, t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
        o.connect(g);
        g.connect(this.master);
        o.start(t);
        o.stop(t + 1.2);
      }
    } catch (err) {}
  };
  RailAudio.prototype.suspend = function () {
    if (this.clickTimer) { clearInterval(this.clickTimer); this.clickTimer = null; }
    if (this.ctx && this.ctx.state === 'running') {
      try { this.ctx.suspend(); } catch (err) {}
    }
  };
  RailAudio.prototype.resume = function () {
    if (this.enabled && this.ctx && this.ctx.state === 'suspended') {
      try { this.ctx.resume(); } catch (err) {}
      if (!this.clickTimer) {
        var self = this;
        this.clickTimer = setInterval(function () { self.click(); }, 340);
      }
    }
  };

  var audio = new RailAudio();

  // -------------------------------------------------------------------- HUD
  var soundButton = document.getElementById('sound');
  var soundLabel = document.getElementById('sound-label');
  var soundOn = false;

  function renderSoundUI() {
    soundButton.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    soundButton.setAttribute('aria-label', soundOn ? 'Sound on' : 'Sound off');
    if (soundLabel) soundLabel.textContent = soundOn ? 'Sound on' : 'Sound off';
  }

  soundButton.addEventListener('click', function () {
    var next = !soundOn;
    if (next) {
      if (!audio.setEnabled(true)) {
        soundOn = false;
        renderSoundUI();
        return;
      }
      soundOn = true;
    } else {
      audio.setEnabled(false);
      soundOn = false;
    }
    renderSoundUI();
  });

  window.addEventListener('keydown', function (e) {
    if (e.code === 'Space' && !isPreview) {
      e.preventDefault();
      soundButton.click();
    }
  });

  // ------------------------------------------------------------------ camera
  var camInited = false;
  var _fwd = new THREE.Vector3();
  var _trainPos = new THREE.Vector3();
  var _camDesired = new THREE.Vector3();
  var _lookAt = new THREE.Vector3();

  function updateCamera(trainZ, dt, snap) {
    var ang = Math.atan(centerDX(trainZ));
    _fwd.set(Math.sin(ang), 0, Math.cos(ang));
    _trainPos.set(centerX(trainZ), 0, trainZ);

    var swayX = Math.sin(trainZ * 0.31) * 0.24;
    var swayY = Math.sin(trainZ * 0.23 + 1.1) * 0.16;
    var rightX = Math.cos(ang);
    var rightZ = -Math.sin(ang);
    _camDesired.copy(_trainPos)
      .addScaledVector(_fwd, -CAM_DIST);
    _camDesired.x += rightX * CAM_LAT + swayX;
    _camDesired.z += rightZ * CAM_LAT;
    _camDesired.y = CAM_H + swayY;

    if (snap || !camInited) {
      camera.position.copy(_camDesired);
      camInited = true;
    } else {
      var k = 1 - Math.exp(-dt * 5.2);
      camera.position.lerp(_camDesired, k);
    }

    _lookAt.copy(_trainPos)
      .addScaledVector(_fwd, CAM_LOOK)
      .add(new THREE.Vector3(0, 2.2, 0));
    camera.lookAt(_lookAt);
  }

  // ------------------------------------------------------------------ resize
  function onResize() {
    var w = Math.max(1, window.innerWidth);
    var h = Math.max(1, window.innerHeight);
    var aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 0.8 ? 63 : 55;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h, true);
  }
  window.addEventListener('resize', onResize);

  // ------------------------------------------------------------------- state
  var trainZ = START_Z;
  var lastBiome = -1;
  var paused = false;
  var lastTime = performance.now();

  function updateTrain(dt, speed) {
    var ang = Math.atan(centerDX(trainZ));
    train.position.set(centerX(trainZ), Math.sin(trainZ * 0.8) * 0.05, trainZ);
    train.rotation.y = ang;
    var wheelSpin = (speed * dt) / 0.9;
    for (var i = 0; i < wheels.length; i++) wheels[i].rotation.x += wheelSpin;

    smokeTimer -= dt;
    var guard = 0;
    while (smokeTimer <= 0 && guard < 4) {
      guard++;
      smokeTimer += 0.13;
      if (smokeParticles.length < smokeCap) {
        smokeParticles.push({
          ox: (Math.random() - 0.5) * 0.35,
          oy: 4.55 + Math.random() * 0.3,
          oz: 2.85,
          vox: (Math.random() - 0.5) * 0.55,
          voy: 1.5 + Math.random() * 1.1,
          voz: -0.35 - Math.random() * 0.6,
          age: 0,
          life: 1.5 + Math.random() * 0.8,
          s: 0.28 + Math.random() * 0.2
        });
      }
    }
  }

  function updateSmoke(dt, trainZ) {
    var ang = Math.atan(centerDX(trainZ));
    var fx = Math.sin(ang), fz = Math.cos(ang);
    var rx = Math.cos(ang), rz = -Math.sin(ang);
    var i;
    for (i = smokeParticles.length - 1; i >= 0; i--) {
      var p = smokeParticles[i];
      p.age += dt;
      if (p.age >= p.life) { smokeParticles.splice(i, 1); continue; }
      p.ox += p.vox * dt;
      p.oy += p.voy * dt;
      p.oz += p.voz * dt;
      p.voy += 0.45 * dt;
      p.vox *= (1 - 0.5 * dt);
      p.s += 0.55 * dt;
    }
    var n = Math.min(smokeParticles.length, smokeCap);
    for (i = 0; i < n; i++) {
      var q = smokeParticles[i];
      var t = q.age / q.life;
      var wx = train.position.x + rx * q.ox + fx * q.oz;
      var wz = train.position.z + rz * q.ox + fz * q.oz;
      dummy.position.set(wx, train.position.y + q.oy, wz);
      dummy.rotation.set(q.age * 0.8, q.age * 0.5, 0);
      dummy.scale.set(q.s, q.s * 0.85, q.s);
      dummy.updateMatrix();
      smokeMesh.setMatrixAt(i, dummy.matrix);
      tmpCol.setHex(0xe9e4da).lerp(skyPalette.skyHorizon, smoothstep(0.2, 1, t) * 0.95);
      smokeMesh.setColorAt(i, tmpCol);
    }
    smokeMesh.count = n;
    smokeMesh.instanceMatrix.needsUpdate = true;
    if (smokeMesh.instanceColor) smokeMesh.instanceColor.needsUpdate = true;
  }

  function updateSky(trainZ) {
    samplePalette(trainZ, skyPalette);
    skyUniforms.topColor.value.copy(skyPalette.skyTop);
    skyUniforms.horizonColor.value.copy(skyPalette.skyHorizon);
    skyUniforms.sunColor.value.copy(skyPalette.sun);
    scene.fog.color.copy(skyPalette.skyHorizon).multiplyScalar(0.96);
    scene.background.copy(skyPalette.skyHorizon);
    hemi.color.copy(skyPalette.skyTop);
    hemi.groundColor.copy(skyPalette.ground1).multiplyScalar(0.5);
    sunLight.color.copy(skyPalette.sun);
  }

  // --------------------------------------------------------------------- run
  function frame(now) {
    requestAnimationFrame(frame);
    if (paused) { lastTime = now; return; }

    var dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    if (dt <= 0) dt = 1 / 60;

    var speed = TRAIN_BASE_SPEED + Math.sin(trainZ * 0.013) * 3.2 + Math.sin(trainZ * 0.041) * 1.1;
    trainZ += speed * dt;

    updateTrain(dt, speed);
    updateChunks(trainZ);
    updateSmoke(dt, trainZ);
    updateClouds(trainZ, dt);
    updateCamera(trainZ, dt, false);
    updateSky(trainZ);

    var w = biomeWeights(trainZ);
    var dom = argMax(w);
    if (dom !== lastBiome && w[dom] > 0.62) {
      if (lastBiome !== -1) audio.chime();
      lastBiome = dom;
    }

    sky.position.copy(camera.position);
    renderer.render(scene, camera);
  }

  // --------------------------------------------------------------- bootstrap
  onResize();
  initChunks();
  seedCloudData(START_Z);
  updateTrain(1 / 60, TRAIN_BASE_SPEED);
  updateClouds(START_Z, 0);
  updateCamera(START_Z, 0, true);
  updateSky(START_Z);
  renderSoundUI();

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      paused = true;
      audio.suspend();
    } else {
      paused = false;
      lastTime = performance.now();
      audio.resume();
    }
  });

  requestAnimationFrame(frame);
})();





