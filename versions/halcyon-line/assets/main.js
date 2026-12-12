(function () {
  'use strict';

  var HL = (window.HL = window.HL || {});
  var M = HL.math;
  var W = HL.world;

  var isPreview = false;
  try {
    var params = new URLSearchParams(window.location.search);
    isPreview = params.get('preview') === '1';
  } catch (e) {}

  if (isPreview) {
    document.documentElement.classList.add('is-preview');
  }

  var canvas = document.getElementById('scene-canvas');
  var soundBtn = document.getElementById('sound-toggle');
  var soundLabel = document.getElementById('sound-label');
  var biomeLabel = document.getElementById('biome-label');

  var renderer = new HL.Renderer(canvas, isPreview);
  var audio = new HL.TrainAudio(isPreview);

  // =========================================================================
  // RESPONSIVE CANVAS RESIZE (capped DPR for multi-tile gallery efficiency)
  // =========================================================================
  function syncCanvasSize() {
    var rect = canvas.getBoundingClientRect();
    var cssW = Math.max(1, Math.round(rect.width || window.innerWidth || 300));
    var cssH = Math.max(1, Math.round(rect.height || window.innerHeight || 300));
    var maxDpr = isPreview ? 1.5 : 2.0;
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    var targetW = Math.max(1, Math.round(cssW * dpr));
    var targetH = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }

  window.addEventListener('resize', syncCanvasSize, { passive: true });
  syncCanvasSize();

  // =========================================================================
  // SOUND TOGGLE UI & KEYBOARD SHORTCUT (Full View Only)
  // =========================================================================
  function updateSoundUI(active) {
    if (!soundBtn || !soundLabel) return;
    soundBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    soundBtn.setAttribute('aria-label', active ? 'Turn sound off' : 'Turn sound on');
    soundLabel.textContent = active ? 'Sound On' : 'Sound Off';
  }

  if (!isPreview && soundBtn) {
    soundBtn.addEventListener('click', function () {
      var on = audio.toggle();
      updateSoundUI(on);
    });
    window.addEventListener('keydown', function (ev) {
      if (ev.key === 'm' || ev.key === 'M') {
        var on = audio.toggle();
        updateSoundUI(on);
      }
    });
  }

  // =========================================================================
  // ARTICULATED 4-UNIT CONSIST KINEMATICS & PRE-ALLOCATED MATRICES
  // Start at s = 74.0m so at t = 0 the 4-car express is crossing the opening
  // stone-arch viaduct over the turquoise Emerald Gorge river!
  // =========================================================================
  var TRAIN_SPEED = 21.5; // meters/sec (~77 km/h scenic express pace)
  var trainS = 74.0;
  var simTime = 0.0;

  // Consist layout offsets behind locomotive center (s = trainS)
  var CONSIST = [
    { type: 'loco', offset: 0.0, bogieHalf: 2.85 },
    { type: 'tender', offset: -9.25, bogieHalf: 2.15 },
    { type: 'coach', offset: -18.75, bogieHalf: 3.85 },
    { type: 'observation', offset: -30.45, bogieHalf: 3.85 }
  ];

  // Pre-allocate pool of draw-item objects & Float32Array(16) matrices (zero per-frame GC!)
  var MAX_TRAIN_PARTS = 24;
  var matPool = [];
  var drawPool = [];
  for (var mp = 0; mp < MAX_TRAIN_PARTS; mp++) {
    var m = M.mat4.create();
    matPool.push(m);
    drawPool.push({ mesh: null, matrix: m });
  }

  var _sFront = W.createTrackSample();
  var _sRear = W.createTrackSample();
  var _sBogie = W.createTrackSample();
  var _sCamAnchor = W.createTrackSample();
  var _sCamTangent = W.createTrackSample();
  var _sCamLook = W.createTrackSample();
  var _bridgeState = { trackY: 0, naturalCenterY: 0, clearance: 0, bridgeFactor: 0 };

  function buildPoseFromChord(frontSamp, rearSamp, ax, az, outPose) {
    var mx = 0.5 * (frontSamp.x + rearSamp.x);
    var my = 0.5 * (frontSamp.y + rearSamp.y);
    var mz = 0.5 * (frontSamp.z + rearSamp.z);

    var tx = frontSamp.x - rearSamp.x;
    var ty = frontSamp.y - rearSamp.y;
    var tz = frontSamp.z - rearSamp.z;
    var tl = Math.hypot(tx, ty, tz) || 1;
    tx /= tl; ty /= tl; tz /= tl;

    var uxAvg = 0.5 * (frontSamp.ux + rearSamp.ux);
    var uyAvg = 0.5 * (frontSamp.uy + rearSamp.uy);
    var uzAvg = 0.5 * (frontSamp.uz + rearSamp.uz);

    // R = normalize(T x U_avg)
    var rx = ty * uzAvg - tz * uyAvg;
    var ry = tz * uxAvg - tx * uzAvg;
    var rz = tx * uyAvg - ty * uxAvg;
    var rl = Math.hypot(rx, ry, rz) || 1;
    rx /= rl; ry /= rl; rz /= rl;

    // U = R x T
    var ux = ry * tz - rz * ty;
    var uy = rz * tx - rx * tz;
    var uz = rx * ty - ry * tx;

    outPose.wx = mx; outPose.wy = my; outPose.wz = mz;
    outPose.rx = rx; outPose.ry = ry; outPose.rz = rz;
    outPose.ux = ux; outPose.uy = uy; outPose.uz = uz;
    outPose.tx = tx; outPose.ty = ty; outPose.tz = tz;

    // Note: local -Z is forward (+T), so local +Z column is -T!
    M.mat4.fromBasisTranslation(
      outPose.mat,
      rx, ry, rz,
      ux, uy, uz,
      -tx, -ty, -tz,
      mx - ax, my, mz - az
    );
  }

  var carPoses = [];
  for (var cp = 0; cp < CONSIST.length; cp++) {
    carPoses.push({
      wx: 0, wy: 0, wz: 0,
      rx: 1, ry: 0, rz: 0,
      ux: 0, uy: 1, uz: 0,
      tx: 0, ty: 0, tz: -1,
      mat: M.mat4.create()
    });
  }

  var activeDrawList = [];

  function buildTrainDrawList(ax, az) {
    var tGPU = renderer.trainGPU;
    var drawIdx = 0;
    activeDrawList.length = 0;

    function pushDraw(mesh, srcMat) {
      var item = drawPool[drawIdx];
      item.mesh = mesh;
      item.matrix.set(srcMat);
      activeDrawList.push(item);
      drawIdx++;
      return item.matrix;
    }

    for (var i = 0; i < CONSIST.length; i++) {
      var unit = CONSIST[i];
      var sc = trainS + unit.offset;
      W.sampleTrack(sc + unit.bogieHalf, _sFront);
      W.sampleTrack(sc - unit.bogieHalf, _sRear);
      var pose = carPoses[i];
      buildPoseFromChord(_sFront, _sRear, ax, az, pose);

      if (unit.type === 'loco') {
        pushDraw(tGPU.locoBody, pose.mat);

        // 3 Rotating Crimson Spoked Driving Wheel Axles (z = -0.65, +0.95, +2.55, center y = 0.68)
        var wheelAngle = -trainS / 0.68;
        var cw = Math.cos(wheelAngle);
        var sw = Math.sin(wheelAngle);

        // Rotated local Y' and Z' vectors around local X (R) axis:
        // Y_rot = U * cw + (-T) * sw
        // Z_rot = -U * sw + (-T) * cw
        var yrx = pose.ux * cw - pose.tx * sw;
        var yry = pose.uy * cw - pose.ty * sw;
        var yrz = pose.uz * cw - pose.tz * sw;

        var zrx = -pose.ux * sw - pose.tx * cw;
        var zry = -pose.uy * sw - pose.ty * cw;
        var zrz = -pose.uz * sw - pose.tz * cw;

        var axleZs = [-0.65, 0.95, 2.55];
        for (var wi = 0; wi < 3; wi++) {
          var lz = axleZs[wi];
          var ly = 0.68;
          var wx = (pose.wx - ax) + pose.ux * ly - pose.tx * lz;
          var wy = pose.wy + pose.uy * ly - pose.ty * lz;
          var wz = (pose.wz - az) + pose.uz * ly - pose.tz * lz;

          var itemW = drawPool[drawIdx++];
          itemW.mesh = tGPU.driveWheel;
          M.mat4.fromBasisTranslation(
            itemW.matrix,
            pose.rx, pose.ry, pose.rz,
            yrx, yry, yrz,
            zrx, zry, zrz,
            wx, wy, wz
          );
          activeDrawList.push(itemW);
        }

        // Reciprocating Horizontal Steel Coupling Rods locked to crankpins!
        var rodLy = 0.68 + 0.30 * cw;
        var rodLz = 0.30 * sw;
        var rwx = (pose.wx - ax) + pose.ux * rodLy - pose.tx * rodLz;
        var rwy = pose.wy + pose.uy * rodLy - pose.ty * rodLz;
        var rwz = (pose.wz - az) + pose.uz * rodLy - pose.tz * rodLz;

        var itemR = drawPool[drawIdx++];
        itemR.mesh = tGPU.sideRods;
        M.mat4.fromBasisTranslation(
          itemR.matrix,
          pose.rx, pose.ry, pose.rz,
          pose.ux, pose.uy, pose.uz,
          -pose.tx, -pose.ty, -pose.tz,
          rwx, rwy, rwz
        );
        activeDrawList.push(itemR);
      } else {
        var bodyMesh =
          unit.type === 'tender' ? tGPU.tenderBody :
          unit.type === 'observation' ? tGPU.observationBody :
          tGPU.coachBody;
        pushDraw(bodyMesh, pose.mat);

        // Front & Rear Swiveling 4-Wheel Bogies riding the exact rail tangents
        for (var bs = -1; bs <= 1; bs += 2) {
          W.sampleTrack(sc + bs * unit.bogieHalf, _sBogie);
          var itemB = drawPool[drawIdx++];
          itemB.mesh = tGPU.bogie;
          M.mat4.fromBasisTranslation(
            itemB.matrix,
            _sBogie.rx, _sBogie.ry, _sBogie.rz,
            _sBogie.ux, _sBogie.uy, _sBogie.uz,
            -_sBogie.tx, -_sBogie.ty, -_sBogie.tz,
            _sBogie.x - ax, _sBogie.y, _sBogie.z - az
          );
          activeDrawList.push(itemB);
        }
      }
    }

    // Flexible Accordion Gangway Diaphragms between Tender-Coach1 and Coach1-Observation
    var coupleSplits = [-13.15, -24.60];
    for (var gi = 0; gi < coupleSplits.length; gi++) {
      W.sampleTrack(trainS + coupleSplits[gi], _sBogie);
      var itemG = drawPool[drawIdx++];
      itemG.mesh = tGPU.gangway;
      M.mat4.fromBasisTranslation(
        itemG.matrix,
        _sBogie.rx, _sBogie.ry, _sBogie.rz,
        _sBogie.ux, _sBogie.uy, _sBogie.uz,
        -_sBogie.tx, -_sBogie.ty, -_sBogie.tz,
        _sBogie.x - ax, _sBogie.y, _sBogie.z - az
      );
      activeDrawList.push(itemG);
    }

    return activeDrawList;
  }

  // =========================================================================
  // BOUNDED 96-PARTICLE 3D STEAM PLUME RING BUFFER
  // =========================================================================
  var MAX_PUFFS = 96;
  var puffs = [];
  for (var pi = 0; pi < MAX_PUFFS; pi++) {
    puffs.push({
      active: false,
      wx: 0, wy: 0, wz: 0, // Float64 world coords
      vx: 0, vy: 0, vz: 0,
      age: 0,
      life: 3.4,
      r0: 0.34,
      r1: 2.35,
      seed: pi * 1.71
    });
  }
  var puffHead = 0;
  var steamEmitAcc = 0.0;
  var steamGpuBuf = new Float32Array(MAX_PUFFS * 8);
  var steamRng = M.createRng(424242);

  function spawnSteamPuff(locoPose, initialAge) {
    // Smokestack top in local loco space is (0, 4.28, -3.45) -> -3.45 along local Z = +3.45 along +T!
    var stackX = locoPose.wx + locoPose.ux * 4.28 + locoPose.tx * 3.45;
    var stackY = locoPose.wy + locoPose.uy * 4.28 + locoPose.ty * 3.45;
    var stackZ = locoPose.wz + locoPose.uz * 4.28 + locoPose.tz * 3.45;

    var p = puffs[puffHead];
    puffHead = (puffHead + 1) % MAX_PUFFS;
    p.active = true;
    p.age = initialAge || 0.0;
    p.life = 2.5 + steamRng() * 0.8;
    p.r0 = 0.26 + steamRng() * 0.08;
    p.r1 = 1.25 + steamRng() * 0.55;
    p.seed = steamRng() * 60.0;

    // Puff rises buoyantly high above the consist and drifts gently to port (-X)
    p.vx = -0.8 - steamRng() * 0.9 - locoPose.tx * 1.8;
    p.vy = 4.4 + steamRng() * 1.2;
    p.vz = (steamRng() - 0.5) * 0.9 - locoPose.tz * 1.8;

    p.wx = stackX;
    p.wy = stackY;
    p.wz = stackZ;

    if (p.age > 0) {
      // Pre-warmed initial steam trail arcing gracefully above & behind smokestack at t = 0!
      var backS = p.age * TRAIN_SPEED;
      W.sampleTrack(trainS + 3.45 - backS, _sBogie);
      p.wx = _sBogie.x - 0.75 * p.age + (steamRng() - 0.5) * 0.35 * p.age;
      p.wy = _sBogie.y + 4.35 + Math.pow(p.age, 0.78) * 3.1;
      p.wz = _sBogie.z + (steamRng() - 0.5) * 0.35 * p.age;
    }
  }

  function updateSteam(dt, locoPose, ax, az) {
    steamEmitAcc += dt;
    var emitInterval = 0.072;
    while (steamEmitAcc >= emitInterval) {
      steamEmitAcc -= emitInterval;
      spawnSteamPuff(locoPose, 0.0);
    }

    // Pack active puffs in NEWEST -> OLDEST order (furthest from rear camera first!)
    var outCount = 0;
    for (var k = 1; k <= MAX_PUFFS; k++) {
      var idx = (puffHead - k + MAX_PUFFS) % MAX_PUFFS;
      var p = puffs[idx];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        continue;
      }
      // Buoyancy slows down gently as puff cools & expands high above coaches
      var drag = Math.exp(-dt * 0.9);
      p.vx *= drag;
      p.vy = Math.max(0.85, p.vy * Math.exp(-dt * 0.65));
      p.vz *= drag;
      p.wx += (p.vx - 0.35) * dt;
      p.wy += p.vy * dt;
      p.wz += p.vz * dt;

      var t = p.age / p.life;
      var rad = M.lerp(p.r0, p.r1, Math.pow(t, 0.62));
      var fadeIn = M.smoothstep(0.0, 0.08, t);
      var fadeOut = 1.0 - M.smoothstep(0.25, 1.0, t);
      var alpha = 0.44 * fadeIn * fadeOut;

      var o = outCount * 8;
      steamGpuBuf[o] = p.wx - ax;
      steamGpuBuf[o + 1] = p.wy;
      steamGpuBuf[o + 2] = p.wz - az;
      steamGpuBuf[o + 3] = rad;
      steamGpuBuf[o + 4] = alpha;
      steamGpuBuf[o + 5] = p.seed;
      steamGpuBuf[o + 6] = 0;
      steamGpuBuf[o + 7] = 0;
      outCount++;
    }
    return outCount;
  }

  // Pre-warm initial steam trail at startup so Frame 0 already has a lush billowing plume!
  (function prewarmScene() {
    W.ensureSplineWindow(trainS);
    W.sampleTrack(trainS, _sFront);
    renderer.updateWorldChunks(trainS, _sFront.x, _sFront.z);
    buildTrainDrawList(renderer.anchorX, renderer.anchorZ);
    for (var i = 32; i >= 1; i--) {
      spawnSteamPuff(carPoses[0], i * 0.072);
    }
  })();

  // =========================================================================
  // FIXED-DISTANCE ABOVE-AND-BEHIND CAMERA RIG
  // Strict invariant Euclidean distance from train anchor while smoothly
  // following curves and framing the entire consist, viaduct arches, and track ahead!
  // =========================================================================
  var CAM_BACK_HORIZ = 36.0; // fixed horizontal trailing distance behind train anchor
  var CAM_SIDE_OFFSET = 6.2; // fixed subtle 3/4-rear shoulder offset so full consist & wheels show!
  var CAM_UP_OFFSET = 12.2;  // fixed elevation above train anchor (3D distance = 38.5134m constant!)
  var smoothedDirX = 0;
  var smoothedDirZ = -1;
  var camInitialized = false;

  var camPos = [0, 0, 0];
  var camTarget = [0, 0, 0];
  var shadowCenter = [0, 0, 0];
  var atmosphere = {};

  function updateCamera(dt) {
    // Anchor at heart of 4-car consist (s = trainS - 14.0)
    var anchorS = trainS - 14.0;
    W.sampleTrack(anchorS, _sCamAnchor);
    W.sampleTrack(trainS - 21.0, _sCamTangent);
    W.sampleTrack(trainS + 16.0, _sCamLook);

    var rawDx = Math.sin(_sCamTangent.heading);
    var rawDz = -Math.cos(_sCamTangent.heading);

    if (!camInitialized) {
      smoothedDirX = rawDx;
      smoothedDirZ = rawDz;
      camInitialized = true;
    } else {
      var blend = 1.0 - Math.exp(-dt * 3.2);
      smoothedDirX += (rawDx - smoothedDirX) * blend;
      smoothedDirZ += (rawDz - smoothedDirZ) * blend;
      var dl = Math.hypot(smoothedDirX, smoothedDirZ) || 1;
      smoothedDirX /= dl;
      smoothedDirZ /= dl;
    }

    // Orthonormal horizontal right vector perpendicular to smoothedDir
    var rightX = -smoothedDirZ;
    var rightZ = smoothedDirX;

    var anchorX = _sCamAnchor.x;
    var anchorY = _sCamAnchor.y + 2.1;
    var anchorZ = _sCamAnchor.z;

    // Exact fixed 3D distance behind and above the train anchor!
    camPos[0] = anchorX - smoothedDirX * CAM_BACK_HORIZ + rightX * CAM_SIDE_OFFSET;
    camPos[1] = anchorY + CAM_UP_OFFSET;
    camPos[2] = anchorZ - smoothedDirZ * CAM_BACK_HORIZ + rightZ * CAM_SIDE_OFFSET;

    // Look slightly ahead of the locomotive so full consist + winding track ahead are framed!
    camTarget[0] = M.lerp(_sCamAnchor.x, _sCamLook.x, 0.68);
    camTarget[1] = M.lerp(_sCamAnchor.y, _sCamLook.y, 0.68) + 2.5;
    camTarget[2] = M.lerp(_sCamAnchor.z, _sCamLook.z, 0.68);

    // Center shadow frustum around consist + forward viaduct/scenery
    shadowCenter[0] = M.lerp(_sCamAnchor.x, _sCamLook.x, 0.55);
    shadowCenter[1] = _sCamAnchor.y;
    shadowCenter[2] = M.lerp(_sCamAnchor.z, _sCamLook.z, 0.55);
  }

  // =========================================================================
  // MAIN ANIMATION LOOP & VISIBILITY SUSPENSION
  // =========================================================================
  var rafId = 0;
  var lastTimestamp = 0;
  var lastDisplayedBiome = '';

  var frameState = {
    time: 0,
    camPos: camPos,
    camTarget: camTarget,
    shadowCenter: shadowCenter,
    atmosphere: atmosphere,
    trainDrawList: activeDrawList,
    locoMatrix: null,
    steamBuffer: steamGpuBuf,
    steamCount: 0
  };

  function updateBiomeHUD(name) {
    if (isPreview || !biomeLabel || name === lastDisplayedBiome) return;
    if (!lastDisplayedBiome) {
      lastDisplayedBiome = name;
      biomeLabel.textContent = name;
      return;
    }
    lastDisplayedBiome = name;
    biomeLabel.classList.add('is-changing');
    setTimeout(function () {
      biomeLabel.textContent = name;
      biomeLabel.classList.remove('is-changing');
    }, 180);
  }

  function stepFrame(dt) {
    simTime += dt;
    trainS += TRAIN_SPEED * dt;

    syncCanvasSize();

    W.sampleTrack(trainS, _sFront);
    // 1. Stream & bound world chunks first (updates renderer.anchorX / anchorZ if rebased)
    renderer.updateWorldChunks(trainS, _sFront.x, _sFront.z);

    var ax = renderer.anchorX;
    var az = renderer.anchorZ;

    // 2. Build articulated 5-car train matrices & animated wheels/rods
    buildTrainDrawList(ax, az);

    // 3. Update bounded 96-puff 3D steam system
    var steamCount = updateSteam(dt, carPoses[0], ax, az);

    // 4. Update fixed-distance camera & biome atmosphere
    updateCamera(dt);
    W.getAtmosphereState(trainS + 28.0, atmosphere);
    updateBiomeHUD(atmosphere.biomeName);

    // 5. Update procedural Web Audio if active
    var bf = W.evalBridgeState(trainS - 12.0, _bridgeState);
    audio.update(dt, trainS, TRAIN_SPEED, bf, atmosphere.dominantBiome);

    // 6. Render 3D frame
    frameState.time = simTime;
    frameState.locoMatrix = carPoses[0].mat;
    frameState.steamCount = steamCount;
    renderer.render(frameState);
  }

  function onAnimationFrame(ts) {
    if (document.hidden) {
      rafId = 0;
      return;
    }
    if (!lastTimestamp) lastTimestamp = ts;
    var rawDt = (ts - lastTimestamp) * 0.001;
    lastTimestamp = ts;
    // Clamp dt so tab-switch resume or stutter never teleports the train
    var dt = M.clamp(rawDt, 0.001, 0.05);

    stepFrame(dt);
    rafId = window.requestAnimationFrame(onAnimationFrame);
  }

  function startLoop() {
    if (rafId || document.hidden) return;
    lastTimestamp = 0;
    rafId = window.requestAnimationFrame(onAnimationFrame);
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTimestamp = 0;
  }

  document.addEventListener('visibilitychange', function () {
    var hidden = document.hidden;
    audio.onVisibilityChange(hidden);
    if (hidden) {
      stopLoop();
    } else {
      startLoop();
    }
  });

  window.addEventListener('pagehide', function () {
    audio.onVisibilityChange(true);
    stopLoop();
  });

  window.addEventListener('pageshow', function () {
    if (!document.hidden) {
      audio.onVisibilityChange(false);
      startLoop();
    }
  });

  // Render initial frame immediately and begin continuous 60fps loop
  stepFrame(0.016);
  startLoop();

  HL.getDiagnostics = function () {
    var anchorX = _sCamAnchor.x;
    var anchorY = _sCamAnchor.y + 2.1;
    var anchorZ = _sCamAnchor.z;
    var camDist = Math.hypot(
      camPos[0] - anchorX,
      camPos[1] - anchorY,
      camPos[2] - anchorZ
    );
    return {
      isPreview: isPreview,
      trainS: +trainS.toFixed(2),
      simTime: +simTime.toFixed(2),
      biome: atmosphere.biomeName || '',
      cameraDistance: +camDist.toFixed(4),
      chunkPoolSize: renderer.chunkSlots.length,
      baseChunk: renderer.currentBaseChunk,
      soundEnabled: audio.enabled,
      audioContextState: audio.ctx ? audio.ctx.state : 'uninitialized'
    };
  };
})();
