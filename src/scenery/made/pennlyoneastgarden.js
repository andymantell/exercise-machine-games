// Round the houses just east of Pennlyon (pennlyoneast.js): three shaggy cabbage palms over green shrubs before the gabled wing, a lawn with a thick hedge on Pennlyon's side and a thin white wall along the sea and the lane, pots on the paving by the glazed room,
// and on the east side a terrace with tables behind a low white wall that bends round it. P102 and P1431 see the palms, P1121 the lawn and hedge, P22 the terrace; the height survey gives the lawn's level, the palms' places and the wall's line.
// Judged: the kinds of the plants, how many tables. B is the white house's frame: u to the east, o out to the south; heights are above mean sea level.
import { Frame } from '../parts.js';
import { gloss, of } from '../kit/basics.js';
import { furledShade, roundPot, slatChair, slatTable } from '../kit/furniture.js';
import { cabbagePalm, leafMound } from '../kit/planting.js';
import { copedWall } from '../kit/yardwalls.js';

const B = new Frame(250.69, -458.322, 0.9276, 0.37357), WHITE = of('render', 0xecece7), CAP = of('render', 0xf3f3ef), FLAGS = of('concrete', 0xa49c8f), WOOD = 0x8f6f52;
const SAGE = [0x7c8a63, 0x8b976f, 0x6d7b57].map((c) => of('render', c)), STRAW = [0xa79a63, 0x8d8a54, 0xb8a872].map((c) => of('render', c)), PINKS = [0xc08aa0, 0xd3a9b6].map((c) => of('render', c)), PALE = of('render', 0xd3dbdf), GOLD = [0xb7b13a, 0x9aa23a].map((c) => of('render', c));
const inB = (x, z) => [(x - B.x) * B.t[0] + (z - B.z) * B.t[1], (x - B.x) * B.n[0] + (z - B.z) * B.n[1]]; // a place on the map as B has it
const mounds = (m, list) => { for (const [u, o, y, r, h, seed, looks, flower] of list) { const [x, , z] = B.at(u, o, 0); leafMound(m, [x, z, y], r, h, { many: 1350, looks, flowers: flower ? 0.25 : 0, flower, petal: 0.05, seed }); } };

