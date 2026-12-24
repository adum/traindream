import { Mesher } from '../lib/mesher.js';
import { noise3, sstep, lerp, clamp, Rng, TAU, PI, hexLin, mixc } from '../lib/math.js';
import { G } from '../gfx/env.js';

// Everything that grows on Stranger Still, and the stones. Nothing here has seen a train before, so all of it has something to say about ours.
const CORAL = hexLin('#ff5236'), ORANGE = hexLin('#ff9426'), CREAM = hexLin('#fff0d2'), INK = hexLin('#2a1548'), PLUM = hexLin('#55237a'), TEAL = hexLin('#149a94'), MINT = hexLin('#93e6c6'), ROSE = hexLin('#e04a86'), LEMON = hexLin('#ffe25a');
export const TINT = { CORAL, ORANGE, CREAM, INK, PLUM, TEAL, MINT, ROSE, LEMON };
const smooth = (pts, n) => { const N = pts.length - 1, out = []; for (let i = 0; i <= n; i++) { const x = i / n * N, k = Math.min(N - 1, Math.floor(x)), u = x - k, a = pts[Math.max(0, k - 1)], b = pts[k], c = pts[k + 1], d = pts[Math.min(N, k + 2)]; out.push([0, 1, 2].map(j => b[j] + .5 * u * (c[j] - a[j] + u * (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j] + u * (3 * (b[j] - c[j]) + d[j] - a[j]))))); } return out; };
export { smooth };

// ---- what the living things know about the train
export const TRAIN = { uL0a: G.uL0a, uL0b: G.uL0b }; // the ends of the strip of carriage windows
export const SEE = `
uniform vec3 uL0a; uniform vec3 uL0b;
// the way from C to the nearest of the carriage windows
vec3 toTrain(vec3 C){ vec3 ab=uL0b-uL0a; float t=clamp(dot(C-uL0a,ab)/max(dot(ab,ab),.01),0.,1.); return uL0a+ab*t-C; }
// how many metres the front of the train still has to go to be level with C. Less than nothing once it has gone by
float ahead(vec3 C){ vec3 d=normalize(uL0b-uL0a+vec3(0.,1e-5,0.)); return dot(C-uL0b,d)-19.4; }
// a direction or an offset turned into the axes of this copy
vec3 mine(vec3 d){ return qrot(vec4(-iRot.xyz,iRot.w),transpose(mat3(modelMatrix))*d); }
float wink(float ph){ float f=fract(uTime*(.15+.06*fract(ph*3.7))+ph*1.7); return smoothstep(0.,.030,f)*(1.-smoothstep(.044,.100,f)); }
`;
// An eye, painted on a ball that looks along x. q: place on the ball, A: how wide the iris is
export const EYE = `
vec3 eyeCol(vec3 q,float A,float hue,float pup){
  float a=acos(clamp(q.x,-1.,1.))/A, t=atan(q.z,q.y); vec4 w=nz(vec3(cos(t)*.45,sin(t)*.45,a*.22+hue)); float h=fract(hue)*4.;
  vec3 c1=h<1.?vec3(.02,.42,.40):(h<2.?vec3(.50,.10,.42):(h<3.?vec3(.62,.16,.02):vec3(.05,.28,.55))), c2=h<1.?vec3(.95,.72,.12):(h<2.?vec3(1.,.55,.30):(h<3.?vec3(1.,.80,.20):vec3(.45,.95,.75)));
  vec3 c=mix(vec3(.96,.93,.84),vec3(.90,.52,.50),smoothstep(1.25,3.4,a)), i=mix(c2,c1,smoothstep(.42,.92,a+(w.x-.5)*.55)); i*=.55+.95*w.y; i=mix(i,c1*.18,smoothstep(.86,.99,a));
  c=mix(c,i,smoothstep(1.03,.97,a)); return mix(c,vec3(.010,.008,.018),smoothstep(pup+.05,pup-.05,a)); }
`;
// Banded stone: the layers are level lines of one smooth noise, so they run on right round every bend, and close into eyes of their own
export const AGATE = `void user(inout Surf s){ vec3 q=vO*uLook.y*.09+vI.x*.61; float v=nz(q).x*.70+nz(q*2.1+.3).y*.24+nz(q*6.1).w*.035, f=v*uLook.w, w=fwidth(f), k=1.-smoothstep(.22,.70,w), c=.5+.5*cos(6.2831853*f), id=floor(f+.5), h=h11(id*5.3+1.7);
  vec3 a=h<.30?vec3(.92,.80,.62):(h<.55?vec3(.80,.33,.20):(h<.75?vec3(.34,.075,.17):(h<.90?vec3(.10,.38,.38):vec3(.90,.55,.22)))), m=vec3(.66,.40,.32), l=mix(a*vec3(.42,.34,.44),a,smoothstep(.0,.38,c)); l=mix(l,vec3(1.,.92,.78),smoothstep(.93,1.,c)*.55);
  s.alb=mix(m,l,k)*vC.rgb*(.84+.30*nz(vO*uLook.y*1.7).x); s.rough=mix(.62,.34,smoothstep(.3,.9,c)*k); s.emi=vec3(0.); s.trans=.85; }`; // thin-skinned stone: with the sun behind it, it glows
