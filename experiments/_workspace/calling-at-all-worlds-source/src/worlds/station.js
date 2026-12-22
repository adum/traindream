import * as THREE from 'three';
import { fbm3, sstep, lerp, clamp, Rng, TAU, PI, hash3 } from '../lib/math.js';
import * as K from './stationkit.js';
import * as T from './stationstock.js';
import * as F from './stationfolk.js';
import * as D from './stationprops.js';
import { G } from '../gfx/env.js';
import { Timetable } from './timetable.js';
import { WORLDS } from './index.js';

// A small world that is one railway station from end to end. Our line runs up the middle of the greatest hall of it.
// u is the distance from the middle of the hall, counted away from us on the side where the crowd stands (S.side).
const FLOOR = K.FLOOR; export const ROW = 54, YARD = 151; // width of the lesser roofs; how far the open yards reach to either side
// Tracks run in pairs 4.8 metres apart. These are the middles of the pairs, inside and out in the yards
export const INSIDE = [21.45, 49.55, 70.45, -10.2, -30.45, -49.55, -70.45], OUTSIDE = [31.05, 40.3, 60, -20.3, -40, -60];
// Platforms: from, to
export const PLAT = [[4.8, 16.8, 'slab12'], [25.9, 45.1, 'slab19'], [54, 66, 'slab12'], [74.9, 94.1, 'slab19'], [-25.9, -14.7, 'slab11'], [-45.1, -34.9, 'slab10'], [-66, -54, 'slab12'], [-94.1, -74.9, 'slab19']];

function plan(P, r) {
  const k = P.ride, side = r.sign(), a = 66; let n = Math.floor((k - 96 - a) / 36); n -= 1 - n % 2; const b = a + 36 * n, len = b - a, c = (a + b) / 2, amp = Math.min(60, len * len / (19.74 * 900)) * r.sign();
  const S = P.site = { side, flip: side, a, b, c, n, amp, len, bays: n * 2, stock: [] }; S.at = (s, u) => P.latRaw(s) + u * side; S.yaw = s => -Math.atan((P.latRaw(s + 2) - P.latRaw(s - 2)) / 4);
  // two footbridges, each over the middle of a bay; the high line; and where the crowd has something to look at
  const bay = x => a + 36 * Math.round((x * len - 18) / 36) + 18; S.bridges = [bay(.2), bay(.8)]; S.high = c + D.HIGH.x; S.f = x => a + len * x; S.royal = S.f(.575) - 34; S.circus = S.f(.36) - 42; S.seller = S.f(.26); S.depart = S.f(.49); S.board = c - 26;
  // trains standing about: the front of each, as a share of the hall, which way it faces, and what it is made of
  const f = x => a + len * x, stand = (u, front, dir, list) => { let x = front; for (const [type, firm] of list) { const L = T.LONG[type]; S.stock.push({ type, firm, u, s: x - dir * L / 2, dir }); x -= dir * (L + .85); } };
  // how long a train is, and as many of its wagons as there is room for, with whatever brings up the rear kept
  const long = l => l.reduce((q, [t]) => q + T.LONG[t] + .85, 0), fit = (l, room) => { while (l.length > 3 && long(l) > room) l.splice(-2, 1); return long(l) > room ? [] : l; };
  const circus = train('circus', r), royal = train('royal', r), c0 = f(.36) - long(circus), c1 = f(.36), r0 = f(.575) - long(royal), local = fit(train('local', r, 3), r0 - c1 - 9), last = train('express', r, 0);
  stand(-28.05, Math.min(f(.225), c0 - 5), 1, train('express', r, 1)); stand(-28.05, c1, 1, circus); stand(-28.05, (c1 + r0 + long(local)) / 2, 1, local); stand(-28.05, f(.575), 1, royal); stand(-28.05, f(.86), 1, fit(train('mail', r), f(.86) - f(.575) - 6));
  stand(-32.85, f(.30), 1, train('local', r)); stand(-32.85, f(.62), -1, fit(train('goods', r), f(.94) - long(last) - f(.62) - 6)); stand(-32.85, f(.94), 1, last);
  for (const u of [47.15, -47.15, 68.05, 72.85, -68.05, -72.85]) for (let x = .06 + r.range(0, .1); x < .97;) { const list = train(r.pick(['express', 'local', 'goods', 'goods', 'mail', 'milk', 'express']), r), L = long(list) / len; if (x + L > .98) break; const dir = r.sign(); stand(u, f(dir > 0 ? x + L : x), dir, list); x += L + r.range(.03, .14); }
  // and rows of wagons out in the yards
  for (const out of [0, 1]) for (const g of [-1, 1]) for (let m = 31.05; m < 146; m += 4.8) { const u = g * (yards(m, g)); for (let x = r.range(0, 90); x < 470;) { const n = r.int(3, 16), kind = r.pick(['coal', 'coal', 'van', 'third', 'milk', 'trunks', 'hay', 'barrels', 'first']), firm = r.pick([0, 1, 3, 4, 5, 8, 10, 10, 5]), list = Array.from({ length: n }, () => [r.chance(.8) ? kind : 'van', r.chance(.7) ? firm : r.int(0, 11)]), L = long(list); stand(u, out ? b + 60 + x + L : a - 50 - x, 1, list); x += L + r.range(12, 190); } }
  return S;
}
// Where the tracks of the open yards run, m metres out: a track every 4.8 metres, in the pairs the ground is painted with
const PAIRS = { 1: [31.05, 40.3, 49.55, 60, 70.45], [-1]: [30.45, 40, 49.55, 60, 70.45] };
function yards(m, g) { const i = Math.round((m - 31.05) / 4.8), p = PAIRS[g]; return (i >> 1 < 5 ? p[i >> 1] : 80.05 + 9.6 * ((i >> 1) - 5)) + (i & 1 ? 2.4 : -2.4); }
// What a train is made up of: [vehicle, whose colours]
export function train(kind, r, firm) {
  const n = (k, a, b, c) => Array.from({ length: r.int(a, b) }, () => [k, c]); firm ??= r.pick([0, 1, 2, 3, 4, 6, 8]);
  if (kind === 'express') return [['single', firm], ['tender', firm], ...n('first', 6, 8, firm)]; if (kind === 'royal') return [['bogie', 7], ['tender', 7], ...n('saloon', 4, 4, 7)]; if (kind === 'local') return [['tank', firm], ...n('third', 5, 7, firm)];
  if (kind === 'mail') return [['single', 2], ['tender', 2], ...n('van', 6, 8, 0), ['brake', 0]]; if (kind === 'milk') return [['tank', firm], ...n('milk', 6, 9, 11), ['brake', firm]]; if (kind === 'circus') return [['goods', 9], ['tender', 9], ['lion', 9], ['elephant', 6], ['giraffe', 2], ['lion', 0], ['carriage', 9], ['elephant', 9], ['first', 9], ['first', 6]];
  return [['goods', 5], ['tender', 5], ...Array.from({ length: r.int(8, 13) }, () => [r.pick(['coal', 'coal', 'van', 'barrels', 'trunks', 'hay', 'carriage', 'milk']), r.int(0, 11)]), ['brake', 5]];
}

