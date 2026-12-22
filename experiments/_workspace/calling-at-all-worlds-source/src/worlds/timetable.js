import * as THREE from 'three';
import { propDepth, raw, VS_HEAD, OUT, shared } from '../gfx/materials.js';
import { PREC, NOISE } from '../gfx/glsl.js';
import { G } from '../gfx/env.js';
import { Glows, Puffs } from '../gfx/particles.js';
import { V, copies, mesh, group, facing } from '../meet/tools.js';
import { clamp, lerp, sstep, sstep5, smin, smax, Rng, TAU, PI } from '../lib/math.js';
import { DOME, CLOCK, TOWER, NAVE, FOOT, DECK, FLOOR } from './stationkit.js';
import { ENGINES, LONG } from './stationstock.js';
import { TRAM, HIGH } from './stationprops.js';
import { train } from './station.js';

// Everything at the station that moves or can be seen from far off: the roof, the great clock and the trains. Where a train is
// depends only on how far along the line ours has come, so there is always something arriving just as we go by. `now` is that same
// distance as the traffic counts it: see Route.evenly.
const Q = THREE.Quaternion, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), about = (ax, a) => new Q().setFromAxisAngle(ax, a), HIDE = V(0, -400, 0), NONE = new Q(), _q = new Q(), GAP = .85, RAIL = FLOOR + .62, PACE = 42;

