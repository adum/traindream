import { Glows } from '../gfx/particles.js';
import { Board } from '../gfx/board.js';
import { V, THREE, copies, mesh, group, facing, path, threads } from '../meet/tools.js';
import { clamp, lerp, sstep, sstep5, smin, smax, Rng, TAU, PI } from '../lib/math.js';
import * as K from './arcadekit.js';

// Everything on Insert Coin that is played. Our train is player one, and all of it goes by how far the train has come, so every game comes out
// the same way however often it is looked at: who is caught when, what every shot hits, and so the score, are settled before we arrive.
// Moments are told in metres of our own ride (see Route.evenly), 42 of them to the second.
const PACE = 42, HIDE = V(0, -400, 0), NONE = new THREE.Quaternion(), M = new THREE.Matrix4(), WHITE = [1, 1, 1], SHOT = 150 / PACE;
const RED = [1, .035, .02], PINK = [1, .16, .58], CYAN = [.02, .80, 1], ORANGE = [1, .30, .02], LIME = [.45, 1, .05], VIOLET = [.42, .06, 1], GOLD = [1, .78, .05], ROWS = [RED, ORANGE, GOLD, LIME, [.02, .75, .22], CYAN, [.05, .14, 1], VIOLET, PINK];
const wave = x => { const f = x - Math.floor(x); return f < .5 ? 4 * f - 1 : 3 - 4 * f; }, swing = x => Math.asin(.985 * Math.sin(TAU * x)) / Math.asin(.985); // to and fro at an even pace; swing goes easy on the corners
let best = 10000; // the high score, for as long as the page is open

// A path over the ground, made of straights and bends, from which places can be read at any distance along it
class Way {
  constructor(s, t, a) { this.p = []; this.l = 0; this.e = [s, t, a]; }
  go(d) { return this.add(d, 0); } turn(a, r) { return this.add(Math.abs(a) * r, Math.sign(a) / r); }
  add(d, k) { const [s, t, a] = this.e, o = { l: this.l, s, t, a, d, k }; this.p.push(o); this.l += d; this.e = this.on(o, d); return this; }
  on(o, x) { const { s, t, a, k } = o; if (!k) return [s + Math.cos(a) * x, t + Math.sin(a) * x, a]; const b = a + k * x; return [s + (Math.sin(b) - Math.sin(a)) / k, t - (Math.cos(b) - Math.cos(a)) / k, b]; }
  at(l) { let i = this.p.length - 1; while (i > 0 && this.p[i].l > l) i--; return this.on(this.p[i], l - this.p[i].l); }
  cut(l) { const w = new Way(0, 0, 0); for (const o of this.p) if (o.l < l) w.p.push({ ...o, d: Math.min(o.d, l - o.l) }); w.l = l; w.e = this.at(l); return w; }
}

export class Games {
  constructor(P) {
    this.P = P; const S = this.S = P.site, k = P.ride; this.org = P.pos(k * .5, 0, 0); this.g = group(); this.g.matrix.makeTranslation(this.org.x, this.org.y, this.org.z); P.group.add(this.g); this.all = []; this.lines = [];
    this.star = V(); this.heed = 0; this.mood = ''; this.inside = 0; this.pan = 0; this.patter = 0; this.poof = 0; this.jaw = 0; this.beat = 99; this.zap = 99; this.sway = 0; this.under = 0; this.clock = -1e9; this.gl = new Glows(3); this.g.add(this.gl.mesh); this.board = new Board(); this.level = 0;
    this.gain = []; this.pops = []; this.tags = []; this.shots = []; this.cues = [[S.coin - 2, 'coin', 0], [S.m0 + 26, 'ready', 0]]; this.words = [[S.coin + 6, 'CREDIT 1', GOLD, 40], [S.m0 + 28, 'READY!', GOLD, 78]];
    const r = new Rng(P.seed + 21); this.chase(r); this.garden(r); this.formation(r); this.breakout(r); this.field(r); this.finish(r); this.sky(r);
    const by = (a, b) => a[0] - b[0]; this.gain.sort(by); this.pops.sort(by); this.tags.sort(by); this.shots.sort(by); this.words.sort(by); let n = 0; for (const g of this.gain) g[2] = n += g[1];
    const s0 = S.m0, s1 = k; this.bolt = this.set('bolt', 10, s0, s1); this.pop = this.set('pop', 22, s0, s1 + 60); this.tag = this.set('number', 10, s0, s1); for (const q of this.all) q.sent();
  }
  // ---- helpers
  by(s, o, h) { return this.P.pos(s, o, this.P.Hat(s) + h).sub(this.org); } // metres along, metres to the right of the rails and above them
  face(s) { const a = this.P.axes(s, 0); return new THREE.Quaternion().setFromRotationMatrix(M.makeBasis(a.f, a.up, a.r)); }
  set(name, n, s0, s1) { const P = this.P, d = P.models[name], g = copies(d.geo, n, true), m = mesh(g, P.propMat(d), d.order || 0); this.g.add(m); for (let i = 0; i < n; i++) g.put(i, HIDE, 0, NONE); g.see = sp => m.visible = sp > s0 - 1500 && sp < s1 + 90; this.all.push(g); return g; }
  // Shows whatever is going on at this moment from a list in order of time: [when, ...]. fn is told which copy, what, and for how many seconds it has been. Whatever it is keeps the same copy from beginning to end
  live(g, list, u, life, fn) { const N = g.instanceCount, was = g.busy ||= new Uint8Array(N), now = new Uint8Array(N); for (let j = 0; j < list.length; j++) { const e = list[j], a = (u - e[0]) / PACE, i = j % N; if (a < 0) break; if (a < (e.life || life) && !now[i]) { now[i] = 1; fn(i, e, a); } } for (let i = 0; i < N; i++) if (was[i] && !now[i]) g.put(i, HIDE, 0, NONE); g.busy = now; g.sent(); }
  burst(u, s, o, h, col, size = 1, vs = 0) { this.pops.push([u, s, o, h, col, size, vs]); }
  points(u, n, s, o, h, col = WHITE, vs = 26) { this.gain.push([u, n]); if (s !== undefined && K.NUMBER[n]) this.tags.push([u, K.NUMBER[n], s, o, h, col, vs]); }
  say(u, text, col, len = 60) { this.words.push([u, text, col, len]); }
  // A shot from the headlamp, timed to be where its target is when it gets there. `where` says where that is at any moment
  shoot(u, where, h0 = 3.4) { let a = 0, p; for (let i = 0; i < 12; i++) { p = where(u + a); a = Math.hypot(p[0] - u - 1, p[1], p[2] - h0) / SHOT; } p = where(u + a); this.shots.push(Object.assign([u, u + a, [u + 1, 0, h0], p], { life: a / PACE })); this.cues.push([u, 'zap', clamp(p[1] / 60, -.6, .6)]); return [u + a, p]; }

