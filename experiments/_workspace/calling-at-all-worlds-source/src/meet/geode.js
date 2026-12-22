import { Mesher } from '../lib/mesher.js';
import { propMaterial } from '../gfx/materials.js';
import { frameObj } from '../route.js';
import { Rng, TAU, PI, clamp, lerp, sstep, fbm3, noise3, hexLin, mixc, mulc, lumc } from '../lib/math.js';
import { V, copies, mesh, skin, standing } from './tools.js';

// A drifting mountain, hollow all the way through and lined with crystal. From outside it is a dark rock with a lit mouth,
// big enough to hide where the train is going; inside there are three chambers, each of another gem; and then it lets go.
const GEMS = [
  [['#6a1cff', '#b04dff'], ['#ff2d86', '#ff8a3a'], ['#13d6c4', '#3f8cff']],
  [['#00c46a', '#7dff5a'], ['#ffb01f', '#ff7a2e'], ['#ff3d7f', '#ff8ac6']],
  [['#1f5bff', '#35b8ff'], ['#9fd4ff', '#7f9dff'], ['#8a35ff', '#ff5ad1']],
  [['#ff1f3d', '#ff5a7a'], ['#ff8a1f', '#ffc83d'], ['#19c96b', '#3df0c0']],
  [['#ff5fa6', '#ffa0cf'], ['#8d55ff', '#b98cff'], ['#12c8c0', '#5cecd0']],
  [['#ffa01f', '#ffcf55'], ['#ff2f3f', '#ff6f4a'], ['#7a2bff', '#c45aff']],
].map(g => g.map(p => p.map(h => { const c = hexLin(h); return mulc(c, Math.min(1, .53 / lumc(c))); }))), LIFT = 9, N0 = 190, N1 = 72, A = 60;

// Clusters go by ten in a second. Near the camera the wall takes its brightness from vM.y, the baked light smoothed along the cave, or it would flicker with them.
const ROCK = `uniform vec3 uVein; void user(inout Surf s){ vec4 a=nz(vO*.0063),b=nz(vO*.021+a.xyz*.15),c=nz(vO*.075+b.xyz*.1); float in_=step(.5,vM.x), k=clamp(.30+.75*b.x+.55*(c.w-.4)*(1.-in_)+.3*(a.y-.5),.12,1.5); vec3 F=cross(dFdx(vP),dFdy(vP)); F=normalize(F)*(dot(F,vP)>0.?-1.:1.);
  s.N=normalize(mix(s.N,F,mix(.5,.92,in_))+(b.xyw-.5)*mix(.9,.22,in_)+(c.yxw-.5)*mix(.55,.10,in_)); float vein=smoothstep(.030,.0,abs(a.x-.5)+.05*abs(b.y-.5))*smoothstep(.45,.6,b.w);
  vec3 lit=vC.rgb; s.metal=0.; if(in_>.5){ float far=smoothstep(90.,480.,length(vP)); lit*=mix(vM.y/max(dot(lit,vec3(.2126,.7152,.0722)),.004),1.,far); k=mix(.66,k,.60+.40*far); float f=dot(s.N,-normalize(vP)); s.emi=lit*k*(.22+1.1*f*f)*3.2+lit*pow(max(1.-f,0.),4.)*1.2; s.alb=vec3(.10,.08,.12)*k; s.ao=.5; s.rough=.45; } else { s.alb=mix(vec3(.125,.085,.105),vec3(.065,.055,.095),a.w)*k*s.ao; s.emi=uVein*vein*1.3+lit*k*1.3; s.rough=.95; } }`;
const GEM = `void user(inout Surf s){ vec3 v=-normalize(vP); float nv=max(dot(s.N,v),0.), h=vO.y, d=length(vP); vec4 n=nz(vO*vec3(.35,.8,.35)+vI.x*.37); vec3 c=vC.rgb; float wake=exp(-d*.0045), beat=pow(.5+.5*sin(vI.x-uTime*5.),10.);
  s.emi=c*(.16+1.15*h*h+.5*n.x)*(.30+.85*nv)*(.75+1.1*wake+.9*beat)*vM.w+mix(c,vec3(1.),.55)*(pow(1.-nv,3.)*.55+smoothstep(.62,.80,n.y)*.35)*(.5+wake); float pass=mix(.10,1.,smoothstep(50.,310.,d)); s.emi*=pass; s.alb=c*.35*pass; s.rough=.07; s.metal=0.; s.ao=.4+.6*h; }`;

