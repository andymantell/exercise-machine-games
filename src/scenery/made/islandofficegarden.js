// The ground before the Island Office and the red-roofed house (islandoffice.js): a brick lane that sweeps past a mounded bed of daisies and heaths inside a kerb of granite, a brown brick path from it to the office's door, a second bed at the end of the house's wing, a lawn.
// Read from P171 and P1585, places laid flat on the ground. Judged: what grows where the front rows hide it, the path beyond the office's first window. Most plants: tools/scenery/own/islandoffice.json.
import { Frame } from '../parts.js';
import { gloss, hexes, landTable, of, xz } from '../kit/basics.js';
import { fingerPost } from '../kit/fittings.js';
import { brickYard } from '../kit/ground.js';
import { cabbagePalm, grow, leafMound, osteospermums } from '../kit/planting.js';
import { boulderLine } from '../kit/yardwalls.js';

const OFFICE = [-1003.117, -4908.324, 0.97311, 0.23033], HOUSE = [-1024.24, -4899.96, 0.9737, 0.228];
// the game's own ground in the office's frame
const LAND = landTable([-6, -4, -2, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24], [-16, -12, -8, -4, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], [[5.45, 5.45, 5.45, 5.48, 5.49, 5.51, 5.5, 5.5, 5.51, 5.52, 5.48, 5.46, 5.46, 5.53, 5.61, 5.65], [5.47, 5.57, 5.64, 5.66, 5.66, 5.65, 5.65, 5.64, 5.64, 5.62, 5.56, 5.5, 5.47, 5.46, 5.47, 5.5], [5.53, 5.6, 5.68, 5.7, 5.69, 5.69, 5.69, 5.68, 5.66, 5.65, 5.56, 5.52, 5.48, 5.48, 5.49, 5.52], [5.5, 5.55, 5.59, 5.6, 5.61, 5.62, 5.62, 5.61, 5.6, 5.54, 5.51, 5.5, 5.5, 5.5, 5.54, 5.58], [5.5, 5.5, 5.51, 5.54, 5.53, 5.53, 5.54, 5.57, 5.57, 5.54, 5.53, 5.53, 5.51, 5.51, 5.53, 5.51], [5.48, 5.48, 5.49, 5.56, 5.56, 5.54, 5.57, 5.63, 5.65, 5.57, 5.54, 5.53, 5.52, 5.5, 5.49, 5.41], [5.42, 5.45, 5.5, 5.62, 5.62, 5.62, 5.66, 5.67, 5.63, 5.57, 5.54, 5.52, 5.52, 5.5, 5.44, 5.21], [5.4, 5.45, 5.56, 5.71, 5.72, 5.73, 5.72, 5.66, 5.59, 5.55, 5.53, 5.51, 5.48, 5.42, 5.24, 4.93], [5.42, 5.5, 5.68, 5.93, 5.97, 5.81, 5.69, 5.61, 5.56, 5.56, 5.53, 5.47, 5.32, 5.04, 4.83, 4.67], [5.44, 5.56, 5.72, 5.91, 5.92, 5.77, 5.63, 5.58, 5.56, 5.53, 5.34, 5.26, 5.02, 4.64, 4.54, 4.56], [5.5, 5.67, 5.71, 5.74, 5.65, 5.6, 5.6, 5.58, 5.55, 5.31, 4.92, 4.82, 4.66, 4.55, 4.53, 4.54], [5.75, 5.8, 5.77, 5.69, 5.65, 5.63, 5.62, 5.59, 5.43, 4.95, 4.64, 4.56, 4.55, 4.54, 4.5, 4.5], [5.97, 5.91, 5.83, 5.73, 5.67, 5.65, 5.66, 5.61, 5.41, 4.97, 4.6, 4.54, 4.54, 4.51, 4.47, 4.49], [6.03, 5.96, 5.87, 5.78, 5.71, 5.67, 5.65, 5.59, 5.41, 5.13, 4.75, 4.54, 4.53, 4.51, 4.46, 4.46], [6.08, 6.02, 5.95, 5.86, 5.71, 5.59, 5.51, 5.44, 5.28, 5.05, 4.78, 4.55, 4.52, 4.5, 4.43, 4.3], [6, 6.01, 6, 5.94, 5.7, 5.51, 5.34, 5.2, 5.06, 4.9, 4.65, 4.51, 4.45, 4.39, 4.28, 4.16]]);
const concrete = (l) => l.map((h) => of('concrete', h)), up = (u, o) => LAND(u, o) + 0.07;
const SWEEP = { tones: concrete([0x979090, 0x918989, 0x9c9594, 0x8c8584, 0x989190, 0x938a89]), joint: of('concrete', 0x7b7473) }, BROWN = { tones: concrete([0x83746b, 0x7d6e66, 0x897a71, 0x786a62, 0x867870]), joint: of('concrete', 0x675c55) };
const INNER = [[-2.55, 13.43], [-0.51, 13.5], [1.68, 12.92], [3.84, 11.75], [5.81, 10.77], [8.69, 9.55], [10.36, 8.11], [13.1, 5.81], [15.85, 3.51]]; // where the two sorts of brick meet
const LANE = [[-6.28, 21.03], [-5.09, 18.63], [-3.59, 16.46], [-2.62, 14.58], ...INNER, [15.79, 6.09], [19.22, 4.15], [22.88, 1.7], [26.09, 0.94], [28.2, 3.04], [25.02, 4.66], [21.75, 6.27], [15.74, 9.39], [9.63, 12.62], [6.87, 14.68], [4.66, 15.8], [1.41, 17.09], [-2.17, 18.41], [-4.76, 20.0]], KERB = [[-1.76, 8.5], [-1.21, 10.72], [-0.27, 11.88], [0.91, 12.16], [1.86, 11.69], [2.66, 11.1], [4.13, 10.38], [6.75, 9.13], [9.15, 7.97], [11.33, 5.91], [13.55, 3.92], [15.56, 2.14]], PATH = [[-4.58, 13.1], [-3.38, 10.47], [-2.62, 8.46], [-3.5, 2], [-3.6, -15], [-1.45, -15], [-1.45, 0], ...KERB, ...[...INNER].reverse()];

