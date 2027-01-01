// The campsite's stone building at Troy Town, St Agnes, read from P1648 (April 2025, from across the field to the north-east) and P98 (from the air, from the south-west), with the laser survey.
// N: the gable with the door, u from the corner by the hedge to the corner on the field, o out to the north-east. Heights are metres over mean sea level.
// Judged: the side under the hedge, where the roof runs out over an open strip, and the far gable's lower half, behind shrubs in both. The wheelie bin is left out.
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, of, turnedAt } from '../kit/basics.js';
import { leafMound } from '../kit/planting.js';
import { solarPanels } from '../kit/roofs.js';
import { blockwork, gabledBlock, hungSlates, laidFlank, laidWall } from '../kit/walls.js';
import { looseStone } from '../kit/yardwalls.js';

const N = new Frame(-2417.19, 1895.08, -0.6253, -0.7804), LONG = 9.9, MID = 3.28, R = 13.17, K = 0.522, IN = 1.43, OUT = 7.28, CLAD = 11.0, FOOT = 7.7, G = 8.35, box = edged(0.008);
const WHITE = gloss(0xeceded), GREY = gloss(0x7b7f86, 'grey', 130), PALE = of('boards', 0xb9b4a8), BLACK = gloss(0x1b1c1f, 'black'), GLASS = gloss(0x6c7378, 'blue', 25), POST = of('boards', 0x5b5347);
const SHUT = of('boards', 0x3d372f), STONE = { worn: { high: [0.13, 0.3], long: [0.25, 0.75], slips: 0.6, joint: 0.026, out: 0.018, cell: 0.1, pale: 0.35, fit: true, tones: [0x9c917d, 0x8b806e, 0xaba08c, 0x7b7262, 0xa39880, 0x948671, 0xb3a995].map(lin), mortar: of('concrete', 0x8d8371), far: of('coursed', 0x968b77) } }, UNSEEN = { worn: { ...STONE.worn, cell: 0.35 } };
const DARK = [0x37383c, 0x3b3c40, 0x343539, 0x3e3f43].map((h) => [lin(h), 0.25]), roof = (u) => R - K * Math.abs(u - MID);
const WINDOW = { u0: 2.18, u1: 4.07, y0: 9.55, y1: 10.78, style: null, deep: 0.12 }, DOOR = { u0: 4.71, u1: 5.61, y0: 8.48, y1: 10.8, style: null, deep: 0.12 }, HIGH = [[1.75, 3.25], [5.35, 6.95]];

