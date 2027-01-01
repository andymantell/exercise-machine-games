// Works out what the boats that come and go need to know of the sea, and writes it down: node tools/comings/ways.mjs [check]. Run it again after the seabed, the moorings or a race course changes.
//   src/scenery/made/guests.gen.js   which yellow buoys have a visiting yacht, and which of the other boats go out
//   src/boats/comings/ways.gen.js    the ways in and out of the harbours over deep water, and where the fishing boat's strings of pots lie
// A way is the shortest over a grid of the seabed with LEAST metres under mean sea level below it and SIDE metres clear each side, leaning towards deeper water and away from the big ships' way. docs/comings.md.
import { readFile, writeFile } from 'node:fs/promises';
import { Heights } from '../../src/scilly/heights.js';
import { KINDS, atHome } from '../../src/scenery/moorings.js';
import { MOORING, VISITORS } from '../../src/scenery/lifeboat.js';
import { passage } from '../../src/boats/scillonians/passage.js';
import { SCILLONIANS } from '../../src/boats/scillonians/index.js';
import { COURSES, Course } from '../../src/race/courses.js';
import MADE from '../../src/scenery/made/harbours.gen.js';
import { clearance, way as find } from '../../src/boats/comings/grid.js';

const root = new URL('../../', import.meta.url), map = await Heights.load(async (n) => new Response(await readFile(new URL(`public/scilly/${n}`, root))));
const ships = SCILLONIANS.slice(0, 1).flatMap((b) => { const p = passage(b.dims), o = {}, out = []; for (let t = 0; t < p.ends; t += 4) { p.at(t, o); out.push([o.x, o.z]); } return out; });
const courses = COURSES.map((d) => new Course(d)), raced = (x, z) => Math.min(...courses.map((c) => c.project(x, z).d));

// --- the ways at sea
const LEAST = 5.5, SIDE = 60, STEP = 25, X0 = -9500, Z0 = -11500, W = 760, H = 800; // m; a yacht here draws 2 m, and the lowest tide is 3.3 m under the mean
const bed = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) bed[j * W + i] = map.at(X0 + i * STEP, Z0 + j * STEP);
const shut = new Uint8Array(W * H), dear = new Float32Array(W * H); for (let k = 0; k < W * H; k++) shut[k] = bed[k] > -LEAST ? 1 : 0;
for (const [x, z] of ships) { const a = Math.round((x - X0) / STEP), b = Math.round((z - Z0) / STEP); for (let q = -3; q <= 3; q++) for (let p = -3; p <= 3; p++) if (Math.hypot(p, q) < 3.2) dear[(b + q) * W + a + p] = 1.2; }
const grid = { x0: X0, z0: Z0, step: STEP, w: W, h: H, shut, dear }; clearance(grid);
const GATES = { mary: [345, -1215], grimsby: [-1800, -5760] }, SEA = { east: [7600, 4200], north: [-2600, -11000], west: [-9000, -2600], south: [1200, 7600] };
const WAYS = [['mary', 'east', [[-1100, -120], [1423, 2107]]], ['mary', 'south', [[-1100, -120], [1100, 2100]]], ['mary', 'west', []], ['mary', 'north', [[-3600, -2600], [-3900, -5400]]], ['grimsby', 'north', []], ['grimsby', 'east', [[1600, -8600], [6200, -6500]]], ['grimsby', 'mary', [[-3300, -7000], [-3900, -5400], [-3600, -2600]]]];
// A place asked for in the open is moved to the nearest water wide and deep enough.
const wide = ([x, z]) => { let best = null, d = 1e9; for (let k = 0; k < W * H; k++) if (grid.free[k] >= SIDE * 1.3) { const q = [X0 + (k % W) * STEP, Z0 + Math.floor(k / W) * STEP], e = Math.hypot(q[0] - x, q[1] - z); if (e < d) { d = e; best = q; } } return best; };
// New Grimsby Sound is narrow and, by the survey, only some 4 m deep at its mouth under mean sea level: a finer grid for that, and the yachts wait for the tide (plan.js, `deep`).
const SOUND = [-2215, -6700], fine = { x0: -2700, z0: -7000, step: 10, w: 140, h: 140 }; { const n = fine.w * fine.h; fine.shut = new Uint8Array(n); fine.dear = new Float32Array(n); for (let k = 0; k < n; k++) { const v = map.at(fine.x0 + (k % fine.w) * 10, fine.z0 + Math.floor(k / fine.w) * 10); fine.shut[k] = v > -3.5 ? 1 : 0; fine.dear[k] = Math.max(0, 5.5 + v); } clearance(fine); }
const sound = find(fine, GATES.grimsby, SOUND, 18); if (!sound) throw new Error('no way out of New Grimsby Sound');
const out = {}, deeps = {};
for (const [a, b, by] of WAYS) {
  const north = a === 'grimsby', stops = [north ? SOUND : GATES[a], ...by.map(wide), GATES[b] ?? SEA[b]], all = north ? [...sound] : [stops[0]]; for (let i = 0; i + 1 < stops.length; i++) { const l = find(grid, stops[i], stops[i + 1], SIDE); if (!l) throw new Error(`no way from ${stops[i]} to ${stops[i + 1]}`); all.push(...l.slice(1)); }
  const clean = all; out[`${a} ${b}`] = clean.map((p) => p.map(Math.round));
  let d = 99; for (let i = 0; i + 1 < clean.length; i++) { const [p, q] = [clean[i], clean[i + 1]], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 8); for (let k = 0; k <= n; k++) d = Math.min(d, -map.at(p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n)); } deeps[`${a} ${b}`] = +d.toFixed(1);
  console.log(a, b, `least ${d.toFixed(1)} m,`, Math.round(clean.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - clean[i][0], p[1] - clean[i][1]), 0)), 'm in', clean.length - 1, 'legs; nearest a race course', Math.round(Math.min(...clean.map((p) => raced(...p)))), 'm');
}

