import { Mesher } from '../lib/mesher.js';
import { fbm3, ridged3, noise3, sstep, lerp, clamp, Rng, TAU, PI, hexLin, mixc } from '../lib/math.js';
import { tuft, boulder, birds, trestle, trestleBent, trestleDeck } from './kit.js';
import { GRASS, FLAP, ROCK } from './anim.js';
import { ringMesh } from '../gfx/ring.js';

// Old Bones: a red desert under a ringed sky, where something enormous lay down long ago.
const ST = ['#e9c594', '#c4683a', '#8d3a22', '#d98c5f', '#b04a2a', '#efd3a8', '#7a2f1e', '#cf7848'].map(hexLin);
const strata = (y, k = 0) => { const q = (y * 0.32 + k + 40) % ST.length, i = Math.floor(q), f = sstep(0.62, 1, q - i); return mixc(ST[i], ST[(i + 1) % ST.length], f); };
const BONE = hexLin('#efe2c4'), BONED = hexLin('#b99e76');
const bone = (m, from) => m.repaint(from, (x, y, z, c, nx, ny, nz, a) => { const n = noise3(x * 0.5, y * 0.5, z * 0.5) * 0.5 + 0.5; return [...mixc(BONED, BONE, clamp(0.25 + n * 0.5 + ny * 0.25)), a * clamp(0.6 + 0.4 * n + 0.15 * ny)]; });

