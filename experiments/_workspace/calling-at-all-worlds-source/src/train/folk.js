import * as THREE from 'three';
import { Mesher } from '../lib/mesher.js';
import { hexLin, lerp, mixc, PI, TAU } from '../lib/math.js';
import { LIV } from './model.js';

// Everyone aboard is modelled into one mesh. Each vertex knows which bone it hangs from; the bones are
// worked out in crew.js and read by the shader from a small texture, so a deck full of people is one draw.
export class Kit {
  constructor() { this.m = new Mesher(); this.own = []; this.n = 0; }
  bone(n = 1) { const b = this.n; this.n += n; return b; }
  on(b, fn) { const a = this.m.count; fn(this.m); for (let i = a; i < this.m.count; i++) this.own[i] = b; return this; }
  build() { const g = this.m.build(); g.setAttribute('aBone', new THREE.BufferAttribute(new Float32Array(this.own), 1)); return g; }
}

// Bones of a person, counted from the first
export const B = { hips: 0, chest: 1, head: 2, hat: 3, mouth: 4, armL: 5, armR: 6, foreL: 7, foreR: 8, thighL: 9, thighR: 10, shinL: 11, shinR: 12, footL: 13, footR: 14, count: 15 };
export const LEN = { thigh: .37, shin: .37, arm: .315, fore: .315, waist: .07, neck: .46, crown: .345, shoulder: [.39, .2], hip: .095 };

const GOLD = [.22, 1, 0, 0], limb = (m, l, a, b, n = 10) => m.lathe([[0, -l - b], [b * .5, -l - b * .87], [b * .87, -l - b * .5], [b, -l], [a, 0], [a * .87, a * .5], [a * .5, a * .87], [0, a]], n);
const face = (y, z) => .2205 * Math.sqrt(Math.max(0, 1 - (z / .214) ** 2 - ((y - .25) / .236) ** 2)); // how far forward the skin is

