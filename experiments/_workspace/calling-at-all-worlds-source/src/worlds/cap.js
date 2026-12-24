import { Mesher } from '../lib/mesher.js';
import { fbm3, ridged3, billow3, noise3, sstep, lerp, clamp, Rng, TAU, PI, hexLin, mixc } from '../lib/math.js';
import { tuft, boulder } from './kit.js';
import { GRASS, BOB } from './anim.js';

// Nightcap: midnight under giant mushrooms. Everything that lives here makes its own light.
const TEAL = [0.16, 1, 0.80], PINK = [1, 0.24, 0.66], AMBER = [1, 0.56, 0.18], VIOLET = [0.50, 0.34, 1], LIME = [0.50, 1, 0.30];
const HUES = [TEAL, TEAL, PINK, VIOLET, AMBER, LIME, TEAL, PINK];

// kind: 0 broad dome, 1 tall bell, 2 flat parasol, 3 open funnel
function shroom(r, H, R, kind, d, o = {}) {
  const m = new Mesher(), seg = d > 1 ? 44 : 16, bx = r.range(-0.12, 0.12) * H, bz = r.range(-0.1, 0.1) * H, rs = R * (o.stem ?? 0.17);
  const at = t => [bx * t * t, -1.2 + (H + 1.2) * t, bz * t * t], P = []; for (let k = 0; k <= (d > 1 ? 9 : 4); k++) P.push(at(k / (d > 1 ? 9 : 4)));
  m.mat(0.75, 0, 0.0); m.tube(P, t => rs * (0.72 + 0.75 * Math.pow(1 - t, 3) + 0.25 * t * t * t), d > 1 ? 14 : 7, { cap: false, color: (t, a) => { const k = 0.20 + 0.10 * Math.cos(a * 9) * (d > 1 ? 1 : 0) + 0.10 * t; return [k * 1.0, k * 0.95, k * 1.15, 0.65 + 0.35 * t, [0.75, 0, 0.10 + 0.24 * t * t * t, 0]]; } });
  const T = at(1); m.push(T[0], T[1], T[2], { rz: -bx / H * 1.1, rx: bz / H * 1.1 });
  if (d > 1 && kind !== 3) { m.mat(0.7, 0, 0.12); m.push(0, -H * 0.17, 0).lathe([[rs * 0.9, 0.5], [rs * 1.5, 0.25], [rs * 2.1, -0.4], [rs * 2.0, -0.55], [rs * 1.3, 0.05], [rs * 0.85, 0.3]], 22, { color: () => [0.55, 0.55, 0.62, 1, [0.7, 0, 0.22, 0]], wave: a => 1 + 0.05 * Math.sin(a * 7) }).pop(); }
  const top = [], n = d > 1 ? 13 : 6, prof = q => kind === 0 ? Math.pow(Math.cos(q * PI / 2), 0.75) * R * 0.52 : kind === 1 ? (1 - Math.pow(q, 1.6)) * R * 1.45 : kind === 2 ? (1 - q * q) * R * 0.20 + Math.exp(-q * q * 26) * R * 0.12 : Math.pow(q, 2.1) * R * 0.62;
  const rim = kind === 0 ? -0.10 * R : kind === 1 ? -0.16 * R : kind === 3 ? 0.55 * R : -0.02 * R, wave = a => 1 + 0.028 * Math.sin(a * 5 + bx) + 0.02 * Math.sin(a * 9 + 1);
  const under = []; const u = d > 1 ? 6 : 3; for (let k = 0; k <= u; k++) { const q = k / u; under.push([lerp(rs * 0.75, R * 0.985, q), kind === 3 ? prof(q) - 0.09 * R : lerp(0.02 * R, rim, q * q) + (kind === 1 ? 0.35 * R * (1 - q) : 0)]); }
  const gl = o.glow ?? 0.40; // gills
  m.lathe(under, seg, { crease: 9, wave: (a, t) => t > 0.9 ? wave(a) : 1, color: (k, a) => { const s = d > 1 ? 0.62 + 0.38 * Math.cos(a * 22) : 0.72, f = 0.55 + 0.45 * Math.sin(PI * clamp(k)); return [s, s, s, 0.8, [0.8, 0, gl * f, 0]]; } });
  for (let k = n; k >= 0; k--) { const q = k / n; top.push([q * R, prof(q) + (k === n && kind !== 3 ? rim * 0.5 : 0)]); } top.unshift([R * 0.985, rim]);
  m.lathe(top, seg, { crease: 9, wave: (a, t) => t < 0.35 ? lerp(wave(a), 1, t * 2.8) : 1, color: (k, a, y) => { const e = Math.pow(clamp(1 - k * 1.6), 3), c = kind === 3 ? 0.42 : 0.15; return [c + e * 0.3, c * 0.8 + e * 0.3, c * 1.1 + e * 0.3, 1, [0.32, 0, (kind === 3 ? 0.30 : 0.07) + e * 0.36, 0]]; } });
  if (kind !== 3) { const N = d > 1 ? (o.spots ?? 20) : 7; for (let k = 0; k < N; k++) { const q = Math.sqrt((k + 0.6) / N) * 0.9, a = k * 2.4 + bx, e = 0.02, y = prof(q), sl = (prof(Math.min(1, q + e)) - prof(q - e)) / (2 * e * R), s = R * r.range(0.045, 0.10) * (1.1 - q * 0.4), nn = Math.hypot(1, sl); m.tint([0.95, 0.98, 1]).mat(0.5, 0, 0.42); m.push(Math.cos(a) * q * R, y, Math.sin(a) * q * R, { ry: -a }).push(0, 0, 0, { rz: Math.atan(sl) }).ball(s, d > 1 ? 9 : 5, d > 1 ? 4 : 2, { sy: 0.34, from: 0.45, to: 1 }).pop().pop(); } }
  if (d > 1) for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + 0.1, l = r.range(0.02, 0.10) * R; m.tint([0.9, 1, 1]).mat(0.3, 0, 0.62).push(Math.cos(a) * R * 0.97 * wave(a), rim - l, Math.sin(a) * R * 0.97 * wave(a)).ball(0.02 * R + 0.05, 6, 4, { sy: 1.5 }).pop(); }
  m.pop(); return m.build();
}
function cluster(r, d) { // knee-high company by the rails
  const m = new Mesher(); for (let k = 0; k < 7; k++) { const a = r.range(0, TAU), q = k ? r.range(0.3, 1.5) : 0, h = k ? r.range(0.5, 1.7) : 2.3, R = h * r.range(0.34, 0.5), x = Math.cos(a) * q, z = Math.sin(a) * q; m.tint([0.5, 0.5, 0.62]).mat(0.7, 0, 0.2).tube([[x, -0.2, z], [x + r.range(-0.1, 0.1), h * 0.6, z], [x + r.range(-0.15, 0.15), h, z]], t => 0.07 + 0.05 * (1 - t), 6, { cap: false }); m.push(x, h - 0.02, z).tint([0.85, 0.9, 0.95]).mat(0.5, 0, 0.42).lathe([[R, -0.12 * R], [R * 0.98, 0.1 * R], [R * 0.72, 0.52 * R], [R * 0.3, 0.74 * R], [0, 0.8 * R]], d > 1 ? 14 : 7, { crease: 9 }).tint([1, 1, 1]).mat(0.6, 0, 0.6).lathe([[0, 0], [R, -0.12 * R]], d > 1 ? 14 : 7).pop(); } return m.build();
}
function lampstalk(r) { // a bluebell that leans out over the line
  const m = new Mesher(), p = []; for (let k = 0; k <= 14; k++) { const t = k / 14, a = t * 2.5; p.push([0, 9.4 * Math.sin(Math.min(a, PI / 2) * 1) - Math.max(0, a - PI / 2) * 2.3, 0.3 + (1 - Math.cos(a)) * 2.35]); }
  m.tint('#29506a').mat(0.6, 0, 0.06).tube(p, t => 0.26 - 0.17 * t, 8, { cap: false }); for (const [t, s] of [[14, 1], [11, 0.72], [8, 0.5]]) { const q = p[t]; m.push(q[0], q[1] - 0.2, q[2]); m.tint('#3b6f7c').mat(0.6).cyl(0.16 * s, 0.3 * s, 0.3, 8); m.tint([0.9, 0.95, 1]).mat(0.4, 0, 0.55); m.lathe([[0.95 * s, -1.75 * s], [0.78 * s, -1.35 * s], [0.66 * s, -0.7 * s], [0.42 * s, -0.2 * s], [0, 0]], 12, { wave: (a, k) => 1 + 0.14 * (1 - k) * Math.cos(a * 6), crease: 9 }).tint([1, 1, 1]).mat(0.4, 0, 0.95).lathe([[0, -0.4 * s], [0.6 * s, -0.8 * s], [0.93 * s, -1.75 * s]], 12, { wave: (a, k) => 1 + 0.14 * k * Math.cos(a * 6) }); m.push(0, -1.5 * s, 0).ball(0.22 * s, 8, 6).pop(); m.pop(); }
  for (const [a, l] of [[0.6, 4], [2.4, 3.2], [4.4, 3.6]]) { const c = Math.cos(a), z = Math.sin(a); m.tint('#1f4a52').mat(0.7, 0, 0.05).surf(3, 7, (u, v) => { const w = (u - 0.5) * 0.9 * Math.sin(PI * clamp(v * 0.93 + 0.07)), h = l * 0.8 * Math.sin(v * 1.9), o = l * 0.62 * v; return [c * o - z * w, h, z * o + c * w]; }, { double: true }); } return m.build();
}
function frond(r) { // curled fern with a bright eye
  const m = new Mesher(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + r.range(-0.3, 0.3), h = r.range(2.2, 4), p = []; for (let j = 0; j <= 16; j++) { const t = j / 16, w = t < 0.55 ? 0 : (t - 0.55) / 0.45, th = w * 7.5, rr = 0.55 * (1 - w * 0.86); p.push(t < 0.55 ? [t * 1.4, h * t / 0.55, 0] : [0.77 + 0.55 - Math.cos(th) * rr, h + Math.sin(th) * rr, 0]); } const c = Math.cos(a), s = Math.sin(a); m.tube(p.map(q => [q[0] * c, q[1], q[0] * s]), t => 0.12 - 0.07 * t, 5, { cap: false, color: t => [0.12 + 0.6 * t * t * t, 0.32 + 0.6 * t * t * t, 0.36 + 0.55 * t * t * t, 1, [0.6, 0, 0.05 + 0.6 * t * t * t * t, 0.12 * t]] }); } return m.build();
}
function house() { // someone lives here
  const r = new Rng(41), m = new Mesher(); m.tint('#b7a7c9').mat(0.8).lathe([[2.9, -0.6], [2.7, 0.4], [2.15, 2.2], [1.95, 4.2], [2.1, 5.4]], 20, { crease: 9 }); m.push(0, 5.2, 0);
  m.lathe([[1.9, 0.1], [4.6, -0.6], [5.1, -0.35]], 32, { crease: 9, color: (k, a) => { const s = 0.7 + 0.3 * Math.cos(a * 32); return [s, 0.8 * s, 0.55 * s, 0.85, [0.8, 0, 0.30, 0]]; } }); m.tint('#a8285f').mat(0.4, 0, 0.12).lathe([[5.1, -0.35], [5.0, 0.3], [4.1, 1.9], [2.6, 3.1], [1.0, 3.8], [0, 4]], 32, { crease: 9 }); for (let k = 0; k < 15; k++) { const q = Math.sqrt((k + 0.7) / 15) * 0.85, a = k * 2.4, y = 4 * Math.pow(Math.cos(q * PI / 2), 0.8), s = 0.42 * (1.1 - q * 0.3); m.tint('#ffe0c4').mat(0.6, 0, 0.36).push(Math.cos(a) * q * 5.1, y - 0.05, Math.sin(a) * q * 5.1).ball(s, 9, 5, { sy: 0.5 }).pop(); }
  m.tint('#54465f').mat(0.8).push(1.9, 2.4, 1.1, { rz: -0.08 }).cyl(0.32, 0.28, 2.6, 8).push(0, 2.6, 0).cyl(0.46, 0.2, 0.3, 8).pop().pop(); m.pop();
  const win = (a, y, s) => m.push(Math.cos(a) * (2.62 - y * 0.12), y, Math.sin(a) * (2.62 - y * 0.12), { ry: PI / 2 - a }).tint('#4b3350').mat(0.8).push(0, 0, 0, { rx: PI / 2 }).cyl(0.52 * s, 0.52 * s, 0.14, 14).pop().tint('#ffc25a').mat(0.2, 0, 0.62).push(0, 0, 0.1, { rx: PI / 2 }).cyl(0.4 * s, 0.4 * s, 0.1, 14).pop().tint('#4b3350').mat(0.8).box(0.07, 0.86 * s, 0.24, { mid: true }).box(0.86 * s, 0.07, 0.24, { mid: true }).pop(); for (const a of [0.4, 1.9, 3.5, 5.1]) win(a, 2.1, 1); for (const a of [1.1, 2.8, 4.4, 5.9]) win(a, 3.8, 0.7);
  m.push(2.42, 0, -0.2, { ry: PI / 2 }).tint('#3a5a86').mat(0.6).slab([[-0.6, 0], [0.6, 0], [0.6, 1.5], [0.42, 1.95], [0, 2.12], [-0.42, 1.95], [-0.6, 1.5]], 0.5).tint('#ffd27a').mat(0.3, 0.2, 0.7).push(0.9, 1.9, 0.35).ball(0.16, 8, 6).pop().pop(); return m.build();
}
function jelly(r) { // drifting lantern
  const m = new Mesher(); m.lathe([[2.0, -0.2], [2.15, 0.2], [1.9, 1.1], [1.2, 1.8], [0.4, 2.1], [0, 2.15]], 20, { crease: 9, wave: (a, k) => 1 + 0.05 * (1 - k) * Math.cos(a * 8), color: (k, a) => [0.4 + 0.3 * Math.pow(Math.cos(a * 4), 2), 0.5, 0.75, 1, [0.25, 0, 0.30 + 0.12 * (1 - k), 0]] }); m.tint([0.9, 1, 1]).mat(0.4, 0, 0.6).lathe([[0, 0.5], [0.7, 0.3], [2.0, -0.2]], 20, { crease: 9 }); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, R = k % 2 ? 1.6 : 0.8, p = []; for (let j = 0; j <= 7; j++) p.push([Math.cos(a + j * 0.1) * R * (1 - j * 0.05), -j * r.range(0.6, 0.85), Math.sin(a + j * 0.1) * R + 0.25 * Math.sin(j + k)]); m.tube(p, t => 0.09 * (1 - t * 0.7), 4, { cap: false, color: t => [0.75, 0.85, 1, 1, [0.5, 0, 0.42 * (1 - t * 0.7), 0.1 + t * 0.7]] }); } return m.build();
}
function stalkPier() { const m = new Mesher(); m.lathe([[1.5, -9], [1.15, -6], [1.0, -2.6], [1.3, -1.6]], 14, { crease: 9, color: k => [0.30, 0.30, 0.42, 1, [0.8, 0, 0.08 + 0.2 * k, 0]] }); m.lathe([[1.1, -1.7], [4.4, -1.15], [4.7, -0.9]], 26, { crease: 9, color: (k, a) => { const s = 0.7 + 0.3 * Math.cos(a * 26); return [0.2 * s, s, 0.85 * s, 0.8, [0.8, 0, 0.42, 0]]; } }); m.tint('#4a3a6b').mat(0.6, 0, 0.05).lathe([[4.7, -0.9], [4.5, -0.7], [3.6, -0.62], [0, -0.6]], 26, { crease: 9 }); return m.build(); }
function stalkLeg() { const m = new Mesher(); m.lathe([[1.7, 0], [1.5, 10]], 12, { color: () => [0.28, 0.28, 0.40, 1, [0.8, 0, 0.07, 0]] }); return m.build(); }