// --- visitors' buoys with room for a yacht whichever way she lies. Kinds, sizes and colours are made up, from what lies on the visitors' moorings in the photographs.
const want = [['sloop', 0.95, 0], ['sloop', 1.08, 1], ['ketch', 0.84, 0], ['sloop', 1.02, 0], ['sloop', 0.9, 4], ['ketch', 0.94, 7], ['sloop', 1.12, 0], ['sloop', 0.98, 2], ['sloop', 1.05, 0], ['ketch', 0.8, 1], ['sloop', 0.88, 3]];
const near = [...Object.entries(MADE).filter(([k]) => k === 'mary').flatMap(([, l]) => l.map(([x, z, kind, size]) => ({ x, z, long: KINDS[kind].long * size, back: size * (KINDS[kind].long / 2 + KINDS[kind].lead) }))), ...atHome(2026).map((l) => ({ x: l.x, z: l.z, long: l.boat.dims.length, back: l.back }))];
const HEADS = Array.from({ length: 24 }, (_, i) => (i * Math.PI) / 12), rounds = (b, h) => [-0.36, 0, 0.36].map((k) => { const d = b.back - k * b.long; return [b.x - Math.sin(h) * d, b.z - Math.cos(h) * d]; });
const room = (a, b) => Math.hypot(a.x - b.x, a.z - b.z) > a.back + b.back + (a.long + b.long) / 2 || HEADS.every((h) => rounds(a, h).every((p) => rounds(b, h).every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > (a.long + b.long) * 0.17 + 1.5)));
const fast = [...VISITORS.filter((v) => (v.to ?? 1e9) > 2020).map((v) => [v.x, v.z, v.long + 14]), [MOORING.x, MOORING.z, 30]], guests = [];
for (const [x, z] of MADE.buoys) {
  for (const t of want.filter((w) => !guests.some((g) => g.t === w))) { const long = KINDS[t[0]].long * t[1], b = { x, z, t, long, back: t[1] * (KINDS[t[0]].long / 2 + KINDS[t[0]].lead) };
    if (!near.every((o) => room(b, o)) || !guests.every((o) => room(b, o) && Math.hypot(o.x - x, o.z - z) > 14) || fast.some(([p, q, r]) => Math.hypot(p - x, q - z) < r + long) || ships.some(([p, q]) => Math.hypot(p - x, q - z) < long + 14)) continue;
    const shoal = Math.max(...HEADS.flatMap((h) => rounds(b, h).map((p) => map.at(...p)))); if (shoal > -3.9) continue; b.dries = shoal > -3.2 - KINDS[t[0]].draught * t[1] - 0.6 ? 1 : 0; guests.push(b); break; }
}
console.log(guests.length, 'of', want.length, 'visiting yachts have a buoy');
const goers = [...MADE.grimsby.filter((b) => ['sloop', 'ketch'].includes(b[2]) && b[3] > 0.85 && !b[6]), ...MADE.mary.filter((b) => b[2] === 'fishing' && !b[6])]; console.log(goers.length, 'others that go out:', goers.map((b) => b[2]).join());