  // ---- the maze: dots on the rails for us to eat, ghosts who are sure that it is the other way round, and a big dot that settles it
  chase(r) {
    const { P, S } = this, { side } = S, n = Math.floor((S.m1 - S.m0 - 12) / 6), Z = K.maze(S); this.dots = []; for (let i = 0; i < n; i++) { const s = Math.ceil((S.m0 + 8) / 6) * 6 + i * 6; if (s < S.m1 - 4) this.dots.push(Math.abs(s - S.pow) < 3 ? S.pow : s); } this.pellet = this.set('pellet', this.dots.length, S.m0, S.m1); this.eaten = -1;
    this.dots.forEach((s, i) => { const big = s === S.pow; this.gain.push([s, big ? 50 : 10]); this.cues.push([s - 1, big ? 'power' : i & 1 ? 'dotB' : 'dotA', 0]); }); this.say(S.pow, 'POWER UP!', CYAN, 38);
    // four of them come down our own track, find out too late, and are caught one after another
    const gap = Math.min(34, (S.m1 - S.pow - 52) / 3); this.track = [CYAN, ORANGE, LIME, PINK].map((col, j) => { const c = S.pow + 44 + gap * j; return { col, c, from: c - .70 * (c - S.pow), home: side * (j & 1 ? -1 : 1) }; }); this.free = S.pow + 44 + gap * 3 + 26;
    this.track.forEach((g, j) => { this.points(g.c, 200 << j, g.c + 3, 0, 7.4, CYAN, 24); this.cues.push([g.c, 'gulp', 0, j]); this.burst(g.c, g.c + 3, 0, 4.5, [.05, .12, 1], .8, 20); });
    // two more run alongside, one in the street on either hand
    this.beside = [{ col: RED, t: 12 * side, off: 0 }, { col: VIOLET, t: -12 * side, off: 11 }];
    // the rest go up and down the side streets, wherever there is a straight one that is long enough
    this.stroll = []; for (let j = 2; j < Z.J; j++) for (let i = 0; i < Z.n;) { let e = i; while (e + 1 < Z.n && !Z.north(e + 1, j)) e++; if (e - i > 3) for (const g of [-1, 1]) this.stroll.push({ a: S.m0 + 12 * i + 7, b: S.m0 + 12 * e + 5, t: g * 12 * j, ph: r.next(), col: r.pick([RED, PINK, CYAN, ORANGE, LIME, VIOLET]) }); i = e + 1; } this.stroll = this.stroll.sort((a, b) => (b.b - b.a) - (a.b - a.a)).slice(0, (P.q.lod ?? 1) > .4 ? 10 : 5);
    const m = this.track.length + this.beside.length + this.stroll.length; this.ghost = this.set('ghost', m, S.m0, S.m1); this.eyes = this.set('eyes', m, S.m0, S.m1); this.prize = this.set('prize', 1, S.m0, S.m1); this.treat = S.m0 + (S.pow - S.m0) * .62; this.points(this.treat, 100, this.treat + 2, 0, 7, PINK, 26); this.cues.push([this.treat, 'prize', 0]); this.sweet = r.int(0, 4) + 1;
  }
  maze(t, u, sp, me) {
    const { S } = this, P = this.P; if (sp > S.m1 + 170) return; const ate = this.dots.findIndex(s => s > me + 1), at = ate < 0 ? this.dots.length : ate;
    if (at !== this.eaten) { this.dots.forEach((s, i) => { const big = s === S.pow; this.pellet.put(i, i < at ? HIDE : this.by(s, 0, big ? .5 : .9), i < at ? 0 : 1, i < at ? NONE : this.face(s), big ? [1, .85, .6] : [1, .72, .45], 1, 0, big ? 2 : 1); }); this.pellet.sent(); this.eaten = at; }
    const v = u - S.pow, scared = v > 0 && u < this.free, pale = u > this.free - 46, step = Math.floor(t * 7) & 1, body = 1 + step, blue = pale && Math.floor(t * 5) & 1 ? 5 + step : 3 + step; let i = 0, near = 0, np = null;
    const show = (s, o, col, look, ok = scared) => { const p = this.by(s, o, -1.1 + .35), q = this.face(s); this.ghost.put(i, p, 1, q, ok ? WHITE : col, 1, i * .37, ok ? blue : body); if (ok) this.eyes.put(i, HIDE, 0, NONE); else this.eyes.put(i, p, 1, q, WHITE, 1, 0, look); i++; const d = Math.abs(s - u + 20) + Math.abs(o); if (ok || d < 70) { const w = 1 - sstep(30, 70, d); if (w > near) { near = w; np = p.clone().addScaledVector(V(0, 1, 0), 3); } } };
    for (const g of this.track) {
      const w = u - g.c; if (w < 0) { show(g.from + smax(-.55 * v, .70 * v, 8), 0, g.col, 4); continue; }
      // caught: the cap and the eyes make their own way home, over the walls
      const a = w / PACE, e = a * a; this.ghost.put(i, HIDE, 0, NONE); if (a < 2.4) this.eyes.put(i, this.by(g.c + 3 + 24 * a + 26 * e, g.home * (3 * a + 17 * e), -.75 + 13 * a + 3 * e), 1, this.face(g.c), WHITE, 1, 0, 5); else this.eyes.put(i, HIDE, 0, NONE); i++;
    }
    for (const g of this.beside) { const s = smin(u + 27 - g.off - 38 * sstep(S.m0 + 30, S.pow - 20, u) + 5 * Math.sin(u / 23 + g.off), S.pow - 4 - g.off + .30 * (u - S.pow), 26); show(s, g.t, g.col, g.t > 0 ? 1 : 2); }
    for (const g of this.stroll) { const l = g.b - g.a, x = u / (2 * l) * .62 + g.ph; show(g.a + l * (.5 + .5 * swing(x)), g.t, g.col, Math.cos(TAU * x) > 0 ? 3 : 4); }
    this.ghost.sent(); this.eyes.sent(); const T = this.treat; if (me < T) this.prize.put(0, this.by(T, 0, 1.0 + .35 * Math.sin(t * 3)), 1, this.face(T), WHITE, 1, 0, this.sweet); else this.prize.put(0, HIDE, 0, NONE); this.prize.sent();
    const on = sstep(S.m0 + 10, S.m0 + 60, sp) * (1 - sstep(this.free, this.free + 26, sp)); if (np) this.see(scared ? 'feast' : 'haunt', on * (scared ? .95 : .85 * near), scared ? this.by(Math.min(u + 30, S.m1), 0, 3) : np);
  }

