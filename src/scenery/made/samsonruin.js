// The ruined house in the middle of Samson, left roofless when the island was emptied in 1855: four walls of squared granite, a doorway, two windows, the stub of a chimney on the north gable and a ragged piece of the south one.
// Read from P347 (from the east), solved with the laser survey, which gave the back wall's ragged top. u runs along the front from its south-east corner, o out of it to the east. Metres over mean sea.
// Seen: the front stone by stone, both gables' outlines, the stones fallen before it. Judged: the outsides of the back and of both gables, the chimney breast below the front wall's top, how the back wall's gap ends.
import { boulder, chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { built, hexes, landTable, of } from '../kit/basics.js';
import { ruinWall } from '../kit/walls.js';
import { plant } from '../garden.js';
import { sward } from '../thicket.js';
import OWN from './own.gen.js';

const S = new Frame(-2341.5, -2591.9, 0.0885, -0.9961), L = 9.78, FRONT = 0.45, BACK = -4.21, THICK = 0.56, FLOOR = 8.5;
const LAND = landTable([-2, 0, 2, 4, 6, 8, 10, 12, 14], [-6, -4, -2, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], [[10.0, 9.9, 10.0, 9.7, 9.5, 9.5, 9.3, 9.4, 9.3], [9.9, 9.3, 9.3, 9.2, 9.0, 8.9, 9.0, 9.2, 9.5], [9.8, 9.3, 8.7, 8.7, 8.7, 8.7, 8.9, 9.1, 9.5], [9.8, 9.3, 9.0, 8.7, 8.6, 8.7, 8.9, 9.1, 9.4], [9.7, 9.4, 9.2, 8.9, 8.6, 8.7, 8.9, 9.2, 9.5], [9.7, 9.5, 9.3, 9.0, 8.7, 8.7, 8.7, 9.2, 9.5], [9.7, 9.5, 9.3, 8.9, 8.8, 8.7, 8.7, 9.0, 9.4], [9.6, 9.3, 9.1, 8.9, 8.8, 8.7, 8.8, 9.1, 9.2], [9.7, 9.3, 9.0, 8.9, 8.8, 8.7, 8.8, 9.0, 9.1], [9.5, 9.1, 8.9, 8.8, 8.8, 8.7, 8.9, 9.3, 9.3], [9.3, 9.2, 8.9, 8.8, 8.7, 8.7, 9.1, 9.6, 9.3], [9.3, 9.2, 9.0, 8.8, 8.8, 8.7, 9.1, 9.6, 9.3], [9.4, 9.1, 9.0, 8.8, 8.8, 8.7, 9.1, 9.5, 9.3], [9.4, 9.1, 8.9, 8.9, 8.8, 8.8, 8.9, 9.4, 9.4], [9.3, 9.1, 9.0, 9.0, 8.9, 8.8, 8.9, 9.3, 9.3]]);
const TONES = hexes([0x96948d, 0x8a8881, 0xa19f98, 0x7e7c75, 0x918c80, 0xa8a69f, 0x8c8a82]), LICHEN = { color: lin(0xbab9ab), much: 0.22 }, FALLEN = hexes([0x9a978e, 0xa8a59b, 0x87847b, 0x928b7d]);
const WORN = { tones: TONES, far: of('rubble', 0x807d74), mortar: of('concrete', 0x3c382f), high: [0.09, 0.24], long: [0.9, 2.6], slips: 0.5, joint: 0.014, out: 0.03, grow: 0.01, pale: 0.2, moss: 0.06, cell: 0.08, fit: true };
// The larger stones of the front, [u0, u1, y0, y1], each as it lies in P347.
const BLOCKS = [[0.08, 0.85, 10.2, 10.52], [0.06, 0.19, 9.54, 10.17], [0.06, 0.73, 9.21, 9.52], [0.24, 1.02, 10.13, 10.19], [0.25, 0.61, 9.76, 10.01], [1.1, 1.47, 9.98, 10.23], [1.5, 1.85, 10.0, 10.22], [1.96, 2.39, 9.96, 10.28], [0.39, 1.04, 9.54, 9.78], [1.38, 1.96, 9.57, 9.85], [2.01, 2.59, 9.56, 9.81], [1.68, 2.35, 9.37, 9.59], [0.76, 1.3, 9.19, 9.36], [1.32, 1.91, 9.2, 9.37], [1.07, 1.62, 8.96, 9.16], [2.14, 2.51, 8.97, 9.17], [2.37, 2.75, 9.22, 9.54], [2.3, 2.78, 10.32, 10.48], [2.77, 3.18, 10.31, 10.45], [2.68, 2.78, 9.57, 9.94], [2.53, 3.79, 10.03, 10.17], [3.71, 4.02, 9.57, 9.79], [4.08, 4.77, 9.58, 9.78], [4.29, 4.9, 9.23, 9.54], [3.57, 4.06, 9.22, 9.44], [4.35, 4.7, 9.0, 9.19], [4.72, 4.87, 8.75, 9.19], [3.81, 4.51, 9.91, 10.09], [4.59, 5.92, 10.07, 10.24], [4.34, 4.83, 10.29, 10.42], [5.99, 6.31, 10.13, 10.42], [6.81, 8.06, 10.12, 10.38], [6.42, 6.98, 9.86, 10.06], [5.93, 6.35, 9.68, 9.85], [6.37, 6.78, 9.67, 9.87], [5.91, 6.78, 9.52, 9.67], [5.81, 6.21, 9.09, 9.48], [6.41, 6.96, 9.04, 9.44], [5.73, 5.86, 9.62, 9.89], [5.87, 6.19, 9.9, 10.07], [8.08, 8.63, 9.84, 10.12], [7.94, 8.49, 9.09, 9.52], [8.07, 8.53, 9.69, 9.83], [8.16, 8.63, 9.55, 9.68], [8.68, 9.77, 9.24, 9.52], [8.45, 8.99, 10.13, 10.42], [9.02, 9.77, 10.0, 10.36], [9.13, 9.61, 9.55, 9.89], [9.64, 9.77, 9.55, 9.97], [8.69, 9.1, 9.85, 10.02], [8.66, 9.08, 9.69, 9.82], [8.54, 9.08, 8.97, 9.16], [9.09, 9.52, 8.97, 9.21], [9.63, 9.77, 8.85, 9.22], [8.76, 9.3, 8.77, 8.95], [8.94, 9.51, 10.39, 10.62], [9.63, 9.77, 10.4, 10.57], [7.96, 8.07, 9.55, 10.1]];
const BLOCK = of('concrete', 0x86837a), DOOR = { u0: 4.87, u1: 5.73, y0: 8.45, y1: 10.07 }, WINDOWS = [{ u0: 2.78, u1: 3.5, y0: 9.13, y1: 10.03 }, { u0: 7.0, u1: 7.94, y0: 9.0, y1: 10.11 }];
const TOP = [[0.06, 10.52], [1.05, 10.54], [2.65, 10.5], [5.12, 10.44], [5.89, 10.46], [6.86, 10.5], [8.09, 10.5], [9.25, 10.62], [L, 10.64]];

function walls(m) {
  const wall = (f, w) => ruinWall(m, f, { worn: WORN, block: BLOCK, ...w });
  wall(S, { u0: 0.06, u1: L, o0: FRONT - THICK, o1: FRONT, foot: 8.3, top: TOP, holes: [DOOR, ...WINDOWS], blocks: BLOCKS, ends: [false, false], stand: 0.03, loose: 0.09, seed: 3 });
  // the gables: the south one a ragged heap, the north one with the chimney's stub, wider at its foot
  wall(S.across(0.06, 0, -1), { u0: BACK, u1: FRONT, o0: -THICK, o1: 0, foot: 8.4, back: 8.3, top: [[BACK, 10.45], [-3.85, 10.5], [-3.62, 10.84], [-3.3, 10.8], [-3.18, 10.5], [-2.85, 10.56], [-2.7, 10.9], [-2.46, 10.96], [-2.38, 11.26], [-2.1, 11.3], [-1.98, 11.46], [-1.4, 11.42], [-1.2, 11.2], [-0.95, 11.16], [-0.8, 10.9], [-0.45, 10.84], [-0.3, 10.55], [FRONT, 10.5]], ends: [false, false], loose: 0.24, seed: 13 });
  const north = S.across(L, 0, 1); wall(north, { u0: -FRONT, u1: -BACK, o0: -THICK, o1: 0, foot: 8.2, back: 8.3, top: [[-FRONT, 10.6], [0.2, 10.78], [0.72, 11.02], [1.95, 11.05], [2.45, 11.1], [2.7, 10.8], [-BACK, 10.36]], ends: [false, false], loose: 0.12, seed: 23 });
  wall(north, { u0: 0.62, u1: 2.0, o0: -1.02, o1: -0.02, foot: 8.3, top: [[0.62, 11.1], [2.0, 11.14]], loose: 0.1, seed: 33 });
  wall(north, { u0: 0.78, u1: 1.86, o0: -0.88, o1: 0.01, foot: 11.05, top: [[0.78, 11.8], [1.86, 11.82]], loose: 0.08, seed: 43 });
  // the back: broken down to a gap across from the north window
  const back = (w) => wall(S, { o0: BACK, o1: BACK + THICK, foot: 8.3, back: 8.5, loose: 0.14, ...w });
  back({ u0: 0.5, u1: 6.35, top: [[0.5, 10.3], [1.1, 9.95], [2.1, 10.34], [3, 9.75], [4, 10.15], [5, 9.9], [5.7, 10.2], [6.35, 10.2]], ends: [false, true], seed: 53 });
  back({ u0: 6.35, u1: 7.7, top: [[6.35, 8.95], [7.1, 8.85], [7.7, 9.05]], ends: [false, false], seed: 63 });
  back({ u0: 7.7, u1: 9.3, top: [[7.7, 9.9], [8.5, 10.1], [9.3, 10.3]], ends: [true, false], seed: 73 });
}

// The stones fallen in a line before the front, and boulders past the north gable. [u, o, long, wide, high]
const ROW = [[4.0, 4.8, 0.55, 0.45, 0.32], [4.4, 3.6, 0.5, 0.35, 0.3], [6.2, 4.6, 0.62, 0.5, 0.36], [7.6, 5.9, 0.6, 0.45, 0.3], [6.6, 2.7, 0.42, 0.3, 0.26], [8.3, 4.5, 0.6, 0.4, 0.3], [8.9, 3.7, 0.5, 0.36, 0.24], [9.6, 3.6, 0.46, 0.36, 0.22], [10.7, 5.8, 0.4, 0.34, 0.24]];
function fallen(m) {
  if (m.level < 1) return;
  const lay = (u, o, l, w, h, n, tones = FALLEN) => boulder(m, S, u, o, LAND(u, o) + h * 0.28, [l, w, h], n * 1.7, n, { tones, lichen: LICHEN, sides: [14, 8], square: 0.55, rough: 0.12, cut: 4 });
  ROW.forEach(([u, o, ...s], i) => lay(u, o, ...s, i + 1)); [[10.5, -3.2, 1.2, 1.0, 0.9], [11.1, -2.3, 0.8, 0.7, 0.6], [12.3, 1.2, 0.7, 0.6, 0.6], [12.5, 0.4, 0.5, 0.5, 0.4]].forEach(([u, o, ...s], i) => lay(u, o, ...s, i + 31, TONES));
  if (m.level > 1) for (let i = 0; i < 46; i++) { const t = chance(i * 3.7), k = 0.16 + 0.26 * chance(i * 5.1); lay(3.3 + 7 * t, 4.5 + 2.3 * (chance(i * 7.9) - 0.5) + 0.3 * Math.sin(t * 9), k * 1.5, k, k * 0.75, i + 51); }
}

const STRAW = hexes([0xb3a26c, 0xa39560, 0xc0b07c]).map((color) => ({ ...of('render', 0xb3a26c), color })), TURF = [0x7f9440, 0x8f9f4a, 0x6d8438, 0xa3a25a].map((v) => of('render', v));
function growth(m) {
  const rows = OWN.gardens['samson clearing']; plant(m.mesh, m.level > 2 ? rows : rows.filter((r) => r[4] > (m.level > 1 ? 0.36 : 0.5)), m.level > 2 ? m.level : Math.min(m.level, 1.5)); // the small ones only from near
  sward(m, S, { ring: [[1.5, 6.5], [11.9, 5.5], [12.2, 11], [10.5, 13.6], [5, 14], [3, 12.5]], floor: LAND, fine: true, many: 60, high: [0.08, 0.3], looks: STRAW, thin: 0.62, seed: 21 }); // last year's, lying about in patches
  const grass = (ring, floor, more) => sward(m, S, { ring, floor, fine: true, ...more }), along = (y) => (u) => y(u) + 0.03;
  // dry grass on the wall tops, and round the feet of the walls
  const top = along((u) => { let i = 1; while (i < TOP.length - 1 && TOP[i][0] < u) i++; const [a, b] = [TOP[i - 1], TOP[i]]; return a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]); });
  grass([[0.1, -0.1], [9.7, -0.1], [9.7, 0.4], [0.1, 0.4]], top, { many: 110, high: [0.05, 0.16], looks: STRAW, thin: 0.5, seed: 3 }); grass([[0.1, -2.6], [0.55, -2.6], [0.55, 0.2], [0.1, 0.2]], (u, o) => 11.52 - Math.abs(o + 1.6) * 0.5, { many: 160, high: [0.08, 0.26], looks: STRAW, seed: 5 });
  grass([[0, 0.46], [L, 0.46], [L + 0.5, 1.5], [0, 1.5]], LAND, { many: 330, high: [0.08, 0.3], looks: TURF, seed: 7 }); grass([[0.7, -3.6], [9.1, -3.6], [9.1, -0.2], [0.7, -0.2]], LAND, { many: 60, high: [0.1, 0.4], looks: TURF, seed: 9 });
}

export const samsonRuin = built(walls, fallen, growth);
