import { Rng, turnHue } from '../lib/math.js';

// What the train meets on its way from one world to the next. Each meeting also has a say in the shape of
// the line, how fast it is taken, where the light comes from, and which corner it is seen from.
//   len, warp   length of the crossing (1 is the usual) and its top speed: between them they keep every crossing near four seconds
//   in, out     how far across the train reaches that speed, and where it starts to slow
//   yaw, pitch  how far the line turns altogether; toward: it turns to the side the meeting is on
//   weave, waves, rise, dip, roll   how it snakes, humps, sags and leans on the way
//   az, el      where the camera stands: angle off the line, to the right if positive, and height
//   hues, skies   on later rounds it comes in one of six variants: how far each turns the colours of the thing itself, and those of the nebula, round the colour wheel; glows: how bright the thing itself then is
//   sun, key, sky, gnd   direction of the light (right, up, forward) and its colours; neb: two colours of the nebula; blur: how much the stars streak
const USUAL = { hues: [], glows: [], skies: [0, 50, -50, 110, -100, 170], len: 1, warp: 1900, in: .22, out: .72, yaw: .23, pitch: -.06, weave: 0, waves: 1.5, rise: .08, dip: 0, roll: .35, az: .12, el: .235, blur: 1, side: 1, sun: [.75, .75, .25], key: [1.9, 1.85, 1.8], sky: [.15, .16, .30], gnd: [.09, .06, .15], neb: [[.10, .02, .16], [.01, .08, .14]] };
export const KINDS = {
  express: { side: -1, blur: .7, neb: [[.13, .02, .13], [.02, .05, .17]] },
  geode: { skies: [0, -70, 40, 140, -110, 200], len: .96, warp: 1700, in: .16, out: .80, yaw: .30, rise: .03, roll: .2, el: .215, az: .10, blur: .75, key: [1.7, 1.6, 1.9], sky: [.17, .12, .30], gnd: [.12, .06, .16], neb: [[.16, .02, .10], [.05, .02, .16]] },
  twist: { blur: .5, az: .02, el: .27, roll: .15, neb: [[.02, .10, .06], [.01, .06, .16]] },
  lanterns: { skies: [0, -100, -60, -130, 60, 200], yaw: .34, weave: .30, waves: 1, rise: .05, roll: .22, az: .16, el: .19, blur: .22, sun: [.3, .8, .4], key: [1.6, 1.35, 1.2], sky: [.22, .14, .18], gnd: [.16, .08, .08], neb: [[.13, .035, .07], [.05, .03, .13]] },
  orrery: { len: .82, warp: 1400, in: .16, out: .84, yaw: .16, pitch: -.03, rise: .02, roll: .18, az: .13, el: .20, blur: .35, sun: [.4, .8, .5], key: [2.1, 1.75, 1.3], sky: [.17, .16, .30], gnd: [.14, .09, .10], neb: [[.015, .05, .13], [.10, .055, .02]] },
  comet: { hues: [0, 150, -60, 60, 105, -30], skies: [0, 0, 25, -45, -60, 30], side: 1, yaw: .28, weave: -.10, waves: 1, rise: .04, roll: .30, az: -.05, el: .215, blur: .45, sun: [-.5, .8, .2], key: [1.5, 1.6, 1.9], sky: [.13, .15, .30], gnd: [.06, .06, .15], neb: [[.012, .03, .11], [.05, .015, .12]] },
  horse: { hues: [0, 148, -60, 100, 18, 45], glows: [1, 2.0, 1, 1.1, 1.1, 1.1], skies: [0, 0, 35, -30, 75, -45], side: 1, yaw: .22, rise: .05, roll: .15, az: .10, el: .205, blur: .3, sun: [.6, .8, .1], key: [1.5, 1.55, 1.9], sky: [.13, .15, .34], gnd: [.06, .05, .16], neb: [[.02, .035, .13], [.07, .02, .15]] },
  regatta: { side: 1, yaw: .24, weave: .08, rise: .03, roll: .18, az: .13, el: .185, blur: .3, sun: [.9, .55, -.25], key: [2.5, 1.95, 1.35], sky: [.16, .20, .34], gnd: [.10, .08, .14], neb: [[.10, .045, .02], [.0, .07, .10]] },
  whales: { hues: [0, 48, -50, 155, 125, -25], glows: [1, .9, 1, 1.25, .95, 1], skies: [0, 25, -35, 20, 0, 40], yaw: .26, rise: .06, az: .10, el: .20, blur: .4, sun: [.7, .6, -.3], key: [2.3, 2.05, 1.7], sky: [.15, .22, .42], gnd: [.10, .08, .22], neb: [[.06, .02, .17], [.0, .10, .15]] },
};

// One of each on the way round the worlds the first time, no two of a kind near each other; reshuffled after that.
// Every visit joins the round somewhere else (turn), though never at another train.
const FIRST = ['whales', 'geode', 'express', 'comet', 'lanterns', 'orrery', 'horse', 'twist', 'regatta'], train = id => /express|twist/.test(id);
export const opening = () => { const a = FIRST.map((id, i) => i).filter(i => !train(FIRST[i])); return a[Math.floor(Math.random() * a.length)]; };
// The order of the nth round. Nothing comes back within four crossings of the last time, and other trains keep at least three apart.
function lap(n, seed, turn) {
  if (!n) return [...FIRST.slice(turn), ...FIRST.slice(0, turn)]; const was = lap(n - 1, seed, turn).slice(-4), r = new Rng(seed * 57 + n * 1013), a = [...FIRST];
  for (;;) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    const all = [...was, ...a], next = (i, same) => { const j = all.findIndex((x, j) => j > i && same(x)); return j < 0 ? 99 : j - i; }; if (all.every((id, i) => next(i, x => x === id) > 3 && (!train(id) || next(i, train) > 2))) return a;
  }
}

// The meeting due on leg k. `asked` puts chosen ones first (?meet=whales,comet:-1:3 also sets the side and the variant)
export function meeting(k, seed, asked = [], turn = 0) {
  const N = FIRST.length, q = asked.map(x => x.split(':')).filter(x => KINDS[x[0]]), i = k - q.length, n = Math.floor(i / N); let [id, side, v] = q[k] || [];
  id ||= lap(n, seed, turn)[i % N];
  const r = new Rng(seed * 911 + k * 3571), K = { ...USUAL, ...KINDS[id] }, sd = +side || K.side * (n < 1 ? 1 : r.sign()), w = +v || (n < 1 ? 0 : r.int(0, 5)); return { ...K, id, k, side: sd, v: w, seed: r.int(1, 1e6), hue: K.hues[w] || 0, glow: K.glows[w] || 1, neb: K.neb.map(c => turnHue(c, K.skies[w])) };
}