const LAYERS = { kind: 'agate', user: AGATE, grain: 0, grainScale: .30, glowGain: 21, rim: .3 }; // the last look value is how many layers there are

// ---- Gazers: a flower with an eye in it, on a stalk. The petals are its lids. In the model they are shut, and the shader opens them
const GAZE = { H: 3.1, x0: .166, r0: .783 };
function gazer(near) {
  const m = new Mesher(), H = GAZE.H; m.mat(.66).tube(smooth([[0, -.5, 0], [.16, .7, .06], [-.10, 1.8, -.05], [.02, H - .3, 0], [0, H, 0]], near ? 12 : 5), t => lerp(.19, .085, t) * (1 + .6 * Math.pow(1 - t, 5)), near ? 7 : 4, { cap: false, color: t => [...mixc(PLUM, TEAL, sstep(.05, .85, t)), .5 + .5 * t] });
  if (near) for (const [y, a, s] of [[.95, .4, 1], [1.55, 2.7, .8]]) { const c = Math.cos(a), z = Math.sin(a), P = []; for (let k = 0; k <= 14; k++) { const w = k / 14 * TAU, r = .40 * s; P.push([(r - Math.cos(w) * r) * 1.35 * c, y + Math.sin(w) * r * .8 + .16 * s * (1 - Math.cos(w)), (r - Math.cos(w) * r) * 1.35 * z]); } m.tint(TEAL).mat(.6).tube(P, t => .035 + .035 * Math.sin(PI * t), 4, { cap: false }); }
  m.push(0, H, 0); m.push(0, 0, 0, { rz: -PI / 2 }); if (near) m.mat(.62, 0, 0, .4).lathe([[.09, -.80], [.30, -.66], [.62, -.30], [.72, .02], [.66, .10]], 14, { crease: 9, color: k => [...mixc(TEAL, MINT, k * .7), .6 + .4 * k] }); m.pop(); m.tint([1, 1, 1]).mat(.05, 0, 0, .4).ball(.62, near ? 16 : 7, near ? 10 : 5);
  const n = 7; for (let k = 0; k < n; k++) { const th = k / n * TAU; m.mat(.58, 0, 0, .8).surf(near ? 5 : 2, near ? 6 : 2, (u, v) => { const f = lerp(78, 4, v) * PI / 180, w = PI / n * 1.12 * Math.sqrt(1 - Math.pow(v, 2.6)) + .010, a = th + (u - .5) * 2 * w, R = .80 + .05 * Math.cos((u - .5) * PI) * (1 - v); return [R * Math.cos(f), R * Math.sin(f) * Math.cos(a), R * Math.sin(f) * Math.sin(a)]; }, { flip: true, color: (u, v) => { const e = 1 - .30 * Math.pow(Math.abs(u - .5) * 2, 2); return [lerp(1, .78, v) * e, e * lerp(.95, .55, v), e * lerp(.95, .60, v), .55 + .45 * v]; } }); }
  m.pop(); return m.build();
}
const GAZER = SEE + `
void anim(inout vec3 p,inout vec3 n,float ph){
  float y=smoothstep(0.,${GAZE.H.toFixed(2)},p.y); vec3 H=vec3(0.,${GAZE.H.toFixed(2)},0.), sway=vec3(sin(uTime*.9+ph*3.)*.16,0.,sin(uTime*.73+ph*5.)*.16)*y; if(aMat.w<.2){ p+=sway; return; }
  vec3 C=(modelMatrix*vec4(iPos.xyz,1.)).xyz, q=p-H; float k=wink(ph), near=1.-smoothstep(120.,320.,length(uL0b-C));
  if(aMat.w>.6){ float r=length(q.yz); vec2 d=q.yz/max(r,1e-4), e=vec2(r-${GAZE.r0},q.x-${GAZE.x0}); float a=mix(1.62+.22*near+.05*sin(uTime*1.1+ph*7.),.0,k), c=cos(a), s=sin(a); e=vec2(c*e.x+s*e.y,c*e.y-s*e.x); q=vec3(${GAZE.x0}+e.y,d*(${GAZE.r0}+e.x)); vec2 ne=vec2(dot(n.yz,d),n.x); vec2 side=n.yz-d*ne.x; ne=vec2(c*ne.x+s*ne.y,c*ne.y-s*ne.x); n=vec3(ne.y,d*ne.x+side); }
  // it looks at the train when there is one, and otherwise round about
  float w=uTime*.21+ph*9.; vec3 idle=vec3(cos(w+sin(w*2.3)),.15+.3*sin(w*1.7),sin(w+sin(w*2.3))), f=normalize(mix(idle,normalize(mine(toTrain(C+vec3(0.)))-vec3(0.,${GAZE.H.toFixed(2)}*iPos.w*.8,0.)),near)); f.y=clamp(f.y,-.75,.9); f=normalize(f); vec3 z=normalize(cross(f,vec3(0.,1.,0.))), u=cross(z,f);
  p=H+sway+f*q.x+u*q.y+z*q.z; n=f*n.x+u*n.y+z*n.z; }`;
