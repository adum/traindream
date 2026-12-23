import * as THREE from 'three';
import { fbm3, sstep, lerp, clamp, TAU, PI } from '../lib/math.js';
import * as K from './oddkit.js';
import * as F from './oddfolk.js';
import { Strangers } from './strangers.js';

// ---- The land is one great thumbprint. Every ridge follows a line of a single smooth function, a sum of a few long waves, and
// the ground shader works out the very same function, so paint and shape agree. The same print is there twice: ridges you could
// step over beside the line, and the ones eight times as big that make the hills.
// [wavelength in metres, how many ridges it moves them by, direction in degrees, phase]
const PRINT = [[560, 2.6, 20, .13], [430, 1.5, 100, .41], [330, 1.0, 155, .77], [270, .75, 62, .29], [210, .4, 118, .93]].map(([l, a, d, p]) => { const w = TAU / l, c = Math.cos(d * PI / 180), s = Math.sin(d * PI / 180); return [c * .973 * w, -c * .23 * w, s * w, p * TAU, a]; });
const BIG = 1 / 8.6, SHIFT = [900, 350, -500]; // the big print, and where on the small one it is read from
const print = (x, y, z) => { let f = 0; for (const w of PRINT) f += w[4] * Math.sin(x * w[0] + y * w[1] + z * w[2] + w[3]); return f; };
const crest = f => .5 + .5 * Math.cos(TAU * f), rise = f => Math.pow(crest(f), .62);
const PRINT_GL = `
float print(vec3 p,out vec3 g){ float f=0.,a; g=vec3(0.); ${PRINT.map(w => `a=dot(p,vec3(${w.slice(0, 3).map(v => v.toFixed(8)).join(',')}))+${w[3].toFixed(5)}; f+=${w[4].toFixed(3)}*sin(a); g+=${w[4].toFixed(3)}*cos(a)*vec3(${w.slice(0, 3).map(v => v.toFixed(8)).join(',')});`).join(' ')} return f; }`;

const at3 = (P, s, t) => { const a = s / P.R, b = t / P.R, c = Math.cos(b); return [Math.sin(a) * c * P.R + P.off[0], Math.cos(a) * c * P.R + P.off[1], Math.sin(b) * P.R + P.off[2]]; };
const POOLS = 13, MOUNDS = 18, SEAS = 7;

function plan(P, r) {
  const k = P.ride, side = r.sign(), L = s => P.latRaw(s), S = P.site = { side, flip: side }, f0 = (s, t) => print(...at3(P, s, t));
  S.knot = Math.max(190, k * .165); S.fall = Math.max(S.knot + 165, k * .425); S.stride = Math.max(S.fall + 162, k * .575); const c = S.fall, q = L(c);
  // where the animals go, in metres from the line. Hoops roll along one side as far as the pools; the Copycat lies in wait in the hills on the other side, from `den` to `lair`, and comes galloping down between `from` and `with`
  S.den = c + 72; S.lair = c + 148; S.from = S.stride + 26; S.with = S.stride + 172;
  S.roll = c - 232; S.copy = s => 14.5 + 92 * (1 - sstep(S.from, S.with, s)); S.lane = (s, o) => { let d = 1e3; if (s > 120 && s < c - 60) d = Math.abs(o * side - 14.5) - 6.5 + Math.max(0, 170 - s, s - c + 90); if (s > S.den - 12 && s < k * .98) d = Math.min(d, Math.abs(-o * side - S.copy(s)) * .77 - 4.6); return d; };
  S.room = (s, o) => { let d = S.lane(s, o); if (Math.abs(s - S.stride - 20) < 64) for (const x of [32, 38]) d = Math.min(d, Math.abs(Math.abs(o) - x) - 2.6); return d; }; // and where the strider sets its feet
  // the pools the line goes over, and small ones here and there beside it
  const near = [[-46, 12, 50], [40, -16, 58], [-4, 78, 42], [16, -94, 46], [98, 42, 34], [-106, -46, 30]].map(([ds, dt, r0]) => [c + ds, q + side * dt, r0]), F = Math.round(f0(c, q)) + .5; S.pools = near.map(p => [...p, F]);
  const clear = (s, t, d) => S.pools.every(p => Math.hypot(p[0] - s, p[1] - t) > p[2] + d + 8) && Math.abs(s - S.knot) > d + 62 && S.room(s, t - L(s)) > d + 4;
  for (let i = 0; i < 300 && S.pools.length < POOLS; i++) { const s = r.range(70, k - 60), d = r.range(9, 17), t = L(s) + r.sign() * r.range(d + 13, 84); if (clear(s, t, d + 16)) S.pools.push([s, t, d, Math.round(f0(s, t)) + .5]); }
  // round hills. The ones round the place where the line takes off are not hills at all: see Strangers
  S.mounds = []; const add = (s, t, R, wake) => { if (S.mounds.length < MOUNDS && clear(s, t, R * 1.5) && S.mounds.every(m => Math.hypot(m.s - s, m.t - t) > (m.R + R) * 1.7)) S.mounds.push({ s, t, R, wake, h: 0, F: Math.round(f0(s, t)) }); };
  for (const [a, d, R] of [[.80, 58, 14], [.845, -52, 12], [.885, 92, 21], [.925, -88, 19], [.955, 50, 11.5], [.985, -50, 13], [1.03, 118, 26], [1.045, -124, 24], [1.09, 58, 15], [1.10, -62, 16]]) add(k * a, L(k * a) + side * d, R, true);
  for (const [a, d, R] of [[.07, -56, 12], [.27, 60, 13], [.33, -74, 17], [.56, 56, 11], [.70, -84, 18]]) for (let i = 0; i < 5; i++) { const n = S.mounds.length; add(k * a + i * 9 * (i & 1 ? 1 : -1), L(k * a) + side * d * (1 + i * .12), R, false); if (S.mounds.length > n) break; }
  for (const m of S.mounds) m.h = 2.6 + 1.4 * fbm3(...at3(P, m.s, m.t).map(v => v / 240), 2);
  // round seas, far off to the side and on the rest of the globe
  S.seas = []; for (const [s, t, a] of [[k * .3, 1050, 230], [k * .75, -1350, 330], [-900, -760, 200], [k + 1100, 980, 260], [-2300, 1500, 420], [k + 2700, -1500, 460], [k * .5, 3100, 520]]) { const p = at3(P, s, side * t); S.seas.push([(p[0] - P.off[0]) / P.R, (p[1] - P.off[1]) / P.R, (p[2] - P.off[2]) / P.R, a]); }
  return S;
}
// How far from the edge of the nearest pool: less than nothing is in it
const shore = (S, s, t) => { let d = 1e4, F = 0; for (const p of S.pools) { const e = Math.hypot(p[0] - s, p[1] - t) - p[2]; if (e < d) { d = e; F = p[3]; } } return [d, F]; };

