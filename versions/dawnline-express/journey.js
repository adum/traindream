/* Dawnline Express - self-contained classic script, no external deps.
   A pseudo-3D railway renderer drawn on a 2D canvas.
   Camera follows the train from above and behind at a fixed distance. */
(function () {
  'use strict';

  var canvas = document.getElementById('scene');
  var ctx = canvas.getContext('2d');
  var params = new URLSearchParams(location.search);
  var PREVIEW = params.get('preview') === '1';

  // ---- sizing ----
  var W = 0, H = 0, DPR = 1;
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.max(1, Math.round(W * DPR));
    canvas.height = Math.max(1, Math.round(H * DPR));
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  // ---- deterministic pseudo-random helpers ----
  function hash(n) {
    var s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t) { return t * t * (3 - 2 * t); }
  // 1D value noise
  function noise(x) {
    var i = Math.floor(x), f = x - i;
    return lerp(hash(i), hash(i + 1), smooth(f));
  }
  function fbm(x) {
    return noise(x) * 0.5 + noise(x * 2.03) * 0.25 + noise(x * 4.01) * 0.125 + noise(x * 8.0) * 0.0625;
  }

  // ---- track geometry as function of distance s (world units) ----
  // Returns {x, y, heading} center of track at distance s.
  function trackAt(s) {
    // gentle meandering curve + hills
    var x = Math.sin(s * 0.0016) * 70 + Math.sin(s * 0.0007 + 1.3) * 130;
    var y = (fbm(s * 0.0018) - 0.5) * 60 + Math.sin(s * 0.0009) * 14; // terrain height along track
    return { x: x, y: y };
  }
  function trackHeading(s) {
    var a = trackAt(s - 2), b = trackAt(s + 2);
    return Math.atan2(b.x - a.x, 4);
  }
  // terrain height at an arbitrary world (wx along, lateral offset)
  function terrainHeight(along, lateral) {
    var base = (fbm(along * 0.0018) - 0.5) * 60 + Math.sin(along * 0.0009) * 14;
    var hills = (fbm((along + lateral * 3) * 0.004 + lateral * 0.02) - 0.5) * 90;
    var ridge = Math.abs(lateral) * 0.12 * (0.6 + 0.4 * fbm(along * 0.01));
    return base + hills + ridge;
  }

  // ---- biome selection for color variety ----
  function biome(s) {
    var b = fbm(s * 0.00035 + 10) + 0.0;
    return b; // 0..~1
  }

  // ---- camera / projection ----
  // World space: forward = +along (s), lateral = x offset, up = height.
  // Camera positioned behind train at fixed distance, elevated.
  var CAM_BACK = 52;   // distance behind train
  var CAM_UP = 34;     // height above track
  var FOV = 1.05;      // focal scaling base

  var state = {
    s: 0,          // train distance along track
    speed: 46,     // world units per second
    t: 0
  };

  // project a world point relative to camera into screen space
  // cam defined by position (cs along-ish), we work in track-relative frame.
  function makeCamera() {
    var trainS = state.s;
    var camS = trainS - CAM_BACK;
    var tp = trackAt(trainS);
    var cp = trackAt(camS);
    var heading = trackHeading(trainS);
    return {
      camS: camS,
      camX: cp.x,
      camY: cp.y + CAM_UP,
      CAM_UP: CAM_UP,
      heading: heading,
      lookY: tp.y + 4
    };
  }

  // Project a point given along-distance ps, lateral lx, height ly.
  // Returns {sx, sy, scale, depth} or null if behind.
  function project(cam, ps, lx, ly) {
    var p = trackAt(ps);
    var worldX = p.x + lx;
    var worldY = p.y + ly;
    // forward distance relative to camera along track
    var depth = ps - cam.camS;
    if (depth < 1) return null;
    // lateral relative to camera, rotate by heading
    var relX = worldX - cam.camX;
    var relY = worldY - cam.camY;
    // rotate horizontal by heading so track ahead stays centered
    var rx = relX * Math.cos(cam.heading) - 0 * Math.sin(cam.heading);
    var f = (FOV * Math.min(W, H)) / depth;
    var pitch = 16; // look slightly downward
    var sx = W * 0.5 + rx * f;
    var sy = H * 0.46 - (relY + pitch) * f;
    var scale = f;
    return { sx: sx, sy: sy, scale: scale, depth: depth };
  }

  // ---- sky gradient (dawn) ----
  function drawSky() {
    var cycle = (Math.sin(state.t * 0.03) + 1) * 0.5; // slow day shift
    var topR = lerp(14, 32, cycle), topG = lerp(18, 26, cycle), topB = lerp(48, 70, cycle);
    var g = ctx.createLinearGradient(0, 0, 0, H * 0.62);
    g.addColorStop(0, 'rgb(' + (topR | 0) + ',' + (topG | 0) + ',' + (topB | 0) + ')');
    g.addColorStop(0.55, 'rgb(' + (lerp(60, 90, cycle) | 0) + ',' + (lerp(50, 80, cycle) | 0) + ',' + (lerp(90, 120, cycle) | 0) + ')');
    g.addColorStop(1, 'rgb(' + (lerp(230, 255, cycle) | 0) + ',' + (lerp(150, 190, cycle) | 0) + ',' + (lerp(120, 150, cycle) | 0) + ')');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // sun glow
    var sunX = W * 0.5, sunY = H * 0.5;
    var rg = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, H * 0.5);
    rg.addColorStop(0, 'rgba(255,220,170,0.55)');
    rg.addColorStop(0.3, 'rgba(255,180,120,0.2)');
    rg.addColorStop(1, 'rgba(255,180,120,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);
    // sun disc
    ctx.fillStyle = 'rgba(255,238,205,0.9)';
    ctx.beginPath(); ctx.arc(sunX, sunY, Math.min(W,H)*0.05, 0, Math.PI*2); ctx.fill();
  }

  // distant parallax mountain ranges on the horizon
  function drawMountains(cam) {
    var horizon = H * 0.46 - (-cam.CAM_UP || 0);
    // approximate horizon y using projection of a far point at track level
    var farPr = project(cam, cam.camS + 600, 0, 0);
    var hy = farPr ? farPr.sy : H * 0.5;
    var layers = [
      { amp: 70, col: 'rgba(60,70,110,0.55)', step: 0.016, off: 0.0, par: 0.04 },
      { amp: 48, col: 'rgba(84,88,128,0.6)', step: 0.03, off: 5.0, par: 0.09 },
      { amp: 30, col: 'rgba(108,100,130,0.65)', step: 0.05, off: 11.0, par: 0.16 }
    ];
    for (var L = 0; L < layers.length; L++) {
      var ly = layers[L];
      var drift = cam.camS * ly.par;
      ctx.fillStyle = ly.col;
      ctx.beginPath();
      ctx.moveTo(0, hy + ly.amp);
      for (var x = 0; x <= W; x += 8) {
        var t = (x / W) * 6 + drift * 0.002 + ly.off;
        var y = hy - (fbm(t) * ly.amp) + ly.amp * 0.3;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, hy + ly.amp);
      ctx.closePath();
      ctx.fill();
    }
  }

  // ---- render the world ----
  function render() {
    drawSky();
    var cam = makeCamera();
    drawMountains(cam);

    // Draw terrain + track as a strip of segments from far to near.
    // Variable step: denser near the camera, coarser in the distance.
    var FAR = 600;
    var NEAR = 2;
    var segs = [];
    var d = NEAR;
    while (d <= FAR) {
      segs.push(cam.camS + d);
      d += 5 + d * 0.06; // grows with distance
    }
    segs.reverse(); // far -> near for painter's order

    // lateral bands so rolling terrain forms real silhouettes
    var BANDS = [-300, -165, -90, -45, -18, 18, 45, 90, 165, 300];
    for (var i = 0; i < segs.length - 1; i++) {
      var sA = segs[i], sB = segs[i + 1];
      for (var bi = 0; bi < BANDS.length - 1; bi++) {
        drawGroundQuad(cam, sA, sB, BANDS[bi], BANDS[bi + 1]);
      }
    }

    // Draw rail bed + rails + ties
    for (var j = 0; j < segs.length - 1; j++) {
      drawTrackSegment(cam, segs[j], segs[j + 1]);
    }

    // Scenery: deterministic objects placed along track
    drawScenery(cam, cam.camS + NEAR, cam.camS + FAR);

    // The train (near camera)
    drawTrain(cam);

    // subtle vignette
    var vg = ctx.createRadialGradient(W/2, H/2, Math.min(W,H)*0.3, W/2, H/2, Math.max(W,H)*0.7);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.35)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  function groundColor(s, shade) {
    var b = biome(s);
    var r, g, bl;
    if (b < 0.33) { r = 78; g = 120; bl = 70; }      // green plains
    else if (b < 0.55) { r = 120; g = 130; bl = 84; } // dry grass
    else if (b < 0.72) { r = 60; g = 100; bl = 120; } // near water/blue-green
    else { r = 110; g = 96; bl = 80; }                // rocky
    var m = shade;
    return 'rgb(' + ((r*m)|0) + ',' + ((g*m)|0) + ',' + ((bl*m)|0) + ')';
  }

  function drawGroundQuad(cam, sA, sB, lL, lR) {
    // quad spanning lateral [lL,lR] between sA and sB, following terrain height
    var combos = [[lL, sA], [lR, sA], [lR, sB], [lL, sB]];
    var pts = [];
    for (var k = 0; k < combos.length; k++) {
      var lx = combos[k][0], ps = combos[k][1];
      var h = terrainHeight(ps, lx) - trackAt(ps).y;
      var pr = project(cam, ps, lx, h);
      if (!pr) return;
      pts.push(pr);
    }
    // cheap off-screen cull
    var minX = pts[0].sx, maxX = pts[0].sx, minY = pts[0].sy, maxY = pts[0].sy;
    for (var q = 1; q < 4; q++) {
      if (pts[q].sx < minX) minX = pts[q].sx; if (pts[q].sx > maxX) maxX = pts[q].sx;
      if (pts[q].sy < minY) minY = pts[q].sy; if (pts[q].sy > maxY) maxY = pts[q].sy;
    }
    if (maxX < 0 || minX > W || maxY < 0 || minY > H) return;
    var depth = sA - cam.camS;
    var fog = Math.min(1, depth / 620);
    // slope-based shading: compare mid heights for a subtle gradient
    var hMid = terrainHeight(sA, (lL + lR) / 2) - trackAt(sA).y;
    var hNext = terrainHeight(sB, (lL + lR) / 2) - trackAt(sB).y;
    var slope = (hNext - hMid);
    var light = 1.0 + Math.max(-0.3, Math.min(0.3, slope * 0.06));
    var shade = lerp(1.05, 0.55, fog) * light;
    ctx.fillStyle = groundColor(sA + (lL + lR) * 0.5, shade);
    ctx.beginPath();
    ctx.moveTo(pts[0].sx, pts[0].sy);
    for (var p = 1; p < pts.length; p++) ctx.lineTo(pts[p].sx, pts[p].sy);
    ctx.closePath();
    ctx.fill();
  }

  function drawTrackSegment(cam, sA, sB) {
    var gauge = 5.2;
    function rail(off) {
      var a = project(cam, sA, off, 0.4);
      var b = project(cam, sB, off, 0.4);
      if (!a || !b) return;
      var depth = sA - cam.camS;
      var w = Math.max(0.6, 1.6 * a.scale * 0.6);
      ctx.strokeStyle = 'rgba(40,44,54,' + (lerp(0.95, 0.2, Math.min(1, depth/620))) + ')';
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
      // highlight
      ctx.strokeStyle = 'rgba(180,190,205,' + (lerp(0.6, 0.05, Math.min(1, depth/620))) + ')';
      ctx.lineWidth = Math.max(0.4, w * 0.4);
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }
    // ballast bed
    var bl = project(cam, sA, -gauge*1.4, 0.0);
    var br = project(cam, sA, gauge*1.4, 0.0);
    var fl = project(cam, sB, -gauge*1.4, 0.0);
    var fr = project(cam, sB, gauge*1.4, 0.0);
    if (bl && br && fl && fr) {
      var depth = sA - cam.camS;
      var fog = Math.min(1, depth/620);
      ctx.fillStyle = 'rgb(' + (lerp(96,60,fog)|0) + ',' + (lerp(88,56,fog)|0) + ',' + (lerp(80,52,fog)|0) + ')';
      ctx.beginPath();
      ctx.moveTo(bl.sx, bl.sy); ctx.lineTo(br.sx, br.sy);
      ctx.lineTo(fr.sx, fr.sy); ctx.lineTo(fl.sx, fl.sy);
      ctx.closePath(); ctx.fill();
    }
    // ties (sleepers) at integer positions
    var ta = Math.ceil(sA / 4) * 4;
    for (var ts = ta; ts < sB; ts += 4) {
      var l = project(cam, ts, -gauge*1.1, 0.2);
      var r = project(cam, ts, gauge*1.1, 0.2);
      if (!l || !r) continue;
      var dp = ts - cam.camS;
      ctx.strokeStyle = 'rgba(60,46,36,' + lerp(0.9,0.15,Math.min(1,dp/620)) + ')';
      ctx.lineWidth = Math.max(0.6, 1.4 * l.scale * 0.5);
      ctx.beginPath(); ctx.moveTo(l.sx, l.sy); ctx.lineTo(r.sx, r.sy); ctx.stroke();
    }
    rail(-gauge*0.5);
    rail(gauge*0.5);
  }

  function drawScenery(cam, sStart, sEnd) {
    // place objects on a grid of candidate positions
    var items = [];
    var startI = Math.floor(sStart / 18);
    var endI = Math.ceil(sEnd / 18);
    for (var i = startI; i <= endI; i++) {
      var r = hash(i * 1.7);
      if (r < 0.62) continue;
      var ps = i * 18 + hash(i * 3.1) * 10;
      var side = hash(i * 5.3) > 0.5 ? 1 : -1;
      var lateral = side * (16 + hash(i * 7.7) * 180);
      var kind = hash(i * 9.1);
      var h = terrainHeight(ps, lateral) - trackAt(ps).y;
      var pr = project(cam, ps, lateral, h);
      if (!pr) continue;
      items.push({ pr: pr, kind: kind, seed: i, ps: ps });
    }
    items.sort(function (a, b) { return b.pr.depth - a.pr.depth; });
    for (var k = 0; k < items.length; k++) {
      var it = items[k];
      var b = biome(it.ps);
      if (it.kind < 0.6) drawTree(it.pr, it.seed, b);
      else if (it.kind < 0.8) drawRock(it.pr, it.seed);
      else drawPole(it.pr, it.seed);
    }
  }

  function fogAlpha(depth) { return lerp(1, 0.08, Math.min(1, depth / 620)); }

  function drawTree(pr, seed, b) {
    var sc = pr.scale;
    var h = (10 + hash(seed) * 10) * sc;
    if (h < 0.5) return;
    var w = h * 0.5;
    var a = fogAlpha(pr.depth);
    // trunk
    ctx.fillStyle = 'rgba(70,50,36,' + a + ')';
    ctx.fillRect(pr.sx - w*0.08, pr.sy - h*0.3, w*0.16, h*0.3);
    // foliage
    var green = b < 0.55 ? '34,100,46' : '70,96,54';
    ctx.fillStyle = 'rgba(' + green + ',' + a + ')';
    ctx.beginPath();
    ctx.moveTo(pr.sx, pr.sy - h);
    ctx.lineTo(pr.sx - w*0.5, pr.sy - h*0.25);
    ctx.lineTo(pr.sx + w*0.5, pr.sy - h*0.25);
    ctx.closePath();
    ctx.fill();
  }

  function drawRock(pr, seed) {
    var sc = pr.scale;
    var r = (6 + hash(seed) * 8) * sc;
    if (r < 0.5) return;
    var a = fogAlpha(pr.depth);
    ctx.fillStyle = 'rgba(110,108,104,' + a + ')';
    ctx.beginPath();
    ctx.ellipse(pr.sx, pr.sy - r*0.4, r*0.8, r*0.5, 0, 0, Math.PI*2);
    ctx.fill();
  }

  function drawPole(pr, seed) {
    var sc = pr.scale;
    var h = 18 * sc;
    if (h < 0.5) return;
    var a = fogAlpha(pr.depth);
    ctx.strokeStyle = 'rgba(60,60,70,' + a + ')';
    ctx.lineWidth = Math.max(0.5, 1.2 * sc);
    ctx.beginPath();
    ctx.moveTo(pr.sx, pr.sy);
    ctx.lineTo(pr.sx, pr.sy - h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pr.sx - h*0.2, pr.sy - h*0.85);
    ctx.lineTo(pr.sx + h*0.2, pr.sy - h*0.85);
    ctx.stroke();
  }

  function drawTrain(cam) {
    // Train occupies from state.s back toward camera a few cars.
    var cars = [
      { len: 14, type: 'loco' },
      { len: 12, type: 'car' },
      { len: 12, type: 'car' },
      { len: 12, type: 'car' }
    ];
    var frontS = state.s;
    var cursor = frontS;
    var drawList = [];
    for (var c = 0; c < cars.length; c++) {
      var back = cursor - cars[c].len;
      drawList.push({ frontS: cursor, backS: back, type: cars[c].type, idx: c });
      cursor = back - 1.5;
    }
    // draw from back to front
    for (var i = drawList.length - 1; i >= 0; i--) {
      drawCar(cam, drawList[i]);
    }
  }

  function drawCar(cam, car) {
    var midS = (car.frontS + car.backS) / 2;
    var bodyH = 8;
    var halfW = 3.0;
    var floor = 1.2;
    // 8 corners of a box along the track
    function corner(ps, lx, ly) { return project(cam, ps, lx, ly); }
    var fS = car.frontS, bS = car.backS;
    var p = {
      fbl: corner(fS, -halfW, floor), fbr: corner(fS, halfW, floor),
      ftl: corner(fS, -halfW, floor + bodyH), ftr: corner(fS, halfW, floor + bodyH),
      bbl: corner(bS, -halfW, floor), bbr: corner(bS, halfW, floor),
      btl: corner(bS, -halfW, floor + bodyH), btr: corner(bS, halfW, floor + bodyH)
    };
    for (var key in p) if (!p[key]) return;

    var isLoco = car.type === 'loco';
    var baseCol = isLoco ? [36, 44, 72] : [52, 60, 84];
    function col(rgb, m, a) { return 'rgba(' + ((rgb[0]*m)|0) + ',' + ((rgb[1]*m)|0) + ',' + ((rgb[2]*m)|0) + ',' + (a==null?1:a) + ')'; }
    function face(a, b, c, d, style) {
      ctx.fillStyle = style;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy);
      ctx.lineTo(c.sx, c.sy); ctx.lineTo(d.sx, d.sy);
      ctx.closePath(); ctx.fill();
    }
    // left side (lit), right side (shade), top, back face
    face(p.btl, p.ftl, p.fbl, p.bbl, col(baseCol, 1.15)); // left side
    face(p.ftr, p.btr, p.bbr, p.fbr, col(baseCol, 0.7));   // right side
    face(p.btl, p.btr, p.ftr, p.ftl, col(baseCol, 1.35));  // roof
    face(p.ftl, p.ftr, p.fbr, p.fbl, col(baseCol, 0.9));   // front face

    // windows strip on left side
    var winCount = isLoco ? 1 : 4;
    for (var wi = 0; wi < winCount; wi++) {
      var t0 = (wi + 0.2) / winCount, t1 = (wi + 0.8) / winCount;
      var sTop0 = lerpPt(p.btl, p.ftl, t0), sTop1 = lerpPt(p.btl, p.ftl, t1);
      var sBot0 = lerpPt(p.bbl, p.fbl, t0), sBot1 = lerpPt(p.bbl, p.fbl, t1);
      var wTop0 = lerpPt(sBot0, sTop0, 0.45), wTop1 = lerpPt(sBot1, sTop1, 0.45);
      var wBot0 = lerpPt(sBot0, sTop0, 0.8), wBot1 = lerpPt(sBot1, sTop1, 0.8);
      ctx.fillStyle = 'rgba(255,224,150,0.85)';
      ctx.beginPath();
      ctx.moveTo(wTop0.sx, wTop0.sy); ctx.lineTo(wTop1.sx, wTop1.sy);
      ctx.lineTo(wBot1.sx, wBot1.sy); ctx.lineTo(wBot0.sx, wBot0.sy);
      ctx.closePath(); ctx.fill();
    }
    // headlight glow on loco front
    if (isLoco) {
      var cx = (p.fbl.sx + p.fbr.sx) / 2;
      var cy = (p.fbl.sy + p.ftl.sy) * 0.5 + (p.fbl.sy - p.ftl.sy) * 0.15;
      var rad = Math.abs(p.fbr.sx - p.fbl.sx) * 0.16 + 4;
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, 'rgba(255,248,220,0.95)');
      g.addColorStop(0.5, 'rgba(255,240,200,0.45)');
      g.addColorStop(1, 'rgba(255,240,200,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI*2); ctx.fill();
    }
  }
  function lerpPt(a, b, t) { return { sx: lerp(a.sx, b.sx, t), sy: lerp(a.sy, b.sy, t) }; }

  // ---- sound ----
  var audio = { ctx: null, on: false, nodes: null };
  function buildAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio.ctx = new AC();
    var master = audio.ctx.createGain();
    master.gain.value = 0.0;
    master.connect(audio.ctx.destination);
    // rumble: filtered noise
    var bufSize = audio.ctx.sampleRate * 2;
    var buffer = audio.ctx.createBuffer(1, bufSize, audio.ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
    var noiseSrc = audio.ctx.createBufferSource();
    noiseSrc.buffer = buffer; noiseSrc.loop = true;
    var lp = audio.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 220;
    var rumbleGain = audio.ctx.createGain(); rumbleGain.gain.value = 0.5;
    noiseSrc.connect(lp); lp.connect(rumbleGain); rumbleGain.connect(master);
    noiseSrc.start();
    // low hum oscillator
    var osc = audio.ctx.createOscillator();
    osc.type = 'sawtooth'; osc.frequency.value = 55;
    var oscGain = audio.ctx.createGain(); oscGain.gain.value = 0.04;
    osc.connect(oscGain); oscGain.connect(master);
    osc.start();
    audio.nodes = { master: master };
  }
  function setSound(on) {
    audio.on = on;
    if (on && !audio.ctx) buildAudio();
    if (audio.ctx) {
      if (audio.ctx.state === 'suspended') audio.ctx.resume();
      if (audio.nodes) {
        var now = audio.ctx.currentTime;
        audio.nodes.master.gain.cancelScheduledValues(now);
        audio.nodes.master.gain.setTargetAtTime(on ? 0.35 : 0.0, now, 0.1);
      }
    }
    var btn = document.getElementById('sound');
    var label = document.getElementById('soundLabel');
    var icon = document.getElementById('soundIcon');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
    btn.title = on ? 'Sound on' : 'Sound off';
    label.textContent = on ? 'Sound on' : 'Sound off';
    icon.innerHTML = on ? '&#128266;' : '&#128263;';
  }
  var soundBtn = document.getElementById('sound');
  soundBtn.addEventListener('click', function () { setSound(!audio.on); });
  setSound(false); // start silent

  if (PREVIEW) {
    // hide controls in preview mode
    var uiEls = document.querySelectorAll('[data-gallery-ui]');
    for (var u = 0; u < uiEls.length; u++) uiEls[u].style.display = 'none';
  }

  // ---- main loop ----
  var last = performance.now();
  var running = true;
  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    state.t += dt;
    state.s += state.speed * dt;
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // suspend expensive work when hidden
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      running = false;
      if (audio.ctx && audio.ctx.state === 'running') audio.ctx.suspend();
    } else {
      if (!running) {
        running = true;
        last = performance.now();
        requestAnimationFrame(frame);
      }
      if (audio.on && audio.ctx) audio.ctx.resume();
    }
  });
})();