export class Geode {
  constructor(meet, g) { this.from = -2.8; this.to = 5.2; this.fade = .9; this.mood = 'awe'; }
  *build() {
    const R = this.R, g = this.g, route = R.route, r = new Rng(this.p.seed), len = g.approach - g.space, s0 = this.s0 = g.space + len * .19, s1 = this.s1 = g.space + len * .765, L = s1 - s0, f = frameObj(), O = this.O = route.at((s0 + s1) / 2, f).p.clone(), sd = r.range(0, 90);
    const spot = (y, a, rad, o = V()) => { route.at(s0 + L * y, f); return o.copy(f.p).sub(O).addScaledVector(f.b, Math.cos(a) * rad).addScaledVector(f.u, LIFT + Math.sin(a) * rad); };
    const gems = GEMS[this.p.v], vein = this.meet.keep('vein', () => ({ value: V() })); vein.value.set(...(this.p.v ? gems[0][1] : [.62, .16, 1]));
    // how wide it is inside, how wide outside
    const inner = (y, a) => { const c = Math.cos(a), s = Math.sin(a), e = clamp(1 - Math.min(y, 1 - y) / .045); return 56 + 30 * (.5 - .5 * Math.cos(TAU * 3 * y)) + 15 * fbm3(c * 1.4 + sd, s * 1.4, y * 22, 3) + 5 * Math.abs(noise3(c * 5, s * 5 + sd, y * 60)) + 34 * e * e; };
    const outer = (y, a) => { const c = Math.cos(a), s = Math.sin(a), h = Math.sin(PI * clamp(y)), w = 90 + 500 * Math.pow(h, .5); return w * (1 + .42 * fbm3(c * 1.1 + sd, s * 1.1 + 4, y * 3.1, 4) - .16 * Math.max(0, noise3(c * 2.6 + 9, s * 2.6, y * 7 + sd)) ** .7); };
    const hue = (y, k) => { const q = clamp(y * 3 - .5, 0, 2), i = Math.min(1, Math.floor(q)), w = sstep(.32, .68, q - i); return mixc(mixc(...gems[i], k), mixc(...gems[i + 1], k), w); };
    // crystals, in clusters on the walls and in crowns round both mouths; every cluster lights the rock near it
    const gem = this.meet.keep('gem', () => { const m = new Mesher(); m.tint([1, 1, 1]).mat(.07).lathe([[.9, -.1], [1, .45], [.92, .80], [0, 1]], 6, { crease: .1 }); for (let i = 0; i < m.count; i++) if (m.p[i * 3 + 1] > .99) { m.p[i * 3] += .22; m.p[i * 3 + 2] -= .12; } return m.build({ flat: true }); });
    const G = [], glow = [], grow = (y, a, rad, h, w, dir, c, k) => { const p = spot(y, a, rad), q = standing(dir); G.push([p, w, q, c, k, h / w, y * 34 + a]); };
    const along = (y, a, lean, side, out) => { route.at(s0 + L * y, f); const c = Math.cos(a), s = Math.sin(a), k = out ? 1 : -1; return V().addScaledVector(f.b, k * c - s * side).addScaledVector(f.u, k * s + c * side).addScaledVector(f.t, lean).normalize(); };
    for (let i = 0; i < 132; i++) {
      const y = .035 + .93 * (i + r.next()) / 132, a = r.range(0, TAU), rad = inner(y, a), big = r.next() ** 2, n = 5 + Math.floor(r.next() * 6), c0 = hue(y, r.next()); let top = 0;
      for (let k = 0; k < n; k++) { const h = Math.min((k ? r.range(.25, .7) : 1) * lerp(16, 46, big), rad - 42), a1 = a + r.gauss() * .16, y1 = y + r.gauss() * .0045, c = mixc(c0, hue(y, r.next()), .4); grow(y1, a1, inner(y1, a1) + 3, h, h * r.range(.10, .19), along(y1, a1, r.gauss() * .5, r.gauss() * .45), c, r.range(.7, 1.25)); top = Math.max(top, h); }
      glow.push([spot(y, a, rad - top * .5), c0, top * top * 1.5, y]);
    } yield;
    for (let i = 0; i < 15; i++) { // great beams, wall to wall, never nearer the line than the train needs
      const y = .10 + .80 * (i + r.next()) / 15, a = r.range(0, TAU), b = a + r.sign() * r.range(1.15, 1.75), y2 = y + r.range(-.018, .018), p = spot(y, a, inner(y, a) + 12), q = spot(y2, b, inner(y2, b) + 12), c = hue(y, r.next()), w = r.range(3.2, 6.4), d = q.clone().sub(p); G.push([p, w, standing(d), c, .8, d.length() / w, y * 34 + a]); glow.push([p.clone().add(q).multiplyScalar(.5), c, 1500, y]);
    }
    for (const [y, dir] of [[.004, -1], [.996, 1]]) for (let i = 0; i < 40; i++) { const a = i / 40 * TAU + r.gauss() * .08, h = r.range(16, 62), y1 = y + dir * r.range(-.012, .0), c = hue(y, r.next()); grow(y1, a, inner(y1, a) + r.range(-4, 14), h, h * r.range(.10, .17), along(y1, a, dir * r.range(.5, 1.5), r.gauss() * .3, true), c, 1.35); if (i % 4 === 0) glow.push([spot(y, a, 110), c, 5200, y]); }
    const set = copies(gem, G.length); G.forEach(([p, w, q, c, k, tall, ph], i) => set.put(i, p, w, q, c, k, ph, 0, tall)); this.near.add(mesh(set, this.meet.keep('gemMat', () => propMaterial(R.env, { inst: true, noShadow: true, noHaze: true, user: GEM, show: this.meet.keep('gemShow', () => ({ value: 1 })), rim: 0, kind: 'gem' })))); yield;
    // the rock itself is one skin: through the middle, over the lip at the far end, back along the outside, and in again
    const rows = N0 + N1, w = A + 1, P = new Float64Array(rows * w * 3), C = new Float32Array(rows * w * 4), o = V(), q = V();
    for (let i = 0; i < rows; i++) {
      const inside = i < N0, y = inside ? i / (N0 - 1) : 1 - (i - N0 + .7) / (N1 - .3) * 1; // the last ring lies on the first
      for (let j = 0; j <= A; j++) {
        const a = (j % A) / A * TAU, last = i === rows - 1, rad = inside || last ? inner(last ? 0 : y, a) : Math.max(outer(y, a), inner(y, a) + 46), k = (i * w + j) * 3; spot(last ? 0 : y, a, rad, o); P[k] = o.x; P[k + 1] = o.y; P[k + 2] = o.z;
        let cr = 0, cg = 0, cb = 0; if (inside || y < .06 || y > .94) for (const [p, c, e, y2] of glow) { if (Math.abs(y2 - y) > .10) continue; const d2 = q.copy(p).sub(o).lengthSq(), z = e / (d2 + 260) * (inside ? .055 : .035); cr += c[0] * z; cg += c[1] * z; cb += c[2] * z; }
        const m = Math.max(cr, cg, cb, 1e-6), t = m / (1 + m) / m, n = (i * w + j) * 4; C[n] = cr * t; C[n + 1] = cg * t; C[n + 2] = cb * t; C[n + 3] = inside ? 1 : clamp(.55 + (rad / 620) * .5);
      }
      if (i % 6 === 5) yield;
    }
    const Y = new Float32Array(N0 * w), Z = new Float32Array(N0 * w), blur = function* (from, to, n, step) { for (let i = 0; i < N0; i++) { if (i % 24 === 23) yield; for (let j = 0; j < w; j++) { let s = 0, m = 0; for (let k = -n; k <= n; k++) { const i1 = step ? i + k : i, j1 = step ? j : ((j + k) % A + A) % A; if (i1 < 0 || i1 >= N0) continue; const g = Math.exp(-3 * (k / n) ** 2); s += from[i1 * w + j1] * g; m += g; } to[i * w + j] = s / m; } } };
    for (let q = 0; q < N0 * w; q++) Y[q] = lumc([C[q * 4], C[q * 4 + 1], C[q * 4 + 2]]); yield* blur(Y, Z, 16, 1); yield* blur(Z, Y, 7, 0); yield;
    const rock = skin(rows, A, P, (i, j) => { const n = (i * w + j) * 4; return [C[n], C[n + 1], C[n + 2], C[n + 3]]; }, (i, j) => i < N0 ? [.9, Y[i * w + j], 0, 0] : [.1, 0, 0, 0], true); yield;
    this.near.add(mesh(rock, this.meet.keep('rockMat', () => propMaterial(R.env, { noShadow: true, noHaze: true, user: ROCK, uniforms: { uVein: vein }, show: this.meet.keep('gemShow'), grain: 0, rim: .25, kind: 'geode' })))); this.own = [set, rock]; this.hue = hue; this.f = f;
  }
  update(t, dt, C) {
    const R = this.R, S = R.S; this.meet.keep('gemShow').value = this.show.value; this.near.position.copy(this.O).sub(C); this.near.updateMatrix(); const y = (S - 10 - this.s0) / (this.s1 - this.s0); this.y = y;
    const L = this.s1 - this.s0; this.in_ = sstep(-40 / L, 120 / L, y) * (1 - sstep(1 - 60 / L, 1 + 90 / L, y)); this.heed = sstep(-1.2, -.2, t) * (1 - sstep(1.02, 1.12, y)); const f = R.route.at(S + 90, this.f), a = R.time * 1.3; this.look.copy(f.p).addScaledVector(f.u, 26 + 14 * Math.sin(a * 1.7)).addScaledVector(f.b, 34 * Math.sin(a)).sub(C);
    this.expo = 1 + .10 * this.in_ + .55 * Math.exp(-(((y - 1.015) / .05) ** 2));
  }
  light(sp) { const k = this.in_ || 0; if (!k) return; const c = this.hue(clamp(this.y), .5), d = this.hue(clamp(this.y + .08), .9); sp.key.multiplyScalar(lerp(1, .10, k)); sp.sky.lerp(V(...d).multiplyScalar(.95).addScalar(.06), k); sp.gnd.lerp(V(...c).multiplyScalar(.75).addScalar(.03), k); }
}