const GAZER_USER = EYE + `void user(inout Surf s){ if(vM.x<.10){ vec3 q=normalize(vO-vec3(0.,${GAZE.H.toFixed(2)},0.)); s.alb=eyeCol(q,.80,vI.x*.37,.40+.05*sin(uTime*.7+vI.x*5.)); s.rough=.05; } else if(vM.x>.56&&vM.x<.60){ if(gl_FrontFacing) s.alb*=vec3(.62,.34,.66); else { vec3 q=vO-vec3(0.,${GAZE.H.toFixed(2)},0.); float a=atan(q.z,q.y)*1.1140846, r=length(q.yz); s.alb*=mix(1.,.45,smoothstep(.10,.02,abs(fract(a+.5)-.5))*smoothstep(.2,.8,r)); s.alb=mix(s.alb,vC.rgb*vec3(1.,1.3,.7),.4*smoothstep(.45,.10,r)); } s.trans=.95; } }`;

// ---- Blowers: a flat striped horn on a stalk, rolled up like the toy that children blow at parties. It shoots out at the train and rolls up again.
// The model is the horn laid out straight. Rolled up it is a spiral whose bend grows toward the tip, and that has a sum that can be written down
const HORN = { L: 6.2, stem: 1.3, e: .26 };
function blower(near) {
  const m = new Mesher(), { L, stem } = HORN, n = near ? 44 : 16; m.mat(.62).tube([[0, -.5, 0], [0, .4, 0], [0, stem, 0]], t => lerp(.34, .24, t), near ? 8 : 5, { cap: false, color: t => [...mixc(PLUM, TEAL, t), .5 + .5 * t] });
  const P = []; for (let k = 0; k <= n; k++) P.push([0, stem + L * k / n, 0]); m.tube(P, (t, a) => (.40 * (1 - t) + .045) * Math.hypot(.62 * Math.cos(a), 1.15 * Math.sin(a)), near ? 10 : 5, { up: [1, 0, 0], color: (t, a) => { const b = (t * 9.5) % 1 < .5; return [...(b ? CORAL : CREAM), .75 + .25 * Math.abs(Math.sin(a)), [.55, 0, 0, Math.max(t, .004)]]; } });
  m.tint(LEMON).mat(.5, 0, .10, 1).push(0, stem + L, 0).ball(.17, 8, 6).pop(); return m.build();
}
const BLOWER = SEE + `
void anim(inout vec3 p,inout vec3 n,float ph){
  if(aMat.w<=0.) return; const float L=${HORN.L}, E=${HORN.e}, S=${HORN.stem}; float l=aMat.w*L, q=ahead((modelMatrix*vec4(iPos.xyz,1.)).xyz)+sin(ph*17.)*3.;
  float blow=(1.-smoothstep(3.,17.,q))*smoothstep(-104.,-56.,q), c=mix(5.6+.5*sin(uTime*1.3+ph*6.),.34+.10*sin(uTime*23.+ph*9.)*blow,blow), u=L-l+E, U=L+E, th=c*log(U/u), C=cos(th), D=sin(th); vec2 A=vec2(U-u*C,-u*D), g=vec2(A.x-c*A.y,A.y+c*A.x)/(1.+c*c);
  float x=p.x, y=p.y-S-l; p=vec3(g.y+C*x+D*y,S+g.x-D*x+C*y,p.z); n=vec3(C*n.x+D*n.y,C*n.y-D*n.x,n.z); }`;

