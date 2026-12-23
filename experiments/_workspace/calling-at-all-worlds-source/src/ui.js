import { clamp } from './lib/math.js';
import { PORTRAITS } from './portraits.js';

const $ = q => document.querySelector(q);

// Line map, station signs, the biome picker and the buttons. All of it lives in .hud, which the gallery hides.
export class UI {
  constructor(ride, sound) {
    this.ride = ride; this.sound = sound; this.hud = $('.hud'); this.list = $('.map ol'); this.stop = $('.stop'); this.t = 0; this.until = 0; this.k = -1; this.shown = -1;
    this.snd = $('#snd'); this.toot = $('#toot'); this.skip = $('#skip'); this.mark = document.createElement('span'); this.mark.className = 'train';
    this.snd.addEventListener('click', () => this.flip()); this.toot.addEventListener('click', () => { ride.train.toot(); sound.whistle(false); }); this.skip.addEventListener('click', () => { ride.hurry = true; });
    this.pick = $('.pick'); this.knob = $('#pick'); this.call = $('.call'); this.here = -1; const ul = $('.worlds ul');
    this.rows = ride.o.worlds.map((w, i) => {
      const [tint, picture] = PORTRAITS[w.id] || ['#7d8f94', ''], li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<i><img alt="" draggable="false"></i><span><b></b><small></small></span>';
      b.querySelector('i').style.background = tint; b.querySelector('img').src = picture; b.querySelector('b').textContent = w.name; b.querySelector('small').textContent = w.biome; b.addEventListener('click', () => this.choose(i)); li.append(b); ul.append(li); return b;
    });
    this.knob.addEventListener('click', e => this.menu(!this.open, e.detail === 0)); // opened from the keyboard, the list takes the focus
    addEventListener('pointerdown', e => { if (!this.pick.contains(e.target)) this.menu(false); });
    this.pick.addEventListener('focusout', e => { if (e.relatedTarget && !this.pick.contains(e.relatedTarget)) this.menu(false); });
    this.pick.addEventListener('keydown', e => {
      if (!this.open) return; const n = this.rows.length, top = this.rows[0].offsetTop, cols = this.rows.filter(b => b.offsetTop === top).length, step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key], i = this.rows.indexOf(document.activeElement);
      const to = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : step === undefined ? -1 : i < 0 ? Math.max(0, this.here) : i + step; if (to >= 0 && to < n) this.rows[to].focus(); if (step !== undefined || to >= 0) e.preventDefault();
    });
    addEventListener('keydown', e => { if (e.key === 'Escape') this.menu(false); if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return; const k = e.key.toLowerCase(); if (k === 'm') this.flip(); else if (k === 'w' && sound.on) this.toot.click(); else if (k === 'n' && !this.skip.disabled) this.skip.click(); else if (k === 'b') this.menu(!this.open, true); });
    this.hud.classList.add('on');
  }
  flip() { const on = !this.sound.on; this.sound.set(on); this.snd.setAttribute('aria-pressed', String(on)); this.snd.querySelector('span span').textContent = on ? ' on' : ' off'; this.toot.hidden = !on; }
  menu(on, keys) {
    if (on === !!this.open) return; this.open = on; this.pick.classList.toggle('open', on); this.hud.classList.toggle('picking', on); this.knob.setAttribute('aria-expanded', String(on));
    if (on && keys) this.rows[Math.max(0, this.here)].focus({ preventScroll: true }); else if (!on && this.pick.contains(document.activeElement)) this.knob.focus({ preventScroll: true });
  }
  choose(i) { this.menu(false); if (i !== this.here) this.ride.goTo(i); }
  name(k) { return this.ride.route.worldAt(k); }
  update(dt) {
    const R = this.ride, g = R.leg, S = R.S; this.t += dt; if (!g) return;
    // on the way to a chosen world: its name on the dark, while the line is laid
    const T = R.trip, away = !!T && T.at !== 'open'; if (away) { const n = R.o.worlds[T.w].name, el = this.call.querySelector('.sign'); if (el.textContent !== n) el.textContent = n; this.call.querySelector('.rail i').style.transform = `scaleX(${T.done || .02})`; this.until = 0; this.stop.classList.remove('on'); }
    if (this.away !== away) { this.away = away; this.call.classList.toggle('on', away); }
    const at = away ? null : S < g.launch ? g.planet : S > g.approach ? g.next : null, here = at ? R.o.worlds.indexOf(at.world) : -1;
    if (this.here !== here) { this.here = here; this.rows.forEach((b, i) => { if (i === here) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); b.querySelector('small').textContent = i === here ? 'You are here' : R.o.worlds[i].biome; }); }
    const line = g.k + ':' + R.route.shift; if (this.k !== line) { this.k = line; this.list.replaceChildren(...[0, 1, 2].map(i => { const li = document.createElement('li'); li.textContent = this.name(g.k + i).name; return li; })); this.list.append(this.mark); }
    const f = S < g.launch ? .40 * clamp((S - g.s0) / (g.launch - g.s0)) : .40 + .60 * clamp((S - g.launch) / (g.land - g.launch)); this.mark.style.transform = `translateY(${(f * 33).toFixed(1)}px)`;
    // the sign goes up as the train settles onto each new world, or, where a world has words of its own to show there, at a place and for a time it names
    const down = S < g.launch, k = down ? g.k : g.k + 1, w = this.name(k), [from, secs] = w.greet || [30, 5.5]; if (this.shown !== k && !T && (down && k === 0 ? this.t > .8 : S - (down ? g.s0 : g.land) > from)) { this.shown = k; this.stop.querySelector('.sign').textContent = w.name; this.stop.querySelector('p').textContent = w.line; this.stop.classList.add('on'); this.until = this.t + secs; }
    if (this.until && this.t > this.until) { this.until = 0; this.stop.classList.remove('on'); }
    const off = S > g.launch - 480 || R.hurry; if (this.skip.disabled !== !!off) { this.skip.disabled = !!off; }
    const label = R.hurry ? 'Hurrying' : S > g.launch - 60 ? 'In flight' : S > g.launch - 480 ? 'Launching soon' : 'Skip to launch', el = this.skip.lastElementChild; if (el.textContent !== label) el.textContent = label;
  }
}
