/* The Lithograph Limited — sound, all of it synthesised in the browser: the rumble of the
   train, wheels over the rail joints, the exhaust beat, a chime whistle with its echo, and a
   bed of ambience for each plate (birds, surf and gulls, cowbells, crickets, wind, an owl).
   Nothing is created until the viewer switches sound on; the gallery preview never does. */
(function (LL) {
  'use strict';
  const audio = { enabled: false };
  let ctx = null, ready = false;
  let master, outNode, trainBus, ambBus, echoIn, whistleBus;
  let bufWhite, bufBrown, bufClack = [], bufChuff = [];
  let rumbleGain, rumbleLP, roarGain, roarBP, windGain, windBP, surfGain, humGain, cricketGain;
  let nextJoint = -1, nextChuff = 0, chuffN = 0, nextSurf = 0, nextWind = 0;
  let bridge = 0, station = 0, running = true;
  const R = LL.rng(20240611);
  const rr = (a, b) => a + (b - a) * R();

  // what each plate sounds like (levels 0..1, event rates per second)
  const AMB = {
    shires: { wind: 0.10, windF: 430, surf: 0, hum: 0, crickets: 0, birds: 0.9, birdLo: 2500, birdHi: 5200, gulls: 0, owl: 0, bells: 0 },
    pass: { wind: 0.24, windF: 540, surf: 0, hum: 0, crickets: 0, birds: 0.2, birdLo: 2900, birdHi: 4800, gulls: 0, owl: 0, bells: 0.5 },
    coast: { wind: 0.13, windF: 620, surf: 0.55, hum: 0, crickets: 0, birds: 0, birdLo: 2500, birdHi: 4500, gulls: 0.42, owl: 0, bells: 0 },
    plain: { wind: 0.10, windF: 380, surf: 0, hum: 0, crickets: 0.55, birds: 0.3, birdLo: 2100, birdHi: 4000, gulls: 0, owl: 0, bells: 0 },
    mesa: { wind: 0.22, windF: 300, surf: 0, hum: 0, crickets: 0.35, birds: 0, birdLo: 2000, birdHi: 3500, gulls: 0, owl: 0, bells: 0 },
    city: { wind: 0.06, windF: 300, surf: 0, hum: 0.6, crickets: 0.15, birds: 0, birdLo: 2000, birdHi: 3500, gulls: 0, owl: 0, bells: 0 },
    night: { wind: 0.26, windF: 250, surf: 0, hum: 0, crickets: 0, birds: 0, birdLo: 2000, birdHi: 3500, gulls: 0, owl: 0.16, bells: 0 },
    lakes: { wind: 0.08, windF: 400, surf: 0.16, hum: 0, crickets: 0, birds: 0.55, birdLo: 1900, birdHi: 3900, gulls: 0, owl: 0, bells: 0 },
  };
  const KEYS = Object.keys(AMB.shires);
  const amb = Object.assign({}, AMB.shires);

  // ---------------------------------------------------------------- buffers
  function noiseBuffer(brown) {
    const n = ctx.sampleRate * 2.5, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) {
      const w = R() * 2 - 1;
      if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return b;
  }
  // a wheel striking a rail joint: a thump, a knock and a short ring
  function clackBuffer(k) {
    const sr = ctx.sampleRate, n = Math.floor(sr * 0.2), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      lp += ((R() * 2 - 1) - lp) * 0.35;
      d[i] = lp * Math.exp(-t * 85) * 0.75
        + Math.sin(6.2832 * (92 + k * 9) * t) * Math.exp(-t * 30) * 0.6
        + Math.sin(6.2832 * (296 + k * 31) * t + 1) * Math.exp(-t * 44) * 0.5
        + Math.sin(6.2832 * (1730 + k * 240) * t) * Math.exp(-t * 70) * 0.13;
      if (i < 40) d[i] *= i / 40;
    }
    return b;
  }
  // one beat of exhaust up the chimney: a shaped burst of band-limited noise
  function chuffBuffer(k) {
    const sr = ctx.sampleRate, n = Math.floor(sr * 0.16), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    let lp = 0, hp = 0, prev = 0;
    const a = 0.2 + k * 0.05;
    for (let i = 0; i < n; i++) {
      const t = i / sr, w = R() * 2 - 1;
      lp += (w - lp) * a;
      hp = 0.94 * (hp + lp - prev); prev = lp;
      const env = Math.min(1, t / 0.006) * Math.exp(-t * (22 + k * 4));
      d[i] = hp * env * 1.6;
    }
    return b;
  }

  // ---------------------------------------------------------------- small helpers
  const gainNode = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  function filter(type, f, q, to) {
    const n = ctx.createBiquadFilter();
    n.type = type; n.frequency.value = f; n.Q.value = q;
    if (to) n.connect(to);
    return n;
  }
  function loop(buf, to, rate) {
    const s = ctx.createBufferSource();
    s.buffer = buf; s.loop = true; s.playbackRate.value = rate || 1;
    s.connect(to); s.start(0, R() * 2);
    return s;
  }
  function shot(buf, t, gain, rate, pan, to) {
    const s = ctx.createBufferSource();
    s.buffer = buf; s.playbackRate.value = rate;
    const g = gainNode(gain);
    s.connect(g);
    if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(to); } else g.connect(to);
    s.start(t);
  }
  function pannerTo(to, pan) {
    if (!ctx.createStereoPanner) return to;
    const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(to);
    return p;
  }

  // ---------------------------------------------------------------- graph
  function build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC({ latencyHint: 'interactive' });
    master = gainNode(0);
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3.5; comp.attack.value = 0.006; comp.release.value = 0.22;
    master.connect(comp); comp.connect(ctx.destination);
    outNode = comp;
    trainBus = gainNode(0.9, master);
    ambBus = gainNode(0.9, master);

    // the echo that answers the whistle from across the land
    echoIn = gainNode(1);
    const d1 = ctx.createDelay(1.5), d2 = ctx.createDelay(1.5);
    d1.delayTime.value = 0.34; d2.delayTime.value = 0.53;
    const fb = gainNode(0.36), elp = filter('lowpass', 1500, 0.5);
    echoIn.connect(d1); d1.connect(elp); elp.connect(fb); fb.connect(d1);
    elp.connect(pannerTo(gainNode(0.5, master), -0.5));
    echoIn.connect(d2); d2.connect(pannerTo(gainNode(0.22, master), 0.6));

    bufWhite = noiseBuffer(false); bufBrown = noiseBuffer(true);
    for (let k = 0; k < 3; k++) { bufClack.push(clackBuffer(k)); bufChuff.push(chuffBuffer(k)); }

    // rolling rumble and the rush of air and steel
    rumbleGain = gainNode(0, trainBus);
    rumbleLP = filter('lowpass', 150, 0.6, rumbleGain);
    loop(bufBrown, rumbleLP, 1);
    roarGain = gainNode(0, trainBus);
    roarBP = filter('bandpass', 460, 0.55, roarGain);
    loop(bufWhite, roarBP, 0.7);

    whistleBus = gainNode(0.2, trainBus);
    const send = gainNode(0.6, echoIn);
    whistleBus.connect(send);

    // wind
    windGain = gainNode(0, ambBus);
    windBP = filter('bandpass', 420, 0.8, windGain);
    loop(bufBrown, windBP, 1.6);
    loop(bufWhite, gainNode(0.12, windBP), 0.5);
    // surf: slow washes, shaped in frame()
    surfGain = gainNode(0, ambBus);
    loop(bufWhite, filter('lowpass', 1100, 0.3, surfGain), 0.8);
    // a city's low hum
    humGain = gainNode(0, ambBus);
    loop(bufBrown, filter('lowpass', 170, 0.7, humGain), 0.9);
    // crickets: a high tone chopped into pulses, in two voices
    cricketGain = gainNode(0, ambBus);
    for (const [f, rate, pan] of [[4350, 27, -0.6], [3980, 22, 0.55]]) {
      const car = ctx.createOscillator(); car.type = 'sine'; car.frequency.value = f;
      const chop = gainNode(0.5), swell = gainNode(0.5);        // each swings 0..1 around its base
      const lfo = ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = rate;
      const depth = gainNode(0.5); lfo.connect(depth); depth.connect(chop.gain);
      const gate = ctx.createOscillator(); gate.type = 'sine'; gate.frequency.value = 0.55 + R() * 0.5;
      const gd = gainNode(0.5); gate.connect(gd); gd.connect(swell.gain);
      car.connect(chop); chop.connect(swell); swell.connect(pannerTo(cricketGain, pan));
      car.start(); lfo.start(); gate.start();
    }
    ready = true;
    return true;
  }

  // ---------------------------------------------------------------- events
  function whistle(kind) {
    if (!ready || !audio.enabled || !running) return;
    const pat = kind === 2 ? [0.78, 0.26, 0.78, 0.26, 0.2, 0.18, 1.15] : [0.26, 0.16, 0.85];
    let t = ctx.currentTime + 0.06;
    for (let i = 0; i < pat.length; i += 2) { blast(t, pat[i]); t += pat[i] + (pat[i + 1] || 0); }
  }
  function blast(t, dur) {
    const env = gainNode(0), lp = filter('lowpass', 2500, 0.4, whistleBus);
    env.connect(lp);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(1, t + 0.07);
    env.gain.setValueAtTime(1, t + dur);
    env.gain.setTargetAtTime(0, t + dur, 0.07);
    const end = t + dur + 0.5;
    const chime = [[370, 0.34], [494, 0.5], [587, 0.44], [740, 0.36]];
    for (const [f, lvl] of chime) {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.detune.value = rr(-7, 7);
      o.frequency.setValueAtTime(f * 0.955, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.13);
      o.frequency.setValueAtTime(f, t + dur);
      o.frequency.exponentialRampToValueAtTime(f * 0.972, t + dur + 0.25);
      o.connect(gainNode(lvl, env));
      o.start(t); o.stop(end);
    }
    // breath of steam through the bell
    const n = ctx.createBufferSource();
    n.buffer = bufWhite; n.loop = true;
    n.connect(filter('bandpass', 2900, 0.8, gainNode(0.16, env)));
    n.start(t, R() * 2); n.stop(end);
  }
  function chirp(lo, hi) {
    const t0 = ctx.currentTime + 0.03, notes = 2 + Math.floor(R() * 4);
    const o = ctx.createOscillator(), g = gainNode(0);
    o.type = 'sine';
    g.connect(pannerTo(ambBus, rr(-0.9, 0.9)));
    o.connect(g);
    let t = t0;
    const base = rr(lo, hi), lvl = rr(0.012, 0.03);
    for (let i = 0; i < notes; i++) {
      const d = rr(0.05, 0.11), f = base * rr(0.85, 1.2);
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * rr(0.78, 1.32), t + d);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(lvl, t + 0.012);
      g.gain.linearRampToValueAtTime(0, t + d);
      t += d + rr(0.03, 0.09);
    }
    o.start(t0); o.stop(t + 0.05);
  }
  function gull() {
    const t0 = ctx.currentTime + 0.03, calls = 1 + Math.floor(R() * 3);
    const o = ctx.createOscillator(), g = gainNode(0);
    o.type = 'triangle';
    o.connect(g); g.connect(filter('bandpass', 1500, 1.2, pannerTo(ambBus, rr(-0.8, 0.8))));
    let t = t0;
    const base = rr(1250, 1650), lvl = rr(0.03, 0.055);
    for (let i = 0; i < calls; i++) {
      const d = rr(0.28, 0.5);
      o.frequency.setValueAtTime(base * 0.86, t);
      o.frequency.linearRampToValueAtTime(base, t + 0.07);
      o.frequency.exponentialRampToValueAtTime(base * rr(0.62, 0.72), t + d);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(lvl, t + 0.04);
      g.gain.setTargetAtTime(0, t + d * 0.55, 0.09);
      t += d + rr(0.12, 0.3);
    }
    o.start(t0); o.stop(t + 0.4);
  }
  function owl() {
    const t0 = ctx.currentTime + 0.03;
    const o = ctx.createOscillator(), g = gainNode(0);
    o.type = 'sine';
    o.connect(g); g.connect(pannerTo(ambBus, rr(-0.7, 0.7)));
    const f = rr(300, 360);
    let t = t0;
    for (const d of [0.2, 0.16, 0.5]) {
      o.frequency.setValueAtTime(f * 1.03, t);
      o.frequency.linearRampToValueAtTime(f * 0.96, t + d);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.05);
      g.gain.setTargetAtTime(0, t + d * 0.7, 0.06);
      t += d + 0.16;
    }
    o.start(t0); o.stop(t + 0.5);
  }
  function cowbell() {
    const t0 = ctx.currentTime + 0.03, n = 1 + Math.floor(R() * 3);
    const base = rr(520, 700), pan = rr(-0.8, 0.8);
    let t = t0;
    for (let i = 0; i < n; i++) {
      const g = gainNode(0);
      g.connect(filter('bandpass', base * 1.45, 2.5, pannerTo(ambBus, pan)));
      for (const m of [1, 1.47]) {
        const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = base * m;
        o.connect(g); o.start(t); o.stop(t + 0.5);
      }
      const lvl = rr(0.018, 0.035);
      g.gain.setValueAtTime(lvl, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + rr(0.22, 0.4));
      t += rr(0.14, 0.42);
    }
  }
  function horn() {
    const t0 = ctx.currentTime + 0.03, g = gainNode(0);
    g.connect(filter('lowpass', 900, 0.5, pannerTo(ambBus, rr(-0.8, 0.8))));
    for (const f of [311, 392]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * rr(0.99, 1.01);
      o.connect(g); o.start(t0); o.stop(t0 + 0.9);
    }
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(0.012, t0 + 0.05);
    g.gain.setTargetAtTime(0, t0 + rr(0.2, 0.5), 0.08);
  }

  // ---------------------------------------------------------------- per frame
  function frame(dt, J) {
    if (!ready || !audio.enabled || !running || ctx.state !== 'running') return;
    const now = ctx.currentTime, s = J.s, v = J.speed, k = Math.min(1.3, v / 30);
    const T = LL.track, defs = LL.biomes.defs;

    // where is the train: on a bridge deck, passing a platform?
    let onBridge = 0, inStation = 0;
    const fs = T.feats, mid = s - 24;
    for (let i = 0; i < fs.length; i++) {
      const f = fs[i];
      if (mid > f.s0 - 30 && mid < f.s1 + 30) { if (f.gap) onBridge = 1; else inStation = 1; }
    }
    bridge += (onBridge - bridge) * Math.min(1, dt * 4);
    station += (inStation - station) * Math.min(1, dt * 3);

    // ambience of the current plate(s)
    const a = AMB[defs[J.envA].key], b = AMB[defs[J.envB].key], w = J.envW;
    for (const key of KEYS) amb[key] = a[key] + (b[key] - a[key]) * w;

    rumbleGain.gain.setTargetAtTime(0.19 * k * (1 + 0.5 * bridge), now, 0.15);
    rumbleLP.frequency.setTargetAtTime(190 + 150 * bridge, now, 0.15);
    roarGain.gain.setTargetAtTime(0.075 * k * k * (1 + 1.1 * bridge + 1.6 * station), now, 0.12);
    roarBP.frequency.setTargetAtTime(460 + 380 * station + 160 * bridge, now, 0.12);

    // wheels over the joints: each bogie of the nearest coach says da-dum
    const JOINT = 18, look = 0.22;
    if (nextJoint < s || nextJoint > s + JOINT * 3) nextJoint = Math.ceil(s / JOINT) * JOINT;
    while (nextJoint < s + v * look) {
      const t0 = now + (nextJoint - s) / v;
      const lvl = (0.36 + 0.1 * R()) * (1 + 0.6 * bridge) * Math.min(1, v / 14);
      let i = 0;
      for (const off of [0, 1.8, 8.6, 10.4]) {
        shot(bufClack[(i + (nextJoint / JOINT | 0)) % 3], t0 + off / v, lvl * (i & 1 ? 0.72 : 1), 0.94 + 0.1 * R() + 0.1 * bridge, i < 2 ? -0.18 : 0.18, trainBus);
        i++;
      }
      nextJoint += JOINT;
    }
    // the exhaust beat, four to the bar with the first one leaned on
    const period = 3.3 / Math.max(v, 4);
    if (nextChuff < now) nextChuff = now + 0.02;
    while (nextChuff < now + look) {
      const acc = chuffN % 4 === 0 ? 1 : chuffN % 4 === 2 ? 0.74 : 0.56;
      shot(bufChuff[chuffN % 3], nextChuff, 0.3 * acc * (0.9 + 0.2 * R()), 0.9 + 0.16 * R(), 0, trainBus);
      nextChuff += period * (0.97 + 0.06 * R());
      chuffN++;
    }

    // weather and creatures
    if (now > nextWind) {
      nextWind = now + rr(1.2, 2.6);
      windGain.gain.setTargetAtTime(amb.wind * rr(0.55, 1.25) * 0.5, now, 0.9);
      windBP.frequency.setTargetAtTime(amb.windF * rr(0.7, 1.5), now, 1.1);
    }
    if (now > nextSurf) {
      const len = rr(5.5, 8.5);
      nextSurf = now + len;
      const peak = amb.surf * rr(0.22, 0.34);
      surfGain.gain.cancelScheduledValues(now);
      surfGain.gain.setTargetAtTime(peak, now, len * 0.14);
      surfGain.gain.setTargetAtTime(peak * 0.16, now + len * 0.45, len * 0.2);
    }
    humGain.gain.setTargetAtTime(amb.hum * 0.3, now, 0.6);
    cricketGain.gain.setTargetAtTime(amb.crickets * 0.02, now, 0.6);
    if (R() < amb.birds * dt * 1.5) chirp(amb.birdLo, amb.birdHi);
    if (R() < amb.gulls * dt * 0.5) gull();
    if (R() < amb.owl * dt) owl();
    if (R() < amb.bells * dt * 0.7) cowbell();
    if (R() < amb.hum * dt * 0.12) horn();
  }

  // ---------------------------------------------------------------- switch
  function toggle() {
    if (!audio.enabled) {
      if (!ctx && !build()) return Promise.resolve(false);
      audio.enabled = true;
      const go = () => {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(1, now + 0.9);
        nextChuff = 0; nextJoint = -1; nextSurf = 0; nextWind = 0;
        return true;
      };
      return ctx.state === 'running' ? Promise.resolve(go()) : ctx.resume().then(go, () => { audio.enabled = false; return false; });
    }
    audio.enabled = false;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0, now + 0.25);
    setTimeout(() => { if (!audio.enabled && ctx.state === 'running') ctx.suspend(); }, 400);
    return Promise.resolve(false);
  }
  // the journey paused (tab hidden, scrolled away) or resumed
  function setRunning(on) {
    running = on;
    if (!ctx || !audio.enabled) return;
    if (on) ctx.resume(); else ctx.suspend();
  }

  Object.assign(audio, { toggle, frame, whistle, setRunning, plate() {} });
  Object.defineProperty(audio, 'context', { get: () => ctx });
  Object.defineProperty(audio, 'out', { get: () => outNode });
  LL.audio = audio;
})(window.LL);
