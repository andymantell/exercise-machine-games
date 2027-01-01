// The photo map: Scilly on one side, a photograph on the other, and lines between them.
// Saved in the page's own store: photos/<id> { asset, thumb, w, h, name, bytes, year, note, credit, link, taken, time, at, view, shot }, view being the
// 3D view that Andy lined the whole photo up with { eye, angle }, shot what the file says of the camera (camera.js) (docs/photo-map.md)
// and links/<photo>_<thing> { photo, thing, label, x, y, note, at }, x and y as fractions of the photo's width and height,
// covers/<photo>, the buildings each lined-up photo shows, worked out by covers.py (covers.js),
// comments/<id>, conversations with Claude (comments.js), and reviews/<id>, the places waiting for Andy to look over (reviews.js). The 3D view is world.js.
import './squeezed.js';
import { arrow, crop, turnBack, twinOf, wantK } from './marks.js';
import { BEACHES, ISLANDS } from './beaches.js';
import { roads as ROADS } from './roads.json';
import { angleOf, googleMaps, holds, levelWords, paneAngle, photoAngle, readCamera, seaOf, tideOf, tideWords, toGame } from './camera.js';
import { createChecks, doubtOf, verdict } from './checks.js';
import { createComments } from './comments.js';
import { gather, reach, sidesOf, tally, words } from './covers.js';
import { readPlace } from './places.js';
import { createReviews } from './reviews.js';
import { because, better, GRADES, gradeOf as graded, listOf } from './grades.js';
import built from './built.json';
import guesses from '../guesses.json';
import { NUMBERS, PHOTOS, whole } from './whole.js';
{
const $ = (id) => document.getElementById(id);
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const canvas = document.querySelector('canvas'), g = canvas.getContext('2d'), stage = $('stage'), pic = $('pic'), work = $('work');
const BIG = 0.05, SMALL = 0.3;  // how far in the map must be, in pixels a metre, for the landmarks and the other places to show
const SEEN = 4;                 // per cent of the compass a building must be seen from to count as seen from the water
const OLD = 1995;               // up to this year a photo counts as an old one
const HOW = { built, made: new Set(__MADE__), guesses: new Set(guesses) }; // __MADE__: the buildings made by hand as this page was built (vite.config.js)
const photos = new Map(), links = new Map(), covers = new Map(), things = new Map();
let covered = new Map();        // by building, the photos that show it, the clearest first
let map = null, db = null, assets = null, ready = false;
let cur = null, sel = null, wait = null, active = null, spotting = false, drag = null, undos = [];
const view = { x: 900, z: -3300, k: 0.09 }, shot = { x: 0, y: 0, k: 1, fit: 1 };
let returning = false;
try { returning = !!localStorage.view; Object.assign(view, JSON.parse(localStorage.view || '{}')); } catch { /* private window */ }

// ---- what a thing is
const spotAt = (id) => { const [, x, z] = id.split(':').map(Number); return { i: id, n: '', k: 'spot', c: [x, z], r: [], s: 100, a: -1 }; };
const thing = (id) => things.get(id) || (id.startsWith('spot:') ? spotAt(id) : null);
const called = (t) => t.n || (t.k === 'spot' ? 'A place you marked' : t.k ? t.k[0].toUpperCase() + t.k.slice(1) : 'Building');
const of = (photo) => [...links.values()].filter((l) => l.photo === photo && thing(l.thing)).sort((a, b) => a.at - b.at);
// A line stands for a photo that has not been lined up, or not worked out yet; after that it is what the photo shows that counts.
const linked = () => new Set([...links.values()].filter((l) => photos.has(l.photo) && !covers.has(l.photo)).map((l) => l.thing));
const showing = (id) => [...new Set([...(covered.get(id) || []).map((c) => c.photo), ...[...links.values()].filter((l) => l.thing === id && photos.has(l.photo)).map((l) => l.photo)])];
const yearOf = (p) => +(/\b(1[89]|20)\d\d\b/.exec(p?.year || p?.taken || '') || [0])[0]; // Andy's, or else the file's
const num = (p) => (p?.no ? `P${p.no}` : ''); // what a photo is called in the chat: given once, and it never changes
const list = () => [...photos.entries()].sort((a, b) => b[1].at - a[1].at);
const gradeOf = (t) => graded(t, covered.get(t.i), HOW), gradeName = (g) => GRADES.find((o) => o.key === g).name; // how it was made (grades.js)
const badge = (t) => { const g = gradeOf(t); return g ? make('span', { className: `grade ${g}`, textContent: gradeName(g) }) : ''; };
const numOf = (id) => num(photos.get(id)), waits = (t) => !!better(t, gradeOf(t), covered.get(t.i), HOW, numOf); // a close photo has come that it was not made from
const rests = (t) => because(t, gradeOf(t), covered.get(t.i), HOW, numOf, [...links.values()].filter((l) => l.thing === t.i && photos.has(l.photo)).map((l) => l.photo));
// What is good and bad about a building in the game, the worst first. One made by hand has only what its grade rests on: what is known of the rest (`h`) is about the plain block that stood there before.
function why(t) {
  const g = gradeOf(t); if (!g) return [t.k === 'quay' ? 'Traced off the laser survey.' : 'The game leaves this one out.'];
  if (g !== 'plain' || !t.h) return [rests(t)];
  const [wall, cover, roof] = t.h, seen = t.v ? `${t.v[1]} m away in ${map.views[t.v[0]].startsWith('Aerial') ? 'an' : 'the 360 at'} ${map.views[t.v[0]].replace('Aerial', 'aerial')}` : '', out = [rests(t)];
  if (roof === -2) out.push('The 2023 laser survey found nothing standing here. Is it gone, or newer than that?');
  else if (roof > 0.6) out.push(`Its roof is about ${roof} m off the laser survey.`);
  if (!wall && !cover) out.push('Walls and roof covering are guesses.');
  else if (!wall) out.push('Walls are a guess.'); else if (!cover) out.push('Roof covering is a guess.');
  if (t.w) out.push(`The game has no match for its ${t.w}.`);
  const read = [wall && 'Walls', cover && 'roof'].filter(Boolean).join(' and ');
  if (read) out.push(`${read[0].toUpperCase() + read.slice(1)} read off ${[wall, cover].includes(2) ? seen : 'a photograph'}.`);
  if (roof === -1) out.push('Too small for the laser survey to show its height.');
  return out;
}
let toastTimer;
function toast(text, stay) { $('toast').textContent = text; $('toast').hidden = false; clearTimeout(toastTimer); if (!stay) toastTimer = setTimeout(() => { $('toast').hidden = true; }, 5000); }
const failed = (e) => toast(e?.code === 'quota_exceeded' ? 'The store is full, so that was not saved.' : `That was not saved: ${e?.message || 'no answer'}. Try again.`);

// ---- where each photo was taken: lined up, or else as its file says
const small = new Map(); // thumbnails drawn on the map
let hung = true;
// Andy's own line-up is rough until Claude has fitted it: `by` says whose it is, and a view from before that with no status is Andy's
const byAndy = (p) => !!p.view && (p.view.by ? p.view.by === 'you' : !p.status);
// How much of a photo's detail is in the model: Claude's own record, `used` (none, some, most) with `left`, what is still to take from it
const USED = { none: 'Not used yet', some: 'Partly used', most: 'Used' }, usedOf = (p) => (USED[p.used] ? p.used : 'none');
// Incidental detail, checked on its own: the boats pulled up, stored kayaks, benches and signs that make a place look lived in. `extras` (none, some, done) with `seen`, what is there
const EXTRAS = { none: 'Incidental detail not checked yet', some: 'Incidental detail still to bring in', done: 'Incidental detail done' }, extrasOf = (p) => (EXTRAS[p.extras] ? p.extras : 'none');
// Whether a photo is lined up. One that isn't is waiting, and stays in the list as waiting until it is: Claude lines it up before building what it shows. Boats on their own and photos set aside have no place to find
const PLACED = { good: 'Lined up', rough: 'Roughly lined up', wait: 'Waiting to be lined up', none: 'Reference only' };
const placedOf = (p) => (p.view ? (byAndy(p) || /rough/i.test(p.status || '') ? 'rough' : 'good') : /^(boat reference|set aside)/i.test(p.status || '') ? 'none' : 'wait');
// The rough ones by whose they are (Andy, 2026-12-30): Claude's wait for Andy to look at, until the button "Looks right" sets `checked`; Andy's and those looked at wait for Claude to fit exactly
// `queue`, set by Claude when it goes over its rough ones again (Andy, 2026-12-30): `again` for one it has redone, for Andy to double-check, and `stuck` for one it can't manage. Both end when Andy says it looks right or places it. `checked` is `no` where Andy said it is not right (checks.js): Claude's to do again
const pileOf = (p) => { const s = placedOf(p); return s === 'none' ? s : byAndy(p) ? 'you' : p.view && p.checked === 'yes' && p.checkedBy === 'claude' ? 'passed' : p.view && p.checked === 'yes' ? (s === 'rough' ? 'right' : s) : p.view && p.checked === 'no' ? 'wrong' : p.queue === 'stuck' ? 'stuck' : p.queue === 'again' && p.view ? 'again' : s === 'rough' ? 'claude' : s; };
const PILES = { ...PLACED, again: 'Redone by Claude, for you to double-check', stuck: 'Needs your help: Claude is stuck on it', you: 'Roughly lined up by you', claude: 'Roughly lined up by Claude', right: 'Roughly lined up, and you said it looks right', passed: 'Approved by Claude, not by you', wrong: 'You said this is not right, for Claude to do again' };
const linedWords = (p) => (p.view ? PILES[pileOf(p)].replace(/^./, (a) => a.toLowerCase()) : '');
// A copy that may only be kept until a day, `keep_until`, comes first in the piles still to work through
const goes = (p) => (p.keep_until && !['good', 'none', 'passed'].includes(pileOf(p)) ? `copy goes ${new Date(`${p.keep_until}T12:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : '');
const kept = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage[k] || 'null'); localStorage[k] = JSON.stringify(v); } catch { /* no store */ } return null; };
// Photos kept only for reference stay out of the list, off the map, and out of the previous and next buttons, until ticked. A list that is about them, or about comments still to read, shows them anyway.
const refs = $('refs'); refs.checked = !!kept('refs'); refs.onchange = () => { kept('refs', refs.checked); photosAt = null; hang3(); draw(); home(); };
const listed = (p) => refs.checked || placedOf(p) !== 'none';
const taken = () => photosAt ??= list().filter(([, p]) => listed(p)).flatMap(([id, p]) => { const at = p.view?.eye ?? p.shot?.at; return at ? [{ id, p, x: at[0], z: p.view ? at[2] : at[1], way: p.view ? Math.atan2(at[3] - at[0], at[5] - at[2]) : p.shot.face === undefined ? null : Math.PI - p.shot.face * Math.PI / 180 }] : []; });
let photosAt = null, heaps = [];
function thumb(id, p) {
  let i = small.get(id); if (i?.of === p.thumb) return i; i = new Image(); i.of = p.thumb; i.onload = draw; i.src = blob(p.thumb); small.set(id, i); return i;
}
// Those that would lie on each other are one heap, with how many there are.
function paintPhotos(W, H, face) {
  heaps = []; if (!hung) return; const s = Math.min(46, Math.max(30, 30 + 40 * view.k));
  for (const t of taken()) {
    const x = sx(t.x), y = sy(t.z), on = heaps.find((h) => Math.abs(h.x - x) < s * 0.9 && Math.abs(h.y - y) < s * 0.7);
    if (on) { on.all.push(t); if (t.id === cur) on.top = t; } else heaps.push({ x, y, all: [t], top: t });
  }
  for (const h of heaps) {
    const { x, y, top: { id, p, way }, all } = h, w = p.w > p.h ? s : s * p.w / p.h, t = p.w > p.h ? s * p.h / p.w : s; h.w = w / 2 + 3; h.h = t / 2 + 3;
    if (x < -s || y < -s || x > W + s || y > H + s) continue;
    if (way !== null && all.length === 1) { g.beginPath(); g.moveTo(x, y); g.arc(x, y, s * 1.25, Math.PI / 2 - way - 0.4, Math.PI / 2 - way + 0.4); g.closePath(); g.globalAlpha = 0.6; g.fillStyle = '#ffd400'; g.fill(); g.globalAlpha = 1; g.lineWidth = 1; g.strokeStyle = '#111'; g.stroke(); }
    g.fillStyle = id === cur ? '#ffd400' : '#fff'; g.fillRect(x - w / 2 - 2, y - t / 2 - 2, w + 4, t + 4); g.lineWidth = 1; g.strokeStyle = '#111'; g.strokeRect(x - w / 2 - 2.5, y - t / 2 - 2.5, w + 5, t + 5);
    const i = thumb(id, p); if (i.complete && i.naturalWidth) g.drawImage(i, x - w / 2, y - t / 2, w, t); else { g.fillStyle = paint.soft; g.fillRect(x - w / 2, y - t / 2, w, t); }
    if (all.length > 1) { g.beginPath(); g.arc(x + w / 2, y - t / 2, 10, 0, 7); g.fillStyle = paint.have; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = paint.deep; g.font = `700 12px ${face}`; g.fillText(all.length, x + w / 2, y - t / 2 + 1); }
  }
}
const heapAt = (x, y) => heaps.findLast((h) => Math.abs(h.x - x) < h.w && Math.abs(h.y - y) < h.h);
function openHeap(h) { // one photo opens; several are zoomed in on, or taken in turn when they are at one place
  const xs = h.all.map((t) => t.x), zs = h.all.map((t) => t.z), wide = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs));
  if (h.all.length > 1 && wide > 12) { const r = wide * 0.15; return fly(Math.min(...xs) - r, Math.min(...zs) - r, Math.max(...xs) + r, Math.max(...zs) + r); }
  openAt(h.all[(h.all.findIndex((t) => t.id === cur) + 1) % h.all.length].id);
}
const openAt = (id) => { open(id); if (!photos.get(id).view) lineup(id); }; // not lined up yet: started from where its file says
let beachy = true; const HASBEACH = new Set(BEACHES.map((b) => b[0].toLowerCase().replace(/ beach$/, ''))), isBeach = (n) => HASBEACH.has(n.toLowerCase().replace(/ beach$/, '')) || ['porth cressa', 'porth loo', 'popplestones', "thomas' porth or shark's pit"].includes(n.toLowerCase());
const hang3 = () => { if (!world || checks.on) return; world.photos(taken().map(({ id, p }) => ({ id, src: blob(p.thumb), eye: p.view?.eye ?? world.guess(p.shot), name: num(p), deg: angleIn(p), shape: p.w / p.h }))); world.hang(hung && !laid); };

