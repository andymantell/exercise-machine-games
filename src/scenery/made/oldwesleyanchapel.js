// The Old Wesleyan Chapel, Garrison Lane, Hugh Town: a square block of squared granite under a low hipped roof, round-headed windows in white surrounds on two floors, its door in the middle of the east front behind a small tarred yard (OpenStreetMap 232762425).
// P1403 and P24 look at the east front and the north side from over the harbour, P92 and P22 at the south side and the roof from the air, P44 and P1121 at the west and north from the Garrison. Seven photos and the laser survey's roof in one solve: corners within about 2 pixels, the windows agree within 0.1 to 0.4 m.
// Judged, as no photograph shows them: the lower window at the right of the south side, which the row hides; the west side but for its one upper window; what the doors and the board are like close to. The writing on the board is too small to read and is left off.
// N, E, S, W: the four walls, u from left to right as one stands before them. Heights are above mean sea level.
import { ashlar } from '../kit.js';
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { noticeBoard, pipeRun } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { hippedRoof } from '../kit/roofs.js';
import { archBand, archedSash, roundArch } from '../kit/windows.js';

const C = [208.299, -537.655], [HALF, DEEP] = [7.283, 5.963], c = Math.cos(0.0629), s = Math.sin(0.0629), FOOT = 3.3, EAVE = 12.07, TOP = 15.82;
const wall = (u, o, t) => new Frame(C[0] + u * c - o * s, C[1] + u * s + o * c, ...t); // u east, o south of the middle
const S = wall(-HALF, DEEP, [c, s]), N = wall(HALF, -DEEP, [-c, -s]), E = wall(HALF, DEEP, [s, -c]), W = wall(-HALF, -DEEP, [-s, c]), [LONG, WIDE] = [2 * HALF, 2 * DEEP];
const WHITE = gloss(0xf0f0ec), PAINT = of('render', 0xe9e6dd), MAROON = gloss(0x5a2b27, 'red'), IRON = gloss(0x35383a, 'black'), TAR = of('slate', 0x595650), HIP = of('concrete', 0xa9853f), REVEAL = of('concrete', 0xb9b2a4);
const STONE = { tones: hexes([0x9a8c77, 0xa29480, 0x91836f, 0xa08e74, 0x958a7b, 0x8b7f6e, 0xa6967d, 0x98876d]), look: of('squared', 0x988a75), mortar: of('concrete', 0x8c8172), high: [0.25, 0.37], long: [0.4, 1.15], joint: 0.0075, rag: 0.012, split: 0.12, swell: 0.008, rough: 0.008, vary: 0.2 };
const SLATES = { slate: [0x555a5f, 0x5d6267, 0x4e5358, 0x646869], growth: [0x8c7a55, 0x7c725a, 0x9a8150], grown: lichen({ ridge: 0.3, all: 0.08, long: LONG, seed: 5 }), vary: 0.18 };

const window = (u, foot, top) => roundArch({ c: u, r: 0.49, foot: foot + 0.1, spring: top - 0.63 }), up = (u) => window(u, 9.33, 11.55), low = (u) => window(u, 5.65, 7.95);
const DOOR = { c: 6.0, y0: 4.0, top: 6.66 }, FAN = roundArch({ c: DOOR.c, r: 0.54, foot: 6.72, spring: 7.1 }), DOORHOLE = { u0: DOOR.c - 0.54, u1: DOOR.c + 0.54, y0: DOOR.y0, y1: DOOR.top, style: 'door', leaf: 'panel', paint: MAROON, frame: WHITE, sill: false, step: false, deep: 0.16 };
const SIDES = [[N, LONG, [4.83, 9.23].flatMap((u) => [up(u), low(u)])], [E, WIDE, [up(2.73), up(5.96), up(9.08), low(2.68), low(8.98)]], [S, LONG, [4.73, 9.83].flatMap((u) => [up(u), low(u)])], [W, WIDE, [up(7.13), up(2.9), low(7.13), low(2.9)]]];

function walls(m) {
  const k = uncutWalls(m), fine = m.level > 1, gaps = (p) => (m.level > 2 ? p : roundArch({ ...p, steps: 4 })).holes;
  for (const [i, [f, long, list]] of SIDES.entries()) {
    const arches = f === E ? [...list, FAN] : list;
    ashlar(k, f, { u0: 0, u1: long, y0: FOOT, top: [[0, EAVE - 0.02], [long, EAVE - 0.02]], holes: [...(m.level < 1 ? [] : arches.flatMap(gaps)), ...(f === E ? [DOORHOLE] : [])].sort((p, q) => p.u0 - q.u0) }, { ...STONE, seed: 3 + i * 17 });
    for (const [j, p] of list.entries()) { archedSash(m, f, p, fine ? -0.14 : 0.03, { look: WHITE, reveal: REVEAL, frame: 0.06, seed: i * 31 + j * 7, ...(f === S ? { bars: [0.5], meet: (p.spring - p.foot) / (p.top - p.foot), bar: 0.045 } : { bars: [0.33, 0.67], rails: [0.25, 0.75], bar: 0.03 }) }); archBand(m, f, p, { wide: f === W ? 0.1 : 0.16, look: PAINT, out: 0.06 }); }
  }
  archedSash(m, E, FAN, fine ? -0.14 : 0.03, { look: WHITE, reveal: REVEAL, bars: [], meet: 0, fan: 3, frame: 0.06, seed: 91 }); archBand(m, E, FAN, { wide: 0.14, look: PAINT, sill: 0, out: 0.06 });
  if (!fine) return;
  for (const u of [DOOR.c - 0.68, DOOR.c + 0.54]) m.box(E, u, u + 0.14, 0, 0.06, DOOR.y0, 6.72, PAINT); m.box(E, DOOR.c - 0.85, DOOR.c + 0.85, 0, 0.5, FOOT, DOOR.y0, of('concrete', 0x8d8577), { under: true });
  noticeBoard(m, E, 8.18, 9.2, 5.05, 5.52, { doors: 1, o: 0.02, wood: 0x8c2f2a, papers: [[0.1, 0.08, 0.34, 0.3, 0xe9e6dc], [0.54, 0.1, 0.34, 0.28, 0xdcd6c6]] });
  pipeRun(m, N, [[13.7, 0.2, 11.85], [13.7, 0.07, 11.6], [13.7, 0.07, 3.6]], IRON, 0.045); pipeRun(m, N, [[0.25, 0.2, 11.85], [0.25, 0.07, 11.6], [0.25, 0.07, 3.6]], IRON, 0.045); pipeRun(m, S, [[14.3, 0.2, 11.85], [14.3, 0.07, 11.6], [14.3, 0.07, 3.8]], IRON, 0.045); pipeRun(m, W, [[11.7, 0.2, 11.85], [11.7, 0.07, 11.6], [11.7, 0.07, 3.8]], IRON, 0.045);
}
const roof = (m) => hippedRoof(m, S, { u0: 0, u1: LONG, o0: 0, o1: -WIDE, R: [[HALF - 1.36, -DEEP], [HALF + 1.36, -DEEP]], top: TOP, eave: EAVE, over: 0.13, ...SLATES, wide: 0.3, gauge: 0.21, seed: 11, fascia: gloss(0xd9d7cf), bed: TAR, hips: HIP });
export const OLD_WESLEYAN_CHAPEL = { 232762425: built(walls, roof) };
