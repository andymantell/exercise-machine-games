// The terrace of four above the slip at Old Town, St Mary's, stepping up the slope and back from the road house by house (OpenStreetMap 993655867, 993655866, 233134945 and 993655865, from the south), and the white
// house with the slate roof north of them (233134977). Read from P536 (straight on, 2013), P240, P1115 and P1650, solved together with the laser survey; the map's outlines of the terrace lie 2.5 m too far north along it.
// K: u runs along the terrace from its south end, o out to the sea; C the same for the white house. Heights are above mean sea level, those of one house of the terrace as at the lowest, each of the others UP higher.
// Judged, as no photograph found shows them: the backs, with the low wing the map and the survey have behind each house, the doors in the sides of the front lean-tos, the north gable's plain wall.
import { built, gloss, of, raised } from '../kit/basics.js';
import { brickStack, pipe, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, pantiles, slated } from '../recipes.js';
import { casement, sillsAt } from '../kit/windows.js';
import { bargeLine, eaveBoards } from '../kit/roofs.js';
import { levelBoards } from '../kit/walls.js';
import { eaveGutter, pipeRun } from '../kit/fittings.js';
import { grow } from '../kit/planting.js';
import { lin } from '../looks.js';

export const K = new Frame(1386.23, -197.353, 0.4271, 0.9042), C = new Frame(1401.15, -162.142, 0.4059, 0.9139);
const STEPS = [[0, 0, 0], [7.53, 1.09, 0.69], [15.06, 2.24, 1.35], [22.61, 3.38, 2.05]]; // each house: how far along, back and up

const RENDER = of('render', 0xf0ebe0), BACKS = of('render', 0xdedad0), OLDBOARD = of('boards', 0x625c57), UPVC = gloss(0xf0f1ef), FASCIA = gloss(0xdcdcd8), DARK = gloss(0x2b2a29, 'black'), MORTAR = of('concrete', 0xc4bfb2);
const TILES = { clay: [0x5e5044, 0x52463d, 0x685748, 0x59493b], growth: [0x8d6d35, 0x7f6534, 0x94794a, 0x7a694a], grown: lichen({ ridge: 0.6, all: 0.2 }), under: 0x26211c, wide: 0.29, gauge: 0.33 }, CREST = of('pantile', 0x8f6f38);
const PAINTED = [0xe9e5da, 0xe3dfd2, 0xeeebe2, 0xdcd6c6, 0xe6e2d6, 0xb39a76].map((c) => of('concrete', c)), STAINED = of('concrete', 0x4b463f);
const W = 7.53, END = 7.9, RO = -3.55, TOP = 12.24, EAVE = 9.97, FRONT = 0.33, BACK = -7.1, FALL = (TOP - EAVE) / (FRONT - RO), FOOT = 3.6, at = (o) => TOP - FALL * Math.abs(o - RO);
const LEAN = [2.12, 6.84, 8.22], LW = 2.58, LF = 1.95, low = (o) => LEAN[2] + ((LEAN[1] - LEAN[2]) * o) / LEAN[0];

