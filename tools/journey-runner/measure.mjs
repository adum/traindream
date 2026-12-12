import { once } from 'node:events';

// Installed before the journey loads, in the isolated test browser only.
export function installAudioMeter() {
  const meters = new Map();
  const connect = AudioNode.prototype.connect;
  const disconnect = AudioNode.prototype.disconnect;

  // Measure the mix at the output, including final gain and mute controls.
  AudioNode.prototype.connect = function (destination, ...args) {
    if (destination !== this.context.destination || !(this.context instanceof AudioContext)) {
      return connect.call(this, destination, ...args);
    }
    if (!meters.has(destination)) {
      const analyser = this.context.createAnalyser();
      connect.call(analyser, destination);
      meters.set(destination, analyser);
    }
    connect.call(this, meters.get(destination), ...args);
    return destination;
  };
  AudioNode.prototype.disconnect = function (...args) {
    if (meters.has(args[0])) args[0] = meters.get(args[0]);
    return disconnect.apply(this, args);
  };

  // Media playing directly through <audio>, <video> or new Audio() can
  // bypass the Web Audio graph. Sample a copy without changing playback.
  const media = new Set();
  const routed = new WeakSet();
  const createSource = AudioContext.prototype.createMediaElementSource;
  AudioContext.prototype.createMediaElementSource = function (element) {
    const source = createSource.call(this, element);
    // The destination meter already includes this element's volume and effects.
    routed.add(element);
    return source;
  };
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function (...args) {
    media.add(this);
    return play.apply(this, args);
  };
  document.addEventListener('play', event => media.add(event.target), true);
  const samples = new Float32Array(2048);
  window.journeyAudioPeak = () => {
    let peak = 0;
    for (const element of media) {
      if (element.paused || routed.has(element) || meters.has(element)) continue;
      const stream = element.captureStream();
      if (!stream.getAudioTracks().length) continue;
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      context.createMediaStreamSource(stream).connect(analyser);
      meters.set(element, analyser);
    }
    for (const [output, analyser] of meters) {
      if (analyser.context.state !== 'running') continue;
      const isMedia = output instanceof HTMLMediaElement;
      if (isMedia && (output.muted || output.paused || routed.has(output))) continue;
      analyser.getFloatTimeDomainData(samples);
      const volume = isMedia ? output.volume : 1;
      for (const sample of samples) peak = Math.max(peak, Math.abs(sample) * volume);
    }
    return peak;
  };
}

export function measurePeak(body, duration) {
  return body.evaluate(async (_, ms) => {
    let peak = 0;
    const end = performance.now() + ms;
    do {
      peak = Math.max(peak, window.journeyAudioPeak());
      await new Promise(resolve => setTimeout(resolve, 25));
    } while (performance.now() < end);
    return peak;
  }, duration);
}

export async function measureFrames(page, body) {
  // This browser has one page, with a static gallery header and the ride.
  // Trace compositor presentations, including frames drawn outside rAF.
  const client = await page.context().newCDPSession(page);
  const times = [];
  client.on('Tracing.dataCollected', ({ value }) => {
    for (const event of value) {
      if (event.name === 'Display::FrameDisplayed') times.push(event.ts / 1000);
    }
  });
  try {
    const viewport = await body.evaluate(() => [innerWidth, innerHeight]);
    await client.send('Tracing.start', {
      categories: '-*,disabled-by-default-display.framedisplayed',
      transferMode: 'ReportEvents'
    });
    const start = performance.now();
    await page.waitForTimeout(3000);
    const seconds = (performance.now() - start) / 1000;
    await Promise.all([
      once(client, 'Tracing.tracingComplete', {signal: AbortSignal.timeout(15000)}),
      client.send('Tracing.end')
    ]);
    times.sort((a, b) => a - b);
    const intervals = times.slice(1).map((time, i) => time - times[i]).sort((a, b) => a - b);
    return {
      viewport, sampleSeconds: +seconds.toFixed(3), displayedFrames: times.length,
      displayedFps: +(times.length / seconds).toFixed(1),
      p95FrameIntervalMs: intervals.length ? +intervals[Math.ceil(intervals.length * 0.95) - 1].toFixed(1) : null
    };
  } finally {
    await client.detach();
  }
}
