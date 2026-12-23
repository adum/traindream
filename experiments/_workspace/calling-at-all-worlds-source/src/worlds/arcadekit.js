import { Mesher } from '../lib/mesher.js';
import { clamp, lerp, sstep, noise3, hexLin, mixc, Rng, TAU, PI } from '../lib/math.js';
import { textArt } from '../gfx/board.js';

// Everything on the arcade world is drawn the way it was in 1980: rows of letters, one letter to a dot. Figures are flat, one dot
// thick, shine by themselves and are always flat on to whoever is looking.
const INK = { w: '#ffffff', k: '#05050f', r: '#ff2a1c', o: '#ff8a1a', y: '#ffe23a', g: '#22e04a', G: '#0c7a34', c: '#23e6ff', b: '#2b46ff', B: '#1420a8', p: '#ff5ec8', P: '#a02bff', V: '#5a16c8', t: '#c8642a', T: '#7a3414', s: '#ffc49a', n: '#1b2a86', d: '#8a90a8', D: '#4a4f66', l: '#b6ff3a', m: '#ff2f8e', x: '#ffffff' };
export const ink = k => hexLin(INK[k]);

// ---- How a figure is shown. The metal value marks what keeps its own colour while the rest is dyed; the flex value says which of
// several drawings a dot belongs to, in sixteenths (0: all of them), and iMisc.w which one is wanted. Less than nothing means: the first two by turns
const SELF = `void user(inout Surf s){ s.emi=vO*(vM.z*vM.z*12.*vM.w); s.alb=vec3(0.); s.ao=0.; s.rough=1.; s.metal=1.; s.trans=0.; }`;
const DYE = `vO=aCol.rgb*aCol.rgb*mix(iTint.rgb,vec3(1.),step(.5,aMat.y));`, PICK = `{ float k=floor(aMat.w*16.+.5), f=iMisc.w; if(f<0.) f=1.+step(.5,fract(uTime*-f+ph)); if(k>.5&&abs(k-f)>.5) p=vec3(0.); }`;
const TURN = `vec3 turnedAxis(vec3 a){ return qrot(vec4(-iRot.xyz,iRot.w),transpose(mat3(modelMatrix))*a); } void turned(inout vec3 p){ mat3 V=transpose(mat3(viewMatrix)); p=turnedAxis(V[0])*p.z+turnedAxis(V[1])*p.y-turnedAxis(V[2])*p.x; }\n`; // flat on to the picture, as if stuck to the glass
const flat = { user: SELF, shadow: false, grain: 0, rim: 0 };
export const FIGURE = { ...flat, kind: 'figure', anim: TURN + `void anim(inout vec3 p,inout vec3 n,float ph){ ${DYE} ${PICK} turned(p); }` };
export const WING = { ...flat, kind: 'wing', anim: `void anim(inout vec3 p,inout vec3 n,float ph){ ${DYE} ${PICK} }` }; // stands where it was put, like scenery on a stage

// Draws rows of letters, top row first and seen from behind the train, as blocks: runs of one colour are one piece.
// o: px (metres a dot), y (height of the lowest edge), z, x, deep, code (which drawing), own (letters that keep their colour), glow, box (all sides)
export function draw(m, rows, o = {}) {
  const { px = .3, y: y0 = 0, z: z0 = 0, x: x0 = 0, deep = px, code = 0, own = '', glow = .29, box = false, pal = {} } = o, H = rows.length, W = Math.max(...rows.map(r => r.length)), at = (r, c) => r < 0 || r >= H || c < 0 || c >= W ? '.' : rows[r][c] || '.', full = (r, c) => { const q = at(r, c); return q !== '.' && q !== ' '; }, done = new Uint8Array(W * H);
  const X0 = x0 - deep / 2, X1 = x0 + deep / 2, Z = c => z0 + (c - W / 2) * px, Y = r => y0 + (H - r) * px, col = k => pal[k] ? hexLin(pal[k]) : ink(k) || [1, 0, 1], dim = (c, k) => c.map(v => v * k);
  const runs = (n, on, fn) => { let a = -1; for (let i = 0; i <= n; i++) { const q = i < n && on(i); if (q && a < 0) a = i; if (!q && a >= 0) { fn(a, i); a = -1; } } };
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
    if (done[r * W + c] || !full(r, c)) continue; const k = at(r, c); let w = 1, h = 1; while (c + w < W && at(r, c + w) === k && !done[r * W + c + w]) w++; grow: while (r + h < H) { for (let i = 0; i < w; i++) if (at(r + h, c + i) !== k || done[(r + h) * W + c + i]) break grow; h++; } for (let a = 0; a < h; a++) for (let b = 0; b < w; b++) done[(r + a) * W + c + b] = 1;
    const C = col(k), mt = [1, own === '*' || own.includes(k) ? 1 : 0, glow, code / 16]; m.mt = mt; const a = Z(c), b = Z(c + w), t = Y(r), l = Y(r + h);
    m.tint(C).poly([[X0, l, a], [X0, l, b], [X0, t, b], [X0, t, a]]); if (box) m.poly([[X1, l, b], [X1, l, a], [X1, t, a], [X1, t, b]]);
    m.tint(dim(C, .62)); runs(w, i => !full(r - 1, c + i), (i, j) => m.poly([[X0, t, a + i * px], [X0, t, a + j * px], [X1, t, a + j * px], [X1, t, a + i * px]])); m.tint(dim(C, .22)); runs(w, i => !full(r + h, c + i), (i, j) => m.poly([[X1, l, a + i * px], [X1, l, a + j * px], [X0, l, a + j * px], [X0, l, a + i * px]]));
    if (box) { m.tint(dim(C, .34)); runs(h, i => !full(r + i, c - 1), (i, j) => m.poly([[X1, t - i * px, a], [X1, t - j * px, a], [X0, t - j * px, a], [X0, t - i * px, a]])); runs(h, i => !full(r + i, c + w), (i, j) => m.poly([[X0, t - i * px, b], [X0, t - j * px, b], [X1, t - j * px, b], [X1, t - i * px, b]])); }
  }
  return m;
}
const figure = (list, o = {}) => { const m = new Mesher(); list.forEach((e, i) => { const [rows, q] = Array.isArray(e[0]) ? e : [e, {}]; draw(m, rows, { code: list.length > 1 ? i + 1 : 0, ...o, ...q }); }); return m.build(); };
const dye = (rows, map) => rows.map(r => [...r].map(c => map[c] ?? c).join('')), mirror = rows => rows.map(r => [...r].reverse().join(''));

