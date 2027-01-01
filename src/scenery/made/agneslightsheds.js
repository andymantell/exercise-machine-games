// Below the lighthouse on St Agnes: the long farm shed by the lane with its yard, and across the hedge a pale cabin with a dark-roofed store, a boarded shed and a blue tank behind it (OpenStreetMap 234332656, 234961910, 883613964, 883613965).
// Read from P88, from the air, with the laser survey for the ground and the roofs. It looks down from the north-west, so it shows the roofs, the cabin's west end and south side, and a sliver of the farm shed's south wall, and nothing else of the walls.
// Judged: all the farm shed's walls and the doors at its end, where the track runs up to it; what the cabin's tall ribbed doors are; the boarded shed's far sides. Left out: a small frame with something orange on it by the car, too blurred to tell what it is, and what stands in the trees behind the farm shed's north-west end.
// LAND is the map itself, u east and o south; heights are metres over mean sea level.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { leaningLadder, waterButt } from '../kit/fittings.js';
import { openAirer } from '../kit/furniture.js';
import { bulkBag } from '../kit/quayside.js';
import { oldSheets, paleRuns } from '../kit/roofs.js';
import { smallCar } from '../kit/vehicles.js';
import { pentBlock, sheetGable } from '../kit/walls.js';
import { plankDoors } from '../kit/windows.js';
import { barGate, postAndRail } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const LAND = new Frame(0, 0, 1, 0), marks = (name) => OWN.gardens[`agnes lightsheds ${name}`].map(([, x, z, y]) => [x, z, y]);

// ---- The farm shed: u along its north-east wall from the end by the yard, o out of it, so that the building lies at less o. One long slope of dark cement sheets falls from that wall; a wing under a nearly flat roof runs on to the south-west.
const B = new Frame(-1976.8, 1858.1, -0.9004, -0.435), CEMENT = [0x5f6469, 0x63686d, 0x5b6065, 0x676b70], BLOCK = of('render', 0xb9b5a8), EDGE = of('concrete', 0xa9aaa6), WAVES = { pitch: 0.146, deep: 0.05, hollow: 0.5 };
const sheets = (m, f, { u0, u1, rows: [a, b], seed = 1 }) => { const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; oldSheets(m, f, { u0, u1, rows: [a, at(0.34), at(0.68), b], wide: 1.05, tones: CEMENT, seed }, WAVES); };
function farm(m) {
  const wall = { look: BLOCK, stain: { marks: [0x8f8b7e, 0x9d998c, 0x827e70], much: 0.35, cell: 0.12 } }, high = [0, 27.55], low = [-5.78, 26.2];
  pentBlock(m, B, { u0: 0, u1: 13.1, high, low, foot: 23.4, walls: { front: wall, back: wall, left: wall, right: wall }, over: [0.14, 0.1, 0.12, 0.22], lay: sheets, cover: of('sheet', 0x62676d), verge: EDGE, seed: 3 });
  // yellow and rust-brown lichen run down from the top edge, thickest towards the yard; a pale strip of newer sheet down the middle
  const S = { top: [0.12, 27.58], foot: [-6, 26.15], from: 0, lift: 0.06 }; for (const [u0, u1, to, many, hex, seed] of [[0.1, 7.6, 1.9, 110, 0x9c7f5c, 2], [0.1, 9.5, 1.5, 110, 0x95948a, 5], [7.5, 13, 1.1, 30, 0x857a66, 8], [0.1, 5.5, 2.6, 40, 0x86705a, 11]]) paleRuns(m, B, { ...S, u0, u1, to, many, look: of('concrete', hex), seed });
  if (m.level > 0.5) { const y = (o) => 27.55 + o * 0.2336 + 0.07; m.flat(B, [[7.52, -2.3, y(-2.3)], [7.68, -2.3, y(-2.3)], [7.68, -5.9, y(-5.9)], [7.52, -5.9, y(-5.9)]], [0, -0.21, 1], of('sheet', 0xc3c9cc)); }
  const E = B.across(0, 0, -1), s = Math.sign((E.at(1, 0, 0)[0] - E.at(0, 0, 0)[0]) * B.n[0] + (E.at(1, 0, 0)[2] - E.at(0, 0, 0)[2]) * B.n[1]), [a, b] = [s * -1.4, s * -4.3].sort((p, q) => p - q); if (m.level > 1) plankDoors(m, E, { u0: a, u1: b, y0: 24.1, y1: 26.3, o: 0.05, deep: 0.04, leaves: [(a + b) / 2], tones: [0x77736a, 0x6c685f, 0x827e74], hinges: [24.5, 25.9], seed: 4 });
  // the wing
  pentBlock(m, B, { u0: 7.73, u1: 13.72, high: [-5.78, 26.1], low: [-12.51, 25.95], foot: 23.3, walls: { back: wall, left: wall, right: wall }, over: [0.12, 0.12, 0, 0.18], lay: sheets, cover: of('sheet', 0x62676d), verge: EDGE, seed: 6 });
}