// ---- the map
const css = (name) => { const p = make('i'); p.style.color = `var(--${name})`; document.body.append(p); const c = getComputedStyle(p).color; p.remove(); return c; };
let paint = {}, shapes = null, groups = {};
const repaint = () => { for (const n of ['deep', 'shoal', 'dry', 'land', 'road', 'edge', 'ink', 'soft', 'miss', 'have', 'part', 'other', 'hid', 'plain', 'guess', 'far', 'near']) paint[n] = css(n); draw(); };
const ring = (path, r, s) => { for (let i = 0; i < r.length; i += 2) path[i ? 'lineTo' : 'moveTo'](r[i] / s, r[i + 1] / s); path.closePath(); };
// have: a wall clear enough for its windows. part: only its colours, its shape or its roof. other: read off a 360. miss: nothing. hid: nothing, and no boat sees it.
const STATES = ['hid', 'other', 'miss', 'part', 'have'];
const stateOf = (t, had) => ({ clear: 'have', part: 'part' })[reach(covered.get(t.i))] || (had.has(t.i) ? 'have' : t.d ? 'other' : t.s >= SEEN ? 'miss' : 'hid');
// The walls of a building that no photo shows, though one shows the rest of it.
function bareWalls(t, path) {
  const none = sidesOf(t, covered.get(t.i)).none, names = ['north', 'east', 'south', 'west']; if (!none.length) return;
  for (const q of t.r) {
    let turn = 0; const n = q.length, at = (i) => [q[i % n] / 10, q[(i + 1) % n] / 10];
    for (let i = 0; i < n; i += 2) { const [a, b] = at(i), [c, d] = at(i + 2); turn += a * d - c * b; }
    for (let i = 0; i < n; i += 2) {
      const [a, b] = at(i), [c, d] = at(i + 2), out = Math.sign(turn), side = (Math.round(Math.atan2((d - b) * out, (c - a) * out) / (Math.PI / 2)) + 4) % 4;
      if (none.includes(names[side])) { path.moveTo(a, b); path.lineTo(c, d); }
    }
  }
}
function sortThings() {
  if (!map) return;
  covered = gather(covers, photos);
  const had = linked();
  groups = Object.fromEntries(STATES.map((s) => [s, []]));
  for (const a of map.areas) Object.assign(a, { all: 0, got: 0, part: 0, old: new Set() });
  for (const t of map.things) {
    const s = stateOf(t, had), a = map.areas[t.a];
    groups[s].push(t);
    if (t.s >= SEEN) { a.all++; if (s === 'have') a.got++; else if (s !== 'miss') a.part++; }
  }
  for (const l of links.values()) { const t = things.get(l.thing), y = yearOf(photos.get(l.photo)); if (t && y && y <= OLD) map.areas[t.a].old.add(l.photo); }
  for (const p of map.places) p.had = [...links.values()].some((l) => l.thing === p.i && photos.has(l.photo)) || covered.has(p.i);
  groups.paths = {};
  for (const s of STATES) { const p = groups.paths[s] = new Path2D(); for (const t of groups[s]) for (const r of t.r) ring(p, r, 10); }
  groups.grades = Object.fromEntries(['hid', ...GRADES.map((g) => g.key)].map((k) => [k, []])); for (const t of map.things) groups.grades[gradeOf(t) ?? 'hid'].push(t); // the same buildings by how they were made
  groups.gradePaths = Object.fromEntries(Object.entries(groups.grades).map(([k, own]) => { const p = new Path2D(); for (const t of own) for (const r of t.r) ring(p, r, 10); return [k, p]; }));
  groups.bare = new Path2D(); for (const s of ['have', 'part']) for (const t of groups[s]) if (covered.has(t.i)) bareWalls(t, groups.bare);
}
const sx = (x) => (x - view.x) * view.k + canvas.clientWidth / 2, sy = (z) => (z - view.z) * view.k + canvas.clientHeight / 2;
const wx = (x) => (x - canvas.clientWidth / 2) / view.k + view.x, wz = (y) => (y - canvas.clientHeight / 2) / view.k + view.z;
let queued = false;
const draw = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; paintMap(); paintWires(); }); } };
function label(text, x, y, color, font, boxes) {
  g.font = font; const w = g.measureText(text).width / 2 + 4, h = 10;
  if (boxes.some((b) => Math.abs(b[0] - x) < b[2] + w && Math.abs(b[1] - y) < b[3] + h)) return false;
  boxes.push([x, y, w, h]); g.lineWidth = 4; g.strokeStyle = paint.deep; g.strokeText(text, x, y); g.fillStyle = color; g.fillText(text, x, y); return true;
}
// A road's name, letter by letter along it: near its middle, or wherever else it is straight enough and free, and again further along a long one. r: a row of roads.json
function along([name, , ...r], font, boxes, W, H) {
  const at = [], far = [0]; for (let i = 0; i < r.length; i += 2) { at.push([sx(r[i]), sy(r[i + 1])]); const n = at.length - 1; if (n) far.push(far[n - 1] + Math.hypot(at[n][0] - at[n - 1][0], at[n][1] - at[n - 1][1])); }
  if (!at.some(([x, y], i) => i && Math.max(x, at[i - 1][0]) > 0 && Math.min(x, at[i - 1][0]) < W && Math.max(y, at[i - 1][1]) > 0 && Math.min(y, at[i - 1][1]) < H)) return;
  g.font = font; const long = far.at(-1), wide = [...name].map((c) => g.measureText(c).width), w = wide.reduce((a, b) => a + b, 0); if (long < w + 8) return;
  const on = (d) => { let i = 1; while (i < far.length - 1 && far[i] < d) i++; const [a, b] = [at[i - 1], at[i]], t = (d - far[i - 1]) / (far[i] - far[i - 1] || 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const share = Math.max(1, Math.floor(long / 600)), each = long / share; if (share > 200) return;
  for (let n = 0; n < share; n++) for (const f of [0.5, 0.35, 0.65, 0.2, 0.8]) {
    const from = Math.min(long - w - 2, Math.max(2, each * (n + f) - w / 2)), a = on(from), z = on(from + w), back = z[0] < a[0], put = []; if (Math.min(a[0], z[0]) < 4 || Math.max(a[0], z[0]) > W - 4 || Math.min(a[1], z[1]) < 4 || Math.max(a[1], z[1]) > H - 4) continue;
    let d = 0, ok = true; for (const c of wide) { const u = back ? from + w - d : from + d, v = back ? u - c : u + c, p = on(u), q = on(v), turn = Math.atan2(q[1] - p[1], q[0] - p[0]); if (put.length) { const by = Math.abs(turn - put.at(-1)[2]); if (Math.min(by, 2 * Math.PI - by) > 0.5) ok = false; } put.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, turn]); d += c; }
    if (!ok || put.some(([x, y]) => boxes.some((b) => Math.abs(b[0] - x) < b[2] + 5 && Math.abs(b[1] - y) < b[3] + 8))) continue;
    for (const [x, y] of put) boxes.push([x, y, 5, 8]);
    g.lineWidth = 4; g.strokeStyle = paint.deep; g.fillStyle = paint.ink; for (const pen of ['strokeText', 'fillText']) put.forEach(([x, y, turn], i) => { g.save(); g.translate(x, y); g.rotate(turn); g[pen](name[i], 0, 0); g.restore(); });
    break;
  }
}
function paintMap() {
  const W = canvas.clientWidth, H = canvas.clientHeight, d = devicePixelRatio || 1;
  if (!W || !map) return;
  if (canvas.width !== Math.round(W * d) || canvas.height !== Math.round(H * d)) { canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); }
  const k = view.k, world = () => g.setTransform(d * k, 0, 0, d * k, d * (W / 2 - view.x * k), d * (H / 2 - view.z * k));
  g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = paint.deep; g.fillRect(0, 0, W, H);
  world();
  g.fillStyle = paint.shoal; g.fill(shapes.shoal, 'evenodd');
  g.fillStyle = paint.dry; g.fill(shapes.dry, 'evenodd');
  g.fillStyle = paint.land; g.fill(shapes.land); g.lineWidth = 1 / k; g.strokeStyle = paint.edge; g.stroke(shapes.land);
  if (patched) { const [x, z, size] = seen.box; g.imageSmoothingEnabled = false; g.drawImage(seen.picture, x, z, size, size); g.imageSmoothingEnabled = true; }
  g.strokeStyle = paint.road; g.lineJoin = 'round';
  if (k > 0.25) { g.lineWidth = Math.max(1.6, 1 / k); g.stroke(shapes.paths); }
  g.lineWidth = Math.max(4.5, 1.5 / k); g.stroke(shapes.roads);
  if (k > 0.35) {
    const paths = pinned ? groups.gradePaths : groups.paths; for (const s in paths) { g.fillStyle = paint[s]; g.fill(paths[s]); }
    if (k > 1) { g.lineWidth = 0.8 / k; g.strokeStyle = paint.ink; for (const s in paths) g.stroke(paths[s]); } if (k > 1 && !pinned) { g.lineWidth = 3.5 / k; g.strokeStyle = paint.miss; g.stroke(groups.bare); }
  } else {
    g.setTransform(d, 0, 0, d, 0, 0);
    const r = Math.max(2.2, 9 * k);
    for (const s of pinned ? Object.keys(groups.grades) : STATES) { g.fillStyle = paint[s]; for (const t of pinned ? groups.grades[s] : groups[s]) g.fillRect(sx(t.c[0]) - r / 2, sy(t.c[1]) - r / 2, r, r); }
  }
  const lit = [...new Set([sel, hover, active && links.get(active)?.thing].filter(Boolean))];
  world();
  for (const id of lit) { if (!thing(id)?.r) continue; const p = new Path2D(); for (const r of thing(id)?.r || []) ring(p, r, 10); g.fillStyle = '#ffd400'; g.fill(p); g.lineWidth = 2.5 / k; g.strokeStyle = '#111'; g.stroke(p); }
  g.setTransform(d, 0, 0, d, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const boxes = [], face = "'Alegreya Sans',Optima,sans-serif";
  const marks = new Map([...links.values()].filter((l) => l.thing.startsWith('spot:') && photos.has(l.photo)).map((l) => [l.thing, l]));
  if (sel?.startsWith('spot:')) marks.set(sel, null);
  for (const [id] of marks) { const t = spotAt(id), x = sx(t.c[0]), y = sy(t.c[1]); g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x + 9, y); g.lineTo(x, y + 9); g.lineTo(x - 9, y); g.closePath(); g.fillStyle = lit.includes(id) ? '#ffd400' : paint.have; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#111'; g.stroke(); }
  for (const p of map.places) { // a diamond for a landmark or a sea mark, a ring for the rest
    const x = sx(p.c[0]), y = sy(p.c[1]); if (k < (p.big ? BIG : SMALL) || x < -9 || y < -9 || x > W + 9 || y > H + 9) continue;
    const r = p.big ? 7 : 4, on = lit.includes(p.i); g.beginPath();
    if (p.big) { g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); } else g.arc(x, y, on ? 7 : r, 0, 7);
    g.fillStyle = on ? '#ffd400' : p.had ? paint.have : p.big ? paint.ink : paint.deep; g.fill(); g.lineWidth = 1.5; g.strokeStyle = p.big ? paint.deep : paint.ink; g.stroke();
  }
  if (cur) for (const l of of(cur)) { // where each arrow ends
    if (!arrows && l.id !== active) continue; const t = thing(l.thing), x = sx(t.c[0]), y = sy(t.c[1]);
    g.beginPath(); g.arc(x, y, 5, 0, 7); g.fillStyle = l.id === active ? '#ffd400' : paint.have; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#fff'; g.stroke(); boxes.push([x, y, 7, 7]);
  }
  if (beachy) for (const [n, bx, bz, size] of ISLANDS) { const x = sx(bx), y = sy(bz); if (k > [9, 0.03, 0.1, 0.3][size] && x > 0 && y > 0 && x < W && y < H) label(n, x, y, paint.ink, `700 ${size === 1 ? 21 : 16}px ${face}`, boxes); }
  if (beachy && k < 1.3) for (const a of map.areas) { if (a.c && a.key !== 'lights') label(W < 480 ? `${a.name.split(',')[0]} ${a.got}/${a.all}` : `${a.name}  ${a.got}/${a.all}`, sx(a.c[0]), sy(a.c[1]) - 12, a.got < a.all ? paint.miss : paint.have, `700 15px ${face}`, boxes); }
  if (beachy) for (const r of ROADS) if (k > (r[1] ? 0.3 : 0.7)) along(r, `500 14px ${face}`, boxes, W, H);
  if (beachy && k > 1.6) for (const t of map.things) { if (!t.n) continue; const x = sx(t.c[0]), y = sy(t.c[1]); if (x > 0 && y > 0 && x < W && y < H) label(t.n, x, y + (boxes.length && cur ? 18 : 0), paint.ink, `500 14px ${face}`, boxes); }
  if (beachy) for (const [n, bx, bz] of BEACHES) { const x = sx(bx), y = sy(bz); if (k > 0.2 && x > 0 && y > 0 && x < W && y < H) label(n, x, y, '#0b5a8a', `700 15px ${face}`, boxes); }
  if (beachy) for (const big of [1, 0]) if (k > (big ? 0.12 : 0.45)) for (const p of map.places) { if (!!p.big !== !!big || isBeach(p.n) || p.k === 'island') continue; const x = sx(p.c[0]), y = sy(p.c[1]); if (x > 0 && y > 0 && x < W && y < H) label(p.n, x, y + 16, big ? paint.ink : paint.soft, `${big ? 700 : 500} 14px ${face}`, boxes); }
  paintPhotos(W, H, face);
  const step = [5, 10, 20, 50, 100, 200, 500, 1000, 2000].find((v) => v * k > 60) || 2000;
  g.lineWidth = 2; g.strokeStyle = paint.ink; g.beginPath(); g.moveTo(W - 14, H - 14); g.lineTo(W - 14 - step * k, H - 14); g.stroke(); g.font = `500 14px ${face}`; g.fillStyle = paint.ink; g.fillText(step < 1000 ? `${step} m` : `${step / 1000} km`, W - 14 - step * k / 2, H - 25);
}
const inside = (r, x, z) => { let on = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) on = !on; return on; };
function pick(px, py, slack) {
  const x = wx(px) * 10, z = wz(py) * 10, near = slack / view.k * 10; let best = null, least = near;
  const by = (t, r) => Math.hypot(t.c[0] * 10 - x, t.c[1] * 10 - z) < r / view.k * 10;
  if (sel && !things.get(sel)?.r && by(thing(sel), 14)) return sel; // the one chosen can be dragged from at any size
  if (sel && view.k < 1 && by(thing(sel), 14)) return sel;
  for (const p of map.places) if (p.big && view.k > BIG && by(p, 11)) return p.i;
  for (const l of links.values()) if (l.thing.startsWith('spot:')) { const t = spotAt(l.thing); if (Math.hypot(t.c[0] * 10 - x, t.c[1] * 10 - z) < 11 / view.k * 10) return l.thing; }
  for (const t of map.things) {
    if (Math.abs(t.c[0] * 10 - x) > 900 || Math.abs(t.c[1] * 10 - z) > 1300) continue;
    for (const r of t.r) {
      if (inside(r, x, z)) return t.i;
      for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
        const dx = r[i] - r[j], dz = r[i + 1] - r[j + 1], u = Math.max(0, Math.min(1, ((x - r[j]) * dx + (z - r[j + 1]) * dz) / (dx * dx + dz * dz || 1)));
        const far = Math.hypot(r[j] + u * dx - x, r[j + 1] + u * dz - z); if (far < least) { least = far; best = t.i; }
      }
    }
  }
  if (!best && view.k > SMALL) for (const p of map.places) if (!p.big && by(p, 9)) return p.i;
  return view.k < 0.5 ? null : best;
}
function zoom(f, px = canvas.clientWidth / 2, py = canvas.clientHeight / 2) {
  const x = wx(px), z = wz(py); view.k = Math.min(14, Math.max(0.035, view.k * f));
  view.x = x - (px - canvas.clientWidth / 2) / view.k; view.z = z - (py - canvas.clientHeight / 2) / view.k; moved();
}
let keep; const moved = () => { panned = true; draw(); clearTimeout(keep); keep = setTimeout(() => { try { localStorage.view = JSON.stringify(view); } catch { /* no store */ } }, 400); };
function fly(x0, z0, x1, z1) {
  const W = canvas.clientWidth || 700, H = canvas.clientHeight || 700, from = { ...view }, to = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, k: Math.min(5, Math.max(0.035, Math.min(W * 0.8 / Math.max(20, x1 - x0), H * 0.72 / Math.max(20, z1 - z0)))) };
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { Object.assign(view, to); return moved(); }
  const t0 = performance.now(); flying = t0;
  (function go(t) { if (flying !== t0) return; const u = Math.min(1, Math.max(0, (t - t0) / 450)), e = u * u * (3 - 2 * u); view.k = from.k * (to.k / from.k) ** e; view.x = from.x + (to.x - from.x) * e; view.z = from.z + (to.z - from.z) * e; moved(); if (u < 1) requestAnimationFrame(go); })(t0);
}
let flying = 0;
const flyTo = (list, pad = 40) => { if (list.length && shown && world) { const x = list.map((t) => t.c[0]).sort((a, b) => a - b), z = list.map((t) => t.c[1]).sort((a, b) => a - b), mid = list.length >> 1; if (list.length === 1) world.look(list[0].i, list[0].c); else world.goto(x[mid], z[mid], Math.min(900, Math.max(80, x.at(-1) - x[0], z.at(-1) - z[0]) * 0.9)); }
  if (list.length) fly(Math.min(...list.map((t) => t.c[0])) - pad, Math.min(...list.map((t) => t.c[1])) - pad, Math.max(...list.map((t) => t.c[0])) + pad, Math.max(...list.map((t) => t.c[1])) + pad); };