// ---- The maze. A post stands at every corner of a square grid and one wall runs from each, to the east, north, west or south of it.
// The ground shader works out the same sum, so that the maze painted on the globe has the same rules as the one that is really there
export const CELL = 12, RIM = 1.9, TALL = 1.7;
export const heading = (i, j) => { let h = Math.imul(i, 73856093) ^ Math.imul(j, 19349663); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15; return h & 3; };
// The piece round one post, with an arm half a cell long for every wall that meets there: 1 east, 2 north, 4 west, 8 south
function piece(mask, fine) {
  const m = new Mesher(), h = CELL / 2, r = RIM, H = TALL, q = .8, N = fine ? 7 : 4, line = pts => { // along each edge a black wall with light running up it, and a bright tube on top
    for (let k = 0; k < pts.length - 1; k++) { const [a, b] = pts[k], [c, d] = pts[k + 1], l = Math.hypot(c - a, d - b) || 1, nx = (d - b) / l, nz = -(c - a) / l, lo = [1, 0, .055, 0], hi = [1, 0, .15, 0]; const A = m.v(a, 0, b, nx, 0, nz, m.col, 1, lo), B = m.v(c, 0, d, nx, 0, nz, m.col, 1, lo), C = m.v(c, H, d, nx, 0, nz, m.col, 1, hi), D = m.v(a, H, b, nx, 0, nz, m.col, 1, hi); m.quad(A, D, C, B); }
    m.mat(1, 0, .36).tube(pts.map(([x, z]) => [x, H, z]), .19, 4, { cap: false, up: [0, 1, 0] });
  };
  m.tint([1, 1, 1]); for (let k = 0; k < 4; k++) { const a = k * PI / 2, c = Math.cos(a), s = Math.sin(a), at = ([x, y]) => [x * c - y * s, x * s + y * c], on = mask >> k & 1, next = mask >> (k + 1) % 4 & 1, arc = (x, y, R, a0, a1) => Array.from({ length: N + 1 }, (_, i) => { const w = lerp(a0, a1, i / N); return [x + Math.cos(w) * R, y + Math.sin(w) * R]; });
    const P = on && next ? [[h, r], ...arc(r + q, r + q, q, 1.5 * PI, PI), [r, h]] : on ? [[h, r], [0, r]] : next ? [[r, 0], [r, h]] : arc(0, 0, r, 0, PI / 2); line(P.map(at));
    m.tint([.004, .004, .02]).mat(1, 0, .2); if (on) { const p = [[0, -r], [h, -r], [h, r], [0, r]].map(at); m.poly(p.map(([x, z]) => [x, H - .03, z]).reverse()); } m.tint([1, 1, 1]); }
  m.tint([.004, .004, .02]).mat(1, 0, .2).push(0, H - .035, 0); const D = Array.from({ length: 12 }, (_, i) => { const a = -i / 12 * TAU; return [Math.cos(a) * r, 0, Math.sin(a) * r]; }); m.poly(D); m.pop(); return m.build();
}
const SHAPES = { post: 0, end: 1, bend: 3, bar: 5, tee: 7, cross: 15 };
// Which piece, and how many quarter turns, for a set of walls
const PIECE = Array.from({ length: 16 }, (_, mask) => { for (const n in SHAPES) for (let r = 0; r < 4; r++) if (((SHAPES[n] << r | SHAPES[n] << r >> 4) & 15) === mask) return [n, r]; return null; });
// Every wall of the maze we go through: the line has a street of its own down the middle, with a clear one for the ghosts on either
// side of it, and beyond those it is a maze, the same to the right as to the left. Returns which walls meet at a post
export function maze(S) {
  const n = Math.floor((S.m1 - S.m0) / CELL), J = S.wide, east = (i, j) => { if (i < 0 || i >= n || j < 0 || j > J) return false; if (j === J) return true; if (j < 2) return (heading(i + 90, j + 400) + (i & 1)) % 4 !== 0 && i > 1 && i < n - 2; return heading(i, j) === 0 || heading(i + 1, j) === 2; }, north = (i, j) => { if (j < 1 || j >= J || i < 0 || i > n) return false; if (i === 0 || i === n) return true; return heading(i, j) === 1 || (j > 0 && heading(i, j + 1) === 3 && j + 1 < J) || (j === 1 && heading(i, 1) === 3); };
  return { n, J, east, north, mask: (i, j) => (east(i, j) ? 1 : 0) | (north(i, j) ? 2 : 0) | (east(i - 1, j) ? 4 : 0) | (north(i, j - 1) ? 8 : 0) };
}