function building(m) {
  const g = N.across(0, 0, 1), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = 0.1, E = OUT + 0.06;
  gabledBlock(m, g, { u0: 0, u1: LONG, ridge: [MID, R], front: { o: OUT, eave: [E + 0.08, roof(E + 0.08)] }, back: { o: L + 0.15, eave: [L, roof(L)] }, foot: FOOT, walls: {}, over: [0.22, 0.22], cover: of('slate', 0x8b9096), slates: { slate: [0x8b9097, 0x989da3, 0x7e838a, 0xa2a6ab, 0x878a8e], growth: [0xa08f45, 0x8f8a68, 0xb29a40], grown: lichen({ ridge: 0.5, all: 0.06, seed: 8 }), wide: 0.3, gauge: 0.24, thick: 0.014 }, crest: of('concrete', 0xa08c3c), fascia: WHITE, spout: WHITE, seed: 2 });
  // gables: coursed rubble to the eaves, dark slates hung above it over a pale board
  const ends = [[N, (u) => u, [WINDOW, DOOR], STONE, 3], [N.back(0, -LONG), (u) => -u, [], UNSEEN, 8]];
  for (const [f, to, holes, stone, seed] of ends) {
    const span = (a, b) => [Math.min(to(a), to(b)), Math.max(to(a), to(b))], [a, b] = span(IN, OUT), [p, q] = span(L + 0.06, OUT + 0.04), line = [L + 0.06, MID, OUT + 0.04].map((u) => [to(u), roof(u) - 0.07]).sort((x, y) => x[0] - y[0]);
    laidWall(m, f, { u0: a, u1: b, y0: FOOT, top: [[a, CLAD + 0.03], [b, CLAD + 0.03]] }, { ...stone, holes: some ? holes : [] }, 1, seed); m.wall(f, { u0: p, u1: q, o: -0.02, y0: CLAD - 0.06, top: line, look: of('slate', 0x35363a) });
    hungSlates(m, f, { u0: p, u1: q, y0: CLAD, y1: R - 0.07, holes: [], seed, lip: 0.06, size: [0.25, 0.165], uneven: 0.12, vary: 0.08, tones: DARK, hung: of('slate', 0x38393d), under: line }); if (some) m.box(f, p, q, 0, 0.085, CLAD - 0.06, CLAD + 0.012, PALE, { under: true, back: true });
    for (const s of [-1, 1]) { const u = s > 0 ? OUT + 0.14 : L, h = roof(u); m.flat(f, [[to(MID), 0.225, R + 0.01], [to(u), 0.225, h + 0.01], [to(u), 0.225, h - 0.12], [to(MID), 0.225, R - 0.12]], [0, 1, 0], { ...of('boards', 0x6b6d70), whole: true }); if (fine) m.flat(f, [[to(MID), 0, R - 0.1], [to(u), 0, h - 0.1], [to(u), 0.225, h - 0.1], [to(MID), 0.225, R - 0.1]], [0, 0, -1], of('boards', 0x55575a)); }
  }
  // the wall on the field, two dark lights high up in it, and the wall set back under the other slope behind its posts
  laidFlank(m, N, OUT, 1, { o0: -LONG, o1: 0, y0: FOOT, top: roof(OUT) - 0.1 }, { ...STONE, holes: some ? HIGH.map(([a, b]) => ({ u0: -b, u1: -a, y0: 9.95, y1: 10.86, style: null, deep: 0.05 })) : [] }, 11); laidFlank(m, N, IN, -1, { o0: -LONG, o1: 0, y0: FOOT, top: roof(IN) - 0.1 }, UNSEEN, 14);
  m.flat(N, [[L + 0.1, 0, roof(L + 0.1) - 0.12], [IN, 0, roof(IN) - 0.12], [IN, -LONG, roof(IN) - 0.12], [L + 0.1, -LONG, roof(L + 0.1) - 0.12]], [0, 0, -1], of('boards', 0x4a443c)); m.box(N, L + 0.1, L + 0.24, -LONG, 0, roof(L) - 0.28, roof(L) - 0.1, POST, { under: true, back: true }); for (let i = 0; i < 4; i++) { const o = -0.12 - i * 3.2; m.box(N, L + 0.1, L + 0.24, o - 0.14, o, FOOT, roof(L) - 0.2, POST, { back: true }); }
  solarPanels(m, g, { u0: 0.7, u1: 9.1, top: [MID - 0.35, roof(MID - 0.35) + 0.02], foot: [L + 0.35, roof(L + 0.35) + 0.02], across: 8, down: 1, lift: 0.09, cells: gloss(0x10131a, 'navy', 60) });
  m.mesh.bar(N.at(MID + 0.1, -LONG + 0.5, R - 0.1), N.at(MID + 0.1, -LONG + 0.5, R + 0.62), 0.03, { ...WHITE, whole: true }, fine ? 6 : 3); if (fine) m.mesh.bar(N.at(MID + 0.1, -LONG + 0.5, R + 0.6), N.at(MID + 0.28, -LONG + 0.5, R + 0.72), 0.025, WHITE, 5);
  if (!some) return;
  for (const [a, b] of HIGH) m.flat(N, [[OUT - 0.045, -a, 9.9], [OUT - 0.045, -b, 9.9], [OUT - 0.045, -b, 10.9], [OUT - 0.045, -a, 10.9]], [1, 0, 0], SHUT);
  m.flat(N, [[WINDOW.u0, -0.1, WINDOW.y0], [WINDOW.u1, -0.1, WINDOW.y0], [WINDOW.u1, -0.1, WINDOW.y1], [WINDOW.u0, -0.1, WINDOW.y1]], [0, 1, 0], GLASS); m.flat(N, [[DOOR.u0, -0.1, FOOT], [DOOR.u1, -0.1, FOOT], [DOOR.u1, -0.1, DOOR.y1], [DOOR.u0, -0.1, DOOR.y1]], [0, 1, 0], GREY);
  if (!fine) return;
  // the window's three lights, the grey door in its white frame with what hangs on it, the long low step
  const P = (u0, u1, y0, y1, o = -0.03, look = WHITE, k = -0.1) => box(m, N, u0, u1, k, o, y0, y1, look); for (const u of [2.18, 2.77, 3.40, 4.0]) P(u, u + 0.07, WINDOW.y0, WINDOW.y1); P(2.18, 4.07, 10.72, 10.78); P(2.18, 4.07, 9.55, 9.62); P(2.1, 4.13, 9.44, 9.56, 0.07); P(DOOR.u0, DOOR.u0 + 0.07, DOOR.y0, DOOR.y1); P(DOOR.u1 - 0.05, DOOR.u1, DOOR.y0, DOOR.y1); P(DOOR.u0, DOOR.u1, DOOR.y1 - 0.06, DOOR.y1, -0.03, of('boards', 0x4f5053)); P(DOOR.u0 + 0.07, DOOR.u1 - 0.05, 10.04, 10.08, -0.08, of('boards', 0x53565b)); P(4.98, 5.32, 9.76, 10.1, 0.06, gloss(0x1a2140, 'navy', 180)); P(4.8, 5.0, 9.8, 9.86, 0.0, BLACK); P(5.14, 5.28, 10.28, 10.46, -0.085, of('render', 0x45484c));
  box(m, N, 4.62, OUT + 0.05, 0, 0.42, FOOT, 8.47, of('concrete', 0x8b806c)); if (near) for (let i = 0; i < 9; i++) looseStone(m, turnedAt(N, 4.8 + i * 0.31, 0.36, 0.1 * (i % 3)), 8.15, { l: 0.33, w: 0.26, h: 0.28 }, of('concrete', [0x978c79, 0x857b69, 0xa69b88][i % 3]), i + 2);
  { const u = 1.7, y = 11.7; box(m, N, u - 0.1, u + 0.1, 0.05, 0.085, y - 0.1, y + 0.1, of('concrete', 0x4b4c50)); box(m, N, u - 0.065, u + 0.065, 0.08, 0.09, y - 0.065, y + 0.065, of('render', 0x232427)); }
}

