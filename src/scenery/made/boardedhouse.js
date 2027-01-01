// The boarded house behind the glass-fronted one on Porthcressa, Hugh Town (OpenStreetMap 345555053): two tall gabled wings of boards gone grey, one hipped behind, on a white ground floor, a lower bay between them, slates and red ridges.
// Read from P1152 (its west side), P466 (the east wing's gable, from the sea) and P22 (both gables, from the air), solved with the laser survey (photo-tools/house).
// u runs along its south side from west to east, o out to the south; heights are above mean sea level.
// Judged, for no photograph shows them: the north and east sides, and most of the white ground floor.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { timberSteps, tubeRail } from '../kit/metal.js';
import { bargeLine, capTiles, eaveBoards, slateSlope } from '../kit/roofs.js';
import { levelBoards } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const F = new Frame(475.5, -444.4, 1, 0), FOOT = 4.6, BASE = 7.75, UP = { W: 6.7, MID: 3.35, TOP: 13.12, EAVE: 9.88, BACK: -7.95, TURN: -4.5 }, EAST = { L: 11.2, R: 18.5, MID: 15.1, TOP: 13.85, EAVE: 10.1, BACK: -8.6 }, CROWN = { y: 11.6, s: -1.6, n: -6.17 };
const WHITE = gloss(0xf0f1ee), LIME = of('render', 0xdcdbd5), BOARDS = of('boards', 0x7d7a76), DARK = gloss(0x1b1e20, 'black'), GREEN = gloss(0x3f6a58, 'green'), FELT = of('concrete', 0x6d6f6f), BLACK = gloss(0x24262a, 'black');
const SLATES = { slate: [0x4a5056, 0x50565b, 0x454a50, 0x565a5d], growth: [0x77705a, 0x6a6a5e, 0x837550, 0x6d695a], thick: 0.02, vary: 0.15 }, CAPS = { tones: [0x6f4a3a, 0x684537, 0x77503d], grown: [0x77603f, 0x6e583d, 0x6a5342], much: 0.4 };
const slates = (seed, more) => ({ kind: SLATES, gold: lichen({ ridge: 0.1, all: 0.03, seed }), seed, wide: 0.3, gauge: 0.22, eave: WHITE, lip: 0.16, trough: false, ...more }), glass = (u0, u1, y0, y1, style, more) => casement(u0, u1, y0, y1, style, { deep: 0.04, ...more }), turn = (s, list) => list.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) }));

// One wall: boards above, white render below, a white board between them. top: a line of [u, y].
function wall(m, g, { u0, u1, o = 0, top, up = [], low = [], seed }) {
  levelBoards(m, g, { u0, u1, o, y0: BASE, y1: top[0][1], top, holes: up, look: BOARDS, high: 0.15, seed, vary: 0.2 }); m.wall(g, { u0, u1, o: o - 0.03, y0: FOOT, top: [[u0, BASE], [u1, BASE]], holes: low, look: LIME }); if (m.level > 1) m.box(g, u0, u1, o - 0.03, o + 0.04, BASE - 0.1, BASE + 0.02, WHITE, { under: true });
}
// The boards along a gable's two edges, boxed in at their feet.
function barges(m, g, [a, p], [mid, top], [b, q], o) { bargeLine(m, g, [[a, p], [mid, top]], o, 0.3, WHITE); bargeLine(m, g, [[mid, top], [b, q]], o, 0.3, WHITE); if (m.level > 1) for (const [u, y, s] of [[a, p, 1], [b, q, -1]]) { const v = u + s * 0.55; m.box(g, Math.min(u, v), Math.max(u, v), o - 0.2, o + 0.005, y - 0.3, y, WHITE, { under: true }); m.flat(g, [[u, o + 0.005, y - 0.01], [v, o + 0.005, y - 0.01], [v, o + 0.005, y + 0.4]], [0, 1, 0], WHITE); } }
const hole = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'plain', paint: DARK, frame: DARK, deep: 0.3, sill: false, step: false });