// ---- Figures
const CAP = ['....nnnnnn....', '...nnnyynnn...', '..nnnnnnnnnn..', '.yyyyyyyyyyyy.'], BODY = ['..xxxxxxxxxx..', '.xxxxxxxxxxxx.', '.xxxxxxxxxxxx.', 'xxxxxxxxxxxxxx', 'xxxxxxxxxxxxxx', 'xxxxxxxxxxxxxx', 'xxxxxxxxxxxxxx', 'xxxxxxxxxxxxxx', 'xxxxxxxxxxxxxx'], HEM = [['xxx.xxxxxx.xxx', '.x...xxxx...x.'], ['xxxxx.xx.xxxxx', '.xxx......xxx.']];
// scared stiff: another colour altogether, two small eyes and a wobbly mouth
const FRIGHT = ['..BBBBBBBBBB..', '.BBBBBBBBBBBB.', '.BBBBBBBBBBBB.', 'BBBBssBBssBBBB', 'BBBBssBBssBBBB', 'BBBBBBBBBBBBBB', 'BBssBBssBBssBB', 'BsBBssBBssBBsB', 'BBBBBBBBBBBBBB'], HEMB = HEM.map(r => dye(r, { x: 'B' })), pale = r => dye(r, { B: 'w', s: 'r' });
const GHOST = [...HEM.map(h => [...CAP, ...BODY, ...h]), ...HEMB.map(h => [...CAP, ...FRIGHT, ...h]), ...HEMB.map(h => pale([...FRIGHT, ...h]).reduce((a, r) => [...a, r], [...CAP]))];
const LOOK = [['.www....www.', 'wwwww..wwwww', 'bbwww..bbwww', 'bbwww..bbwww', '.www....www.'], ['.www....www.', 'wwwww..wwwww', 'wwwbb..wwwbb', 'wwwbb..wwwbb', '.www....www.'], ['.wbb....bbw.', 'wwbbw..wbbww', 'wwwww..wwwww', 'wwwww..wwwww', '.www....www.'], ['.www....www.', 'wwwww..wwwww', 'wwwww..wwwww', 'wwbbw..wbbww', '.wbb....bbw.']], GONE = ['...nnnnnn...', '..nnnyynnn..', '.nnnnnnnnnn.', 'yyyyyyyyyyyy', '............', ...LOOK[2]];
const LEGS = [['r..r....r..r', '.r..r..r..r.'], ['.r..r..r..r.', 'r..r....r..r']], SEG = ['...gggggg...', '.gglllllggg.', 'gglllggggggg', 'gglggggggggg', 'gggggggggggG', 'ggggggggggGG', '.ggggggggGG.', '...gGGGGG...'], FACE = ['..m......m..', '...m....m...', '..mmmmmmmm..', '.mmmmmmmmmm.', 'mmwwmmmmwwmm', 'mmwkmmmmwkmm', 'mmmmmmmmmmmm', '.mmPPPPPPmm.', '..mmmmmmmm..'];
const PART = [...LEGS.map(l => [l[0], ...SEG, l[1]]), ...LEGS.map(l => [...FACE, l[1]])];
const MUSH = [['..oooooo..', '.ooyyoooo.', 'ooyyoooyyo', 'oooooooyyo', 'oooyyooooo', '...wwww...', '...wwww...', '..wwwwww..'], ['..PPPPPP..', '.PPccPPPP.', 'PPccPPPccP', 'PPPPPPPccP', 'PPPccPPPPP', '...cccc...', '...cccc...', '..cccccc..'], ['......oo..', '....oooo..', 'oo.oooyyo.', 'oooooooyyo', 'oooyyooooo', '...wwww...', '...wwww...', '..wwwwww..'], ['..........', '..........', '........o.', 'o..oo..yyo', 'oooyyooooo', '...wwww...', '...wwww...', '..wwwwww..']];
// Four ranks of the formation, each with two ways of standing: a trunk that has learnt to walk, a jelly, a lamp with one eye and a teapot
const TRUNK = ['....cccc....', '....c..c....', 'cccccccccccc', 'cc..cccc..cc', 'cc.wcccc.wcc', 'cccccccccccc', 'cyyccccccyyc'], JELLY = ['....pppp....', '..pppppppp..', '.pp..pp..pp.', '.pp.wpp.wpp.', '.pppppppppp.', '..p.pppp.p..'], LAMP = ['.....yy.....', '...llllll...', '..ll....ll..', '..l..ww..l..', '..l..wk..l..', '..ll....ll..', '...llllll...'], POT = ['.....oo.....', '...oooooo..o', 'oo.o.oo.o.oo', 'o.oo.oo.ooo.', 'ooooooooooo.', '..ooooooooo.', '...oooooo...'];
const RANKS = [[[...TRUNK, '..cc....cc..'], [...TRUNK, '.cc......cc.']], [[...JELLY, '.p.p.pp.p.p.', 'p..p....p..p'], [...JELLY, '..p.p..p.p..', '..p..pp..p..']], [[...LAMP, '..l..ll..l..', '.l...ll...l.'], [...LAMP, '...l.ll.l...', '...l.ll.l...']], [[...POT, '..oo....oo..'], [...POT, '...oo..oo...']]].flat();
const SPIDER = [['...r........r...', '..r.r......r.r..', '.r...r.rr.r...r.', 'r...rrrrrrrr...r', '...rryyrryyrr...', '..rrrykrrykrrr..', '.r.rrrrrrrrrr.r.', 'r...rrrrrrrr...r', '...r.r.rr.r.r...', '..r..r....r..r..'], ['................', '..rr........rr..', '.r..r..rr..r..r.', 'r..rrrrrrrrrr..r', 'r..rryyrryyrr..r', '..rrrykrrykrrr..', '.r.rrrrrrrrrr.r.', 'r..rrrrrrrrrr..r', 'r.r..r.rr.r..r.r', '..r..r....r..r..']];
const DISH = ['......cccc......', '....cccwwccc....', '..mmmmmmmmmmmm..', '.mmymmymmymmymm.', 'mmmmmmmmmmmmmmmm', '..ddd.dddd.ddd..'], DISH2 = dye(DISH, { y: 'w' }), BUNKER = ['....gggggggggggg....', '..gggggggggggggggg..', '.gggggggggggggggggg.', 'gggggggggggggggggggg', 'ggg.gggggggggggggggg', 'gggg.ggggggggg.ggggg', 'gggggggggggggggggggg', 'gggggg........gggggg', 'ggggg..........ggggg', 'gggg............gggg'];
const BOMB = [['.y.', '..y', '.y.', 'y..', '.y.', '..y'], ['.y.', 'y..', '.y.', '..y', '.y.', 'y..']], NUMBERS = ['10', '20', '30', '40', '100', '200', '400', '800', '300', '1600', '5000'];
const PRIZES = [['.......G..', '.....GGGG.', '...GG..G..', '..G....G..', '.rr...rrr.', 'rrrr.rrrrr', 'rwrr.rwrrr', '.rr...rrr.'], ['....yy....', '...yyyy...', '..yy..yy..', '..yy..yy..', '...yyyy...', '....yy....', '....yyy...', '....yy....', '....yyy...'], ['wwwwwwwwww', 'wppppppppw', '.pw.ww.wp.', '.pw.ww.wp.', 'wppppppppw', 'wwwwwwwwww'], ['..cccccc..', '.cwwcccbb.', 'cwwccccbbb', '.cccccbbb.', '..ccbbbb..', '...cbbb...', '....bb....'], ['....www...', '..wwrwww..', '..ppwwpp..', '.pppppppp.', '.oooooooo.', '..tottot..', '..tottot..', '...toot...']];
export const NUMBER = Object.fromEntries(NUMBERS.map((n, i) => [n, i + 1])), RANK = { px: .70, wide: 12 * .70, tall: 9 * .70, across: 10.4, up: 8.5 }, GHOST_PX = .36, PART_PX = .60;

