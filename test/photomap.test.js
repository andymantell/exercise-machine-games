import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { lift, squeeze } from '../tools/photomap/pack.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { angleOf, fromGame, googleMaps, holds, levelWords, paceOf, paneAngle, photoAngle, readCamera, seaOf, tideOf, tideWords, toGame } from '../tools/photomap/page/camera.js';
import { gather, reach, sidesOf, tally, words } from '../tools/photomap/page/covers.js';
import { arrow, crop, twinOf, wantK } from '../tools/photomap/page/marks.js';
import { because, gradeOf, GRADES, listOf } from '../tools/photomap/page/grades.js';
import { readPlace } from '../tools/photomap/page/places.js';
import { cutOf, NUMBERS, PHOTOS, whole } from '../tools/photomap/page/whole.js';
import { onceOf, partOf, placing, toAsk, toCheck, verdict } from '../tools/photomap/page/checks.js';
import { heap, notesOf, photosOf } from '../tools/photomap/page/reviews.js';

// A JPEG's opening, with what a drone writes: made here, as no photo of Andy's goes in the repo.
function drone() {
  const b = new DataView(new ArrayBuffer(600)), u2 = (a, n) => b.setUint16(a, n, true), u4 = (a, n) => b.setUint32(a, n, true), text = (a, s) => [...s].forEach((c, i) => b.setUint8(a + i, c.charCodeAt(0)));
  const row = (a, tag, type, n, v) => { u2(a, tag); u2(a + 2, type); u4(a + 4, n); if (typeof v === 'string') text(a + 8, v); else if (type === 3) u2(a + 8, v); else u4(a + 8, v); };
  b.setUint16(0, 0xffd8); b.setUint16(2, 0xffe1); b.setUint16(4, 300); text(6, 'Exif'); const t = 12;
  text(t, 'II'); u2(t + 2, 42); u4(t + 4, 8);
  u2(t + 8, 2); row(t + 10, 0x8769, 4, 1, 40); row(t + 22, 0x8825, 4, 1, 80);
  u2(t + 40, 2); row(t + 42, 0x9003, 2, 20, 150); row(t + 54, 0xa405, 3, 1, 24);
  u2(t + 80, 4); row(t + 82, 1, 2, 2, 'N'); row(t + 94, 2, 5, 3, 180); row(t + 106, 3, 2, 2, 'W'); row(t + 118, 4, 5, 3, 204);
  text(t + 150, '2018:06:28 08:33:07');
  [[49, 1], [580293, 10000], [0, 1], [6, 1], [159791, 10000], [0, 1]].forEach(([n, d], i) => { u4(t + 180 + i * 8, n); u4(t + 184 + i * 8, d); });
  b.setUint16(304, 0xffe1); b.setUint16(306, 200); text(308, 'http://ns.adobe.com/xap drone-dji:RelativeAltitude="+23.00" drone-dji:GimbalYawDegree="+163.50" drone-dji:GimbalPitchDegree="-0.50"');
  return b.buffer;
}

test('a photo says when, where and with what lens it was taken', () => {
  const { taken, time, shot } = readCamera(drone());
  assert.deepEqual([taken, time], ['2018-06-28', '08:33']);
  assert.deepEqual({ ...shot, at: 0 }, { lens35: 24, up: 23, face: 163.5, tip: -0.5, at: 0 });
  assert.ok(Math.hypot(shot.at[0] - 4173, shot.at[1] + 6169.7) < 0.3, `${shot.at}`); // by pyproj
  assert.deepEqual(readCamera(new ArrayBuffer(50)), { taken: '', shot: null });
});

