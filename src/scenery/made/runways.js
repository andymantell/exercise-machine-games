// The white markings of St Mary's two runways, 14/32 and 09/27, on the tar that tools/scenery/own/airport.json lays: P433 looks along both from the air.
// The dashes down the middle were measured off P433 and set to the ends the map gives; those of 09/27, and its west end and the far end of 14/32, which are too small there, are taken to be like the others.
// Left out: the lights along the edges and the circles painted on the apron (P478), whose places no photo gives.
import { Frame } from '../parts.js';
import { gloss, landTable } from '../kit/basics.js';
import { roadLine, roadWord } from '../kit/ground.js';
import OWN from './own.gen.js';

const PAINT = { ...gloss(0xdedfda, 'white', 200), whole: true };
// name: of its `mark` rows; from: how far along the frame the first of them is; ends: [its number, where its bar lies, where the number's feet are, which way they are read from]; dashes: [where the first begins, how many, how far apart].
const RUNWAYS = [
  { f: new Frame(1905.17, -424.93, 0.60641, 0.79516), name: 'runway32', from: -126, ends: [['32', 472.5, 466, 1], ['14', -119, -112, -1]], dashes: [-88, 8, 68], arrow: [510, 484] },
  { f: new Frame(1756.97, -301.74, 0.99999, 0.00525), name: 'runway27', from: 0, ends: [['27', 474, 467, 1], ['09', 18, 25, -1]], dashes: [47, 6, 68], arrow: null },
];
const WIDE = [-9, 0, 9];

export function runways(mesh, level, b, Maker) {
  const m = new Maker(mesh, level), up = level > 2 ? 0.05 : level > 1 ? 0.08 : level > 0.5 ? 0.15 : 0.3;
  for (const { f, name, from, ends, dashes: [first, n, pitch], arrow } of RUNWAYS) {
    const rows = WIDE.map((o) => OWN.gardens[`${name} ${o}`].map((r) => r[3])), y = landTable(rows[0].map((_, i) => from + i * 6), WIDE, rows), put = (u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z, y(u, o)]; }, line = (pts, wide) => roadLine(m, pts.map((p) => put(...p)), { wide, look: PAINT, up, afar: true });
    for (let i = 0; i < n; i++) { const a = first + i * pitch; line(Array.from({ length: 7 }, (_, k) => [a + k * 6, 0]), 0.45); }
    for (const [word, bar, foot, way] of ends) { line([-8.6, -4.3, 0, 4.3, 8.6].map((o) => [bar, o]), 0.9); const g = way > 0 ? f : new Frame(...(([x, , z]) => [x, z])(f.at(0, 0, 0)), -f.t[0], -f.t[1]); roadWord(m, g, `runway ${word}`, { foot: way * foot, o0: 3.3, o1: -3.3, high: 9, y: (u, o) => y(way * u, way * o), look: PAINT, up, afar: true }); }
    if (arrow) { const [tail, tip] = arrow; line([[tail, 0], [(tail + tip) / 2, 0], [tip + 5, 0]], 0.45); m.flat(f, [[tip, 0], [tip + 7, 1.6], [tip + 7, -1.6]].map(([u, o]) => [u, o, y(u, o) + up]), [0, 0, 1], PAINT); }
  }
}