// Fingers and mouse on the map. With a photo open, a drag from a building or a named place is a line. From anywhere else it
// moves the map, until it gets to the photo: then it is a line from where it began, and the map goes back.
let hover = null; const down = new Map(); let hold = null;
const local = (e, el) => { const b = el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
canvas.addEventListener('pointerdown', (e) => {
  if (!map) return; flying = 0; const p = local(e, canvas); down.set(e.pointerId, p);
  try { canvas.setPointerCapture(e.pointerId); } catch { /* gone already */ }
  if (down.size > 1) { hold = null; endDrag(); return; }
  hold = { p, last: p, hit: spotting ? null : pick(...p, e.pointerType === 'mouse' ? 3 : 10), moved: false, touch: e.pointerType !== 'mouse', from: { x: view.x, z: view.z }, at: `spot:${Math.round(wx(p[0]))}:${Math.round(wz(p[1]))}` };
});
canvas.addEventListener('pointermove', (e) => {
  const p = local(e, canvas);
  if (!down.size) { const heap = map && !spotting && heapAt(...p), h = map && !spotting && !heap ? pick(...p, 3) : null; canvas.className = h || heap ? 'hit' : ''; const tip = h ? called(thing(h)) : heap ? heap.all.map((t) => num(t.p)).join(', ') : ''; if (canvas.title !== tip) canvas.title = tip; if (h !== hover) { hover = h; draw(); } return; }
  if (!down.has(e.pointerId)) return;
  if (down.size === 2) {
    const [a, b] = [...down.values()], was = Math.hypot(a[0] - b[0], a[1] - b[1]), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    down.set(e.pointerId, p); const [c, f] = [...down.values()], now = Math.hypot(c[0] - f[0], c[1] - f[1]), m = [(c[0] + f[0]) / 2, (c[1] + f[1]) / 2];
    view.x -= (m[0] - mid[0]) / view.k; view.z -= (m[1] - mid[1]) / view.k; zoom(now / (was || 1), ...m); return;
  }
  down.set(e.pointerId, p); if (!hold) return;
  if (!hold.moved && Math.hypot(p[0] - hold.p[0], p[1] - hold.p[1]) < 6) return;
  if (!hold.moved) { hold.moved = true; if (hold.hit && cur && ready) { choose(hold.hit); drag = { id: hold.hit, touch: hold.touch }; } }
  if (cur && ready && !hold.hit) {
    const b = box(), over = e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom;
    if (over && !drag) { drag = { id: hold.at, touch: hold.touch }; sel = hold.at; Object.assign(view, hold.from); hold.last = hold.p; } else if (!over && drag) { endDrag(); sel = null; }
  }
  if (drag) { drag.x = e.clientX; drag.y = e.clientY; lens(); draw(); return; }
  view.x -= (p[0] - hold.last[0]) / view.k; view.z -= (p[1] - hold.last[1]) / view.k; hold.last = p; moved();
});
const lift = (e) => {
  if (!down.delete(e.pointerId)) return; const h = hold; hold = null;
  if (!h || e.type === 'pointercancel') return endDrag();
  if (drag) { const at = inPhoto(e.clientX, e.clientY), id = drag.id; endDrag(); if (at) join(id, at); else if (!h.hit) choose(null); return; }
  if (h.moved) return;
  if (spotting) { spot(false); return choose(`spot:${Math.round(wx(h.p[0]))}:${Math.round(wz(h.p[1]))}`); }
  const heap = heapAt(...h.p); if (heap) return openHeap(heap);
  if (h.hit) return choose(h.hit);
  if (view.k < 0.5) { const x = wx(h.p[0]), z = wz(h.p[1]); return fly(x - 160, z - 160, x + 160, z + 160); }
  choose(null);
};
canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
canvas.addEventListener('pointerleave', () => { if (hover && !down.size) { hover = null; draw(); } });
canvas.addEventListener('wheel', (e) => { e.preventDefault(); flying = 0; zoom(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : e.ctrlKey ? 0.01 : 0.0018)), ...local(e, canvas)); }, { passive: false });
const endDrag = () => { drag = null; $('lens').hidden = true; draw(); };
const spot = (on) => { spotting = on; $('spot').classList.toggle('on', on); $('spot').textContent = on ? 'Now click where it stood' : 'Mark something not on the map'; };

// ---- choosing, and joining a building to a place in the photo
let picked = null; // the very point of a building that was clicked in the 3D view: { id, at: [x, y, z] }
function choose(id) {
  if (picked?.id !== id) picked = null; sel = id; active = id && cur && links.has(`${cur}_${id}`) ? `${cur}_${id}` : null;
  if (id && wait && cur) { const at = wait; wait = null; return join(id, at); }
  if (world && world.chosen !== id) world.choose(id);
  card(); hint(); pins(); draw(); named();
}
function card() {
  const box = $('card'), t = sel && thing(sel); box.hidden = !t; $('key').hidden = patched || pinned || !!t || shown || !!cur && innerWidth < 761; $('key2').hidden = !patched || !!t || shown || !!cur && innerWidth < 761; $('key3').hidden = !pinned || patched && !shown || !!t || !!laid || !!cur && innerWidth < 761; $('ground').hidden = !seen || shown; if (!t) return;
  const on = showing(t.i), a = map.areas[t.a];
  const state = !t.r && t.k !== 'spot' ? (on.length ? `A ${t.k}, in ${on.length} of your photos` : `A ${t.k}, no photo yet`) : on.length ? '' : t.d ? 'Its walls are read off a picture already. Yours would still help' : t.k === 'spot' ? '' : t.s >= SEEN ? 'No photo yet' : "No photo yet, but it can't be seen from the water";
  box.replaceChildren(make('b', { textContent: called(t) }), make('small', { textContent: [a?.name, state].filter(Boolean).join('. ') }),
    make('button', { className: 'x', textContent: '×', ariaLabel: 'Close', onclick: () => choose(null) }));
  if (t.k !== 'spot') {
    if (t.r) box.append(make('ul', { className: 'why' }, ...words(t, covered.get(t.i), (id) => num(photos.get(id))).map((x) => make('li', { textContent: x }))), make('ul', { className: 'why' }, make('li', {}, badge(t)), ...why(t).map((x) => make('li', { textContent: x }))));
    const mine = talk.on(t.i);
    box.append(make('div', { className: 'row' }, ...mine.map((c) => make('button', { textContent: `${{ look: 'Claude has answered', waiting: 'Waiting for Claude', done: 'Done' }[talk.stateOf(c)]}: ${c.text.length > 40 ? `${c.text.slice(0, 38).trim()}…` : c.text}`, onclick: () => talk.show(c.id) })),
      make('button', { textContent: mine.length ? 'Another comment' : 'Comment', onclick: () => talk.write(about(t)) }), ...(shown || (t.r && t.q === undefined) ? [] : [make('button', { textContent: 'See it in 3D', onclick: () => three(true, t) })])));
  }
  if (on.length) box.append(make('div', { className: 'thumbs' }, ...on.slice(0, 12).map((id) => make('button', { ariaLabel: `Open ${num(photos.get(id)) || 'this photo'}`, title: num(photos.get(id)), onclick: () => open(id) }, make('img', { src: blob(photos.get(id).thumb), alt: '' })))));
}
// ---- comments. On a building they take the 3D view along as a picture if it is showing, or say which photo was open.
const about = (t) => ({ thing: t.i, ...(shown && world ? { on: '3d', ...world.snap() } : cur ? { on: 'photo', photo: cur } : { on: 'map' }) });
const talk = createComments({
  name: (c, brief) => { // brief: for one on a photo, its number and the comment's letter alone
    const what = c.thing && thing(c.thing) ? by(thing(c.thing)) : c.box ? c.box.on.replace(/building (w\d+)/g, (_, id) => (things.has(id) ? by(things.get(id)) : 'a building')) : '', p = c.on === 'photo' && photos.get(c.photo); if (!p) return what || 'The islands';
    const own = `${num(p) || 'A photo'} ${talk.onPhoto(c.photo).find((o) => o.c.id === c.id)?.letter ?? ''}`.trim(); return brief ? own : what ? `${own}, ${what}` : own;
  },
  say: (s) => toast(s),
  photo: { get id() { return cur; }, get can() { return !!cur && (!shown || laid === cur); }, get marking() { return marking; }, mark, picture, drawn: () => { rings(); if (cur && map) said(); } },
  view: () => (shown && world) || null,
  changed: () => { if (map) changed(); },
  closed: () => { refit(); draw(); },
  async go(c, mark) {
    if (c.on === 'photo' && photos.has(c.photo)) { const p = photos.get(c.photo); if (cur !== c.photo) open(c.photo); else if (p.view && laid !== cur && (shown || !matchMedia('(pointer:coarse)').matches)) lineup(cur); talk.draw(); return see(mark); }
    const at = Object.values(c.replies || {}).filter((r) => r.eye).sort((a, b) => (a.at < b.at ? -1 : 1)).at(-1) || c, t = c.thing && thing(c.thing);
    if (at.eye) { // to where it was made. Not on a phone unless the 3D view is up already, as it is a lot to load
      if (!shown && (world || !matchMedia('(pointer:coarse)').matches)) await three(true, null);
      if (shown && world) { choose(t ? c.thing : null); $('card').hidden = true; world.stand(at.eye); return; }
    } else if (c.photo && photos.has(c.photo) && cur !== c.photo) open(c.photo);
    if (t) { choose(c.thing); flyTo([t], 45); }
  },
});

// ---- the tabs of the front pane; the one last used comes up again
const TABS = ['photos', 'review', 'missing', 'worst'];
function tab(name) { if (!TABS.includes(name)) name = TABS[0]; for (const t of TABS) { const on = t === name; $(`p-${t}`).hidden = !on; $(`tab-${t}`).setAttribute('aria-selected', on); $(`tab-${t}`).tabIndex = on ? 0 : -1; } kept('tab', name); }
for (const t of TABS) $(`tab-${t}`).onclick = () => tab(t);
$('tabs').addEventListener('keydown', (e) => { const i = TABS.findIndex((t) => e.target.id === `tab-${t}`), to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }[e.key]; if (i < 0 || to === undefined) return; e.preventDefault(); e.stopPropagation(); const t = TABS.at(to % TABS.length); tab(t); $(`tab-${t}`).focus(); });
tab(kept('tab'));
// How many wait for Andy: places to review, and comments Claude has answered.
function toSee() { const n = reviews.waiting + talk.open.filter((c) => talk.stateOf(c) === 'look').length; $('tab-review').replaceChildren('Review', n ? make('i', { textContent: n }) : ''); $('none').hidden = !$('reviews').hidden || !$('comments').hidden; }

// ---- the review queue. A photo opened from it has the model beside it, and Back goes to the place again.
const reviews = createReviews({
  photos, comments: talk, say: (s) => toast(s), moved: () => named(), counted: () => toSee(), closed: () => tab('review'),
  caption: (id) => { const p = photos.get(id), n = talk.onPhoto(id).filter((o) => o.state !== 'done').length; return [num(p), p.year || yearOf(p) || '', linedWords(p) || PILES[pileOf(p)].replace(/^./, (a) => a.toLowerCase()), n && `${n} comment${n > 1 ? 's' : ''}`].filter(Boolean).join(', '); },
  leave: () => { if (cur) show(null); if (talk.shown()) talk.close(); },
  openPhoto: (id, ids, r) => { walking = { ids, what: `for ${r.title}`, review: r.id }; open(id); },
  async visit(r, asked) { // the 3D view by itself only where it is up already or there is power for it, as it is a lot to load
    const own = (r.things || []).map(thing).filter(Boolean), at = r.eye?.length === 6 ? r.eye : null; if (!own.length && !at) return; if (!map) return;
    if (!shown && (asked || world || !matchMedia('(pointer:coarse)').matches)) { await three(true, null); if (reviews.at !== r.id) return; }
    choose(null); if (own.length) flyTo(own, 45); else fly(at[3] - 80, at[5] - 80, at[3] + 80, at[5] + 80); if (at && shown && world) world.stand(at);
  },
});