const cap = (m, c, from, tilt, r = .237) => m.tint(c).mat(.72).push(-.008, .256, 0, { rz: tilt, sx: .98, sy: 1.05, sz: .98 }).ball(r, 18, 8, { from, to: 1 }).pop();
const fringe = m => { for (const [z, y, r] of [[.075, .385, -.5], [-.05, .405, .35]]) m.push(.155, y, z, { rx: r, rz: -.75, sx: .42, sz: 1.15, sy: .62 }).ball(.115, 12, 7).pop(); };
const HAIR = {
  short: (m, c) => { cap(m, c, .52, .42); }, bun: (m, c) => { cap(m, c, .46, .42, .24); fringe(m); m.push(-.12, .5, 0).ball(.1, 12, 8).pop(); }, pony: (m, c) => { cap(m, c, .47, .42, .242); fringe(m); m.tint('#ffd24a').push(-.225, .36, 0, { rz: 1.1 }).torus(.045, .018, 12, 5).pop(); },
  bob: (m, c) => { cap(m, c, .36, .62, .25); }, messy: (m, c) => { cap(m, c, .47, .45, .24); for (let k = 0; k < 9; k++) { const a = k * 2.4; m.push(-.05 + Math.cos(a) * .15, .4 + .05 * Math.cos(k * 1.7), Math.sin(a) * .15).blob(.075, 1, .25, 2, k).pop(); } },
  wild: (m, c) => { m.tint(c).mat(.9); for (let k = 0; k < 13; k++) { const a = lerp(1.15, TAU - 1.15, k / 12), y = .25 + .055 * Math.sin(k * 2.3); m.push(Math.cos(a) * .215, y, Math.sin(a) * .215).blob(.082, 1, .4, 2.4, k).pop(); } for (let k = 0; k < 5; k++) m.push(-.10 + .02 * k, .43, (k - 2) * .06).blob(.05, 1, .5, 2, k + 20).pop(); },
  helmet: (m, c) => { cap(m, c, .27, .30, .25); m.tint(mixc(hexLin(c), [0, 0, 0], .3)); for (const z of [-1, 1]) m.push(-.01, .2, z * .215, { sz: .5 }).ball(.075, 10, 7).pop(); m.tint('#d8b46a').mat(.3, .8); for (const z of [-.085, .085]) { m.push(.205, .355, z, { rz: -PI / 2 + .35 }).cyl(.068, .06, .035, 14).pop(); m.tint('#9fd8ee').mat(.05).push(.228, .362, z, { rz: -PI / 2 + .35 }).cyl(.05, .05, .022, 12).pop(); m.tint('#d8b46a').mat(.3, .8); } m.tint('#2a1a10').mat(.6).push(0, .345, 0, { rz: -.05 }).torus(.236, .016, 22, 5).pop(); }
};
// Hats sit on their own bone: they get held on to, waved, used as fans and, in space, lost
const HAT = {
  guard: m => { m.tint(LIV.cobalt).mat(.55).lathe([[0, 0], [.222, 0], [.226, .06], [.266, .12], [.24, .155], [0, .17]], 22); m.tint('#b3231f').mat(.6).lathe([[.2, .004], [.231, .004], [.233, .055], [.2, .055]], 22); m.tint('#0c0c10').mat(.15).push(.115, .004, 0, { rz: -.22, sz: 1.08 }).cyl(.185, .185, .016, 18).pop(); m.tint(LIV.gold).mat(...GOLD).push(.24, .075, 0).ball(.03, 8, 6).pop(); },
  bowler: (m, c) => { m.tint(c).mat(.5).lathe([[0, 0], [.3, 0], [.33, .03], [.31, .035], [.222, .022], [.216, .12], [.17, .2], [.08, .235], [0, .24]], 22); m.tint('#6b1f1c').lathe([[.2, .02], [.227, .02], [.224, .06], [.2, .06]], 22); },
  bobble: (m, c) => { m.tint(c).mat(.95).lathe([[.2, .0], [.232, .04], [.222, .12], [.16, .2], [.06, .245], [0, .25]], 18); m.tint('#fff4e0').push(0, .03, 0).torus(.222, .036, 20, 7).pop(); m.push(0, .28, 0).blob(.075, 1, .25, 2, 4).pop(); },
  sun: (m, c) => { m.tint(c).mat(.85).lathe([[.2, -.03], [.43, -.045], [.44, -.03], [.3, .01], [.222, .02], [.21, .13], [.14, .17], [0, .175]], 24); m.tint('#e2402c').lathe([[.2, .015], [.228, .015], [.222, .06], [.2, .06]], 22); },
  cap: (m, c) => { m.tint(c).mat(.7).lathe([[0, -.02], [.232, -.02], [.236, .03], [.2, .12], [.1, .165], [0, .175]], 18); m.push(-.16, -.012, 0, { rz: .18, sz: .85 }).cyl(.16, .16, .016, 16).pop(); m.tint('#ffffff').push(0, .175, 0).ball(.02, 6, 4).pop(); },
  flat: (m, c) => { m.tint(c).mat(.8).push(.02, 0, 0, { rz: -.06, sx: 1.12 }).lathe([[0, 0], [.225, 0], [.25, .05], [.2, .105], [0, .125]], 18).pop(); m.push(.16, .0, 0, { rz: -.2 }).cyl(.13, .13, .016, 14).pop(); }
};
function head(m, c) {
  const skin = hexLin(c.skin); m.tint(skin).mat(.5).push(0, -.06, 0).cyl(.056, .056, .14, 8).pop(); m.push(0, .25, 0, { sx: .98, sy: 1.05, sz: .95 }).ball(.225, 18, 12).pop(); m.push(.226, .222, 0).ball(.035, 8, 6).pop(); for (const z of [-1, 1]) m.push(-.01, .235, z * .212, { sx: .8, sz: .55 }).ball(.052, 8, 6).pop();
  m.tint(mixc(skin, [.85, .16, .12], .38)); for (const z of [-.12, .12]) m.push(face(.185, z) - .012, .185, z, { sx: .45, ry: -Math.sign(z) * .55 }).ball(.046, 9, 6).pop();
  m.tint('#17110f').mat(.12); if (c.asleep) for (const z of [-.08, .08]) m.tube([[-.035, .012], [-.015, -.004], [.015, -.004], [.035, .012]].map(([d, y]) => [face(.262 + y, z + d) + .004, .262 + y, z + d]), .009, 5); else for (const z of [-.08, .08]) { m.push(face(.27, z) - .004, .27, z, { sx: .55, sy: 1.3 }).ball(.03, 9, 7).pop(); }
  m.tint(mixc(skin, [.02, .01, .01], .45)).mat(.8); for (const z of [-.08, .08]) m.tube([[-.032, 0], [0, .012], [.032, .002]].map(([d, y]) => [face(.335 + y, z + d) + .004, .335 + y, z + d]), .009, 4);
  if (c.tache) { m.tint(c.tache).mat(.85); for (const z of [-1, 1]) m.tube([[.222, .186, 0], [.226, .18, z * .05], [.2, .17, z * .1], [.178, .182, z * .125]], t => .026 * (1 - t * .75), 6); } else m.tint('#7c2f26').mat(.5).tube([-.062, -.03, 0, .03, .062].map(z => { const y = .148 + (z / .062) ** 2 * .02; return [face(y, z) + .003, y, z]; }), .0095, 5);
  if (c.specs) { m.tint(LIV.gold).mat(...GOLD); for (const z of [-.08, .08]) m.push(.222, .268, z, { rz: PI / 2 }).torus(.056, .0085, 18, 5).pop(); m.beam([.228, .272, -.026], [.228, .272, .026], .008, 4); for (const z of [-1, 1]) m.beam([.21, .272, z * .135], [.0, .27, z * .22], .007, 4); }
}
export function folk(K, c) {
  const b = c.b = K.bone(B.count), w = c.wide || 1, gl = c.gloss ?? .82, L = LEN, top = m => m.tint(c.top).mat(gl), sleeve = m => m.tint(c.sleeve || c.top).mat(gl), leg = m => m.tint(c.leg).mat(.85);
  K.on(b, m => leg(m).push(0, 0, 0, { sx: .86 * w, sy: .82, sz: 1.12 * w }).ball(.165, 14, 8).pop());
  K.on(b + B.chest, m => { top(m).push(0, 0, 0, { sx: .8 * w, sz: 1.06 * w }).lathe([[0, -.1], [.13, -.085], [.168, -.02], [.172, .1], [.182, .25], [.168, .36], [.1, .432], [0, .45]], 16).pop(); if (c.belly) m.push(.06, .1, 0, { sz: 1.15 }).ball(c.belly, 14, 9).pop(); c.trim?.(m); });
  K.on(b + B.head, m => { head(m, c); HAIR[c.hair[0]](m, c.hair[1]); }); if (c.hat) K.on(b + B.hat, m => { m.push(0, 0, 0, { s: 1.09 }); HAT[c.hat[0]](m, c.hat[1]); m.pop(); }); K.on(b + B.mouth, m => { m.tint('#6a1218').mat(.4).push(0, 0, 0, { sx: .4 }).ball(.05, 12, 8).pop(); m.tint('#f0655f').push(.009, -.02, 0, { sx: .4, sy: .62 }).ball(.033, 9, 6).pop(); });
  for (const i of [0, 1]) { // left, right
    K.on(b + B.armL + i, m => { sleeve(m); limb(m, L.arm, .078, .06); }); K.on(b + B.foreL + i, m => { (c.bare ? m.tint(c.skin).mat(.5) : sleeve(m)); limb(m, L.fore - .05, .06, .05); if (c.cuff) m.tint(c.cuff).push(0, -L.fore + .04, 0).cyl(.058, .056, .035, 9).pop(); m.tint(c.glove || c.skin).mat(.55).push(0, -L.fore, 0, { sy: 1.15 }).ball(.063, 10, 7).pop(); m.push(.045, -L.fore + .015, 0).ball(.028, 6, 5).pop(); });
    K.on(b + B.thighL + i, m => { leg(m); limb(m, L.thigh, (c.skirt ? .13 : .094) * lerp(1, w, .6), c.skirt ? .115 : .074); }); K.on(b + B.shinL + i, m => { (c.shins ? m.tint(c.shins).mat(.6) : leg(m)); limb(m, L.shin, .073, .054); if (c.boots) { m.tint(c.shoe).mat(.25).push(0, -L.shin, 0).cyl(.07, .082, .2, 10).pop(); } });
    K.on(b + B.footL + i, m => m.tint(c.shoe).mat(c.boots ? .25 : .5).push(.055, -.035, 0, { sx: 1.75, sy: .82, sz: .95 }).ball(.076, 10, 7).pop());
  }
  return c;
}

