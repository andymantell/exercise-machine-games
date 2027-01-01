// The boat shed by the quay at New Grimsby, Tresco: two slopes that both fall away from the sea, one a step below the other, open to the lane and to the yard behind, with what was laid up in that yard.
// Read from P95 (from the air, north), P91 (from the hill, east) and P166 (from the quay road, 2011), solved together with the laser survey. Two marks under the roof at the lane's end stay about 0.5 m apart between P91 and P166; P91's is followed.
// u runs along its tall wall to the sea from the north-west, o out from that wall. Metres over mean sea. Trees, ground and the yard: tools/scenery/own/boatshednewgrimsby.json.
// Judged, not seen: everything inside but the boats at the lane's end, the posts along the yard, the foot of the north-west wall behind its hedge. The boats stand where P95 has them; their fittings are only as clear as 8 pixels to a metre show.
import { Frame } from '../parts.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { floodlight, telegraphPole } from '../kit/fittings.js';
import { bareMast, boatCabin, laidUpBoat, rimBuoy, sheetedHeap, trailerBoat } from '../kit/quayside.js';
import { oldSheets } from '../kit/roofs.js';
import { sheetGable, uprightBoards } from '../kit/walls.js';
import { dinghy } from '../dinghy.js';

export const BOAT_SHED = [-1221.2, -5329.2, 0.8762, 0.482];
const L = 14.1, D = -10.75, S = -4.65, FOOT = 3.9, BAND = 7.5;
const high = (o) => 9.54 + 0.17 * o, low = (o) => 8.21 + 0.295 * (o - S);
const WAVES = { pitch: 0.15, deep: 0.05, hollow: 0.5 }, DARK = of('render', 0x1d1b19), EARTH = of('concrete', 0x2b2823), POST = of('boards', 0x7b746b), PALE = of('boards', 0xc9cbc4), RUSTED = of('boards', 0x6f5c50);
const BROWN = [0x8d8276, 0x958a7e, 0x877b6f, 0x9a9085, 0x8a7769, 0x857a70, 0x918372], BLUE = [0x9cb1b9, 0xa6b9bf, 0x95a9b2, 0xadbdc1, 0x9babb0], LIGHT = 0x85877f, DIM = 0x949d9c;
const SMOKE = [0x77706c, 0x6c6561, 0x837b76, 0x625c59, 0x7d7571];

