// The house with three dormers above Old Town beach, St Mary's (OpenStreetMap 233134942), and the low pair of garages between it and the cafe's bungalow (993655887 its west half, 993655886 its east one).
// Solved from P1684 (from the quay, 2018), P242, P361 and P241 together with the laser survey: the long brown roof, its three small gabled dormers towards the sea, the window high in the west gable, the flat-roofed room under the eave.
// P361 (2012) has the gables cream yellow, P1684 (2018) white: white is drawn. Judged, for hedge and wall hide them: everything on the ground floor, the back, and the stone under the eave.
// The survey of 2023 has something larger than the third dormer at the east end of this slope; no photograph found shows it, so it is not drawn.
// S: u runs along the front from west to east, o out to the beach road; heights are above mean sea level.
import { built, gloss, of } from '../kit/basics.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { casement, sillsAt } from '../kit/windows.js';
import { bargeBoard, crest, eaveBoards, fasciaLid, slatedDormer, tileSlope } from '../kit/roofs.js';
import { uprightBoards } from '../kit/walls.js';
import { grow } from '../kit/planting.js';

export const S = new Frame(1317.892, -231.391, 0.998, -0.0629);
const A = 0.18, B = 11.65, D = -7.58, MID = -3.82, TOP = 9.58, FALL = 0.899, FOOT = 2.9, FLOOR = 3.75, EDGE = 0.16, at = (o) => TOP - FALL * Math.abs(o - MID);
const WHITE = of('render', 0xefeeea), STONE = of('rubble', 0x8d8172), UPVC = gloss(0xf2f3f2), FELT = of('concrete', 0x8b887f), CREST = of('concrete', 0x8d6a45), WOOD = of('boards', 0xa6a5a0);
const TILE = { far: 0x524843, tones: [0x574c46, 0x4f4540, 0x5d524b, 0x554a44], wide: 0.3, gauge: 0.34, growth: { tones: [0x7d5f48, 0x735a47, 0x84664c], grown: lichen({ ridge: 0.4, all: 0.03 }) } };
const light = (a, b, y0, y1, split = [0.5], more = {}) => casement(a, b, y0, y1, { split, vent: split.map(() => 0) }, { deep: 0.07, ...more });
const under = (line, d = 0.03) => line.map(([u, y]) => [u, y - d]);

// The tiles of one dormer's side: f looks down the slope, its ridge at o = 0.
const dormerTiles = (m) => (g, { u0, u1, foot, y, top, seed }) => tileSlope(m, g, { left: () => u0, right: () => u1, top: [0, top], foot: [foot, y], kind: TILE, seed });

function roof(m, f, a, b, o0, o1, mid, top, fall, seed, over = 0.14) {
  const R = f.back(0, 0), y = (o) => top - fall * Math.abs(o - mid); tileSlope(m, f, { left: () => a - over, right: () => b + over, top: [mid, top], foot: [o1, y(o1)], kind: TILE, seed }); tileSlope(m, R, { left: () => -b - over, right: () => -a + over, top: [-mid, top], foot: [-o0, y(o0)], kind: TILE, seed: seed + 4 }); crest(m, f, [a - over, mid, top + 0.03], [b + over, mid, top + 0.03], CREST, 0.1);
}

