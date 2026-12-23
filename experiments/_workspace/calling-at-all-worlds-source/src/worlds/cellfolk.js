import * as THREE from 'three';
import { Mesher } from '../lib/mesher.js';
import { sstep, lerp, clamp, Rng, TAU, PI, hexLin, mixc } from '../lib/math.js';
import { GEL, TINT, SEE, TRAIN, smooth, capsule } from './cellkit.js';

// The big ones: slippers that row, a bear with eight legs, the amoeba, the ladder of life, and what lets fall a drop on the jelly
const { CORAL, PINK, HONEY, LEMON, LIME, JADE, AQUA, SEA, GRAPE, PLUM, CREAM } = TINT, WHITE = [1, 1, 1], INKY = hexLin('#1b1230');

// ---- Slippers: they lie along x, front to the right, and are covered with hairs that beat in waves
export const SLIP = { L: 13, hair: 1.9 };
const girth = (x, a) => { const u = clamp((x / SLIP.L + 1) / 2), r = 4.5 * Math.pow(Math.max(0, Math.sin(PI * Math.pow(u, .80))), .60) * (1 - .12 * u), d = Math.atan2(Math.sin(a - .9 + x * .07), Math.cos(a - .9 + x * .07)); return r * (1 - .42 * Math.exp(-d * d / .22) * sstep(-3, 3, x) * (1 - .55 * sstep(8, 13, x))); };
function* slipper(near) { // hundreds of hairs: a few rows at a time
  const m = new Mesher(), L = SLIP.L; m.tint(WHITE).mat(.10).surf(near ? 44 : 20, near ? 40 : 16, (u, v) => { const a = u * TAU, x = -L * Math.cos(v * PI), r = girth(x, a); return [x, Math.cos(a) * r, Math.sin(a) * r]; }, { closeU: true });
  const rows = near ? 34 : 14, w = near ? .085 : .16; for (let i = 0; i < rows; i++) { if (i % 11 === 0) yield {}; const x = -L * Math.cos((i + .8) / (rows + .6) * PI), n = Math.max(5, Math.round(girth(x, 2.6) * (near ? 5.6 : 2.6))); for (let j = 0; j < n; j++) { const a = (j + (i % 2) * .5) / n * TAU, e = .05, P = (x, a) => { const r = girth(clamp(x, -L * .999, L * .999), a); return [x, Math.cos(a) * r, Math.sin(a) * r]; }, p = P(x, a), px = P(x + e, a), pa = P(x, a + e), A = px.map((q, k) => q - p[k]), B = pa.map((q, k) => q - p[k]); let N = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]; const l = Math.hypot(...N) || 1; N = N.map(q => q / l); if (N[1] * p[1] + N[2] * p[2] < 0) N = N.map(q => -q); const bl = Math.hypot(...B) || 1, T = B.map(q => q / bl), row = [], K = near ? 3 : 1; for (let k = 0; k <= K; k++) { const t = k / K; row.push([-1, 1].map(s => m.v(...p.map((q, z) => q + N[z] * SLIP.hair * t + T[z] * s * w * (1 - t * .8)), ...N, WHITE, 1, [.4, 1, 0, Math.max(.004, t)]))); } for (let k = 0; k < K; k++) m.quad(row[k][0], row[k][1], row[k + 1][1], row[k + 1][0]); } } return m.build();
}
const BEAT = `void anim(inout vec3 p,inout vec3 n,float ph){ float t=aMat.w; if(t>0.){ vec3 b=p-n*${SLIP.hair.toFixed(2)}*t; float w=uTime*10.5-b.x*1.05+atan(b.z,b.y)*2.+ph, k=.78*sin(w)-.30; k*=.55+.65*t; vec3 e=vec3(1.,0.,0.)-n*n.x; e/=max(length(e),.05); p=b+(n*cos(k)+e*sin(k))*${SLIP.hair.toFixed(2)}*t; } p.y+=.40*sin(p.x*.17-uTime*1.7+ph); p.z+=.40*cos(p.x*.15-uTime*1.3+ph*2.); }`;
const SLIPPER = GEL + `void user(inout Surf s){ vec3 c=s.alb; s.metal=0.; if(vM.y>.5){ s.emi=mix(c,vec3(1.),.62)*under()*1.5; s.alb=c*.4; s.rough=.4; return; } float n=nz(vO*.16+vI.x).x, g=nz(vO*.62+vI.x).y; vec3 e=gel(c,s.N,.70);
  e*=.86+.34*smoothstep(.35,.75,g); e=organ(e,vec3(-1.6,.3,.2),vec3(3.1,1.35,1.4),c*c*.30+vec3(.10,.0,.10),.55); e=organ(e,vec3(1.7,1.1,-.5),vec3(.75),vec3(.9,.2,.5),1.4);
  for(int i=0;i<7;i++){ float f=float(i), a=uTime*.16+f*.8976+vI.x; vec3 q=vec3(8.2*cos(a)-1.,1.9*sin(a*2.+f),1.8*cos(a*1.3+f*2.)); e=organ(e,q,vec3(.62+.24*sin(f*2.3)),h11(f*3.1+1.)<.45?vec3(.20,.62,.10):(h11(f*3.1+1.)<.75?vec3(1.,.50,.06):vec3(.95,.95,.60)),1.6); }
  for(int i=0;i<2;i++){ float T=fract(uTime*.21+float(i)*.5+vI.x), r=1.45*smoothstep(0.,.80,T)*(1.-smoothstep(.90,.985,T)); vec3 q=vec3(i==0?6.8:-7.2,0.,0.); vec2 d=vec2(vO.x-q.x,atan(vO.z,vO.y)*3.2); float R=length(d), A=atan(d.y,d.x), ray=smoothstep(.55,.95,cos(A*7.))*smoothstep(3.6,1.4,R)*step(r*.7,R)*(1.-.75*smoothstep(.2,.8,T)*(1.-smoothstep(.90,1.,T))); e=mix(e,vec3(.94,1.,1.)*under()*2.1,.60*ray); if(r>.05) e=organ(e,q+vec3(0.,1.6,0.),vec3(r),vec3(.94,1.,1.),1.0); }
  s.emi=e*(.92+.2*n); s.alb=c*.26; s.rough=.09; }`;

