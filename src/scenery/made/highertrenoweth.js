// Higher Trenoweth, St Mary's: the granite farmhouse with its low white wing round a yard (OpenStreetMap 307856366), and the white cottages end on to the lane beside it (1311289968, with its other half 307856360).
// Read from P335 (July 2016, over the gate) and P1170 (about 2024, from the lane by the cottages), both cameras solved together with the laser survey. Made as in 2016; the plants on the land: tools/scenery/own/highertrenoweth.json.
// Three frames, u from left to right as one stands before each: M the farmhouse's front, W the wing's, C the cottage's gable to the lane (the row runs back from it along -o). Metres over mean sea.
// Judged, not seen: everything behind. The long range behind the house, the flat one north of the yard, the wing's lean-to and the small block past its end have their shapes from the survey and plain walls without openings, as have the cottages' east side and north end. The far cottage's west wall is only seen small.
// Left out: the two wires that cross the lane to poles out of the picture; the words on the lane gate's two little boards, which can't be read; the tall cabbage palms before the door that had grown by 2024.
import { Frame, lin } from '../parts.js';
import { fitted } from '../hewn.js';
import { block, brickStack, chance } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, turnedAt, xz } from '../kit/basics.js';
import { laidStack, louvredPot, turnedPot } from '../kit/chimneys.js';
import { bentPipe, bracketLantern, crestedPlate, dishAt, slackWire, telegraphPole } from '../kit/fittings.js';
import { forkedPalm, grow, leafMound, palmTree, roseClusters, set, windmillPalm, youngPalm } from '../kit/planting.js';
import { slatePitch } from '../kit/roofs.js';
import { flatBlock, gabledBlock, hungSlates, jambStones, laidWall, leanBlock, lichenPatches, OLD_RUBBLE, PAINTED_RUBBLE } from '../kit/walls.js';
import { archedBoards, boxSash, casement, roundArch } from '../kit/windows.js';
import { beddedWall, boulderCope, panelFence, picketGate, poleArch } from '../kit/yardwalls.js';

const M = [1831.695, -2326.395, 0.9929, 0.1188], W = [1842.081, -2325.356, -0.1316, 0.9913], C = [1821.621, -2323.503, 0.9984, -0.0567], G = 35.9, FOOT = 35.3;
const WHITE = gloss(0xf3f4f2), BLACK = gloss(0x1c1e21, 'black'), LIME = of('render', 0xe9e9e4), SILL = of('ashlar', 0x8a7f6d), LEAD = of('concrete', 0x888d90), CEMENT = of('concrete', 0x8f897c), CLAY = of('render', 0xa9503a), SLATE = of('slate', 0x4c5257);
const BRICK = { bricks: [0x694a40, 0x5d443c, 0x735448, 0x56403a, 0x786052, 0x655248].map((h) => of('concrete', h)), mortar: of('concrete', 0x94897a), pots: 0 };
const TONES = hexes([0x7f7a72, 0x736f69, 0x8c877e, 0x797168, 0x959085, 0x6a6762, 0x877d71, 0x827e78]), WARM = of('concrete', 0x95897a);
const stone = (hewn, more) => { const far = { ...OLD_RUBBLE, tones: hewn.tones, mortar: hewn.mortar, joint: 0.018, high: [0.18, 0.36], long: [0.25, 0.8], look: { ...of('coursed', 0x777777), color: [0, 1, 2].map((i) => hewn.tones[2][i] * 0.7 + hewn.mortar.color[i] * 0.3) } }; return { hewn, stone: far, look: far.look, ...more }; };
const SQUARED = { tones: TONES, mortar: WARM, high: [0.19, 0.4], long: [0.8, 2.1], slips: 0.3, joint: 0.018, fit: true, pale: 0.22, moss: 0.02, cell: 0.1 }, FIELD = { tones: TONES, mortar: WARM, lay: fitted, size: [0.34, 0.22], big: 0.16, small: 0.4, joint: 0.034, pale: 0.2, cell: 0.08, out: 0.014 };
const SLATES = { slate: [0x4a5056, 0x535a60, 0x434a50, 0x5a6064], growth: [0x6e7168, 0x7a7c70, 0x62665f], wide: 0.27, gauge: 0.19, vary: 0.13, grown: lichen({ ridge: 0.15, all: 0.04, seed: 3 }) }, RED = of('pantile', 0x9c4a38), PLAIN = { look: LIME }, PAINTED = { look: PAINTED_RUBBLE.look, stone: PAINTED_RUBBLE };
const sash = (a, b, c, d, more) => boxSash(a, b, c, d, 2, { paint: WHITE, frame: 0.09, deep: 0.08, ...more });

