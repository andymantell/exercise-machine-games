// The histories of places (src/history), to read while flying round (Andy, 2026-12-31): a list for the menu, a sign over each place and a page that tells of it.
// It belongs with the explorer mode and has nothing to do with the rowing. docs/histories.md.
import { Vector3 } from 'three';
import { CHAPTERS, PLACES, SOURCES } from '../history/index.js';
import { pageHtml } from './history-page.js';

const ALL = [...CHAPTERS, ...PLACES], under = (q) => (q.island && !q.name.startsWith(q.island) ? `${q.island}. ${q.about}` : q.about);
const FAR = 500; // m: from how far off a sign can be seen

const HTML = `<style>
#h-signs { position: fixed; inset: 0; pointer-events: none; overflow: hidden; }
#around #h-signs button { position: absolute; left: 0; top: 0; min-width: 0; min-height: 44px; padding: 0 13px; font: 600 15px Barlow, sans-serif; white-space: nowrap; color: var(--ink); background: rgba(247, 244, 236, .93); border: 0; border-radius: 10px; backdrop-filter: none; pointer-events: auto; will-change: transform; }
#h-signs button::after { content: ''; position: absolute; left: 50%; top: 100%; margin-left: -7px; border: 7px solid transparent; border-top-color: rgba(247, 244, 236, .93); border-bottom: 0; }
#h-page { position: fixed; z-index: 3; top: max(12px, env(safe-area-inset-top)); right: max(12px, env(safe-area-inset-right)); bottom: max(12px, env(safe-area-inset-bottom)); width: min(430px, calc(100vw - 24px)); display: flex; flex-direction: column; background: var(--foam); color: var(--ink); border-radius: 14px; overflow: hidden; }
#h-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 14px 14px 10px 18px; border-bottom: 1px solid #ddd9cc; }
#h-top h2 { margin: 0; font: 700 30px/1.05 'Barlow Condensed', sans-serif; color: var(--deep); } #h-top p { margin: 3px 0 0; font-size: 15px; }
#h-top button { flex: none; } #around #h-signs button[aria-current] { background: var(--orange); color: #fff; } #h-signs button[aria-current]::after { border-top-color: var(--orange); }
#h-top button, #h-text button { color: var(--ink); background: #fff; border: 2px solid #cfd0c8; backdrop-filter: none; }
#h-text { flex: 1; overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y; padding: 4px 18px 22px; font-size: 16px; line-height: 1.5; user-select: text; -webkit-user-select: text; }
#h-text h3 { margin: 20px 0 6px; font: 700 21px/1.15 'Barlow Condensed', sans-serif; color: var(--deep); } #h-text p { margin: 0; }
#h-text .part { margin: 0 0 14px; } #h-text blockquote { margin: 5px 0 0; padding-left: 12px; border-left: 3px solid #cfd0c8; font-style: italic; }
#h-text cite { display: block; margin-top: 3px; font-style: normal; font-size: 14px; line-height: 1.35; } #h-text a { color: #9a3410; }
#h-text .differ, #h-text .ours { padding: 11px 13px; background: #efece2; border-radius: 10px; } #h-text .differ b, #h-text .ours b { display: block; }
#h-text .differ ul { list-style: none; margin: 0; padding: 0; } #h-text .differ li { margin-top: 9px; }
#h-text .go { display: block; width: 100%; min-height: 48px; margin: 6px 0 0; padding: 8px 12px; text-align: left; }
#h-text .missing { margin: 0; padding-left: 20px; } #h-text ol { margin: 0; padding: 0; list-style: none; } #h-text ol li { margin: 0 0 11px; font-size: 14px; line-height: 1.4; } #h-text ol a { overflow-wrap: anywhere; }
#around:has(#h-page:not([hidden])) #a-lift { right: calc(max(12px, env(safe-area-inset-right)) + 446px); }
body:has(#around:not([hidden]) #h-page:not([hidden])) #btn-photo { right: 456px; top: max(12px, env(safe-area-inset-top)); transform: none; }
@media (max-width: 900px) {
  #h-page { top: auto; left: 0; right: 0; bottom: 0; width: auto; height: 58%; border-radius: 16px 16px 0 0; }
  #h-text { padding-bottom: calc(22px + env(safe-area-inset-bottom)); }
  #around:has(#h-page:not([hidden])) :is(#a-stick, #a-lift, #a-player, #a-said), body:has(#around:not([hidden]) #h-page:not([hidden])) :is(#fly, #btn-photo) { display: none; }
}
@media (max-width: 950px) and (max-height: 460px) { #h-page { top: 0; right: 0; bottom: 0; left: auto; width: 52%; height: auto; border-radius: 16px 0 0 16px; } #around:has(#h-page:not([hidden])) :is(#a-stick, #a-lift), body:has(#around:not([hidden]) #h-page:not([hidden])) :is(#fly, #btn-photo) { display: none; } }
</style><div id="h-signs"></div>
<section id="h-page" aria-labelledby="h-name" hidden><div id="h-top"><div><h2 id="h-name"></h2><p id="h-about"></p></div><button id="h-shut" class="small">Close</button></div><div id="h-text" tabindex="0"></div></section>`;