// ---- The passengers
const button = (m, ys, x = .152) => { m.tint(LIV.gold).mat(...GOLD); for (const y of ys) m.push(x, y, 0).ball(.018, 6, 5).pop(); };
export const CAST = {
  guard: { s: 1.02, skin: '#dc9f74', top: '#1c3c9c', leg: '#141b38', shoe: '#0e0e13', glove: '#f7f3ea', cuff: '#f0b44c', tache: '#e9e2d6', hair: ['short', '#d9d2c6'], hat: ['guard'], trim: m => { button(m, [.0, .1, .2, .3]); m.tint(LIV.gold).mat(...GOLD); for (const z of [-1, 1]) m.push(0, .385, z * .19, { sy: .45, sx: 1.1 }).ball(.07, 10, 6).pop(); m.beam([.13, .3, .02], [.165, .12, .11], .008, 4); } },
  kid: { s: .70, big: 1.2, skin: '#eaac80', top: '#ffc21a', leg: '#2b4f8f', shoe: '#d8281f', boots: true, gloss: .28, hair: ['messy', '#6b3d1e'], hat: ['bobble', '#d8281f'], trim: m => { m.tint('#ffc21a').mat(.28).lathe([[.15, -.2], [.215, -.2], [.18, -.02], [.15, -.02]], 16); m.tint('#2b2b33').mat(.4); for (const y of [-.06, .06, .18, .3]) m.push(.15, y, 0).ball(.02, 6, 5).pop(); } },
  gran: { s: .94, skin: '#e8b494', top: '#9f7fd0', leg: '#9f7fd0', shoe: '#5b3b6b', skirt: true, specs: true, hair: ['bun', '#b7b2dc'], trim: m => { m.tint('#f7ecd2').mat(.95).push(0, .30, 0, { sx: .92, sz: 1.2 }).lathe([[.17, -.13], [.215, -.10], [.2, .03], [.12, .12], [.06, .13]], 16).pop(); m.tint('#e2402c').mat(.3).push(.175, .27, 0).ball(.028, 8, 6).pop(); } },
  dozer: { s: 1.04, wide: 1.2, belly: .2, skin: '#dd9670', top: '#8a5a36', leg: '#5b3c26', shoe: '#2a1b12', tache: '#3a2415', asleep: true, hair: ['short', '#3a2415'], hat: ['bowler', '#33261c'], trim: m => { button(m, [.02, .1, .18], .255); m.tint('#f6ecd8').mat(.7).push(.12, .36, 0, { rz: -.4, sz: .8 }).ball(.075, 10, 6).pop(); m.tint('#b3231f').push(.185, .35, 0, { sx: .5, sz: 1.7 }).ball(.034, 8, 6).pop(); } },
  daredevil: { s: 1, skin: '#8a5534', top: '#ff6a13', leg: '#3a66ad', shoe: '#f6f4ee', hair: ['short', '#17110f'], hat: ['cap', '#16a79a'], trim: m => { m.tint('#ff6a13').mat(.9).push(-.09, .38, 0, { sx: .8, sy: .7 }).torus(.11, .055, 16, 7).pop(); m.tint('#fff4e2').push(.146, .2, 0, { sx: .3, sz: 1.4 }).ball(.075, 10, 6).pop(); } },
  friend: { s: .96, skin: '#eeb491', top: '#12a594', sleeve: '#fff1dc', leg: '#12a594', shoe: '#ffd24a', cuff: '#e2402c', hair: ['pony', '#c2461f'], trim: m => { m.tint('#fff1dc').mat(.85).push(0, .33, 0, { sx: .82, sz: 1.08 }).lathe([[.174, -.02], [.172, .03], [.1, .105], [.06, .11]], 16).pop(); m.tint('#e2402c'); m.push(0, .315, 0, { sx: .84, sz: 1.1 }).torus(.17, .012, 18, 5).pop(); } },
  snapper: { s: 1, skin: '#b87545', top: '#cdb06f', sleeve: '#ffffff', bare: true, leg: '#6b5a3c', shoe: '#3b2a1c', hair: ['bob', '#17120f'], hat: ['sun', '#f0d48c'], trim: m => { m.tint('#d8281f').mat(.8).push(.04, .4, 0).torus(.085, .032, 14, 6).pop(); m.tint('#a88d52'); for (const z of [-.09, .09]) m.push(.135, .08, z).box(.05, .1, .1, { bevel: .015 }).pop(); } },
  prof: { s: 1.02, skin: '#e6a883', top: '#3c7a4a', leg: '#7a6448', shoe: '#3a2618', specs: true, hair: ['wild', '#f4f2ec'], trim: m => { m.tint('#fff4e0').mat(.8).push(.1, .33, 0, { sx: .55, sz: .8 }).ball(.1, 10, 7).pop(); m.tint('#a8551d').push(.16, .34, 0, { sx: .5, sz: 1.8 }).ball(.03, 8, 6).pop(); } },
  pilot: { s: .98, skin: '#cf8f62', top: '#b3271e', leg: '#4a2f1c', shoe: '#2a1b12', glove: '#6b3d20', hair: ['helmet', '#7a4524'], trim: m => { m.tint('#fff1dc').mat(.9).push(-.01, .4, 0, { sy: .8 }).torus(.1, .05, 16, 7).pop(); } },
  gardener: { s: .98, skin: '#a86e45', top: '#4d8a3a', sleeve: '#ff8fa8', leg: '#4d8a3a', shoe: '#5b3c26', boots: true, hair: ['bob', '#2a1a12'], hat: ['sun', '#e2c275'], trim: m => { m.tint('#ff8fa8').mat(.85).push(0, .33, 0, { sx: .82, sz: 1.08 }).lathe([[.174, -.02], [.172, .03], [.1, .105], [.06, .11]], 16).pop(); } },
  driver: { s: 1.04, wide: 1.08, skin: '#d9966c', top: '#2f62bd', leg: '#24406f', shoe: '#17171c', tache: '#54301a', hair: ['short', '#54301a'], hat: ['flat', '#20242e'], trim: m => { m.tint('#d8281f').mat(.8).push(.04, .4, 0).torus(.09, .035, 14, 6).pop(); } }
};