// ---- The bear. It is really a water bear, it is really this shape, and it really has eight legs. Body along x; it stretches and bends as it walks
export const BEAR = { hips: [[8.3, 3.0], [2.4, 3.9], [-3.6, 3.9], [-9.6, 2.7]], hipY: -2.2, spread: 5.6, tall: 6.3 };
const FOLD = [-7.0, -1.1, 4.9, 8.6], plump = x => { const u = (x + 13) / 26.4; let r = 5.3 * Math.pow(Math.max(0, Math.sin(PI * Math.pow(clamp(u), .92))), .50) * lerp(1, .66, sstep(4, 13, x)) ; for (const f of FOLD) r *= 1 - .11 * Math.exp(-(((x - f) / .50) ** 2)); return r; };
function bearBody(near) {
  const m = new Mesher(); m.mat(.16).tint(WHITE).surf(near ? 36 : 20, near ? 62 : 28, (u, v) => { const a = u * TAU, x = -13 * Math.cos(v * PI * .965), r = plump(x), c = Math.cos(a), s = Math.sin(a); return [x, c * r * (c > 0 ? 1.0 : .84), s * r * 1.04]; }, { closeU: true, color: (u, v) => { const c = Math.cos(u * TAU); return [...mixc(WHITE, [1, .93, .82], sstep(.2, -.6, c)), .72 + .28 * sstep(-1, .2, c)]; } });
  const x = 12.75; m.tint([1, .72, .70]).mat(.2, .3).push(x, -.05, 0, { rz: -PI / 2 }).torus(1.42, .42, near ? 26 : 12, near ? 9 : 5).pop(); m.tint(PLUM).mat(.5, .3).push(x - .12, -.05, 0, { rz: -PI / 2 }).cyl(1.25, 1.25, .12, near ? 22 : 10).pop(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; m.tint([1, .60, .62]).mat(.2, .3).push(x + .30, -.05 + Math.cos(a) * 1.02, Math.sin(a) * 1.02).ball(.36, 8, 6).pop(); }
  for (const z of [-1, 1]) { m.tint(INKY).mat(.05, .3).push(10.2, 2.12, z * 2.05).ball(.46, 12, 8).pop(); m.tint(WHITE).mat(.05, .3, .12).push(10.42, 2.42, z * 2.22).ball(.14, 6, 4).pop(); } return m.build();
}
function bearLeg(near) { const m = new Mesher(); m.tint(WHITE).mat(.16).lathe([[0, -.02], [1.9, 0], [2.15, .10], [2.0, .26], [2.05, .36], [1.72, .52], [1.74, .62], [1.42, .80], [1.40, .92], [.9, 1.02], [0, 1.05]].map(([r, y]) => [r, y]).reverse().map(([r, y]) => [r, -y]), near ? 20 : 9, { crease: 9 }); return m.build(); }
function bearPaw(near) { const m = new Mesher(); m.tint(WHITE).mat(.16).push(0, .55, 0, { sy: .78 }).ball(1.42, near ? 16 : 8, near ? 10 : 5).pop(); for (let k = 0; k < 4; k++) { const a = (k - 1.5) * .46, c = Math.cos(a), s = Math.sin(a); m.tint(hexLin('#5a2a1c')).mat(.18, .3).tube(smooth([[c * 1.0, .62, s * 1.0], [c * 1.75, .85, s * 1.75], [c * 2.35, .55, s * 2.35], [c * 2.55, .02, s * 2.55]], near ? 8 : 4), t => .22 * (1 - .8 * t), near ? 6 : 4, { cap: false }); } return m.build(); }
const AMBLE = `void anim(inout vec3 p,inout vec3 n,float ph){ float y=.75*sin(ph+p.x*.20), d=.15*cos(ph+p.x*.20), k=iMisc.w*smoothstep(5.,12.5,p.x), c=cos(k), s=sin(k); vec2 q=vec2(p.x-6.,p.z); if(k!=0.){ p.x=6.+c*q.x-s*q.y; p.z=s*q.x+c*q.y; n.xz=mat2(c,s,-s,c)*n.xz; } p.z+=y; n.x-=d*n.z; p.y+=.16*sin(ph*2.+p.x*.35); }`;
const BEARSKIN = GEL + `void user(inout Surf s){ vec3 c=s.alb; if(vM.y>.2){ s.metal=0.; s.emi=c*under()*.7; return; } float n=nz(vO*.21).x, g=nz(vO*1.1).y; vec3 e=gel(c,s.N,.80);
  #ifdef INSIDE
  e=organ(e,vec3(-1.,-.4,0.),vec3(8.8,1.9,2.0),vec3(.30,.42,.05)*(.6+.8*g),.42); e=organ(e,vec3(9.,-.1,0.),vec3(3.3,.55,.55),vec3(1.,.9,.7),1.2); for(int i=0;i<5;i++){ float f=float(i); e=organ(e,vec3(-8.+f*2.9,2.35+.4*sin(f*2.),1.5*sin(f*2.6)),vec3(.95,.85,.85),vec3(1.,.72,.40),.9); }
  #endif
  s.emi=e*(.90+.26*n); s.alb=c*.30; s.rough=.14; }`;