function house(m) {
  const f = S, some = m.level > 0.5, L = f.across(A, 0, -1), E = f.across(B, 0, 1), R = f.back(0, 0), list = (l) => (some ? l : []), west = [[D, at(D)], [MID, TOP], [0, at(0)]], east = west.map(([o, y]) => [-o, y]).reverse();
  const front = [light(5.9, 8.1, 4.1, 5.75, [1 / 3, 2 / 3]), light(8.9, 10.9, 4.7, 5.7)], high = [light(-3.62, -3.08, 7.42, 8.38, [])], back = [light(-10.6, -9.2, 4.75, 5.75), { u0: -7.6, u1: -6.7, y0: FLOOR, y1: 5.8, style: 'door', leaf: 'half', panes: [1, 1], paint: UPVC, deep: 0.07, sill: false }, light(-4.6, -3.0, 4.75, 5.75)];
  m.wall(f, { u0: A, u1: B, y0: FOOT, top: [[A, at(0) - 0.03], [B, at(0) - 0.03]], look: STONE, holes: list(front) }); m.flat(f, [[A, 0.02, FOOT], [0.55, 0.02, FOOT], [0.55, 0.02, 5.95], [A, 0.02, 5.95]], [0, 1, 0], WHITE); m.wall(R, { u0: -B, u1: -A, o: -D, y0: FOOT, top: [[-B, at(D) - 0.03], [-A, at(D) - 0.03]], look: WHITE, holes: list(back) });
  m.wall(L, { u0: D, u1: 0, y0: FOOT, top: under(west), look: WHITE, holes: high }); m.wall(E, { u0: 0, u1: -D, y0: FOOT, top: under(east), look: WHITE });
  roof(m, f, A, B, D - EDGE, EDGE, MID, TOP, FALL, 3);
  for (const o of [EDGE, D - EDGE]) eaveBoards(m, f, A - 0.1, B + 0.1, o, at(EDGE) + 0.02, { deep: 0.24, inn: 0.18, look: UPVC, spout: UPVC, way: o > 0 ? 1 : -1 });
  for (const [g, s] of [[L, 1], [E, -1]]) { const p = (o) => [s * o, 0.13, at(o) + 0.01], l = [p(D - EDGE), p(MID), p(EDGE)]; if (s < 0) l.reverse(); for (const i of [0, 1]) bargeBoard(m, g, l[i], l[i + 1], [0, 1, 0], UPVC, 0.24); }
  for (const [i, mid] of [2.23, 6.06, 9.91].entries()) { const o = -0.86, half = 0.75, top = 8.74, eave = 8.02; slatedDormer(m, f, { mid, half, face: o, back: MID + (TOP - top) / FALL - 0.1, foot: at(o) - 0.05, eave, top, win: { half: 0.3, y0: 7.42, y1: 8.22, style: { split: [] } }, clad: UPVC, cheeks: WHITE, board: UPVC, ridge: CREST, lip: 0.14, over: 0.16, lay: dormerTiles(m), seed: 11 + i }); }
  if (some) { sillsAt(m, f, 0, front, UPVC); sillsAt(m, L, 0, high, UPVC); sillsAt(m, R, -D, [back[0], back[2]], UPVC); }
  room(m); grow(m, 'oldtowngable');
}

// The flat-roofed room built on under the eave, its deep white fascia all that shows over the hedge.
function room(m) {
  const f = S, a = 0.5, b = 5.35, o = 1.75, top = 5.78, L = f.across(a, 0, -1), E = f.across(b, 0, 1), wide = m.level > 0.5 ? [light(1.2, 2.7, 4.6, 5.6), light(3.3, 4.8, 4.6, 5.6)] : [];
  m.wall(f, { u0: a, u1: b, o, y0: FOOT, top: [[a, top], [b, top]], look: WHITE, holes: wide }); m.wall(L, { u0: -0.05, u1: o, y0: FOOT, top: [[-0.05, top], [o, top]], look: WHITE }); m.wall(E, { u0: -o, u1: 0.05, y0: FOOT, top: [[-o, top], [0.05, top]], look: STONE });
  fasciaLid(m, f, { u0: a - 0.15, u1: b + 0.15, o0: 0, o1: o + 0.18, y: 6.03, deep: 0.36, look: UPVC, felt: FELT }); sillsAt(m, f, o, wide, UPVC);
}

