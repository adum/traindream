import * as THREE from 'three';
import { Mesher } from '../lib/mesher.js';
import { propMaterial } from '../gfx/materials.js';
import { copies, mesh } from '../meet/tools.js';
import { noise3, fbm3, sstep, lerp, clamp, Rng, TAU, PI, hexLin, mixc } from '../lib/math.js';
import { SEE, TRAIN, smooth } from './oddkit.js';
export { SEE, TRAIN, smooth };

// Everything in the dishes that keeps to its place: what grows there, the dishes themselves, and the laboratory round about.
const CORAL = hexLin('#ff3d4e'), PINK = hexLin('#ff8fb0'), HONEY = hexLin('#ffb52e'), LEMON = hexLin('#ffe86a'), LIME = hexLin('#a6dc3a'), JADE = hexLin('#12a56b'), AQUA = hexLin('#3fd6cf'), SEA = hexLin('#0d7f8f'), GRAPE = hexLin('#6a2a9c'), PLUM = hexLin('#3c1252'), SKY = hexLin('#1f78ff'), CREAM = hexLin('#fff3dc'), WHITE = [1, 1, 1];
export const TINT = { CORAL, PINK, HONEY, LEMON, LIME, JADE, AQUA, SEA, GRAPE, PLUM, SKY, CREAM };

// ---- How living jelly looks with the light under it. The light has further to go through the middle of a thing than through its edge, so the middle is
// deep in colour and the edge pale; right at the rim it is bent away from us altogether, and leaves a thin dark line
export const GEL = `
vec3 gel(vec3 c,vec3 N,float deep){ float v=max(dot(N,-normalize(vP)),0.), up=dot(N,uUp)*.5+.5; vec3 k=pow(max(c,vec3(.004)),vec3(.45+deep*v)); return k*(uAmbGnd*mix(.62,.26,up)+uAmbSky*.10)*mix(.42,1.,smoothstep(.0,.30,v)); }
vec3 under(){ return uAmbGnd*.42+uAmbSky*.12; } // the light inside of a thing
#ifdef INSIDE
vec2 through(vec3 o,vec3 d,vec3 c,vec3 r){ vec3 a=(o-c)/r, b=d/r; float A=dot(b,b), B=dot(a,b), D=B*B-A*(dot(a,a)-1.); if(D<0.) return vec2(-1.); D=sqrt(D); return vec2(-B-D,D-B)/A; }
// something inside: a ball at c, r across, of colour col, where our line of sight goes on through the skin. The longer its way in there, the more it hides
vec3 organ(vec3 base,vec3 c,vec3 r,vec3 col,float k){ vec3 d=normalize(vO-vE); vec2 h=through(vO,d,c,r); if(h.y<=0.) return base; float t=max(h.x,0.); vec3 q=(vO+d*t-c)/(r*r); float f=max(-dot(normalize(q),d),0.); return mix(base,col*(.45+.75*f)*under()*2.2,1.-exp(-(h.y-t)*k)); }
#endif
`;

// ---- The dishes. y is up out of the middle of the dish; o is how far below its middle the middle of the planet is
const HIGH = 118, THICK = 5;
export function dishWall(rad, R, seg, foot, o) {
  const m = new Mesher(), at = (d, h) => [(R + h) * Math.sin(d / R), (R + h) * Math.cos(d / R) - o]; const ring = (d, h, a) => { const [r, y] = at(d, h); return [Math.cos(a) * r, y, Math.sin(a) * r]; };
  m.tint(WHITE).surf(seg, 4, (u, v) => ring(rad, lerp(foot, HIGH, v), u * TAU), { closeU: true, color: (u, v) => [1, 1, 1, 1, [.1, v, 0, 0]] });
  return m.build();
}
export function dishRim(rad, R, seg, foot, o) { // the rolled edge at the top, and the thick heel it stands on
  const m = new Mesher(), up = (d, h) => [(R + h) * Math.sin(d / R), (R + h) * Math.cos(d / R) - o]; m.tint(hexLin('#e6fbf8')).mat(.10);
  m.lathe(Array.from({ length: 9 }, (_, k) => { const a = -PI * .75 + TAU * k / 8; return up(rad + 2 + Math.cos(a) * THICK, HIGH + Math.sin(a) * THICK * .8); }), seg, { crease: 9 });
  m.tint(hexLin('#bff0ea')).mat(.10).lathe([[-7, .2], [-3, 1.4], [-1, 3.4], [1, 4.6], [5, 4.4], [8, 2.6], [9, -4]].reverse().map(([d, h]) => up(rad + d, foot + h)), seg, { crease: 9 }); return m.build();
}
export const PANE = `void user(inout Surf s){
  vec3 V=-normalize(vP); float h=vM.y, nv=abs(dot(s.N,V)), f=pow(1.-nv,3.), far=smoothstep(12.,60.,length(vP)); vec3 R=reflect(-V,s.N), k=normalize(uKeyDir-uUp*dot(uKeyDir,uUp)), r=R-uUp*dot(R,uUp); r/=max(length(r),.01);
  float d=dot(r,k), w=fwidth(d)+.0004, b=smoothstep(.950-w,.950+w,d)*(1.-smoothstep(.9905-w,.9905+w,d))+smoothstep(.9945-w,.9945+w,d); b*=smoothstep(.10,.16,h)*(1.-smoothstep(.86,.92,h))*(1.-smoothstep(.47,.48,h)*(1.-smoothstep(.51,.52,h))); // a window of the laboratory, mirrored
  gAl=(.09+.50*f+.26*b+.26*smoothstep(.05,.0,h))*far; s.alb=vec3(0.); s.metal=0.; s.rough=.10; s.trans=0.; s.emi=mix(vec3(.50,.84,.84),vec3(1.,1.,.96),b)*(.5+.6*uAmbSky)*1.05; GAPS }`;

