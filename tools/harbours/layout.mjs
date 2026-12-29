// Lays out the typical moored boats from what aerial photographs show: node tools/harbours/layout.mjs [check]. Reads seen.json, writes src/scenery/made/harbours.gen.js.
// Each boat seen becomes the nearest of our twelve types, scaled to her length, hull and float coloured in rough shares; then any that would swing into another, a launch's
// berth, a quay, a ship's way in or the end of a race course is moved a little or left out, and said so. docs/harbours.md.
import { readFile, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Heights } from '../../src/scilly/heights.js';
import { HOMES, KINDS, LEAD, along, berth } from '../../src/scenery/moorings.js';
import { BOATS } from '../../src/boats/catalogue.js';
import { passage, freightPassage } from '../../src/boats/scillonians/passage.js';
import { SCILLONIANS, FREIGHT } from '../../src/boats/scillonians/index.js';
import { round } from '../../src/boats/lyonesse/round.js';
import { BUOY, call } from '../../src/boats/ambulance/calls.js';
import { COURSES, Course } from '../../src/race/courses.js';
import { MOORING, VISITORS } from '../../src/scenery/lifeboat.js';
import { BOATS as BOATS_OUT } from '../../src/scenery/shout.js';

const here = (f) => fileURLToPath(new URL(f, import.meta.url)), seen = JSON.parse(await readFile(here('seen.json'))), at = here('../../public/scilly/');
const heights = await Heights.load(async (n) => new Response(await readFile(at + n))), deep = async (x, z) => { for (let i = 0; i < 3; i++) await heights.want(x, z, 40); return heights.at(x, z); };
let s = 7; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
const pick = (rows) => { let r = rnd() * rows.reduce((a, [, w]) => a + w, 0); for (const [v, w] of rows) if ((r -= w) <= 0) return v; return rows.at(-1)[0]; };

// Hull and float colours, by their numbers in the file: COLOURS in src/scenery/harbour.js.
const HULLS = { white: 0, navy: 1, blue: 2, red: 3, green: 4, black: 5, pale: 6, cream: 7, grey: 8, orange: 9, yellow: 10, brown: 11 };
const ROUGH = [['white', 50], ['navy', 14], ['blue', 12], ['red', 7], ['green', 5], ['black', 4], ['pale', 5], ['cream', 3]]; // for a boat that is white from above: her deck is, and her sides may be anything. Judged from the harbour's photographs of 1993 and 2017
const FROM_ABOVE = { yellow: 'yellow', orange: 'orange', grey: 'grey', red: 'red', blue: 'blue', dark: 'black', navy: 'navy', green: 'green', brown: 'brown', wood: 'brown', pale: 'pale' };
const FLOATS = [[0, 40], [1, 22], [2, 14], [3, 10], [4, 8], [5, 6]]; // pink, orange, white, red, yellow, blue

const typeOf = (kind, long) => {
  if (/rib/.test(kind)) return 'rib';
  if (/yacht|two-masted|sailing/.test(kind)) return long < 8 && !/two/.test(kind) ? 'daysailer' : long < 11.3 && !/two/.test(kind) ? 'sloop' : 'ketch';
  if (/fishing|workboat/.test(kind)) return long < 6 ? 'angler' : 'fishing';
  if (/dinghy/.test(kind) || long < 4) return pick([['punt', 5], ['cuddy', long > 3.6 ? 2 : 0]]);
  if (/work/.test(kind)) return pick([['launch', 4], ['fishing', 4]]);
  if (long < 5.4) return pick([['cuddy', 6], ['punt', 1], ['angler', 2]]);
  if (long < 6.4) return pick([['angler', 5], ['cuddy', 2], ['pilothouse', 2], ['rib', 1.5], ['daysailer', 1]]);
  if (long < 7.5) return pick([['pilothouse', 4], ['angler', 2.5], ['speedboat', 2], ['rib', 1.2], ['daysailer', 1.2]]);
  if (long < 9.6) return pick([['launch', 4], ['fishing', 3], ['pilothouse', long < 8 ? 3 : 0], ['sloop', 1.5], ['cruiser', long > 9 ? 2 : 0]]);
  return 'cruiser';
};

