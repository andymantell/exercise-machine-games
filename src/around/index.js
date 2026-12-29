// "I just want to fly around!" (Andy, 2026-12-29): the rowing gets out of the way and there is only flying, with a menu of scenes on the left (scenes.js)
// and controls on the screen, so that it works on a phone as well as with a keyboard and mouse.
import { FASTEST, SLOWEST } from '../debug/fly.js';
import { SCENES } from './scenes.js';

export const START = [650, 260, -2050, 0.45, -0.3]; // x, y, z, yaw, pitch: where the flying begins
const REACH = 46; // px the stick goes from its middle

const HTML = `<style>
#around[hidden], #around [hidden] { display: none; }
body.around :is(#hud, #hud-course, #session, #race, #controls, .card:not(#loading)) { display: none; }
body.around #fly { white-space: nowrap; bottom: max(14px, env(safe-area-inset-bottom)); font-variant-numeric: tabular-nums; }
#a-menu { position: fixed; top: max(12px, env(safe-area-inset-top)); left: max(12px, env(safe-area-inset-left)); width: min(270px, calc(100vw - 24px)); max-height: calc(100vh - 24px); overflow-y: auto; touch-action: pan-y; background: rgba(12, 28, 42, .82); backdrop-filter: blur(6px); border-radius: 14px; padding: 12px; }
#a-menu h2 { margin: 0; font: 700 26px/1 'Barlow Condensed', sans-serif; } #a-menu h3 { margin: 14px 0 6px; font: 700 15px Barlow, sans-serif; }
#a-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
#around button { min-height: 44px; font-size: 15px; } #a-menu .scene { display: block; width: 100%; margin: 6px 0; padding: 9px 12px; text-align: left; } #a-menu .scene small { display: block; margin-top: 2px; font-weight: 400; font-size: 13px; opacity: .85; }
#a-menu .scene[aria-pressed="true"] { border-color: var(--orange); background: rgba(232, 80, 31, .3); }
#a-menu label { display: block; margin-top: 12px; font-size: 14px; font-weight: 600; } #around input[type=range] { width: 100%; height: 32px; margin: 0; accent-color: var(--orange); touch-action: none; }
#a-home { width: 100%; margin-top: 10px; } #a-keys { margin: 8px 0 0; font-size: 13px; opacity: .85; }
#a-open { position: fixed; top: max(12px, env(safe-area-inset-top)); left: max(12px, env(safe-area-inset-left)); }
#a-said { position: fixed; top: max(14px, env(safe-area-inset-top)); left: 50%; transform: translateX(-50%); text-align: center; pointer-events: none; text-shadow: 0 1px 8px rgba(0,0,0,.75), 0 0 2px rgba(0,0,0,.6); white-space: nowrap; }
#a-said b { display: block; font: 700 34px/1.1 'Barlow Condensed', sans-serif; font-variant-numeric: tabular-nums; } #a-said span { font-size: 15px; font-weight: 600; }
#a-player { position: fixed; bottom: calc(max(14px, env(safe-area-inset-bottom)) + 46px); left: 50%; transform: translateX(-50%); width: min(460px, calc(100vw - 340px)); display: flex; align-items: center; gap: 10px; background: rgba(12, 28, 42, .82); border-radius: 14px; padding: 8px 14px 8px 8px; } #a-play { min-width: 92px; }
#a-stick { position: fixed; left: max(20px, env(safe-area-inset-left)); bottom: calc(max(14px, env(safe-area-inset-bottom)) + 46px); width: 124px; height: 124px; border-radius: 50%; background: rgba(12, 28, 42, .5); border: 2px solid rgba(244, 247, 246, .35); touch-action: none; cursor: grab; }
#a-stick i { position: absolute; left: 50%; top: 50%; width: 54px; height: 54px; margin: -27px; border-radius: 50%; background: rgba(247, 244, 236, .85); pointer-events: none; }
#a-lift { position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: calc(max(14px, env(safe-area-inset-bottom)) + 46px); display: grid; gap: 10px; } #a-lift button { width: 76px; min-height: 57px; touch-action: none; }
@media (max-width: 760px) { #a-player { width: calc(100vw - 24px); bottom: calc(max(14px, env(safe-area-inset-bottom)) + 184px); } #a-said { top: calc(max(12px, env(safe-area-inset-top)) + 54px); } #a-said b { font-size: 27px; } body.around #btn-photo { top: 34%; } }
@media (max-height: 460px) { #a-said b { font-size: 24px; } #a-said span { font-size: 13px; } #a-stick { bottom: 14px; } #a-lift { bottom: 14px; } #a-player { bottom: 54px; } #around:has(#a-menu:not([hidden])) #a-stick { left: calc(max(12px, env(safe-area-inset-left)) + 286px); } #around:has(#a-menu:not([hidden])) #a-player { display: none; } body:has(#around:not([hidden]) #a-menu:not([hidden])) #fly { display: none; } }
@media (pointer: coarse) { #a-keys { display: none; } }
</style><div id="around" hidden>
<button id="a-open" class="small" aria-expanded="false">Menu</button>
<section id="a-menu" aria-label="Fly around"><div id="a-top"><h2>Fly around</h2><button id="a-shut" class="small">Hide</button></div>
<h3>Scenes</h3><div id="a-scenes"></div>
<label>Flying speed<input id="a-speed" type="range" min="0" max="1" step="0.01"></label>
<p id="a-keys">Drag to look round. WASD or the arrows fly, Space goes up and X down, Shift is faster and the wheel sets the speed.</p>
<button id="a-home" class="small">Back to the start screen</button></section>
<div id="a-said" hidden><b></b><span role="status"></span></div>
<div id="a-player" hidden><button id="a-play" class="small">Pause</button><input id="a-at" type="range" min="0" max="1" step="0.001" aria-label="How far through the scene"></div>
<div id="a-stick" role="img" aria-label="Drag to fly"><i></i></div>
<div id="a-lift"><button id="a-up">Up</button><button id="a-down">Down</button></div></div>`;

