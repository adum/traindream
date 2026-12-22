import * as THREE from 'three';
import { Mesher } from './lib/mesher.js';
import { propMaterial, propDepth } from './gfx/materials.js';
import { clamp, lerp, sstep, TAU, PI, hexLin } from './lib/math.js';
import { frameObj } from './route.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const N = 26;

// Accelerator hoops. The train threads them on the way up and again on the way down;
// each one flares as the nose goes through. Drawn from one small instanced set.
export class Gates {
  constructor(ride) {
    this.ride = ride; const m = new Mesher(), R = 6.1;
    m.push(0, 2.4, 0, { rz: PI / 2 });
    m.tint('#f3ead8').mat(0.24).lathe([[R - 0.1, -0.55], [R + 0.45, -0.42], [R + 0.62, 0], [R + 0.45, 0.42], [R - 0.1, 0.55]], 64);
    m.tint('#f0b44c').mat(0.2, 1); for (const s of [-1, 1]) m.push(0, s * 0.53, 0).torus(R + 0.02, 0.1, 64, 6).pop();
    m.tint('#ffc46a').mat(0.3, 0, 0.9).lathe([[R - 0.1, 0.44], [R - 0.17, 0], [R - 0.1, -0.44]], 64);
    m.pop();
    m.tint('#17348f').mat(0.2); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + PI / 6; m.push(0, 2.4 + Math.sin(a) * (R + 0.75), Math.cos(a) * (R + 0.75), { rx: -a + PI / 2 }).box(1.5, 0.7, 1.7, { mid: true, bevel: 0.14 }); m.tint('#fff0cc').mat(0.3, 0, 0.8).push(0, 0.37, 0).box(0.9, 0.05, 0.4, { mid: true }).pop().tint('#17348f').mat(0.2).pop(); }
    for (const s of [-1, 1]) { m.tint('#f3ead8').mat(0.3).beam([0, -0.4, s * 1.55], [0, -2.05, s * 4.0], 0.22, 6); }
    m.tint('#f3ead8').box(0.7, 0.24, 3.6, { mid: true });
    const b = m.build(), g = this.g = new THREE.InstancedBufferGeometry(); for (const a of ['position', 'normal', 'aCol', 'aMat']) g.setAttribute(a, b.getAttribute(a)); g.setIndex(b.index);
    const buf = this.buf = new THREE.InstancedInterleavedBuffer(new Float32Array(N * 16), 16, 1).setUsage(THREE.DynamicDrawUsage); ['iPos', 'iRot', 'iTint', 'iMisc'].forEach((a, i) => g.setAttribute(a, new THREE.InterleavedBufferAttribute(buf, 4, i * 4))); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, propMaterial(ride.env, { inst: true, grain: .05, rim: .3, kind: 'gate' })); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.renderOrder = 3;
    const d = new THREE.Mesh(g, propDepth(true, { kind: 'gate' })); d.layers.set(1); d.matrixAutoUpdate = false; d.frustumCulled = false; this.mesh.add(d); this.f = frameObj(); this.list = []; this.hit = new Map();
  }
  positions(g) { // where the hoops of one leg stand
    const out = []; let s = g.launch + 215, d = 105; for (let i = 0; i < 9; i++) { out.push(s); s += d; d *= 1.17; }
    s = g.land - 215; d = 125; for (let i = 0; i < 7; i++) { out.push(s); s -= d; d *= 1.24; } return out;
  }
  update(time, C) {
    const R = this.ride, g = R.leg; if (this.key !== g.k) { this.key = g.k; this.list = this.positions(g); const h = R.route.legs[g.k - 1]; if (h) this.list.push(...this.positions(h).filter(s => s > h.land - 700)); this.hit.clear(); }
    const a = this.buf.array; let n = 0; const S = R.S; for (const s of this.list) {
      const ah = s - S; if (ah < -330 || ah > 2600 || n >= N) continue; if (ah < 4 && !this.hit.has(s)) { this.hit.set(s, this.warm ? time : -9); if (this.warm) R.onGate?.(s); }
      const f = R.route.at(s, this.f), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(f.t, f.u, f.b)), t0 = this.hit.get(s), age = t0 === undefined ? -1 : time - t0, near = sstep(520, 40, ah), up = s < g.approach && s > g.s0 ? 1 : 0;
      const run = up ? .35 + .5 * Math.pow(.5 + .5 * Math.sin(time * 9 - s * .012), 6) : .3, fl = age >= 0 ? 4.2 * Math.exp(-age * 2.6) : 0, gl = run + near * .8 + fl; const o = n * 16;
      a[o] = f.p.x - C.x; a[o + 1] = f.p.y - C.y; a[o + 2] = f.p.z - C.z; a[o + 3] = 1; a[o + 4] = q.x; a[o + 5] = q.y; a[o + 6] = q.z; a[o + 7] = q.w; a[o + 8] = a[o + 9] = a[o + 10] = 1; a[o + 11] = gl; a[o + 12] = 1; a[o + 13] = 0; a[o + 14] = 1e6; a[o + 15] = 0; n++;
    }
    this.warm = true; this.g.instanceCount = n; this.mesh.visible = n > 0; this.buf.needsUpdate = true;
  }
}