// ---- Scenery: flat hills and clouds, a moon, and a well where blocks come down
const hill = (w, h, seed, body, edge, lit) => { const r = new Rng(seed), top = Array.from({ length: w }, (_, i) => { const u = i / (w - 1) * 2 - 1; return Math.round(h * Math.pow(Math.max(0, 1 - u * u), .7) * (.84 + .16 * Math.sin(u * 9 + seed))); }); return Array.from({ length: h }, (_, j) => top.map((t, i) => { const y = h - 1 - j; if (y >= t) return '.'; const e = y === t - 1 || y >= Math.min(top[i - 1] ?? 0, top[i + 1] ?? 0); return e ? edge : (i * 7 + j * 13 + (j >> 1) * 5) % 11 === 0 && y < t - 2 ? lit : body; }).join('')); };
const CLOUD = [['......wwwww.........', '....wwwwwwwww.www...', '..wwwwwwwwwwwwwwwww.', '.wwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwww', '.ccwwwccwwwwwccwwwc.', '...ccc..ccccc..ccc..']], MOON = ['.....yyyyyy.....', '...yyyyyyyyyy...', '..yyyyoooyyyyy..', '.yyyyyoooyyyyyo.', '.yyoyyyooyyyyyo.', 'yyoooyyyyyyyyyoo', 'yyyoyyyyyoyyyyoo', 'yyyyyyyyooooyyoo', 'yyyyyyyyooooyyoo', 'yyyoyyyyyooyyyoo', 'yyyyyyyyyyyyyyoo', '.yyyyooyyyyyyoo.', '.yyyyooyyyyyooo.', '..yyyyyyyyyooo..', '...yyyyyooooo...', '.....oooooo.....'];
// Pieces of five blocks, which nobody else has. Each comes down into the one place left for it, lies there for a moment and is cleared away
export const WELL = { w: 11, h: 20, px: 2.6 };
function well() {
  const { w, h, px } = WELL, m = new Mesher(), C = ['r', 'o', 'y', 'g', 'c', 'p', 'P', 'b'], heap = [2, 2, 3, 3, 2, 2, 3, 4, 4, 2, 2], drop = [[1, [[0, 2], [1, 2], [0, 3], [1, 3], [0, 4]], 'c'], [2, [[2, 3], [3, 3], [4, 3], [4, 2], [5, 2]], 'o'], [3, [[6, 3], [6, 4], [6, 5], [6, 6], [6, 7]], 'p'], [4, [[9, 2], [10, 2], [10, 3], [10, 4], [9, 4]], 'g']];
  const rows = []; for (let y = h - 1; y >= 0; y--) rows.push(heap.map((t, x) => y < t ? C[(x * 3 + y * 5 + (x >> 1)) % 8] : '.').join('')); const cell = (x, y, k, code) => { const c = ink(k), z = (x + .5 - w / 2) * px, Y = (y + 1) * px; m.mt = [1, 1, .29, code / 16]; const q = (a, X, col) => m.tint(col).poly([[X, Y + a, z - px / 2 + a], [X, Y + a, z + px / 2 - a], [X, Y + px - a, z + px / 2 - a], [X, Y + px - a, z - px / 2 + a]]); q(.10, 0, c.map(v => v * .42)); q(.55, -.06, c); };
  rows.forEach((row, j) => [...row].forEach((k, x) => { if (k !== '.') cell(x, h - 1 - j, k, 0); })); drop.forEach(([code, list, k]) => list.forEach(([x, y]) => cell(x, y, k, code)));
  m.mt = [1, 1, .29, 0]; m.tint(ink('d')); const X = w / 2 * px; for (const s of [-1, 1]) m.push(0, 0, s * (X + px / 2)).box(px * .5, (h + 1) * px, px * .8).pop(); m.box(px * .5, px * .8, w * px + px * 1.8); return m.build();
}
const FALLING = `void anim(inout vec3 p,inout vec3 n,float ph){ ${DYE} float k=floor(aMat.w*16.+.5); if(k>.5){ float T=7.2, t=mod(uTime+ph*3.+k*T*.25,T), down=${(20 * 2.6).toFixed(1)}-(t*13.); if(t>5.9||(t>5.1&&fract(t*2.5)>.5)) p=vec3(0.); else p.y+=max(down,0.); } }`;

