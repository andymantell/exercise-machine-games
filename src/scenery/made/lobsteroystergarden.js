// The gardens of Lobster and Oyster (lobsteroyster.js): brick underfoot and a strip of lawn before the white daisies on the sea side; behind, a lawn each with a brick path, parted by a bed of gold daisies between dry boulder walls.
// Read from P1259, P1280, P1271, P46 and P1018. Judged: Lobster's seaward terrace, like Oyster's. Plants: tools/scenery/own/lobsteroyster.json.
import { Frame } from '../parts.js';
import { of } from '../kit/basics.js';
import { caneChair, cushionBox, flowerpot, kettleGrill, lounger, teakTable, tiedParasol, tubChair } from '../kit/furniture.js';
import { brickPath, flatRing, herringboneRing } from '../kit/ground.js';
import { echiumTree, grow, growTall, set } from '../kit/planting.js';
import { post } from '../kit/walls.js';
import { boulderLine, wallCore } from '../kit/yardwalls.js';

const PAIR = [-687.84, -5906.3, -0.5692, -0.8222], EARTH = of('concrete', 0x5d5038), PAVERS = [0xb39c82, 0xa88f75, 0xbda78d, 0x9f866e, 0xb0967b].map((h) => of('concrete', h)), LANDWARD = 7.82, SEAWARD = 7.84;

// The brick floor between the wings: table and chairs under a tied parasol, a kettle grill, a pot at the wing's corner.
function court(m, f, a, b, { table, pots, grill }) {
  herringboneRing(m, f, [[a, -13.7], [b, -13.7], [b, -7.2], [a, -7.2]], LANDWARD, { tones: PAVERS, size: [0.22, 0.11], turn: 0, seed: a }); if (m.level < 2) return; m.box(f, a, b, -13.76, -13.66, LANDWARD - 0.3, LANDWARD + 0.004, PAVERS[1], { back: true });
  const [u, o] = table; teakTable(m, f, u, o, 1.5, 0.95, LANDWARD); tiedParasol(m, f, u, o, LANDWARD, 10.15); for (const [x, y, t] of [[-0.42, 0.95, Math.PI], [0.42, 0.95, Math.PI], [-0.42, -0.95, 0], [0.42, -0.95, 0]]) tubChair(m, f, u + x, o + y, LANDWARD, t);
  kettleGrill(m, f, ...grill, LANDWARD); pots.forEach(([p, q, k, kind, size]) => { flowerpot(m, f, p, q, LANDWARD, k); set(m, f, [[kind, p, q, LANDWARD + 0.42 * k, size, p]]); });
}

