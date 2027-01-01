// The small stone cottage with red tiles below Carn Gwarvel, Old Town, St Mary's (OpenStreetMap 233164343): worn granite, two roof windows, a stove's flue; a round terrace in a bank of agapanthus, and the mown field with its rows of sun panels.
// P1178 looks down on it from the rocks to the south; the camera was solved with the laser survey to 1 pixel. Not seen: its back, its two ends and its door, so none is drawn; the right third of the front stands behind shrubs.
// Judged: how far the shrubs reach, what the heap of white sheets behind it is (left out, with the small boat under it, the car seats and the bags on the terrace).
// u runs along the front from its north-west corner, o out over the terrace; heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { FAWN_RUBBLE, gabledBlock } from '../kit/walls.js';
import { solarPanels } from '../kit/roofs.js';
import { lichen, pantiles } from '../recipes.js';
import { stoveFlue } from '../kit/metal.js';
import { flowerpot, plankBench, boardedPlanter } from '../kit/furniture.js';
import { telegraphPole, waterButt } from '../kit/fittings.js';
import { heapedWall } from '../kit/yardwalls.js';
import { leafMound, tallEchium, turningStraps } from '../kit/planting.js';
import OWN from './own.gen.js';

const C = new Frame(1418.632, -373.293, 0.4705, 0.8824), LAND = new Frame(0, 0, 1, 0), L = 9.3, MID = -2.4, TOP = 15.2, EAVE = [0.27, 12.66], REAR = [-5.07, 12.66], FOOT = 10.2, Y = 10.68;
const CLAY = { clay: [0x7f4f40, 0x70463a, 0x8c5f4e, 0x664035, 0x85574a], growth: [0xa8652a, 0xb0742e, 0x9a5c2c, 0x8d6a3a], wide: 0.3, gauge: 0.33 }, WHITE = gloss(0xeceeed), LEADGREY = gloss(0x5c6064, 'grey', 140), GRAVEL = of('concrete', 0xb5ada0), BLACK = gloss(0x1d1f20, 'black'), marks = (name) => OWN.gardens[`hillfoot ${name}`].map(([, x, z, y]) => [x, z, y]);

function house(m) {
  const light = { u0: 1.78, u1: 3.5, y0: 11.22, y1: 12.42, style: { split: [0.5], grid: [2, 2] }, make: 'casement', paint: WHITE, look: WHITE, frame: 0.06, deep: 0.09, sill: false, ajar: false, ledge: of('render', 0xcfccc4) }, stone = (holes = []) => ({ worn: FAWN_RUBBLE, holes });
  gabledBlock(m, C, { u0: 0, u1: L, ridge: [MID, TOP], front: { o: 0, eave: EAVE }, back: { o: -4.8, eave: REAR }, foot: FOOT, over: [0.1, 0.1], cover: of('pantile', 0x8f4c35), lay: (q, g, t) => pantiles(q, g, { ...t, ...CLAY, grown: lichen({ ridge: 0.5, all: 0.1, seed: 6 }) }), crest: of('concrete', 0x96593c), spout: BLACK, seed: 5, walls: { front: stone([light]), back: stone(), left: stone(), right: stone() } });
  for (const [a, b] of [[2.42, 3.37], [4.75, 5.7]]) m.skylight(C, { u0: a, u1: b, mid: MID, ridge: TOP + 0.03, o: EAVE[0], y: EAVE[1] + 0.03, from: 0.1, to: 0.5, sash: LEADGREY });
  stoveFlue(m, C, 6.15, -1.75, 14.4, 15.75, gloss(0x4c4038, 'black', 160), 0.085); if (m.level > 1) { const [x, , z] = C.at(6.15, -1.75, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 8, rings: [[0.19, 15.77], [0.17, 15.82], [0.02, 15.95]], ...gloss(0x3b3836, 'black', 150) }); }
  if (m.level > 1) for (const [a, b, y0, y1] of [[1.5, 3.75, 12.44, 12.52]]) m.box(C, a, b, -0.02, 0.03, y0, y1, of('boards', 0x8f8a80), { under: true });
}