test('the lens is the same whatever the shape of the window', () => {
  assert.ok(Math.abs(angleOf(24, 1650, 1099) - 53.1) < 0.2);
  for (const part of [0.3, 0.44, 1]) assert.ok(Math.abs(photoAngle(paneAngle(51.6, part), part) - 51.6) < 1e-9);
  assert.ok(paneAngle(51.6, 0.4376) > 90);
  assert.ok(Math.hypot(toGame(49.93, -6.3)[0] - 1521, toGame(49.93, -6.3)[1] + 2179) < 1);
  for (const [x, z] of [[-1981, 1798], [4188.5, -6099.5], [183, -7719]]) { const [gx, gz] = toGame(...fromGame(x, z)); assert.ok(Math.hypot(gx - x, gz - z) < 0.01); } // and back, from one end of the islands to the other
  assert.match(googleMaps(1521, -2179.1, 2), /center=49\.930000%2C-6\.300000&zoom=18&basemap=satellite$/);
});

test('the page says whether a photo can be placed from its file alone', () => {
  assert.match(holds({ shot: readCamera(drone()).shot }), /GPS.*enough/);
  assert.match(holds({ shot: { at: [0, 0] } }), /probably/);
  assert.match(holds({ shot: null }), /does not say where.*roughly/);
  assert.match(holds({ shot: { lens35: 24 } }), /only the lens/);
  assert.equal(holds({ view: {}, shot: null }), 'Lined up.');
});

// Checked against two photos of the same sands at St Martin's a day apart, dry in one and covered in the other.
test('the page says what the tide was doing in a photo', () => {
  assert.match(tideWords({ taken: '2018-06-27', time: '10:47' }), /10:47.*very low: 1\.4 m and falling, low water 11:2\d/);
  assert.match(tideWords({ taken: '2018-06-26', time: '16:07' }), /very high: 5\.0 m and rising/);
  assert.ok(seaOf({ taken: '2018-06-27', time: '10:47' }).tide.level < -1.6);
  assert.match(tideWords({ taken: '2018-06-27' }), /not known/);
  assert.equal(tideWords({}), '');
  assert.equal(seaOf({ taken: '2018-06-27' }), null);
  // A tide set by hand goes before the prediction, and the sun stays where it was.
  const show = { tide: tideOf(2) }, set = seaOf({ taken: '2018-06-27', time: '10:47', show });
  assert.equal(set.tide.level, 2); assert.equal(set.time, '10:47');
  assert.match(tideWords({ taken: '2018-06-27', show }), /set to 5\.2 m, very high/);
  for (const l of [-3, 0, 3]) { const { level, range, hour } = tideOf(l); assert.equal(level, l); assert.ok(range >= 5 && hour >= 0 && hour <= 6.3); }
  assert.equal(levelWords(-2.4), '0.8 m, very low');
});

test('a building says which photos show it and which sides none does', () => {
  const eye = [0, 50, 0, 1, 40, 1], photos = new Map([['a', { no: 24, view: { eye } }], ['b', { no: 25, view: { eye } }], ['c', { no: 26, view: { eye: [9, 9, 9, 1, 1, 1] } }]]);
  const covers = new Map([['a', { eye, things: { w1: [60, 30, 0, 0, 40], w2: [0, 0, 0, 0, 30] } }], ['b', { eye, things: { w1: [20, 55, 0, 0, 0], w3: [15, 0, 0, 0, 10] } }], ['c', { eye, things: { w1: [0, 0, 90, 0, 0] } }]]);
  const by = gather(covers, photos), name = (id) => `P${photos.get(id).no}`;
  assert.deepEqual(by.get('w1').map((c) => c.photo), ['a', 'b']); // c has been lined up again since
  assert.deepEqual(['w1', 'w2', 'w3', 'w4'].map((id) => reach(by.get(id))), ['clear', 'part', '', '']);
  assert.deepEqual(sidesOf({ f: 7 }, by.get('w1')), { clear: ['north', 'east'], fair: [], none: ['south'] }); // its west wall is shared
  assert.deepEqual(words({ f: 7 }, by.get('w1'), name), ['Clear in P24 and P25: the north and east sides.', 'No photo shows the south side.']);
  assert.deepEqual(words({}, by.get('w2'), name), ['Only its roof, or a far view, in P24.']);
  assert.deepEqual(tally(covers.get('a')), { all: 2, clear: 1 });
});

