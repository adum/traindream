import * as THREE from 'three';
import { fbm3, noise3, sstep, lerp, clamp, Rng, TAU, PI } from '../lib/math.js';
import { tree, poplar, hedge, boulder, tuft, birds, trestleBent, trestleDeck, trestle } from './kit.js';
import { LEAF, GRASS, FLAP, ROCK } from './anim.js';
import * as K from './moonkit.js';
import { Works } from './works.js';

// ---- Craters. Balls are scattered through space, and each leaves a ring where it cuts the ground, so they are round
// everywhere on the globe. The ground shader works out the very same ones (see PITS), so paint and shape agree.
const imul = Math.imul, cell = (x, y, z) => { let h = imul(x, 0x8da6b343) ^ imul(y, 0xd8163841) ^ imul(z, 0xcb1ab31f); h = imul(h ^ (h >>> 13), 0x5bd1e995); return (h ^ (h >>> 15)) >>> 0; };
const deep = a => .34 * a / (1 + a / 110), bowl = (q, D) => q < 1 ? D * (1.22 * Math.pow(q, 2.3) - 1) : D * .22 / (q * q * q) * (1 - sstep(1.15, 1.7, q));
function craters(x, y, z, S, P) {
  const X = Math.floor(x / S - .5), Y = Math.floor(y / S - .5), Z = Math.floor(z / S - .5), [ox, oy, oz] = P.off; let sum = 0;
  for (let i = 0; i < 8; i++) {
    const a = X + (i & 1), b = Y + (i >> 1 & 1), c = Z + (i >> 2), h = cell(a, b, c), cx = (a + (h & 1023) / 1023) * S, cy = (b + (h >>> 10 & 1023) / 1023) * S, cz = (c + (h >>> 20 & 1023) / 1023) * S, u = (imul(h, 0x9e3779b1) >>> 22) / 1023, r = S * (.07 + .22 * u * u), e = Math.hypot(cx - ox, cy - oy, cz - oz) - P.R; if (Math.abs(e) >= r) continue;
    const w = Math.sqrt(r * r - e * e), q = Math.sqrt(Math.max(0, (x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2 - e * e)) / w; if (q < 1.7) sum += bowl(q, deep(w));
  }
  return sum;
}
const PITS = `
uint cell(ivec3 c){ uint h=uint(c.x)*0x8da6b343u^uint(c.y)*0xd8163841u^uint(c.z)*0xcb1ab31fu; h=(h^(h>>13u))*0x5bd1e995u; return h^(h>>15u); }
void pits(vec3 P,vec3 up,float S,float cut,inout vec3 n,inout float t){ // cut: how steep to shade the ones the land itself does not have
  ivec3 b=ivec3(floor(P/S-.5)); for(int i=0;i<8;i++){ ivec3 c=b+ivec3(i&1,(i>>1)&1,i>>2); uint h=cell(c); vec3 o=(vec3(c)+vec3(uvec3(h,h>>10u,h>>20u)&1023u)/1023.)*S; float u=float((h*0x9e3779b1u)>>22u)/1023., r=S*(.07+.22*u*u), e=length(o-uOff)-uAir.R; if(abs(e)>=r) continue;
    float a=sqrt(r*r-e*e); vec3 d=P-o; d-=up*dot(d,up); float k=length(d), q=k/a; if(q>1.7) continue; float D=.34/(1.+a/110.), out1=1.-smoothstep(1.15,1.7,q);
    t+=q<1.?mix(-.16,.20,q*q*q*q):.20*out1/(q*q); if(cut>0.) n-=d/max(k,.01)*cut*D*(q<1.?2.8*pow(q,1.3):-.66*out1/(q*q*q*q)); } }
void burst(vec3 up,float px,inout float t){ // young craters, with bright streaks thrown out all round them
  for(int i=0;i<4;i++){ vec4 b=uBurst[i]; float c=dot(up,b.xyz); if(c<.8) continue; float q=acos(min(c,1.))/b.w; if(q>10.) continue; vec3 x=normalize(cross(b.xyz,vec3(.31,.9,.2))), y=cross(b.xyz,x); vec2 w=normalize(vec2(dot(up,x),dot(up,y))+1e-7); float n=nz(vec3(w*.62,float(i)*.37+.1)).x*.6+nz(vec3(w*1.7,float(i)*.61)).w*.5; float s=smoothstep(.46,.70,n)*exp(-max(q-1.,0.)*.42)*smoothstep(.75,1.3,q)*(1.-smoothstep(7.,10.,q)); t+=.95*s+(q<1.?mix(.10,.35,q*q*q):.42*exp(-(q-1.)*2.2)); } }
`;

// ---- Where everything goes
const GREAT = .59, BORE = 27; // the great dome, as a share of the ride; how far off the ore line keeps from ours
const ball = (P, s, t) => { const a = s / P.R, b = t / P.R, c = Math.cos(b); return [Math.sin(a) * c * P.R + P.off[0], Math.cos(a) * c * P.R + P.off[1], Math.sin(b) * P.R + P.off[2]]; };
const lie = (x, y, z, v) => 8 + fbm3(x / 330, y / 330, z / 330, 3) * (3.5 + 24 * v) + fbm3(x / 900 + 5, y / 900, z / 900, 2) * 46 * v; // how the land lay before anything fell on it or was built on it
const mare = (x, y, z) => sstep(.02, .15, fbm3(x / 1250 + 3, y / 1250, z / 1250, 3) + .10 * fbm3(x / 260, y / 260 + 7, z / 260, 2));
export const steady = (s, P) => sstep(95, 250, Math.abs(s - P.ride * GREAT)); // no bends in the line where it runs through the dome

function plan(P, r) {
  const k = P.ride, side = r.sign(), L = s => P.latRaw(s), S = P.site = { side, flip: -side, // the sun is over the landing field, so that it shines into the mine
     items: [], flat: [], paint: [], roads: [], burst: [] }, G = k * GREAT, bulge = s => { const x = Math.abs(s - G); return x < 190 ? Math.cos(x / 190 * PI / 2) ** 2 : 0; };
  const mine = Math.min(k * .20, G - 196), smelt = clamp(k * .80, G + 194, k - 112); S.G = G; S.ore = { a: mine - 68, b: smelt + 58, mine, smelt, at: s => L(s) + side * (BORE + 61 * bulge(s)) };
  const add = (kind, s, t, rad, o = {}) => { const q = { kind, s, t, r: rad, h: lie(...ball(P, s, t), .08), ...o }; S.items.push(q); if (o.flat !== 0) S.flat.push({ s, t, r: rad * (o.flat ?? 1), h: q.h }); if (o.paint) S.paint.push([s, t, o.pr ?? rad, o.paint]); return q; };
  const free = (s, t, rad) => s > 70 && s < k - 40 && Math.abs(t - L(s)) > rad + 17 && (s < S.ore.a - rad || s > S.ore.b + rad || Math.abs(t - S.ore.at(s)) > rad + 5) && S.items.every(q => Math.hypot(q.s - s, q.t - t) > q.r + rad); S.free = free;
  // as close to where it was wanted as there is room for it, or not at all
  const take = (kind, s, off, rad, o) => { const g = Math.sign(off); for (let i = 0; i < 40; i++) { const u = s + [0, 1, -1, 2, -2][i % 5] * rad * .6, t = L(s) + off + g * Math.floor(i / 5) * rad * .5; if (free(u, t, rad)) return add(kind, u, t, rad, o); } return null; };
  add('great', G, 0, 84, { paint: 3, pr: 74 }); add('mine', mine, L(mine) + side * 121, 70, { flat: 2.4, paint: 4, pr: 58 }); add('hill', mine, L(mine) + side * 186, 112, { flat: 0 }); add('smelt', smelt, L(smelt) + side * 70, 31, { paint: 1, pr: 38 }); add('mirrors', smelt + 6, L(smelt) + side * 152, 48, { flat: 0 });
  const port = k * .30, far = -side; S.port = port; S.pads = [[8, 64], [66, 112], [-52, 112]].map(([ds, dt], i) => add('pad', port + ds, L(port + ds) + far * dt, 23, { paint: 2, pr: 20, n: i })); const last = k - 74; S.pads.push(add('pad', last, L(last) + far * 72, 23, { paint: 2, pr: 20, n: 3 }));
  S.tower = add('tower', port + 37, L(port + 37) + far * 44, 9, { paint: 1, pr: 13 }); S.rise = add('rise', k * .445, L(k * .445) + far * 88, 40, { paint: 1, pr: 50 });
  take('garden', k * .385, side * 68, 21, { R: 18, d: 2, paint: 3, pr: 17.5, tint: 0 }); take('garden', k * .43, side * 64, 17, { R: 13.5, d: 2, paint: 3, pr: 13, tint: 1 }); take('homes', k * .335, side * 66, 30, { paint: 1, pr: 34 }); take('rows', k * .465, side * 84, 27, { paint: 1, pr: 30 }); take('tanks', port + 14, far * 156, 15, { paint: 1, pr: 17 }); take('homes', k * .37, far * 62, 27, { paint: 1, pr: 30 });
  S.print = take('print', k * .735, far * 62, 21, { paint: 1, pr: 26 }); take('garden', k * .70, side * 118, 21, { R: 18, d: 2, paint: 3, pr: 17.5, tint: 2 }); S.dish = take('dish', k * .69, far * 116, 11, { paint: 1, pr: 14 }); for (let i = 0; i < 3; i++) take('solar', k * .80 + (i - 1) * 46, far * (58 + (i & 1) * 40), 22, { flat: 1, paint: 1, pr: 25 }); take('homes', k * .86, side * 66, 27, { paint: 1, pr: 30 }); take('picture', k * .445 - 50, far * 33, 9, { flat: 0 });
  // roads: one along the far side of the line, with a spur to every place on it, and one across to the other side
  const R = S.roads, road = s => L(s) + far * 27; S.road = road; const run = (a, b, n) => { for (let i = 0; i < n; i++) { const u = lerp(a, b, i / n), w = lerp(a, b, (i + 1) / n); R.push([u, road(u), w, road(w)]); } }; run(port - 80, Math.min(k * .445 + 46, G - 88), 4); S.pads.slice(0, 3).forEach(q => R.push([q.s, road(q.s), q.s, q.t])); S.cross = lerp(port + 88, k * .445, .30); R.push([S.cross, road(S.cross), S.cross, L(S.cross) + side * 46]); run(Math.max(G + 92, k * .69), k - 60, 3); R.push([last, road(last), last, L(last) + far * 72]);
  for (let i = 0; i < 4; i++) { const s = i < 2 ? r.range(-200, k + 200) : r.range(-2600, k + 2600), t = r.sign() * (i < 2 ? r.range(620, 1050) : r.range(700, 2900)), a = r.range(70, 150), c = ball(P, s, t).map((v, j) => (v - P.off[j]) / P.R); S.burst.push({ c, a }); } return S;
}

export default {
  id: 'moon', name: 'Breaking Ground', biome: 'Moon base', line: 'A town going up where there was only dust', R: 3300, sealed: true, steady, works: Works,
  stark: true, // no air to soften a shadow, so one that comes a frame late is seen
  sky: { zen: '#000000', mid: '#000000', hor: '#000000', glow: [.34, .32, .28], glowPow: 26, dens: 0, H: 60, fog: 1 / 90000, horW: 3, night: 0, fogMax: 0 },
  light: { key: { az: 128, el: 25, col: '#fff4e4', i: 3.5 }, sky: '#8ea8e0', skyI: .15, gnd: '#a7a29a', gndI: .22 },
  sun: { col: [1, .97, .90], size: .99965 }, moons: [{ az: -31, el: -3.5, size: .082, col: '#ffffff', i: 1, home: true }], nebula: .30,
  grade: { exposure: 1.0, sat: 1.12, con: 1.05, lift: [.002, .003, .008], gain: [1, 1, 1.01] }, rays: 0, dark: .55, dust: [.62, .60, .58],
  wiggle: 30, smooth: 80, lift: 1.4, bridgeAt: 6, ballast: '#77787c', ballastB: '#4e5056', sleeper: '#b9b4aa', ramp: ['#e9ecf0', '#f06a14'],
  site: plan,
  track(s, h, P) { const g = P.site.flat[0]; return lerp(g.h + .62, h, sstep(90, 190, Math.abs(s - P.site.G))); },
  height(s, t, x, y, z, P) {
    const S = P.site, d = Math.abs(t - P.latRaw(s)), v = sstep(34, 330, d), at = Math.abs(t), sea = 1 - .75 * mare(x, y, z), wild = sstep(420, 1000, at); let h = lie(x, y, z, v);
    h += (craters(x, y, z, 620, P) * lerp(.10, 1, sstep(90, 380, d)) + craters(x, y, z, 150, P) * lerp(.10, 1, sstep(34, 170, d)) + (wild > 0 ? (craters(x, y, z, 1750, P) * 1.6 + craters(x, y, z, 930, P) * 1.4) * wild : 0)) * sea;
    const m = sstep(430, 1250, at); if (m > 0) h += m * (.3 + .7 * sea) * Math.pow(clamp(fbm3(x / 620 + 2, y / 620, z / 620, P.coarse ? 2 : 4) * .95 + .5, 0, 1.2), 1.8) * 105;
    if (at > 380) for (const b of S.burst) { const q = Math.hypot((x - P.off[0]) / P.R - b.c[0], (y - P.off[1]) / P.R - b.c[1], (z - P.off[2]) / P.R - b.c[2]) * P.R / b.a; if (q < 1.7) h += bowl(q, deep(b.a) * 1.25); }
    if (at < 420 && s > -200 && s < P.ride + 200) for (const q of S.flat) { const a = s - q.s, b = t - q.t, w = q.r * 1.6; if (Math.abs(a) < w && Math.abs(b) < w) { const e = Math.hypot(a, b); if (e < w) h = lerp(q.h, h, sstep(q.r, w, e)); } }
    if (at < 480) { const q = S.flat[1]; h += K.dug((s - q.s) * S.side, (t - q.t) * S.side); }
    const o = S.ore; if (P.pS && s > o.a - 24 && s < o.b + 24) { const e = Math.abs(t - o.at(s)); if (e < 16) h = lerp(P.Hat(s) - .62, h, sstep(5.5, 16, e)); }
    return h;
  },
  mask(s, t, h, P, m) { const p = ball(P, s, t); m[0] = mare(...p); m[1] = sstep(430, 1000, Math.abs(t)) * .8; const o = P.site.ore; m[2] = s > o.a && s < o.b ? 1 - sstep(3, 9, Math.abs(t - o.at(s))) : 0; },
  uniforms(P) {
    const S = P.site, v4 = a => new THREE.Vector4(...a), fill = (list, n) => Array.from({ length: n }, (_, i) => v4(list[i] || [0, 0, 0, 0]));
    return { uPlace: { value: fill(S.paint, 22) }, uRoad: { value: fill(S.roads, 13) }, uBurst: { value: S.burst.map(b => v4([...b.c, b.a / P.R])) }, uTown: { value: v4([S.G, S.side, P.ride, S.pads[0].s]) }, uBent: { value: v4([S.ore.a, S.ore.b, 0, 0]) } };
  },
  ground: `
uniform vec4 uPlace[22]; uniform vec4 uRoad[13]; uniform vec4 uBurst[4]; uniform vec4 uTown; uniform vec4 uBent;` + PITS + `
void ground(vec3 p,vec4 st,vec4 m,vec3 n,vec3 up,float slope,float dist,inout Gnd g){
  vec3 P=up*uAir.R+uOff; vec4 a=nz(p*.017),b=nz(p*.11),c=nz(p*.0041),f=nz(p*.53); vec2 w2=fwidth(st.xy); float px=max(w2.x,w2.y)+1e-3, tone=0.; vec3 nn=vec3(0.);
  vec3 alb=mix(vec3(.142,.140,.138),vec3(.225,.222,.216),clamp(a.x*.75+c.y*.55-.18,0.,1.)); alb=mix(alb,vec3(.050,.053,.062)*(.75+.6*a.x),m.x*.92); alb=mix(alb,vec3(.29,.285,.28),m.y*(.35+.5*c.w)*(1.-m.x)); alb*=.84+.32*b.x;
#ifdef FAR
  pits(P,up,1750.,.5,nn,tone); pits(P,up,930.,.6,nn,tone); pits(P,up,620.,.9,nn,tone); pits(P,up,331.,1.3,nn,tone); pits(P,up,150.,1.4,nn,tone); pits(P,up,71.,1.2,nn,tone); tone*=1.45;
#else
  if(abs(st.y)>380.){ pits(P,up,1750.,0.,nn,tone); pits(P,up,930.,0.,nn,tone); } pits(P,up,620.,0.,nn,tone); pits(P,up,150.,0.,nn,tone);
#endif
  burst(up,px,tone);
  vec4 near=vec4(0.); float lit=0.;
#ifndef FAR
  float k1=1.-smoothstep(300.,520.,dist); if(k1>0.){ float t2=0.; pits(P,up,44.,.62,nn,t2); if(dist<170.){ float k2=1.-smoothstep(90.,170.,dist), t3=0.; vec3 n3=vec3(0.); pits(P,up,12.5,.55,n3,t3); nn+=n3*k2; t2+=t3*k2*.8; } tone+=t2*k1; }
#endif
  g.nrm=nn+(b.xyw-.5)*.30+(f.yxw-.5)*.34+(a.yxw-.5)*.16; g.rough=.97;
  // what has been done to it since: swept ground, landing pads, gardens, roads, the pit
  if(abs(st.y)<460.&&st.x>-160.&&st.x<uTown.z+160.){
    float swept=0.; for(int i=0;i<22;i++){ vec4 q=uPlace[i]; if(q.w<.5) continue; vec2 d=st.xy-q.xy; float e=length(d); if(e>q.z*1.4) continue; float ed=e+(b.x-.5)*3.+(a.x-.5)*5.;
      if(q.w<1.5){ float s=1.-smoothstep(q.z*.82,q.z*1.06,ed); swept=max(swept,s); float ang=atan(d.y,d.x); tone+=s*.10*sin(e*2.3+sin(ang*3.)*1.5)*smoothstep(.9,.2,px); }
      else if(q.w<2.5){ float s=1.-smoothstep(q.z-px,q.z+px,e); if(s>0.){ float r1=smoothstep(px,-px,abs(e-q.z+1.)-.55), r2=smoothstep(px,-px,abs(e-q.z*.52)-.28), sc=abs(fract((d.x+d.y)*.5)-.5)*2.; vec2 pl=abs(fract(d/5.)-.5); float seam=smoothstep(.47-px*.2,.5,max(pl.x,pl.y))*smoothstep(1.4,.3,px); vec3 pc=vec3(.30,.305,.32)*(.86+.28*b.x)*(1.-.4*seam); pc*=1.-.62*smoothstep(q.z*.55,0.,e+(a.x-.5)*7.); pc=mix(pc,mix(vec3(.03),vec3(.90,.42,.03),step(.5,sc)),r1*.9); pc=mix(pc,vec3(.86),r2*.85); vec2 ar=abs(d); float mk=max(smoothstep(px,-px,max(abs(ar.x-2.1)-.42,ar.y-3.1)),smoothstep(px,-px,max(ar.x-2.1,ar.y-.42))); pc=mix(pc,vec3(.88),mk*.85);
          alb=mix(alb,pc,s); g.rough=mix(g.rough,.8,s); nn=mix(nn,vec3(0.),s); g.nrm=mix(g.nrm,(b.xyw-.5)*.06,s); tone*=1.-s; }
        float an=atan(d.y,d.x)/6.2832+.5, cc=(floor(an*20.)+.5)/20., R=q.z+1.1; vec2 lp=vec2(cos((cc-.5)*6.2832),sin((cc-.5)*6.2832))*R; float ld=length(d-lp), sz=max(.34,px*.75); lit+=smoothstep(sz,sz*.35,ld)*min(1.,.34/sz*1.3)*(.35+1.3*pow(.5+.5*cos((cc-uTime*.22)*6.2832*2.),6.)); }
      else if(q.w<3.5){ float s=1.-smoothstep(q.z-.2,q.z+.2,e); if(s>0.){ float big=step(40.,q.z), mow=smoothstep(-.4,.4,sin((e+a.x*3.)*1.25))*smoothstep(1.6,.4,px); vec3 gr=mix(vec3(.050,.125,.018),vec3(.125,.235,.040),b.x*.7+a.y*.4)*(.82+.30*mow); float an=atan(d.y,d.x), sp=abs(sin(an*3.+.5))*e/3.; float path=big*max(smoothstep(1.7,1.3,abs(e-47.)),smoothstep(1.5,1.1,sp)*step(14.,e)*step(e,72.)); vec3 pv=mix(vec3(.46,.38,.27),vec3(.62,.54,.40),b.x);
          float fl=smoothstep(.56,.66,nz(vec3(st.xy*.021,.4)).x)*(1.-path); vec3 fc=mix(vec3(.85,.16,.08),mix(vec3(.95,.70,.08),vec3(.62,.22,.75),step(.5,c.x+a.w-.5)),step(.5,a.y)); gr=mix(gr,fc,fl*smoothstep(.52,.70,f.x)*.8); gr=mix(gr,pv,path); gr=mix(vec3(.05,.036,.022),gr,mix(smoothstep(.2,.5,b.w+.25),1.,big)); float edge=smoothstep(q.z-3.2,q.z-2.6,e); gr=mix(gr,pv*.9,edge*big);
          vec2 pd=d-vec2(-12.,uTown.y*34.); float pe=length(pd*vec2(.72,1.))+(a.x-.5)*4.; float wt=big*smoothstep(13.4,12.8,pe), bank=big*smoothstep(15.2,14.4,pe)*(1.-wt); gr=mix(gr,vec3(.42,.40,.36)*(.7+.6*b.x),bank); vec4 wv=nz(vec3(st.xy*.10,uTime*.10)); gr=mix(gr,vec3(.010,.075,.085),wt); g.emi+=wt*vec3(.10,.34,.40)*(.10+.5*smoothstep(.55,.75,wv.x)); g.rough=mix(g.rough,.06,wt*s);
          alb=mix(alb,gr,s); g.trans=s*.25*(1.-wt); nn=mix(nn,vec3(0.),s); g.nrm=mix(g.nrm,mix((b.xyw-.5)*.35+(f.xyw-.5)*.30,(wv.xyw-.5)*.10,wt),s); tone*=1.-s; } }
      else { float s=1.-smoothstep(q.z*.75,q.z*1.1,ed); alb=mix(alb,vec3(.095,.098,.112)*(.7+.7*b.x),s*.85); g.emi+=vec3(.05,.40,1.)*s*smoothstep(.70,.82,f.x*.55+b.y*.5)*.5; swept=max(swept,s*.5); tone+=s*.12*sin(d.x*1.7+a.x*8.)*smoothstep(1.2,.3,px); } }
    float rd=99.,ru=0.; for(int i=0;i<13;i++){ vec4 r=uRoad[i]; vec2 q=r.zw-r.xy; float l2=dot(q,q); if(l2<1.) continue; float k=clamp(dot(st.xy-r.xy,q)/l2,0.,1.), d=length(st.xy-r.xy-q*k); if(d<rd){ rd=d; ru=dot(st.xy,q)/sqrt(l2); } }
    float on=smoothstep(4.6,3.2,rd+(b.x-.5)*1.6); if(on>0.){ float rut=smoothstep(.62,.30,abs(rd-1.25)), tr=.5+.5*sin(ru*11.+b.x*2.); vec3 rc=mix(vec3(.185,.182,.178),vec3(.25,.246,.24),b.x); rc*=1.-rut*(.30+.22*tr*smoothstep(.5,.1,px)); alb=mix(alb,rc,on*.8); tone*=1.-on*.8; g.nrm*=1.-on*.6; }
    float lc=(floor(ru/22.)+.5)*22., sz=max(.30,px*.75), ld=length(vec2(ru-lc,rd-4.9)); if(rd<12.) lit+=smoothstep(sz,sz*.35,ld)*min(1.,.30/sz*1.6)*.9;
    alb=mix(alb,mix(vec3(.20,.197,.19),vec3(.27,.265,.255),b.x),swept*.55); tone*=1.-swept*.7; g.nrm*=1.-swept*.35;
    float bed=m.z; alb=mix(alb,vec3(.105,.108,.118)*(.6+.8*f.x),bed*.85); g.emi+=vec3(.05,.40,1.)*bed*smoothstep(.72,.80,f.w*.6+b.y*.45)*.8; tone*=1.-bed;
  }
  g.alb=alb*(1.+clamp(tone,-.5,1.6)); g.ao=1.-.25*clamp(-tone,0.,1.); g.emi+=vec3(1.,.72,.34)*lit*2.4;
}`,
  *models() {
    const P = { kind: 'paint', user: K.PAINT, grain: .10, grainScale: .4, rim: .25 }, paint = (geo, o) => ({ geo, ...P, ...o }), roll = (geo, o) => ({ geo, ...P, kind: 'roll', anim: K.ROLL, runs: true, ...o }), add = (geo, kind, user, o) => ({ geo, kind, user, additive: true, double: true, rim: 0, shadow: false, noHaze: true, grain: 0, order: 30, ...o });
    yield { great: paint(yield* K.greatDome(), { shadowAt: 900 }) }; yield { greatGlass: add(K.panes(K.GREAT.R, 3, 0), 'pane', K.PANE) }; yield { film: add(K.film(), 'film', K.FILM, { order: 32 }) };
    yield { garden0: paint(K.garden(18, 2, K.ORANGE)) }; yield { garden1: paint(K.garden(13.5, 2, K.TEAL)) }; yield { glass18: add(K.panes(18, 2), 'pane', K.PANE) }; yield { glass13: add(K.panes(13.5, 2), 'pane', K.PANE) }; yield { garden2: paint(K.garden(18, 2, K.YELLOW)) }; yield { hut0: paint(K.hut(K.ORANGE)) }; yield { hut1: paint(K.hut(K.TEAL)) }; yield { hut2: paint(K.hut(K.YELLOW)) }; yield { can0: paint(K.can(K.TEAL)) }; yield { can1: paint(K.can(K.ORANGE)) }; yield { link: paint(K.link()) };
    yield { rows0: paint(K.rows(3)) }; yield { rows1: paint(K.rows(8)) }; yield { rowsGlass: add(K.rowsGlass(), 'pane', K.PANE) }; yield { rise: paint(K.rising(), { shadowAt: 500 }) }; yield { riseGlass: add(K.risingGlass(), 'pane', K.PANE) }; const [fr, gl] = K.pane(); yield { slotFrame: paint(fr) }; yield { slotGlass: add(gl, 'pane', K.PANE) }; yield { mast: paint(K.mast()) }; yield { jib: paint(K.jib()) }; yield { trolley: paint(K.trolley()) }; yield { hook: paint(K.hook()) }; yield { rope: paint(K.rope()) };
    yield { print: paint(K.printer()) }; yield { bridge: paint(K.bridge()) }; yield { nozzle: paint(K.nozzle()) }; yield { dozer: paint(K.dozer()) }; yield { digger: paint(K.digger()) }; yield { boom: paint(K.boom()) }; yield { wheel: paint(K.bucketWheel()) };
    yield { quarry: { geo: yield* K.quarry(true), kind: 'cut', user: K.CUT, grain: 0, rim: 0, shadowAt: 900 } }; yield { belt: { geo: K.conveyor(), ...P, kind: 'belt', anim: K.BELT } }; yield { loader: paint(K.loader()) }; yield { tub: roll(K.tub()) }; yield { heap: paint(K.heap()) }; yield { mule: roll(K.mule()) }; yield { rails: paint(K.rails(), { shadowAt: 120 }) };
    yield { furnace: paint(K.furnace()) }; yield { hall: paint(K.hall()) }; yield { helio: paint(K.heliostat()) }; yield { mirror: paint(K.mirror()) }; yield { ray: add(K.ray(), 'beam', K.BEAM) };
    yield { ship: paint(K.ship()) }; yield { leg: paint(K.leg()) }; yield { sleeve0: paint(K.sleeve(.17)) }; yield { sleeve1: paint(K.sleeve(.11)) }; yield { door: paint(K.ramp()) }; yield { flame: add(K.flame(), 'flame', K.FLAME) }; yield { dust: add(K.dust(), 'dust', K.DUST) }; yield { tower: paint(K.tower()) }; yield { radar: paint(K.radar()) }; yield { dish: paint(K.dish()) };
    yield { rover: roll(K.rover()) }; yield { hauler: roll(K.hauler()) }; yield { astro: { geo: K.astro(), ...P, kind: 'astro', anim: K.ASTRO, shadowAt: 120 } }; yield { settler0: { geo: K.settler('#e8782a', '#34496b', '#c98a62', '#3a2a20'), ...P, kind: 'astro', anim: K.ASTRO, shadowAt: 110 } }; yield { settler1: { geo: K.settler('#2a9a92', '#e8e2d0', '#f0c8a0', '#b5562a'), ...P, kind: 'astro', anim: K.ASTRO, shadowAt: 110 } }; yield { settler2: { geo: K.settler('#f2c230', '#5a3a6a', '#7a4a30', '#17120f'), ...P, kind: 'astro', anim: K.ASTRO, shadowAt: 110 } };
    yield { solar: paint(K.solar()) }; yield { tanks: paint(K.tanks()) }; yield { crates0: paint(K.crates(2)) }; yield { crates1: paint(K.crates(7)) }; yield { beams: paint(K.beams()) }; yield { flood: paint(K.flood()) }; yield { barrier: paint(K.barrier(), { shadowAt: 120 }) }; yield { peg: paint(K.peg(), { shadowAt: 60, range: 300 }) }; yield { flag: paint(K.flag(), { double: false }) }; yield { picture: paint(K.picture()) };
    const leaf = (geo, far) => ({ geo, far, kind: 'leaf', user: LEAF, rim: .18, trans: 1 }); yield { oak: leaf(tree(new Rng(5), 0, 2), tree(new Rng(5), 0, 1)) }; yield { oak2: leaf(tree(new Rng(18), 1, 2), tree(new Rng(18), 1, 1)) }; yield { oak3: leaf(tree(new Rng(29), 2, 2), tree(new Rng(29), 2, 1)) }; yield { poplar: leaf(poplar(new Rng(7), 2), poplar(new Rng(7), 1)) }; yield { hedge: leaf(hedge(new Rng(3))) };
    yield { palm: { geo: K.palm(3), kind: 'plant', rim: .2, grain: .3, shadowAt: 200 } }; yield { broad: { geo: K.broad(4), kind: 'plant', shadowAt: 120 } }; yield { bed0: paint(K.bed(2), { shadowAt: 140 }) }; yield { bed1: paint(K.bed(9), { shadowAt: 140 }) }; yield { cloche: paint(K.cloche(), { shadowAt: 120 }) }; yield { clocheGlass: add(K.panes(1.5, 1, .35), 'pane', K.PANE, { range: 260 }) }; yield { grow: paint(K.growLamp(), { shadowAt: 140 }) }; yield { platform: paint(K.platform()) };
    const grass = o => ({ kind: 'grass', user: GRASS, double: true, rim: 0, grain: .1, shadow: false, range: 170, ...o }); yield { tuft: grass({ geo: tuft(new Rng(4), '#4f8a1e', '#b9d25a', 0), sway: .25 }) }; yield { bloom: grass({ geo: tuft(new Rng(5), '#4f8a1e', '#ffffff', 1) }) }; yield { birds: { geo: birds(), kind: 'birds', anim: FLAP, double: true, shadow: false } };
    yield { rock: { geo: boulder(new Rng(2), '#8f8d8a'), kind: 'rock', user: ROCK, shadowAt: 160 } }; yield { stone: { geo: boulder(new Rng(2), '#8f8d8a', 1), kind: 'rock', user: ROCK, shadowAt: 60 } }; yield { bent: paint(trestleBent('#dfe3e8'), { shadowAt: 260 }) }; yield { deck: paint(trestleDeck('#8d95a1'), { shadowAt: 260 }) };
  },
  *scatter(A) {
    const { rng, planet: P, s0, s1 } = A, S = P.site, { side, G, ore } = S, den = P.q.density, far = -side, here = s => s >= s0 && s < s1, clear = (s, t, r) => S.items.every(q => q.kind === 'mirrors' || Math.hypot(q.s - s, q.t - t) > q.r + r) && (s < ore.a - 6 || s > ore.b + 6 || Math.abs(t - ore.at(s)) > r + 4), road = (s, t) => S.roads.every(([a, b, c, d]) => { const x = c - a, y = d - b, k = clamp(((s - a) * x + (t - b) * y) / (x * x + y * y)); return Math.hypot(s - a - x * k, t - b - y * k) > 6; }), az = this.light.key.az * S.flip * PI / 180, face = Math.atan2(-Math.sin(az), Math.cos(az));
    yield* trestle(A, 'bent', 'deck', 8);
    // the ore line
    for (let s = Math.ceil(Math.max(s0, ore.a) / 7.9) * 7.9; s < Math.min(s1, ore.b); s += 7.9) { const m = (ore.at(s + 2) - ore.at(s - 2)) / 4, l = Math.hypot(1, m), g = (P.Hat(s + 4) - P.Hat(s - 4)) / 8; for (const q of [-2.4, 2.4]) A.put('rails', s - q * m / l, ore.at(s) + q / l, { yaw: -Math.atan(m), rz: Math.atan(g / l), lift: -.02, sy: 1, scale: l * .5 + .5 }); } yield;
    for (const q of S.items) if (here(q.s)) {
      const r = new Rng(P.seed + Math.round(q.s * 7)), at = (kind, ds, dt, o) => A.put(kind, q.s + ds, q.t + dt, { y: q.h, ...o });
      if (q.kind === 'garden') { const n = q.R > 15 ? 26 : 14; at('garden' + q.tint, 0, 0, { yaw: side > 0 ? PI / 2 : -PI / 2, tint: [1, 1, 1] }); at(q.R > 15 ? 'glass18' : 'glass13', 0, 0); for (let i = 0; i < n; i++) { const a = r.range(0, TAU), e = Math.sqrt(r.next()) * q.R * .74, k = r.next(), hi = 1 - e / q.R; at(k < .22 ? 'oak' : k < .40 ? 'oak2' : k < .62 ? 'palm' : k < .82 ? 'broad' : 'poplar', Math.cos(a) * e, Math.sin(a) * e, { scale: k < .4 || k >= .82 ? (.35 + .55 * hi) * r.range(.8, 1.05) : k < .62 ? .7 + .6 * hi : r.range(.8, 1.3), yaw: r.range(0, TAU), trans: .5, tint: leafy(r) }); } for (let i = 0; i < 4; i++) at('grow', Math.cos(i * 1.57 + .7) * q.R * .55, Math.sin(i * 1.57 + .7) * q.R * .55, {}); for (let i = 0; i < 3; i++) at('settler' + i, r.range(-.4, .4) * q.R, r.range(-.4, .4) * q.R, { phase: r.pick([0, 20, 30]) + r.range(0, 9), yaw: r.range(0, TAU) }); }
      if (q.kind === 'homes') { const y = Math.sign(q.t - A.L(q.s)) > 0 ? PI / 2 : -PI / 2, o = r.int(0, 2); at('can' + (o & 1), 0, 0, { yaw: 0 }); for (const u of [-1, 1]) { at('link', u * 9.4, 0, { lift: 0 }); at('hut' + (o + (u > 0 ? 1 : 0)) % 3, u * 19.6, 0, { yaw: u > 0 ? PI : 0 }); } at('hut' + (o + 2) % 3, 1, Math.sign(y) * 15.5, { yaw: y + .5 }); at('flood', 9, -Math.sign(y) * 8, { yaw: y + PI }); for (let i = 0; i < 3; i++) at('astro', r.range(-20, 20), -Math.sign(y) * r.range(8, 13), { phase: r.pick([0, 10, 30]) + r.range(0, 9), yaw: -y + r.range(-.6, .6) }); at('crates' + (o & 1), r.range(-10, 10), Math.sign(y) * -14, { yaw: r.range(-.2, .2) }); }
      if (q.kind === 'rows') for (let i = 0; i < 4; i++) { const t = (i - 1.5) * 11.8; at('rows' + (i & 1), 0, t); at('rowsGlass', 0, t); }
      if (q.kind === 'tanks') at('tanks', 0, 0, { yaw: r.range(-.2, .2) }); if (q.kind === 'picture') A.put('picture', q.s, q.t, { yaw: far * .30 }); if (q.kind === 'solar') for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) at('solar', i * 11.5 + (j & 1) * 5, j * 12.4, { yaw: face });
      if (q.kind === 'mirrors') { const T = S.items.find(q => q.kind === 'smelt'), D = new THREE.Vector3(), N = new THREE.Vector3(), el = this.light.key.el * PI / 180, sun = new THREE.Vector3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)); for (let j = 0; j < 5; j++) for (let i = 0, n = 7 + j; i < n; i++) { const e = 38 + j * 13, a = (i / (n - 1) - .5) * 2.35, s = T.s + Math.sin(a) * e, t = T.t + side * Math.cos(a) * e, h = A.h(s, t); D.set(T.s - s, T.h + K.HOT - h - 3, T.t - t); const l = D.length(); N.copy(D).divideScalar(l); A.put('helio', s, t, { lift: -.1 }); A.put('ray', s, t, { y: h + 3, yaw: Math.atan2(-N.z, N.x), rz: -Math.acos(clamp(N.y, -1, 1)), scale: 1.7, sy: l / 1.7, glow: .10 }); N.add(sun).normalize(); A.put('mirror', s, t, { y: h + 3, yaw: Math.atan2(-N.z, N.x), rz: -Math.acos(clamp(N.y, -1, 1)) }); } }
      if (q.kind === 'pad') { for (let i = 0; i < 3; i++) { const a = r.range(0, TAU); at('flood', Math.cos(a) * 25, Math.sin(a) * 25, { y: undefined, lift: 0, yaw: PI - a }); } for (let i = 0; i < 2; i++) { const a = r.range(0, TAU), s = q.s + Math.cos(a) * 29, t = q.t + Math.sin(a) * 29; if (road(s, t) && clear(s, t, 6)) A.put('crates' + i, s, t, { yaw: r.range(0, 6) }); } for (let i = 0; i < 4; i++) { const a = PI / 2 * far * -1 + r.range(-1, 1); A.put('astro', q.s + Math.cos(a) * 24, q.t + Math.sin(a) * 24, { phase: r.pick([0, 0, 30]) + r.range(0, 9), yaw: PI - a }); } }
      if (q.kind === 'rise') { for (let i = 0; i < 6; i++) { const a = r.range(0, TAU), s = q.s + Math.cos(a) * 45, t = q.t + Math.sin(a) * 45; if (Math.abs(t - A.L(s)) > 34) A.put(['beams', 'crates0', 'flood', 'beams', 'crates1', 'flood'][i], s, t, { yaw: PI - a + (i % 3 === 0 ? 1.2 : 0) }); } for (let i = 0; i < 7; i++) { const a = r.range(0, TAU), e = r.pick([r.range(5, 28), r.range(38, 43)]); at('astro', Math.cos(a) * e, Math.sin(a) * e, { y: q.h + (e < 30 ? .45 : 0), phase: r.pick([20, 20, 30, 0]) + r.range(0, 9), yaw: r.range(0, TAU) }); } }
      if (q.kind === 'print') for (let i = 0; i < 4; i++) at('astro', r.range(-16, 16), r.sign() * r.range(13, 16), { phase: r.pick([20, 30]) + r.range(0, 9), yaw: r.range(0, TAU) });
    }
    yield;
    // the great garden: trees, beds, a pond, a platform with people on it
    if (s0 < G + 80 && s1 > G - 80) { const r = new Rng(P.seed + 77), y = S.flat[0].h, pond = (s, t) => Math.hypot((s + 12) * .72, t - side * 34) < 17, stand = (s, t) => t * far > 5 && t * far < 14 && Math.abs(s) < 27, put = (kind, ds, t, o) => { if (here(G + ds)) A.put(kind, G + ds, t, { y, ...o }); };
      put('platform', 0, far * 7.2, { y: y + .62 + .55, yaw: far > 0 ? 0 : PI }); for (let i = 0; i < 9; i++) put('settler' + i % 3, r.range(-21, 21), far * r.range(8.0, 11), { y: y + 1.17, phase: (i < 6 ? 0 : 30) + r.range(0, 9), yaw: far * PI / 2 + r.range(-.4, .4) });
      for (let i = 0; i < 210; i++) { const a = r.range(0, TAU), e = 9 + 60 * Math.sqrt(r.next()), s = Math.cos(a) * e, t = Math.sin(a) * e, k = r.next(), big = Math.abs(t) > 19, ok = Math.abs(t) > 9 && !pond(s, t) && !stand(s, t) && Math.abs(e - 47) > 3 && Math.abs(Math.sin(Math.atan2(t, s) * 3 + .5)) * e / 3 > 2.4; const o = { yaw: r.range(0, TAU), trans: .5, tint: leafy(r) }, sz = r.range(.75, 1.25); if (!ok) continue; if (!big) put(k < .7 ? 'broad' : 'hedge', s, t, { ...o, scale: sz * .9 }); else put(k < .22 ? 'oak' : k < .42 ? 'oak2' : k < .58 ? 'oak3' : k < .76 ? 'palm' : k < .92 ? 'broad' : 'poplar', s, t, { ...o, scale: k >= .58 && k < .92 ? sz * 1.25 : sz * lerp(1.05, .7, e / 70) }); }
      for (let i = -7; i <= 7; i++) for (const g of [-1, 1]) for (const q of [12.4, 16.2]) { const s = i * 8.3, t = g * (q + (g === far ? 3 : 0)); if (Math.hypot(s, t) < 66 && !(g === far && Math.abs(s) < 28)) put('bed' + (i + (q > 14 ? 1 : 0) & 1), s, t, { yaw: r.chance(.5) ? 0 : PI }); }
      for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * TAU, s = Math.cos(a) * 40, t = Math.sin(a) * 40; if (Math.abs(t) > 14 && !pond(s, t)) put('grow', s, t, { yaw: a }); } for (let i = 0; i < 16; i++) { const a = r.range(0, TAU), e = 47 + r.range(-1, 1); if (Math.abs(Math.sin(a) * e) > 12) put('settler' + i % 3, Math.cos(a) * e, Math.sin(a) * e, { phase: r.pick([0, 20, 30]) + r.range(0, 9), yaw: r.range(0, TAU) }); } for (let i = 0; i < 3; i++) put('birds', r.range(-30, 30), r.sign() * r.range(18, 34), { y: y + r.range(24, 36), scale: .55, tint: [3, 3, 3] }); yield;
      const n = Math.round(3400 * den * P.q.grass); for (let i = 0; i < n; i++) { const s = rng.range(s0, s1) - G, a = rng.next(), t = rng.sign() * (5.4 + 60 * a * a); if (Math.hypot(s, t) > 71 || pond(s, t) || stand(s, t)) continue; const k = noise3(s * .06, t * .06, 3), g = rng.range(.8, 1.15); if (k > .12 && rng.chance(.7)) put('bloom', s, t, { scale: rng.range(.8, 1.3), yaw: rng.range(0, TAU), far: 160, trans: .4, tint: k > .34 ? [1, .35, .25] : noise3(s * .05, t * .05, 9) > 0 ? [1, .8, .2] : [.85, .45, 1] }); else put('tuft', s, t, { scale: rng.range(.7, 1.25), yaw: rng.range(0, TAU), far: 160, trans: .5, tint: [g, g, g * .9] }); if (i % 500 === 499) yield; }
    }
    // small things by the line, and people to wave
    for (let i = 0; i < 9; i++) { const s = rng.range(s0, s1), g = rng.sign(), t = A.L(s) + g * rng.range(7.5, 16); if (s < 40 || s > P.ride - 30 || !clear(s, t, 2) || !road(s, t) || P.span(s) > .3) continue; const k = rng.next(); if (k < .30) { A.put('cloche', s, t, { yaw: rng.range(0, TAU) }); A.put('clocheGlass', s, t, {}); } else if (k < .52) A.put('astro', s, t, { phase: rng.pick([0, 0, 10, 30]) + rng.range(0, 9), yaw: g * PI / 2 + rng.range(-.7, .3) * g }); else if (k < .68) A.put('barrier', s, t, { yaw: rng.range(-.3, .3) }); else for (let j = 0; j < 5; j++) A.put('peg', s + j * 3.2 - 6, t + rng.range(-.2, .2), { yaw: rng.range(0, TAU) }); }
    for (let i = 0; i < 12; i++) { const s = rng.range(s0, s1), t = A.L(s) + rng.sign() * rng.range(33, 170); if (s < 60 || s > P.ride - 40 || !clear(s, t, 8) || !road(s, t)) continue; A.put(rng.pick(['crates0', 'crates1', 'beams', 'flood', 'flood', 'solar']), s, t, { yaw: face + rng.range(-.15, .15) }); } yield;
    if (here(S.cross)) for (const g of [-1, 1]) for (const d of [-1, 1]) A.put('barrier', S.cross + d * 2.2, A.L(S.cross) + g * 8.4, { yaw: PI / 2 }); const flag = 96; if (here(flag)) { const t = A.L(flag) + far * 15; A.put('flag', flag, t, { yaw: .2 }); for (let i = 0; i < 6; i++) A.put('peg', flag + Math.cos(i * TAU / 6) * 5, t + Math.sin(i * TAU / 6) * 5, { yaw: i }); A.put('astro', flag + 3, t - far * 6.5, { phase: 3, yaw: -far * PI / 2 }); }
    for (let i = 0; i < 190 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (6.5 + 330 * a * a); if (!clear(s, t, 1) || !road(s, t) || (P.span(s) > .3 && Math.abs(t - A.L(s)) < 12)) continue; const q = Math.pow(rng.next(), 7), g = rng.range(.75, 1.15), size = .13 + lerp(.7, 2.6, sstep(20, 120, Math.abs(t - A.L(s)))) * q; A.put(size > .55 ? 'rock' : 'stone', s, t, { scale: size, sy: rng.range(.6, 1), yaw: rng.range(0, TAU), lean: .6, tint: [g, g, g] }); if (i % 80 === 79) yield; }
  }
};
const leafy = r => { const k = r.range(.8, 1.2), w = r.range(-.12, .16); return [k * (1 + w), k, k * (1 - w * 1.2)]; };
