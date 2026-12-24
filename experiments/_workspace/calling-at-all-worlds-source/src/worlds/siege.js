import * as THREE from 'three';
import { fbm3, ridged3, sstep, lerp, clamp, Rng, hash3, hexLin, TAU, PI } from '../lib/math.js';
import { G } from '../gfx/env.js';
import { viaduct } from './hay.js';
import { viaductSpan, viaductPier, tree, boulder } from './kit.js';
import { LEAF, ROCK } from './anim.js';
import * as K from './siegekit.js';
import * as F from './siegefolk.js';
import { Battle } from './battle.js';
import { cast } from './siegeplan.js';
import { flame, FLAME, FIRE } from './talekit.js';

// ---- A river runs right round this planet. On our side of it all the fields are sown in red and gold, on the other in blue and white, and the castle stands
// on the far bank with its feet in the water. The line comes across the plain, climbs a viaduct, and goes in by a gate of its own
const PLAIN = 2.6, WATER = 0, YARD = 10, WIDE = 104, TILES = 20;
const river = t => { const a = Math.abs(t); return sstep(128, 420, a) * (34 * Math.sin(t / 150 + 1.1) + 22 * Math.sin(t / 61) + .13 * a) - 26; }; // where the middle of the river is, seen from the front of the castle
// metres outside of the castle's walls (less than nothing inside)
export const outside = (P, s, t) => { const S = P.site, x = Math.max(S.wall - s, s - S.back), z = Math.abs(t) - WIDE; return Math.max(x, z) > 0 ? Math.hypot(Math.max(x, 0), Math.max(z, 0)) : Math.max(x, z); };

const near = (P, s) => sstep(P.site.wall - 340, P.site.wall - 70, s);
function plan(P, r) {
  const k = P.ride, side = r.sign(), S = P.site = { side, flip: side, wide: WIDE }; S.wall = .56 * k; S.deep = clamp(.108 * k, 96, 150); S.back = S.wall + S.deep; S.mid = S.wall + S.deep / 2; S.bow = side * .045 * (S.wall - 130); S.q = Math.min(1, S.wall / 700); S.keep = [S.wall + .60 * S.deep, side * 47]; S.hall = [S.wall + .44 * S.deep, -side * 25]; return S;
}