const PULSE = `void user(inout Surf s){ s.emi*=.78+.34*sin(uTime*.9+vI.x*2.+vO.y*.12); s.emi+=s.alb*0.; }`;

export default {
  id: 'cap', name: 'Nightcap', biome: 'Glowing mushrooms', line: 'Midnight under the glowing caps', R: 2900,
  sky: { zen: '#050a22', mid: '#0b1c4e', hor: '#1d5f78', glow: [0.05, 0.12, 0.20], glowPow: 5, far: [0, 0.004, 0.012], dens: 0.42, H: 90, fog: 1 / 620, horW: 5.5, night: 0.7, fogMax: 0.95, edge: 3.4 },
  light: { key: { az: -62, el: 38, col: '#a9c4ff', i: 0.62 }, sky: '#2c4ba8', skyI: 0.52, gnd: '#0d5b62', gndI: 0.40 },
  sun: { col: [0, 0, 0], size: 0.99999 }, moons: [{ az: 24, el: 24, size: 0.105, col: '#cfe0ff', i: 0.95 }, { az: 44, el: 38, size: 0.036, col: '#ffb7a8', i: 1.1 }],
  grade: { exposure: 1.18, sat: 1.16, con: 1.06, lift: [0.0, 0.004, 0.022], gain: [1, 1, 1.03] }, rays: 0, dark: 0.95, dust: [0.35, 0.5, 0.6],
  motes: [{ n: 520, box: [130, 60, 130], size: [0.035, 0.13], c0: [0.15, 2.4, 1.9], c1: [2.4, 0.7, 1.9], vel: [0.5, 0.5, 0.2], swirl: 2.2, al: 0.9 }],
  water: -3, waterLook: { shallow: [0.02, 0.20, 0.24], deep: [0.004, 0.022, 0.07], farA: [0.02, 0.26, 0.30], farB: [0.006, 0.035, 0.10], farGlow: [0.012, 0.17, 0.26], clarity: 0.24, ripple: 0.09, foam: 0, glow: 0.8, glowCol: [0.02, 0.50, 0.52], mirror: 0.95, base: 0.62, bend: 0.018 },
  mirrorAt: (s, P) => Math.abs(s - P.site.lake) < 300,
  wiggle: 40, smooth: 60, lift: 1.4, minTrack: 2.5, bridgeAt: 4.4, ballast: '#3a3752', ballastB: '#25233a', sleeper: '#4b3a55', ramp: ['#cfc6e6', '#58e0cf'],
  site(P, r) { return { lake: P.ride * r.range(0.44, 0.52), town: P.ride * r.range(0.68, 0.76), side: r.sign() }; },
  height(s, t, x, y, z, P) {
    const d = Math.abs(t - P.latRaw(s)), v = sstep(16, 240, d), at = Math.abs(t);
    let h = 7 + fbm3(x / 170, y / 170, z / 170, 3) * (6 + 28 * v) + billow3(x / 74, y / 74, z / 74, P.coarse ? 1 : 3) * 9 * v;
    const m = sstep(320, 900, at); if (m > 0) h += m * (Math.pow(ridged3(x / 560, y / 560, z / 560, P.coarse ? 2 : 4), 1.3) * 230 - 14);
    const far = sstep(600, 1400, at) + sstep(P.ride + 800, P.ride + 1700, s) + sstep(-800, -1700, s); if (far > 0) h -= clamp(far) * Math.max(0, fbm3(x / 1500 + 3, y / 1500, z / 1500, 3) + 0.08) * 380;
    const L = P.site, q = Math.hypot(s - L.lake, (t - L.side * 34) * 0.72) + 26 * noise3(s / 60, t / 60, P.k); if (q < 210) h = lerp(-8.5, h, sstep(88, 190, q)); return Math.max(h, -22);
  },
  mask(s, t, h, P, m) { const x = Math.sin(s / P.R) * P.R + P.off[0], y = Math.cos(s / P.R) * P.R + P.off[1], z = t + P.off[2]; m[0] = sstep(-0.05, 0.42, fbm3(x / 62, y / 62, z / 62, 2)); m[1] = sstep(0.0, 0.32, fbm3(x / 240 + 20, y / 240, z / 240, 2)); m[2] = sstep(7, -2, h); m[3] = sstep(90, 170, h); },
  ground: `
  void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
    vec4 a=nz(p*.02),b=nz(p*.11),c=nz(p*.37); vec3 moss=mix(vec3(.010,.034,.050),vec3(.030,.115,.085),a.x*.9+b.y*.5-.25); moss=mix(moss,vec3(.075,.030,.125),smoothstep(.48,.72,a.w+b.x*.2)*.85);
    vec3 rock=mix(vec3(.04,.036,.075),vec3(.10,.09,.15),b.x); vec3 alb=mix(moss,rock,smoothstep(.18,.38,slope+(b.x-.5)*.16)); alb*=.65+.7*c.x;
    float w1=abs(nz(p*.0165+a.xyz*.10).x-.5), w2=abs(nz(p*.041+3.1).y-.5), fw=clamp(dist*.00006,0.,.03); float web=smoothstep(.016+fw,.0,w1)+.55*smoothstep(.013+fw,.0,w2); float nearby=1.-smoothstep(500.,1100.,dist); web*=nearby;
    float pulse=.25+.95*pow(.5+.5*sin(st.z*.055-uTime*1.5+a.y*5.),4.); vec3 hue=mix(vec3(.03,.95,.75),vec3(.65,.22,1.),smoothstep(.42,.62,a.z));
    g.emi=hue*web*pulse*(.25+.75*m.x)*.85*(1.-m.w)*smoothstep(3.6,6.,st.z); g.emi+=hue*vec3(.10,.10,.12)*pow(m.x,2.)*(.4+b.x)*(.7+.3*sin(uTime*.7+a.x*20.)); g.emi+=vec3(.02,.5,.5)*smoothstep(1.4,-.4,abs(st.w+2.6))*.35;
        { float w=(1.-nearby)*(1.-m.z)*(1.-m.w*.8); vec4 q=nz(p*.0021), q2=nz(p*.0037+.4), l=nz(p*.00058+.2); float d1=smoothstep(.34,.10,q.z), d2=smoothstep(.36,.08,q2.z); vec3 h1=l.x>.56?vec3(1.,.20,.62):(l.y>.55?vec3(.48,.30,1.):vec3(.10,.95,.75)); vec3 h2=l.y>.5?vec3(1.,.52,.15):vec3(.12,.85,1.); float cl=smoothstep(.36,.62,l.x*.5+nz(p*.0012).y*.55); g.emi+=w*(h1*d1*(.35+.65*cl)+h2*d2*.45*cl)*1.5; g.emi+=w*mix(vec3(.01,.06,.08),vec3(.05,.02,.10),l.y)*.9; }
    alb=mix(alb,vec3(.02,.05,.07),m.z*.6); g.alb=alb; g.rough=mix(.8,.45,m.z); g.nrm=(b.xyw-.5)*.5+(c.yxw-.5)*.35; }`,
  *models() {
    const D = (H, R, k, seed, o) => ({ geo: shroom(new Rng(seed), H, R, k, 2, o), far: shroom(new Rng(seed), H, R, k, 1, o), kind: 'shroom', user: PULSE, grain: .35, grainScale: .12, rim: .6, lodAt: H > 25 ? 520 : 300, shadowAt: 260 });
    yield { giant: D(34, 17, 0, 3) }; yield { giantB: D(40, 13, 1, 9, { spots: 26 }) }; yield { parasol: D(30, 19, 2, 5, { stem: 0.10 }) }; yield { funnel: D(17, 9, 3, 8, { stem: 0.2 }) }; yield { mid: D(11, 5.2, 0, 13) }; yield { midB: D(12, 3.9, 1, 17) };
    yield { small: { geo: cluster(new Rng(3), 2), far: cluster(new Rng(3), 1), kind: 'shroom', user: PULSE, lodAt: 150, shadowAt: 90 } }; yield { smallB: { geo: cluster(new Rng(8), 2), far: cluster(new Rng(8), 1), kind: 'shroom', user: PULSE, lodAt: 150, shadowAt: 90 } };
    yield { lamp: { geo: lampstalk(new Rng(2)), kind: 'shroom', user: PULSE, shadowAt: 120 } }; yield { frond: { geo: frond(new Rng(6)), kind: 'frond', sway: 1, shadowAt: 80 } }; yield { house: { geo: house(), kind: 'std', shadowAt: 200 } }; yield { jelly: { geo: jelly(new Rng(4)), kind: 'jelly', anim: BOB, user: PULSE, shadow: false, rim: 1.2, sway: 3 } };
    yield { tuft: { geo: tuft(new Rng(4), '#0c3a44', '#39d6c0', 0), kind: 'grass', user: GRASS + '', double: true, rim: 0, grain: .1, shadow: false, range: 130 } }; yield { glowt: { geo: glowTuft(new Rng(5)), kind: 'gt', double: true, rim: 0, shadow: false, range: 150 } }; yield { rock: { geo: boulder(new Rng(2), '#3b3757') } }; yield { stalk: { geo: stalkPier(), kind: 'shroom', user: PULSE } }; yield { leg: { geo: stalkLeg(), kind: 'shroom', user: PULSE } };
  },
  *scatter(A) {
    const { rng, planet: P, s0, s1 } = A, den = P.q.density, mk = [0, 0, 0, 0], L = P.site, hue = () => { const c = rng.pick(HUES), k = rng.range(0.85, 1.15); return [c[0] * k, c[1] * k, c[2] * k]; };
    const wet = (s, t) => A.h(s, t) < -1.6;
    // giants that arch over the line
    for (let s = Math.ceil(s0 / 47) * 47; s < s1; s += 47) { const sd = Math.round(s / 47) % 2 ? 1 : -1, t = A.L(s) + sd * rng.range(17, 25); if (P.span(s) > 0.3 || Math.abs(s - L.lake) < 110 || s < 60 || s > P.ride - 130) continue; if (rng.chance(0.75)) { const ty = rng.pick(['giant', 'giantB', 'parasol', 'giant']); A.put(ty, s, t, { scale: rng.range(0.95, 1.35), yaw: rng.range(0, TAU), tint: hue(), glow: rng.range(0.8, 1.2) }); } }
    for (let i = 0; i < 32 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (44 + 430 * a * Math.sqrt(a)); if (noise3(s / 130, t / 130, P.k + 4) > 0.22) continue; if (wet(s, t)) continue; const h = A.h(s, t); if (h > 130) continue; const big = Math.abs(t - A.L(s)) > 110; A.put(rng.pick(['giant', 'giantB', 'parasol', 'funnel', 'giant', 'parasol']), s, t, { scale: big ? rng.range(1.2, 2.9) : rng.range(0.7, 1.4), sy: rng.range(0.85, 1.15), yaw: rng.range(0, TAU), tint: hue(), glow: rng.range(0.7, 1.15), lean: 0.2 }); if (i % 8 === 7) yield; }
    for (let i = 0; i < 90 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), q = 9 + 190 * a * a, t = A.L(s) + rng.sign() * q; if (wet(s, t) || P.span(s) > 0.5) continue; const big = q > 30; A.put(rng.pick(big ? ['mid', 'midB', 'funnel', 'mid'] : ['mid', 'midB']), s, t, { scale: big ? rng.range(0.55, 1.15) : rng.range(0.28, 0.5), yaw: rng.range(0, TAU), tint: hue(), lean: 0.4 }); if (i % 20 === 19) yield; }
    for (let i = 0; i < 300 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (4.8 + 95 * a * a); if (wet(s, t) || (P.span(s) > 0.4 && Math.abs(t - A.L(s)) < 8)) continue; const h = A.h(s, t); P.world.mask(s, t, h, P, mk); if (rng.next() > 0.12 + mk[0]) continue; A.put(rng.pick(['small', 'smallB', 'frond', 'small']), s, t, { scale: rng.range(0.6, 1.5), yaw: rng.range(0, TAU), tint: mk[0] > 0.5 ? TEAL : hue(), lean: 0.6 }); if (i % 50 === 49) yield; }
    for (let s = Math.ceil(s0 / 31) * 31; s < s1; s += 31) if (s > 90 && s < P.ride - 60 && P.span(s) < 0.3) { const sd = Math.round(s / 31) % 2 ? 1 : -1; A.onLine('lamp', s, sd * 6.0, Math.min(-0.6, A.h(s, A.L(s) + sd * 6) - A.H(s)), { yaw: sd > 0 ? PI : 0, scale: rng.range(0.85, 1.05), tint: sd > 0 ? [0.55, 0.75, 1] : [1, 0.55, 0.85] }); }
    if (L.town > s0 - 80 && L.town < s1 + 80) for (let i = 0; i < 15; i++) { const r2 = new Rng(P.seed + i * 53), s = L.town + r2.range(-72, 72), t = P.Lat(s) + (i % 3 ? L.side : -L.side) * r2.range(15, 66); if (s < s0 || s >= s1) continue; A.put('house', s, t, { scale: r2.range(0.8, 1.35), yaw: r2.range(0, TAU), tint: r2.pick([[1, 1, 1], [0.7, 0.9, 1.1], [1.1, 0.85, 0.7]]) }); }
    for (let i = 0; i < 7; i++) A.put('jelly', rng.range(s0, s1), A.L(s0) + rng.sign() * rng.range(46, 170), { lift: rng.range(14, 56), scale: rng.range(0.7, 2), tint: rng.pick([[0.4, 0.9, 1], [1, 0.5, 0.9], [0.7, 0.6, 1]]), glow: 1 });
    for (let i = 0; i < 26; i++) { const s = rng.range(s0, s1), t = A.L(s) + rng.sign() * rng.range(7, 160); A.put('rock', s, t, { scale: rng.range(0.5, 2.4), yaw: rng.range(0, TAU), lean: 0.7 }); }
    yield; for (let s = Math.ceil(s0 / 15) * 15; s < s1; s += 15) if (P.span(s) > 0.3) { A.onLine('stalk', s, 0, -0.12, { tint: [1, 1, 1] }); const g = A.h(s, A.L(s)), drop = A.H(s) - 9 - g + 1; if (drop > 0) A.onLine('leg', s, 0, -9 - drop, { sy: (drop + 0.2) / 10 }); }
    const V = Math.round(2000 * den * P.q.grass); for (let i = 0; i < V; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (4.6 + 46 * a * a); if (P.span(s) > 0.4 && Math.abs(t - A.L(s)) < 7) continue; const h = A.h(s, t); if (h < -2.2) continue; const g = noise3(s * 0.05, t * 0.07, 9) > 0.18; A.put(g && rng.chance(0.7) ? 'glowt' : 'tuft', s, t, { scale: rng.range(0.7, 1.5), yaw: rng.range(0, TAU), far: 125, tint: g ? (noise3(s * 0.02, t * 0.02, 1) > 0 ? TEAL : PINK) : [1, 1, 1] }); if (i % 500 === 499) yield; }
  }
};
function glowTuft(r) { const m = new Mesher(); for (let k = 0; k < 7; k++) { const a = r.range(0, TAU), q = r.range(0.05, 0.6), x = Math.cos(a) * q, z = Math.sin(a) * q, h = r.range(0.5, 1.3), w = 0.03, d = [Math.sin(a), Math.cos(a)]; m.tint([0.08, 0.2, 0.22]).mat(0.8, 0, 0, 0.2); m.poly([[x - d[0] * w, 0, z - d[1] * w], [x + d[0] * w, 0, z + d[1] * w], [x + Math.cos(a) * 0.2, h, z + Math.sin(a) * 0.2]]); m.tint([0.9, 1, 1]).mat(0.5, 0, 0.75, 0.25).push(x + Math.cos(a) * 0.2, h, z + Math.sin(a) * 0.2).ball(0.075, 5, 3).pop(); } return m.build(); }