// ---- One germ out of the drop. It never stops being two
export const CELL = { R: 1.15, L: 1.55 };
function cell(near) { const m = new Mesher(); m.tint(WHITE).mat(.10).push(0, 0, 0, { rz: -PI / 2 }); capsule(m, CELL.R, CELL.L, near ? 24 : 12, near ? 8 : 4); return m.pop().build(); }
const SPLIT = GEL + `void user(inout Surf s){ vec3 c=s.alb; float n=nz(vO*.5+vI.x).x, g=nz(vO*1.2+vI.x).y; vec3 e=gel(c,s.N,.75); e=organ(e,vec3(-.72,0.,0.),vec3(.95,.52,.52),vec3(.95,.16,.36)*(.5+.9*g),1.9); e=organ(e,vec3(.85,.10,0.),vec3(.80,.46,.48),vec3(.95,.16,.36)*(.5+.9*g),1.9); s.emi=e*(.92+.2*n); s.alb=c*.26; s.rough=.08; }`;
// The giant dropper that the drop hangs from: the glass, and what is in it
function dropper(near) { const m = new Mesher(); m.tint(WHITE).mat(.05).lathe([[.95, 0], [1.15, 0], [1.35, 3], [2.0, 9], [5.6, 19], [6.2, 24], [6.2, 230]], near ? 36 : 16, { crease: 9 }); return m.build(); }
function brew(near) { const m = new Mesher(); m.tint(WHITE).mat(.1).lathe([[.75, .1], [1.0, 3], [1.6, 9], [5.0, 19], [5.7, 24], [5.7, 96], [0, 96]], near ? 30 : 14, { crease: .9 }); return m.build(); }
const TUBE = `void user(inout Surf s){ vec3 V=-normalize(vP); float nv=abs(dot(s.N,V)), f=pow(1.-nv,2.2), h=vO.y, w=fwidth(h), m=smoothstep(.22+w,.10,abs(mod(h,12.)-6.))*step(30.,h)*step(0.,vO.x)*step(abs(vO.z),mod(h,60.)<12.?4.:2.4); vec3 kh=normalize(uKeyDir-uUp*dot(uKeyDir,uUp)), R=reflect(-V,s.N); R-=uUp*dot(R,uUp); float b=smoothstep(.93,.95,dot(normalize(R),kh)); s.alb=vec3(0.); s.rough=.05; gAl=.12+.62*f+.45*b+.7*m; s.emi=mix(vec3(.62,.94,.94)*(.5*uAmbSky+.35*uAmbGnd),vec3(1.4),b)*(1.-m)+vec3(.02,.05,.10)*m; }`;
const LIQUID = GEL + `void user(inout Surf s){ s.emi=gel(s.alb,s.N,.6)*1.1; s.alb*=.2; s.rough=.08; }`;
function round(near) { const m = new Mesher(); m.tint(WHITE).mat(.04).ball(1, near ? 36 : 18, near ? 24 : 12); return m.build(); }
// water in the air or lying on the jelly. The copy's last number says how it is held: 1 hanging from the tip, 0 free, -1 lying down
const WATER = `void anim(inout vec3 p,inout vec3 n,float ph){ float k=iMisc.w; if(k>0.){ float u=smoothstep(-.2,1.,p.y); p.xz*=1.-.62*k*u*u; p.y+=.55*k*u*u; n.y+=.4*k*u; } else if(k<0.){ float w=-k; p.y=mix(p.y,max(p.y,-.12)*(1.-.12*dot(p.xz,p.xz)),w); } p+=n*.035*sin(uTime*7.+p.y*4.+ph)*(1.-abs(k)); }`;
const WET = `void user(inout Surf s){ vec3 V=-normalize(vP), nh=s.N-uUp*dot(s.N,uUp), kh=normalize(uKeyDir-uUp*dot(uKeyDir,uUp)); float nv=max(dot(s.N,V),0.), f=pow(1.-nv,1.8), c=smoothstep(.45,.97,-dot(nh,kh))*smoothstep(.02,.35,nv); vec3 d=normalize(-V-s.N*2.2*sqrt(max(1.-nv*nv,0.))); float lie=clamp(-vI.y,0.,1.); gAl=clamp(mix(.34+.62*f,.08+.62*f*f,lie)+.30*c,0.,.96); s.alb=vec3(0.); s.rough=.03; s.metal=0.; s.trans=0.; s.emi=envAt(d,.22)*mix(vec3(.58,.88,1.),vec3(.22,.50,.66),f)*.95+vec3(1.,.98,.88)*(uKeyCol*.45+uAmbGnd*.25)*c; }`;

