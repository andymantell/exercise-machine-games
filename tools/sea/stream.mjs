// The tidal stream model against published streams, through a spring tide: node tools/sea/stream.mjs (docs/sea.md).
import { readFileSync } from 'node:fs';
import { Heights } from '../../src/scilly/heights.js';
import { GROUND_AREA } from '../../src/sea/waves.js';
import { solveStream, streamLookup } from '../../src/sea/stream.js';
import { fromGridRef } from '../../src/app/grid.js';

const land = await Heights.load(async (f) => new Response(readFileSync(new URL(`../../public/scilly/${f}`, import.meta.url))));
const A = GROUND_AREA, c = A.size / (A.n - 1), heights = new Float32Array(A.n * A.n);
for (let j = 0, o = 0; j < A.n; j++) for (let i = 0; i < A.n; i++) heights[o++] = land.at(A.x0 + i * c, A.z0 + j * c);
// Place, grid reference, bearing of the first stream named, and what is published (times on high water at Devonport).
const places = [
  ['North West Passage', 'SV85001120', 130, 'SE 1.5 from -0415, NW 2.0 from +0115'],
  ['St Mary\'s Sound', 'SV89400880', 310, 'NW up to 2.0 from +0230, SE from -0400'],
  ['N of Round Island', 'SV90201820', 90, 'E 2.5 from -0530, W 2.5 from +0030'],
  ['Bryher to Samson', 'SV87701380', 90, 'E from +0500 for 8.5 h, W from +0100 for 4 h'],
  ['Crow Sound', 'SV92801340', 310, 'NW from +0440 for 3 h, rarely over 1.0; SE for 8 h'],
  ['Off Watermill Cove', 'SV92701240', 315, 'NW 0.9 from +0430 for 3 h, SE 0.9 from -0455'],
  ['W of Annet', 'SV84700800', 90, 'turns clockwise: E 1.5 from -0200, W 1.5 from +0300'],
  ['Off Pednathise Head', 'SV83600490', 45, 'NE 1.8 from -0430, SW 2.5 from +0130'],
];
const hours = Array.from({ length: 13 }, (_, i) => i - 6), rows = places.map(() => []), t0 = performance.now();
const solved = solveStream({ heights, level: 0, range: 5 }), ms = Math.round(performance.now() - t0);
for (const dev of hours) {
  const at = streamLookup(solved.at(dev + 50 / 60));
  places.forEach(([, ref], i) => { const p = fromGridRef(ref); rows[i].push(at(p.x, p.z)); });
}
console.log(`${ms} ms to solve. Knots along the first bearing (across it), hours from high water at Devonport`);
console.log(' '.repeat(20), hours.map((h) => String(h).padStart(5)).join(''));
places.forEach(([name, , b, known], i) => {
  const s = Math.sin((b * Math.PI) / 180), k = -Math.cos((b * Math.PI) / 180), f = (v) => (v * 3600 / 1852).toFixed(1).padStart(5);
  console.log(name.padEnd(20), rows[i].map(([x, z]) => f(x * s + z * k)).join(''), `  ${known}`);
  console.log(' across'.padEnd(20), rows[i].map(([x, z]) => f(-x * k + z * s)).join(''));
});
