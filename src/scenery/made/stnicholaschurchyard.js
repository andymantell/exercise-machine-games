// The churchyard of St Nicholas, Tresco: thirty-odd gravestones where P1581, P1579, P285 and P1110 have them, a railed plot, and on the lane the wall with its gate, the church's bronze plate and the war graves' green one (P1110, P1312).
// Names are left off: the lines cut in the stones are only marks. Two photographs are from about 2012 and two from about 2024: every stone that either has is here.
// Judged: the backs of the stones; how far the ivied wall goes on southward (the laser survey has something as high as it for some 7 m), and which of the stones by the far hedge, seen only through a long lens in P622, stand where.
// G: gravestones look west, +u of G; W is the church's own frame; Y: u along the wall on the lane from north to south, 0 at the left edge of the bronze plate, o out to the lane.
import OWN from './own.gen.js';
import { plant } from '../garden.js';
import { block, boulder } from '../kit.js';
import { Frame } from '../parts.js';
import { gloss, hexes, of } from '../kit/basics.js';
import { graveKerb, headstone, steppedCross } from '../kit/churchyard.js';
import { enamelPlate, lettering } from '../kit/lettering.js';
import { bracedGate, graveRails } from '../kit/metal.js';
import { ivyCoat, palmTree } from '../kit/planting.js';
import { lichenFreckles, tracedWall } from '../kit/walls.js';
import { boulderCope } from '../kit/yardwalls.js';

const Y = new Frame(-824.83, -5426.98, -0.0638, 0.998), LICHENED = hexes([0x8a8872, 0x9a9884, 0x77765f]);
// Each: u and o in the church's frame, the ground, how broad and high, its head, its stone, how far it leans along u for each metre up
const GRAVES = [
  [10.5, 11.5, 5.26, 0.47, 0.7, 'round', 'l', 0.03], [9.6, 10, 5.25, 0.54, 0.95, 'gothic', 'p', 0.1], [11, 9.8, 5.31, 0.42, 0.54, 'low', 'l', 0], [15.5, 12.4, 5.36, 0.52, 1.04, 'flat', 'l', -0.02],
  [13.8, 9.7, 5.24, 0.39, 1.05, 'gothic', 'l', 0.1], [15.6, 10, 5.23, 0.52, 1.34, 'gothic', 'd', -0.1], [17.6, 12.4, 5.31, 0.5, 1.4, 'gothic', 't', 0.02], [15.8, 8.3, 5.22, 0.55, 1.32, 'round', 't', 0],
  [14.6, 6.9, 5.25, 0.55, 1.4, 'gothic', 'p', 0.03], [17.6, 10.3, 5.3, 0.62, 1.34, 'shoulder', 'l', -0.02], [16.5, 6.3, 5.27, 0.57, 1.16, 'trefoil', 'd', 0], [15.6, 6.1, 5.22, 0.39, 0.85, 'ears', 'g', 0.03],
  [20.1, 12.8, 5.34, 0.57, 1.16, 'shoulder', 'l', 0.02], [18, 6.6, 5.35, 0.6, 1.24, 'shoulder', 'd', 0], [20.9, 12.6, 5.34, 0.7, 0.88, 'slab', 'd', 0.14], [21.9, 12.1, 5.35, 0.67, 1.4, 'shoulder', 't', -0.03],
  [11.7, -0.2, 4.39, 0.4, 1.32, 'gothic', 'g', 0.08], [-3.7, -22.4, 4.14, 0.8, 0.44, 'low', 'l', 0], [-4.5, -24.4, 4.14, 0.74, 0.82, 'low', 'p', 0.02], [0.9, 15.3, 4.52, 0.42, 0.52, 'flat', 'b', 0],
  [2.8, 17.4, 4.66, 0.44, 0.72, 'flat', 's', 0], [1.6, 14.9, 4.62, 0.62, 0.72, 'low', 'p', 0.03], [0.1, 9, 4.93, 0.7, 0.64, 'low', 'w', 0], [1, 12.2, 4.97, 0.55, 1.12, 'gothic', 'g', 0],
  [-1.3, 9.6, 4.85, 0.7, 1.3, 'gothic', 'd', -0.2], [0.6, 7.9, 4.98, 0.48, 0.58, 'flat', 'p', 0.02], [2, 11.2, 5.06, 0.66, 1.33, 'gothic', 'd', 0], [2.6, 10.3, 5.06, 0.58, 1.1, 'shoulder', 'w', -0.02],
  [3.3, 11.3, 5.13, 0.9, 0.55, 'low', 'p', 0.05], [5, 14, 4.99, 0.4, 0.94, 'round', 'g', 0.04],
];
// Stones sunk in the grass: u, o, the ground, how large
const SUNK = [[16, 12.3, 5.35, 0.3], [18.5, 12.5, 5.33, 0.42], [19.2, 12.8, 5.33, 0.32], [18.1, 15.7, 5.33, 0.36], [11.4, 12, 5.3, 0.36], [11.5, 8, 5.33, 0.5]];