// ---- The ladder: beads and straight pieces for its two sides, and rungs that part in the middle. The pieces never change their length: where the ladder
// is wound up they go round, and where it has been unwound they lie to and fro like the slats of a folding gate
export const DNA = { r: 8, step: 3.4, turn: TAU / 12, high: 8.8, low: 1.5 };
export const FOLDED = DNA.r * Math.sin(DNA.turn / 2); const chord = Math.hypot(DNA.step, 2 * FOLDED);
function side() { const m = new Mesher(); m.tint(WHITE).mat(.12).push(0, 0, 0, { rz: -PI / 2 }).cyl(.42, .42, chord, 14, { cap: false }).pop(); return m.build(); }
function knob() { const m = new Mesher(); m.tint(WHITE).mat(.10).ball(KNOB, 20, 13); return m.build(); }
export const KNOB = .95;
function rung(i, near) { // from the side at 0 to the middle, along x. The two sorts end in a tongue and in a groove
  const m = new Mesher(), L = DNA.r - .95; m.tint(WHITE).mat(.12); const end = i ? [[L - .55, -.62], [L + .30, -.62], [L + .30, -.24], [L - .55, -.24], [L - .55, .24], [L + .30, .24], [L + .30, .62], [L - .55, .62]] : [[L - .55, -.62], [L - .55, -.24], [L + .28, -.24], [L + .28, .24], [L - .55, .24], [L - .55, .62]];
  m.push(0, 0, 0, { rz: -PI / 2 }).lathe([[.40, .8], [.40, 2.4], [.62, 2.7], [.62, L - 1.1], [.56, L - .9], [0, L - .9]], near ? 14 : 8, { crease: .9 }).pop(); m.slab([[L - 1.0, -.62], ...end, [L - 1.0, .62]], 1.1); return m.build();
}
const SWEET = GEL + `void user(inout Surf s){ vec3 c=s.alb; float n=nz(vO*.4+vI.x).x; s.emi=gel(c,s.N,.9)*(.92+.25*n)*(1.+.8*vM.z); s.alb=c*.28; s.rough=.08; }`;