// ---- Their dog. Bones: body, head, ears, four legs, tail
export const D = { body: 0, head: 1, earL: 2, earR: 3, leg: 4, tail: 8, count: 9 };
export function dog(K) {
  const b = K.bone(D.count), W = '#fbf4e6', T = '#a8602c'; K.on(b, m => { m.tint(W).mat(.85).push(0, 0, 0, { rz: -PI / 2 }).lathe([[0, -.32], [.1, -.29], [.15, -.18], [.142, 0], [.168, .17], [.14, .28], [.07, .34], [0, .35]], 14).pop(); m.tint(T).push(-.07, .035, 0, { sx: 1.35, sz: 1.04 }).ball(.142, 14, 8, { from: .52 }).pop(); m.tint('#d8281f').mat(.35).push(.26, .1, 0, { rz: -.7 }).torus(.112, .024, 18, 6).pop(); m.tint(LIV.gold).mat(...GOLD).push(.36, .03, 0).ball(.03, 8, 6).pop(); });
  K.on(b + D.head, m => { m.tint(W).mat(.85).push(.02, .04, 0, { rz: -.5 }).cyl(.1, .1, .14, 10).pop(); m.push(.08, .15, 0).ball(.158, 14, 10).pop(); m.push(.225, .105, 0, { sx: 1.35 }).ball(.085, 12, 8).pop(); m.tint(T).push(.09, .175, .075, { sx: .95, sy: .95, sz: .72 }).ball(.133, 12, 8).pop(); m.tint('#17110f').mat(.15).push(.342, .13, 0).ball(.036, 8, 6).pop(); for (const z of [-.074, .074]) m.push(.208, .2, z).ball(.026, 8, 6).pop(); m.tint('#ff7d86').mat(.35).push(.285, .035, .012, { rz: -.35, sx: 1.5, sy: .35 }).ball(.034, 8, 5).pop(); });
  for (const [i, z] of [[0, -1], [1, 1]]) K.on(b + D.earL + i, m => m.tint(mixc(hexLin(T), [0, 0, 0], .25)).mat(.9).push(0, -.095, 0, { sx: .62, sy: 1.35, sz: .28 }).ball(.082, 10, 7).pop());
  for (let i = 0; i < 4; i++) K.on(b + D.leg + i, m => { m.tint(W).mat(.85); limb(m, .19, .058, .04, 8); m.push(.018, -.2, 0, { sx: 1.25, sy: .8 }).ball(.05, 8, 6).pop(); }); K.on(b + D.tail, m => { m.tint(W).mat(.85).tube([[0, 0, 0], [-.07, .08, 0], [-.1, .18, 0], [-.08, .26, 0]], t => .036 - .012 * t, 7); m.tint(T).push(-.08, .27, 0).ball(.032, 8, 6).pop(); }); return b;
}