// ---- Solid things: the front of the machine with the slot we go in by, sticks to steer with, and the arch at the end
export const SLOT = { half: 7.2, tall: 21, wide: 46, high: 31 };
function plate() {
  const m = new Mesher(), { half, tall, wide, high } = SLOT, W = wide / 2; m.tint('#c3131d').mat(.34, .1); const D = 2.6, slab = (x0, x1, y0, y1) => m.push(0, y0, (x0 + x1) / 2).box(D, y1 - y0, x1 - x0, { bevel: .25 }).pop(); slab(-W, -half - 1, -2, high); slab(half + 1, W, -2, high); slab(-half - 1, half + 1, tall + 1, high);
  m.tint('#d8dde8').mat(.16, 1); const rim = (x0, x1, y0, y1) => m.push(-.5, y0, (x0 + x1) / 2).box(3.6, y1 - y0, x1 - x0, { bevel: .3 }).pop(); rim(-half - 1.4, -half, -2, tall + 1.4); rim(half, half + 1.4, -2, tall + 1.4); rim(-half - 1.4, half + 1.4, tall, tall + 1.4);
  m.tint([1, .09, .04]).mat(1, 0, .33); for (const s of [-1, 1]) { m.push(-.6, 0, s * (half - .12)).box(3.0, tall, .2).pop(); m.push(-1.42, 0, s * (half + 3.0)).box(.2, tall + 4, .55).pop(); } m.push(-.6, tall - .12, 0).box(3.0, .2, half * 2).pop(); m.push(-1.42, tall + 3.7, 0).box(.2, .55, half * 2 + 6.4).pop();
  m.tint('#d8dde8').mat(.2, 1); for (const s of [-1, 1]) for (const y of [2, 14, high - 2.4]) m.push(-1.35, y, s * (W - 1.9), { rz: PI / 2 }).lathe([[1.0, 0], [.95, .35], [.5, .62], [0, .68]], 14).pop();
  for (const [t, z, y, px] of [['1 COIN', -15.6, 15.6, .36], ['1 RIDE', -15.6, 11.8, .36], ['NO', 15.6, 15.6, .36], ['REFUNDS', 15.6, 11.8, .30]]) draw(m, textArt(t, 'y'), { px, y, z, x: -1.5, deep: .3, glow: .30 }); draw(m, textArt('INSERT COIN', 'w'), { px: .46, y: tall + 5.2, x: -1.5, deep: .4, glow: .34 }); return m.build();
}
function stick() { // the knob is at the top of a shaft that leans about a point in its base
  const m = new Mesher(); m.tint('#15151f').mat(.3).lathe([[8, 0], [7.6, 1.6], [5.2, 2.6], [2.4, 3.2], [0, 3.3]], 24); m.tint('#c9ced9').mat(.15, 1, 0, 1).push(0, 1, 0).cyl(.75, .75, 13.5, 12).pop(); m.tint('#ff1d1d').mat(.10, 0, .10, 1).push(0, 16.4, 0).ball(3.5, 20, 14).pop(); return m.build();
}
const LEAN = `void anim(inout vec3 p,inout vec3 n,float ph){ if(aMat.w>.5){ float t=uTime*1.25+ph, a=.34*sin(t)*smoothstep(-.4,.4,sin(t*.37+ph)), b=.34*cos(t*.71+ph); vec3 q=p-vec3(0.,1.,0.); mat2 A=mat2(cos(a),-sin(a),sin(a),cos(a)), B=mat2(cos(b),-sin(b),sin(b),cos(b)); q.xy=A*q.xy; q.yz=B*q.yz; n.xy=A*n.xy; n.yz=B*n.yz; p=q+vec3(0.,1.,0.); } }`;
function button() { const m = new Mesher(); m.tint('#15151f').mat(.3).lathe([[4.2, 0], [4.0, 1.0], [3.1, 1.3], [3.0, .9]], 22); m.tint([1, 1, 1]).mat(.12, 0, .20, 1).lathe([[3.0, .2], [3.0, 1.9], [2.6, 2.3], [0, 2.4]], 22); return m.build(); }
const PRESS = `void anim(inout vec3 p,inout vec3 n,float ph){ if(aMat.w>.5){ float t=fract(uTime*.45+ph); p.y-=.95*smoothstep(0.,.05,t)*(1.-smoothstep(.12,.24,t)); } }`;
export const ARCH = { half: 18, tall: 25.5 };
function arch() {
  const m = new Mesher(), px = 1.5, n = 17, w = 30, rows = []; for (let j = 0; j < n + 5; j++) rows.push(Array.from({ length: w }, (_, i) => j < 5 ? (j === 0 || j === 4 || i === 0 || i === w - 1 ? 'c' : 'n') : i < 3 || i >= w - 3 ? ((i + j) & 1 ? 'w' : 'm') : '.').join('')); draw(m, rows, { px, deep: 2.4, box: true, glow: .22 });
  const y = ARCH.tall + 1.5 + (4.5 - 7 * .56) / 2; draw(m, textArt('NEXT STAGE', 'y'), { px: .56, y, x: -1.6, deep: .4, glow: .34 }); for (const s of [-1, 1]) draw(m, textArt('^', 'l'), { px: .56, y, x: -1.6, z: s * 19.4, deep: .4, glow: .34 }); return m.build();
}
// A machine the size of a house, switched on. The metal value marks its screen, and the phase says which game is on it
export const CAB = { w: 26, h: 52 };
function cabinet() {
  const m = new Mesher(), { w, h } = CAB, side = [[14, 0], [14, h * .97], [4, h], [-6, h], [-9.5, h * .955], [-9.5, h * .85], [-5, h * .82], [2.2, h * .50], [-10.5, h * .42], [-12, h * .385], [-9, h * .33], [-9, 0]]; // seen from the right: x is depth
  m.tint([1, 1, 1]).mat(.5, .25, .10); for (const s of [-1, 1]) m.push(0, 0, s * (w / 2 - .7) - .7).slab(side, 1.4).pop(); m.tint([.02, .02, .05]).mat(.4, 0, .1); m.push(3, 0, 0).box(20, h * .335, w - 2.4).pop(); m.push(9, h * .33, 0).box(9.6, h * .62, w - 2.4).pop(); m.push(1, h * .82, 0).box(10, h * .165, w - 2.4).pop();
  const face = (a, b, g, id, in_ = 1.6) => { m.mt = [1, id, g, 0]; const [x0, y0] = a, [x1, y1] = b, z = w / 2 - in_; m.poly([[x0, y0, -z], [x0, y0, z], [x1, y1, z], [x1, y1, -z]]); };
  m.tint([1, 1, 1]); face([2.0, h * .51], [-4.7, h * .81], .29, 1, 3); face([-9.3, h * .86], [-9.3, h * .945], .30, .5); m.tint([.10, .10, .16]).mat(.5, 0, .1); face([-11.6, h * .39], [2.0, h * .505], .1, 0); m.mat(.3, 0, .1).tint([.015, .015, .03]); face([-8.8, 1], [-8.8, h * .32], .1, 0); m.tint([1, .10, .05]).mat(.2, 0, .24); for (const z of [-3.4, 3.4]) m.push(-9.2, h * .14, z).box(.5, 5.4, 2.6).pop();
  m.tint([1, .06, .04]).mat(.2, 0, .22).push(-5.6, h * .485, -6).ball(1.7, 10, 8).pop().tint([.5, .5, .55]).push(-5.6, h * .44, -6).cyl(.4, .4, 2.4, 7).pop(); [[1, .8, .05], [.05, .8, 1], [.2, 1, .1]].forEach((c, i) => m.tint(c).push(-6 + (i & 1), h * .455, 1 + i * 3.4).cyl(1.2, 1.2, .9, 10).pop()); return m.build();
}
const PAINT = ['#c3131d', '#1a3bd0', '#e0a010', '#0f8a4a', '#7a18c8', '#d0186a'].map(hexLin), PLAYING = `const vec3 PAINT[6]=vec3[6](${PAINT.map(c => `vec3(${c.map(v => v.toFixed(3)).join(',')})`).join(',')});
void user(inout Surf s){ if(vM.y<.4){ vec3 b=vM.y>.1?PAINT[int(vI.y+.5)]:vC.rgb; s.alb=b*.6; s.metal=0.; s.trans=0.; s.emi=b*vM.z*vM.z*12.*vM.w; return; } s.trans=0.; s.alb=vec3(0.); s.metal=1.; s.rough=1.; float k=floor(vI.x*4.), t=uTime+vI.x*37.; vec3 c=vec3(0.);
  if(vM.y<.75){ float x=floor(vO.z/1.1+40.), y=floor(vO.y/1.1); c=mix(vec3(1.,.75,.1),vec3(1.,.12,.45),step(.5,fract((x+y)*.125+t*.12)))*(.55+.45*step(.35,h11(x*3.7+y*11.3+k))); }
  else { vec2 q=floor(vec2(vO.z/20.+.5,(vO.y-26.5)/15.6)*vec2(28.,22.)); // twenty-eight dots by twenty-two
    if(k<1.){ float b=4.+2.*floor(mod(t*.9,3.)), l=step(abs(q.x-14.),.5)*step(.5,fract(q.y*.25)); vec2 o=vec2(abs(mod(t*13.,52.)-26.)+1.,abs(mod(t*9.3,38.)-19.)+1.); l=max(l,step(max(abs(q.x-o.x),abs(q.y-o.y)),.6)); l=max(l,step(abs(q.x-1.),.5)*step(abs(q.y-o.y),2.)); l=max(l,step(abs(q.x-26.),.5)*step(abs(q.y-o.y+1.),2.)); c=vec3(.7,1.,.8)*l+vec3(.0,.03,.02); }
    else if(k<2.){ vec2 g=vec2(q.x-3.-floor(3.*sin(t*.8)),q.y-9.+floor(mod(t*.35,5.))), i=floor(g/vec2(4.,3.)), f=g-i*vec2(4.,3.); float on=step(0.,i.x)*step(i.x,5.)*step(0.,i.y)*step(i.y,3.)*step(f.x,2.)*step(f.y,1.)*step(.24,h21(i+floor(t*.1))); on*=1.-step(f.y,.5)*step(abs(f.x-1.),.5)*step(.5,fract(t*1.4)); c=mix(vec3(.1,1.,.4),vec3(1.,.3,.8),step(1.5,i.y))*on+vec3(.2,1.,.3)*step(abs(q.y-1.),.5)*step(abs(q.x-14.-9.*sin(t*.6)),1.5); }
    else if(k<3.){ float col=floor(q.x/3.), h=2.+floor(5.*h11(col+floor(t*.07)*9.)), y=22.-mod(floor(t*7.)+col*5.,30.); vec2 r=floor(vec2(q.x/3.,q.y/3.)); float on=step(r.y,h-1.); on=max(on,step(abs(r.y-floor(y/3.)),.5)*step(abs(col-floor(mod(t*.6,9.))),1.)); c=(.5+.5*cos(6.283*(h11(r.x*1.7+r.y*5.3)+vec3(0.,.33,.67))))*on*step(.2,fract(q.x/3.)+.0)*step(.2,fract(q.y/3.)); }
    else { float x=q.x+floor(t*8.), h=6.+floor(4.*sin(x*.23)+2.*sin(x*.61)); c=vec3(1.,.35,.05)*step(abs(q.y-h),.5)+vec3(.12,.02,.10)*step(q.y,h)+vec3(1.)*step(abs(q.x-7.),1.)*step(abs(q.y-15.-floor(2.*sin(t*1.3))),.5)+vec3(.5,.8,1.)*step(.985,h21(vec2(x*.5,q.y)))*step(h+1.,q.y); } }
  s.emi=c*vM.w*.95; }`;
