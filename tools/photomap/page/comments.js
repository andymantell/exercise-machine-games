// Comments on the photo map: each a conversation with Claude, about a building, a place in the 3D view or one in a photo.
// Those on a photo are kept until Andy presses "Tell Claude", as a look through the photos makes many of them; the others tell Claude at once.
// Kept as the game's are (src/debug/talk.js, docs/debug-tools.md): comments/<id> in the page's store, a picture in its assets.
import { blobOf, day, PILES, reshape, said, stamp, stateOf, Talk } from '../../../src/debug/talk.js';

const $ = (id) => document.getElementById(id);
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const LEAST = 8; // px: less is a click and not a box

// name(c): what a comment is on, in words. go(c): takes the page to where it was made. changed(): something was said.
// view(): the 3D view if it is showing. closed(): the pane has gone. say(text): a passing message.
// photo: the open photo (app.js, "marks on the photo"): id, can (whether C is for it), marking and mark(yes), whether a click marks it,
// picture(mark), what goes with a comment on that spot, and drawn(), the marks may have changed.
export function createComments({ name, go, changed, view, closed, say, photo }) {
  const talk = new Talk($('side')), all = new Map(), drafts = new Map();
  let open = null, draft = null, ready = false, sending = false, last = null; // draft: { canvas, ...fields } to go with what is written
  const shown = () => !$('talk').hidden;
  const fresh = new Map(); // by photo, a new comment begun on it and not sent
  const here = () => { const c = all.get(open) ?? draft; return shown() && !!c?.photo && c.photo === photo.id; }; // on the open photo, which then stays in sight
  const marked = (c) => Object.values(c.replies ?? {}).filter((r) => r.mark).sort((a, b) => (a.at < b.at ? -1 : 1)).at(-1)?.mark ?? c.mark ?? null; // the last spot shown in it
  const untold = () => [...all.values()].filter((c) => c.told === '' && stateOf(c) !== 'done');
  const pile = (p) => [...all.values()].filter((c) => stateOf(c) === p).sort((a, b) => (a.id < b.id ? 1 : -1));
  const next = () => { const ids = pile('look').map((c) => c.id), i = ids.indexOf(open); return ids.length > 1 || (i < 0 && ids.length) ? ids[(i + 1) % ids.length] : null; };
  const note = (text) => { $('t-note').textContent = text; };
  const keep = () => {
    if (open) drafts.set(open, $('t-text').value);
    else if (draft?.photo) { if ($('t-text').value.trim()) fresh.set(draft.photo, { draft, text: $('t-text').value }); else fresh.delete(draft.photo); }
  };

  // ---- the pane
  function draw() {
    const n = pile('look').length, c = all.get(open);
    $('answers').hidden = !n || (shown() && n === 1 && c && stateOf(c) === 'look'); $('answers').textContent = `Claude has answered ${n === 1 ? 'a comment' : n}`;
    const tell = untold().length, on = here(); $('tell').hidden = !tell; $('tell').disabled = sending; $('tell').textContent = `Tell Claude about ${tell === 1 ? 'your comment' : `${tell} comments`}`;
    $('side').classList.toggle('both', on); photo.drawn();
    if (!shown()) return;
    if (open && !c) return close();
    $('t-title').textContent = c ? { look: 'For you to look at', waiting: 'Waiting for Claude', done: 'Done' }[stateOf(c)] : 'New comment';
    $('t-on').textContent = c ? name(c) : draft ? name(draft) : '';
    $('t-next').hidden = !next(); $('t-done').hidden = $('t-go').hidden = !c; $('t-done').textContent = c && stateOf(c) === 'done' ? 'Open again' : 'Done';
    $('t-ask').textContent = c ? 'Reply to Claude' : draft?.mark ? 'What is missing or wrong here? Click the photo again to move the mark.' : 'What would you change?';
    $('t-box').hidden = on ? !!draft?.mark || photo.marking : !view(); $('t-box').textContent = on ? (c ? 'Mark a spot' : 'Mark a spot on the photo') : c ? 'Reply with a box' : 'Draw a box';
    if (on && c && photo.marking && !draft?.mark) $('t-ask').textContent = 'Click the spot in the photo, or drag a box round it';
    $('t-send').textContent = on ? 'Save' : 'Send'; $('t-send').disabled = $('t-done').disabled = sending; $('t-text').readOnly = sending;
    $('t-pic').replaceChildren(...(draft?.canvas ? [draft.canvas, make('button', { textContent: 'Leave the picture out', onclick: () => { delete draft.canvas; draw(); } })] : [])); $('t-pic').hidden = !draft?.canvas;
    const words = c ? said(c) : [], key = JSON.stringify([open, words]); if (key === last) return; last = key; // a picture held open is left alone
    const foot = () => { $('t-said').scrollTop = words.length > 1 ? $('t-said').scrollHeight : 0; };
    $('t-said').replaceChildren(...words.map((w) => {
      const one = make('div', { className: `said ${w.who === 'claude' ? 'claude' : ''}` }, make('small', { textContent: `${w.who === 'claude' ? 'Claude' : 'You'}, ${day(w.at)}` }), make('p', { textContent: w.text }));
      if (w.picture) one.append(make('img', { src: `/_blob/${w.picture}`, alt: 'The picture sent with this', onload: foot, onclick: (e) => e.target.classList.toggle('big') }));
      return one;
    })); foot();
  }
  function pane(id, d) { keep(); open = id; draft = d; $('talk').hidden = false; $('t-text').value = id ? drafts.get(id) ?? '' : ''; note(''); last = null; frame(null); draw(); }
  function show(id) { photo.mark(false); pane(id, null); const c = all.get(id), s = spot(c); go(c, marked(c)); draw(); if (!here() && view() && s.box) frame(s.box); }
  function write(d) { pane(null, d); $('t-text').focus(); }
  // more: another spot of the photo can be marked straight away
  function close(more) { keep(); $('talk').hidden = true; open = draft = null; frame(null); if (more !== true) photo.mark(false); draw(); closed(); }
  // A spot of the open photo has been marked, or none, for the whole of it: { x, y } or a box { x, y, w, h }, in fractions of the photo.
  function pin(mark) {
    if (sending) return;
    if (here()) { draft = { ...draft, mark }; draw(); }
    else { const was = fresh.get(photo.id); pane(null, { on: 'photo', photo: photo.id, ...was?.draft, ...(mark && { mark }) }); $('t-text').value = was?.text ?? ''; }
    $('t-text').focus({ preventScroll: true });
  }
  // Where to look: at the last place Andy showed in it.
  const spot = (c) => Object.values(c.replies ?? {}).filter((r) => r.eye).sort((a, b) => (a.at < b.at ? -1 : 1)).at(-1) ?? c;

  // The list, for the front of the page.
  function list() {
    $('comments').hidden = !all.size;
    const row = (c) => { const more = said(c).length - 1; return make('button', { className: 'one', onclick: () => show(c.id) }, c.picture ? make('img', { src: `/_blob/${c.picture}`, alt: '', loading: 'lazy' }) : '', make('span', {}, make('b', { textContent: c.text }), make('small', { textContent: `${name(c)}, ${day(c.at)}${more ? `, ${more} ${more === 1 ? 'reply' : 'replies'}` : ''}` }))); };
    const done = $('c-list').querySelector('details')?.open;
    $('c-list').replaceChildren(...PILES.flatMap(([p, title]) => { const own = pile(p); if (!own.length) return []; const head = `${title} (${own.length})`; return p === 'done' ? [make('details', { open: !!done }, make('summary', { textContent: head }), ...own.map(row))] : [make('h4', { textContent: head }), ...own.map(row)]; }));
  }

  // ---- a box on the 3D view
  let from = null, then = null;
  const pad = $('pad'), rim = $('rim');
  const at = (b) => { rim.hidden = false; Object.assign(rim.style, { left: `${b[0] * 100}%`, top: `${b[1] * 100}%`, width: `${(b[2] - b[0]) * 100}%`, height: `${(b[3] - b[1]) * 100}%` }); };
  function frame(box) { rim.hidden = !box; if (box) at(reshape(box.at, box.screen, [$('world').clientWidth, $('world').clientHeight])); }
  const drag = (e) => { const r = pad.getBoundingClientRect(), x = [from[0], e.clientX].map((v) => Math.min(1, Math.max(0, (v - r.left) / r.width))).sort((a, b) => a - b), y = [from[1], e.clientY].map((v) => Math.min(1, Math.max(0, (v - r.top) / r.height))).sort((a, b) => a - b), b = [x[0], y[0], x[1], y[1]]; at(b); return b; };
  pad.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; pad.setPointerCapture(e.pointerId); });
  pad.addEventListener('pointermove', (e) => { if (from) drag(e); });
  pad.addEventListener('pointercancel', () => { from = null; frame(null); });
  pad.addEventListener('pointerup', (e) => {
    if (!from) return; const b = drag(e); from = null;
    if ((b[2] - b[0]) * pad.clientWidth < LEAST || (b[3] - b[1]) * pad.clientHeight < LEAST) return frame(null);
    const f = then; stop(); f(b); at(b);
  });
  function box(f) { if (!view()) return; view().settle(); then = f; from = null; pad.hidden = false; frame(null); }
  function stop() { pad.hidden = true; then = null; frame(null); }
  $('world').addEventListener('pointerdown', (e) => { if (e.target !== pad) frame(null); }, true); $('world').addEventListener('wheel', () => { if (!then) frame(null); }, { capture: true, passive: true });
  const boxed = () => box((b) => write({ on: '3d', ...view().snap(b) }));

  // ---- saying things
  async function send() {
    const text = $('t-text').value.trim(); if (sending) return;
    if (!text) { note('Write something first.'); return $('t-text').focus(); }
    if (!ready || !talk.here?.db) return note('Not connected yet, so nothing can be saved.');
    if (here()) return sendPhoto(text);
    sending = true; note('Sending'); const now = new Date(), key = stamp(now), id = open, { canvas, ...rest } = draft ?? {}; draw();
    const fields = { at: now.toISOString(), text, build: __BUILD__, ...rest };
    try { // Claude is told at once, while the press still counts as Andy's own
      const telling = talk.wake(id ? `Reply on comment ${id}: ${text}` : `Comment ${key}, on ${name(fields)}: ${text}`);
      if (canvas && talk.here.assets) fields.picture = (await talk.here.assets.upload(await blobOf(canvas, 'image/jpeg'))).id;
      const plain = JSON.parse(JSON.stringify(fields));
      if (id) await talk.add(id, key, plain); else { const c = { id: key, ...plain, state: 'open' }; await talk.here.db.doc(`comments/${key}`).set(c); if (!all.has(key)) all.set(key, c); }
      const told = await telling; drafts.delete(id); if (shown() && open === id) { draft = null; open = id ?? key; $('t-text').value = ''; note(told ? 'Sent. Claude has been told.' : 'Saved, but Claude has not been told. Say so in the chat when you are done.'); }
    } catch (e) { console.warn('comment:', e); note('That did not send. Your words are still here, so please try again.'); }
    sending = false; draw(); changed();
  }
  // One on a photo: kept with a picture of the spot in the photo and in the game, and Claude is told of them all together.
  async function sendPhoto(text) {
    sending = true; note('Saving'); const now = new Date(), key = stamp(now), id = open, { canvas, ...rest } = draft ?? {}, of = photo.id; draw();
    try {
      let shot = null; if (rest.mark) try { shot = photo.picture(rest.mark); } catch (e) { console.warn('comment: no picture', e); }
      const { canvas: both, ...what } = shot ?? {}, picture = canvas ?? both, fields = { ...what, ...rest, at: now.toISOString(), text, build: __BUILD__ };
      if (picture && talk.here.assets) fields.picture = (await talk.here.assets.upload(await blobOf(picture, 'image/jpeg'))).id;
      const plain = JSON.parse(JSON.stringify(fields));
      if (id) await talk.add(id, key, plain, { told: '' });
      else { const c = { id: key, ...plain, state: 'open', told: '' }; await talk.here.db.doc(`comments/${key}`).set(c); if (!all.has(key)) all.set(key, c); }
      sending = false; if (id) drafts.delete(id); else fresh.delete(of);
      if (shown() && open === id) { $('t-text').value = ''; draft = null; if (id) { photo.mark(false); note('Saved. Press Tell Claude at the top when you have finished.'); } else close(true); }
      if (!id) say('Saved. Mark the next thing, or press Tell Claude at the top when you have finished.');
    } catch (e) { console.warn('comment:', e); sending = false; note('That did not save. Your words are still here, so please try again.'); }
    draw(); changed();
  }
  // All that Claude has not been told of, in one go. `told` on each is when.
  async function tell() {
    const list = untold(); if (!list.length || sending) return; sending = true; draw();
    const told = new Date().toISOString(), names = [...new Set(list.map((c) => name(c, true)))];
    try {
      if (!await talk.wake(`Andy has left ${list.length} comment${list.length > 1 ? 's' : ''} on photos: every one in \`comments\` with told ${told} (docs/photo-map.md, "Comments on photos"). They are on ${names.join(', ')}.`)) say('They are saved, but Claude has not been told. Say so in the chat.');
      else { await Promise.all(list.map((c) => talk.here.db.doc(`comments/${c.id}`).update({ told }))); say('Claude has been told.'); }
    } catch (e) { console.warn('comment:', e); say('Claude has been told, but the page could not note that. The button may show again.'); }
    sending = false; draw();
  }
  async function settle() {
    const id = open, done = stateOf(all.get(id)) === 'done'; sending = true; draw();
    try { await talk.here.db.doc(`comments/${id}`).update({ state: done ? 'open' : 'done' }); if (!done && open === id) { const to = next(); if (to) show(to); else close(); } } catch (e) { console.warn('comment:', e); note('That did not save. Please try again.'); }
    sending = false; draw();
  }
  // A picture of Andy's own, to go with what is being written.
  async function attach(file) {
    const img = await createImageBitmap(file), f = Math.min(1, 1920 / Math.max(img.width, img.height)), c = make('canvas', { width: Math.round(img.width * f), height: Math.round(img.height * f) });
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); img.close(); const { box: _, ...rest } = draft ?? {}; draft = { ...rest, canvas: c }; draw(); // a box drawn before was on another picture
  }
  $('tell').onclick = tell; $('t-send').onclick = send; $('t-done').onclick = settle; $('t-shut').onclick = () => close(); $('t-next').onclick = () => show(next()); $('t-go').onclick = () => show(open); $('answers').onclick = () => { const c = pile('look')[0]; if (c) show(c.id); };
  $('t-box').onclick = () => { if (here()) { photo.mark(true); return draw(); } const had = draft; box((b) => { const s = view().snap(b); draft = open ? s : { ...had, on: '3d', ...s }; draw(); $('t-text').focus(); }); };
  $('t-text').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!e.repeat) send(); } });
  $('boxed').onclick = boxed;
  // Before the page's own keys: one Esc closes one thing.
  addEventListener('keydown', (e) => {
    const typing = /INPUT|TEXTAREA/.test(e.target.tagName);
    if (e.key === 'Escape') { const big = $('t-said').querySelector('.big'); if (then) stop(); else if (big) big.classList.remove('big'); else if (shown()) close(); else if (photo.marking) photo.mark(false); else return; e.stopImmediatePropagation(); }
    else if (e.code === 'KeyC' && !typing && !e.repeat && !e.ctrlKey && !e.metaKey && (photo.can || view())) { e.preventDefault(); if (then) stop(); else if (photo.can) photo.mark(!photo.marking); else boxed(); }
  }, true);

  talk.home.then(({ db }) => db?.collection('comments').limit(1000).onSnapshot((s) => { all.clear(); for (const d of s.docs) all.set(d.id, { ...d.data(), id: d.id }); if (!s.metadata?.fromCache) ready = true; draw(); changed(); }, (e) => { console.warn('comments:', e); ready = false; note('Your comments could not be fetched. Reload the page to try again.'); }));
  // The comments on a photo, the oldest first, each with a letter that stays its own.
  const onPhoto = (id) => [...all.values()].filter((c) => c.photo === id && c.on === 'photo').sort((a, b) => (a.id < b.id ? -1 : 1)).map((c, i) => ({ c, letter: i < 26 ? String.fromCharCode(65 + i) : `${i + 1}`, state: stateOf(c), mark: c.id === open && draft?.mark || marked(c) }));
  return { onPhoto, pin, get begun() { return fresh.has(photo.id); },
    get at() { return here() ? { id: open, mark: draft?.mark ?? (open ? marked(all.get(open)) : null) } : null; }, // the comment that is open beside the photo
    leave(id) { if (here() || $('side').classList.contains('both')) if ((all.get(open) ?? draft)?.photo !== id) close(); }, // another photo, or none, is about to be opened
    untoldOn: (ids) => untold().filter((c) => ids.includes(c.photo)), noted: (list, told) => Promise.all(list.map((c) => talk.here.db.doc(`comments/${c.id}`).update({ told }))), // comments that went with something else
    wake: (text) => talk.wake(text), list, show, write, close, stop, draw, shown, attach, on: (thing) => [...all.values()].filter((c) => c.thing === thing), get open() { return [...all.values()].filter((c) => stateOf(c) !== 'done'); }, stateOf };
}