// ---- What they sit on and what they brought with them
export const PROPS = {
  chair: m => { m.tint(LIV.gold).mat(...GOLD).lathe([[0, 0], [.24, 0], [.22, .03], [.06, .07], [.045, .34], [.12, .37]], 16); m.push(0, .13, 0).torus(.25, .016, 22, 5).pop(); m.beam([0, .13, -.25], [0, .13, .25], .012, 5); m.tint('#b3231f').mat(.72).lathe([[0, .36], [.27, .36], [.325, .40], [.325, .45], [.28, .49], [0, .5]], 20); m.lathe([[.31, .4], [.375, .4], [.395, .74], [.375, .8], [.335, .8], [.312, .74], [.3, .42]], 18, { from: PI - 1.5, to: PI + 1.5 }); m.tint(LIV.gold).mat(...GOLD); m.tube(Array.from({ length: 15 }, (_, k) => { const a = lerp(PI - 1.5, PI + 1.5, k / 14); return [Math.cos(a) * .355, .805, Math.sin(a) * .355]; }), .02, 6); for (const s of [-1, 1]) { const a = PI + s * 1.5; m.push(Math.cos(a) * .35, .4, Math.sin(a) * .35).cyl(.03, .034, .42, 8).pop(); } },
  brolly: (m, c) => { m.tint('#3a2415').mat(.4).push(0, -.1, 0).cyl(.013, .011, 1.02, 7).pop(); m.tube([[0, -.1, 0], [.005, -.16, 0], [.045, -.19, 0], [.085, -.16, 0], [.085, -.13, 0]], .016, 6); m.tint(LIV.gold).mat(...GOLD).push(0, .92, 0).cyl(.014, .004, .08, 6).pop(); },
  canopy: (m, [a, b]) => { const A = hexLin(a), C = hexLin(b); m.mat(.35).lathe([[.66, -.30], [.60, -.21], [.45, -.11], [.24, -.035], [0, 0]], 32, { wave: (t, k) => k < .1 ? 1 - .075 * Math.abs(Math.sin(t * 4)) : 1, color: (k, t) => [...(Math.floor(t / TAU * 8 + .001) % 2 ? A : C), 1] }); },
  balloon: m => { m.tint('#ff2f2a').mat(.08).lathe([[0, -.37], [.035, -.35], [.14, -.25], [.25, -.07], [.285, .08], [.24, .24], [.12, .335], [0, .36]], 20); m.push(0, -.385, 0).cyl(.035, .012, .035, 7).pop(); },
  string: m => m.tint('#fff8ea').mat(.8).push(0, -1, 0).cyl(.0085, .0085, 1, 5, { cap: false }).pop(), // one unit long, stretched to fit
  cup: m => { m.tint('#ffffff').mat(.12).lathe([[0, 0], [.05, 0], [.058, .012], [.088, .07], [.096, .115]], 16); m.tint(LIV.cobalt).push(0, .112, 0).torus(.094, .009, 18, 5).pop(); m.push(-.115, .06, 0, { rx: PI / 2 }).torus(.036, .011, 12, 5).pop(); },
  saucer: m => { m.tint('#ffffff').mat(.12).lathe([[0, 0], [.07, 0], [.14, .025], [.145, .032], [.07, .014], [0, .012]], 18); m.tint(LIV.cobalt).push(0, .03, 0).torus(.142, .007, 20, 4).pop(); },
  drop: m => m.ball(1, 14, 9),
  camera: m => { m.tint('#1a1a20').mat(.4).box(.09, .135, .21, { mid: true, bevel: .015 }); m.tint('#cfd3da').mat(.25, .9).push(0, .068, 0).box(.085, .025, .2, { bevel: .008 }).pop(); m.push(.045, 0, 0, { rz: -PI / 2 }).cyl(.05, .046, .075, 14).pop(); m.tint('#27405c').mat(.04).push(.115, 0, 0, { rz: -PI / 2 }).cyl(.036, .03, .012, 12).pop(); m.tint('#fff6df').mat(.2, 0, .2).push(.03, .105, .065).box(.03, .035, .06, { bevel: .008 }).pop(); },
  scope: m => { m.push(0, 0, 0, { rz: -PI / 2 }); m.tint(LIV.gold).mat(...GOLD).cyl(.03, .03, .2, 12); m.push(0, .18, 0).cyl(.042, .042, .2, 12).pop(); m.tint('#5b2f1a').mat(.5).push(0, .36, 0).cyl(.054, .054, .2, 14).pop(); m.tint(LIV.gold).mat(...GOLD); for (const [y, r] of [[.19, .048], [.37, .06], [.56, .066]]) m.push(0, y - .015, 0).cyl(r, r, .03, 14).pop(); m.tint('#9fd8ee').mat(.04).push(0, .578, 0).cyl(.05, .05, .012, 12).pop(); m.pop(); },
  paddle: m => { m.tint('#f6ecd8').mat(.5).push(0, -.08, 0).cyl(.016, .016, .34, 7).pop(); m.push(0, .40, 0, { rz: PI / 2 }); m.tint('#ffffff').mat(.5).push(0, -.012, 0).cyl(.17, .17, .024, 22).pop(); m.tint('#12b04a').push(0, -.018, 0).cyl(.128, .128, .036, 22).pop(); m.pop(); },
  dart: m => { m.tint('#ffffff').mat(.7); m.poly([[.2, 0, 0], [-.14, .015, -.11], [-.14, 0, -.015]], true); m.poly([[.2, 0, 0], [-.14, 0, .015], [-.14, .015, .11]], true); m.poly([[.2, 0, 0], [-.14, 0, 0], [-.14, -.07, 0]], true); },
  lamp: m => { m.push(0, 0, 0, { sx: 1.12, sy: 1.12, sz: 1.12 }); m.tint('#ffbe3c').mat(.15, 1, .09).push(0, 0, 0, { sx: 1.22 }).lathe([[0, 0], [.088, 0], [.096, .016], [.05, .038], [.045, .058], [.10, .084], [.16, .135], [.166, .172], [.13, .216], [.076, .242], [0, .243]], 20).pop(); m.tube([[.12, .145, 0], [.24, .145, 0], [.34, .185, 0], [.42, .25, 0]], t => .064 - .036 * t, 9); m.push(.425, .255, 0, { rz: -.85 }).torus(.027, .012, 12, 5).pop(); m.tube([[-.17, .19, 0], [-.27, .245, 0], [-.315, .175, 0], [-.265, .10, 0], [-.16, .115, 0]], .021, 7); m.lathe([[.082, .240], [.086, .252], [.052, .292], [.022, .312], [.018, .328], [0, .33]], 14); m.push(0, .342, 0).ball(.027, 9, 6).pop(); m.tint('#12b0a4').mat(.2, 0, .06).push(0, .163, 0, { sx: 1.22 }).torus(.167, .013, 26, 5).pop(); m.tint('#e0205a').push(0, .254, .0).torus(.072, .011, 16, 5).pop(); m.pop(); }, // with somebody in it
  can: m => { m.tint(LIV.copper).mat(.25, 1); m.push(0, -.24, 0).cyl(.12, .11, .2, 16).pop(); m.beam([.09, -.2, 0], [.33, -.04, 0], .028, 8, .02); m.push(.33, -.04, 0, { rz: -1.0 }).cyl(.022, .06, .05, 12).pop(); m.push(0, -.05, 0, { rx: PI / 2, sx: 1.05 }).torus(.09, .013, 18, 6).pop(); }
};