function west(m) {
  const { W, MID, TOP, EAVE, BACK, TURN } = UP, { g, s } = outward(F, 0, -1), B = F.back(0, 0), at = (o) => s * o, run = Math.hypot(MID + 0.3, TOP - EAVE), slope = (TOP - EAVE) / (MID + 0.3), eave = EAVE - 0.04 + 0.3 * slope, NB = BACK - 0.25;
  wall(m, F, { u0: 0, u1: W, top: [[0, eave], [MID, TOP - 0.06], [W, eave]], seed: 3, up: [glass(1.05, 1.5, 9.28, 9.72, { split: [] }), glass(2.55, 4.1, 8.5, 10.1, { split: [0.5], grid: [1, 2] }), glass(5.15, 5.6, 9.28, 9.72, { split: [] })], low: [glass(1.2, 3.6, 5.45, 7.4, { split: [0.25, 0.5, 0.75] }), glass(4.6, 5.9, 6.1, 7.3, { split: [0.5] })] });
  if (m.level > 1) { m.box(F, MID - 0.22, MID + 0.22, 0, 0.05, 11.0, 11.4, WHITE, { under: true }); for (let i = 0; i < 4; i++) m.box(F, MID - 0.17, MID + 0.17, 0.05, 0.055, 11.05 + i * 0.085, 11.09 + i * 0.085, DARK); }
  const ends = [at(BACK), at(0)].sort((a, b) => a - b); wall(m, g, { u0: ends[0], u1: ends[1], top: ends.map((u) => [u, EAVE - 0.03]), seed: 5, up: turn(s, [glass(-6.15, -5.15, 9.08, 9.7, { split: [], grid: [2, 2] }), glass(-2.5, -1.5, 9.05, 9.66, { split: [], grid: [2, 2] })]), low: turn(s, [hole(-7.85, -6.85, 5.3, 7.5), hole(-1.4, -0.4, 5.3, 7.4)]) });
  // the slates: gabled to the south, hipped to the north
  const knee = run, hip = (v) => TURN + ((NB - TURN) * v) / run, face = () => 0.14, sides = (k, d, edge, n) => { const lo = (v) => d * hip(v), hi = () => d * face(); slateSlope(m, k, { top: [edge > 0 ? MID : -MID, TOP], foot: [edge > 0 ? W + 0.3 : 0.3, EAVE], left: d > 0 ? lo : hi, right: d > 0 ? hi : lo, knees: [knee * 0.5], ...slates(n) }); }, E = outward(F, 0, 1);
  sides(g, s, -1, 11); sides(E.g, E.s, 1, 12); eaveBoards(m, g, ...[at(NB), at(0.14)].sort((a, b) => a - b), 0.3, EAVE, { deep: 0.16, inn: 0.3, look: WHITE, spout: WHITE });
  const r = Math.hypot(NB - TURN, TOP - EAVE); slateSlope(m, B, { top: [-TURN, TOP], foot: [-NB, EAVE], left: (v) => -MID - ((MID + 0.3) * v) / r, right: (v) => -MID + ((MID + 0.3) * v) / r, ...slates(13) });
  barges(m, F, [-0.3, EAVE], [MID, TOP + 0.02], [W + 0.3, EAVE], 0.16);
  const up = 0.04; capTiles(m, F, [MID, TURN, TOP + up], [MID, 0.12, TOP + up], { ...CAPS, seed: 3 }); capTiles(m, F, [-0.3, NB, EAVE + up], [MID, TURN, TOP + up], { ...CAPS, seed: 4 }); { const t = (TOP - CROWN.y) / (TOP - EAVE); capTiles(m, F, [MID + (MID + 0.3) * t, TURN + (NB - TURN) * t, CROWN.y + up], [MID, TURN, TOP + up], { ...CAPS, seed: 5 }); }
  downpipe(m, F, 0.25, 0.04, 5.3, EAVE - 0.25, WHITE); downpipe(m, F, W - 0.2, 0, 5.3, EAVE - 0.25, WHITE);
}