// What others need the water for: points along their ways, [x, z, clear m].
const ways = [], way = (p, long, beam) => { const o = {}; for (let t = p.t0 ?? -4000; t < (p.t1 ?? 6000); t += 2) { p.at(t, o); if (Number.isFinite(o.x)) for (const k of [-0.5, -0.25, 0, 0.25, 0.5]) ways.push([o.x + Math.sin(o.heading) * long * k, o.z + Math.cos(o.heading) * long * k, beam / 2 + 2.5]); } };
for (const b of SCILLONIANS) way(passage(b.dims), b.dims.length, b.dims.beam);
for (const b of FREIGHT) way(freightPassage(b.dims), b.dims.length, b.dims.beam);
way(round(), 20, 6); for (const h of [0, 1.5, 3, 4.5]) for (const to of ['agnes', 'carn']) way(call(to, h), 11.4, 3.8);
for (const def of COURSES) { const c = new Course(def); for (let q = -60; q < c.length + 40; q += 4) { const p = c.at(q); ways.push([p.x, p.z, q > c.length ? 20 : p.half + 3]); } } // gigs ease up over about 40 m past the line
for (let a = 0; a < 6.28; a += 0.2) { ways.push([BUOY.x + Math.cos(a) * 9, BUOY.z + Math.sin(a) * 9, 5]); ways.push([MOORING.x + Math.cos(a) * 12, MOORING.z + Math.sin(a) * 12, 8]); }
// The lifeboats of other years lie as they were photographed.
const lifeboats = VISITORS.filter((v) => (v.to ?? 1e9) >= 1970 && v.name !== 'arun25').map((v) => ({ ...v, spots: [0, 0.2, 0.4, 0.6, 0.8, 1].map((k) => [v.x - Math.cos(v.turn) * v.long * k, v.z - Math.sin(v.turn) * v.long * k]) }));
// and those that go out on a shout need their way out of the Pool (shout.js, GATES)
lifeboats.push({ name: 'lifeboat', x: MOORING.x, z: MOORING.z, from: 1998, spots: [] });
for (const v of lifeboats.filter((q) => BOATS_OUT[q.name])) for (const [gx, gz] of [[345, -1190], [330, -1120]]) for (let k = 0; k <= 1; k += 0.02) v.spots.push([v.x + (gx - v.x) * k, v.z + (gz - v.z) * k]);
const rings = JSON.parse(readFileSync(here('../../public/scenery/quays.json'))).quays.map((q) => q.ring);
const toRing = (x, z) => { let best = 1e9; for (const r of rings) if (Math.hypot(r[0][0] - x, r[0][1] - z) < 400) r.forEach((a, i) => { const b = r[(i + 1) % r.length], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); best = Math.min(best, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t)); }); return best; };

