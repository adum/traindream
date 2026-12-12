(function () {
  'use strict';

  var HL = (window.HL = window.HL || {});
  var M = HL.math;

  function TrainAudio(isPreview) {
    this.isPreview = !!isPreview;
    this.enabled = false;
    this.ctx = null;
    this.masterGain = null;

    this.lastJointIdx = -999999;
    this.lastChuffIdx = -999999;
    this.chuffCounter = 0;
    this.lastBiome = -1;
    this.nextPadTime = 0;
    this.whistleCooldown = 0;
  }

  TrainAudio.prototype._initGraph = function () {
    if (this.isPreview || this.ctx) return;
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    var ctx = new AudioCtx();
    this.ctx = ctx;

    var master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);
    this.masterGain = master;

    // Generate seamless 3-second stereo pink/brown noise buffer for rolling rumble, chuffs & wind
    var sampleRate = ctx.sampleRate;
    var bufLen = Math.floor(sampleRate * 3.0);
    var noiseBuf = ctx.createBuffer(2, bufLen, sampleRate);
    var rng = M.createRng(90210);
    for (var ch = 0; ch < 2; ch++) {
      var data = noiseBuf.getChannelData(ch);
      var b0 = 0, b1 = 0, b2 = 0;
      for (var i = 0; i < bufLen; i++) {
        var white = rng() * 2 - 1;
        b0 = 0.992 * b0 + white * 0.095;
        b1 = 0.960 * b1 + white * 0.140;
        b2 = 0.850 * b2 + white * 0.220;
        var sig = (b0 + b1 + b2) * 0.35;
        // Crossfade first/last 0.08s for zero loop seam
        var fadeSamples = Math.floor(sampleRate * 0.08);
        if (i < fadeSamples) {
          var ft = i / fadeSamples;
          sig *= ft;
        } else if (i > bufLen - fadeSamples) {
          var ft2 = (bufLen - i) / fadeSamples;
          sig *= ft2;
        }
        data[i] = M.clamp(sig, -0.98, 0.98);
      }
    }
    this.noiseBuf = noiseBuf;

    // 1. Continuous Rolling Steel-on-Ballast Rumble
    var rollSrc = ctx.createBufferSource();
    rollSrc.buffer = noiseBuf;
    rollSrc.loop = true;

    var rollFilter = ctx.createBiquadFilter();
    rollFilter.type = 'lowpass';
    rollFilter.frequency.value = 145;
    rollFilter.Q.value = 0.8;

    var rollGain = ctx.createGain();
    rollGain.gain.value = 0.30;
    rollSrc.connect(rollFilter);
    rollFilter.connect(rollGain);
    rollGain.connect(master);
    rollSrc.start();
    this.rollFilter = rollFilter;
    this.rollGain = rollGain;

    // 2. Viaduct / Bridge Hollow Resonance Layer (fades in smoothly over bridges!)
    var bridgeFilter = ctx.createBiquadFilter();
    bridgeFilter.type = 'bandpass';
    bridgeFilter.frequency.value = 104;
    bridgeFilter.Q.value = 2.8;

    var bridgeGain = ctx.createGain();
    bridgeGain.gain.value = 0.0;
    rollSrc.connect(bridgeFilter);
    bridgeFilter.connect(bridgeGain);
    bridgeGain.connect(master);
    this.bridgeGain = bridgeGain;

    // 3. Scenic Environmental Breeze Layer
    var windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuf;
    windSrc.loop = true;
    windSrc.playbackRate.value = 0.78;

    var windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 420;
    windFilter.Q.value = 1.1;

    var windGain = ctx.createGain();
    windGain.gain.value = 0.07;
    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    windSrc.start();
    this.windFilter = windFilter;
    this.windGain = windGain;

    // 4. Stereo Echo Delay Bus for Train Whistle & Ambient Chords
    var delayL = ctx.createDelay(1.0);
    var delayR = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.31;
    delayR.delayTime.value = 0.43;
    var fbL = ctx.createGain();
    var fbR = ctx.createGain();
    fbL.gain.value = 0.28;
    fbR.gain.value = 0.26;
    var echoFilter = ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.value = 1400;

    var echoIn = ctx.createGain();
    echoIn.gain.value = 0.35;
    echoIn.connect(echoFilter);
    echoFilter.connect(delayL);
    echoFilter.connect(delayR);
    delayL.connect(fbL); fbL.connect(delayR);
    delayR.connect(fbR); fbR.connect(delayL);
    delayL.connect(master);
    delayR.connect(master);
    this.echoBus = echoIn;
  };

  TrainAudio.prototype.setEnabled = function (wantOn) {
    if (this.isPreview) return false;
    var target = !!wantOn;
    if (target === this.enabled) return this.enabled;

    if (target) {
      this._initGraph();
      if (!this.ctx) return false;
      this.enabled = true;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      var now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.42, now + 0.35);
      this.whistleCooldown = 0.8;
      this.nextPadTime = now + 0.4;
      // Gentle welcoming distant whistle shortly after sound is enabled
      this._triggerWhistle(now + 0.45, 0.55);
    } else {
      this.enabled = false;
      if (this.ctx && this.masterGain) {
        var t = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(t);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), t);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.20);
        var ctxRef = this.ctx;
        var self = this;
        setTimeout(function () {
          if (!self.enabled && ctxRef.state === 'running') {
            ctxRef.suspend();
          }
        }, 230);
      }
    }
    return this.enabled;
  };

  TrainAudio.prototype.toggle = function () {
    return this.setEnabled(!this.enabled);
  };

  TrainAudio.prototype.onVisibilityChange = function (isHidden) {
    if (!this.ctx) return;
    if (isHidden) {
      if (this.ctx.state === 'running') {
        this.ctx.suspend();
      }
    } else if (this.enabled && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  };

  // Single wheel-over-rail-joint click-thud at scheduled AudioContext time `when`
  TrainAudio.prototype._scheduleWheelClick = function (when, amp, onBridge) {
    var ctx = this.ctx;
    if (!ctx || !this.noiseBuf) return;

    // Short noise transient
    var src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    var offset = (Math.random() * 2.2);

    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(onBridge > 0.5 ? 620 : 480, when);
    bp.Q.value = 2.4;

    var env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(amp * 0.24, when + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, when + 0.068);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.masterGain);
    src.start(when, offset, 0.085);

    // Subtle metallic rail ping
    var osc = ctx.createOscillator();
    osc.type = 'triangle';
    var baseFreq = onBridge > 0.5 ? 195 : 152;
    osc.frequency.setValueAtTime(baseFreq * (0.97 + Math.random() * 0.06), when);
    osc.frequency.exponentialRampToValueAtTime(72, when + 0.055);

    var pEnv = ctx.createGain();
    pEnv.gain.setValueAtTime(0.0001, when);
    pEnv.gain.linearRampToValueAtTime(amp * 0.11, when + 0.004);
    pEnv.gain.exponentialRampToValueAtTime(0.0001, when + 0.06);

    osc.connect(pEnv);
    pEnv.connect(this.masterGain);
    osc.start(when);
    osc.stop(when + 0.065);
  };

  // Soft rhythmic steam locomotive exhaust chuff
  TrainAudio.prototype._scheduleSteamChuff = function (when, accent) {
    var ctx = this.ctx;
    if (!ctx || !this.noiseBuf) return;

    var src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    var offset = Math.random() * 2.0;

    var lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(accent ? 330 : 275, when);
    lp.Q.value = 0.85;

    var gain = ctx.createGain();
    var peak = accent ? 0.115 : 0.075;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(peak, when + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.145);

    src.connect(lp);
    lp.connect(gain);
    gain.connect(this.masterGain);
    src.start(when, offset, 0.16);
  };

  // Nostalgic warm 3-pipe brassy steam whistle with canyon echo
  TrainAudio.prototype._triggerWhistle = function (when, level) {
    var ctx = this.ctx;
    if (!ctx) return;
    var freqs = [293.66, 369.99, 493.88]; // D4 - F#4 - B4 warm sixth chord
    var mix = ctx.createGain();
    var lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(980, when);

    var vol = (level || 0.6) * 0.075;
    mix.gain.setValueAtTime(0.0001, when);
    mix.gain.linearRampToValueAtTime(vol, when + 0.16);
    mix.gain.setValueAtTime(vol * 0.92, when + 0.62);
    mix.gain.linearRampToValueAtTime(0.0001, when + 0.82);
    // Second longer call ("toot ... tooooot")
    mix.gain.linearRampToValueAtTime(vol * 1.05, when + 1.02);
    mix.gain.setValueAtTime(vol * 0.95, when + 1.85);
    mix.gain.exponentialRampToValueAtTime(0.0001, when + 2.45);

    mix.connect(lp);
    lp.connect(this.masterGain);
    if (this.echoBus) lp.connect(this.echoBus);

    for (var i = 0; i < freqs.length; i++) {
      var osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freqs[i] * 0.992, when);
      osc.frequency.linearRampToValueAtTime(freqs[i], when + 0.12);
      var g = ctx.createGain();
      g.gain.value = i === 0 ? 0.35 : 0.45;
      osc.connect(g);
      g.connect(mix);
      osc.start(when);
      osc.stop(when + 2.55);
    }
  };

  // Gentle contemplative generative chord pad aligned to active biome
  var BIOME_CHORDS = [
    [146.83, 220.00, 293.66, 369.99], // Emerald Gorge: D major warm open fifth
    [146.83, 220.00, 261.63, 329.63], // Red-Rock Badlands: D mixolydian desert horizon
    [164.81, 246.94, 329.63, 415.30], // Lighthouse Fjord: E major bright maritime
    [130.81, 196.00, 246.94, 329.63], // Golden Autumn Valley: C maj7 pastoral warmth
    [123.47, 185.00, 246.94, 369.99]  // Starlit Alpine Pass: B minor 9 crystalline twilight
  ];

  TrainAudio.prototype._scheduleAmbientPad = function (when, biomeId) {
    var ctx = this.ctx;
    if (!ctx) return;
    var notes = BIOME_CHORDS[biomeId % BIOME_CHORDS.length];
    var padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, when);
    padGain.gain.linearRampToValueAtTime(0.032, when + 1.8);
    padGain.gain.setValueAtTime(0.028, when + 4.2);
    padGain.gain.exponentialRampToValueAtTime(0.0001, when + 7.2);

    var lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 640;

    padGain.connect(lp);
    lp.connect(this.masterGain);
    if (this.echoBus) lp.connect(this.echoBus);

    for (var i = 0; i < notes.length; i++) {
      var osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[i], when);
      osc.connect(padGain);
      osc.start(when);
      osc.stop(when + 7.4);
    }
  };

  TrainAudio.prototype.update = function (dt, trainS, speed, bridgeFactor, dominantBiome) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    var now = this.ctx.currentTime;

    // 1. Modulate bridge hollow rumble & wind timbre smoothly
    if (this.bridgeGain) {
      var targetBridge = bridgeFactor * 0.34;
      this.bridgeGain.gain.setTargetAtTime(targetBridge, now, 0.12);
    }
    if (this.windFilter) {
      var windFreq = dominantBiome === 2 ? 560 : dominantBiome === 4 ? 660 : 390;
      this.windFilter.frequency.setTargetAtTime(windFreq + Math.sin(now * 0.45) * 85, now, 0.25);
    }

    // 2. Rhythmic paired bogie "da-dum ... da-dum" every 16.0m rail joint
    var jointIdx = Math.floor(trainS / 16.0);
    if (this.lastJointIdx === -999999) {
      this.lastJointIdx = jointIdx;
    } else if (jointIdx > this.lastJointIdx) {
      this.lastJointIdx = jointIdx;
      var invSpd = 21.5 / Math.max(speed, 8.0);
      this._scheduleWheelClick(now + 0.005, 0.95, bridgeFactor);
      this._scheduleWheelClick(now + 0.082 * invSpd, 0.72, bridgeFactor);
      this._scheduleWheelClick(now + 0.275 * invSpd, 0.84, bridgeFactor);
      this._scheduleWheelClick(now + 0.355 * invSpd, 0.65, bridgeFactor);
    }

    // 3. Rhythmic velvety steam chuffs every 3.65m (~5.9 Hz at 21.5 m/s)
    var chuffIdx = Math.floor(trainS / 3.65);
    if (this.lastChuffIdx === -999999) {
      this.lastChuffIdx = chuffIdx;
    } else if (chuffIdx > this.lastChuffIdx) {
      this.lastChuffIdx = chuffIdx;
      var accent = (this.chuffCounter++ % 4) === 0;
      this._scheduleSteamChuff(now + 0.004, accent);
    }

    // 4. Gentle ambient chord progression every ~5.8s
    if (now >= this.nextPadTime) {
      this._scheduleAmbientPad(now + 0.05, dominantBiome);
      this.nextPadTime = now + 5.8;
    }

    // 5. Distant nostalgic steam whistle when entering a brand new biome
    if (this.whistleCooldown > 0) this.whistleCooldown -= dt;
    if (this.lastBiome === -1) {
      this.lastBiome = dominantBiome;
    } else if (dominantBiome !== this.lastBiome) {
      this.lastBiome = dominantBiome;
      if (this.whistleCooldown <= 0) {
        this._triggerWhistle(now + 0.25, 0.48);
        this.whistleCooldown = 14.0;
      }
    }
  };

  HL.TrainAudio = TrainAudio;
})();
