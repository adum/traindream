import { Ride } from './ride.js';
import { WORLDS } from './worlds/index.js';
import { UI } from './ui.js';
import { Sound } from './sound.js';
import { opening } from './meet/plan.js';

const qs = new URLSearchParams(location.search), preview = qs.get('preview') === '1', shot = qs.has('shot');
const canvas = document.querySelector('canvas'), cover = document.querySelector('.loading-screen'), bar = cover.querySelector('i'), root = document.documentElement;
if (preview) root.classList.add('preview');

// ---------------------------------------------------------------- how much to draw
const HIGH = { shadow: 2048, extA: 46, extB: 230, msaa: 4, bloomLevels: 7, farX: 360, farY: 170, gridS: 40, gridT: 96, density: 1, grass: 1, ahead: 760, behind: 100, mirror: true, slice: 2, pixels: 4.6e6, most: 8.4e6 };
const MID = { ...HIGH, lod: .8, alt: true, farX: 300, farY: 144, density: .75, grass: .6, ahead: 660, pixels: 2.4e6, most: 3.8e6 };
const LOW = { ...HIGH, lod: .5, alt: true, shadow: 1024, msaa: 2, bloomLevels: 6, farX: 240, farY: 120, gridS: 32, gridT: 76, density: .5, grass: .3, ahead: 540, mirror: false, motes: .6, puffs: 280, smoke: .6, slice: 1, pixels: 1.1e6, most: 2e6 };
const SMALL = { ...LOW, lod: .28, msaa: 4, density: .46, grass: .3, ahead: 500, farX: 200, farY: 100, pixels: .5e6, most: .5e6 };
function tier() {
  if (preview) return SMALL; const want = qs.get('quality'); if (want) return { high: HIGH, mid: MID, low: LOW }[want] || HIGH;
  let name = ''; try { const gl = document.createElement('canvas').getContext('webgl2'), e = gl.getExtension('WEBGL_debug_renderer_info'); name = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* fall through */ }
  if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return { ...LOW, pixels: .35e6, most: .35e6, msaa: 0, grass: .1 };
  if (/mali|adreno|powervr|videocore/i.test(name) || (navigator.hardwareConcurrency || 8) <= 4) return LOW;
  if (/intel|uhd|iris|radeon\(tm\) graphics|vega \d+ graphics|apple/i.test(name) || matchMedia('(pointer:coarse)').matches) return MID;
  return HIGH;
}
const quality = { ...tier(), keep: shot };