// Trestle towers that carry the line from the ground up to the first hoop, and down again.
export function rampTowers(planet, route, leg, mode) {
  const W = planet.world, m = new Mesher(), c = W.ramp || ['#f3ead8', '#f0b44c'], inv = planet.quat.clone().invert(), f = frameObj(), org = V(); let first = true, any = false;
  const local = p => p.clone().sub(planet.center).applyQuaternion(inv);
  const from = mode === 'up' ? leg.launch + 26 : leg.land - 40, dir = mode === 'up' ? 1 : -1, L = mode === 'up' ? 420 : 620;
  for (let x = 0; x < L; x += 34) {
    route.at(from + dir * x, f); const p = local(f.p), u = f.u.clone().applyQuaternion(inv), b = f.b.clone().applyQuaternion(inv), t = f.t.clone().applyQuaternion(inv), up = p.clone().normalize(); if (first) { org.copy(p); first = false; }
    const s = Math.atan2(p.x, p.y) * planet.R, tt = Math.asin(clamp(p.z / p.length(), -1, 1)) * planet.R, gh = W.noGround ? -200 : planet.ground(s, tt), h = p.length() - planet.R - gh; if (h < 1.6 || h > 150) continue; any = true;
    const top = p.clone().addScaledVector(u, -.62).sub(org), side = V().crossVectors(t, up).normalize(), spread = 1.7 + h * .17, fwd = V().crossVectors(up, side); const A = q => [q.x, q.y, q.z];
    const leg2 = k => { const a = top.clone().addScaledVector(b, k * 1.7), e = top.clone().addScaledVector(side, k * spread).addScaledVector(up, -(h + 2.5)); return [a, e]; };
    const [a0, e0] = leg2(-1), [a1, e1] = leg2(1), r = .20 + h * .0022; m.tint(c[0]).mat(.3); m.beam(A(e0), A(a0), r * 1.5, 7, r); m.beam(A(e1), A(a1), r * 1.5, 7, r); m.beam(A(top.clone().addScaledVector(b, -2.2)), A(top.clone().addScaledVector(b, 2.2)), .26, 6);
    const n = Math.max(1, Math.round(h / 13)); m.tint(c[1]).mat(.25, 1); for (let k = 0; k < n; k++) { const y0 = k / n, y1 = (k + 1) / n, P0 = a0.clone().lerp(e0, y0), P1 = a1.clone().lerp(e1, y0), Q0 = a0.clone().lerp(e0, y1), Q1 = a1.clone().lerp(e1, y1); m.beam(A(P0), A(Q1), .07, 4); m.beam(A(P1), A(Q0), .07, 4); m.beam(A(Q0), A(Q1), .10, 5); }
    m.tint('#ffcf7a').mat(.3, 0, .85); for (const k of [-1, 1]) m.push(...A(top.clone().addScaledVector(b, k * 2.3).addScaledVector(u, .1))).ball(.2, 8, 6).pop();
  }
  if (!any) return null; const geo = m.build(), mat = planet.towerMat ||= propMaterial(planet.env, { grain: .06, rim: .3, kind: 'tower' }), x = new THREE.Mesh(geo, mat), d = new THREE.Mesh(geo, propDepth(false, {})); d.layers.set(1); d.matrixAutoUpdate = false; x.add(d); x.matrixAutoUpdate = false; x.matrix.makeTranslation(org.x, org.y, org.z); x.userData.mat = mat; return x;
}
