// "I just want to fly around!" (Andy, 2026-12-29): only flying, with a menu of scenes, histories, weather and boats on the left,
// and controls on the screen, so that it works on a phone as well as with a keyboard and mouse.
import { FASTEST, SLOWEST } from '../debug/fly.js';
import { credits } from '../app/credits.js';
import { Harbour } from './harbour.js';
import { Histories } from './history.js';
import { SCENES, tideWords } from './scenes.js';
import { HIGH, LOW, Weather, clock } from './weather.js';
import { dateOf, plantsOn } from '../scenery/season.js';
import { inShort } from '../sea/index.js';

export const START = [650, 260, -2050, 0.45, -0.3]; // x, y, z, yaw, pitch: where the flying begins
const REACH = 46; // px the stick goes from its middle

const HTML = `<style>
#around[hidden], #around [hidden] { display: none; }
body.around #fly { white-space: nowrap; bottom: max(14px, env(safe-area-inset-bottom)); font-variant-numeric: tabular-nums; }
#a-menu { position: fixed; top: max(12px, env(safe-area-inset-top)); left: max(12px, env(safe-area-inset-left)); width: min(270px, calc(100vw - 24px)); max-height: calc(100vh - 24px); overflow-y: auto; touch-action: pan-y; background: rgba(12, 28, 42, .82); backdrop-filter: blur(6px); border-radius: 14px; padding: 12px; }
#a-menu h2 { margin: 0; font: 700 26px/1 'Barlow Condensed', sans-serif; } #a-menu h3 { margin: 14px 0 6px; font: 700 15px Barlow, sans-serif; }
#a-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
#around button { min-height: 44px; font-size: 15px; } #a-menu .scene { display: block; width: 100%; margin: 6px 0; padding: 9px 12px; text-align: left; } #a-menu .scene small { display: block; margin-top: 2px; font-weight: 400; font-size: 13px; opacity: .85; }
#a-menu .scene[aria-pressed="true"] { border-color: var(--orange); background: rgba(232, 80, 31, .3); }
#a-menu label { display: block; margin-top: 12px; font-size: 14px; font-weight: 600; } #around input[type=range] { width: 100%; height: 32px; margin: 0; accent-color: var(--orange); touch-action: none; }
#a-menu label output { float: right; font-variant-numeric: tabular-nums; } #a-menu input[type=range] { touch-action: pan-y; } #a-menu .hint { margin: 2px 0 0; font-size: 13px; opacity: .85; }
#a-menu select { display: block; width: 100%; height: 44px; margin-top: 5px; padding: 0 10px; font: 600 15px Barlow, sans-serif; color: inherit; background: rgba(12, 28, 42, .9); border: 2px solid rgba(244, 247, 246, .35); border-radius: 12px; } #a-menu option { color: #f4f7f6; background: #0c1c2a; }
#a-menu details { margin-top: 14px; font-size: 14px; } #a-menu summary { min-height: 32px; font-weight: 600; cursor: pointer; } #a-menu .credits { font-size: 13px; } #a-menu .credits p { margin: 4px 0; } #a-menu .credits a { color: inherit; }
#a-home { width: 100%; margin-top: 10px; } #a-keys { margin: 8px 0 0; font-size: 13px; opacity: .85; }
#a-open { position: fixed; top: max(12px, env(safe-area-inset-top)); left: max(12px, env(safe-area-inset-left)); }
#a-said { position: fixed; top: max(14px, env(safe-area-inset-top)); left: 50%; transform: translateX(-50%); text-align: center; pointer-events: none; text-shadow: 0 1px 8px rgba(0,0,0,.75), 0 0 2px rgba(0,0,0,.6); white-space: nowrap; }
#a-said b { display: block; font: 700 34px/1.1 'Barlow Condensed', sans-serif; font-variant-numeric: tabular-nums; } #a-said span { font-size: 15px; font-weight: 600; }
#a-player { position: fixed; bottom: calc(max(14px, env(safe-area-inset-bottom)) + 46px); left: 50%; transform: translateX(-50%); width: min(460px, calc(100vw - 340px)); display: flex; align-items: center; gap: 10px; background: rgba(12, 28, 42, .82); border-radius: 14px; padding: 8px 14px 8px 8px; } #a-play { min-width: 92px; }
#a-stick { position: fixed; left: max(20px, env(safe-area-inset-left)); bottom: calc(max(14px, env(safe-area-inset-bottom)) + 46px); width: 124px; height: 124px; border-radius: 50%; background: rgba(12, 28, 42, .5); border: 2px solid rgba(244, 247, 246, .35); touch-action: none; cursor: grab; }
#a-stick i { position: absolute; left: 50%; top: 50%; width: 54px; height: 54px; margin: -27px; border-radius: 50%; background: rgba(247, 244, 236, .85); pointer-events: none; }
#a-lift { position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: calc(max(14px, env(safe-area-inset-bottom)) + 46px); display: grid; gap: 10px; } #a-lift button { width: 76px; min-height: 57px; touch-action: none; }
#around:has(#a-menu:not([hidden])) #a-stick { left: calc(max(12px, env(safe-area-inset-left)) + 286px); } /* the menu can reach the bottom of the screen */
#around:has(#a-menu:not([hidden])) #a-player { left: calc(50% + 150px); width: min(460px, calc(100vw - 580px)); }
@media (max-width: 760px) { #around:has(#a-menu:not([hidden])) #a-stick { display: none; } #around:has(#a-menu:not([hidden])) #a-player { display: none; } #a-player { width: calc(100vw - 24px); bottom: calc(max(14px, env(safe-area-inset-bottom)) + 184px); } #a-said { top: calc(max(12px, env(safe-area-inset-top)) + 54px); } #a-said b { font-size: 27px; } body.around #btn-photo { top: 34%; } }
@media (max-height: 460px) { #a-said b { font-size: 24px; } #a-said span { font-size: 13px; } #a-stick { bottom: 14px; } #a-lift { bottom: 14px; } #a-player { bottom: 54px; } #around:has(#a-menu:not([hidden])) #a-player { display: none; } body:has(#around:not([hidden]) #a-menu:not([hidden])) #fly { display: none; } }
@media (pointer: coarse) { #a-keys { display: none; } }
</style><div id="around" hidden>
<button id="a-open" class="small" aria-expanded="false">Menu</button>
<section id="a-menu" aria-label="Fly around"><div id="a-top"><h2>Fly around</h2><button id="a-shut" class="small">Hide</button></div>
<h3>Scenes</h3><div id="a-scenes"></div>
<h3>Histories</h3><div id="a-histories"></div>
<label>Weather<select id="a-weather"></select></label><p class="hint" id="a-air" role="status"></p>
<label>Tide<output id="a-level"></output><input id="a-tide" type="range" min="${LOW}" max="${HIGH}" step="0.01"></label>
<label>Time of day<output id="a-clock"></output><input id="a-time" type="range" step="5"></label><p class="hint" id="a-sun"></p>
<label>Time of year<output id="a-date"></output><input id="a-day" type="range" min="1" max="365" step="1"></label><p class="hint" id="a-plants"></p>
<label>Flying speed<input id="a-speed" type="range" min="0" max="1" step="0.01"></label>
<details id="a-harbour"></details>
<p id="a-keys">Drag to look round. WASD or the arrows fly, Space goes up and X down, Shift is faster and the wheel sets the speed.</p>
<button id="a-home" class="small">Row a gig</button>
<details class="credits"></details></section>
<div id="a-said" hidden><b></b><span role="status"></span></div>
<div id="a-player" hidden><button id="a-play" class="small">Pause</button><input id="a-at" type="range" min="0" max="1" step="0.001" aria-label="How far through the scene"></div>
<div id="a-stick" role="img" aria-label="Drag to fly"><i></i></div>
<div id="a-lift"><button id="a-up">Up</button><button id="a-down">Down</button></div></div>`;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const span = Math.log(FASTEST / SLOWEST), toSlide = (v) => Math.log(v / SLOWEST) / span, toSpeed = (s) => SLOWEST * Math.exp(s * span);