const R = (l) => l.map((h) => of('render', h));
// The low shrubs, each sort's leaves and flowers: [u, o, r, height] of every one of them follow in the gardens below.
const SORTS = {
  gold: { looks: R([0x66703e, 0x565f34, 0x76803f]), flowers: 0.75, flower: R([0xdf9c0a, 0xeaae12, 0xd08c06, 0xf0bb20]), many: 1000, size: 0.05, petal: 0.06, afar: R([0xb58f22]), inside: of('render', 0x80741f) },
  blue: { looks: R([0x4c5444, 0x5a6350, 0x414a3a]), flowers: 0.5, flower: R([0x6c6ea6, 0x7d80b6, 0x595c92]), many: 1300, size: 0.055, petal: 0.046, afar: R([0x55586a]), inside: of('render', 0x454a4a) },
  heath: { looks: R([0x56583e, 0x64634b, 0x494d34, 0x6d6752]), flowers: 0.22, flower: R([0x94858d, 0xa2929a, 0x80727c]), many: 1300, size: 0.055, petal: 0.04, afar: R([0x57553f]), inside: of('render', 0x474936) },
  rust: { looks: R([0x56362a, 0x643f2f, 0x482e24, 0x6d4833, 0x5b452e]), many: 1300, size: 0.055, afar: R([0x50362a]), inside: of('render', 0x452d23) },
  magenta: { looks: R([0x4a5a34, 0x3e4d2c]), flowers: 0.65, flower: R([0x8a2a5c, 0x9c356c, 0x76224e]), many: 1150, size: 0.05, petal: 0.052, afar: R([0x6a3a4e]), inside: of('render', 0x55303f) },
  green: { looks: R([0x587a34, 0x4a6a2c, 0x66883e]), many: 1000, size: 0.065, afar: R([0x50702f]), inside: of('render', 0x3f5524) },
  lime: { looks: R([0x8a8c2c, 0x77802a, 0xa39a34, 0x5f6d25, 0xc2a83a]), many: 1150, size: 0.056, core: 0.9, inside: of('render', 0x676a26), afar: R([0x8b8a30]) },
};
const mounds = (m, f, sort, list, seed = 1) => list.forEach(([u, o, r, h, y = LAND(u, o)], i) => leafMound(m, [...xz(f, u, o), y - 0.08], r, h, { ...SORTS[sort], seed: seed + i }));
const drift = (m, f, list, pink) => list.forEach(([u, o, size, lift = 0], i) => osteospermums(m, f, u, o, LAND(u, o) + lift, size, i + 3, pink, 3));
const KERBSTONE = { looks: R([0xb5a78f, 0xa89a84, 0xc0b39c]), wide: 0.26 };

