import * as THREE from 'three';
import { Engine } from './gfx/engine.js';
import { G, RideEnv } from './gfx/env.js';
import { Sky } from './gfx/sky.js';
import { noiseVolume } from './gfx/noisetex.js';
import { Route, frameObj, DS, PACE } from './route.js';
import { Jobs } from './lib/jobs.js';
import { Track } from './track.js';
import { Motes } from './gfx/particles.js';
import { SeaCeiling } from './gfx/sea.js';
import { Train } from './train/train.js';
import { Meet } from './meet/index.js';
import { Gates, rampTowers } from './gates.js';
import { clamp, lerp, sstep, sstep5, damp, noise3, pulse } from './lib/math.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

const CLOSE = .5, OPEN = .9; // seconds for the ring to shut and to open again

export class Ride {
  constructor(canvas, opts) { this.o = opts; this.q = opts.quality; this.eng = new Engine(canvas, this.q); this.jobs = new Jobs(); this.time = 0; this.S = 0; this.v = 0; this.cam = { el: .34, az: .2, lead: 14, fov: 46, D: 46, T: V(1, 0, 0), U: V(0, 1, 0), pos: V(), q: new THREE.Quaternion(), shake: 0 }; this.f = frameObj(); this.f2 = frameObj(); this.listeners = []; }
  *load() {
    yield 'noise'; const n = noiseVolume(64); let r; while (!(r = n.next()).done) yield 'noise'; G.uNoise.value = r.value;
    this.env = new RideEnv(); this.sky = new Sky(); this.eng.far.add(this.sky.mesh); yield 'line';
    const o = this.o; this.route = new Route({ worlds: o.worlds, seed: o.seed, first: o.first, rideLen: o.rideLen, quality: this.q, speed: o.speed, asked: o.asked, turn: o.turn, crossing: o.crossing });
    this.pathInfo = { start: 0, end: 0, origin: V(), leg: -1 }; const tex = new THREE.DataTexture(new Float32Array(1024 * 24 * 4), 1024, 24, THREE.RGBAFormat, THREE.FloatType); tex.minFilter = tex.magFilter = THREE.NearestFilter; G.uPath.value = tex;
    this.track = new Track(this); this.eng.near.add(this.track.group); yield 'train';
    this.train = new Train(this); for (const _ of this.train.build()) yield 'train'; this.eng.near.add(this.train.group); this.meet = new Meet(this); this.gates = new Gates(this); this.eng.near.add(this.gates.mesh); this.ceil = new SeaCeiling(); this.eng.near.add(this.ceil.mesh);
    this.S = o.startS ?? 330; this.pl = [];
    this.attach(this.route.planets[0]); this.attach(this.route.planets[1]); yield 'world';
    const p = this.route.planets[0]; for (const _ of p.buildFar()) yield 'world'; p.farBuilt = true; for (const _ of p.prepare()) yield 'world'; p.farJob = {};
    p.stream(this.spOf(p), this.q.ahead, this.q.behind, this.jobs); let c = 0; while (this.jobs.busy && c < 1e6) { this.jobs.step(); c++; yield 'world'; }
    p.stream(this.spOf(p), this.q.ahead, this.q.behind, this.jobs);
    this.warmed = Promise.all([this.warm(p), this.eng.r.compileAsync(this.eng.near, this.eng.cam), this.eng.r.compileAsync(this.eng.far, this.eng.camFar), this.eng.warm()]); this.ready = true;
  }
  attach(p) { if (this.pl.includes(p)) return; this.pl.push(p); this.eng.far.add(p.far); this.eng.near.add(p.group); }
  // far mesh, then models, then shaders: everything a world needs before the train gets there
  *getReady(p) { yield* p.buildFar(); p.farBuilt = true; if (!p.models) yield* p.prepare(); yield; this.warm(p); }
  warm(p) {
    this.makeMotes(p); const all = new Set([...p.materials(), ...(p.motes || []).map(m => m.mesh.material)]), geo = this.warmGeo ||= new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)); p.far.traverse(o => { if (o.material) all.add(o.material); });
    const done = () => { p.warm = true; }; return this.eng.brew([...all].map(m => new THREE.Mesh(geo, m)), this.eng.cam, this.eng.near, () => this.hidden(), () => p.disposed).then(done, done);
  }
  hidden() { return !this.ready || this.trip?.at === 'lay' || this.S > this.leg?.launch; } // behind the loading screen or a closed ring; and with the train already off the ground there is no time to lose
  makeMotes(p) { const cfg = p.world.motes; if (!cfg || p.motes) return; p.motes = cfg.map(o => { const m = new Motes({ ...o, n: Math.round(o.n * (this.q.motes ?? 1)) }); m.mesh.visible = false; this.eng.near.add(m.mesh); return m; }); const a = p.axes(p.ride * .5, 0); p.mAx = [a.f, a.up, a.r]; }
  // paces to go before the launch (negative) or metres since it, and paces since the last landing
  get toL() { const x = this.S - this.leg.launch; return x < 0 ? x * PACE : x; }
  get since() { return (this.S - this.leg.s0) * PACE; }
  // "Skip to launch": hurry across the surface, then settle back before the glass closes
  rush(dt) { const g = this.leg, on = this.hurry && g && this.S < g.launch - 440; if (this.hurry && !on) this.hurry = false; this.fast = damp(this.fast ?? 1, on ? 5 : 1, on ? 1.6 : 2.6, dt); return this.fast; }
  spOf(p) { const g = this.route.legAt(this.S); if (g.planet === p) return this.S < g.launch ? this.f_sp(this.S) : p.ride + (this.S - g.launch) * .75; if (g.next === p) return this.S - g.land; return -1e5; }
  f_sp(s) { return this.route.at(s, this.f2).sp; }
  showOf(p) { const g = this.route.legs[p.k]; return g ? this.route.evenly(g, this.S) : -1e5; } // what the traffic on a planet goes by
  // Stage of the journey as smooth 0..1 weights
  stage() {
    const g = this.leg, S = this.S, st = this.st ||= {};
    const toLaunch = this.toL, toLand = S - g.land, since = this.since;
    st.seal = sstep(-300, -150, toLaunch) * (g.next && toLand > -1e9 ? 1 : 1); st.sealed = 0;
    // Before the ramp: the banking engine runs up and couples on, the boosters swing out to make room, the glass
    // slides shut from front to back, the pilot closes the bubble and the wings unfold. After the landing, the reverse.
    const up = toLaunch >= -460, shut = g.planet.world.sealed && S < g.launch, was = g.k > 0 && !up; // was: still dressed from the last flight
    st.gap = shut || toLaunch >= -325 ? 0 : up ? 42 * Math.pow(1 - clamp((toLaunch + 440) / 115), 1.6) : was ? 42 * clamp((since - 185) / 150) ** 2 : 99;
    st.pods = shut ? 1 : up ? clamp((toLaunch + 330) / 85) : was ? 1 - clamp((since - 225) / 90) : 0;
    st.glass = shut ? 1 : up ? clamp((toLaunch + 285) / 165) : was ? 1 - clamp((since - 50) / 180) : 0;
    st.lid = shut ? 1 : up ? clamp((toLaunch + 200) / 40) : was ? 1 - clamp((since - 70) / 45) : 0;
    st.wings = shut ? 1 : up ? clamp((toLaunch + 150) / 70) : was ? 1 - clamp((since - 25) / 80) : 0;
    st.burn = pulse(-46, 40, g.space - g.launch + 200, g.space - g.launch + 1500, toLaunch); st.warp = pulse(g.space, g.space + (g.approach - g.space) * .24, g.space + (g.approach - g.space) * .72, g.approach, S);
    st.retro = pulse(g.approach + 200, g.approach + 900, g.land - 260, g.land + 10, S) + (g.k > 0 ? 1 - sstep(-260, 10, since) : 0) * (S < g.s0 ? 1 : 0); st.retro = clamp(st.retro);
    st.climb = sstep(0, 520, toLaunch) * (1 - sstep(g.space - 700, g.space + 300, S)); st.dive = sstep(g.approach - 200, g.approach + 900, S) * (1 - sstep(g.land - 700, g.land, S));
    st.space = sstep(g.launch + 700, g.space, S) * (1 - sstep(g.approach + 500, g.land - 700, S)); return st;
  }
  update(dt) { if (this.trip) this.travel(dt); else this.run(dt); }
  run(dt) {
    this.time += dt; G.uTime.value = this.time % 3600; const R = this.route; this.v = R.speedAt(this.S) * this.rush(dt); this.S += this.v * dt;
    const built = R.advance(this.S); this.leg = R.legAt(this.S); const g = this.leg, st = this.stage();
    if (built || this.pathInfo.leg !== g.k || (this.S > g.space && !this.pathInfo.flip) || (this.S <= g.space && this.pathInfo.flip)) { this.pathInfo.flip = this.S > g.space; R.fillTexture(G.uPath.value, this.S, this.pathInfo); }
    // planets: only the one underfoot and the one ahead exist
    const cur = this.S < g.space + (g.approach - g.space) * .35 ? g.planet : g.next; this.cur = cur;
    for (const p of [...this.pl]) if (p !== g.planet && p !== g.next) this.drop(p);
    this.attach(g.planet); this.attach(g.next);
    for (const p of [g.planet, g.next]) if (!p.farJob && !p.farBuilt) { p.farJob = this.jobs.add(this.getReady(p), -1); }
    // a planet stays unseen until everything it is drawn with has been compiled, then fades in
    for (const p of [g.planet, g.next]) { const here = p === cur || this.S > g.space; p.uShow.value = here && (p === g.planet || this.S > g.approach) ? 1 : p.warm ? Math.min(1, p.uShow.value + (this.snap ? 1 : dt / 2.4)) : p.uShow.value; }
    const sp = this.spOf(cur); cur.lastSp = sp;
    if (cur === g.planet ? this.S < g.launch + 1700 : this.S > g.space + (g.approach - g.space) * .35) { const down = cur === g.next; cur.stream(down ? Math.max(sp, -260) : sp, down ? this.q.ahead + 160 : this.q.ahead, down ? 420 : this.q.behind, this.jobs); cur.live = true; }
    if (cur !== g.planet && g.planet.live) { for (const c of [...g.planet.chunks.values()]) g.planet.dropChunk(c); g.planet.live = false; }
    this.towers(g); this.jobs.run(this.o.budget ?? 3); this.track.look((this.S > g.space ? g.next : g.planet).world);
    this.camera(dt, st); this.place(dt, st);
  }
  drop(p) { this.dropMotes(p); if (p.farJob) p.farJob.cancelled = true; p.dispose(); this.pl.splice(this.pl.indexOf(p), 1); if (this.route.planets[p.k] === p) this.route.planets[p.k] = null; }

  // ---- Straight to a world of the passenger's choosing. A ring closes on the train, the line ahead is
  // laid again while nobody can see it, and the ring opens on the way down to the new planet.
  goTo(w) {
    const T = this.trip; if (!this.leg || T?.w === w) return; this.hurry = false;
    if (!T || T.at === 'open') { this.trip = { w, at: 'close', t: T ? CLOSE * (1 - T.t / OPEN) : 0, done: 0 }; this.onTrip?.(false); }
    else { T.w = w; T.laid = false; if (T.at === 'set') T.at = 'lay'; } // changed their mind before it opened
  }
  travel(dt) {
    const T = this.trip; T.t += dt;
    if (T.at === 'close') { this.run(dt); this.ring(1 - T.t / CLOSE); if (T.t >= CLOSE) T.at = 'lay'; return; }
    if (T.at === 'lay') { // all of the frame goes to building; nothing is drawn
      this.blind = true; if (!T.laid) { T.laid = true; T.t = T.done = 0; this.lay(T.w); }
      this.jobs.run(20); const p = this.leg.next; T.done = Math.max(T.done, .12 + .3 * !!p.farBuilt + .22 * !!p.models + .26 * !!p.warm + .1 * !this.jobs.busy);
      if ((p.warm && !this.jobs.busy && T.t > .8) || T.t > 12) { T.at = 'set'; T.n = 0; T.done = 1; } return;
    }
    if (T.at === 'set') { // a few frames behind the closed ring, so that first draws are over before anyone looks
      this.blind = false; this.run(dt); this.ring(0); if (++T.n > 3) { T.at = 'open'; T.t = 0; this.onTrip?.(true); } return;
    }
    this.run(dt); this.ring(T.t / OPEN); if (T.t >= OPEN) this.trip = null;
  }
  lay(w) {
    const R = this.route, k = this.leg.k; let g = R.legs[k]; const A = g.planet;
    if (g.next.world !== this.o.worlds[w]) { for (const p of [...this.pl]) if (p !== A) this.drop(p); g = R.divert(k, w); }
    for (const c of [...A.chunks.values()]) A.dropChunk(c); A.live = false;
    this.S = g.land - 1400; this.snap = true; this.fast = 1; this.pathInfo.leg = -1; this.gates.key = -1; this.gates.warm = false; this.train.wasOpen = false; this.train.vac = 1; A.sub = g.next.sub = undefined; this.plunge = 0;
    this.run(0); this.eng.post.wet.value = 0;
  }
  ring(x) { // 0 shut, 1 wide open
    const P = this.eng.post, e = this.eng; x = clamp(x); if (this.calm) { P.fade.value = 1 - sstep(0, 1, x); return; }
    const c = this.mid.clone().addScaledVector(this.cam.T, 5).sub(this.cam.pos).project(e.cam), cx = c.x * .5 + .5, cy = c.y * .5 + .5; P.irisC.value.set(cx, cy);
    P.iris.value = x >= 1 ? 9 : sstep(0, 1, x) * (Math.hypot(Math.max(cx, 1 - cx) * e.asp, Math.max(cy, 1 - cy)) + .2);
  }
  // drifting specks that belong to a world: spores, snow, rain, petals
  motes(C, dt) {
    for (const [p, w] of [[this.leg.planet, this.wA], [this.leg.next, this.wB]]) {
      const cfg = p.world.motes; if (!cfg) continue; if (w > .02) this.makeMotes(p);
      if (!p.motes) continue; const X = p.mAx.map(v => v.clone().applyQuaternion(p.quat)), q = C.clone().sub(p.center), prev = p.mPrev, wet = p.world.under ? (this.wet === p ? 1 : 0) : 1; const vel = prev ? q.clone().sub(prev).divideScalar(Math.max(dt, 1e-3)) : V(); p.mPrev = q.clone();
      for (const m of p.motes) { const u = m.u, B = m.o.box || [90, 50, 90]; u.uX.value.copy(X[0]); u.uY.value.copy(X[1]); u.uZ.value.copy(X[2]); u.uCam.value.set(q.dot(X[0]) % B[0], q.dot(X[1]) % B[1], q.dot(X[2]) % B[2]); u.uAl.value = (m.o.al ?? 1) * sstep(.25, .85, w) * wet; if (m.o.streak) { const v = m.o.vel; u.uStreak.value.copy(X[0]).multiplyScalar(v[0]).addScaledVector(X[1], v[1]).addScaledVector(X[2], v[2]).addScaledVector(vel, -.55).multiplyScalar(m.o.streak); } m.mesh.visible = u.uAl.value > .003; }
    }
  }
  dropMotes(p) { if (p.motes) for (const m of p.motes) { m.mesh.removeFromParent(); m.mesh.geometry.dispose(); m.mesh.material.dispose(); } p.motes = null; }
  towers(g) { // ramps at both ends of a leg get their trestles as soon as the ground exists
    for (const [p, mode] of [[g.planet, 'up'], [g.next, 'down']]) { const key = 'tw' + mode; if (p[key] || (mode === 'up' ? this.S < g.launch - 1500 : this.S < g.space)) continue; p[key] = true; const x = rampTowers(p, this.route, g, mode); if (x) { p.group.add(x); (p.extras ||= []).push(x); } }
  }
  camera(dt, st) {
    const c = this.cam, R = this.route, f = this.f, S = this.S, bank = sstep(15, 0, st.gap), L = this.train.length + 5.9 * bank, mid = S - L * .5; const T = V(), U = V();
    for (const [o, w] of [[-L * .35, 1], [0, 1.4], [L * .4, 1], [L * .9, .6]]) { R.at(mid + o, f); T.addScaledVector(f.t, w); U.addScaledVector(f.u, w); } T.normalize(); U.normalize();
    R.at(mid, f); this.mid = f.p.clone(); this.midF = { t: f.t.clone(), u: f.u.clone(), b: f.b.clone(), alt: f.alt, air: f.air };
    // on the ground keep the horizon calm: lean only part of the way into a bend
    const pl = this.cur, up = f.p.clone().sub(pl.center).normalize(); const calm = (1 - sstep(0, .2, f.air)); if (calm > 0) U.lerp(up, calm * .65).normalize();
    const k = this.snap ? 1 : 1 - Math.exp(-dt * 7.5); c.T.lerp(T, k).normalize(); c.U.lerp(U, k); c.U.addScaledVector(c.T, -c.U.dot(c.T)).normalize();
    const t = this.time, wide = clamp(this.eng.asp, .6, 1.8);
    const see = this.cur.world.view, sk = see ? see.at(this.spOf(this.cur), this.cur) : 0, of = k => { const v = see?.[k]; return typeof v === 'function' ? v(this.spOf(this.cur), this.cur) : v ?? 0; }; // some worlds are worth looking up at, and some down on
    const M = this.leg.meet, el = lerp(lerp(lerp(lerp(.315, of('el'), sk), .60, st.climb), M.el, st.space * (1 - st.climb)), .30, st.dive), go = sstep(-420, -60, this.toL) * (1 - sstep(this.leg.space - 300, this.leg.space + 600, S)), // every launch is seen from the same good corner
      az = lerp(lerp(lerp(Math.sin(t * .083 + .9) * .20 + Math.sin(t * .031) * .10 + .06, M.az * M.side, st.space), .27, go), of('az'), of('square')), tall = clamp((this.eng.asp - .5) / .75); // and some straight on, down the middle
    const fov = lerp(47, 62, Math.max(st.climb * .8, st.warp, st.space * .6)) + st.dive * 7; const lead = lerp(lerp(15, 13, st.climb), 17, st.space), rise = lerp(lerp(3.2, of('rise'), sk), 2.2, st.climb);
    const s = this.snap ? 1 : 1 - Math.exp(-dt * 2.3); c.el = lerp(c.el, el, s); c.az = lerp(c.az, az * lerp(.30, 1, tall), s); c.fov = lerp(c.fov, fov, s); c.lead = lerp(c.lead, lead, s); c.rise = lerp(c.rise ?? 3, rise, s);
    const B = V().crossVectors(c.T, c.U), D = c.D, ce = Math.cos(c.el);
    const sh = c.shake = (this.calm ? 0 : 1) * damp(c.shake, st.burn * 1 + st.retro * .35 + st.warp * .12 + (this.meet.jolt || 0), 4, dt), n = i => noise3(t * 9.1, i * 7.7, 1.3) * sh * .16;
    c.pos.copy(this.mid).addScaledVector(c.T, -D * ce * Math.cos(c.az)).addScaledVector(B, D * ce * Math.sin(c.az)).addScaledVector(c.U, D * Math.sin(c.el));
    const look = this.mid.clone().addScaledVector(c.T, c.lead).addScaledVector(c.U, c.rise + n(1)).addScaledVector(B, n(2)); c.look = look; if (this.dbg) { const d = this.dbg, f3 = R.at(S - d.at, this.f2); this.mid.copy(f3.p); c.pos.copy(f3.p).addScaledVector(f3.t, d.x).addScaledVector(f3.u, d.y).addScaledVector(f3.b, d.z); look.copy(f3.p).addScaledVector(f3.t, d.lx || 0).addScaledVector(f3.u, d.ly ?? 2.5).addScaledVector(f3.b, d.lz || 0); }
    const m = new THREE.Matrix4().lookAt(c.pos, look, c.U); c.q.setFromRotationMatrix(m);
    // widen the lens until the whole train and the line ahead are in the picture, whatever shape the window is; quick to widen, slow to close in
    const iq = c.q.clone().invert(); let tx = 0, ty = 0; for (const o of [-(46.8 + 5.7 * bank), -30, 0, 52]) for (const [h, w] of o < 0 ? [[0, 1.7], [0, -1.7], [4.4, 0]] : [[1, 0]]) { R.at(S + o, this.f2); const q = this.f2.p.clone().addScaledVector(this.f2.u, h).addScaledVector(this.f2.b, w).sub(c.pos).applyQuaternion(iq); if (q.z < -6) { tx = Math.max(tx, Math.abs(q.x / q.z)); ty = Math.max(ty, Math.abs(q.y / q.z)); } }
    const need = clamp(2 * Math.atan(Math.max(ty * 1.05, tx * 1.09 / this.eng.asp)) * 180 / Math.PI, 0, 86); c.need = this.snap || !c.need ? need : need > c.need ? lerp(c.need, need, 1 - Math.exp(-dt * 9)) : Math.max(lerp(c.need, need, 1 - Math.exp(-dt * 2.2)), c.need - 20 * dt); this.snap = false;
    const e = this.eng; for (const k2 of [e.cam, e.camFar]) { const vf = this.dbg ? this.dbg.fov || c.fov : Math.max(c.fov, c.need); k2.fov = vf; k2.aspect = e.asp; k2.updateProjectionMatrix(); k2.position.set(0, 0, 0); k2.quaternion.copy(c.q); k2.updateMatrix(); k2.matrixWorld.copy(k2.matrix); k2.matrixWorldInverse.copy(k2.matrix).invert(); k2.matrixWorldAutoUpdate = false; }
    G.uPx.value = 2 * Math.tan(e.cam.fov * Math.PI / 360) / e.H; this.camS = mid - D * ce;
  }
  place(dt, st) {
    const g = this.leg, C = this.cam.pos, A = g.planet, B = g.next, I = new THREE.Matrix4();
    G.uPathI.value.set(0, DS, 8192, 0); G.uPathO.value.copy(this.pathInfo.origin).sub(C);
    for (const p of [A, B]) {
      p.env.update(C); I.compose(p.center.clone().sub(C), p.quat, V(1, 1, 1)); p.group.matrix.copy(I); p.far.matrix.copy(I); p.works?.update(this.time, this.spOf(p), C, this.showOf(p)); p.group.updateMatrixWorld(true); p.far.updateMatrixWorld(true);
      const m3 = new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(p.quat)), inv = m3.clone().transpose(); for (const m of [p.farMat, p.nearMat, p.waterMat]) if (m) { m.uniforms.uPrf.value.copy(m3); m.uniforms.uPri.value.copy(inv); }
    }
    this.sea(dt, st);
    // how much each world's light holds sway
    const altA = C.distanceTo(A.center) - A.R, altB = C.distanceTo(B.center) - B.R, wA = 1 - sstep(140, 900, altA), wB = 1 - sstep(140, 1000, altB); this.wA = wA; this.wB = wB; const near = altB < altA ? B : A; this.nearPl = near; G.uHall.value.x = 0; G.uJam.value.x = 0; near.works?.overhead?.(C);
    this.meet.update(dt, C); const sp = this.space ||= { dir: V(), key: V(), sky: V(), gnd: V() }; this.meet.light(sp, this.cam.U, this.midF.b, this.cam.T);
    this.env.update(A.env, B.env, wA, wB, sp); G.uUp.value.copy(C).sub(near.center).normalize().lerp(this.cam.U, 1 - Math.max(wA, wB)).normalize();
    const w = V(0, 0, 1).applyQuaternion(near.quat); G.uWind.value.set(0, 0, 1, 1); G.uWind.value.x = .6; 
    // sky
    const u = this.sky.u, e = this.eng, ca = near.env.air, cb = (near === A ? B : A).env.air; Object.assign(u.uA.value, ca); Object.assign(u.uB.value, cb); u.uOnA.value = near.uShow.value; u.uOnB.value = (near === A ? B : A).uShow.value;
    u.uInv.value.copy(e.cam.matrixWorld).multiply(e.cam.projectionMatrixInverse); const W = near.world;
    const sunDir = this.sunDir ||= V(); sunDir.copy(near.env.u.uKeyDir.value).lerp(sp.disc, 1 - Math.max(wA, wB)).normalize(); u.uSunD.value.copy(sunDir); const sc = this.wet ? [0, 0, 0] : W.sun?.col || [1, 1, 1]; u.uSunC.value.set(...sc, W.sun?.size ?? .9995);
    const D = this.wet ? null : W.clouds; u.uDeckOn.value = D ? 1 : 0; if (D) { u.uDeck.value.set(D.alt, D.cover, D.soft, D.drift); u.uDeckC.value.set(...D.col); u.uDeckK.value.copy(near.env.u.uKeyCol.value); u.uDeckS.value.copy(near.env.u.uAmbSky.value); u.uPri.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(near.quat)).transpose(); }
    for (const [p, o] of [[A, B], [B, A]]) if (p.farMat) { p.farMat.uniforms.uFore.value = o.env.air; p.farMat.uniforms.uForeOn.value = p === near ? 0 : 1; }
    // moons, aurora and the colour of the nebula
    const mo = near.env.moons, wn = Math.max(wA, wB); u.uMoonK.value = this.wet ? 0 : wn; u.uHome.value = mo.findIndex(m => m.home); u.uEye.value = mo.findIndex(m => m.eye); for (let i = 0; i < 3; i++) { const m = mo[i]; if (m) { const d = m.d.clone().applyQuaternion(near.quat); u.uMoon.value[i].set(d.x, d.y, d.z, m.r); u.uMoonC.value[i].copy(m.c); const l = m.lit ? m.lit.clone().applyQuaternion(near.quat) : this.sunDir; u.uMoonL.value[i].set(l.x, l.y, l.z, m.lit ? 1 : 0); } else u.uMoon.value[i].w = 0; }
    u.uBow.value = (W.bow || 0) * wn; if (W.bow) u.uPri.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(near.quat)).transpose();
    const au = W.aurora; u.uAur.value = au ? wn * (au.i ?? 1) : 0; if (au) { u.uAurA.value.set(...au.a); u.uAurB.value.set(...au.b); u.uPri.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(near.quat)).transpose(); }
    const nA = g.meet.neb, nB = (this.route.legs[g.k + 1] || g).meet.neb, nk = sstep(g.approach, g.land, this.S), nw = lerp(1, W.nebula ?? 1, wn); u.uNebA.value.set(...nA[0].map((x, i) => lerp(x, nB[0][i], nk) * nw)); u.uNebB.value.set(...nA[1].map((x, i) => lerp(x, nB[1][i], nk) * nw));
    this.motes(C, dt); this.train.update(dt, st, C); this.gates.update(this.time, C); this.track.update(this.S, this.camS, this.v); this.track.group.updateMatrixWorld(true);
    // grade
    const P = e.post, gA = A.world.grade || {}, gB = B.world.grade || {}, k = sstep(g.space, g.approach, this.S), mix = (n, d) => lerp(gA[n] ?? d, gB[n] ?? d, k); P.exposure.value = mix('exposure', 1); P.sat.value = mix('sat', 1.05); P.con.value = mix('con', 1.02); const v3 = (n, d) => { const a = gA[n] || d, b = gB[n] || d; return [0, 1, 2].map(i => lerp(a[i], b[i], k)); }; P.wet.value = lerp(P.wet.value, this.wetNow || 0, 1 - Math.exp(-dt * 3)); P.lift.value.set(...v3('lift', [0, 0, 0])); P.gain.value.set(...v3('gain', [1, 1, 1]));
    P.warp.value = (st.warp * .8 * g.meet.blur + st.climb * .12 * st.burn) * (this.calm ? .25 : 1); const sv = sunDir.clone().multiplyScalar(1000).project(e.cam), front = sunDir.dot(this.cam.T) > 0; P.sun.value.set(sv.x * .5 + .5, sv.y * .5 + .5, 0); P.rays.value = front ? (W.rays ?? .3) * Math.max(wA, wB) * sstep(1.6, .7, Math.max(Math.abs(sv.x), Math.abs(sv.y))) : 0;
    const cp = this.mid.clone().addScaledVector(this.cam.T, 400).sub(C).project(e.cam); P.center.value.set(cp.x * .5 + .5, cp.y * .5 + .5);
    this.blocks(near, Math.min(altA, altB));
    this.shadowDir = this.env.u.uKeyDir.value;
  }
  // A world that never had more than a few hundred dots to a picture. Ours gets coarser in steps on the way down to it, at the heights it names, and finer again on the way up
  blocks(p, alt) {
    const e = this.eng, P = e.post, steps = p.world.dots, n = steps ? steps.filter(h => alt < h).length : 0, full = Math.max(2, Math.round(Math.min(e.W, e.H) / 250)), k = steps ? n / steps.length : 0, size = n ? Math.round(1 + (full - 1) * k) : 1; this.coarse = n;
    P.pix.value = G.uDots.value = size; P.inks.value = [32, 20, 11, 7][n] ?? 7; P.lines.value = k === 1 && size > 2 && Math.abs(e.r.getPixelRatio() - devicePixelRatio) < .01 ? .16 : 0; const b = p.works?.board; if (b) p.works.level = n; P.board.value = b ? b.tex : null; P.boardOn.value = b && size > 1 ? 1 : 0;
  }
  // A world with a sea overhead: above the surface only the ocean exists, below it only the reef.
  sea(dt, st) {
    const g = this.leg, C = this.cam.pos, post = this.eng.post; G.uSeaS.value.w = 0; G.uCaus.value.x = 0; this.ceil.mesh.visible = false; this.wet = null; this.eng.camFar.near = 40; this.plunge = Math.max(0, (this.plunge || 0) - dt * 1.7);
    for (const p of [g.planet, g.next]) {
      const U = p.world.under; if (!U) { p.far.visible = p.uShow.value > 0; p.group.visible = p.uShow.value > .9; continue; } // the detailed strip never shows without its planet
      const Rs = p.R + U.sea, d = C.distanceTo(p.center) - Rs, sub = d < 0;
      if (p.sub !== sub) { if (p.sub !== undefined) { this.plunge = 1; this.onPlunge?.(sub); } p.sub = sub; p.env.submerge(sub); } p.far.visible = !sub && p.uShow.value > 0; p.group.visible = sub;
      if (sub) {
        this.wet = p; const up = C.clone().sub(p.center).normalize(), q = p.quat.clone().invert(), l = up.clone().applyQuaternion(q), s = Math.atan2(l.x, l.y) * p.R, t = Math.asin(clamp(l.z, -1, 1)) * p.R, a = p.axes(s, t), X = a.f.applyQuaternion(p.quat), Z = a.r.applyQuaternion(p.quat), u = this.ceil.u;
        u.uC.value.copy(p.center).sub(C); u.uR.value = Rs; u.uX.value.copy(X); u.uY.value.copy(up); u.uZ.value.copy(Z); u.uOff.value.set(s, t); u.uAir.value = p.env.air; this.ceil.mesh.visible = true;
        G.uCaus.value.set(U.caustic ?? 1.5, .034, s, t); G.uCausX.value.copy(X); G.uCausZ.value.copy(Z);
      } else if (d < 700) { G.uSeaS.value.set(p.center.x - C.x, p.center.y - C.y, p.center.z - C.z, Rs); G.uSeaC.value.set(.02, .17, .26); this.eng.camFar.near = 2; }
      // spray where the train breaks the surface
      const down = p === g.next, key = down ? 'seaD' : 'seaU'; if (p[key] === undefined) { let s = down ? g.land : g.launch; for (let i = 0; i < 700; i++, s += down ? -3 : 3) if (this.route.at(s, this.f2).p.distanceTo(p.center) > Rs) break; p[key] = s; }
      const w = this.S - p[key]; if (w > -4 && w < 62) { const f = this.route.at(p[key], this.f2), P = this.train.puffs, n = f.p.clone().sub(p.center).normalize(), k0 = w < 8 ? 3 : 1; this.spray = (this.spray || 0) + dt * 90 * k0; const r = () => Math.random() - .5; P.now = this.time; for (; this.spray > 1; this.spray--) P.emit(f.p.clone().addScaledVector(f.b, r() * 5).addScaledVector(f.t, r() * 7), n.clone().multiplyScalar((sub ? -5 : 12 + Math.random() * 22)).addScaledVector(f.b, r() * 26).addScaledVector(f.t, r() * 16), 1 + Math.random() * .9, 1.1, 4.6, [.92, .98, 1, .72], 1.3); }
    }
    const k = this.plunge; post.flash.value = k * k * k * 1.25; if (k > 0) post.flashC.value.set(.70, .96, 1); this.wetNow = Math.max(k * 2.6, this.wet ? .30 : 0);
  }
  render() {
    if (this.blind) return; const e = this.eng, p = this.nearPl, W = p.world, wm = p.waterMat, sp = this.spOf(p); e.r.info.reset(); e.clock(true); e.shadows(true, this.mid.clone().addScaledVector(this.cam.T, 8), this.mid.clone().addScaledVector(this.cam.T, this.q.extB * .62), this.cam.pos, this.shadowDir, !!W.stark && (this.q.lod ?? 1) > .6);
    if (wm) { const on = this.q.mirror && W.waterLook?.mirror && (this.wA > .6 || this.wB > .6) && this.midF.alt < 90 && (!W.mirrorAt || W.mirrorAt(sp, p)); wm.uniforms.uMir.value.x = on ? 1 : 0; if (on) { const up = this.mid.clone().sub(p.center).normalize(), pt = p.center.clone().addScaledVector(up, p.R + (W.mirrorLevel?.(sp, p) ?? W.water)).sub(this.cam.pos); wm.uniforms.uMirror.value = null; wm.uniforms.uMirror.value = e.reflect(pt, up, this.sky.u.uInv).texture; } }
    e.render(); e.clock(false);
  }
}