const light = (a, b, c, d, split, vent) => casement(a, b, c, d, { split, vent }, { frame: 0.08, deep: 0.04 });
function house(m, f, wing) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = f.across(0, 0, -1), R = f.across(END, 0, 1), B = f.back(0, 0), list = (l) => (some ? l : []);
  const ups = [light(1.14, 2.22, 8.37, 9.72, [], [0.72]), light(4.6, 5.68, 7.99, 9.72, [], [0.775])], wide = light(4.02, 6.2, 4.95, 7.05, [0.5], [0.82, 0.82]);
  // the front: render below, the upper floor hung with dark old boards; the party walls' ends stand white at each side
  const head = EAVE - 0.06; m.wall(f, { u0: 0, u1: END, y0: FOOT, top: [[0, 7.1], [END, 7.1]], look: RENDER, holes: [wide] }); for (const [a, b] of [[0, 0.37], [W - 0.1, END]]) m.wall(f, { u0: a, u1: b, y0: 7.1, top: [[a, head], [b, head]], look: RENDER });
  levelBoards(m, f, { u0: 0.35, u1: W - 0.08, o: 0.05, y0: 7.04, y1: head, holes: ups, look: OLDBOARD, high: 0.155, seed: 3 + f.x % 7 });
  if (some) { m.flat(f, [[0.35, 0, 7.04], [W - 0.08, 0, 7.04], [W - 0.08, 0.07, 7.04], [0.35, 0.07, 7.04]], [0, 0, -1], DARK); for (const [u, s] of [[0.35, -1], [W - 0.08, 1]]) m.flat(f, [[u, 0, 7.04], [u, 0.07, 7.04], [u, 0.07, head], [u, 0, head]], [s, 0, 0], OLDBOARD); }
  if (fine) { // the bars low in the tall lights, ledges, and the white board over the wide window
    const bar = (a, b, y, o = 0.0) => m.box(f, a, b, o - 0.02, o + 0.055, y - 0.045, y + 0.045, UPVC, { under: true }); bar(4.64, 5.64, 8.4, 0.03); bar(4.06, 6.16, 5.76, -0.02); m.box(f, 3.96, 6.3, 0.0, 0.12, 7.05, 7.15, UPVC, { under: true }); sillsAt(m, f, 0.05, ups, UPVC);
  }
  // the gables and the back
  const gable = [[BACK, at(BACK) - 0.05], [RO, TOP - 0.05], [0, at(0) - 0.05]], turned = gable.map(([o, y]) => [-o, y]).reverse(); m.wall(L, { u0: BACK, u1: 0, y0: FOOT, top: gable, look: RENDER }); m.wall(R, { u0: 0, u1: -BACK, y0: FOOT, top: turned, look: RENDER });
  const rear = [light(-6.7, -5.6, 8.4, 9.6, [], [0.72]), light(-3.0, -1.9, 8.4, 9.6, [], [0.72]), light(-6.9, -5.3, 6.0, 7.1, [0.5], [0.7, 0.7])]; m.wall(B, { u0: -END, u1: 0, o: -BACK, y0: FOOT, top: [[-END, head], [0, head]], look: BACKS, holes: list(rear) });
  // the roof
  const a = -0.07, b = END + 0.06, far = BACK - FRONT; pantiles(m, f, { u0: a, u1: b, top: [RO, TOP - 0.03], foot: [FRONT, EAVE - 0.03], ...TILES, seed: 11 + f.x }); pantiles(m, f, { u0: a, u1: b, top: [RO, TOP - 0.03], foot: [far, EAVE - 0.03], ...TILES, seed: 5 + f.x });
  if (near) ridge(m, f, a, b, RO, TOP + 0.05, FALL, CREST, { r: 0.1 }); else m.box(f, a, b, RO - 0.1, RO + 0.1, TOP - 0.05, TOP + 0.07, CREST, { back: true });
  const edge = [[far, EAVE], [RO, TOP], [FRONT, EAVE]].map(([o, y]) => [o, y - 0.08]); if (some) { bargeLine(m, L, edge, 0.06, 0.12, DARK); bargeLine(m, R, edge.map(([o, y]) => [-o, y]).reverse(), 0.05, 0.12, DARK); }
  eaveBoards(m, f, a + 0.03, b - 0.03, FRONT - 0.06, EAVE - 0.05, { deep: 0.2, inn: 0.3, look: FASCIA, spout: UPVC }); eaveBoards(m, f, a + 0.03, b - 0.03, far + 0.06, EAVE - 0.05, { deep: 0.2, inn: 0.3, look: FASCIA, spout: UPVC, way: -1 });
  if (some) pipeRun(m, f, [[W - 0.5, FRONT, EAVE - 0.16], [W - 0.34, 0.2, EAVE - 0.24], [W - 0.12, 0.13, EAVE - 0.42], [W - 0.12, 0.13, 4.9]], UPVC);
  if (fine) pipeRun(m, f, [[0.62, -0.12, at(-0.12) - 0.05], [0.62, -0.1, at(-0.12) + 0.2], [0.55, -0.04, at(-0.12) + 0.36]], UPVC, 0.042); // the vent low on the slope
  // the stack, its bricks painted white and the paint coming off, under a stained slab
  brickStack(m, f, { u: 4.4, o: RO, y0: 11.55, y1: 13.17, w: 0.76, l: 0.76, bricks: PAINTED, mortar: MORTAR, pots: 0, foot: 0.42 + (TOP - 11.55) - 0.3, footing: MORTAR, seed: 2 + f.x }); if (some) m.box(f, 3.96, 4.84, RO - 0.44, RO + 0.44, 13.17, 13.33, STAINED, { under: true, back: true }); if (fine) { const [x, , z] = f.at(4.4, RO, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.13, 13.3], [0.12, 13.43], [0.17, 13.45], [0.15, 13.52], [0.01, 13.55]], ...DARK }); }
  lean(m, f, L, some, fine, near); behind(m, f, wing, some);
}
// the lean-to before each house: a store with a slit of a window to the front, its door to the side
function lean(m, f, L, some, fine, near) {
  const S = f.across(LW, 0, 1), slit = light(0.98, 1.92, 6.16, 6.58, [], [0]), door = { u0: -1.55, u1: -0.7, y0: 4.9, y1: 6.95, style: 'door', leaf: 'boards', straps: false, paint: UPVC, frame: UPVC, deep: 0.06, sill: false, step: false };
  m.wall(f, { u0: 0, u1: LW, o: LF, y0: FOOT, top: [[0, low(LF) - 0.05], [LW, low(LF) - 0.05]], look: RENDER, holes: some ? [slit] : [] }); m.wall(L, { u0: 0, u1: LF, y0: FOOT, top: [[0, low(0) - 0.05], [LF, low(LF) - 0.05]], look: RENDER }); m.wall(S, { u0: -LF, u1: 0, y0: FOOT, top: [[-LF, low(LF) - 0.05], [0, low(0) - 0.05]], look: RENDER, holes: some ? [door] : [] });
  pantiles(m, f, { u0: -0.02, u1: LW + 0.09, top: [0.02, LEAN[2] - 0.03], foot: [LEAN[0], LEAN[1] - 0.03], ...TILES, grown: lichen({ ridge: 0.1, all: 0.2 }), seed: 31 + f.x }); if (!some) return;
  m.box(f, 0.0, LW + 0.05, 0.04, 0.17, LEAN[2] - 0.05, LEAN[2] + 0.06, MORTAR, { under: true, back: true }); sillsAt(m, f, LF, [slit], UPVC); const drop = [[0, low(0) - 0.08], [LEAN[0] - 0.02, low(LEAN[0]) - 0.08]]; bargeLine(m, S, drop.map(([o, y]) => [-o, y]).reverse(), 0.05, 0.14, FASCIA); bargeLine(m, L, drop, 0.01, 0.14, FASCIA);
  m.box(f, 0, LW + 0.06, LF, LEAN[0] - 0.03, LEAN[1] - 0.2, LEAN[1] - 0.05, FASCIA, { under: true }); eaveGutter(m, f, 0, LW + 0.06, LEAN[0] - 0.02, LEAN[1] - 0.05, UPVC); if (fine) pipeRun(m, f, [[LW - 0.07, LEAN[0] + 0.03, LEAN[1] - 0.12], [LW - 0.07, LF + 0.06, LEAN[1] - 0.3], [LW - 0.07, LF + 0.06, 4.9]], UPVC);
}
// the low wing at the back, its roof falling away from the house
function behind(m, f, [wide, deep], some) {
  const o = BACK - deep, B = f.back(0, 0), L = f.across(0.05, 0, -1), R = f.across(wide, 0, 1), hi = 8.0, lo = 7.35; m.wall(B, { u0: -wide, u1: -0.05, o: -o, y0: FOOT, top: [[-wide, lo], [-0.05, lo]], look: BACKS }); m.wall(L, { u0: o, u1: BACK, y0: FOOT, top: [[o, lo], [BACK, hi]], look: BACKS });
  m.wall(R, { u0: -BACK, u1: -o, y0: FOOT, top: [[-BACK, hi], [-o, lo]], look: BACKS, holes: some ? [light(7.9, 8.8, 5.9, 6.9, [], [0.7])] : [] }); pantiles(m, f, { u0: -0.02, u1: wide + 0.1, top: [BACK, hi + 0.02], foot: [o - 0.15, lo - 0.01], ...TILES, seed: 41 }); if (some) eaveBoards(m, f, 0, wide + 0.08, o - 0.1, lo - 0.04, { look: FASCIA, spout: UPVC, way: -1, inn: 0.1 });
}
const nth = (i, wing = [2.3, 4.2]) => { const [u, back, up] = STEPS[i], [x, , z] = K.at(u, -back, 0), f = new Frame(x, z, ...K.t); return raised(up, (m) => house(m, f, wing)); };

