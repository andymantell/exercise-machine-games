// What stands round Valhalla: the railed bed before its gable, the boulder wall with its border, the row of cabbage palms by the drive, the gravel yard with its gun and benches (P100, P89). In Valhalla's own frame, metres over mean sea.
import { plant } from '../garden.js';
import { boulder, chance } from '../kit.js';
import { Frame } from '../parts.js';
import { cannon } from '../cannon.js';
import { bowBench, plankSeat } from '../kit/furniture.js';
import { hexes, of } from '../kit/basics.js';
import { boughTree, forkedPalm } from '../kit/planting.js';
import { beddedWall, heapedWall, logPile, postAndRail, roundRails } from '../kit/yardwalls.js';
import { TAWNY_RUBBLE } from '../kit/walls.js';
import OWN from './own.gen.js';

const V = [-695.69, -4148.41, 1, -0.0081], GRANITE = hexes([0xa39888, 0x94897a, 0xb0a594, 0x867b6d, 0xa79a87]), FIELD = hexes([0xa99b82, 0xb0a287, 0x9a8c76, 0xb5a88f, 0xa39370, 0xb0a594]), PALE = hexes([0xc9c2b4, 0xbdb5a6, 0xd2ccbf]);
const WALL = [[22.9, -7.35, 5.75], [27.6, -7.4, 5.7], [32.8, -7.5, 5.65], [38.6, -7.9, 5.6], [44, -8.4, 5.6], [50, -8.7, 5.55], [56, -9.0, 5.5], [62, -9.3, 5.5]];