// ---- The laboratory, far away and out of focus, standing on the table between the dishes. All of it in metres
const vessel = [ // [outline of the glass, how high it is filled]
  [[[0, 0], [86, 0], [94, 9], [90, 26], [27, 178], [25, 236], [33, 250], [33, 256]], 96], [[[0, 0], [66, 0], [72, 7], [72, 168], [80, 180]], 104], [[[0, 0], [42, 3], [82, 34], [96, 84], [78, 138], [30, 172], [26, 246], [34, 258]], 92], [[[0, 0], [30, 0], [44, 8], [27, 20], [27, 330], [36, 340]], 210], [[[0, 0], [58, 0], [64, 7], [64, 150], [52, 176], [30, 190], [30, 214]], 118]
];
const widthAt = (p, y) => { for (let i = 1; i < p.length; i++) if (p[i][1] >= y) { const [a, b] = p[i - 1], [c, d] = p[i]; return lerp(a, c, (y - b) / Math.max(1e-3, d - b)); } return p[p.length - 1][0]; };
function brew(i) { const m = new Mesher(), [p, h] = vessel[i], out = p.filter(q => q[1] < h && q[1] >= 3).map(([r, y]) => [r - 3, y + 3]); m.tint(WHITE).mat(.18).lathe([[0, 3], ...out, [widthAt(p, h) - 3, h], [0, h]], 28, { crease: .9 }); return m.build(); }
function glassware(i) { const m = new Mesher(), [p] = vessel[i], top = p[p.length - 1]; m.tint(WHITE).mat(.08).lathe([...p, [top[0] - 4, top[1] + 1]], 30, { crease: .9 }); if (i === 4) m.tint(hexLin('#e2574a')).mat(.5, 1).lathe([[0, 206], [36, 206], [36, 250], [32, 256], [0, 256]], 24); return m.build(); }
const WARES = `void user(inout Surf s){ float cap=step(.5,vM.y), nv=abs(dot(s.N,normalize(vP))), f=pow(1.-nv,2.2); s.metal=0.; if(cap>.5){ gAl=1.; s.emi=s.alb*.25; } else { gAl=.10+.62*f; s.alb=vec3(0.); s.emi=vec3(.78,.96,.96)*(.4+.6*uAmbSky); } }`;
const BREW = `void user(inout Surf s){ float nv=abs(dot(s.N,normalize(vP))), u=max(dot(s.N,uUp),0.); s.emi=pow(s.alb,vec3(.55+.8*nv))*(.55+.35*u); s.alb*=.4; }`;
// an old brass microscope, tall enough to see over everything
function scope() {
  const m = new Mesher(), brass = () => m.tint(hexLin('#d9a441')).mat(.28, .9), black = () => m.tint(hexLin('#23252c')).mat(.42), steel = () => m.tint(hexLin('#d8dce2')).mat(.25, .8);
  black().push(0, 0, 0).box(300, 34, 60, { bevel: 12 }).pop(); black().push(-120, 0, 0).box(80, 40, 210, { bevel: 14 }).pop(); black().push(90, 0, 62, { ry: .25 }).box(190, 34, 56, { bevel: 12 }).pop(); black().push(90, 0, -62, { ry: -.25 }).box(190, 34, 56, { bevel: 12 }).pop();
  black().tube(smooth([[-118, 20, 0], [-132, 150, 0], [-140, 300, 0], [-104, 440, 0], [-10, 500, 0]], 26), t => 26 - 6 * t, 14); brass().push(-134, 170, 0, { rx: PI / 2 }).cyl(40, 40, 116, 24).pop(); brass().push(-134, 170, -58, { rx: PI / 2 }).cyl(40, 40, 24, 24).pop(); brass().push(-128, 250, 34, { rx: PI / 2 }).cyl(24, 24, 40, 20).pop();
  black().push(30, 214, 0).box(210, 14, 150, { bevel: 5 }).pop(); steel().push(40, 229, 0).box(170, 4, 46).pop(); steel().push(40, 60, 0, { rz: .5 }).cyl(46, 46, 8, 28).pop(); brass().push(40, 36, 0).cyl(14, 9, 34, 12).pop();
  brass().push(34, 500, 0, { rz: .20 }); m.lathe([[0, -150], [30, -150], [30, -64], [38, -58], [38, 20], [31, 26], [31, 190], [38, 196], [38, 212], [27, 216], [27, 262], [34, 268], [34, 282], [0, 282]], 28); m.pop();
  brass().push(60, 340, 0).lathe([[0, -14], [54, -14], [58, 0], [34, 16], [0, 18]], 28).pop(); for (const [x, z, a] of [[50, 0, 0], [92, 26, .5], [92, -26, .5]]) { steel().push(x, 330, z, { rz: a }).lathe([[0, -76], [9, -76], [17, -58], [17, -14], [22, -10], [22, 0]], 18).pop(); } return m.build();
}
const ENAMEL = `void user(inout Surf s){ s.emi=s.alb*.10; }`;
// the edge of a dish is a thick ring of glass: bright down both sides, and we see through the middle of it
export const EDGE = `void user(inout Surf s){ float f=pow(1.-abs(dot(s.N,normalize(vP))),1.6); gAl=.26+.60*f; s.emi=mix(vec3(.62,.92,.90),vec3(1.),f)*(.35+.65*uAmbSky+.18*uAmbGnd)*(.55+.55*f); s.alb=vec3(0.); s.metal=0.; s.rough=.06; GAPS }`;
const kept = {}, keep = (k, f) => kept[k] ||= f(), Y = new THREE.Vector3(0, 1, 0), up = d => new THREE.Quaternion().setFromUnitVectors(Y, new THREE.Vector3(...d)), O = new THREE.Vector3();
// Dishes and laboratory for the whole globe, seen from far off
export function globe(P, group, { DISHES, RAD, TABLE }) {
  const S = P.site, r = new Rng(P.seed + 31), lod = P.q.lod ?? 1, seg = lod < .4 ? 40 : 72, own = P.extras ||= [], mat = o => propMaterial(P.env, { inst: true, show: P.uShow, noShadow: true, noHall: true, grain: 0, rim: 0, ...o }), add = (g, m, order) => { const x = mesh(g, m, order); group.add(x); own.push({ geometry: { dispose: () => g.free() } }); return g; }, D = S.dishes;
  const wall = mat({ glaze: true, double: true, user: PANE.replace('GAPS', ''), kind: 'dish' }); wall.depthWrite = false; const rim = mat({ glaze: true, user: EDGE.replace('GAPS', ''), kind: 'edge' });
  for (const [f, m, o] of [[dishWall, wall, 3], [dishRim, rim, 2]]) { const g = add(copies(keep(f.name + seg, () => f(RAD, P.R, seg, TABLE, 0)), DISHES - 1), m, o); for (let i = 1; i < DISHES; i++) g.put(i - 1, O, 1, up(D[i])); }
  P.home = [dishWall, dishRim].map((f, j) => { const g = add(copies(f(S.rad, P.R, seg, TABLE, 0), 1, true), j ? rim : wall, j ? 2 : 3); g.put(0, O, 1, up(D[0])); return g; });
  // the gaps, where three dishes meet
  const near = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], gaps = []; for (let i = 0; i < DISHES; i++) for (let j = i + 1; j < DISHES; j++) if (near(D[i], D[j]) > .79) for (let k = j + 1; k < DISHES; k++) if (near(D[i], D[k]) > .79 && near(D[j], D[k]) > .79) { const c = [0, 1, 2].map(n => D[i][n] + D[j][n] + D[k][n]), l = Math.hypot(...c); gaps.push(c.map(x => x / l)); }
  const at = (s, t) => { const a = s / P.R, b = t / P.R; return [Math.sin(a) * Math.cos(b), Math.cos(a) * Math.cos(b), Math.sin(b)]; }, take = d => { let b = 0; gaps.forEach((g, i) => { if (near(g, d) > near(gaps[b], d)) b = i; }); return gaps.splice(b, 1)[0]; };
  const place = (d, h) => new THREE.Vector3(...d).multiplyScalar(P.R + h), big = take(at(S.mid + 620, -S.side * 1150)); { const g = add(copies(keep('scope', scope), 1), mat({ user: ENAMEL, kind: 'enamel' }), 0), q = up(big), f = new THREE.Vector3(...D[0].slice(0, 3)).applyQuaternion(q.clone().invert()); g.put(0, place(big, TABLE), 1.0, q.multiply(new THREE.Quaternion().setFromAxisAngle(Y, Math.atan2(-f.z, f.x)))); }
  const cols = ['#ff5b4d', '#28c7c0', '#ffc23d', '#9b4fd0', '#6fce4a', '#3f8ef0', '#ff86b8'].map(hexLin), sets = vessel.map(() => []); for (const d of gaps) { const t = Math.asin(d[2]) * P.R, a = Math.atan2(d[0], d[1]) * P.R - S.mid; if (Math.abs(t) < 380 && Math.abs(a) < 4200 || r.next() < .28) continue; const [i, c, s] = [r.int(0, vessel.length - 1), r.pick(cols), r.range(.95, 1.5)]; sets[i].push([d, c, s * (a > 0 && a < 3200 ? 1.35 : 1)]); }
  const mb = mat({ user: BREW, kind: 'brew' }), mg = mat({ user: WARES, glaze: true, kind: 'ware' }); sets.forEach((list, i) => { if (!list.length) return; const a = add(copies(keep('brew' + i, () => brew(i)), list.length), mb, 0), b = add(copies(keep('ware' + i, () => glassware(i)), list.length), mg, 4); list.forEach(([d, c, s], j) => { const p = place(d, TABLE), q = up(d); a.put(j, p, s, q, c); b.put(j, p, s, q); }); });
}