const n = (v) => +v.toFixed(1), HEADS = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
// A boat as three rounds along her length, lying at heading h.
const rounds = (b, h) => [-0.36, 0, 0.36].map((k) => { const d = b.back - k * b.long; return [b.x - Math.sin(h) * d, b.z - Math.cos(h) * d, b.long * 0.17 + 0.35]; });
const clash = (a, b) => { if (Math.hypot(a.x - b.x, a.z - b.z) > a.long + b.long + 8) return 0; let worst = 0; for (const h of HEADS) for (const p of rounds(a, h)) for (const q of rounds(b, h)) worst = Math.max(worst, p[2] + q[2] - Math.hypot(p[0] - q[0], p[1] - q[1])); return worst; };
// How far a place is inside somebody's way, m (under 0: clear of all), to the nearest metre and kept.
const fold = new Map(); for (const w of ways) { const k = `${Math.round(w[0] / 2)},${Math.round(w[1] / 2)}`; if (!(fold.get(k)?.[2] >= w[2])) fold.set(k, w); }
const slim = [...fold.values()], known = new Map(), inside = (x, z) => { const a = Math.round(x), b = Math.round(z), k = a * 1e5 + b; let v = known.get(k); if (v === undefined) { v = -99; for (const w of slim) if (Math.abs(w[0] - a) < 60 && Math.abs(w[1] - b) < 60) v = Math.max(v, w[2] - Math.hypot(w[0] - a, w[1] - b)); known.set(k, v = Math.max(v, 0.5 - toRing(a, b))); } return v; };
const inWay = (b) => { let worst = 0; for (const h of HEADS) for (const p of rounds(b, h)) { worst = Math.max(worst, inside(p[0], p[1]) + p[2]); for (const v of lifeboats) if (!b.service || ((b.home.from ?? 0) <= (v.to ?? 1e9) && (b.home.to ?? 1e9) >= v.from && b.service.some((y) => (y.from ?? 0) <= (v.to ?? 1e9) && (y.to ?? 1e9) >= v.from))) for (const w of v.spots) worst = Math.max(worst, 4 + p[2] - Math.hypot(w[0] - p[0], w[1] - p[1])); } return worst; };

// The launches first, longest first: each as near the place given for her in moorings.js as she can lie afloat at low water, clear of everybody.
const launches = [], said = [], LOW = { martins: 1.9 }; // m below the survey's zero that the tide leaves: 2.5 at low springs, but off Higher Town there is no such depth, so there a launch may touch then
const both = (a, b) => a.service.some((p) => b.service.some((q) => (p.from ?? 0) <= (q.to ?? 9999) && (q.from ?? 0) <= (p.to ?? 9999))) && (a.home.to ?? 9999) >= (b.home.from ?? 0) && (b.home.to ?? 9999) >= (a.home.from ?? 0);
const shallowest = async (b) => { let v = -99; for (const h of HEADS) for (const p of rounds(b, h)) v = Math.max(v, await deep(p[0], p[1])); return v; };
const order = { seen: 0, likely: 1, guess: 2 }, asked = Object.entries(HOMES).flatMap(([id, homes]) => homes.map((home) => ({ id, home, ...BOATS.find((b) => b.id === id) }))).sort((a, b) => order[a.home.sure] - order[b.home.sure] || b.dims.length - a.dims.length);
for (const { id, home, dims, service } of asked) {
  const l = { id, home, service, long: dims.length, back: dims.length / 2 + LEAD, ...berth(home, dims.length) }; let best = null;
  for (let r = 0; r <= 320 && !best; r += 4) for (let k = 0; k < (r ? 16 : 1) && !best; k++) {
    const q = { ...l, x: l.x + Math.cos(k * 0.3927 + r) * r, z: l.z + Math.sin(k * 0.3927 + r) * r, moved: r };
    if (inWay(q) <= 0 && !launches.some((o) => both(q, o) && clash(q, o) > 0) && (await shallowest(q)) < -(LOW[home.at] ?? 2.5) - dims.draught) best = q;
  }
  if (!best) { said.push(`launch ${id}: no berth near ${home.x}, ${home.z}`); continue; }
  launches.push(best); if (best.moved) said.push(`launch ${id} (${home.at}, ${home.sure}): ${best.moved} m from the place given, at ${n(best.x)}, ${n(best.z)}`);
}