function east(m) {
  const { L, R, MID, TOP, EAVE, BACK } = EAST, B = F.back(0, 0), lower = (u) => TOP - (u < MID ? (TOP - EAVE) / (MID - L + 0.25) : (TOP - EAVE) / (R - MID + 0.25)) * Math.abs(u - MID) - 0.06, top = [[L, lower(L)], [MID, TOP - 0.06], [R, lower(R)]];
  wall(m, F, { u0: L, u1: R, top, seed: 7, up: [glass(14.3, 15.4, 11.2, 12.65, { split: [0.5], vent: [0.44, 0.44] }), glass(14.1, 15.7, 9.2, 10.05, { split: [0.33, 0.67] }), glass(12.4, 13.0, 9.1, 9.65, { split: [] }), glass(16.5, 17.1, 9.15, 9.65, { split: [] }, { paint: gloss(0xa9c4d2, 'blue') })], low: [glass(13.0, 14.2, 6.0, 7.2, { split: [0.5] }), glass(15.6, 16.8, 6.0, 7.2, { split: [0.5] })] });
  wall(m, B, { u0: -R, u1: -L, o: -BACK, top: top.map(([u, y]) => [-u, y]).reverse(), seed: 9, up: [glass(-15.9, -14.3, 9.0, 10.1, { split: [0.5] })] });
  for (const [u, way, n] of [[R, 1, 15], [L, -1, 16]]) { const { g, s } = outward(F, u, way), e = [s * BACK, s * 0].sort((a, b) => a - b); wall(m, g, { u0: e[0], u1: e[1], top: e.map((v) => [v, EAVE]), seed: n, up: way > 0 ? turn(s, [glass(-3.2, -2.2, 8.9, 9.7, { split: [0.5] }), glass(-6.6, -5.6, 8.9, 9.7, { split: [0.5] })]) : [] }); const a = s * (BACK - 0.14), b = s * 0.14, [p, q] = [Math.min(a, b), Math.max(a, b)], reach = Math.abs(MID - u); slateSlope(m, g, { top: [-reach, TOP], foot: [0.25, EAVE], left: () => p, right: () => q, ...slates(n) }); if (way > 0) eaveBoards(m, g, p, q, 0.25, EAVE, { deep: 0.16, inn: 0.26, look: WHITE, spout: WHITE }); if (way < 0 && m.level > 0.5) m.skylight(g, { u0: Math.min(s * -5.5, s * -4.75), u1: Math.max(s * -5.5, s * -4.75), mid: -reach, ridge: TOP + 0.03, o: 0.25, y: EAVE + 0.03, from: 0.2, to: 0.46 }); }
  barges(m, F, [L - 0.25, EAVE], [MID, TOP + 0.02], [R + 0.25, EAVE], 0.16); barges(m, B, [-R - 0.25, EAVE], [-MID, TOP + 0.02], [-L + 0.25, EAVE], -BACK + 0.16); capTiles(m, F, [MID, BACK - 0.12, TOP + 0.04], [MID, 0.12, TOP + 0.04], { ...CAPS, seed: 7 }); downpipe(m, F, R - 0.2, 0, 5.3, EAVE - 0.25, WHITE);
}