function shed(m) {
  const f = new Frame(...BOAT_SHED), fine = m.level > 1;
  // the roofs: old brown sheets above with one new pale one at their west end, pale blue-grey ones below with five dull ones let in for light
  oldSheets(m, f, { u0: -0.12, u1: L + 0.12, rows: [[0.16, high(0.16)], [-2.3, high(-2.3)], [S - 0.25, high(S - 0.25)]], tones: BROWN, wide: 1.02, slips: { '1,0': [0, 0, 0xbcc8c6] }, seed: 5 }, WAVES);
  oldSheets(m, f, { u0: -0.12, u1: L + 0.12, rows: [[S + 0.02, low(S)], [S - 1.75, low(S - 1.75)], [S - 4.3, low(S - 4.3)], [D - 0.16, low(D - 0.16)]], tones: BLUE, wide: 1.02, slips: Object.fromEntries([[1, DIM], [3, LIGHT], [6, DIM], [8, LIGHT], [11, LIGHT]].map(([k, c]) => [`1,${k}`, [0, 0, c]])), seed: 9 }, WAVES);
  for (const [a, b, y] of [[0.16, S - 0.25, high], [S + 0.02, D - 0.16, low]]) m.flat(f, [[-0.1, a, y(a) - 0.07], [L + 0.1, a, y(a) - 0.07], [L + 0.1, b, y(b) - 0.07], [-0.1, b, y(b) - 0.07]], [0, 0, -1], DARK);
  const R = f.back(0, 0); m.box(R, -L - 0.1, 0.1, -S - 0.1, -S, low(S) - 0.1, high(S) - 0.03, DARK); m.box(R, -L - 0.12, 0.12, -S + 0.2, -S + 0.25, high(S) - 0.2, high(S) - 0.03, of('boards', 0x55504a), { under: true }); m.box(R, -L - 0.12, 0.12, -D + 0.1, -D + 0.16, low(D) - 0.24, low(D) - 0.07, PALE, { under: true }); m.box(f, -0.12, L + 0.12, 0.08, 0.15, high(0) - 0.2, high(0.1), RUSTED, { under: true });
  // the wall to the sea and the north-west one, upright sheets, greyer and creamier
  sheetGable(m, f, { y0: FOOT, top: [[0, high(0) - 0.06], [L, high(0) - 0.06]] }, of('render', 0xb9b0a6), { pitch: 0.2, deep: 0.03, streaks: 0.16, seed: 3 });
  const W = outward(f, 0, -1), E = outward(f, L, 1), edge = (q, y) => q.map((o) => [o, y(o) - 0.06]), cut = ({ s }, line) => line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]);
  sheetGable(m, W.g, { y0: FOOT, top: cut(W, edge([0, S], high)) }, of('render', 0xe6dcc6), { pitch: 0.2, deep: 0.03, streaks: 0.12, seed: 5 }); sheetGable(m, W.g, { y0: FOOT, top: cut(W, edge([S - 0.01, D], low)) }, of('render', 0xddd3bf), { pitch: 0.2, deep: 0.03, streaks: 0.16, seed: 7 });
  // the lane's end: boards hung from the tall roof's edge, open under them; nothing but a pale board along the low one
  { const line = cut(E, edge([0, S], high)); uprightBoards(m, E.g, { u0: line[0][0], u1: line[1][0], y0: BAND, top: line, tones: SMOKE, look: of('boards', 0x736c68), wide: 0.17, vary: 0.2, seed: 11 });
    for (const [y, q, look, deep] of [[high, [0.15, S - 0.2], RUSTED, 0.14], [low, [S + 0.1, D - 0.16], PALE, 0.2]]) { for (const V of [E, W]) { const [a, b] = cut(V, q.map((o) => [o, y(o) + 0.03])); m.flat(V.g, [[a[0], 0.13, a[1] - deep], [b[0], 0.13, b[1] - deep], [b[0], 0.13, b[1]], [a[0], 0.13, a[1]]], [0, 1, 0], V === E ? look : PALE); } }
    m.box(f, L - 0.08, L + 0.02, S + 0.1, -0.05, BAND - 0.16, BAND, POST, { under: true, back: true }); if (fine) floodlight(m, E.g, E.s * -2.8, 8.85, { o: 0.02, look: gloss(0xe9ebe9) }); }
  // dark inside
  m.box(f, 0.05, L - 0.05, D + 0.1, -0.05, FOOT, 4.46, EARTH, { back: true }); m.box(R, -L, 0, 0.02, 0.1, FOOT, high(0) - 0.15, DARK); { const Q = outward(f, 0.06, 1), line = cut(Q, [[-0.05, high(0) - 0.15], [S, high(S) - 0.1], [S - 0.01, low(S) - 0.1], [D, low(D) - 0.1]]); m.wall(Q.g, { u0: line[0][0], u1: line.at(-1)[0], y0: FOOT, top: line, look: DARK }); }
  const posts = (o, y, ...us) => { for (const u of us) m.box(f, u - 0.08, u + 0.08, o - 0.08, o + 0.08, FOOT, y, POST, { back: true }); };
  posts(D + 0.1, low(D) - 0.1, 0.1, 3.6, 7.05, 10.5, L - 0.08); posts(S, high(S) - 0.1, L - 0.08, 9.4, 4.7); posts(-0.1, high(0) - 0.15, L - 0.09); for (const o of [D + 0.1, S]) m.box(f, 0, L, o - 0.06, o + 0.06, low(o) - 0.32, low(o) - 0.1, POST, { under: true, back: true });
  if (m.level < 1) return;
  const at = (u, o, y) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }, W5 = [0xe9eae6, 0xe9eae6, 0xe4e5e0, 0xeeefec, 0xeeefec];
  trailerBoat(m, at(13.3, -3.5, 4.45), at(7.9, -3.2, 4.45), { beam: 2.1, high: 0.8, keel: 0.5, hull: W5, wheel: [0.42, 0.3], tail: true, seed: 3 }); // the white boat on her trailer and the grey inflatable set down on her
  if (fine) { const [x, , z] = f.at(13.0, -3.4, 0); dinghy(m.mesh, m.level, { at: [x, 5.72, z], turn: Math.atan2(-f.t[1], -f.t[0]), roll: 0, long: 3.1, wide: 1.6, tube: 0.23, skin: 0xa9b3bd, dark: 0x4a4e53 }); const bar = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.022, of('sheet', 0xb9bdc0), 6); for (const o of [-3.9, -2.9]) bar([13.0, o, 5.75], [12.9, o, 6.85]); bar([12.9, -3.9, 6.85], [12.9, -2.9, 6.85]); }
}

