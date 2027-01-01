// The pair of houses at the east end of the Strand, Hugh Town, over the harbour: number 12 (OpenStreetMap 992434288, the end by the brown-tiled house, strandeast.js) and its cream other half (232960424).
// P1146 stands in the road before them (2024: number 12 is white now; its number, blue gate and boulder wall); P124, P131 and P597 see both fronts and number 12's gable over the harbour, P1490 their backs from the Star of the Sea's hill,
// solved together with the laser survey and the houses next door.
// Judged: the porch's depth (the map's and two cameras'), the cream house's far end, and both back walls below their dormers, which no photograph shows. Left out: parked cars.
// u runs along the front from the far end of the cream house to number 12's gable, o out to the harbour; heights are above mean sea level.
import { gutter, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { built, gloss, of, stretch } from '../kit/basics.js';
import { chimneyPot } from '../kit/chimneys.js';
import { aerial, wallDish } from '../kit/fittings.js';
import { lettering } from '../kit/lettering.js';
import { grow } from '../kit/planting.js';
import { bargeBoard, boxDormer, tileSlope } from '../kit/roofs.js';
import { casement, sillsAt } from '../kit/windows.js';
import { GREY_RUBBLE } from '../kit/walls.js';
import { archedGate, heapedWall } from '../kit/yardwalls.js';

export const D = new Frame(589.831, -645.77, -0.83152, 0.5555);
const L = 15.19, MID = 8.45, RIDGE = [-4.13, 13.94], EAVE = [0.22, 11.09], REAR = [-8.77, 11.35], FOOT = 5, FLOOR = 5.92, SLOPE = [RIDGE, EAVE], BACKSLOPE = [[4.13, 13.94], [8.77, 11.35]];
const CREAM = of('render', 0xe6dfc6), WHITE = of('render', 0xeceeed), BOARD = gloss(0xf1f2f0), SILL = of('slate', 0x6a655b), PALE = of('concrete', 0xb7b1a2), LID = of('concrete', 0xc9ced0), RIDGES = of('concrete', 0x6d604e), FELT = of('concrete', 0x8c8b86), CLAY = of('pantile', 0x9c4a35), POSTS = gloss(0xeef0ef), DARK = gloss(0x33383c, 'grey'), BLUE = gloss(0x3f7fc4), EARTH = of('concrete', 0x6a5f49), PLATE = of('slate', 0x35393d), SHADE = of('concrete', 0x4a4339);
const TILES = { far: 0x665d50, tones: [0x685f51, 0x635a4d, 0x6d6354, 0x71664f], wide: 0.3, gauge: 0.34 }, GRANITES = [0x7d7464, 0x6f675d, 0x8a8071, 0x69625b, 0x7f715b, 0x918879, 0x625d57, 0x8b6f56].map(lin);
const two = (split, vent) => ({ split: [split], ...(vent && { vent }) });

// What the halves share: a front, its stretch of roof before and behind, a rear wall.
function half(m, a, b, look, front, rear, gaps) {
  const near = m.level > 2, some = m.level > 0.5, back = D.back(0, 0), fall = (RIDGE[1] - EAVE[1]) / (EAVE[0] - RIDGE[0]);
  m.wall(D, { u0: a, u1: b, y0: FOOT, top: [[a, EAVE[1] + 0.1], [b, EAVE[1] + 0.1]], look, holes: front }); m.wall(back, { u0: -b, u1: -a, o: -REAR[0], y0: FOOT, top: [[-b, REAR[1]], [-a, REAR[1]]], look, holes: rear }); sillsAt(m, back, -REAR[0], rear, PALE);
  const l = a ? a : a - 0.08, r = b < L ? b : b + 0.08; tileSlope(m, D, { left: () => l, right: () => r, top: [RIDGE[0], RIDGE[1] + 0.03], foot: [EAVE[0], EAVE[1] + 0.03], kind: TILES, seed: 3 + a }); tileSlope(m, back, { left: () => -r, right: () => -l, top: [-RIDGE[0], RIDGE[1] + 0.03], foot: [-REAR[0] + 0.15, REAR[1] - 0.05], kind: TILES, seed: 7 + a });
  for (const [u, v] of gaps) ridge(m, D, u ? u : l, v < L ? v : r, RIDGE[0], RIDGE[1] + 0.1, fall, RIDGES);
  if (near) gutter(m, D, l, r, EAVE[0] - 0.05, EAVE[1] - 0.03, BOARD); else if (some) m.box(D, l, r, 0.02, EAVE[0] + 0.05, EAVE[1] - 0.14, EAVE[1] - 0.02, BOARD, { under: true }); if (some) m.box(back, -r, -l, -REAR[0], -REAR[0] + 0.14, REAR[1] - 0.18, REAR[1] - 0.06, BOARD, { under: true });
}
// The boards up a gable: [from, to] along o; way: 1 the gable at number 12, -1 the other.
const verge = (m, u, way, runs) => { for (const [p, q] of runs) bargeBoard(m, D, [u, ...p], [u, ...q], [way, 0, 0], BOARD, 0.24); }, at = (o) => (o > RIDGE[0] ? RIDGE[1] - ((RIDGE[1] - EAVE[1]) * (o - RIDGE[0])) / (EAVE[0] - RIDGE[0]) : RIDGE[1] - ((RIDGE[1] - REAR[1]) * (RIDGE[0] - o)) / (RIDGE[0] - REAR[0]));

function cream(m) {
  const near = m.level > 2, some = m.level > 0.5, fine = m.level > 1, up = [casement(2.05, 3.42, 9.35, 10.5, two(0.55)), casement(5.6, 6.97, 9.35, 10.5, two(0.55))], low = casement(2.2, 4.55, 6.7, 8.05, two(0.5, [0.74, 0.74]));
  const rear = [casement(-7.2, -5.8, 9.2, 10.4, two(0.5)), casement(-3, -1.6, 9.2, 10.4, two(0.5)), casement(-7, -5.2, 6.7, 7.9, two(0.5)), { u0: -4.4, u1: -3.5, y0: FLOOR, y1: 8, style: 'door', leaf: 'half', paint: BOARD, sill: false, deep: 0.1, step: false }];
  half(m, 0, MID, CREAM, [...up, low], rear, [[0, 1.15], [7.55, MID]]); sillsAt(m, D, 0, [...up, low], PALE);
  m.wall(D.across(0, 0, -1), { u0: REAR[0], u1: 0, y0: FOOT, top: [[REAR[0], REAR[1]], [RIDGE[0], RIDGE[1]], [0, at(0)]], look: CREAM }); verge(m, -0.08, -1, [[RIDGE, [EAVE[0], EAVE[1]]], [RIDGE, [REAR[0] - 0.12, REAR[1] - 0.07]]]);
  // the long boxed dormer, before and behind, one pale roof from edge to edge of it over the ridge
  const face = [casement(1.75, 4.05, 12.2, 13.22, two(0.31)), casement(4.8, 7.1, 12.2, 13.22, two(0.69))], six = [1.45, 2.5, 3.5, 4.5, 5.5, 6.55].map((u, i) => casement(-u - (i ? 0.72 : 0.34), -u, 12.35, 13.2, { split: [] })), back = D.back(0, 0), dorm = { foot: 11.67, lid: 13.69, look: WHITE, cheeks: WHITE, edge: gloss(0xa9adae, 'grey'), cover: LID };
  boxDormer(m, D, { ...dorm, u0: 1.22, u1: 7.48, o: -0.49, slope: SLOPE, holes: face, over: 0.07, to: RIDGE[0] + 0.5 }); boxDormer(m, back, { ...dorm, u0: -7.48, u1: -1.22, o: 8.25, slope: BACKSLOPE, holes: six, over: 0.07, to: 4.6 }); sillsAt(m, D, -0.49, face, FELT, 0.06);
  m.flat(D, [[1.15, RIDGE[0] + 0.55, 13.81], [7.55, RIDGE[0] + 0.55, 13.81], [7.55, RIDGE[0], 14.06], [1.15, RIDGE[0], 14.06]], [0, 1, 4], LID); m.flat(D, [[1.15, RIDGE[0] - 0.5, 13.81], [7.55, RIDGE[0] - 0.5, 13.81], [7.55, RIDGE[0], 14.06], [1.15, RIDGE[0], 14.06]], [0, -1, 4], LID);
  // the porch along its front: brown tiles on a dwarf wall and dark glass
  const P = 1.16, l = 5.35, r = 8.42, top = [0, 8.82], foot = [P + 0.14, 7.83]; tileSlope(m, D, { left: () => l - 0.1, right: () => r + 0.06, top, foot, kind: 'brown', seed: 5 }); m.wall(D, { u0: l, u1: r, o: P, y0: FOOT, top: [[l, 7.85], [r, 7.85]], look: CREAM, holes: [casement(l + 0.1, 6.85, 6.55, 7.78, two(0.5), { deep: 0.04 }), casement(6.95, r - 0.1, 7.05, 7.78, two(0.5), { deep: 0.04 })] });
  for (const [u, s] of [[l, -1], [r, 1]]) { m.wall(D.across(u, 0, s), s < 0 ? { u0: 0, u1: P, y0: FOOT, top: [[0, 8.78], [P, 7.85]], look: CREAM, holes: [casement(0.12, P - 0.12, 6.7, 7.7, { split: [] }, { deep: 0.04 })] } : { u0: -P, u1: 0, y0: FOOT, top: [[-P, 7.85], [0, 8.78]], look: CREAM }); if (fine) bargeBoard(m, D, [u + s * 0.08, ...top], [u + s * 0.08, ...foot], [s, 0, 0], BOARD, 0.13); } if (some) m.box(D, l - 0.1, r + 0.06, P + 0.02, P + 0.17, 7.7, 7.82, BOARD, { under: true });
  m.pipe(D, 8.36, 0, 8.9, EAVE[1] - 0.1, BOARD); if (near) m.box(D, 2.1, 2.16, 0, 0.05, 8.2, 8.3, DARK);
}

function twelve(m) {
  const near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, back = D.back(0, 0), G = D.across(L, 0, 1), up = [casement(9.35, 11.4, 8.95, 9.97, two(0.74), { deep: 0.1 }), casement(12.72, 14.53, 8.93, 9.97, two(0.33), { deep: 0.1 })], low = casement(11.65, 13.7, 6.5, 7.32, { split: [0.36, 0.72] }, { deep: 0.1 });
  const rear = [casement(-14.4, -12.9, 9, 10.2, two(0.5)), casement(-14.4, -12.6, 6.7, 7.9, two(0.5)), { u0: -10.9, u1: -10, y0: FLOOR, y1: 8, style: 'door', leaf: 'half', paint: BOARD, sill: false, deep: 0.1, step: false }]; half(m, MID, L, WHITE, [...up, low], rear, [[MID, L]]); sillsAt(m, D, 0, [...up, low], SILL);
  // its gable, rendered, with a faint line at the foot of the roof that runs on across the front
  const side = [casement(4.6, 5.45, 11.72, 12.9, { split: [], vent: [0.72] }), casement(0.5, 1.45, 9.05, 9.95, { split: [] }), casement(6.5, 7.25, 9.1, 10.05, two(0.5))]; m.wall(G, { u0: 0, u1: -REAR[0], y0: FOOT, top: [[0, at(0)], [-RIDGE[0], RIDGE[1]], [-REAR[0], REAR[1]]], look: WHITE, holes: side }); sillsAt(m, G, 0, side, PALE);
  if (fine) { m.box(D, MID + 0.05, L, 0, 0.014, 10.46, 10.49, FELT, { under: true }); m.box(G, 0, -REAR[0], 0, 0.014, 10.46, 10.49, FELT, { under: true }); }
  verge(m, L + 0.09, 1, [[[-1.5, at(-1.5)], EAVE], [RIDGE, [-2.53, at(-2.53)]], [RIDGE, [REAR[0] - 0.12, REAR[1] - 0.07]]]);
  { const S = [L - 0.8, L + 0.02, -2.5, -1.53]; m.box(D, ...S, 11.6, 13.6, WHITE, { back: true }); m.box(D, S[0] - 0.04, S[1] + 0.04, S[2] - 0.04, S[3] + 0.04, 13.6, 13.74, FELT, { back: true, under: true }); chimneyPot(m, D, L - 0.4, -2.0, 13.74, 0.28, CLAY, 0.11); }
  // its dormers: three equal lights to the harbour; behind, a bay of three lights flush with the back wall, and two lights further in by the party wall
  const face = casement(10.1, 13.75, 11.95, 13.0, { split: [0.333, 0.667] }), pane = { ...face, paint: gloss(0xe9ebe9) }, dorm = { look: WHITE, cheeks: WHITE, edge: gloss(0xb9bdbc, 'grey'), cover: LID, over: 0.08 }; boxDormer(m, D, { ...dorm, u0: 9.23, u1: 14.0, o: -0.48, foot: 11.55, lid: 13.25, slope: SLOPE, holes: [pane] }); sillsAt(m, D, -0.48, [face], BOARD, 0.06);
  const bay = casement(-14.55, -11.35, 11.85, 13.0, { split: [0.2, 0.78] }), pair = casement(-10.3, -8.95, 12.05, 13.05, two(0.5)); boxDormer(m, back, { ...dorm, u0: -14.85, u1: -11.0, o: 8.6, foot: 11.2, lid: 13.25, slope: BACKSLOPE, holes: [bay], cheeks: of('render', 0xb9a592) }); boxDormer(m, back, { ...dorm, u0: -10.5, u1: -8.75, o: 6.75, foot: 11.9, lid: 13.25, slope: BACKSLOPE, holes: [pair] });
  // the flat-roofed entrance beside the cream house's porch: dark glass to the harbour, its white glazed door in the end
  const P = 1.16, l = MID, r = 11.0; m.wall(D, { u0: l, u1: r, o: P, y0: FOOT, top: [[l, 7.72], [r, 7.72]], look: POSTS, holes: [casement(l + 0.06, 10.2, 6.55, 7.66, { split: [0.5] }, { deep: 0.04, frame: 0.05 }), casement(10.34, r - 0.06, 6.1, 7.66, { split: [], vent: [0.5] }, { deep: 0.04, frame: 0.05 })] }); m.wall(D.across(r, 0, 1), { u0: -P, u1: 0, y0: FOOT, top: [[-P, 7.72], [0, 7.72]], look: POSTS, holes: [{ u0: -P + 0.1, u1: -0.12, y0: FLOOR, y1: 7.66, style: 'door', leaf: 'glazed', paint: BOARD, sill: false, deep: 0.04, step: false }] });
  m.box(D, l + 0.07, r + 0.12, 0, P + 0.13, 7.72, 7.88, FELT, { under: true });
  // white pipes at both ends of the gutter, its number on a slate, a slab leaning at its foot
  m.pipe(D, L - 0.09, 0, FLOOR, EAVE[1] - 0.1, BOARD); m.pipe(D, MID + 0.12, 0, 7.9, EAVE[1] - 0.1, BOARD); if (fine) { m.box(D, 14.14, 14.37, 0, 0.018, 6.91, 7.05, PLATE, { under: true }); lettering(m, D, 'twelve', { mid: 14.255, o: 0.021, y: 6.945, high: 0.075, look: BOARD }); m.flat(D, [[14.02, 0.28, 5.95], [14.42, 0.28, 5.95], [14.4, 0.03, 6.36], [14.06, 0.03, 6.36]], [0, 1, 0.5], PLATE); }
  if (near) { aerial(m, D, 14.9, RIDGE[0], 13.9, 1.3); aerial(m, D, 11.2, RIDGE[0] - 0.1, 13.9, 0.9, -1); wallDish(m, back, -10.85, 7.0, 13.5, gloss(0x8d9193, 'grey'), 0.32); }
  garden(m);
}

// The bed before both, 0.3 m over the road: a smooth rendered wall before the cream house, then boulders laid dry, their end rounded towards the car's place; a blue gate beside the gable.
function garden(m) {
  const fine = m.level > 1, F = 4.1, top = 6.12; m.flat(D, [[-0.4, 0, 5.84], [15.1, 0, 5.84], [15.1, F - 0.2, 5.78], [-0.4, F - 0.2, 5.78]], [0, 0, 1], EARTH); m.box(D, -0.4, 9.2, F - 0.28, F, 4.9, 6.14, CREAM, { back: true }); m.box(D, -0.44, 9.24, F - 0.32, F + 0.04, 6.14, 6.2, PALE, { back: true, under: true });
  const wall = [[9.2, F - 0.28, 4.95, top], [14.5, F - 0.25, 5.05, top + 0.05], [15.05, F - 0.62, 5.05, top + 0.1], [15.28, F - 1.3, 5.15, top], [15.3, 1.0, 5.3, 5.98]]; heapedWall(m, D, wall, { tones: GRANITES, seed: 4, wide: 0.5, size: 0.27, shape: { square: 0.55, rough: 0.07, cut: 5, lichen: { color: lin(0xc4c0b2), much: 0.16 } } });
  for (let i = 1; i < wall.length; i++) { const [g, l] = stretch(D, wall[i - 1], wall[i]); m.box(g, 0, l, fine ? -0.16 : -0.25, fine ? 0.16 : 0.25, 4.9, Math.min(wall[i - 1][3], wall[i][3]) - (fine ? 0.12 : 0), fine ? SHADE : GREY_RUBBLE.look, { back: true }); }
  archedGate(m, D, 14.5, 15.24, 0.17, 5.72, { look: BLUE }); // it stands open against the house
  if (fine) grow(m, 'strandtwelve');
}

export const STRAND_TWELVE = { 232960424: built(cream), 992434288: built(twelve) };