export class Timetable {
  constructor(P) {
    this.P = P; const S = this.S = P.site, { a, b, c, side, bays } = S; this.org = P.pos(P.ride * .5, 0, 0); this.g = group(); this.g.matrix.makeTranslation(this.org.x, this.org.y, this.org.z); P.group.add(this.g); this.all = []; this.star = V(); this.heed = 0; this.mood = ''; this.beat = this.ship0 = -99; this.roar = this.pan = 0; this.gl = new Glows(14); this.g.add(this.gl.mesh);
    // ---- the roof: three vaults of eighteen-metre bays, farthest first so that glass lies over glass in the right order
    const lay = (name, list, reach) => { const g = this.set(name, list.length, false, a, b, reach); list.forEach(([s, u, x = 0, yaw = 0, y = 0, size = 1, tall = 1], i) => g.put(i, this.at(s, S.at(s, u), FLOOR + y), size, this.face(s, S.at(s, u), S.yaw(s) + yaw), [1, 1, 1], 1, s - c, x, tall)); return g; }, rows = (n, off, us, skip) => { const l = []; for (let i = n - 1; i >= 0; i--) for (const u of us) { const s = a + off + i * 18; if (!skip || !skip(s, u)) l.push([s, u, (P.latRaw(s) - P.latRaw(c)) + u * side]); } return l; };
    const under = s => Math.abs(s - c) < 44, big = s => Math.abs(Math.abs(s - c) - 54) < 1; for (const [k, us, no] of [['', [0], under], ['A', [-67, 67]]]) { lay('glass' + k, rows(bays, 9, us, no)); lay('haunch' + k, rows(bays, 9, us, no)); lay('purlin' + k, rows(bays, 9, us, no)); lay('rib' + k, rows(bays + 1, 0, us, s => no?.(s) || !k && big(s))); } lay('ribBig', [c + 54, c - 54].map(s => [s, 0, 1e4]));
    const mid = [[c, 0, 1e4 + P.latRaw(c + 54) - P.latRaw(c)]]; for (const k of ['domeGlass', 'domeRib', 'lantern', 'ring', 'clock']) lay(k, mid); lay('groin', [[c, 0]]); const ends = [[b + 1.6, PI], [a - 1.6, 0]]; for (const [k, us] of [['', [0]], ['A', [-124, -67, 67, 124]]]) for (const n of ['gable', 'fan', 'fanGlass']) lay(n + k, ends.flatMap(([s, y]) => us.map(u => [s, u, 1e4, y]))); lay('turret', [a - 1.6, b + 1.6].flatMap(s => [-151, -94.6, -40, 40, 94.6, 151].map(u => [s, u, 1e4]))); this.towers = [[a + 6, -104], [a + 6, 104], [b - 6, 104]]; lay('tower', this.towers.map(([s, u]) => [s, u, 1e4]));
    this.hands = [this.set('hour', 16, true, a, b), this.set('minute', 16, true, a, b)]; this.told = -1;
    // ---- what crosses over the platforms: two footbridges, the high line, and the rails of the hanging railway on their arms
    const over = 900, flip = side > 0 ? 0 : PI; lay('bridge', S.bridges.map(s => [s, 0, 0, flip]), over); lay('viaduct', [[S.high, 0, 0, flip]], over); const arms = [[], []], beams = [], rods = [];
    for (let s = a; s < b - 1; s += 18) for (const u of TRAM.u) beams.push([s + 9, u, 0, 0, TRAM.y]); for (let s = a + 36; s < b - 1; s += 36) TRAM.u.forEach((u, i) => { if (Math.abs(s - c) > 50) arms[i].push([s, 40 * Math.sign(u), 0, side * Math.sign(u) > 0 ? PI : 0, TRAM.y]); }); // under the dome there are no columns, and it hangs on long rods
    for (const d of [-36, -12, 12]) for (const u of TRAM.u) { const top = FOOT + DOME.H * Math.sqrt(1 - (d * d + u * u) / DOME.R ** 2) - 1; rods.push([c + d, u, 0, 0, top, .16, (top - TRAM.y - .5) / .16]); } lay('overRail', beams, over); lay('bracket', arms[0], over); lay('bracket2', arms[1], over); lay('hanger', rods, over);
    this.shafts(); this.start();
    for (const q of this.all) q.sent();
  }
  // ---- helpers
  at(s, t, h) { return this.P.pos(s, t, h).sub(this.org); }
  face(s, t, yaw = 0) { const a = this.P.axes(s, t), q = new Q().setFromRotationMatrix(M.makeBasis(a.f, a.up, a.r)); return yaw ? q.multiply(about(Y, yaw)) : q; }
  set(name, n, moving, s0, s1, reach = 3400) {
    const P = this.P, d = P.models[name], g = copies(d.geo, n, moving), m = mesh(g, P.propMat(d), d.order || 0); this.g.add(m); let x = null; if (d.shadow !== false) { let h = g; if (d.far) { h = this.like(g, d.far); this.spare.push(h); } x = mesh(h, propDepth(true, d, P)); x.layers.set(1); this.g.add(x); }
    for (let i = 0; i < n; i++) g.put(i, HIDE, 0, NONE); g.see = sp => { m.visible = sp > s0 - reach && sp < s1 + (reach < 3400 ? 130 : 700); if (x) x.visible = sp > s0 - 430 && sp < s1 + 110; }; this.all.push(g); return g;
  }
  spare = [];
  like(g, geo) { const h = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'aCol', 'aMat']) h.setAttribute(k, geo.getAttribute(k)); for (const k of ['iPos', 'iRot', 'iTint', 'iMisc']) h.setAttribute(k, g.getAttribute(k)); h.setIndex(geo.index); h.instanceCount = g.instanceCount; h.free = () => { for (const k of ['position', 'normal', 'aCol', 'aMat', 'iPos', 'iRot', 'iTint', 'iMisc']) h.deleteAttribute(k); h.setIndex(null); h.dispose(); }; return h; } // the same copies of another model
  // The roofs in the way of the sun, for whatever is lit under them. Called before anything is drawn while this is the nearest world
  overhead(C) { const { P, S } = this; G.uHall.value.set(1, S.a, S.b, S.c); G.uHallB.value.set(S.amp, P.R, FLOOR, 0); G.uHallL.value.copy(P.env.keyL); G.uHallM.value.setFromMatrix4(M2.makeRotationFromQuaternion(_q.copy(P.quat).invert())); G.uHallC.value.copy(P.center).sub(C); }
  // Sunbeams in the smoke: one curved sheet to a bay, from the glass down the way the light falls
  shafts() {
    const { P, S } = this, q = P.q.density ?? 1; if (q < .6 && !P.q.small) return; const every = q < .9 ? 2 : 1, N = 12, pos = [], dat = [], idx = [], L = P.env.keyL, edge = Math.acos(.86);
    for (let i = S.bays - 1; i >= 0; i -= every) { const s = S.a + 9 + i * 18; if (Math.abs(s - S.c) < 58) continue; const base = pos.length / 3; for (let k = 0; k <= N; k++) { const a = lerp(edge, PI - edge, k / N), u = NAVE.hw * Math.cos(a), h = FOOT + NAVE.rise * Math.sin(a) - 1.2, p = this.at(s, P.latRaw(s) + u, FLOOR + h), up = P.axes(s, 0).up, T = (h - .6) / Math.max(L.dot(up), .3); for (const v of [0, 1]) { const w = p.clone().addScaledVector(L, -T * v); pos.push(w.x, w.y, w.z); dat.push(k / N, v, i, T); } if (k) { const j = base + k * 2; idx.push(j - 2, j - 1, j, j, j - 1, j + 1); } } }
    if (!pos.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('aD', new THREE.BufferAttribute(new Float32Array(dat), 4)); g.setIndex(idx); const u = this.beamU = { uK: { value: 0 }, uCol: { value: V() } };
    const m = this.beams = mesh(g, raw({ uniforms: { ...shared('uNoise', 'uTime'), ...u }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: VS_HEAD + `in vec3 position; in vec4 aD; out vec4 vD; out float vF; void main(){ vec4 w=modelMatrix*vec4(position,1.); vD=aD; float d=length(w.xyz); vF=d; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: PREC + NOISE + `in vec4 vD; in float vF; uniform float uK; uniform vec3 uCol; ${OUT} void main(){ float x=vD.x*98., e=abs(fract(x/5.2+.5)-.5)*5.2; float bar=smoothstep(.10,.75,e), n=nz(vec3(vD.x*2.1+vD.z*.37,uTime*.008,vD.z*.13)).x, m=nz(vec3(vD.x*5.3+vD.z*.71,uTime*.013+vD.y*.12,.4)).w; float a=smoothstep(.42,.74,n*.62+m*.38)*(.45+.55*bar)*smoothstep(0.,.10,vD.x)*smoothstep(1.,.90,vD.x)*smoothstep(0.,.10,vD.y)*(1.-.82*vD.y); a*=smoothstep(38.,110.,vF)*(1.-smoothstep(330.,520.,vF)); if(a<.004) discard; oCol=vec4(uCol*a*uK,1.); }` }), 44); m.visible = false; this.g.add(m); (this.mats ||= []).push(m.material);
  }
  // ---- trains
  start() {
    const { P, S } = this, r = new Rng(P.seed + 11), f = S.f, k = P.ride, meet = (m, pace) => sp => m + (m - sp) * pace, stop = (x, pace) => sp => { const q = x - 25 - sp; return x + (q > 0 ? pace * q * q / (q + 420) : 0); }, len = l => l.reduce((n, [t]) => n + LONG[t] + GAP, -GAP);
    const five = c => [['single', c], ['tender', c], ...Array.from({ length: 5 }, () => ['first', c])], flyer = five(r.pick([1, 8, 2])), depart = five(r.pick([0, 4])), D0 = S.depart, L0 = len(depart);
    this.leave = D0 - 110; const away = q => q > 0 ? .55 * q * q / (q + 420) : 0; this.away = away; this.tail0 = D0 - L0;
    this.trains = [
      { u: -7.8, dir: 1, list: flyer, x: sp => smax(118, .063 * k + .86 * sp, 170), lean: 2, name: 'race' }, // sets off as we come and keeps up with us half the way
      { u: -12.6, dir: -1, list: train('goods', r), x: meet(f(.17), .55) }, { u: -12.6, dir: -1, list: train('express', r, r.pick([3, 6])), x: meet(f(.70), .6), lean: 1 },
      { u: 19.05, dir: -1, list: train('local', r, r.pick([2, 1])), x: stop(f(.24), .4), lean: 1 }, { u: 19.05, dir: -1, list: five(r.pick([6, 3])), x: stop(f(.77), .42), lean: 1 },
      { u: 23.85, dir: 1, list: depart, x: sp => D0 + away(sp - this.leave), lean: 2, name: 'depart' }
    ].map(o => ({ ...o, long: len(o.list), wait: r.range(0, 1) }));
    // the high line, straight across over our heads, and the two cars of the hanging railway
    this.high = { list: [['tank', 3], ...Array.from({ length: 5 }, () => ['third', 3])], x: sp => -74 + (sp - (S.high - 330)) * .55 }; this.trams = [{ u: TRAM.u[0], dir: 1, x: sp => f(.16) + .60 * sp, firm: 7 }, { u: TRAM.u[1], dir: -1, x: sp => f(.33) + (f(.33) - sp) * .4, firm: 6 }];
    const count = {}, add = (t, n = 1) => { count[t] = (count[t] || 0) + n; }; for (const o of [...this.trains, this.high]) for (const [t] of o.list) add(t); add('tram', 2); this.cars = {}; for (const t in count) this.cars[t] = this.set(t, count[t], true, -500, k + 100, 1500);
    // heads and hands out of the windows
    this.lean = [0, 1, 2].map(i => this.set('leaner' + i, 40, true, -300, k, 700)); this.rng = r; for (const o of this.trains) if (o.lean) o.people = o.list.flatMap(([t], i) => t === 'first' || t === 'third' ? Array.from({ length: o.lean === 2 ? r.int(2, 4) : r.int(1, 2) }, () => ({ i, x: t === 'first' ? -5 + 1.25 * r.int(0, 8) : 2.75 * r.int(-1, 1), who: r.int(0, 2), ph: r.range(0, 9.9) })) : []);
    this.hand = this.set('handcar', 1, true, 0, k, 700); this.pump = this.set('beam', 1, true, 0, k, 700); this.men = this.set('gent2', 3, true, 0, k, 700); // two men who have to pump for their lives, and one who nearly misses his train
    this.lost = this.set('balloon', 1, true, S.seller, S.seller + 260, 500);
    // what there is to hear along the way: how far along, what, and on which side
    const R = .7 * S.side, L1 = -R; this.cues = [[S.a + 22, 'crowd', R], [S.a + 128, 'rival', L1], [S.a + 182, 'answer', 0], [f(.17) - 12, 'meet', L1], [S.circus - 24, 'lion', L1], [S.circus + 24, 'elephant', L1], [this.leave - 34, 'rightaway', R], [this.leave + 4, 'depart', R], [this.leave + 35, 'aboard', R], [S.c - 50, 'strike', 0], [S.royal + 14, 'fanfare', L1], [f(.70) - 12, 'meet', L1], [f(.66), 'crowd', R]];
    // signals beside our line: they drop to let us by, and go back to danger behind us
    this.posts = [S.a - 34, f(.31), S.c + 62, S.b - 40]; const post = this.set('signal', 4, false, S.a, S.b, 900); this.posts.forEach((s, i) => post.put(i, this.at(s, S.at(s, -3.95), RAIL - .5), 1, this.face(s, S.at(s, -3.95), S.yaw(s)))); this.arms = this.set('arm', 4, true, S.a, S.b, 900);
    // steam. Trains that are standing about have some too
    this.puffs = new Puffs({ env: P.env }, 340); this.puffs.now = 0; this.g.add(this.puffs.mesh); (this.mats ||= []).push(this.puffs.mesh.material); this.idle = S.stock.filter(q => ENGINES[q.type] && Math.abs(q.u) < 56 && q.s > S.a - 60 && q.s < S.b + 60).map(q => ({ s: q.s + q.dir * (ENGINES[q.type].front - .75), u: q.u, h: RAIL + ENGINES[q.type].y + ENGINES[q.type].R + 1.2, due: r.range(0, 1) }));
  }
  // A vehicle of length L with its middle at s, turned with the bend
  on(s, u, L) { const S = this.S, d = L * .32, p = this.at(s - d, S.at(s - d, u), RAIL), q = this.at(s + d, S.at(s + d, u), RAIL); return { p: p.clone().add(q).multiplyScalar(.5), d: q.sub(p), up: this.P.axes(s, S.at(s, u)).up }; }
  run(t, sp, now, dt) {
    const { P, S } = this, n = {}, put = (type, ...a) => { const i = n[type] || 0; n[type] = i + 1; this.cars[type].put(i, ...a); }, lean = [0, 0, 0], one = [1, 1, 1], near = s => s > sp - 130 && s < sp + 330; this.place = {};
    for (const o of this.trains) {
      const x = o.x(now), dir = o.dir; let y = x; const v = clamp(Math.abs(x - (o.was ?? x)) / Math.max(dt, .004) / 20); o.was = x; if (o.name) this.place[o.name] = x; { const lo = Math.min(x, x - dir * o.long), d = Math.hypot(Math.max(lo - sp + 22, sp - 22 - lo - o.long, 0), o.u), k = .5 * v / (1 + (d / 11) ** 2); if (k > this.roar) { this.roar = k; this.pan = clamp(o.u * S.side / 14, -.8, .8); } } o.at = o.list.map(([type, firm]) => { const L = LONG[type], s = y - dir * L / 2; y -= dir * (L + GAP); if (s < -940 || s > P.ride + 940) { put(type, HIDE, 0, NONE); return null; } const w = this.on(s, o.u, L), q = facing(dir > 0 ? w.d : w.d.clone().negate(), w.up); put(type, w.p, 1, q, one, 1, s * dir, firm); return { p: w.p, q, s }; });
      if (o.people) for (const m of o.people) { const c = o.at[m.i]; if (!c || !near(c.s) || lean[m.who] >= 40) continue; const z = o.u * S.side < 0 ? 1 : -1, zz = z * dir; this.lean[m.who].put(lean[m.who]++, c.p.clone().add(V(m.x, 1.24, zz * 1.46).applyQuaternion(c.q)), 1, c.q.clone().multiply(about(Y, -zz * PI / 2)), one, 1, m.ph, (m.ph * 7.7) % 1); }
      // smoke in time with the wheels, and a white cloud from the cylinders as a train comes to a stand
      const e = ENGINES[o.list[0][0]], c = o.at[0]; if (c && dt > 0 && near(c.s)) { o.wait -= dt * lerp(1.5, 14, v); if (o.wait < 0) { o.wait = 1; const p = c.p.clone().add(V(e.front - .75, e.y + e.R + 1.25, 0).applyQuaternion(c.q)), f = X.clone().applyQuaternion(c.q), up = Y.clone().applyQuaternion(c.q); this.steam(p, up.multiplyScalar(3.4 + 2.4 * v).addScaledVector(f, 5 * v), lerp(3.0, .9, v), .4, lerp(3.2, 2.7, v), [...[.93, .91, .88].map(x => x * lerp(1, .8, v)), lerp(.45, .07, v)]); if (v > .02 && v < .28 && o.dir < 0) for (const z of [-1.5, 1.5]) this.steam(c.p.clone().add(V(e.front - .8, .8, z).applyQuaternion(c.q)), V(1.5, .5, z * 2.2).applyQuaternion(c.q), 2.2, .5, 3.2, [1, 1, 1, .55]); } }
    }
    { let x = this.high.x(now); const yaw = -S.side * PI / 2, s = S.high; for (const [type, firm] of this.high.list) { const L = LONG[type], u = x - L / 2; x -= L + GAP; put(type, Math.abs(u) > 96 ? HIDE : this.at(s, S.at(s, u), FLOOR + HIGH.y), Math.abs(u) > 96 ? 0 : 1, this.face(s, S.at(s, u), S.yaw(s) + yaw), one, 1, u, firm); } }
    for (const o of this.trams) { const s = o.x(now), out = s < S.a + 8 || s > S.b - 8, w = this.on(s, o.u, 9), sway = .022 * Math.sin(t * 1.1 + o.u); put('tram', out ? HIDE : w.p.addScaledVector(w.up, TRAM.y - .62), out ? 0 : 1, facing(o.dir > 0 ? w.d : w.d.clone().negate(), w.up).multiply(about(X, sway)), one, 1, 0, o.firm); }
    for (const k in this.cars) this.cars[k].sent(); for (let i = 0; i < 3; i++) { for (let j = lean[i]; j < 40; j++) this.lean[i].put(j, HIDE, 0, NONE); this.lean[i].sent(); }
    // the handcar, just ahead of the engine that wants to go faster than it can
    { const s = this.place.race + 15 + 3 * Math.sin(t * .4), w = this.on(s, -7.8, 2.4), q = facing(w.d, w.up), a = .34 * Math.sin(t * 7), o = v => w.p.clone().add(v.applyQuaternion(q)); this.hand.put(0, w.p, 1, q, one, 1, s, 5); this.pump.put(0, o(V(0, 1.72, 0)), 1, q.clone().multiply(about(Z, a)), one, 1, 0, 0); this.men.put(0, o(V(-1.12, .72 - .05 * Math.sin(t * 7), 0)), 1, q, one, 1, 31.3, .23); this.men.put(1, o(V(1.12, .72 + .05 * Math.sin(t * 7), 0)), 1, q.clone().multiply(about(Y, PI)), one, 1, 31.3 + PI / 1.11, .81); this.hand.sent(); this.pump.sent(); }
    // the man who is late: down the platform as his train draws out, and up on the end of the last carriage
    { const q = now - this.leave, d = this.away(q), t0 = this.tail0, u = 24.9, r = q + 60, ran = r < 0 ? 0 : (r < 16 ? r * r / 32 : r - 8) * (14.15 + this.away(33)) / 85, s = lerp(t0 - 14.5 + ran, t0 + d - .35, sstep(18, 42, q)), k = sstep(14, 38, q), y = lerp(DECK + FLOOR, RAIL + .95, k) + .55 * sstep(12, 26, q) * (1 - sstep(26, 40, q)), up = q < 40, w = this.at(s, S.at(s, lerp(26.4, u - .6, k)), y), fq = this.face(s, S.at(s, u), S.yaw(s)); this.men.put(2, w, 1, fq, one, up ? sstep(-60, -46, q) * (1 - sstep(24, 39, q)) : sstep(40, 64, q), (up ? 70 : 0) + 3.2, .42); this.men.sent(); this.seen('late', this.leave - 24, this.leave + 66, w, sp); if (this.mood === 'late') this.beat = (q - 33) / PACE; }
    // somebody has let go of a balloon
    { const s = S.seller, T = (now - s + 78) / PACE, y = T < 0 ? 0 : 2.3 * (T - .5 * (1 - Math.exp(-2 * T))), top = FOOT + NAVE.rise * Math.sqrt(1 - (7.6 / 40) ** 2) - 3.4, h = smin(FLOOR + DECK + 2.7 + y, FLOOR + top, 2); const w = this.at(s + .5 * y, S.at(s, 7.2 + .25 * Math.sin(t * .8)), h); this.seen('balloon', s - 14, s + 48, w, sp); this.lost.put(0, w, 1.15, this.face(s, S.at(s, 7), t * .3).multiply(about(X, .10 * Math.sin(t * 1.3)))); this.lost.sent(); }
    // and what there is for our own passengers to look at, one thing after another
    const deck = sp - 46, spot = (s, u, h) => this.at(s, S.at(s, u), FLOOR + DECK + h), people = spot(deck + 5 + 9 * Math.sin(t * .7), 6.6, 1.3); this.seen('cheer', S.a + 56, S.a + 192, people, sp); this.seen('race', S.a + 186, S.seller - 8, spot(Math.max(deck + 8, this.place.race - 70), -7.8, 1.2), sp); this.seen('circus', S.circus - 26, S.circus + 64, spot(S.circus + 5 * Math.sin(t * .9), -27, 1.6), sp);
    this.seen('dome', S.c - 56, S.c + 32, spot(Math.max(deck + 12, S.c - 40), 0, 40), sp); this.seen('clock', S.c + 30, S.c + 78, spot(S.c, 0, CLOCK.y - 1.5), sp); this.seen('royal', S.royal + 20, S.royal + 86, spot(S.royal + 6, -23.4, 1.4), sp); this.seen('cheer', S.royal + 88, S.b, people, sp);
    this.posts.forEach((s, i) => { const q = (now - s + 150) / PACE, fall = q < 0 ? 0 : 1 - Math.exp(-6 * q) * (Math.cos(13 * q) + 6 / 13 * Math.sin(13 * q)), back = sstep5(62, 84, sp - s), u = -3.95; this.arms.put(i, this.at(s, S.at(s, u), RAIL + 5.35), 1, this.face(s, S.at(s, u), S.yaw(s) + (S.side > 0 ? PI : 0)).multiply(about(X, .84 * fall * (1 - back)))); }); this.arms.sent();
    if (dt > 0) for (const e of this.idle) if (e.s > sp - 60 && e.s < sp + 260) { e.due -= dt * .9; if (e.due < 0) { e.due = .7 + .6 * Math.random(); this.steam(this.at(e.s, S.at(e.s, e.u), e.h), this.P.axes(e.s, 0).up.multiplyScalar(2.1), 3.6, .3, 2.6, [.95, .94, .92, .38]); } }
  }
  seen(mood, from, till, p, sp) { this.see(mood, sstep(from, from + 20, sp) * (1 - sstep(till - 16, till + 8, sp)), p); }
  steam(p, v, life, s0, s1, col) { const P = this.P; this.puffs.emit(p.add(this.org).applyQuaternion(P.quat).add(P.center), v.applyQuaternion(P.quat), life, s0, s1, col, 1.1); }
  // ---- once a frame
  update(time, sp, C, now = sp) {
    if (sp < -4200 || sp > this.P.ride + 2600) return; const { P, S } = this, t = time, dt = clamp(t - (this.last ?? t), 0, .1); this.last = t; for (const g of this.all) g.see(sp); let gi = 0; this.heed = this.roar = 0; this.mood = ''; this.beat = -99; this.see = (mood, w, p) => { if (w > this.heed + .001) { this.heed = w; this.mood = mood; this.star.copy(p.clone().add(this.org).applyQuaternion(P.quat).add(P.center).sub(C)); } };
    this.inside = sstep(S.a - 40, S.a + 60, sp) * (1 - sstep(S.b - 70, S.b + 40, sp)); { const e = P.env, k = this.inside; e.u.uAmbSky.value.copy(e.sky0).multiplyScalar(lerp(1, .74, k)); }
    const shown = sp > -1500 && sp < P.ride + 300; this.puffs.update(t, C); this.puffs.mesh.visible = shown; if (this.beams) { this.beams.visible = shown && sp > S.a - 420 && sp < S.b; this.beamU.uCol.value.copy(P.env.key0); this.beamU.uK.value = .050 * sstep(S.a - 420, S.a - 120, sp); }
    if (shown) this.run(t, sp, now, dt); this.tell(); while (gi < 14) this.gl.set(gi++, HIDE, 0, [0, 0, 0], 0);
  }
  // Every clock in the place tells the time where the viewer is
  tell() {
    const d = new Date(), m = d.getHours() * 60 + d.getMinutes(); if (m === this.told) return; this.told = m; const { P, S } = this, hour = m / 720 * TAU, min = m / 60 * TAU; let i = 0; const put = (s, u, y, out, r) => { const p = this.at(s, S.at(s, u), FLOOR), q = this.face(s, S.at(s, u), S.yaw(s)); for (let k = 0; k < 4; k++) { const f = q.clone().multiply(about(Y, k * PI / 2)), o = V(0, y, out).applyQuaternion(f).add(p), n = V(0, 0, .08 * r).applyQuaternion(f); this.hands[0].put(i, o, r, f.clone().multiply(about(Z, -hour)), [1, 1, 1], 1, 0, 1e4); this.hands[1].put(i, o.clone().add(n), r, f.multiply(about(Z, -min)), [1, 1, 1], 1, 0, 1e4); i++; } };
    put(S.c, 0, CLOCK.y, CLOCK.out - .4 + .32, CLOCK.r); for (const [s, u] of this.towers) put(s, u, TOWER.clock, TOWER.w / 2 + .3 + .32, TOWER.face); for (const g of this.hands) g.sent();
  }
  dispose() { for (const g of this.spare) g.free(); for (const g of this.all) g.free(); for (const m of [this.gl.mesh, this.puffs?.mesh, this.beams]) if (m) { m.geometry.dispose(); m.material.dispose(); } this.g.removeFromParent(); }
}