// ---- the yard: each boat's stern and stem as [x, z, ground]
const HULL = { white: [0xe8eae8, 0xe8eae8, 0xe2e5e4, 0xeef0ee, 0xf0f1ef], trimmed: [0xdfe2e4, 0xe3e6e7, 0xe9ebea, 0xe9ebea, 0x9c5a4b], teal: [0x8fb9c6, 0x3f7f93, 0xd6e2e4, 0xe6ebea, 0xe9eceb], lifeboat: [0xf0efe2, 0xf0efe2, 0xe9e9df, 0x4d5c95, 0x3f4f8c, 0xf0f0e8], open: [0xdfe8e8, 0xdfe8e8, 0xd6e4e4, 0xdbe7e7, 0xe4eceb] };
const SHADE = of('render', 0x45443f), CREAM = gloss(0xefe6b0), LEMON = gloss(0xe9dd84), WHITE = gloss(0xeff0ee), HAZE = of('render', 0x8fa6bd), MAUVE = of('render', 0x8c88ad);
function yard(m) {
  const f = new Frame(...BOAT_SHED), fine = m.level > 1, far = m.level < 1;
  const boat = (a, b, how, cabin) => { const { beam, keel, hull } = how; trailerBoat(m, a, b, far ? { ...how, hull: [hull[2], hull[3]] } : how); if (far) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = new Frame(a[0], a[1], (b[0] - a[0]) / l, (b[1] - a[1]) / l); m.box(g, 0.2, l * 0.85, -beam * 0.42, beam * 0.42, Math.min(a[2], b[2]) - 0.1, Math.max(a[2], b[2]) + keel + 0.1, SHADE, { back: true }); } // from afar one dark block stands for trailer and wheels
    if (cabin) boatCabin(m, a, b, cabin); };
  boat([-1201.1, -5339.0, 4.85], [-1205.5, -5336.0, 4.5], { beam: 1.9, high: 0.95, keel: 0.75, hull: HULL.white, wheel: [0.45, 0.3], cover: { look: of('render', 0xe3e5e3), drop: 0.1 }, seed: 1 }, { from: 0.34, to: 0.66, beam: 1.15, foot: 1.65, top: 2.15, rake: 0.3, panes: [[0.2, 0.7]], look: WHITE, front: false });
  boat([-1203.9, -5337.9, 4.85], [-1207.7, -5335.2, 4.5], { beam: 1.55, high: 0.75, keel: 0.4, hull: HULL.trimmed, wheel: [0.45, 0.27], seed: 2 });
  boat([-1210.6, -5340.5, 4.95], [-1214.3, -5338.2, 4.6], { beam: 1.7, high: 0.8, keel: 0.45, hull: HULL.white, wheel: [0.4, 0.28], engine: 0x2c3136, seed: 4 }, { from: 0.4, to: 0.56, beam: 0.8, foot: 1.0, top: 1.75, rake: 0.12, sill: 0.62, head: 0.95, look: WHITE });
  boat([-1210.6, -5346.3, 5.3], [-1215.4, -5348.1, 5.45], { beam: 1.8, high: 0.8, keel: 0.4, hull: HULL.white, wheel: [0.4, 0.28], seed: 5 }, { from: 0.38, to: 0.62, beam: 1.2, foot: 1.05, top: 2.1, rake: 0.25, panes: [[0.15, 0.8]], look: WHITE });
  boat([-1209.4, -5352.7, 5.9], [-1204.6, -5350.0, 5.65], { beam: 2.1, high: 0.85, keel: 0.4, hull: HULL.teal, wheel: [0.42, 0.28], seed: 6 }, { from: 0.45, to: 0.72, beam: 1.5, foot: 1.1, top: 1.6, rake: 0.3, panes: [[0.15, 0.85]], look: WHITE });
  boat([-1190.5, -5341.1, 5.05], [-1195.0, -5338.1, 4.9], { beam: 2.2, high: 1.15, keel: 0.6, hull: HULL.lifeboat, wheel: [0.4, 0.38], seed: 7 }, { from: 0.14, to: 0.72, beam: 1.75, foot: 1.6, top: 3.1, rake: 0.8, lean: 0.2, panes: [[0.12, 0.34], [0.5, 0.62], [0.7, 0.82]], sill: 0.36, head: 0.68, look: CREAM, roof: LEMON, lip: 0.02 });
  boat([-1188.5, -5340.4, 5.0], [-1184.9, -5342.0, 5.0], { beam: 1.7, high: 0.65, keel: 0.35, hull: HULL.open, wheel: [0.4, 0.27], cover: { look: of('render', 0x2f7f83), drop: 0.12 }, seed: 8 });
  const [u, o] = [10.9, -14.1]; { const [x, , z] = f.at(u, o, 0); bareMast(m, [x, 6.2, z], 5.2, { stays: [[-1205.4, 6.3, -5336.1], [-1202.6, 6.3, -5339.0], [-1203.9, 6.3, -5336.5]], look: of('boards', 0xc7a878), r: 0.04 }); }
  telegraphPole(m, [-1221.9, -5340.9], 4.9, 11.3, { look: of('boards', 0xb5a888), r: 0.13, turn: 1.1 });
  const lay = (x, z, y, how) => { const g = new Frame(x, z, 1, 0); laidUpBoat(m, g, 0, 0, y, how); };
  lay(-1205.1, -5342.3, 5.15, { long: 3.5, beam: 0.66, deep: 0.3, over: true, turn: 0.46, look: of('render', 0xd9b93a), tail: 0.25, seed: 3 }); lay(-1206.6, -5341.8, 4.95, { long: 2.2, beam: 1.15, deep: 0.45, over: true, turn: -0.4, look: of('render', 0xdfe6ea), seed: 5 }); lay(-1196.9, -5356.4, 6.3, { long: 2.3, beam: 1.1, deep: 0.45, turn: 0.35, look: of('render', 0xe4e7e6), seed: 7 }); lay(-1187.3, -5335.5, 4.6, { long: 3.2, beam: 1.3, deep: 0.5, turn: -0.9, look: of('render', 0xa9c6c9), inside: of('render', 0x5d8f92), seed: 9 });
  if (fine) { const g = new Frame(-1206.9, -5340.4, 1, 0); sheetedHeap(m, g, 0, 0, 4.9, { l: 2.0, w: 1.4, high: 0.95, turn: 0.5, look: MAUVE, seed: 3 }); rimBuoy(m, g, -1.2, -1.2, 5.0, { r: 0.33, w: 0.4, turn: 0.6 }); sheetedHeap(m, g, 6.4, 7.9, 4.45, { l: 1.5, w: 1.0, high: 0.7, turn: 0.3, look: HAZE, seed: 6 }); }
}
export const BOAT_SHED_NEW_GRIMSBY = { 232603975: built(shed, yard) };