// ---- the quick checks, over everything else (checks.js). The 3D view is kept out of sight behind them, and only draws the stills they ask for.
const checks = createChecks({
  photos, blob: (id) => blob(id), num, pileOf, needsHelp: (p) => needsHelp(p), angleIn: (p) => angleIn(p), seaOf, say: (s) => toast(s), ready: () => ready,
  async world() { if (!shown || !world) { const was = hinted; hinted = true; await three(true, null); hinted = was; world?.run(false); } return world; },
  async write(id, now) { const was = photos.get(id); photos.set(id, { ...was, ...now }); try { await db.doc(`photos/${id}`).update(now); } catch (e) { photos.set(id, was); throw e; } },
  shut(id) { if (world) { world.careful(false); world.names(beachy); world.hang(hung); world.asAt(null); world.inYear(); world.lens(); } changed(); if (id && photos.has(id)) openAt(id); else { show(null); if (shown && world) world.run(true); } named(); },
});
$('checking').onclick = () => { if (talk.shown()) talk.close(); show(null); checks.open(); named(); };

// ---- the 3D view
let world = null, shown = false, making = null, pinned = false, panned = true;
// The compass. The map always has north at the top; in the 3D view the dial turns so that its N points north, with the way the camera looks written under it. way: degrees clockwise from north, or null on the map
let faced;
function compass(way) {
  const d = way === null ? null : Math.round(way) % 360; if (d === faced) return; faced = d;
  $('c-dial').style.transform = `rotate(${-(d ?? 0)}deg)`; $('c-way').hidden = d === null;
  if (d !== null) $('c-way').textContent = `${['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(d / 45) % 8]} ${d}°`;
}
const pins3 = () => world?.show([...(pinned ? map.things.map((t) => [t.i, gradeOf(t)]).filter((e) => e[1]) : []), ...new Set(talk.open.map((c) => c.thing).filter(Boolean))].map((x) => (Array.isArray(x) ? x : [x, 'wrong'])));
// Back from the 3D view, the map shows where the camera stood and what it looked at (Andy, 2026-12-30). It doesn't count as moving the map, so going back to 3D gives the same view.
function framed() {
  const [x, , z, tx, , tz] = world.where(), far = Math.hypot(tx - x, tz - z), ahead = Math.min(1, 300 / (far || 1)), ex = x + (tx - x) * ahead, ez = z + (tz - z) * ahead;
  return { x: (x + ex) / 2, z: (z + ez) / 2, k: Math.min(5, Math.min(canvas.clientWidth || $('world').clientWidth, canvas.clientHeight || $('world').clientHeight) * 0.6 / Math.max(80, far * ahead)) };
}
function here() { const at = framed(); flying = 0; Object.assign(view, at); moved(); panned = false; }
// Google Maps at the place on show, in a tab of its own (Andy, 2026-12-30). Its address is made as it is pressed
for (const on of ['pointerdown', 'focus', 'click', 'contextmenu']) $('google').addEventListener(on, () => { const at = shown && world ? framed() : view; $('google').href = googleMaps(at.x, at.z, shown ? Math.max(5.2, at.k) : at.k); }, true); // from 3D close enough to tell single roofs, which is what Andy checks there
// What a click in the 3D view means: the building, or the landmark or other place nearest to where it was, and the very point
function meant(id, at, point) {
  const near = (list, r) => list.map((p) => [Math.hypot(p.c[0] - at[0], p.c[1] - at[1]), p.i]).filter((p) => p[0] < r).sort((a, b) => a[0] - b[0])[0]?.[1];
  const it = id && things.has(id) ? id : (at && (near(map.places.filter((p) => p.big), 15) || near(map.places, 25))) || null; return it && point ? { id: it, at: point.map((n) => +n.toFixed(1)) } : null;
}
async function three(yes, t = sel && thing(sel)) {
  const reach = Math.min(900, Math.max(60, canvas.clientWidth / view.k / 2)); // how much of the map was on show
  if (!yes && shown && world) here();
  shown = yes; $('world').hidden = !yes; canvas.hidden = yes; document.querySelector('.zoom').hidden = yes; $('spot').hidden = yes; lay(null); talk.stop();
  $('three').textContent = yes ? 'Back to the map' : 'See it in 3D'; $('three').classList.toggle('on', yes); spot(false); card(); hint(); draw(); talk.draw();
  compass(yes ? world?.heading ?? 0 : null);
  if (!yes) return world?.run(false);
  if (!world) {
    const note = $('world').querySelector('#wait') || $('world').appendChild(make('div', { id: 'wait' }));
    making ||= import('./world.js').then((m) => m.createWorld($('world'), { say: (s) => { note.textContent = s; }, onPick: (...got) => { const it = meant(...got); picked = it; choose(it?.id ?? null); }, onPhoto: openAt, onFrame: () => { compass(world?.heading ?? 0); if (cur) paintWires(); } }));
    note.textContent = 'Loading the islands';
    try { world = await making; world.names(beachy); } catch (e) { making = null; $('world').querySelectorAll('canvas').forEach((c) => c.remove()); note.textContent = `The 3D view did not start: ${e?.message || 'no answer'}. Go back to the map and try again.`; console.error(e); return; }
    note.remove(); pins3(); hang3();
    if (!shown) return; lay(null); talk.draw();
    if (!hinted) { hinted = true; toast(matchMedia('(pointer:coarse)').matches ? 'One finger turns, two move and zoom. Tap a building to pick it.' : 'Drag to turn, right drag, arrow keys or WASD to move (Shift is faster), wheel to zoom. Double click goes there.'); }
    t = sel && thing(sel) || t;
  }
  if (t) world.look(t.i, t.c); else if (panned) world.goto(view.x, view.z, reach);
  panned = false; world.run(true);
}
let hinted = false;

// ---- a whole photo at once: laid over the 3D view, which is moved until the two agree
let laid = null, laidAt = null, byHand = false, passing = false, away = false; // the line-up as it was put up, and whether it has been moved by hand since
const rectOf = (p) => { const W = $('world').clientWidth, H = $('world').clientHeight, k = Math.min(W / p.w, H / p.h), w = p.w * k / W, h = p.h * k / H; return [(1 - w) / 2, (1 - h) / 2, (1 + w) / 2, (1 + h) / 2]; };
function cover() { const p = photos.get(laid); if (!p) return; world.fade(away ? 0 : $('l-see').value / 100); const [l, t, r, b] = rectOf(p); const box = { left: `${l * 100}%`, top: `${t * 100}%`, width: `${(r - l) * 100}%`, height: `${(b - t) * 100}%` }; rings(); Object.assign($('edge').style, box); Object.assign($('over').style, box, { opacity: away ? 0 : $('l-see').value / 100 }); } // its frame stays when the photo is faded right out
const angle = () => 98 - $('l-lens').value, tall = (p) => { const [, t, , b] = rectOf(p); return b - t; }; // what the photo sees from top to bottom: further along the slider is a longer lens
const setLens = () => { const p = photos.get(laid); if (p && world) world.lens(p.view?.round ? angle() : paneAngle(angle(), tall(p))); }; // whatever the shape of the window
const angleIn = ({ view: v, shot, w, h }) => v?.angle ?? (v ? photoAngle(v.lens, v.rect[3] - v.rect[1]) : shot?.lens35 ? angleOf(shot.lens35, w, h) : 50);
// A point of the photo whose place is known (`fixes` on the photo): the 3D view is held so that the place is under it, and only the eye's own place is left to find.
let fixed = null;
const pane3 = () => [$('world').clientWidth, $('world').clientHeight];
const ringed = () => { const p = photos.get(laid); return twinOf([fixed.x, fixed.y], rectOf(p), pane3(), p.view?.tilt); };
const seat = () => { if (!fixed || !laid) return; const [x, y] = ringed(); $('dot').style.left = `${x * 100}%`; $('dot').style.top = `${y * 100}%`; };
function pinTo(f) {
  fixed = f; $('dot').hidden = $('l-pin').hidden = !f; $('l-free').hidden = !photos.get(laid)?.fixes?.length; $('l-free').textContent = f ? 'Let go of the point' : 'Hold the point again'; if (!f) return world?.release();
  $('l-up').value = f.up; seat(); world.hold(f.at, f.up, () => { const [x, y] = ringed(); return [x * 2 - 1, 1 - y * 2]; }); touched();
  $('l-how').textContent = 'The ringed point stays on its place, the yellow post. Drag to go round it and scroll to go nearer or further, until the rest matches the photo. Then save.';
}
$('l-up').oninput = () => { if (fixed) { fixed = { ...fixed, up: +$('l-up').value }; pinTo(fixed); } };
$('l-free').onclick = () => { if (!fixed) return pinTo(photos.get(laid).fixes.at(-1)); keepUp(); pinTo(null); $('l-how').textContent = 'Move the 3D view until it matches the photo, then save.'; };
const keepUp = () => { const p = photos.get(laid); if (fixed && p) save('fixes', (p.fixes || []).map((f) => (f.x === fixed.x && f.y === fixed.y ? fixed : f))); };
$('fix').onsubmit = async (e) => {
  e.preventDefault(); const at = wait, id = cur, got = readPlace($('f-at').value); $('f-no').hidden = !got.error; $('f-no').textContent = got.error || ''; if (got.error || !at) return;
  if (!ready) return toast('Not connected yet, so nothing can be saved.');
  const f = { x: +at[0].toFixed(5), y: +at[1].toFixed(5), at: toGame(got.lat, got.lon).map((n) => +n.toFixed(1)), up: 1.5, rough: got.rough }; save('fixes', [...(photos.get(id).fixes || []), f]); wait = null; $('f-at').value = ''; hint(); pins();
  if (!shown || !world) await three(true); if (cur !== id || !shown || !world) return; if (laid !== id) lay(id); pinTo(f); if (got.rough > 20) toast('That link only gives the middle of the map, so it can be 100 m out. The numbers from a right-click are exact.');
};
const offer = () => { $('lined').hidden = !photos.get(cur)?.view || laid === cur; }; // the way back to the lined-up view, whichever way it was left
function lay(id) {
  if (fixed) pinTo(null); const was = laid; laid = id && shown && world && photos.has(id) ? id : null; offer(); rings(); $('lay').hidden = $('over').hidden = !laid; $('match').hidden = !!laid || !cur || !shown || !world; $('boxed').hidden = !!laid || !shown || !world; $('pins3').hidden = !!laid;
  world?.hang(hung && !laid); world?.careful(!!laid);
  if (!laid) { if (was && passing) world.wrap(null); else if (was) { world.wrap(null); world.asAt(null); world.inYear(); world.lens(); card(); } return; }
  const p = photos.get(id); choose(null); $('over').hidden = !!p.view?.round; world.wrap(p.view?.round ? blob(p.asset) : null, p); $('over').src = blob(p.asset); $('edge').style.transform = $('over').style.transform = p.view?.tilt ? `rotate(${-p.view.tilt}deg)` : ''; $('l-lens').value = 98 - angleIn(p); cover(); if (!p.view) setLens();
  $('l-how').textContent = p.view ? 'Slide Photo to fade between the two. If it is off, move the 3D view until it fits, then save.' : p.shot?.at ? 'Started from where the file says it was taken, which can be 10 m or more out. Move the 3D view until it matches the photo, then save.' : 'Move the 3D view until it matches the photo, then save. Roughly is fine. Slide Photo to lay one over the other.';
  $('l-stop').textContent = p.view ? 'Close' : 'Cancel';
  $('l-save').disabled = !!p.view; laidAt = JSON.stringify(p.view || null); byHand = false; rings();
  $('l-free').hidden = !p.fixes?.length; $('l-free').textContent = 'Hold the point again';
  tided(p); world.inYear(p.show?.year);
  const left = draft; draft = null;
  if (left?.id === id && left.was === laidAt && Date.now() - left.at < 36e5) { // half done when the page was loaded again, by a new version of it say
    away = false; world.stand(left.eye); $('l-lens').value = left.lens; setLens(); cover(); touched(); toast('Your line-up is as you left it. It is not saved yet.');
  } else if (p.view) go(p); else if (p.shot?.at) world.start(p.shot);
}
let draft = null; // the view being moved by hand: { id, eye, lens, was: the view it had, at }
// The sea stands as in the photo. The slider sets it where the file gives no time (Andy, 2026-12-29: rock ledges cannot be lined up at the wrong tide); it is kept with the photo at once.
const high = () => { $('l-high').textContent = levelWords(+$('l-tide').value); };
let tideAsLaid;
function tided(p) { tideAsLaid = JSON.stringify(p.show?.tide); const sea = seaOf(p); world.asAt(sea); $('l-tide').value = sea ? sea.tide.level : world.tide; high(); }
$('l-tide').oninput = high;
$('l-tide').onchange = (e) => {
  const p = photos.get(laid); if (!p) return; const show = { ...p.show, tide: tideOf(+e.target.value) };
  world.asAt(seaOf({ ...p, show })); if (ready && laid === cur) save('show', show); else toast('Not connected yet, so the tide is not saved.');
};
// The camera goes to where the photo was taken, and the photo comes up when it gets there. passing: from one lined-up photo to another.
const lensOf = (p) => (p.view.round ? angleIn(p) : paneAngle(angleIn(p), tall(p)));
function go(p) { const id = laid; away = true; cover(); world.fly(p.view.eye, lensOf(p), () => { if (laid !== id) return; away = false; cover(); }); }
// A line-up saved elsewhere, by Claude say, while it is on show: the view goes over to it, unless it is being moved by hand here.
function follow() {
  const q = laid && photos.get(laid); if (q && JSON.stringify(q.show?.tide) !== tideAsLaid) tided(q);
  const p = laid && photos.get(laid), now = p && JSON.stringify(p.view || null); if (!p?.view || now === laidAt) return; laidAt = now;
  if (byHand) return toast('This line-up has just been updated. Close it and open it again to see the new one.');
  $('l-lens').value = 98 - angleIn(p); go(p); toast('The line-up has just been updated.');
}
function touched() { if (laid && !(marking && !byHand && away)) { byHand = true; $('l-save').disabled = false; rings(); } } // only then is there something to save
$('world').addEventListener('wheel', touched, { passive: true }); let pressed = null; // a click only picks a building, and moves nothing
$('world').addEventListener('pointerdown', (e) => { pressed = [e.clientX, e.clientY]; }); $('world').addEventListener('pointermove', (e) => { if (e.buttons && pressed && Math.hypot(e.clientX - pressed[0], e.clientY - pressed[1]) > 5) touched(); }); $('l-lens').addEventListener('input', touched); addEventListener('keydown', (e) => { if (laid && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test(e.target.tagName) && /^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(e.code)) touched(); });
$('match').onclick = () => lay(cur); $('l-stop').onclick = () => { lay(null); info(); }; $('l-see').oninput = cover; $('l-lens').oninput = setLens;
$('l-save').onclick = () => { keepUp(); const id = laid, p = photos.get(id); if (!ready) return toast('Not connected yet, so nothing can be saved.'); world.settle(); save('view', { by: 'you', eye: world.where(), angle: angle(), ...(p.view?.round && { round: p.view.round }), ...(p.view?.tilt && { tilt: p.view.tilt }) }); save('checked', ''); save('checkedBy', ''); save('doubt', ''); lay(null); toast('Saved. Claude starts from it next time it lines photos up.'); };
new ResizeObserver(() => { cover(); setLens(); seat(); }).observe($('world'));
async function lineup(id) { if (!shown || !world) await three(true); if (cur === id && shown) { lay(id); info(); } }
$('lined').onclick = () => lineup(cur);
// Takes a photo's line-up away, so that it can be placed afresh (Andy, 2026-12-30: easier than putting an old one right). With the 3D view up, placing starts at once. What was there stays in `cleared`, and Undo brings it back.
const PLAIN = { view: null, status: '', checked: '', checkedBy: '', doubt: '' };
function relay(id, now) {
  const p = photos.get(id); if (!p) return; photos.set(id, { ...p, ...now }); db.doc(`photos/${id}`).update(now).catch(failed); changed();
  if (cur !== id) return; if (shown && world) { lay(null); lay(id); } info(); draw();
}
$('unline').onclick = () => {
  const id = cur, p = photos.get(id); if (!p?.view) return; if (!ready) return toast('Not connected yet, so nothing can be saved.');
  const was = { view: p.view, status: p.status || '', checked: p.checked || '', checkedBy: p.checkedBy || '', doubt: p.doubt || '' }; undos.push(['', null, null, () => relay(id, was)]);
  relay(id, { ...PLAIN, cleared: was }); toast(`${num(p)} is no longer lined up. ${shown ? 'Move the 3D view until it matches, then save.' : 'Go to 3D to place it.'} Undo puts the old line-up back.`);
};
// One press says that Claude's rough line-up has the right place and direction. In a list, the next photo comes up by itself.
$('right').onclick = () => { const p = photos.get(cur), yes = p.checked !== 'yes'; if (!ready) return toast('Not connected yet, so nothing can be saved.'); save('checked', yes ? 'yes' : ''); save('checkedBy', ''); if (yes && walking) turn(1); toast(yes ? `${num(p)} looks right. Claude fits it exactly from here.` : `${num(p)} is back with the ones to look at.`); };
$('three').onclick = () => three(!shown);
// Buildings coloured by how they were made, on the map and, as pins over them, in the 3D view
function grades(on) { pinned = on; for (const b of [$('pins3'), $('w-map')]) b.setAttribute('aria-pressed', on); $('pins3').classList.toggle('on', on); $('pins3').textContent = on ? 'Hide the grades' : 'Show the grades'; $('w-map').textContent = on ? 'Stop colouring the map by grade' : 'Colour the map by grade'; if (on && patched && !shown) patches(false); pins3(); card(); draw(); if (on && shown) toast('Each pin has the colour of its grade. Red has a comment.'); }
$('pins3').onclick = $('w-map').onclick = () => grades(!pinned);

