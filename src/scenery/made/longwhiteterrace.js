// The long white terrace of eight houses behind Porthcressa, Hugh Town, with its front gardens to the south and its back rooms and yards to the lane (OpenStreetMap 232764540, cream, at the east end, then 992434038 to 992434044 up the slope to the west).
// P1121 (2024), P22 (2018) and P447 (2015) look at the garden side, P24 and P1403 at the back from the air. Three cameras, every ridge, eave and step solved together with the laser survey's roofs: corners within 0 to 3.5 pixels.
// The three at the top are low, with one row of windows under the eave; the other five have two floors. Judged, as no photograph shows them near to or hedges hide them: the ground floors of the garden side but for the french window, the porches and the cream end house; where doors and windows stand in the three low fronts, of which P447 shows only dark and light; and the walls of the back rooms but for the ends P1403 shows.
// F: u from the join of the two highest houses down the slope (east), o out to the gardens (south). Heights are above mean sea level.
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import { built, gloss, mirrored, of } from '../kit/basics.js';
import { plainPot, wornStack } from '../kit/chimneys.js';
import { pipeRun, telegraphPole } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { looseHedge } from '../kit/planting.js';
import { gabledPorch, glazedLean, slabCanopy } from '../kit/porches.js';
import { slopeRib } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall } from '../kit/walls.js';
import { casement, halfDoor, sillsAt } from '../kit/windows.js';
import { boardGate, castWall } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const F = new Frame(150, -490, 0.99276, -0.12014), B = F.back(0, 0), on = (o) => { const [x, , z] = F.at(0, o, 0); return new Frame(x, z, ...F.t); };
const WHITE = of('render', 0xeceeea), CREAM = of('render', 0xe8e0c2), PALE = of('render', 0xe9e6d6), TRIM = gloss(0xf1f2ef), SILL = of('concrete', 0xd6d4cb), COPE = of('render', 0xe8e5d8), OLDCOPE = of('render', 0xddd5b6), CREST = of('concrete', 0x69665e), LEADEN = of('concrete', 0x6b6f70), POT = of('pantile', 0xc9b489), BROWN = of('boards', 0x5f4a38), BROWNROOF = of('boards', 0x7a5c43), PIPE = gloss(0xe9e9e4);
const GREYDOOR = gloss(0x5d6a72, 'grey', 150), BLUEDOOR = gloss(0x35506b, 'blue'), GREENDOOR = gloss(0x3e5a4b, 'green'), WHITEDOOR = gloss(0xe6e7e3);
// The dark slates of the lower three, the lighter mottled ones in the middle, and the browned ones at the top.
const DARK = { slate: [0x55575a, 0x5d5f61, 0x4d4f52, 0x656667], growth: [0x77735f, 0x6d6a58, 0x858068], vary: 0.14 }, MOTTLED = { slate: [0x6c6c68, 0x757570, 0x63635f, 0x7f7e78], growth: [0x8c8871, 0x7f7c68, 0xa09b82], vary: 0.2 }, BROWNED = { slate: [0x504e4b, 0x585551, 0x494744, 0x5f5b55], growth: [0x7d6c4c, 0x716750, 0x8a7040], vary: 0.15 };
const win = (u0, u1, y0, y1, split = [0.5], more) => casement(u0, u1, y0, y1, { split }, { deep: 0.1, ...more }), sash = (u0, u1, y0, y1, grid = [2, 1], more) => casement(u0, u1, y0, y1, { split: [], grid }, { make: 'sash', deep: 0.1, frame: 0.085, ...more }), door = (u0, u1, y0, y1, paint) => halfDoor(u0, u1, y0, y1, paint, { frame: TRIM, step: false });

