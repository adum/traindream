import * as THREE from 'three';
import { fbm3, sstep, lerp, clamp, smin, Rng, TAU, PI } from '../lib/math.js';
import * as K from './cellkit.js';
import * as F from './cellfolk.js';
import { Microbes } from './microbes.js';

// ---- The whole globe is a light table with 42 dishes standing on it, at the corners and the middles of the edges of an icosahedron.
// Ours is an edge that lies along the line, so there is a dish ahead of it and a dish behind. In planet space
const DISHES = 42, RAD = 806, TABLE = 1.4, AGAR = 2.9, POOL = -5;
const CORNERS = (() => { const g = (1 + Math.sqrt(5)) / 2, v = []; for (const a of [-1, 1]) for (const b of [-g, g]) v.push([0, a, b], [a, b, 0], [b, 0, a]); const out = v.map(p => p), e = 2.01; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.hypot(...v[i].map((x, n) => x - v[j][n])) < e) out.push(v[i].map((x, n) => (x + v[j][n]) / 2)); return out.map(p => { const l = Math.hypot(...p); return p.map(x => x / l); }).sort((a, b) => b[2] - a[2]); })();
// what grows in the other dishes: 0 streaks, 1 a lawn with discs of paper, 2 moulds, 3 blood, 4 confetti, 5 branches, 6 algae, 7 a face
const KINDS = [9, 4, 3, 2, 1, 6, 0, 5, 3, 1, 2, 4, 6, 0, 3, 5, 1, 2, 7, 4, 3, 6, 1, 0, 5, 2, 4, 3, 6, 1, 0, 2, 5, 3, 4, 1, 6, 2, 0, 3, 5, 4];

function plan(P, r) {
  const k = P.ride, side = r.sign(), L = s => P.latRaw(s), S = P.site = { side, flip: side, mid: k / 2, rad: Math.min(RAD, k / 2 + 116) };
  // the dishes, as directions from the middle of the planet
  const th = S.mid / P.R, c = [Math.sin(th), Math.cos(th), 0], f = [Math.cos(th), -Math.sin(th), 0]; S.dishes = CORNERS.map((p, i) => [0, 1, 2].map(j => p[2] * c[j] + p[1] * f[j] + (j === 2 ? p[0] : 0)).concat(KINDS[i] + .05 + .9 * r.next()));
  // where things happen
  S.drop = Math.max(150, k * .168); S.oars = [Math.max(150, k * .185), Math.max(265, k * .315)]; S.gulp = Math.max(372, k * .425); S.half = 78; S.bear = Math.max(498, k * .575); S.zip = [Math.max(590, k * .672), Math.max(590, k * .672) + 128]; S.pool = (S.zip[0] + S.zip[1]) / 2;
  // sheets of growth: [from, to, middle, half its width]
  S.lawn = [S.oars[0] + 40, S.gulp + 96, side * 40, 330]; S.mould = [S.gulp + 104, S.zip[0] - 26, 0, 300]; S.jade = [S.zip[1] + 62, k + 40, 0, 420];
  // big diatoms standing by the line like the windows of a church: [place, metres to the side, size, which, colour]
  S.roses = [[S.zip[1] + 78, side * 19, 4.4, 0, 0], [S.zip[1] + 116, -side * 21, 4.9, 2, 2], [S.zip[1] + 158, side * 17, 3.9, 0, 4], [S.zip[1] + 204, -side * 18, 4.6, 0, 3], [S.zip[1] + 252, side * 27, 5.2, 2, 1]].filter(o => o[0] < k + 60);
  // discs of paper with a drug in them, and how far round them nothing will grow. Two of them lie where we can read them, on the side where nobody is rowing
  const clear = f => lerp(S.oars[0], S.gulp - 112, f); S.discs = [[S.gulp - 128, -side * 66, 11, 40], [clear(.36), side * 25, 11.5, 27], [clear(.80), side * 46, 13, 42], [S.gulp + 40, -side * 128, 12, 52], [S.oars[1] + 10, -side * 170, 13, 60]].map(([s, o, a, b]) => [s, L(s) + o, a, b]);
  // how much room there is s along and o to the side of the line, once the big ones have had theirs: the drop, the slippers' water, the amoeba, the bear's path
  S.room = (s, o) => { let d = Math.hypot(s - S.drop, o - side * 30) - 20; if (s > S.oars[0] - 90 && s < S.oars[1] + 90) d = Math.min(d, Math.abs(-o * side - 30) - 19); if (Math.abs(s - S.gulp) < S.half + 34) d = Math.min(d, Math.abs(o) - 31); if (s > S.bear - 110 && s < S.zip[0] + 10) d = Math.min(d, Math.abs(o * side - 28) - 15); if (s > S.zip[0] - 26 && s < S.zip[1] + 26) d = Math.min(d, Math.abs(o) - 15); return d; };
  return S;
}
const box = (z, s, t, soft) => sstep(z[0] - soft, z[0] + soft, s) * (1 - sstep(z[1] - soft, z[1] + soft, s)) * (1 - sstep(z[3] - soft, z[3] + soft, Math.abs(t - z[2])));
// metres inside the wall of our dish (less than nothing: outside), and to the edge of the pool
const inside = (P, s, t) => P.site.rad - P.R * Math.acos(clamp(Math.cos((s - P.site.mid) / P.R) * Math.cos(t / P.R), -1, 1));
export const shore = (P, s, t) => { const S = P.site, a = (s - S.pool) / 84, b = (t - P.latRaw(S.pool)) / 104, w = Math.atan2(b, a), f = Math.hypot(a, b); return (f - 1 - .07 * Math.sin(w * 3 + 1) - .05 * Math.sin(w * 5 + P.seed % 7)) * 90; };

