/* The Lithograph Limited — overlay: plate titles, the caption strip and the sound switch.
   Nothing here runs in the gallery preview (?preview=1), which shows the picture alone. */
(function (LL) {
  'use strict';
  const ui = (LL.ui = LL.ui || {});
  const qs = new URLSearchParams(location.search);
  if (qs.has('preview') && qs.get('preview') !== '0') return;

  const $ = (id) => document.getElementById(id);
  const title = $('title'), sound = $('sound');
  if (!title || !sound) return;

  function roman(n) {
    const t = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let o = '';
    for (const [v, r] of t) while (n >= v) { o += r; n -= v; }
    return o;
  }

  // ---- plate titles. They are faded by hand, a little each frame: starting a CSS transition
  // over the canvas can cost a dropped frame or two, and the ride should not stumble for a caption.
  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let goal = 0, shown = 0, hideAt = 0;
  function fadeTitle(dt) {
    if (goal && performance.now() > hideAt) goal = 0;
    if (shown === goal) return;
    const k = calm ? 1 : dt / (goal ? 0.9 : 1.2);
    shown = goal ? Math.min(1, shown + k) : Math.max(0, shown - k);
    const e = shown * shown * (3 - 2 * shown);
    title.style.opacity = e.toFixed(3);
    title.style.transform = 'translate(-50%,' + ((1 - e) * 10).toFixed(2) + 'px)';
  }
  ui.onPlate = function (n, def) {
    const no = 'Plate ' + roman(n);
    $('titleNo').textContent = no;
    $('titleName').textContent = def.name;
    $('titleTime').textContent = def.time;
    $('capNo').textContent = no;
    $('capName').textContent = def.name;
    $('capTime').textContent = def.time;
    goal = 1; hideAt = performance.now() + 5200;
    if (LL.audio) LL.audio.plate(def.key);
  };

  // ---- caption read-outs, a few times a second
  let acc = 1;
  ui.onFrame = function (dt) {
    const J = LL.journey;
    if (LL.audio) LL.audio.frame(dt, J);
    fadeTitle(dt);
    acc += dt;
    if (acc < 0.33) return;
    acc = 0;
    $('capSpeed').textContent = Math.round(J.speed * 3.6) + ' km/h';
    $('capOdo').textContent = 'km ' + (J.odo / 1000).toFixed(1);
  };
  ui.onWhistle = function (k) { if (LL.audio) LL.audio.whistle(k); };
  ui.onRun = function (on) { if (LL.audio) LL.audio.setRunning(on); };

  // ---- sound switch: off until the viewer asks for it
  function show(on) {
    sound.setAttribute('aria-pressed', on ? 'true' : 'false');
    $('soundLabel').textContent = on ? 'Sound on' : 'Sound off';
  }
  let busy = false;
  function toggle() {
    if (!LL.audio || busy) return;
    busy = true;
    Promise.resolve(LL.audio.toggle()).then(show, () => show(false)).then(() => { busy = false; });
  }
  sound.addEventListener('click', toggle);
  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'm' || e.key === 'M') { e.preventDefault(); toggle(); }
  });
  show(false);
})(window.LL);
