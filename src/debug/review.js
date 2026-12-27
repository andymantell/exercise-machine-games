// Going back over the comments (R): each is a conversation with Claude, with the picture, and the eye is taken to where it
// was made. Only on claude.ai, where the page has somewhere to keep them. How they are kept: docs/debug-tools.md.
import { where } from './fly.js';
import { stamp } from './comment.js';

const HTML = `<style>
#r-panel { position: fixed; top: 0; bottom: 0; right: 0; width: min(400px, 100vw); display: flex; flex-direction: column; background: var(--foam); color: var(--ink); box-shadow: 0 0 40px rgba(0,0,0,.45); outline: 0; user-select: text; -webkit-user-select: text; }
#r-panel.left { right: auto; left: 0; }
#r-panel button { min-width: 0; min-height: 40px; padding: 0 12px; font-size: 15px; color: var(--ink); background: #fff; border: 2px solid #cfd0c8; border-radius: 10px; backdrop-filter: none; }
#r-panel button.main { color: #fff; background: #c3430f; border-color: #c3430f; }
#r-panel button:disabled { opacity: .5; cursor: default; }
#r-top { display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-bottom: 2px solid #ddd9cc; } #r-top h2 { flex: 1; margin: 0; font: 700 26px/1 'Barlow Condensed', sans-serif; }
#r-list, #r-said { flex: 1; min-height: 0; overflow-y: auto; padding: 10px 14px; touch-action: pan-y; }
#r-list h3 { margin: 14px 0 6px; font-size: 15px; } #r-list h3:first-child { margin-top: 0; } #r-list p { margin: 6px 0; }
#r-panel #r-list button { display: flex; gap: 10px; align-items: center; width: 100%; margin: 6px 0; padding: 6px; text-align: left; font-weight: 400; }
#r-list img { flex: none; width: 84px; height: 54px; object-fit: cover; border-radius: 6px; background: #ddd9cc; }
#r-list b { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-weight: 600; overflow-wrap: anywhere; } #r-panel small { display: block; font-size: 13px; color: #55636e; }
.r-one { margin: 0 0 12px; padding: 8px 12px; background: #fff; border: 2px solid #ddd9cc; border-radius: 10px; } .r-one.claude { background: #e3edf3; border-color: #b9cfdc; }
.r-one p { margin: 2px 0 0; white-space: pre-wrap; overflow-wrap: anywhere; } .r-one img { display: block; width: 100%; margin-top: 8px; border-radius: 6px; cursor: zoom-in; }
.r-one img.big { position: fixed; inset: 0; z-index: 2; width: 100%; height: 100%; margin: 0; object-fit: contain; background: rgba(8,20,32,.92); border-radius: 0; cursor: zoom-out; }
#r-foot { padding: 10px 14px 14px; border-top: 2px solid #ddd9cc; } #r-foot label { font-weight: 600; } #r-foot textarea { display: block; width: 100%; height: 72px; margin: 6px 0; padding: 8px; font: 16px Barlow, sans-serif; color: inherit; background: #fff; border: 2px solid #cfd0c8; border-radius: 8px; resize: vertical; }
#r-foot div { display: flex; flex-wrap: wrap; gap: 8px; } #r-note { margin: 0 0 6px; font-size: 14px; } #r-note:empty { display: none; }
#r-badge { position: fixed; top: 50px; right: 14px; min-height: 40px; font-size: 15px; background: rgba(12, 28, 42, .85); }
#r-frame { position: fixed; border: 3px solid #ff463c; box-shadow: 0 0 0 1px rgba(0,0,0,.6), inset 0 0 0 1px rgba(0,0,0,.6); pointer-events: none; }
#r-panel[hidden], #r-panel [hidden], #r-badge[hidden], #r-frame[hidden], body.commenting :is(#r-panel, #r-badge, #r-frame) { display: none; }
@media (min-width: 800px) { body:has(#r-panel:not([hidden])):not(.commenting) :is(#fly, #c-line) { left: calc(50% - 200px); max-width: calc(100vw - 424px); } body:has(#r-panel.left:not([hidden])):not(.commenting) :is(#fly, #c-line) { left: calc(50% + 200px); } }
</style><div id="r-frame" hidden></div><button id="r-badge" hidden></button>
<section id="r-panel" aria-label="Your comments" tabindex="-1" hidden>
<div id="r-top"><button id="r-all">All</button><h2 id="r-title"></h2><button id="r-next">Next</button><button id="r-shut" aria-label="Close">Close</button></div>
<div id="r-list"></div><div id="r-said"></div>
<div id="r-foot"><p id="r-note" role="status"></p><label for="r-text">Reply to Claude</label><textarea id="r-text" maxlength="3000"></textarea>
<div><button id="r-send" class="main">Send</button><button id="r-box">Reply with a box</button><button id="r-there">Go there</button><button id="r-done"></button></div></div></section>`;