export default {
  id: 'petri', name: 'Culture Shock', biome: 'Petri dish', line: 'You are now very, very small', R: 3000, works: Microbes,
  sky: { zen: '#1f8aa0', mid: '#86d0c2', hor: [1.0, .84, .50], glow: [.60, .46, .22], glowPow: 7, dens: .95, H: 90, fog: 1 / 2900, horW: 3.2, night: .30, fogMax: .90 },
  light: { key: { az: -48, el: 44, col: '#fff6e0', i: 1.45 }, sky: '#bfeae6', skyI: .50, gnd: '#ffd27e', gndI: .95 },
  sun: { col: [1, .97, .86], size: .9990 }, moons: [],
  grade: { exposure: 1.0, sat: 1.14, con: 1.05, lift: [.012, .010, .006], gain: [1.01, 1, .98] }, rays: .10, dark: .06, dust: [.95, .86, .66], steam: [.62, .78],
  motes: [{ n: 260, box: [110, 60, 110], size: [.05, .16], c0: [1, .95, .80], c1: [.75, 1, .95], vel: [.35, .5, .2], swirl: 1.6, al: .7, shape: 3 }],
  water: POOL, waterLook: { shallow: [.26, .80, .72], deep: [.010, .34, .42], farA: [.20, .74, .68], farB: [.02, .38, .45], clarity: .16, ripple: .05, foam: 0, glow: .05, glowCol: [.2, .8, .7], mirror: .86, base: .20, bend: .016 }, mirrorAt: (s, P) => s > P.site.zip[0] - 250 && s < P.site.zip[1] + 90,
  // straight on, down the middle, inside of the amoeba, and from higher up over the ladder
  view: { az: .05, square: (s, P) => { const a = P.site.gulp; return .9 * sstep(a - 150, a - 60, s) * (1 - sstep(a + 120, a + 190, s)); }, el: .50, rise: 1.5, at: (s, P) => { const z = P.site.zip; return sstep(z[0] - 90, z[0] + 10, s) * (1 - sstep(z[1] + 20, z[1] + 90, s)); } },
  wiggle: 30, smooth: 60, lift: 1.4, minTrack: AGAR, bridgeAt: 4.4, ballast: '#ffd27a', ballastB: '#e89a4a', sleeper: '#8a3b5c', ramp: ['#e8fbff', '#ff7a9c'],
  site: plan,
  height(s, t, x, y, z, P) {
    const e = inside(P, s, t); let h = TABLE; if (e > 0) {
      h = AGAR + 1.1 * (fbm3(x / 170, y / 170, z / 170, 2) - .1); const at = Math.abs(t); if (at > 90) h += sstep(90, 420, at) * 9 * Math.max(0, fbm3(x / 260 + 7, y / 260, z / 260, 2) + .12);
      const D = Math.abs(s - P.site.pool) < 160 && at < 260 ? shore(P, s, t) : 99; if (D < 22) h = D < 0 ? Math.max(POOL - 6, POOL + 1.1 + D * .42) : lerp(POOL + 1.1 + .9 * D, h, sstep(1, 10, D));
    }
    return h;
  },
  mask(s, t, h, P, m) { const S = P.site; if (Math.abs(s - S.mid) > S.rad || Math.abs(t) > S.rad) return; m[0] = box(S.lawn, s, t, 46); m[1] = box(S.mould, s, t, 40); m[2] = box(S.jade, s, t, 60); },
  uniforms(P) { const S = P.site, v4 = a => new THREE.Vector4(...a); return { uDish: { value: S.dishes.map(v4) }, uPet: { value: v4([S.mid, S.rad, S.side, P.seed % 100]) }, uDisc: { value: S.discs.map(v4) } }; },
  ground: `
uniform vec4 uDish[${DISHES}]; uniform vec4 uPet; uniform vec4 uDisc[5];
// round spots strewn on a grid. x: how much of one is here, y: which it is, z: how far out from its middle
vec3 dots(vec2 q,float cell,float fill,float sd){ vec2 u=q/cell, w2=fwidth(u), i=floor(u), h=h22(i+sd*17.3); float n=h21(i*1.7+sd*5.1), r=mix(.07,.25,n*n), d=length(u-i-.5-(h-.5)*.46), w=max(w2.x,w2.y)*.7+.004; return h21(i+3.3+sd*9.)>fill?vec3(0.,n,9.):vec3(1.-smoothstep(r-w,r+w,d),n,d/r); }
// the track of a wire loop that has been drawn to and fro: metres from it
float zig(vec2 q,float len,float amp){ float t=abs(fract(q.x/len)-.5)*2.; return abs(q.y-(t-.5)*2.*amp)/sqrt(1.+pow(4.*amp/len,2.)); }
vec2 turn(vec2 q,float a){ float c=cos(a), s=sin(a); return vec2(c*q.x+s*q.y,c*q.y-s*q.x); }
vec3 candy(float n){ n=fract(n)*5.; return n<1.?vec3(.90,.13,.16):(n<2.?vec3(.98,.80,.52):(n<3.?vec3(.36,.05,.42):(n<4.?vec3(.96,.42,.05):vec3(.05,.42,.46)))); }
// a round mould of radius R seen at q from its middle: white hem, then rings, then spores
vec3 mould(vec2 q,float R,float sd,vec3 spore){ float r=length(q)/R, a=atan(q.y,q.x), f=.5+.5*sin(a*floor(9.+sd*8.)+sin(r*7.+sd*9.)*1.2), ring=.5+.5*cos(r*(26.+10.*sd)); vec3 c=mix(spore*.55,spore,smoothstep(.0,.45,r)); c=mix(c,spore*1.5+.05,ring*.45); c*=mix(1.,.62+.5*f,smoothstep(.1,.4,r)*.8); return mix(c,vec3(.90,.90,.84),smoothstep(.74,.92,r)); }
// what is in a dish of one of the kinds, q metres from its middle. The last number says how thick the growth is
vec4 culture(float kind,float sd,vec2 q,float R){
  float r=length(q)/R; vec3 c; float th=0.;
  if(kind<1.){ c=vec3(.90,.60,.20); vec2 a=turn(q,sd*6.28); float d1=zig(a+vec2(0.,R*.52),R*.085,R*.20), d2=zig(turn(a,1.9)+vec2(0.,R*.55),R*.12,R*.24), d3=zig(turn(a,3.9)+vec2(R*.06,R*.40),R*.20,R*.34), w=fwidth(q.x)+fwidth(q.y); vec3 g=dots(q,17.,.95,sd), col=candy(sd*7.); float k=(1.-smoothstep(5.,12.+w,d1))+(1.-smoothstep(2.,8.+w,d2))*mix(.45,1.,g.x)+(1.-smoothstep(1.,9.+w,d3))*g.x; k=min(k,1.)*smoothstep(.95,.90,r); c=mix(c,col,k*.92); th=k; }
  else if(kind<2.){ vec3 lawn=mix(vec3(.30,.05,.36),vec3(.62,.12,.10),step(.5,sd)); float clear=0., paper=0.; for(int i=0;i<7;i++){ float a=float(i)*1.0472+sd*9.; vec2 p=i==6?vec2(0.):vec2(cos(a),sin(a))*R*.60; float h=h11(float(i)+sd*31.), d=length(q-p); clear=max(clear,1.-smoothstep(R*(.07+.16*h*h)-8.,R*(.07+.16*h*h)+8.,d)); paper=max(paper,1.-smoothstep(24.,28.,d)); } c=mix(lawn,vec3(.92,.64,.24),clear); c=mix(c,vec3(.95,.94,.90),paper); th=1.-clear; }
  else if(kind<3.){ c=vec3(.93,.72,.36); for(int i=0;i<6;i++){ vec2 h=h22(vec2(float(i),sd*41.)); float a=h.x*6.283, s2=mix(.12,.30,h.y); vec2 p=vec2(cos(a),sin(a))*R*(i==0?.0:.58); float d=length(q-p)-R*s2; float k=1.-smoothstep(-3.,6.,d+9.*sin(atan(q.y-p.y,q.x-p.x)*9.+h.x*20.)); if(k>0.) c=mix(c,mould(q-p,R*s2,h.y,i%3==0?vec3(.05,.30,.27):(i%3==1?vec3(.42,.38,.08):vec3(.10,.10,.12))),k); th=max(th,k); } }
  else if(kind<4.){ c=vec3(.44,.018,.020); vec3 g=dots(q,64.,.75,sd); float halo=1.-smoothstep(1.5,2.1,g.z); c=mix(c,vec3(.80,.26,.10),halo); c=mix(c,vec3(.93,.85,.70),g.x); th=g.x; }
  else if(kind<5.){ c=vec3(.95,.86,.62); vec3 g=dots(q,74.,.9,sd), e=dots(q+31.,33.,.6,sd+.3); c=mix(c,candy(e.y*3.),e.x*.9); c=mix(c,candy(g.y*7.),g.x*.95); c=mix(c,vec3(1.,.96,.9),g.x*smoothstep(.45,.2,g.z)*.6); th=max(g.x,e.x); }
  else if(kind<6.){ c=vec3(.95,.66,.44); float a=atan(q.y,q.x), n=nz(vec3(cos(a)*1.3,sin(a)*1.3,sd+r*.35)).x, m=nz(vec3(cos(a)*3.1,sin(a)*3.1,sd*3.+r*1.1)).y, f=n*13.+m*3.; float k=smoothstep(.42,.60,abs(fract(f)-.5)*2.+.3*(1.-r))*smoothstep(.86,.78,r+n*.1); k=max(k,1.-smoothstep(.10,.13,r)); c=mix(c,vec3(.44,.045,.12),k*.92); th=k; }
  else if(kind<7.){ vec4 n=nz(vec3(q*.0021,sd)); vec4 e=nz(vec3(q*.006+n.xy*1.2,sd*2.)); float f=.5+.5*sin((e.x*2.2+n.y)*12.); c=mix(vec3(.62,.80,.26),vec3(.015,.26,.13),smoothstep(.25,.85,f)*(1.-.4*r)); th=f; }
  else { c=vec3(.98,.76,.10); vec2 e=vec2(abs(q.x)-R*.30,q.y-R*.26); float k=1.-smoothstep(R*.095,R*.105,length(e*vec2(1.,.72))); float d=abs(length(q-vec2(0.,R*.06))-R*.52)-R*.035; k=max(k,(1.-smoothstep(-4.,4.,d))*step(q.y,-R*.10)); c=mix(c,vec3(.30,.03,.10),k); th=k; }
  return vec4(c,th);
}
void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
  float R=uAir.R, e=uPet.y-R*acos(clamp(cos((st.x-uPet.x)/R)*cos(st.y/R),-1.,1.)); vec4 a=nz(p*.0052), b=nz(p*.031), c4=nz(p*.23); vec3 c=vec3(.80,.86,.88); float lit=.34, gloss=.5, th=0., home=0.;
  if(e>0.){ // our own dish
    home=1.; vec2 q=vec2(st.x-uPet.x,st.y*uPet.z); c=mix(vec3(.86,.42,.060),vec3(.95,.60,.13),smoothstep(.30,.70,a.x)); lit=.30; gloss=.20;
    // the first strokes of the loop, sown thick and then thinner
    float w=fwidth(q.x)+fwidth(q.y), d1=zig(turn(q+vec2(uPet.x-150.,0.),.35),92.,150.), d2=zig(turn(q+vec2(uPet.x-40.,-150.),1.7),130.,190.); vec3 g1=dots(st.xy,5.2,.92,.3), g2=dots(st.xy,11.,.5,.7), g3=dots(st.xy+4.,2.3,.55,.1);
    float k1=(1.-smoothstep(3.5+b.x*4.,6.+b.x*5.+w,d1))*(1.-m.x), k2=(1.-smoothstep(2.,9.+w,d2+b.y*4.))*g1.x*(1.-m.x); vec3 coral=vec3(.86,.085,.075); c=mix(c,mix(coral,vec3(.98,.34,.20),g1.x*.7),k1*(.80+.2*g1.x)); c=mix(c,coral,k2); th=max(k1,k2);
    // single spots, wherever one germ came down
    float open=1.-max(m.x,max(m.y,m.z)); vec3 sp=candy(g2.y*13.); c=mix(c,sp,g2.x*open*.95); c=mix(c,sp*1.6+.1,g2.x*open*smoothstep(.55,.1,g2.z)*.5); c=mix(c,vec3(.98,.90,.66),g3.x*open*.55*smoothstep(.5,.62,a.y)); th=max(th,max(g2.x*open,g3.x*open*.5));
    // the violet lawn, and nothing of it round the discs of paper
    float law=smoothstep(.40,.60,m.x+(a.y-.5)*.7+(b.x-.5)*.28), ring=0.; for(int i=0;i<5;i++){ float d=length(st.xy-uDisc[i].xy)-uDisc[i].w; law*=smoothstep(-1.5,3.5,d+(b.y-.5)*5.); ring=max(ring,(1.-smoothstep(3.,16.,abs(d-7.)))*step(0.,d)); }
    vec3 vio=mix(vec3(.17,.025,.25),vec3(.40,.07,.42),smoothstep(.25,.75,b.x*.6+c4.x*.4)); vio=mix(vio,vec3(.56,.13,.50),ring*.7); c=mix(c,vio,law*.96); th=max(th,law*(.55+.45*ring)); gloss=mix(gloss,.30,law);
    // mould: white wool with spores of blue and green on it in rings
    float mo=smoothstep(.42,.62,m.y+(a.z-.5)*.6+(b.y-.5)*.25); if(mo>0.){ float rr=length(st.xy-vec2(uDisc[0].x+330.,uPet.z*70.)), rn=.5+.5*cos((rr+b.x*16.)*.105); vec3 wool=mix(vec3(.90,.90,.84),vec3(.10,.42,.40),smoothstep(.35,.80,rn*.7+a.w*.45)); wool*=.80+.34*c4.x; c=mix(c,wool,mo); gloss=mix(gloss,.95,mo); th=mix(th,.8*c4.y,mo); lit=mix(lit,.16,mo); }
    // green
    float ja=smoothstep(.40,.62,m.z+(a.x-.5)*.6+(b.z-.5)*.3); if(ja>0.){ float f=.5+.5*sin((a.y*3.2+b.x*.7)*13.); vec3 gr=mix(vec3(.55,.80,.20),vec3(.010,.30,.17),smoothstep(.2,.8,f)); c=mix(c,gr,ja*.94); th=mix(th,f,ja); }
    // broth round the pool, and the hem of the wall
    float D=st.w-(${POOL.toFixed(1)}); float bk=smoothstep(7.2,5.2,D); c=mix(c,vec3(.55,.92,.84),bk); lit=mix(lit,.42,bk); gloss=mix(gloss,.15,bk);
    c*=.88+.24*b.w; }
  else { // the others, and the table they stand on
    float best=-1., kd=0.; vec3 cc=up; for(int i=1;i<${DISHES};i++){ float d=dot(up,uDish[i].xyz); if(d>best){ best=d; cc=uDish[i].xyz; kd=uDish[i].w; } } float e2=${RAD.toFixed(1)}-R*acos(clamp(best,-1.,1.));
    if(e2>0.){ vec3 x=normalize(cross(cc,vec3(.31,.17,.93))), y=cross(cc,x); vec4 q=culture(floor(kd),fract(kd),vec2(dot(up,x),dot(up,y))*R,${RAD.toFixed(1)}); c=q.rgb*(.86+.28*a.x); th=q.a; lit=.30; gloss=.28; }
    else { c*=.94+.1*a.x; c*=1.-.35*smoothstep(-34.,-4.,max(e,e2)); }
    float w=fwidth(e2)+.4, hem=smoothstep(9.+w,9.,abs(e2)); c=mix(c,vec3(.50,.84,.84)+.5*smoothstep(3.+w,3.,abs(e2-3.)),hem*.85); lit=mix(lit,.42,hem); } // the foot of its glass
  // jelly: it lets the light of the table through, less where something grows on it
  float ca=pow(max(1.-abs(nz(p*.019+vec3(uTime*.006,0.,0.)).x-nz(p*.024+.4-vec3(0.,uTime*.005,0.)).y)*6.5,0.),3.)*home*(1.-smoothstep(120.,420.,dist)); // light wandering about in the jelly
  g.alb=c*.46; g.emi=c*lit*(1.-.35*th)*(1.+.9*ca); g.rough=gloss; g.trans=.25*home; g.bump=0.;
  float near=1.-smoothstep(60.,240.,dist); g.nrm+=((b.xyw-.5)*.10+(c4.yxw-.5)*(.035+.07*th))*near; g.ao=1.; }`,
  farExtras(P, group) { K.globe(P, group, { DISHES, RAD, TABLE }); },
  *models() { yield* K.models(); yield* F.models(); },
  *scatter(A) { yield* K.scatter(A, this, { shore, inside }); }
};
