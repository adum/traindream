import * as THREE from 'three';
import { fbm3, ridged3, noise3, sstep, lerp, clamp, smax, Rng, hash3, hexLin, TAU, PI } from '../lib/math.js';
import { waterMaterial } from '../gfx/materials.js';
import { G } from '../gfx/env.js';
import * as K from './talekit.js';
import * as C from './talecave.js';
import * as F from './talefolk.js';
import * as B_ from './talebeasts.js';
import { PEOPLE, SMALL } from './stationfolk.js';
import { Marvels, HIM } from './marvels.js';

// ---- The whole globe is laid out in eight-pointed stars and the crosses between them, sixteen to a quarter of the way round: a cube blown up into
// a ball, with the same tiles on all of its faces. The stars are lagoons, the crosses are sand. The line runs between two rows of stars
const TILES = 16, HALF = PI * 3000 / 4 / TILES, WATER = 0, SAND = 2.2, PAVED = 1.7, WET = -27, POOL = PAVED + .20; // half a tile in metres; heights; how far inside its outline a star is under water
export const khat = (x, y, a) => { x = Math.abs(x); y = Math.abs(y); return Math.min(Math.max(x, y), (x + y) * Math.SQRT1_2) - a; };
// metres from the outline of the nearest star: less than nothing inside of it
export function star(s, t, R) {
  const th = s / R, ph = t / R, c = Math.cos(ph), x = Math.sin(th) * c, y = Math.cos(th) * c, z = Math.sin(ph), X = Math.abs(x), Y = Math.abs(y), Z = Math.abs(z), m = Math.max(X, Y, Z), u = m === X ? y : x, v = m === Z ? y : z;
  const f = q => { const w = (Math.atan(q / m) * 1.2732395 * .5 + .5) * TILES; return (w - Math.floor(w)) * 2 - 1; }; return khat(f(u), f(v), Math.SQRT1_2) * HALF;
}
// metres inside of the city walls
export const inside = (P, s, t) => { const S = P.site; return S.rad - Math.hypot(s - S.mid, t - S.midT); };
// how much a place belongs to the rock with the cave in it, from 0 to 1
export const rock = (P, s, t, soft) => { const [a, b] = P.site.door, o = Math.abs(t - P.latRaw((a + b) / 2)); return sstep(a - soft, a, s) * (1 - sstep(b, b + soft, s)) * (1 - sstep(118, 118 + soft, o)); };

// every house in the city, row behind row on both sides of the street, as far as the wall. Which way the line runs there turns them a little
const ROWS = [18, 35, 51, 66, 83, 101, 119, 137, 156, 175, 194], WALLS = ['#f2d6a8', '#e9bf8b', '#f5e4c8', '#e3aa7a', '#dc9c70', '#f0c9a6', '#cf9670', '#ead8b8', '#a9c6cc', '#e8a596', '#f3d9b4', '#e6b889'].map(hexLin);
const bend = (P, s) => -Math.atan((P.latRaw(s + 4) - P.latRaw(s - 4)) / 8);
function town(P, S) {
  const r = new Rng(P.seed + 71), out = [], put = (type, s, t, yaw, sc, o) => out.push({ type, s, t, yaw, sc, ...o });
  for (const g of [-1, 1]) ROWS.forEach((F, row) => { let s = S.mid - S.rad + r.range(4, 12); const pal = g === S.side;
    while (s < S.mid + S.rad) { const k = row ? r.int(0, 4) : [0, 1, 2, 3, 0, 4, 2][r.int(0, 6)], sc = r.range(.92, 1.14) * (row > 2 ? 1.1 : 1), [w] = K.HOUSE[k], W = w * sc, c = s + W / 2, L = P.latRaw(c), t = L + g * F, back = L + g * (F + 11); s += W + (r.chance(row ? .45 : .24) ? r.range(3, 5) : .5);
      if (inside(P, c, back) < 14 || inside(P, c - W / 2, back) < 11 || inside(P, c + W / 2, back) < 11 || row === 0 && (c - W / 2 < S.shops[0] || c + W / 2 > S.gates[1] - 14)) continue; if (c + W / 2 > S.sq[0] && c - W / 2 < S.sq[1] && F < (pal ? 108 * S.big : 62)) continue;
      const round = !!row && r.chance(.4), a = bend(P, c) + (g > 0 !== round ? 0 : PI), T = round ? t + g * 10 * sc : t, col = WALLS[r.int(0, 11)], glow = row === 0 ? 1.05 : row === 1 ? .7 : .5, tall = r.range(.92, 1.12); put('house' + k, c, T, a, sc, { col, glow, w: r.next(), sy: tall });
      const cap = K.CAP[k]; if (cap) put(r.chance(.5) ? 'onion' : 'rib', c + zx(a, cap[0])[0] * sc, T + zx(a, cap[0])[1] * sc, a, cap[2] * sc, { y: cap[1] * sc * tall + PAVED - .1, col: r.pick(TILED), glow: .3, w: r.next() });
      if (row && r.chance(.09)) { const j = r.int(0, 1), q = r.range(.85, 1.1), x = c + W / 2 + 1.5; if (inside(P, x, T + g * 6) > 14) { put('tower' + j, x, T + g * 6, 0, q, { col: WALLS[r.int(0, 11)], glow: .7, w: r.next() }); put('rib', x, T + g * 6, 0, 2.05 * q, { y: PAVED + K.TOWER[j] * q - .1, col: r.pick(TILED), glow: .3, w: r.next() }); } } } });
  return out;
}
const zx = (a, z) => [Math.sin(a) * z, Math.cos(a) * z], TILED = ['#12a09a', '#1c4fc0', '#e8a02c', '#0f7f8f', '#2a9a70', '#d8a040', '#1a3a9a', '#c8542c'].map(hexLin); // the colours of domes