// ---------------------------------------------------------------- what grows
// All of it is made about as big as it is beside the line. Shaders get at the parts through the second material value
const arc = (R, y, a0, a1, n) => Array.from({ length: n + 1 }, (_, k) => { const a = lerp(a0, a1, k / n); return [Math.max(0, Math.cos(a) * R), y + Math.sin(a) * R]; });
const ballsOf = n => Array.from({ length: n }, (_, k) => { const y = 1 - 2 * (k + .5) / n, r = Math.sqrt(1 - y * y), a = k * 2.399963; return [Math.cos(a) * r, y, Math.sin(a) * r]; }); // n directions, evenly spread

// ---- Colonies: smooth ones, ones like fried eggs, ones like doughnuts, all a metre across here and as big as you like out there
const lens = (h, n) => Array.from({ length: n + 1 }, (_, i) => { const r = Math.cos(i / n * PI / 2); return [r, h * Math.pow(1 - r * r, .62)]; });
const LUMP = [n => [[1.03, -.08], ...lens(.40, n)], () => [[1.03, -.08], [1, .01], [.985, .07], [.93, .115], [.8, .145], [.62, .155], [.52, .16], [.475, .19], [.45, .25], [.39, .325], [.28, .38], [.14, .41], [0, .42]], () => [[1.03, -.08], [1, .02], [.97, .15], [.88, .26], [.76, .30], [.62, .265], [.48, .18], [.34, .115], [.16, .085], [0, .08]]];
function lump(i, near) { const m = new Mesher(), p = LUMP[i](near ? 12 : 6); m.tint(WHITE).mat(.12).lathe(near || !i ? p : p.filter((_, k) => k % 2 === 0 || k === p.length - 1), near ? 44 : 18, { crease: 9, wave: a => 1 + .030 * Math.sin(a * 3 + 1) + .018 * Math.sin(a * 7) }); return m.build(); }
const COLONY = GEL + `void user(inout Surf s){ float r=length(vO.xz), a=atan(vO.z,vO.x), n=nz(vec3(vO.xz*1.4,vI.x)).x, st=vI.y; vec3 c=s.alb*(.84+.34*n);
  if(st<.5) c=mix(c,c*1.7+.08,smoothstep(.55,1.,r)*.55); else if(st<1.5){ c*=.70+.55*smoothstep(-.4,.7,cos(r*24.+n*3.)); c=mix(c,c*1.8+.10,smoothstep(.86,.98,r)*.7); } // rings
  else if(st<2.5){ float w=sin(a*17.+n*9.+r*5.)*smoothstep(.12,.45,r); c*=.86+.34*w; s.N=normalize(s.N+normalize(cross(uUp,s.N)+1e-4)*cos(a*17.+n*9.+r*5.)*.22*smoothstep(.12,.45,r)); } // wrinkles
  else if(st<3.5) c=mix(c*c*1.1+.02,mix(vec3(1.,.95,.84),c,.35),smoothstep(.44,.49,r)); // an egg
  else c=mix(c*1.5+.06,c*.62,smoothstep(.30,.72,r));
  s.emi=gel(c,s.N,.95)*.92; s.alb=c*.30; s.rough=.09+.06*n; }`;

// ---- Germs. Rods with a coat of hairs that wriggle, chains and heaps of balls, corkscrews that swim by turning
export const capsule = (m, R, L, seg, n, waist = 0) => m.lathe([...arc(R, -L, -PI / 2, 0, n), ...(waist ? Array.from({ length: 9 }, (_, k) => { const x = lerp(-L, L, (k + 1) / 10); return [R * (1 - waist * Math.exp(-x * x / .10)), x]; }) : []), ...arc(R, L, 0, PI / 2, n)], seg, { crease: 9 });
function rod(near, waist) {
  const m = new Mesher(), R = .62, L = waist ? 1.75 : 1.25; m.push(0, R * .95, 0, { rz: -PI / 2 }).tint(WHITE).mat(.12); capsule(m, R, L, near ? 20 : 8, near ? 6 : 2, waist); m.pop(); if (!near) return m.build();
  for (let k = 0; k < 8; k++) { const a = k * 2.4 + .3, x = lerp(-L, L * .8, (k * .618) % 1), c = Math.cos(a) * .8 + .25, z = Math.sin(a), l = Math.hypot(c, z), P = []; for (let j = 0; j <= 12; j++) { const t = j / 12, o = R * (.96 + .75 * Math.sin(t * PI / 2)); P.push([x - 3.3 * t * t - .5 * t, R + c / l * o, z / l * o]); } m.tube(P, t => .042 * (1 - .55 * t), 4, { cap: false, color: t => [1, 1, 1, 1, [.4, 1, 0, Math.max(.004, t)]] }); } return m.build();
}
const WRIGGLE = `void anim(inout vec3 p,inout vec3 n,float ph){ float t=aMat.w, w=uTime*(9.+2.*fract(ph))+ph*5., y=.10*sin(uTime*1.9+ph*3.), c=cos(y), s=sin(y); if(t>0.){ float a=w-t*11.+p.z*2.; p.y+=.26*t*sin(a); p.z+=.26*t*cos(a); } p.xz=mat2(c,s,-s,c)*p.xz; n.xz=mat2(c,s,-s,c)*n.xz; p.x+=.35*sin(uTime*.8+ph*7.); p.y=max(p.y,.03); }`;
const GERM = GEL + `void user(inout Surf s){ vec3 c=s.alb; s.metal=0.; s.rough=.10; if(vM.y>.5){ s.emi=c*under()*1.2; s.alb=c*.5; return; } vec3 e=gel(c,s.N,.80); float n=nz(vO*.55+vI.x).x, n2=nz(vO*1.5+vI.x).y;
  e=organ(e,vec3(-.75,.60,0.),vec3(.85,.28,.26),c*c*(.25+.9*n2),2.6); e=organ(e,vec3(.80,.60,0.),vec3(.80,.27,.26),c*c*(.25+.9*n2),2.6); s.emi=e*(.90+.25*n); s.alb=c*.28; }`;
function chain(near) { const m = new Mesher(); m.tint(WHITE); for (let k = 0; k < 9; k++) m.mat(.12, 0, 0, (k + .5) / 9).push((k - 4) * 1.0, .54, 0, { sx: .97 }).ball(.56, near ? 14 : 7, near ? 9 : 4).pop(); return m.build(); }
const SNAKE = `void anim(inout vec3 p,inout vec3 n,float ph){ float k=floor(aMat.w*9.)-4.; p.z+=.85*sin(k*.62+uTime*.9+ph*3.)+.5*sin(k*.27+ph*9.); p.y+=.05*sin(k*1.7+uTime*2.+ph); }`;
function heap(near) { const m = new Mesher(), r = .62, s = near ? [14, 9] : [7, 4]; m.tint(WHITE).mat(.12); for (const [x, z, y] of [[0, 0, .56], [1.16, .1, .55], [.52, 1.05, .56], [-.62, 1.0, .54], [-1.18, -.05, .56], [-.55, -1.02, .55], [.62, -1.0, .56], [1.75, 1.05, .54], [-1.78, .98, .55], [.02, 2.0, .54], [1.70, -1.0, .54], [.02, .68, 1.48], [.60, -.34, 1.50], [-.60, -.32, 1.49], [1.16, .72, 1.44], [0, .02, 2.36]]) m.push(x, y, z).ball(r, ...s).pop(); return m.build(); }
const BALLS = GEL + `void user(inout Surf s){ vec3 c=s.alb; float n=nz(vO*.5+vI.x).x; s.emi=gel(c,s.N,.95)*(.88+.3*n); s.alb=c*.28; s.rough=.09; }`;
const SCREW = { r: .50, pitch: 1.35, turns: 5, R: 9.5, v: 3.4 };
function screw(near) { const m = new Mesher(), { r, pitch, turns } = SCREW, n = near ? turns * 14 : turns * 7, L = turns * pitch, P = Array.from({ length: n + 1 }, (_, k) => { const t = k / n, a = t * turns * TAU, e = Math.min(1, Math.min(t, 1 - t) * 9); return [(t - .5) * L, Math.cos(a) * r * e, Math.sin(a) * r * e]; }); m.tint(WHITE).mat(.12).tube(P, t => .20 * Math.min(1, .25 + 7 * Math.min(t, 1 - t)), near ? 9 : 5); return m.build(); }
const DRILL = `void anim(inout vec3 p,inout vec3 n,float ph){ float way=uTime*${SCREW.v.toFixed(2)}+ph*40., q=way*${(TAU / SCREW.pitch).toFixed(5)}, c=cos(q), s=sin(q), b=(way+p.x)/${SCREW.R.toFixed(1)}; p.yz=mat2(c,s,-s,c)*p.yz; n.yz=mat2(c,s,-s,c)*n.yz; vec3 o=vec3(sin(b),0.,cos(b)), x=vec3(cos(b),0.,-sin(b)); vec3 n0=n; p=o*(${SCREW.R.toFixed(1)}+p.z)+vec3(0.,.82+p.y,0.); n=x*n0.x+vec3(0.,n0.y,0.)+o*n0.z; }`;