// ---- The way in through the glass: a brass collar bolted round the hole, with a seal of red rubber in it. It faces along x
export const HOLE = 14;
function collar() { const m = new Mesher(); m.push(0, 0, 0, { rz: -PI / 2 }); m.tint(hexLin('#d8a03c')).mat(.26, .9).lathe([[HOLE - .1, -.9], [HOLE + 1.9, -.9], [HOLE + 2.3, -.45], [HOLE + 2.3, .45], [HOLE + 1.9, .9], [HOLE - .1, .9]], 72, { crease: .4 }); m.tint(hexLin('#c2313c')).mat(.5).torus(HOLE - .1, .85, 72, 10); m.tint(hexLin('#f6d488')).mat(.25, .9); for (let k = 0; k < 28; k++) for (const y of [-1.0, 1.0]) m.push(Math.cos(k / 28 * TAU) * (HOLE + 1.15), y, Math.sin(k / 28 * TAU) * (HOLE + 1.15)).ball(.36, 8, 5).pop(); m.pop(); return m.build(); }

// ---- The nucleus of the amoeba, and what else it has swallowed
function kernel() { const m = new Mesher(); m.tint(WHITE).mat(.10).ball(1, 34, 22); return m.build(); }
const KERNEL = GEL + `void user(inout Surf s){ vec3 c=s.alb; float g=nz(vO*1.9).x, h=nz(vO*4.6).y; vec3 e=gel(c,s.N,.7)*(.7+.7*smoothstep(.40,.62,g)*h+.25*g); e=organ(e,vec3(.18,.12,-.10),vec3(.34),vec3(.95,.35,.10),2.6); e=organ(e,vec3(-.42,-.2,.32),vec3(.17),vec3(.95,.35,.10),2.6); s.emi=e*1.25; s.alb=c*.25; s.rough=.10; }`;