// ---- Bellows: pleated barrels that breathe. The pleats keep their length, so as one shuts up it gets shorter and its folds get deeper
const PLEAT = { n: 9, l: .34, a: .88, R: .92 };
const waist = y => .30 + .92 * Math.pow(Math.cos(clamp(y * .94 - .10, 0, 1) * PI / 2), .85) - .30 * Math.pow(1 - clamp(y * 5), 2); const PH = PLEAT.n * 2 * PLEAT.l * Math.sin(PLEAT.a);
function bellows(near) {
  const m = new Mesher(), { l, a, R } = PLEAT, n = near ? PLEAT.n : 5, prof = []; for (let k = 0; k <= n * 2; k++) prof.push([R * waist(k / n / 2) + (k & 1 ? 1 : -1) * l * .5 * Math.cos(a), k / n / 2 * PH]);
  m.mat(.6, 0, 0, .5).lathe(prof, near ? 18 : 6, { crease: 9, color: (k, an) => { const o = Math.round(k * n * 2) & 1, c = mixc(mixc(ROSE, CORAL, sstep(0, .5, k)), mixc(ORANGE, LEMON, sstep(.7, 1, k)), sstep(.4, .9, k)); return o ? [...mixc(c, CREAM, .18), 1] : [c[0] * .40, c[1] * .20, c[2] * .62, .45]; } });
  const top = prof[n * 2]; m.push(0, PH, 0).mat(.55, 0, 0, 1); m.lathe([[top[0], 0], [top[0] + .10, .10], [top[0] + .16, .26], [top[0] + .10, .34], [top[0] - .06, .28], [top[0] - .12, -.05], [.02, -.2]].filter((_, k) => near || k % 2 === 0), near ? 18 : 6, { crease: 9, wave: (an, k) => 1 + .10 * Math.sin(an * 6) * sstep(0, .3, k) * (1 - sstep(.5, .8, k)), color: k => [...(k < .5 ? mixc(CORAL, LEMON, k * 2) : mixc(ROSE, INK, (k - .5) * 2)), 1 - .5 * sstep(.6, 1, k)] });
  if (near) for (let k = 0; k < 9; k++) { const an = k / 9 * TAU; m.tint(TEAL).mat(.5, 0, 0, 1).tube(smooth([[0, .1, 0], [.10, .9, .02], [.34, 1.5, -.04], [.86, 1.72, 0]].map(([r, y, z]) => [Math.cos(an) * r - Math.sin(an) * z, y, Math.sin(an) * r + Math.cos(an) * z]), 6), t => .055 * (1 - t * .6), 4, { cap: false }); m.tint(LEMON).mat(.4, 0, .12, 1).push(Math.cos(an) * .9, 1.72, Math.sin(an) * .9).ball(.13, 6, 4).pop(); }
  m.pop(); return m.build();
}
const BELLOWS = SEE + `
void anim(inout vec3 p,inout vec3 n,float ph){ if(aMat.w<.2) return; const float a0=${PLEAT.a}; float q=ahead((modelMatrix*vec4(iPos.xyz,1.)).xyz), gasp=(1.-smoothstep(0.,34.,q))*smoothstep(-110.,-50.,q), a=a0+mix(.26*sin(uTime*(.9+.3*fract(ph))+ph*7.)-.10,.36,gasp), ky=sin(a)/sin(a0), kr=cos(a)/cos(a0);
  if(aMat.w>.9){ p.y+=${PH.toFixed(4)}*(ky-1.); return; } float y=p.y/${PH.toFixed(4)}, r=length(p.xz), e=1.-clamp(y*5.,0.,1.), R=${PLEAT.R}*(.30+.92*pow(cos(clamp(y*.94-.10,0.,1.)*1.5707963),.85)-.30*e*e), r2=R+(r-R)*kr; p=vec3(p.x*r2/r,p.y*ky,p.z*r2/r); }`;

// ---- Loop trees. The trunk cannot leave without tying itself in a loop first, and there is a film of soap in every one
const LOOPS = [ // [path, [middle, radius, turn] of each film]
  { p: [[0, -1.5, 0], [.5, 3, 0], [1.9, 7, .1], [3.3, 10.4, .5], [2.2, 13.8, .7], [-1.1, 14.8, .4], [-3.6, 12.4, 0], [-3.0, 9.2, -.4], [.2, 8.1, -.7], [4.2, 9.6, -.8], [7.2, 13.2, -.5], [8.0, 17.0, 0], [6.4, 19.4, .3], [4.5, 18.4, .3], [5.1, 16.8, .1]], w: .85, films: [[0, 11.45, 0, 3.42, 0]] },
  { p: [[0, -1.5, 0], [-.4, 3, 0], [.2, 6.4, 0], [2.3, 8.6, .4], [2.4, 11.4, .6], [-.2, 12.5, .4], [-2.3, 11.0, 0], [-1.7, 8.6, -.4], [.8, 9.0, -.7], [2.2, 12.2, -.6], [1.8, 15.4, -.2], [-.2, 17.0, .3], [-2.2, 16.0, .5], [-1.9, 14.0, .2], [.0, 14.0, -.2], [1.4, 16.4, -.4], [1.2, 19.4, -.2], [.2, 21.0, 0]], w: .70, films: [[.05, 10.35, .05, 2.22, 0], [-.05, 15.45, .05, 1.52, 0]] },
  { p: Array.from({ length: 34 }, (_, k) => { const t = k / 33, a = t * TAU * 3.6, r = 2.5 * Math.pow(1 - t, .7) * sstep(0, .12, t) + .12; return [Math.cos(a) * r, -1.5 + 18.5 * Math.pow(t, .92), Math.sin(a) * r]; }), w: .72, films: [] }
];
function loopTree(i, near) {
  const m = new Mesher(), { p, w } = LOOPS[i], P = smooth(p, near ? 76 : 34); m.mat(.55).tube(P, t => w * (.18 + .82 * Math.pow(1 - t, .85)) * (1 + .9 * Math.pow(1 - t, 14)), near ? 8 : 5, { color: (t, a) => { const b = .5 + .5 * Math.cos(t * TAU * 26), c = mixc(mixc(PLUM, ROSE, sstep(0, .16, t)), mixc(CORAL, LEMON, sstep(.62, 1, t)), sstep(.22, .62, t)), e = sstep(.30, .62, b); return [...mixc([c[0] * .62, c[1] * .30, c[2] * .62], c, e), .75 + .25 * t]; } });
  // beads down the outside of every bend
  const N = P.length - 1, n = near ? 40 : 0; for (let k = 5; k < n; k++) { const t = k / n, q = P[Math.round(t * N)], b = P[Math.min(N, Math.round(t * N) + 1)], d = [b[0] - q[0], b[1] - q[1], b[2] - q[2]], l = Math.hypot(...d) || 1, s = w * (.20 + .62 * Math.pow(1 - t, .85)), u = [d[1] / l, -d[0] / l, 0]; m.tint(k % 2 ? MINT : LEMON).mat(.32, 0, .05).push(q[0] + u[0] * s * 1.12, q[1] + u[1] * s * 1.12, q[2]).ball(.10 + .22 * s, 6, 4).pop(); }
  return m.build();
}
function filmFor(i) { const m = new Mesher(); m.tint([1, 1, 1]).mat(.1); for (const [x, y, z, R] of LOOPS[i].films) m.push(x, y, z).surf(22, 3, (u, v) => [Math.cos(u * TAU) * R * v, Math.sin(u * TAU) * R * v, 0], { closeU: true, color: (u, v) => [v, 0, 0, 1] }).pop(); return m.build(); }
export const SOAP = `void user(inout Surf s){ vec3 q=vO*.16+vec3(0.,uTime*.025,vI.x); vec4 a=nz(q), b=nz(q*2.3+a.xyz*.6+vec3(0.,uTime*.04,0.)); float t=.9+vO.y*.05+a.x*1.5+b.y*.8, V=abs(dot(s.N,normalize(vP))); vec3 c=.5+.5*cos(6.2831853*(t*(.6+.4*V)*vec3(1.,1.24,1.52)+vec3(0.,.02,.06))); s.alb=vec3(0.); s.emi=c*c*(.20+1.0*pow(1.-V,2.)+.42*smoothstep(.52,.78,b.x))*vM.w; s.rough=.05; }`;
const WOBBLE = `void anim(inout vec3 p,inout vec3 n,float ph){ float v=aCol.r*aCol.r; p.z+=(1.-v)*(.34*sin(uTime*1.7+ph*5.)+.16*sin(uTime*3.1+ph*3.)); }`;