function graves(m, W) {
  const G = new Frame(W.x, W.z, ...W.n), s = Math.sign(G.n[0] * W.t[0] + G.n[1] * W.t[1]), far = m.level <= 1;
  GRAVES.forEach(([u, o, y, w, h, head, tone, lean], i) => { if (far && (h < 1 || i % 2)) return; headstone(m, G, [o, s * u, y, w, h, head, tone, s * lean], i + 3); }); if (far) return;
  if (m.level > 2) GRAVES.forEach(([u, o, y, w, h, , tone], i) => { const [x, , z] = W.at(u, o, 0), dark = tone === 't' || tone === 'd'; lichenFreckles(m, new Frame(x, z, ...W.t), { u0: -w / 2, u1: w / 2, o: 0.032, y0: y + 0.08, top: [[-w / 2, y + h * 0.84], [w / 2, y + h * 0.84]] }, { seed: i + 2, many: dark ? 110 : 60, black: dark ? 0 : 0.2, pale: [0xb5b4a8, 0xa6a594, 0xbdbba9, 0x9a9468], big: 0.9 }); });
  SUNK.forEach(([u, o, y, r], i) => boulder(m, W, u, o, y + r * 0.15, [r, r * 0.8, r * 0.75], i, i + 5, { tones: LICHENED, square: 0.3, rough: 0.1 }));
  steppedCross(m, G, 5.7, s * 5.9, 5.02, 1.25, of('concrete', 0x978552), 0.36); steppedCross(m, G, 8.2, s * 14.7, 5.22, 0.72, of('concrete', 0x8f8d80), 0.36); block(m, W, 3.9, 4.95, 19.5, 20.0, 4.66, 4.86, of('concrete', 0xa19c8c), { c: 0.03, back: true });
  // two old stones thick with lichen beside the path (P285)
  boulder(m, W, -6.6, 6.7, 4.78, [0.62, 0.3, 0.98], 0.3, 21, { tones: LICHENED, square: 0.75, rough: 0.12 }); steppedCross(m, G, 7.5, s * -5.6, 4.35, 0.76, of('concrete', 0x87856f), 0.4);
  // the plot: a low wall of stone, three posts to a side and one rusty rail through them all
  graveKerb(m, W, [[-2.1, 7.75, 5.0], [-2.1, 9.95, 5.0], [-0.85, 9.95, 5.02], [-0.85, 7.75, 5.02], [-2.1, 7.75, 5.0]], { wide: 0.2, deep: 0.5, long: 0.5, tones: [0x69665b, 0x77735f, 0x5d5b50, 0x827d6b], seed: 4 });
  graveRails(m, W, [[-2.1, 7.85, 5.0], [-2.1, 8.85, 5.0], [-2.1, 9.85, 5.0], [-0.85, 9.85, 5.02], [-0.85, 8.85, 5.02], [-0.85, 7.85, 5.02]], { high: 0.36 });
}