const FLAT = FLOOR + K.DECK, ONE = ['stall0', 'poster', 'stall1', 'name', 'stall2', 'poster', 'stall3', 'name'], SHOP = { stall0: 1, stall1: 2, stall2: 3, stall3: 4 }; // the top of the platforms; what comes one after another down the middle of the nearest
// Everything that stands on the platforms
function* furnish(A, put, here) {
  const { planet: P, s0, s1, rng } = A, S = P.site, { a, b, c, side } = S, on = (k, s, u, o = {}) => here(s) && put(k, s, u, { y: FLAT, phase: rng.next(), trans: 0, ...o }), n = Math.round((b - a) / 36), clear = (s, u, r = 5) => !S.bridges.some(x => Math.abs(s - x) < r && (Math.abs(u + 20.4) < 4 || Math.abs(u - 28.6) < 4)) && !(Math.abs(s - S.high) < r + 2 && [-80, -60, -40, -20.4, 27.4, 40, 60, 80].some(x => Math.abs(u - x) < 3)), ahead = -PI / 2; // turned to face whoever comes along the line
  for (let i = 0; i <= n; i++) { const s = a + 36 * i; for (const u of [10.8, -20.3]) if (clear(s, u)) on('lamp', s, u); for (const u of [60, -60]) if (i % 2 && Math.abs(s - c) > 40 && clear(s, u)) on('lamp', s, u); } yield;
  for (let i = 0; i < n; i++) {
    const s = a + 36 * i + 18, what = ONE[i % 8], nearB = Math.abs(s - S.board) < 22; if (s < s0 - 60 || s > s1 + 60) continue;
    if (nearB) { on('bigBoard', S.board, 10.8, { yaw: ahead }); on('signBoard', S.board, 10.8, { yaw: ahead, y: FLAT + 2.32, trans: 5 }); }
    else if (what[0] === 's') { on(what, s, 10.8); on('signShop', s, 10.8, { y: FLAT + 2.74, trans: SHOP[what] }); }
    else { on('bunting', s, 10.8 - .72); on('bunting', s, 10.8 + .72); if (what === 'name') { on('nameBoard', s - 6, 9.2, { yaw: ahead * .72 * side }); on('signName', s - 6, 9.2, { yaw: ahead * .72 * side, y: FLAT + 2.12, trans: 0 }); } else for (const [d, u, j] of [[-7, 9, 0], [3, 12.4, 1]]) { on('posterBoard', s + d, u, { yaw: ahead * .66 * side }); on('signPoster', s + d, u, { yaw: ahead * .66 * side, y: FLAT + .6, trans: 6 + (i + j * 3) % 6 }); } }
    for (const d of [-11.5, 11.5]) { on('bench', s + d, 10.2, { yaw: side * PI / 2 }); on('bench', s + d, 11.4, { yaw: -side * PI / 2 }); } on(i % 2 ? 'luggage' : 'luggage2', s + 5.2, 12.6); if (i % 3 === 1) on('churns', s - 5, 13);
    // the platforms on either side
    if (clear(s + 9, -20.3) && Math.abs(s + 9 - S.royal) > 40) { on(i % 3 ? 'bench' : 'sacks', s + 9, -19.6, { yaw: -side * PI / 2 }); on(i % 2 ? 'luggage2' : 'churns', s - 9, -21); } if (i % 4 === 2 && Math.abs(s - S.royal) > 60 && clear(s, -20.3)) { on('stall' + (i >> 2) % 4, s, -20.3); on('signShop', s, -20.3, { y: FLAT + 2.74, trans: SHOP['stall' + (i >> 2) % 4] }); }
    if (Math.abs(s - c) > 50) { on('bench', s, 38.4, { yaw: side * PI / 2 }); on(i % 2 ? 'luggage' : 'sacks', s - 9, 36.5); if (i % 3 === 0) { on('stall' + (i / 3 + 1) % 4, s, 31.6); on('signShop', s, 31.6, { y: FLAT + 2.74, trans: SHOP['stall' + (i / 3 + 1) % 4] }); } if (i % 3 === 1) { on('nameBoard', s, 31, { yaw: ahead * .72 * side }); on('signName', s, 31, { yaw: ahead * .72 * side, y: FLAT + 2.12 }); } }
    for (const g of [-1, 1]) for (let k = 0; k < 3; k++) if (rng.chance(.72)) on('cab', s - 12 + k * 11 + rng.range(-2, 2), g * 80, { yaw: rng.chance(.5) ? 0 : PI }); yield;
  }
  for (const [s, u] of [[a - 26, 6.7], [b + 26, 6.7], [a - 26, -15.6], [b + 26, -15.6]]) on('crane', s, u, { yaw: u * side > 0 ? PI : 0 });
  // the red carpet, and a stand for the band
  for (const d of [-9, 9]) on('carpet', S.royal + d, -23.6); for (let d = -15; d <= 15; d += 3.4) on('rope', S.royal + d, -21.6); on('dais', S.royal + 29, -19.4); on('balloons', S.circus + 6, -18.4); on('balloons', S.seller, 7.2); yield;
  // painters let down from the roof, touching up the arcade
  for (const [x, u] of [[.13, 38.4], [.37, -38.4], [.66, 38.4], [.86, -38.4]]) { const s = a + 36 * Math.round(S.f(x) / 36 - a / 36) + 7; on('cradle', s, u, { y: FLOOR + 11.8 }); for (const d of [-1.1, .9]) on('gent2', s + d, u, { y: FLOOR + 11.9, yaw: -side * Math.sign(u) * PI / 2, phase: 30 + rng.range(.1, 9.9), trans: rng.next() }); }
  // out in the open, along our line: signal boxes, water, sleepers for mending the track, and the men who mend it
  for (const [e, g] of [[a - 26, -1], [b + 26, 1]]) { const y = FLOOR; on('signalBox', e + g * 24, 10.5, { y, yaw: side > 0 ? 0 : PI }); on('waterTower', e + g * 118, 11.5, { y }); on('signalBox', e + g * 236, 10.5, { y, yaw: side > 0 ? 0 : PI }); for (let i = 0; i < 9; i++) { const s = e + g * (44 + i * 31 + rng.range(-6, 6)), u = rng.range(7.5, 13.5); if (Math.abs(i - 2.4) < .8) continue; on('sleepers', s, u, { y, yaw: rng.range(-.2, .2) }); for (let k = rng.int(1, 4); k > 0; k--) on('gent2', s + rng.range(-4, 4), u - 2.2 + rng.range(-1, 1), { y, yaw: side * PI / 2, phase: rng.pick([0, 0, 40, 30]) + rng.range(.1, 9.9), trans: rng.next() }); if (i % 3 === 1) on('lamp', s + 9, 9, { y }); } } yield;
}
// Everyone who is on the platforms
function* crowd(A, put, here) {
  const { planet: P, rng, s0, s1 } = A, S = P.site, { a, b, c, side } = S, q = P.q.density ?? 1, line = u => side * Math.sign(u) * PI / 2; // turned towards our line
  const who = (kids = .16) => rng.chance(kids) ? rng.pick(['boy', 'girl']) : rng.pick(['gent0', 'gent0', 'gent1', 'gent1', 'gent2', 'lady0', 'lady0', 'lady1', 'lady2', 'lady2']), one = (k, s, u, mode, yaw, o) => here(s) && !(u > 25.9 && u < 28.4 && s > late - 19 && s < late + 9) && put(k, s, u, { y: FLAT, yaw, phase: mode * 10 + rng.range(.02, 9.98), trans: rng.next(), scale: rng.range(.94, 1.06) * (k === 'boy' || k === 'girl' ? F.SMALL : 1), ...o }), late = S.depart - 80, S0 = Math.max(a - 26, s0), S1 = Math.min(b + 26, s1);
  // those waiting along an edge; little companies in the middle; people walking up and down; people on benches
  const edge = (u, w, d, look, wild = .12) => { for (let s = S0 + rng.range(0, d); s < S1; s += rng.range(.45, 1.55) * d / q) one(who(), s, u + rng.range(-w, w), rng.chance(wild) ? 4 : rng.chance(.12) ? 8 : 0, look + rng.range(-.7, .7)); }, party = (s, u) => { const n = rng.int(2, 5), t = rng.range(0, TAU); for (let i = 0; i < n; i++) { const g = t + i / n * TAU, r = .45 + n * .11; one(who(.25), s + Math.cos(g) * r, u + Math.sin(g) * r * side, rng.chance(.55) ? 0 : 6, g * -1 + PI); } }, stroll = (u, d) => { for (let s = S0 + rng.range(0, d); s < S1; s += rng.range(.5, 1.5) * d / q) { const k = rng.chance(.16) ? 'barrow' : who(.08); one(k, s, u, k === 'barrow' ? 9 : 1, 0); } };
  edge(5.75, .35, 1.05, line(1), .16); yield; edge(6.7, .4, 2.2, line(1)); stroll(8.0, 9); stroll(13.9, 9); yield; edge(15.6, .5, 2.0, line(-1), .05); for (let s = S0; s < S1; s += rng.range(5, 13) / q) party(s, rng.pick([8.9, 12.9])); yield;
  edge(-15.7, .4, 1.5, line(-1), .14); edge(-24.9, .4, 3.4, line(1), .05); stroll(-17.4, 11); stroll(-23.4, 13); for (let s = S0; s < S1; s += rng.range(6, 15) / q) if (Math.abs(s - S.royal) > 26) party(s, rng.range(-21.5, -18.5)); yield;
  edge(27, .5, 1.7, line(1), .1); stroll(29.6, 12); stroll(35, 14); for (let s = S0; s < S1; s += rng.range(6, 16) / q) party(s, rng.range(31, 44)); yield;
  for (const [u, d] of [[-36, 5], [-43, 7], [55.2, 6], [60, 8], [64, 8], [-55.2, 7], [-61, 8], [76.5, 8], [87, 8], [-76.5, 9], [-86, 9]]) for (let s = S0 + rng.range(0, d); s < S1; s += rng.range(.3, 1.8) * d / q) rng.chance(.4) ? party(s, u + rng.range(-1, 1)) : one(who(), s, u + rng.range(-1.5, 1.5), rng.pick([1, 6, 6]), rng.range(0, TAU)); yield;
  // a seat on a bench
  const n = Math.round((b - a) / 36); for (let i = 0; i < n; i++) { const s = a + 36 * i + 18; for (const d of [-11.5, 11.5]) for (const [u, g] of [[10.2, 1], [11.4, -1]]) for (const x of [-.55, .1, .7]) if (rng.chance(.5)) one(who(.2), s + d + x, u + (g > 0 ? .02 : -.02), 2, side * g * PI / 2); } yield;
  // on the footbridges, leaning out to see
  for (const x of S.bridges) if (here(x)) for (let i = 0; i < 46 * q; i++) { const u = rng.range(-19, 27), f = rng.chance(.75); one(who(.2), x + (f ? -1.05 : 1.05) + rng.range(-.15, .15), u, rng.chance(.34) ? 4 : 0, f ? PI : 0, { y: FLOOR + D.BRIDGE.deck }); } yield;
  // a guard of honour, a band, the station master and his guests
  for (let i = 0; i < 13; i++) { one('guard', S.royal - 15.6 + i * 2.6, -25.1, 8, line(1) + PI, { trans: .5 }); one('guard', S.royal - 15.6 + i * 2.6, -20.9, 8, line(-1) + PI, { trans: .5 }); } for (let i = 0; i < 8; i++) one(i === 3 ? 'drum' : 'horn', S.royal + 25.6 + (i % 4) * 2.25, -19.4 + (i > 3 ? -1.1 : 1.1), 5, line(-1), { y: FLAT + .5, phase: 50 + (i % 4) * .8 + .1 }); one('master', S.royal + 29, -16.2, 3, line(-1) + PI); one('gent0', S.royal + 3, -23.6, 8, 0); one('lady1', S.royal + 1.6, -23.1, 0, 0); one('gent0', S.royal - 1, -24, 0, 0); one('lady0', S.royal - 2.4, -23.3, 0, 0); one('master', S.f(.09), 5.6, 8, line(1)); one('master', S.f(.9), 5.6, 8, line(1)); yield;
  // children in front of the circus train
  for (let i = 0; i < 44 * q; i++) one(rng.chance(.7) ? rng.pick(['boy', 'girl']) : who(0), S.circus + rng.range(-30, 24), -24.6 + rng.range(0, 1) ** 1.6 * 4, rng.chance(.5) ? 4 : 0, line(1)); one('gent2', S.circus + 6.7, -18, 0, 0); one('gent2', S.seller + .7, 7.2, 0, 0); for (let i = 0; i < 9; i++) one(rng.pick(['boy', 'girl']), S.seller + rng.range(-2, 2), 7.2 + rng.range(-1.6, 1.6), rng.pick([0, 4]), 0); for (const x of [.12, .3, .55, .72, .93]) one('bobby', S.f(x), 7.5, 6, line(1)); yield;
  // pigeons, in the clear places
  for (let x = .05; x < .98; x += .068) for (const [u, w] of [[7.6, 1], [-17.2, -1]]) { const s = S.f(x) + (u < 0 ? 26 : 0); if (here(s)) for (let i = 0; i < 16 * q; i++) put('pigeon', s + rng.gauss() * 2.6, u + rng.gauss() * .8, { y: FLAT, phase: rng.next(), glow: w * side > 0 ? 1 : 2, scale: rng.range(.95, 1.25), trans: 0 }); } yield;
}