function arch() {
  const m = new Mesher(), W = 26, H = 34, p = []; for (let k = 0; k <= 26; k++) { const a = lerp(-0.12, PI + 0.12, k / 26); p.push([2.5 * Math.sin(k * 0.5), Math.sin(a) * H - 3, Math.cos(a) * W]); }
  m.mat(0.95).tube(p, (t, a) => { const e = Math.abs(t - 0.5) * 2; return (4.0 + 6.5 * Math.pow(e, 2.2)) * (1 + 0.20 * noise3(t * 7, Math.cos(a) * 1.3, Math.sin(a) * 1.3) + 0.10 * noise3(t * 22, Math.cos(a) * 3, Math.sin(a) * 3)) * (1 + 0.05 * Math.sin(p[Math.round(t * 26)][1] * 2.2)); }, 18, { cap: false, up: [1, 0, 0] });
  m.repaint(0, (x, y, z, c, nx, ny) => { const k = 0.78 + 0.22 * ny + 0.16 * noise3(x * 0.3, y * 0.3, z * 0.3), s = strata(y * 0.6 + noise3(x * 0.1, y * 0.1, z * 0.1) * 2); return [s[0] * k, s[1] * k, s[2] * k, clamp(0.72 + 0.25 * ny + y * 0.004)]; }); return m.build();
}
function hoodoo(r, d) {
  const m = new Mesher(), H = r.range(17, 26), p = [], n = d > 1 ? 26 : 10; for (let k = 0; k <= n; k++) { const t = k / n, y = t * H - 1; let w = lerp(3.4, 1.5, Math.pow(t, 0.7)) * (1 + 0.16 * Math.sin(y * 1.9 + k) + 0.14 * Math.sin(y * 0.8)); if (t > 0.80) w = 1.5 + 2.3 * Math.sin(clamp((t - 0.8) / 0.2) * PI * 0.92 + 0.1); p.push([Math.max(0, w), y]); } p.push([0, H - 0.8]);
  const sd = r.range(0, 40); m.mat(0.95).lathe(p, d > 1 ? 16 : 8, { crease: 1.4, wave: (a, t) => 1 + 0.13 * noise3(Math.cos(a) * 1.2 + sd, t * 6, Math.sin(a) * 1.2), color: (k, a, y) => { const c = strata(y * 0.7 + sd), q = 0.82 + 0.2 * noise3(Math.cos(a) * 2, y, Math.sin(a) * 2); return [c[0] * q, c[1] * q, c[2] * q, clamp(0.5 + y * 0.08)]; } }); return m.build();
}
function ribPair() { // spine overhead, ribs down to the sand on both sides
  const m = new Mesher(); m.mat(0.72); for (const s of [-1, 1]) { const p = []; for (let k = 0; k <= 22; k++) { const t = k / 22, a = lerp(PI * 0.5, -0.42, t); p.push([-3.2 * Math.sin(t * PI) + 4.8 * t * t, 11.5 + Math.sin(a) * (a > 0 ? 17.5 : 24), s * Math.cos(a) * 19 * (1 - 0.10 * t)]); } m.tube(p, (t, a) => (1.05 + 0.75 * Math.sin(PI * Math.min(1, t * 1.1 + 0.08))) * (1 - 0.35 * t * t) * (1 + 0.10 * Math.cos(a * 2)), 11, { cap: true, up: [1, 0, 0] }); }
  m.push(0, 29.6, 0).blob(2.6, 3, 0.14, 1.4, 3, { sx: 1.35, sy: 0.95, sz: 1.1 }).push(0, 1.6, 0, { rz: 0.5 }).cyl(1.05, 0.42, 4.6, 9).pop().pop(); for (const s of [-1, 1]) m.push(0, 29.4, s * 2.2, { rx: s * 1.15 }).cyl(0.95, 0.4, 3.4, 8).pop(); bone(m, 0); return m.build();
}
function vertebra() { const m = new Mesher(); m.mat(0.72).push(0, 0, 0).blob(2.3, 3, 0.14, 1.4, 5, { sx: 1.4 }).pop(); m.push(0, 1.4, 0, { rz: 0.5 }).cyl(0.9, 0.35, 3.6, 8).pop(); for (const s of [-1, 1]) m.push(0, 0, s * 1.6, { rx: s * 1.2 }).cyl(0.8, 0.3, 2.8, 7).pop(); bone(m, 0); return m.build(); }
const toothL = k => 1.5 + 0.7 * Math.sin(k * 2.1);
function skull() { // horned and beaked. Faces +x, jaw resting on the ground
  const m = new Mesher(); m.mat(0.7); const J = (u, v) => { const x = u * 25 - 6, w = (u < 0.35 ? lerp(6.6, 5.4, u / 0.35) : lerp(5.4, 1.7, Math.pow((u - 0.35) / 0.65, 0.8))) * Math.pow(Math.max(0.0001, Math.sin(PI * clamp(u * 0.93 + 0.07))), 0.35), h = (u < 0.3 ? lerp(8.2, 8.8, u / 0.3) : lerp(8.8, 2.6, Math.pow((u - 0.3) / 0.7, 0.75))), a = v * TAU; return [x, 5.4 + (Math.sin(a) > 0 ? Math.sin(a) * h * 0.62 : Math.sin(a) * h * 0.30) - 1.8 * u * u, -Math.cos(a) * w]; };
  m.surf(30, 26, (v, u) => J(clamp(u, 0.002, 0.998), v), { closeU: true }); m.push(-6, 5.6, 0).blob(5.6, 3, 0.12, 1.2, 2, { sx: 0.7, sy: 1.0, sz: 1.15 }).pop();
  for (const s of [-1, 1]) { m.push(3.4, 9.6, s * 4.4).blob(2.1, 2, 0.12, 1.4, 4, { sx: 1.4, sy: 0.7 }).pop(); m.tube([[1.8, 10.2, s * 3.6], [0.2, 14.2, s * 6.2], [0.6, 18.4, s * 8.4], [3.6, 22.2, s * 9.0], [7.4, 24.0, s * 8.2]], t => 1.75 * Math.pow(1 - t, 0.75) + 0.05, 12, { cap: false }); m.tube([[-6, 8, s * 5], [-10, 9.6, s * 8.6], [-15, 9.4, s * 10]], t => 1.4 * (1 - t) + 0.12, 9, { cap: false }); m.push(16.4, 6.6, s * 1.35).blob(0.9, 2, 0.1, 1.4, 4, { sx: 1.7, sy: 0.6 }).pop(); }
  m.push(18.9, 5.0, 0, { rz: -0.9 }).cyl(1.5, 0.1, 4, 10).pop(); for (const s of [-1, 1]) { const p = []; for (let k = 0; k <= 8; k++) { const t = k / 8; p.push([-4 + 22 * t, 1.1 + 0.5 * Math.sin(t * PI) + (t < 0.15 ? (0.15 - t) * 22 : 0), s * lerp(5.2, 1.0, Math.pow(t, 0.8))]); } m.tube(p, t => 1.05 * (1 - 0.5 * t), 8); }
  bone(m, 0); for (const s of [-1, 1]) { m.tint([0.05, 0.022, 0.015]).mat(1); m.push(4.6, 7.4, s * 4.45).blob(1.75, 2, 0.08, 1, 1, { sx: 1.25, sz: 0.62 }).pop(); m.push(15.4, 5.6, s * 1.9).blob(0.75, 1, 0.08, 1, 1, { sx: 1.8, sz: 0.6 }).pop(); m.push(-1.6, 6.4, s * 5.6).blob(1.2, 2, 0.08, 1, 1, { sx: 1.6, sz: 0.5 }).pop(); m.tint(BONE).mat(0.5); for (let k = 0; k < 9; k++) { const u = lerp(0.42, 0.90, k / 8); m.push(u * 25 - 6, 3.6 - 1.2 * u * u, s * lerp(4.0, 1.4, k / 8), { rx: PI }).cyl(0.42, 0.04, toothL(k), 6).pop(); } }
  return m.build();
}
function cactus(r) { const m = new Mesher(), H = r.range(6.5, 9); m.mat(0.8); const c = (t, a) => { const k = 0.62 + 0.38 * Math.cos(a * 9); return [lerp(0.07, 0.16, k), lerp(0.16, 0.30, k), lerp(0.05, 0.10, k), 0.75 + 0.25 * k]; }, rd = R => (t, a) => R * (1 + 0.08 * Math.cos(a * 9)) * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, t - 0.86) / 0.14, 2)), 0.5) + 0.01, pts = P => { const o = []; for (let k = 0; k <= 14; k++) { const t = k / 14 * (P.length - 1), i = Math.min(P.length - 2, Math.floor(t)), f = t - i; o.push([0, 1, 2].map(j => lerp(P[i][j], P[i + 1][j], f))); } return o; };
  m.tube(pts([[0, -0.4, 0], [0, H, 0]]), rd(0.72), 27, { cap: false, color: c }); for (let k = 0; k < r.int(1, 3); k++) { const a = r.range(0, TAU), y = r.range(2.2, 4.2), l = r.range(1.5, 2), h = r.range(1.8, 3.6), C = Math.cos(a), S = Math.sin(a); m.tube(pts([[C * 0.4, y, S * 0.4], [C * l * 0.75, y + 0.05, S * l * 0.75], [C * l, y + 0.75, S * l], [C * l, y + h, S * l]]), rd(0.46), 27, { cap: false, color: c }); } m.tint('#ff6fae').mat(0.6, 0, 0.1); for (let k = 0; k < 6; k++) { const a = k * TAU / 6; m.push(Math.cos(a) * 0.4, H - 0.12, Math.sin(a) * 0.4).ball(0.16, 6, 4).pop(); } return m.build(); }
