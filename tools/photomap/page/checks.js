// Andy's quick checks, made for a phone (Andy, 2026-12-31: "it's hard on mobile"): one photo at a time over the whole screen, the 3D model from the same spot
// beside it, and a press to say whether they match; then everything Claude has asked and Andy has not answered, from every thread. What each press writes, and how a thread asks: docs/photo-map.md, "Quick checks".
import { paneAngle } from './camera.js';

const $ = (id) => document.getElementById(id);
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
export const WRONG = ['Wrong place or building', 'Right place, but shifted or turned', 'Right place, but too big or small', 'The model itself is wrong'];
export const UNSURE = 'I don’t know.';
// What waits for an answer: questions (questions/<id>, by any thread), those that hold up a choice first, then things to look at, then where a photo was taken; and the photos with an `ask`, with those last.
// A question of where a photo was taken goes by itself once all its photos are lined up. Each: { id, text, about, photos: ids, pictures, options, link }. A question's id here starts with "q:".
const KINDS = ['choose', 'look', 'know', 'place'];
export function toAsk(questions, all, needsHelp) {
  const by = new Map(all.map(([id, p]) => [p.no, [id, p]])), out = [];
  for (const [id, q] of questions) {
    if (!q.text || q.answer || q.state === 'closed') continue; const own = (q.photos ?? []).map((n) => by.get(n)).filter(Boolean); if (q.kind === 'place' && own.length && own.every(([, p]) => p.view)) continue;
    out.push({ id: `q:${id}`, text: q.text, about: q.about ?? '', photos: own.map((e) => e[0]), pictures: q.pictures ?? [], options: q.options ?? [], link: q.link ?? '', rank: Math.max(0, KINDS.indexOf(q.kind)), at: q.at ?? '' });
  }
  for (const [id, p] of all) if (needsHelp(p)) out.push({ id, text: p.ask || 'Claude could not find where this was taken from. Do you know?', about: '', photos: [id], pictures: [], options: [], link: '', rank: 3, at: String(p.no).padStart(6, '0') });
  return out.sort((a, b) => a.rank - b.rank || (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
}

// Claude's own look at a line-up, before Andy's (Andy, 2026-12-31: "approve ones that you think are obviously right but still flag any that arent"). `doubt` on the photo is what it made of one it did not approve, `doubtWhy` the reason where there
// is one of its own, and `doubtEye` the spot it was judged from: once the photo is lined up afresh, what was said of the old spot no longer counts. One it approved has `checked: 'yes'` with `checkedBy: 'claude'`.
export const DOUBTS = { close: 'Close, but something is out by about a window or more, or Claude was not sure.', out: 'Clearly out, to Claude’s eye.', plain: 'Can’t be judged yet: the 3D building is still too plain to compare.', blocked: 'Can’t be judged yet: something is in the way, or there is too little to go by.' };
export const doubtOf = (p) => (DOUBTS[p.doubt] && (!p.doubtEye || p.view?.eye && p.doubtEye.every((v, i) => Math.abs(v - p.view.eye[i]) < 0.001)) ? p.doubt : '');
export const verdict = (p) => { const d = doubtOf(p); return p.checked === 'yes' && p.checkedBy === 'claude' ? 'Looks right to Claude, who approved it. Press “Not right” if it isn’t.' : d ? p.doubtWhy || DOUBTS[d] : 'Not judged by Claude since it was last lined up.'; };
// What to go through: everything that waits for Andy, which is what the counts at the top are of (Andy, 2027-01-01: "I'll get the rest"), a part of it, or what Claude approved.
export const HEAPS = { all: 'All waiting, close ones first', out: 'Clearly out', later: 'Can’t be judged yet', passed: 'Approved by Claude' };
const PARTS = { close: 0, '': 1, plain: 2, blocked: 2, out: 3 }; // by what Claude made of them, in the order they come
const inHeap = (p, pileOf, heap) => { const pile = pileOf(p), part = PARTS[doubtOf(p)]; return heap === 'passed' ? pile === 'passed' : ['again', 'claude'].includes(pile) && (heap === 'all' || part === { later: 2, out: 3 }[heap]); };

// The photos of a heap in the order to go through them: those that Claude found close first, then those it has not judged, those it could not, and those clearly out; in each, copies that must go soon, then those Claude has done again, then its rough ones; and within each from one to the nearest next,
// so that neighbours follow each other and the 3D view has little to fetch. all: [[id, photo]], pileOf(photo) as in app.js. A panorama is not what one camera sees, so it is left to the full page.
// One picture often came from several websites, under a number each (Andy, 2026-12-31: "a few duplicates so far"). Copies are given the same line-up, so they are asked about once: onceOf gives [the lowest number, its copies...] for each.
export function onceOf(all, pileOf, heap = 'all') {
  const by = new Map(), out = [];
  for (const [id, p] of all.filter(([, q]) => inHeap(q, pileOf, heap) && q.view?.eye && !q.view.round).sort((a, b) => (a[1].no ?? 0) - (b[1].no ?? 0))) {
    const key = JSON.stringify([p.view.eye, p.view.angle ?? null, p.view.tilt || 0]), own = by.get(key) ?? [], alike = own.find((g) => Math.abs(p.w / p.h / (g[0][1].w / g[0][1].h) - 1) < 0.02);
    if (alike) alike.push([id, p]); else { const g = [[id, p]]; own.push(g); by.set(key, own); out.push(g); }
  }
  return out;
}
export function toCheck(all, pileOf, which) {
  const heaps = Array.from({ length: 12 }, () => []);
  for (const group of onceOf(all, pileOf, which)) { const [id, p] = group[0], pile = pileOf(p); heaps[3 * PARTS[group.map(([, q]) => doubtOf(q)).find(Boolean) ?? ''] + (group.some(([, q]) => q.keep_until) ? 0 : pile === 'again' ? 1 : 2)].push([id, p]); }
  const out = []; let at = null;
  for (const heap of heaps) while (heap.length) {
    let best = 0, least = Infinity; if (at) heap.forEach(([, p], i) => { const d = Math.hypot(p.view.eye[0] - at[0], p.view.eye[2] - at[2]); if (d < least) { least = d; best = i; } });
    const [[id, p]] = heap.splice(best, 1); at = p.view.eye; out.push(id);
  }
  return out;
}
// A photo taken with the camera leaning is a leaning piece of the level 3D view. How much of a view of the photo's own shape it may take up, for all of it to be inside.
export const partOf = (w, h, tilt = 0) => { const a = w / h, c = Math.abs(Math.cos(tilt * Math.PI / 180)), s = Math.abs(Math.sin(tilt * Math.PI / 180)); return Math.min(a / (a * c + s), 1 / (c + a * s)); };
// How large two pictures of one shape can be in a space, one above the other or side by side, whichever is larger: [across, down, side by side].
export function placing(w, h, W, H, gap = 4) {
  const over = Math.min(W / w, (H - gap) / 2 / h), beside = Math.min((W - gap) / 2 / w, H / h), k = Math.max(over, beside); return [Math.floor(w * k), Math.floor(h * k), beside > over];
}

// photos, pileOf, needsHelp(p), angleIn(p) (what it sees from top to bottom), seaOf(p), num(p): the page's own. blob(id): where a stored picture is. ready(): connected.
// world(): the 3D view, brought up if it is not. write(id, fields): saved, or it throws. shut(id): the full page again, at that photo if there is one.
export function createChecks({ photos, pileOf, needsHelp, angleIn, seaOf, num, blob, ready, world, write, say, shut }) {
  const questions = new Map(); let db = null, asked = null; const box = $('checks'), modelBox = $('k-model'), pics = [$('k-pic'), $('k-over')]; let on = false, tab = 'fit', heap = 'all', order = { fit: [], ask: [] }, cur = null, done = [], later = [], shows = null, zoom = { k: 1, x: 0, y: 0 }, busy = false, size = [1, 1];
  const all = () => [...photos.entries()], asks = () => asked ??= toAsk(questions, all(), needsHelp), ask = (id) => asks().find((q) => q.id === id), groups = (h = heap) => onceOf(all(), pileOf, h), copies = (id) => groups().find((g) => g[0][0] === id)?.slice(1) ?? [];
  const waits = { fit: (id) => groups().some((g) => g[0][0] === id), ask: (id) => !!ask(id) }, left = (t) => (t === 'ask' ? asks().length : groups('all').length), known = (id) => (tab === 'fit' ? photos.get(id) : ask(id));
  const keyOf = (p) => JSON.stringify([p.view, p.show ?? null, p.taken ?? null, p.time ?? null]);

  // ---- the 3D view of a photo, as a still picture: the view itself never runs, which spares a phone. They are made one after another, the one on show before the next.
  const stills = new Map(); let line = Promise.resolve(); // by photo: { key, canvas }
  const has = (id) => { const s = stills.get(id), p = photos.get(id); return s && p && s.key === keyOf(p) ? s.canvas : null; };
  async function draw(id) {
    const p = photos.get(id); if (!on || tab !== 'fit' || !p?.view?.eye || has(id) || ![cur, next()].includes(id)) return; const key = keyOf(p);
    const w3 = await world(); if (!w3) throw new Error('the 3D view did not start'); if (!on) return;
    const host = $('world'), part = partOf(p.w, p.h, p.view.tilt), long = 760 / part, k = long / Math.max(p.w, p.h);
    Object.assign(host.style, { width: `${Math.round(p.w * k)}px`, height: `${Math.round(p.h * k)}px` });
    w3.hang(false); w3.names(false); w3.choose(null); w3.show([]); w3.careful(true); w3.inYear(p.show?.year); await w3.asAt(seaOf(p));
    w3.run(true); w3.stand(p.view.eye); w3.lens(paneAngle(angleIn(p), part)); await w3.still(); if (!on) return;
    const from = w3.snap(null, true).canvas, c = make('canvas', { width: Math.round(from.width * part), height: Math.round(from.height * part) }), g = c.getContext('2d');
    g.translate(c.width / 2, c.height / 2); g.rotate((p.view.tilt || 0) * Math.PI / 180); g.drawImage(from, -from.width / 2, -from.height / 2);
    stills.set(id, { key, canvas: c }); for (const old of stills.keys()) if (stills.size > 4 && ![cur, next(), id].includes(old)) stills.delete(old);
  }
  function make3(id) {
    line = line.then(() => draw(id)).then(() => { if (id === cur) model(); }, (e) => { console.error('checks:', e); if (id === cur && on) note(`The 3D model did not load: ${e?.message || 'no answer'}.`, true); });
  }
  const note = (text, again) => { $('k-wait').hidden = !text; $('k-wait').replaceChildren(text || '', again ? make('button', { textContent: 'Try again', onclick: () => { model(); make3(cur); } }) : ''); };
  function model() { // the still if there is one, or that it is on its way
    if (!cur || tab !== 'fit') return; const c = has(cur); modelBox.querySelector('canvas')?.remove(); if (c) { modelBox.prepend(c); note(''); move(); } else note(stills.size ? 'Drawing the 3D model' : 'Loading the 3D model. The first one takes longest.'); buttons();
  }

  // ---- going through them
  const next = () => { const ids = order[tab]; return ids[ids.indexOf(cur) + 1] ?? null; };
  function sort() { // what is there now, in the order it was in, with what is new at the end, and what was put off last
    const fresh = tab === 'fit' ? toCheck(all(), pileOf, heap) : asks().map((q) => q.id), set = new Set(fresh), old = order[tab].filter((id) => set.has(id) || id === cur), had = new Set(old), ids = [...old, ...fresh.filter((id) => !had.has(id))];
    order[tab] = [...ids.filter((id) => !later.includes(id)), ...later.filter((id) => ids.includes(id))];
  }
  function go(id) {
    cur = id; zoom = { k: 1, x: 0, y: 0 }; $('k-why').hidden = true; $('k-text').value = $('k-more').value = ''; const fit = tab === 'fit', q = !fit && id ? ask(id) : null, it = id && known(id);
    for (const t of ['fit', 'ask']) $(`k-t-${t}`).setAttribute('aria-pressed', t === tab);
    $('k-none').hidden = !!it; $('k-none').textContent = !ready() ? 'Loading your photos' : `${fit && heap === 'all' ? 'No line-up is waiting for you.' : 'Nothing is waiting here.'}${left(fit ? 'ask' : 'fit') ? ` There is more under ${fit ? 'Questions' : 'Line-ups'}.` : ''}`;
    $('k-which').hidden = !fit; $('k-foot').hidden = !it; $('k-fit').hidden = !fit; $('k-ask').hidden = fit; modelBox.hidden = !fit; $('k-thumbs').hidden = true; if (!it) { $('k-view').hidden = true; return counts(); }
    if (fit) { $('k-verdict').textContent = verdict(it); $('k-said').textContent = it.status ? `Noted when lined up: ${it.status}` : ''; $('k-said').hidden = !it.status; $('k-said').classList.remove('all'); picture({ photo: id }); } else {
      const seen = [...q.photos.map((photo) => ({ photo })), ...q.pictures.map((asset) => ({ asset }))]; $('k-q').textContent = q.text; $('k-about').textContent = q.about; $('k-about').hidden = !q.about; $('k-link').hidden = !/^https:/.test(q.link); $('k-link').href = q.link;
      $('k-options').replaceChildren(...q.options.map((o) => make('button', { textContent: o, onclick: () => reply(o) }))); picture(seen[0]);
      $('k-thumbs').hidden = seen.length < 2; $('k-thumbs').replaceChildren(...(seen.length < 2 ? [] : seen).map((s, i) => make('button', { ariaLabel: s.photo ? num(photos.get(s.photo)) : `Picture ${i + 1}`, onclick: () => picture(s) }, make('img', { src: blob(s.photo ? photos.get(s.photo).thumb : s.asset), alt: '' }))));
    }
    counts(); lay(); if (fit) { model(); if (!has(id)) make3(id); const n = next(); if (n) { new Image().src = blob(photos.get(n).asset); make3(n); } }
  }
  let on1 = null, shape = [1, 1]; // what is on show: a photo of the map, or a picture that came with a question
  function picture(s) {
    on1 = s?.photo ?? null; const p = on1 && photos.get(on1); $('k-view').hidden = !s; $('k-full').hidden = !p; zoom = { k: 1, x: 0, y: 0 };
    $('k-name').textContent = p ? [[p, ...(tab === 'fit' ? copies(on1).map((e) => e[1]) : [])].map(num).join(' and '), p.year || (p.taken || '').slice(0, 4), p.note].filter(Boolean).join(' · ') : ''; $('k-l-photo').textContent = p && tab === 'ask' ? num(p) : p ? 'Photo' : ''; $('k-l-photo').hidden = !p; if (!s) return;
    for (const i of pics) i.src = blob(p ? p.asset : s.asset); shape = p ? [p.w, p.h] : [3, 2]; lay();
  }
  $('k-pic').onload = () => { const i = $('k-pic'); if (!on1 && i.naturalWidth) { shape = [i.naturalWidth, i.naturalHeight]; lay(); } };
  function counts() { $('k-t-fit').textContent = `Line-ups ${left('fit')}`; $('k-t-ask').textContent = `Questions ${left('ask')}`; $('k-undo').disabled = !done.length || busy; for (const o of $('k-which').options) o.textContent = `${HEAPS[o.value]}: ${groups(o.value).length}`; $('k-which').value = heap; badge(); }
  const badge = () => { const n = left('fit') + left('ask'); $('checking').hidden = !n; $('checking').textContent = `Quick checks: ${n}`; };
  function buttons() { const wait = busy || !ready(); $('k-yes').disabled = wait || !has(cur); for (const b of ['k-no', 'k-send', 'k-dunno']) $(b).disabled = wait; for (const b of [...$('k-reasons').children, ...$('k-options').children]) b.disabled = wait; $('k-skip').disabled = $('k-skip2').disabled = busy; }

  async function put(id, fields) {
    if (!id.startsWith('q:')) { await write(id, fields); asked = null; return; } if (!db) throw new Error('not connected');
    const own = id.slice(2), was = questions.get(own); questions.set(own, { ...was, ...fields }); asked = null; try { await db.doc(`questions/${own}`).update(fields); } catch (e) { questions.set(own, was); asked = null; throw e; }
  }
  async function answer(fields, words) {
    const id = cur, of = known(id), q = id?.startsWith('q:') ? questions.get(id.slice(2)) : null, p = q ?? photos.get(id); if (!of || !p || busy) return; if (!ready()) return say('Not connected yet, so nothing can be saved.');
    const own = [...(q || tab !== 'fit' ? [] : copies(id)), [id, p]], was = own.map(([i, o]) => [i, Object.fromEntries(Object.keys(fields).map((f) => [f, o[f] ?? '']))]), to = next() ?? order[tab].find((i) => i !== id) ?? null; busy = true; buttons();
    try { for (const [i] of own) await put(i, fields); done.push({ id, was, tab, heap }); busy = false; say(q ? words[0].toUpperCase() + words.slice(1) : `${own.map((e) => num(e[1])).reverse().join(' and ')}: ${words}`); if (on && cur === id) { order[tab] = order[tab].filter((i) => i !== id); go(to); } }
    catch (e) { console.warn('checks:', e); say('That did not save. Please try again.'); }
    busy = false; counts(); buttons();
  }
  async function undo() {
    const last = done.at(-1); if (!last || busy) return; busy = true; counts(); buttons();
    try { for (const [i, fields] of last.was) await put(i, fields); done.pop(); tab = last.tab; if (heap !== last.heap) { heap = last.heap; order.fit = []; } sort(); order[tab] = [last.id, ...order[tab].filter((i) => i !== last.id)]; busy = false; go(last.id); say(`${last.id.startsWith('q:') ? 'The question' : num(photos.get(last.id))} is back as it was.`); } catch (e) { console.warn('checks:', e); say('That did not save. Please try again.'); }
    busy = false; counts(); buttons();
  }
  function skip() { const id = cur, to = next(); later = [...later.filter((i) => i !== id), id]; sort(); go(to ?? order[tab][0] ?? null); }
  const no = (why) => { const more = $('k-more').value.trim(); return answer({ checked: 'no', checkedBy: '', checkedAt: '', wrong: [why, more].filter(Boolean).join('. '), wrongAt: new Date().toISOString() }, 'not right. Claude will do it again.'); };
  $('k-reasons').replaceChildren(...WRONG.map((w) => make('button', { textContent: w, onclick: () => no(w) })));
  $('k-other').onclick = () => { if (!$('k-more').value.trim()) return $('k-more').focus(); no(''); };
  $('k-yes').onclick = () => answer({ checked: 'yes', checkedBy: '', checkedAt: '' }, 'looks right.'); $('k-no').onclick = () => { $('k-why').hidden = false; lay(); }; $('k-back').onclick = () => { $('k-why').hidden = true; lay(); };
  const reply = (option) => { const text = [option, $('k-text').value.trim()].filter(Boolean).join('. '); if (!text) { say('Write what you know first, or press “I don’t know”.'); return $('k-text').focus(); } return answer({ answer: text, answeredAt: new Date().toISOString() }, 'answer saved.'); };
  $('k-send').onclick = () => reply('');
  $('k-dunno').onclick = () => answer({ answer: UNSURE, answeredAt: new Date().toISOString() }, 'noted that you don’t know.');
  $('k-skip').onclick = $('k-skip2').onclick = skip; $('k-undo').onclick = undo; $('k-full').onclick = () => close(on1); $('k-shut').onclick = () => close(null);
  $('k-which').replaceChildren(...Object.keys(HEAPS).map((value) => make('option', { value }))); $('k-which').onchange = () => { if (busy) return counts(); heap = $('k-which').value; order.fit = []; cur = null; sort(); go(order.fit[0] ?? null); };
  $('k-said').onclick = () => { $('k-said').classList.toggle('all'); lay(); };
  for (const t of ['fit', 'ask']) $(`k-t-${t}`).onclick = () => { if (tab === t || busy) return; tab = t; cur = null; sort(); go(order[t][0] ?? null); };

  // ---- the two pictures, always the same size and moved together: two fingers zoom both, and one moves them once they are zoomed in. A finger held on the model shows the photo in its place.
  function lay() {
    const v = $('k-view'), [pw, ph] = shape; if (!on || !cur || !v.clientWidth) return; const one = Math.min(v.clientWidth / pw, v.clientHeight / ph), [w, h, side] = tab === 'fit' ? placing(pw, ph, v.clientWidth, v.clientHeight) : [Math.floor(pw * one), Math.floor(ph * one)];
    v.style.flexDirection = side ? 'row' : 'column'; size = [w, h]; for (const b of [$('k-photo'), modelBox]) Object.assign(b.style, { width: `${w}px`, height: `${h}px` }); move();
  }
  function move() {
    const [w, h] = size; zoom.k = Math.min(10, Math.max(1, zoom.k)); zoom.x = Math.min(0, Math.max(w - w * zoom.k, zoom.x)); zoom.y = Math.min(0, Math.max(h - h * zoom.k, zoom.y));
    for (const e of [...pics, modelBox.querySelector('canvas')]) if (e) e.style.transform = `translate(${zoom.x}px,${zoom.y}px) scale(${zoom.k})`;
  }
  const swap = (yes) => { $('k-over').hidden = !yes; $('k-l-model').textContent = yes ? 'Photo' : '3D model, hold to see the photo here'; }; const downs = new Map(); let holding = 0;
  const local = (e) => { const b = e.currentTarget.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const letGo = (e) => { downs.delete(e.pointerId); clearTimeout(holding); swap(false); };
  for (const b of [$('k-photo'), modelBox]) {
    b.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; b.setPointerCapture(e.pointerId); downs.set(e.pointerId, local(e)); clearTimeout(holding); if (downs.size > 1) swap(false); else if (b === modelBox && has(cur)) holding = setTimeout(() => swap(true), 130); });
    b.addEventListener('pointermove', (e) => {
      const was = downs.get(e.pointerId); if (!was) return; const now = local(e), two = [...downs].find(([i]) => i !== e.pointerId)?.[1];
      if (two) { const far = (a) => Math.hypot(a[0] - two[0], a[1] - two[1]) || 1, k = Math.min(10, Math.max(1, zoom.k * far(now) / far(was))), f = k / zoom.k, a = [(was[0] + two[0]) / 2, (was[1] + two[1]) / 2], c = [(now[0] + two[0]) / 2, (now[1] + two[1]) / 2]; zoom = { k, x: c[0] - (a[0] - zoom.x) * f, y: c[1] - (a[1] - zoom.y) * f }; } else { if (zoom.k > 1 && Math.hypot(now[0] - was[0], now[1] - was[1]) > 1) clearTimeout(holding); zoom.x += now[0] - was[0]; zoom.y += now[1] - was[1]; }
      downs.set(e.pointerId, now); move();
    });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, letGo); b.addEventListener('contextmenu', (e) => e.preventDefault());
    b.addEventListener('wheel', (e) => { e.preventDefault(); const [x, y] = local(e), k = Math.min(10, Math.max(1, zoom.k * Math.exp(-e.deltaY / 400))), f = k / zoom.k; zoom = { k, x: x - (x - zoom.x) * f, y: y - (y - zoom.y) * f }; move(); }, { passive: false });
  }
  new ResizeObserver(lay).observe($('k-view'));
  const room = () => { if (on && window.visualViewport) box.style.height = `${visualViewport.height}px`; }; window.visualViewport?.addEventListener('resize', room); // clear of the keyboard

  function open(at) { if (on) return; on = true; if (at) tab = at; box.hidden = false; document.body.classList.add('checking'); room(); cur = null; sort(); if (!at && !order[tab].length && left(tab === 'fit' ? 'ask' : 'fit')) { tab = tab === 'fit' ? 'ask' : 'fit'; sort(); } go(order[tab][0] ?? null); }
  function close(id) {
    if (!on) return; on = false; box.hidden = true; document.body.classList.remove('checking'); Object.assign($('world').style, { width: '', height: '' }); stills.clear(); modelBox.querySelector('canvas')?.remove();
    line = line.then(() => { if (!on) return shut(id); }, () => shut(id)); // once the picture being made is out of the way
  }
  // Anything saved, here or by another: the counts follow, a photo lined up afresh is drawn again, and one that has gone or been settled elsewhere makes way.
  function changed() {
    asked = null; if (!on) return badge(); if (busy) return; if (cur && waits[tab](cur)) { sort(); counts(); buttons(); if (tab === 'fit' && !has(cur) && shows !== keyOf(photos.get(cur)) + cur) { shows = keyOf(photos.get(cur)) + cur; model(); make3(cur); } return; }
    const to = cur && next(); cur = null; sort(); go(to && order[tab].includes(to) ? to : order[tab][0] ?? null);
  }
  const listen = (store) => { db = store; db.collection('questions').onSnapshot((snap) => { questions.clear(); for (const d of snap.docs) questions.set(d.id, d.data()); changed(); }, (e) => console.warn('questions:', e)); };
  return { open, changed, listen, get tab() { return tab; }, get on() { return on; } };
}