// ---- the white house: one floor under a steep new roof, with two roof windows to the sea
const CL = 10.17, CR = [-2.6, 12.36], CF = [0.13, 10.22], CB = [-7.2, 9.98], WHITE = of('render', 0xf7f4ec), GABLE = of('render', 0xe2ded4), SLATES = { slate: [0x6f7a82, 0x737e86, 0x6b767e], growth: [0x7c827f], grown: () => 0.04, vary: 0.07, thick: 0.014, wide: 0.28, gauge: 0.21 }, RED = of('pantile', 0xb0765a);
function white(m) {
  const some = m.level > 0.5, fine = m.level > 1, f = C, L = f.across(0, 0, -1), R = f.across(CL, 0, 1), B = f.back(0, 0), foot = 6.4, front = (CR[1] - CF[1]) / (CF[0] - CR[0]), rear = (CR[1] - CB[1]) / (CR[0] - CB[0]), back = -7.0, yb = CR[1] - rear * (CR[0] - back), yf = CR[1] + front * CR[0];
  const panes = (a, b, split) => casement(a, b, 8.12, 9.22, { split, grid: [1, 2] }, { frame: 0.07, deep: 0.1 }), wins = [panes(1.8, 3.38, [0.5]), panes(4.82, 5.42, []), panes(7.56, 8.18, [])];
  m.wall(f, { u0: 0, u1: CL, y0: foot, top: [[0, yf - 0.08], [CL, yf - 0.08]], look: WHITE, holes: some ? wins : [] }); sillsAt(m, f, 0, wins, WHITE);
  const top = [[back, yb - 0.06], [CR[0], CR[1] - 0.05], [0, yf - 0.06]]; m.wall(L, { u0: back, u1: 0, y0: foot, top, look: GABLE }); m.wall(R, { u0: 0, u1: -back, y0: foot, top: top.map(([o, y]) => [-o, y]).reverse(), look: GABLE });
  m.wall(B, { u0: -CL, u1: 0, o: -back, y0: foot, top: [[-CL, yb - 0.06], [0, yb - 0.06]], look: GABLE });
  slated(m, f, { left: () => -0.1, right: () => CL + 0.14, top: [CR[0], CR[1] - 0.03], foot: [CF[0], CF[1] - 0.03], ...SLATES, seed: 3 }); slated(m, f, { left: () => -0.1, right: () => CL + 0.14, top: [CR[0], CR[1] - 0.03], foot: [CB[0], CB[1] - 0.03], ...SLATES, seed: 8 });
  if (m.level > 2) ridge(m, f, -0.1, CL + 0.14, CR[0], CR[1] + 0.05, front, RED, { r: 0.1 }); else m.box(f, -0.1, CL + 0.14, CR[0] - 0.1, CR[0] + 0.1, CR[1] - 0.05, CR[1] + 0.07, RED, { back: true });
  const line = [[CB[0], CB[1] - 0.06], [CR[0], CR[1] - 0.06], [CF[0], CF[1] - 0.06]]; if (some) { bargeLine(m, L, line, 0.08, 0.16, UPVC); bargeLine(m, R, line.map(([o, y]) => [-o, y]).reverse(), 0.12, 0.16, UPVC); }
  eaveBoards(m, f, -0.08, CL + 0.12, CF[0], CF[1] - 0.04, { look: UPVC, spout: UPVC, inn: 0.13, deep: 0.19 }); eaveBoards(m, f, -0.08, CL + 0.12, CB[0], CB[1] - 0.04, { look: UPVC, spout: UPVC, way: -1, inn: 0.2 }); if (!fine) return;
  for (const u of [3.22, 8.14]) m.skylight(f, { u0: u, u1: u + 0.72, mid: CR[0], ridge: CR[1], o: CF[0], y: CF[1], from: 0.27, to: 0.74 });
  m.box(L, back, 0, 0, 0.012, 9.55, 9.59, of('render', 0xaaa79e), { under: true }); m.lamp(f, 0.5, 0, 9.55, UPVC); m.box(f, 9.5, 9.85, 0, 0.05, 8.57, 8.73, gloss(0x8c8a84, 'grey'), { under: true });
}

export const OLD_TOWN_TERRACE = { 993655867: built(nth(0)), 993655866: built(nth(1)), 233134945: built(nth(2)), 993655865: built(nth(3, [4.6, 3.9])), 233134977: built(white) };