// ---- Fur: long hair combed along the ridges. It lies down as the train goes by
function fur(r) {
  const m = new Mesher(); for (let k = 0; k < 9; k++) { const a = r.range(0, TAU), q = r.range(0, .5), x = Math.cos(a) * q * 1.6, z = Math.sin(a) * q * .5, h = r.range(.7, 1.35), l = r.range(.35, .8), w = .045, c = r.next(); const at = t => [x + l * t * t, h * (t - .22 * t * t), z + .10 * Math.sin(t * 3 + k)]; const tip = mixc(MINT, k % 3 ? TEAL : LEMON, c * .6), row = []; for (let j = 0; j <= 3; j++) { const t = j / 3, p = at(t), s = w * (1 - t * .85), col = mixc(INK, tip, Math.pow(t, .8)); row.push([-1, 1].map(e => m.v(p[0], p[1] - .06, p[2] + e * s, -.5, .8, e * .3, col, .45 + .55 * t, [.7, 0, 0, t * t * .35 + .001]))); } for (let j = 0; j < 3; j++) m.quad(row[j][0], row[j][1], row[j + 1][1], row[j + 1][0]); } return m.build();
}
const FUR = SEE + `void anim(inout vec3 p,inout vec3 n,float ph){ float h=p.y; if(h<=0.) return; vec3 C=(modelMatrix*vec4(iPos.xyz,1.)).xyz, d=mine(toTrain(C)); float q=ahead(C), r=length(d.xz), f=(1.-smoothstep(5.,17.,r))*(1.-smoothstep(-4.,9.,q))*smoothstep(-74.,-48.,q); vec2 out2=-d.xz/max(r,.1); float g=sin(uTime*2.1+dot(iPos.xz,vec2(.21,.17))+ph*.4)*.5+sin(uTime*13.+ph*4.)*f*.4; p.xz+=out2*h*f*1.1+vec2(.16,.07)*g*h*h; p.y-=h*f*.55; }`;