test('a building is graded by the closest photo it was made from, and listed worst first', () => {
  const t = (i, o, q = 50) => ({ i, r: [[]], k: '', q, o, s: 9 }), seen = (wall, photo = 'p9') => [{ photo, row: [wall, 0, 0, 0, 60] }], name = (id) => `P${id.slice(1)}`;
  const how = { built: { near: [420, 7, 1, 0], far: [80, 84, 1, 0], roof: [300, 5, 0, 1], scrap: [0] }, made: new Set(['near', 'far', 'roof', 'scrap', 'new', 'likely']), guesses: new Set(['likely']) };
  const g = (i, photos) => gradeOf(t(i), photos, how);
  assert.deepEqual(['near', 'far', 'roof', 'scrap', 'likely', 'block'].map((i) => g(i)), ['near', 'far', 'far', 'far', 'guess', 'plain']);
  assert.deepEqual([g('new'), g('new', seen(200)), g('block', seen(900))], ['far', 'near', 'plain'], 'one made since, and a block that a photo shows close is a block still');
  assert.deepEqual([gradeOf({ ...t('q'), k: 'quay' }, null, how), gradeOf({ i: 'x', r: [[]] }, null, how)], [null, null]);
  const why = (i, photos, linked) => because(t(i), g(i, photos), photos, how, name, linked);
  assert.equal(why('block'), 'No photo of it yet.'); assert.match(why('block', seen(60)), /P9, which is a distant one/); assert.match(why('block', seen(0)), /only its roof/); assert.match(why('block', seen(200)), /only waits to be modelled/); assert.match(why('block', null, ['p3']), /^P3 may show it/);
  assert.equal(why('far'), 'The closest photo it was made from is P84, taken from the air.'); assert.match(why('far', seen(200)), /P9 may show it closer/);
  assert.equal(why('far', seen(200, 'p84')), why('far'), 'the one it was made from is no news'); assert.match(why('scrap'), /only a little/);
  const all = [t('near', 9), t('far', 9), t('block', 1), t('block2', 3), t('likely', 2)], grade = (x) => gradeOf(x, null, how), ids = (pick, waits = () => false) => listOf(all, grade, waits, pick).map((x) => x.i);
  assert.deepEqual(ids(''), ['block2', 'block', 'likely', 'far']); assert.deepEqual(ids('', (x) => x.i === 'block2'), ['block', 'likely', 'far']); assert.deepEqual(ids('near'), ['near']);
});

test('the grades know every building made by hand, and its photo by number', () => {
  const read = (p) => JSON.parse(readFileSync(new URL(`../tools/photomap/${p}`, import.meta.url))), built = read('page/built.json'), ids = new Set(read('page/map.json').things.map((t) => t.i));
  for (const [id, v] of Object.entries(built)) assert.ok(ids.has(id) && (v.length === 1 ? v[0] === 0 : v.length === 4 && v[0] > 0 && v[1] > 0), id);
  for (const id of read('guesses.json')) assert.ok(ids.has(id), id);
  assert.equal(new Set(GRADES.map((g) => g.key)).size, 4);
});

test('a place is read however Google Maps gives it', () => {
  const near = (text, rough) => { const p = readPlace(text); assert.ok(Math.abs(p.lat - 49.9146) < 0.0001 && Math.abs(p.lon + 6.3157) < 0.0001, `${text}: ${JSON.stringify(p)}`); assert.equal(p.rough, rough); };
  near('49.914628607967586, -6.315641377774283', 1); near('WM7M+RP Isles of Scilly', 8); near('8CXMWM7M+RP', 8);
  near('https://www.google.com/maps/place/X/@49.91,-6.31,17z/data=!3m1!4b1!4m6!8m2!3d49.9146286!4d-6.3156414', 1); near('https://www.google.com/maps/@49.9146,-6.3157,19z', 100);
  near('https://www.google.com/maps/search/?api=1&query=49.9146%2C-6.3157', 1); near(`49°54'52.6"N 6°18'56.5"W`, 1);
  for (const bad of ['', 'the galley', '51.5072, -0.1276', 'https://maps.app.goo.gl/abc']) assert.ok(readPlace(bad).error, bad);
});