$('beaches').onclick = () => { beachy = !beachy; $('beaches').classList.toggle('on', beachy); $('beaches').setAttribute('aria-pressed', beachy); world?.names(beachy); draw(); };
$('photos3').onclick = () => { hung = !hung; $('photos3').classList.toggle('on', hung); $('photos3').setAttribute('aria-pressed', hung); hang3(); draw(); const all = list().filter(([, p]) => listed(p)).length, n = all - taken().length; if (hung && n) toast(`${n} of your ${all} photos are not lined up yet, so they have no place.`); };

function hint() {
  const t = sel && thing(sel), h = $('hint'), touch = matchMedia('(pointer:coarse)').matches;
  $('fix').hidden = !wait; if (!wait) $('f-no').hidden = true;
  h.textContent = marking ? `${touch ? 'Tap' : 'Click'} what is missing or wrong in the photo, or drag a box round it. ${touch ? 'Two fingers move and zoom.' : 'The wheel zooms, and a right drag moves the photo.'}`
    : wait ? `Now ${touch ? 'tap' : 'click'} that building ${shown ? 'in the 3D view' : 'on the map'}, or say where it is:`
    : t && cur && !links.has(`${cur}_${sel}`) ? `${shown ? 'Now' : `Drag from ${called(t)} to the photo, or`} ${touch ? 'tap' : 'click'} it in the photo.`
    : shown ? 'Pick a building in the 3D view, then where it is in the photo.' : 'Drag from a building, or from any point on the map, to where it is in the photo. For a whole view at once, go to 3D and line the photo up.';
}
async function put(id, data) { if (data) { links.set(id, { ...data, id }); } else links.delete(id); changed(); const ref = db.doc(`links/${id}`); await (data ? ref.set(data) : ref.delete()); }
const bare = (l) => { if (!l) return null; const { id, ...rest } = l; return rest; };
function join(id, at) {
  if (!ready) return toast('Not connected yet, so nothing can be saved.');
  const key = `${cur}_${id}`, was = bare(links.get(key)), t = thing(id);
  undos.push([key, was]);
  put(key, { photo: cur, thing: id, label: called(t), x: +at[0].toFixed(5), y: +at[1].toFixed(5), ...(picked?.id === id && { on: picked.at }), note: was?.note || '', at: was?.at || Date.now() }).catch(failed);
  sel = picked = null; active = key; card(); hint(); pins(); draw();
  if (t.k === 'spot' && !was) { $('info').open = true; info(); document.querySelector('#links .act input')?.focus(); }
}
function undo() {
  while (undos.length) { const [key, was, old, back] = undos.pop(); if (back) { back(); break; } if (!was && !links.has(key)) continue; if (was && !photos.has(was.photo)) continue; if (old) put(...old).catch(failed); put(key, was).catch(failed); break; } // old: where an arrow moved to another building was before
  active = null; info(); hint();
}

// ---- the photo
const blob = (id) => (id ? `/_blob/${id}` : '');
const box = () => stage.getBoundingClientRect();
function fit() {
  const p = photos.get(cur); if (!p) return; const W = stage.clientWidth, H = stage.clientHeight;
  shot.fit = Math.min(W / p.w, H / p.h); shot.k = shot.fit; place();
}
// The pane has changed its size: what was in the middle stays there, or the mark being talked about, and a photo that filled it does so again.
function refit() {
  const p = photos.get(cur), W = stage.clientWidth, H = stage.clientHeight; if (!p || !W || !H) return; if (shot.k <= shot.fit * 1.02) return fit();
  const m = talk.at?.mark, x = m ? (m.x + (m.w || 0) / 2) * p.w : (shot.W / 2 - shot.x) / shot.k, y = m ? (m.y + (m.h || 0) / 2) * p.h : (shot.H / 2 - shot.y) / shot.k;
  shot.fit = Math.min(W / p.w, H / p.h); shot.k = Math.max(shot.k, shot.fit); shot.x = W / 2 - x * shot.k; shot.y = H / 2 - y * shot.k; place();
}
// Close enough to a mark to see what it is on.
function see(m) { const p = photos.get(cur), W = stage.clientWidth, H = stage.clientHeight; if (!m || !p || !W) return; shot.fit = Math.min(W / p.w, H / p.h); shot.k = wantK(m, p, [W, H]); shot.x = W / 2 - (m.x + (m.w || 0) / 2) * p.w * shot.k; shot.y = H / 2 - (m.y + (m.h || 0) / 2) * p.h * shot.k; place(); }
function place() {
  const p = photos.get(cur); if (!p) return; const W = stage.clientWidth, H = stage.clientHeight, w = p.w * shot.k, h = p.h * shot.k;
  shot.x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, shot.x)); shot.y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, shot.y));
  pic.style.width = `${p.w}px`; pic.style.height = `${p.h}px`; pic.style.transform = `translate(${shot.x}px,${shot.y}px) scale(${shot.k})`; shot.W = W; shot.H = H; pins(); rings(); draw();
}
function inPhoto(cx, cy) { const p = photos.get(cur); if (!p) return null; const b = box(); if (cx < b.left || cy < b.top || cx > b.right || cy > b.bottom) return null; const x = (cx - b.left - shot.x) / shot.k / p.w, y = (cy - b.top - shot.y) / shot.k / p.h; return x >= 0 && y >= 0 && x <= 1 && y <= 1 ? [x, y] : null; }
const pinAt = (l) => { const p = photos.get(cur); return [shot.x + l.x * p.w * shot.k, shot.y + l.y * p.h * shot.k]; };
let pinDrag = null;
function pins() {
  const all = cur ? of(cur).filter((l) => arrows || l.id === active) : [], host = $('pins'); $('arrows').hidden = !cur; if (pinDrag) return;
  while (host.children.length > all.length + (wait ? 1 : 0)) host.lastChild.remove();
  all.forEach((l, i) => {
    const what = l.note || called(thing(l.thing)); let b = host.children[i]; if (!b) { b = make('button'); host.append(b); }
    const [x, y] = pinAt(l); b.className = `pin${l.id === active ? ' act' : ''}`; b.dataset.id = l.id; b.title = what; b.ariaLabel = `Arrow to ${what}`; b.style.left = `${x}px`; b.style.top = `${y}px`;
  });
  if (wait) { let b = host.children[all.length]; if (!b) { b = make('button'); host.append(b); } const [x, y] = pinAt({ x: wait[0], y: wait[1] }); b.className = 'pin wait'; b.dataset.id = ''; b.title = b.ariaLabel = 'Waiting for its building'; b.style.left = `${x}px`; b.style.top = `${y}px`; }
}

// The arrows, all of them or only the one just made or picked out, which always shows. The one being drawn does too.
let arrows = kept('arrows') !== false;
const showArrows = () => { $('arrows').classList.toggle('on', arrows); $('arrows').setAttribute('aria-pressed', arrows); };
$('arrows').onclick = () => { arrows = !arrows; kept('arrows', arrows); if (!arrows) active = null; showArrows(); pins(); info(); draw(); }; showArrows();

// ---- marks on the photo: what Andy's comments are on. With the photo lined up, each shows at the same place in the 3D view too.
let marking = false, drawing = null; // whether a click marks a spot, and the box being drawn
const matched = () => { const p = laid === cur && photos.get(laid); return !!p?.view && !p.view.round && !away && !byHand && !fixed; }; // the 3D view shows just what the photo does
function mark(yes) {
  yes = !!yes && !!cur; if (yes && !marking && !talk.shown() && talk.begun) { marking = yes; return talk.pin(); } if (yes === marking) return;
  marking = yes; drawing = null; if (yes && !talk.at) { wait = null; choose(null); } hint(); pins(); rings(); if (cur) said();
}
$('say').onclick = () => mark(!marking); $('whole').onclick = () => { mark(true); talk.pin(); };
$('again').onclick = () => { const p = photos.get(laid); if (!p?.view) return; if (fixed) pinTo(null); byHand = false; $('l-save').disabled = true; $('l-lens').value = 98 - angleIn(p); go(p); };
const ring3 = (m, more) => { // one mark on each side: [in the photo, in the 3D view]
  const p = photos.get(cur), tag = () => (more.letter ? [make('b', { textContent: more.letter, title: more.title || '' })] : []), cls = `mark ${m.w ? '' : 'dot'} ${more.state || ''} ${more.on ? 'on' : ''}`, w = (m.w || 0) * p.w, h = (m.h || 0) * p.h, x = (m.x + (m.w || 0) / 2), y = (m.y + (m.h || 0) / 2);
  const a = make('div', { className: cls }, ...tag()); Object.assign(a.style, { left: `${shot.x + x * p.w * shot.k}px`, top: `${shot.y + y * p.h * shot.k}px`, ...(m.w && { width: `${w * shot.k}px`, height: `${h * shot.k}px` }) });
  if (!matched()) return [a, null];
  const r = rectOf(p), k = (r[2] - r[0]) * pane3()[0] / p.w, at = twinOf([x, y], r, pane3(), p.view.tilt), b = make('div', { className: cls }, ...tag()); Object.assign(b.style, { left: `${at[0] * 100}%`, top: `${at[1] * 100}%`, ...(m.w && { width: `${w * k}px`, height: `${h * k}px` }), rotate: `${-(p.view.tilt || 0)}deg` });
  return [a, b];
};
function rings() {
  const at = cur && photos.has(cur) && talk.at, all = cur && photos.has(cur) ? talk.onPhoto(cur).filter((o) => o.mark).map((o) => ring3(o.mark, { letter: o.letter, state: o.state, on: at?.id === o.c.id, title: o.c.text })) : [];
  if (at && !at.id && at.mark && !drawing) all.push(ring3(at.mark, { letter: '?', on: true })); if (drawing && cur) all.push(ring3(drawing, { on: true }));
  $('marks').replaceChildren(...all.map((a) => a[0])); $('marks3').replaceChildren(...all.map((a) => a[1]).filter(Boolean)); $('aim').hidden = true;
  stage.classList.toggle('marking', marking); $('again').hidden = !(laid && laid === cur && byHand && photos.get(cur)?.view);
}
// What goes with a comment: the spot in the photo beside the same spot in the game, and what the game has there. The photo alone if it is not lined up.
function picture(m) {
  const p = photos.get(cur); if (!pic.complete || !pic.naturalWidth) return null;
  const c = crop(m, p), W = 800, H = 600, k = W / c.w, two = matched(), out = make('canvas', { width: two ? W * 2 + 8 : W, height: H }), x = out.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, out.width, H);
  const pane = (left, paint) => { x.save(); x.beginPath(); x.rect(left, 0, W, H); x.clip(); x.translate(left, 0); x.scale(k, k); x.translate(-c.x, -c.y); x.save(); paint(); x.restore();
    for (const [colour, w] of [['rgba(0,0,0,.6)', 7], ['#ff463c', 4]]) { x.strokeStyle = colour; x.lineWidth = w / k; x.beginPath(); if (m.w) x.rect(m.x * p.w, m.y * p.h, m.w * p.w, m.h * p.h); else x.arc(m.x * p.w, m.y * p.h, 22 / k, 0, 7); x.stroke(); } x.restore(); };
  pane(0, () => x.drawImage(pic, 0, 0, p.w, p.h)); if (!two) return { canvas: out };
  const r = rectOf(p), [PW, PH] = pane3(), half = [m.w ? m.w / 2 : 0.012 * p.h / p.w, m.h ? m.h / 2 : 0.012], mid = twinOf([m.x + (m.w || 0) / 2, m.y + (m.h || 0) / 2], r, [PW, PH], p.view.tilt), into = (v) => Math.min(1, Math.max(0, v));
  const { canvas: game, ...what } = world.snap([into(mid[0] - half[0] * (r[2] - r[0])), into(mid[1] - half[1] * (r[3] - r[1])), into(mid[0] + half[0] * (r[2] - r[0])), into(mid[1] + half[1] * (r[3] - r[1]))], true);
  pane(W + 8, () => { turnBack(x, p, (r[2] - r[0]) * game.width / p.w); x.drawImage(game, -game.width / 2, -game.height / 2); });
  return { canvas: out, ...what };
}
// The comments on this photo in words, and the button to make one.
function said() {
  $('say').classList.toggle('on', marking); $('say').textContent = marking ? 'Stop marking' : matchMedia('(pointer:coarse)').matches ? 'Comment on this photo' : 'Comment on this photo (C)'; $('whole').hidden = !marking;
  $('noted').replaceChildren(...talk.onPhoto(cur).map(({ c, letter, state }) => make('button', { onclick: () => talk.show(c.id) }, make('b', { className: state, textContent: letter }), make('span', { textContent: c.text }), make('small', { textContent: { look: 'Claude has answered', waiting: c.told === '' ? 'Claude not told yet' : 'Waiting for Claude', done: 'Done' }[state] }))));
}
stage.addEventListener('pointermove', (e) => { // the pointer's own place in the 3D view
  const at = e.pointerType === 'mouse' && !e.buttons && matched() && inPhoto(e.clientX, e.clientY); $('aim').hidden = !at; if (!at) return;
  const p = photos.get(cur), [x, y] = twinOf(at, rectOf(p), pane3(), p.view.tilt); $('aim').style.left = `${x * 100}%`; $('aim').style.top = `${y * 100}%`;
});
stage.addEventListener('pointerleave', () => { $('aim').hidden = true; }); stage.addEventListener('contextmenu', (e) => { if (marking) e.preventDefault(); });
const inside1 = (e) => { const p = photos.get(cur), b = box(), lim = (v) => Math.min(1, Math.max(0, v)); return [lim((e.clientX - b.left - shot.x) / shot.k / p.w), lim((e.clientY - b.top - shot.y) / shot.k / p.h)]; };