// ---- Peepers: small round people who live in holes beside the line and cannot resist a look, or stand it
function peeper(near) {
  const m = new Mesher(); m.tint(mixc(CREAM, ROSE, .25)).mat(.8).torus(.62, .20, near ? 18 : 9, near ? 7 : 4); m.tint(INK).mat(.95).push(0, .02, 0).lathe([[.55, 0], [0, -.02]], 12).pop();
  const seg = near ? 14 : 7; m.mat(.5, 0, 0, .5).lathe([[0, -.6], [.38, -.55], [.44, 0], [.41, .55], [.36, .85], [.31, 1.05], [.20, 1.22], [0, 1.30]], seg, { crease: 9, color: (k, a) => { const f = sstep(-.1, .5, Math.cos(a)); return [...mixc(mixc(ORANGE, CORAL, k * .4), CREAM, f * .75 * (1 - sstep(.55, .8, k))), .5 + .5 * k]; } });
  for (const z of [-1, 1]) { m.tint(mixc(ORANGE, CORAL, .3)).mat(.5, 0, 0, .5).push(.12, 1.18, z * .21).ball(.235, near ? 10 : 6, near ? 7 : 4).pop(); m.tint([1, 1, 1]).mat(.05, 0, 0, .5).push(.20, 1.20, z * .215).ball(.205, near ? 12 : 6, near ? 8 : 4).pop(); if (near) m.tint(CORAL).mat(.6, 0, 0, .5).tube(smooth([[.02, .62, z * .36], [.16, .50, z * .52], [.30, .60, z * .46]], 5), .055, 5); }
  if (near) m.tint(TEAL).mat(.5, 0, 0, .5).push(-.05, 1.36, 0).tube(smooth([[0, -.12, 0], [-.04, .16, 0], [.10, .40, 0], [.30, .34, 0], [.24, .14, 0], [.02, .20, 0]], 14), .034, 5).pop(); return m.build();
}
const PEEPER = SEE + `void anim(inout vec3 p,inout vec3 n,float ph){ if(aMat.w<.2) return; vec3 C=(modelMatrix*vec4(iPos.xyz,1.)).xyz, d=mine(toTrain(C)); float q=ahead(C)+sin(ph*23.)*4.; // up for a look, down as it gets close, and up again to see it off
  float shy=(1.-smoothstep(9.,24.,q))*smoothstep(-62.,-52.,q), calm=smoothstep(26.,60.,abs(q+20.)), hop=abs(sin(uTime*(3.1+fract(ph*5.))+ph*9.))*.16*(1.-calm*.7), lazy=.5+.5*sin(uTime*.4+ph*11.); float y=mix(hop-.35*calm*lazy,-1.95,shy); float a=atan(d.z,d.x), c=cos(a), s=sin(a); p.xz=mat2(c,s,-s,c)*p.xz; n.xz=mat2(c,s,-s,c)*n.xz; p.y+=y; }`;
const PEEPER_USER = EYE + `void user(inout Surf s){ if(vM.x<.10){ vec3 q=normalize(vO-vec3(.20,1.20,sign(vO.z)*.215)); s.alb=eyeCol(q,.72,.1,.62); s.rough=.05; } }`;

// ---- Stones: smooth pebbles, and knots of every size
function pebble(r, near) { const m = new Mesher(); m.tint([1, 1, 1]).mat(.5).push(0, .3, 0).blob(1, near ? 2 : 1, .10, .9, r.range(0, 90), { sy: .58, sx: 1.2 }).pop(); return m.build(); }
export const trefoil = (t, R, r) => { const a = t * TAU * 2, b = t * TAU * 3, q = R + r * Math.cos(b); return [r * Math.sin(b), Math.cos(a) * q, Math.sin(a) * q]; }; // it stands across x, with a hole in the middle to go through
const eight = t => { const a = t * TAU, q = 2 + Math.cos(2 * a); return [Math.sin(4 * a) * 1.15, Math.sin(3 * a) * q, Math.cos(3 * a) * q]; };
export function knot(fn, n, seg, r, col) { const m = new Mesher(), P = Array.from({ length: n + 1 }, (_, k) => fn(k / n)), T = P.map((p, k) => { const a = P[(k + n - 1) % n], b = P[(k + 1) % n], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d); return d.map(v => v / l); }), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = v => { const l = Math.hypot(...v); return v.map(x => x / l); }; const rows = P.map((p, k) => { const c = unit(cross(T[k], [p[0] * .2 + 1, p[1] * .02, p[2] * .02])), d = cross(c, T[k]), row = []; for (let j = 0; j <= seg; j++) { const a = j / seg * TAU, nx = c.map((v, i) => v * Math.cos(a) + d[i] * Math.sin(a)), q = p.map((v, i) => v + nx[i] * r); row.push(m.v(...q, ...nx, col, .72 + .28 * clamp(nx[1] * .5 + .6), [.5, 0, 0, 0])); } return row; }); for (let k = 0; k < n; k++) for (let j = 0; j < seg; j++) m.quad(rows[k][j], rows[k + 1][j], rows[k + 1][j + 1], rows[k][j + 1]); return m; }

// ---- The viaduct over the pools stands on rings of stone
function ringPier() { const m = new Mesher(), c = [1, 1, 1], R = 6.9, r = 5.1, w = 2.3; m.push(0, -.72 - R, 0).tint(c).mat(.6); const P = [[r, -w], [R, -w], [R, w], [r, w]], n = 40; for (let k = 0; k < 4; k++) { const [a0, z0] = P[k], [a1, z1] = P[(k + 1) % 4]; m.surf(n, 1, (u, v) => { const q = lerp(a0, a1, v), z = lerp(z0, z1, v), a = u * TAU; return [Math.cos(a) * q, Math.sin(a) * q, z]; }, { closeU: true }); } return m.pop().build(); }
function ringDeck() { const m = new Mesher(); m.tint([1, 1, 1]).mat(.6).push(0, -1.02, 0).box(14.4, .42, 5.6, { bevel: .08 }).pop(); for (const z of [-2.72, 2.72]) m.push(0, -.62, z).box(14.4, .30, .30, { bevel: .05 }).pop(); return m.build(); }

