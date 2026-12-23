import { clamp, lerp, sstep, Rng, TAU } from './lib/math.js';

// Everything heard is made here, from noise and oscillators, once the listener asks for it.
// The driving wheels are the metronome: one chuff is one sixteenth note, so the music rides along with the train.
const hz = m => 440 * 2 ** ((m - 69) / 12), rand = Math.random, rr = (a, b) => a + (b - a) * rand();
const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], LYD = [0, 2, 4, 6, 7, 9, 11], DOR = [0, 2, 3, 5, 7, 9, 10], PHR = [0, 1, 4, 5, 7, 8, 10], PEN = [0, 2, 4, 7, 9], HIR = [0, 2, 3, 7, 8], BLU = [0, 3, 5, 7, 10], ODD = [0, 2, 4, 6, 7, 9, 10];

// key, scale, chords (one per bar), tune, accompaniment, pad, echo amount
const SCORES = {
  hay: { key: 55, sc: MAJ, prog: [0, 3, 0, 4, 5, 3, 1, 4], lead: 'string', oct: 12, dens: .46, comp: 'oompah', pad: 'reed', padV: .030, echo: .10 },
  cap: { key: 50, sc: LYD, prog: [0, 1, 0, 4, 5, 1, 3, 1], lead: 'bell', oct: 24, dens: .24, comp: 'marimba', pad: 'warm', padV: .055, echo: .38 },
  bones: { key: 52, sc: BLU, prog: [0, 0, 3, 0, 2, 3, 0, 4], lead: 'slide', oct: 0, dens: .22, comp: 'drone', pad: 'warm', padV: .040, echo: .42 },
  fathom: { key: 45, sc: LYD, prog: [0, 0, 4, 1, 5, 5, 3, 1], lead: 'glass', oct: 24, dens: .20, comp: 'harp', pad: 'choir', padV: .050, echo: .5 },
  fall: { key: 50, sc: HIR, prog: [0, 0, 3, 0, 2, 0, 3, 4], lead: 'string', oct: 12, dens: .36, comp: 'koto', pad: 'flute', padV: .040, echo: .26 },
  city: { key: 41, sc: MIN, prog: [0, 0, 5, 5, 2, 2, 6, 6], lead: 'saw', oct: 24, dens: .26, comp: 'pulse', pad: 'warm', padV: .055, echo: .42 },
  fold: { key: 60, sc: PEN, prog: [0, 3, 1, 3, 0, 2, 3, 4], lead: 'box', oct: 12, dens: .52, comp: 'pizz', pad: 'none', padV: 0, echo: .18 },
  hush: { key: 47, sc: MIN, prog: [0, 0, 5, 5, 3, 3, 6, 4], lead: 'bell', oct: 24, dens: .13, comp: 'none', pad: 'choir', padV: .075, echo: .5 },
  glass: { key: 51, sc: LYD, prog: [0, 1, 0, 1, 4, 1, 5, 4], lead: 'glass', oct: 12, dens: .22, comp: 'waltz', bar: 12, pad: 'warm', padV: .035, echo: .32 },
  kiln: { key: 48, sc: PHR, prog: [0, 1, 0, 6, 0, 1, 3, 1], lead: 'marimba', oct: 12, dens: .34, comp: 'drums', pad: 'reed', padV: .032, echo: .2 },
  moon: { key: 43, sc: DOR, prog: [0, 3, 0, 3, 2, 6, 3, 3], lead: 'box', oct: 24, dens: .30, comp: 'works', pad: 'choir', padV: .055, echo: .42 },
  station: { key: 58, sc: MAJ, prog: [0, 4, 5, 2, 3, 0, 3, 4], lead: 'brass', oct: 12, dens: .40, comp: 'band', pad: 'reed', padV: .024, echo: .06 },
  odd: { key: 49, sc: ODD, prog: [0, 1, 0, 6, 0, 1, 4, 1], lead: 'theremin', oct: 12, dens: .36, comp: 'wonky', bar: 14, pad: 'choir', padV: .042, echo: .24 },
  space: { key: 48, sc: LYD, prog: [0, 4, 1, 5], lead: 'glass', oct: 24, dens: .12, comp: 'stars', pad: 'choir', padV: .085, echo: .55 },
};
// Out between the worlds the stars go on as ever, but whoever is met there brings a tune of their own
const STARS = SCORES.space, out = o => ({ ...STARS, ...o });
Object.assign(SCORES, {
  whales: out({ key: 45, prog: [0, 5, 3, 4], comp: 'harp' }), geode: out({ key: 52, prog: [0, 1, 0, 1], lead: 'box', oct: 12, dens: .5 }), comet: out({ key: 45, sc: MIN, prog: [0, 5, 6, 0], lead: 'saw', dens: .3, comp: 'drums' }),
  express: out({ key: 50, sc: MAJ, prog: [0, 3, 4, 0], lead: 'string', oct: 12, dens: .5, comp: 'oompah', pad: 'reed', padV: .045, echo: .2 }), twist: out({ key: 53, sc: MAJ, prog: [0, 4, 3, 4], lead: 'string', oct: 12, dens: .4, comp: 'waltz', bar: 12, pad: 'warm', padV: .05, echo: .3 }),
  lanterns: out({ key: 50, sc: HIR, prog: [0, 3, 0, 2], lead: 'box', oct: 12, dens: .4, comp: 'koto', pad: 'flute', padV: .05 }), orrery: out({ key: 53, sc: MAJ, prog: [0, 4, 5, 3], lead: 'box', oct: 12, dens: .62, comp: 'waltz', bar: 12, pad: 'warm', padV: .045, echo: .3 }),
  horse: out({ key: 50, sc: DOR, prog: [0, 3, 6, 0], lead: 'string', oct: 12, dens: .4, comp: 'gallop' }), regatta: out({ key: 50, sc: DOR, prog: [0, 6, 0, 3], lead: 'string', oct: 12, dens: .5, comp: 'row', pad: 'reed', padV: .04, echo: .25 })
});
// and noises of their own: seconds into the crossing, what is heard, and if it goes on, how often and until when. s is the side it is on
const CUES = {
  whales: [[-.5, (S, t, s) => S.song(t, 92, 3.6, .24, -.4 * s)], [.9, (S, t, s) => S.song(t, 226, 1.5, .10, .35 * s)], [1.9, (S, t) => S.howl(t)], [2.3, (S, t, s) => S.song(t, 128, 2.4, .16, .3 * s)]],
  geode: [[-.6, (S, t) => S.run(t, 14, .085, -2, 'glass', .15, -.6, .6)], [.75, (S, t) => S.run(t, 9, .05, 9, 'bell', .08, .7, -.7)], [1.75, (S, t) => S.run(t, 9, .05, 4, 'bell', .08, -.7, .7)], [2.85, (S, t) => { S.pad('choir', [0, 2, 4, 7].map(i => S.note(S.m, i) + 12), t, 1.6, .16, .8); S.run(t, 15, .045, 3, 'bell', .10, -.8, .8); }]],
  express: [[.95, (S, t, s) => S.rush(t, 1.7, .34, [.9 * s, .6 * s, .5 * s], [240, 1500, 620])], [1.95, (S, t, s) => S.hit('yay', 1.12, t, .10, { bus: S.hull, pan: .6 * s, lp: 1500, hall: .6 })], [2.6, (S, t, s) => S.rush(t, 1.5, .30, [.5 * s, .8 * s, s], [900, 520, 170])]],
  twist: [[.5, (S, t, s) => S.rush(t, 3.4, .36, [-.8 * s, -.2 * s, .9 * s, .1 * s, -.9 * s], [220, 900, 560, 1200, 420, 160])], [2.0, (S, t, s) => S.hit('yay', 1.12, t, .10, { bus: S.hull, pan: .5 * s, lp: 1500, hall: .6 })]],
  lanterns: [[-.4, (S, t) => S.tone({ t, d: 4.4, v: .05, a: 1.2, hold: 1.4, f: hz(S.m.key + 12), type: 'triangle', bus: S.hull, hall: .6 })], [-.2, (S, t, s, x) => S.hit(x * 7 % 2 < 1 ? 'box' : 'bell', hz(S.note(S.m, rand() * 9 | 0) + 24), t + rand() * .08, rr(.03, .075), { bus: S.hull, pan: rr(-.9, .9), hall: .8, echo: .25 }), .17, 3.9]],
  orrery: [[-1.3, (S, t, s, x) => { const k = Math.round((x + 1.3) / .25) % 2; S.burst({ t, d: .026, v: .42, a: .001, f: k ? 2500 : 3500, q: 2.5, bus: S.hull, hall: .3, pan: k ? .25 : -.25 }); S.tone({ t, d: .055, v: .13, a: .001, f: k ? 1240 : 1660, type: 'triangle', bus: S.hull, hall: .3 }); }, .25, 4], [1.3, (S, t, s) => S.rush(t, .7, .16, [.6 * s, -.6 * s], [300, 1300, 300])], [1.95, (S, t) => { [0, 4, 7, 12].forEach((n, i) => S.hit('bell', hz(S.m.key + 24 + n), t + i * .13, .15, { bus: S.hull, hall: .8, pan: (i - 1.5) * .3 })); S.hit('temple', hz(S.m.key), t + .5, .26, { bus: S.hull, hall: .7 }); }]],
  comet: [[-1.3, (S, t) => S.burst({ t, d: 5, v: .62, a: 1.9, n: 'brown', type: 'lowpass', f: [70, 190, 60], q: .7, bus: S.hull })], [.05, (S, t, s) => S.rush(t, 3, .36, [.9 * s, .1 * s, -.4 * s], [260, 1500, 700, 180])], [.7, (S, t, s) => S.burst({ t, d: 2.8, v: .035, a: .8, type: 'highpass', f: [5200, 7600, 4200], q: .6, bus: S.hull, hall: .5, pan: [-.6 * s, .6 * s] })], [1.75, (S, t) => S.howl(t)]],
  horse: [[-.75, (S, t, s) => S.run(t, 16, .075, 0, 'bell', .055, .2 * s, .8 * s)], [.55, (S, t, s) => S.neigh(t, .55 * s)], [1.8, (S, t, s) => S.rush(t, 1.2, .20, [.6 * s, 0, -.5 * s], [260, 1300, 240])], [2.0, (S, t) => S.howl(t)], [3.15, (S, t, s) => S.run(t, 12, .06, 11, 'bell', .04, -.3 * s, -.8 * s, -1)]],
  regatta: [[1.75, (S, t, s) => [0, .15, .60, .75].forEach((q, i) => S.hit('bell', 1244, t + q, .13, { bus: S.hull, pan: .3 * s, hall: .7 }))], [.55, (S, t, s) => S.horn(t, .5 * s)], [.2, (S, t, s, x) => S.burst({ t, d: .85, v: .07, a: .34, n: 'pink', f: [360, 1000, 300], q: .9, bus: S.hull, hall: .3, pan: x > 2 ? 0 : .4 * s }), 1.08, 3.6], [1.55, (S, t, s) => S.creak(t, .5 * s)], [2.35, (S, t) => S.creak(t, 0)], [2.95, (S, t, s) => S.creak(t, -.4 * s)]]
};
// What is heard on the way through the great station, or past the inhabitants of the strangest world, as we come to it. p is the side it is on
const PASSING = {
  crowd: (S, t, p) => { S.hit('yay', rr(.92, .98), t, .20, { bus: S.amb, pan: p * .6, hall: 1 }); S.hit('claps', rr(.9, 1), t + .5, .34, { bus: S.amb, pan: p * .5, hall: .8 }); },
  rival: (S, t, p) => { for (const [at, d] of [[0, .13], [.22, .13], [.44, .75]]) S.steamWhistle(t + at, 69, d, .046, p); },
  answer: S => { S.ride.train.toot(.8); S.whistle(true); },
  meet: (S, t, p) => S.rush(t, 1.9, .36, [p * .3, p, p * .5], [280, 1300, 330]),
  lion: (S, t, p) => { S.tone({ t, d: 1.5, v: .30, a: .16, hold: .3, f: [92, 148, 126, 70], type: 'sawtooth', lp: 540, lt: 'bandpass', q: .9, vib: [24, 13], pan: p, bus: S.amb, hall: .8 }); S.burst({ t, d: 1.4, v: .15, a: .2, n: 'pink', f: [260, 520, 200], q: 1, pan: p, bus: S.amb, hall: .6 }); },
  elephant: (S, t, p) => { S.tone({ t, d: 1.05, v: .13, a: .05, hold: .2, f: [300, 610, 790, 700, 480], type: 'sawtooth', lp: 1700, lt: 'bandpass', q: .8, vib: [21, 42], pan: p, bus: S.amb, hall: .9 }); S.tone({ t, d: 1.05, v: .05, a: .05, f: [600, 1220, 1580, 1400, 960], type: 'triangle', vib: [21, 80], pan: p, bus: S.amb, hall: .9 }); },
  rightaway: (S, t, p) => { S.happen('pea', t, S.amb, p, 2.4); S.hit('radio1', 1.1, t + .5, .26, { bus: S.amb, pan: p, hall: 1.1, lp: 1900 }); },
  depart: (S, t, p) => { S.steamWhistle(t, 62, .95, .055, p); [.75, 1.45, 2.05, 2.55, 2.98, 3.36].forEach((q, i) => { S.burst({ t: t + q, d: .42 - i * .04, v: .34, a: .02, f: [520, 900, 380], q: .6, pan: p, bus: S.amb, hall: .6 }); S.burst({ t: t + q, d: .3, v: .30, a: .015, n: 'brown', type: 'lowpass', f: 210, q: .8, pan: p, bus: S.amb }); }); },
  aboard: (S, t) => { S.hit('yay', rr(1.0, 1.06), t, .22, { bus: S.hull, hall: .5 }); S.hit('claps', rr(.95, 1.05), t + .45, .30, { bus: S.hull, hall: .4 }); },
  strike: (S, t) => { [2, 0, 1, -3].forEach((n, i) => S.hit('temple', hz(S.note(S.m, n)), t + i * .46, .15, { bus: S.hull, hall: 1, pan: .1 })); S.hit('temple', hz(34), t + 2.3, .34, { bus: S.hull, hall: 1 }); },
  fanfare: (S, t, p) => [[0, 0, .1], [.14, 0, .1], [.28, 0, .1], [.42, 4, .34], [.80, 2, .16], [.98, 4, .16], [1.16, 7, 1.1]].forEach(([q, n, d]) => { for (const [k, v] of [[0, .085], [n > 5 ? -3 : -5, .05], [-12, .06]]) S.brass(t + q, 70 + n + k, d + .06, v, p * .7, 2300, S.amb); }),
  // under the great knot; hoops with something to sing about; water going the wrong way; long legs, and a deep voice from a small mouth
  under: (S, t) => { S.rush(t, 2.0, .24, [0, 0], [170, 640, 160]); S.hit('temple', hz(S.m.key), t + .4, .20, { bus: S.hull, hall: 1 }); S.hit('temple', hz(S.m.key + 6), t + 1.0, .10, { bus: S.hull, hall: 1 }); S.hit('ooh', rr(.97, 1.03), t + .1, .15, { bus: S.hull, hall: .5 }); },
  wheee: (S, t, p) => [0, .21, .37, .62].forEach((q, i) => { const r = [1, 1.26, .84, 1.5][i]; S.tone({ t: t + q, d: 1.15, v: .042, a: .08, hold: .2, f: [390 * r, 700 * r, 900 * r, 820 * r, 560 * r], type: 'triangle', vib: [6.5 + i, 34 * r], pan: [p * .3, p * .9, p * .4], bus: S.amb, hall: .5 }); }),
  upward: (S, t) => { S.run(t, 20, .075, -5, 'glass', .055, -.7, .7); S.burst({ t, d: 2.4, v: .10, a: 1.6, n: 'pink', f: [380, 3800], q: .7, bus: S.amb, hall: .6 }); for (let i = 0; i < 8; i++) S.bubble(t + .3 + i * .22, .03); S.hit('ooh', rr(.97, 1.03), t + .5, .15, { bus: S.hull, hall: .5 }); },
  stilts: (S, t, p) => [0, 1.15].forEach((q, i) => { S.tone({ t: t + q, d: 1.2, v: .13, a: .3, hold: .2, f: [58, 86, 66, 94].map(x => x * (1 + .12 * i)), type: 'sawtooth', lp: 640, lt: 'bandpass', q: 6, vib: [23, 9], pan: p, bus: S.amb, hall: .9 }); S.drum(t + q + 1.05, .22, 38, S.amb); }),
  hello: (S, t, p) => { for (const [lp, v] of [[340, .30], [980, .10]]) S.tone({ t, d: 1.9, v, a: .25, hold: .25, f: [64, 78, 72, 76, 122], type: 'sawtooth', lp, lt: 'bandpass', q: 1.8, vib: [5.2, 2.4], pan: p, bus: S.amb, hall: .8 }); S.hit('whoa', rr(.97, 1.03), t + .5, .20, { bus: S.hull, hall: .35 }); },
  // our whistle, as remembered by something that has heard it once
  mimic: (S, t, p) => { const m = S.m, k = 63.4 + (m.key % 12 + 8) % 12 - 4; for (const [at, d] of [[0, .22], [.36, 1.25]]) [0, 3.45, 7.35, 9.6].forEach((n, i) => { const f = hz(k + n); S.tone({ t: t + at + i * .012, d, v: .062 - i * .008, a: .05, hold: .12, f: d > 1 ? [f * .76, f * 1.07, f * .96, f * 1.03, f * .98, f * .62] : [f * .82, f * 1.03, f * .90], type: i % 2 ? 'sawtooth' : 'triangle', lp: 1900, q: 1.4, vib: [7.4, f * .022], pan: p, bus: S.amb, hall: .5 }); }); S.tone({ t: t + 1.72, d: .13, v: .10, a: .008, f: [260, 820, 640], type: 'triangle', pan: p, bus: S.amb, hall: .4 }); S.hit('yay', 1.12, t + 1.85, .15, { bus: S.hull, hall: .35 }); },
  lid: (S, t, p) => { S.tone({ t, d: 1.1, v: .15, a: .25, f: [66, 112, 82, 96], type: 'sawtooth', lp: 460, lt: 'bandpass', q: 5, vib: [17, 12], pan: p, bus: S.amb, hall: .8 }); S.burst({ t: t + .25, d: .4, v: .10, a: .1, n: 'pink', f: [480, 1700], q: 2, pan: p, bus: S.amb, hall: .4 }); }
};
// steady air [noise, filter, Hz, Q, level, swell rate, swell depth] and things that happen now and then [per second, what]
const AMBIENT = {
  hay: { n: [['pink', 'lowpass', 520, .4, .10, .11, .4]], e: [[.8, 'bird'], [.045, 'sheep'], [.03, 'belfry']] },
  cap: { n: [['pink', 'lowpass', 300, .5, .08, .07, .3]], e: [[2.4, 'cricket'], [.11, 'owl'], [.3, 'twinkle']] },
  bones: { n: [['pink', 'bandpass', 420, 2.2, .26, .09, .7], ['pink', 'bandpass', 930, 7, .10, .13, .85]], e: [[.05, 'eagle'], [.2, 'grit']] },
  fathom: { n: [['brown', 'lowpass', 260, .6, .10, .06, .4], ['pink', 'bandpass', 480, 1.2, .05, .05, .6]], e: [[1.5, 'bubbles'], [.08, 'whale']] },
  fall: { n: [['white', 'highpass', 3800, .3, .015, .17, .7], ['pink', 'bandpass', 600, .6, .07, .1, .5]], e: [[.09, 'bamboo'], [.035, 'temple'], [.2, 'bird']] },
  city: { n: [['white', 'highpass', 2600, .3, .026, .05, .2], ['brown', 'lowpass', 160, .7, .08, .04, .3]], e: [[3, 'drop'], [.16, 'car']] },
  fold: { n: [['pink', 'bandpass', 1500, .5, .10, .12, .6]], e: [[.7, 'rustle'], [.2, 'bird']] },
  hush: { n: [['pink', 'bandpass', 1300, 1.2, .05, .05, .8], ['pink', 'lowpass', 260, .5, .08, .08, .5]], e: [[.28, 'tinkle'], [.05, 'crack']] },
  glass: { n: [['pink', 'lowpass', 700, .4, .06, .16, .8]], e: [[.35, 'lap'], [.16, 'tinkle'], [.05, 'gull']] },
  moon: { n: [['brown', 'lowpass', 150, .8, .13, .07, .35]], e: [[.17, 'radio'], [.30, 'beeps'], [.55, 'clank']] }, // no air, so all of it comes up through the rails or over the radio
  station: { n: [['walla', 'lowpass', 1500, .4, .042, .09, .25], ['brown', 'lowpass', 190, .6, .07, .05, .3], ['pink', 'bandpass', 900, .5, .045, .07, .4]], e: [[.20, 'pea'], [.16, 'farWhistle'], [.34, 'steam'], [.11, 'handbell'], [.22, 'buffers'], [.16, 'porter'], [.10, 'coo']] },
  odd: { n: [['pink', 'bandpass', 520, 4, .15, .13, .85], ['pink', 'bandpass', 1240, 9, .07, .19, .9], ['pink', 'lowpass', 300, .5, .05, .07, .4]], e: [[.18, 'warble'], [.38, 'eep'], [.42, 'party'], [.30, 'gasp'], [.20, 'gulp'], [.10, 'twinkle']] },
  kiln: { n: [['brown', 'lowpass', 130, .8, .17, .09, .5], ['pink', 'bandpass', 300, 1, .07, .2, .7]], e: [[2.6, 'crackle'], [.5, 'plop'], [.05, 'quake']] },
};