test('a mark on a photo falls on the same place in the 3D view', () => {
  const rect = [0, 0.25, 1, 0.75], pane = [800, 800], near = (a, b) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 1e-9, `${a}`));
  near(twinOf([0.5, 0.5], rect, pane, 5), [0.5, 0.5]);
  near(twinOf([0, 0], rect, pane), [0, 0.25]);
  near(twinOf([1, 0.5], rect, pane, 90), [0.5, 0]); // a camera leaned right over: the photo is turned back the other way
});

test('a comment shows its mark with something round it, and never past the edge of the photo', () => {
  const p = { w: 3200, h: 2133 };
  for (const m of [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 0.5, y: 0.2 }, { x: 0.1, y: 0.1, w: 0.5, h: 0.02 }]) {
    const c = crop(m, p); assert.ok(c.x >= 0 && c.y >= 0 && c.x + c.w <= p.w + 1e-6 && c.y + c.h <= p.h + 1e-6, JSON.stringify(c));
    assert.ok(c.x <= m.x * p.w && c.x + c.w >= (m.x + (m.w || 0)) * p.w - 1e-6); assert.equal(c.h / c.w, 0.75);
  }
  const all = crop({ x: 0, y: 0, w: 1, h: 1 }, p); assert.ok(all.w >= p.w && all.h >= p.h);
  const fit = 0.25; assert.equal(wantK({ x: 0, y: 0, w: 1, h: 1 }, p, [800, 600]), fit); assert.equal(wantK({ x: 0.5, y: 0.5, w: 0.01, h: 0.01 }, p, [800, 600]), fit * 3);
});

test('the review queue: the longest waiting first, and every photo found by its number', () => {
  const all = [{ id: 'a', at: '2', state: 'ready' }, { id: 'b', at: '1' }, { id: 'c', at: '0', state: 'back' }, { id: 'd', state: 'done', doneAt: '3' }, { id: 'e', state: 'done', doneAt: '4' }];
  assert.deepEqual(['ready', 'back', 'done'].map((h) => heap(all, h).map((r) => r.id).join('')), ['ba', 'c', 'ed']);
  const photos = new Map([['x', { no: 226 }], ['y', { no: 224 }]]);
  assert.deepEqual(photosOf({ photos: [224, 'P226', 224, 9] }, photos), [['y', 'x'], ['P9']]);
  assert.deepEqual(photosOf({}, photos), [[], []]);
  assert.deepEqual(notesOf({ notes: { b: { at: '2', text: 'two' }, a: { at: '1', text: 'one' } } }).map((n) => n.text), ['one', 'two']);
});

test('a collection of more than 1,000 is read whole, in parts', () => {
  const rows = Array.from({ length: 2500 }, (_, i) => ({ id: `d${i}`, no: i + 1 })), subs = [], heard = [];
  const query = (tests, most = 1000) => ({ where: (f, op, v) => query([...tests, (r) => (op === '<' ? r[f] < v : r[f] >= v)], most), limit: (n) => query(tests, n), onSnapshot: (f) => { subs.push((fromCache) => f({ docs: rows.filter((r) => tests.every((t) => t(r))).slice(0, most), metadata: { fromCache } })); return () => {}; } });
  let full = 0; whole(query([]), 'no', [800, 1600, 2400], (s) => heard.push(s), () => {}, () => { full++; });
  subs.slice(0, 3).forEach((f) => f(false)); assert.equal(heard.length, 0); // not before all have come
  subs[3](true); assert.equal(heard.at(-1).metadata.fromCache, true); subs[3](false);
  assert.deepEqual([heard.at(-1).docs.length, new Set(heard.at(-1).docs.map((d) => d.id)).size, heard.at(-1).metadata.fromCache, full], [2500, 2500, false, 0]);
  for (const cuts of [NUMBERS, PHOTOS]) assert.deepEqual([...cuts].sort((a, b) => (a < b ? -1 : 1)), cuts);
});