const IVY = hexes([0x4f7a2a, 0x5f8c34, 0x6f9c3f, 0x41682a, 0x7aa64a, 0x527d33]).map((color) => ({ ...gloss(0x5f8c34, 'green'), color })), IVY_SHADE = of('render', 0x2c4219);
const WALLS = { tones: hexes([0x8f877a, 0x9c9486, 0x847c6f, 0xa39a88, 0x8a8377, 0x97897a, 0x7b7469]), mortar: of('concrete', 0x857a6c), size: [0.28, 0.19], big: 0.2, small: 0.34, joint: 0.022, pale: 0.28, cell: 0.06 };
const LEFT = [[-0.47, 0.44, 5.399, 6.017, 0xa39b8d], [-0.06, 0.44, 4.772, 5.38, 0xb39d83], [-0.57, -0.22, 4.85, 5.066, 0x9c9082], [-0.43, -0.09, 5.086, 5.331, 0xbcb8ac], [-0.76, -0.5, 5.429, 5.654, 0xc3bfb3], [-1.2, -0.82, 5.438, 5.85, 0x9a9184], [-2.94, -2.64, 5.585, 5.987, 0xa39a8b], [-2.94, -2.64, 5.213, 5.566, 0x938a7c], [-2.94, -2.65, 4.831, 5.193, 0xa0968a], [-1.97, -1.61, 5.781, 5.987, 0xb7b2a6], [-1.57, -1.23, 5.713, 5.938, 0xc0bcb0], [-1.35, -0.98, 5.017, 5.291, 0x9b9184], [-2.11, -1.71, 5.37, 5.654, 0xa49b8c]];
const RIGHT = [[1.96, 2.33, 5.576, 6.046, 0xb29a80], [1.96, 2.33, 5.36, 5.556, 0xa89a86], [1.96, 2.41, 4.968, 5.34, 0x9c9282], [1.96, 2.43, 4.674, 4.948, 0xa69a88], [2.44, 2.97, 5.321, 5.517, 0x98897b], [3.21, 3.67, 5.105, 5.674, 0xa9a598], [3.5, 3.96, 4.674, 5.076, 0xbab6aa], [2.8, 3.05, 5.037, 5.301, 0x96897a], [3.23, 3.55, 5.723, 5.977, 0xa39380], [3.68, 3.94, 5.811, 5.977, 0xa89c8b], [3.77, 3.96, 5.115, 5.448, 0xb1ab9e], [2.92, 3.18, 5.723, 5.928, 0xa2937f], [3.08, 3.39, 4.792, 5.086, 0x9c8f80], [2.47, 2.76, 4.997, 5.291, 0xaaa294], [2.7, 3.07, 4.723, 4.997, 0xa59b8b], [3.63, 3.95, 5.497, 5.791, 0x9a8f81]];
// The wall on the lane: on the left of the gate to its corner, on the right under ivy; the gate between them.
function laneWall(m) {
  const near = m.level > 2, D = 0.5, low = 4.576, top = (a, b) => [[a, 6.017], [b, 6.017]], end = 14, far = of('rubble', 0x938a7c), face = (f, wall, list, seed) => { if (near) { tracedWall(m, f, wall, list, { ...WALLS, seed }); lichenFreckles(m, f, wall, { seed, many: 110, black: 0.04, pale: [0xc9c6bb, 0xbdbaae, 0xd3d0c6, 0xbfbbae, 0xc6c2b6, 0xa8905c], big: 1.05 }); } else m.wall(f, { ...wall, look: far }); };
  face(Y, { u0: -3, u1: 0.61, y0: low, top: top(-3, 0.61) }, LEFT, 3); face(Y, { u0: 1.92, u1: end, y0: low, top: top(1.92, end) }, RIGHT, 7);
  const sides = [[0.61, 1], [1.92, -1], [-3, -1]]; for (const [u, w] of sides) { const g = Y.across(u, 0, w), k = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * Y.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * Y.n[1]), a = Math.min(0, -D * k), b = Math.max(0, -D * k); face(g, { u0: a, u1: b, y0: low, top: top(a, b) }, [], 11 + u); }
  for (const [a, b] of [[-3, 0.61], [1.92, end]]) { m.wall(Y.back(0, -D), { u0: -b, u1: -a, y0: low, top: top(-b, -a), look: far }); m.flat(Y, [[a, 0, 6.017], [b, 0, 6.017], [b, -D, 6.017], [a, -D, 6.017]], [0, 0, 1], far); }
  boulderCope(m, Y, [[-3.0, -0.24, 5.458, 6.007], [-0.25, -0.24, 5.458, 6.007]], { wide: 0.5, tones: hexes([0xa39a8c, 0xb3ac9e, 0x92897b, 0xc0bbaf]), upright: 0.25, long: [0.36, 0.61], seed: 5 });
  if (m.level > 1) { const S = (u, o, y, size, turn, seed, hex = [0xb9b5a8, 0xa9a497]) => boulder(m, Y, u, o, y, size, turn, seed, { tones: hexes(hex), square: 0.61, rough: 0.07 }); S(0.24, -0.16, 6.144, [0.86, 0.56, 0.27], 0.03, 31); S(-0.02, -0.28, 6.262, [0.5, 0.42, 0.24], 0.4, 32, [0xa8a294, 0x9a9486]); S(2.14, -0.2, 6.173, [0.61, 0.66, 0.3], 0.1, 33); S(2.58, -0.2, 6.115, [0.34, 0.5, 0.2], 0, 34); S(2.92, -0.2, 6.095, [0.36, 0.5, 0.18], 0, 35); S(3.72, -0.2, 6.105, [0.46, 0.5, 0.2], 0.1, 36); }
  // the ivy: over the copings of the right-hand wall, hanging down its face in lobes, and a little of it round the left-hand pier
  const hang = (u) => (u > 2.3 && u < 3.1 ? 0.07 : 0) + 5.928 - 0.12 * Math.sin(u * 3.1 + 0.6) - 0.1 * Math.sin(u * 7.3) - (u > 5 ? 0.25 : 0), crest = (u) => 6.556 + 0.14 * Math.sin(u * 2.3) + (u > 5 ? 0.2 : 0), over = (u, y) => (u < 2.5 ? 0 : Math.min((y - hang(u)) / 0.12, (crest(u) - y) / 0.1, (u - 2.42) / 0.25));
  for (const [a, b, leaves, size] of [[2.4, 5, 1500, 0.07], [5, end, 420, 0.095]]) ivyCoat(m, Y, { u0: a, u1: b, y0: 5.556, y1: 7.026, o: 0.04, deep: 0.24, leaves: m.level > 2 ? leaves : 260, size, looks: IVY, spread: over, seed: 3 + a }); ivyCoat(m, Y.back(0, -D), { u0: -end, u1: -2.3, y0: 5.654, y1: 7.026, o: 0.05, deep: 0.25, leaves: 220, size: 0.1, looks: IVY, spread: (u, y) => over(-u, y), seed: 4 }); m.box(Y, 2.8, end, -D + 0.05, -0.1, 6.017, 6.3, IVY_SHADE, { back: true });
  if (m.level > 1) ivyCoat(m, Y, { u0: -0.95, u1: 0.61, y0: 5.801, y1: 6.242, o: 0.03, deep: 0.08, leaves: 1100, size: 0.05, looks: IVY, spread: (u, y) => Math.min(0.9, (0.07 + 0.05 * Math.sin(u * 7.1 + 1) - Math.abs(y - 6.017 - 0.03 * Math.sin(u * 9))) / 0.05), seed: 6 });
  bracedGate(m, Y, 0.65, 1.84, -0.1, 4.968, 5.811, { mid: 5.399, n: 10 });
  // the bronze plate: a bowed head, a raised rim, the church's name, and smaller lines that can't be read
  if (m.level > 1) { const B = gloss(0x4a3b33, 'brown', 60), R = gloss(0x66544a, 'brown', 60), a = 0, b = 0.27, o = 0.055, bow = (e) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [b - e + (a - b + 2 * e) * t, o + (e ? 0.003 : 0), 5.806 - e + 0.03 * Math.sin(Math.PI * t)]; }); for (const [e, l] of [[0, R], [0.008, B]]) m.flat(Y, [[a + e, o + (e ? 0.003 : 0), 5.502 + e], [b - e, o + (e ? 0.003 : 0), 5.502 + e], ...bow(e)], [0, 1, 0], l); m.box(Y, a, b, 0, o, 5.502, 5.805, R, { under: true });
    if (near) { const ink = gloss(0x8d7867, 'brown', 60); lettering(m, Y, 'nicholas one', { mid: 0.135, o: o + 0.006, y: 5.77, high: 0.016, wide: 0.215, look: ink }); lettering(m, Y, 'nicholas two', { mid: 0.135, o: o + 0.006, y: 5.744, high: 0.015, look: ink }); [[5.723, 0.19], [5.701, 0.1], [5.659, 0.21], [5.639, 0.17], [5.59, 0.2], [5.571, 0.14], [5.549, 0.09]].forEach(([y, w], i) => { for (let k = 0, u = 0.135 - w / 2; u < 0.135 + w / 2 - 0.01; k++) { const l = 0.012 + 0.013 * ((i * 3 + k * 7) % 4) / 3; m.flat(Y, [[u, o + 0.005, y], [u + l, o + 0.005, y], [u + l, o + 0.005, y + 0.008], [u, o + 0.005, y + 0.008]], [0, 1, 0], ink); u += l + 0.006; } }); for (const y of [5.683, 5.617]) m.box(Y, 0.1, 0.17, o, o + 0.005, y, y + 0.003, ink); } }
  enamelPlate(m, Y, { u0: 2.42, u1: 2.99, y0: 5.497, y1: 5.821, o: 0.07, words: [['war graves over', 2.455, 5.765, 0.017, 0.285], ['war graves one', null, 5.688, 0.047, 0.505], ['war graves two', null, 5.617, 0.047, 0.37], ['war graves under', 2.785, 5.529, 0.016, 0.17]] });
  if (near) for (const u of [2.445, 2.962]) m.flat(Y, Array.from({ length: 8 }, (_, i) => [u + 0.008 * Math.cos(i * 0.785), 0.078, 5.669 + 0.008 * Math.sin(i * 0.785)]), [0, 1, 0], gloss(0xe9edea));
}