// ---- Bells: a cup with a ring of beating hairs, on a stalk like a spring. When the train comes near the stalk coils up with a snap, and it takes its
// time to stand up again. The stalk keeps its length: the lower the bell, the wider the coils
const BELL = { L: 6.6, turns: 6 };
function bell(near) {
  const m = new Mesher(), { L, turns } = BELL, n = near ? turns * 11 : 10; m.tint(WHITE).mat(.3, 0, 0, 0); m.tube(Array.from({ length: n + 1 }, (_, k) => [0, L * k / n, 0]), .085, near ? 6 : 4, { cap: false, up: [1, 0, 0], color: t => [.80, .92, .86, 1, [.3, 0, 0, clamp(t, .004, .99)]] });
  m.push(0, L, 0).tint(WHITE).mat(.10, .5, 0, 1).lathe([[0, -.02], [.22, .02], [.55, .26], [.86, .72], [.98, 1.22], [.95, 1.62], [1.02, 1.84], [1.22, 1.98], [1.25, 2.08], [1.08, 2.12], [.72, 2.02], [.5, 1.7], [0, 1.6]].filter((_, k) => near || k % 2 === 0), near ? 28 : 10, { crease: 9 });
  if (near) for (let k = 0; k < 30; k++) { const a = k / 30 * TAU, c = Math.cos(a), s = Math.sin(a), row = []; for (let j = 0; j <= 3; j++) { const t = j / 3, r = 1.18 + .42 * t - .10 * t * t, y = 2.06 + .72 * t, w = .040 * (1 - t * .8); row.push([-1, 1].map(e => m.v(c * r - s * w * e, y, s * r + c * w * e, c * .3, .9, s * .3, WHITE, 1, [.4, 1, t * .5, 1]))); } for (let j = 0; j < 3; j++) m.quad(row[j][0], row[j][1], row[j + 1][1], row[j + 1][0]); }
  m.pop(); return m.build();
}
const SPRING = SEE + `void anim(inout vec3 p,inout vec3 n,float ph){ const float L=${BELL.L.toFixed(2)}, W=${(BELL.turns * TAU).toFixed(5)}; float v=aMat.w, q=ahead((modelMatrix*vec4(iPos.xyz,1.)).xyz)+sin(ph*19.)*7., f=fract(uTime*.075+ph*.37), own=smoothstep(0.,.018,f)*(1.-smoothstep(.05,.30,f));
  float c=max((1.-smoothstep(9.,17.,q))*smoothstep(-190.,-46.,q),own*.8*step(.55,fract(ph*2.7))), H=L*(1.-.76*c), R=sqrt(max(L*L-H*H,0.))/W*smoothstep(0.,.10,v)*(1.-smoothstep(.88,.985,v)), a=v*W; vec3 o=vec3(p.x,p.y-L*v,p.z), k=vec3(cos(a),0.,sin(a));
  vec2 sw=vec2(sin(uTime*.9+ph*3.),cos(uTime*.73+ph*5.))*(.55*v*v)*(1.-c);
  if(v>.995){ float y=o.y, sq=1.-.30*c*smoothstep(1.2,2.1,y), an=atan(o.z,o.x), h=aMat.z*2.; o.xz*=sq; if(h>0.){ float b=sin(uTime*13.-an*7.); o.xz*=1.+h*(.16*b-.45*c); o.y+=h*(.18*cos(uTime*13.-an*7.)-.30*c); } float tx=.16*sin(uTime*.8+ph*4.)+sw.x*.12, tz=.16*cos(uTime*.67+ph*6.)+sw.y*.12; o.x+=y*tx; o.z+=y*tz; o.y-=o.x*tx+o.z*tz; n.xz+=n.y*vec2(tx,tz)*-1.; }
  else if(c>.01){ vec3 T=normalize(vec3(-k.z*R*W,H,k.x*R*W)), B=normalize(cross(k,T)), K=cross(T,B); o=k*o.x+B*o.z; n=normalize(k*n.x+B*n.z); }
  p=k*R+vec3(sw.x,H*v,sw.y)+o; }`;
const CUP = GEL + `void user(inout Surf s){ vec3 c=s.alb; float part=vM.y; s.metal=0.; if(part<.2){ s.emi=c*under()*1.1; s.alb=c*.45; return; } if(part>.8){ s.emi=vec3(.9,1.,.96)*under()*1.5; s.alb=vec3(.4); return; } const vec3 M=vec3(0.,${BELL.L.toFixed(2)},0.); vec3 e=gel(c,s.N,.75); e=organ(e,M+vec3(.18,.86,.10),vec3(.46,.24,.26),c*c*.35,3.2); e=organ(e,M+vec3(-.26,1.22,-.22),vec3(.20),vec3(1.,.62,.10),5.); e=organ(e,M+vec3(.05,.52,-.20),vec3(.17),vec3(.30,.75,.15),5.); e=organ(e,M+vec3(-.10,1.30,.38),vec3(.22),vec3(.9,1.,1.),2.); s.emi=e; s.alb=c*.28; s.rough=.10; }`;

// ---- Moulds, as tall as trees: pins with black heads, pompoms, and brushes. All of them are full of spores
function beads(m, p, d, n, r, near, col) { for (let k = 0; k < n; k++) { const q = p.map((x, i) => x + d[i] * r * 1.75 * (k + .5)), s = r * (1 - .10 * k); m.push(...q); m.tint(mixc(col, WHITE, k / n * .45)); if (near) m.ball(s, 6, 4); else m.ball(s, 4, 2); m.pop(); } }
function pin(near) { const m = new Mesher(), r = new Rng(5); for (let k = 0; k < 5; k++) { const a = k * 1.32 + .4, h = 5.2 + 3.4 * r.next(), b = .5 + .9 * r.next(), c = Math.cos(a), s = Math.sin(a), top = [c * b * 1.5, h, s * b * 1.5]; m.tint(hexLin('#f4efe0')).mat(.35).tube(smooth([[c * .15, -.4, s * .15], [c * b * .2, h * .3, s * b * .2], [c * b * .8, h * .75, s * b * .8], top], near ? 9 : 4), t => .13 - .05 * t, near ? 7 : 4, { cap: false }); m.tint(hexLin('#4a4152')).mat(.22).push(top[0], top[1] + .55, top[2]).ball(.80, near ? 20 : 9, near ? 13 : 6).pop(); }
  for (let k = 0; k < 4; k++) { const a = k * 1.6 + 1, c = Math.cos(a), s = Math.sin(a), l = 3.6 + 2 * r.next(); m.tint(hexLin('#f4efe0')).mat(.4).tube(smooth([[0, 0, 0], [c * l * .3, 1.0, s * l * .3], [c * l * .7, .9, s * l * .7], [c * l, -.2, s * l]], near ? 8 : 4), .09, near ? 6 : 4, { cap: false }); } return m.build(); }