// At its far corner on the field: a low pen of bare blocks with a notice on it, on a concrete apron; the evergreen shrub at the near corner; rough growth on the bank by the hedge.
const SPRIG = [0x3c5230, 0x4a6238, 0x2f4427, 0x587045].map((c) => of('render', c)), WILD = [0x5f6f38, 0x7a6a44, 0x4e6230, 0x8a6f52, 0x6f7f45].map((c) => of('render', c));
function corner(m) {
  const at = (u, o, y) => { const [x, , z] = N.at(u, o, 0); return [x, z, y]; };
  leafMound(m, at(7.85, -0.55, G - 0.1), 0.62, 1.75, { looks: SPRIG, many: 1300, size: 0.07, core: 0.8, loose: 1.6, seed: 5 }); for (const [u, o, r, h, s] of [[0.5, 0.9, 0.9, 2.3, 2], [-0.6, 2.2, 1.3, 2.2, 6], [1.7, 1.7, 1.0, 1.0, 9], [0.9, 3.6, 1.5, 1.1, 12], [3.0, 2.3, 0.9, 0.55, 15]]) leafMound(m, at(u, o, G - 0.1), r, h, { looks: h > 2 ? SPRIG : WILD, many: 700, size: 0.08, core: 0.8, loose: 1.6, seed: s });
  if (m.level < 1) return; const wall = (f, a, b, o, top) => blockwork(m, f, { u0: a, u1: b, o, y0: FOOT, top: [[a, top], [b, top]] }, { look: of('concrete', 0x8d877a) });
  for (const [u0, u1, o0, o1] of [[OUT, 9.12, -10.72, -10.5], [8.9, 9.12, -13.0, -10.72]]) { const x = [u0, u1, o0, o1]; wall(N, x[0], x[1], x[3], 9.32); wall(N.back(0, x[2]), -x[1], -x[0], 0, 9.32); const r = N.across(x[1], 0, -1); m.flat(N, [[x[0], x[3], 9.32], [x[1], x[3], 9.32], [x[1], x[2], 9.32], [x[0], x[2], 9.32]], [0, 0, 1], of('concrete', 0xa39d90)); wall(r, x[2], x[3], 0, 9.32); wall(N.across(x[0], 0, 1), -x[3], -x[2], 0, 9.32); }
  m.box(N, OUT, 9.7, -10.5, -7.6, FOOT, G + 0.05, of('concrete', 0xaaa496)); if (m.level < 2) return; box(m, N, 8.3, 8.66, -10.5, -10.48, 9.0, 9.27, gloss(0xe8eaec)); const [x, , z] = N.at(7.5, -10.6, 0); m.mesh.lathe({ x, z, sides: 12, rings: [0, 0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8, 3.14].map((a) => [0.16 * Math.sin(a) + 0.001, 9.48 - 0.16 * Math.cos(a)]), ...gloss(0xd8b634, 'cream', 120) });
}

