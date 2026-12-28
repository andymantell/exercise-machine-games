// The sea model against the St Mary's Sound wave buoy: node tools/sea/buoy.mjs. Give it the open sea as Open-Meteo's
// archive had it at nine times on Championship weekends, and compare the height it makes at the buoy, then the same for days of 2026 (docs/sea.md).
import { readFileSync } from 'node:fs';
import { Heights } from '../../src/scilly/heights.js';
import { tideFor } from '../../src/scilly/tide.js';
import { coastMap, underfoot } from '../../src/sea/field.js';
import { planWaves, makeWaves, solveSwell, rasterLookup, GROUND_AREA } from '../../src/sea/waves.js';

const land = await Heights.load(async (f) => new Response(readFileSync(new URL(`../../public/scilly/${f}`, import.meta.url))));
const A = GROUND_AREA, c = A.size / (A.n - 1), h = new Float32Array(A.n * A.n);
for (let j = 0, o = 0; j < A.n; j++) for (let i = 0; i < A.n; i++) h[o++] = land.at(A.x0 + i * c, A.z0 + j * c);
const ground = rasterLookup(h, A), BUOY = [488, 1998];
const days = [ // UTC, wind m/s and from, wind sea hs, swell hs tp from, buoy hs
  ['2024-05-03 14:00', 5.2, 248, 0.1, 0.96, 8.4, 265, 0.54], ['2024-05-04 14:00', 7, 89, 0.58, 0.98, 10.15, 217, 1.3],
  ['2024-05-04 18:00', 9.1, 81, 0.78, 1.66, 10.15, 191, 1.95], ['2024-05-05 14:00', 6.4, 126, 0.9, 1.82, 8.4, 207, 1.78],
  ['2025-05-02 10:00', 1.8, 186, 0.06, 1.66, 13.5, 296, 0.82], ['2025-05-03 14:00', 9.3, 18, 1.46, 0.84, 11.15, 289, 0.89],
  ['2025-05-04 10:00', 8.4, 88, 0.56, 0.92, 5.75, 43, 1.51], ['2026-05-01 14:00', 4.5, 194, 0.28, 1.14, 12.3, 289, 0.52],
  ['2026-05-03 14:00', 2.9, 262, 0.05, 1.12, 10.15, 293, 0.4],
];
// Then 31 days of 2026 as the Met Office's models had them, the numbers the live sea is made from: [UTC, wind m/s, from, wind
// sea hs, swell trains [hs, tp, from, spread], buoy hs, the Met Office's own hs at the buoy].
const met = JSON.parse(readFileSync(new URL('days-2026.json', import.meta.url)));
const all = [...days.map(([t, U, from, sea, hs, tp, dir, buoy]) => ({ t, wind: { speed: U, from, hs: sea }, swell: [{ hs, tp, from: dir }], buoy, level: 0 })),
  ...met.map(([t, speed, from, hs, swell, buoy, theirs]) => ({ t, wind: { speed, from, hs }, swell: swell.map(([h, tp, f, spread]) => ({ hs: h, tp, from: f, spread })), buoy, theirs, level: tideFor(t.slice(0, 10), t.slice(11)).level }))];
// Which rows: `3` for one, `1/4` for every fourth from the second, so they can be run side by side.
const [first = '0', step = process.argv[2] ? String(all.length) : '1'] = (process.argv[2] ?? '').split('/').filter(Boolean);
const felt = rasterLookup(underfoot(h, A.n), A);
for (let i = +first; i < all.length; i += +step) {
  const { t, wind, swell, buoy, theirs, level } = all[i], conditions = { wind, swell, tide: { level } }, plan = planWaves(conditions);
  const coast = coastMap({ heights: h, level, area: A }), w = makeWaves({ conditions, plan, field: solveSwell(ground, plan, level, plan.swell, coast), ground, felt });
  // Averaged over 200 m round the buoy: one wave's field has fine bands that the real sea's many waves blur.
  let m = 0, n = 0;
  for (let b = -100; b <= 100; b += 20) for (let a = -100; a <= 100; a += 20) { m += w.hs(BUOY[0] + a, BUOY[1] + b).all ** 2; n++; }
  console.log(`${t}  swell ${swell.map((s) => `${s.hs} m from ${s.from}`).join(', ') || 'none'}  model ${Math.sqrt(m / n).toFixed(2)}  buoy ${buoy?.toFixed(2) ?? 'none'}${theirs ? `  Met Office ${theirs.toFixed(2)}` : ''}`);
}