export function *models() {
  const see = { uniforms: TRAIN }, soft = { rim: .35, grain: .10, grainScale: .5 };
  yield { gazer: { geo: gazer(true), far: gazer(false), kind: 'gazer', anim: GAZER, user: GAZER_USER, double: true, thin: true, r: 5.2, shadowAt: 120, lodAt: 100, latLod: 36, ...soft, ...see } }; yield { blower: { geo: blower(true), far: blower(false), kind: 'blower', anim: BLOWER, r: 8, shadowAt: 120, lodAt: 110, latLod: 40, ...soft, ...see } }; yield { bellows: { geo: bellows(true), far: bellows(false), kind: 'bellows', anim: BELLOWS, r: 8.2, shadowAt: 120, lodAt: 90, latLod: 36, ...soft, ...see } };
  for (let i = 0; i < 3; i++) { yield { ['loop' + i]: { geo: loopTree(i, true), far: loopTree(i, false), kind: 'loop', ...soft, lodAt: 170, latLod: 62, shadowAt: 260 } }; if (LOOPS[i].films.length) yield { ['film' + i]: { geo: filmFor(i), kind: 'soap', user: SOAP, anim: WOBBLE, additive: true, double: true, rim: 0, shadow: false, noHaze: true, grain: 0, order: 30 } }; }
  yield { fur: { geo: fur(new Rng(4)), kind: 'fur', anim: FUR, double: true, rim: 0, grain: .1, shadow: false, range: 150, small: true, ...see } }; yield { peeper: { geo: peeper(true), far: peeper(false), kind: 'peeper', anim: PEEPER, user: PEEPER_USER, r: 2.6, shadowAt: 70, lodAt: 60, latLod: 24, small: true, ...soft, ...see } };
  const stone = LAYERS; yield { pebble: { geo: pebble(new Rng(3), true), far: pebble(new Rng(3)), ...stone, shadowAt: 40, lodAt: 30, latLod: 14, small: true } }; const ties = [['knot3', t => trefoil(t, 2.1, .92), 100, .46], ['knot8', eight, 132, .40]]; for (const [name, f, n, r] of ties) yield { [name]: { geo: knot(f, n, 9, r, CREAM).build(), far: knot(f, n >> 1, 6, r, CREAM).build(), ...stone, lodAt: 170, latLod: 62, shadowAt: 260 } }; yield { pier: { geo: ringPier(), ...stone } }; yield { deck: { geo: ringDeck(), ...stone } };
}