export function palmGarden(m) {
  const shaggy = (u, o, fork, heads, thick, skirt) => cabbagePalm(m, B, u, o, 4.8, fork, heads, thick, 'darkcrown', { skirt });
  shaggy(2.6, 4.4, 6.3, [[2.0, 4.0, 7.9, 2.5], [3.3, 4.6, 7.9, 2.4], [2.5, 5.1, 7.5, 2.3], [3.8, 4.0, 7.2, 2.1], [1.7, 4.8, 7.1, 2.1], [2.9, 3.6, 7.0, 2.0], [3.3, 5.2, 6.8, 2.0]], 0.16, 16);
  shaggy(0.0, 4.6, 6.4, [[-0.5, 4.3, 8.1, 2.4], [0.6, 4.8, 7.9, 2.3], [-0.2, 5.3, 7.5, 2.1], [0.4, 4.0, 7.3, 2.0], [-0.8, 4.9, 7.0, 2.0]], 0.15, 16); shaggy(-4.6, 5.4, 6.0, [[-4.9, 5.2, 7.3, 2.0], [-4.2, 5.6, 7.1, 1.9], [-4.6, 5.9, 6.7, 1.7]], 0.13, 12);
  mounds(m, [[4.3, 5.2, 4.8, 1.3, 2.0, 3], [3.0, 6.0, 4.9, 0.9, 1.2, 4], [1.5, 6.0, 4.9, 0.8, 1.4, 5, STRAW], [-1.4, 6.0, 4.8, 1.0, 1.6, 6], [0.7, 5.9, 4.9, 0.7, 1.1, 27], [0.3, 3.0, 4.8, 0.7, 1.1, 8, SAGE], [-0.95, 1.1, 4.6, 0.75, 1.9, 7], [3.9, 2.9, 4.8, 0.6, 0.8, 9, undefined, PINKS], [5.6, 6.2, 4.95, 0.6, 0.6, 10, SAGE], [9.0, 2.2, 4.9, 0.45, 0.5, 11, GOLD], [11.3, 2.6, 4.85, 0.7, 0.8, 12, SAGE], [13.2, 0.0, 4.9, 1.0, 1.5, 13, SAGE], [12.9, 1.5, 4.85, 1.0, 1.5, 16, STRAW], [14.9, -0.5, 4.95, 0.8, 1.2, 14, STRAW], [16.7, -1.2, 5.1, 0.8, 1.0, 15, SAGE], [13.5, -1.4, 5.9, 0.55, 0.6, 28]]);
  // W is the map's own axes; the thick hedge between this lawn and Pennlyon's (P102, P1431) is in tools/scenery/own/pennlyoneast.json
  const W = new Frame(0, 0, 1, 0), low = (list) => mounds(m, list.map(([x, z, ...more]) => [...inB(x, z), ...more]));
  // a thin white-painted wall along the top of the sea wall and round the corner up the lane (P102, P1121; P22 sees the stretch by the lane), a gate post at its near end, shrubs and small palms inside it
  copedWall(m, W, [[250.4, -444.6, 5.85], [259.3, -444.65, 5.85], [260.6, -446.2, 5.85], [261.8, -448.3, 5.9], [263.2, -451.6, 5.95]], 3.9, 0.13, PALE, PALE); if (m.level > 0.5) m.box(W, 250.1, 250.34, -444.74, -444.5, 4.0, 6.1, of('boards', 0x8a7b66), { back: true });
  low([[250.6, -445.6, 4.95, 0.75, 0.8, 41, GOLD], [252.1, -445.8, 4.95, 0.9, 1.0, 42], [253.9, -446.0, 4.95, 0.7, 0.75, 43, SAGE], [255.3, -445.6, 4.95, 0.8, 0.95, 44], [258.6, -445.9, 4.95, 0.85, 0.9, 45, STRAW], [259.5, -447.3, 4.85, 0.8, 0.85, 46], [260.4, -448.9, 4.85, 0.8, 0.9, 47, undefined, PINKS], [261.5, -451.0, 4.85, 0.8, 1.0, 48], [260.9, -451.3, 4.9, 0.8, 0.95, 49, SAGE], [259.6, -452.6, 4.9, 0.6, 0.7, 50, STRAW], [262.5, -453.2, 4.8, 0.7, 0.8, 51, SAGE], [254.2, -449.3, 5.05, 0.5, 0.6, 52, SAGE]]);
  for (const [x, z, h, r] of [[259.8, -448.0, 2.0, 1.5], [257.0, -445.9, 1.9, 1.3], [260.6, -450.3, 1.5, 1.2]]) { const [u, o] = inB(x, z); cabbagePalm(m, B, u, o, 4.85, 5.0 + h * 0.45, [[u, o, 4.9 + h * 0.75, r], [u + 0.15, o + 0.1, 4.9 + h * 0.5, r * 0.8]], 0.09, 'crown', { skirt: 4 }); }
  // paving before the glazed room and the wing, with pots; the bright green sunshade of P22 furled by the door
  m.box(B, 2.4, 12.6, -1.9, 1.3, 4.3, 5.06, FLAGS, { back: true }); if (m.level > 1) { for (const [u, o, r, c, s] of [[6.3, -1.2, 0.27, 0x9c5a3c, 1], [7.4, -1.25, 0.22, 0x3f6f78, 2], [8.9, -1.3, 0.25, 0x9c5a3c, 3], [5.95, 0.9, 0.24, 0x8a8f8a, 4]]) { roundPot(m, B, u, o, 5.06, { r, high: 0.42, tones: [c], seed: s }); mounds(m, [[u, o, 5.4, r + 0.06, 0.5, 30 + s, s % 2 ? undefined : SAGE, s === 3 ? PINKS : undefined]]); } furledShade(m, B, 6.6, 0.5, 5.06, 2.3, gloss(0x35b04a)); slatTable(m, B, 7.6, 0.2, 5.06, { long: 1.3, wide: 0.8 }); }
}

// The terrace: paving at the level of the ground floor's doors, tables along the glazing, the white wall round it
export function eastTerrace(m) {
  const y = 5.93; for (const ring of [[[12.3, -1.5], [15.3, -1.7], [15.7, -4.6], [12.3, -4.6]], [[12.3, -4.6], [15.7, -4.6], [16.5, -7.6], [12.3, -7.6]], [[12.3, -7.6], [16.5, -7.6], [16.1, -11.2], [15.4, -14.1], [12.3, -14.1]]]) m.flat(B, ring.map(([u, o]) => [u, o, y]), [0, 0, 1], FLAGS);
  copedWall(m, B, [[12.1, -1.62, 6.25], [13.6, -1.5, 6.3], [15.35, -1.6, 6.5], [15.85, -4.7, 6.5], [16.65, -7.6, 6.5], [16.25, -11.2, 6.45], [15.6, -13.9, 6.4]], 4.4, 0.24, WHITE, CAP);
  if (m.level > 1) for (const [o, turn, n] of [[-6.6, 0.1, 4], [-9.2, -0.1, 4], [-11.7, 0.06, 2]]) { slatTable(m, B, 14.5, o, y, { turn: turn + Math.PI / 2, long: 1.3, wide: 0.8 }); for (const [du, dq, t] of [[-0.75, -0.35, Math.PI / 2], [0.75, 0.35, -Math.PI / 2], [-0.75, 0.4, Math.PI / 2], [0.75, -0.4, -Math.PI / 2]].slice(0, n)) slatChair(m, B, 14.5 + du, o + dq, y, t, of('boards', WOOD)); }
  if (m.level > 1) for (const [u, o, c, s] of [[13.0, -4.95, 0xa1603e, 1], [13.0, -5.5, 0x8a5a3c, 2], [15.3, -5.2, 0xa1603e, 3], [15.9, -8.2, 0x7d7f78, 4]]) { roundPot(m, B, u, o, y, { r: 0.24, high: 0.38, tones: [c], seed: s }); mounds(m, [[u, o, y + 0.32, 0.3, 0.45, 40 + s, s % 2 ? undefined : STRAW, s === 1 ? PINKS : undefined]]); }
}