// Between the wings: a flat crown, slates falling from it both ways, and a small gabled bay with a tall green window.
function middle(m) {
  const A = UP.W, C = EAST.L, O = 0.5, MID = 9.0, TOP = 11.75, EAVE = 9.75, B = F.back(0, 0), nb = UP.BACK - 0.25, onHip = (y) => UP.MID + ((UP.MID + 0.3) * (UP.TOP - y)) / (UP.TOP - UP.EAVE);
  wall(m, F, { u0: A, u1: C, o: O, top: [[A, EAVE - 0.05], [A + 0.2, EAVE - 0.05], [MID, TOP - 0.06], [C - 0.2, EAVE - 0.05], [C, EAVE - 0.05]], seed: 17, up: [{ u0: 8.0, u1: 10.0, y0: 8.2, y1: 10.1, style: { split: [0.333, 0.667], grid: [1, 4] }, paint: GREEN, deep: 0.05, sill: false }], low: [glass(7.3, 8.7, 5.5, 7.45, { split: [0.5] }), glass(9.2, 10.6, 5.5, 7.45, { split: [0.5] })] });
  m.flat(F, [[onHip(CROWN.y) - 0.1, CROWN.n, CROWN.y], [12.9, CROWN.n, CROWN.y], [12.9, CROWN.s, CROWN.y], [4.9, CROWN.s, CROWN.y]], [0, 0, 1], { ...FELT, whole: true });
  slateSlope(m, F, { top: [CROWN.s, CROWN.y], foot: [O + 0.2, EAVE], left: () => A - 1.2, right: () => C + 1.2, ...slates(18) });
  for (const [u, way, n] of [[MID, -1, 19], [MID, 1, 20]]) { const { g, s } = outward(F, u, way), a = s * CROWN.s, b = s * (O + 0.14), half = 2.1; slateSlope(m, g, { top: [0, TOP], foot: [half, EAVE], left: () => Math.min(a, b), right: () => Math.max(a, b), ...slates(n) }); } bargeLine(m, F, [[MID - 2.1, EAVE], [MID, TOP + 0.02]], O + 0.16, 0.24, WHITE); bargeLine(m, F, [[MID, TOP + 0.02], [MID + 2.1, EAVE]], O + 0.16, 0.24, WHITE); capTiles(m, F, [MID, CROWN.s, TOP + 0.04], [MID, O + 0.12, TOP + 0.04], { ...CAPS, seed: 9 });
  // the north side, in one plane with the west wing's hip
  const r = Math.hypot(CROWN.n - nb, CROWN.y - UP.EAVE); slateSlope(m, B, { top: [-CROWN.n, CROWN.y - 0.015], foot: [-nb, UP.EAVE - 0.015], left: () => -12.9, right: (v) => 0.14 - onHip(CROWN.y - ((CROWN.y - UP.EAVE) * v) / r), ...slates(21) }); eaveBoards(m, B, -12.9, 0.3, -nb, UP.EAVE, { deep: 0.16, inn: 0.25, look: WHITE, spout: WHITE });
  const door = { u0: -6.9, u1: -6.0, y0: BASE + 0.05, y1: 9.75, style: 'door', leaf: 'boards', straps: false, paint: GREEN, frame: WHITE, sill: false, step: false }; wall(m, B, { u0: -C, u1: 0, o: -UP.BACK, top: [[-C, UP.EAVE - 0.03], [0, UP.EAVE - 0.03]], seed: 23, up: [glass(-10, -8.9, 9.0, 9.7, { split: [0.5] }), door, glass(-3.4, -2.4, 9.0, 9.7, { split: [0.5] })] });
  // the stair up its north side to a landing, railed in green
  const { g, s } = outward(F, 0, 1), at = (o) => s * o, lane = [at(UP.BACK - 1.15), at(UP.BACK - 0.1)].sort((a, b) => a - b); timberSteps(m, g, lane, [0.3, 5.3], [4.9, BASE], { n: m.level > 1 ? 14 : 5, rail: GREEN, side: GREEN });
  m.box(F, 4.9, 7.9, UP.BACK - 1.2, UP.BACK, BASE - 0.16, BASE, GREEN, { back: true, under: true }); tubeRail(m, F, [[4.95, UP.BACK - 1.12, BASE], [6.4, UP.BACK - 1.12, BASE], [7.85, UP.BACK - 1.12, BASE], [7.85, UP.BACK - 0.1, BASE]], { look: GREEN, mid: 0.5 }); if (m.level > 1) for (const u of [5.0, 7.8]) m.box(F, u - 0.05, u + 0.05, UP.BACK - 1.15, UP.BACK - 1.05, FOOT, BASE, GREEN, { back: true });
}

export const BOARDED_HOUSE = { 345555053: built(west, east, middle) };