export function valhallaYard(m) {
  const f = new Frame(...V), fine = m.level > 1, near = m.level > 2;
  // the boulder wall that runs on east from the wing, between the lawn and the drive
  for (let i = 1; i < WALL.length; i++) { const [a, p, y] = WALL[i - 1], [b, q, z] = WALL[i]; if (!fine) { m.wall(new Frame(...(([x, , w]) => [x, w])(f.at(a, p + 0.32, 0)), b - a, q - p + (b - a) * V[3]), { u0: 0, u1: Math.hypot(b - a, q - p), y0: 3.6, top: [[0, y], [Math.hypot(b - a, q - p), z]], look: of('rubble', 0x9d8e7b) }); const B = f.at(b, q - 0.32, 0), A = f.at(a, p - 0.32, 0); m.wall(new Frame(B[0], B[2], A[0] - B[0], A[2] - B[2]), { u0: 0, u1: Math.hypot(b - a, q - p), y0: 3.6, top: [[0, z], [Math.hypot(b - a, q - p), y]], look: of('rubble', 0x9d8e7b) }); m.flat(f, [[a, p - 0.32, y], [b, q - 0.32, z], [b, q + 0.32, z], [a, p + 0.32, y]], [0, 0, 1], of('rubble', 0xa99b87)); } }
  if (fine) { const core = of('concrete', 0x5a5042); for (let i = 1; i < WALL.length; i++) { const [a, p, y] = WALL[i - 1], [b, q, z] = WALL[i]; for (const s of [-1, 1]) m.flat(f, [[a, p + s * 0.2, 3.6], [b, q + s * 0.2, 3.6], [b, q + s * 0.2, z - 0.15], [a, p + s * 0.2, y - 0.15]], [0, s, 0], core); m.flat(f, [[a, p - 0.2, y - 0.15], [b, q - 0.2, z - 0.15], [b, q + 0.2, z - 0.15], [a, p + 0.2, y - 0.15]], [0, 0, 1], core); } for (const side of near ? [1, -1] : [1]) heapedWall(m, f, WALL.map(([u, o, y]) => [u, o, 3.9, y]), { tones: FIELD, side, wide: 0.62, size: near ? 0.52 : 0.6, seed: 5 + side, shape: { square: 0.5, rough: 0.06, cut: 3, sides: [8, 5] } }); }
  // the low old wall west of the house, and the logs against it
  if (fine) beddedWall(m, f, [[-3.2, -2.1, 5.75], [-1, -1.95, 5.85], [1.42, -1.8, 6.0]], { foot: 3.9, face: { worn: { ...TAWNY_RUBBLE, size: [0.32, 0.22] } }, seed: 3 }); else m.box(f, -3.2, 1.42, -2.1, -1.7, 3.9, 5.85, of('rubble', 0xa8947a), { back: true }); logPile(m, f, { u0: 0.7, u1: 2.55, o: -0.42, y: 4.22, high: 0.85, seed: 3 });
  // the bed: a kerb of stones on a curve, white rails over it, a bench against the gable
  const arc = [[2.75, 0.35], [3.6, 1.9], [4.9, 3.05], [6.4, 3.9], [8.1, 4.2], [9.9, 4.05], [11.6, 3.35], [12.95, 2.1], [13.7, 0.45], [13.95, -1.3]]; roundRails(m, f, arc.map(([u, o]) => [u, o, 4.2]), { high: 1.0 });
  if (fine) arc.slice(1).forEach(([u, o], i) => { const [a, b] = arc[i], n = near ? 5 : 2; for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, s = i * 7 + k, L = Math.hypot(u - a, o - b) / n; boulder(m, f, a + (u - a) * t, b + (o - b) * t, 4.24, [L * 1.05, 0.26 + 0.1 * chance(s), 0.3], Math.atan2(o - b, u - a), s * 1.9, { tones: GRANITE, square: 0.6, sides: [9, 5], cut: 2 }); } });
  if (fine) bowBench(m, f, 6.35, 7.9, -1.1, 4.3, undefined, 0);
  // the gravel yard: an iron gun on a low bed, two plank seats, the stones round the little planted bed in front of the lion, one great boulder
  if (fine) { cannon(m, f, 20.9, -18.4, 3.98, { turn: 2.3 }); plankSeat(m, f, 22.9, -15.0, 4.0, { turn: 1.2, long: 1.7, tones: [0xa39178, 0x97866f] }); plankSeat(m, f, 23.2, -17.6, 4.0, { turn: 1.3, long: 1.7, tones: [0xa39178, 0x97866f] });
    for (const [u, o, l, w, h, s] of [[21.7, -22.0, 1.3, 1.0, 1.0, 3]]) boulder(m, f, u, o, 3.9 + h / 2, [l, w, h], 0.4, s, { tones: GRANITE, square: 0.5, cut: 3 });
    for (let i = 0; i < 15; i++) { const a = (i / 15) * 6.28318; boulder(m, f, 15.0 + 1.15 * Math.cos(a), -13.1 + 1.75 * Math.sin(a), 4.08, [0.55 + 0.2 * chance(i), 0.34, 0.3], a + 1.57, i * 2.3, { tones: GRANITE, square: 0.45, sides: [10, 6], cut: 2 }); }
    for (const [u, o, s] of [[28.0, 18.2, 0.45], [29.1, 15.4, 0.7], [31.7, 7.9, 0.6], [32.1, 4.0, 0.6], [32.6, -3.3, 0.55], [37.5, -3.0, 0.8], [30.4, 12.6, 0.6]]) boulder(m, f, u, o, 3.98 + s * 0.22, [s * 1.3, s * 0.9, s * 0.75], u * 2.2, u + o, { tones: PALE, square: 0.35, sides: [14, 8] });
    for (let i = 0; i < 34; i++) { const u = 26.5 + i * 0.74, o = -21.9 + 0.35 * Math.sin(i * 0.9) + (i < 8 ? 0.3 : 0.75); boulder(m, f, u, o, 3.9, [0.7 + 0.3 * chance(i), 0.45, 0.42], chance(i * 3) - 0.5, i * 1.7 + 9, { tones: i % 3 ? PALE : GRANITE, square: 0.4, sides: [9, 5], cut: 2 }); } }
  // the cabbage palms along the drive, from the south: one of three stems, two single ones either side of a sapling, and one by the corner
  const palm = (u, o, fork, heads, r = 0.085) => (!near ? m.mesh.bar(f.at(u, o, 3.9), f.at(u, o, fork + 0.2), fine ? r : 0.12, { ...of('concrete', 0x7a6b59), whole: true }, fine ? 5 : 3) ?? (fine ? plant(m.mesh, heads.map(([a, b, y, s], i) => { const [x, , z] = f.at(u + a, o + b, 0); return ['crown', x, z, y, s * 1.2, i * 1.7]; }), 1, true) : heads.forEach(([a, b, y, s]) => m.mesh.lathe({ ...(([x, , z]) => ({ x, z }))(f.at(u + a, o + b, 0)), sides: 5, rings: [[0.05, y - s * 0.35], [s * 0.42, y], [0.05, y + s * 0.4]], ...of('render', 0x56652f) }))) : forkedPalm(m, f, { at: [u, o], foot: 3.95, fork: [u + 0.05, o, fork], r, kind: 'crown', afar: 0x6f7c3f, heads: heads.map(([a, b, y, s]) => [u + a, o + b, y, s]) }));
  palm(28.6, 16.7, 4.5, [[-0.75, 0.1, 6.0, 1.5], [0.1, -0.2, 6.6, 1.6], [0.85, 0.15, 6.1, 1.5]], 0.08); palm(30.0, 13.7, 5.6, [[0, 0, 6.15, 1.7]]); palm(31.8, 9.7, 5.9, [[0, 0, 6.3, 0.9]], 0.04); palm(32.1, 5.8, 5.7, [[-0.25, 0.05, 6.5, 1.8], [0.35, -0.05, 6.4, 1.7]], 0.1); palm(32.9, -0.8, 5.0, [[0, 0, 5.6, 1.6]], 0.07);
  // the field's fence of new timber, and two seats on the verge
  const OAK = [0xc79a63, 0xbd8f58, 0xd0a56e, 0xb4864f]; for (const line of [[[22.2, 57.2, 3.9], [25.5, 52.5, 3.75], [28.6, 45.5, 3.55], [32.0, 36.0, 3.3], [35.8, 29.0, 3.15], [38.4, 22, 3.1], [40.3, 15.8, 3.33], [41.7, 12.6, 3.44], [42.4, 10.1, 3.53]], [[47.9, 9.2, 3.31], [52, 9.3, 3.16], [56, 9.3, 3.05], [60, 9.3, 2.96], [64.7, 9.3, 2.99]]]) if (m.level > 0.9) postAndRail(m, f, line, { high: 1.05, rails: 2, gap: 2.35, tones: OAK, post: 0.075 });
  if (fine) for (const u of [56.6, 65.8]) plankSeat(m, f, u, 1.9, 3.69, { turn: 0, long: 1.9, tones: [0xa39178, 0x97866f, 0xad9b82] }); if (fine) { m.mesh.bar(f.at(46.9, 6.8, 3.4), f.at(46.9, 6.8, 5.15), 0.05, of('boards', 0x5d5146), 6); m.box(f, 46.55, 47.25, 6.84, 6.88, 4.85, 5.15, of('boards', 0x4d463f), { back: true, under: true }); }
  // the white corner marks of the landing square in the field
  if (m.level > 0.9) for (const [x, z, y, a, b] of [[-643.7, -4118.0, 2.68, 1, 1], [-619.0, -4118.8, 2.46, -1, 1], [-644.2, -4094.0, 2.74, 1, -1], [-619.5, -4094.8, 2.5, -1, -1]]) { const P = new Frame(x, z, 1, 0), C = { ...of('render', 0xe4e4de), whole: true }, t = (p, q) => [Math.min(p, q), Math.max(p, q)]; m.box(P, ...t(0, a * 1.6), ...t(0, b * 0.28), y - 0.2, y + 0.1, C, { back: true }); m.box(P, ...t(0, a * 0.28), ...t(0, b * 1.6), y - 0.2, y + 0.1, C, { back: true }); }
  // the pale stone with a dark plate where the two drives part; its words can't be read in P100
  const M = new Frame(...(([x, , z]) => [x, z])(f.at(17.9, 28.9, 0)), 0.72, -0.69); if (fine) { boulder(m, M, 0, 0, 4.72, [1.05, 0.5, 1.15], 0, 8.3, { tones: PALE, square: 0.75, rough: 0.05, cut: 2 }); m.box(M, -0.27, 0.27, 0.2, 0.275, 4.72, 5.12, of('concrete', 0x3f4243), { back: true }); } else if (m.level > 0.9) m.box(M, -0.45, 0.45, -0.2, 0.2, 4.1, 5.25, of('rubble', 0xbdb5a6), { back: true });
  // the young trees set out on the grass either side of the drive, each thin and open
  for (const [i, [u, o, y, h]] of [[3.0, 31.9, 4.85, 2.0], [9.2, 34.9, 4.67, 2.2], [14.0, 38.3, 4.46, 2.1], [17.7, 43.8, 4.27, 1.9], [6.6, 23.0, 5.07, 1.5], [17.4, 21.7, 4.84, 2.0], [25.4, 22.3, 3.96, 1.5]].entries()) boughTree(m, f, { at: [u, o], foot: y, fork: y + h * 0.35, r: 0.028, heads: Array.from({ length: 6 }, (_, k) => [u + 0.3 * Math.cos(k * 2.1 + i), o + 0.3 * Math.sin(k * 2.1 + i), y + h * (0.48 + 0.085 * k), 0.24 + 0.08 * chance(i * 5 + k)]) });
  const rows = OWN.gardens.valhalla; if (near) plant(m.mesh, rows, 3); else if (fine) plant(m.mesh, rows.filter((r) => r[4] > 0.85), 1);
}
