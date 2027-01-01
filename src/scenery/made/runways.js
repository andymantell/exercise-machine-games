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

// One stretch of a runway: two of its dashes, from number k, or one of its ends.
function stretch(mesh, level, Maker, { f, name, from, dashes: [first, n, pitch], arrow }, k, end) {
  const m = new Maker(mesh, level), up = level > 2 ? 0.05 : level > 1 ? 0.08 : level > 0.5 ? 0.15 : 0.3, rows = WIDE.map((o) => OWN.gardens[`${name} ${o}`].map((r) => r[3])), y = landTable(rows[0].map((_, i) => from + i * 6), WIDE, rows), put = (u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z, y(u, o)]; }, line = (pts, wide) => roadLine(m, pts.map((p) => put(...p)), { wide, look: PAINT, up, afar: true });
  if (!end) { for (let i = k; i < Math.min(n, k + 2); i++) { const a = first + i * pitch; line(Array.from({ length: 7 }, (_, j) => [a + j * 6, 0]), 0.45); } return; }
  const [word, bar, foot, way] = end, g = way > 0 ? f : new Frame(...(([x, , z]) => [x, z])(f.at(0, 0, 0)), -f.t[0], -f.t[1]); line([-8.6, -4.3, 0, 4.3, 8.6].map((o) => [bar, o]), 0.9); roadWord(m, g, `runway ${word}`, { foot: way * foot, o0: 3.3, o1: -3.3, high: 9, y: (u, o) => y(way * u, way * o), look: PAINT, up, afar: true });
  if (arrow && way > 0) { const [tail, tip] = arrow; line([[tail, 0], [(tail + tip) / 2, 0], [tip + 5, 0]], 0.45); m.flat(f, [[tip, 0], [tip + 7, 1.6], [tip + 7, -1.6]].map(([u, o]) => [u, o, y(u, o) + up]), [0, 0, 1], PAINT); }
}

// Every stretch by itself, [what it is, its middle, what draws it], so that each is drawn as closely as it is near.
export const RUNWAY_MARKINGS = RUNWAYS.flatMap((r) => { const [first, n, pitch] = r.dashes, at = (u) => { const [x, , z] = r.f.at(u, 0, 0); return [x, z]; }, piece = (what, u, k, end) => [what, at(u), (mesh, level, b, Maker) => stretch(mesh, level, Maker, r, k, end)];
  return [...r.ends.map((e) => piece(`The number on runway ${e[0]}`, e[1], 0, e)), ...Array.from({ length: Math.ceil(n / 2) }, (_, i) => piece(`The dashes of runway ${r.ends[0][0]}, ${i + 1}`, first + 18 + (i * 2 + 0.5) * pitch, i * 2, null))]; });