export class Around {
  // fly: debug/fly.js. world: what the scenes work on. weathers: () => [{ id, name }], what the menu offers.
  // harbour: what harbour.js needs. home(): to the rowing.
  constructor({ fly, world, weathers, harbour, home }) {
    Object.assign(this, { fly, world, weathers, air: new Weather(world), on: false, scene: null, run: null, u: 0, playing: false, shown: false });
    document.body.insertAdjacentHTML('beforeend', HTML);
    const ui = this.ui = Object.fromEntries(['menu', 'open', 'shut', 'scenes', 'speed', 'home', 'weather', 'air', 'tide', 'level', 'time', 'clock', 'sun', 'day', 'date', 'plants', 'said', 'player', 'play', 'at', 'stick', 'up', 'down'].map((k) => [k, document.getElementById(`a-${k}`)])); ui.all = document.getElementById('around');
    for (const s of SCENES) {
      const b = Object.assign(document.createElement('button'), { className: 'scene', type: 'button', textContent: s.name }); b.dataset.scene = s.id; b.setAttribute('aria-pressed', false);
      b.append(Object.assign(document.createElement('small'), { textContent: s.about })); b.onclick = () => (this.scene === s ? this.close() : this.open(s)); ui.scenes.append(b);
    }
    ui.all.addEventListener('click', (e) => { if (e.detail && !e.target.matches('select, option')) document.activeElement?.blur(); }); // or the next key would work the button and not the flying
    this.histories = new Histories({ root: ui.all, menu: document.getElementById('a-histories'), camera: fly.camera, heightAt: world.heightAt, go: (place) => fly.begin(place), opened: () => { if (innerWidth <= 900 || innerHeight <= 460) this.menu(false); } });
    ui.shut.onclick = () => this.menu(false); ui.open.onclick = () => this.menu(true); ui.home.onclick = home;
    this.harbour = new Harbour(document.getElementById('a-harbour'), harbour); credits(ui.menu.querySelector('.credits'));
    ui.speed.oninput = () => fly.pace(toSpeed(+ui.speed.value));
    // A scene carries on in the new weather from where it was. Taking hold of the tide ends one, as it is the scene that moves the tide.
    ui.weather.onchange = async () => {
      const { scene, u, playing, air } = this; ui.weather.blur(); if (scene) this.close(false);
      await air.setWeather(ui.weather.value); if (scene && this.on && !this.scene) { this.open(scene); this.u = u; this.playing = playing; }
    };
    ui.tide.oninput = () => { if (this.scene && !this.scene.dry) this.close(false); this.air.setTide(+ui.tide.value); };
    ui.time.oninput = () => this.air.setTime(+ui.time.value);
    ui.day.oninput = () => this.air.setDay(+ui.day.value);
    ui.play.onclick = () => { if (this.u >= 1) this.u = 0; else if (this.playing) { this.playing = false; return; } this.playing = true; };
    ui.at.oninput = () => { this.u = +ui.at.value; this.playing = false; };
    for (const r of [ui.speed, ui.at, ui.tide, ui.time]) r.addEventListener('pointerup', () => r.blur());
    // The stick: ahead and back, and to either side. One finger holds it while another looks round.
    const knob = ui.stick.firstElementChild, set = (x, y) => { fly.pad.x = x; fly.pad.z = y; knob.style.transform = `translate(${x * REACH}px, ${y * REACH}px)`; }; let held = null;
    const move = (e) => { if (e.pointerId !== held) return; const b = ui.stick.getBoundingClientRect(), x = (e.clientX - b.left - b.width / 2) / REACH, y = (e.clientY - b.top - b.height / 2) / REACH, l = Math.max(1, Math.hypot(x, y)); set(x / l, y / l); };
    ui.stick.addEventListener('pointerdown', (e) => { if (held !== null) return; held = e.pointerId; ui.stick.setPointerCapture(held); move(e); });
    ui.stick.addEventListener('pointermove', move);
    for (const t of ['pointerup', 'pointercancel']) ui.stick.addEventListener(t, (e) => { if (e.pointerId === held) { held = null; set(0, 0); } });
    for (const [b, y] of [[ui.up, 1], [ui.down, -1]]) {
      b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); fly.pad.y = y; });
      for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { fly.pad.y = 0; });
      b.addEventListener('contextmenu', (e) => e.preventDefault());
    }
  }

  menu(open) { if (open && innerWidth <= 900) this.histories.close(); this.ui.menu.hidden = !open; this.ui.open.hidden = open; }

  // place: as debug/fly.js where() gives it. scene: an id, begun at `at` (0 to 1) and held there.
  // story: the id of a history, opened; the eye goes to it unless there is a place.
  // height (m from mean sea level) and time ('HH:MM'): the tide and the hour to begin with, or as they are.
  // kept: the day of the year was chosen, and stays when the weather changes.
  // sky: { id, conditions }, the weather there is.
  begin({ sky, place = null, scene = null, at = null, height = null, time = null, pace = null, panel = true, story = null, kept = false }) {
    if (this.on) return; this.on = true; const { ui, air } = this, list = this.weathers(); document.body.classList.add('around');
    this.fly.brief = true; this.fly.pace(pace || 40); this.fly.begin(place ?? START); this.ui.all.hidden = false; this.menu(panel);
    if (!list.some((w) => w.id === sky.id)) list.unshift({ id: sky.id ?? '', name: sky.conditions.name });
    ui.weather.replaceChildren(...list.map((w) => new Option(w.name, w.id))); ui.weather.value = sky.id ?? ''; air.begin({ ...sky, height, time, date: kept ? sky.conditions.date : null });
    const s = SCENES.find((q) => q.id === scene); if (s) { this.open(s); if (at !== null) { this.u = Math.min(1, Math.max(0, +at || 0)); this.playing = false; } }
    if (story) this.histories.open(story, !place); if (!panel) this.menu(false);
  }

  open(s) {
    this.close(false); this.scene = s; this.u = 0; this.playing = true; this.shown = false;
    this.mark(); if (innerWidth <= 760 || innerHeight <= 460) this.menu(false); // or it would cover what there is to see
  }
  // back: whether the sea goes back to the menu's tide; not where something else is about to change it.
  close(back = true) {
    if (!this.scene) return; const { run, scene } = this; this.scene = this.run = null; this.mark(); run?.close(); if (run && back && !scene.dry) this.air.settle();
  }
  mark() {
    for (const b of this.ui.scenes.children) b.setAttribute('aria-pressed', b.dataset.scene === this.scene?.id);
    this.ui.said.hidden = this.ui.player.hidden = !this.scene;
  }

  update(dt) {
    if (!this.on) return; const { ui, air } = this, tell = (el, t) => { if (el.textContent !== t) el.textContent = t; };
    if (this.scene && !this.run && (this.scene.dry || !air.busy)) { if (!this.scene.dry) air.run = null; this.run = this.scene.open(this.world); } // it waits for weather that is still on its way
    const { run } = this; air.update(!!this.scene && !this.scene.dry);
    const level = this.scene && !this.scene.dry ? air.sea.conditions.tide.level : air.level, day = air.light;
    if (ui.time.max !== String(day.last) || ui.time.min !== String(day.first)) { ui.time.min = day.first; ui.time.max = day.last; }
    ui.time.value = air.minute; ui.tide.value = level; tell(ui.level, `${level < -0.005 ? '−' : level > 0.005 ? '+' : ''}${Math.abs(level).toFixed(1)} m`); tell(ui.clock, clock(air.minute));
    tell(ui.air, air.working ? 'Working out the sea…' : inShort(air.base)); tell(ui.sun, `Sunrise ${clock(day.rise)}, sunset ${clock(day.set)}.`);
    const n = air.yearDay, on = dateOf(n), [m, d] = on.split('-').map(Number), name = `${d} ${MONTHS[m - 1]}`; ui.day.value = n; tell(ui.date, name); tell(ui.plants, plantsOn(on)); ui.day.setAttribute('aria-valuetext', name);
    ui.tide.setAttribute('aria-valuetext', tideWords(level).big); ui.time.setAttribute('aria-valuetext', clock(air.minute));
    if (document.activeElement !== ui.speed) ui.speed.value = toSlide(this.fly.speed);
    if (!this.scene) return;
    const [big, small] = ui.said.children, put = tell; if (!run) { put(big, 'Getting ready…'); put(small, this.scene.name); return; }
    // It waits where it is until what comes next has been worked out. Played, it starts with the first two steps in hand.
    if (this.playing && this.shown) { const next = Math.min(1, this.u + dt / run.long); if (run.ready(next)) this.u = next; if (this.u >= 1) this.playing = false; }
    if (!this.shown && !run.ready(this.playing ? 0.01 : this.u)) { put(big, 'Getting ready…'); put(small, this.scene.name); } else {
      this.shown = true; const say = run.show(this.u); put(big, say.big); put(small, say.small);
    }
    if (document.activeElement !== ui.at || this.playing) ui.at.value = this.u; put(ui.play, this.u >= 1 ? 'Play again' : this.playing ? 'Pause' : 'Play');
  }

  // Every frame, once the eye has moved: the signs over places would trail behind it otherwise.
  moved() { if (this.on) this.histories.update(); }

  // The switches that bring it back as it is.
  stand() { if (!this.on) return {}; const { date, time } = this.air.want(), kept = this.air.date ? { kept: 1 } : {};
    return { around: 1, tide: 'day', date, time, ...kept, height: this.air.level.toFixed(2), ...this.harbour.stand(), ...(this.scene ? { scene: this.scene.id, at: this.u.toFixed(4) } : {}), ...(this.histories.place ? { story: this.histories.place.id } : {}), ...(this.ui.menu.hidden ? { panel: 0 } : {}) }; }
}
