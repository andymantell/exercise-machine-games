// Comments for Claude (C): drag a box round something, say what is wrong, Enter. The game stands still meanwhile. Where
// they go, and how to read them: docs/debug-tools.md.
import { where } from './fly.js';

const LEAST = 10; // px: less is a click and not a box
const WIDEST = 1920; // px of the picture kept
const PLACES = [0.5, 0.1, 0.9].flatMap((v) => [0.5, 0.1, 0.9].map((u) => [u, v])); // of the box: its middle first

const HTML = `<style>
#c-pad { position: fixed; inset: 0; cursor: crosshair; touch-action: none; }
#c-box { position: fixed; border: 3px solid #ff463c; box-shadow: 0 0 0 1px rgba(0,0,0,.6), inset 0 0 0 1px rgba(0,0,0,.6); pointer-events: none; }
#c-line, #fly { position: fixed; left: 50%; transform: translateX(-50%); max-width: calc(100vw - 24px); background: rgba(12, 28, 42, .85); border-radius: 10px; padding: 7px 14px; font-size: 14px; text-align: center; pointer-events: none; }
#c-line { top: 14px; font-size: 16px; } #fly { bottom: 14px; }
#c-words { position: fixed; width: min(460px, calc(100vw - 24px)); background: var(--foam); color: var(--ink); border-radius: 12px; padding: 12px 14px; box-shadow: 0 12px 40px rgba(0,0,0,.5); }
#c-words label { font-weight: 600; } #c-words textarea { display: block; width: 100%; height: 84px; margin: 6px 0; padding: 8px; font: 16px Barlow, sans-serif; color: inherit; background: #fff; border: 2px solid #cfd0c8; border-radius: 8px; resize: vertical; user-select: text; -webkit-user-select: text; }
#c-words p { margin: 0; font-size: 14px; }
#c-pad[hidden], #c-box[hidden], #c-line[hidden], #c-words[hidden], #fly[hidden] { display: none; }
body.flying .card:not(#loading) { display: none; }
body.flying #controls { display: none; }
</style><div id="c-pad" hidden></div><div id="c-box" hidden></div><div id="c-line" role="status" hidden></div>
<div id="c-words" hidden><label for="c-text">What needs fixing?</label><textarea id="c-text" maxlength="3000"></textarea><p id="c-said" role="status"></p></div>`;
const HINT = 'Enter sends it, Shift+Enter starts a new line, Esc leaves it.';