const touchPhoto = new Map(); let grip = null;
stage.addEventListener('pointerdown', (e) => {
  const p = local(e, stage), pin = e.target.closest('.pin'); touchPhoto.set(e.pointerId, p); e.preventDefault();
  try { stage.setPointerCapture(e.pointerId); } catch { /* gone already */ }
  if (drawing) { drawing = null; rings(); }
  const note = !marking && e.target.closest('.mark b') ? [...$('marks').children].indexOf(e.target.closest('.mark')) : -1;
  grip = touchPhoto.size > 1 ? null : { p, last: p, pin: !marking && pin?.dataset.id ? pin : null, moved: false, note, mark: marking && !e.button ? inside1(e) : null };
});
stage.addEventListener('pointermove', (e) => {
  if (!touchPhoto.has(e.pointerId)) return; const p = local(e, stage);
  if (touchPhoto.size === 2) {
    const [a, b] = [...touchPhoto.values()]; touchPhoto.set(e.pointerId, p); const [c, f] = [...touchPhoto.values()], m = [(c[0] + f[0]) / 2, (c[1] + f[1]) / 2];
    shot.x += m[0] - (a[0] + b[0]) / 2; shot.y += m[1] - (a[1] + b[1]) / 2; return zoomPhoto(Math.hypot(c[0] - f[0], c[1] - f[1]) / (Math.hypot(a[0] - b[0], a[1] - b[1]) || 1), ...m);
  }
  touchPhoto.set(e.pointerId, p); if (!grip || !grip.moved && Math.hypot(p[0] - grip.p[0], p[1] - grip.p[1]) < 6) return;
  grip.moved = true;
  if (grip.mark) { const [a, b] = grip.mark, [c, d] = inside1(e); drawing = { x: Math.min(a, c), y: Math.min(b, d), w: Math.abs(c - a), h: Math.abs(d - b) }; return rings(); }
  if (grip.pin && ready) { const at = inPhoto(e.clientX, e.clientY); if (at) { pinDrag = { id: grip.pin.dataset.id, at }; grip.pin.style.left = `${p[0]}px`; grip.pin.style.top = `${p[1]}px`; draw(); } return; }
  shot.x += p[0] - grip.last[0]; shot.y += p[1] - grip.last[1]; grip.last = p; place();
});
const letGo = (e) => {
  if (!touchPhoto.delete(e.pointerId)) return; const h = grip, moving = pinDrag; grip = null; pinDrag = null;
  const drew = drawing; drawing = null; if (!h || e.type === 'pointercancel') { rings(); return pins(); }
  const tidy = (m) => Object.fromEntries(Object.entries(m).map(([f, v]) => [f, +v.toFixed(5)]));
  if (h.mark) { const at = inPhoto(e.clientX, e.clientY); if (drew && drew.w * photos.get(cur).w * shot.k > 8 && drew.h * photos.get(cur).h * shot.k > 8) talk.pin(tidy(drew)); else if (at) talk.pin(tidy({ x: at[0], y: at[1] })); return rings(); }
  if (moving) { const l = links.get(moving.id); if (l) { undos.push([l.id, bare(l)]); active = l.id; put(l.id, { ...mine(l), x: +moving.at[0].toFixed(5), y: +moving.at[1].toFixed(5) }).catch(failed); } return; }
  if (h.moved) return;
  if (h.note >= 0) { const o = talk.onPhoto(cur).filter((n) => n.mark)[h.note]; if (o) talk.show(o.c.id); return; }
  if (h.pin) return light(h.pin.dataset.id);
  const at = inPhoto(e.clientX, e.clientY); if (!at) return;
  if (sel) return join(sel, at);
  active = null; wait = wait ? null : at; hint(); pins(); info(); draw();
};
stage.addEventListener('pointerup', letGo); stage.addEventListener('pointercancel', letGo);
function zoomPhoto(f, x, y) { const k = Math.min(Math.max(shot.fit * 12, 4), Math.max(shot.fit, shot.k * f)); shot.x = x - (x - shot.x) * k / shot.k; shot.y = y - (y - shot.y) * k / shot.k; shot.k = k; place(); }
stage.addEventListener('wheel', (e) => { e.preventDefault(); zoomPhoto(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0018)), ...local(e, stage)); }, { passive: false });
function light(id) { active = active === id ? null : id; sel = null; card(); if (active) { const t = thing(links.get(id).thing), x = sx(t.c[0]), y = sy(t.c[1]); if (laid) { /* the 3D view is in use, and stays where it is */ } else if (view.k < 0.5 || x < 20 || y < 20 || x > canvas.clientWidth - 20 || y > canvas.clientHeight - 20) flyTo([t], 60); } pins(); info(); draw(); }
function lens() {
  const at = drag.touch && inPhoto(drag.x, drag.y), el = $('lens'); el.hidden = !at; if (!at) return;
  const p = photos.get(cur), k = Math.max(shot.k * 2.2, 0.5), b = work.getBoundingClientRect(), up = drag.y - b.top > 170 ? -96 : 96;
  el.style.left = `${Math.min(b.width - 132, Math.max(0, drag.x - b.left - 66))}px`; el.style.top = `${drag.y - b.top + up - 66}px`;
  el.style.backgroundImage = `url("${blob(p.asset)}")`; el.style.backgroundSize = `${p.w * k}px ${p.h * k}px`; el.style.backgroundPosition = `${63 - at[0] * p.w * k}px ${63 - at[1] * p.h * k}px`;
}

// The building's end of each arrow is a handle too: dragged to another building it moves the arrow there, whoever made it (Andy, 2026-12-30). It is Andy's from then on.
const mine = (l) => { const { by: _, ...rest } = bare(l); return rest; };
let headDrag = null; const heads = new Map(); // the end being dragged: { id, x, y, moved, touch }, and the handles by arrow
function moveHead(id, to, on) {
  const l = links.get(id); if (!l || to === l.thing && !on) return;
  if (to === l.thing) { undos.push([id, bare(l)]); active = id; return put(id, { ...mine(l), on }).catch(failed); } // in the 3D view, another point of the same building
  const key = `${l.photo}_${to}`, t = thing(to);
  if (links.has(key)) return toast(`${called(t)} already has an arrow in this photo. Take one of the two away with its X first.`);
  const { on: _, ...rest } = mine(l); undos.push([key, null, [id, bare(l)]]);
  put(key, { ...rest, thing: to, label: called(t), ...(on && { on }) }).then(() => put(id, null)).catch(failed); links.delete(id); changed();
  sel = picked = null; active = key; card(); hint(); pins(); info(); draw(); toast(`Moved to ${called(t)}. Undo puts it back.`);
}
function headUnder(e) { // what the pointer is over, on the map or in the 3D view: { id, at }
  const m = (shown ? $('world') : canvas).getBoundingClientRect(); if (e.clientX < m.left || e.clientX > m.right || e.clientY < m.top || e.clientY > m.bottom) return null;
  if (shown) return world ? meant(...world.under(e)) : null; const id = pick(e.clientX - m.left, e.clientY - m.top, 6); return id && { id };
}
function handle(id) {
  const b = make('button', { className: 'head', tabIndex: -1 }), stop = () => { headDrag = null; hover = null; $('lens').hidden = true; draw(); };
  b.addEventListener('pointerdown', (e) => { if (e.button || headDrag) return; e.preventDefault(); b.setPointerCapture(e.pointerId); headDrag = { id, by: e.pointerId, from: [e.clientX, e.clientY], x: e.clientX, y: e.clientY, moved: false }; });
  b.addEventListener('pointermove', (e) => { const d = headDrag; if (d?.by !== e.pointerId) return; d.x = e.clientX; d.y = e.clientY; d.moved ||= Math.hypot(d.x - d.from[0], d.y - d.from[1]) > 6; if (!d.moved) return; if (!shown) hover = headUnder(e)?.id ?? null; draw(); });
  b.addEventListener('pointerup', (e) => {
    const d = headDrag; if (d?.by !== e.pointerId) return; stop(); const l = links.get(id); if (!l) return;
    if (!d.moved) return choose(l.thing); if (!ready) return toast('Not connected yet, so nothing can be saved.');
    const at = inPhoto(e.clientX, e.clientY); if (at) return join(l.thing, at); const to = headUnder(e); if (to) moveHead(id, to.id, to.at); else toast('Let go of it on a building to move it there.');
  });
  b.addEventListener('pointercancel', stop);
  b.addEventListener('wheel', (e) => { e.preventDefault(); (shown ? $('world').querySelector('canvas') : canvas).dispatchEvent(new WheelEvent('wheel', e)); }, { passive: false });
  $('heads').append(b); return b;
}
function paintHeads(at) { // at: by arrow, where its end is in the pane
  for (const [id, b] of heads) if (!at.has(id) && headDrag?.id !== id) { b.remove(); heads.delete(id); }
  for (const [id, [x, y]] of at) { let b = heads.get(id); if (!b) heads.set(id, b = handle(id)); const what = `Drag to move this arrow to another building than ${called(thing(links.get(id).thing))}`; if (b.title !== what) b.title = b.ariaLabel = what; b.style.left = `${x}px`; b.style.top = `${y}px`; }
}

// The arrows: from each point of the photo to what it shows, on the map or in the 3D view, whichever is up. An end that is out of sight stops at the edge of its pane; behind the viewer there is none.
let tip = null, wired = ''; // the pointer, and the arrows as they were last drawn
function paintWires() {
  const svg = $('wires'), all = cur && photos.has(cur) && map && !marking && !(shown && (!world || away)) ? of(cur).sort((a, b) => (a.id === active) - (b.id === active)) : [], out = [], ends = new Map();
  if (all.length || cur && map && (drag || sel || wait)) {
    const o = work.getBoundingClientRect(), m = (shown ? $('world') : canvas).getBoundingClientRect(), s = box(), lim = (v, a, b) => Math.min(b, Math.max(a, v));
    const into = (r, x, y) => [lim(x, 2, r.width - 2) + r.left - o.left, lim(y, 2, r.height - 2) + r.top - o.top], over = (r) => tip && tip[0] > r.left && tip[0] < r.right && tip[1] > r.top && tip[1] < r.bottom;
    const there = (t, on) => { if (!shown) return into(m, sx(t.c[0]), sy(t.c[1])); const at = world?.see(t.i, t.c, on); return at && into(m, at[0] * m.width, at[1] * m.height); };
    const here = (at) => into(s, ...pinAt({ x: at[0], y: at[1] })), free = () => [tip[0] - o.left, tip[1] - o.top];
    const wire = (a, b, on) => { if (!a || !b) return; const [line, head] = arrow(a, b, on ? 16 : 11), c = on ? '#e0a800' : 'var(--have)'; out.push(`<g style="opacity:${on || !active ? 0.95 : 0.35}"><path d="${line}" stroke="#fff" stroke-width="${on ? 5.5 : 3.5}"/><path d="${head}" fill="#fff" stroke="#fff" stroke-width="3"/><path d="${line}" stroke="${c}" stroke-width="${on ? 3 : 1.6}"/><path d="${head}" fill="${c}"/></g>`); };
    for (const l of all) {
      const moving = pinDrag?.id === l.id, held = headDrag?.moved && headDrag.id === l.id; if (!(arrows || moving || held || l.id === active)) continue;
      const end = held ? [headDrag.x - o.left, headDrag.y - o.top] : there(thing(l.thing), l.on); wire(here(moving ? pinDrag.at : [l.x, l.y]), end, moving || held || l.id === active);
      const x = end && end[0] + o.left - m.left, y = end && end[1] + o.top - m.top; if (!held && !spotting && end && x > 3 && y > 3 && x < m.width - 3 && y < m.height - 3) ends.set(l.id, [x, y]);
    }
    if (drag) wire([drag.x - o.left, drag.y - o.top], there(thing(drag.id)), true); // drawn from the map
    else if (sel && over(s) && !marking) wire(free(), there(thing(sel), picked?.at), true); // its building is chosen: to where the pointer is in the photo
    else if (wait && over(m)) wire(here(wait), free(), true); // its place in the photo is chosen: to where the pointer is among the buildings
  }
  const now = out.join(''); if (now !== wired) svg.innerHTML = wired = now; paintHeads(ends);
}
for (const e of ['pointermove', 'pointerdown']) work.addEventListener(e, (ev) => { tip = ev.pointerType === 'mouse' || ev.buttons ? [ev.clientX, ev.clientY] : null; if (cur && (sel || wait)) draw(); });
work.addEventListener('pointerleave', () => { tip = null; if (sel || wait) draw(); });