const out = {};
const add = async (id, rows, bow, keep = () => true) => {
  const d = along(bow), list = (out[id] ??= []);
  for (const [x, z, long0, kind0, colour] of rows) {
    if (!keep(x, z, long0, kind0)) continue;
    if (launches.some((l) => l.home.at === id && l.home.sure !== 'guess' && Math.hypot(l.home.x - x, l.home.z - z) < 2)) continue; // she is that launch
    const long1 = long0 ?? (/dinghy/.test(kind0) ? 3 : 4.6), kind = typeOf(kind0, long1), t = KINDS[kind], size = Math.max(0.74, Math.min(1.2, long1 / t.long)), long = t.long * size, back = long / 2 + t.lead * size;
    const b = { kind, size, long, back, x: x + d.x * back, z: z + d.z * back, hull: HULLS[FROM_ABOVE[colour] ?? pick(ROUGH)], float: pick(FLOATS) };
    // Try where she was, then a little way off in widening rings.
    let best = null;
    for (let r = 0; r <= 12 && !best; r += 1.5) for (let k = 0; k < (r ? 10 : 1) && !best; k++) {
      const q = { ...b, x: b.x + Math.cos(k * 0.628 + r) * r, z: b.z + Math.sin(k * 0.628 + r) * r };
      if (inWay(q) <= 0 && !list.some((o) => clash(q, o) > 0) && !launches.some((l) => clash(q, l) > 0)) best = q;
    }
    if (!best) { said.push(`${id}: ${kind0} at ${x}, ${z} left out, no room`); continue; }
    const shoal = await shallowest(best);
    best.dries = shoal > -3.2 - t.draught ? 1 : 0; list.push(best);
  }
};
await add('mary', seen.st_marys_pool.boats, seen.st_marys_pool.bow);
await add('grimsby', seen.new_grimsby_2018.boats, 200);
await add('grimsby', seen.new_grimsby_channel_2017.boats, 200, (x, z, long, kind) => /yacht|two-masted|motor/.test(kind) && !out.grimsby.some((b) => Math.hypot(b.x - x, b.z - z) < 25)); // the visitors of another summer, at the north end where 2018 shows none
await add('tean', seen.tean_sound_2018.boats, 200);
await add('martins', seen.par_beach.boats, 0);
await add('martins', seen.higher_town_2014.boats, 200, (x, z) => !out.martins.some((b) => Math.hypot(b.x - x, b.z - z) < 12)); // the yachts and bigger boats further out, of another summer

const text = `// Made by tools/harbours/layout.mjs from boats seen in aerial photographs. Do not edit.\n// Each: [x and z of her mooring, type, size, hull colour, float colour, 1 if she can touch the bottom]. launches: the moorings of the islands' own. floats: moorings with nobody on them. buoys: the visitors'.\nexport default {\n${Object.entries(out).map(([id, l]) => `  ${id}: [\n${l.map((b) => `    [${n(b.x)}, ${n(b.z)}, '${b.kind}', ${+b.size.toFixed(2)}, ${b.hull}, ${b.float}, ${b.dries}],`).join('\n')}\n  ],`).join('\n')}\n  launches: {\n${launches.map((l) => `    '${l.id} ${l.home.at}${l.home.to ? ` to ${l.home.to}` : ''}': [${n(l.x)}, ${n(l.z)}],`).join('\n')}\n  },\n  floats: ${JSON.stringify(seen.higher_town_2014.floats.filter(([x, z]) => !out.martins.some((b) => Math.hypot(b.x - x, b.z - z) < 10) && !launches.some((l) => Math.hypot(l.x - x, l.z - z) < 24)))},\n  buoys: ${JSON.stringify(seen.st_marys_pool.visitorBuoys.filter(([x, z]) => !out.mary.some((b) => Math.hypot(b.x - x, b.z - z) < 6) && !launches.some((l) => Math.hypot(l.x - x, l.z - z) < 14)))},\n};\n`;
if (process.argv[2] !== 'check') await writeFile(here('../../src/scenery/made/harbours.gen.js'), text);
console.log(said.join('\n')); for (const [id, l] of Object.entries(out)) { const c = {}; for (const b of l) c[b.kind] = (c[b.kind] ?? 0) + 1; console.log(id, l.length, JSON.stringify(c)); }