// Bits of whatever has just been hit, thrown about: which bit is in the flex value, how old it is in iMisc.w
const BITS = 18, POP = TURN + `void anim(inout vec3 p,inout vec3 n,float ph){ ${DYE} float k=floor(aMat.w*255.+.5), a=iMisc.w, u=fract(sin(k*12.9898+ph*7.1)*4375.85), v=fract(sin(k*39.346+ph*3.7)*2417.31), w=6.2831853*(k/${BITS}.+u*.12); if(a<=0.||a>=1.||(a>.62&&fract(a*14.)>.5)) p=vec3(0.); else { p*=.55+.6*v; p.zy+=vec2(cos(w),sin(w))*(3.+5.*v)*(1.-(1.-a)*(1.-a)); p.y-=5.*a*a; turned(p); } }`;
const pop = () => { const m = new Mesher(); for (let k = 0; k < BITS; k++) { m.mt = [1, 0, .31, k / 255]; m.tint([1, 1, 1]).poly([[0, -.5, -.5], [0, -.5, .5], [0, .5, .5], [0, .5, -.5]]); } return m.build(); };
const block = (x, y, z, g = .29) => { const m = new Mesher(); m.mt = [1, 0, g, 0]; m.tint([1, 1, 1]).poly([[-x / 2, -y / 2, -z / 2], [-x / 2, -y / 2, z / 2], [-x / 2, y / 2, z / 2], [-x / 2, y / 2, -z / 2]]); m.poly([[x / 2, -y / 2, z / 2], [x / 2, -y / 2, -z / 2], [x / 2, y / 2, -z / 2], [x / 2, y / 2, z / 2]]); m.tint([.62, .62, .62]).poly([[-x / 2, y / 2, -z / 2], [-x / 2, y / 2, z / 2], [x / 2, y / 2, z / 2], [x / 2, y / 2, -z / 2]]); m.tint([.2, .2, .2]).poly([[x / 2, -y / 2, -z / 2], [x / 2, -y / 2, z / 2], [-x / 2, -y / 2, z / 2], [-x / 2, -y / 2, -z / 2]]); m.tint([.34, .34, .34]); for (const s of [-1, 1]) m.poly([[-s * x / 2, -y / 2, s * z / 2], [s * x / 2, -y / 2, s * z / 2], [s * x / 2, y / 2, s * z / 2], [-s * x / 2, y / 2, s * z / 2]]); return m.build(); };
export const BRICK = { w: 4.7, h: 2.2, d: 2.2, gap: .35 };

