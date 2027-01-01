// Four houses behind the east side of the Park, Hugh Town, seen from the air (P92 from the south, P24 from over the harbour) and from the Park (P365, P112; P205 for the white stack).
// P: the granite house on the end of the Riviera's row, hipped, with a low slated wing (OpenStreetMap 992434245). L: the low L of slates behind the Riviera (232960435). R: the slated house that runs back from behind the gabled house by the Masonic Hall (992434232). T: the flat-roofed rooms behind the square house (992434240).
// Roofs and heights are the laser survey's, and both photographs agree with them. Seen: the granite end of P with one sash and the two stacks, its pale south side with small dark openings under the eave, which slopes are dark and which pale, the white stack, R's pale south gable and west side.
// Judged: every other window and door, all of R's east side and L's walls, which no photograph shows. They are kept plain and few.
// Heights are above mean sea level; u runs along each house's own long side, o out from it.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { gutter, pipe } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { chimneyPot, wornStack } from '../kit/chimneys.js';
import { flatRoom } from '../kit/porches.js';
import { hippedRoof } from '../kit/roofs.js';
import { forkedPalm } from '../kit/planting.js';
import { gabledBlock, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, sills } from '../kit/windows.js';

const FOOT = 3.9, WHITE = gloss(0xeceeec), BLACK = gloss(0x1c1d1f, 'black'), LIMED = of('render', 0xdedcd2), CREAM = of('render', 0xd6ceb9), PALE = of('render', 0xc4bba6), DULL = of('render', 0xb3ac9f), CREST = of('concrete', 0x6a665c), LEAD = of('concrete', 0x5c5f62), POT = of('concrete', 0x8f4b34), BUFF = of('concrete', 0xc0ab84), SOOT = of('concrete', 0x2b2a29);
const GREY = { slate: [0x66645f, 0x6e6b65, 0x5d5b57, 0x75716a], growth: [0x8a7a56, 0x7e7357, 0x96835a, 0x736c58] }, DARK = { slate: [0x44474b, 0x4b4e52, 0x3d4044, 0x525458], growth: [0x6a6550, 0x5f5d4f, 0x746c50, 0x58574d] }, FAWN = { slate: [0x86806f, 0x8f8876, 0x7b7565, 0x979079], growth: [0xa08f63, 0x93865f, 0xab9868, 0x877d62] }, BROWN = { slate: [0x655c55, 0x6d645c, 0x5c544e, 0x756b61], growth: [0x857355, 0x796b53, 0x8f7b56, 0x6e6453] }, GREEN = { slate: [0x5a6360, 0x626b67, 0x525b58, 0x6a726c], growth: [0x77795f, 0x6e725c, 0x828262, 0x666b5a] };
const GRANITE = { tones: hexes([0x9b907f, 0x938977, 0xa59a88, 0x8a8172, 0xa49072, 0x988d7d, 0x918777]), look: of('squared', 0x9b8d7b), mortar: of('concrete', 0x8f8475), high: [0.16, 0.32], long: [0.26, 0.85], joint: 0.007, rag: 0.026, vary: 0.11, swell: 0.014 };
const plain = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.1, ajar: false, sill: false, ...more });
const shut = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'plank', paint: gloss(0x55605f), frame: WHITE, step: false, deep: 0.1 });
const cover = (kind) => ({ ...of('slate', kind.slate[0]), whole: true });
// A plain block under one ridge, its slates laid one by one close to.
const block = (m, f, kind, more, seed) => gabledBlock(m, f, { foot: FOOT, over: [0.06, 0.06], cover: cover(kind), slates: { slate: kind.slate, growth: kind.growth, grown: lichen({ ridge: 0.35, all: 0.1, seed }), wide: 0.3, gauge: 0.21 }, crest: CREST, seed, ...more });

// ---- P: the granite house