export function* models() {
  const soft = { grain: 0, rim: .4 }, see = { uniforms: TRAIN };
  const row = yield* slipper(true); yield {}; yield { slipper: { geo: row, far: yield* slipper(false), kind: 'slipper', user: SLIPPER, anim: BEAT, inside: true, double: true, ...soft } };
  const bear = bearBody(true); yield {}; yield { bearBody: { geo: bear, far: bearBody(false), kind: 'bearBody', user: BEARSKIN, anim: AMBLE, inside: true, ...soft } }; yield { bearLeg: { geo: bearLeg(true), far: bearLeg(false), kind: 'bearLeg', user: BEARSKIN, ...soft } }; yield { bearPaw: { geo: bearPaw(true), far: bearPaw(false), kind: 'bearLeg', user: BEARSKIN, ...soft } };
  yield { cell: { geo: cell(true), far: cell(false), kind: 'cell', user: SPLIT, inside: true, ...soft } }; yield { dropper: { geo: dropper(true), far: dropper(false), kind: 'dropper', user: TUBE, glaze: true, double: true, grain: 0, rim: 0, shadow: false, order: 9 } }; yield { brew: { geo: brew(true), far: brew(false), kind: 'liquid', user: LIQUID, ...soft } }; yield { water: { geo: round(true), far: round(false), kind: 'water', user: WET, anim: WATER, glaze: true, grain: 0, rim: 0, shadow: false, order: 10 } };
  yield { side: { geo: side(), kind: 'sweet', user: SWEET, ...soft } }; yield { knob: { geo: knob(), kind: 'sweet', user: SWEET, ...soft } }; for (let i = 0; i < 2; i++) yield { ['rung' + i]: { geo: rung(i, true), far: rung(i, false), kind: 'sweet', user: SWEET, ...soft } };
  yield { collar: { geo: collar(), kind: 'collar', user: 'void user(inout Surf s){ s.emi=s.alb*(uAmbGnd*.12); }', grain: 0, rim: .2 } }; yield { kernel: { geo: kernel(), kind: 'kernel', user: KERNEL, inside: true, ...soft } };
}