// ---- The cabin: u along its south side from its west end
const C = new Frame(-1942.62, 1852.78, 0.9931, 0.1174), PALE = gloss(0xb3c5d3, 'grey', 150), LID = gloss(0xa3b6c6, 'grey', 170), SLAB = of('concrete', 0x9fa09b), GREY = gloss(0x8f9aa2, 'grey', 120);
function cabin(m) {
  const L = 5.55, D = -3.1, y0 = 26.47, top = 28.95, mid = -1.6, near = m.level > 2, B2 = (a, b, c, d, e, h, l) => m.box(C, a, b, c, d, e, h, l, { back: true, under: true }), W = C.across(0, 0, -1), s = Math.sign((W.at(1, 0, 0)[0] - W.at(0, 0, 0)[0]) * C.n[0] + (W.at(1, 0, 0)[2] - W.at(0, 0, 0)[2]) * C.n[1]);
  B2(-0.25, L + 0.5, D - 0.2, 0.32, 25.5, y0 - 0.06, SLAB); if (m.level > 1) B2(0.06, L - 0.06, D + 0.06, -0.06, y0 - 0.06, y0 + 0.08, of('render', 0x23262a)); const foot = m.level > 1 ? y0 + 0.08 : y0 - 0.06;
  // two long halves side by side, a low seam between them along the roof
  B2(0, L, D, mid, foot, top, PALE); B2(0, L, mid, 0, foot, top - 0.03, PALE); if (m.level < 1) return; m.flat(C, [[0, D, top + 0.006], [L, D, top + 0.006], [L, mid, top + 0.006], [0, mid, top + 0.006]], [0, 0, 1], LID); m.flat(C, [[0, mid, top - 0.024], [L, mid, top - 0.024], [L, 0, top - 0.024], [0, 0, top - 0.024]], [0, 0, 1], LID);
  if (m.level < 2) return; m.box(C, 0, L, mid - 0.05, mid + 0.05, top, top + 0.05, PALE); for (const [a, b] of [[D - 0.02, D + 0.05], [-0.05, 0.02]]) m.box(C, -0.02, L + 0.02, a, b, top - 0.1, top + 0.03, PALE, { back: true, under: true }); for (const u of [-0.02, L - 0.05]) m.box(C, u, u + 0.07, D, 0, top - 0.1, top + 0.03, PALE, { back: true, under: true });
  for (const [u, o] of [[4.1, -2.6], [4.75, -2.25], [5.05, -2.75]]) { const [x, , z] = C.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.07, top], [0.07, top + 0.12], [0.11, top + 0.13], [0.09, top + 0.18], [0.01, top + 0.2]], ...of('concrete', 0x8d8076) }); }
  for (let u = 1.2; u < L - 0.3; u += 1.2) m.box(C, u - 0.006, u + 0.006, 0, 0.006, foot, top - 0.1, GREY); // the south side's joints
  // the west end: the ladder left leaning on the one half, two tall ribbed doors with a dark slit between on the other, a bright cowl over them
  const P = (o) => s * o, leaf = (a, b, seed) => { const [p, q] = [P(a), P(b)].sort((x, y) => x - y); if (near) sheetGable(m, W, { o: 0.075, y0: foot + 0.05, top: [[p, top - 0.14], [q, top - 0.14]] }, PALE, { pitch: 0.19, deep: 0.028, streaks: 0.06, seed }); else m.box(W, p, q, 0, 0.1, foot + 0.05, top - 0.14, PALE, { back: true }); };
  { const [p, q] = [P(-1.52), P(-0.06)].sort((x, y) => x - y); m.box(W, p, q, 0, 0.06, foot, top - 0.1, of('render', 0x3a3f45), { back: true }); m.box(W, p - 0.03, q + 0.03, 0, 0.2, top - 0.16, top + 0.07, gloss(0xdfe5e8, 'white', 90), { back: true, under: true }); } leaf(-1.48, -0.8, 3); leaf(-0.73, -0.1, 5);
  leaningLadder(m, W, [P(-2.72), 0.62, y0 - 0.06], [P(-2.5), 0.03, top + 0.16], [s * 0.38, 0, 0], 9, gloss(0xd3d8da, 'white', 90));
}