const UPPER = [sash(2.1, 3.0, 39.17, 40.66), sash(4.68, 5.5, 39.17, 40.66), sash(7.5, 8.38, 39.17, 40.66)], LOWER = [sash(2.15, 3.02, 36.5, 38.2), sash(7.5, 8.4, 36.5, 38.2)], DOOR = { u0: 4.62, u1: 5.5, y0: 36.05, y1: 38.1, style: 'door', leaf: 'panel', paint: WHITE, frame: WHITE, deep: 0.16, sill: false };
function house(m) {
  const f = new Frame(...M), fine = m.level > 1, holes = [...UPPER, ...LOWER, DOOR], bare = [...holes, { u0: 1.1, u1: 2.05, y0: 37.55, y1: 38.15 }], L = 15.46, rough = stone(FIELD);
  gabledBlock(m, f, { u0: -0.3, u1: L, ridge: [-2.12, 42.58], front: { o: 0, eave: [0.13, 41.2] }, back: { o: -4.65, eave: [-4.77, 40.95] }, foot: FOOT, cover: SLATE, slates: SLATES, crest: of('slate', 0x565a5c), over: [0.02, 0.04], barge: { look: CEMENT, high: 0.08 }, fascia: BLACK, spout: BLACK, seed: 5, walls: {
    front: stone(SQUARED, { holes, block: of('ashlar', 0x94876f), blocks: jambStones(holes, { long: [0.55, 0.34], high: 0.4, over: 0.34, keep: [-0.3, 10.2] }) }), back: rough, left: rough, right: rough } });
  hungSlates(m, f, { u0: 10.24, u1: L, y0: 39.2, y1: 41.06, holes: [], seed: 7, tones: [0x4f565a, 0x596064, 0x474d52, 0x636a6b].map((h) => [lin(h), 0.25]), hung: of('slate', 0x50575b), size: [0.24, 0.14] });
  lichenPatches(m, f, { u0: -0.25, u1: 4.5, o: -0.004, y0: 36.4, y1: 41, n: 620, size: [0.012, 0.12], rag: 0.5, tones: [0xd6d5cd, 0xc9c8bf, 0xe0dfd8, 0xb9b8ae].map((h) => of('concrete', h)), seed: 4, holes: bare }); lichenPatches(m, f, { u0: 4.5, u1: 10.2, o: -0.004, y0: 36.6, y1: 41, n: 300, size: [0.01, 0.1], rag: 0.5, tones: [0xd6d5cd, 0xc9c8bf, 0xb9b8ae].map((h) => of('concrete', h)), seed: 9, holes });
  if (fine) for (const h of [...UPPER, ...LOWER]) m.box(f, h.u0 - 0.08, h.u1 + 0.08, -0.08, 0.09, h.y0 - 0.1, h.y0, SILL, { under: true });
  // brick stacks at the west end and on the ridge, a stone one where the wing's ridge meets the house
  const pot = (u, o, y, k) => m.level >= 1 && turnedPot(m, f, u, o, [[0.135, y], [0.12, y + 0.3 * k], [0.14, y + 0.31 * k], [0.14, y + 0.38 * k], [0.1, y + 0.38 * k], [0.09, y + 0.2 * k]], CLAY);
  brickStack(m, f, { u: -0.05, o: -2.35, y0: 41.9, y1: 43.14, w: 0.58, l: 0.66, ...BRICK, seed: 11 }); pot(-0.05, -2.52, 43.15, 1.2); pot(-0.05, -2.18, 43.15, 1.2);
  brickStack(m, f, { u: 10.35, o: -2.11, y0: 42.1, y1: 43.06, w: 0.74, l: 0.82, ...BRICK, seed: 13 }); pot(10.35, -2.33, 43.07, 1.1); pot(10.35, -1.89, 43.07, 1.1);
  const granite = stone({ ...SQUARED, tones: hexes([0x857d70, 0x776f63, 0x91897b]), high: [0.22, 0.34], long: [0.7, 1.4], slips: 0 }), S = { u0: 12.75, u1: 13.65, o0: -0.76, o1: -0.18 }; laidStack(m, f, { ...S, y0: 40.6, y1: 42.1 }, granite, { look: of('ashlar', 0x7a7468), high: 0.1, over: 0.07 }, [], CLAY, 15); laidStack(m, f, { u0: S.u0 + 0.05, u1: S.u1 - 0.05, o0: S.o0 + 0.03, o1: S.o1 - 0.03, y0: 42.15, y1: 42.34 }, granite, { look: CEMENT, high: 0.14, hip: 0.1, over: 0.01 }, [], CLAY, 17); pot(13.2, -0.47, 42.42, 2.3);
  if (!fine) return;
  for (const [a, b, p, q, y] of [[-0.38, 0.28, -2.72, -1.98, 42.35], [9.94, 10.76, -2.56, -1.66, 42.35]]) m.box(f, a, b, p, q, y - 0.35, y + 0.13, LEAD, { back: true });
  m.mesh.bar(f.at(5.4, -1.75, 42.2), f.at(5.4, -1.75, 42.62), 0.05, WHITE, 10); m.mesh.bar(f.at(5.4, -1.75, 42.61), f.at(5.4, -1.75, 42.69), 0.08, WHITE, 10);
  bentPipe(m, f, [[0.8, 0.14, 41.1], [0.8, 0.1, 40.95], [0.8, 0.09, 36.0]], BLACK, 0.042); if (m.level > 2) for (const y of [40.3, 38.95, 37.4]) m.box(f, 0.71, 0.89, 0, 0.14, y, y + 0.06, BLACK, { under: true });
  bracketLantern(m, f, 5.2, 0.16, 38.52, 0.42); crestedPlate(m, f, 1.6, 37.64, [['trenoweth higher', 0.15, 0.3, 0.056], ['trenoweth trenoweth', 0.045, 0.52, 0.056]], { wide: 0.82, high: 0.32, o: 0.035 });
  m.box(f, 4.5, 5.6, -0.16, 0.34, 35.8, 36.05, SILL, { under: true, back: true });
}