function pom(near) { const m = new Mesher(), H = 7; m.tint(hexLin('#fbf6e6')).mat(.3).tube(smooth([[0, -.5, 0], [.10, 2.4, .05], [-.05, 4.8, 0], [0, H, 0]], near ? 10 : 4), t => .20 + .10 * Math.pow(t, 6), near ? 9 : 5, { cap: false }); m.push(0, H + .3, 0).tint(hexLin('#dfe8b0')).mat(.5).ball(.62, near ? 14 : 7, near ? 9 : 4); if (near) for (const d of ballsOf(84)) { if (d[1] < -.72) continue; beads(m, d.map(x => x * .60), d, 5, .150, false, hexLin('#3c9a6a')); } else m.tint(hexLin('#5fae80')).mat(.95).blob(1.55, 2, .16, 4.4, 3); m.pop(); return m.build(); }
function brush(near) { const m = new Mesher(), W = hexLin('#f7f4e6'), S = hexLin('#2f8f9c'), stem = (a, b, r0, r1) => m.tint(W).mat(.35).beam(a, b, r0, near ? 7 : 4, r1); stem([0, -.5, 0], [0, 4.4, 0], .22, .19); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .3, l = i ? .42 : .06, d = [Math.cos(a) * l, 1, Math.sin(a) * l], n0 = Math.hypot(...d), u = d.map(x => x / n0), p = [0, 4.3, 0].map((x, j) => x + u[j] * 1.5); stem([0, 4.3, 0], p, .17, .14); for (let j = 0; j < 4; j++) { const b = j * TAU / 4 + i, e = [u[0] + Math.cos(b) * .20, u[1], u[2] + Math.sin(b) * .20], n1 = Math.hypot(...e), v = e.map(x => x / n1), q = p.map((x, z) => x + v[z] * .8); if (near) stem(p, q, .11, .08); beads(m, q, v, near ? 8 : 4, near ? .20 : .34, near, S); } } return m.build(); }
function threads(r, near) { const m = new Mesher(); m.tint(hexLin('#fbf7ea')).mat(.5); for (let k = 0; k < 15; k++) { let a = k * 2.4 + r.range(-.4, .4), b = r.range(-.35, .35), p = [Math.cos(a) * .3, .05, Math.sin(a) * .3]; const P = [p], n = r.int(5, 8); for (let j = 0; j < n; j++) { b = clamp(b + r.range(-.45, .45), -.75, .75); a += b; p = [p[0] + Math.cos(a) * .95, j === n - 1 ? -.15 : r.range(.03, .42), p[2] + Math.sin(a) * .95]; P.push(p); } if (near || k % 2 === 0) m.tube(smooth(P, near ? n * 4 : n + 1), t => .038 * (1 - .5 * t), near ? 4 : 3, { cap: false }); } return m.build(); }
const WOOL = `void user(inout Surf s){ s.emi=s.alb*(uAmbGnd*.34+uAmbSky*.05); s.trans=0.; }`;
// the spores that blow off a head as the train goes by. Each knows its own way and when it lets go
const SPORE = .085; function dust() { const m = new Mesher(), r = new Rng(8); for (const d of ballsOf(56)) { const q = 1.2 + .5 * r.next(); m.tint(mixc(hexLin('#4aa676'), hexLin('#d8e6a0'), r.next())).mat(.8, 0, 0, .1 + .9 * r.next()).push(d[0] * q, d[1] * q, d[2] * q).ball(SPORE, 6, 4).pop(); } return m.build(); }
const BLOWN = SEE + `void anim(inout vec3 p,inout vec3 n,float ph){ vec3 C=(modelMatrix*vec4(iPos.xyz,1.)).xyz, d=mine(normalize(uL0b-uL0a+vec3(0.,1e-5,0.))), w=mine(toTrain(C)); float k=aMat.w, T=max(-ahead(C)/42.-.10-k*.55,0.)*step(length(w),75.), e=1.-exp(-T*1.4); vec3 o=normalize(p-n*${SPORE}); p+=o*(e*(2.2+3.*k))+d*(e*(3.+6.*fract(k*7.3)))+vec3(0.,.55*T+e*1.4*fract(k*3.1),0.)+vec3(sin(T*2.+k*40.),0.,cos(T*1.7+k*31.))*.5*e; if(T>=5.) p*=0.; }`;

// ---- Diatoms: algae that live in boxes of glass. Wheels, boats and three-cornered ones
function jewel(i, near) {
  const m = new Mesher(); m.tint(WHITE); if (i === 0) m.push(0, 1.75, 0, { rx: PI / 2 }).mat(.10, .2).lathe([[0, -.26], [1.55, -.26], [1.80, -.20], [1.90, -.06], [1.90, .06], [1.80, .20], [1.55, .26], [0, .26]], near ? 48 : 18, { crease: .5 }).pop();
  else { const n = near ? 40 : 16, o = []; for (let k = 0; k < n; k++) { const a = k / n * TAU; if (i === 1) { const c = Math.cos(a), s = Math.sin(a); o.push([3.4 * c, .92 * s * (1 - .28 * c * c)]); } else { const r = 1.55 * (1 + .20 * Math.cos(a * 3 - PI / 2 * 3)); o.push([Math.cos(a) * r, Math.sin(a) * r]); } } m.push(0, i === 1 ? .9 : 1.5, 0).mat(.10, i === 1 ? .5 : .8).slab(o, .5, { smooth: true }); m.pop(); } return m.build();
}
const JEWEL = `void user(inout Surf s){ float id=vM.y, f=0., g=0., z=0.; vec2 q=id<.3?vec2(vO.x,vO.y-1.75):(id<.6?vec2(vO.x,vO.y-.9):vec2(vO.x,vO.y-1.5)); float r=length(q), a=atan(q.y,q.x), w=fwidth(q.x)+fwidth(q.y), side=1.-smoothstep(.16,.22,abs(vO.z));
  if(id<.3){ // a wheel: a flower in the middle, two dozen panes, and a string of round ones along the rim
    float k=a*12./3.14159265, u=(fract(k)-.5)*r*.2618, k2=a*24./3.14159265+.5, u2=(fract(k2)-.5)*r*.1309, pt=.52+.16*cos(a*6.); f=smoothstep(.034+w,.010,abs(r-pt)); f=max(f,smoothstep(.034+w,.010,(.5-abs(fract(k)-.5))*r*.2618)*step(pt,r)*step(r,1.44)); f=max(f,smoothstep(.045+w,.014,abs(r-1.44))); float o=length(vec2(u2,r-1.63)); f=max(f,smoothstep(.030+w,.008,abs(o-.10))*step(1.46,r)); f=max(f,smoothstep(.05+w,.015,abs(r-1.80))); f=max(f,smoothstep(.030+w,.010,abs(r-.20)));
    z=r<pt?1.:(r<1.44?mod(floor(k),2.)*.5:(o<.10?1.:.25)); float v=fract(r*7.); g=step(pt+.05,r)*step(r,1.40)*smoothstep(.30+w*8.,.16,length(vec2(u*1.7,(v-.5)*.45))); }
  else if(id<.6){ // a boat: a keel with ribs to both sides
    float e=.92*(1.-.28*q.x*q.x/11.6)*sqrt(max(1.-q.x*q.x/11.6,.01)), x=q.x*3.2+abs(q.y)*.9*sign(q.x), n=abs(q.y)/e; f=smoothstep(.045+w,.015,abs(q.y))*smoothstep(.20,.34,abs(q.x)); f=max(f,smoothstep(.07+w*2.,.02,.5-abs(fract(x)-.5))*step(.08,n)); f=max(f,smoothstep(.040+w,.012,abs(length(q*vec2(.8,1.))-.25))); f=max(f,smoothstep(.10+w,.03,abs(n-.90))); z=mod(floor(x),2.)*.5+step(n,.35)*.4; g=smoothstep(.34+w*8.,.18,length(vec2(fract(x)-.5,(fract(abs(q.y)*6.)-.5)*.6)))*step(.2,n)*step(n,.8); }
  else { // three corners, with a honeycomb in between
    vec2 h=q*2.5, y=vec2(1.,1.7320508), A=mod(h,y)-y*.5, B=mod(h-y*.5,y)-y*.5, u=dot(A,A)<dot(B,B)?A:B; vec2 b=abs(u); float hx=max(b.x,dot(b,vec2(.5,.8660254))), n=h11(floor(dot(h-u,vec2(3.1,7.7))+.5)); f=smoothstep(.07+w*3.,.02,.5-hx); z=n; g=smoothstep(.24+w*6.,.10,length(u)); float R=1.55*(1.+.20*cos(a*3.-4.7123890)); f=max(f,smoothstep(.06+w,.02,abs(r-R*.93))); z=mix(z,.2,step(R*.93,r)); }
  float fine=1.-smoothstep(.03,.12,w), nv=abs(dot(s.N,normalize(vP))); f=max(f*(1.-side),side*.55); g*=(1.-side)*fine; vec3 c=s.alb, c2=mix(c.brg*1.1+.05,vec3(1.,.86,.50),.35), film=.5+.5*cos(6.2831853*((.6+.35*r+.5*nv+vI.x)*vec3(1.,1.22,1.5)));
  vec3 e=mix(c,c2,z); e=mix(e,film,.10); e*=1.15+.85*g; e=mix(e,c*.22+vec3(.13,.055,.012),f*.86); s.metal=0.; s.rough=.06; gAl=clamp(.50+.42*f+.30*pow(1.-nv,2.)+.12*z,0.,.97); s.emi=e*(uAmbGnd*.66+uAmbSky*.42+uKeyCol*.10)*(1.-.25*f); s.alb=c*.12*f; }`;