export default {
  id: 'odd', name: 'Stranger Still', biome: 'Alien planet', line: 'Nobody here has ever seen a train', R: 3000, works: Strangers,
  sky: { zen: '#12505f', mid: '#6cc09c', hor: [.92, .96, .30], glow: [.60, .50, .14], glowPow: 9, dens: .95, H: 74, fog: 1 / 2300, horW: 3.6, night: .04, fogMax: .93 },
  light: { key: { az: -56, el: 33, col: '#fff0c2', i: 2.45 }, sky: '#a5dcc4', skyI: .62, gnd: '#9a6cc0', gndI: .50 },
  sun: { col: [1, .95, .70], size: .9992 }, moons: [{ az: 21, el: 6.5, size: .150, col: '#fff2d2', i: 1, eye: true }, { az: -30, el: 17, size: .020, col: '#ffffff', i: 1.4 }],
  grade: { exposure: 1.0, sat: 1.12, con: 1.05, lift: [.010, .004, .018], gain: [1.01, 1, .99] }, rays: .12, dark: .10, dust: [.80, .62, .84],
  motes: [{ n: 240, box: [110, 60, 110], size: [.05, .15], c0: [.55, 1, .95], c1: [1, .80, .62], vel: [.3, 1.5, .2], swirl: 1.1, al: .8, shape: 3 }],
  water: 0, waterLook: { shallow: [.16, .62, .56], deep: [.010, .19, .27], farA: [.06, .50, .48], farB: [.012, .15, .25], clarity: .20, ripple: .075, foam: 0, glow: .10, glowCol: [.05, .60, .55], mirror: .88, base: .22, bend: .016 }, mirrorAt: (s, P) => s > P.site.fall - 270 && s < P.site.fall + 205,
  wiggle: 32, smooth: 64, lift: 1.5, minTrack: 2.5, bridgeAt: 4.4, ballast: '#e6cfc4', ballastB: '#b99aa8', sleeper: '#3d2a55', ramp: ['#f6e6d4', '#ff6f4d'],
  view: { el: .235, rise: 8.6, at: (sp, P) => { const S = P.site, up = (a, b, c, d) => sstep(a, b, sp) * (1 - sstep(c, d, sp)); return Math.max(up(S.knot - 190, S.knot - 60, S.knot + 50, S.knot + 110), up(S.fall - 190, S.fall - 80, S.fall + 80, S.fall + 170), up(S.stride - 190, S.stride - 90, S.stride + 50, S.stride + 110)); } },
  site: plan,
  height(s, t, x, y, z, P) {
    const S = P.site, d = Math.abs(t - P.latRaw(s)), at = Math.abs(t), mid = s - P.ride * .5; let h = 2.7 + 1.5 * fbm3(x / 240, y / 240, z / 240, 2), D = 1e4, F = 0;
    const close = at < 560 && s > -400 && s < P.ride + 400; if (close) [D, F] = shore(S, s, t);
    // the small ridges, bent into rings round pools and hills
    if (!P.coarse) { const a = lerp(.7, 3.1, sstep(8, 58, d)) * (1 - sstep(100, 180, d)) * (close ? .12 + .88 * sstep(-2, 9, S.lane(s, t - P.latRaw(s))) : 1); if (a > 0) { let f = print(x, y, z), k = 1 - sstep(4, 52, D), hill = 0; if (k > 0) f = lerp(f, F + D / 15, k); if (close) for (const m of S.mounds) { const e = Math.hypot(m.s - s, m.t - t) - m.R; if (e < m.R * 1.9) { const w = 1 - sstep(m.R * .3, m.R * 1.9, e); f = lerp(f, m.F + .5 + Math.max(e, -2) / 13, w); hill = Math.max(hill, 1 - sstep(-3, 2, e)); } } h += a * rise(f) * sstep(-1, 14, D) * (1 - hill); } }
    // the big ones. In some parts of the globe the ground is low enough for the sea to stand between them
    const far = sstep(95, 420, at) + sstep(P.ride + 420, P.ride + 1300, s) + sstep(-420, -1300, s), arc = Math.hypot(mid, t);
    if (far > 0) { const w = Math.min(1, far), f = print(x * BIG + SHIFT[0], y * BIG + SHIFT[1], z * BIG + SHIFT[2]), low = sstep(.02, .30, fbm3(x / 1500 + 4, y / 1500, z / 1500, 2)); h += w * ((62 + 40 * fbm3(x / 900, y / 900 + 5, z / 900, 2)) * rise(f) * (1 - .85 * sstep(2400, 4600, arc)) - 13 * low); }
    if (at > 300 || s < -200 || s > P.ride + 200) for (const q of S.seas) { const u = (x - P.off[0]) / P.R - q[0], v = (y - P.off[1]) / P.R - q[1], w = (z - P.off[2]) / P.R - q[2], e = Math.sqrt(u * u + v * v + w * w) * P.R - q[3]; if (e < 90) h = lerp(e < 0 ? Math.max(-26, e * .22) : e * .05, h, sstep(0, 90, e)); }
    if (D < 17) h = D < 0 ? Math.max(-7.5, D * .36) : lerp(.22 * Math.min(D, 3.2), h, sstep(1.5, 17, D));
    return h;
  },
  uniforms(P) {
    const S = P.site, v4 = a => new THREE.Vector4(...a), fill = (list, n) => Array.from({ length: n }, (_, i) => v4(list[i] || [0, 0, 0, 0]));
    return { uPool: { value: fill(S.pools, POOLS) }, uMound: { value: fill(S.mounds.map(m => [m.s, m.t, m.R, m.F]), MOUNDS) }, uSeas: { value: fill(S.seas.map(q => [q[0], q[1], q[2], q[3]]), SEAS) }, uOdd: { value: v4([P.ride, 0, 0, 0]) } };
  },
  ground: `
uniform vec4 uPool[${POOLS}]; uniform vec4 uMound[${MOUNDS}]; uniform vec4 uSeas[${SEAS}]; uniform vec4 uOdd;` + PRINT_GL + `
// The crust round a pool: cream at the water, then yellow, orange and rust, out to e of 1
vec3 crust(float e){ vec3 c=mix(vec3(.86,.80,.62),vec3(.93,.66,.10),smoothstep(.06,.20,e)); c=mix(c,vec3(.86,.27,.03),smoothstep(.24,.44,e)); return mix(c,vec3(.36,.060,.035),smoothstep(.54,.86,e)); }
void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
  vec3 P=up*uAir.R+uOff, g1, g2; vec4 a=nz(p*.017), b=nz(p*.11), c=nz(p*.0031), e4=nz(p*.47); float f1=print(P,g1), f2=print(P*${BIG.toFixed(6)}+vec3(${SHIFT.map(v => v.toFixed(1)).join(',')}),g2); g2*=${BIG.toFixed(6)};
  float D=1e4, dome=0., mid=length(vec2(st.x-uOdd.x*.5,st.y));
  if(abs(st.y)<560.&&st.x>-400.&&st.x<uOdd.x+400.){
    float F=0.; for(int i=0;i<${POOLS};i++){ vec4 q=uPool[i]; if(q.z<1.) continue; float e=length(st.xy-q.xy)-q.z; if(e<D){ D=e; F=q.w; } }
    f1=mix(f1,F+D/15.,1.-smoothstep(4.,52.,D));
    for(int i=0;i<${MOUNDS};i++){ vec4 q=uMound[i]; if(q.z<1.) continue; float e=length(st.xy-q.xy)-q.z; if(e>q.z*1.9) continue; f1=mix(f1,q.w+.5+max(e,-2.)/13.,1.-smoothstep(q.z*.3,q.z*1.9,e)); dome=max(dome,1.-smoothstep(-3.,2.,e)); }
  }
  // the small print, down to the pixel, and then the average of it
  float pw=fwidth(D), w1=fwidth(f1), aa=1.-smoothstep(.22,.62,w1), c1=.5+.5*cos(6.2831853*f1), id=floor(f1+.5), tone=h11(id*7.13+3.7);
  vec3 groove=vec3(.036,.013,.080), flank=vec3(.150,.055,.265), top=mix(vec3(.56,.23,.50),vec3(.80,.33,.30),smoothstep(.45,.85,tone)); top=mix(top,vec3(.36,.20,.60),smoothstep(.25,.05,tone));
  vec3 alb=mix(groove,flank,smoothstep(.0,.30,c1)); alb=mix(alb,top,smoothstep(.42,.98,c1)*(.70+.5*b.x)); vec3 mean=mix(vec3(.255,.112,.330),vec3(.32,.14,.30),smoothstep(.4,.6,a.x));
  alb=mix(mean,alb,aa);
  // finer lines still along every ridge, close by
  float f3=f1*7., w3=w1*7., k3=(1.-smoothstep(.18,.55,w3))*aa; if(k3>0.){ float c3=.5+.5*cos(6.2831853*f3); alb*=mix(1.,mix(.62,1.12,smoothstep(.10,.55,c3)),k3); g.nrm+=g1*sin(6.2831853*f3)*k3*4.2; }
  // the big print
  float w2=fwidth(f2), a2=1.-smoothstep(.22,.62,w2), c2=.5+.5*cos(6.2831853*f2), far=clamp(smoothstep(95.,420.,abs(st.y))+smoothstep(uOdd.x+420.,uOdd.x+1300.,st.x)+smoothstep(-420.,-1300.,st.x),0.,1.);
  vec3 big=mix(vec3(.030,.030,.090),vec3(.205,.080,.300),smoothstep(.02,.42,c2)); big=mix(big,mix(vec3(.80,.44,.60),vec3(.92,.56,.42),smoothstep(.45,.60,c.x)),smoothstep(.50,1.,c2)*.85);
  alb=mix(alb,mix(vec3(.30,.14,.34),big,a2)*(.78+.44*mix(.5,c1,aa)),far*.86);
  { vec3 l=uPri_dir(), s2=g2-up*dot(g2,up); float flat2=smoothstep(2000.,4400.,mid); alb*=1.+clamp(dot(s2,l)*sin(6.2831853*f2)*230.,-.75,.75)*a2*far*(.25+.6*flat2); vec3 s1=g1-up*dot(g1,up); float gone=smoothstep(70.,140.,st.z); alb*=1.+clamp(dot(s1,l)*sin(6.2831853*f1)*13.,-.55,.55)*aa*gone; }
  alb*=.84+.32*b.x;
  // crusts round the pools, and the same a hundred times wider round the seas
  float sea=1e4; for(int i=0;i<${SEAS};i++) sea=min(sea,distance(up,uSeas[i].xyz)*uAir.R-uSeas[i].w);
  float e1=(D+(a.x-.5)*7.+(b.x-.5)*2.4)/21., e2=(sea+(c.x-.5)*70.+(a.x-.5)*22.)/190.; float in1=smoothstep(1.,.72,e1), in2=smoothstep(1.,.72,e2);
  if(in1>0.){ vec3 cr=crust(max(e1,0.)); float st1=sin(D*2.3+b.x*3.); cr*=1.+.16*st1*(1.-smoothstep(.5,1.4,pw)); cr=mix(cr,vec3(.42,.80,.70),smoothstep(.02,-.10,e1)); alb=mix(alb,cr*(.86+.28*e4.x),in1); g.nrm*=1.-in1*.7; g.rough=mix(.9,.42,smoothstep(.45,.0,e1)); }
  if(in2>0.) alb=mix(alb,mix(crust(max(e2,0.)),vec3(.30,.72,.64),smoothstep(.02,-.06,e2)),in2*.94);
  alb=mix(alb,flank*.8,dome*.6);
  g.alb=alb; g.ao=.62+.38*smoothstep(.0,.5,mix(.6,c1,aa)); g.nrm+=(b.xyw-.5)*.20+(e4.yxw-.5)*.20; g.trans=.10; }`,
  *models() { yield* K.models(); yield* F.models(); },
  *scatter(A) { yield* K.scatter(A, this, shore); }
};