const ROUND = [[-0.15, -0.1], [-0.35, 0.9], [0.3, 2.3], [1.6, 3.15], [3.5, 3.65], [5.6, 3.35], [7.1, 2.2], [7.4, -0.1]];
// The terrace: a round of pale gravel, a bench of thick planks along the wall, a planter, pots, a hose left lying.
function terrace(m) {
  if (m.level < 1) return; m.flat(C, ROUND.map(([u, o]) => [u, o, Y]), [0, 0, 1], GRAVEL); ROUND.forEach((p, i) => { const q = ROUND[(i + 1) % ROUND.length]; m.flat(C, [[...p, Y - 0.35], [...q, Y - 0.35], [...q, Y], [...p, Y]], [q[1] - p[1], p[0] - q[0], 0].map((v) => -v), GRAVEL); }); if (m.level < 2) return;
  plankBench(m, C, 2.3, 5.3, 0.12, 0.55, Y, 0xb5aea2, 0.45); boardedPlanter(m, C, 1.9, 1.75, Y, { l: 1.35, w: 0.95, h: 0.42, turn: 0.1, boards: 3, tones: [0x8d877b, 0x7f796e, 0x989285], seed: 3 }); flowerpot(m, C, 2.15, 1.6, Y + 0.32, 0.55);
  for (const [u, o, k] of [[0.6, 0.5, 0.75], [1.0, 0.75, 0.85], [0.85, 0.35, 0.7], [1.35, 0.5, 0.6], [3.95, 2.35, 0.6]]) flowerpot(m, C, u, o, Y, k); for (const [u, o] of [[3.1, 2.55], [3.3, 2.35], [3.65, 2.3], [3.75, 2.5]]) { const [x, , z] = C.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.08, Y], [0.11, Y + 0.2], [0.09, Y + 0.2], [0.01, Y + 0.17]], ...BLACK }); }
  const n = m.level > 2 ? 26 : 10, HOSE = gloss(0x4f9a78, 'green'); for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) { const p = (j) => { const a = (j / n) * 6.2832; return C.at(5.0 + k * 0.05 + Math.cos(a) * (0.5 + 0.05 * k), 2.45 + Math.sin(a) * (0.33 + 0.05 * k), Y + 0.02 + 0.015 * k); }; m.mesh.bar(p(i), p(i + 1), 0.012, HOSE, 4); }
  const S = [[2.2, 0.62, 0.17], [2.38, 0.6, 0.13]]; for (const [u, o, r] of S) { const [x, , z] = C.at(u, o, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[r * 0.8, Y], [r, Y + r * 0.8], [r * 0.5, Y + r * 1.5], [0.01, Y + r * 1.6]], ...of('concrete', 0x8b5a48) }); }
}

const GREENS = hexes([0x4d6a33, 0x5d7c3b, 0x3f5a2b, 0x6b8a45]).map((color) => ({ ...of('render', 0), color })), SILVERY = hexes([0x5f8638, 0x7da048, 0x4a6e2e, 0x96b55c, 0x3d5c27]).map((color) => ({ ...of('render', 0), color })), BRAMBLE = hexes([0x5b6634, 0x6f6c3a, 0x4c5d2e, 0x77683c, 0x445527, 0x5f7238]).map((color) => ({ ...of('render', 0), color }));
function planting(m) {
  for (const [i, [x, z, y]] of marks('bank').entries()) turningStraps(m, [x, z, y], 0.62, 0.72, { leaves: 105, turned: 0, greens: [0x3f7030, 0x4e843a, 0x335e28], seed: i + 1 });
  const E = (i, o) => { const [x, z, y] = marks('echiums')[i]; tallEchium(m, LAND, x, z, y, { tones: [0x7d8d62, 0x6b7c52, 0x91a074, 0x5d6e48], ...o }); }; E(0, { bare: 11.0, top: 13.4, spire: 14.7, long: 0.55, leaves: 260, seed: 3, bend: -0.25 }); E(1, { bare: 12.8, top: 14.6, spire: 15.9, long: 0.5, leaves: 220, seed: 8, bend: 0.1 });
  marks('shrubs').forEach(([x, z, y], i) => { const [r, h, kind] = SHRUBS[i]; leafMound(m, [x, z, y - 0.1], r, h, { looks: [GREENS, SILVERY, BRAMBLE, GREENS][kind], many: [650, 800, 900, 1000][kind], crown: 1, loose: 2, size: kind === 1 ? 0.085 : 0.065, inside: of('render', 0x2c3b1f), flowers: kind === 3 ? 0.22 : 0, flower: of('render', 0xc9a9ae), seed: i + 3 }); });
}
const SHRUBS = [[1.6, 4.4, 0], [1.3, 2.4, 0], [1.1, 1.7, 3], [2.0, 4.2, 0], [1.7, 2.7, 1], [1.5, 2.1, 1], [1.9, 1.7, 2], [2.0, 1.5, 2], [1.6, 1.4, 2], [1.4, 1.3, 2]];