// ---- Clear drops of water, and discs of paper with letters on, drawn out like the ones on a road so as to be read from a train
function drop(near) { const m = new Mesher(); m.tint(WHITE).mat(.04).lathe([[1.0, -.03], ...lens(.46, near ? 9 : 5)], near ? 26 : 12, { crease: 9 }); return m.build(); }
const CLEAR = `void user(inout Surf s){ vec3 V=-normalize(vP), kh=normalize(uKeyDir-uUp*dot(uKeyDir,uUp)), nh=s.N-uUp*dot(s.N,uUp); float nv=max(dot(s.N,V),0.), f=pow(1.-nv,3.), c=smoothstep(.25,.95,-dot(nh,kh))*smoothstep(.05,.45,nv), d=smoothstep(.15,.7,dot(nh,kh)); gAl=.10+.55*f+.45*c+.20*d; s.alb=vec3(0.); s.metal=0.; s.rough=.03; s.emi=mix(airRamp(uAir,.35)*.35,uAmbSky*1.6,f)*(.4+.5*f)+vec3(1.,.97,.84)*(uKeyCol*.55+uAmbGnd*.3)*c-vec3(.04)*d; s.emi=max(s.emi,vec3(0.)); }`;
function* ink() { const c = document.createElement('canvas'), x = c.getContext('2d'), t = new THREE.CanvasTexture(c); c.width = 1024; c.height = 512; t.flipY = false; t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter; x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 512); x.fillStyle = '#000'; x.textAlign = 'center'; x.textBaseline = 'middle'; yield; ['P 10', 'AM 10', 'TE 30', 'E 15', 'C 30', 'CIP 5', 'VA 30', 'S 10'].forEach((w, i) => { const [a, b] = w.split(' '), X = i % 4 * 256 + 128, Y = (i >> 2) * 256 + 128; x.setTransform(1, 0, 0, 1.3, X, Y); x.font = `700 ${a.length > 2 ? 92 : 112}px Arial,Helvetica,sans-serif`; x.fillText(a, 0, -31); x.font = '700 84px Arial,Helvetica,sans-serif'; x.fillText(b, 0, 46); }); t.needsUpdate = true; return t; }
function paper(near) { const m = new Mesher(); m.tint(hexLin('#f8f6ee')).mat(.95).lathe([[1, -.05], [1, .115], [.985, .13], [0, .13]], near ? 56 : 24, { crease: .5 }); return m.build(); }
const LETTERS = `uniform sampler2D uInk; void user(inout Surf s){ float g=nz(vO*3.1).x, h=nz(vO*11.).y; s.alb*=.90+.16*g+.08*h; if(vO.y>.10){ float i=floor(vI.y+.5); vec2 q=vec2(vO.z*.5+.5,.5-vO.x*.5); if(abs(vO.z)<.98&&abs(vO.x)<.98) s.alb*=mix(1.,.06,1.-texture(uInk,(q+vec2(mod(i,4.),floor(i/4.)))*vec2(.25,.5)).r); s.alb*=mix(.86,1.,smoothstep(1.,.95,length(vO.xz))); } s.emi=s.alb*uAmbGnd*.20; }`;

// ---- Phages. Nobody has ever been able to say why they look so much like something built to land on the moon
function phage(near) {
  const m = new Mesher(), a5 = near ? 12 : 6; m.tint(hexLin('#7fd9e8')).mat(.14, 0, 0, 1).push(0, 4.35, 0, { sy: 1.28 }).blob(.92, 0, 0, 1, 0, { flat: true }).pop(); m.tint(hexLin('#f4b23c')).mat(.3, 0, 0, 1).push(0, 3.08, 0).lathe([[.12, 0], [.42, .04], [.42, .14], [.12, .20]], a5).pop();
  const p = []; for (let k = 0; k <= (near ? 18 : 2); k++) { const y = 1.25 + 1.85 * k / (near ? 18 : 2); p.push([k % 2 ? .30 : .24, y]); } m.tint(hexLin('#f0813c')).mat(.28, 0, 0, 1).lathe(p, a5, { crease: 9 }); m.tint(hexLin('#8a3fb0')).mat(.28, 0, 0, 1).push(0, 1.02, 0).lathe([[0, 0], [.40, 0], [.52, .10], [.44, .26], [0, .28]], 6, { crease: .3 }).pop(); m.beam([0, 1.05, 0], [0, .10, 0], .07, near ? 6 : 4, .02);
  for (let k = 0; k < 6; k++) { const a = k / 6 * TAU, c = Math.cos(a), s = Math.sin(a), K = [c * 1.45, 2.35, s * 1.45], F = [c * 2.35, .02, s * 2.35]; m.tint(hexLin('#8a3fb0')).tube([[c * .40, 1.16, s * .40], K], .075, near ? 6 : 4, { color: t => [...hexLin('#8a3fb0'), 1, [.3, 0, 0, 1 - .45 * t]] }); m.mat(.3, 0, 0, .55).push(...K).ball(.13, 7, 5).pop(); m.tube([K, F], t => .07 - .03 * t, near ? 6 : 4, { color: t => [...hexLin('#c05ad0'), 1, [.3, 0, 0, .55 * (1 - t)]] }); m.tint(hexLin('#f4b23c')).mat(.3).push(F[0], .05, F[2]).ball(.13, 6, 4).pop(); }
  return m.build();
}
const PERCH = SEE + `void anim(inout vec3 p,inout vec3 n,float ph){ float q=ahead((modelMatrix*vec4(iPos.xyz,1.)).xyz)+sin(ph*11.)*6., k=(1.-smoothstep(0.,14.,q))*smoothstep(-90.,-24.,q); p.y-=aMat.w*(.16+.14*sin(uTime*1.3+ph*5.)+.62*k); p.x+=aMat.w*.10*sin(uTime*.7+ph*3.); }`; // they bob on their legs, and crouch as we go by