export function oysterGarden(m) {
  const f = new Frame(...PAIR), near = m.level > 2; (m.level > 1 ? grow : growTall)(m, 'lobsteroyster');
  court(m, f, 0.35, 3.75, { table: [2.0, -10.6], grill: [3.25, -8.1], pots: [[3.45, -13.2, 1.15, 'daisies', 0.5], [3.5, -11.9, 0.8, 'pinkpelargonium', 0.4]] });
  brickPath(m, f, [[2.3, -13.6, 7.8], [2.35, -15, 7.74], [2.2, -17, 7.73], [1.8, -19, 7.72], [1.35, -21, 7.72], [1.1, -23.5, 7.68]], 0.05, 0.46);
  // the bed between the two lawns
  const west = [[5.85, -14.1, 8.4], [5.9, -16, 8.42], [5.85, -18, 8.36], [5.95, -20, 8.25], [6.3, -21.4, 8.1]], east = [[6.7, -21.9, 8.1], [8.1, -21.4, 8.1], [8.2, -20, 8.25], [8.25, -18, 8.35], [8.2, -16, 8.42], [8.1, -14.1, 8.42]], ring = [...west, ...east].map(([u, o]) => [u, o]);
  if (m.level > 0) flatRing(m, f, ring, 8.3, EARTH);
  if (m.level > 1) { boulderLine(m, f, west, 7.5, 8.4, { side: 1, seed: 3, size: 0.46 }); boulderLine(m, f, east, 7.5, 8.4, { side: 1, seed: 9, size: 0.46 }); boulderLine(m, f, [[8.1, -14.05, 8.42], [5.85, -14.05, 8.42]], 7.5, 8.4, { side: 1, seed: 12 }); } for (const w of [west, east]) wallCore(m, f, m.level > 1 ? w : w.filter((_, i) => i % 2 === 0), 7.4, 8.4);
  echiumTree(m, f, { at: [7.91, -20.9], foot: 8.0, fork: 8.88, heads: [[8.34, -21.0, 9.3, 10.92], [8.4, -20.75, 9.58, 10.55], [8.2, -20.55, 9.63, 10.69], [7.93, -20.9, 9.86, 11.57], [7.7, -21.15, 9.84, 10.97], [7.5, -20.7, 9.68, 11.2], [7.33, -21.05, 9.54, 10.77], [7.12, -20.8, 9.4, 10.48], [6.95, -21.0, 9.36, 9.8]] });
  // the sea side
  herringboneRing(m, f, [[0.1, -0.2], [8.05, -0.2], [8.05, 4.9], [6.2, 5.8], [0.1, 5.8]], SEAWARD, { tones: PAVERS, size: [0.22, 0.11], turn: 0.4, seed: 5 }); if (m.level < 2) return;
  teakTable(m, f, 4.3, 4.5, 1.25, 0.85, SEAWARD); for (const [u, o, t] of [[3.3, 4.5, Math.PI / 2], [5.3, 4.5, -Math.PI / 2], [4.0, 3.55, 0.1], [4.5, 5.4, Math.PI]]) caneChair(m, f, u, o, SEAWARD, t, 0.62); lounger(m, f, 6.9, 3.2, SEAWARD, 1.35); kettleGrill(m, f, 7.5, 4.7, SEAWARD); cushionBox(m, f, 7.25, 7.9, 3.2, 4.0, SEAWARD);
  set(m, f, [['pelargonium', 8.3, 3.95, 8.46, 0.62, 1], ['pelargonium', 8.75, 4.25, 8.46, 0.6, 2], ['pinkpelargonium', 8.4, 4.35, 8.46, 0.5, 3], ['pelargonium', 8.7, 3.65, 8.46, 0.55, 4], ['straps', 8.2, 3.5, 8.5, 0.5, 4]]);
  // posts and two wires between the lawn and the slope
  const P = [[4.6, 7.9, 7.0], [8.8, 7.2, 7.15], [11.7, 7.8, 7.0]]; for (const [u, o, y] of P) post(m, f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, y - 0.3, y + 0.95, 0x8f8b76); if (near) for (let i = 1; i < P.length; i++) for (const h of [0.5, 0.86]) m.mesh.bar(f.at(P[i - 1][0], P[i - 1][1], P[i - 1][2] + h), f.at(P[i][0], P[i][1], P[i][2] + h), 0.005, of('slate', 0x8b9092), 4);
}

export function lobsterGarden(m) {
  const f = new Frame(...PAIR);
  court(m, f, 7.95, 11.5, { table: [9.5, -10.3], grill: [8.45, -8.3], pots: [[11.15, -13.25, 1.2, 'leafy', 0.5], [7.75, -12.9, 1.1, 'pinkpelargonium', 0.55]] });
  brickPath(m, f, [[10.5, -13.6, 7.8], [10.45, -14.8, 7.72], [10.65, -16.5, 7.7], [11.0, -18.5, 7.69], [11.05, -20.5, 7.72], [11.0, -22.5, 7.76], [11.15, -24.5, 7.95]], 0.05, 0.47);
  herringboneRing(m, f, [[8.7, -0.2], [15.4, -0.2], [15.4, 5.4], [9.3, 5.4], [8.7, 4.6]], SEAWARD, { tones: PAVERS, size: [0.22, 0.11], turn: 0.4, seed: 7 }); if (m.level < 2) return;
  caneChair(m, f, 9.9, 0.9, SEAWARD, 0.3); caneChair(m, f, 11.4, 1.1, SEAWARD, -0.4);
}