export default {
  id: 'siege', name: 'Siege the Day', biome: 'Castle siege', line: 'Expect slight delays', R: 4200,
  // A shower has just gone over: dark cloud behind the castle, low sun behind us, and so a rainbow
  sky: { zen: '#101d3a', mid: '#34507c', hor: [.50, .53, .56], glow: [.60, .48, .28], glowPow: 9, dens: 1.5, H: 84, fog: 1 / 3100, horW: 3.4, night: .04, fogMax: .93 }, bow: .42,
  light: { key: { az: 157, el: 23.5, col: '#ffdca6', i: 3.5 }, sky: '#8ba4d8', skyI: .58, gnd: '#8d8456', gndI: .40 },
  sun: { col: [1, .92, .76], size: .9995 }, clouds: { alt: 340, cover: .70, above: .44, soft: .34, drift: .0011, col: [.40, .43, .52] },
  grade: { exposure: 1.0, sat: 1.12, con: 1.07, lift: [.002, .003, .008], gain: [1.01, 1, .99] }, rays: 0, dark: .1, dust: [.92, .84, .70], steam: [.62, .82],
  water: WATER, waterLook: { shallow: [.16, .27, .20], deep: [.015, .070, .085], farA: [.10, .26, .34], farB: [.030, .12, .22], clarity: .34, ripple: .055, foam: .32, mirror: .9, base: .16, bend: .018 }, mirrorAt: (s, P) => s > P.site.wall - 460 && s < P.site.wall + 40,
  bridgeAt: 5.2, ballast: '#a89a86', ballastB: '#7c6f5f', sleeper: '#5b3b26', ramp: ['#c01a1e', '#1d4fbe'], relief: true,
  // low down while the castle is far away, so that there is sky over it, then higher and higher and straight behind the train, to see over the battlements
  view: { el: (s, P) => lerp(.265, .43, near(P, s)), rise: (s, P) => lerp(8.2, 5.4, near(P, s)), square: (s, P) => sstep(P.site.wall - 420, P.site.wall - 150, s) * (1 - sstep(P.site.back + 30, P.site.back + 130, s)), at: (s, P) => sstep(70, 200, s) * (1 - sstep(P.site.back + 10, P.site.back + 120, s)) },
  works: Battle, site: plan, minTrack: PLAIN,
  lat: (s, P) => { const S = P.site, a = 70, b = S.wall - 60, q = Math.sin(PI * clamp((s - a) / (b - a))); return S.bow * q * q; }, // it bends a little, so that the castle is seen now to one side of the engine and now to the other
  track: (s, h, P) => { const S = P.site; return lerp(PLAIN + 1.25, YARD + .75, sstep(S.wall - 250 * S.q, S.wall - 26, s)); },
  height(s, t, x, y, z, P) {
    const S = P.site, a = Math.abs(t), f = s - S.wall - river(t), d = Math.abs(t - P.latRaw(s)), far = sstep(150, 520, a);
    const roll = fbm3(x / 90, y / 90, z / 90, 2), hill = Math.pow(Math.max(0, ridged3(x / 420 + 5, y / 420, z / 420, 2) - .16), 1.4);
    const low = PLAIN + 1.1 * roll * sstep(10, 60, d) + 74 * hill * far, out = outside(P, s, t), high = YARD + (1.6 * roll * sstep(16, 70, d) + 66 * hill * far) * sstep(4, 60, out);
    let h = lerp(low, high, a < 128 ? sstep(21, 27, f) : sstep(12, 40, f)); // up from the bank to the table land that the castle stands on
    const bank = sstep(9, 14, f) * (1 - sstep(20, 24, f)); h = lerp(h, 1.25, bank * (1 - far)); return lerp(h, WATER - 3.6, sstep(-17, -9, f) * (1 - sstep(8, 13, f)));
  },
  farHeight(s, t, x, y, z, P) { const S = P.site, a = Math.abs(t), f = s - S.wall - river(t), far = sstep(150, 520, a); return lerp(PLAIN, YARD, sstep(-20, 60, f)) + 70 * far * Math.pow(Math.max(0, ridged3(x / 420 + 5, y / 420, z / 420, 2) - .16), 1.4); },
  mask(s, t, h, P, m) { const e = outside(P, s, t); m[0] = sstep(2, -2, e); m[1] = sstep(118, 46, Math.abs(t - P.latRaw(s))) * sstep(P.site.wall + 4, P.site.wall - 24, s) * sstep(-30, 60, s); m[2] = 0; m[3] = 0; },
  uniforms(P) { const S = P.site, th = S.wall / P.R; return { uFort: { value: new THREE.Vector4(S.wall, S.back, WIDE, S.side) }, uFront: { value: new THREE.Vector3(Math.cos(th), -Math.sin(th), 0) }, uRoad: { value: new THREE.Vector4(S.bow, S.wall - 130, .447 * S.wall, 0) }, uFields: { value: TILES } }; },
  ground: K.LIVERY + `
uniform vec4 uFort,uRoad; uniform vec3 uFront; uniform float uFields;
// a cart track from (s0,z0) to (s1,z1): how much of it is here, and how deep the ruts are
vec2 track(float s,float z,float s0,float z0,float s1,float z1,float w,float px){ float k=smoothstep(s0,s1,s), c=mix(z0,z1,k), l=(z1-z0)/(s1-s0)*6.*clamp((s-s0)/(s1-s0),0.,1.)*(1.-clamp((s-s0)/(s1-s0),0.,1.)), d=abs(z-c)/sqrt(1.+l*l), in_=step(s0,s)*step(s,s1); return vec2(smoothstep(w+px,w*.55-px,d),smoothstep(.30+px,.05,abs(d-.80))*smoothstep(1.2,.2,px))*in_; }
float tile(vec3 d,out vec2 q){ vec3 a=abs(d); vec2 v; float f; if(a.y>=a.x&&a.y>=a.z){ v=d.xz/a.y; f=d.y>0.?0.:1.; } else if(a.x>=a.z){ v=d.yz/a.x; f=d.x>0.?2.:3.; } else { v=d.xy/a.z; f=d.z>0.?4.:5.; } v=(atan(v)*.63661977+.5)*uFields; vec2 i=floor(v); q=(v-i)*2.-1.; return h21(i+f*37.); }
float half_(float x,float w){ return smoothstep(-w,w,x); }
// one field, laid out like a coat of arms: how much of the second colour there is at q
float arms(vec2 q,float id,float w){ float n=floor(fract(id*7.31)*7.99), m; if(n<1.){ vec2 k=sin(q*3.14159*3.); m=half_(k.x*k.y,w*6.); } else if(n<2.) m=half_(sin(q.x*3.14159*3.5),w*9.); else if(n<3.) m=half_(sin((q.x+q.y)*3.14159*2.5),w*8.); else if(n<4.){ vec2 k=vec2(q.x*2.+q.y*1.3,q.x*2.-q.y*1.3); k=sin(k*3.14159); m=half_(k.x*k.y,w*8.); } else if(n<5.) m=half_(sin((q.y+abs(q.x)*.9)*3.14159*2.5),w*9.); else if(n<6.) m=half_(sin(atan(q.y,q.x)*4.),w*3./max(length(q),.05)); else if(n<7.) m=half_(sin((q.y+.07*sin(q.x*12.))*3.14159*3.),w*9.); else m=half_(q.x*q.y,w); return m; }
void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
  vec2 q; float id=tile(up,q), cp=length(up.xy), px=max(fwidth(st.x)*cp,fwidth(st.y))+1e-4, w=px*uFields/${(PI * 4200 / 4).toFixed(1)}; vec4 a=nz(p*.0058),b=nz(p*.034),c=nz(p*.21),e=nz(p*1.3); float near=1.-smoothstep(60.,260.,dist);
#ifdef FAR
  float high=1.;
#else
  float high=smoothstep(330.,1000.,dist);
#endif
  float fr=asin(clamp(dot(up,uFront),-1.,1.))*4200.; // metres past the front of the castle, all the way round
  vec3 gr=mix(vec3(.085,.170,.030),vec3(.190,.270,.052),b.x*.8+a.y*.3); gr=mix(gr,vec3(.33,.32,.10),smoothstep(.52,.78,a.w*.6+b.y*.4)*.55); gr*=.74+.5*c.x; gr=mix(gr,gr*vec3(1.25,1.2,1.),smoothstep(.55,.8,e.x)*.5*near);
  // flowers, sown in the colours and the patterns of one side or the other
  float them=step(0.,fr+26.); vec3 two, one=liv(fract(id*3.7)*.499+.5*them,two); float mm=arms(q,id,max(w,.004)*1.1); vec3 fl=mix(one,two,mm); float ed=min(1.-abs(q.x),1.-abs(q.y)), field=smoothstep(.030,.044,ed+w*.5);
  float sown=field*mix(smoothstep(112.,150.,st.z+(b.x-.5)*40.),smoothstep(17.,30.,st.z+(b.x-.5)*12.)*(1.-m.x)*smoothstep(uFort.y+8.,uFort.y+40.,st.x),step(uFort.x-20.,st.x)); if(st.x>uFort.x-60.&&st.x<uFort.y+30.) sown*=smoothstep(118.,150.,st.z); sown=mix(sown,field,high);
  float dens=mix(.42+.75*smoothstep(.30,.62,c.y*.5+e.y*.6),.80,smoothstep(.3,2.,px)); vec3 bed=fl*(.62+.5*c.w);
#ifndef FAR
  // close to, they are beds with furrows between them, and what is white from high up is daisies
  float pz=fwidth(st.y)+1e-4, ry=st.y/2.3, rk=abs(fract(ry)-.5)*2., seen=1.-smoothstep(.45,1.3,pz), rows=1.-smoothstep(.56-pz*.8,.72+pz*.8,rk+(e.z-.5)*.30), pale=smoothstep(.45,.75,min(fl.r,min(fl.g,fl.b)));
  bed=mix(bed,fl*vec3(.74,.72,.44)*(.55+.7*c.w),pale*(1.-high)); dens=mix(dens*mix(.80,rows*1.1,seen),dens,high); gr=mix(gr,gr*vec3(.86,.80,.70),sown*seen*(1.-rows)*.8); g.nrm.z-=.55*sin(6.28318*ry)*seen*sown*(1.-smoothstep(120.,380.,dist));
#endif
  vec3 col=mix(gr,bed,sown*min(dens,1.));
  // earth, where an army has been standing on it for a month
  float mud=m.y*smoothstep(.44,.66,b.x*.60+c.y*.30+a.x*.30-.05+.10*m.y); vec3 dirt=mix(vec3(.105,.066,.036),vec3(.235,.155,.086),c.x*.7+b.w*.4)*(.8+.4*e.w); col=mix(col,dirt,mud*.86*(1.-high)); col=mix(col,dirt*.8,smoothstep(.10,.30,slope)*(1.-m.x)*.9*smoothstep(-60.,-30.,fr)); float wet=smoothstep(1.35,.2,st.w)*(1.-high); col*=1.-.45*wet;
  // the ways to the front, worn by carts and by boots, and the holes that the castle's own catapult has made
#ifndef FAR
  if(st.x>40.&&st.x<uFort.x-20.&&dist<700.){ float qq=sin(3.14159*clamp((st.x-70.)/uRoad.y,0.,1.)), z=(st.y-uRoad.x*qq*qq)*uFort.w, W=uFort.x, cr=uRoad.z, z2=z+(b.x-.5)*3.; vec2 k=max(track(st.x,z2,cr,13.,W-54.,44.,3.1,px),track(st.x,z2,cr+30.,40.,W-58.,75.6,3.4,px)); k=max(k,track(st.x,z2,cr,-13.,W-48.,-85.5,2.7,px)); k=max(k,track(st.x,z2,60.,17.,cr,14.,2.4,px)); k=max(k,vec2(smoothstep(4.6,2.6,abs(st.x-cr-.6+(b.y-.5)*2.))*smoothstep(64.,50.,abs(z)),0.));
    vec3 way=mix(vec3(.155,.105,.062),vec3(.29,.205,.125),c.x*.6+b.w*.45)*(.8+.4*e.w); col=mix(col,way,k.x*.9); col*=1.-.52*k.y*k.x; g.rough=mix(g.rough,.45,k.y*k.x*smoothstep(.45,.6,b.w)); g.nrm+=vec3(0.,0.,0.);
    vec2 cl=vec2(st.x,st.y)/13., ci=floor(cl); float hr=h21(ci+3.1); vec2 cc=(vec2(h21(ci+7.7),h21(ci+1.3))-.5)*.5+.5; float dd=length((cl-ci-cc)*13.)/(1.1+1.9*hr), hole=step(.62,h21(ci+5.5))*smoothstep(1.7,2.2,st.w)*smoothstep(W*.72,W*.80,st.x)*step(7.,st.z); col*=1.-.55*hole*smoothstep(1.,.35,dd); col=mix(col,dirt*1.5,hole*smoothstep(1.55,1.15,dd)*smoothstep(.8,1.05,dd)*.8); }
#endif
  // the river, as it is seen from high up
  float rr=smoothstep(26.+px,18.-px,abs(fr+26.+30.*sin(asin(clamp(up.z,-1.,1.))*28.)*smoothstep(.03,.12,abs(up.z)))); col=mix(col,vec3(.045,.17,.30),rr*high); g.rough=mix(.95,.35,rr*high);
  if(m.x>.01){ vec2 u=vec2(st.x,st.y); vec2 sl=vec2(u.x/.62+floor(u.y/.5)*.5,u.y/.5), sf=abs(fract(sl)-.5); float seam=max(smoothstep(.40,.49,sf.x),smoothstep(.38,.49,sf.y))*smoothstep(.6,.12,px); vec3 pv=mix(vec3(.36,.30,.225),vec3(.50,.43,.33),b.x*.5+c.y*.6)*(.80+.36*h21(floor(sl)))*(1.-.42*seam); pv=mix(pv,vec3(.58,.42,.16)*(.7+.6*e.x),smoothstep(.56,.70,b.y*.6+c.w*.45)*.75); col=mix(col,pv,m.x); g.nrm+=(e.xyw-.5)*.22*near*m.x; }
  g.alb=col; g.nrm+=(c.xyw-.5)*.20*near*(1.-m.x); g.metal=0.; g.ao=1.; g.trans=0.; }`,
  *models() {
    const T = (geo, o) => ({ geo, kind: 'siege', user: K.KEEP, grain: .04, rim: .32, shadowAt: 380, ...o }), few = o => ({ range: 700, shadowNear: 130, ...o });
    for (let k = 0; k < 3; k++) yield { ['curtain' + k]: T(K.curtain(k), { far: K.curtainFar(k), shadowFull: true }) }; for (let k = 0; k < 2; k++) yield { ['tower' + k]: T(K.tower(k), { far: K.towerFar(k), shadowFull: true }) }; yield { cone: T(K.cone(), { far: K.cone(12) }) };
    yield { gatehouse: T(yield* K.gatehouse(), { far: K.gatehouseFar(), shadowFull: true }) }; yield { postern: T(yield* K.postern()) }; yield { door: T(K.door()) }; yield { keep: T(yield* K.keep(), { far: K.keepFar(), shadowFull: true }) }; yield { hall: T(yield* K.hall()) }; for (let k = 0; k < 3; k++) yield { ['house' + k]: T(K.house(k), few()) }; yield { well: T(K.well(), few()) };
    // the camp and the machines
    for (let k = 0; k < 4; k++) yield { ['tent' + k]: T(K.pavilion(k), { far: K.pavilion(k, true), lodAt: 150 }) }; for (let k = 0; k < 2; k++) yield { ['hearth' + k]: T(K.hearth(!k), few()) }; for (let k = 0; k < 2; k++) yield { ['table' + k]: T(K.table(k), few()) }; for (let k = 0; k < 4; k++) yield { ['heap' + k]: T(K.heap(k), few()) }; for (let k = 0; k < 4; k++) yield { ['cart' + k]: T(K.cart(k), few()) }; for (let k = 0; k < 2; k++) yield { ['shed' + k]: T(K.shed(k), few()) }; for (let k = 0; k < 3; k++) yield { ['deck' + k]: T(K.deck(k), { range: 900 }) };
    for (const n of ['spit', 'bench', 'rack', 'barrels', 'butt', 'stakes', 'mantlet', 'gabion', 'washing', 'anvil', 'forge', 'spoil', 'barrow', 'post', 'ballista', 'boat']) yield { [n]: T(K[n](), few()) };
    yield { flame: { geo: flame(), kind: 'flame', anim: FLAME, user: FIRE, glaze: true, sway: 0, grain: 0, rim: 0, shadow: false, range: 520, order: 6 } };
    const cloth = (geo, anim, kind, o) => ({ geo, kind, user: K.KEEP, anim, sway: 0, grain: 0, rim: .2, double: true, ...o }); for (let k = 0; k < 3; k++) yield { ['flag' + k]: cloth(K.flag(k), K.STREAM, 'siegeflag', { range: 1500 }) }; yield { banner: cloth(K.banner(), K.HANG, 'siegebanner', { range: 1500 }) };
    // what moves: the engines, the gate, the tower that comes down, and what is thrown
    const big = o => ({ range: 1600, ...o }); for (const n of ['trebFrame', 'trebArm', 'trebBox', 'catFrame', 'catArm', 'ramShed', 'ramLog', 'cauldron', 'mine', 'rubble', 'rope', 'pouch', 'block']) yield { [n]: T(K[n](), big()) }; yield { lance: T(K.lance(), big({ far: K.lance(true) })) };
    yield { belfry: T(yield* K.belfry(), { far: K.belfryFar(), shadowFull: true }) }; yield { belfryBridge: T(K.belfryBridge(), big()) }; yield { wheel0: T(K.wheel(1, 8), big()) }; yield { ladder: T(K.ladder(), { far: K.ladder(true) }) }; for (let k = 0; k < 5; k++) yield { ['piece' + k]: T(K.piece(k), big()) }; for (let k = 0; k < 4; k++) yield { ['shot' + k]: T(K.shot(k), big()) }; for (let k = 0; k < 2; k++) yield { ['leaf' + k]: T(K.leaf(k ? -1 : 1), big()) };
    yield { soup: cloth(K.soup(), K.SOUP, 'siegesoup', { double: false }) }; yield { arrow: { geo: K.arrow(), kind: 'siegearrow', anim: K.FLIGHT, user: K.SHAFT, sway: 0, grain: 0, rim: 0, runs: true, shadow: false } };
    // both armies
    const man = (geo, far, o) => ({ geo, far, cast: far, kind: 'siegefolk', user: F.SURCOAT, anim: F.TROOPS, uniforms: { uL1p: G.uL1p }, sway: 0, grain: 0, rim: .42, runs: true, latLod: 40, lodAt: 64, shadowAt: 180, shadowNear: 100, r: 6, ...o });
    for (const k of F.KINDS) yield { [k]: man(F.soldier(k), F.soldier(k, true)) }; for (let k = 0; k < 4; k++) yield { ['royal' + k]: man(F.royal(k)) }; yield { maid: man(F.townswoman(), F.townswoman(true)) }; for (let k = 0; k < 3; k++) yield { ['horse' + k]: { geo: F.charger(k), far: F.charger(k, true), kind: 'siegehorse', user: F.SURCOAT, anim: F.RIDE, sway: 0, grain: .05, rim: .42, runs: true, r: 8, latLod: 46, lodAt: 70, shadowAt: 200, shadowNear: 100 } };
    yield { arch: T(viaductSpan('#c9b78f')) }; yield { pier: T(viaductPier('#bdab86')) }; const r = new Rng(12); for (let k = 0; k < 3; k++) yield { ['tree' + k]: { geo: tree(r, k, 2), far: tree(new Rng(12 + k), k, 1), kind: 'leaf', user: LEAF, rim: .18, latLod: 70, lodAt: 150, shadowAt: 420 } }; for (let k = 0; k < 2; k++) yield { ['rock' + k]: { geo: boulder(r, '#9a8c74'), user: ROCK, kind: 'siegerock', grain: .1 } };
  },
  *scatter(A) {
    const { rng, planet: P, s0, s1 } = A, S = P.site, den = P.q.density, L = s => P.Lat(s); yield* viaduct(A, 'arch', 'pier', 13); yield;
    let n = 0; for (const o of cast(P)) if (o.s >= s0 && o.s < s1) { A.put(o.name, o.s, L(o.s) + o.u, o); if (++n % 40 === 0) yield; } yield;
    for (let i = 0; i < 90 * den; i++) { const s = rng.range(s0, s1), u = rng.sign() * (130 + 420 * rng.next() ** 1.6), h = A.h(s, u); if (h > PLAIN + 3 && outside(P, s, u) > 30 && rng.next() < .8) A.put('tree' + rng.int(0, 2) * (den > .5), s, u, { lift: -.3, scale: rng.range(.8, 1.35), yaw: rng.range(0, TAU), tint: [rng.range(.6, .8), rng.range(.72, .92), rng.range(.62, .8)] }); }
  }
};
