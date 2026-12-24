import * as THREE from 'three';
import { hexLin, lerp, clamp } from '../lib/math.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const col = c => (typeof c === 'string' || typeof c === 'number') ? V(...hexLin(c)) : V(...c);

// Uniforms every shader shares: clock, noise volume, shadow maps, train lights.
export const G = {
  uTime: { value: 0 }, uNoise: { value: null },
  uShA: { value: null }, uShB: { value: null }, uShMA: { value: new THREE.Matrix4() }, uShMB: { value: new THREE.Matrix4() }, uShP: { value: new THREE.Vector4(0.05, 0.3, 1, 1 / 2048) },
  uUp: { value: V(0, 1, 0) },
  uL0a: { value: V() }, uL0b: { value: V() }, uL0c: { value: new THREE.Vector4(0, 0, 0, 30) },
  uL1p: { value: V() }, uL1c: { value: new THREE.Vector4(0, 0, 0, 40) },
  uHp: { value: V() }, uHd: { value: V(1, 0, 0) }, uHc: { value: new THREE.Vector4(0, 0, 0, 120) },
  uWind: { value: new THREE.Vector4(1, 0, 0, 1) },
  uPath: { value: null }, uPathI: { value: new THREE.Vector4(0, 4, 8192, 0) }, uPathO: { value: V() },
  uSeaS: { value: new THREE.Vector4(0, 0, 0, 0) }, uCaus: { value: new THREE.Vector4(0, .06, 0, 0) }, uCausX: { value: V(1, 0, 0) }, uCausZ: { value: V(0, 0, 1) }, uSeaC: { value: V(.02, .16, .24) },
  uHall: { value: new THREE.Vector4(0, 0, 1, 0) }, uHallB: { value: new THREE.Vector4(0, 3600, 6, 0) }, uHallL: { value: V(0, 1, 0) }, uHallM: { value: new THREE.Matrix3() }, uHallC: { value: V() }, // the roofs of a great station overhead: see hallLight
  uJam: { value: new THREE.Vector4(0, 0, 1, 20) }, uJamC: { value: V() }, uJamT: { value: V(1, 0, 0) }, uJamK: { value: new THREE.Vector4(1, 1, 1, 78) }, uJamA: { value: new THREE.Vector4(0, 0, 0, 150) }, uJamB: { value: V() }, // the inside of something see-through that has the line running through it: see jam
  uPx: { value: 0.001 }, uDots: { value: 1 }, // how many real pixels wide a dot of the picture is: see Ride.blocks
  uRes: { value: new THREE.Vector2(1, 1) }, uCamA: { value: 0 }
};

// How it looks in there: what it does to colours, half its length if it narrows towards the ends, the colour of the haze low down and high up, how far one can see
export const jamLook = (tint, half, low, high, far) => { G.uJamK.value.set(...tint, half); G.uJamA.value.set(...low, far); G.uJamB.value.set(...high); };

export const airUniform = () => ({ c: V(0, -3000, 0), R: 3000, H: 70, dens: 1.6, fogK: 1 / 1500, zen: V(), mid: V(), hor: V(), glow: V(), far: V(), sun: V(0, 1, 0), glowPow: 20, horW: 3, night: 0.05, fogMax: 0.97, edge: 0 });