function plan(P, r) {
  const k = P.ride, side = r.sign(), L = s => P.latRaw(s), rad = clamp(.16 * k, 128, 222), S = P.site = { side, flip: side, rad, mid: .31 * k }; S.turn = [S.mid + .40 * rad, .68 * rad, 50 * (rad / 221) ** 2 * side]; S.midT = L(S.mid); S.big = Math.min(1, S.rad / 190);
  S.gates = [-1, 1].map(g => { let s = S.mid + g * S.rad; for (let i = 0; i < 4; i++) s = S.mid + g * Math.sqrt(S.rad ** 2 - (L(s) - S.midT) ** 2); return s; });
  S.sq = [S.mid + .16 * S.rad, S.mid + .80 * S.rad]; S.pal = S.mid + .47 * S.rad; S.shops = [S.gates[0] + 14, S.sq[0] - 6]; S.door = [.585 * k, .585 * k + 112]; S.nest = S.door[1] + 128;
  S.town = town(P, S); S.camps = []; for (const [s, u, n] of [[92, -52, 3], [128, 66, 4], [k * .725, -70, 3], [k * .86, 62, 3]]) for (let i = 0; i < n; i++) { const a = i * 2.2 + r.next(), q = i ? r.range(9, 15) : 0, c = s + Math.cos(a) * q; S.camps.push({ s: c, t: L(c) + side * u + Math.sin(a) * q, k: i ? 1 : 0, yaw: Math.sign(side * u) * PI / 2 + r.range(-.7, .7), w: r.next() }); } const psi = .40, a = bend(P, S.pal) + (side > 0 ? psi : PI - psi), c = Math.cos(a), n = Math.sin(a), F = 13 + (K.BASIN.W + K.BASIN.brim * 2 + 21) * S.big; S.hall = { s: S.pal + 6 * S.big, t: L(S.pal + 6 * S.big) + side * F, a }; S.spot = (x, z) => [S.hall.s + (x * c + z * n) * S.big, S.hall.t + (-x * n + z * c) * S.big]; S.pool = -(11.5 + K.BASIN.W / 2 + K.BASIN.brim); return S; // it stands turned a little towards the trains that arrive
}

// what lies on the treasure, and hangs over it
const GEMS = ['#ff1840', '#18c878', '#2a6aff', '#ffb818', '#c038ff', '#18c8d8'].map(hexLin);
function* hoard(at, r, den) {
  const on = (kind, x, d, g, o = {}) => at(kind, x, g * d, { y: C.drift(x, d, g) - (o.sink || 0), ...o }); for (const g of [-1, 1]) { for (let i = 0; i < 20; i++) at('jar', -43.7 + i * 4.6, g * 7.3, { y: C.CAVE.floor - .1, yaw: g > 0 ? -PI / 2 : PI / 2, phase: r.next() * 9.9, glow: 1, tint: r.pick([[1, 1, 1], [.8, .9, 1.05], [1.15, 1, .8], [.95, .8, .75]]), scale: r.range(.94, 1.08) }); yield;
    for (let i = 0; i < 7; i++) { const x = -39 + i * 13 + r.range(-3, 3); on('chest', x, r.range(11.5, 14.5), g, { yaw: (g > 0 ? 0 : PI) + r.range(-.4, .4), scale: r.range(1, 1.5), glow: .8, rx: 0, sink: .15 }); on('urn' + (i & 1), x + 6 + r.range(-1.5, 1.5), r.range(14, 19), g, { rz: r.range(-.3, .3), scale: r.range(.9, 1.5), glow: .7, sink: .5 }); if (i % 2) on('idol', x + 2, 17.5, g, { yaw: g > 0 ? PI / 2 : -PI / 2, scale: 1.7, glow: .8, sink: .4 }); }
    for (let i = 0; i < 26 * den; i++) on('goblet', r.range(-44, 44), r.range(10, 21), g, { rz: r.range(-1.2, 1.2), rx: r.range(-.6, .6), scale: r.range(.55, 1.0), sink: .1, glow: .7 }); for (let i = 0; i < 15 * den; i++) on('crown', r.range(-44, 44), r.range(11, 21), g, { rz: r.range(-.7, .7), rx: r.range(-.7, .7), scale: r.range(.6, 1.1), sink: .1, glow: .8 }); for (let i = 0; i < 70 * den; i++) on('gem', r.range(-45, 45), r.range(9.4, 22), g, { rz: r.range(0, 3), rx: r.range(0, 3), scale: r.range(.16, .5), tint: r.pick(GEMS), sink: -.05, glow: 1 }); yield;
    for (let i = 0; i < 6; i++) at('chandelier', -40 + i * 16, g * (11.5 + (i & 1) * 2), { y: 24.4 + (i & 1) * 1.2, glow: 1.2, scale: .85 }); for (let i = 0; i < 3; i++) at('shaft', -30 + i * 27 + g * 6, g * 13.5, { y: -1.5, rx: g * .16, rz: r.range(-.12, .12), glow: .16 }); }
}

// the water of the mirror pool: a sheet a hand below the brim
function pool(P, org) {
  const S = P.site, { L, W } = K.BASIN, nx = 16, nz = 6, pos = [], st = [], I = []; for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const x = (i / nx - .5) * L, z = (j / nz - .5) * W, [s, t] = S.spot(x, z + S.pool), p = P.pos(s, t, POOL).sub(org); pos.push(p.x, p.y, p.z); st.push(s, t, 7, Math.abs(t - P.Lat(s))); }
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = i * (nz + 1) + j, b = a + 1, d = a + nz + 1, e = d + 1; I.push(a, b, e, a, e, d); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('aSt', new THREE.BufferAttribute(new Float32Array(st), 4)); g.setIndex(I); g.computeBoundingSphere(); const m = new THREE.Mesh(g, P.waterMat ||= waterMaterial(P)); m.renderOrder = 5; m.layers.set(2); return m;
}