// ---- the lists
let many = 10;
// Most have no name, so say what they are by.
const by = (t) => { if (t.n) return t.n; let near = null, least = 80; for (const o of map.things) if (o.n && !/substation/i.test(o.n)) { const d = Math.hypot(o.c[0] - t.c[0], o.c[1] - t.c[1]); if (d < least) { least = d; near = o; } } return near ? `${called(t)} by ${near.n}` : called(t); };
let grading = ''; // the grade listed in Worst buildings, or '' for where a new photo would help
function worst() {
  const item = (t) => make('button', { className: 'it', onclick: () => { choose(t.i); flyTo([t], 45); } }, make('b', { textContent: by(t) }), badge(t), make('small', { textContent: `${map.areas[t.a]?.name || ''}. ${why(t).slice(0, t.h?.[2] === -2 ? 2 : 1).join(' ')}` }));
  talk.list();
  const count = {}; let close = 0; for (const t of map.things) { const g = gradeOf(t); if (g) count[g] = (count[g] || 0) + 1; if (waits(t)) close++; }
  $('w-grades').replaceChildren(...GRADES.map((g) => make('button', { ariaPressed: grading === g.key, onclick: () => { grading = grading === g.key ? '' : g.key; many = 10; worst(); } }, make('i', { className: `grade ${g.key}` }), make('b', { textContent: g.name }), make('em', { textContent: (count[g.key] || 0).toLocaleString() }), make('small', { textContent: g.say }))));
  const rows = listOf(map.things, gradeOf, waits, grading), name = grading && gradeName(grading);
  $('w-what').textContent = `${name || 'Where a new photo would help'}: ${rows.length.toLocaleString()}`;
  $('w-how').textContent = name ? 'Those you see most of in a race come first.' : `Plain blocks first, then best guesses, then distant photos. In each, those you see most of in a race come first.${close ? ` ${close} are left out, as a close photo of each is here already and waits for Claude.` : ''}`;
  $('w-all').hidden = !grading;
  $('worst').replaceChildren(...rows.slice(0, many).map((t) => make('li', {}, item(t)))); $('more').hidden = many >= rows.length;
}
$('w-all').onclick = () => { grading = ''; many = 10; worst(); };
// How well photographs cover the ground itself (coverage.py), as it stood when that was last run.
let seen = null, patched = false;
function patches(on) { if (on && pinned && !shown) grades(false); patched = on; $('ground').classList.toggle('on', on); $('ground').setAttribute('aria-pressed', on); $('ground').textContent = on ? 'Hide photo cover' : 'Show photo cover'; card(); draw(); }
$('ground').onclick = () => patches(!patched);
async function loadSeen() {
  const r = await fetch('seen.json'); if (!r.ok) return;
  const d = await r.json(), picture = new Image(); picture.src = 'seen.png'; await picture.decode(); seen = { ...d, picture };
  const [none, far, fair, close] = d.share; $('share').textContent = `${close}% of the land has a close photo, ${fair}% a fair one, ${far}% only a far one, and ${none}% none. Click a patch to see it on the map.`;
  $('patches').replaceChildren(...d.patches.slice(0, 15).map((p) => make('li', {}, make('button', { className: 'it', onclick: () => { if (shown) $('three').click(); choose(null); patches(true); const r2 = Math.max(150, Math.sqrt(p.of * 1e4) * 0.7); fly(p.c[0] - r2, p.c[1] - r2, p.c[0] + r2, p.c[1] + r2); } },
    make('b', { textContent: `Near ${p.n}` }), make('small', { textContent: `${p.ha} hectares without a fair photo${p.none ? `, ${p.none} of them with none` : ''}.` })))));
  card();
}
// Photos Claude could not place, with what it asks of each (`ask`), to step through without leaving the page: a link from a chat loads it all again (Andy, 2026-12-29).
const needsHelp = (p) => !p.answer && (pileOf(p) === 'stuck' || !!p.ask && !p.view); // `answer`: what Andy said to it, for Claude to read
$('helps').onclick = () => { const ids = list().filter(([, p]) => needsHelp(p)).map((e) => e[0]); if (!ids.length) return; walking = { ids, what: 'that Claude needs help with' }; open(ids[0]); };
$('usedby').onchange = () => home();
$('more').onclick = () => { many += 30; worst(); };
function home() {
  if (!map) return; worst(); reviews.draw(); toSee(); const sum = (f) => map.areas.reduce((n, a) => n + f(a), 0), all = sum((a) => a.all), got = sum((a) => a.got), part = sum((a) => a.part);
  const bare = map.things.filter((t) => t.s >= SEEN && reach(covered.get(t.i)) === 'clear' && sidesOf(t, covered.get(t.i)).none.length).length;
  $('total').textContent = `${(all - got - part).toLocaleString()} buildings are in no photo yet`;
  $('sub').textContent = `Of the ${all.toLocaleString()} that can be seen from a boat within about 1.5 km, ${got.toLocaleString()} have a wall clear enough in a photo to read its windows, though ${bare.toLocaleString()} of those have a side nobody has. Another ${part.toLocaleString()} show only their colours or roof, or were read off a 360. Worked out from where each photo was taken.`;
  $('mine').hidden = !photos.size;
  const stuck = list().filter(([, p]) => needsHelp(p)).length; $('helps').hidden = !stuck; $('helps').textContent = stuck === 1 ? 'Help Claude line up 1 photo' : `Help Claude line up ${stuck} photos`;
  const every = list(), many = (u) => every.filter(([, p]) => usedOf(p) === u).length, had = (u) => every.filter(([, p]) => extrasOf(p) === u).length, [what, pick] = $('usedby').value.split(' ');
  const has = (id) => talk.onPhoto(id), fits = (id, p) => !pick || (what === 'ask' ? needsHelp(p) : what === 'comments' ? (pick === 'none' ? !has(id).length : pick === 'open' ? has(id).some((o) => o.state !== 'done') : has(id).some((o) => o.state === pick)) : (what === 'extras' ? extrasOf(p) : what === 'placed' ? pileOf(p) : usedOf(p)) === pick), all1 = pick === 'open' || pick === 'look' || $('usedby').value === 'placed none', shown1 = every.filter(([id, p]) => fits(id, p) && (all1 || listed(p)));
  if (what === 'placed' || what === 'ask') shown1.sort((a, b) => !!goes(b[1]) - !!goes(a[1]));
  const put = (u) => every.filter(([, p]) => pileOf(p) === u).length;
  $('usedsum').textContent = `${put('good')} photos lined up, ${put('again')} redone by Claude for you to double-check, ${every.filter(([, p]) => needsHelp(p)).length} that Claude needs help with, ${put('claude')} roughly by Claude for you to look at, ${put('passed')} approved by Claude, ${put('right')} roughly by Claude that you said look right, ${put('you')} roughly by you, ${put('wrong')} that you said are not right, ${put('wait')} waiting to be, and ${put('none')} kept only for reference. Detail taken into the model: ${many('most')} photos used, ${many('some')} partly used, ${many('none')} not used yet. Incidental detail, such as parked boats: ${had('done')} done, ${had('some')} with some to bring in, ${had('none')} not checked yet.`;
  $('grid').replaceChildren(...shown1.map(([id, p]) => { const n = tally(covers.get(id)).all || of(id).length, open1 = has(id).filter((o) => o.state !== 'done').length; return make('button', { onclick: () => { walking = pick ? { ids: shown1.map((e) => e[0]), what: `in "${$('usedby').selectedOptions[0].textContent}"` } : null; open(id); } }, make('img', { src: blob(p.thumb), alt: p.note || p.name || 'Photo', loading: 'lazy' }), make('span', { className: n || p.view ? '' : 'no' }, make('i', { className: `u ${usedOf(p)}`, title: `${USED[usedOf(p)]}. ${EXTRAS[extrasOf(p)]}` }), make('b', { textContent: num(p) }), ' ', n || p.view ? `${p.year || yearOf(p) ? `${p.year || yearOf(p)}, ` : ''}${[linedWords(p), n && `${n} building${n > 1 ? 's' : ''}`].filter(Boolean).join(', ')}` : PILES[pileOf(p)].replace(/^./, (a) => a.toLowerCase()), (what === 'placed' || what === 'ask') && goes(p) ? `, ${goes(p)}` : '', open1 ? make('b', { className: 'talks', textContent: `, ${open1} comment${open1 > 1 ? 's' : ''}` }) : '')); }));
  const left = (a) => a.got < a.all || a.wanted.some(() => !a.old.size);
  $('areas').replaceChildren(...map.areas.filter((a) => a.all).sort((a, b) => left(b) - left(a)).map((a) => {
    const i = make('i'), h = make('i', { className: 'part' }); i.style.width = `${100 * a.got / a.all}%`; h.style.width = `${100 * a.part / a.all}%`;
    const b = make('button', { onclick: () => { choose(null); flyTo(map.things.filter((t) => map.areas[t.a] === a && t.s >= SEEN), 25); } }, make('b', { textContent: a.name }), make('em', { textContent: `${a.got} clear, ${a.all - a.got - a.part} missing of ${a.all}` }), make('div', { className: 'bar' }, i, h));
    for (const [no, text] of a.wanted) b.append(make('small', { textContent: `Old photos wanted (${no}): ${text}${a.old.size ? `. ${a.old.size} matched so far, up to ${OLD}` : ''}` }));
    return b;
  }));
}
// What a photo shows, once Claude has worked it out for the view it has now.
function shows(id) {
  const p = photos.get(id), c = covers.get(id); if (!c || !p.view?.eye || p.view.eye.some((v, i) => Math.abs(v - c.eye[i]) > 0.01)) return '';
  const { all, clear } = tally(c); return all ? `Shows ${all} building${all > 1 ? 's' : ''}, ${clear ? `${clear} clearly` : 'none clearly'}` : 'Shows no building well enough to use';
}
// Back and Next go through every photo, or those that the list was showing when this one was opened from it.
let walking = null;
const walk = () => { const some = walking?.ids.filter((id) => photos.has(id)); if (some?.includes(cur)) return some; walking = null; return list().filter(([id, p]) => id === cur || listed(p)).map((e) => e[0]); };
const rows = new Map(); // a row for each of the photo's arrows, kept while it is there: a row made afresh as its note is saved loses the press on its X (Andy, 2026-12-29)
function info() {
  const p = photos.get(cur); if (!p) return; const all = of(cur), ids = walk(), at = ids.indexOf(cur), n = all.length, pile0 = pileOf(p); said();
  $('where').replaceChildren(make('b', { textContent: num(p) }), ` (${at + 1} of ${ids.length}${walking ? ` ${walking.what}` : ''})`); $('prev').disabled = at <= 0; $('next').disabled = at >= ids.length - 1; $('undo').disabled = !undos.length;
  $('back').textContent = walking?.review ? 'Back to the review' : 'All photos'; offer(); $('unline').hidden = !p.view; $('holds').hidden = !!p.view; $('holds').textContent = p.view ? '' : holds(p); $('used').textContent = `${USED[usedOf(p)]}${usedOf(p) === 'none' ? ': its detail is not in the model.' : '.'}${p.left ? ` Still to take: ${p.left}` : ''}`; $('extras').textContent = `${EXTRAS[extrasOf(p)]}${p.seen ? `: ${p.seen}` : '.'}`; $('ask').hidden = !needsHelp(p) && !p.answer && pile0 !== 'wrong'; $('ask').textContent = pile0 === 'wrong' ? `You said: ${p.wrong || 'not right'}` : p.answer ? `${p.ask ? `${p.ask} ` : ''}You answered: ${p.answer}` : needsHelp(p) ? p.ask || 'Claude could not find where this was taken from. A rough line-up from you is enough.' : ''; $('tide').textContent = tideWords(p); $('tide').hidden = !p.taken && !p.show?.tide; const state = placedOf(p), wait = state === 'wait'; const pile = pileOf(p); $('placed').className = pile === 'wrong' ? 'rough' : state; $('placed').textContent = PILES[pile]; const toLook = ['claude', 'again', 'stuck', 'wrong'].includes(pile); $('right').hidden = !p.view || byAndy(p) || !toLook && p.checked !== 'yes'; $('right').className = toLook ? 'main' : ''; $('right').textContent = toLook ? 'Looks right' : pile === 'passed' ? 'Take back Claude’s approval' : 'Take back “looks right”'; $('judged').hidden = pile !== 'passed' && !(['claude', 'again'].includes(pile) && doubtOf(p)); $('judged').textContent = $('judged').hidden ? '' : pile === 'passed' ? 'Claude compared this with the 3D view and approved it. You have not checked it.' : `Claude’s verdict: ${verdict(p)}`; $('doing').hidden = !wait && !byAndy(p) && (!p.status || p.status === 'Lined up.'); $('doing').textContent = wait ? 'Claude lines a photo up before building what it shows, or you can line it up roughly now.' : byAndy(p) ? 'Claude has not fitted your line-up exactly yet.' : p.status ? `Claude: ${p.status}` : '';
  $('sum').textContent = `${p.year || yearOf(p) ? `${p.year || yearOf(p)}. ` : ''}${shows(cur) || (n ? `${n} matched` : 'Year, notes and credit')}`;
  for (const f of ['year', 'note', 'credit', 'link']) if (document.activeElement !== $(f)) $(f).value = p[f] || '';
  const from = /^https?:\/\/\S+$/i.test(p.link || '') ? p.link : ''; $('source').hidden = !from; if (from) { $('source').href = from; $('source').textContent = `Open where it came from (${new URL(from).hostname})`; }
  $('year').placeholder = p.taken ? p.taken.slice(0, 4) : 'about 1985'; $('exif').textContent = p.taken && !p.year ? `Taken as ${p.taken.slice(0, 4)}, from the file's date of ${p.taken}. Type another year if that is only when it was scanned.` : '';
  const now = all.map((l) => {
    const t = thing(l.thing); let row = rows.get(l.id);
    if (!row) { const note = make('input', { placeholder: t.k === 'spot' ? 'What is it?' : 'Note', ariaLabel: `Note about ${called(t)}`, onchange: () => { const now = links.get(l.id); if (now) put(l.id, { ...bare(now), note: note.value.trim() }).catch(failed); } });
      rows.set(l.id, row = make('li', {}, make('button', { className: 'n', ariaLabel: `Show the arrow to ${called(t)}`, onclick: () => light(l.id) }), make('span', { textContent: called(t) }), note, make('button', { className: 'x', textContent: '×', ariaLabel: `Remove the arrow to ${called(t)}`, onclick: () => { undos.push([l.id, bare(links.get(l.id))]); if (active === l.id) active = null; put(l.id, null).catch(failed); } }))); }
    row.className = l.id === active ? 'act' : ''; const note = row.children[2]; if (document.activeElement !== note) note.value = l.note || ''; return row;
  });
  for (const [id, row] of rows) if (!now.includes(row)) { row.remove(); rows.delete(id); }
  now.forEach((row, i) => { if ($('links').children[i] !== row) $('links').insertBefore(row, $('links').children[i] || null); });
}
let saving; const save = (f, v) => { const id = cur, p = photos.get(id); if (!p || !ready || (p[f] || '') === v) return; photos.set(id, { ...p, [f]: v }); db.doc(`photos/${id}`).update({ [f]: v }).catch(failed); changed(); };
for (const f of ['year', 'note', 'credit', 'link']) $(f).addEventListener('change', (e) => save(f, e.target.value.trim()));
function changed() { photosAt = null; checks.changed(); if (checks.on) return; follow(); sortThings(); pins3(); hang3(); if (cur && !photos.has(cur)) return show(null); if (cur) { info(); pins(); } else home(); if (sel) card(); draw(); }
function show(id) {
  if (cur !== id) { undos = []; wait = null; active = null; talk.leave(id); mark(false); }
  reviews.hide(); cur = id; sel = null; lay(null); $('photo').hidden = !id; $('home').hidden = !!id; $('del').textContent = 'Delete this photo'; armed = false;
  named(); card(); rings(); if (!id) { home(); draw(); return; }
  $('info').open = innerWidth > 760; pic.src = blob(photos.get(id).asset); info(); hint(); fit();
}
function open(id) { const to = photos.get(id).view; passing = shown && !!to; show(id); passing = false; if (to) return lineup(id); const on = of(id).map((l) => thing(l.thing)); if (on.length) flyTo(on, 60); }
let armed = false;
$('del').onclick = async () => {
  if (!armed) { armed = true; const n = of(cur).length; $('del').textContent = n ? `Delete the photo and its ${n} arrow${n > 1 ? 's' : ''} for good?` : 'Delete it for good?'; return; }
  const id = cur, p = photos.get(id), mine = [...links.values()].filter((l) => l.photo === id);
  try { for (const l of mine) await db.doc(`links/${l.id}`).delete(); await db.doc(`photos/${id}`).delete(); if (covers.has(id)) await db.doc(`covers/${id}`).delete(); for (const a of [p.asset, p.thumb]) await assets?.delete(a).catch(() => {}); } catch (e) { failed(e); }
};