export function *models() {
  for (const n in SHAPES) yield { ['wall_' + n]: { geo: piece(SHAPES[n], true), far: piece(SHAPES[n], false), ...WING, lodAt: 150, latLod: 60 } };
  yield { dot: { geo: figure([['ww', 'ww']], { px: .36, glow: .30 }), ...FIGURE, range: 420 } };
  yield { pellet: { geo: figure([['ww', 'ww'], ['..wwww..', '.wwwwww.', 'wwwwwwww', 'wwwwwwww', 'wwwwwwww', 'wwwwwwww', '.wwwwww.', '..wwww..']], { px: .40, glow: .32 }), ...flat, kind: 'pellet', anim: TURN + `void anim(inout vec3 p,inout vec3 n,float ph){ ${DYE} ${PICK} if(iMisc.w>1.5&&fract(uTime*2.)>.62) p=vec3(0.); turned(p); }` } };
  yield { ghost: { geo: figure(GHOST, { px: GHOST_PX, own: 'nyBswr' }), ...FIGURE } }; yield { eyes: { geo: figure([...LOOK, GONE], { px: GHOST_PX, own: '*', x: -.42, y: 5 * GHOST_PX }), ...FIGURE } }; yield { part: { geo: figure(PART, { px: PART_PX, own: '*' }), ...FIGURE } }; yield { mush: { geo: figure(MUSH, { px: .40, own: '*' }), ...FIGURE, range: 420 } };
  yield { rank: { geo: figure(RANKS, { px: RANK.px, own: '*' }), ...FIGURE } }; yield { dish: { geo: figure([DISH, DISH2], { px: .7, own: '*' }), ...FIGURE } }; yield { bunker: { geo: figure([BUNKER], { px: .7, own: '*' }), ...FIGURE } }; yield { bomb: { geo: figure(BOMB, { px: .5, own: '*' }), ...FIGURE } }; yield { number: { geo: figure(NUMBERS.map(n => textArt(n, 'w')), { px: .56 }), ...FIGURE } }; yield { spider: { geo: figure(SPIDER, { px: .44, own: '*' }), ...FIGURE } }; yield { prize: { geo: figure(PRIZES, { px: .34, own: '*' }), ...FIGURE } };
  yield { bolt: { geo: block(4.4, .62, .62, .42), ...WING } }; yield { brick: { geo: block(BRICK.d, BRICK.h, BRICK.w, .30), ...WING } }; yield { ball: { geo: block(3, 3, 3, .40), ...WING } }; yield { pop: { geo: pop(), ...flat, kind: 'pop', anim: POP } };
  yield { hillA: { geo: figure([hill(30, 11, 1, 'k', 'w', 'd')], { px: 1.9, own: 'k' }), ...FIGURE } }; yield { hillB: { geo: figure([hill(22, 15, 4, 'k', 'w', 'd')], { px: 1.9, own: 'k' }), ...FIGURE } }; yield { cloud: { geo: figure(CLOUD, { px: 1.5, glow: .24 }), ...FIGURE } }; yield { moon: { geo: figure([MOON], { px: 30, own: '*', glow: .24 }), ...FIGURE, kind: 'moon', noHaze: true } }; yield { star: { geo: figure([['w']], { px: 15, glow: .28 }), ...FIGURE, kind: 'moon', noHaze: true } };
  yield { well: { geo: well(), ...flat, kind: 'well', anim: FALLING } }; yield { plate: { geo: plate(), kind: 'solid', grain: .05, rim: .3, shadow: false } }; yield { arch: { geo: arch(), kind: 'solid', grain: .05, rim: .3, shadow: false } }; yield { cabinet: { geo: cabinet(), kind: 'cabinet', user: PLAYING, grain: .04, rim: .2, shadow: false } }; yield { stick: { geo: stick(), kind: 'stick', anim: LEAN, grain: .05, rim: .4, shadow: false } }; yield { button: { geo: button(), kind: 'button', anim: PRESS, grain: .05, rim: .4, shadow: false } };
}