  // ---- the garden: something with a great many legs comes down through it row by row. Whatever part is hit is gone, and those behind it go their own way
  garden(r) {
    const { S } = this, G = S.garden; if (!G) return; const V0 = 60 / PACE, GAP = 6.2, W = 24, R = 4.6, N = 13, top = G[1] - 6, u0 = G[1] - 377, sg = S.side, parts = Array.from({ length: N }, () => ({ on: [], dead: 1e9 })), chains = []; this.parts = parts; this.V0 = V0; this.GAP = GAP; this.wide = W;
    // along a row to its end and round into the next one, for as long as the whole of it can still get over the line in good time before us; then away past us
    const grow = (c, n) => { const w = c.way; for (let i = 0; i < 9; i++) { let [s, o, a] = w.e; const d = Math.sin(a) > 0 ? 1 : -1, l = W - o * d; if (o * d < 0) { const when = c.u + (w.l + l + n * GAP - c.l) / V0; if (when > s - 26) { w.turn(d * PI / 2, R); w.go(900); return; } } w.go(l); w.turn(d * PI, R); } };
    const first = { way: new Way(top, -sg * 260, sg * PI / 2), u: u0, l: 0, ids: parts.map((_, i) => i) }; first.way.go(260 - W); grow(first, N); chains.push(first); parts.forEach((p, i) => p.on.push([u0, first, i]));
    const spot = (p, u) => { let c = p.on[0]; for (const q of p.on) if (q[0] <= u) c = q; const [, ch, i] = c; return ch.way.at(ch.l + V0 * (u - ch.u) - i * GAP); }; this.spot = spot; const bolts = []; for (let u = G[1] - 190; u < G[1] - 70; u += 15) bolts.push({ u, live: true });
    for (let u = G[1] - 190; u < G[1]; u += .2) for (const b of bolts) if (b.live && b.u <= u) { const sb = b.u + 1 + (u - b.u) * SHOT; if (sb > top + 30) { b.live = false; this.shots.push(Object.assign([b.u, u, [b.u + 1, 0, 2.3], [sb, 0, 1.6]], { life: (u - b.u) / PACE })); this.cues.push([b.u, 'zap', 0]); continue; }
      const j = parts.findIndex(p => { if (p.dead < 1e8) return false; const [s, o] = spot(p, u); return Math.abs(o) < 2.6 && Math.abs(s - sb) < .9; }); if (j < 0) continue; const p = parts[j], [s, o] = spot(p, u); b.live = false; p.dead = u; this.shots.push(Object.assign([b.u, u, [b.u + 1, 0, 2.3], [s, o, 1.6]], { life: (u - b.u) / PACE })); this.cues.push([b.u, 'zap', 0], [u, 'splat', 0]); this.burst(u, s, o, 1.6, LIME, .8); this.points(u, 100, s, o, 6.5, LIME, 10);
      const old = p.on.at(-1)[1], m = p.on.at(-1)[2], rest = old.ids.slice(m + 1).filter(i => parts[i].dead > 1e8); old.ids = old.ids.slice(0, m); if (!rest.length) continue; const l = old.l + V0 * (u - old.u) - (m + 1) * GAP, c = { way: old.way.cut(l), u, l, ids: rest }, d = Math.sin(c.way.e[2]) > 0 ? 1 : -1; if (Math.abs(Math.cos(c.way.e[2])) > .1) c.way = old.way; else { c.way.turn(d * PI, R); grow(c, rest.length); } chains.push(c); rest.forEach((i, q) => parts[i].on.push([u, c, q])); }
    this.part = this.set('part', N, G[0], G[1]); this.spin = this.set('spider', 1, G[0], G[1]); this.hop = u => { const v = u - G[0], q = v / 30, f = q - Math.floor(q); return [G[0] + 66 + .45 * v, -sg * (17 + 9 * wave(v / 90)), 7.5 * 4 * f * (1 - f)]; }; this.cues.push([G[0] - 70, 'crawl', 0], [G[0] + 10, 'crawl', 0]); this.say(G[0] + 14, 'STAGE 2', LIME);
  }
  creep(t, u, sp) {
    const G = this.S.garden; if (!G || sp > G[1] + 260) return; const leg = Math.floor(t * 9); let near = 0, np = null, side = 0; this.parts.forEach((p, i) => { if (u > p.dead) return this.part.put(i, HIDE, 0, NONE); const [s, o] = this.spot(p, u); let c = p.on[0]; for (const q of p.on) if (q[0] <= u) c = q; const x = this.by(s, o, -1.1 + .25); this.part.put(i, x, 1, this.face(s), WHITE, 1, 0, (c[2] === 0 ? 3 : 1) + (leg + i & 1)); const d = Math.abs(s - u + 20) + Math.abs(o); if (1 - sstep(40, 130, d) > near) { near = 1 - sstep(40, 130, d); np = x; side = o; } }); this.part.sent(); { const on = u > G[0] - 30 && u < G[1] + 40, p = on && this.hop(u); if (on) this.spin.put(0, this.by(p[0], p[1], p[2] - .9), 1, this.face(p[0]), WHITE, 1, 0, p[2] > 1.2 ? 1 : 2); else this.spin.put(0, HIDE, 0, NONE); this.spin.sent(); }
    if (np) { const w = near * sstep(G[0] - 60, G[0], sp) * (1 - sstep(G[1] - 20, G[1] + 30, sp)); this.see('crawl', .9 * w, np); this.patter = .6 * w; this.pan = clamp(side / 45, -.7, .7); }
  }