// ---- Volvox: glass globes with a green dot for every one of the thousand that live in the wall, and their daughters inside
function globeDots(near) { const m = new Mesher(), n = near ? 420 : 120; m.tint(hexLin('#1f9c3c')).mat(.35); for (const d of ballsOf(n)) { const a = Math.abs(d[1]) < .9 ? [0, 1, 0] : [1, 0, 0], u = [d[1] * a[2] - d[2] * a[1], d[2] * a[0] - d[0] * a[2], d[0] * a[1] - d[1] * a[0]], l = Math.hypot(...u), U = u.map(x => x / l), W = [d[1] * U[2] - d[2] * U[1], d[2] * U[0] - d[0] * U[2], d[0] * U[1] - d[1] * U[0]], r = near ? .026 : .05, c = m.v(...d.map(x => x * .992), ...d), id = []; for (let k = 0; k < 5; k++) { const b = k / 5 * TAU; id.push(m.v(...d.map((x, i) => x * .972 + (U[i] * Math.cos(b) + W[i] * Math.sin(b)) * r), ...d)); } for (let k = 0; k < 5; k++) m.tri(c, id[k], id[(k + 1) % 5]); }
  for (const [x, y, z, r] of [[.30, -.22, .18, .27], [-.36, -.30, .10, .23], [.02, .05, -.42, .25], [-.18, .38, .24, .17], [.38, .30, -.12, .15]]) m.tint(hexLin('#2fae4a')).mat(.2, 1).push(x, y, z).ball(r, near ? 14 : 7, near ? 9 : 4).pop(); return m.build(); }
const FLOAT = `void anim(inout vec3 p,inout vec3 n,float ph){ float a=uTime*.21+ph, b=uTime*.13+ph*3., c=cos(a), s=sin(a), d=cos(b), e=sin(b); p.xz=mat2(c,s,-s,c)*p.xz; n.xz=mat2(c,s,-s,c)*n.xz; p.xy=mat2(d,e,-e,d)*p.xy; n.xy=mat2(d,e,-e,d)*n.xy; p+=vec3(sin(uTime*.23+ph*5.),.7*sin(uTime*.31+ph*2.),cos(uTime*.19+ph*7.))*.35; }`;
const DOTS = GEL + `void user(inout Surf s){ if(vM.y>.5){ float n=nz(vO*3.1).x, d=nz(vO*9.).y; vec3 c=mix(s.alb,vec3(.55,.85,.18),smoothstep(.5,.62,d)*.6); s.metal=0.; s.emi=gel(c,s.N,.7)*(.8+.4*n); s.alb=c*.3; return; } s.emi=s.alb*under()*1.3; s.alb*=.4; }`;
const shellOf = near => { const m = new Mesher(); m.tint(WHITE).mat(.05).ball(1, near ? 36 : 16, near ? 22 : 9); return m.build(); };
const GLOBE = `void user(inout Surf s){ float nv=max(dot(s.N,-normalize(vP)),0.), f=pow(1.-nv,2.6); gAl=.07+.62*f; s.alb=vec3(0.); s.rough=.05; s.emi=mix(vec3(.50,.92,.42),vec3(.86,1.,.90),f)*(uAmbSky*.7+uAmbGnd*.35)*(.35+.75*f); }`;

export function* models() {
  const see = { uniforms: TRAIN }, soft = { grain: 0, rim: .4 };
  for (let i = 0; i < 3; i++) yield { ['lump' + i]: { geo: lump(i, true), far: lump(i, false), kind: 'colony', user: COLONY, ...soft, latLod: 90, lodAt: 230 } };
  yield { rod: { geo: rod(true), far: rod(false), kind: 'germ', user: GERM, anim: WRIGGLE, inside: true, ...soft, r: 5, lodAt: 120, latLod: 60, shadowAt: 160 } }; yield { pair: { geo: rod(true, .52), far: rod(false, .52), kind: 'germ', user: GERM, anim: WRIGGLE, inside: true, ...soft, r: 5, lodAt: 120, latLod: 60, shadowAt: 160 } };
  yield { chain: { geo: chain(true), far: chain(false), kind: 'chain', user: BALLS, anim: SNAKE, ...soft, r: 6, lodAt: 130, latLod: 60, shadowAt: 160 } }; yield { heap: { geo: heap(true), far: heap(false), kind: 'balls', user: BALLS, ...soft, lodAt: 130, latLod: 60, shadowAt: 160 } }; yield { screw: { geo: screw(true), far: screw(false), kind: 'screw', user: BALLS, anim: DRILL, ...soft, r: 14, lodAt: 130, latLod: 60, shadowAt: 160 } };
  yield { bell: { geo: bell(true), far: bell(false), kind: 'bell', user: CUP, anim: SPRING, inside: true, double: true, ...soft, r: 10, lodAt: 120, latLod: 46, shadowAt: 160, ...see } };
  const wool = { kind: 'mould', user: WOOL, grain: .10, grainScale: .8, rim: .4, shadowAt: 260 }; yield { pin: { geo: pin(true), far: pin(false), ...wool, lodAt: 150, latLod: 62 } }; yield { pom: { geo: pom(true), far: pom(false), ...wool, lodAt: 110, latLod: 48 } }; yield { brush: { geo: brush(true), far: brush(false), ...wool, lodAt: 120, latLod: 50 } }; for (let i = 0; i < 2; i++) yield { ['wool' + i]: { geo: threads(new Rng(12 + i), true), far: threads(new Rng(12 + i), false), ...wool, lodAt: 90, latLod: 36, shadowAt: 80, small: true } };
  yield { dust: { geo: dust(), kind: 'dust', user: WOOL, anim: BLOWN, grain: 0, rim: 0, shadow: false, r: 20, range: 260, small: true, ...see } };
  for (let i = 0; i < 3; i++) yield { ['jewel' + i]: { geo: jewel(i, true), far: jewel(i, false), kind: 'jewel', user: JEWEL, glaze: true, double: true, ...soft, rim: 0, order: 5, lodAt: 210, latLod: 90 } };
  yield { drop: { geo: drop(true), far: drop(false), kind: 'drop', user: CLEAR, glaze: true, ...soft, rim: 0, shadow: false, order: 7, lodAt: 90, latLod: 40, small: true } };
  const t = yield* ink(); yield { paper: { geo: paper(true), far: paper(false), kind: 'paper', user: LETTERS, grain: 0, rim: .2, uniforms: { uInk: { value: t } } } };
  yield { phage: { geo: phage(true), far: phage(false), kind: 'phage', user: WOOL, anim: PERCH, grain: .05, rim: .5, r: 6, lodAt: 120, latLod: 46, shadowAt: 160, ...see } };
  yield { volvox: { geo: globeDots(true), far: globeDots(false), kind: 'volvox', user: DOTS, anim: FLOAT, ...soft, r: 1.6, lodAt: 150, latLod: 80 } }; yield { shell: { geo: shellOf(true), far: shellOf(false), kind: 'shell', user: GLOBE, anim: FLOAT, glaze: true, ...soft, rim: 0, r: 1.6, shadow: false, order: 8, lodAt: 150, latLod: 80 } };
}