// ---- What stands where
export function *scatter(A) {
  const { rng, planet: P, s0, s1 } = A, S = P.site, k = P.ride, here = s => s >= s0 && s < s1, den = P.q.density;
  // the maze and its dots
  const Z = maze(S), row = j => CELL / 2 + CELL * j, spot = [[.05, .10, 1], [1, .06, .50]];
  for (let i = Math.max(0, Math.ceil((s0 - S.m0) / CELL)); i <= Z.n && S.m0 + i * CELL < s1; i++) { const s = S.m0 + i * CELL, hue = i * 2 < Z.n ? [.055, .13, 1] : [1, .05, .46];
    for (let j = 0; j <= Z.J; j++) { const q = Z.mask(i, j); for (const g of [-1, 1]) { const mk = g > 0 ? q : (q & 5) | (q & 2) << 2 | (q & 8) >> 2, [n, r] = PIECE[mk]; A.put('wall_' + n, s, g * row(j), { yaw: -r * PI / 2, tint: hue, y: 0, phase: 0 }); } }
    if (i < Z.n) for (let j = 0; j < Z.J; j++) { const t = CELL * (j + 1); for (const g of [-1, 1]) { const put = (a, b) => A.put('dot', a, g * b, { y: .85, yaw: 0, tint: [1, .72, .45], phase: 0 }); put(s + 6, t); if (i > 0 && !Z.north(i, j)) put(s, t); if (j > 0 && !Z.east(i, j)) put(s + 6, t - 6); } } if (i % 4 === 3) yield; }
  yield;
  // the control panel in front of the slot
  if (here(S.coin)) { A.onLine('plate', S.coin, 0, -1.1, { phase: 0 }); for (const g of [-1, 1]) A.put('stick', S.coin, g * 36, { y: 0, phase: g + 1 }); [['#ff2a1c', 62, -8], ['#ffe23a', 74, 6], ['#23e6ff', 86, -8]].forEach(([c, t, d], i) => { for (const g of [-1, 1]) A.put('button', S.coin + d, g * t, { y: 0, tint: hexLin(c), scale: 1.25, phase: i * .29 + (g > 0 ? .13 : 0) }); }); }
  // the garden: something to creep round between the rows, and more of it farther out
  const G = S.garden; if (G) { const top = G[1] - 6; for (let i = 0; i < 17; i++) { const s = top - 4.5 - 9 * i; if (s < G[0] + 4 || !here(s)) continue; for (const g of [-1, 1]) { for (let t = 9; t < 30; t += 5.2) if (rng.chance(.27)) A.put('mush', s + rng.range(-.6, .6), g * t, { y: .1, phase: 0, trans: rng.chance(.75) ? 1 + (i + (g > 0 ? 1 : 0)) % 2 : rng.int(3, 4) }); for (let t = 36; t < 104; t += 7) if (rng.chance(.19 * (.4 + .6 * den))) A.put('mush', s + rng.range(-4, 4), g * (t + rng.range(-2, 2)), { y: .1, phase: 0, trans: rng.int(1, 3) }); } } }
  for (const [d, t] of [[-112, 26], [-112, 50], [-46, 24], [-46, 47], [22, 27], [22, 51]]) if (here(S.form + d)) for (const g of [-1, 1]) A.put('bunker', S.form + d, g * t, { y: 0, phase: 0 });
  // the machines all this comes out of, and beyond them flat hills and clouds, like wings on a stage
  for (const [s, t, i, c] of S.halls) if (here(s)) A.put('cabinet', s, t, { y: -.6, yaw: (t > 0 ? -1 : 1) * .42, trans: c, phase: (i + .5) / 4 });
  for (const [s, t, i] of S.wells) if (here(s)) A.put('well', s, t, { y: 0, phase: i });
  const tone = s => s < (S.m0 + S.m1) / 2 ? [.10, .24, 1] : s < S.m1 ? [1, .08, .50] : s < S.form - 170 ? [.05, .80, .20] : s < S.form + 20 ? [.05, .70, .85] : s < S.wall ? [1, .45, .06] : [.45, .55, .95];
  for (let s = Math.ceil(s0 / 58) * 58; s < s1; s += 58) if (s < S.wall - 20) for (const g of [-1, 1]) { const h = heading(s, g + 9); A.put(h & 1 ? 'hillA' : 'hillB', s + 20 * (h >> 1), g * (150 + 46 * ((h * 5 + (s / 58)) % 3)), { y: -.5, tint: tone(s), phase: 0, scale: 1 + .35 * (h >> 1) }); if (h < 2) A.put('cloud', s + 30, g * (74 + 62 * (((s / 58 | 0) + h) % 3)), { y: 50 + 26 * h, phase: 0, scale: 1 + .45 * h, tint: [.50, .60, 1] }); }
  if (here(S.end)) A.onLine('arch', S.end, 0, -1.1, { phase: 0 });
}