  // ---- the formation: it keeps its distance, marches to and fro and comes down a little at every turn, until there is a gap in the middle wide enough for us
  formation(r) {
    const { P, S } = this, F = S.form, cols = 7, rows = 4, a = this.F0 = F - 190, sg = S.side; this.crew = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) this.crew.push({ x: x - 3, y, dead: 1e9, dive: null, i: this.crew.length });
    this.rankAt = (c, u) => { const v = u - a, come = 1 - sstep5(0, 62, v - c.y * 5 - Math.abs(c.x) * 2), sway = 8.5 * swing((v - 62) / 96) * sstep(52, 80, v) * (1 - sstep(F - 26, F + 20, u)), down = 1.5 * (sstep(82, 90, v) + sstep(130, 138, v)); return [smin(u + 52, F + 58, 14), c.x * K.RANK.across + sway * sg, 8.5 + c.y * K.RANK.up - down + 70 * come + 1.1 * Math.sin(u / 15 + c.x) * (1 - sstep(40, 70, v))]; };
    // who is shot, and when: the three files in the middle from the bottom up, and a few more for good measure
    const list = this.crew.filter(c => Math.abs(c.x) < 2).sort((p, q) => p.y - q.y || Math.abs(p.x) - Math.abs(q.x)), u0 = a + 66, d = (F - 26 - u0) / list.length; list.forEach((c, i) => { const [u, p] = this.shoot(u0 + i * d, q => { const w = this.rankAt(c, q); return [w[0], w[1], w[2] + K.RANK.tall / 2]; }); c.dead = u; const pts = [10, 20, 30, 40][c.y]; this.burst(u, p[0], p[1], p[2], [CYAN, PINK, LIME, ORANGE][c.y], 1, PACE); this.points(u, pts, p[0], p[1], p[2] + 1, WHITE, PACE); this.cues.push([u, 'boom', clamp(p[1] / 40, -.5, .5)]); });
    // three from the ends of the ranks break away and come looping down over our heads
    [[3, 2, 0], [-3, 1, 26], [3, 0, 52]].forEach(([x, y, w]) => { const c = this.crew.find(q => q.x === x * sg && q.y === y), at = F - 62 + w, p = this.rankAt(c, at), o = Math.sign(p[1]); c.dive = { at, len: 104, p: path([[0, 52, p[1], p[2]], [10, 51, p[1] + 5 * o, p[2] + 5], [24, 40, p[1] * .9, p[2] + 1], [44, 14, p[1] * .42, 11.5], [58, -12, p[1] * .10, 7.6], [72, -34, -p[1] * .25, 8.8], [90, -62, -p[1] * .9, 19], [104, -92, -p[1] * 1.7, 34]]) }; this.cues.push([at + 6, 'dive', clamp(p[1] / 40, -.6, .6)]); });
    // what they drop on us, always just missing
    this.bombs = []; for (let i = 0; i < 9; i++) { const u = a + 74 + i * 12.5, c = this.crew[r.int(0, 13)], p = this.rankAt(c, u); if (c.dead < u || c.dive) continue; let o = p[1]; if (Math.abs(o) < 7) o = 7.5 * (o < 0 ? -1 : 1); this.bombs.push(Object.assign([u, p[0], o, p[2]], { life: (p[2] + 1) / 19 })); this.burst(u + (p[2] + .5) / 19 * PACE, p[0], o, 0, GOLD, .5); }
    // and something else goes over the top, in a hurry
    const w0 = this.dish0 = F - 165, dish = this.dishAt = u => [smin(u + 74, F + 74, 14), sg * lerp(-125, 125, (u - w0) / 190), 47 + 1.5 * Math.sin(u / 7)]; const [ud, p] = this.shoot(F - 72, u => { const w = dish(u); return [w[0], w[1], w[2] + 2]; }); this.dishDead = ud; this.burst(ud, p[0], p[1], p[2], PINK, 1.5, PACE); this.points(ud, 300, p[0], p[1], p[2], PINK, PACE); this.cues.push([ud, 'boom', 0], [w0 + 10, 'saucer', -.6 * sg]);
    this.rank = this.set('rank', this.crew.length, a, F + 60); this.bomb = this.set('bomb', 5, a, F + 60); this.dish = this.set('dish', 1, a, F + 60); for (let i = 0; a + 60 + i * 13.2 < F; i++) this.cues.push([a + 60 + i * 13.2, 'march' + i % 4, 0]); this.say(a + 10, 'STAGE ' + (S.garden ? 3 : 2), CYAN);
  }
  march(t, u, sp) {
    const { S } = this, F = S.form; if (u < this.F0 - 5 || sp > F + 190) { if (this.gone !== true) { for (const g of [this.rank, this.bomb, this.dish]) { for (let i = 0; i < g.instanceCount; i++) g.put(i, HIDE, 0, NONE); g.sent(); } this.gone = true; } return; } this.gone = false; let over = 0, op = null;
    const f = t * lerp(2.6, 5, sstep(this.F0 + 60, F, u)); this.crew.forEach((c, i) => { let p, s = 1; if (u > c.dead) return this.rank.put(i, HIDE, 0, NONE); const d = c.dive; if (d && u > d.at) { const v = u - d.at; if (v > d.len) return this.rank.put(i, HIDE, 0, NONE); const q = d.p(v), k = sstep(0, 18, v), from = this.rankAt(c, u); p = [u + q.x, q.y, q.z].map((x, j) => lerp(from[j], x, k)); const w = 1 - sstep(16, 46, Math.abs(q.x + 14)); if (w > over) { over = w; op = this.by(...p); } } else p = this.rankAt(c, u); this.rank.put(i, this.by(...p), s, this.face(p[0]), WHITE, 1, 0, c.y * 2 + 1 + (Math.floor(d && u > d.at ? t * 9 : f) + c.x + 8 & 1)); }); this.rank.sent();
    this.live(this.bomb, this.bombs, u, 1, (n, e, a) => this.bomb.put(n, this.by(e[1], e[2], e[3] - 19 * a), 1, this.face(e[1]), WHITE, 1, 0, 1 + (Math.floor(t * 9) & 1)));
    if (u < this.dishDead && u > this.dish0) { const p = this.dishAt(u); this.dish.put(0, this.by(...p), 1, this.face(p[0]), WHITE, 1, 0, 1 + (Math.floor(t * 6) & 1)); } else this.dish.put(0, HIDE, 0, NONE); this.dish.sent();
    this.sway = swing((u - this.F0 - 62) / 96) * sstep(52, 80, u - this.F0) * (1 - sstep(F - 26, F + 20, u)) * S.side; const on = sstep(this.F0 + 20, this.F0 + 70, sp) * (1 - sstep(F + 48, F + 80, sp)), q = this.rankAt({ x: 0, y: 1 }, u); if (on > 0) this.see('invade', .9 * on, this.by(...q)); if (op) this.see('dive', over, op);
  }

  // ---- the wall: a square ball, our own front end for a bat, and just enough bricks out of the way by the time we get there
  breakout(r) {
    const { S } = this, W = S.wall, B = K.BRICK, pw = B.w + B.gap, ph = B.h + B.gap, cols = 12, rows = 9, v = 118 / PACE; this.bricks = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols + (y & 1); x++) this.bricks.push({ o: (x - (cols - 1 + (y & 1)) / 2) * pw, h: -1.1 + B.h / 2 + y * ph, y, dead: 1e9 });
    const a = this.B0 = S.form + 30, hits = []; let u = a, from = [u + 1.5, 0, 2.6]; this.legs = []; for (let n = 0; n < 9; n++) { const s = W - B.d / 2 - 1.05, t = (s - from[0]) / v; if (s - from[0] < 4) break; hits.push({ u: u + t }); this.legs.push([u, u + t, from]); u += t; const back = (s - u - 1.5) / (v + 1); u += back; from = [u + 1.5, 0, 2.6]; this.cues.push([u, 'bat', 0]); }
    // everything we have to get through is shared out among the hits, nearest first, and each hit takes a neat bite
    const need = this.bricks.filter(b => Math.abs(b.o) - B.w / 2 < 6.0 && b.h < 19), n = hits.length, spots = [[-5, 14], [5.5, 9.5], [-3.5, 4.5], [4.5, 17], [0, 11], [-1, 2.5], [2, 6], [0, 8], [0, 10]].map(([o, h]) => [o * S.side, h]); hits.forEach((e, i) => { const left = need.filter(b => b.dead > 1e8), p = i === n - 1 ? [0, 6] : spots[i], m = i === n - 1 ? left.length : Math.ceil(left.length / (n - i) * (i < 2 ? .8 : 1.05)); left.sort((x, y) => Math.hypot(x.o - p[0], x.h - p[1]) - Math.hypot(y.o - p[0], y.h - p[1])); const c = left.slice(0, m); e.p = c.length ? [W - B.d / 2 - 1.05, c[0].o, c[0].h] : [W - B.d / 2 - 1.05, 0, 6]; c.forEach((b, j) => { b.dead = e.u + j * .55; this.gain.push([b.dead, 10 * (b.y + 1)]); this.burst(b.dead, W, b.o, b.h, ROWS[b.y], .62, 30); }); this.cues.push([e.u, 'brick', clamp(e.p[1] / 20, -.4, .4), i]); });
    this.balls = []; hits.forEach((e, i) => { const l = this.legs[i], nx = this.legs[i + 1]; this.balls.push([l[0], e.u, l[2], e.p]); if (nx) this.balls.push([e.u, nx[0], e.p, nx[2]]); }); this.B1 = hits.at(-1).u; this.brick = this.set('brick', this.bricks.length, W - 300, W); this.ball = this.set('ball', 3, a, W); this.bricked = -1; this.say(a - 18, 'STAGE ' + (S.garden ? 4 : 3), ORANGE); this.cues.push([a, 'serve', 0], [W + 2, 'smash', 0]);
  }
  ballAt(u) { for (const [a, b, p, q] of this.balls) if (u >= a && u < b) { const k = (u - a) / (b - a); return [lerp(p[0], q[0], k), lerp(p[1], q[1], k), lerp(p[2], q[2], k)]; } return null; }
  bat(t, u, sp) {
    const W = this.S.wall; if (sp > W + 170) return; let n = 0; for (const b of this.bricks) if (b.dead < u) n++; if (n !== this.bricked) { this.bricks.forEach((b, i) => { if (b.dead < u) this.brick.put(i, HIDE, 0, NONE); else this.brick.put(i, this.by(W, b.o, b.h), 1, this.face(W), ROWS[b.y], 1, 0, 0); }); this.brick.sent(); this.bricked = n; }
    for (let i = 0; i < 3; i++) { const p = this.ballAt(u - i * 1.1); if (p) this.ball.put(i, this.by(...p), 1 - i * .22, this.face(p[0]), WHITE, [1, .35, .12][i], 0, 0); else this.ball.put(i, HIDE, 0, NONE); } this.ball.sent(); const p = this.ballAt(u); if (p) this.see('rally', .95 * sstep(this.B0, this.B0 + 12, sp), this.by(...p)); else if (sp > this.B0 && sp < W + 60) this.see('through', 1 - sstep(W + 34, W + 60, sp), this.by(W, 0, 8));
  }

  // ---- the rocks: nothing but white lines. A little ship goes ahead of us and clears the way
  field(r) {
    const { P, S } = this, [a, b] = S.rocks, sg = S.side, lod = (P.q.lod ?? 1) > .4, shape = R => { const n = r.int(9, 11); return Array.from({ length: n }, (_, i) => { const w = (i + r.range(-.22, .22)) / n * TAU, q = R * r.pick([1, 1, .92, .74, 1.08]); return [Math.cos(w) * q, Math.sin(w) * q]; }); }; this.rocks = []; const add = o => { this.rocks.push({ from: -1e9, dead: 1e9, spin: r.range(.25, .7) * r.sign(), ph: r.range(0, TAU), pts: shape(o.R), ...o }); return this.rocks.at(-1); };
    const n = lod ? 11 : 7, L = b - a; for (let i = 0; i < n; i++) { const g = i & 1 ? 1 : -1, R = r.range(5.5, 9.5); add({ s: lerp(a + 34, b + 26, (i + .5) / n), o: g * r.range(26, 74), h: r.range(10, 38), R, vo: r.range(-3, 3), vh: r.range(-1.2, 1.2), u: a + L * i / n }); }
    this.rockAt = (q, u) => { const v = (u - q.u) / PACE; return [q.s, q.o + q.vo * v, q.h + q.vh * v]; };
    // the ones that have wandered over the line are shot, and shot again, until there is nothing left of them
    const G0 = a + 8, shipS = this.shipAt = u => [u + 34 + 12 * sstep(a - 10, a + 40, u) + 60 * sstep(b - 60, b, u) ** 2, sg * (15 + 9 * Math.sin((u - a) / 41)) * sstep(a - 60, a + 20, u), 13 + 5 * Math.sin((u - a) / 29) + 60 * sstep(b - 46, b + 40, u)]; this.fire = [];
    const kill = (q, u, big) => { let w = 0, p, s0; for (let i = 0; i < 10; i++) { s0 = shipS(u); p = this.rockAt(q, u + w); w = Math.hypot(p[0] - s0[0], p[1] - s0[1], p[2] - s0[2]) / SHOT; } const e = u + w; p = this.rockAt(q, e); this.fire.push(Object.assign([u, e, s0, p], { life: w / PACE })); q.dead = e; this.gain.push([e, big]); this.cues.push([u, 'pew', clamp(s0[1] / 40, -.5, .5)], [e, 'crack', clamp(p[1] / 40, -.5, .5), q.R]); this.burst(e, p[0], p[1], p[2], [.75, .85, 1], q.R * .10); return [e, p]; };
    const m = lod ? 4 : 3, step = Math.min(58, (L - 50) / m); for (let i = 0; i < m; i++) { const u = G0 + i * step, R = r.range(6.5, 8.5), g = i & 1 ? 1 : -1, big = add({ s: u + 118, o: g * r.range(3, 9), h: r.range(11, 18), R, vo: -g * 2, vh: .6, u }), [e, p] = kill(big, u, 20), kids = [-1, 1].map(z => add({ s: p[0] + z * 2, o: p[1] + z * 2, h: p[2] + z, R: R * .58, vo: z * r.range(13, 17), vh: r.range(-2, 6), u: e, from: e })); kids.forEach((c, j) => { const [e2, q] = kill(c, e + 7 + 8 * j, 50); for (const z of [-1, 0, 1]) add({ s: q[0] + z, o: q[1], h: q[2], R: 1.7, vo: z * 15 + 3, vh: 7 - 5 * Math.abs(z), u: e2, from: e2, dead: e2 + 44 }); }); }
    this.say(a + 6, 'STAGE ' + (S.garden ? 5 : 4), WHITE); this.fire.sort((x, y) => x[0] - y[0]); this.wire = threads(this.rocks.length * 11 + 24); this.g.add(this.wire); this.mats = [this.wire.material]; this.wire.see = sp => { this.wire.visible = sp > a - 420 && sp < b + 260; }; this.wireN = this.rocks.length * 11 + 24;
  }
  drift(t, u, sp, cam) {
    const [a, b] = this.S.rocks, w = this.wire; w.see(sp); if (!w.visible) return; const S0 = sp - 75; let n = 0; const put = (p, q, c, k) => { if (n < this.wireN) w.put(n++, cam(p), cam(q), .36, c, k); }, C = [.62, .74, 1];
    for (const q of this.rocks) { if (u < q.from || u > q.dead) continue; const [s, o, h] = this.rockAt(q, u); if (s < S0 || s > u + 420) continue; const f = this.P.axes(s, 0), c = this.by(s, o, h), x = q.ph + q.spin * u / PACE, cs = Math.cos(x), sn = Math.sin(x), k = 2.4 * (1 - sstep(300, 420, s - u)); let last = null, one = null; for (const [y, z] of q.pts) { const p = c.clone().addScaledVector(f.up, y * cs - z * sn).addScaledVector(f.r, y * sn + z * cs); if (last) put(last, p, C, k); else one = p; last = p; } put(last, one, C, k); }
    // the ship: a wedge with a flame that flickers, leaning into its turns
    if (u > a - 60 && u < b + 60) { const p = this.shipAt(u), e = this.shipAt(u + 1), f = this.P.axes(p[0], 0), c = this.by(...p), lean = clamp((e[1] - p[1]) * 1.1, -1, 1), up = f.up.clone().multiplyScalar(Math.cos(lean)).addScaledVector(f.r, Math.sin(lean)), rt = f.r.clone().multiplyScalar(Math.cos(lean)).addScaledVector(f.up, -Math.sin(lean)), P = (x, y) => c.clone().addScaledVector(up, y).addScaledVector(rt, x), A = P(0, 6.4), L = P(-4.0, -4.2), R = P(4.0, -4.2), Q = [1, .95, .55]; put(A, L, Q, 3.2); put(A, R, Q, 3.2); put(P(-3.1, -2.1), P(3.1, -2.1), Q, 3.2); if (Math.floor(t * 14) & 1) { put(P(-1.7, -2.4), P(0, -7.8), [1, .35, .1], 3); put(P(1.7, -2.4), P(0, -7.8), [1, .35, .1], 3); } }
    for (const e of this.fire) if (u >= e[0] && u < e[1]) { const k = (u - e[0]) / (e[1] - e[0]), j = Math.min(1, k + 2.4 * SHOT / 60), P = q => this.by(lerp(e[2][0], e[3][0], q), lerp(e[2][1], e[3][1], q), lerp(e[2][2], e[3][2], q)); put(P(k), P(j), [1, 1, 1], 4); }
    for (; n < this.wireN; n++) w.put(n, HIDE, HIDE, .1, WHITE, 0); w.sent(); const on = sstep(a, a + 30, sp) * (1 - sstep(b - 40, b, sp)); if (on > 0) this.see('rocks', .8 * on, this.by(...this.shipAt(u)));
  }

  // ---- the end of the stage: fireworks, the bonus, and the way up
  finish(r) { const e = this.S.end; this.gain.push([e, 5000]); this.say(e, 'BONUS 5000', GOLD, 62); this.cues.push([e - 2, 'clear', 0]); for (let i = 0; i < 12; i++) { const u = e - 74 + i * 12, g = i & 1 ? 1 : -1; this.burst(u, e + 26, g * r.range(20, 46), r.range(16, 40), r.pick([RED, PINK, CYAN, GOLD, LIME, VIOLET]), r.range(1.4, 2.2)); this.cues.push([u, 'fizz', g * .5]); } }

  // ---- overhead: a moon in big squares, and stars that go by from top to bottom and twinkle in turn
  sky(r) { const n = (this.P.q.lod ?? 1) > .4 ? 90 : 50; this.moon = this.set('moon', 1, -3000, 3000); this.stars = this.set('star', n, -3000, 3000); this.astra = Array.from({ length: n }, () => ({ az: r.range(-1.05, 1.05), el: r.next(), v: r.pick([.6, 1, 1.5]), col: r.pick([WHITE, WHITE, CYAN, PINK, GOLD, [.35, .5, 1]]), ph: r.next(), on: r.range(2.2, 5) })); }
  heavens(t, u, sp, C, back) {
    const { P } = this, s = u - 60, a = P.axes(s, 0), eye = V().copy(C).sub(P.center).applyQuaternion(back).sub(this.org), q = this.face(s), at = (az, el, d) => eye.clone().addScaledVector(a.f, Math.cos(az) * Math.cos(el) * d).addScaledVector(a.r, Math.sin(az) * Math.cos(el) * d).addScaledVector(a.up, Math.sin(el) * d);
    if (sp < -1100 || sp > P.ride + 500) { if (this.dark !== true) { this.moon.put(0, HIDE, 0, NONE); this.astra.forEach((_, i) => this.stars.put(i, HIDE, 0, NONE)); this.moon.sent(); this.stars.sent(); } this.dark = true; return; } this.dark = false; const w = sstep(-1000, -150, sp);
    const see = P.world.view, high = see.at(sp, P) * clamp((see.el(sp, P) - .235) / .315); this.moon.put(0, at(lerp(-1.5, -.40, w) * this.S.side, lerp(.125, -.075, high) - 1.3 * sstep(P.ride + 30, P.ride + 330, sp), 3600), 1, q, WHITE, 1, 0, 0); this.moon.sent(); this.astra.forEach((o, i) => { const e = ((o.el - t * .008 * o.v) % 1 + 1) % 1, on = (t / o.on + o.ph) % 1 < .72 * w; this.stars.put(i, at(o.az, .03 + .62 * e, 3900), on ? 1 : 0, q, o.col, on ? .85 : 0, 0, 0); }); this.stars.sent();
  }

  // ---- every frame
  // what anyone aboard could play along with: jaws in time with the dots, how long ago the last ghost was caught and the last shot fired, and the wall going by overhead
  feel(u, sp, me) { const ago = (l, f) => { let a = 99; for (const e of l) { const d = (u - f(e)) / PACE; if (d >= 0 && d < a) a = d; } return a; }; this.jaw = .5 + .5 * Math.cos(TAU * me / 24); this.beat = ago(this.track, g => g.c); this.zap = ago(this.shots, e => e[0]); this.under = 1 - sstep(7, 22, Math.abs(sp - this.S.wall - 42)); }
  see(mood, w, p) { if (w > this.heed) { this.heed = w; this.mood = mood; this.target = p; } }
  update(time, sp, C, now = sp) {
    const { P, S } = this, k = P.ride; if (sp < -4200 || sp > k + 1800) return; for (const g of this.all) g.see(sp);
    const back = P.quat.clone().invert(), cam = p => p.clone().add(this.org).applyQuaternion(P.quat).add(P.center).sub(C), u = lerp(now, sp, sstep(60, 150, sp) * (1 - sstep(k - 150, k - 60, sp))), me = sp < 150 ? sp : u; this.heed = 0; this.mood = ''; this.target = null; this.patter = 0; this.sway = 0; this.clock = me; this.feel(u, sp, me); this.heavens(time, u, sp, C, back);
    if (sp > -1500) { this.maze(time, u, sp, me); this.creep(time, u, sp); this.march(time, u, sp); this.bat(time, u, sp); this.drift(time, u, sp, cam); }
    this.live(this.bolt, this.shots, u, 1, (n, e, a) => { const d = (u - e[0]) / (e[1] - e[0]), A = this.by(...e[2]), B = this.by(...e[3]), p = A.clone().lerp(B, Math.min(1, d)); this.bolt.put(n, p, 1, facing(B.sub(A), P.axes(e[2][0], 0).up), [1, .95, .35], 1, 0, 0); });
    this.live(this.pop, this.pops, u, .62, (n, e, a) => this.pop.put(n, this.by(e[1] + e[6] * a, e[2], e[3]), e[5], this.face(e[1]), e[4], 1, (e[2] * .37 + e[0] * .613 + 9) % 1, clamp(a / .62, .001, .999)));
    this.live(this.tag, this.tags, u, .95, (n, e, a) => this.tag.put(n, this.by(e[2] + e[6] * a, e[3], e[4] + 2.6 * a), 1, this.face(e[2]), e[5], 1, 0, e[1]));
    if (this.target) this.star.copy(cam(this.target)); this.score(me, sp, time);
  }
  // The score, and a word or two about how it is going
  score(u, sp, t) {
    let n = 0; for (const g of this.gain) { if (g[0] > u) break; n = g[2]; } if (sp < 0) n = 0; const old = best; if (n > best) best = n; if (n > old && !this.record && old >= 10000 && n > 10000) this.record = u; let big = null; for (const w of this.words) if (u >= w[0] && u < w[0] + w[3]) big = [w[1], ink2(w[2])]; if (this.record && u > this.record + 64 && u < this.record + 130 && !big) big = ['HIGH SCORE!', ink2(PINK)];
    const L = this.level; if (L !== this.was) { if (L > (this.was || 0) && sp < 60) this.fell = [t, ['', '32-BIT', '16-BIT', '8-BIT'][L]]; this.was = L; } if (this.fell && t - this.fell[0] < 1.1 && t >= this.fell[0]) big = [this.fell[1], ink2(CYAN)];
    this.board.show([['1UP', 0, ink2(RED)], [String(n).padStart(2, '0'), 9, [255, 255, 255]], ['HIGH', 20, ink2(RED)], [String(best), 29, [255, 255, 255]]], [[LIFE, 42, 41, LIFEC], [LIFE, 30, 41, LIFEC], [LIFE, 18, 41, LIFEC]], big);
  }
  dispose() { for (const g of this.all) g.free(); this.wire.free(); this.gl.mesh.geometry.dispose(); this.gl.mesh.material.dispose(); this.board.tex.dispose(); this.g.removeFromParent(); }
}
const ink2 = c => c.map(v => Math.round(Math.pow(v, 1 / 2.2) * 255)), LIFE = ['.www......', '..b....yy.', '.bbbbb.bbb', 'bbbbbbbbbb', 'bbbbbbbbbb', '.r.rr..rr.', 'rrrrrr.rr.', '.r.rr.....'], LIFEC = { w: [255, 255, 255], b: [70, 100, 255], y: [255, 220, 60], r: [255, 50, 40] };
