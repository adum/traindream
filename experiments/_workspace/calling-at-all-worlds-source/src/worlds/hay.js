import { Mesher } from '../lib/mesher.js';
import { fbm3, ridged3, noise3, sstep, lerp, clamp, Rng, TAU, PI, hexLin, mixc, hash3, pulse } from '../lib/math.js';
import { tree, poplar, cottage, church, windmill, bale, hedge, balloon, sheep, pole, tuft, viaductSpan, viaductPier, boulder, birds } from './kit.js';
import { LEAF, GRASS, MILL, BOB, FLAP } from './anim.js';

// Field pattern, written twice (here and in GLSL) so hedges land on field edges.
const fr = x => x - Math.floor(x);
const h21 = (x, y) => { let a = fr(x * .1031), b = fr(y * .1031), c = fr(x * .1031); const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += d; b += d; c += d; return fr((a + b) * c); };
const FW = 96, FH = 70;
export function field(s, t) {
  const S = s + 24 * Math.sin(t / 170 + 1.3) + 9 * Math.sin(t / 61), T = t + 28 * Math.sin(s / 210) + 11 * Math.sin(s / 83 + 2);
  const row = Math.floor(T / FH), S2 = S + h21(row, 7) * 60, col = Math.floor(S2 / FW), u = S2 / FW - col, v = T / FH - row;
  return { id: h21(col, row), u, v, col, row, edge: Math.min(Math.min(u, 1 - u) * FW, Math.min(v, 1 - v) * FH) };
}
const FIELD_GLSL = `
vec4 field(vec2 st,out vec2 uv,out float edge){
  float S=st.x+24.*sin(st.y/170.+1.3)+9.*sin(st.y/61.), T=st.y+28.*sin(st.x/210.)+11.*sin(st.x/83.+2.);
  float row=floor(T/70.), S2=S+h21(vec2(row,7.))*60., col=floor(S2/96.); uv=vec2(S2/96.-col,T/70.-row);
  edge=min(min(uv.x,1.-uv.x)*96.,min(uv.y,1.-uv.y)*70.); return vec4(h21(vec2(col,row)),h21(vec2(col+31.,row)),h21(vec2(col,row+17.)),0.); }
`;

