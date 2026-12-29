// Andy's review queue: places that Claude has finished and checked, each with every photo it was made from, for Andy to tick off or send back
// with what is still wrong. Kept as reviews/<id> in the page's store; how Claude puts one in and answers: docs/photo-map.md, "Andy's review queue".
import { day, stamp } from '../../../src/debug/talk.js';

const $ = (id) => document.getElementById(id);
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

export const HEAPS = [['ready', 'Ready for you'], ['back', 'Sent back to Claude'], ['done', 'Ticked off']];
export const heapOf = (r) => (r.state === 'done' || r.state === 'back' ? r.state : 'ready');
// Those that have waited longest first; the ticked ones, the latest first.
export const heap = (all, which) => all.filter((r) => heapOf(r) === which).sort((a, b) => (which === 'done' ? (a.doneAt > b.doneAt ? -1 : 1) : (a.at < b.at ? -1 : 1)));
export const notesOf = (r) => Object.values(r.notes ?? {}).sort((a, b) => (a.at < b.at ? -1 : 1));
// Its photos, given by number (226 or "P226"), as [ids, numbers that are not there].
export function photosOf(r, photos) {
  const by = new Map([...photos].map(([id, p]) => [p.no, id])), ids = [], gone = [];
  for (const n of new Set((r.photos ?? []).map((v) => +String(v).replace(/\D/g, '')))) if (by.has(n)) ids.push(by.get(n)); else gone.push(`P${n}`);
  return [ids, gone];
}