// ---- Behind it: the store under a dark brown roof, and the boarded shed
const BROWN = of('render', 0x4a3f3b), F = new Frame(-1936.3, 1850.6, 0.9786, 0.206);
function store(m) { const wall = { look: gloss(0xbcc4ca, 'grey', 190) }; pentBlock(m, F, { u0: 0, u1: 1.94, high: [-3.05, 28.9], low: [0, 28.6], foot: 25.9, walls: { front: wall, back: wall, left: wall, right: wall }, over: [0.12, 0.12, 0.12, 0.15], lay: (q, f, { u0, u1, rows: [a, b] }) => corrugated(q, f, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, BROWN, { pitch: 0.9, deep: 0.01, vary: 0.2, seed: 3 }), cover: BROWN, verge: of('boards', 0x5d5049), deep: 0.12, seed: 8 }); }
const K = new Frame(-1942.85, 1848.75, 0.9973, 0.0739), WEATHERED = [0x9a9692, 0x8d8985, 0xa8a39e, 0x827e7b];
function boarded(m) {
  const wall = { look: of('boards', 0x938f8b), boards: { tones: WEATHERED, look: of('boards', 0x938f8b), wide: 0.2 } }; // u along its south side from the west
  pentBlock(m, K, { u0: 0, u1: 2.3, high: [-1.9, 28.3], low: [0, 28.0], foot: 26, walls: { front: wall, back: wall, left: wall, right: wall }, over: [0.1, 0.12, 0.1, 0.12], lay: (q, f, { u0, u1, rows: [a, b] }) => corrugated(q, f, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, of('render', 0x6f6e73), { pitch: 1.0, deep: 0.008, vary: 0.14, seed: 5 }), cover: of('render', 0x6f6e73), verge: of('boards', 0x8d8985), deep: 0.12, seed: 12 });
}
function tank(m) { const [[x, z, y]] = marks('tank'); if (m.level < 1) { m.box(LAND, x - 0.48, x + 0.48, z - 0.48, z + 0.48, y, y + 1.75, gloss(0x2f8fb4, 'blue', 110), { back: true }); return; } waterButt(m, LAND, x, z, y, { high: 1.75, r: 0.54, look: gloss(0x2f8fb4, 'blue', 110) }); }

// ---- The yards: the fence across the field, three bulk bags in a row by the hedge, the car on the grass, the airer and the gate
function yard(m) {
  const fence = marks('fence'); postAndRail(m, LAND, fence, { high: 0.95, rails: 2, gap: 2.6, post: 0.05, tones: [0xbab8b0, 0xaaa8a0, 0xc6c4bc], seed: 4 });
  marks('bags').forEach(([x, z, y], i) => bulkBag(m, LAND, x, z, y, { turn: [0.5, 0.62, 0.42][i], high: [0.95, 0.9, 0.98][i], seed: 3 + i * 5 }));
  const [[x, z, y]] = marks('car'); smallCar(m, LAND, x, z, y, { turn: Math.PI - 0.46, long: 3.75, wide: 1.64, look: gloss(0x96685c, 'red', 70) });
}
function airer(m) { const [[x, z, y]] = marks('airer'); if (m.level > 0.5) openAirer(m, LAND, x, z, y, y + 2.0, 1.35, { turn: 0.55 }); const [[a, b, h], [c, d]] = marks('gate'), g = new Frame(a, b, c - a, d - b); barGate(m, g, 0, Math.hypot(c - a, d - b), 0, h, { high: 1.1, hexes: [0xc4c6c0, 0xb5b7b1, 0xd0d2cc, 0xaaaca6] }); }

export const AGNES_LIGHT_SHEDS = { 234332656: built(farm, airer), 234961910: built(cabin, yard), 883613964: built(store, tank), 883613965: built(boarded) };