export function officeGarden(m) {
  const f = new Frame(...OFFICE), fine = m.level > 1; grow(m, 'islandoffice'); if (m.level >= 1) { brickYard(m, f, LANE, up, [], SWEEP); brickYard(m, f, PATH, up, [], BROWN); }
  mounds(m, f, 'gold', [[6.2, 2.0, 1.8, 1.8], [4.4, 2.5, 1.5, 1.45], [8.0, 2.2, 1.4, 1.65], [2.7, 3.0, 1.3, 1.15], [0.9, 2.5, 1.3, 1.15], [11.2, 1.6, 1.1, 1.35]]);
  if (!fine) return;
  mounds(m, f, 'magenta', [[-0.9, 2.5, 0.75, 0.95], [0.1, 3.2, 0.8, 0.85]], 20); mounds(m, f, 'rust', [[2.1, 4.3, 0.9, 0.75], [7.4, 5.9, 1.0, 1.2], [8.5, 5.0, 0.9, 1.15]], 30);
  mounds(m, f, 'blue', [[-0.15, 8.65, 0.88, 0.75], [0.45, 9.75, 0.88, 0.75], [6.45, 7.95, 0.88, 0.9], [7.55, 7.55, 0.94, 0.9], [8.45, 6.85, 0.88, 0.85], [9.95, 5.65, 0.94, 1.0], [10.85, 4.95, 0.88, 1.0], [11.75, 4.15, 0.81, 0.95]], 40);
  mounds(m, f, 'heath', [[-0.35, 7.15, 1.0, 0.9], [0.75, 6.45, 1.0, 0.9], [1.45, 10.85, 0.81, 0.65], [2.45, 10.15, 0.94, 0.8], [3.45, 9.45, 1.0, 0.85], [4.55, 8.95, 1.0, 0.9], [5.55, 8.55, 0.94, 0.9], [9.25, 6.15, 0.88, 1.0], [5.85, 6.85, 1.0, 0.9]], 50);
  mounds(m, f, 'green', [[1.5, 7.7, 0.9, 0.55], [2.5, 6.6, 1.0, 0.65], [3.7, 5.8, 1.0, 0.8], [12.6, 2.9, 0.9, 1.1], [13.4, 2.0, 0.9, 1.15], [13.9, 2.6, 0.6, 0.8]], 60);
  boulderLine(m, f, KERB.map(([u, o]) => [u, o, LAND(u, o) + 0.12]), 5.5, 5.8, { ...KERBSTONE, size: 0.26, seed: 4 });
  drift(m, f, [[1.0, 8.5, 0.8, 0.3], [1.4, 7.7, 1.0, 0.35], [2.0, 6.9, 1.1, 0.4], [2.8, 6.2, 1.2, 0.45], [3.6, 5.5, 1.2, 0.5], [4.5, 4.9, 1.2, 0.5]], 0.02); drift(m, f, [[3.6, 7.0, 1.0, 0.6], [4.5, 6.6, 1.2, 0.62], [5.5, 6.3, 1.2, 0.65], [6.4, 6.0, 1.0, 0.7]], 0.9);
  fingerPost(m, f, 19.4, -2.9, LAND(19.4, -2.9), { high: 2.4, arms: [[2.2, 0.8, [1, 0.2]], [2.2, 0.8, [-1, -0.2]], [1.95, 0.8, [0.4, 1]], [1.95, 0.8, [-0.4, -1]]], look: gloss(0x1d4a35, 'green') });
}