const low = (a, b, c, d, more) => casement(a, b, c, d, { split: [0.5] }, { paint: WHITE, frame: 0.06, deep: 0.12, ...more }), WING = [sash(1.88, 2.5, 38.3, 39.08, { frame: 0.07, style: { grid: [2, 4] } }), sash(5.0, 5.78, 38.3, 39.08, { frame: 0.075, style: { grid: [2, 2] } }), sash(7.38, 8.05, 38.3, 39.08, { frame: 0.075, style: { grid: [2, 2] } }), low(1.9, 2.7, 36.65, 37.42), low(4.05, 4.65, 36.65, 37.42), low(6.68, 7.4, 36.55, 37.42), low(8.55, 9.35, 36.65, 37.42)];
function wing(m) {
  const f = new Frame(...W), fine = m.level > 1;
  gabledBlock(m, f, { u0: 0.12, u1: 10.585, ridge: [-2.855, 41.3], front: { o: 0, eave: [0.14, 39.27] }, back: { o: -5.35, eave: [-5.4, 39.58] }, foot: FOOT, cover: SLATE, slates: SLATES, crest: RED, over: [0, 0.06], barge: { look: of('slate', 0x3c4145), high: 0.08 }, fascia: BLACK, spout: BLACK, seed: 21, walls: { front: { ...PLAIN, holes: WING }, back: PLAIN, left: PLAIN, right: PLAIN } });
  leanBlock(m, f, { u0: -1.3, u1: 10.585, o0: -5.35, o1: -8.05, top: [-5.3, 39.6], foot: [-8.2, 38.35], base: FOOT, slates: SLATES, spout: BLACK, seed: 23, walls: { left: PLAIN, right: PLAIN, long: PLAIN } });
  flatBlock(m, [[10.585, -0.2], [10.585, -4], [12.7, -4], [12.7, -0.2]].map(([u, o]) => xz(f, u, o)).reverse(), { y0: FOOT, top: 38.0, look: LIME, sunk: 0.12 });
  if (fine) { for (const h of WING.slice(0, 3)) m.box(f, h.u0 - 0.06, h.u1 + 0.06, -0.06, 0.07, h.y0 - 0.06, h.y0, SILL, { under: true }); bentPipe(m, f, [[9.75, 0.16, 39.2], [9.75, 0.08, 39.05], [9.75, 0.07, 36]], BLACK, 0.035); m.mesh.bar(f.at(10.55, -0.35, 39.0), f.at(10.95, 0.05, 39.0), 0.025, BLACK, 6); dishAt(m, f.at(11.05, 0.1, 39.03), f.dir ? f.dir(0.3, 1, 0.3) : [-0.75, 0.35, 0.55], gloss(0x35393d, 'grey')); }
}
function behind(m) { // the range behind the house, and the flat-roofed one across the top of the yard
  const f = new Frame(...M), g = f.across(2.36, 0, -1); gabledBlock(m, g, { u0: -14.6, u1: -3.4, ridge: [0, 40.5], front: { o: 2.45, eave: [2.58, 39.15] }, back: { o: -2.5, eave: [-2.63, 39.15] }, foot: FOOT, cover: SLATE, slates: SLATES, crest: of('slate', 0x565a5c), spout: BLACK, seed: 31, walls: { front: PLAIN, back: PLAIN, left: PLAIN } });
  flatBlock(m, [[-0.1, -14.5], [18.4, -14.5], [18.4, -20.4], [-0.1, -20.4]].map(([u, o]) => xz(f, u, o)), { y0: FOOT, top: 39.15, look: LIME, sunk: 0.15 });
}