// ---- The hull of the amoeba: one skin round the line, that can open at either end. All of it is worked out in the shader, from a line of points
// down its middle. v runs from the front end to the back, a goes round it, 0 to the right
export const MAW = { half: 78, R: 25, high: 8.5, rim: 18.5, lip: 2.1, n: 29, gap: 8 };
export function hull(nv, na) { const n = (nv + 1) * (na + 1), p = new Float32Array(n * 3), N = new Int8Array(n * 4), C = new Uint8Array(n * 4).fill(255), M = new Uint8Array(n * 4), I = new Uint32Array(nv * na * 6); let k = 0; for (let i = 0; i <= nv; i++) for (let j = 0; j <= na; j++) { const o = i * (na + 1) + j; p[o * 3] = i / nv; p[o * 3 + 1] = j / na * TAU; if (i && j) { const a = o - na - 2, b = a + 1, c = o - 1; I[k++] = a; I[k++] = o; I[k++] = b; I[k++] = a; I[k++] = c; I[k++] = o; } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('aMat', new THREE.BufferAttribute(M, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; }
const { half: H, R: RR, rim: RIM, lip: LIP } = MAW; export const SHUT = 1 - Math.pow(1 - (RIM / RR) ** 2, 1 / 3); // how much shorter it is with its mouth open
export const HULL = `uniform vec3 uAx[${MAW.n}]; uniform vec3 uAu[${MAW.n}]; uniform vec4 uMaw; // how far the front and the back are open, how far its arms are out, and how it shakes
vec3 spine(float x,float r,float a){ float f=clamp(x/${MAW.gap.toFixed(1)}+${((MAW.n - 1) / 2).toFixed(1)},1.001,${(MAW.n - 2.001).toFixed(3)}), w; int i=int(f); w=f-float(i); vec3 A=uAx[i-1], B=uAx[i], C=uAx[i+1], D=uAx[i+2], P=B+.5*w*(C-A+w*(2.*A-5.*B+4.*C-D+w*(3.*(B-C)+D-A))), T=normalize(mix(C-A,D-B,w)), U=normalize(mix(uAu[i],uAu[i+1],w)), S=normalize(cross(T,U)); U=cross(S,T); return P+(S*cos(a)+U*sin(a))*r; }
float lobe(float x,float a,float x0,float a0,float wx,float wa){ float d=a-a0; d=atan(sin(d),cos(d)); x=(x-x0)/wx; d/=wa; return exp(-x*x-d*d); }
vec3 skinAt(float v,float a){
  float e0=.055, x0=-${H.toFixed(1)}*(1.-${SHUT.toFixed(5)}*uMaw.x), x1=${H.toFixed(1)}*(1.-${SHUT.toFixed(5)}*uMaw.y), u=clamp((v-e0)/(1.-2.*e0),0.,1.), x=mix(x0,x1,.5-.5*cos(u*3.14159265)), q=abs(x)/${H.toFixed(1)}, r=${RR.toFixed(1)}*sqrt(max(1.-q*q*q,0.));
  // the rolled edge of an open end
  float k0=clamp((e0-v)/e0,0.,1.), k1=clamp((v-1.+e0)/e0,0.,1.), k=k0+k1, l=${LIP.toFixed(2)}*smoothstep(0.,.12,k0>0.?uMaw.x:uMaw.y); float d0=x+${H.toFixed(1)}*(1.-${SHUT.toFixed(5)}*uMaw.x), d1=${H.toFixed(1)}*(1.-${SHUT.toFixed(5)}*uMaw.y)-x;
  if(k>0.){ float b=k*3.3; x+=(k0>0.?-1.:1.)*l*sin(b); r+=l*(cos(b)-1.); }
  // it is never quite the same shape: lumps that wander, and feet that it puts out along the ground
  float t=uTime, m=smoothstep(0.,26.,min(d0,d1)), y=r; r*=1.+m*(.075*sin(a*3.+x*.085+t*.55)+.060*sin(a*2.-x*.13-t*.42+1.)+.035*sin(a*5.+x*.21+t*.8))+uMaw.w*.045*sin(x*.30-t*9.);
  r+=m*(15.*lobe(x,a,-24.,-.30,9.,.34)*(.8+.2*sin(t*.5))+12.*lobe(x,a,20.,3.35,10.,.36)*(.8+.2*sin(t*.43+1.))+14.*lobe(x,a,42.,-.22,8.,.32)*(.8+.2*sin(t*.61+2.))+11.*lobe(x,a,-46.,3.42,9.,.34)*(.8+.2*sin(t*.47+3.))+7.*lobe(x,a,2.,1.2,14.,.5)*(.7+.3*sin(t*.37)));
  // two arms that reach out for whatever is coming down the line
  float c=cos(a); x-=uMaw.z*(17.*pow(abs(c),5.)+3.*(1.-abs(c)))*exp(-max(d0,0.)/15.); return spine(x,max(r,0.),a); }
void anim(inout vec3 p,inout vec3 n,float ph){ float v=p.x, a=p.y; vec3 o=skinAt(v,a), dv=skinAt(min(v+.004,1.),a)-skinAt(max(v-.004,0.),a), da=skinAt(v,a+.01)-skinAt(v,a-.01); n=cross(da,dv); float l=length(n); n=l>1e-6?n/l:normalize(uAx[2]-uAx[1])*(v<.5?-1.:1.); p=o; }`;
export const JELLY = `void user(inout Surf s){ float a=vO.y, x=(vO.x-.5)*7., nv=abs(dot(s.N,normalize(vP))), f=pow(1.-nv,1.7); vec3 q=vec3(cos(a)*1.1,sin(a)*1.1,x); vec4 n=nz(q*.42+vec3(0.,0.,-uTime*.035)), g=nz(q*1.7+n.xyz*.4-vec3(0.,0.,uTime*.12)); float gr=smoothstep(.60,.72,g.x), h=smoothstep(.62,.74,g.y), clear=smoothstep(.30,.62,n.x);
  float out_=gl_FrontFacing?1.:0.; vec3 c=mix(vec3(.98,.085,.25),vec3(.50,.007,.16),clamp(f*1.05+.40*(1.-clear),0.,1.)); s.alb=vec3(0.); s.metal=0.; s.rough=mix(.40,.12,out_); s.ao=.12; gAl=clamp(mix(.84,.62,out_)+.36*f+.10*(1.-clear)+.12*gr+.12*h,0.,.97); s.emi=c*(uAmbGnd*.60+uAmbSky*.55+uKeyCol*.12)*(.70+.42*n.y)*mix(.74,1.,out_); s.emi=mix(s.emi,vec3(1.,.30,.34)*(uAmbGnd*.55+uAmbSky*.4),gr*.50); s.emi*=1.-.38*h; vec3 sp=vec3(q.xy*7.,q.z*7.), id=floor(sp); float o=length(fract(sp)-.5-(h33(id)-.5)*.5); s.emi=mix(s.emi,vec3(1.,.72,.22)*(uAmbGnd*.55+uAmbSky*.4),step(.78,h31(id+3.7))*smoothstep(.20,.12,o)*.8); }`;