// --- strings of pots: straight lines of SPAN m over rough ground 6 to 22 m down, clear of races, ships and the ways above. Nobody has told us where the islands' boats set theirs: these are likely places, not real ones.
const SPAN = 168, spots = [['west of the Garrison', -450, -700], ["St Mary's Road", 900, -2600], ['off Samson', -2300, -1900], ['off St Agnes', -900, 1900]], strings = [];
for (const [name, x0, z0] of spots) {
  let best = null;
  for (let x = x0 - 700; x <= x0 + 700; x += 35) for (let z = z0 - 700; z <= z0 + 700; z += 35) for (let a = 0; a < 3.14; a += 0.39) {
    const ux = Math.sin(a), uz = Math.cos(a), d = []; for (let s = -30; s <= SPAN + 30; s += 12) d.push(map.at(x + ux * s, z + uz * s)); const hi = Math.max(...d), lo = Math.min(...d); if (hi > -6 || lo < -22) continue;
    let wide = true, rough = 0; for (let s = 0; s <= SPAN; s += 28) for (const o of [-45, 45]) { const v = map.at(x + ux * s - uz * o, z + uz * s + ux * o); if (v > -3.9) wide = false; rough += Math.abs(v - d[3]); } if (!wide) continue;
    const mid = [x + ux * SPAN / 2, z + uz * SPAN / 2]; if (raced(x, z) < 190 || raced(...mid) < 190 || raced(x + ux * SPAN, z + uz * SPAN) < 190 || ships.some(([p, q]) => Math.hypot(p - mid[0], q - mid[1]) < 190)) continue;
    const score = Math.min(40, rough) - Math.hypot(mid[0] - x0, mid[1] - z0) / 60; if (!best || score > best.score) best = { score, name, at: [Math.round(x), Math.round(z)], to: [Math.round(x + ux * SPAN), Math.round(z + uz * SPAN)], deep: [-hi, -lo].map((v) => +v.toFixed(1)) };
  }
  if (!best) { console.log('no place for pots at', name); continue; }
  const g = find(grid, GATES.mary, best.at, 45); if (!g) { console.log('no way to', name); continue; } best.way = g.map((p) => p.map(Math.round)); delete best.score; strings.push(best); console.log('pots:', name, best.at, 'to', best.to, best.deep.join(' to '), 'm deep,', Math.round(g.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - g[i][0], p[1] - g[i][1]), 0)), 'm from the Pool');
}
if (process.argv[2] !== 'check') {
  const row = (l) => JSON.stringify(l).replaceAll(',', ', ').replaceAll('"', "'").replaceAll("Mary's", "Mary\\'s");
  await writeFile(new URL('src/scenery/made/guests.gen.js', root), `// Made by tools/comings/ways.mjs. Do not edit. mary: [x, z, type, size, hull colour, 1 if she can touch the bottom], the visiting yachts on the yellow buoys. goers: [x, z], others from harbours.gen.js that go out.\nexport default {\n  mary: [\n${guests.map((g) => `    ${row([g.x, g.z, ...g.t, g.dries])},`).join('\n')}\n  ],\n  goers: ${row(goers.map((b) => [b[0], b[1]]))},\n};\n`);
  await writeFile(new URL('src/boats/comings/ways.gen.js', root), `// Made by tools/comings/ways.mjs from the seabed. Do not edit. Game x, z.\nexport const GATES = ${row(GATES)};\nexport const WAYS = {\n${Object.entries(out).map(([k, v]) => `  '${k}': ${row(v)},`).join('\n')}\n};\n// The least water on each, m under mean sea level.\nexport const DEEPS = ${JSON.stringify(deeps)};\n// A string of pots: from at to to, how deep, and the way there from the Pool's mouth.\nexport const STRINGS = [\n${strings.map((s) => `  ${row(s)},`).join('\n')}\n];\n`);
}