// ---- adding photos
const camera = async (file) => readCamera(await file.slice(0, 262144).arrayBuffer()); // what the file says of it, if the camera wrote anything
const shrink = async (img, most, q) => { const f = Math.min(1, most / Math.max(img.width, img.height)), c = make('canvas', { width: Math.round(img.width * f), height: Math.round(img.height * f) }), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height); return { w: c.width, h: c.height, blob: await new Promise((r) => c.toBlob(r, 'image/jpeg', q)) }; };
let busy = false;
async function add(files) {
  files = [...files].filter((f) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|heic|bmp|tiff?)$/i.test(f.name)); if (!files.length) return;
  if (!ready || !assets) return toast('Photos can only be added when you are signed in on claude.ai.');
  if (busy) return toast('Still adding the last ones. Try again in a moment.');
  busy = true; const added = [], bad = []; let same = null, why = '';
  for (const [i, f] of files.entries()) {
    toast(`Adding photo ${i + 1} of ${files.length}`, true);
    const twin = list().find(([, p]) => p.name === f.name && p.bytes === f.size); if (twin) { same = twin[0]; continue; }
    try {
      const img = await createImageBitmap(f), { taken, time, shot } = await camera(f).catch(() => ({ taken: '', shot: null })), plain = /^image\/(jpeg|png|webp)$/.test(f.type) && f.size < 1.5e6;
      const big = plain ? { w: img.width, h: img.height, blob: f } : await shrink(img, 3200, 0.85), small = await shrink(img, 360, 0.8); img.close();
      const a = await assets.upload(big.blob), t = await assets.upload(small.blob), ref = db.collection('photos').doc();
      const row = { asset: a.id, thumb: t.id, w: big.w, h: big.h, name: f.name, bytes: f.size, year: '', note: '', no: 1 + Math.max(0, ...[...photos.values()].map((q) => q.no || 0)), taken, ...(time && { time }), ...(shot && { shot }), at: Date.now() - i * 1e5 };
      await ref.set(row); photos.set(ref.id, row); added.push(ref.id); changed();
    } catch (e) { bad.push(f.name); why = e?.name === 'InvalidStateError' || e?.name === 'EncodingError' ? 'this browser cannot read that kind of file. Save it as a JPEG first' : e?.message || 'no answer'; }
  }
  busy = false;
  if (bad.length) toast(`Not added: ${bad.join(', ')}. The reason: ${why}.`); else toast(added.length ? `${added.length} added` : 'You have added that one before');
  const go = added[0] || same; if (go) open(go);
}
// A page here cannot read other sites, so a link waits in `wants` until Claude has fetched the photo, with what its file and its page say of it.
const wants = new Map();
function waiting() {
  $('wants').replaceChildren(...[...wants].sort(([, a], [, b]) => b.at - a.at).map(([id, w]) => { let name = w.url; try { const u = new URL(w.url); name = `${u.hostname}: ${decodeURIComponent(u.pathname.split('/').pop() || u.pathname)}`; } catch { /* as typed */ }
    return make('li', {}, make('span', { textContent: `${name}. ${w.status || 'Waiting for Claude to fetch it.'}` }), make('button', { className: 'x', textContent: '×', ariaLabel: `Take away the link to ${name}`, onclick: () => db.doc(`wants/${id}`).delete().catch(failed) })); }));
}
async function want(url) {
  if (!ready) return toast('Not connected yet, so nothing can be saved.');
  if ([...wants.values()].some((w) => w.url === url) || list().some(([, p]) => p.link === url)) return toast('You have added that one before');
  try { await db.collection('wants').doc().set({ url, at: Date.now() }); toast('Link saved for Claude to fetch.'); } catch (e) { failed(e); }
}
$('byurl').onsubmit = (e) => { e.preventDefault(); const u = $('url').value.trim(); if (/^https?:\/\/\S+$/i.test(u)) { want(u); $('url').value = ''; } else toast('That is not a link to a photo.'); };
$('add').onclick = $('add2').onclick = () => $('file').click();
$('file').onchange = (e) => { add(e.target.files); e.target.value = ''; };
// Ctrl+V: into the comment being written, if one is, or else among the photos.
addEventListener('paste', (e) => {
  const typed = /INPUT|TEXTAREA/.test(e.target.tagName), text = e.clipboardData?.getData('text/plain').trim() || '';
  const f = [...(e.clipboardData?.items || [])].filter((x) => x.kind === 'file' && x.type.startsWith('image/')).map((x) => x.getAsFile()).filter(Boolean); if (!f.length) { if (!typed && !talk.shown() && /^https?:\/\/\S+$/i.test(text)) { e.preventDefault(); want(text); } return; }
  e.preventDefault(); if (talk.shown()) return talk.attach(f[0]).catch(() => toast('This browser cannot read that picture. Save it as a JPEG and add it instead.'));
  add(f.map((x, i) => new File([x], `pasted-${Date.now()}-${i}.${x.type.split('/')[1]}`, { type: x.type })));
});
window.focus(); // a page inside another hears no keys until it has been clicked, or this has worked
addEventListener('dragover', (e) => { e.preventDefault(); $('side').classList.add('over'); }); addEventListener('dragleave', () => $('side').classList.remove('over'));
addEventListener('drop', (e) => { e.preventDefault(); $('side').classList.remove('over'); add(e.dataTransfer.files); });

// ---- the rest of the buttons
$('in').onclick = () => zoom(1.7); $('out').onclick = () => zoom(1 / 1.7); $('spot').onclick = () => spot(!spotting);
$('back').onclick = () => { const r = walking?.review; show(null); if (r) reviews.show(r, true); }; $('undo').onclick = undo;
const turn = (n) => { const ids = walk(), to = ids[ids.indexOf(cur) + n]; if (to) open(to); }; $('prev').onclick = () => turn(-1); $('next').onclick = () => turn(1);
addEventListener('keydown', (e) => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if ((e.ctrlKey || e.metaKey) && e.key === 'z' && cur) { e.preventDefault(); undo(); }
  else if (e.key === 'Escape') { wait = null; active = null; spot(false); choose(null); } else if (cur && !shown && e.key === 'ArrowLeft') turn(-1); else if (cur && !shown && e.key === 'ArrowRight') turn(1);
});
// To a place copied from Google Maps, on the map or in the 3D view, whichever is up (Andy, 2026-12-30). While a photo is being lined up only the view goes there.
function goTo({ lat, lon }) {
  const [x, z] = toGame(lat, lon), t = spotAt(`spot:${Math.round(x)}:${Math.round(z)}`); flyTo([t], 60); if (laid) touched(); else choose(t.i);
}
$('coords').onclick = () => { const f = $('to'); f.hidden = !f.hidden; $('coords').classList.toggle('on', !f.hidden); $('to-no').hidden = true; if (!f.hidden) { $('to-at').value = ''; $('to-at').focus(); } };
$('to').onsubmit = (e) => { e.preventDefault(); const got = readPlace($('to-at').value); $('to-no').hidden = !got.error; $('to-no').textContent = got.error || ''; if (got.error) return; $('coords').click(); goTo(got); };
$('to-at').onpaste = () => setTimeout(() => { if (!readPlace($('to-at').value).error) $('to').requestSubmit(); });
$('to-at').onkeydown = (e) => { if (e.key === 'Escape') $('coords').click(); };
$('q').oninput = () => {
  const q = $('q').value.trim().toLowerCase(), out = [], at = readPlace($('q').value); if (!at.error && map) out.push([`${at.lat.toFixed(5)}, ${at.lon.toFixed(5)}`, 'Go to this place', () => goTo(at)]); if (q.length > 1 && map) { for (const [id, p] of photos) if (num(p).toLowerCase() === q) out.push([num(p), 'Photo', () => openAt(id)]); for (const a of map.areas) if (a.name.toLowerCase().includes(q)) out.push([a.name, 'Area', () => flyTo(map.things.filter((t) => map.areas[t.a] === a), 25)]); for (const t of things.values()) if (t.n.toLowerCase().includes(q)) out.push([t.n, map.areas[t.a]?.name || t.k, () => { flyTo([t], 70); choose(t.i); }]); }
  $('hits').hidden = q.length < 2; $('hits').replaceChildren(...(out.length ? out.slice(0, 12).map(([n, w, go]) => make('button', { onclick: () => { $('hits').hidden = true; $('q').value = ''; $('q').blur(); go(); } }, n, ' ', make('small', { textContent: w }))) : [make('button', { textContent: 'Nothing by that name', disabled: true })]));
};
$('q').onkeydown = (e) => { if (e.key === 'Enter') $('hits').querySelector('button:not(:disabled)')?.click(); if (e.key === 'Escape') { $('q').value = ''; $('hits').hidden = true; } };
addEventListener('pointerdown', (e) => { if (!e.target.closest('.find')) $('hits').hidden = true; });
const sizes = new ResizeObserver(() => { refit(); draw(); }); sizes.observe(canvas); sizes.observe(stage);
const theme = new MutationObserver(repaint); theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', repaint);

// ---- start
async function loadMap() {
  const r = await fetch('map.json'); if (!r.ok) throw new Error('map'); map = await r.json();
  for (const t of map.things) things.set(t.i, t);
  for (const p of map.places) { const t = things.get(p.i); if (t) t.n = p.n; else things.set(p.i, Object.assign(p, { a: -1, s: 100 })); }
  const many = (rs, s) => { const p = new Path2D(); for (const r of rs) ring(p, r, s); return p; };
  shapes = { land: many(map.land, 10), dry: many(map.dry, 1), shoal: many(map.shoal, 1), roads: new Path2D(), paths: new Path2D() };
  for (const [big, ...r] of map.roads) { const p = big ? shapes.roads : shapes.paths; for (let i = 0; i < r.length; i += 2) p[i ? 'lineTo' : 'moveTo'](r[i], r[i + 1]); }
  map.areas.forEach((a, i) => { const own = map.things.filter((t) => t.a === i && t.s >= SEEN), mid = (n) => own.map((t) => t.c[n]).sort((p, q) => p - q)[own.length >> 1]; if (own.length) a.c = [mid(0), Math.min(...own.map((t) => t.c[1]).sort((p, q) => p - q).slice(own.length >> 3))]; });
  loadSeen().catch(() => {}); // the map does without it
  if (!returning) fly(-2700, -6700, 4300, 700);
  repaint(); changed(); arrive();
}
async function connect() {
  const slow = setTimeout(() => toast('Your photos have not loaded yet. Still trying.', true), 10000), use = (n) => (window.claude?.use ? claude.use(n) : null);
  [db, assets] = await Promise.all([use('db'), use('assets')]);
  if (!db) { clearTimeout(slow); for (const b of ['add', 'add2']) $(b).disabled = true; return toast('Photos cannot be saved in this view. Open the page on claude.ai, signed in.', true); }
  const due = new Set([photos, links]); const got = (into) => (snap) => { into.clear(); for (const d of snap.docs) into.set(d.id, into === links ? { ...d.data(), id: d.id } : d.data()); if (!snap.metadata.fromCache && due.delete(into) && !due.size) { ready = true; clearTimeout(slow); $('toast').hidden = !busy; } if (!pinDrag) changed(); arrive(); };
  const lost = (e) => { clearTimeout(slow); ready = false; toast(`The connection to your photos was lost (${e.code}). Reload the page to carry on.`, true); };
  const full = () => toast('One photo has more links than the page can read at once, so some are missing. Tell Claude.', true);
  whole(db.collection('photos'), 'no', NUMBERS, got(photos), lost, full); whole(db.collection('links'), 'photo', PHOTOS, got(links), lost, full);
  whole(db.collection('covers'), 'no', NUMBERS, (snap) => { covers.clear(); for (const d of snap.docs) covers.set(d.id, d.data()); changed(); }, lost, full);
  reviews.listen(db); checks.listen(db);
  db.collection('wants').onSnapshot((snap) => { wants.clear(); for (const d of snap.docs) wants.set(d.id, d.data()); waiting(); }, lost);
}

// A link into the page: #P208 opens that photo, #review-par-beach that place in the review queue, #w232699768 or #quay-new-grimsby-quay finds that building or place. The address keeps up with the photo that is open.
let went = false;
function follows() {
  const h = decodeURIComponent(location.hash.slice(1)); if (h === 'checks' || h === 'questions') return checks.open(h === 'questions' ? 'ask' : 'fit'); if (h.startsWith('review-')) { if (reviews.at !== h.slice(7)) reviews.show(h.slice(7)); return; } const [id] = [...photos].find(([, p]) => num(p) === h.toUpperCase()) || [], t = things.get(h) || things.get(h.replace('-', ':'));
  if (id) { if (id !== cur) openAt(id); } else if (t) { show(null); flyTo([t], 70); choose(t.i); } else if (h) toast('That link is to something the map does not hold.');
}
const named = () => { const h = checks.on ? (checks.tab === 'ask' ? '#questions' : '#checks') : reviews.at ? `#review-${reviews.at}` : cur ? `#${num(photos.get(cur))}` : sel && !sel.startsWith('spot:') ? `#${sel.replace(':', '-')}` : ''; if (went && location.hash !== h) history.replaceState(null, '', h || location.pathname + location.search); };
const arrive = async () => { if (went || !ready || !map) return; went = true; if (/^#(checks|questions)$/.test(location.hash)) { follows(); keeping(); } else { await back(); if (location.hash) follows(); } };
addEventListener('hashchange', follows);

// Each link opens the page afresh, so the 3D view is put back as it was left: whether it was up, and where it looked from. `opening` stays set if it never came up, and then it is not tried again.
async function back() {
  const last = kept('place'); draft = last?.draft?.eye?.length === 6 && last.draft.eye.every(Number.isFinite) ? last.draft : null; if (last?.eye?.length === 6 && last.eye.every(Number.isFinite) && last.shown && !shown && !kept('opening')) {
    kept('opening', true); await three(true, null); if (world && shown) world.stand(last.eye);
  }
  kept('opening', false); keeping();
}
const keeping = () => { setInterval(stay, 1000); addEventListener('pagehide', stay); };
let stood = '';
function stay() { if (shown && !world || checks.on) return; const now = { shown, eye: world ? world.where() : kept('place')?.eye, draft: laid && byHand ? { id: laid, eye: world.where(), lens: +$('l-lens').value, was: laidAt } : draft }, s = JSON.stringify(now); if (s !== stood) { stood = s; if (laid && byHand) now.draft.at = Date.now(); kept('place', now); } }
document.fonts?.ready.then(draw);
loadMap().catch(() => { $('total').textContent = 'The map did not load. Reload the page to try again.'; toast($('total').textContent, true); });
connect().catch(failed);
}