// ---------------------------------------------------------------- the ride
const fail = why => { root.classList.remove('preview'); cover.querySelector('p').textContent = why; cover.querySelector('.rail').remove(); };
const named = WORLDS.findIndex(w => w.id === qs.get('world')), first = named < 0 ? Math.abs(Math.trunc(+qs.get('world') || 0)) % WORLDS.length : named; let ride;
try {
  ride = new Ride(canvas, { worlds: WORLDS, seed: +(qs.get('seed') || 7), first, quality, speed: 42, asked: (qs.get('meet') || '').split(','), turn: shot || qs.has('debug') || qs.has('seed') ? 0 : opening(), budget: preview ? 2.2 : 3, startS: preview ? 660 : 330, crossing: preview ? 5400 : 6200, rideLen: k => shot ? +qs.get('shot') || 1900 : preview ? (k ? 800 : 970) : k ? 1380 : 1010 });
} catch (e) { fail('This ride needs WebGL 2, which this browser has switched off or does not have.'); throw e; }
if (shot || qs.has('debug')) window.ride = ride;
ride.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- resolution follows what the graphics card can manage
const view = { w: 0, h: 0, area: quality.pixels, pr: 1 };
function size(force) {
  const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight), pr = Math.min(shot ? 2 : devicePixelRatio || 1, preview ? 1.5 : 2, Math.sqrt(view.area / (w * h)));
  if (!force && w === view.w && h === view.h && Math.abs(pr - view.pr) < .01) return; Object.assign(view, { w, h, pr }); ride.eng.size(w, h, pr);
}
const fit = () => { const { w, h } = view; size(); if (ride.cam && (w !== view.w || h !== view.h)) ride.cam.need = 0; }; // and the lens refits at once
addEventListener('resize', fit); size(true);
// On a busy page a frame can be without a size when its script starts, and it is not told when it gets one. So the picture itself is watched as well
if ('ResizeObserver' in window) new ResizeObserver(fit).observe(canvas);
const gov = { slow: 0, easy: 0, wait: 4, cuts: 0, frames: 0, sum: 0 };
function govern(dt) {
  if (shot || dt > .2) return; gov.wait -= dt; gov.frames++; gov.sum += dt; if (gov.frames < 45) return; const ms = gov.sum / gov.frames * 1000, gpu = ride.eng.gpuMs; gov.frames = gov.sum = 0; if (gov.wait > 0) return;
  const heavy = gpu > 13.6 || (ms > 18.6 && (gpu === 0 || gpu > 9)), light = gpu > 0 && gpu < 6.2 && ms < 17.4; gov.slow = heavy ? gov.slow + 1 : 0; gov.easy = light ? gov.easy + 1 : 0;
  if (gov.slow > 1) { gov.slow = 0; gov.wait = 2; gov.cuts++; const q = ride.q; if (view.area > .55e6 && (gov.cuts < 4 || !q.mirror)) { view.area = Math.min(view.area, view.w * view.h * view.pr ** 2) * .74; size(true); } else if (q.mirror) q.mirror = false; else if (q.msaa) { q.msaa = 0; size(true); } else if (q.grass > .15) { q.grass *= .5; q.density *= .75; q.ahead = 520; } }
  else if (gov.easy > 5 && gov.cuts < 3 && view.area < quality.most && view.pr < Math.min(devicePixelRatio || 1, 2) - .01) { gov.easy = 0; gov.wait = 5; view.area = Math.min(quality.most, view.area * 1.35); size(true); }
}

// ---------------------------------------------------------------- start, stop, and stay asleep when nobody is looking
let raf = 0, last = 0, live = false, seen = true, ui, sound; const load = ride.load(); let steps = 0;
function frame(t) {
  raf = requestAnimationFrame(frame); if (window.ridePaused) { last = t; return; } if (preview && t - last < 10.5) return; const gap = last ? (t - last) / 1000 : 1 / 60, dt = Math.min(.05, gap); last = t;
  ride.update(dt); ride.render(); sound?.update(dt); ui?.update(dt); if (ride.trip) { gov.wait = Math.max(gov.wait, 1.5); gov.frames = gov.sum = 0; } else govern(gap);
}
function wake() { const go = live && !document.hidden && seen; if (go && !raf) { last = 0; raf = requestAnimationFrame(frame); sound?.sleep(false); } else if (!go && raf) { cancelAnimationFrame(raf); raf = 0; sound?.sleep(true); } }
document.addEventListener('visibilitychange', wake); addEventListener('pageshow', wake);
if (preview && 'IntersectionObserver' in window) new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; wake(); }).observe(canvas);
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); live = false; wake(); }); canvas.addEventListener('webglcontextrestored', () => location.reload());
function boot() {
  const t = performance.now(); try { while (performance.now() - t < 24) if (load.next().done) { open(); return; } } catch (e) { fail('Something on the line has failed. Reload to try again.'); throw e; }
  steps++; bar.style.transform = `scaleX(${(1 - Math.exp(-steps / 22)) * .92 + .02})`; setTimeout(boot, 0);
}
async function open() {
  await Promise.race([ride.warmed, new Promise(k => setTimeout(k, 6000))]); ride.snap = true; ride.update(0); ride.render(); bar.style.transform = 'scaleX(1)'; live = true;
  if (!preview) { sound = new Sound(ride); ui = new UI(ride, sound); if (window.ride) Object.assign(window, { sound, ui, view }); } window.rideReady = true; cover.classList.add('ready'); wake();
}
boot();
