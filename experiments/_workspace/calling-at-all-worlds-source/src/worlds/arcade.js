import * as THREE from 'three';
import { sstep, clamp, noise3, TAU, PI } from '../lib/math.js';
import * as K from './arcadekit.js';
import { Games } from './games.js';

// Insert Coin: a world with no more than a few hundred dots to a picture, where the train is player one. One game follows another
// along the line, and all of the ground is a maze. It is drawn on squared paper, so the line is dead straight.
function plan(P, r) {
  const k = P.ride, long = k > 1200, mid = k > 900, S = P.site = { side: r.sign(), flip: 1, wide: (P.q.lod ?? 1) > .4 ? 8 : 6 };
  S.coin = 78; S.m0 = 96; S.m1 = S.m0 + K.CELL * (long ? 31 : mid ? 20 : 15); S.pow = S.m0 + (long ? 210 : mid ? 120 : 84); // the maze, and where the big dot lies
  S.garden = mid ? [S.m1 + 10, long ? 675 : 490] : null; S.form = long ? 870 : mid ? 620 : 420; S.wall = S.form + (long ? 190 : 165); S.rocks = [S.wall + 12, k - 44]; S.end = k - 52;
  // whole machines, off to the sides, and the wells where blocks come down
  const c0 = r.int(0, 5); S.halls = []; for (let i = 0, s = S.m0 + 60; s < k - 60; i++, s += r.range(74, 104)) S.halls.push([s, (i & 1 ? 1 : -1) * S.side * r.range(118, 142), i % 4, (i + c0) % 6]);
  S.wells = [[S.form + 20, -S.side * 92, .1], [S.wall + 40, S.side * 96, .6], [S.m1 + 30, S.side * 104, .35]]; return S;
}
const HUES = [[.10, .22, 1], [1, .10, .62], [.05, .80, .30], [1, .36, .04], [.02, .70, 1], [1, .08, .06]];