export function *scatter(A, W, shore) {
  const { rng, planet: P, s0, s1 } = A, S = P.site, den = P.q.density, small = noise => sstep(.02, .30, noise), HUES = [[1, .42, .30], [1, .60, .24], [1, .42, .62], [.95, .82, .55], [1, .50, .36]];
  // is there room for something r across: not in the water, on a hill that may open its eyes, on the line or under the great knot
  const ok = (s, t, r, dry = 1.5) => shore(S, s, t)[0] > r + dry && Math.abs(t - A.L(s)) > r + 4.4 && S.room(s, t - A.L(s)) > r && S.mounds.every(m => Math.hypot(m.s - s, m.t - t) > m.R * 1.12 + r) && !(Math.abs(s - S.knot) < 12 + r && Math.abs(Math.abs(t - A.L(s)) - 40) < 22 + r);
  // tall things keep out of the way where the Copycat comes down to the line
  const hidden = (s, t) => { const x = (A.L(s) - t) * S.side; return s > S.den - 90 && s < S.with + 90 && x > 0 && x < S.copy(s) + 12; };
  // which way the ridge runs under a place, and whether it is the top of one
  const ridge = (s, t) => { const e = 3, h = A.h(s, t), dx = A.h(s + e, t) - A.h(s - e, t), dz = A.h(s, t + e) - A.h(s, t - e); return { a: Math.atan2(dx, dz), top: h - (A.h(s + 8, t) + A.h(s - 8, t) + A.h(s, t + 8) + A.h(s, t - 8)) / 4 }; };
  // the viaduct
  for (let s = Math.ceil(s0 / 13.8) * 13.8; s < s1; s += 13.8) if (P.span(s) > .3 || P.span(s + 6) > .3 || P.span(s - 6) > .3) { A.onLine('deck', s, 0, 0); if (P.span(s) > .3) A.onLine('pier', s, 0, 0, { phase: 1 }); }
  // gazers: a crowd along both sides of the line, thinner further out
  for (let i = 0; i < 74 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (6.2 + 74 * a * a); if (P.span(s) > .4 && Math.abs(t - A.L(s)) < 9) continue; if (noise3(s / 46, t / 40, P.k + 2) < -.18 || !ok(s, t, .6)) continue; A.put('gazer', s, t, { scale: rng.range(.62, 1.25) * (1 + .5 * a), yaw: rng.range(0, TAU), tint: rng.pick(HUES) }); if (i % 20 === 19) yield; }
  // blowers, square on to the line so that they blow at it
  for (let i = 0; i < 15 * den; i++) { const s = rng.range(s0, s1), sd = rng.sign(), t = A.L(s) + sd * rng.range(8.6, 34); if (P.span(s) > .4 || !ok(s, t, 1)) continue; A.put('blower', s, t, { scale: rng.range(.75, 1.35), yaw: sd > 0 ? PI / 2 : -PI / 2, tint: rng.pick([[1, 1, 1], [1, .80, .55], [.72, 1, .95]]) }); }
  for (let i = 0; i < 9 * den; i++) { const s = rng.range(s0, s1), t0 = A.L(s) + rng.sign() * rng.range(9, 90); if (P.span(s) > .4) continue; const n = rng.int(2, 5); for (let k = 0; k < n; k++) { const u = s + rng.range(-3.6, 3.6), t = t0 + rng.range(-3.6, 3.6); if (ok(u, t, 1.4)) A.put('bellows', clamp(u, s0, s1 - .01), t, { scale: rng.range(.55, 1.25), yaw: rng.range(0, TAU), tint: rng.pick([[1, 1, 1], [1, .85, 1.1], [.95, 1.1, .8]]) }); } } yield;
  // loop trees: a few by the line, and great ones on the hills
  for (let i = 0; i < 16 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), far = i % 3 > 0, t = A.L(s) + rng.sign() * (far ? 90 + 330 * a : 17 + 60 * a), k = rng.int(0, 2), sc = far ? rng.range(1.1, 2.6) : rng.range(.7, 1.15); if (!ok(s, t, 4 * sc) || (!far && Math.abs(s - S.knot) < 70) || hidden(s, t)) continue; const yaw = rng.range(-.7, .7) + PI / 2 * rng.sign(), o = { scale: sc, yaw, tint: rng.pick([[1, 1, 1], [1, .85, .8], [.9, .9, 1.2]]) }; A.put('loop' + k, s, t, o); if (k < 2) A.put('film' + k, s, t, { ...o, tint: [1, 1, 1], glow: 1 }); if (i % 5 === 4) yield; }
  // peepers, a family at a time
  for (let i = 0; i < 5 * den; i++) { const s = rng.range(s0 + 5, s1 - 5), sd = rng.sign(), d = rng.range(6.6, 20); if (P.span(s) > .3) continue; const n = rng.int(2, 5); for (let k = 0; k < n; k++) { const u = s + rng.range(-5, 5), t = A.L(u) + sd * (d + rng.range(-1.2, 3)); if (ok(u, t, .8)) A.put('peeper', u, t, { scale: rng.range(.75, 1.25), lift: -.05, tint: rng.pick([[1, 1, 1], [1, .8, 1], [.9, 1.05, .8]]) }); } }
  // stones: pebbles lie in the grooves, and knots wherever they like
  for (let i = 0; i < 90 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (4.9 + 60 * a * a), q = ridge(s, t); if (q.top > .02 || !ok(s, t, .4, .2) || P.span(s) > .4) continue; A.put('pebble', s, t, { scale: rng.range(.14, .62) * (1 + a), yaw: rng.range(0, TAU), lean: .6, tint: rng.pick([[1, 1, 1], [.75, .95, 1], [1, .75, .72], [.62, .55, .85]]) }); if (i % 30 === 29) yield; }
  for (let i = 0; i < 7 * den; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (24 + 330 * a * a), sc = rng.range(1.1, 2.4) * (1 + 3.2 * a), k = rng.chance(.55); if (!ok(s, t, 3 * sc) || Math.abs(s - S.knot) < 60 || hidden(s, t)) continue; A.put(k ? 'knot3' : 'knot8', s, t, { scale: sc, lift: sc * rng.range(.9, 1.5), yaw: rng.range(0, TAU), rz: rng.range(-.5, .5), rx: rng.range(-.3, .3), tint: rng.pick([[1, 1, 1], [.75, .95, .95], [1, .78, .72]]) }); } yield;
  // fur, on the tops of the ridges and combed the way they run
  const n = Math.round(4400 * den * P.q.grass); for (let i = 0; i < n; i++) { const s = rng.range(s0, s1), a = rng.next(), t = A.L(s) + rng.sign() * (4.7 + 52 * a * a); if (P.span(s) > .4 && Math.abs(t - A.L(s)) < 7) continue; if (shore(S, s, t)[0] < 15) continue; const q = ridge(s, t), c = noise3(s * .035, t * .05, P.k + 9); if (q.top < .10 - c * .2) continue; A.put('fur', s, t, { scale: rng.range(.7, 1.5), yaw: q.a + PI / 2 + rng.range(-.35, .35) + (rng.chance(.5) ? PI : 0), far: 145, tint: c > .1 ? [1, 1, 1] : [1.1, .80, .75] }); if (i % 500 === 499) yield; }
}