// One half of the garages under their shallow gable: two doors of grey boards to the road.
const GA = 11.95, GB = 17.65, GM = 14.8, GT = 6.65, GF = 0.24, GD = -8.3, slope = (u) => GT - GF * Math.abs(u - GM);
function garage(m, end) {
  const f = S, a = end ? GM : GA, b = end ? GB : GM, W = f.across(end ? GB : GA, 0, end ? 1 : -1), G = f.back(0, 0), way = end ? 1 : -1, e = end ? GB : GA, some = m.level > 0.5, line = (d) => [[a, slope(a) - d], [b, slope(b) - d]], door = end ? [15.0, 17.35] : [12.25, 14.6], head = 5.55;
  const back = line(0.05).map(([u, y]) => [-u, y]).reverse(), grey = { tones: [0xa3a29d, 0x9a9994, 0xacaba5, 0x92918b], look: WOOD, joint: of('boards', 0x55544f), vary: 0.08, uneven: 0.6, gap: 0.008, wide: 0.15 };
  m.wall(f, { u0: a, u1: b, o: 0, y0: FOOT, top: line(0.05), look: WHITE }); m.wall(G, { u0: -b, u1: -a, o: -GD, y0: FOOT, top: back, look: WHITE }); m.wall(W, end ? { u0: 0, u1: -GD, y0: FOOT, top: [[0, slope(e) - 0.05], [-GD, slope(e) - 0.05]], look: WHITE } : { u0: GD, u1: 0, y0: FOOT, top: [[GD, slope(e) - 0.05], [0, slope(e) - 0.05]], look: WHITE });
  if (m.level <= 1) { const P = f.across(GM, 0, end ? -1 : 1); m.wall(P, end ? { u0: GD, u1: 0, y0: FOOT, top: [[GD, GT - 0.05], [0, GT - 0.05]], look: WHITE } : { u0: 0, u1: -GD, y0: FOOT, top: [[0, GT - 0.05], [-GD, GT - 0.05]], look: WHITE }); }
  if (some) uprightBoards(m, f, { u0: door[0], u1: door[1], o: 0.03, y0: FOOT + 0.5, top: [[door[0], head], [door[1], head]], holes: [], ...grey, seed: 5 + end }); else m.box(f, door[0], door[1], 0, 0.04, FOOT, head, WOOD);
  if (m.level > 1) { const c = (door[0] + door[1]) / 2; m.box(f, c - 0.012, c + 0.012, 0.03, 0.065, FOOT, head, of('boards', 0x4a4945)); for (const [u, v] of [[door[0] - 0.1, door[0]], [door[1], door[1] + 0.1]]) m.box(f, u, v, 0, 0.07, FOOT, head + 0.1, UPVC); m.box(f, door[0], door[1], 0, 0.07, head, head + 0.1, UPVC, { under: true }); }
  // its slope of tiles runs down to the side: in a frame that looks that way
  const g = f.across(GM, 0, way), run = Math.abs(e - GM) + 0.15; tileSlope(m, g, sideSlope(run, way)); bargeBoard(m, f, [a - (end ? 0 : 0.15), 0.14, slope(a) - (end ? 0 : 0.036)], [b + (end ? 0.15 : 0), 0.14, slope(b) - (end ? 0.036 : 0)], [0, 1, 0], UPVC, 0.22); bargeBoard(m, G, [-b - (end ? 0.15 : 0), -GD + 0.14, slope(b) - (end ? 0.036 : 0)], [-a + (end ? 0 : 0.15), -GD + 0.14, slope(a) - (end ? 0 : 0.036)], [0, 1, 0], UPVC, 0.22);
  eaveBoards(m, g, way > 0 ? -0.1 : GD - 0.1, way > 0 ? -GD + 0.1 : 0.1, run, GT - GF * run, { deep: 0.2, inn: 0.16, look: UPVC, spout: UPVC }); if (end) crest(m, f, [GM, GD - 0.14, GT + 0.02], [GM, 0.14, GT + 0.02], CREST, 0.08);
}
const sideSlope = (run, way) => ({ left: () => (way > 0 ? -0.14 : GD - 0.14), right: () => (way > 0 ? -GD + 0.14 : 0.14), top: [0, GT], foot: [run, GT - GF * run], kind: TILE, seed: 21 + way });

export const OLD_TOWN_GABLE = { 233134942: built(house), 993655887: built((m) => garage(m, 0)), 993655886: built((m) => garage(m, 1)) };
