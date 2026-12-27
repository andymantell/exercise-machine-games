// Brings what the photo map holds back into the repo, so the map and the wanted list say one thing.
//
// usage: node tools/photomap/report.mjs photos.jsonl links.jsonl
// The two files are the page's `photos` and `links` collections, one { id, data } to a line (docs/photo-map.md).
// Writes tools/photomap/links.json for the scenery, and the table between the markers in docs/photos-wanted.md.
// This repo is public: no photo, file name or note of Andy's goes into it, only which building is where in which photo.
import { readFileSync, writeFileSync } from 'node:fs';

const here = (p) => new URL(p, import.meta.url), SEEN = 4, OLD = 1995; // both as in page/app.js
const rows = (file) => (file ? readFileSync(file, 'utf8').split('\n').filter((l) => l.trim().startsWith('{')).map((l) => JSON.parse(l)).filter((r) => r.id && r.data) : []);
const photos = new Map(rows(process.argv[2]).map((r) => [r.id, r.data]));
const links = rows(process.argv[3]).map((r) => r.data).filter((l) => photos.has(l.photo)).sort((a, b) => a.at - b.at);
const map = JSON.parse(readFileSync(here('page/map.json'), 'utf8')), things = new Map(map.things.map((t) => [t.i, t]));
const yearOf = (p) => +(/\b(1[89]|20)\d\d\b/.exec(p.year || p.taken || '') || [0])[0]; // Andy's, or else the file's (Andy, 2026-12-27)

const out = {};
for (const l of links) {
  const p = photos.get(l.photo), t = out[l.photo] ??= { asset: p.asset, w: p.w, h: p.h, year: yearOf(p) || null, things: {} };
  t.things[l.thing] = [l.x, l.y];
}
writeFileSync(here('links.json'), `${JSON.stringify(out, null, 1)}\n`);

const had = new Set(links.map((l) => l.thing)), table = map.areas.map((a, i) => {
  const own = map.things.filter((t) => t.a === i && (had.has(t.i) || (t.s >= SEEN && !t.d))), got = own.filter((t) => had.has(t.i)).length;
  const old = new Set(links.filter((l) => things.get(l.thing)?.a === i && yearOf(photos.get(l.photo)) && yearOf(photos.get(l.photo)) <= OLD).map((l) => l.photo)).size;
  return `| ${a.name} | ${a.island} | ${got} of ${own.length} | ${old} | ${a.wanted.map((w) => w[0]).join(', ')} |`;
});
const doc = here('../../docs/photos-wanted.md'), text = readFileSync(doc, 'utf8'), [a, b] = ['<!-- photo map -->', '<!-- /photo map -->'];
if (!text.includes(a) || !text.includes(b)) throw new Error('docs/photos-wanted.md has lost its photo map markers');
const body = `${a}\n| Area | Island | Buildings matched | Old photos (to ${OLD}) | See also |\n|---|---|---|---|---|\n${table.join('\n')}\n${b}`;
writeFileSync(doc, text.slice(0, text.indexOf(a)) + body + text.slice(text.indexOf(b) + b.length));
console.log(`${photos.size} photos, ${links.length} lines, ${had.size} buildings`);
