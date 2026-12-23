import * as THREE from 'three';
import { clamp, sstep, damp } from '../lib/math.js';
import { V, group, wheel } from './tools.js';
import { Express } from './express.js';
import { Geode } from './geode.js';
import { Whales } from './whales.js';
import { Lanterns } from './lanterns.js';
import { Orrery } from './orrery.js';
import { Comet } from './comet.js';
import { StarHorse } from './horse.js';
import { Regatta } from './regatta.js';

const MAKE = { express: Express, twist: Express, geode: Geode, whales: Whales, lanterns: Lanterns, orrery: Orrery, comet: Comet, horse: StarHorse, regatta: Regatta };

// Whatever is out there between two worlds. One meeting exists at a time: it is built while the train is still on the
// ground, shown once everything it is drawn with has been compiled, and cleared away when the train has landed.
//
// A meeting has: build() a generator that fills `near` and `far`; update(t, dt, C) for every frame it is in sight, with t in seconds
// since the top of the climb (the crossing lasts about four); from and to, when that is; and it may say what there is to see:
// look (a point, seen from the camera), heed (how much it matters, 0 to 1), mood, jolt (how much it shakes the camera), and light(sp).
export class Meet {
  constructor(ride) { this.ride = ride; this.near = group(); this.far = group(); ride.eng.near.add(this.near); ride.eng.far.add(this.far); this.kept = new Map(); this.cur = null; this.leg = null; this.t = -99; this.heed = 0; this.on = false; }
  // models that look the same every time are made once and kept
  keep(key, fn) { if (!this.kept.has(key)) this.kept.set(key, fn()); return this.kept.get(key); }
  *keepSlowly(key, gen) { if (!this.kept.has(key)) this.kept.set(key, yield* gen()); return this.kept.get(key); }
  tend() {
    const R = this.ride, g = R.leg; if (this.leg === g) return; this.clear(); this.leg = g; const M = MAKE[g.meet.id]; if (!M || R.S > g.approach - 600) return; // set down past it already
    const e = this.cur = new M(this, g); wheel(g.meet.hue, g.meet.glow); e.meet = this; e.R = R; e.g = g; e.p = g.meet; e.near = group(); e.far = group(); e.show = { value: 0 }; e.from ??= -2.4; e.to ??= 6; e.heed = 0; e.look = V(); this.near.add(e.near); this.far.add(e.far); e.near.visible = e.far.visible = false; e.job = R.jobs.add(this.ready(e), -2);
  }
  *ready(e) {
    yield* e.build(); yield; const E = this.ride.eng; e.near.visible = e.far.visible = true; if (this.ride.q.keep) { e.ok = true; return; }
    const parts = g => { const seen = new Set(), l = []; g.traverse(o => { if (o.material && !seen.has(o.material)) { seen.add(o.material); l.push(o); } }); return l; }, rush = () => this.ride.hidden(), gone = () => this.cur !== e;
    Promise.all([E.brew(parts(e.near), E.cam, E.near, rush, gone), E.brew(parts(e.far), E.camFar, E.far, rush, gone)]).catch(() => {}).then(() => { e.ok = true; });
  }
  clear() { const e = this.cur; if (e) { if (e.job) e.job.cancelled = true; e.near.removeFromParent(); e.far.removeFromParent(); for (const x of e.own || []) x.free ? x.free() : x.dispose(); e.gone?.(); } this.cur = null; }
  update(dt, C) {
    this.tend(); const R = this.ride, e = this.cur, t = this.t = R.route.clock(R.leg, R.S), on = this.on = !!e && !!e.ok && t > e.from && t < e.to; if (e) { e.near.visible = on && e.near.children.length > 0; e.far.visible = on && e.far.children.length > 0; }
    this.splash = this.ticks = this.hoof = 0; // what has just been heard
    if (!on) { this.heed = 0; this.mood = ''; this.jolt = this.deep = 0; return; } e.show.value = clamp(Math.min((t - e.from) / (e.fade ?? .8), (e.to - t) / .5));
    e.update(t, dt, C); e.near.updateMatrixWorld(true); e.far.updateMatrixWorld(true); this.heed = e.heed; this.mood = e.mood || 'hail'; this.look = e.look; this.jolt = e.jolt || 0;
  }
  // the light out there: the plan's, unless the meeting has something to say about it
  light(sp, U, B, T) { const p = this.ride.leg.meet; sp.dir.set(0, 0, 0).addScaledVector(B, p.sun[0] * p.side).addScaledVector(U, p.sun[1]).addScaledVector(T, p.sun[2]).normalize(); sp.key.set(...p.key); sp.sky.set(...p.sky); sp.gnd.set(...p.gnd); (sp.disc ||= V()).copy(sp.dir); if (this.on) this.cur.light?.(sp, this.t); }
}