const span = Math.log(FASTEST / SLOWEST), toSlide = (v) => Math.log(v / SLOWEST) / span, toSpeed = (s) => SLOWEST * Math.exp(s * span);

export class Around {
  // fly: debug/fly.js. world: what the scenes work on. enter() and leave(): main.js puts the rowing away and brings it back.
  constructor({ fly, world, enter, leave }) {
    Object.assign(this, { fly, world, enter, leave, on: false, scene: null, run: null, u: 0, playing: false, shown: false });
    document.body.insertAdjacentHTML('beforeend', HTML);
    const ui = this.ui = Object.fromEntries(['menu', 'open', 'shut', 'scenes', 'speed', 'home', 'said', 'player', 'play', 'at', 'stick', 'up', 'down'].map((k) => [k, document.getElementById(`a-${k}`)])); ui.all = document.getElementById('around');
    for (const s of SCENES) {
      const b = Object.assign(document.createElement('button'), { className: 'scene', type: 'button', textContent: s.name }); b.dataset.scene = s.id; b.setAttribute('aria-pressed', false);
      b.append(Object.assign(document.createElement('small'), { textContent: s.about })); b.onclick = () => (this.scene === s ? this.close() : this.open(s)); ui.scenes.append(b);
    }
    ui.all.addEventListener('click', (e) => { if (e.detail) document.activeElement?.blur(); }); // or the next key would work the button and not the flying
    ui.shut.onclick = () => this.menu(false); ui.open.onclick = () => this.menu(true); ui.home.onclick = () => this.end();
    ui.speed.oninput = () => fly.pace(toSpeed(+ui.speed.value));
    ui.play.onclick = () => { if (this.u >= 1) this.u = 0; else if (this.playing) { this.playing = false; return; } this.playing = true; };
    ui.at.oninput = () => { this.u = +ui.at.value; this.playing = false; };
    for (const r of [ui.speed, ui.at]) r.addEventListener('pointerup', () => r.blur());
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

  menu(open) { this.ui.menu.hidden = !open; this.ui.open.hidden = open; }

  // place: as debug/fly.js where() gives it. scene: an id, begun at `at` (0 to 1) and held there.
  begin({ place = START, scene = null, at = null } = {}) {
    if (this.on) return; this.on = true; this.enter(); document.body.classList.add('around');
    this.fly.brief = true; this.fly.pace(40); this.fly.begin(place); this.ui.all.hidden = false; this.menu(true);
    const s = SCENES.find((q) => q.id === scene); if (s) { this.open(s); if (at !== null) { this.u = Math.min(1, Math.max(0, +at || 0)); this.playing = false; } }
  }
  end() {
    if (!this.on) return; this.close(); this.on = false; Object.assign(this.fly.pad, { x: 0, y: 0, z: 0 });
    this.fly.brief = false; this.fly.end(); this.ui.all.hidden = true; document.body.classList.remove('around'); this.leave();
  }

  open(s) {
    this.close(); this.scene = s; this.u = 0; this.playing = true; this.shown = false; this.run = s.open(this.world);
    this.mark(); if (innerWidth <= 760 || innerHeight <= 460) this.menu(false); // or it would cover what there is to see
  }
  close() {
    if (!this.run) return; const { run } = this; this.scene = this.run = null; this.mark();
    Promise.resolve(run.close()).catch((e) => console.error('leaving a scene:', e));
  }
  mark() {
    for (const b of this.ui.scenes.children) b.setAttribute('aria-pressed', b.dataset.scene === this.scene?.id);
    this.ui.said.hidden = this.ui.player.hidden = !this.run;
  }

  update(dt) {
    if (!this.on) return; const { ui, run } = this;
    if (document.activeElement !== ui.speed) ui.speed.value = toSlide(this.fly.speed);
    if (!run) return;
    const [big, small] = ui.said.children, put = (el, t) => { if (el.textContent !== t) el.textContent = t; };
    // It waits where it is until what comes next has been worked out. Played, it starts with the first two steps in hand.
    if (this.playing && this.shown) { const next = Math.min(1, this.u + dt / run.long); if (run.ready(next)) this.u = next; if (this.u >= 1) this.playing = false; }
    if (!this.shown && !run.ready(this.playing ? 0.01 : this.u)) { put(big, 'Getting ready…'); put(small, this.scene.name); } else {
      this.shown = true; const say = run.show(this.u); put(big, say.big); put(small, say.small);
    }
    if (document.activeElement !== ui.at || this.playing) ui.at.value = this.u; put(ui.play, this.u >= 1 ? 'Play again' : this.playing ? 'Pause' : 'Play');
  }

  // The switches that bring it back as it is.
  stand() { return this.on ? { around: 1, ...(this.scene ? { scene: this.scene.id, at: this.u.toFixed(4) } : {}) } : {}; }
}