const W0 = new Frame(0, 0, 1, 0), P = new Frame(398.9, -521.2, 0.9933, -0.116), K = new Frame(410.4, -522.8, 0.9984, -0.057), A = 0.35, E = 11.9, S = 0.3, N = -4.9, MEET = -4.17;
function endHouse(m) {
  const near = m.level > 2, fine = m.level > 1, top = 9.98, W = [boxSash(-3.55, -2.75, 7.8, 9.42, 2, { paint: WHITE, deep: 0.09 })];
  // its west end, as P365 and P112 show it above the shrubs: granite, one sash, dark under a deep eave; it stands proud of the Riviera's front
  const end = wallFlank(m, P, A, -1, { o0: MEET, o1: S, y0: FOOT, top, holes: W, ...(fine ? { stone: GRANITE } : { look: GRANITE.look }) }); sills(m, end.g, end.holes);
  wallRear(m, P, { u0: A, u1: 1.3, o: MEET, y0: FOOT, top: [[A, top], [1.3, top]], look: GRANITE.look }); wallFlank(m, P, 1.3, -1, { o0: N, o1: MEET, y0: 8.4, top, look: GRANITE.look });
  // the south side, pale, with small dark openings high up (P92); below them it is judged
  wallFlank(m, P, E, 1, { o0: N, o1: S, y0: FOOT, top, look: CREAM });
  const south = new Frame(...(([x, , z]) => [x, z])(P.at(0, S, 0)), ...P.t); m.wall(south, { u0: A, u1: E, y0: FOOT, top: [[A, top], [E, top]], look: CREAM, holes: [plain(2.4, 3.1, 8.55, 9.4), plain(5.5, 6.1, 8.75, 9.45), plain(8.1, 8.75, 8.7, 9.45), plain(2.2, 3.2, 5.2, 6.5), shut(5.4, 6.3, 4.25, 6.3), plain(8.0, 9.0, 5.2, 6.5)] });
  wallRear(m, P, { u0: 1.3, u1: E, o: N, y0: FOOT, top: [[1.3, top], [E, top]], look: DULL, holes: [plain(9.3, 10.1, 8.0, 9.1)] });
  hippedRoof(m, P, { u0: A, u1: E, o0: S, o1: N, R: [[2.95, -2.3], [9.4, -2.3]], top: 11.72, eave: 10.04, over: 0.4, ...GREY, grown: lichen({ ridge: 0.3, all: 0.12, left: 0.5, seed: 4 }), wide: 0.3, gauge: 0.21, fascia: BLACK, hips: CREST, seed: 11 });
  if (near) { pipe(m, end.g, 4.05, 0.02, 4.4, 9.8, WHITE); } else if (fine) m.pipe(end.g, 4.05, 0, 4.4, 9.8, WHITE);
  // the big stack on its west hip, a cap gold with lichen; the other at the east end of the ridge, a dark cowl on its pot
  const CAP = of('concrete', 0xb08f3f); wornStack(m, P, [0.8, 1.35, -2.45, -1.4, 10.2, 12.42], { look: of('concrete', 0x8f8877) }); m.box(P, 0.73, 1.42, -2.52, -1.33, 12.24, 12.6, CAP, { back: true }); if (near) for (const o of [-2.2, -1.65]) chimneyPot(m, P, 1.07, o, 12.56, 0.16, SOOT, 0.11);
  wornStack(m, P, [10.45, 11.0, -3.6, -2.55, 10.2, 12.4], { look: of('concrete', 0x8b8375), pots: [[10.72, -3.07, 0.42]], clay: SOOT });
  // the low wing beyond
  block(m, K, BROWN, { u0: 0, u1: 7.2, ridge: [-1.8, 7.95], front: { o: 0.25, eave: [0.45, 6.52] }, back: { o: -3.85, eave: [-4.05, 6.52] }, walls: { front: { look: CREAM, holes: [plain(1.6, 2.4, 5.1, 6.0), shut(3.5, 4.3, 4.2, 6.1), plain(5.4, 6.3, 5.1, 6.0)] }, back: { look: DULL, holes: [plain(3.2, 4.0, 5.2, 6.0)] }, right: { look: CREAM, holes: [] } } }, 21);
  // the great clump of cabbage palms in the bed before it, which hides its west end from the Park (P365, and P92 from above)
  for (const [at, fork, heads] of [[[388.2, -520.6], 6.2, [[388.3, -520.6, 9.1, 2.1], [387.8, -519.3, 8.5, 2.1], [388.9, -521.4, 8.1, 1.9], [387.1, -521.2, 7.5, 1.9], [387.0, -520.0, 6.9, 1.8]]], [[388.9, -519.7], 5.7, [[388.9, -519.1, 8.9, 2.1], [388.6, -517.9, 7.9, 2.0], [389.9, -518.7, 7.7, 1.9], [390.0, -520.2, 7.2, 1.9], [388.2, -518.4, 6.7, 1.8]]]]) forkedPalm(m, W0, { at, foot: 4.0, fork, r: 0.17, heads, kind: 'darkcrown', afar: 0x55603a });
}