export default {
  id: 'arcade', name: 'Insert Coin', biome: '8-bit arcade', line: 'You are player one', R: 3000, works: Games, dots: [1250, 620, 260],
  sky: { zen: '#000004', mid: '#040216', hor: '#170a4c', glow: [0, 0, 0], glowPow: 9, dens: .7, H: 60, fog: 1 / 2600, horW: 5, night: 1, fogMax: .9, edge: .6 },
  light: { key: { az: 152, el: 46, col: '#e6ecff', i: 1.75 }, sky: '#7c86ff', skyI: .55, gnd: '#5a2bd0', gndI: .55 }, sun: { col: [0, 0, 0], size: .99999 }, moons: [],
  grade: { exposure: 1.02, sat: 1.22, con: 1.07, lift: [0, 0, .006], gain: [1, 1, 1] }, rays: 0, dark: .75, dust: [.10, .10, .30], nebula: .25,
  wiggle: 0, smooth: 40, lift: 1.1, minTrack: 0, ballast: '#0d0d26', ballastB: '#08081a', sleeper: '#5a3df0', ramp: ['#2b46ff', '#ff5ec8'],
  steam: [.45, .72], greet: [-300, 2.9],
  // From high up for the maze and the garden, which are drawn on the ground; from low down for the formation, which is up in the sky; and square on
  view: { at: (sp, P) => sstep(132, 180, sp) * (1 - sstep(P.site.wall + 90, P.site.wall + 190, sp)), el: (sp, P) => { const S = P.site, a = S.form - 235, b = S.form + 20; return .55 - .315 * sstep(a, a + 80, sp) + .08 * sstep(b, b + 60, sp); }, rise: (sp, P) => { const S = P.site, a = S.form - 235, b = S.form + 20; return 1.2 + 6.2 * sstep(a, a + 80, sp) - 3.6 * sstep(b, b + 60, sp); }, az: .07, square: (sp, P) => sstep(-900, -250, sp) * (1 - sstep(P.site.wall + 80, P.site.wall + 170, sp)) },
  site: plan, height: () => 0, farHeight: () => 0,
  uniforms(P) { const S = P.site; return { uZone: { value: new THREE.Vector4(S.m1 + 8, S.garden ? S.garden[1] + 6 : S.m1 + 8, S.form + 14, S.wall) }, uEnd: { value: P.ride } }; },
  ground: `
uniform vec4 uZone; uniform float uEnd; const vec3 HUE[6]=vec3[6](${HUES.map(c => `vec3(${c.map(v => v.toFixed(3)).join(',')})`).join(',')});
// A post stands at every corner, and one wall runs from each, east, north, west or south: the same sum as heading() in arcadekit.js
uint way(ivec2 i){ uint h=uint(i.x)*73856093u^uint(i.y)*19349663u; h^=h>>13; h*=0x5bd1e995u; h^=h>>15; return h&3u; }
float walls(vec2 p){ vec2 i=floor(p), f=p-i, g=1.-f; ivec2 k=ivec2(i); uint a=way(k), b=way(k+ivec2(1,0)), c=way(k+ivec2(0,1)), e=way(k+ivec2(1,1)); float d=min(min(length(f),length(vec2(g.x,f.y))),min(length(vec2(f.x,g.y)),length(g)));
  if(a==0u||b==2u) d=min(d,f.y); if(c==0u||e==2u) d=min(d,g.y); if(a==1u||c==3u) d=min(d,f.x); if(b==1u||e==3u) d=min(d,g.x); return d; }
// One size of maze. p: place, in cells; b: how far from the edge of the board; w: how much of a cell a pixel covers
vec3 maze(vec2 p,float b,float w,vec3 hue){ float d=min(walls(p),b), k=1.-smoothstep(.16,.5,w), l=1.-smoothstep(.040,.052+w*1.1,abs(d-.165)); vec2 q=round(p*2.)*.5; float o=step(.3,min(walls(q),b))*(1.-smoothstep(.060,.072+w*1.1,length(p-q))); return mix(hue*.10+vec3(.004,.003,.002),hue*l*1.45+vec3(1.,.74,.42)*o*1.1*(1.-smoothstep(.05,.2,w)),k); }
void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
  g.alb=vec3(0.); g.rough=1.; g.metal=1.; g.ao=0.; vec3 P=up*uAir.R, a=abs(up), c; float foot=length(fwidth(P)), t=st.z, s=st.x, side=2356.2;
  // the globe is a cube blown up like a ball: six boards, each in a colour of its own, with bigger mazes the farther away one is
  vec2 uv; int f; if(a.y>=a.x&&a.y>=a.z){ uv=up.xz/a.y; f=up.y>0.?0:5; } else if(a.x>=a.z){ uv=up.yz/a.x; f=up.x>0.?1:2; } else { uv=up.xy/a.z; f=up.z>0.?3:4; } uv=atan(uv)*uAir.R; float b=side-max(abs(uv.x),abs(uv.y));
  // it goes from one size to the next block by block, each at a moment of its own, as old games drew their screens
  float far=max(log2(dist*.0052),0.), n0=floor(far), c0=12.272*exp2(n0), h0=h21(floor(uv/(c0*2.))+n0*17.+float(f)*5.)*.84, k=smoothstep(h0,h0+.16,(far-n0-.10)*2.2); vec3 hue=HUE[f];
  c=k<1.?maze(uv/c0,b/c0,foot/c0,hue):vec3(0.); if(k>0.) c=mix(c,maze(uv/(c0*2.),b/(c0*2.),foot/(c0*2.),hue),k);
  // the strip along the line, one game after another
  float play=(1.-smoothstep(104.,132.,t))*smoothstep(-120.,-20.,s)*(1.-smoothstep(uEnd+40.,uEnd+190.,s)); if(play>0.){ vec3 e=vec3(0.); float near=1.-smoothstep(90.,230.,dist);
    if(s>uZone.x&&s<uZone.y){ vec2 q=floor(vec2(s,st.y)/.9); float h=h21(q); e=mix(vec3(.01,.02,.01),mix(vec3(.02,.42,.10),mix(vec3(.75,.10,.40),vec3(.9,.6,.05),step(.5,fract(h*71.))),step(.985,h))*step(.93,h),near)*step(5.2,t); } // grass
    else if(s>=uZone.y&&s<uZone.z){ float l=min(abs(t-27.),abs(t-29.4)); e=vec3(.02,.75,.16)*(1.-smoothstep(.30,.42+foot,l)); vec2 q=floor(vec2(s,st.y)/1.5); e+=vec3(.02,.30,.08)*step(.965,h21(q))*step(29.6,t)*near; }
    else if(s>=uZone.z&&s<uZone.w){ float l=min(abs(t-34.),abs(s-uZone.w+1.)); l=min(l,max(abs(t-5.6),abs(fract(s/8.)-.5)*8.-2.4)); e=vec3(.80,.86,1.)*(1.-smoothstep(.24,.36+foot,l))*step(t,34.3); }
    else if(s>=uZone.w){ vec2 q=vec2(s,st.y)/5., i=floor(q); vec2 h=h22(i+7.); float r=max(abs(q.x-i.x-.2-.6*h.x),abs(q.y-i.y-.2-.6*h.y))*5.; e=mix(vec3(.35,.45,1.),vec3(1.),h.y)*step(.62,h21(i*1.7))*(1.-smoothstep(.16,.24+foot,r))*(.35+.65*h.x); }
    c=mix(c,e,play); }
  g.emi=c; }`,
  *models() { yield* K.models(); },
  *scatter(A) { yield* K.scatter(A); }
};