const W = new Frame(0, 0, 1, 0), PALMS = [[-1020.95, -4873.8, 4.4, 6.6, 0.1, [[-1020.87, -4873.72, 7.5, 1.6]]], [-1019.6, -4873.15, 3.7, 6.8, 0.13, [[-1019.93, -4873.5, 8.25, 1.5], [-1019.29, -4872.82, 7.8, 1.6], [-1018.8, -4872.27, 8.2, 1.5], [-1019.64, -4873.21, 6.75, 0.8]]], [-1018.95, -4878.65, 5.3, 8.6, 0.1, [[-1018.3, -4878.12, 10.25, 1.7], [-1018.92, -4878.6, 9.3, 1.3], [-1019.02, -4878.7, 11.5, 0.9]]], [-1018.46, -4880.78, 6.1, 7.6, 0.11, [[-1018.38, -4880.73, 8.7, 1.8], [-1018.06, -4880.49, 9.65, 1.3]]]];
// The bed at the end of the wing and the plants against the front, drawn with the house.
export function houseGarden(m) {
  const f = new Frame(...OFFICE), h = new Frame(...HOUSE); grow(m, 'islandofficehouse'); for (const [x, z, y, fork, thick, heads] of PALMS) cabbagePalm(m, W, x, z, y, fork, heads, thick);
  mounds(m, f, 'gold', [[-5.6, 9.0, 1.2, 1.6], [-4.5, 9.6, 1.1, 1.65], [-5.0, 7.6, 1.2, 1.6], [-3.8, 10.7, 0.75, 1.3]], 11); mounds(m, h, 'lime', [[10.05, -0.5, 0.92, 1.6, 5.9], [10.0, -0.5, 0.95, 1.5, 6.8]], 21); if (m.level < 2) return;
  boulderLine(m, f, [[-7.2, 12.5], [-6.5, 13.0], [-5.6, 13.3], [-4.7, 13.4]].map(([u, o]) => [u, o, LAND(u, o) + 0.18]), 5.62, 5.9, { ...KERBSTONE, size: 0.4, wide: 0.3, seed: 8 }); boulderLine(m, f, [[-4.5, 13.3], [-3.6, 11.6], [-3.2, 10.3], [-2.6, 8.4]].map(([u, o]) => [u, o, LAND(u, o) + 0.08]), 5.58, 5.8, { ...KERBSTONE, size: 0.25, seed: 9 });
  // the bank along the lane towards the sea: palms and a low hedge behind the agapanthus (P1585)
  mounds(m, W, 'green', [[-1023.4, -4867.6, 1.2, 1.9, 4.38], [-1022.2, -4869.4, 1.2, 2.0, 4.06], [-1021.3, -4871.2, 1.1, 1.8, 4.21], [-1019.6, -4880.0, 1.1, 1.0, 6.3], [-1020.4, -4879.0, 0.9, 0.9, 6.1]], 90);
  mounds(m, f, 'green', [[-3.9, 12.6, 0.55, 0.7], [-3.5, 11.7, 0.5, 0.6], [-6.5, 10.9, 0.6, 0.85]], 70); drift(m, f, [[-3.7, 12.5, 0.9, 0.45], [-3.3, 11.9, 0.7, 0.4], [-5.9, 11.6, 0.8, 0.5]], 0.02);
}
