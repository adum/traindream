/* The Lithograph Limited — the journey: boot, the rail-mounted camera, the long day that
   blends from plate to plate, world streaming, the frame loop and its housekeeping. */
(function (LL) {
  'use strict';
  const { m4, clamp, lerp, smooth } = LL;
  const T = LL.track, G = LL.gfx, F = G.F, BI = LL.biomes, defs = BI.defs;
  const terrain = LL.terrain, chunks = LL.chunks, train = LL.train, fx = LL.fx;

  const qs = new URLSearchParams(location.search);
  const PREVIEW = qs.has('preview') && qs.get('preview') !== '0';
  const SEED = (parseInt(qs.get('seed'), 10) || 1894) | 0;
  const root = document.documentElement;
  root.classList.add(PREVIEW ? 'is-preview' : 'is-full');

  const canvas = document.getElementById('view');
  const veil = document.getElementById('veil');
  const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ui = LL.ui = LL.ui || {};

  // ---------------------------------------------------------------- canvas size
  let cssW = 2, cssH = 2, pxW = 2, pxH = 2, pixelRatio = 1, resScale = 1, needResize = true;
  function resize() {
    needResize = false;
    cssW = Math.max(2, canvas.clientWidth || window.innerWidth || 2);
    cssH = Math.max(2, canvas.clientHeight || window.innerHeight || 2);
    let k = Math.min(window.devicePixelRatio || 1, PREVIEW ? 1.5 : 2) * resScale;
    const budget = PREVIEW ? 0.62e6 : 3.7e6;
    const px = cssW * cssH * k * k;
    if (px > budget) k *= Math.sqrt(budget / px);
    pxW = Math.max(2, Math.round(cssW * k));
    pxH = Math.max(2, Math.round(cssH * k));
    if (canvas.width !== pxW || canvas.height !== pxH) { canvas.width = pxW; canvas.height = pxH; }
    pixelRatio = pxW / cssW;
  }
  window.addEventListener('resize', () => { needResize = true; });
  if (window.ResizeObserver) new ResizeObserver(() => { needResize = true; }).observe(canvas);

  // ---------------------------------------------------------------- start-up
  const boot = [performance.now()];
  const lap = () => boot.push(performance.now());
  const gl = G.init(canvas, { preview: PREVIEW, shadowSize: PREVIEW ? 1024 : 2048 });
  if (!gl) {
    root.classList.add('no-gl');
    if (veil) veil.classList.add('is-error');
    return;
  }
  lap(); T.init(SEED);
  lap(); terrain.init();
  lap(); chunks.init();
  lap(); train.init();
  lap(); fx.init({ preview: PREVIEW });
  lap();

  // ---------------------------------------------------------------- journey state
  const SPEED = { shires: 30, pass: 26, coast: 31, plain: 35, mesa: 31, city: 27, night: 30, lakes: 28 };
  const CAM = { back: 83, h: 16.5, side: 6, ahead: 12, lift: 2.5, fov: 50 };
  const START = 200;
  let s = START, speed = 30, time = 0;
  let warm = false, lost = false;
  const env = BI.newEnv();
  const bm = { a: 0, b: 0, w: 0 };
  let envA = 0, envB = 0, envW = 0;
  let wxKind = 0, wxAmt = 0, night = 0, sway = 0.1;
  let camX = 0, camY = 0, camZ = 0, tarX = 0, tarY = 0, tarZ = 1;
  let ox = 0, oz = 0, far = 640, fwdX = 0, fwdZ = 1, tanX = 1, tanY = 1;
  let windX = 0, windZ = 0, puffAcc = 0, puffN = 0, whistleT = 0;
  const BEAT = [1, 0.3, 0.62, 0.18];
  let plateN = 0;
  const WIND = 4.2;      // crosswind, m/s

  const view = m4.create(), proj = m4.create(), vp = m4.create();
  const lightV = m4.create(), lightP = m4.create(), lightVP = m4.create();
  const planes = new Float32Array(24), lplanes = new Float32Array(24);
  const ca = {}, ta = {}, la = {};
  const fr = G.frame;

  // ---------------------------------------------------------------- the day: blended light and sky
  const EW = 360;      // half width of the light change between two plates, metres
  function envMix(sRef) {
    const g = T.segAt(sRef), n = defs.length;
    if (g.n > 1 && sRef < g.s0 + EW) { envA = (g.bi + n - 1) % n; envB = g.bi; envW = smooth(-EW, EW, sRef - g.s0); }
    else if (sRef > g.s1 - EW) { envA = g.bi; envB = (g.bi + 1) % n; envW = smooth(-EW, EW, sRef - g.s1); }
    else { envA = envB = g.bi; envW = 0; }
    BI.blendEnv(envA, envB, envW, env);
    const A = defs[envA], B = defs[envB];
    if (A.wx === B.wx) { wxKind = A.wx; wxAmt = lerp(A.wxAmt, B.wxAmt, envW); }
    else if (envW < 0.5) { wxKind = A.wx; wxAmt = A.wxAmt * (1 - envW * 2); }
    else { wxKind = B.wx; wxAmt = B.wxAmt * (envW * 2 - 1); }
    night = env.lit[2];
    sway = lerp(A.sway, B.sway, envW);
    far = env.fog[1];
  }

  const put3 = (o, c, w) => { fr[o] = c[0]; fr[o + 1] = c[1]; fr[o + 2] = c[2]; fr[o + 3] = w; };

  function fillFrame() {
    const A = defs[envA].env, B = defs[envB].env;
    const turn = smooth(0, 0.5, Math.abs(envW * 2 - 1));     // dips to 0 half-way through a change
    // the sun becomes the moon (and back) by shrinking away and reappearing
    let moon = A.cloud[2], sunSize = env.sun[0];
    if (A.cloud[2] !== B.cloud[2]) { moon = envW < 0.5 ? A.cloud[2] : B.cloud[2]; sunSize *= turn; }
    // far ranges of a different character sink into the haze and rise again
    let ridgeT = A.ridge[3], ridgeH = env.ridge[0];
    if (A.ridge[3] !== B.ridge[3]) { ridgeT = envW < 0.5 ? A.ridge[3] : B.ridge[3]; ridgeH *= turn; }
    const sd = env.sunDir;
    const low = 1 - smooth(0.12, 0.62, sd[1]);

    fr.set(vp, F.VP);
    put3(F.CAM, [camX - ox, camY, camZ - oz], time);
    put3(F.SUN, sd, env.lit[1]);
    put3(F.LIGHT, env.light, env.lit[0]);
    put3(F.SHADE, env.shade, env.cloud[1]);
    put3(F.FOG, env.skyHor, far);
    fr[F.FOG2] = env.fog[0]; fr[F.FOG2 + 1] = 0.62 * low * (1 - 0.6 * moon); fr[F.FOG2 + 2] = env.fog[2]; fr[F.FOG2 + 3] = env.fog[3];
    put3(F.SKYTOP, env.skyTop, 0);
    put3(F.SKYMID, env.skyMid, 0);
    put3(F.SKYHOR, env.skyHor, 0);
    put3(F.SUNCOL, env.sunCol, sunSize);
    fr[F.SKY2] = env.sun[1]; fr[F.SKY2 + 1] = env.sun[2]; fr[F.SKY2 + 2] = env.sun[3]; fr[F.SKY2 + 3] = env.cloud[0];
    put3(F.CLOUDLIT, env.cloudLit, moon);
    put3(F.CLOUDSHADE, env.cloudShade, env.cloud[3]);
    fr[F.WIND] = windX; fr[F.WIND + 1] = windZ; fr[F.WIND + 2] = time; fr[F.WIND + 3] = sway * (1 + 0.45 * Math.sin(time * 0.31));
    fr[F.OFF] = ((ox % 5120) + 5120) % 5120; fr[F.OFF + 1] = ((oz % 5120) + 5120) % 5120; fr[F.OFF + 2] = pxW; fr[F.OFF + 3] = pxH;
    put3(F.GLOW, env.glow, night);
    put3(F.HEADPOS, [train.head[0] - ox, train.head[1], train.head[2] - oz], 150);
    put3(F.HEADDIR, train.headDir, 0.955);
    put3(F.RIDGENEAR, env.ridgeNear, ridgeH);
    put3(F.RIDGEFAR, env.ridgeFar, env.ridge[1]);
    fr[F.RIDGE2] = env.ridge[2]; fr[F.RIDGE2 + 1] = ridgeT; fr[F.RIDGE2 + 2] = s * 6e-6; fr[F.RIDGE2 + 3] = 0;
    fr[F.MISC] = 0.075; fr[F.MISC + 1] = 0.42; fr[F.MISC + 2] = shadowBias; fr[F.MISC + 3] = pixelRatio;
    put3(F.CAMR, [view[0], view[4], view[8]], tanX);
    put3(F.CAMU, [view[1], view[5], view[9]], tanY);
    put3(F.CAMF, [-view[2], -view[6], -view[10]], 0);
    for (let i = 0; i < 3; i++) {
      const g = train.glow[i];
      put3(F.TR0 + i * 4, [g[0] - ox, g[1], g[2] - oz], 0);
    }
    put3(F.PATCOL, env.patCol, env.pat[0]);
    fr[F.PAT2] = env.pat[1]; fr[F.PAT2 + 1] = baseY; fr[F.PAT2 + 2] = 0; fr[F.PAT2 + 3] = 0;
  }

  // ---------------------------------------------------------------- camera: rides the rails behind the train
  let baseY = 0;
  function updateCamera() {
    T.pos(s - CAM.back, ca);
    const rx = Math.cos(ca.th), rz = -Math.sin(ca.th);
    camX = ca.x + rx * CAM.side; camY = ca.y + CAM.h; camZ = ca.z + rz * CAM.side;
    T.pos(s + CAM.ahead, ta);
    tarX = ta.x; tarY = ta.y + CAM.lift; tarZ = ta.z;
    baseY = ta.y - 1.2;
    ox = Math.round(camX / 1024) * 1024; oz = Math.round(camZ / 1024) * 1024;
    const aspect = pxW / pxH;
    const half = (CAM.fov * Math.PI) / 360;
    // tall windows keep the horizontal field, wide ones keep the vertical: the train and the line ahead stay in frame
    let vfov = aspect < 1 ? 2 * Math.atan(Math.tan(half) / aspect) : half * 2;
    vfov = Math.min(vfov, 1.95);
    tanY = Math.tan(vfov / 2); tanX = tanY * aspect;
    m4.perspective(proj, vfov, aspect, 0.8, 1600);
    m4.lookAt(view, camX - ox, camY, camZ - oz, tarX - ox, tarY, tarZ - oz, 0, 1, 0);
    m4.mul(vp, proj, view);
    LL.frustumPlanes(vp, planes);
    const l = 1 / Math.hypot(tarX - camX, tarZ - camZ);
    fwdX = (tarX - camX) * l; fwdZ = (tarZ - camZ) * l;
  }

  // ---------------------------------------------------------------- shadow map: an ortho box fitted to the ground near the train
  let shadowBias = 0.001;
  function updateShadow() {
    const sd = env.sunDir, S = G.shadowSize;
    let lx0 = sd[2], lx2 = -sd[0];
    const ll = Math.hypot(lx0, lx2) || 1;
    lx0 /= ll; lx2 /= ll;
    // ly = sd × lx
    const ly0 = sd[1] * lx2, ly1 = sd[2] * lx0 - sd[0] * lx2, ly2 = -sd[1] * lx0;
    const sinE = Math.max(sd[1], 0.07), cosE = Math.sqrt(Math.max(0, 1 - sd[1] * sd[1]));
    const Rg = PREVIEW ? 105 : 135, H = 30;
    T.pos(s - 24, la);
    const y0 = -Rg * sinE - 12 * cosE - 5, y1 = Rg * sinE + H * cosE + 5;
    const Dt = Math.min(Rg * cosE + (H * cosE * cosE) / sinE + 14, 470), Da = Rg * cosE + 50 * sinE + 14;
    // snap the box to whole texels in light space so shadow edges do not crawl
    const tx = (2 * Rg) / S, ty = (y1 - y0) / S;
    let cx = la.x * lx0 + la.z * lx2, cy = la.x * ly0 + la.y * ly1 + la.z * ly2;
    cx = Math.round(cx / tx) * tx; cy = Math.round(cy / ty) * ty;
    const cz = la.x * sd[0] + la.y * sd[1] + la.z * sd[2];
    const oxl = ox * lx0 + oz * lx2, oyl = ox * ly0 + oz * ly2, ozl = ox * sd[0] + oz * sd[2];
    const v = lightV;
    v[0] = lx0; v[4] = 0; v[8] = lx2; v[12] = -(cx - oxl);
    v[1] = ly0; v[5] = ly1; v[9] = ly2; v[13] = -(cy - oyl);
    v[2] = sd[0]; v[6] = sd[1]; v[10] = sd[2]; v[14] = -(cz - ozl);
    v[3] = 0; v[7] = 0; v[11] = 0; v[15] = 1;
    m4.ortho(lightP, -Rg, Rg, y0, y1, -Dt, Da);
    m4.mul(lightVP, lightP, lightV);
    LL.frustumPlanes(lightVP, lplanes);
    // texture-space matrix for sampling
    const o = F.SHADOW;
    for (let c = 0; c < 4; c++) {
      const w = lightVP[c * 4 + 3];
      fr[o + c * 4] = lightVP[c * 4] * 0.5 + w * 0.5;
      fr[o + c * 4 + 1] = lightVP[c * 4 + 1] * 0.5 + w * 0.5;
      fr[o + c * 4 + 2] = lightVP[c * 4 + 2] * 0.5 + w * 0.5;
      fr[o + c * 4 + 3] = w;
    }
    shadowBias = 0.16 / (Dt + Da);
  }

  // ---------------------------------------------------------------- streaming the world in and out
  function stream(maxMs, maxN, nChunks) {
    T.ensure(s + far + 500);
    const half = Math.min(Math.atan(tanX) + 0.2, 1.5);
    terrain.update(camX, camZ, fwdX, fwdZ, far, Math.cos(half), maxMs, maxN);
    chunks.update(s - CAM.back - 100, s + far + 140, nChunks);
  }

  // ---------------------------------------------------------------- one step of the journey
  function tick(dt) {
    T.biomeAt(s, bm);
    const vt = lerp(SPEED[defs[bm.a].key], SPEED[defs[bm.b].key], bm.w);
    speed += (vt - speed) * (1 - Math.exp(-dt * 0.35));
    const ds = speed * dt;
    s += ds; time += dt;
    T.ensure(s + 400);
    train.place(s);
    envMix(s + 40);
    updateCamera();
    updateShadow();

    windX = (windX + dt * 5.2) % 5120; windZ = (windZ + dt * 1.6) % 5120;

    // smoke: a puff every few metres, steam from the cylinders now and then, a plume when the whistle blows
    puffAcc += ds;
    while (puffAcc > 1.75) {
      puffAcc -= 1.75;
      const j = Math.random;
      // the exhaust beats: one big ball of smoke, then smaller ones tucked in behind it
      const beat = BEAT[puffN++ & 3];
      fx.emit(train.stack[0], train.stack[1], train.stack[2],
        train.fwd[0] * speed * 0.42 + (j() - 0.5) * 1.6, 5.6 + beat * 2.6 + j() * 1.6, train.fwd[2] * speed * 0.42 + (j() - 0.5) * 1.6,
        0.7 + beat * 0.8 + j() * 0.35, 1.85 + beat * 0.6 + j() * 0.45, 0);
    }
    if (whistleT > 0) {
      whistleT -= dt;
      const j = Math.random;
      fx.emit(train.whistle[0], train.whistle[1], train.whistle[2],
        train.fwd[0] * speed * 0.6 + (j() - 0.5) * 2, 10 + j() * 4, train.fwd[2] * speed * 0.6 + (j() - 0.5) * 2, 0.5 + j() * 0.45, 0.7 + j() * 0.5, 1);
    }
    fx.update(dt, -train.fwd[2] * WIND + train.fwd[0] * 0.8, train.fwd[0] * WIND + train.fwd[2] * 0.8);

    // events along the line
    const fs = T.feats;
    for (let i = 0; i < fs.length; i++) {
      const f = fs[i];
      if (f.done) continue;
      const lead = f.type === 'station' ? 230 : 140;
      if (s > f.s0 - lead) {
        f.done = true;
        if (s < f.s0) { whistleT = f.type === 'station' ? 1.5 : 0.7; if (ui.onWhistle) ui.onWhistle(f.type === 'station' ? 2 : 1); }
      }
    }
    const g = T.segAt(s + 30);
    if (g.n !== plateN) { plateN = g.n; if (ui.onPlate) ui.onPlate(g.n, defs[g.bi]); }
    T.trim(s - 760);
  }

  // ---------------------------------------------------------------- drawing
  function render() {
    G.stats.draws = 0; G.stats.tris = 0;
    fillFrame();
    G.uploadFrame();
    fx.upload(ox, oz, night);

    // shadow pass: the train, scenery near it, trackside structures, smoke
    const S = G.shadowSize, P = G.prog;
    gl.bindFramebuffer(gl.FRAMEBUFFER, G.shadowFbo);
    gl.viewport(0, 0, S, S);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.6, 3);
    gl.useProgram(P.shadow.p);
    gl.uniformMatrix4fv(P.shadow.u.uLightVP, false, lightVP);
    train.draw(P.shadow, ox, oz);
    terrain.drawProps(P.shadow, lplanes, ox, oz);
    chunks.drawProps(P.shadow, lplanes, ox, oz, false);
    fx.drawDyn(P.shadow, lplanes, ox, oz, time);
    fx.drawPuffShadows(lightVP);
    gl.disable(gl.POLYGON_OFFSET_FILL);

    // colour pass, straight to the back buffer
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, pxW, pxH);
    gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
    gl.useProgram(P.prop.p);
    train.draw(P.prop, ox, oz);
    chunks.drawProps(P.prop, planes, ox, oz, true);
    terrain.drawProps(P.prop, planes, ox, oz);
    fx.drawDyn(P.prop, planes, ox, oz, time);
    fx.drawPuffs();
    chunks.drawBed(planes, ox, oz);
    terrain.drawTerrain(planes, ox, oz);
    terrain.drawWater(planes, ox, oz);
    gl.useProgram(P.sky.p);
    gl.bindVertexArray(G.skyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    fx.drawMotes(wxKind, wxAmt);
    gl.bindVertexArray(null);
  }

  // ---------------------------------------------------------------- the governor: trade resolution for frame rate
  // Slow frames lower the resolution, step by step, down to half. Some browsers pace a page themselves
  // (a power-saving 30 Hz, a framed page nobody has touched yet): there fewer pixels buy nothing, so once
  // the bottom is reached without any gain the governor climbs back up for as long as that costs nothing.
  const GW = 90;
  const gov = { hist: new Float32Array(GW), n: 0, good: 0, ups: 0, p50: 0, ref: 0, mode: 0 };      // mode 0 watching, 1 climbing back, 2 settled
  function govern(dtRaw) {
    if (!warm || dtRaw > 0.25 || gov.mode === 2) return;
    gov.hist[gov.n++] = dtRaw;
    if (gov.n < GW) return;
    gov.n = 0;
    const sorted = Array.from(gov.hist).sort((a, b) => a - b);
    const p50 = sorted[GW >> 1], p85 = sorted[Math.floor(GW * 0.85)];
    gov.p50 = p50;
    if (gov.mode === 1) {
      if (p50 > gov.ref * 1.12) { resScale = Math.max(0.5, resScale * 0.75); needResize = true; gov.mode = 2; }
      else if (resScale >= 1) gov.mode = 2;
      else { resScale = Math.min(1, resScale / 0.75); needResize = true; }
      return;
    }
    if (p50 > 0.0195) {
      if (resScale > 0.5) { if (!gov.ref) gov.ref = p50; resScale = Math.max(0.5, resScale * 0.82); needResize = true; }
      else if (gov.ref && p50 > gov.ref * 0.9) { gov.mode = 1; gov.ref = p50; }
      gov.good = 0;
    } else if (p50 < 0.0172 && p85 < 0.0205) {
      gov.ref = 0;
      if (++gov.good >= 10 && resScale < 1 && gov.ups < 3) { resScale = Math.min(1, resScale / 0.88); needResize = true; gov.good = 0; gov.ups++; }
    }
  }

  // ---------------------------------------------------------------- frame loop
  let rafId = 0, running = false, lastT = 0, inView = true, fpsEma = 60, frames = 0;
  function frame(now) {
    rafId = requestAnimationFrame(frame);
    if (PREVIEW && lastT && now - lastT < 9.5) return;       // gallery tiles skip frames on fast displays (120 Hz draws at 60)
    let dt = lastT ? (now - lastT) / 1000 : 1 / 60;
    lastT = now;
    if (needResize) resize();
    govern(dt);
    if (dt > 0 && dt < 0.5) fpsEma += (1 / dt - fpsEma) * 0.05;
    dt = Math.min(dt, 0.05);
    let ready;
    try { ready = G.programsReady(); } catch (e) { fail(); return; }
    if (!warm) {
      // lay out the first view (while the shaders are still being built) before the curtain lifts
      tick(0);
      stream(34, 64, 40);
      if (ready && terrain.stats.queued === 0) { warm = true; lap(); reveal(); }
    } else {
      tick(dt);
      stream(2.6, 3, 1);
    }
    if (!ready) return;
    render();
    frames++;
    if (veil && veilA > 0 && warm && ++veilHold > 8) liftVeil(dt);      // the first few frames stay covered
    if (ui.onFrame) ui.onFrame(dt);
  }
  // the paper curtain lifts a little each frame (a CSS transition starting over the canvas can cost a frame)
  let veilA = 1, veilHold = 0;
  function reveal() { root.classList.add('is-running'); }
  function liftVeil(dt) {
    veilA = calm ? 0 : Math.max(0, veilA - dt / 0.9);
    veil.style.opacity = veilA.toFixed(3);
    if (veilA === 0) veil.style.display = 'none';
  }
  function fail() {
    root.classList.add('no-gl');
    if (veil) { veil.style.opacity = ''; veil.style.display = ''; veil.classList.add('is-error'); }
    lost = true; setRunning();
  }
  function setRunning() {
    const should = !document.hidden && inView && !lost;
    if (should && !running) { running = true; lastT = 0; rafId = requestAnimationFrame(frame); if (ui.onRun) ui.onRun(true); }
    else if (!should && running) { running = false; cancelAnimationFrame(rafId); if (ui.onRun) ui.onRun(false); }
  }
  document.addEventListener('visibilitychange', setRunning);
  if (window.IntersectionObserver) {
    new IntersectionObserver((es) => { inView = es[es.length - 1].isIntersecting; setRunning(); }).observe(canvas);
  }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; setRunning(); });
  canvas.addEventListener('webglcontextrestored', () => { location.reload(); });

  // ---------------------------------------------------------------- shared state for the overlay and sound
  LL.journey = {
    PREVIEW, SEED,
    get s() { return s; }, get speed() { return speed; }, get odo() { return s - START; }, get time() { return time; },
    get night() { return night; }, get envA() { return envA; }, get envB() { return envB; }, get envW() { return envW; },
    get running() { return running; }, get warm() { return warm; },
  };

  // small hooks for checking the build by hand: __ll.stats(), __ll.step(120), __ll.jump(5000)
  window.__ll = {
    stats() {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      return {
        fps: Math.round(fpsEma * 10) / 10, frames, s: Math.round(s), speed: Math.round(speed * 10) / 10, plate: plateN,
        tiles: terrain.stats.tiles, built: terrain.stats.built, queued: terrain.stats.queued, chunks: chunks.chunks.size,
        puffs: fx.count, draws: G.stats.draws, tris: Math.round(G.stats.tris), size: [pxW, pxH], scale: resScale, p50: gov.p50,
        running, warm, preview: PREVIEW, trackWindow: [T.tail * T.DS, T.head * T.DS],
        bootMs: boot.slice(1).map((t, i) => Math.round(t - boot[i])),      // gfx, track, terrain, chunks, train, fx, first view
        renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      };
    },
    // advance n frames of dt seconds without waiting for the display, then draw once
    step(n, dt) {
      G.programsReady(true);
      if (needResize) resize();
      n = n || 1; dt = dt || 1 / 60;
      for (let i = 0; i < n; i++) {
        tick(warm ? dt : 0);
        stream(50, 64, 40);
        if (!warm && terrain.stats.queued === 0) { warm = true; reveal(); }
      }
      render();
      return this.stats();
    },
    // move the train to arc length sNew (forward only) and rebuild the view there
    jump(sNew) {
      G.programsReady(true);
      while (s < sNew) {
        s = Math.min(sNew, s + 3000);
        T.ensure(s + 400); T.trim(s - 760);
      }
      terrain.reset(); chunks.reset(); fx.reset();
      plateN = 0;
      for (let i = 0; i < 12; i++) { tick(0); stream(400, 400, 60); if (terrain.stats.queued === 0) break; }
      render();
      return this.stats();
    },
    shot(type, q) { render(); return canvas.toDataURL(type || 'image/jpeg', q || 0.92); },
    // where things land on screen (0..1 from the top left): the two ends of the train and the line ahead
    where() {
      const out = {}, p = {};
      const put = (name, sAt, up) => {
        T.pos(sAt, p);
        const x = p.x - ox, y = p.y + up, z = p.z - oz;
        const w = vp[3] * x + vp[7] * y + vp[11] * z + vp[15];
        out[name] = [((vp[0] * x + vp[4] * y + vp[8] * z + vp[12]) / w) * 0.5 + 0.5, 0.5 - ((vp[1] * x + vp[5] * y + vp[9] * z + vp[13]) / w) * 0.5, w > 0 ? 1 : 0];
      };
      put('front', s + train.frontOff, 4.2); put('tail', s + train.tailOff, 0.2);
      put('ahead150', s + 150, 0); put('ahead300', s + 300, 0); put('ahead500', s + 500, 0);
      return out;
    },
    set(k, v) { if (k in CAM) CAM[k] = v; else if (k === 'speed') { for (const b in SPEED) SPEED[b] = v; speed = v; } },
    cam: CAM,
  };

  resize();
  setRunning();
})(window.LL);