// The roofs, from the east: ridge [o, y]; south, north: where the walls stand and the eaves end, falling 0.76 and 0.75 a metre.
const roof = (o, y, s, n) => ({ ridge: [o, y], south: [o + s - 0.2, [o + s, y - 0.76 * s]], north: [o - n + 0.2, [o - n, y - 0.75 * n]] });
const RA = roof(2.65, 12.21, 3.27, 3.39), RB = roof(2.01, 12.75, 3.31, 3.46), RC = roof(1.38, 13.12, 3.45, 3.57), RK = roof(1.0, 12.97, 3.4, 3.4), RD = roof(-0.18, 12.72, 3.7, 3.93), RE = roof(-1.55, 13.63, 3.4, 4.2);

// One house: walls with a gable at each side, slates, white gutters, sills.
function house(m, [u0, u1], { ridge, south: [os, es], north: [on_, en] }, front, back, { look = WHITE, foot, seed, slates = DARK, ends = [TRIM, TRIM], over = [0, 0], gold = 0.2 }) {
  const k = uncutWalls(m), dull = of('slate', slates.slate[0]), verge = (e) => e ?? dull;
  gabledBlock(k, F, { u0, u1, ridge, front: { o: os, eave: es }, back: { o: on_, eave: en }, foot, walls: { front: { look, holes: front }, back: { look, holes: back }, left: { look, verge: verge(ends[0]) }, right: { look, verge: verge(ends[1]) } }, over, fascia: TRIM, spout: TRIM, slates: { ...slates, grown: lichen({ ridge: gold, all: 0.1, long: u1 - u0, seed }) }, cover: dull, crest: CREST, seed });
  const lit = (l) => l.filter((h) => h.style !== 'door'); sillsAt(m, F, os, lit(front), SILL); sillsAt(m, B, -on_, lit(mirrored(back)), SILL);
  if (m.level > 1) for (const h of front) if (h.style === 'door') m.box(F, h.u0 - 0.12, h.u1 + 0.12, os - 0.02, os + 0.5, foot, h.y0, SILL, { under: true });
}
const stack = (m, u, o, foot, top, { look = COPE, half = 0.3, pots = [-0.02], wide = 0.38 } = {}) => { wornStack(m, F, [u - half, u + half, o - wide, o + wide, foot, top], { look, slump: 0 }); for (const d of pots) plainPot(m, F, u, o + d, top, { high: 0.28, look: POT }); };
const rib = (m, u, R, more) => { for (const e of [R.south[1], R.north[1]]) slopeRib(m, F, u, e, R.ridge, { look: COPE, wide: 0.28, ...more }); };
// A back room under its own gable: its ridge runs out from the house at u = mid.
const wing = (m, { mid, half, from, to, top, eave, look, slates = DARK, holes = {}, foot, seed }) => gabledCross(uncutWalls(m), F, { way: -1, mid, half, from, to, top, eave: [half + 0.14, eave], over: 0.08, foot, cover: of('slate', slates.slate[0]), fascia: TRIM, spout: TRIM, crest: CREST, barge: { look: TRIM, high: 0.14 }, seed, slates: { ...slates, grown: lichen({ ridge: 0.15, all: 0.08, long: from - to, seed }) }, walls: { low: { look, holes: holes.low }, high: { look, holes: holes.high }, end: { look, holes: holes.end } } });