// The cottages: V looks at their west side, its u being how far out towards the lane (the gable at 0).
const V = (f) => f.across(2.81, 0, -1), RIDGE = 41.3, half = (a, b, c, d) => sash(a, b, c, d, { frame: 0.07 });
const NEAR = [half(-8.25, -7.5, 38.1, 39.0), half(-8.3, -7.5, 36.5, 37.6), half(-13.6, -12.9, 38.1, 39.0)], FARTHER = [half(-16.3, -15.6, 38.1, 39.0), half(-22.2, -21.5, 38.1, 39.0), half(-22.3, -21.5, 36.5, 37.6), { u0: -18.6, u1: -17.8, y0: 36.0, y1: 38.0, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.16, sill: false }];
const row = (m, u0, u1, y, walls, seed) => gabledBlock(m, V(new Frame(...C)), { u0, u1, ridge: [0, y], front: { o: 2.81, eave: [2.98, y - 1.87] }, back: { o: -2.61, eave: [-2.78, y - 1.79] }, foot: FOOT, cover: SLATE, slates: SLATES, crest: CEMENT, over: [0.02, 0.12], barge: { look: BLACK, high: 0.16 }, spout: BLACK, seed, walls });
function cottage(m) {
  const f = new Frame(...C), v = V(f), fine = m.level > 1, door = { u0: -6.55, u1: -5.6, y0: 36.05, y1: 37.95, style: 'door', leaf: 'boards', straps: false, paint: gloss(0x3a2f2a, 'brown'), frame: WHITE, deep: 0.3, sill: false };
  row(m, -15.1, 0, RIDGE, { back: PAINTED, right: PAINTED }, 41); const top = (a, b) => [[a, 39.5], [b, 39.5]];
  laidWall(m, v, { u0: -15.1, u1: -6.9, o: 2.81, y0: FOOT, top: top(-15.1, -6.9) }, { ...PAINTED, holes: NEAR }, 1, 43); laidWall(m, v, { u0: -6.9, u1: -0.9, o: 2.81, y0: FOOT, top: top(-6.9, -0.9) }, stone({ ...FIELD, tones: hexes([0xa08c6c, 0x93805f, 0xad9a7a, 0x8a7757, 0xa5967d]), mortar: of('concrete', 0xb3a280) }, { holes: [door] }), 1, 45); laidWall(m, v, { u0: -0.9, u1: 0, o: 2.81, y0: FOOT, top: top(-0.9, 0) }, PAINTED, 1, 47);
  const cap = (u0, u1, o0, o1, y, seed) => { const w = { hewn: { ...SQUARED, tones: hexes([0x6d675d, 0x7a7367, 0x615b52]), high: [0.2, 0.32], slips: 0 }, look: of('coursed', 0x6d675d), stone: { ...OLD_RUBBLE, look: of('coursed', 0x6d675d) } }; laidStack(m, f, { u0, u1, o0, o1, y0: 40.7, y1: y }, w, { look: of('ashlar', 0x66625a), high: 0.09, over: 0.07 }, [], CLAY, seed); laidStack(m, f, { u0: u0 + 0.04, u1: u1 - 0.04, o0: o0 + 0.04, o1: o1 - 0.04, y0: y + 0.05, y1: y + 0.22 }, w, { look: CEMENT, high: 0.18, hip: 0.14, over: 0.02 }, [], CLAY, seed + 2); };
  cap(2.35, 3.27, -0.82, -0.02, 41.98, 51); louvredPot(m, f, 2.81, -0.42, 42.33, { high: 0.8 }); cap(2.4, 3.22, -15.5, -14.7, 42.1, 55); turnedPot(m, f, 2.81, -15.1, [[0.14, 42.45], [0.12, 42.85], [0.15, 42.87], [0.15, 42.95], [0.1, 42.95]], of('render', 0xc3ab86));
  // the slated canopy over the door, on a white post and a strut
  slatePitch(m, v, { u0: -7.1, u1: -5.0, top: [2.8, 38.34], foot: [3.95, 37.68], kind: SLATES, grown: () => 0.06, seed: 61, wide: 0.27, gauge: 0.19, fascia: BLACK, spout: BLACK });
  if (!fine) return;
  m.box(v, -6.98, -6.88, 3.72, 3.82, 35.8, 37.78, WHITE, { back: true }); m.mesh.bar(v.at(-5.1, 2.83, 37.3), v.at(-5.1, 3.8, 37.72), 0.025, BLACK, 6);
  bentPipe(m, v, [[-7.75, 2.9, 36.2], [-7.75, 2.9, 39.05], [-7.75, 3.16, 39.2], [-7.75, 3.16, 40.75]], WHITE, 0.055); for (const h of NEAR) m.box(v, h.u0 - 0.06, h.u1 + 0.06, 2.75, 2.9, h.y0 - 0.06, h.y0, SILL, { under: true });
  set(m, v, [[-9.3, 0.4], [-9.35, 1.1], [-9.2, 1.8], [-9.3, 2.4], [-9.25, 2.9], [-14.4, 1.6], [-14.3, 2.3], [-14.35, 2.9]].map(([u, y], i) => ['freshivy', u, 2.9, 36 + y, 0.45, i]));
}
function farCottage(m) { // the other half of the row, a hand higher
  const f = new Frame(...C), v = V(f); row(m, -26.1, -15.1, RIDGE + 0.35, { front: { ...PAINTED, holes: FARTHER }, back: PAINTED, left: PAINTED, right: PAINTED }, 65);
  brickStack(m, f, { u: 2.8, o: -25.68, y0: 41.1, y1: 42.35, w: 0.66, l: 0.62, ...BRICK, seed: 67 }); turnedPot(m, f, 2.8, -25.68, [[0.14, 42.36], [0.12, 42.72], [0.15, 42.74], [0.15, 42.84], [0.1, 42.84]], CLAY);
  if (m.level > 1) for (const h of FARTHER.slice(0, 3)) m.box(v, h.u0 - 0.06, h.u1 + 0.06, 2.75, 2.9, h.y0 - 0.06, h.y0, SILL, { under: true });
}