// ---- L: the low slated L behind the Riviera

const L = new Frame(404.2, -550.5, 0.9477, -0.319), Q = new Frame(417.8, -543.6, -0.3217, -0.9468);
function low(m) {
  block(m, L, FAWN, { u0: 0.3, u1: 10.6, ridge: [3.0, 8.4], front: { o: 5.45, eave: [5.6, 6.85] }, back: { o: 0.35, eave: [0.2, 6.82] }, walls: { front: { look: DULL, holes: [plain(1.6, 2.5, 5.2, 6.2), shut(3.6, 4.4, 4.2, 6.1)] }, back: { look: DULL, holes: [plain(2.0, 3.0, 5.3, 6.4), plain(6.4, 7.4, 5.3, 6.4)] }, left: { look: PALE, holes: [] }, right: { look: PALE, holes: [] } } }, 31);
  // the wing south of it, twice as wide and nearly flat, of darker slates: u runs north here, o out to the east
  block(m, Q, DARK, { u0: -3.9, u1: 6.9, over: [0.06, 0], ridge: [-3.15, 7.38], front: { o: -0.35, eave: [-0.2, 6.88] }, back: { o: -5.95, eave: [-6.1, 6.88] }, walls: { front: { look: DULL, holes: [plain(-2.6, -1.6, 5.3, 6.3), shut(0.5, 1.4, 4.3, 6.2), plain(3.4, 4.4, 5.3, 6.3)] }, back: { look: DULL, holes: [] }, left: { look: PALE, holes: [] } } }, 37);
  wornStack(m, L, [5.9, 6.65, 4.0, 4.75, 7.0, 10.05], { look: LIMED, pots: [[6.28, 4.38, 0.55]], clay: POT, r: 0.13 });
}

// ---- R: the house that runs back from the street

const R = new Frame(454.5, -543, 0.9751, -0.2216);
function behindHall(m) {
  const g = R.across(4.5, 0, 1), LONG = 13.4; // g: u runs back (north) along the east side, o out to the east
  block(m, g, GREEN, { u0: 0, u1: LONG, over: [0.08, 0], ridge: [-2.1, 10.95], front: { o: 0, eave: [0.15, 9.55] }, back: { o: -4.5, eave: [-4.65, 9.45] }, walls: { left: { look: PALE, holes: [] }, right: { look: PALE, holes: [] }, back: { look: LIMED, holes: [plain(3.0, 3.9, 7.5, 8.7), plain(8.4, 9.3, 7.5, 8.7)] }, front: { look: PALE, holes: [plain(2.4, 3.3, 7.5, 8.7), plain(6.2, 7.1, 7.5, 8.7), plain(10.0, 10.9, 7.5, 8.7), plain(2.4, 3.4, 5.5, 6.7), shut(6.1, 7.1, 5.1, 7.1)] } } }, 41);
}

// ---- T: the flat-roofed rooms behind the square house

const T = new Frame(428.8, -536.3, 0.99, -0.14);
function rooms(m) {
  const b = (u0, u1, o0, o1, top, look, holes, sides, felt) => flatRoom(m, T, u0, u1, o0, o1, FOOT, top, look, holes, sides, felt);
  b(0, 3.0, 0, 5.15, 7.68, DULL, [], [plain(-3.2, -2.2, 5.6, 6.7)], of('concrete', 0x6a6259)); b(3.0, 5.9, -2.2, 5.15, 7.7, DULL, [plain(-4.6, -3.6, 5.6, 6.7)], [], of('concrete', 0x9a9c9a));
  // the small raised bit at their north end, under a sheet that slopes to the back
  gabledBlock(m, T, { u0: 2.3, u1: 4.98, ridge: [-6.3, 9.1], front: { o: -5.15, eave: [-5.1, 8.95] }, back: { o: -7.45, eave: [-7.55, 8.75] }, foot: FOOT, over: [0.06, 0.06], walls: Object.fromEntries(['left', 'right', 'front', 'back'].map((k) => [k, { look: DULL, holes: k === 'back' ? [plain(2.9, 3.8, 7.2, 8.3)] : [] }])), cover: { ...LEAD, whole: true }, seed: 51 });
}

export const PARK_BEHIND = { 992434245: built(endHouse), 232960435: built(low), 992434232: built(behindHall), 992434240: built(rooms) };