// A store that answers at once or later, and counts what is being listened to.
function pretend(rows, later = false) {
  const live = new Set(), query = (tests, most) => ({ where: (f, op, v) => query([...tests, (r) => (op === '<' ? r[f] < v : r[f] >= v)], most), limit: (n) => query(tests, n),
    onSnapshot: (f) => { const l = () => f({ docs: rows.filter((r) => tests.every((t) => t(r))).slice(0, most).map((r) => ({ id: r.id, data: () => r })), metadata: { fromCache: false } }); live.add(l); if (!later) l(); return () => live.delete(l); } });
  return { live, all: query([], 1000), fire: () => { for (const l of [...live]) if (live.has(l)) l(); } };
}

test('a part of a collection that fills up is cut until none is full', () => {
  for (const later of [false, true]) {
    const rows = Array.from({ length: 9000 }, (_, i) => ({ id: `l${i}`, photo: `tc${1000 + (i % 900)}` })), s = pretend(rows, later), heard = []; let full = 0;
    const stop = whole(s.all, 'photo', PHOTOS, (x) => heard.push(x), () => {}, () => { full++; }); for (let i = 0; later && i < 12; i++) s.fire();
    const ids = () => heard.at(-1).docs.map((d) => d.id); assert.deepEqual([ids().length, new Set(ids()).size, full], [9000, 9000, 0]); assert.ok(s.live.size < 40, `${s.live.size} reads`);
    for (let i = 0; i < 3000; i++) rows.push({ id: `m${i}`, photo: `tc${1000 + (i % 7)}` }); // it grows while the page is open
    for (let i = 0; i < 12; i++) s.fire(); assert.deepEqual([ids().length, new Set(ids()).size, full], [12000, 12000, 0]);
    stop(); assert.equal(s.live.size, 0);
  }
});

test('a part that is all one photo cannot be cut, and the page is told', () => {
  let full = 0, got = 0; whole(pretend(Array.from({ length: 1200 }, (_, i) => ({ id: `${i}`, photo: 'p5' }))).all, 'photo', ['c'], (s) => { got = s.docs.length; }, () => {}, () => { full++; });
  assert.deepEqual([got, full], [1000, 1]);
  assert.deepEqual([cutOf([1, 1, 1, 2]), cutOf([1, 2, 3, 4]), cutOf([2, 1, 1, 1, 1, 1, 1, 1]), cutOf([3, 3])], [2, 4, 2, undefined]);
});

test('an arrow ends on its point, and its line stops inside its head', () => {
  const [line, head] = arrow([0, 0], [100, 0], 10); assert.equal(line, 'M0.0,0.0L93.0,0.0'); assert.ok(head.startsWith('M100.0,0.0L90.0,')); assert.ok(!/NaN/.test(arrow([5, 5], [5, 5]).join('')));
});

test('a stored picture leaves a gap of its own size in the model, and nothing else changes', () => {
  const pic = Buffer.from('the bytes of a picture..'), rest = Buffer.from('mesh'), bin = Buffer.concat([rest, pic]), text = Buffer.from(JSON.stringify({ bufferViews: [{ byteLength: 4 }, { byteOffset: 4, byteLength: pic.length }], images: [{ bufferView: 1 }] }).padEnd(120));
  const head = Buffer.alloc(20), chunk = Buffer.alloc(8); head.writeUInt32LE(text.length, 12); const glb = Buffer.concat([head, text, chunk, bin]);
  const [out, gone] = lift(glb, { [createHash('sha256').update(pic).digest('hex')]: 'asset' });
  assert.deepEqual(gone, [[20 + 120 + 8 + 4, pic.length, 'asset']]); assert.ok(out.subarray(gone[0][0]).every((x) => x === 0)); pic.copy(out, gone[0][0]); assert.ok(out.equals(glb));
  assert.deepEqual(lift(glb, {})[1], []);
});