function creamEnd(m) { // 232764540
  const up = (a) => sash(a, a + 0.98, 8.0, 9.4);
  house(m, [50.64, 58.18], RA, [up(50.85), up(55.3), win(51.0, 51.95, 5.6, 7.0, [0.5]), sash(55.3, 56.3, 5.5, 6.95)], [win(57.3, 57.9, 8.8, 9.6, []), win(55.25, 55.9, 8.8, 9.6, []), win(53.05, 53.95, 8.8, 9.65), win(57.4, 57.95, 6.2, 7.2, [])], { look: CREAM, foot: 3.9, seed: 3, ends: [null, TRIM], over: [0, 0.05] });
  stack(m, 57.82, 2.65, 11.4, 13.25, { half: 0.27 });
  gabledPorch(m, on(5.72), { u: 53.45, half: 1.38, out: 1.2, peak: 7.98, eave: 7.1, look: CREAM, cover: of('slate', DARK.slate[1]), tiles: CREST, foot: 4.2, front: [win(53.15, 53.6, 5.75, 6.75, [])], side: [], other: [{ o0: 0.15, o1: 0.98, y0: 5.12, y1: 6.95, style: 'door', door: GREYDOOR }] });
  wing(m, { mid: 54.3, half: 2.05, from: -0.5, to: -4.75, top: 7.95, eave: 7.02, look: CREAM, foot: 3.9, seed: 5, holes: { low: [{ ...win(-3.2, -2.2, 5.6, 6.6, []) }] } });
  pipeRun(m, F, [[57.1, 5.95, 9.72], [57.1, 5.79, 9.5], [57.1, 5.79, 4.9]], PIPE, 0.04);
  if (m.level > 1) { m.box(F, 56.52, 56.68, 5.72, 5.86, 6.95, 7.25, LEADEN, { under: true, back: true }); }
  // the cream garden wall that bends round the corner of the lane, its boarded gate, and on round the yard behind
  const wall = (line) => castWall(m, F, line, { wide: 0.3, round: 0.04, look: CREAM, cap: PALE, ends: [false, false] });
  wall([[48.4, 12.5, 5.1, 6.0], [52, 12.9, 5.0, 5.98], [55.8, 13.2, 4.9, 5.95], [57.6, 12.6, 4.8, 5.95], [58.9, 11.25, 4.8, 6.0]]); wall([[59.2, 10.2, 4.8, 6.05], [59.5, 6, 4.7, 5.95], [59.95, 1, 4.6, 5.9], [60.25, -2.9, 4.5, 5.85], [59.85, -4.6, 4.4, 5.8], [58.7, -5.8, 4.4, 5.8], [57.0, -6.4, 4.4, 5.8], [54.6, -6.8, 4.5, 5.8], [52.4, -7.1, 4.6, 5.8]]);
  const a = F.at(58.92, 11.2, 0), b = F.at(59.2, 10.25, 0), L = Math.hypot(b[0] - a[0], b[2] - a[2]), G = new Frame(a[0], a[2], (b[0] - a[0]) / L, (b[2] - a[2]) / L); if (m.level > 1) boardGate(m, G, 0, L, 0, 6.0); else m.box(G, 0, L, -0.04, 0.04, 4.6, 6.0, { ...of('boards', 0xa97f5a), whole: true }, { back: true });
  plant(m.mesh, OWN.gardens.longwhiteterrace.slice(0, m.level < 1 ? 1 : m.level > 1 ? 2 : 4), m.level); // the date palm: more rounds of fronds from afar, where each is drawn with few
  telegraphPole(m, F.at(45.5, 14.9, 0).filter((_, i) => i !== 1), 5.3, 12.1, { r: 0.1 }); if (m.level > 1) { m.mesh.bar([...F.at(45.5, 14.9, 11.95)], [...F.at(46.5, 14.9, 12.1)], 0.03, LEADEN, 5); m.box(F, 46.4, 46.85, 14.8, 15.0, 12.03, 12.15, LEADEN, { under: true, back: true }); } // the lamp on its pole by the lane
  looseHedge(m, F, [[59.1, -1.9], [58.6, -4.5]], 4.5, { high: 1.3, wide: 1.3, looks: [0x8a5a34, 0x9a6a3c, 0x74492b, 0x6f6a3a], loose: 0.7, size: 0.05, many: 1500, seed: 71 });
}
const upB = [34.2, 37.0, 39.75, 42.5, 45.3, 48.1].map((a, i) => sash(a, a + 0.88, 8.78, 10.1, i > 3 ? [2, 2] : [2, 1])), behindB = (a, w = 0.65) => win(a, a + w, 9.0, 9.95, []);
function whiteEast(m) { // 992434038
  house(m, [41.24, 50.64], RB, [...upB.slice(3), sash(42.6, 43.55, 5.9, 7.3), sash(45.0, 45.95, 5.9, 7.3), door(47.2, 48.15, 5.2, 7.2, BLUEDOOR)], [behindB(48.05), behindB(45.5), behindB(42.7), win(49.4, 50.2, 6.2, 7.2, [])], { foot: 4.2, seed: 9, ends: [null, TRIM] });
  rib(m, 50.5, RB); stack(m, 50.45, 2.01, 12.1, 13.95, { half: 0.34 }); slabCanopy(m, on(5.12), { u0: 46.4, u1: 49.0, out: 1.0, low: 7.95, top: 8.05, wall: 8.35, look: LEADEN, edge: TRIM });
  for (const u of [48.7, 42.6]) if (m.level > 0.5) m.skylight(F, { u0: u - 0.33, u1: u + 0.33, mid: 2.01, ridge: 12.75, o: -1.45, y: 10.155, from: 0.26, to: 0.5, sash: LEADEN });
  // the glazed room along the back, white framed, and the brown shed between it and the cream house's back room
  glazedLean(m, F.back(0, -1.25), { u0: -48.1, u1: -43.25, out: 3.3, y0: 5.15, dwarf: 0.45, top: 8.35, low: 7.15, wall: WHITE, look: TRIM, bays: 5, foot: 4.2 });
  gabledCross(m, F, { way: -1, mid: 50.0, half: 0.95, from: -1.5, to: -5.9, top: 7.0, eave: [1.05, 6.45], over: 0.1, foot: 4.2, cover: BROWNROOF, spout: null, crest: BROWN, lay: (g, f, { u0, u1, top, foot }) => { for (let i = 0; i < 3; i++) { const [a, b] = [i / 3, (i + 1) / 3], P = (k, up) => [top[0] + (foot[0] - top[0]) * k, top[1] + (foot[1] - top[1]) * k + up]; g.flat(f, [[u0, ...P(a, 0.03)], [u1, ...P(a, 0.03)], [u1, ...P(b, 0.05)], [u0, ...P(b, 0.05)]], [0, 0.4, 1], BROWNROOF); } }, seed: 11, walls: { low: { look: BROWN }, high: { look: BROWN }, end: { look: BROWN, holes: [door(49.55, 50.4, 4.9, 6.5, BROWN)] } } });
  for (const u of [43.2]) pipeRun(m, F, [[u, -1.3, 4.9], [u, -1.3, 9.9], [u, -1.62, 10.15], [u, -1.62, 10.85]], PIPE, 0.05);
}
function whiteWest(m) { // 992434039
  house(m, [32.38, 41.24], RB, [...upB.slice(0, 3), sash(34.2, 35.15, 6.2, 7.6), sash(38.75, 39.1, 5.6, 7.65, [1, 2]), sash(39.2, 40.1, 5.5, 7.65, [2, 2]), sash(40.2, 40.55, 5.6, 7.65, [1, 2]), sash(36.6, 37.55, 6.2, 7.6)], [behindB(39.9), behindB(37.15), behindB(34.2, 0.75), win(35.0, 35.7, 6.55, 7.15, []), win(32.75, 33.4, 6.55, 7.2, [])], { foot: 4.4, seed: 15, ends: [TRIM, null] });
  stack(m, 41.24, 2.01, 12.1, 13.9, { half: 0.3 }); pipeRun(m, F, [[38.7, -1.3, 5.2], [38.7, -1.3, 9.9], [38.7, -1.62, 10.15], [38.7, -1.62, 10.85]], PIPE, 0.05);
  wing(m, { mid: 41.0, half: 2.05, from: -1.2, to: -5.3, top: 8.95, eave: 7.5, look: WHITE, foot: 4.2, seed: 17, holes: { low: [win(-4.0, -3.0, 6.1, 7.1)], high: [] } });
}
function whiteMiddle(m) { // 992434040
  const [o, p] = [RC.south[0], 1.02], six = (a) => sash(a, a + 0.9, 8.95, 10.35, [3, 2]);
  house(m, [24.34, 32.38], RC, [six(26.0), six(30.35), sash(25.5, 26.45, 6.75, 8.15), sash(30.35, 31.3, 6.75, 8.15)], [win(30.7, 31.35, 9.65, 10.25, []), win(28.7, 29.4, 9.6, 10.25, []), win(26.7, 27.4, 9.6, 10.25, []), win(31.0, 31.8, 7.0, 8.0, [])], { foot: 4.9, seed: 21, slates: MOTTLED, gold: 0.35 });
  rib(m, 24.48, RC); rib(m, 32.24, RC); stack(m, 32.2, 1.38, 12.5, 14.15, { half: 0.34, wide: 0.5, pots: [-0.2, 0.2] });
  gabledPorch(m, on(o), { u: 28.25, half: 1.25, out: p, peak: 9.0, eave: 8.05, look: WHITE, cover: of('slate', MOTTLED.slate[0]), tiles: CREST, foot: 5.2, front: [{ ...door(27.8, 28.7, 6.12, 8.0, WHITEDOOR) }], other: [{ o0: 0.3, o1: 0.8, y0: 6.9, y1: 7.8, style: 'window' }] });
  wing(m, { mid: 27.5, half: 2.2, from: -1.95, to: -5.9, top: 8.9, eave: 7.95, look: WHITE, slates: MOTTLED, foot: 4.9, seed: 23, holes: { end: [win(26.5, 27.3, 6.6, 7.5)], low: [win(-4.4, -3.4, 6.5, 7.5)] } });
}
function stepped(m) { // 992434041: the narrow house with the gabled bay over its eave
  const o = RK.south[0], k = uncutWalls(m), [a, b, out] = [21.6, 22.86, 1.05];
  house(m, [19.2, 24.34], RK, [win(20.65, 21.7, 9.1, 10.15, [0.5]), win(20.0, 21.1, 6.9, 8.1)], [win(24.0 - 0.35, 24.2, 9.5, 10.2, []), win(22.3, 22.95, 9.5, 10.2, [])], { look: PALE, foot: 5.2, seed: 27 });
  rib(m, 19.36, RK, { wide: 0.42, up: 0.16 }); stack(m, 19.4, 0.7, 12.2, 14.2, { look: OLDCOPE, half: 0.34 }); stack(m, 24.36, 1.15, 12.3, 14.2, { look: OLDCOPE, half: 0.3 });
  gabledCross(k, F, { way: 1, mid: 23.75, half: 0.86, from: 2.75, to: o + 1.0, top: 11.52, eave: [0.98, 10.72], over: 0.08, foot: 5.2, cover: of('slate', DARK.slate[1]), slates: { ...DARK, grown: lichen({ ridge: 0.1, all: 0.08, long: 2, seed: 29 }) }, spout: null, barge: { look: TRIM, high: 0.14 }, crest: CREST, seed: 29, walls: { low: { look: PALE }, high: { look: PALE }, end: { look: PALE, holes: [win(23.42, 24.1, 9.55, 10.5, []), win(23.35, 24.2, 7.0, 8.2, [])] } } });
  // the porch in the corner beside it, its one slope falling to the west
  laidWall(k, F, { u0: a, u1: b, o: o + out - 0.1, y0: 5.2, top: [[a, 8.55], [b, 9.7]] }, { look: PALE, holes: [door(a + 0.2, a + 1.05, 6.35, 8.25, GREENDOOR)] }); laidFlank(k, F, a, -1, { o0: o, o1: o + out - 0.1, y0: 5.2, top: 8.55 }, { look: PALE });
  const top = { ...of('slate', DARK.slate[1]), whole: true }; m.flat(F, [[a - 0.15, o, 8.5], [a - 0.15, o + out, 8.5], [b, o + out, 9.87], [b, o, 9.87]], [-1.05, 0, 1.3], top); m.flat(F, [[a - 0.15, o + out, 8.36], [b, o + out, 9.72], [b, o + out, 9.9], [a - 0.15, o + out, 8.54]], [0, 1, 0], { ...TRIM, whole: true }); m.box(F, a - 0.19, a - 0.13, o, o + out, 8.36, 8.53, { ...TRIM, whole: true }, { under: true });
  pipeRun(m, F, [[22.95, o + 0.15, 10.3], [22.95, o + 1.08, 10.2], [22.95, o + 1.08, 6.2]], PIPE, 0.04);
  // the back room under a roof that goes on down from under the eave
  const [c, d, n, e] = [19.3, 22.05, RK.north[0], -3.75]; laidWall(k, B, { u0: -d, u1: -c, o: -e, y0: 5.2, top: [[-d, 8.15], [-c, 8.15]] }, { look: PALE, holes: [win(-21.1, -20.2, 6.6, 7.9)] }); for (const [u, s] of [[c, -1], [d, 1]]) laidFlank(k, F, u, s, { o0: e, o1: n, y0: 5.2, top: [[e, 8.15], [n, 9.05]] }, { look: PALE });
  m.flat(F, [[c - 0.1, n, 9.2], [d + 0.1, n, 9.2], [d + 0.1, e - 0.15, 8.16], [c - 0.1, e - 0.15, 8.16]], [0, -0.6, 1], { ...of('slate', DARK.slate[2]), whole: true }); m.box(F, c - 0.1, d + 0.1, e - 0.2, e - 0.12, 8.0, 8.18, { ...TRIM, whole: true }, { under: true, back: true });
}
const low = (a, w = 0.95) => win(a, a + w, 8.35, 9.55), lowBack = (a, w = 0.7) => win(a, a + w, 8.35, 9.1, []);
function lowEast(m) { // 992434042
  house(m, [9.64, 19.2], RD, [low(12.2), door(14.0, 14.9, 7.35, 9.35, BLUEDOOR), low(15.7), low(17.6, 0.9)], [lowBack(17.2), lowBack(15.0), lowBack(13.55), lowBack(12.35)], { look: PALE, foot: 5.4, seed: 33, slates: BROWNED, ends: [null, TRIM], gold: 0.3 });
  stack(m, 9.64, -0.18, 12.1, 13.75, { look: OLDCOPE, half: 0.34 });
  // the two low houses' big back room, as high as their eaves, its roof running into theirs
  const more = { mid: 9.55, half: 2.15, from: -2.15, to: -8.75, top: 11.1, eave: 9.55, look: PALE, foot: 5.4, seed: 35, slates: BROWNED, holes: { end: [win(9.1, 10.0, 7.5, 8.7)], low: [win(-7.2, -6.4, 7.7, 8.6, [])], high: [win(-7.4, -6.4, 7.7, 8.7)] } }; wing(m, more);
}
function lowWest(m) { // 992434043
  house(m, [0.2, 9.64], RD, [low(7.0), door(4.9, 5.8, 7.6, 9.55, GREENDOOR), low(2.9), low(1.2, 0.85)], [lowBack(4.9), lowBack(1.4)], { look: PALE, foot: 5.9, seed: 39, slates: BROWNED, ends: [TRIM, null], gold: 0.3 });
}
function top(m) { // 992434044
  house(m, [-5.4, 0.2], RE, [win(-4.5, -3.5, 9.4, 10.6), door(-2.75, -1.85, 8.75, 10.75, GREYDOOR), win(-1.3, -0.3, 9.4, 10.6)], [win(-2.3, -1.6, 9.2, 9.95, []), win(-1.1, -0.4, 9.2, 9.95, [])], { look: PALE, foot: 7.0, seed: 45, slates: BROWNED, gold: 0.35 });
  rib(m, 0.06, RE); stack(m, 0.1, -1.35, 12.9, 14.65, { look: of('render', 0xb9a98a), half: 0.34 });
  wing(m, { mid: -4.3, half: 0.98, from: -4.55, to: -9.2, top: 11.35, eave: 10.55, look: PALE, slates: BROWNED, foot: 7.4, seed: 47, holes: { high: [win(-7.6, -6.7, 9.0, 10.0)], end: [] } });
}
export const LONG_WHITE_TERRACE = { 232764540: built(creamEnd), 992434038: built(whiteEast), 992434039: built(whiteWest), 992434040: built(whiteMiddle), 992434041: built(stepped), 992434042: built(lowEast), 992434043: built(lowWest), 992434044: built(top) };