// The cabbage palms behind the left-hand wall (P1312, P1110), limb by limb, and one behind the other.
function palms(m) {
  const P = ([u, o], fork, heads, r = 0.07) => palmTree(m, Y, { low: [u, o, 4.95], fork, r, heads, kind: 'darkcrown', bark: of('concrete', 0x99927f), limb: 0.8, knee: 0.35 });
  P([-3.1, -2.5], [-4.0, -2.6, 7.663], [[-5.05, -2.6, 9.084, 1.05], [-3.8, -2.7, 9.28, 1.1]]); P([-1.5, -2.5], [-2.05, -2.5, 8.153], [[-2.95, -2.5, 9.084, 1.1], [-1.9, -2.6, 9.035, 1.0]]); P([-1.35, -2.4], [-1.5, -2.5, 7.32], [[-1.15, -2.5, 9.427, 1.15]]); P([-0.75, -2.3], [-0.55, -2.5, 8.006], [[-0.35, -2.5, 9.623, 1.25]]);
  P([-0.7, -1.3], [-0.7, -1.3, 5.95], [[-0.7, -1.3, 6.45, 1.0]], 0.09); P([-3.7, -3.5], [-3.6, -3.5, 7.32], [[-3.45, -3.5, 8.3, 0.85]], 0.05); P([5.2, -2.7], [5.0, -2.6, 7.32], [[3.95, -2.3, 8.3, 1.1], [4.8, -2.9, 8.79, 1.1]], 0.08);
}

export function churchyard(m, W) { laneWall(m); palms(m); graves(m, W); if (m.level > 1) plant(m.mesh, OWN.gardens.stnicholas, m.level); }