// The field: three rows of sun panels on low frames, a green butt, a pump under a green sheet, the old white van body, the tumbled wall with the heap of stones at its far end, and the poles.
function field(m) {
  const back = of('concrete', 0x8b8e90), rows = ['front', 'middle', 'rear'].map((n) => marks(`panels ${n}`)); rows.forEach(([a, b], k) => { const n = [4, 7, 5][k], l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]), w = l / n; for (let i = 0; i < n; i++) { const y = a[2] + ((b[2] - a[2]) * (i + 0.5)) / n, u = i * w; solarPanels(m, g, { u0: u + 0.05, u1: u + w - 0.05, top: [-0.78, y + 0.72], foot: [0, y + 0.13], across: 1, lift: 0.05 }); const at = (p, t) => [p, -0.78 * (1 - t) + 0.045, y + 0.72 - 0.59 * t + 0.06]; if (m.level > 1) for (const [p, q, t, v] of [[u + 0.05, u + 0.1, 0, 1], [u + w - 0.1, u + w - 0.05, 0, 1], [u + 0.05, u + w - 0.05, 0, 0.05], [u + 0.05, u + w - 0.05, 0.95, 1]]) m.flat(g, [at(p, t), at(q, t), at(q, v), at(p, v)], [0, 0.6, 0.8], WHITE); m.flat(g, [[u + 0.05, -0.78, y + 0.71], [u + w - 0.05, -0.78, y + 0.71], [u + w - 0.05, 0, y + 0.12], [u + 0.05, 0, y + 0.12]], [0, -0.5, -1], back); if (m.level > 1) for (const p of [u + 0.15, u + w - 0.15]) { m.mesh.bar(g.at(p, -0.74, y - 0.1), g.at(p, -0.74, y + 0.68), 0.02, LEADGREY, 4); m.mesh.bar(g.at(p, -0.02, y - 0.1), g.at(p, -0.02, y + 0.14), 0.02, LEADGREY, 4); } } });
  const [[bx, bz, by], [px, pz, py]] = marks('butt'); waterButt(m, LAND, bx, bz, by, { high: 1.05, r: 0.3, look: gloss(0x5c8a5f, 'green') }); m.mesh.lathe({ x: px, z: pz, sides: m.level > 2 ? 12 : 6, rings: [[0.28, py - 0.1], [0.3, py + 0.4], [0.2, py + 0.75], [0.36, py + 0.95], [0.3, py + 1.15], [0.01, py + 1.22]], ...of('render', 0x1f6b4c) });
  const [[vx, vz, vy]] = marks('van'), V = new Frame(vx, vz, 0.8, 0.6), CREAM = of('render', 0xddd7bd); m.box(V, -2.1, 2.1, -1.05, 1.05, vy + 0.2, vy + 2.65, CREAM, { back: true, under: true }); m.box(V, -2.14, 2.14, -1.09, 1.09, vy + 2.6, vy + 2.7, gloss(0xe6e7e4), { back: true, under: true }); m.box(V, -2.0, 2.0, -0.9, 0.9, vy - 0.1, vy + 0.2, BLACK, { back: true }); if (m.level > 1) { const e = V.across(2.1, 0, -1), s = Math.sign((e.at(1, 0, 0)[0] - e.at(0, 0, 0)[0]) * V.n[0] + (e.at(1, 0, 0)[2] - e.at(0, 0, 0)[2]) * V.n[1]); m.box(e, Math.min(-0.5 * s, 0.35 * s), Math.max(-0.5 * s, 0.35 * s), 0, 0.03, vy + 0.25, vy + 2.2, of('boards', 0x7d3f28)); for (const u of [-1.05, 0, 1.05]) m.box(V, u - 0.02, u + 0.02, 1.05, 1.065, vy + 0.25, vy + 2.6, of('render', 0xc5bfa4)); }
  const STONES = hexes([0xb5aca0, 0xa1988c, 0xc4bcb1, 0x8f877b, 0xaea08c]), shape = { square: 0.3, rough: 0.14, cut: 5, sides: [9, 6], lichen: { color: of('concrete', 0xb7b8a4).color, much: 0.2 } }, W = marks('wall').map(([x, z, y], i) => [x, z, y - 0.05, y + [1.15, 1.0, 1.2, 1.05, 1.25, 1.1, 0.95, 1.2, 1.05][i % 9]]); for (const s of [1, -1]) heapedWall(m, LAND, W, { tones: STONES, side: s, wide: 0.9, size: 0.44, seed: 11 + s, shape }); const [p, q] = marks('heap'); heapedWall(m, LAND, [[p[0], p[1], p[2], p[2] + 1.0], [q[0], q[1], q[2], q[2] + 1.2]], { tones: STONES, side: -1, wide: 1.6, size: 0.55, seed: 17, shape }); heapedWall(m, LAND, [[q[0], q[1], q[2], q[2] + 0.9], [p[0], p[1], p[2], p[2] + 0.8]], { tones: STONES, side: -1, wide: 2.0, size: 0.55, seed: 19, shape });
  marks('poles').forEach(([x, z, y], i) => telegraphPole(m, [x, z], y - 0.3, [14.8, 14.7, 15.3][i], { look: of('boards', 0x9b9284), turn: 0.5, r: 0.12 }));
}

export const HILLFOOT = { 233164343: built(house, terrace, planting, field) };