test("roads and lanes have OpenStreetMap's names, each along a line on the map", () => {
  const { roads } = JSON.parse(readFileSync(new URL('../tools/photomap/page/roads.json', import.meta.url)));
  for (const n of ['Hugh Street', 'Telegraph Road', 'Church Street']) assert.ok(roads.some((r) => r[0] === n), n);
  for (const [name, big, ...r] of roads) { assert.ok(name && (big === 0 || big === 1)); assert.ok(r.length >= 4 && r.length % 2 === 0 && r.every((v) => Math.abs(v) < 12000), name); }
});

test('small models go together in one file, and each comes out of it whole', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'small-')), glb = (text) => { const j = Buffer.from(JSON.stringify({ asset: { version: '2.0' }, extras: text }).padEnd(80)), head = Buffer.alloc(28); head.write('glTF', 0); head.writeUInt32LE(j.length, 12); j.copy(head, 20, 0, 0); return Buffer.concat([head.subarray(0, 20), j, Buffer.alloc(8), Buffer.from(text)]); };
  const was = { 'a.glb': glb('one'), 'b-lite.glb': glb('two'), 'c.glb': glb([...Array(4000)].map((_, i) => createHash('md5').update(`${i}`).digest('hex')).join('')) };
  try {
    for (const [f, b] of Object.entries(was)) writeFileSync(join(dir, f), b); await squeeze(dir);
    assert.deepEqual(readdirSync(dir).sort(), ['c.glb', 'pictures.json', 'small.bin', 'small.json']);
    const at = JSON.parse(readFileSync(join(dir, 'small.json'))), all = readFileSync(join(dir, 'small.bin'));
    for (const f of ['a.glb', 'b-lite.glb']) assert.deepEqual(gunzipSync(all.subarray(...at[f])), was[f]);
  } finally { rmSync(dir, { recursive: true }); }
});

test('the keys move the 3D view in proportion to the zoom', () => {
  const at = { far: 60, high: 28, deg: 50, pressed: 1 }, pace = (o) => paceOf({ ...at, ...o });
  assert.ok(Math.abs(pace({ far: 30 }) * 2 - pace({})) < 1e-9); // half as far off, half as fast
  assert.ok(pace({ deg: 10 }) < pace({}) / 5); // a long lens
  assert.ok(pace({ far: 100, high: 1.6 }) < 8); // on foot, looking at something far off
  assert.ok(pace({ far: 100, high: 1.6, pressed: 0.05, careful: true }) * 0.08 < 0.06); // a tap while lining up: a few centimetres
  assert.ok(pace({ fast: true }) === pace({}) * 4);
});

test('the quick checks go through the photos waiting for Andy, neighbours together', () => {
  const at = (x, more = {}) => ({ pile: 'again', view: { eye: [x, 0, 0, x, 0, -9] }, ...more });
  const all = Object.entries({ far: at(900), near: at(10), first: at(0), soon: at(5, { keep_until: '2027-01-28' }), rough: at(1, { pile: 'claude' }), fine: at(2, { pile: 'good' }), said: at(3, { pile: 'wrong' }), wide: { pile: 'again', view: { eye: [0, 0, 0, 0, 0, 1], round: {} } }, none: { pile: 'stuck' } });
  assert.deepEqual(toCheck(all, (p) => p.pile), ['soon', 'near', 'first', 'far', 'rough']);
});