const PELARGONIUM = { looks: [0x728a3c, 0x657c34, 0x8a964a, 0x57702e, 0x7b6a3c].map((c) => of('render', c)), many: 1100, size: 0.05, core: 0.8 };
const GREYED = of('boards', 0x7d7f79), BIGSTONES = { tones: hexes([0x817c72, 0x706b62, 0x938e84, 0x625d55, 0x7a7265]), mortar: of('concrete', 0x5b5346), lay: fitted, size: [0.34, 0.2], big: 0.25, small: 0.35, joint: 0.03, pale: 0.5, moss: 0.06, cell: 0.08, out: 0.05, rough: 1.5 };
function yard(m) {
  const f = new Frame(...M), fine = m.level > 1, face = stone(BIGSTONES), bed = of('concrete', 0x5f5748), caps = [0xa39e92, 0x8d877a, 0xb0aca1, 0x7c7669], wall = (line, seed, ends = [true, true]) => beddedWall(m, f, line, { foot: 35.5, wide: 0.5, face, caps, bed, ends, seed });
  grow(m, 'highertrenoweth');
  const stones = (line, seed) => boulderCope(m, f, line.map(([u, o, y]) => [u, o, 35.5, y - 0.1]), { wide: 0.46, tones: [0x8d887d, 0x7a756b, 0x9c978c, 0x6d685e, 0xa5a197].map(lin), upright: 0.03, long: [0.25, 0.6], seed });
  const NORTH = [[-0.68, 0.4, 36.46], [-0.25, 1.35, 36.48], [0.06, 2.1, 36.5], [0.52, 3.42, 36.52], [0.85, 4.05, 36.54], [1.3, 4.5, 36.56], [2.05, 4.3, 36.58]], SOUTH = [[1.55, 7.15, 36.68], [0.9, 7.55, 36.68], [0.1, 8.15, 36.7], [-0.95, 9.0, 36.65], [-1.45, 10.4, 36.6], [-1.35, 12.2, 36.55]];
  wall(NORTH, 71); stones(NORTH, 5); wall(SOUTH, 75); stones(SOUTH, 9);
  // the gate of grey pales between its two standing stones
  const a = f.at(1.93, 4.55, 0), b = f.at(1.83, 6.82, 0), g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]); picketGate(m, g, 0, 2.27, 0, 35.98, { high: 0.99, rise: 0.02, paint: GREYED, gap: 0.036, boards: 20 }); m.box(g, 1.05, 1.22, -0.04, 0.05, 35.8, 36.92, GREYED, { back: true }); if (fine) m.box(g, 1.07, 1.2, 0.05, 0.085, 36.74, 36.86, of('concrete', 0x6a6d6c));
  const post = (u, o, y, w, d, n) => block(m, f, u - w / 2, u + w / 2, o - d / 2, o + d / 2, 35.5, y, { ...of('ashlar', 0x8c877c) }, { back: true, c: 0.09, way: ([a, b, h]) => { const k = Math.max(0, (h - 36) / (y - 36)), e = 1 - 0.34 * k * k; return [u + (a - u) * e + 0.03 * Math.sin(n + h * 5), o + (b - o) * e + 0.02 * Math.sin(n * 2 + h * 4), h - 0.16 * k * Math.abs(a - u + 0.06 * Math.sin(n)) / w]; } }); post(2.25, 4.25, 37.2, 0.54, 0.4, 3); post(2.0, 7.14, 37.22, 0.56, 0.42, 5);
  // the palms: three tall yuccas with their dead leaves hanging, two low ones by the wing, a young cabbage palm before the door, and the great fan palm behind the roses
  const yucca = (low, fork, heads, skirt) => palmTree(m, f, { low, fork, r: 0.07, limb: 1, heads, kind: 'swordcrown', bark: of('concrete', 0x9b9184), skirt });
  yucca([6.4, 2.75, 35.7], [7.68, 2.02, 42.2], [[7.7, 2.0, 42.45, 1.35]], 46); yucca([7.35, 3.3, 35.7], [8.6, 3.55, 39.9], [[9.2, 3.75, 42.05, 1.45]], 60); yucca([7.3, 3.34, 35.7], [7.85, 3.6, 39.6], [[7.72, 3.7, 41.0, 1.25]], 56); yucca([7.1, 4.84, 35.7], [8.55, 4.98, 39.2], [[8.95, 5.0, 40.8, 1.35]], 34);
  youngPalm(m, f, 2.5, 1.6, 36.5, 2.1); youngPalm(m, f, 9.55, 1.95, 36.0, 2.3); youngPalm(m, f, 9.7, 3.55, 36.0, 2.2);
  m.mesh.bar(f.at(7.2, 8.55, 35.6), f.at(7.2, 8.55, 40.9), 0.17, of('concrete', 0x5d5145), m.level > 2 ? 12 : 5); windmillPalm(m, f, 7.2, 8.55, 40.85, 1.5); windmillPalm(m, f, 7.2, 8.55, 40.1, 1.5, true); if (fine) windmillPalm(m, f, 7.2, 8.55, 39.4, 1.25, true);
  for (const [i, [u, o, R, h]] of [[-0.15, 1.0, 0.36, 0.5], [0.25, 1.75, 0.38, 0.52], [0.0, 1.5, 0.3, 0.3], [0.5, 2.5, 0.36, 0.48]].entries()) { const [x, z] = xz(f, u, o); leafMound(m, [x, z, 36.5], R, h, { ...PELARGONIUM, seed: i + 20 }); }
  poleArch(m, new Frame(...W), { line: [4.6, 5.45, 6.3], o0: 1.1, o1: 2.1, foot: 35.8, top: 38.1, seed: 3 });
  const roses = [], briers = [[3.1, 7.95, 0.95, 2.25], [4.5, 8.5, 1.15, 2.5], [2.3, 8.7, 0.95, 1.75], [1.0, 9.3, 0.9, 1.5]]; briers.forEach(([u, o, r, h], i) => { const [x, z] = xz(f, u, o); leafMound(m, [x, z, 35.9], r, h, { looks: [0x4f6b2a, 0x5f7c34, 0x3f5823, 0x6f7a3a].map((c) => of('render', c)), many: 1150, size: 0.052, core: 0.86, seed: i + 2 }); for (let k = 0; k < (i > 1 ? 9 : 26); k++) { const a = 2.3 + 3.6 * chance(k * 2.7 + i), e = 0.15 + 1.1 * chance(k * 1.3 + i * 5); roses.push([x + Math.cos(a) * r * Math.cos(e) * 1.03, z + Math.sin(a) * r * Math.cos(e) * 1.03, 35.9 + 0.35 * h + 0.68 * h * Math.sin(e), 0.06 + 0.05 * chance(k * 5)]); } }); if (m.level > 0.5) roseClusters(m, m.level > 2 ? roses : roses.filter((r, i) => i % 3 === 0), { looks: [0xc22a5e, 0xd03c70, 0xb01f50, 0xdb5585].map((h) => of('render', h)), seed: 3 });
}
function lane(m) { // the lane's side of the cottage: wall, gate, fence and pole
  const f = new Frame(...C), at = (x, z) => { const d = [x - C[0], z - C[1]]; return [d[0] * f.t[0] + d[1] * f.t[1], d[0] * f.n[0] + d[1] * f.n[1]]; }, line = (L) => L.map(([x, z, ...y]) => [...at(x, z), ...y]);
  grow(m, 'trenowethlane');
  beddedWall(m, f, line([[1819.2, -2318.9, 36.66], [1820.6, -2318.72, 36.55], [1821.75, -2319.02, 36.58], [1823.75, -2319.55, 36.6], [1825.1, -2319.78, 36.58], [1826.6, -2320.4, 36.5], [1828.1, -2321.6, 36.5]]), { foot: 35.2, wide: 0.55, face: stone({ ...BIGSTONES, size: [0.5, 0.3], big: 0.35 }), caps: [0xa39e92, 0x8d877a, 0xb0aca1, 0x7c7669], bed: of('concrete', 0x5f5748), seed: 81 });
  panelFence(m, f, line([[1820.75, -2320.15], [1824.3, -2321.15], [1826.0, -2321.9]]), 35.95, { high: 1.3, tones: [0x57534b, 0x4c4842, 0x625d55, 0x433f3a] });
  // the lane gate: dark boards to a round head, two small boards on it
  const a = at(1818.45, -2319.5), g = turnedAt(f, a[0], a[1], -0.55), p = roundArch({ c: 0.48, r: 0.46, foot: 35.66, spring: 36.58 }); archedBoards(m, g, p, 0, { n: 7, wood: [0x232a26, 0x1f2522, 0x29302b], back: true, seed: 5 }); if (fine(m)) { m.box(g, 0.16, 0.42, 0.004, 0.02, 36.5, 36.6, of('render', 0xb9bdb8)); m.box(g, 0.52, 0.76, 0.004, 0.02, 36.62, 36.72, of('boards', 0x8a5636)); } for (const u of [-0.04, 1.0]) m.box(g, u - 0.06, u + 0.06, -0.07, 0.05, 35.4, 36.75, of('boards', 0x38362f), { back: true });
  const pole = [1823.5, -2321.2]; telegraphPole(m, pole, 35.6, 42.95, { look: of('boards', 0xb3ac9f), r: 0.1 }); if (fine(m)) { const q = at(...pole); m.box(f, q[0] - 0.07, q[0] + 0.07, q[1] + 0.1, q[1] + 0.13, 37.5, 37.75, gloss(0xe8c818, 'yellow')); const head = [pole[0], 42.75, pole[1]]; slackWire(m, head, f.at(2.8, -0.1, 41.2), 0.25, 0.008); slackWire(m, head, [1831.6, 41.0, -2326.3], 0.35, 0.008); }
  // the bank between wall and fence, and the yellow-green pelargoniums that hang over the wall, here and on the yard's
  const Q = line([[1819.3, -2319.1], [1820.7, -2319.0], [1821.8, -2319.3], [1823.7, -2319.8], [1825.1, -2320.05], [1827.4, -2321.3], [1827.0, -2322.3], [1824.3, -2321.25], [1820.7, -2320.25], [1819.3, -2320.2]]).map(([u, o]) => [u, o, 36.48]), soil = of('soil', 0x6b6443); for (const [i, j, k, l] of [[0, 1, 8, 9], [1, 2, 3, 8], [3, 4, 7, 8], [4, 5, 6, 7]]) m.flat(f, [Q[i], Q[j], Q[k], Q[l]], [0, 0, 1], soil);
  for (const [i, [x, z, y, R, h]] of [[1821.9, -2318.75, 35.75, 0.3, 0.75], [1821.45, -2318.6, 35.6, 0.26, 0.42], [1822.2, -2318.95, 36.25, 0.36, 0.45], [1821.3, -2319.15, 36.4, 0.38, 0.36], [1822.9, -2319.35, 36.4, 0.3, 0.3]].entries()) leafMound(m, [x, z, y], R, h, { ...PELARGONIUM, seed: i + 30 });
  // old cabbage palms in a clump before the gable
  forkedPalm(m, f, { at: [-0.75, 2.3], foot: 35.9, fork: 37.3, r: 0.13, heads: [[-1.25, 2.4, 38.9, 1.7], [-0.6, 2.5, 39.35, 1.7], [-1.5, 2.1, 38.1, 1.4], [-0.2, 2.2, 38.3, 1.4], [-1.9, 2.6, 37.5, 1.3]] }); forkedPalm(m, f, { at: [-0.1, 2.5], foot: 35.9, fork: 37.2, r: 0.11, heads: [[0.15, 2.9, 38.4, 1.5], [0.4, 2.4, 37.9, 1.3], [-0.5, 3.0, 37.6, 1.3]] });
  leafMound(m, [1825.6, -2322.15, 36.0], 1.25, 2.75, { looks: [0x33501f, 0x3f5f27, 0x2b451b].map((h) => of('render', h)), many: 900, size: 0.07, core: 0.95, seed: 7 });
}
const fine = (m) => m.level > 1;
export const HIGHER_TRENOWETH = { 307856366: built(house, wing, behind, yard), 1311289968: built(cottage, lane), 307856360: built(farCottage) };