// photos: the page's own. caption(id), openPhoto(id, ids, review), visit(review), the 3D view or the map goes there, leave(), back to the front of the page,
// comments: comments.js, say(text): a passing message, moved(): another place is open, or none, counted(): how many wait may have changed, closed(): back to the list.
export function createReviews({ photos, caption, openPhoto, visit, leave, comments, say, moved, counted, closed }) {
  const all = new Map(), drafts = new Map(); let db = null, loaded = false, open = null, wanted = null, busy = false, last = '';
  const list = () => [...all.values()], ready = () => heap(list(), 'ready');
  const write = (id, fields) => db.doc(`reviews/${id}`).update(fields);
  const note = (text) => { $('r-note').textContent = text; };
  const untold = (r) => comments.untoldOn(photosOf(r, photos)[0]);

  async function tick(id, yes) {
    if (!db || busy) return; busy = true; draw();
    try {
      await write(id, yes ? { state: 'done', doneAt: new Date().toISOString() } : { state: 'ready' });
      say(yes ? `${all.get(id)?.title} is ticked off.` : `${all.get(id)?.title} is back in your list.`);
      if (yes && open === id) close();
    } catch (e) { console.warn('review:', e); say('That did not save. Please try again.'); }
    busy = false; draw();
  }
  async function sendBack() {
    const id = open, r = all.get(id), text = $('r-text').value.trim(); if (!r || busy) return; const marks = untold(r);
    if (!text && !marks.length) { note('Say what is wrong, or mark it on one of the photos, first.'); return $('r-text').focus(); }
    if (!db) return note('Not connected yet, so nothing can be saved.');
    busy = true; note('Sending'); draw(); const now = new Date(), at = now.toISOString(), words = text || 'See my comments on the photos.';
    try { // Claude is told at once, while the press still counts as Andy's own
      const telling = comments.wake(`Andy has sent back a place from the review queue: reviews/${id}, "${r.title}" (docs/photo-map.md, "Andy's review queue").${marks.length ? ` With it: ${marks.length} comment${marks.length > 1 ? 's' : ''} on photos, in \`comments\` with told ${at}.` : ''} What Andy says: ${words}`);
      await write(id, { state: 'back', notes: { [stamp(now)]: { who: 'andy', at, text: words } } });
      drafts.delete(id); if (open === id) $('r-text').value = '';
      const told = await telling; if (told) await comments.noted(marks, at);
      note(''); say(told ? 'Sent back. Claude has been told.' : 'Sent back, but Claude has not been told. Say so in the chat.');
    } catch (e) { console.warn('review:', e); note('That did not send. Your words are still here, so please try again.'); }
    busy = false; draw();
  }

  // ---- the list, for the front of the page
  function row(r) {
    const done = heapOf(r) === 'done', [ids] = photosOf(r, photos), first = photos.get(ids[0]), n = (r.photos ?? []).length;
    const box = make('input', { type: 'checkbox', checked: done, disabled: busy || !db, ariaLabel: `Tick off ${r.title}`, onchange: () => tick(r.id, !done) });
    return make('div', { className: 'place' }, make('label', {}, box), make('button', { onclick: () => show(r.id) }, first ? make('img', { src: `/_blob/${first.thumb}`, alt: '', loading: 'lazy' }) : '',
      make('span', {}, make('b', { textContent: r.title }), make('small', { textContent: `${n} photo${n === 1 ? '' : 's'}, ${done ? `ticked off ${day(r.doneAt)}` : heapOf(r) === 'back' ? 'waiting for Claude' : `ready since ${day(r.at)}`}` }))));
  }
  function draw() {
    const n = ready().length; $('queue').hidden = !n; $('queue').textContent = `${n} place${n === 1 ? '' : 's'} to review`; $('reviews').hidden = !all.size; counted();
    const was = $('r-list').querySelector('details')?.open;
    $('r-list').replaceChildren(...HEAPS.flatMap(([h, title]) => { const own = heap(list(), h); if (!own.length) return []; const head = `${title} (${own.length})`; return h === 'done' ? [make('details', { open: !!was }, make('summary', { textContent: head }), ...own.map(row))] : [make('h4', { textContent: head }), ...own.map(row)]; }));
    if (!open) return; const r = all.get(open); if (!r) return close();
    const state = heapOf(r), marks = untold(r).length, [ids, gone] = photosOf(r, photos);
    $('r-title').textContent = r.title; $('r-state').textContent = state === 'done' ? `Ticked off ${day(r.doneAt)}` : state === 'back' ? 'Sent back. Claude is working on it' : `Ready for you since ${day(r.at)}`;
    $('r-tick').textContent = state === 'done' ? 'Put it back in the list' : 'Looks right, tick it off'; $('r-tick').disabled = $('r-send').disabled = busy || !db; $('r-text').readOnly = busy;
    $('r-send').textContent = marks ? `Send it back with ${marks} comment${marks > 1 ? 's' : ''}` : 'Send it back'; $('r-next').hidden = !next();
    const key = JSON.stringify([r, ids.map((id) => [photos.get(id).thumb, caption(id)])]); if (key === last) return; last = key;
    $('r-about').textContent = r.about ?? ''; $('r-left').hidden = !r.left; $('r-left').textContent = r.left ? `Left out or guessed: ${r.left}` : '';
    $('r-said').replaceChildren(...notesOf(r).map((w) => make('div', { className: `said ${w.who === 'claude' ? 'claude' : ''}` }, make('small', { textContent: `${w.who === 'claude' ? 'Claude' : 'You'}, ${day(w.at)}` }), make('p', { textContent: w.text }))));
    $('r-count').textContent = `The ${ids.length === 1 ? 'photo' : `${ids.length} photos`} it was made from`; $('r-gone').hidden = !gone.length; $('r-gone').textContent = `No longer in the map: ${gone.join(', ')}`;
    $('r-photos').replaceChildren(...ids.map((id) => make('button', { onclick: () => openPhoto(id, ids, r) }, make('img', { src: `/_blob/${photos.get(id).asset}`, alt: photos.get(id).note || 'Photo', loading: 'lazy' }), make('span', { textContent: caption(id) }))));
  }
  const next = () => { const ids = ready().map((r) => r.id), i = ids.indexOf(open); return ids.length > 1 || (i < 0 && ids.length) ? ids[(i + 1) % ids.length] : null; };
  const keep = () => { if (open) drafts.set(open, $('r-text').value); };
  // quiet: without moving the view, on coming back from one of its photos
  function show(id, quiet) {
    const r = all.get(id); if (!r) { if (!loaded) wanted = id; else say('That place is not in the review list.'); return; }
    leave(); keep(); open = id; last = ''; $('home').hidden = true; $('review').hidden = false; $('r-text').value = drafts.get(id) ?? ''; note(''); draw(); if (!quiet) $('r-body').scrollTop = 0; moved();
    if (!quiet) visit(r);
  }
  function hide() { if (!open) return; keep(); open = null; $('review').hidden = true; }
  function close() { hide(); $('home').hidden = false; leave(); closed(); moved(); }
  $('r-tick').onclick = () => { const id = open; tick(id, heapOf(all.get(id)) !== 'done'); }; $('r-send').onclick = sendBack; $('r-shut').onclick = close; $('r-go').onclick = () => visit(all.get(open), true);
  $('r-next').onclick = () => show(next()); $('queue').onclick = () => show(ready().find((r) => r.id !== open)?.id ?? open);

  return { show, hide, draw, get waiting() { return ready().length; }, get at() { return open; },
    listen(store) { store.collection('reviews').limit(1000).onSnapshot((s) => { db = store; all.clear(); for (const d of s.docs) all.set(d.id, { ...d.data(), id: d.id }); if (!s.metadata?.fromCache) loaded = true; draw(); if (wanted && (all.has(wanted) || loaded)) { const id = wanted; wanted = null; show(id); } }, (e) => { console.warn('reviews:', e); db = null; say('The review list could not be fetched. Reload the page to try again.'); }); } };
}