export default {
  id: 'station', name: 'All Change', biome: 'Victorian station', line: 'Every line in the sky comes in under one roof', R: 3600, works: Timetable,
  sky: { zen: '#2f6fb4', mid: '#7fb0d6', hor: '#f2dcb4', glow: [1.25, .92, .52], glowPow: 9, dens: 1.15, H: 90, fog: 1 / 2300, horW: 2.6, night: 0, fogMax: .90 },
  light: { key: { az: 38, el: 50, col: '#ffe0ae', i: 3.5 }, sky: '#a9c4e0', skyI: .66, gnd: '#c8a274', gndI: .62 },
  sun: { col: [1.5, 1.25, .85], size: .9994 }, nebula: 0, grade: { exposure: 1.0, sat: 1.10, con: 1.05, lift: [.006, .004, .002], gain: [1.02, 1, .97] }, rays: .35, dark: 0, dust: [.80, .74, .64],
  wiggle: 0, smooth: 60, lift: .62, bridgeAt: 6, ballast: '#6f675c', ballastB: '#4c463e', sleeper: '#4a3a2c', ramp: [K.IRON, K.GOLD], relief: true, clouds: { alt: 380, cover: .34, soft: .30, drift: .0006, col: [1, .95, .88] },
  view: { el: .245, rise: 8.4, at: (sp, P) => sstep(P.site.a - 150, P.site.a + 30, sp) * (1 - sstep(P.site.b - 110, P.site.b + 30, sp)) },
  site: plan,
  lat(s, P) { const { a, b, amp } = P.site; return s > a && s < b ? amp * Math.sin((s - a) / (b - a) * PI) ** 2 : 0; },
  height: () => FLOOR,
  farHeight(s, t, x, y, z, P) { const S = P.site, d = Math.abs(t); return FLOOR + (d < YARD + 10 && s > -960 && s < P.ride + 960 ? 0 : 19); },
  mask(s, t, h, P, m) { m[0] = h > FLOOR + 5 ? 1 : 0; },
  uniforms(P) { const S = P.site; return { uYard: { value: new THREE.Vector4(S.a, S.b, S.amp, S.side) }, uLine: { value: new THREE.Vector2(P.ride, 0) } }; },
  ground: `
uniform vec4 uYard; uniform vec2 uLine;
float ln(float d,float w,float px){ float k=max(w,px*.7); return smoothstep(k+px*.6,k-px*.6,d)*min(1.,w/k); }
#ifdef FAR
void afar(inout Gnd g,vec4 st,vec3 up,vec2 w2,float dist){ // from so far off that single roofs are lost, only the great ribs show: a ball of iron and glass, lit from inside
  float cp=length(up.xy), k=smoothstep(4.6,7.2,min(w2.x*cp,w2.y))*smoothstep(5000.,8000.,dist); if(k<=0.) return; vec2 q=vec2(st.x,st.y+648.)/1296., c=(fract(q)-.5)*1296.; c.x*=cp; vec2 e=vec2(.5*1296.*cp,648.)-abs(c); float h=h21(floor(q)*3.7+2.), rib=max(smoothstep(105.,60.,e.x),smoothstep(105.,60.,e.y)), main=smoothstep(230.,170.,abs(st.y)), node=smoothstep(330.,230.,length(e));
  vec3 a=mix(mix(vec3(.035,.17,.15),vec3(.10,.30,.25),h),vec3(.86,.78,.58),rib); a=mix(a,vec3(.42,.085,.045),main); a=mix(a,vec3(.92,.60,.16),node*(1.-main)); g.alb=mix(g.alb,a,k); g.nrm*=1.-k; g.rough=mix(g.rough,.45,k); g.metal*=1.-k; g.ao=mix(g.ao,1.,k); g.emi=mix(g.emi,vec3(1.,.55,.18)*.16*h*h*(1.-rib)*(1.-main),k);
}
#endif
void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
  float s=st.x, x=(s-uYard.x)/(uYard.y-uYard.x), sx=x>0.&&x<1.?sin(x*3.14159265):0., u=(st.y-uYard.z*sx*sx)*uYard.w, au=abs(u); vec2 w2=fwidth(st.xy); float px=max(w2.x,w2.y)+1e-3; vec4 a=nz(p*.031),b=nz(p*.17),f=nz(p*.71);
#ifdef FAR
  if(m.x>.5||au>151.){ // roofs, as far as the eye can see: seen from here they are painted, the shine of the curve and all
    vec3 F=normalize(vec3(up.y,-up.x,0.)), R=cross(F,up); float cp=length(up.xy), S=s*cp, v=(abs(st.y)-97.)/54., q=fract(v)*2.-1., j=floor(v), wide=27., al=abs(fract(s/432.+.31)-.5)*432.; vec2 id=vec2(j,floor(s/108.)); bool cross_=al<36.; vec3 T=R*sign(st.y); if(cross_){ q=al/36.; if(fract(s/432.+.31)<.5) q=-q; T=F; wide=36.; id=vec2(floor(st.y/108.),floor(s/432.)); }
    float aq=abs(q), h=h21(id+7.), y=sqrt(max(1.-q*q,.0)), far_=smoothstep(4.,17.,px), along=cross_?st.y:S; vec3 slate=vec3(.115,.135,.155)*(.85+.3*b.x), iron=vec3(.045,.13,.11), glass=vec3(.10,.17,.19)*(.8+.5*h); float bars=ln(abs(fract(along/18.)-.5)*18.,.35,px)*.8, haunch=smoothstep(.86-px*.02,.90+px*.02,aq), ridge=smoothstep(.055+px*.03,.03,aq);
    bool yard=!cross_&&h21(vec2(j,floor(s/432.+.31))+3.)>.90; g.alb=mix(mix(glass,iron,bars),slate,haunch); g.alb=mix(g.alb,vec3(.55,.60,.55),ridge*.8); g.rough=mix(.24,.6,max(haunch,bars)); g.metal=mix(.55,0.,max(haunch,bars)); g.nrm=T*clamp(q*.63/max(y,.35),-1.4,1.4)*(1.-far_*.75); g.ao=mix(1.,.55,smoothstep(.90,1.,aq)*(1.-far_));
    g.emi=vec3(1.,.62,.25)*.05*(1.-haunch)*(.3+h)*(1.-bars);
    if(yard){ float t=abs(fract(v*54./4.8)-.5)*4.8; g.alb=mix(vec3(.095,.085,.072)*(.7+.6*b.x),vec3(.45),ln(abs(t-.95),.08,px)); g.rough=.95; g.metal=0.; g.nrm=vec3(0.); g.ao=.7; g.emi=vec3(0.); float tr=step(.45,h21(vec2(floor(v*54./4.8),floor(s/150.))))*step(t,1.6); g.alb=mix(g.alb,mix(vec3(.30,.05,.03),vec3(.35,.30,.20),h21(vec2(floor(v*54./4.8),2.))),tr); }
    afar(g,st,up,w2,dist); return; }
#endif
  bool in_=s>uYard.x-2.&&s<uYard.y+2.; float d=min(min(min(abs(u-21.45),abs(u+10.2)),min(abs(au-49.55),abs(au-70.45))),abs(u+30.45)); if(!in_){ d=min(d,min(min(abs(u-31.05),abs(u-40.3)),min(abs(u+20.3),abs(au-60.)))); d=min(d,abs(u+40.)); if(au>75.) d=min(d,abs(fract((au-80.05)/9.6+.5)-.5)*9.6); }
  float t=abs(d-2.4), k=(a.x*.6+b.x*.4); vec3 c=mix(vec3(.078,.070,.060),vec3(.150,.134,.112),smoothstep(.3,.7,b.w*.5+f.x*.5)); c*=(.72+.56*k)*(in_?1.45:1.); c=mix(c,vec3(.045,.042,.040),.55*smoothstep(.75,.0,t)*smoothstep(.35,.65,a.y+.15)+.25*smoothstep(.45,.6,a.w));
  float tie=abs(fract(s/.82)-.5)*.82, fade=smoothstep(.55,.12,px); vec3 wood=vec3(.105,.075,.050)*(.7+.6*h11(floor(s/.82)+floor(u/4.8)*17.)); c=mix(c,wood,smoothstep(1.38,1.30,t)*mix(.32,smoothstep(.16,.12,tie),fade)); c=mix(c,vec3(.62,.60,.57),ln(abs(t-.95),.05,px)*smoothstep(60.,200.,dist));
  if(!in_){ float grass=smoothstep(.56,.70,a.x*.7+f.w*.35)*smoothstep(1.2,1.9,t); c=mix(c,vec3(.13,.17,.05)*(.6+.8*f.x),grass*.7); c=mix(c,vec3(.21,.18,.14)*(.8+.4*b.x),smoothstep(2.2,2.35,t)*smoothstep(.45,.62,a.w)*.8); }
  g.alb=c; g.rough=.93; g.nrm=(f.xyw-.5)*.5+(b.yxw-.5)*.3; g.ao=in_?.85:1.;
#ifdef FAR
  afar(g,st,up,w2,dist);
#endif
}`,
  *models() {
    const iron = (geo, o) => ({ geo, kind: 'iron', user: K.ROOF, grain: .06, rim: .18, ...o }), mason = (geo, o) => ({ geo, kind: 'mason', user: K.MASON, grain: .10, rim: .12, ...o }), pave = (geo, o) => ({ geo, kind: 'pave', user: K.PAVE, grain: 0, rim: .05, ...o }), glass = (geo, user, o) => ({ geo, kind: 'pane', user, glaze: true, double: true, rim: 0, grain: 0, shadow: false, order: -4, ...o }), roof = { shadow: false };
    yield { rib: iron(K.rib(K.NAVE), roof) }; yield { ribA: iron(K.rib(K.AISLE), roof) }; yield { ribBig: iron(K.rib(K.NAVE, 1), roof) }; yield { purlin: iron(K.purlins(K.NAVE), roof) }; yield { purlinA: iron(K.purlins(K.AISLE), roof) }; yield { haunch: iron(K.haunch(K.NAVE), roof) }; yield { haunchA: iron(K.haunch(K.AISLE), roof) };
    yield { glass: glass(K.vaultGlass(K.NAVE), K.LINE + K.PANE + K.VAULT.slice(K.LINE.length), { kind: 'vault' }) }; yield { glassA: glass(K.vaultGlass(K.AISLE), '', { kind: 'vault' }) }; yield { domeRib: iron(K.domeRibs(), { ...roof, kind: 'domed', user: K.DOMED }) }; yield { domeGlass: glass(K.domeGlass(), K.LINE + K.PANE + K.DOMED.slice(K.LINE.length), { kind: 'domeglass' }) }; yield { lantern: iron(K.lantern(), roof) }; yield { ring: iron(K.ring(), roof) }; yield { groin: iron(K.groin(), { ...roof, user: undefined, kind: 'std' }) };
    yield { column: iron(K.column()) }; yield { arcade: iron(K.arcade(), { cast: K.arcade(true) }) }; yield { wall: mason(K.wallBay(), { cast: K.plainWall() }) }; yield { gable: mason(K.gable(K.NAVE), roof) }; yield { gableA: mason(K.gable(K.AISLE), roof) }; yield { fan: iron(K.fan(K.NAVE), roof) }; yield { fanA: iron(K.fan(K.AISLE), roof) }; yield { fanGlass: glass(K.fanGlass(K.NAVE), K.SCREEN, { kind: 'screen', order: -5 }) }; yield { fanGlassA: glass(K.fanGlass(K.AISLE), '', { kind: 'screen', order: -5 }) };
    yield { turret: mason(K.turret()) }; yield { tower: mason(K.tower(), roof) }; yield { clock: iron(K.clock()) }; yield { hour: iron(K.hand(0), roof) }; yield { minute: iron(K.hand(1), roof) }; yield { slab12: pave(K.slab(12)) }; yield { slab19: pave(K.slab(19.2)) }; yield { slab11: pave(K.slab(11.2)) }; yield { slab10: pave(K.slab(10.2)) }; yield { rails: iron(K.rails(), { shadowAt: 90 }) };
    const stock = (geo, far, o) => ({ geo, far, kind: 'stock', user: T.PAINT, anim: T.RUN, runs: true, grain: 0, rim: .25, latLod: 64, shadowAt: 240, ...o }), E = T.ENGINES; for (const k in E) yield { [k]: stock(T.engine(E[k]), T.farther.engine(E[k])) }; yield { tender: stock(T.tender(), T.farther.box(5.6, 1.6, '#17171c')) }; yield { first: stock(T.clerestory(), T.farther.coach(12)) }; yield { saloon: stock(T.clerestory(1), T.farther.coach(13)) }; yield { third: stock(T.compartment(), T.farther.coach(8.4, 1.42, 0)) };
    yield { van: stock(T.van(), T.farther.box(6.4, 2.5, '#cfc9bb')) }; yield { brake: stock(T.van(1), T.farther.box(6.4, 2.5, '#cfc9bb')) }; yield { milk: stock(T.tun(), T.farther.box(6.2, 2.2)) }; yield { carriage: stock(T.coachOnFlat(), T.farther.box(6.8, .5, '#8f1626')) }; ['coal', 'barrels', 'trunks', 'hay'].forEach((k, i) => { this._stock = { ...this._stock, [k]: [T.open(i), T.farther.box(6, 1.1, ['#17171c', '#a06a35', '#a87848', '#d9b552'][i])] }; }); yield Object.fromEntries(Object.entries(this._stock).map(([k, [g, f]]) => [k, stock(g, f)])); yield { lion: stock(T.cage(0), T.farther.box(6.8, 2.6, '#f8c730')) }; yield { elephant: stock(T.cage(1), T.farther.box(6.8, 1.2, '#8b8a92')) }; yield { giraffe: stock(T.cage(2), T.farther.box(6.8, 1.9, '#e0a548')) }; yield { tram: stock(T.tram(), null) }; yield { handcar: stock(T.handcar(), null) }; yield { beam: stock(T.beam(), null) };
    // people, and the things people need at a station
    const folk = (geo, far, o) => ({ geo, far, cast: this._cast?.get(far), kind: 'folk', user: F.CLOTH, anim: F.PEOPLE, uniforms: { uL1p: G.uL1p }, sway: 0, grain: 0, rim: .45, latLod: 46, lodAt: 50, shadowAt: 110, r: 14, ...o }), far = i => { const g = F.far(i); (this._cast ||= new Map()).set(g, F.shade(i)); return g; }, man = far(0), woman = far(1), kid = far(2), red = far(3), std = (geo, o) => ({ geo, grain: .10, rim: .3, shadowAt: 160, ...o });
    yield { gent0: folk(F.gent(0), man) }; yield { gent1: folk(F.gent(1), man) }; yield { gent2: folk(F.gent(2), man) }; yield { lady0: folk(F.lady(0), woman) }; yield { lady1: folk(F.lady(1), far(5)) }; yield { lady2: folk(F.lady(2), woman) }; yield { boy: folk(F.child(0), kid) }; yield { girl: folk(F.child(1), kid) }; yield { porter: folk(F.uniform(0), man) }; yield { barrow: folk(F.uniform(0, 1), far(4)) }; yield { master: folk(F.uniform(1), man) }; yield { bobby: folk(F.uniform(2), man) }; yield { horn: folk(F.uniform(3), red) }; yield { drum: folk(F.uniform(4), far(6)) }; yield { guard: folk(F.uniform(5), red) }; yield { leaner0: folk(F.leaner(0), null, roof) }; yield { leaner1: folk(F.leaner(1), null, roof) }; yield { leaner2: folk(F.leaner(2), null, roof) };
    yield { pigeon: { geo: F.pigeon(), kind: 'pigeon', anim: F.PIGEON, uniforms: { uL1p: G.uL1p }, sway: 0, grain: 0, rim: .3, range: 190, shadowAt: 40, r: 110 } };
    yield { bench: std(D.bench(), { range: 420 }) }; yield { luggage: std(D.luggage(1), { range: 420 }) }; yield { luggage2: std(D.luggage(5), { range: 420 }) }; yield { lamp: std(D.lampPost()) }; yield { stall0: std(D.kiosk(0)) }; yield { stall1: std(D.kiosk(1)) }; yield { stall2: std(D.kiosk(2)) }; yield { stall3: std(D.kiosk(3)) }; yield { balloons: std(D.balloons()) }; yield { balloon: std(D.balloon()) }; yield { churns: std(D.churns(), { range: 420 }) }; yield { sacks: std(D.sacks(), { range: 420 }) }; yield { carpet: std(D.carpet(), { shadow: false }) }; yield { rope: std(D.rope(), { range: 420 }) }; yield { bunting: std(D.bunting(), { kind: 'cloth', double: true, shadowAt: 60 }) }; yield { dais: std(D.dais()) }; yield { posterBoard: std(D.posterBoard(), { range: 420 }) }; yield { nameBoard: std(D.nameBoard(), { range: 420 }) }; yield { bigBoard: std(D.bigBoard()) }; yield { crane: std(D.crane()) }; yield { cab: std(D.cab(), { shadowAt: 50 }) }; yield { cradle: std(D.cradle(), { range: 420 }) }; yield { signalBox: std(D.signalBox()) }; yield { waterTower: std(D.waterTower()) }; yield { sleepers: std(D.sleepers(), { range: 420 }) };
    yield { bridge: iron(D.footbridge(), { user: undefined, kind: 'std' }) }; yield { viaduct: iron(D.viaduct(), { user: undefined, kind: 'std' }) }; yield { bracket: iron(D.bracket(40 - D.TRAM.u[0]), { user: undefined, kind: 'std' }) }; yield { bracket2: iron(D.bracket(40 + D.TRAM.u[1]), { user: undefined, kind: 'std' }) }; yield { hanger: iron(D.hanger(), { user: undefined, kind: 'std' }) }; yield { overRail: iron(D.overRail(), { user: undefined, kind: 'std' }) }; yield { signal: iron(D.signal(), { user: undefined, kind: 'std' }) }; yield { arm: iron(D.arm(), { user: undefined, kind: 'std' }) };
    { const u = yield* D.sheet(WORLDS), sign = (w, h, d) => ({ geo: D.sign(w, h, d), kind: 'sign', user: D.SIGNS, uniforms: u, grain: 0, rim: 0, shadow: false, range: 420 }); yield { signName: sign(5.8, .85, .14) }; yield { signShop: sign(2.5, .47, 3.04) }; yield { signPoster: sign(2.2, 3.3, .1) }; yield { signBoard: sign(9.5, 3.15, .34) }; }
    yield { shed: mason(K.shed(), { ...roof, kind: 'shed', user: K.SHED }) }; yield { cupola: mason(K.cupola(), { ...roof, kind: 'shed', user: K.SHED }) };
  },
  *scatter(A) {
    const { rng, planet: P, s0, s1 } = A, S = P.site, { a, b, c, side } = S, here = s => s >= s0 && s < s1, put = (kind, s, u, o = {}) => A.put(kind, s, S.at(s, u), { y: FLOOR, phase: s - c, trans: 1e4, ...o, yaw: S.yaw(s) + (o.yaw || 0) }), each = (d, off, fn) => { for (let i = Math.ceil((s0 - off) / d); i * d + off < s1; i++) fn(i * d + off, i); };
    // rails, on every track
    each(18, a + 9, s => { const out = s < a || s > b; if (s < -760 || s > P.ride + 760) return; for (const m of out ? [...INSIDE, ...OUTSIDE] : INSIDE) for (const g of [-2.4, 2.4]) put('rails', s, m + g); }); yield;
    // platforms, which reach a little way out into the open at both ends
    each(18, a + 9, s => { if (s > a - 40 && s < b + 40) for (const [u0, u1, k] of PLAT) if (Math.abs(u0 + u1) < 160 || s > a && s < b) put(k, s, (u0 + u1) / 2); }); yield;
    // columns with an arcade between them, except under the dome; the walls beyond
    each(36, a, s => { if (s < a - 1 || s > b + 1) return; const m = s - c; if (Math.abs(m) > 50 && s > a + 1 && s < b - 1) for (const u of [-40, 40]) put('column', s, u); }); each(36, a + 18, s => { if (s < a || s > b || Math.abs(s - c) < 50) return; for (const u of [-40, 40]) put('arcade', s, u); }); each(18, a + 9, s => { if (s < a || s > b) return; for (const u of [-1, 1]) put('wall', s, 94 * u, { yaw: u * side > 0 ? 0 : PI }); }); yield;
    // trains that are not going anywhere just now
    for (const q of S.stock) if (here(q.s)) put(q.type, q.s, q.u, { y: FLOOR + .62, yaw: q.dir > 0 ? 0 : PI, trans: q.firm, phase: (q.s * 7.3) % 1 }); yield;
    yield* furnish(A, put, here); yield* crowd(A, put, here);
    // walls of the open yards, and the lesser roofs beyond them
    each(18, a + 9, s => { if (s > a && s < b || s < -960 || s > P.ride + 960) return; for (const u of [-1, 1]) put('wall', s, YARD * u, { yaw: u * side > 0 ? 0 : PI }); }); yield;
    each(36, a + 18, (s, i) => { for (const g of [-1, 1]) for (let j = s > a && s < b ? 0 : 1; j < 10; j++) put('shed', s, g * (97 + ROW * (j + .5)), { trans: hash3(i, j * g, P.seed % 97) }); }); yield;
    each(216, a + 90, (s, i) => { for (const g of [-1, 1]) for (let j = 1; j < 10; j++) if (hash3(i, j, g + P.seed % 89) > .82) put('cupola', s, g * (97 + ROW * (j + .5)), { scale: .8 + .5 * hash3(j, i, g), trans: hash3(i, j * g, 5) }); });
  }
};