const two = (n) => String(n).padStart(2, '0');
export const stamp = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}_${two(d.getHours())}${two(d.getMinutes())}${two(d.getSeconds())}`;
const blobOf = (canvas, type) => new Promise((yes, no) => canvas.toBlob((b) => (b ? yes(b) : no(new Error('no picture'))), type, 0.9));

// What the box is on, most of it first: 'Dolphin, the sea'.
export function onWhat(holds) {
  const n = new Map();
  for (const h of holds) { const k = h?.on ?? 'the sky'; n.set(k, (n.get(k) ?? 0) + 1); }
  return [...n].sort((a, b) => b[1] - a[1]).map(([k]) => k).join(', ');
}

export class Comments {
  // canvas: the game's. draw(): draws the frame again, so that it can be read. picker: pick.js. about(): what else to put
  // down about the game as it stands, with `stand`, the switches that bring it back.
  constructor({ canvas, camera, draw, picker, about, time }) {
    Object.assign(this, { canvas, camera, draw, picker, about, time });
    this.step = 'shut';
    document.body.insertAdjacentHTML('beforeend', HTML);
    const $ = (id) => document.getElementById(`c-${id}`);
    this.ui = { pad: $('pad'), box: $('box'), line: $('line'), words: $('words'), text: $('text'), said: $('said'), ask: document.querySelector('#c-words label') };
    this.listen();
    // On claude.ai the page has somewhere to keep them and a way to wake Claude; anywhere else each of these is null.
    const use = (n) => (window.claude?.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null));
    this.home = Promise.all(['db', 'assets', 'comments'].map(use)).then(([db, assets, talk]) => (this.here = { db, assets, talk }));
  }

  get busy() { return this.step !== 'shut'; }

  listen() {
    const { pad, text } = this.ui;
    let from = null;
    pad.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; pad.setPointerCapture(e.pointerId); });
    pad.addEventListener('pointermove', (e) => { if (from) this.frame(from, e); });
    pad.addEventListener('pointercancel', () => { from = null; this.ui.box.hidden = true; });
    pad.addEventListener('pointerup', (e) => {
      if (!from) return;
      const box = this.frame(from, e); from = null;
      if ((box[2] - box[0]) * innerWidth < LEAST || (box[3] - box[1]) * innerHeight < LEAST) this.ui.box.hidden = true;
      else this.boxed(box);
    });
    window.addEventListener('keydown', (e) => {
      if (this.step === 'boxing' && (e.code === 'Escape' || (e.code === 'KeyC' && !e.repeat))) { e.stopImmediatePropagation(); this.shut(); } // or C would start another
    });
    text.addEventListener('keydown', (e) => {
      if (e.code === 'KeyC' && e.repeat) e.preventDefault(); // still down from starting the box
      if (e.key === 'Escape' && this.step === 'typing') this.shut();
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!e.repeat) this.send(); }
    });
  }

  // reply: for a box that goes with a reply (review.js): { id, the comment's; text, what is written so far; sent() }.
  open(reply = null) {
    this.step = 'boxing'; this.told = false; this.reply = reply;
    document.body.classList.add('commenting');
    this.ui.pad.hidden = false; this.ui.text.value = reply?.text ?? '';
    this.ui.ask.textContent = reply ? 'Your reply' : 'What needs fixing?';
    this.say(`Drag a box round what you mean${reply ? ', to go with your reply' : ''}. Esc goes back.`, true);
  }

  shut() {
    this.step = 'shut'; document.body.classList.remove('commenting');
    for (const k of ['pad', 'box', 'line', 'words']) this.ui[k].hidden = true;
    this.ui.text.blur();
  }

  say(text, stay) {
    clearTimeout(this.timer);
    this.ui.line.textContent = text; this.ui.line.hidden = false;
    if (!stay) this.timer = setTimeout(() => { this.ui.line.hidden = true; }, 5000);
  }

  // Draws the box between two corners, and gives it as shares of the screen from the top left.
  frame([x, y], e) {
    const hold = (v, all) => Math.min(1, Math.max(0, v / all)), b = [hold(Math.min(x, e.clientX), innerWidth), hold(Math.min(y, e.clientY), innerHeight), hold(Math.max(x, e.clientX), innerWidth), hold(Math.max(y, e.clientY), innerHeight)];
    Object.assign(this.ui.box.style, { left: `${b[0] * 100}vw`, top: `${b[1] * 100}vh`, width: `${(b[2] - b[0]) * 100}vw`, height: `${(b[3] - b[1]) * 100}vh` });
    this.ui.box.hidden = false;
    return b;
  }

  boxed(b) {
    const { words, text, said, pad, line } = this.ui, now = new Date();
    this.picker.look();
    const holds = PLACES.map(([u, v]) => this.picker.at(b[0] + (b[2] - b[0]) * u, b[1] + (b[3] - b[1]) * v, this.time()));
    this.picture = this.snap(b);
    this.note = { id: stamp(now), at: now.toISOString(), build: __BUILD__, ...this.about(), camera: where(this.camera), box: { at: b.map((v) => +v.toFixed(4)), screen: [innerWidth, innerHeight], on: onWhat(holds), holds } };
    pad.hidden = line.hidden = true; words.hidden = false; said.textContent = HINT;
    // Under the box, or over it, or at the foot of the screen.
    const w = words.offsetWidth, h = words.offsetHeight, mid = ((b[0] + b[2]) / 2) * innerWidth - w / 2;
    let y = b[3] * innerHeight + 10;
    if (y + h > innerHeight - 10) y = b[1] * innerHeight - 10 - h;
    if (y < 10) y = innerHeight - 10 - h;
    Object.assign(words.style, { left: `${Math.min(innerWidth - w - 12, Math.max(12, mid))}px`, top: `${y}px` });
    this.step = 'typing'; text.focus();
  }

  // The frame with the box on it.
  snap(b) {
    this.draw();
    const src = this.canvas, k = Math.min(1, WIDEST / src.width), c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = Math.round(src.width * k); c.height = Math.round(src.height * k);
    g.drawImage(src, 0, 0, c.width, c.height);
    for (const [colour, w] of [['rgba(0,0,0,.6)', 7], ['#ff463c', 4]]) { g.strokeStyle = colour; g.lineWidth = (w * c.height) / 1080 + 1; g.strokeRect(b[0] * c.width, b[1] * c.height, (b[2] - b[0]) * c.width, (b[3] - b[1]) * c.height); }
    return c;
  }

  async send() {
    const { text, said } = this.ui, words = text.value.trim();
    if (this.step !== 'typing') return;
    if (!words) { said.textContent = 'Write what you would change first.'; return; }
    this.step = 'sending'; text.readOnly = true; said.textContent = 'Sending…';
    this.note.text = words;
    try {
      const done = this.here?.db || (window.claude?.use && !this.here) ? await this.keep() : await this.hand();
      this.shut(); this.reply?.sent(); this.say(done);
    } catch (e) {
      console.warn('comment:', e);
      this.step = 'typing'; said.textContent = 'That did not send. Your words are still here: Enter tries again, Esc leaves it.';
    }
    text.readOnly = false;
  }

  // On claude.ai: the picture and the note in the page's own store, and a comment on the page, which is what wakes Claude.
  async keep() {
    const { db, assets } = this.here ?? await this.home, { note, reply } = this;
    if (!db || !assets) return this.hand();
    // At once, while the key press still counts as the viewer's own, and once only if the saving has to be tried again.
    const telling = this.told ? Promise.resolve(true) : this.wake(reply ? `Reply on comment ${reply.id}: ${note.text}` : `Comment ${note.id}, on ${note.box.on}: ${note.text}`);
    telling.then((yes) => { this.told = yes; });
    const { id: picture } = await assets.upload(await blobOf(this.picture, 'image/jpeg'));
    const { id, ...rest } = JSON.parse(JSON.stringify({ ...note, picture }));
    if (reply) await this.add(reply.id, id, rest);
    else await db.doc(`comments/${id}`).set({ id, ...rest, state: 'open' });
    return (await telling) ? 'Sent. Claude has been told.' : 'Saved, but Claude has not been told. Say so in the chat when you are done.';
  }

  // Says something to Claude in a comment on the page, all of a visit's in one thread. Whether it was told.
  async wake(text) {
    const { talk } = this.here ?? {};
    try {
      if (!talk || await talk.canSendToClaude() !== 'available') return false;
      const to = this.thread ? { threadId: this.thread } : { anchor: await talk.anchorFor(this.canvas) };
      this.thread = (await talk.sendToClaude({ ...to, text: text.slice(0, 1200) })).threadId;
      return true;
    } catch (e) { console.warn('comment: Claude was not told', e); this.thread = null; return false; }
  }

  // Replies are kept by the time they were made, so that one from each side at once both stay. A reply opens a comment again.
  add(id, key, reply) { return this.here.db.doc(`comments/${id}`).update({ state: 'open', replies: { [key]: { who: 'andy', ...reply } } }); }

  // A reply in words alone. Gives whether Claude was told.
  async answer(id, reply, key) {
    const [told] = await Promise.all([this.wake(`Reply on comment ${id}: ${reply.text}`), this.add(id, key, reply)]);
    return told;
  }

  // Anywhere else: one picture with the words under it, to paste into the chat.
  async hand() {
    const png = blobOf(this.card(), 'image/png');
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
      return 'Copied. Paste it into the chat with Claude.';
    } catch {
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(await png), download: `scilly-gigs-${this.note.id}.png` });
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      return `Saved to your downloads as ${a.download}. Drop it into the chat with Claude.`;
    }
  }

  card() {
    const { picture: p, note } = this, c = document.createElement('canvas'), g = c.getContext('2d'), size = Math.max(15, Math.round(p.width / 80)), pad = size;
    const first = note.box.holds.find(Boolean), lines = [];
    const put = (text, font) => {
      g.font = font;
      for (const para of text.split('\n')) {
        let line = '';
        for (const w of para.split(' ')) { const next = line ? `${line} ${w}` : w; if (line && g.measureText(next).width > p.width - 2 * pad) { lines.push([line, font]); line = w; } else line = next; }
        lines.push([line, font]);
      }
    };
    put(note.text, `600 ${Math.round(size * 1.3)}px Barlow, sans-serif`);
    put(`On ${note.box.on}${first ? `, ${first.grid}, ${first.away} m away` : ''}. ${note.scene}. Build ${note.build}, ${note.id}.`, `${size}px Barlow, sans-serif`);
    put(`?go&${note.stand}`.replaceAll('&', ' &'), `${size}px Barlow, sans-serif`); // broken at the switches
    const step = Math.round(size * 1.7);
    c.width = p.width; c.height = p.height + lines.length * step + pad;
    g.fillStyle = '#10293d'; g.fillRect(0, 0, c.width, c.height); g.drawImage(p, 0, 0);
    g.fillStyle = '#f7f4ec'; g.textBaseline = 'middle';
    lines.forEach(([text, font], i) => { g.font = font; g.fillText(text, pad, p.height + pad / 2 + (i + 0.5) * step); });
    return c;
  }
}