// Everything said in a comment, oldest first: Andy's own words, then the replies from both sides.
export const said = (c) => [{ who: 'andy', at: c.at, text: c.text, picture: c.picture, build: c.build }, ...Object.values(c.replies ?? {}).sort((a, b) => (a.at < b.at ? -1 : 1))];

// 'look': Claude spoke last, so it is for Andy to look at. 'waiting': for Claude. 'done': Andy is happy with it.
export const stateOf = (c) => (c.state === 'done' ? 'done' : said(c).at(-1).who === 'claude' ? 'look' : 'waiting');

// Where to look: at the last box Andy drew in it.
export const spotOf = (c) => Object.values(c.replies ?? {}).filter((r) => r.box).sort((a, b) => (a.at < b.at ? -1 : 1)).at(-1) ?? c;

// A box from a screen of one shape on a screen of another: the camera sees the same height on both.
export function reshape([l, t, r, b], [w, h], [W, H]) {
  const k = w / h / (W / H), x = (v) => 0.5 + (v - 0.5) * k;
  return [x(l), t, x(r), b];
}

const PILES = [['look', 'Claude has answered'], ['waiting', 'Waiting for Claude'], ['done', 'Done']];
const day = (at) => new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

export class Review {
  // comments: comment.js, which has the store and the box. go(place) puts the eye somewhere and back() gives it back.
  // stand(): the switches as the game is now, to say where a comment was made under others.
  constructor({ comments, camera, go, back, stand }) {
    Object.assign(this, { comments, camera, go, back, stand });
    this.all = new Map(); this.open = null; this.drafts = new Map(); this.place = null;
    document.body.insertAdjacentHTML('beforeend', HTML);
    const ui = this.ui = Object.fromEntries(['panel', 'badge', 'frame', 'all', 'title', 'next', 'shut', 'list', 'said', 'foot', 'note', 'text', 'send', 'box', 'there', 'done'].map((k) => [k, document.getElementById(`r-${k}`)]));
    ui.badge.onclick = () => { this.open = null; this.show(); };
    ui.shut.onclick = () => this.shut();
    ui.all.onclick = () => this.pick(null);
    ui.next.onclick = () => this.pick(this.next());
    ui.there.onclick = () => this.visit();
    ui.send.onclick = () => this.reply();
    ui.done.onclick = () => this.settle();
    ui.box.onclick = () => { this.comments.open({ id: this.open, text: ui.text.value, sent: () => { ui.text.value = ''; } }); };
    ui.text.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!e.repeat) this.reply(); } });
    ui.panel.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') { e.stopPropagation(); const big = ui.said.querySelector('.big'); if (big) big.classList.remove('big'); else if (this.open) this.pick(null); else this.shut(); }
      else if (e.target === ui.text || (e.target !== ui.panel && ['Enter', ' '].includes(e.key))) e.stopPropagation(); // typing neither rows nor flies
    });
    addEventListener('resize', () => this.lay());
    comments.home.then(({ db }) => {
      if (!db) return;
      const late = setTimeout(() => { this.trouble = 'Your comments are slow to arrive. Still trying.'; this.draw(); }, 10000);
      db.collection('comments').limit(1000).onSnapshot((s) => {
        this.all = new Map(s.docs.map((d) => [d.id, d.data()]));
        if (!s.metadata?.fromCache) { clearTimeout(late); this.ready = true; this.trouble = ''; }
        this.draw();
      }, (e) => { clearTimeout(late); console.warn('comments:', e); this.trouble = 'Your comments could not be fetched. Reload the page to try again.'; this.draw(); });
    });
  }

  get shown() { return !this.ui.panel.hidden; }

  in(pile) { return [...this.all].filter(([, c]) => stateOf(c) === pile).map(([id]) => id).sort().reverse(); }

  // The next one that Claude has answered, going round.
  next() { const ids = this.in('look'), i = ids.indexOf(this.open); return ids.length > 1 || i < 0 ? ids[(i + 1) % ids.length] ?? null : null; }

  toggle() { if (this.shown) this.shut(); else this.show(); }

  show() {
    const { here } = this.comments;
    if (!here) return this.comments.say('Still looking for your comments. Try again in a moment.');
    if (!here.db) return this.comments.say('Comments are kept in your private copy on claude.ai. Open that to read and answer them.');
    this.ui.panel.hidden = false; this.pick(this.all.has(this.open) ? this.open : null);
  }

  shut() {
    this.keepDraft();
    this.ui.panel.hidden = this.ui.frame.hidden = true; this.place = null;
    document.activeElement?.blur();
    if (this.went) this.back();
    this.went = false; this.draw();
  }

  keepDraft() { if (this.open) this.drafts.set(this.open, this.ui.text.value); }

  pick(id) {
    this.keepDraft();
    this.open = id; this.ui.text.value = this.drafts.get(id) ?? ''; this.ui.note.textContent = '';
    this.place = null; this.ui.frame.hidden = true; this.last = null;
    if (id) {
      const [l, , r] = spotOf(this.all.get(id)).box.at;
      this.ui.panel.classList.toggle('left', l + r > 1); // on the side away from what the box is round
      this.visit();
    }
    this.draw();
    if (!id) this.ui.list.querySelector('button')?.focus();
  }

  // Back to where it was made, with its box, until the eye moves.
  visit() {
    const c = spotOf(this.all.get(this.open));
    this.went = this.go(c.camera) || this.went; this.place = c.camera; this.lay();
    const was = new URLSearchParams(c.stand), now = this.stand();
    const other = [['year', 'the year'], ['sea', 'the sea'], ['tide', 'the tide']].filter(([k]) => was.get(k) !== now.get(k)).map(([k, name]) => `${name} was ${was.get(k)} and is ${now.get(k)} now`);
    this.ui.note.textContent = other.length ? `When you made this, ${other.join('; ')}.` : '';
  }

  lay() {
    const c = this.place && this.all.get(this.open);
    if (!c) return;
    const { box } = spotOf(c), [l, t, r, b] = reshape(box.at, box.screen, [innerWidth, innerHeight]);
    Object.assign(this.ui.frame.style, { left: `${l * 100}vw`, top: `${t * 100}vh`, width: `${(r - l) * 100}vw`, height: `${(b - t) * 100}vh` });
    this.ui.frame.hidden = false;
  }

  // Each frame: the box goes once the eye has left the place.
  update() {
    if (!this.place) return;
    const now = where(this.camera), off = (i) => Math.abs(now[i] - this.place[i]);
    if (off(0) > 0.5 || off(2) > 0.5 || off(3) > 0.02 || off(4) > 0.02) { this.place = null; this.ui.frame.hidden = true; }
  }

  draw() {
    const { ui } = this, n = this.in('look').length, c = this.all.get(this.open);
    if (this.open && !c) this.open = null;
    ui.badge.hidden = this.shown || !n;
    ui.badge.textContent = `Claude has answered ${n === 1 ? 'a comment' : `${n} comments`} (R)`;
    if (!this.shown) return;
    ui.title.textContent = c ? { look: 'For you to look at', waiting: 'Waiting for Claude', done: 'Done' }[stateOf(c)] : 'Your comments';
    ui.all.hidden = ui.foot.hidden = ui.said.hidden = !c; ui.list.hidden = !!c;
    ui.next.hidden = !this.next();
    if (c) this.drawOne(c); else this.drawList();
  }

  drawList() {
    const { list } = this.ui, had = document.activeElement?.dataset?.id;
    list.replaceChildren(...(this.trouble ? [el('p', { textContent: this.trouble })] : []));
    if (!this.all.size && !this.trouble) list.append(el('p', { textContent: this.ready ? 'None yet. Press C and drag a box round something to make one.' : 'Fetching your comments…' }));
    for (const [pile, name] of PILES) {
      const ids = this.in(pile);
      if (ids.length) list.append(el('h3', { textContent: `${name} (${ids.length})` }));
      for (const id of ids) {
        const c = this.all.get(id), more = said(c).length - 1;
        const b = el('button', { onclick: () => this.pick(id) }, el('img', { src: `/_blob/${c.picture}`, alt: '', loading: 'lazy' }),
          el('span', {}, el('b', { textContent: c.text }), el('small', { textContent: `${day(c.at)}, on ${c.box.on}${more ? `, ${more} ${more === 1 ? 'reply' : 'replies'}` : ''}` })));
        b.dataset.id = id; list.append(b);
        if (id === had) b.focus();
      }
    }
  }

  drawOne(c) {
    const { ui } = this, words = said(c), key = JSON.stringify([this.open, words]);
    ui.done.textContent = stateOf(c) === 'done' ? 'Open again' : 'Done';
    if (key === this.last) return; // so that a picture held open is left alone
    this.last = key;
    const foot = () => { ui.said.scrollTop = words.length > 1 ? ui.said.scrollHeight : 0; }; // again as each picture arrives
    ui.said.replaceChildren(...words.map((w) => {
      const one = el('div', { className: `r-one ${w.who === 'claude' ? 'claude' : ''}` }, el('small', { textContent: `${w.who === 'claude' ? 'Claude' : 'You'}, ${day(w.at)}` }), el('p', { textContent: w.text }));
      if (w.picture) one.append(el('img', { src: `/_blob/${w.picture}`, alt: 'The picture sent with this', onload: foot, onclick: (e) => e.target.classList.toggle('big') }));
      return one;
    }));
    foot();
  }

  async reply() {
    const { ui, open: id, comments } = this, text = ui.text.value.trim();
    if (this.sending) return;
    if (!text) { ui.note.textContent = 'Write your reply first.'; ui.text.focus(); return; }
    this.busy(true); ui.note.textContent = 'Sending…';
    const now = new Date();
    try {
      const told = await comments.answer(id, { at: now.toISOString(), text, build: __BUILD__ }, stamp(now));
      this.drafts.delete(id); if (this.open === id) { ui.text.value = ''; ui.note.textContent = told ? 'Sent. Claude has been told.' : 'Saved, but Claude has not been told. Say so in the chat when you are done.'; }
    } catch (e) { console.warn('reply:', e); if (this.open === id) ui.note.textContent = 'That did not send. Your words are still here, so please try again.'; }
    this.busy(false);
  }

  async settle() {
    const id = this.open, done = stateOf(this.all.get(id)) === 'done';
    this.busy(true);
    try {
      await this.comments.here.db.doc(`comments/${id}`).update({ state: done ? 'open' : 'done' });
      if (!done && this.open === id) this.pick(this.next());
    } catch (e) { console.warn('comment:', e); this.ui.note.textContent = 'That did not save. Please try again.'; }
    this.busy(false);
  }

  busy(on) { this.sending = on; for (const k of ['send', 'box', 'done']) this.ui[k].disabled = on; this.ui.text.readOnly = on; }
}