const PANES = [[1, .46, .05], [.04, .50, .55], [.90, .10, .22], [.34, .10, .66], [.42, .66, .06], [.08, .30, .80]];
export function* scatter(A, W, { shore, inside }) {
  const { rng: r, s0, s1, planet: P } = A, S = P.site, den = P.q.density ?? 1, SWEETS = [CORAL, HONEY, GRAPE, PINK, LEMON, JADE, CREAM, SKY], n = x => Math.round(x * den), in_ = (z, s) => s > z[0] && s < z[1];
  if (s1 < S.mid - S.rad || s0 > S.mid + S.rad) return;
  // is there room for something R across: in the dish, not in the water, not where one of the big ones is going to be, and not on a disc of paper
  const free = (s, t, R) => Math.abs(t - A.L(s)) > R + (s < 0 || s > P.ride ? 7 : 4.7) && inside(P, s, t) > R + 12 && shore(P, s, t) > R + 2 && S.room(s, t - A.L(s)) > R && S.discs.every(d => Math.hypot(d[0] - s, d[1] - t) > d[2] + R + .6), zone = s => in_(S.lawn, s) ? 1 : in_(S.mould, s) ? 2 : in_(S.jade, s) ? 3 : 0;
  const spread = function* (count, lo, hi, pow, fn) { for (let i = 0; i < n(count); i++) { const s = r.range(s0, s1), d = lo + (hi - lo) * Math.pow(r.next(), pow), t = A.L(s) + r.sign() * d; fn(s, t, d, i); if (i % 24 === 23) yield; } yield; };
  for (const [i, d] of S.discs.entries()) if (d[0] >= s0 && d[0] < s1) A.put('paper', d[0], d[1], { scale: d[2], sy: .55, trans: (i * 3 + P.seed) % 8, yaw: r.range(-.35, .35), lift: .1 });
  // colonies: by the line, and farther out as big as hills
  yield* spread(46, 7, 130, 1.5, (s, t, d) => { const z = zone(s); if (z && r.chance(z === 1 ? .55 : .7)) return; const R = r.range(1.1, 3.4) * (1 + d / 48); if (free(s, t, R)) { const k = r.int(0, 5), g = k === 4 ? 1 : k === 5 ? 2 : 0; A.put('lump' + g, s, t, { scale: R, sy: r.range(.7, 1.25), yaw: r.range(0, TAU), tint: g === 1 ? r.pick([HONEY, CORAL, LEMON]) : r.pick(SWEETS), trans: g === 1 ? 3 : g === 2 ? 4 : r.int(0, 2), lean: .5 }); } });
  yield* spread(14, 130, 560, 1.1, (s, t, d) => { const R = r.range(10, 34) * (.6 + d / 500); if (free(s, t, R)) { const g = r.chance(.25) ? 1 : 0; A.put('lump' + g, s, t, { scale: R, sy: r.range(.6, 1.1), yaw: r.range(0, TAU), tint: r.pick(SWEETS), trans: g ? 3 : r.int(0, 2) }); } });
  yield* spread(150, 5.2, 46, 1.5, (s, t) => { const R = r.range(.18, .85), z = zone(s); if (free(s, t, R)) A.put('lump0', s, t, { scale: R, sy: r.range(.9, 1.7), tint: z === 1 ? r.pick([GRAPE, PLUM, PINK]) : z === 3 ? r.pick([JADE, LIME, LEMON]) : r.pick(SWEETS), far: 210 }); });
  yield* spread(90, 5.2, 60, 1.6, (s, t) => { const R = r.range(.2, 1.1) * (r.chance(.1) ? 2.2 : 1); if (free(s, t, R)) A.put('drop', s, t, { scale: R, sy: r.range(.8, 1.2), far: 190, lift: .02 }); });
  // germs lie about in shoals, all more or less the same way
  for (let i = 0; i < n(7); i++) { const s = r.range(s0 + 8, s1 - 8), z = zone(s), sd = r.sign(), t0 = A.L(s) + sd * r.range(10, 52), yaw = r.range(0, TAU), kind = z === 1 ? r.pick(['chain', 'heap', 'chain']) : z === 2 ? 'heap' : r.pick(['rod', 'rod', 'pair', 'heap']), c = z === 1 ? r.pick([GRAPE, PLUM]) : kind === 'heap' ? r.pick([HONEY, LEMON]) : z === 3 ? r.pick([LIME, AQUA]) : r.pick([CORAL, PINK, SKY]); for (let k = 0; k < (kind === 'heap' ? 4 : 9); k++) { const u = clamp(s + r.range(-9, 9), s0, s1 - .01), t = t0 + r.range(-8, 8), q = r.range(.75, 1.5); if (free(u, t, 2.6 * q)) A.put(kind, u, t, { scale: q, yaw: yaw + r.range(-.45, .45), tint: c, lift: -.05 }); } yield; }
  yield* spread(5, 16, 60, 1, (s, t) => { const q = r.range(.8, 1.4); if (zone(s) !== 2 && free(s, t, 11.5 * q)) A.put('screw', s, t, { scale: q, tint: r.pick([SKY, CORAL, LIME, GRAPE]) }); });
  // bells, a family at a time
  for (let i = 0; i < n(8); i++) { const s = r.range(s0 + 5, s1 - 5), z = zone(s), t0 = A.L(s) + r.sign() * r.range(8.5, 40), c = r.pick([SKY, PINK, CREAM, LEMON, AQUA]); if (z === 2) continue; for (let k = 0, m = r.int(3, 8); k < m; k++) { const u = s + r.range(-5, 5), t = t0 + r.range(-5, 5), q = r.range(.7, 1.5); if (free(u, t, 1.9 * q)) A.put('bell', u, t, { scale: q, sy: r.range(.9, 1.15), yaw: r.range(0, TAU), tint: c, lift: -.05 }); } yield; }
  // mould: a forest of it
  yield* spread(60, 8, 210, 1.5, (s, t, d) => { if (zone(s) !== 2) return; const q = r.range(.8, 1.7) * (1 + d / 130), k = r.pick(['pin', 'pom', 'brush', 'pom']); if (!free(s, t, 1.8 * q)) return; A.put(k, s, t, { scale: q, yaw: r.range(0, TAU), tint: k === 'pom' ? r.pick([WHITE, [1.25, 1.05, .45], [.75, .95, 1.5]]) : WHITE }); if (k === 'pom' && d < 48) A.put('dust', s, t, { scale: q, lift: 7.3 * q, yaw: r.range(0, TAU), far: 230 }); });
  yield* spread(80, 5.4, 90, 1.5, (s, t) => { if (zone(s) === 2 && free(s, t, 1)) A.put('wool' + r.int(0, 1), s, t, { scale: r.range(.6, 1.6), yaw: r.range(0, TAU), far: 220 }); });
  // phages stand about in the clear places in the lawn, where they have eaten everything
  yield* spread(26, 8, 90, 1.3, (s, t) => { const q = r.range(.7, 1.5), z = zone(s); if (z !== 1 && !r.chance(.15)) return; if (free(s, t, 2.6 * q)) A.put('phage', s, t, { scale: q, yaw: r.range(0, TAU) }); });
  // glass boxes, and glass globes in the air
  yield* spread(26, 9, 130, 1.4, (s, t, d) => { const z = zone(s); if (z !== 3 && !(Math.abs(s - S.pool) < 150 && r.chance(.5))) return; const q = r.range(.7, 2.1) * (1 + d / 60), k = r.int(0, 2); if (free(s, t, 1.6 * q)) A.put('jewel' + k, s, t, { scale: q, yaw: r.range(0, PI), rx: r.range(-.35, .35), rz: k === 1 ? r.range(.5, 1.2) * r.sign() : 0, lift: k === 1 ? .8 * q : -.5 * q, tint: r.pick(PANES) }); });
  for (const [s, o, q, k, c] of S.roses) if (s >= s0 && s < s1) A.put('jewel' + k, s, A.L(s) + o, { scale: q, yaw: PI / 2 - Math.sign(o) * .62, rx: 0, lift: -.45 * q, tint: PANES[c % PANES.length], far: 700 });
  yield* spread(16, 14, 150, 1.2, (s, t, d) => { const z = zone(s); if (z !== 3) return; const q = r.range(2.2, 5.5) * (1 + d / 160), y = P.Hat(s) + q + r.range(3, 16) + d * .06, o = { scale: q, y, phase: r.range(0, 6.28), yaw: 0 }; if (S.room(s, t - A.L(s)) < q) return; A.put('volvox', s, t, o); A.put('shell', s, t, o); });
}