function tumble() { const m = new Mesher(), r = new Rng(4); m.tint('#b08a52').mat(0.95); for (let k = 0; k < 13; k++) m.push(0, 0, 0, { rx: r.range(0, 6), ry: r.range(0, 6), rz: r.range(0, 6) }).torus(r.range(0.55, 0.95), 0.035, 14, 3).pop(); return m.build(); }
const ROLL = `void anim(inout vec3 p,inout vec3 n,float ph){ float L=110., x=mod(uTime*7.+ph*40.,L)-L*.5; float a=x/.9; mat2 r=mat2(cos(a),-sin(a),sin(a),cos(a)); p.xy=r*p.xy; n.xy=r*n.xy; float k=smoothstep(L*.5,L*.38,abs(x)); p*=k; p.y+=.9+abs(sin(uTime*1.7+ph*3.))*1.1; p.x+=x; }`;

export default {
  id: 'bones', name: 'Old Bones', biome: 'Desert', line: 'Red desert under a ringed sky', R: 3200,
  sky: { zen: '#1c4a92', mid: '#7fa9bf', hor: '#ffbe85', glow: [1.25, 0.52, 0.16], glowPow: 9, dens: 1.55, H: 80, fog: 1 / 2100, horW: 4.4, night: 0.03 },
  light: { key: { az: 52, el: 19, col: '#ffbd80', i: 3.7 }, sky: '#7c9fdc', skyI: 0.50, gnd: '#c0643a', gndI: 0.52 },
  sun: { col: [1, 0.78, 0.5], size: 0.9992 }, moons: [{ az: -22, el: 22, size: 0.028, col: '#ffe2c8', i: 0.7 }],
  grade: { exposure: 1.0, sat: 1.12, con: 1.07, lift: [0.012, 0.0, 0.012], gain: [1.03, 0.99, 0.96] }, rays: 0.16, dark: 0.12, dust: [0.86, 0.48, 0.28],
  wiggle: 42, smooth: 80, lift: 1.4, ballast: '#b06a45', ballastB: '#84462c', sleeper: '#5a3424', ramp: ['#efe2c4', '#e0913f'], bridgeAt: 5,
  motes: [{ n: 260, box: [120, 40, 120], size: [0.02, 0.07], c0: [0.9, 0.55, 0.3], c1: [1, 0.7, 0.45], vel: [7, 0.2, 3], swirl: 1.4, al: 0.35 }],
  site(P, r) { const f = r.chance(0.5); return { canyon: P.ride * (f ? 0.32 : 0.66), bones: P.ride * (f ? 0.60 : 0.30), arch: P.ride * (f ? 0.82 : 0.86), side: r.sign() }; },
  height(s, t, x, y, z, P) {
    const L = P.site, d = Math.abs(t - P.latRaw(s)), at = Math.abs(t), C = P.coarse;
    let h = 8 + fbm3(x / 330, y / 330, z / 330, 3) * 15; const dn = 1 - Math.abs(noise3(x / 105 + 3, y / 105, z / 105)); h += dn * dn * 7 * sstep(10, 60, d); if (!C) h += noise3(x / 21, y / 21, z / 21) * 0.8 * sstep(8, 30, d);
    const cz = sstep(190, 120, Math.abs(s - L.canyon)), w = d + 9 * noise3(s / 34, t / 60, 2.2) + (C ? 0 : 3 * noise3(s / 9, t / 9, h / 9)), wall = cz > 0 ? cz * sstep(24, 36, w) * (46 + 16 * noise3(s / 70, 3, P.k)) + cz * sstep(48, 60, w) * 34 : 0;
    const mm = fbm3(x / 430 + 7, y / 430, z / 430, C ? 2 : 4), keep = sstep(75, 170, d), mesa = (sstep(0.13, 0.19, mm) * 62 + sstep(0.25, 0.30, mm) * 48 + sstep(0.37, 0.41, mm) * 40) * keep; h += Math.max(wall, mesa) + sstep(0.0, 0.13, mm) * 14 * keep;
    const far = sstep(600, 1300, at); if (far > 0) h += far * (Math.pow(ridged3(x / 700, y / 700, z / 700, C ? 2 : 4), 2) * 210 - 10);
    const gu = Math.abs(noise3(x / 210 + 9, y / 210, z / 210)); h -= sstep(0.11, 0.02, gu) * 13 * sstep(120, 260, Math.abs(s - L.canyon)) * sstep(100, 170, Math.abs(s - L.bones)) * sstep(60, 130, s) * sstep(P.ride - 120, P.ride - 260, s); return h;
  },
  mask(s, t, h, P, m) { const x = Math.sin(s / P.R) * P.R + P.off[0], y = Math.cos(s / P.R) * P.R + P.off[1], z = t + P.off[2]; m[0] = sstep(-0.1, 0.35, fbm3(x / 140, y / 140, z / 140, 2)); m[1] = sstep(30, 60, h); },
  ground: `
  void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
    vec4 a=nz(p*.013),b=nz(p*.09),c=nz(p*.4); float y=st.w+(a.x-.5)*9.+(b.x-.5)*1.6; vec4 q1=nz(vec3(y*.0145,.21,.6)), q2=nz(vec3(y*.055,.7,.1)), q3=nz(vec3(y*.17,.4,.9));
    vec3 k=mix(vec3(.62,.20,.085),vec3(.80,.50,.27),smoothstep(.35,.65,q1.x)); k=mix(k,vec3(.30,.075,.04),smoothstep(.54,.72,q2.y)); k=mix(k,vec3(.88,.68,.44),smoothstep(.60,.72,q3.x)*.7); k*=.72+.42*b.y+.25*(c.w-.5);
    vec3 sand=mix(vec3(.66,.31,.13),vec3(.86,.52,.26),a.y*.8+b.x*.3); sand=mix(sand,vec3(.92,.70,.46),m.x*.45); float sl=smoothstep(.10,.24,slope+(b.w-.5)*.10);
    vec2 dr=vec2(.80,.60); float ph=dot(st.xy,dr)*1.9+a.w*5.+(b.x-.5)*3.4, fw=fwidth(ph), rp=smoothstep(1.4,.3,fw)*(1.-sl);
    g.alb=mix(sand*(1.+.06*sin(ph)*rp),k,sl); g.nrm=(b.xyw-.5)*mix(.18,.75,sl)+(c.yxw-.5)*mix(.08,.6,sl)+vec3(dr.x,0.,dr.y)*cos(ph)*.17*rp*smoothstep(.40,.62,a.y+b.y*.2); g.rough=.95; g.ao=1.-.25*sl*(1.-b.y); }`,
  *models() {
    yield { arch: { geo: arch(), kind: 'rock', user: ROCK, shadowAt: 400 } }; yield { rib: { geo: ribPair(), kind: 'bone', shadowAt: 400 } }; yield { vert: { geo: vertebra(), kind: 'bone', shadowAt: 300 } }; yield { skull: { geo: skull(), kind: 'bone', shadowAt: 400 } };
    for (let k = 0; k < 3; k++) yield { ['hoo' + k]: { geo: hoodoo(new Rng(20 + k), 2), far: hoodoo(new Rng(20 + k), 1), kind: 'rock' } };
    yield { cactus: { geo: cactus(new Rng(4)), shadowAt: 160 } }; yield { cactus2: { geo: cactus(new Rng(9)), shadowAt: 160 } }; yield { rock: { geo: boulder(new Rng(2), '#b5603a', 2), kind: 'rock', shadowAt: 160 } }; yield { tumble: { geo: tumble(), kind: 'tumble', anim: ROLL, shadowAt: 90, r: 60 } }; yield { birds: { geo: birds(), kind: 'birds', anim: FLAP, double: true, shadow: false } };
    yield { dry: { geo: tuft(new Rng(4), '#9a6b32', '#e8c274', 0), kind: 'grass', user: GRASS, double: true, rim: 0, grain: .1, shadow: false, range: 130 } }; yield { bloom: { geo: tuft(new Rng(5), '#7d7a3a', '#ff5fa0', 1), kind: 'grass', user: GRASS, double: true, rim: 0, shadow: false, range: 130 } }; yield { bent: { geo: trestleBent('#7a4a30'), shadowAt: 260 } }; yield { deck: { geo: trestleDeck('#8a5638'), shadowAt: 260 } };
  },
  farExtras(P, group) { group.add(ringMesh(P, { r0: 1.42, r1: 2.35, rx: 0.52, rz: 0.16, a: [1, 0.80, 0.58], b: [0.62, 0.40, 0.32], lift: 0.62 })); },
  *scatter(A) {
    const { rng, planet: P, s0, s1 } = A, L = P.site, den = P.q.density; yield* trestle(A, 'bent', 'deck', 8);
    if (L.arch >= s0 && L.arch < s1) A.onLine('arch', L.arch, 0, -2, { scale: 1.12 }); if (L.canyon >= s0 && L.canyon < s1) A.onLine('arch', L.canyon + 8, 2, 9, { scale: 1.02, yaw: 0.35 });
    const N = 15, sp = 9.2; for (let k = 0; k < N; k++) { const s = L.bones + (k - N / 2) * sp, q = k / (N - 1), sc = 0.74 + 0.34 * Math.sin(PI * clamp(q * 0.9 + 0.12)); if (s >= s0 && s < s1) A.onLine('rib', s, 0, -1.4 - (1 - sc) * 4, { scale: sc, phase: k }); }
    for (let k = 0; k < 11; k++) { const s = L.bones - (N / 2 + 0.6 + k * 0.62) * sp, q = k / 10, t = P.Lat(s) + L.side * (q * q * 38 + q * 6); if (s >= s0 && s < s1) A.put('vert', s, t, { y: lerp(P.Hat(L.bones) + 21, A.h(s, t) + 0.6, Math.pow(q, 0.55)), scale: 0.92 - 0.5 * q, yaw: L.side * -0.5 * q, rz: 0.3 * (1 - q) }); }
    { const s = L.bones + N / 2 * sp + 30, t = P.Lat(s) + L.side * 31; if (s >= s0 && s < s1) A.put('skull', s, t, { scale: 1.0, yaw: -L.side * 0.62, lift: -0.8 }); }
    yield; const off = (s, t) => P.span(s) > 0.3 && Math.abs(t - A.L(s)) < 12;
    for (let i = 0; i < 22 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (32 + 330 * a * a); if (Math.abs(s - L.bones) < 120 && Math.abs(t) < 90) continue; if (noise3(s / 90, t / 90, P.k + 8) < 0.02) continue; const n = A.n(s, t); if (Math.hypot(n[0], n[2]) > 0.7) continue; A.put('hoo' + rng.int(0, 2), s, t, { scale: rng.range(0.6, 1.6), sy: rng.range(0.8, 1.3), yaw: rng.range(0, TAU), lift: -1 }); }
    for (let i = 0; i < 60 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (9 + 170 * a * a); if (off(s, t)) continue; const n = A.n(s, t); if (Math.hypot(n[0], n[2]) > 0.45 || A.h(s, t) < 1) continue; const g = rng.range(0.8, 1.2); A.put(rng.pick(['cactus', 'cactus2']), s, t, { scale: rng.range(0.45, 1.05), yaw: rng.range(0, TAU), tint: [g, g, g] }); if (i % 20 === 19) yield; }
    for (let i = 0; i < 120 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (7 + 200 * a * a), k = rng.next(); if (off(s, t)) continue; const g = rng.range(0.7, 1.15); A.put('rock', s, t, { scale: 0.25 + 3 * k * k * k * k + 0.4 * k, sy: rng.range(0.6, 1.1), yaw: rng.range(0, TAU), lean: 0.8, tint: [g, g * rng.range(0.85, 1), g * 0.9] }); if (i % 40 === 39) yield; }
    for (let i = 0; i < 2; i++) A.put('tumble', rng.range(s0, s1), A.L(s0) + rng.sign() * rng.range(9, 34), { scale: rng.range(0.7, 1.2), yaw: rng.range(-0.5, 0.5) }); if (rng.chance(0.5)) A.put('birds', rng.range(s0, s1), A.L(s0) + rng.range(-90, 90), { lift: rng.range(60, 90), scale: rng.range(0.9, 1.3) });
    const V = Math.round(900 * den * P.q.grass); for (let i = 0; i < V; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (4.6 + 60 * a * a); if (P.span(s) > 0.4 && Math.abs(t - A.L(s)) < 7) continue; if (noise3(s * 0.04, t * 0.05, 5) < -0.05) continue; const g = rng.range(0.8, 1.15); A.put(rng.chance(0.14) ? 'bloom' : 'dry', s, t, { scale: rng.range(0.6, 1.4), yaw: rng.range(0, TAU), far: 125, trans: 0.4, tint: [g, g, g] }); if (i % 300 === 299) yield; }
  }
};