// The bank of brambles between the two fields and what flowers along it and along the dry wall behind the building: three-cornered leek, white in April.
const BRIAR = [0x7a6044, 0x8a7350, 0x66703a, 0x566834, 0x6f5638, 0x927c58].map((c) => of('render', c)), LEEK = [0x5b7f3a, 0x6c9146, 0x4c6d30].map((c) => of('render', c)), FLOWER = of('render', 0xf1f2ea);
function banks(m) {
  if (m.level < 1) return; const at = (u, o, y) => { const [x, , z] = N.at(u, o, 0); return [x, z, y]; }, luck = (i) => (Math.sin(i * 12.9898) * 43758.5453) % 1, c = (i) => Math.abs(luck(i));
  for (let i = 0; i < 20; i++) { const u = -2.6 + i * 1.62, t = (u + 3) / 33, o = 39 + 3 * t, y = 8.55 - 0.95 * t; leafMound(m, at(u, o + 0.3 * (c(i) - 0.5), y), 1.0 + 0.3 * c(i + 3), 0.75 + 0.5 * c(i + 7), { looks: BRIAR, many: 420, size: 0.08, core: 0.8, loose: 2, afar: BRIAR, seed: i + 1 }); if (m.level > 1) for (let k = 0; k < 2; k++) leafMound(m, at(u + 0.8 * k + 0.4 * c(i + k), o + 1.15 + 0.6 * c(i * 2 + k), y - 0.1), 0.55 + 0.2 * c(i + k * 5), 0.42, { looks: LEEK, flowers: 0.42, flower: FLOWER, petal: 0.055, many: 420, size: 0.07, core: 0.7, loose: 2, seed: i * 3 + k }); }
  for (let i = 0; i < 17; i++) { const o = -12.5 - i * 1.95, u = 7.7 + 0.5 * c(i + 20); leafMound(m, at(u, o, 7.95), 0.75 + 0.35 * c(i + 5), 0.5 + 0.35 * c(i + 9), { looks: LEEK, flowers: 0.35, flower: FLOWER, petal: 0.055, many: 420, size: 0.07, core: 0.72, loose: 2, afar: LEEK, seed: i + 60 }); }
}

// 1427612213, out on the field, is on the map alone: the survey has level grass there, P1648 shows open lawn, and in P98 a big white tent stands about there.
export const TROYTOWN_CAMPSITE = { 233985221: built(building, corner, banks), 1427612213: built() };