export class Histories {
  // root: the element the signs and the page go into. menu: where the list of places goes. camera: three's. heightAt(x, z): the land there.
  // go([x, y, z, yaw, pitch]): puts the eye there. opened(): called when a page opens, for whatever is in its way.
  constructor({ root, menu, camera, heightAt, go, opened }) {
    Object.assign(this, { camera, heightAt, go, opened, place: null, p: new Vector3() });
    root.insertAdjacentHTML('afterbegin', HTML);
    const ui = this.ui = Object.fromEntries(['signs', 'page', 'name', 'about', 'text', 'shut'].map((k) => [k, document.getElementById(`h-${k}`)]));
    const button = (into, place, className, small) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', className, textContent: place.name }); b.dataset.place = place.id;
      if (small) b.append(Object.assign(document.createElement('small'), { textContent: small })); into.append(b); return b;
    };
    // Two lists, each folded away until it is wanted: there are too many to stand open above the rest of the menu.
    this.lists = [['The story of the islands', CHAPTERS], ['Places', PLACES]].map(([title, list]) => {
      const box = menu.appendChild(document.createElement('details')); box.append(Object.assign(document.createElement('summary'), { textContent: `${title} (${list.length})` }));
      for (const q of list) button(box, q, 'scene', under(q)).onclick = () => (this.place === q ? this.close() : this.open(q.id));
      return box;
    });
    this.menu = menu; this.signs = PLACES.map((place) => { const b = button(ui.signs, place, ''); b.hidden = true; b.onclick = () => { if (place !== this.place) this.open(place.id, false); }; return { place, b, y: null, wide: 0 }; });
    ui.shut.onclick = () => this.close();
    ui.text.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) this.open(b.dataset.go); });
    window.addEventListener('keydown', (e) => { if (e.code === 'Escape' && this.place) this.close(); });
  }

  // fly: whether the eye goes there too: never for a chapter, and not when its sign was pressed, as it is in view already.
  open(id, fly = true) {
    const place = ALL.find((q) => q.id === id); if (!place) return; const { ui } = this;
    this.place = place; ui.name.textContent = place.name; ui.about.textContent = under(place);
    ui.text.innerHTML = pageHtml(place, SOURCES, ALL); ui.page.hidden = false; ui.text.scrollTop = 0; this.mark(); this.opened();
    this.lists[place.view ? 1 : 0].open = true;
    if (fly && place.view) { const [x, y, z, yaw, pitch] = place.view; const [right, down] = this.aside(); this.go([x, y, z, yaw - right, pitch - down]); }
  }
  close() { this.place = null; this.ui.page.hidden = true; this.mark(); }
  mark() { for (const b of this.menu.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.place === this.place?.id); for (const s of this.signs) s.b.toggleAttribute('aria-current', s.place === this.place); }
  // How far to turn from a place's view so that it stands clear of what is on the screen: [to the right, downwards], radians. The page is beside it, or on a phone held upright below it.
  aside() {
    const page = this.ui.page.getBoundingClientRect(), left = this.menu.getBoundingClientRect().right, f = innerHeight / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
    return page.left < 1 ? [0, Math.atan((innerHeight - page.top) * 0.36 / f)] : [Math.atan((innerWidth - page.left - left) / 2 / f), 0];
  }

  // Every frame.
  update() {
    const { camera, p } = this; camera.updateMatrixWorld();
    for (const s of this.signs) {
      const { at: [x, z], up } = s.place, d = Math.hypot(x - camera.position.x, z - camera.position.z); let show = d < FAR;
      if (show) { s.y ??= this.heightAt(x, z) + up; p.set(x, s.y, z).applyMatrix4(camera.matrixWorldInverse); show = p.z < -1; }
      if (show) { p.applyMatrix4(camera.projectionMatrix); show = Math.abs(p.x) < 1.1 && Math.abs(p.y) < 1.1; }
      if (s.b.hidden === show) s.b.hidden = !show;
      if (show) { s.wide ||= s.b.offsetWidth; s.b.style.transform = `translate(${((p.x + 1) / 2 * innerWidth - s.wide / 2).toFixed(1)}px, ${((1 - p.y) / 2 * innerHeight - 53).toFixed(1)}px)`; }
    }
  }
}