test('Claude’s verdicts: the close ones first, those out or not to be judged last, and its approvals apart', () => {
  const at = (x, more = {}) => ({ pile: 'again', view: { eye: [x, 0, 0, x, 0, -9] }, ...more });
  const all = Object.entries({
    fresh: at(0), close: at(50, { doubt: 'close' }), rough: at(9, { pile: 'claude', doubt: 'close' }), out: at(1, { doubt: 'out' }), plain: at(2, { doubt: 'plain' }), blocked: at(3, { doubt: 'blocked' }),
    moved: at(4, { doubt: 'out', doubtEye: [90, 0, 0, 90, 0, -9] }), same: at(5, { doubt: 'out', doubtEye: [5, 0, 0, 5, 0, -9] }), passed: at(6, { pile: 'passed', checked: 'yes', checkedBy: 'claude' }), right: at(7, { pile: 'right', checked: 'yes' }),
  });
  const go = (heap) => toCheck(all, (p) => p.pile, heap);
  assert.deepEqual(go(), ['close', 'rough', 'moved', 'fresh', 'plain', 'blocked', 'out', 'same']); assert.deepEqual(go('out'), ['out', 'same']); assert.deepEqual(go('later'), ['plain', 'blocked']); assert.deepEqual(go('passed'), ['passed']);
  const of = Object.fromEntries(all); assert.match(verdict(of.passed), /approved/); assert.match(verdict(of.moved), /Not judged/); assert.equal(verdict({ ...of.close, doubtWhy: 'The gable is high.' }), 'The gable is high.');
});

test('copies of one picture are asked about once', () => {
  const at = (no, x, more = {}) => ({ no, w: 1024, h: 598, pile: 'again', view: { eye: [x, 0, 0, x, 0, -9], angle: 53, tilt: 1 }, ...more });
  const all = Object.entries({ copy: at(9, 1, { w: 1198, h: 700, keep_until: '2027-01-28' }), first: at(4, 1), crop: at(6, 1, { w: 600, h: 600 }), said: at(2, 1, { pile: 'wrong' }), other: at(5, 2) });
  assert.deepEqual(onceOf(all, (p) => p.pile).map((g) => g.map((e) => e[0])), [['first', 'copy'], ['other'], ['crop']]);
  assert.deepEqual(toCheck(all, (p) => p.pile), ['first', 'crop', 'other']);
});

test('a leaning photo fits inside the level view it is cut from, and the two pictures are as large as they go', () => {
  assert.equal(partOf(1500, 1000), 1);
  for (const [w, h, t] of [[1500, 1000, 5], [1000, 1500, -8], [3000, 800, 3]]) {
    const f = partOf(w, h, t), a = t * Math.PI / 180, W = w / f, H = h / f; let most = 0; assert.ok(f < 1);
    for (const [x, y] of [[w, h], [w, -h]]) { const X = Math.abs(x * Math.cos(a) - y * Math.sin(a)), Y = Math.abs(x * Math.sin(a) + y * Math.cos(a)); assert.ok(X <= W + 1e-6 && Y <= H + 1e-6); most = Math.max(most, X / W, Y / H); }
    assert.ok(most > 1 - 1e-9); // and no smaller than it need be
  }
  assert.deepEqual(placing(1500, 1000, 412, 600), [412, 274, false]);
  assert.deepEqual(placing(1000, 1500, 412, 560), [204, 306, true]);
});

test('what waits for an answer: choices first, and nothing answered, closed or found since', () => {
  const all = [['a', { no: 1 }], ['b', { no: 2, view: {} }], ['c', { no: 3, ask: 'Which gate?' }]];
  const questions = new Map(Object.entries({ where: { text: 'Where?', kind: 'place', photos: [1, 2] }, found: { text: 'Where?', kind: 'place', photos: [2] }, pick: { text: 'Which?', kind: 'choose', options: ['Yes'], photos: [2] }, said: { text: 'x', answer: 'yes' }, shut: { text: 'x', state: 'closed' }, see: { text: 'Good?', kind: 'look', pictures: ['k'] } }));
  const got = toAsk(questions, all, (p) => !!p.ask);
  assert.deepEqual(got.map((q) => q.id), ['q:pick', 'q:see', 'q:where', 'c']); assert.deepEqual(got[0].photos, ['b']);
});