export default {
  id: 'tale', name: 'Open Sesame', biome: 'Arabian Nights', line: 'Please mind the carpets', R: 3000,
  sky: { zen: '#04126e', mid: [.018, .27, .47], hor: [1.0, .50, .17], glow: [.50, .20, .07], glowPow: 5, dens: 1.25, H: 84, fog: 1 / 3600, horW: 3.1, night: .20, fogMax: .92, edge: .3 },
  light: { key: { az: 140, el: 11.5, col: '#ff9850', i: 2.9 }, sky: '#7a8cf6', skyI: .52, gnd: '#d9744a', gndI: .26 },
  sun: { col: [1, .72, .40], size: .9992 }, moons: [{ az: -13, el: 14.5, size: .078, col: '#fff0c0', i: 1.5, lit: { az: 34, el: -8 } }],
  grade: { exposure: 1.0, sat: 1.14, con: 1.07, lift: [.004, .006, .020], gain: [1.02, 1, .98] }, rays: .12, dark: .50, dust: [.98, .78, .50], steam: [.74, .66],
  motes: [{ n: 170, box: [90, 40, 90], size: [.03, .08], c0: [1, .72, .32], c1: [1, .92, .60], vel: [.5, .22, .3], swirl: 1.5, al: .7 }],
  water: WATER, ownSea: true, waterLook: { shallow: [.10, .66, .58], deep: [.008, .25, .33], farA: [.06, .50, .50], farB: [.010, .20, .34], clarity: .20, ripple: .035, foam: .25, mirror: .92, base: .30, bend: .014 }, mirrorAt: (s, P) => s < 175 || s > P.site.sq[0] - 60 && s < P.site.sq[1] + 30,
  wiggle: 30, smooth: 70, lift: 1.1, mirrorLevel: (s, P) => s > P.site.gates[0] && s < P.site.gates[1] ? POOL : WATER, minTrack: PAVED, bridgeAt: 4.4, ballast: '#e0b07a', ballastB: '#b9814e', sleeper: '#6f3426', ramp: ['#19a7a0', '#ffc64a'], relief: true,
  view: { el: .27, rise: 4.8, az: (s, P) => { const S = P.site; return -.27 * S.side * sstep(S.sq[0] + 55, S.sq[0] + 115, s) * (1 - sstep(S.gates[1] - 22, S.gates[1] + 26, s)); }, square: (s, P) => { const S = P.site, up = (a, b, c, d) => sstep(a, b, s) * (1 - sstep(c, d, s)); return .9 * Math.max(up(S.gates[0] - 90, S.gates[0] - 10, S.gates[1] + 80, S.gates[1] + 110), up(S.door[0] - 50, S.door[0] + 30, S.door[1] + 62, S.door[1] + 110)); }, at: (s, P) => { const S = P.site; return sstep(S.gates[0] - 120, S.gates[0] - 10, s) * (1 - sstep(S.sq[1] - 20, S.sq[1] + 90, s)); } },
  works: Marvels, site: plan, lat: (s, P) => { const [c, w, a] = P.site.turn; return a * Math.exp(-(((s - c) / w) ** 2)); }, // the street bends towards the palace, so that it stands at the end of it, and then goes round it
  height(s, t, x, y, z, P) {
    const S = P.site, d = Math.abs(t - P.latRaw(s)), D = star(s, t, P.R), e = inside(P, s, t), far = sstep(70, 460, Math.abs(t)); let h = SAND + 1.5 * fbm3(x / 90, y / 90, z / 90, 2);
    h += (3 + 25 * far) * Math.pow(Math.max(0, ridged3(x / 330 + 3, y / 330, z / 330, 2) - .22), 1.5) * sstep(16, 90, d); h += 5.5 * Math.exp(-((D / 11) ** 2)) * sstep(14, 60, d); // dunes, and one that follows the outline of every star
    if (D < -8) h = lerp(h, WATER - 4.6, sstep(-10, -52, D)); // down to the lagoon
    const c = sstep(-36, -8, e); if (c > 0) h = lerp(h, PAVED, c); const k = rock(P, s, t, 46); if (k > 0) h = lerp(h, SAND, k); return h;
  },
  farHeight(s, t, x, y, z, P) { return SAND + 22 * sstep(200, 700, Math.abs(t)) * Math.max(0, ridged3(x / 330 + 3, y / 330, z / 330, 2) - .3) + 34 * rock(P, s, t, 8) * (1 - sstep(50, 100, Math.abs(t - P.latRaw(P.site.door[0])))); },
  mask(s, t, h, P, m) { const e = inside(P, s, t); m[0] = sstep(-3, 1, e); m[1] = rock(P, s, t, 3); m[2] = 0; m[3] = rock(P, s, t, 40); },
  uniforms(P) { const S = P.site; return { uCity: { value: new THREE.Vector4(S.mid, S.midT, S.rad, S.side) }, uSq: { value: new THREE.Vector4(S.sq[0], S.sq[1], S.pal, S.gates[0]) }, uCave: { value: new THREE.Vector2(...S.door) }, uTiles: { value: TILES } }; },
  ground: `
uniform vec4 uCity; uniform vec4 uSq; uniform vec2 uCave; uniform float uTiles;
float khat(vec2 q,float a){ q=abs(q); return min(max(q.x,q.y),(q.x+q.y)*.70710678)-a; }
vec2 kgrad(vec2 q){ vec2 a=abs(q); return max(a.x,a.y)<(a.x+a.y)*.70710678?(a.x>a.y?vec2(sign(q.x),0.):vec2(0.,sign(q.y))):sign(q)*.70710678; }
// which tile of the globe this is, where in it from -1 to 1, and which way its sides run
float tile(vec3 d,out vec2 q,out vec3 X,out vec3 Y){ vec3 a=abs(d); vec2 v; float f; if(a.y>=a.x&&a.y>=a.z){ v=d.xz/a.y; X=vec3(1.,0.,0.); Y=vec3(0.,0.,1.); f=d.y>0.?0.:1.; } else if(a.x>=a.z){ v=d.yz/a.x; X=vec3(0.,1.,0.); Y=vec3(0.,0.,1.); f=d.x>0.?2.:3.; } else { v=d.xy/a.z; X=vec3(1.,0.,0.); Y=vec3(0.,1.,0.); f=d.z>0.?4.:5.; }
  v=(atan(v)*.63661977+.5)*uTiles; vec2 i=floor(v); q=(v-i)*2.-1.; X=normalize(X-d*dot(X,d)); Y=normalize(Y-d*dot(Y,d)); return h21(i+f*37.); }
float ln(float d,float w,float px){ float k=max(w,px*.7); return smoothstep(k+px*.6,k-px*.6,abs(d))*min(1.,w/k); }
void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
  vec2 q; vec3 X,Y; float id=tile(up,q,X,Y), D=khat(q,.70710678)*${HALF.toFixed(2)}, cp=length(up.xy); vec2 kg=kgrad(q); vec3 G1=normalize(X*kg.x+Y*kg.y), F=normalize(vec3(up.y,-up.x,0.)), R=cross(F,up); float px=max(fwidth(st.x)*cp,fwidth(st.y))+1e-4; vec4 a=nz(p*.0058),b=nz(p*.034),c4=nz(p*.21);
  // sand: gold along the stars, rose in the middle of the crosses, combed in lines that follow the outline of the stars
  float cr=smoothstep(14.,78.,D+(a.y-.5)*40.), ph=D+(a.x-.5)*30.+(b.x-.5)*4.; vec3 c=mix(vec3(.68,.315,.092),vec3(.56,.140,.075),cr*.85); c=mix(c,vec3(.86,.50,.20),smoothstep(.50,.74,a.w*.6+b.y*.4)*.7); c*=.88+.24*c4.x;
  float k1=smoothstep(.55,.14,px/1.5), k2=smoothstep(.55,.14,px/9.5), f1=ph*4.18879, f2=ph*.661388; vec3 rip=-G1*(cos(f1)*.085*k1*(.4+.9*b.w)+cos(f2)*.030*k2); c*=1.+.09*sin(f2)*k2+.055*sin(f1)*k1; float gloss=.92, shine=0.; vec3 emi=vec3(0.);
  // green round the water, and wet sand at the edge of it
  float green=smoothstep(-8.,-15.,D+(b.x-.5)*9.)*smoothstep(${(WATER + .25).toFixed(2)},${(WATER + .9).toFixed(2)},st.w)*(1.-m.x)*(1.-m.w); c=mix(c,mix(vec3(.065,.17,.030),vec3(.20,.30,.055),c4.y),green*(.55+.45*smoothstep(.3,.6,c4.w))); c*=1.-.45*smoothstep(${(WATER + .7).toFixed(2)},${(WATER + .1).toFixed(2)},st.w)*(1.-m.x);
#ifdef FAR
  float high=1.;
#else
  float high=smoothstep(330.,1000.,dist);
#endif
  if(high>0.){ // from far off the lagoons are painted, each with a hem of gold and a small island in the middle
    vec3 c0=c, e0=emi, r0=rip; float g0=gloss, wet=smoothstep(px,-px,D-(${WET.toFixed(1)})), deep=smoothstep(${WET.toFixed(1)},-92.,D), isle=smoothstep(px,-px,D+92.); vec3 lag=mix(vec3(.035,.52,.47),vec3(.006,.13,.30),deep); lag=mix(lag,vec3(.55,.90,.80),ln(D+44.,1.6,px)*.55); lag=mix(lag,vec3(.92,.62,.22),isle); c=mix(c,vec3(.10,.24,.050),smoothstep(px,-px,D+14.)); c=mix(c,lag,wet); gloss=mix(gloss,.32,wet*(1.-isle)); shine=wet*(1.-isle);
    vec3 hem=vec3(1.,.70,.28); float o=ln(D,5.5,px); c=mix(c,hem,o*.8); c=mix(c,hem*.9,ln(D-26.,2.4,px)*.55); c=mix(c,hem*.8,ln(D-46.,2.,px)*.40); float node=smoothstep(12.+px,12.-px,length(1.-abs(q))*${HALF.toFixed(1)}); c=mix(c,hem,node); emi+=vec3(1.,.50,.14)*(isle*.9+node*.7+o*.10)*(.5+id);
    float e=exp(-D*D/260.)*D*.028*(1.-wet); rip=rip*(1.-wet)-G1*e; float dry=high*(1.-m.x)*(1.-m.w); c=mix(c0,c,dry); emi=mix(e0,emi,dry); rip=mix(r0,rip,dry); gloss=mix(g0,gloss,dry); shine*=dry; }
  // the city: pale paving, with a great carpet of tiles in the square and bands of them along the street
  float in_=m.x; if(in_>.002){
    vec2 w=vec2(st.x,st.y-uCity.y), u=vec2(st.x,st.z); vec4 e4=nz(p*.55); float sq=smoothstep(uSq.x-1.,uSq.x+1.,st.x)*smoothstep(uSq.y+1.,uSq.y-1.,st.x); vec3 pv=mix(vec3(.62,.44,.29),vec3(.76,.58,.40),b.x*.6+c4.y*.5); vec2 sl=vec2(st.x/2.4+floor(st.z/1.5)*.5,st.z/1.5), sf=abs(fract(sl)-.5); float seam=max(smoothstep(.46-px*.3,.49,sf.x),smoothstep(.45-px*.45,.49,sf.y))*smoothstep(.8,.2,px); pv*=(.86+.28*h21(floor(sl)))*(1.-.35*seam);
    float cell=7.2, hf=cell*.5; vec2 z=fract(vec2(st.x,st.z)/cell)*2.-1.; float d=khat(z,.70710678)*hf, pk=smoothstep(1.4,.35,px); vec3 mo=mix(vec3(.80,.72,.58),vec3(.030,.30,.33),smoothstep(px,-px,d+.10)); mo=mix(mo,vec3(.84,.76,.60),smoothstep(px,-px,d+1.0)); mo=mix(mo,vec3(.62,.12,.06),smoothstep(px,-px,d+1.7)); mo=mix(mo,vec3(.86,.58,.18),ln(d+.02,.09,px)); mo=mix(mo,vec3(.045,.10,.34),smoothstep(px,-px,.85-d)); mo=mix(vec3(.42,.36,.31),mo,pk); mo*=.88+.2*e4.x;
    float band=smoothstep(3.6,3.9,st.z)*smoothstep(5.6,5.3,st.z), room=smoothstep(5.2,5.6,st.z)*smoothstep(62.,60.,st.z); pv=mix(pv,mo,max(band*(1.-sq),sq*room)); c=mix(c,pv,in_); gloss=mix(gloss,mix(.72,.34,max(band,sq)*pk),in_); rip*=1.-in_; rip+=(e4.xyw-.5)*.10*in_*k1;
    // light from all the lanterns along the street, in pools
    float lit=exp(-pow((st.z-9.)/6.,2.)), po=.62+.38*sin(st.x*.52+3.*b.x)*sin(st.x*.17); emi+=c*vec3(1.,.50,.17)*in_*(1.10*lit*po*(1.-sq*.55)+.16); }
  if(m.w>.002){ c=mix(c,mix(vec3(.30,.105,.055),vec3(.46,.20,.10),b.x)*(.75+.5*c4.x),smoothstep(.15,.6,m.w+(b.x-.5)*.5)*(1.-m.x)); } if(m.y>.002){ c=mix(c,vec3(.34,.19,.10)*(.7+.6*c4.x),m.y); rip*=1.-m.y; }
  rip*=mix(.45,1.,smoothstep(0.,.36,dot(up,uPri_dir()))); // a low sun makes much of very little
  float near=1.-smoothstep(60.,240.,dist); g.alb=c; g.rough=gloss; g.metal=0.; g.emi=emi; g.nrm=rip+(c4.xyw-.5)*.10*near; g.ao=1.; g.trans=0.; }`,
  *models() {
    const T = (geo, o) => ({ geo, kind: 'tale', user: K.TALE, grain: .05, rim: .35, ...o }), P_ = (geo, o) => ({ geo, grain: .12, rim: .4, ...o });
    for (let k = 0; k < 5; k++) yield { ['house' + k]: T(K.house(k), { far: K.houseFar(k), latLod: 58, lodAt: 250 }) }; for (let k = 0; k < 2; k++) yield { ['tower' + k]: T(K.tower(k), { far: K.towerFar(k), latLod: 110, lodAt: 330 }) }; const far = K.onionFar(); yield { onion: T(K.onion(), { far, latLod: 95 }) }; yield { rib: T(K.onion(1), { far, latLod: 95 }) };
    yield { wall: T(K.wall(), { far: K.wallFar(), latLod: 150, lodAt: 300 }) }; yield { bastion: T(K.bastion()) }; yield { gate: T(yield* K.gate()) }; yield { palace: T(yield* K.palace()) }; for (let k = 0; k < 8; k++) yield { ['stall' + k]: T(K.stall(k), { range: 460 }) }; yield { garland: T(K.garland(), { shadow: false, range: 560 }) }; yield { mast: T(K.mast(), { range: 560 }) }; yield { banner: T(K.banner(), { double: true, kind: 'talecloth', range: 460 }) };
    for (let i = 0; i < 3; i++) yield { ['palm' + i]: P_(K.palm(i), { far: K.palm(i, 1), latLod: 90 }) }; yield { cypress: P_(K.cypress()) }; for (let i = 0; i < 2; i++) yield { ['roses' + i]: P_(K.roses(i + 3), { range: 460 }) }; yield { basin: T(K.basin(), { shadow: false }) }; const inn = { shadow: false }; yield { cliff: T(yield* C.cliff(), { kind: 'cliff', soft: true, cast: yield* C.cliff(false), shadowAt: 520 }) }; yield { front: T(yield* C.front(), { shadowAt: 520 }) }; yield { rear: T(yield* C.front(1), inn) }; yield { disc: T(C.disc()) }; yield { chamber: T(yield* C.chamber(), inn) }; yield { jar: { geo: C.jar(), kind: 'jar', user: 'void user(inout Surf s){ s.trans=0.; }', anim: C.PEEK, uniforms: { uL1p: G.uL1p }, sway: 0, grain: .12, rim: .4, range: 420, shadow: false, r: 5 } }; yield { chest: T(C.chest(), inn) }; yield { crown: T(C.crown(), inn) }; yield { goblet: T(C.goblet(), inn) }; yield { gem: T(C.gem(), inn) }; yield { urn0: T(C.urn(0), inn) }; yield { urn1: T(C.urn(1), inn) }; yield { idol: T(C.idol(), inn) }; yield { chandelier: T(C.chandelier(), inn) }; yield { shaft: { geo: C.shaft(), kind: 'shaft', user: C.SHAFT, additive: true, rim: 0, grain: 0, shadow: false, range: 420, order: 7 } }; yield { fountain: T(K.fountain()) }; yield { jets: { geo: K.jets(), kind: 'spray', anim: K.JET, user: K.SPRAY, glaze: true, double: true, rim: 0, grain: 0, shadow: false, range: 420, order: 6 } }; for (let i = 0; i < 2; i++) yield { ['tent' + i]: T(K.tent(i), { double: true, kind: 'talecloth' }) };
    // everybody
    const who = (geo, far, o) => ({ geo, far, cast: far, kind: 'talefolk', user: F.SILK, anim: PEOPLE, uniforms: { uL1p: G.uL1p }, sway: 0, grain: 0, rim: .45, latLod: 46, lodAt: 50, shadowAt: 110, r: 14, ...o }), fm = F.farMan(0), fw = F.farMan(1), fr = F.farRider(), SOLID = 'void user(inout Surf s){ s.trans=0.; }', beast = (geo, kind, anim, o) => ({ geo, kind, anim, user: SOLID, sway: 0, grain: .08, grainScale: .5, rim: .45, r: 12, ...o }); // no light comes through a camel
    for (let k = 0; k < 7; k++) yield { ['man' + k]: who(F.man(k), fm) }; for (let k = 0; k < 3; k++) yield { ['woman' + k]: who(F.woman(k), fw) }; for (let k = 0; k < 2; k++) yield { ['child' + k]: who(F.kid(k), fw) }; for (let k = 0; k < 4; k++) yield { ['rider' + k]: who(F.rider(k), fr) }; for (let k = 0; k < 6; k++) yield { ['load' + k]: beast(F.load(k), 'load', null, { shadow: false }) };
    yield { rug: { geo: F.rug(), far: F.rugFar(), kind: 'rug', user: F.WEAVE, anim: F.FLY, sway: 0, grain: 0, rim: .4, r: 6 } }; yield { hung: { geo: F.rugFar(), kind: 'hung', user: F.WEAVE, sway: 0, grain: 0, rim: .3, range: 300, r: 6 } }; for (let k = 0; k < 3; k++) yield { ['camel' + k]: beast(F.camel(k), 'camel', F.CAMEL, { runs: true }) };
    yield { peacock: beast(F.peacock(), 'peacock', F.TAIL, { user: 'void user(inout Surf s){ s.trans=0.; s.emi+=s.alb*.34; }', double: true, uniforms: { uL1p: G.uL1p }, range: 420 }) }; yield { genie: { geo: B_.genie(), kind: 'genie', anim: B_.POUR, user: B_.SMOKE, uniforms: HIM, sway: 0, grain: 0, rim: .8, r: 60 } }; yield { roc: beast(B_.roc(), 'roc', B_.FLAP, { runs: true, r: 60, grainScale: .2 }) }; yield { jumbo: beast(B_.jumbo(), 'jumbo', B_.TRUNK, { r: 30 }) }; yield { nest: T(yield* B_.nest()) }; yield { balls: beast(B_.balls(), 'balls', B_.JUGGLE, { shadow: false, range: 260 }) }; yield { rope: beast(B_.rope(), 'rope', B_.RISE, { uniforms: { uL1p: G.uL1p }, range: 420 }) };
    yield { brazier: T(K.brazier(), { range: 460 }) }; yield { flame: { geo: K.flame(), kind: 'flame', anim: K.FLAME, user: K.FIRE, glaze: true, sway: 0, grain: 0, rim: 0, shadow: false, range: 520, order: 6 } }; yield { cushions: T(K.cushions(), { range: 420 }) }; for (let i = 0; i < 3; i++) yield { ['crates' + i]: P_(K.crates(i + 1), { range: 420 }) };
  },
  *scatter(A) {
    const { rng, planet: P, s0, s1 } = A, S = P.site, den = P.q.density, side = S.side, B = S.big, here = s => s >= s0 && s < s1, L = s => P.Lat(s), yaw = s => bend(P, s), put = (kind, s, u, o = {}) => { if (here(s)) A.put(kind, s, L(s) + u, { y: PAVED, trans: rng.next(), ...o, yaw: yaw(s) + (o.yaw || 0) }); }, fire = (s, u, y, sc) => { put('brazier', s, u, { y, scale: sc }); put('flame', s, u, { y: y + 1.72 * sc, scale: sc * 1.1 }); };
    // the town, and the wall round it
    for (const h of S.town) if (here(h.s)) A.put(h.type, h.s, h.t, { y: h.y ?? PAVED - .05, yaw: h.yaw, scale: h.sc, sy: h.sy ?? 1, tint: h.col, glow: h.glow, trans: h.w }); yield;
    { const n = Math.round(TAU * S.rad / K.WALL), W = TAU * S.rad / n / K.WALL; for (let i = 0; i < n; i++) { const f = (i + .5) / n * TAU, s = S.mid + S.rad * Math.cos(f), t = S.midT + S.rad * Math.sin(f), open = Math.abs(t - L(s)) < 36 && Math.abs(Math.cos(f)) > .6; if (!open && here(s)) A.put('wall', s, t, { y: PAVED - .1, yaw: Math.atan2(-Math.cos(f), -Math.sin(f)), scale: W, tint: WALLS[1], glow: .55, trans: .37 }); if (i % 5 === 2) { const e = i / n * TAU, a = S.mid + S.rad * Math.cos(e), b = S.midT + S.rad * Math.sin(e); if (here(a) && !(Math.abs(b - L(a)) < 46 && Math.abs(Math.cos(e)) > .6)) { A.put('bastion', a, b, { y: PAVED - .1, tint: WALLS[3], glow: .6, trans: .37 }); if (i % 2) A.put('rib', a, b, { y: PAVED + 15.6, scale: 3.6, tint: TILED[i % 3], trans: hash3(i, 3) }); } } } } yield;
    S.gates.forEach((g, i) => { put('gate', g, 0, { y: PAVED, glow: .9, trans: .52 }); if (here(g)) for (const z of [-1, 1]) A.put('rib', g + zx(yaw(g), z * K.GATETOP.z)[0], L(g) + zx(yaw(g), z * K.GATETOP.z)[1], { y: PAVED + K.GATETOP.y, scale: K.GATETOP.R, tint: TILED[0], trans: .3, yaw: yaw(g) }); for (const u of [-9.6, 9.6]) for (const d of [-10, 10]) if (i || d < 0) fire(g + d, u, PAVED, 1.5); }); yield;
    // the street of the market: stalls down both sides, strings of lanterns overhead
    const [a, b] = S.shops; for (let i = 0; a + i * 5.5 < b; i++) { const s = a + 3 + i * 5.5; if (here(s)) for (const g of [-1, 1]) if (hash3(i, g, P.seed % 97) > .14) put('stall' + Math.floor(hash3(i, g + 5, P.seed % 89) * 8), s, g * 10.9, { yaw: g > 0 ? 0 : PI, glow: 1.15, trans: hash3(i, g, 7) }); else put('crates' + (i % 3), s, g * 11.6, { yaw: hash3(i, 4) * 6 }); }
    for (let i = 0, d = 18.5; a + 5 + i * d < b + 2; i++) { const s = a + 5 + i * d; if (here(s)) { put('garland', s, 0, { y: PAVED + K.MAST - .5, glow: 1.2 }); for (const g of [-1, 1]) { put('mast', s, g * 15); put('banner', s, g * 14.9, { y: PAVED + 9.4, yaw: g * PI / 2, glow: 1.3, trans: hash3(i, g, 3) }); } } } yield;
    // the square: the palace behind its mirror pool on one side, a garden on the other
    const at = (kind, x, z, o = {}) => { const [s, t] = S.spot(x, z); if (here(s)) A.put(kind, s, t, { y: PAVED, trans: .37, ...o, scale: (o.scale || 1) * B, yaw: S.hall.a + (o.yaw || 0) }); }, blaze = (x, z, y, sc) => { at('brazier', x, z, { y, scale: sc }); at('flame', x, z, { y: y + 1.72 * sc * B, scale: sc * 1.1 }); };
    if (here(S.hall.s)) { 
      at('palace', 0, 0, { y: PAVED - .02, glow: 1.05, trans: .52 }); K.DOMES.forEach(([x, y, z, R, rib], i) => at(rib === 1 ? 'rib' : 'onion', x, z, { y: PAVED + y * B, scale: R, tint: hexLin(i === 0 ? '#12a09a' : i < 5 ? '#1c56c4' : i < 9 ? '#e8a02c' : '#12a09a'), trans: i === 0 ? .02 : i < 5 ? .1 : .55 }));
      A.mesh(pool(P, A.ch.org), {}); }
    at('basin', 0, S.pool); for (const x of [-1, 1]) { for (const z of [-1, 1]) blaze(x * 25.5, S.pool + z * 11.4, PAVED + .3 * B, 1.2); for (let i = 0; i < 3; i++) at('cypress', x * (50 + i * 5), -4 + i * 7, { scale: 1.1 / B }); for (let i = 0; i < 4; i++) at('palm' + i % 3, x * (30.5 + (i & 1) * 5), S.pool - 8 + i * 6, { scale: 1 / B, y: PAVED - .2, yaw: i * 2 }); }
    if (here(S.pal)) { put('fountain', S.pal, -side * 31, { scale: 1.25, trans: .52, glow: .9 }); put('jets', S.pal, -side * 31, { scale: 1.25 }); }
    { const [q0, q1] = S.sq, g = -side; for (const u of [15, 47]) for (let s = q0 + 8; s < q1 - 6; s += 9.5) if (Math.abs(s - S.pal) > 11) put('cypress', s, g * u, { scale: .85 + .2 * hash3(s | 0, u) }); for (const u of [18.5, 43.5]) for (let s = q0 + 11; s < q1 - 8; s += 9.5) if (Math.abs(s - S.pal) > 12) put('roses' + (s & 1), s, g * u); for (const d of [-1, 1]) for (const u of [24, 38]) { const s = S.pal + d * (q1 - q0) * .29; put('palm' + (u & 1), s, g * u, { y: PAVED - .2 }); put('cushions', s + d * 5, g * (u + 3), { yaw: d }); fire(s - d * 7, g * u, PAVED, 1.1); } } yield;
    // the rock, and what is in it
    { const m = (S.door[0] + S.door[1]) / 2, y = P.Hat(m), at = (kind, x, z, o = {}) => { const a = yaw(m), c = Math.cos(a), n = Math.sin(a); A.put(kind, m + x * c + z * n, L(m) - x * n + z * c, { trans: .52, ...o, y: y + (o.y || 0), yaw: a + (o.yaw || 0) }); }; if (here(m)) { at('cliff', 0, 0, { glow: 0 }); at('front', 0, 0, { glow: .55 }); at('rear', 0, 0, { glow: .8, yaw: PI }); at('chamber', 0, 0, { glow: 1.3 }); yield; yield* hoard(at, new Rng(P.seed + 5), den); } } yield;
    // the people of the street, the square and the gates. What they do comes from the tens of the phase: see PEOPLE
    { const soul = (kind, s, u, mode, o = {}) => put(kind, s, u, { phase: mode * 10 + rng.range(.02, 9.98), glow: .9, scale: (kind[0] === 'c' ? SMALL : 1) * rng.range(.94, 1.06), ...o }), any = () => rng.pick(['man0', 'man0', 'man1', 'man2', 'man3', 'woman0', 'woman0', 'woman1', 'woman2', 'child0', 'child1']), [g0, g1] = S.gates, out = u => u > 0 ? PI / 2 : -PI / 2; // out: with their backs to the train
      for (let i = 0; i < 1.35 * (b - a) * den; i++) { const s = rng.range(a - 6, b + 4), g = rng.sign(), q = rng.next(); if (!here(s)) continue; if (q < .55) soul(any(), s, g * rng.range(5.9, 8.3), 0, { yaw: g > 0 ? PI / 2 + rng.range(-1, 1) : -PI / 2 + rng.range(-1, 1) }); else if (q < .80) soul(any(), s, g * rng.range(5.7, 8.2), 1, { yaw: rng.chance(.5) ? 0 : PI }); else if (q < .94) soul(any(), s, g * rng.range(8.0, 8.8), 6, { yaw: -out(g) + rng.range(-.5, .5) }); else soul(rng.pick(['child0', 'child1']), s, g * rng.range(5.6, 7), 4, { yaw: out(g) }); } yield;
      const [q0, q1] = S.sq, far = -side; for (let i = 0; i < .95 * (q1 - q0) * den; i++) { const s = rng.range(q0 - 4, q1), u = far * rng.range(6, 26), q = rng.next(); if (here(s)) soul(any(), s, u, q < .5 ? 0 : q < .85 ? 1 : 6, { yaw: rng.range(0, TAU) }); } for (let i = 0; i < .5 * (q1 - q0) * den; i++) { const s = rng.range(q0 - 4, q1), u = side * rng.range(6, 9.5), q = rng.next(); if (here(s)) soul(any(), s, u, q < .6 ? 0 : 1, { yaw: q < .6 ? out(u) : rng.chance(.5) ? 0 : PI }); }
      // at the gates: long horns outside, guards inside. On the palace balcony: the family
      for (const [g, d, k, m] of [[g0, -14, 'man5', 5], [g1, -12, 'man4', 8]]) for (let i = 0; i < 4; i++) for (const u of [-1, 1]) if (i || k === 'man5') soul(k, g + d - i * 2.4, u * (6.3 + (k === 'man5' ? i * .5 : 0)), m, { yaw: u > 0 ? PI / 2 + .5 : -PI / 2 - .5, scale: 1.12 }); [['man0', -2.4, 1.5, 0], ['woman0', -.6, 1.5, 0], ['child1', .8, 1.05, 4], ['child0', 2.0, 1.0, 0], ['man4', -4, 1.4, 8], ['man4', 3.9, 1.4, 8]].forEach(([k, x, sc, m], i) => at(k, x, 10.5, { y: PAVED + 11.05 * B, scale: sc / B, yaw: PI / 2, phase: m * 10 + 1 + i * 1.3, glow: 1, trans: .1 + i * .13 })); for (const x of [-7, 7]) for (let i = 0; i < 3; i++) at('man4', x, -8.4 + i * 3.2, { y: PAVED + (.6 + i * 1.09) * B, scale: 1.15, yaw: PI / 2, phase: 81 + i, glow: 1 });
      // acts: a juggler, a piper with a rope that climbs by itself, a teller of tales
      const act = (s, u, f) => { if (here(s)) f(s, u, u > 0 ? PI / 2 : -PI / 2); }; for (const [s, u] of [[a + 26, -7.4 * side], [q0 + 26, -12 * side]]) act(s, u, (s, u, y) => { put('man1', s, u, { phase: 31.5, glow: 1, yaw: y }); put('balls', s, u, { yaw: y, phase: s % 7 }); }); for (const [s, u] of [[(a + b) / 2 + 10, 7.6 * side], [q0 + 50, -13 * side]]) act(s, u, (s, u, y) => { put('rope', s, u, { yaw: y, phase: 1, glow: 1 }); put('man6', s + 2.1, u, { phase: 51.2, glow: 1, yaw: y + 1.2 }); put('man3', s - 2, u, { phase: 61.2, glow: 1, yaw: y - 1 }); });
      act(S.pal - 22, far * 29, (s, u) => { put('cushions', s, u, { scale: 1.1 }); put('man3', s, u, { y: PAVED + .35, phase: 21.1, glow: 1, yaw: out(u) }); for (let i = 0; i < 9; i++) { const e = -.9 + i * .22; soul(rng.pick(['child0', 'child1', 'woman0', 'man0']), s + Math.sin(e) * 4.6, u - Math.sign(u) * Math.cos(e) * 4.6, 2, { yaw: -out(u) + e * Math.sign(u) }); } }); for (let i = 0; i < 6; i++) put('peacock', q0 + 14 + i * (q1 - q0 - 24) / 6, far * (17 + (i % 3) * 9), { scale: 1.75, phase: i * 1.9 + .3, yaw: out(-far) }); } yield;
    { const s = S.nest; if (here(s)) A.put('nest', s, L(s) - side * 47, { lift: -4.5, yaw: 0, trans: .5, glow: 0 }); }
    // out in the sand: palms round the lagoons, and tents under them
    for (let i = 0; i < 260 * den; i++) { const s = rng.range(s0, s1), t = rng.next() * 2 - 1, T = Math.sign(t) * (14 + 330 * t * t), D = star(s, T, P.R), w = rng.next(); if (inside(P, s, T) > -16 || rock(P, s, T, 26) > .02 || Math.abs(T - L(s)) < 13) continue; if (D > -24 && D < -7 && w < .5 && A.h(s, T) > WATER + .5) A.put('palm' + rng.int(0, 2), s, T, { lift: -.25, yaw: rng.range(0, TAU), scale: rng.range(.8, 1.25) }); }
    for (const c of S.camps) if (here(c.s)) { const h = A.h(c.s, c.t); A.put('tent' + c.k, c.s, c.t, { lift: -.05, yaw: c.yaw, glow: 1.1, trans: c.w }); }
  }
};