export default {
  id: 'hay', name: 'Hay-on-Sky', biome: 'Farmland', line: 'Hill farms, hedgerows and a stone viaduct', R: 3100,
  sky: { zen: '#2263b8', mid: '#74b6e6', hor: [1.42, 1.06, .62], glow: [0.75, 0.40, 0.14], glowPow: 16, dens: 1.7, H: 86, fog: 1 / 1700, horW: 5.2, night: 0.03 },
  light: { key: { az: 58, el: 27, col: '#ffdba6', i: 3.1 }, sky: '#8fbdf0', skyI: 0.62, gnd: '#8a8a4a', gndI: 0.42 },
  clouds: { alt: 330, cover: 0.42, soft: 0.17, drift: 0.0005, col: [1, 1, 1] },
  sun: { col: [1, 0.86, 0.6], size: 0.9994 },
  grade: { exposure: 1.0, sat: 1.12, con: 1.05, lift: [0.0, 0.004, 0.014], gain: [1.02, 1.0, 0.97] }, rays: 0.12,
  water: -4, waterLook: { shallow: [0.10, 0.30, 0.26], deep: [0.012, 0.10, 0.16], farA: [0.05, 0.30, 0.36], farB: [0.010, 0.085, 0.23], clarity: 0.4, ripple: 0.14, foam: 0.35 },
  wiggle: 36, smooth: 80, lift: 1.5, minTrack: 3,
  bed: 0.62, ballast: '#8d8578', ballastB: '#6e675d', sleeper: '#5b4531',
  site(P, r) { return { river: P.ride * r.range(0.40, 0.48), village: P.ride * r.range(0.16, 0.22), wood: r.range(-100, 100), town: P.ride * r.range(0.72, 0.8) }; },
  riverD(s, t, P) { return Math.abs(s - P.site.river + 0.32 * t + 46 * Math.sin(t / 150 + 0.6) - 46 * Math.sin(0.6)); },
  height(s, t, x, y, z, P) {
    const d = Math.abs(t - P.latRaw(s)), v = sstep(24, 300, d), at = Math.abs(t);
    let h = 9 + fbm3(x / 260, y / 260, z / 260, 3) * (9 + 34 * v) + fbm3(x / 640 + 5, y / 640, z / 640, 2) * 58 * v;
    const m = sstep(420, 1100, at); if (m > 0) h += m * (Math.pow(ridged3(x / 760, y / 760, z / 760, P.coarse ? 2 : 5), 1.5) * (P.coarse ? 270 : 330) - 10);
    const far = sstep(700, 1500, at) + sstep(P.ride + 900, P.ride + 1900, s) + sstep(-900, -1900, s);
    if (far > 0) h -= clamp(far) * Math.max(0, fbm3(x / 1700 + 9, y / 1700, z / 1700, 3) + 0.05) * 420;
    const rd = P.world.riverD(s, t, P); if (rd < 90) { const w = 15 + 5 * Math.sin(t / 70); h = lerp(-10.5, Math.max(h, 0), sstep(w * 0.55, w + 52, rd)); }
    return Math.max(h, -26);
  },
  mask(s, t, h, P, m) {
    const at = Math.abs(t), x = Math.sin(s / P.R) * P.R + P.off[0], y = Math.cos(s / P.R) * P.R + P.off[1], z = t + P.off[2];
    m[0] = 1 - sstep(60, 110, h); m[1] = sstep(0.12, 0.34, fbm3(x / 330 + 40, y / 330, z / 330, 3)) * (1 - sstep(120, 170, h)) * sstep(60, 130, Math.abs(t - P.Lat(s))); m[2] = 1 - sstep(16, 40, P.world.riverD(s, t, P)); m[3] = sstep(135, 200, h);
  },
  ground: FIELD_GLSL + `
  void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
    vec4 a=nz(p*.021),b=nz(p*.13),c=nz(p*.007); vec2 uv; float e; vec4 f=field(st.xy,uv,e);
    vec3 grass=mix(vec3(.075,.17,.025),vec3(.19,.29,.05),a.x*.9+b.y*.35-.1); grass=mix(grass,vec3(.30,.31,.08),smoothstep(.55,.8,c.y+b.x*.2)*.6);
    vec3 crop=grass; float ang=f.y*6.283, rowf=dot(st.xy,vec2(cos(ang),sin(ang))), rw=fwidth(rowf), k=f.x, amp=0., fr=1.9;
    if(k<.24){ crop=vec3(.60,.41,.11); amp=.22; } else if(k<.40){ crop=vec3(.11,.25,.035); amp=.35; fr=1.2; } else if(k<.51){ crop=vec3(.72,.56,.035); amp=.12; }
    else if(k<.63){ crop=vec3(.27,.17,.42); amp=.65; fr=1.0; } else if(k<.74){ crop=vec3(.20,.115,.062); amp=.4; fr=1.4; } else if(k<.90){ crop=mix(grass,vec3(.22,.33,.06),.5); }
    else { crop=mix(grass,vec3(.62,.07,.03),smoothstep(.45,.62,b.x*.6+a.y*.5)*.8); }
    float stripe=sin(rowf*fr)*smoothstep(1.6,.35,rw*fr); crop*=1.+amp*stripe; crop*=.82+.36*b.x+.12*a.w;
    float inF=m.x*(1.-m.y)*smoothstep(9.,17.,st.z)*(1.-m.z)*smoothstep(.16,.07,slope)*(1.-smoothstep(.0,.2,m.w));
    float edge=smoothstep(1.2,3.6,e); vec3 alb=mix(grass,crop,inF*edge); alb=mix(alb,vec3(.055,.105,.022),inF*(1.-smoothstep(.6,2.2,e))*.85);
    alb=mix(alb,mix(vec3(.035,.085,.018),vec3(.085,.14,.028),a.x+b.y*.3),m.y*.9);
    vec3 rock=mix(vec3(.24,.22,.20),vec3(.40,.37,.33),b.x*.8+a.y*.3); alb=mix(alb,rock,smoothstep(.16,.34,slope+(b.x-.5)*.12));
    alb=mix(alb,vec3(.86,.90,.97),smoothstep(.35,.75,m.w+(a.x-.5)*.6-slope*.9));
    float shore=smoothstep(2.5,-1.5,st.w+(b.x-.5)*2.); alb=mix(alb,vec3(.36,.29,.18)*(.7+.5*b.y),shore*.85); alb*=mix(1.,.55,smoothstep(-2.5,-4.6,st.w));
    g.alb=alb; g.rough=.95; g.nrm=(b.xyw-.5)*.34+(a.yxw-.5)*.25+vec3(cos(ang),0.,sin(ang))*cos(rowf*fr)*amp*.35*inF*smoothstep(1.6,.35,rw*fr); g.ao=1.-m.y*.25; g.trans=.0;
  }`,
  *models(S) {
    const r = new Rng(5);
    yield { oak: { geo: tree(r, 0, 2), far: tree(new Rng(5), 0, 1), kind: 'leaf', user: LEAF, rim: .18, trans: 1 } };
    yield { oak2: { geo: tree(new Rng(18), 1, 2), far: tree(new Rng(18), 1, 1), kind: 'leaf', user: LEAF, rim: .18 } };
    yield { oak3: { geo: tree(new Rng(29), 2, 2), far: tree(new Rng(29), 2, 1), kind: 'leaf', user: LEAF, rim: .18 } };
    yield { poplar: { geo: poplar(new Rng(7), 2), far: poplar(new Rng(7), 1), kind: 'leaf', user: LEAF, rim: .18 } }; yield { hedge: { geo: hedge(new Rng(3)), kind: 'leaf', user: LEAF, rim: .18, shadowAt: 160 } };
    yield { cottage: { geo: cottage(new Rng(11), 0) } }; yield { cottage2: { geo: cottage(new Rng(12), 1) } }; yield { church: { geo: church() } }; yield { bale: { geo: bale(), shadowAt: 160 } };
    yield { mill: { geo: windmill(), kind: 'mill', anim: MILL, r: 24 } }; yield { pole: { geo: pole(), shadowAt: 120 } }; yield { sheep: { geo: sheep(), shadowAt: 110 } }; yield { balloon: { geo: balloon(), kind: 'balloon', anim: BOB, shadow: false } }; yield { birds: { geo: birds(), kind: 'birds', anim: FLAP, double: true, shadow: false } };
    yield { tuft: { geo: tuft(new Rng(4), '#4f7a1e', '#b9c25a', 0), kind: 'grass', user: GRASS, double: true, rim: 0, grain: .1, shadow: false, range: 130, sway: 1 } }; yield { poppy: { geo: tuft(new Rng(5), '#4f7a1e', '#d8301a', 1), kind: 'grass', user: GRASS, double: true, rim: 0, grain: .1, shadow: false, range: 130 } }; yield { daisy: { geo: tuft(new Rng(6), '#4f7a1e', '#fff3d0', 1), kind: 'grass', user: GRASS, double: true, rim: 0, grain: .1, shadow: false, range: 130 } }; yield { laven: { geo: tuft(new Rng(8), '#4a6b2a', '#7a55c8', 2), kind: 'grass', user: GRASS, double: true, rim: 0, grain: .1, shadow: false, range: 130 } };
    yield { arch: { geo: viaductSpan('#b9a27e'), shadowAt: 300 } }; yield { pier: { geo: viaductPier('#b09a78'), shadowAt: 300 } }; yield { rock: { geo: boulder(new Rng(2), '#8b8272') } };
  },
  *scatter(A) {
    const { rng, planet: P, s0, s1 } = A, W = P.world, den = P.q.density;
    const ok = (s, t, w = 9) => Math.abs(t - A.L(s)) > w && W.riverD(s, t, P) > 26;
    // hedgerows follow the field edges
    for (let s = s0; s < s1; s += 3.6) for (const sg of [-1, 1]) for (let q = 20; q < 330; q += q < 120 ? 3.6 : 5.4) {
      const t = A.L(s) + sg * q + rng.range(-1, 1), S = s + rng.range(-1.5, 1.5), f = field(S, t); if (f.edge > 1.5 || !ok(S, t, 17)) continue; const h = A.h(S, t); if (h < 0 || h > 90) continue;
      if (hash3(f.col, f.row, 5) < 0.12) continue; const g = rng.range(0.75, 1.1); A.put('hedge', S, t, { scale: rng.range(0.9, 1.35) * (q > 120 ? 1.3 : 1), yaw: rng.range(0, TAU), sink: 0.2, tint: [g, g * 1.02, g * 0.9], trans: 0.35 });
      if (rng.chance(0.045)) A.put(rng.pick(['oak', 'oak2', 'oak3']), S, t, { scale: rng.range(0.75, 1.3), yaw: rng.range(0, TAU), trans: 0.5, tint: tintLeaf(rng) });
    }
    yield;
    // woods
    const mk = [0, 0, 0, 0];
    for (let i = 0; i < 620 * den; i++) {
      const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (26 + 520 * a * Math.sqrt(a)); if (!ok(s, t, 24)) continue; const h = A.h(s, t); if (h < 0.5 || h > 150) continue; W.mask(s, t, h, P, mk); if (rng.next() > mk[1] * 1.2) { if (!rng.chance(0.03)) continue; }
      A.put(rng.pick(['oak', 'oak2', 'oak3', 'poplar']), s, t, { scale: rng.range(0.8, 1.55), sy: rng.range(0.9, 1.2), yaw: rng.range(0, TAU), trans: 0.45, tint: tintLeaf(rng), lift: -0.4 });
      if (i % 80 === 79) yield;
    }
    // farm clutter by crop
    for (let i = 0; i < 60; i++) { const s = rng.range(s0, s1), t = A.L(s) + rng.sign() * rng.range(20, 210), f = field(s, t); if (!ok(s, t, 18) || f.edge < 7) continue; const h = A.h(s, t); if (h < 0 || h > 80) continue; if (f.id < 0.24) A.put('bale', s, t, { scale: 1, yaw: rng.range(0, TAU), lean: 1 }); else if (f.id > 0.74 && f.id < 0.9) A.put('sheep', s, t, { scale: rng.range(0.85, 1.1), yaw: rng.range(0, TAU) }); }
    yield;
    // villages
    for (const [c, n] of [[P.site.village, 1], [P.site.town, 2]]) {
      if (c > s0 - 90 && c < s1 + 90) for (let i = 0; i < 26; i++) { const r2 = new Rng(P.seed + i * 37 + n * 999), s = c + r2.range(-80, 80), sd = r2.chance(n === 1 ? 0.72 : 0.35) ? 1 : -1, t = P.Lat(s) + sd * r2.range(18, 92); if (s < s0 || s >= s1 || !ok(s, t, 15)) continue; const h = A.h(s, t); if (h < 1) continue; A.put(r2.chance(0.5) ? 'cottage' : 'cottage2', s, t, { yaw: r2.int(0, 3) * PI / 2 + r2.range(-0.3, 0.3), scale: r2.range(0.95, 1.25), lift: -0.3, tint: r2.pick([[1, 1, 1], [1.05, 0.98, 0.9], [0.95, 0.9, 0.86]]) }); }
      if (c >= s0 && c < s1) { const sd = n === 1 ? 1 : -1; A.put('church', c, P.Lat(c) + sd * 46, { yaw: 0.2 + (sd > 0 ? 0 : PI), lift: -0.4 }); }
    }
    for (let i = 0; i < 2; i++) if (rng.chance(0.42)) { const s = rng.range(s0 + 10, s1 - 10), t = A.L(s) + rng.sign() * rng.range(46, 170), h = A.h(s, t); if (h > 6 && ok(s, t, 40)) A.put('mill', s, t, { yaw: rng.range(-0.5, 0.5) + PI, scale: rng.range(0.9, 1.25), lift: -0.5 }); }
    if (rng.chance(0.55)) { const s = rng.range(s0, s1), t = A.L(s) + rng.sign() * rng.range(60, 300); A.put('balloon', s, t, { lift: rng.range(48, 130), scale: rng.range(0.9, 1.4), tint: rng.pick([[1, 0.35, 0.28], [0.35, 0.62, 1], [1, 0.82, 0.3], [0.75, 0.45, 0.95]]) }); }
    if (rng.chance(0.6)) A.put('birds', rng.range(s0, s1), A.L(s0) + rng.range(-120, 120), { lift: rng.range(26, 60), scale: rng.range(0.8, 1.2) });
    // telegraph poles
    for (let s = Math.ceil(s0 / 34) * 34; s < s1; s += 34) if (s > -300 && s < P.ride + 40) A.onLine('pole', s, -6.2, Math.min(-0.7, A.h(s, A.L(s) - 6.2) - A.H(s)), { yaw: 0 });
    yield;
    // stone viaduct wherever the ground drops away
    yield* viaduct(A, 'arch', 'pier', 13);
    // verge
    const V = Math.round(2600 * den * P.q.grass); for (let i = 0; i < V; i++) {
      const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (4.6 + 44 * a * a); if (P.span(s) > 0.4 && Math.abs(t - A.L(s)) < 7) continue; if (W.riverD(s, t, P) < 22) continue; const h = A.h(s, t); if (h < 0) continue; const f = field(s, t), dT = Math.abs(t - A.L(s)); if (dT > 17 && f.edge > 2.5 && (f.id < 0.74)) { if (f.id < 0.51 || f.id > 0.63 || !rng.chance(0.7)) continue; A.put('laven', s, t, { scale: rng.range(0.8, 1.1), yaw: rng.range(0, TAU), far: 120, trans: 0.4 }); continue; }
      const n = noise3(s * 0.045, t * 0.06, 3), k = n > 0.22 ? 'poppy' : n < -0.28 ? 'daisy' : 'tuft', g = rng.range(0.8, 1.15); A.put(rng.chance(0.35) ? k : 'tuft', s, t, { scale: rng.range(0.7, 1.35), yaw: rng.range(0, TAU), far: 125, trans: 0.5, tint: [g, g, g * 0.9] }); if (i % 500 === 499) yield;
    }
  }
};
const tintLeaf = r => { const k = r.range(0.78, 1.18), w = r.range(-0.12, 0.16); return [k * (1 + w), k, k * (1 - w * 1.2)]; };

export function* viaduct(A, arch, pier, step) {
  const { planet: P, s0, s1 } = A; let c = 0;
  for (let i = Math.ceil(s0 / step); i * step < s1; i++) { const s = i * step; if (P.span(s + step / 2) > 0.35) A.onLine(arch, s + step / 2, 0, -0.62); if (Math.max(P.span(s), P.span(s + step * 0.5), P.span(s - step * 0.5)) > 0.35) { const H = A.H(s), g = A.h(s, A.L(s)), drop = H - 0.62 - 7.4 - g; if (drop > 0.2) A.onLine(pier, s, 0, -0.62 - 7.4 - drop - 1.5, { sy: (drop + 1.5) / 10 }); } if (++c % 6 === 0) yield; }
}