// Light and air of one planet, authored for the middle of its ride.
export class Env {
  constructor(world, planet) {
    const s = world.sky, L = world.light, th = planet.ride * 0.5 / planet.R;
    this.planet = planet;
    const up = V(Math.sin(th), Math.cos(th), 0), f = V(Math.cos(th), -Math.sin(th), 0), r = V(0, 0, 1);
    const flip = planet.site?.flip ?? 1, dirOf = o => { const a = o.az * flip * Math.PI / 180, e = o.el * Math.PI / 180; return V().addScaledVector(up, Math.sin(e)).addScaledVector(f, Math.cos(e) * Math.cos(a)).addScaledVector(r, Math.cos(e) * Math.sin(a)).normalize(); };
    this.dirOf = dirOf; this.keyL = dirOf(L.key); this.sunL = dirOf(L.sun || L.key); this.moons = (world.moons || []).map(m => ({ d: dirOf(m), r: m.size, c: col(m.col).multiplyScalar(m.i ?? 1), home: m.home, eye: m.eye, lit: m.lit && dirOf(m.lit) })); // lit: where the light on it comes from, if it is a moon out of a picture book
    const a = airUniform(), fill = (a, s) => 
    Object.assign(a, { R: planet.R + (s.base || 0), H: s.H ?? 70, dens: s.dens ?? 1.6, fogK: s.fog ?? 1 / 1500, zen: col(s.zen), mid: col(s.mid), hor: col(s.hor), glow: col(s.glow || [0, 0, 0]), far: col(s.far || [0, 0, 0]), glowPow: s.glowPow ?? 20, horW: s.horW ?? 3, night: s.night ?? 0.05, fogMax: s.fogMax ?? 0.97, edge: s.edge ?? 0 }); fill(a, s); if (world.under) { this.dry = {}; this.wet = {}; const w = airUniform(); fill(w, world.under); for (const k of ['R', 'H', 'dens', 'fogK', 'zen', 'mid', 'hor', 'glow', 'far', 'glowPow', 'horW', 'night', 'fogMax']) { this.dry[k] = a[k].isVector3 ? a[k].clone() : a[k]; this.wet[k] = w[k]; } }
    this.u = {
      uKeyDir: { value: V(0, 1, 0) }, uKeyCol: { value: col(L.key.col).multiplyScalar(L.key.i ?? 1) }, uAmbSky: { value: col(L.sky).multiplyScalar(L.skyI ?? 1) }, uAmbGnd: { value: col(L.gnd).multiplyScalar(L.gndI ?? 1) }, uAir: { value: a }
    };
    this.air = a; this.key0 = this.u.uKeyCol.value.clone(); this.sky0 = this.u.uAmbSky.value.clone();
  }
  submerge(on) { if (!this.wet || this.isWet === on) return; this.isWet = on; const s = on ? this.wet : this.dry; for (const k in s) { if (s[k].isVector3) this.air[k].copy(s[k]); else this.air[k] = s[k]; } const w = this.planet.world.under; this.u.uKeyCol.value.copy(this.key0).multiplyScalar(on ? w.key ?? .5 : 1); if (on && w.sky) this.u.uAmbSky.value.set(...w.sky); else this.u.uAmbSky.value.copy(this.sky0); }
  update(camPos) {
    const P = this.planet; this.u.uKeyDir.value.copy(this.keyL).applyQuaternion(P.quat);
    this.air.sun.copy(this.sunL).applyQuaternion(P.quat); this.air.c.copy(P.center).sub(camPos);
  }
}

// The train's own light: whatever world it is in, or open space, or a blend of the two.
export class RideEnv {
  constructor() {
    this.air = airUniform();
    this.u = { uKeyDir: { value: V(0, 1, 0) }, uKeyCol: { value: V() }, uAmbSky: { value: V() }, uAmbGnd: { value: V() }, uAir: { value: this.air } };
  }
  update(A, B, wA, wB, space) { // weights of the two planets; the rest is open space
    const u = this.u, w = Math.max(0, 1 - wA - wB), a = A.u, b = B.u;
    const mix = (out, x, y, z) => { out.set(0, 0, 0).addScaledVector(x, wA).addScaledVector(y, wB).addScaledVector(z, w); };
    mix(u.uKeyDir.value, a.uKeyDir.value, b.uKeyDir.value, space.dir); if (u.uKeyDir.value.lengthSq() < 1e-4) u.uKeyDir.value.copy(space.dir); u.uKeyDir.value.normalize();
    mix(u.uKeyCol.value, a.uKeyCol.value, b.uKeyCol.value, space.key); mix(u.uAmbSky.value, a.uAmbSky.value, b.uAmbSky.value, space.sky); mix(u.uAmbGnd.value, a.uAmbGnd.value, b.uAmbGnd.value, space.gnd);
    const src = wB > wA ? B.air : A.air, d = this.air;
    for (const k in src) { if (src[k].isVector3) d[k].copy(src[k]); else d[k] = src[k]; }
  }
}
export { col };