export class Sound {
  constructor(ride) { this.ride = ride; this.on = false; this.asleep = false; this.scenes = new Map(); this.f = 0; }

  // ------------------------------------------------------------ switch
  set(on) {
    this.on = on; clearTimeout(this.off); if (on && !this.c) this.build(); if (!this.c) return; const g = this.master.gain, t = this.c.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
    if (on) { if (!this.asleep) this.c.resume(); this.next = 0; g.linearRampToValueAtTime(.9, t + .5); } else { g.linearRampToValueAtTime(0, t + .3); this.off = setTimeout(() => { if (!this.on) this.c.suspend(); }, 700); }
  }
  sleep(b) { this.asleep = b; if (!this.c) return; if (b) this.c.suspend(); else if (this.on) { this.next = 0; this.c.resume(); } }

  // ------------------------------------------------------------ wiring
  build() {
    const c = this.c = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'balanced' }), sr = c.sampleRate, N = (type, o = {}) => { const n = c['create' + type](); for (const k in o) { if (n[k] instanceof AudioParam) n[k].value = o[k]; else n[k] = o[k]; } return n; }; this.N = N;
    this.master = N('Gain', { gain: 0 }); this.master.connect(c.destination); const comp = N('DynamicsCompressor', { threshold: -15, knee: 14, ratio: 4, attack: .004, release: .22 }); const hp = N('BiquadFilter', { type: 'highpass', frequency: 34, Q: .5 }); comp.connect(hp);
    // a soft ceiling, for the odd moment when everything happens at once: nothing changes below .8 of full scale, and nothing gets past .98
    const lid = N('WaveShaper'), low = N('Gain', { gain: .5 }), n = 2049; lid.curve = Float32Array.from({ length: n }, (_, i) => { const x = (i / (n - 1) * 2 - 1) * 2, a = Math.abs(x); return Math.sign(x) * (a < .8 ? a : .8 + .18 * Math.tanh((a - .8) / .18)); }); hp.connect(low); low.connect(lid); lid.connect(this.master);
    // three places to stand: outside in the weather, inside the train, and in the music
    this.air = N('BiquadFilter', { type: 'lowpass', frequency: 17000, Q: .5 }); this.airG = N('Gain'); this.air.connect(this.airG); this.airG.connect(comp); this.airWet = N('Gain', { gain: 0 }); this.hull = N('Gain', { gain: .9 }); this.hull.connect(comp);
    this.tune = N('Gain', { gain: 2 }); this.tune.connect(comp); this.amb = N('Gain', { gain: .9 }); this.amb.connect(this.air);
    // a hall, and a dotted-eighth echo
    const ir = c.createBuffer(2, sr * 2.8 | 0, sr); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let y = 0; for (let i = 0; i < d.length; i++) { const t = i / sr, a = .75 * Math.exp(-t * 2.4) + .10; y += ((rand() * 2 - 1) - y) * a; d[i] = y * Math.exp(-t * 2.1) * Math.min(1, t * 90) * (1 - t / 2.8); } }
    const hall = N('Convolver', { buffer: ir }); this.hall = N('Gain', { gain: 1 }); this.hall.connect(hall); this.airG.connect(this.airWet); this.airWet.connect(this.hall); this.hallOut = N('Gain', { gain: .55 }); hall.connect(this.hallOut); this.hallOut.connect(comp);
    this.echo = N('Gain', { gain: 1 }); const dl = c.createDelay(1.2); dl.delayTime.value = .484; const fb = N('Gain', { gain: .42 }), lp = N('BiquadFilter', { type: 'lowpass', frequency: 2600 }); this.echo.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(this.tune); lp.connect(this.hall);
    // noise to carve things out of
    const noise = (secs, fn) => { const b = c.createBuffer(2, secs * sr | 0, sr); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k), f = fn(); for (let i = 0; i < d.length; i++) d[i] = f(); const n = sr * .05 | 0; for (let i = 0; i < n; i++) { const w = i / n; d[i] = d[i] * w + d[d.length - n + i] * (1 - w); } } return b; };
    this.noise = { white: noise(2.3, () => () => rand() * 2 - 1), pink: noise(4.1, () => { let a = 0, b = 0, d = 0; return () => { const w = rand() * 2 - 1; a = .99765 * a + w * .0990460; b = .96300 * b + w * .2965164; d = .57000 * d + w * 1.0526913; return (a + b + d + w * .1848) * .16; }; }), brown: noise(5.3, () => { let y = 0; return () => { y = (y + (rand() * 2 - 1) * .045) / 1.012; return y * 3.2; }; }) };
    this.instruments(sr);
    // beds that run all the time and only change level
    const loop = (n, type, f, q, out) => { const s = N('BufferSource', { buffer: this.noise[n], loop: true }), b = N('BiquadFilter', { type, frequency: f, Q: q }), g = N('Gain', { gain: 0 }); s.connect(b); b.connect(g); g.connect(out); s.start(0, rand() * 2); return { b, g: g.gain, node: g }; };
    this.chuffA = loop('white', 'bandpass', 760, .75, this.air); this.chuffB = loop('brown', 'lowpass', 210, .8, this.air); this.rail = loop('white', 'bandpass', 2300, 1.6, this.air); this.roll = loop('brown', 'lowpass', 190, .5, this.air);
    this.shipPan = N('StereoPanner'); this.shipPan.connect(this.air); this.ship = loop('brown', 'lowpass', 300, .5, this.shipPan); this.roar = loop('brown', 'lowpass', 160, .4, this.hull); this.jet = loop('pink', 'bandpass', 900, .5, this.air); this.vent = loop('white', 'highpass', 3000, .4, this.hull); this.wind = loop('pink', 'bandpass', 700, .8, this.hull);
    const osc = (type, f, out) => { const o = N('Oscillator', { type, frequency: f }), g = N('Gain', { gain: 0 }); o.connect(g); g.connect(out); o.start(); return { o, g: g.gain }; };
    const sf = N('BiquadFilter', { type: 'bandpass', frequency: 900, Q: 2 }); sf.connect(this.hull); this.servo = osc('sawtooth', 90, sf); this.servo2 = osc('square', 60, sf); this.sub = osc('sine', 41, this.hull); this.sing = [osc('sine', 262, this.hall), osc('sine', 393, this.hall), osc('sine', 526, this.hall)];
    const T = this.ride.train; T.onSeal = () => this.act(() => this.seal()); this.ride.onGate = () => this.act(() => this.gate()); this.ride.onPlunge = down => this.act(() => this.splash(down)); this.ride.onTrip = open => this.act(() => this.trip(open));
    this.k = 0; this.bar = 0; this.next = 0; this.place = null; this.was = {};
  }
  act(fn) { if (this.on && this.c?.state === 'running') fn(); }

  // Struck and plucked instruments are worked out once, sample by sample, then replayed at any pitch
  instruments(sr) {
    const make = (secs, fn) => { const n = secs * sr | 0, b = this.c.createBuffer(1, n, sr), d = b.getChannelData(0); fn(d, n); let p = 0; for (let i = 0; i < n; i++) p = Math.max(p, Math.abs(d[i])); const e = n * .2; for (let i = 0; i < n; i++) d[i] *= .9 / p * Math.min(1, (n - i) / e); return b; };
    const string = (f0, soft, g) => (d, n) => { const b = .42, D = sr / f0 - b, k = Math.floor(D), fr = D - k; let y = 0, pr = 0; const ex = new Float32Array(k + 1); for (let i = 0; i <= k; i++) { y += ((rand() * 2 - 1) - y) * soft; ex[i] = y; } const c = k * .18 | 0; for (let i = 0; i < n; i++) { const x = i <= k ? ex[i] - (i > c ? ex[i - c] * .7 : 0) : 0, r = i > k ? d[i - k] * (1 - fr) + d[i - k - 1] * fr : 0; d[i] = x + g * ((1 - b) * r + b * pr); pr = r; } };
    const struck = (f0, parts, hit = 0) => (d, n) => { for (const [m, a, k] of parts) { const w = TAU * f0 * m / sr, ph = rand() * .3; for (let i = 0; i < n; i++) d[i] += a * Math.sin(w * i + ph) * Math.exp(-k * i / sr); } if (hit) for (let i = 0; i < sr * .012; i++) d[i] += (rand() * 2 - 1) * hit * (1 - i / (sr * .012)); for (let i = 0; i < 60; i++) d[i] *= i / 60; };
    // a crowd: vowel gives three formants and sing the pitch, both from the start of a shout to its end
    const crowd = (secs, long, vowel, sing, mix, quick) => make(secs, (d, n) => { for (const [f0, at, len, size] of [[148, .06, 1.05, .92], [186, .17, .9, .95], [222, 0, 1.2, 1], [294, .10, .85, 1.08], [335, .24, 1.3, 1.12], [412, .02, 1.05, 1.2], [478, .33, 1.2, 1.25]]) { const i0 = at * sr | 0, m = len * long * sr | 0, y = [0, 0, 0, 0, 0, 0], k = [0, 0, 0], R = [.985, .982, .975]; let ph = 0; for (let i = 0; i < m && i0 + i < n; i++) { const u = i / m; if (i % 64 === 0) vowel(u).forEach((f, j) => { k[j] = 2 * R[j] * Math.cos(TAU * f * size / sr); }); ph += f0 * (sing(u) + .012 * Math.sin(TAU * 5.6 * i / sr)) / sr; if (ph > 1) ph -= 1; const x = 1 - 2 * ph + (rand() - .5) * .12, e = Math.min(1, u * quick) * (1 - u) ** 1.3; let s = 0; for (let j = 0; j < 3; j++) { const q = k[j] * y[j] - R[j] * R[j] * y[j + 3] + x * (1 - R[j]); y[j + 3] = y[j]; y[j] = q; s += q * mix[j]; } d[i0 + i] += s * e; } } });
    this.inst = {
      string: [[110, make(2.6, string(110, .45, .9965))], [330, make(1.9, string(330, .6, .9955))]], pizz: [[220, make(.6, string(220, .35, .975))]], koto: [[196, make(2.2, string(196, .85, .9962))]],
      bell: [[660, make(3, struck(660, [[1, 1, 1.6], [2.01, .32, 2.2], [2.76, .30, 3], [5.40, .16, 5], [8.93, .06, 9]]))]], box: [[880, make(1.4, struck(880, [[1, 1, 3.6], [3.01, .22, 7], [6.2, .16, 14]], .10))]],
      marimba: [[220, make(1, struck(220, [[1, 1, 6], [3.93, .34, 16], [9.2, .10, 34]], .12))]], glass: [[440, make(3.2, (d, n) => { for (let i = 0; i < n; i++) { const t = i / sr, a = Math.min(1, t * 7) * Math.exp(-t * 1.25); d[i] = a * (Math.sin(TAU * 440 * t + .5 * Math.sin(TAU * 5 * t)) + .28 * Math.sin(TAU * 881.5 * t) + .10 * Math.sin(TAU * 1323 * t)); } })]],
      temple: [[110, make(5, struck(110, [[1, 1, .7], [2.02, .7, .9], [2.72, .5, 1.3], [4.1, .3, 2], [5.5, .2, 3]], .06))]],
      // the passengers, everyone in their own time: "yay" (or hello), "ooh", "whoa", and everyone clapping
      yay: [[1, crowd(1.9, 1, u => { const g = Math.min(1, u * 6), z = Math.max(0, u - .6) * 2.5; return [290 + 360 * g - 210 * z, 2280 - 520 * g + 280 * z, 2950]; }, u => 1 + .30 * Math.sin(Math.PI * Math.min(1, u * 1.5)) - .22 * u, [1, 1.5, .8], 14)]],
      ooh: [[1, crowd(2.3, 1.45, u => { const g = sstep(.30, .72, u); return [330 + 330 * g, 830 + 300 * g, 2600]; }, u => .86 + .24 * Math.sin(Math.PI * Math.min(1, u * 1.15)) - .10 * u, [1, .7, .25], 5)]], whoa: [[1, crowd(1.5, .95, u => { const g = sstep(.05, .30, u) * (1 - sstep(.5, .95, u)); return [370 + 260 * g, 780 + 330 * g, 2500]; }, u => 1.18 - .42 * u + .10 * Math.sin(u * 40), [1, .8, .35], 11)]],
      claps: [[1, make(3.4, (d, n) => { for (let w = 0; w < 9; w++) { const gap = .17 + .10 * rand(), f = 850 + 1000 * rand(), end = 1.5 + 1.6 * rand(), r = .965, k = 2 * r * Math.cos(TAU * f / sr); for (let t = .05 + rand() * .5; t < end; t += gap * (.92 + .16 * rand())) { const i0 = t * sr | 0, v = (.6 + .4 * rand()) * Math.min(1, (end - t) * 1.6 + .2); let a = 0, b = 0; for (let i = 0; i < sr * .035 && i0 + i < n; i++) { const y = k * a - r * r * b + (rand() * 2 - 1) * Math.exp(-i / (sr * .0045)); b = a; a = y; d[i0 + i] += y * v; } } } })]],
    };
    // somebody on the radio, too far away to make out: one voice, a string of vowels, squeezed through a small loudspeaker
    const VOWELS = [[300, 2250], [640, 1720], [730, 1150], [480, 1050], [340, 900], [560, 1480]], radio = () => make(2.2, (d, n) => { const r = .968, y = [0, 0, 0, 0]; let ph = 0, left = 0, on = 0, e = 0, hp = 0, was = 0, f = [500, 1500], g = [500, 1500], f0 = 120, p = 120, k = [0, 0]; for (let i = 0; i < n; i++) { if (--left <= 0) { on = i < n * .84 && (i < sr * .05 || rand() < .84) ? rr(.55, 1) : 0; left = sr * (on ? rr(.07, .19) : rr(.03, .12)); g = VOWELS[rand() * 6 | 0]; f0 = rr(100, 150) * (1.08 - .2 * i / n); } if (i % 48 === 0) { for (let j = 0; j < 2; j++) { f[j] += (g[j] - f[j]) * .10; k[j] = 2 * r * Math.cos(TAU * f[j] / sr); } p += (f0 - p) * .05; } e += (on - e) * .0035; ph += p / sr; if (ph > 1) ph -= 1; const x = (1 - 2 * ph + (rand() - .5) * .35) * e; let s = 0; for (let j = 0; j < 2; j++) { const q = k[j] * y[j] - r * r * y[j + 2] + x * (1 - r); y[j + 2] = y[j]; y[j] = q; s += q * (j ? 1.5 : 1); } const w = Math.tanh(s * 5) + (rand() - .5) * .05 * (e > .02 ? 1 : 0); d[i] = hp = .955 * (hp + w - was); was = w; } }); for (const i of [0, 1, 2]) this.inst['radio' + i] = [[1, radio()]];
    { const R = 22050, n = R * 7, b = this.c.createBuffer(2, n, R); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let v = 0; v < 8; v++) { const size = [1, 1.12, 1.2, .94][v % 4], base = [104, 208, 236, 126][v % 4] * rr(.9, 1.12), i0 = rand() * n | 0, m = n * .94 | 0, r = .962, y = [0, 0, 0, 0], k = [0, 0], f = [500, 1500]; let g = f, ph = 0, left = 0, on = 0, e = 0, talk = 1, f0 = base, p = base; for (let i = 0; i < m; i++) { if (--left <= 0) { if (rand() < .10) talk = 0; else if (rand() < .3) talk = 1; on = talk && i < m - R * .3 ? rr(.35, 1) : 0; left = R * rr(.06, .20); g = VOWELS[rand() * 6 | 0]; f0 = base * rr(.86, 1.22); } if (i % 32 === 0) { for (let j = 0; j < 2; j++) { f[j] += (g[j] * size - f[j]) * .12; k[j] = 2 * r * Math.cos(TAU * f[j] / R); } p += (f0 - p) * .06; } e += (on - e) * .006; ph += p / R; if (ph > 1) ph -= 1; const x = (1 - 2 * ph + (rand() - .5) * .5) * e; let s = 0; for (let j = 0; j < 2; j++) { const q = k[j] * y[j] - r * r * y[j + 2] + x * (1 - r); y[j + 2] = y[j]; y[j] = q; s += q * (j ? .9 : 1); } d[(i0 + i) % n] += s * .8; } } } this.noise.walla = b; }
    const im = new Float32Array(18), re = new Float32Array(18); [0, 1, .62, .5, .34, .40, .22, .26, .14, .16, .10, .1, .07, .07, .05, .05, .03, .03].forEach((v, i) => { im[i] = v; }); this.reed = this.c.createPeriodicWave(re, im);
  }

  // ------------------------------------------------------------ building blocks
  out(v, pan, bus, t, hall = 0, echo = 0, d = 1) { const g = this.N('Gain', { gain: v }), p = this.N('StereoPanner', { pan: pan.length ? pan[0] : pan }); if (pan.length) { p.pan.setValueAtTime(pan[0], t); for (let i = 1; i < pan.length; i++) p.pan.linearRampToValueAtTime(pan[i], t + d * i / (pan.length - 1)); } g.connect(p); p.connect(bus); for (const [s, a] of [[this.hall, hall], [this.echo, echo]]) if (a > .01) { const h = this.N('Gain', { gain: a }); p.connect(h); h.connect(s); } return g; }
  hit(name, f, t, v, o = {}) { // replay an instrument at frequency f
    const set = this.inst[name], [base, buf] = set.length > 1 && f > 210 ? set[1] : set[0], s = this.N('BufferSource', { buffer: buf }), r = f / base; s.playbackRate.setValueAtTime(r * (o.bend ? 2 ** (o.bend / 12) : 1), t); if (o.bend) s.playbackRate.exponentialRampToValueAtTime(r, t + (o.bt || .09));
    const g = this.out(v, o.pan ?? 0, o.bus || this.tune, t, o.hall ?? .3, o.echo ?? 0); if (o.lp) { const b = this.N('BiquadFilter', { type: 'lowpass', frequency: o.lp }); s.connect(b); b.connect(g); } else s.connect(g); s.start(t); if (o.vib) { const l = this.N('Oscillator', { frequency: 5.4 }), q = this.N('Gain', { gain: r * .010 }); l.connect(q); q.connect(s.playbackRate); l.start(t + .25); l.stop(t + 3); }
  }
  tone(o) { // one oscillator gliding through frequencies o.f over o.d seconds
    const { t, d, v, a = .01, type = 'sine', pan = 0, bus = this.amb, hall = 0, lp, vib } = o, s = this.N('Oscillator', { type }), e = this.out(0, pan, bus, t, hall, o.echo || 0, d), f = [].concat(o.f); s.frequency.setValueAtTime(f[0], t); f.slice(1).forEach((x, i) => s.frequency.exponentialRampToValueAtTime(x, t + d * (i + 1) / (f.length - 1)));
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + a); if (o.hold) e.gain.setValueAtTime(v, t + d - o.hold); e.gain.exponentialRampToValueAtTime(1e-4, t + d); e.gain.linearRampToValueAtTime(0, t + d + .01); if (lp) { const b = this.N('BiquadFilter', { type: o.lt || 'lowpass', frequency: lp, Q: o.q || .7 }); s.connect(b); b.connect(e); } else s.connect(e);
    if (vib) { const l = this.N('Oscillator', { frequency: vib[0] }), q = this.N('Gain', { gain: vib[1] }); l.connect(q); q.connect(s.frequency); l.start(t); l.stop(t + d); } s.start(t); s.stop(t + d + .03);
  }
  burst(o) { // a puff of filtered noise
    const { t, d, v, a = .004, n = 'white', type = 'bandpass', q = 1, pan = 0, bus = this.amb, hall = 0 } = o, s = this.N('BufferSource', { buffer: this.noise[n], loop: true }), b = this.N('BiquadFilter', { type, Q: q }), e = this.out(0, pan, bus, t, hall, 0, d), f = [].concat(o.f); b.frequency.setValueAtTime(f[0], t); f.slice(1).forEach((x, i) => b.frequency.exponentialRampToValueAtTime(x, t + d * (i + 1) / (f.length - 1)));
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + a); e.gain.exponentialRampToValueAtTime(1e-4, t + d); e.gain.linearRampToValueAtTime(0, t + d + .01); s.connect(b); b.connect(e); s.start(t, rand() * 2); s.stop(t + d + .03);
  }
  brass(t, m, d, v, pan, lp, bus = this.tune) { const f = hz(m), o = { t, pan, bus, hall: .5, type: 'sawtooth' }; this.tone({ ...o, d, v, a: .03, hold: d * .4, f: [f * .984, f, f, f], lp, q: .6, ...(d > .4 ? { vib: [5.3, f * .005] } : {}) }); this.tone({ ...o, d: Math.min(d, .22), v: v * .55, a: .016, f: f * 1.003, lp: lp * 2.1, q: .5 }); }
  steamWhistle(t, k, d, v, pan) { for (const n of [0, 3, 7, 10]) { const f = hz(k + n); this.tone({ t, d: d + .1, v, a: .03, hold: .1, f: [f * .92, f, f * 1.004, f * .97], type: 'triangle', bus: this.amb, pan, hall: .9 }); } this.burst({ t, d: d + .1, v: v * .8, a: .02, f: 3200, q: .7, bus: this.amb, pan, hall: .4 }); }
  drum(t, v, f = 58, bus = this.tune) { this.tone({ t, d: .42, v, f: [f * 2.3, f, f * .94], a: .003, bus, hall: .22 }); this.burst({ t, d: .05, v: v * .25, f: 900, q: .7, bus }); }
  pad(kind, notes, t, d, v, hall) {
    const N = this.N, e = this.out(0, 0, this.tune, t, hall, 0), a = Math.min(1.5, d * .4), r = 1.7; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + a); e.gain.setValueAtTime(v, t + d); e.gain.linearRampToValueAtTime(0, t + d + r);
    let into = e; if (kind === 'choir') { into = N('Gain'); for (const [f, q, g] of [[620, 5, 1], [1080, 7, .55], [2700, 9, .18]]) { const b = N('BiquadFilter', { type: 'bandpass', frequency: f, Q: q }), w = N('Gain', { gain: g * 2.2 }); into.connect(b); b.connect(w); w.connect(e); } const lo = N('BiquadFilter', { type: 'lowpass', frequency: 420 }), w = N('Gain', { gain: .5 }); into.connect(lo); lo.connect(w); w.connect(e); } else { into = N('BiquadFilter', { type: 'lowpass', frequency: kind === 'warm' ? 620 : 1700, Q: .6 }); if (kind === 'warm') { into.frequency.setValueAtTime(420, t); into.frequency.linearRampToValueAtTime(980, t + d * .7); into.frequency.linearRampToValueAtTime(420, t + d + r); } into.connect(e); }
    notes.forEach((m, i) => { for (const s of kind === 'flute' ? [0] : [-1, 1]) { const o = N('Oscillator'); if (kind === 'reed') o.setPeriodicWave(this.reed); else o.type = kind === 'flute' ? 'triangle' : 'sawtooth'; o.frequency.value = hz(m); o.detune.value = s * (kind === 'reed' ? 5 : 8) + rr(-2, 2); const p = N('StereoPanner', { pan: clamp(s * .5 + (i - 1) * .16, -1, 1) }); o.connect(p); p.connect(into); o.start(t); o.stop(t + d + r + .05); if (kind === 'flute') { const l = N('Oscillator', { frequency: 4.7 }), q = N('Gain', { gain: hz(m) * .007 }); l.connect(q); q.connect(o.frequency); l.start(t + .5); l.stop(t + d + r); } } });
  }

  // ------------------------------------------------------------ the tune
  compose(id, seed) {
    const s = SCORES[id] || SCORES.space, r = new Rng(seed * 977 + id.length * 31 + id.charCodeAt(0)), n = s.sc.length, bar = s.bar || 16, W = [1, .06, .34, .10, .72, .06, .40, .16, .88, .06, .36, .12, .62, .10, .46, .2];
    const phrase = () => { let at = r.int(0, 2) * 2; const out = []; for (let i = 0; i < bar * 2; i++) { if (r.next() > s.dens * 1.45 * W[i % bar % 16]) { out.push(null); continue; } const strong = i % 4 === 0; at = clamp(at + r.pick([-2, -1, -1, 0, 1, 1, 2, 3]), -3, n + 2); if (strong) at = [0, 2, 4, n, n + 2, -3].reduce((a, b) => Math.abs(b - at) < Math.abs(a - at) ? b : a); out.push(at); } if (out.every(x => x === null)) out[0] = 0; return out; };
    const A = phrase(), B = phrase(), A2 = A.map((x, i) => i > bar && x !== null && r.next() < .5 ? x + r.pick([-1, 1, 2]) : x); return { ...s, id, bar, form: [A, A2, B, A2], n };
  }
  note(m, deg) { const n = m.n, k = Math.floor(deg / n), i = deg - k * n; return m.key + m.sc[i] + 12 * k; }
  step(t, d) {
    const m = this.m; if (!m) return; const i = this.k % m.bar, b = Math.floor(this.k / m.bar), root = m.prog[b % m.prog.length], st = m.n > 5 ? [0, 2, 4] : [0, 2, 3], ch = st.map(x => this.note(m, root + x)), swing = i % 2 ? d * .10 : 0, tt = t + swing, H = .34, E = m.echo; this.chord = ch;
    // pads move with the chords
    if (i === 0 && m.pad !== 'none' && (m.prog[(b - 1 + m.prog.length) % m.prog.length] !== root || b % 2 === 0 || this.fresh)) { const same = m.prog[(b + 1) % m.prog.length] === root && b % 2 === 0, L = m.bar * d * (same ? 2 : 1); const v = m.pad === 'flute' ? [ch[2] + 12] : [ch[0], ch[1] + 12, ch[2], ...(m.pad === 'choir' ? [ch[0] + 12] : [])]; this.pad(m.pad, v, t, L * .92, m.padV, .5); this.fresh = false; }
    // tune
    const ph = m.form[Math.floor(b / 2) % 4], x = ph[(b % 2) * m.bar + i];
    if (x !== null && x !== undefined && b > 0) { const p = this.note(m, root + x) + m.oct, v = (i % 4 === 0 ? .30 : .22) * rr(.85, 1.1), pan = Math.sin(this.k * .7) * .35; this.lead(m, p, tt, v, pan, d, H, E); }
    // accompaniment
    const L = this.note(m, root), lo = L > 50 ? L - 24 : L - 12, five = this.note(m, root + (m.n > 5 ? 4 : 3)) - 12;
    switch (m.comp) {
      case 'oompah': if (i % 8 === 0) this.hit('string', hz(i ? five : lo + 12), t, .34, { lp: 900, hall: .1 }); if (i % 8 === 4) ch.forEach((q, j) => this.hit('string', hz(q + 12), t + j * .011, .13, { pan: -.3 + j * .2, hall: .2 })); break;
      case 'marimba': if ([0, 3, 6, 10, 13].includes(i)) this.hit('marimba', hz(ch[(i * 2 + b) % 3] + (i % 3 ? 12 : 0)), tt, .17, { pan: i % 2 ? .4 : -.4, hall: .4, echo: .15 }); if (i === 0) this.hit('marimba', hz(lo), t, .34); break;
      case 'drone': if (i === 0) { this.hit('string', hz(lo), t, .42, { lp: 700, hall: .3 }); this.hit('string', hz(five), t + .02, .2, { lp: 900, hall: .3 }); } if (i === 10 && b % 2) this.hit('string', hz(five + 12), t, .16, { bend: -2, bt: .16, hall: .5, vib: 1 }); break;
      case 'harp': if (i % 2 === 0) { const q = [0, 1, 2, 3, 4, 3, 2, 1][i / 2]; this.hit('string', hz(this.note(m, root + q * 2) + 12), tt, .10 + (i === 0 ? .06 : 0), { pan: -.5 + q * .25, hall: .6, echo: .25, lp: 2400 }); } break;
      case 'koto': if (i === 0) this.hit('koto', hz(L), t, .42, { hall: .35 }); if (i === 6 || i === 8) this.hit('koto', hz(ch[1] + 12), tt, .24, { hall: .4, pan: .25 }); if (i === 14 && b % 4 === 3) for (let j = 0; j < 7; j++) this.hit('koto', hz(this.note(m, 9 - j) + 12), t + j * .05, .10, { hall: .5, pan: .5 - j * .14 }); break;
      case 'pulse': if (i % 2 === 0) this.tone({ t, d: d * 1.7, v: .20, f: hz(lo > 40 ? lo - 12 : lo), type: 'sawtooth', lp: 260 + 200 * (i % 8 === 6), bus: this.tune }); this.tone({ t: tt, d: d * 1.5, v: .034, f: hz(ch[[0, 1, 2, 1][i % 4]] + 24 + (i % 8 > 5 ? 12 : 0)), type: 'sawtooth', lp: 1500 + 900 * Math.sin(this.k * .06), q: 5, bus: this.tune, pan: i % 2 ? .45 : -.45, echo: .25, hall: .15 }); if (i % 8 === 0) this.drum(t, .30, 50); if (i % 8 === 4) this.burst({ t, d: .16, v: .055, f: 1900, q: .6, bus: this.tune, hall: .4 }); break;
      case 'pizz': if (i % 4 === 0) this.hit('pizz', hz(i % 8 ? ch[1 + (i > 8)] : lo + 12), t, i % 8 ? .22 : .34, { pan: i % 8 ? .3 : -.1, hall: .25 }); if (i % 8 === 6) this.hit('pizz', hz(ch[2] + 12), tt, .14, { pan: .4, hall: .3 }); break;
      case 'waltz': if (i === 0) this.hit('string', hz(lo + (lo < 34 ? 12 : 0)), t, .36, { lp: 700, hall: .3 }); if (i === 4) [...ch, this.note(m, root + 6)].forEach((q, j) => this.hit('string', hz(q + 12), t + j * .008, .11, { lp: 1500, pan: -.3 + j * .2, hall: .45 })); break;
      case 'drums': { const v = [.44, 0, 0, .22, 0, 0, .34, 0, .16, 0, .30, 0, .36, 0, .18, .12][i]; if (v) this.drum(t, v, i % 8 === 0 ? 48 : 66); if (i % 4 === 2) this.hit('marimba', hz(ch[(i >> 2) % 3]), tt, .16, { pan: i % 8 ? .45 : -.45, hall: .3 }); break; }
      case 'works': if (i % 2 === 0) this.tone({ t, d: d * 1.6, v: i % 8 ? .11 : .20, f: hz(lo < 34 ? lo + 12 : lo), type: 'triangle', lp: 520, bus: this.tune }); if (i === 4 || i === 12 || (i === 15 && b % 2)) this.hit('bell', hz(ch[2] + 24 + (i > 12 ? 5 : 0)), t, .045, { pan: i > 8 ? .55 : -.55, hall: .6, echo: .2 }); if (i % 4 === 2) this.hit('string', hz(ch[(i >> 2) % 3] + 12), tt, .15, { pan: i % 8 > 4 ? .35 : -.35, hall: .5, echo: .25, lp: 2300 }); if (i === 0 || (i === 10 && b % 2)) this.drum(t, i ? .16 : .27, 50); break;
      case 'band': if (i % 8 === 0) { this.brass(t, i ? five - (five > 50 ? 12 : 0) : lo, d * 3.2, .20, -.15, 470); this.drum(t, i ? .18 : .28, 50); } if (i % 8 === 4) ch.forEach((q, j) => this.brass(t, q, d * 1.7, .046, -.45 + j * .35, 1300)); if (i % 8 === 4 || (b % 2 && i > 13)) this.burst({ t: tt, d: .13, v: .05, f: 2100, q: .7, bus: this.tune, hall: .4, pan: .2 }); if (i === 0 && b % 4 === 0) this.burst({ t, d: 1.5, v: .03, type: 'highpass', f: [6500, 4200], q: .5, bus: this.tune, hall: .4 }); break; // tuba, horns, side drum, and a cymbal now and then
      case 'wonky': if (i === 0 || i === 4 || i === 8) this.hit('pizz', hz(i === 4 ? five : lo + 12), t, i ? .28 : .38, { hall: .2, pan: -.1, ...(i === 8 ? { bend: -3, bt: .11 } : {}) }); if (i === 2 || i === 6 || i === 10 || i === 12) ch.forEach((q, j) => this.hit('marimba', hz(q + 12), tt + j * .012, i === 12 ? .10 : .135, { pan: -.4 + j * .4, hall: .3, echo: .12 })); if (i === 0 && b % 2 === 0) this.drum(t, .20, 46); if (i === 12 && b % 4 === 3) this.tone({ t, d: .5, v: .11, a: .008, f: [hz(lo + 12), hz(lo + 26), hz(lo + 19)], type: 'triangle', vib: [17, 12], bus: this.tune, hall: .4, pan: .3 }); break; // seven in a bar, like something with one leg too many
      case 'gallop': if (i % 4 !== 1) this.hit('string', hz(i % 4 ? five : lo + 12), t, i % 4 ? .17 : .32, { lp: 1100, hall: .3, pan: i % 4 ? .2 : -.1 }); if (i % 8 === 0) this.drum(t, .26, 52); if (i % 8 === 4) this.hit('string', hz(ch[1] + 12), t, .15, { hall: .4, pan: .3 }); break;
      case 'row': if (i % 8 === 0) { this.drum(t, .36, 44); this.hit('string', hz(lo), t, .36, { lp: 700, hall: .3 }); } if (i % 8 === 4) ch.forEach((q, j) => this.hit('string', hz(q + 12), t + j * .014, .13, { pan: -.3 + j * .25, hall: .35 })); if (i === 14) this.drum(t, .16, 60); break;
      case 'stars': if (i % 2 === 0) { const q = (i / 2 + (b % 2) * 3) % 8; this.hit(i % 4 ? 'glass' : 'bell', hz(this.note(m, root + q) + 24), t, .075, { pan: Math.sin(q * 1.9) * .7, hall: .7, echo: .4 }); } if (i === 0) this.tone({ t, d: m.bar * d * 1.1, v: .15, a: .6, f: hz(lo), bus: this.tune, hall: .2, hold: .8 }); break;
    }
  }
  lead(m, p, t, v, pan, d, hall, echo) {
    const f = hz(p), o = { pan, hall, echo }; if (m.lead === 'slide') this.hit('string', f, t, v * 1.15, { ...o, bend: rand() < .5 ? -2 : -1, bt: .14, vib: 1, lp: 2600 }); else if (m.lead === 'saw') this.tone({ t, d: d * 4.5, v: v * .26, f, type: 'sawtooth', lp: 1700, q: 2, bus: this.tune, a: .02, vib: [5, f * .006], ...o });
    else if (m.lead === 'theremin') { const g = this.hand && t - this.hand[1] < d * 10 ? this.hand[0] : f * .92, L = d * 4.6, q = { t, d: L, a: .07, hold: L * .3, bus: this.tune, ...o }; this.hand = [f, t]; this.tone({ ...q, v: v * .42, f: [g, f, f, f, f, f], vib: [5.8, f * .014] }); this.tone({ ...q, v: v * .10, f: [g * 2, f * 2, f * 2, f * 2, f * 2, f * 2], type: 'triangle', vib: [5.8, f * .028] }); }
    else if (m.lead === 'brass') { this.brass(t, p, d * 3.3, v * .34, pan * .5 - .15, 1900); this.brass(t, p - 12, d * 3.3, v * .20, .3, 1050); }
    else if (m.id === 'fall') { this.hit('koto', f, t, v * 1.35, { ...o, bend: rand() < .3 ? 1 : 0 }); } else this.hit(m.lead, f, t, v * (m.lead === 'bell' ? .62 : m.lead === 'box' ? .8 : m.lead === 'glass' ? .75 : 1), o);
  }

  // ------------------------------------------------------------ moments
  whistle(soft) { this.act(() => {
    const t = this.c.currentTime + .02, m = this.m, k = m ? 64 + (m.key % 12 + 8) % 12 - 4 : 64, minor = m && m.sc[2] === 3, notes = [0, minor ? 3 : 4, 7, 9, 12];
    for (const [at, d] of soft ? [[0, .85]] : [[0, .20], [.32, .95]]) { notes.forEach((n, i) => { const f = hz(k + n); for (const [type, v] of [['triangle', .058], ['sine', .05]]) this.tone({ t: t + at, d: d + .12, v: v * (soft ? .7 : 1), a: .045, hold: .16, f: [f * .93, f, f * 1.004, f, f * .965], type, bus: this.air, pan: (i - 2) * .12, hall: .35 }); this.burst({ t: t + at, d: d + .1, v: .020, a: .03, f, q: 9, bus: this.air, hall: .2 }); }); this.burst({ t: t + at, d: d + .15, v: .030, a: .02, f: 3400, q: .6, bus: this.air }); }
  }); }
  // things met on the way: a whale's song, a run up the scale, something large going by, a horse, a sea horn, old timber
  song(t, f, d, v, pan) { const g = [1, 1.7, 1.35, 2.3, .9], o = { t, d, a: d * .2, hold: d * .15, pan, bus: this.hull, hall: .9, echo: .2 }; this.tone({ ...o, v, f: g.map(x => f * x), vib: [4.6, f * .03] }); this.tone({ ...o, v: v * .30, f: g.map(x => f * 2 * x), vib: [4.6, f * .06] }); this.tone({ ...o, v: v * .16, f: g.map(x => f * x), type: 'sawtooth', lp: f * 6, lt: 'bandpass', q: 1.4, vib: [4.6, f * .03] }); }
  run(t, n, gap, from, inst, v, p0, p1, up = 1) { for (let i = 0; i < n; i++) this.hit(inst, hz(this.note(this.m, from + i * up) + 24), t + i * gap, v * (.75 + .5 * i / n), { bus: this.hull, pan: lerp(p0, p1, i / (n - 1)), hall: .8, echo: .15 }); }
  rush(t, d, v, pan, f) { this.burst({ t, d, v, a: d * .42, n: 'pink', f, q: .9, bus: this.hull, hall: .35, pan }); this.burst({ t, d, v: v * .9, a: d * .42, n: 'brown', type: 'lowpass', f: f.map(x => x * .35), q: .7, bus: this.hull, pan }); }
  neigh(t, pan) { const o = { t, d: 1.3, a: .05, hold: .25, bus: this.hull, hall: .7, echo: .15, pan }; this.tone({ ...o, v: .15, f: [560, 1120, 1060, 900, 690, 430], type: 'sawtooth', lp: 1500, lt: 'bandpass', q: .9, vib: [12.5, 70] }); this.tone({ ...o, v: .05, f: [1120, 2240, 2120, 1800, 1380, 860], type: 'triangle', vib: [12.5, 140] }); this.burst({ t: t + 1.25, d: .42, v: .06, a: .05, f: [1500, 700], q: .8, bus: this.hull, hall: .4, pan }); }
  horn(t, pan) { const k = hz(this.m.key - 12); for (const [r, v] of [[1, .15], [1.5, .07], [2, .05]]) this.tone({ t, d: 1.7, v, a: .16, hold: .5, f: [k * r * .94, k * r, k * r, k * r * .98], type: 'sawtooth', lp: 620, q: 1.2, vib: [4.2, k * r * .006], bus: this.hull, hall: .7, echo: .2, pan }); }
  creak(t, pan) { this.tone({ t, d: .62, v: .10, a: .12, hold: .1, f: [92, 128, 104, 141], type: 'sawtooth', lp: 1050, lt: 'bandpass', q: 7, vib: [31, 16], bus: this.hull, hall: .4, pan }); }
  howl(t) { const o = { t, d: 1.35, a: .14, hold: .35, bus: this.hull, hall: .5, pan: -.12, f: [330, 600, 640, 610, 400], vib: [5.6, 8] }; this.tone({ ...o, v: .12, type: 'sawtooth', lp: 900, lt: 'bandpass', q: 1.2 }); this.tone({ ...o, v: .07, type: 'triangle' }); }
  spray(k) { const t = this.c.currentTime; this.burst({ t, d: 1.5, v: .30 * k, a: .03, f: [600, 4200, 1500], q: .4, n: 'pink', bus: this.hull, hall: .5 }); if (k > .6) this.drum(t, .30, 40, this.hull); }
  chip() { const t = this.c.currentTime, f = rr(.85, 1.2), pan = rr(-.6, .6); this.burst({ t, d: .016, v: .15, a: .001, f: 5200 * f, q: 1.6, bus: this.hull, hall: .25, pan }); this.tone({ t, d: .16, v: .055, a: .001, f: [3100 * f, 2960 * f], type: 'triangle', bus: this.hull, hall: .4, pan }); }
  hoof() { const t = this.c.currentTime, f = rr(.92, 1.08), pan = .35 * this.ride.leg.meet.side; this.tone({ t, d: .09, v: .17, a: .002, f: [430 * f, 170 * f], type: 'triangle', bus: this.hull, hall: .3, pan }); this.burst({ t, d: .03, v: .12, a: .001, f: 1700 * f, q: 1.3, bus: this.hull, hall: .3, pan }); this.hit('glass', hz(this.note(this.m, rand() * 5 | 0) + 24), t, .035, { bus: this.hull, hall: .8, pan }); }
  voices(mood) { const t = this.c.currentTime, [k, v] = { hail: ['yay', .15], duck: ['whoa', .24], awe: ['ooh', .21], reach: ['ooh', .18] }[mood] || []; if (k) this.hit(k, rr(.96, 1.04), t + .08, v, { bus: this.hull, hall: .35 }); }
  hail(t, s = 1) { const k = this.m ? 55 + this.m.key % 12 : 60; for (const [at, d, up, v] of [[0, .24, 0, .05], [.31, .60, 0, .06], [1.10, .18, 5, .05], [1.34, .65, 5, .06]]) [0, 4, 7, 11].forEach((n, i) => { const f = hz(k + n + up); this.tone({ t: t + at, d: d + .15, v, a: .05, hold: .2, f: [f * .95, f, f, f * .97], type: 'triangle', bus: this.hull, pan: up ? -.1 : .55 * s, hall: .9, echo: .2 }); }); }
  seal() { const t = this.c.currentTime; this.drum(t, .5, 44, this.hull); this.burst({ t, d: 1.5, v: .16, f: [5200, 1800], q: .5, bus: this.hull, a: .02, hall: .2 }); [784, 1175, 1568, 2349].forEach((f, i) => this.hit('bell', f, t + .04 + i * .018, .07, { bus: this.hull, hall: .7, pan: (i - 1.5) * .4 })); }
  trip(open) { // a rush of air and a platform chime as the hoop shuts on the train; the air again as it opens somewhere else
    const t = this.c.currentTime + .02, m = this.m, k = 72 + (m ? m.key % 12 : 0), third = m && m.sc[2] === 3 ? 15 : 16;
    if (open) { this.gn = 8; this.burst({ t, d: 1.7, v: .22, a: .22, f: [380, 2600, 260], q: .8, n: 'pink', bus: this.hull, hall: .6 }); return; }
    this.burst({ t, d: .8, v: .20, a: .42, f: [260, 2200, 700], q: .9, n: 'pink', bus: this.hull, hall: .4 }); [0, 7, third].forEach((n, i) => this.hit('bell', hz(k + n), t + .34 + i * .17, .13, { bus: this.hull, hall: .6, pan: (i - 1) * .25 }));
  }
  gate() { const t = this.c.currentTime, m = this.m, up = this.ride.S < this.ride.leg.approach; this.gn = up ? (this.gn || 0) + 1 : (this.gn || 0) - 1; const S = [0, 2, 4, 7, 9], k = clamp(this.gn, 0, 14), f = hz((m ? 60 + m.key % 12 : 60) + S[k % 5] + 12 * Math.floor(k / 5)); this.hit('bell', f, t, .15, { bus: this.hull, hall: .7, echo: .25 }); this.hit('bell', f * 2, t + .03, .05, { bus: this.hull, hall: .8 }); this.burst({ t, d: .55, v: .13, a: .07, f: [500, 2600, 420], q: 1.1, n: 'pink', bus: this.hull, hall: .3 }); }
  // the rocket truck: a pip of its whistle, the buffers meeting with the slack running out of every coupling up the train, and letting go
  pip(at, v, fall = 0) { const t = this.c.currentTime + at, k = 76 + (this.m ? this.m.key % 12 : 4) % 6; for (const [q, d] of [[0, .11], [.19, .20]]) { [0, 4].forEach(n => { const f = hz(k + n) * 2 ** (-fall / 12); this.tone({ t: t + q, d: d + .06, v, a: .012, hold: .05, f: [f * .94, f, f * .985], type: 'triangle', bus: this.air, hall: .4, pan: -.1 }); }); this.burst({ t: t + q, d: d + .05, v: v * .6, a: .01, f: hz(k + 12), q: 4, bus: this.air, hall: .2 }); } }
  couple() {
    const t = this.c.currentTime, b = this.air; this.drum(t, .55, 47, this.hull); this.burst({ t, d: .10, v: .34, f: [2700, 800], q: .8, bus: b, hall: .3 }); for (const [f, v, d] of [[311, .085, .9], [523, .055, .7], [1187, .036, .5], [1733, .022, .35]]) this.tone({ t: t + .004, d, v, a: .002, f, type: 'triangle', bus: b, hall: .35 });
    for (let i = 0; i < 5; i++) { const q = t + .12 + i * .08, v = .78 ** i; this.burst({ t: q, d: .05, v: .15 * v, f: 1450 + i * 150, q: 1.6, bus: b, hall: .2 }); this.tone({ t: q, d: .14, v: .16 * v, a: .002, f: [150, 86], bus: b, hall: .1 }); } this.burst({ t: t + .5, d: 1.3, v: .055, a: .05, type: 'highpass', f: [5200, 2400], q: .5, bus: b, hall: .15 });
  }
  uncouple() { const t = this.c.currentTime, b = this.air; this.burst({ t, d: .06, v: .22, f: [3200, 1300], q: 1.2, bus: b, hall: .25 }); for (const [f, v] of [[466, .06], [1046, .035], [1568, .02]]) this.tone({ t, d: .5, v, a: .002, f, type: 'triangle', bus: b, hall: .35 }); this.tone({ t: t + .02, d: .16, v: .16, a: .002, f: [140, 80], bus: b }); this.burst({ t: t + .08, d: .9, v: .05, a: .03, type: 'highpass', f: [5600, 2600], q: .5, bus: b, hall: .15 }); this.pip(1.5, .055, .5); }
  // the passengers
  hooray() { const t = this.c.currentTime; this.hit('yay', rr(.97, 1.03), t + .12, .30, { bus: this.hull, hall: .3 }); this.hit('claps', rr(.95, 1.05), t + .75, .42, { bus: this.hull, hall: .25 }); }
  bark() { const t = this.c.currentTime, f = rr(.94, 1.06), o = { bus: this.hull, pan: -.12, hall: .25 }; this.tone({ t, d: .13, v: .30, a: .006, f: [350 * f, 690 * f, 390 * f], type: 'sawtooth', lp: 1150, lt: 'bandpass', q: 1.1, ...o }); this.tone({ t, d: .10, v: .10, a: .006, f: [700 * f, 1380 * f, 800 * f], type: 'triangle', ...o }); this.burst({ t, d: .055, v: .15, f: 1900, q: .8, ...o }); }
  shutter() { const t = this.c.currentTime; for (const [q, f] of [[0, 4600], [.05, 3300]]) this.burst({ t: t + q, d: .018, v: .16, a: .001, f, q: 1.2, bus: this.hull, hall: .1 }); }
  splash(down) { const t = this.c.currentTime; this.burst({ t, d: 1.7, v: .5, a: .015, f: down ? [2600, 260] : [500, 5200], q: .4, n: 'pink', bus: this.hull, hall: .35 }); this.drum(t, .5, 40, this.hull); for (let i = 0; i < 14; i++) this.bubble(t + .2 + rand() * 1.3, .03); }
  ignite() { const t = this.c.currentTime; this.drum(t, .7, 36, this.hull); this.burst({ t, d: 1.6, v: .42, a: .03, f: [140, 900, 300], q: .5, n: 'pink', bus: this.hull, hall: .3 }); if (this.chord) this.pad('choir', [this.chord[0] - 12, this.chord[0], this.chord[2], this.chord[0] + 12, this.chord[1] + 12], t + .1, 5.5, .10, .7); }
  // the moon base: a ship sets down, or lights its engine; the train bursts through a film of air and into a garden, and out again
  passing(what, t, pan) { PASSING[what](this, t, pan); }
  touchdown(pan) { const t = this.c.currentTime; this.drum(t, .42, 38, this.hull); this.burst({ t, d: 1.1, v: .16, a: .01, f: [420, 120], q: .6, n: 'brown', type: 'lowpass', bus: this.hull, pan }); this.radio(t + .5, 0); this.hit('yay', rr(.97, 1.03), t + .35, .16, { bus: this.hull, hall: .3 }); this.hit('claps', rr(.95, 1.05), t + .7, .26, { bus: this.hull, hall: .25 }); }
  liftoff(pan) { const t = this.c.currentTime; this.drum(t, .20, 34, this.hull); this.burst({ t, d: 2.6, v: .17, a: .25, f: [90, 240, 110], q: .5, n: 'brown', type: 'lowpass', bus: this.hull, pan }); }
  film(out) { const t = this.c.currentTime; this.burst({ t, d: .9, v: .26, a: .05, f: out ? [3000, 900, 240] : [240, 1500, 3800], q: .7, n: 'pink', bus: this.hull, hall: .5 }); this.tone({ t, d: .30, v: .20, a: .004, f: out ? [210, 90] : [90, 250], bus: this.hull, hall: .4 }); this.run(t + .04, 7, .055, out ? 9 : 2, 'glass', .075, -.6, .6, out ? -1 : 1); if (!out) { this.hit('ooh', rr(.97, 1.03), t + .25, .17, { bus: this.hull, hall: .5 }); for (let i = 0; i < 9; i++) this.happen('bird', t + .25 + i * .30 + rand() * .15, this.hull); } }
  radio(t, pan) { const r = rr(.90, 1.16), o = { bus: this.hull, pan, hall: .06 }, d = 1.92 / r; this.tone({ t, d: .19, v: .020, a: .004, hold: .05, f: 2525, ...o }); this.hit('radio' + (rand() * 3 | 0), r, t + .25, .19, { ...o, lp: 2700 }); this.tone({ t: t + .25 + d, d: .19, v: .016, a: .004, hold: .05, f: 2475, ...o }); }
  bubble(t, v) { const f = rr(260, 700); this.tone({ t, d: rr(.05, .11), v, f: [f, f * rr(1.6, 2.4)], a: .006, pan: rr(-.8, .8), hall: .2, bus: this.amb }); }

  // now-and-then sounds that belong to one world; o is that world's own mixer channel
  happen(kind, t, o, p = rr(-.85, .85), k = 1) {
    switch (kind) {
      case 'bird': { const f = rr(2500, 4300), n = 2 + rand() * 4 | 0, up = rr(.8, 1.45), g = rr(.08, .15); for (let i = 0; i < n; i++) this.tone({ t: t + i * g, d: rr(.05, .1), v: .035, f: [f * rr(.94, 1.06), f * up, f * rr(.9, 1.2)], pan: p, bus: o, hall: .25 }); break; }
      case 'sheep': { const f = rr(270, 380); this.tone({ t, d: .62, v: .07, a: .05, f: [f * .95, f, f * .9], type: 'sawtooth', lp: 1150, lt: 'bandpass', q: 1.6, vib: [8.5, f * .06], pan: p, bus: o, hall: .3 }); break; }
      case 'belfry': [0, .9, 1.8].forEach((q, i) => this.hit('temple', [392, 330, 262][i], t + q, .05, { pan: p, bus: o, hall: .7 })); break;
      case 'cricket': { const f = rr(3900, 4700); for (let i = 0; i < 3; i++) this.tone({ t: t + i * .055, d: .042, v: .013, a: .012, f, pan: p, bus: o }); break; }
      case 'owl': [0, .42, .62].forEach((q, i) => this.tone({ t: t + q, d: i ? .26 : .3, v: .05, a: .05, f: [350, 385, 340], pan: p, bus: o, hall: .6 })); break;
      case 'twinkle': case 'tinkle': { const m = this.m; if (m) for (let i = 0; i < 3; i++) this.hit('bell', hz(this.note(m, (rand() * m.n | 0)) + 36 - (m.key > 55 ? 12 : 0)), t + i * rr(.05, .16), .035, { pan: p, bus: o, hall: .8 }); break; }
      case 'eagle': this.tone({ t, d: .85, v: .035, a: .03, f: [2300, 2850, 2500, 1900], type: 'triangle', vib: [27, 90], pan: p, bus: o, hall: .8 }); break;
      case 'grit': this.burst({ t, d: rr(.5, 1.2), v: .03, a: .3, f: rr(2500, 5200), q: .8, pan: p, bus: o }); break;
      case 'bubbles': for (let i = 0; i < 5; i++) this.bubble(t + rand() * .5, .022); break;
      case 'whale': { const f = rr(105, 170); this.tone({ t, d: 3.6, v: .17, a: .7, f: [f, f * 1.7, f * 1.35, f * 2.3, f * .9], vib: [4.5, 3], pan: p, bus: o, hall: .9 }); this.tone({ t: t + .1, d: 3.4, v: .05, a: .8, f: [f * 2, f * 3.4, f * 2.7, f * 4.6, f * 1.8], pan: p, bus: o, hall: .9 }); break; }
      case 'bamboo': this.hit('marimba', 296, t, .16, { pan: p, bus: o, hall: .7 }); this.burst({ t, d: .03, v: .08, f: 1300, q: 2, pan: p, bus: o, hall: .5 }); break;
      case 'temple': this.hit('temple', 98, t, .16, { pan: p, bus: o, hall: .8 }); break;
      case 'drop': this.tone({ t, d: .05, v: .013, f: [rr(1400, 2600), rr(2200, 3400)], pan: p, bus: o, hall: .4 }); break;
      case 'car': this.burst({ t, d: 1.9, v: .10, a: .8, f: [280, 900, 200], q: 1.3, n: 'pink', pan: p, bus: o, hall: .2 }); break;
      case 'rustle': for (let i = 0; i < 9; i++) this.burst({ t: t + i * rr(.012, .05), d: rr(.015, .06), v: rr(.01, .04), f: rr(2600, 6500), q: 1.4, pan: p, bus: o }); break;
      case 'crack': this.burst({ t, d: .09, v: .10, f: [4200, 700], q: 1, pan: p, bus: o, hall: .9 }); this.tone({ t, d: .7, v: .05, f: [900, 160], pan: p, bus: o, hall: .9 }); break;
      case 'lap': this.burst({ t, d: 1.1, v: .045, a: .4, f: [340, 900, 420], q: .7, n: 'pink', pan: p, bus: o }); break;
      case 'gull': for (let i = 0; i < 3; i++) this.tone({ t: t + i * .30, d: .26, v: .022, a: .03, f: [1050, 1620, 1150], type: 'sawtooth', lp: 1900, lt: 'bandpass', q: 1.2, pan: p, bus: o, hall: .7 }); break;
      case 'crackle': for (let i = 0; i < 4; i++) this.burst({ t: t + rand() * .25, d: rr(.004, .014), v: rr(.03, .12), type: 'highpass', f: 2200, pan: p, bus: o }); break;
      case 'plop': this.tone({ t, d: .24, v: .16, f: [rr(150, 210), 62], pan: p, bus: o, hall: .2 }); break;
      case 'radio': if (t > (this.said || 0)) { this.said = t + 4; this.radio(t, p * .7); } break;
      case 'beeps': { const f = rr(900, 1500), n = 3 + rand() * 3 | 0; for (let i = 0; i < n; i++) this.tone({ t: t + i * .13, d: .07, v: .055, a: .004, f: i === n - 1 ? f * 1.335 : f, pan: p, bus: this.hull, hall: .3 }); break; }
      case 'clank': { const f = rr(430, 760), n = 1 + rand() * 3 | 0; for (let i = 0; i < n; i++) for (const [m, v] of [[1, .10], [2.76, .07], [5.4, .03]]) this.tone({ t: t + i * .34, d: .5 / m ** .4, v, a: .002, f: f * m, type: 'triangle', pan: p, bus: o, hall: .5 }); break; }
      case 'pea': { const f = rr(2350, 2900), d = rr(.25, .7) * Math.sqrt(k); this.tone({ t, d, v: .030 * k, a: .012, hold: .06, f: [f * .92, f, f * 1.01], type: 'triangle', vib: [rr(24, 34), f * .05], pan: p, bus: o, hall: .9 }); break; }
      case 'farWhistle': { const q = 62 + [0, 2, 5, 7, 9][rand() * 5 | 0], d = rr(.4, 1.1); for (const n of [0, 4, 7]) { const f = hz(q + n); this.tone({ t, d, v: .040, a: .06, hold: .15, f: [f * .95, f, f, f * .97], type: 'triangle', pan: p, bus: o, hall: 1.1 }); } break; }
      case 'steam': this.burst({ t, d: rr(.5, 1.6), v: .05, a: .08, type: 'highpass', f: [3800, 2200], q: .5, pan: p, bus: o, hall: .5 }); break;
      case 'handbell': for (let i = 0; i < 6; i++) this.hit('bell', i % 2 ? 1480 : 1530, t + i * .16, .055, { pan: p, bus: o, hall: .9 }); break;
      case 'buffers': for (let i = 0; i < 3; i++) { const q = t + i * .11, v = .8 ** i; this.burst({ t: q, d: .05, v: .22 * v, f: 1350, q: 1.4, pan: p, bus: o, hall: .7 }); this.tone({ t: q, d: .16, v: .22 * v, a: .002, f: [150, 84], pan: p, bus: o, hall: .4 }); } break;
      case 'porter': this.hit('radio' + (rand() * 3 | 0), rr(.95, 1.35), t, .15, { pan: p, bus: o, hall: 1.2, lp: 1700 }); break;
      case 'coo': for (let i = 0; i < 2; i++) this.tone({ t: t + i * .42, d: .34, v: .075, a: .05, f: [560, 690, 590], vib: [22, 26], pan: p, bus: o, hall: .6 }); break;
      case 'warble': { const f = rr(250, 640), d = rr(.7, 1.5); this.tone({ t, d, v: .050, a: .08, hold: .1, f: [f, f * 1.9, f * 1.2, f * 2.6, f * .7], type: 'triangle', vib: [rr(9, 17), f * .10], pan: p, bus: o, hall: .8 }); break; }
      case 'eep': { const f = rr(850, 1500), n = 2 + rand() * 3 | 0; for (let i = 0; i < n; i++) this.tone({ t: t + i * .12, d: .085, v: .045, a: .008, f: [f, f * (i === n - 1 ? 2.1 : 1.6)], pan: p, bus: o, hall: .25 }); break; }
      case 'party': { const f = rr(200, 310), d = rr(.28, .55); this.tone({ t, d, v: .075, a: .02, hold: .08, f: [f * .88, f, f * 1.03, f * .84], type: 'sawtooth', lp: 1500, lt: 'bandpass', q: 1.1, pan: p, bus: o, hall: .3 }); this.burst({ t, d, v: .03, a: .02, f: 2600, q: .8, pan: p, bus: o }); this.burst({ t: t + d, d: .13, v: .05, a: .02, f: [700, 2800], q: 1.6, pan: p, bus: o, hall: .2 }); break; } // out it shoots, and rolls up again
      case 'gasp': this.burst({ t, d: .75, v: .085, a: .45, n: 'pink', f: [280, 1000], q: 1.5, pan: p, bus: o, hall: .3 }); this.burst({ t: t + .8, d: 1.1, v: .06, a: .08, n: 'pink', f: [820, 240], q: 1.3, pan: p, bus: o, hall: .3 }); break;
      case 'gulp': this.tone({ t, d: .17, v: .13, a: .01, f: [130, 340, 110], pan: p, bus: o, hall: .3 }); break;
      case 'poof': this.burst({ t, d: .26, v: .16 * k, a: .035, n: 'pink', f: [700, 2300, 1100], q: 1.8, pan: p, bus: o, hall: .25 }); this.tone({ t, d: .20, v: .06 * k, a: .03, f: [170, 250, 190], type: 'triangle', lp: 900, pan: p, bus: o, hall: .2 }); break; // says "choo"
      case 'quake': this.burst({ t, d: 3.2, v: .5, a: .7, f: [70, 130, 60], q: .6, n: 'brown', type: 'lowpass', bus: o }); break;
    }
  }
  scene(p, w) { // the weather and wildlife of one planet
    let s = this.scenes.get(p); const A = AMBIENT[p.world.id]; if (!A) return; const t = this.c.currentTime;
    if (!s) { if (w < .02) return; const g = this.N('Gain', { gain: 0 }); g.connect(this.amb); s = { g, src: [] }; for (const [n, type, f, q, v, rate, depth] of A.n) { const x = this.N('BufferSource', { buffer: this.noise[n], loop: true }), b = this.N('BiquadFilter', { type, frequency: f, Q: q }), y = this.N('Gain', { gain: v }), l = this.N('Oscillator', { frequency: rate }), z = this.N('Gain', { gain: v * depth }); x.connect(b); b.connect(y); y.connect(g); l.connect(z); z.connect(y.gain); x.start(0, rand() * 2); l.start(); s.src.push(x, l); if (type === 'bandpass') { const h = this.N('Gain', { gain: f * .28 * depth }); l.connect(h); h.connect(b.frequency); } } this.scenes.set(p, s); }
    s.g.gain.setTargetAtTime(w * w, t, .25); return s;
  }

  // ------------------------------------------------------------ every frame
  update(dt) {
    if (!this.on || !this.c || this.c.state !== 'running') return; const R = this.ride, g = R.leg, st = R.st, c = this.c, t = c.currentTime, v = R.v, S = R.S, was = this.was; if (!g) return;
    // which music?
    const wA = R.wA, wB = R.wB, p = wA > .45 ? g.planet : wB > .45 ? g.next : null, id = p ? p.world.id : g.meet.id, key = id + (p ? p.k : 's' + g.k); if (key !== this.place) { this.place = key; this.m = this.compose(id, p ? p.k + 1 : g.k + 50); this.k = 0; this.fresh = true; if (!p) this.gn = 0; }
    // the clock: chuffs keep time with the wheels until the rockets take over
    const quick = v / 6.6, beat = 1 / clamp(p ? quick : 6.2, 4.6, 7.6), dry = (1 - sstep(70, 150, v) * (R.hurry || R.fast > 1.3 ? 0 : 1)) * (1 - st.space); if (!this.next || this.next < t - .05) this.next = t + .04;
    while (this.next < t + .14) { const n = this.next, i = this.k % 4; if (dry > .02) this.chuff(n, dry * [1, .55, .78, .55][i], beat, quick > 9); this.step(n, beat); this.k++; this.next += beat; }
    // whatever the people on deck have just noticed
    const D = R.train.crew, E = D.ev, H = this.heard ||= {}, hear = (n, at, fn) => { if (H[n] !== at && R.time - at < .3 && R.time >= at) fn(); H[n] = at; }; hear('clunk', E.clunk, () => this.couple()); hear('part', E.part, () => this.uncouple()); hear('land', E.land, () => this.hooray()); hear('flash', D.flash.t, () => this.shutter()); const yap = D.dog.yap || 0; if (yap > .45 && (H.yap || 0) <= .45) this.bark(); H.yap = yap;
    // whatever is met out there, a tenth of a second ahead so that it lands on time
    const Q = R.meet, mt = Q.on && !p ? Q.t + .1 : null, m0 = was.mt, md = Q.heed > .3 ? Q.mood : ''; if (mt !== null && m0 != null && mt > m0 && mt - m0 < .5) for (const [at, fn, every, end] of CUES[g.meet.id] || []) for (let x = every ? at + Math.max(0, Math.ceil((m0 - at) / every)) * every : at; x < mt && x <= (end ?? at); x += every || 99) if (x >= m0) fn(this, t + .1 + x - mt, g.meet.side, x);
    was.mt = mt; if (md && md !== was.md && !p) this.voices(md); was.md = md; if (Q.splash) this.spray(Q.splash); if (Q.ticks) this.chip(); if (Q.hoof) this.hoof();
    // and at the moon base, whatever has just come down, gone up or been driven through
    const W = p && g.planet === p ? p.works : null, K = W?.films ? W : null, K0 = was.K; if (K && K0 && K0.K === K) { const now = (a, b) => a < 0 && b >= 0 && b < .5; if (now(K0.a, K.ship0)) this.touchdown(K.pan); if (now(K0.b + 1, K.ship2 + 1) || now(K0.c + 1, K.ship3 + 1)) this.liftoff(K.pan); K.films.forEach((a, i) => { if (now(K0.f[i], a)) this.film(i); }); if (K.weld > .3 && rand() < dt * 14) this.burst({ t, d: rr(.02, .07), v: rr(.015, .05), a: .001, type: 'highpass', f: 1800, q: .8, bus: this.hull, pan: -.5 * K.S.side }); } was.K = K && { K, a: K.ship0, b: K.ship2, c: K.ship3, f: [...K.films] };
    // the pattering of a great many feet, and somebody saying choo
    if (W?.patter > .03) { if (rand() < dt * 26 * Math.min(1, W.patter * 2)) { const f = rr(.8, 1.25), o = { t, pan: W.pan + rr(-.2, .2), bus: this.amb }; this.tone({ ...o, d: .06, v: .17 * W.patter, a: .002, f: [330 * f, 130 * f], type: 'triangle' }); this.burst({ ...o, d: .03, v: .10 * W.patter, a: .001, f: 1500 * f, q: 1.2 }); } if (W.poof !== was.poof) this.happen('poof', t + .01, this.amb, W.pan, W.patter); was.poof = W.poof; }
    // or at the great station, whatever we have just drawn level with
    { const sp = W?.cues ? R.spOf(p) : null, s0 = was.sp; if (sp !== null && s0 != null && sp > s0 && sp - s0 < 40) for (const [at, what, pan] of W.cues) if (at > s0 && at <= sp) this.passing(what, t + .01, pan); was.sp = sp; } const roof = W?.cues ? W.inside : 0;
    if ((this.f = (this.f + 1) % 3)) return; const to = (q, x, k = .09) => q.setTargetAtTime(x, t, k), closed = clamp(st.glass * 1.1) * (1 - .8 * (K ? K.inside : 0)), wet = R.wet ? 1 : 0, sp = st.space;
    // behind glass, or under water, the world outside goes dull
    to(this.air.frequency, 17000 * (.055 ** closed) * (wet ? .55 : 1) + 200, .12); to(this.airG.gain, lerp(1, .55, closed) * lerp(1, .10, sp), .15); to(this.roll.g, .050 * dry * clamp(v / 36, .5, 1.6) * (p ? 1 : 0)); to(this.hallOut.gain, lerp(.5, .85, Math.max(sp, roof)), .5); to(this.airWet.gain, .32 * roof, .4); to(this.tune.gain, lerp(2.1, 1.15, sp) * (1 - .25 * st.burn), .4);
    const b = st.burn, P = Math.max(b, st.warp * .32); to(this.roar.g, .40 * P + .17 * st.retro, .12); to(this.roar.b.frequency, lerp(120, 420, b) * (1 - .4 * sp), .2); to(this.jet.g, (.34 * b + .20 * st.retro) * (1 - sp), .12); to(this.jet.b.frequency, lerp(500, 1700, b), .3); to(this.sub.g, .11 * b + .02 * st.warp, .15); to(this.sub.o.frequency, 38 + 16 * b, .4); to(this.wind.g, .17 * st.dive * (1 - sp) + .05 * st.climb, .2); to(this.wind.b.frequency, 400 + v * 2.2, .2);
    const rumble = W ? W.roar || 0 : 0; to(this.ship.g, .46 * Math.sqrt(rumble), .12); to(this.ship.b.frequency, 150 + 900 * rumble, .15); if (W) to(this.shipPan.pan, W.pan || 0, .1);
    this.sing.forEach((o, i) => { const m = this.m; to(o.g, .030 * sp * (.6 + .4 * Math.sin(t * (.5 + i * .23) + i)), .3); if (m) to(o.o.frequency, hz(60 + m.key % 12 + [0, 7, 12][i]) * (1 + .001 * i), .4); });
    // canopy and booster motors
    const gl = st.glass, pd = st.pods, dg = Math.abs(gl - (was.gl ?? gl)) / Math.max(.02, t - (was.t ?? t - .05)), dp = Math.abs(pd - (was.pd ?? pd)) / Math.max(.02, t - (was.t ?? t - .05)); to(this.servo.g, clamp(dg * 1.6) * .13, .05); to(this.servo.o.frequency, 74 + gl * 86, .06); to(this.servo2.g, clamp(dp * 1.6) * .06, .05); to(this.servo2.o.frequency, 46 + pd * 40, .06); to(this.vent.g, clamp(dg * 2) * .020, .08);
    if (was.gl !== undefined) { const n = Math.floor(gl * 22), m = Math.floor(was.gl * 22); if (n !== m && gl < .98) { this.burst({ t, d: .035, v: .10, f: 2400, q: 3, bus: this.hull, pan: rr(-.4, .4), hall: .15 }); } }
    // turning points
    if (was.b !== undefined) { if (b > .03 && was.b <= .03) this.ignite(); if (was.sin < 0 && S - g.s0 >= 0 && g.k > 0) { this.drum(t, .5, 42, this.hull); this.burst({ t, d: 1.2, v: .14, f: [3200, 700], q: .5, bus: this.hull, hall: .4 }); } if (st.warp > .08 && was.w <= .08) this.burst({ t, d: 2.4, v: .26, a: .6, f: [240, 1900, 160], q: .8, n: 'pink', bus: this.hull, hall: .6 }); }
    const toL = R.toL, since = R.since, call = (n, x, on) => { const k = n + g.k; if (on && this[n] !== k) { this[n] = k; if (n === 'wP') this.hail(t, g.meet.side); else if (n === 'wR') this.pip(0, .075); else { R.train.toot(.8); this.whistle(true); } } }; call('wP', 0, R.meet.heed > .5 && /express|twist/.test(g.meet.id)); call('wL', 0, toL > -470 && toL < -400 && gl < .3); call('wR', 0, toL > -424 && toL < -380 && gl < .3); call('wS', 0, g.k > 0 && since > 300 && since < 420 && gl < .3);
    Object.assign(was, { gl, pd, t, b, w: st.warp, sin: g.k === was.k ? since : -1, k: g.k });
    // weather and wildlife
    for (const [q, w] of [[g.planet, wA], [g.next, wB]]) { const s = this.scene(q, w); if (s && w > .5) for (const [rate, kind] of AMBIENT[q.world.id].e) if (rand() < rate * dt * 3) this.happen(kind, t + rand() * .1, s.g); }
    for (const [q, s] of this.scenes) if (q !== g.planet && q !== g.next || (s && q === g.planet && wA < .005) || (q === g.next && wB < .005)) { for (const n of s.src) n.stop(t + .5); setTimeout(() => s.g.disconnect(), 900); this.scenes.delete(q); }
  }
  chuff(t, v, d, fast) {
    const env = (g, at, x, a, r) => { g.setValueAtTime(1e-4, at); g.linearRampToValueAtTime(x, at + a); g.exponentialRampToValueAtTime(1e-4, at + r); };
    env(this.chuffA.g, t, 1.05 * v, .014, d * .82); env(this.chuffB.g, t, .52 * v, .010, d * .7); this.chuffA.b.frequency.setValueAtTime(620 + v * 330, t);
    // two bogies over a rail joint: da-dum, da-dum
    const i = this.k % 8; if (i === 0 || i === 2) for (const [o, x] of [[0, 1], [.44, .7]]) env(this.rail.g, t + o * d, .95 * v * x * (i ? .8 : 1), .002, d * .36);
  }
}
