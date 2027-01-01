// Behind the Town Hall in Hugh Town: a block of flats with a cream gable on the lane, a white cottage with a red door built on to the hall's wall, and an old stone store under a patched red roof.
// Read from P1598, P1599 and P1600, and from the air from P24 (the flats' front), P22 and P92 (the backs), all in one solve with the laser survey (photo-tools/house).
// A: the flats, u from their east end to the lane, o out to the north. B: the cottage, u from the lane to the hall, o out to the hall's street. C: the store, u from its south gable northwards, o out to the lane. Metres over mean sea.
// Judged, not seen: the flats' east end, their way in and the wing behind beyond its roof; the cottage's back wall; that the store's roof is tiles and not sheets; what is under the clear sheet.
import { Frame } from '../parts.js';
import { brickStack, corrugated, door, shiplap } from '../kit.js';
import { lichen } from '../recipes.js';
import OWN from './own.gen.js';
import { plant } from '../garden.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { coursedStack, drumCowl, plainPot } from '../kit/chimneys.js';
import { aerial } from '../kit/fittings.js';
import { leafMound } from '../kit/planting.js';
import { cementedTiles } from '../kit/roofs.js';
import { GREY_RUBBLE, PAINTED_RUBBLE, gabledBlock, gabledCross, hungSlates, laidWall, leanBlock } from '../kit/walls.js';
import { boxSash, lightPane } from '../kit/windows.js';
import { raisedBed } from '../kit/yardwalls.js';

const A = [364.5, -509.26, -1, 0], B = [342.37, -506.91, -0.8692, -0.4945], C = [338.63, -495.41, 0.3952, -0.9186];
const WHITE = gloss(0xf1f2f0), BLACK = gloss(0x24262a, 'black'), GREY = gloss(0x8d9294, 'grey'), SLATE_SILL = of('slate', 0x42464b), LINE = of('slate', 0x4b4f52);

// The flats
const LA = 17.81, D = 9.43, CREAM = { look: of('render', 0xded9d2) }, BLOCK = { look: of('coursed', 0x8c857b), tones: hexes([0x8f887d, 0x827b72, 0x9a9287, 0x777068, 0x958b7c, 0xa39a8d]), high: [0.16, 0.3], long: [0.22, 0.62], split: 0.35, joint: 0.007, rough: 0.01, rag: 0.02, mortar: of('render', 0xa9a295) };
const FLAT_COVER = of('slate', 0x8b8780), FLAT_SLATE = { slate: [0x8a8680, 0x94908a, 0x7f7c77, 0x8f8b82], growth: [0xa08a58, 0x9a8350, 0xb0a07a, 0x8e8468], wide: 0.3, gauge: 0.2, vary: 0.16, grown: lichen({ ridge: 0.75, all: 0.12, long: LA, seed: 4 }) };
const pane = (u0, u1, y0, y1, split = [], vent, more) => lightPane(u0, u1, y0, y1, WHITE, { style: { split, ...(vent && { vent: [vent, vent] }) }, frame: 0.07, ledge: SLATE_SILL, ...more });
function flats(m) {
  const f = new Frame(...A), fine = m.level > 1;
  const up = [pane(0.75, 2.5, 7.8, 9.1, [0.33]), pane(4.3, 6.75, 7.8, 9.1, [0.24, 0.76]), pane(9.3, 11.1, 7.8, 9.1, [0.5], 0.68), pane(12.45, 13.4, 8.15, 9.05), pane(14.9, 16.45, 7.8, 9.1, [0.67])];
  const low = [pane(0.5, 2, 5.4, 6.5, [0.33]), pane(9.5, 11.1, 5.2, 6.5, [0.5], 0.68), pane(12.5, 13.4, 5.4, 6.4), pane(14.8, 16.6, 5.2, 6.5, [0.67])];
  const side = (y0, y1) => pane(-5.63, -3.78, y0, y1, [0.58], 0.72);
  gabledBlock(m, f, { u0: 0, u1: LA, ridge: [-D / 2, 11.53], front: { o: 0, eave: [0.35, 9.39] }, back: { o: -D, eave: [-D - 0.3, 9.41] }, foot: 4.0, cover: FLAT_COVER, slates: FLAT_SLATE, crest: of('concrete', 0x9f8d72), over: [0.08, 0.08], barge: { look: BLACK, high: 0.11 }, fascia: WHITE, spout: GREY, seed: 5, walls: {
    front: { stone: BLOCK, holes: [...up, ...low] },
    back: { ...CREAM, holes: [pane(15.55, 16.55, 8, 8.95, [0.5]), pane(12.15, 12.85, 8.1, 8.9), pane(8.8, 9.8, 8, 8.95, [0.5]), pane(6.05, 6.95, 8, 8.95, [0.5]), pane(15.45, 16.65, 5.55, 6.6, [0.5])] },
    left: CREAM, right: { ...CREAM, holes: [side(8, 9.1), side(5.45, 6.6)] } } });
  // slates hung between the upper windows, and black boards below three of them
  for (const [a, b, n] of [[2.5, 4.3, 3], [6.75, 9.3, 8]]) hungSlates(m, f, { u0: a + 0.02, u1: b - 0.02, y0: 7.72, y1: 9.1, holes: [], seed: n, size: [0.25, 0.2], uneven: 0.1, tones: [[0x6b7278, 0.4], [0x747b80, 0.35], [0x636a70, 0.25]].map(([c, n]) => [of('slate', c).color, n]), hung: of('slate', 0x6b7277) });
  for (const [a, b] of [[0.6, 2.05], [9.3, 11.1], [14.75, 16.6]]) { m.box(f, a, b, 0, 0.03, 6.58, 7.7, BLACK, { under: true }); shiplap(m, f, { o: 0.032, y0: 6.58, y1: 7.7, span: () => [a, b] }, of('render', 0x2c2e31), { high: 0.14, thick: 0.014, seed: a }); }
  m.box(f, 0.6, 2.05, 0, 0.03, 4.1, 5.32, BLACK, { under: true });
  // the lower part in front, under a slope of dark slates
  leanBlock(m, f, { u0: 2.3, u1: 9.35, o0: 0, o1: 3.4, top: [0.01, 7.75], foot: [3.62, 6.65], base: 4.0, slates: { slate: [0x3f4348, 0x474b50, 0x383c41], growth: [0x5a5c57, 0x63665e] }, spout: WHITE, fascia: WHITE, seed: 12, walls: { left: { stone: BLOCK }, right: { stone: BLOCK }, long: { stone: BLOCK, holes: [pane(4.3, 6.5, 5.25, 6.25, [0.25, 0.75])] } } });
  // the wing behind: only its roof and the head of its gable are seen
  gabledCross(m, f, { way: -1, mid: 3.58, half: 1.62, from: -6.2, to: -13.3, top: 11.0, eave: [1.78, 9.1], foot: 4.2, cover: FLAT_COVER, slates: { ...FLAT_SLATE, grown: lichen({ ridge: 0.2, all: 0.1, long: 7, seed: 2 }) }, crest: of('concrete', 0x8b8375), barge: { look: WHITE, high: 0.14 }, spout: GREY, over: 0.1, seed: 17, walls: { low: CREAM, high: CREAM, end: CREAM } });
  const bk = f.back(0, 0); m.pipe(bk, -17.3, D + 0.04, 4.3, 9.3, GREY); m.pipe(f, 9.15, 3.44, 4.1, 6.55, WHITE);
  if (!fine) return;
  const g = f.across(LA, 0, 1); for (const o of [-5.0, -4.3, -3.7, -2.3]) for (const q of [g]) { const s = Math.abs(q.at(o, 0, 0)[2] - f.at(LA, o, 0)[2]) < 0.01 ? 1 : -1; m.box(q, s * o - 0.045, s * o + 0.045, 0, 0.012, 9.64, 9.73, of('render', 0x4a4845), { under: true }); }
  aerial(m, f, LA - 0.5, -D / 2, 11.5, 1.0, -1);
}

// The cottage
const LB = 8.3, RB = [-2.97, 9.43], BACK = -5.3, LIMED = { ...PAINTED_RUBBLE, look: of('coursed', 0xe7e8e6) }, COT_COVER = of('slate', 0x7c7871), COT_SLATE = { slate: [0x7b7873, 0x858179, 0x706d68, 0x8a867e], growth: [0x97917f, 0xa29b88, 0x8a8674], wide: 0.24, gauge: 0.15, vary: 0.2, grown: lichen({ ridge: 0.15, all: 0.14, long: LB, seed: 6 }) };
const SILL = of('concrete', 0x8f8b82), RED = gloss(0x8a2b25, 'red'), sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { ledge: SILL, deep: 0.09, frame: 0.08 });
const DOOR = { u0: 3.62, u1: 4.64, y0: 4.1, y1: 5.96, style: null, sill: false, deep: 0.12 };
function cottage(m) {
  const f = new Frame(...B), near = m.level > 2;
  gabledBlock(m, f, { u0: 0, u1: LB, ridge: RB, front: { o: 0, eave: [0.14, 7.73] }, back: { o: BACK, eave: [-5.48, 7.41] }, foot: 3.9, cover: COT_COVER, slates: COT_SLATE, crest: of('slate', 0x6d6a65), over: [0.05, 0], barge: { look: LINE, high: 0.07 }, spout: gloss(0xd9dad6), seed: 21, walls: {
    front: { stone: { ...LIMED, high: [0.2, 0.36], long: [0.3, 0.8], split: 0.15, rag: 0.012, rough: 0.007, swell: 0.012 }, block: of('render', 0xe9eae8), holes: [sash(2.0, 2.92, 6.46, 7.34), sash(5.45, 6.37, 6.46, 7.34), sash(1.96, 2.92, 4.82, 5.8), sash(5.45, 6.37, 4.82, 5.8), DOOR] },
    back: { look: of('render', 0xe3e2dc) }, left: { stone: { ...LIMED, swell: 0.05, rough: 0.024, rag: 0.08, split: 0.5 } }, right: { look: of('render', 0xdddcd6) } } });
  door(m, f, -DOOR.deep, { ...DOOR, kind: 'panel', look: RED });
  // the slates run on down at the back of its farther half
  leanBlock(m, f, { u0: 3.05, u1: LB, o0: BACK, o1: -6.32, top: [-5.4, 7.47], foot: [-6.48, 6.66], base: 4.3, slates: COT_SLATE, over: [0.06, 0], spout: GREY, fascia: WHITE, seed: 27, walls: { left: { look: of('render', 0xe6e5e0) }, long: { look: of('render', 0xe3e2dc) } } });
  // a band of black along the foot of the walls
  for (const [a, b] of [[0, 3.56], [4.7, LB]]) m.box(f, a, b, 0, 0.05, 3.9, 4.5, BLACK, { back: false });
  brickStack(m, f, { u: 0.29, o: -2.97, y0: 9.15, y1: 10.72, w: 0.55, l: 1.02, bricks: [0x6e4035, 0x5f3830, 0x7a4a3c, 0x50322d].map((c) => of('render', c)), mortar: of('render', 0xa89f92), pots: 0, foot: 0.5, footing: of('render', 0xb9b5ab), seed: 9 });
  m.mesh.lathe({ x: f.at(0.29, -2.97, 0)[0], z: f.at(0.29, -2.97, 0)[2], sides: near ? 10 : 5, rings: [[0.3, 10.7], [0.16, 10.86], [0.05, 10.88]], ...of('render', 0xd3cfc5) });
  drumCowl(m, f, 0.29, -2.97, 10.8, of('render', 0x3b3835), { look: gloss(0x3a3d3f, 'black'), wide: 0.38 });
  for (const [a, b] of [[RB, [-0.02, 7.86]], [RB, [-5.4, 7.53]], [[-5.4, 7.53], [-6.4, 6.8]]]) m.flat(f, [[LB - 0.03, a[0], a[1] - 0.02], [LB - 0.03, b[0], b[1] - 0.02], [LB - 0.03, b[0], b[1] + 0.17], [LB - 0.03, a[0], a[1] + 0.17]], [-1, 0, 0], of('concrete', 0xb9bab4));
  // a clear plastic sheet over the yard between it and the store
  const S = { u0: 3.1, u1: 6.1, o0: -6.5, y0: 6.42, o1: -8.5, y1: 6.12 }; corrugated(m, f, S, gloss(0xd9dcda), { pitch: 0.076, vary: 0.04, hollow: 0.12, under: of('render', 0xb9bdbb), seed: 4 });
  for (const u of [S.u0 + 0.06, (S.u0 + S.u1) / 2, S.u1 - 0.06]) { m.box(f, u - 0.04, u + 0.04, S.o1 + 0.04, S.o1 + 0.12, 4.3, S.y1 - 0.02, of('boards', 0xb7b2a6), { back: true }); if (m.level > 1) m.box(f, u - 0.03, u + 0.03, S.o1, S.o0, S.y1 - 0.1, S.y1 - 0.02, of('boards', 0xb7b2a6), { under: true, back: true }); }
}

// The store
const OLD = { tones: hexes([0x6c6660, 0x7e7871, 0x5b5651, 0x8a847b, 0x736c63, 0x979187, 0x625c54]), look: of('rubble', 0x746d65), mortar: of('render', 0x8b857a), high: [0.11, 0.3], long: [0.14, 0.52], split: 0.6, rag: 0.05, rough: 0.02, swell: 0.03, joint: 0.01 };
const CLAY = [0x9a5745, 0x8e4d3d, 0xa5654f, 0x85493b, 0xa9705c], PALE = [0xbfb3a0, 0xcabfae, 0xb3a48e, 0xc9b7a0, 0xad8f78];
// Pale cement over the tiles along the ridge and in patches down from it, more of it towards the cottage's end.
const smeared = (u, v) => Math.min(1, 0.95 * Math.exp(-((v / 0.5) ** 2)) + Math.max(0, 0.5 * Math.sin(u * 1.5 + 1) * Math.sin(u * 0.6 + v * 1.7)) + 0.1 + 0.25 * Math.max(0, (u - 2.6) / 1.9) * Math.max(0, 1 - v));
const OLD_TILES = { clay: CLAY, cement: PALE, smeared, far: [0x9b5840, 0xb8aa92] };
function store(m) {
  const f = new Frame(...C), fine = m.level > 1, near = m.level > 2;
  gabledBlock(m, f, { u0: 0, u1: 4.5, ridge: [-1.85, 7.88], front: { o: 0, eave: [0.1, 6.54] }, back: { o: -3.7, eave: [-3.82, 6.52] }, foot: 4.1, cover: of('pantile', 0x9c6b54), lay: (m, f, p) => cementedTiles(m, f, { ...p, ...OLD_TILES }), crest: of('concrete', 0xb3a894), over: [0.03, 0.04], barge: { look: of('concrete', 0x9b907f), high: 0.07 }, spout: null, seed: 31, walls: { front: { stone: OLD }, back: { stone: OLD }, left: { stone: OLD }, right: { stone: OLD } } });
  if (!near) cementedTiles(m, f, { u0: 0, u1: 4.5, top: [-1.85, 7.915], foot: [0.12, 6.575], ...OLD_TILES });
  const s = f.across(0, 0, -1), k = Math.abs(s.at(1, 0, 0)[0] - f.at(0, 1, 0)[0]) < 0.01 ? 1 : -1; // its south wall runs on to the west
  const W = [k * -5.3, k * -3.7].sort((p, q) => p - q), wallFrom = (g, u0, u1, o, top, seed) => laidWall(m, g, { u0, u1, o, y0: 4.1, top: [[u0, top], [u1, top]] }, { stone: OLD }, 1, seed);
  wallFrom(s, W[0], W[1], 0, 6.68, 41); wallFrom(s.back(0, 0), -W[1], -W[0], 0.4, 6.68, 42); m.flat(f, [[0, -5.3, 6.68], [0.4, -5.3, 6.68], [0.4, -3.7, 6.68], [0, -3.7, 6.68]], [0, 0, 1], OLD.look); m.flat(f, [[0, -5.3, 4.1], [0.4, -5.3, 4.1], [0.4, -5.3, 6.68], [0, -5.3, 6.68]], [0, -1, 0], OLD.look);
  // the stump of a wall beyond its roof, stonecrop all over its top
  const T = { u0: 4.5, u1: 6.42, o: -1.35, y: 6.4 }, n = f.across(T.u1, 0, 1), q = Math.abs(n.at(1, 0, 0)[0] - f.at(T.u1, 1, 0)[0]) < 0.01 ? 1 : -1;
  wallFrom(f, T.u0, T.u1, 0, T.y, 43); wallFrom(n, Math.min(0, q * T.o), Math.max(0, q * T.o), 0, T.y, 44); wallFrom(f.back(0, 0), -T.u1, -T.u0, -T.o, T.y, 45); m.flat(f, [[T.u0, T.o, T.y], [T.u1, T.o, T.y], [T.u1, 0, T.y], [T.u0, 0, T.y]], [0, 0, 1], of('render', 0x6f7437));
  if (!fine) m.box(f, 0.02, 0.5, -2.62, -1.98, 7.1, 8.38, { ...OLD.look, whole: true }, { back: true }); else coursedStack(m, f, 0.02, 0.5, -2.62, -1.98, 7.3, 8.38, [], { how: OLD, band: 8.24, seed: 47 });
  plainPot(m, f, 0.26, -2.3, 8.38, { high: 0.36, look: of('render', 0xa04a32) });
  const crop = { looks: [0x8b8c3a, 0x767d36, 0xa09a45, 0x666f33].map((c) => of('render', c)), inside: of('render', 0x4c5226), afar: [0x85873c, 0x777c38].map((c) => of('render', c)), many: 2400, size: 0.045 };
  for (const [u, o, r, h, i] of [[4.9, -0.5, 0.5, 0.72, 1], [5.5, -0.4, 0.52, 0.66, 2], [6.0, -0.5, 0.45, 0.5, 3], [4.95, -1.1, 0.55, 0.85, 4], [5.75, -1.05, 0.5, 0.7, 5]]) { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, T.y - 0.08], r, h, { ...crop, seed: i }); }
  { const [x, , z] = f.at(6.25, -0.12, 0); leafMound(m, [x, z, T.y - 0.12], 0.3, 0.34, { looks: [of('render', 0x6d7a4a), of('render', 0x59683c)], flowers: 0.5, flower: [of('render', 0xa04f9c), of('render', 0xb565ae)], many: 1500, size: 0.05, inside: of('render', 0x3d4a2a), afar: [of('render', 0x8a5584)], seed: 8 }); }
  if (fine) plant(m.mesh, OWN.gardens.behindtownhall_store, m.level);
}

// The strip of garden on the lane between the flats and the next house: earth held up by a low wall of field stones, a kerb along its foot, yellow flowers hanging over it and shrubs behind
const EDGE = [[17.55, -9.5, 5.22], [18.9, -12.76, 5.42], [19.45, -15.2, 5.6], [20, -17.66, 5.78], [20.25, -20.26, 5.88], [20.55, -22.66, 5.95], [20.7, -24.4, 6.0]];
const along = (o) => { const i = Math.max(1, EDGE.findIndex((p) => p[1] <= o)), [p, q] = [EDGE[i - 1], EDGE[i]], t = (o - p[1]) / (q[1] - p[1]); return [p[0] + (q[0] - p[0]) * t, p[2] + (q[2] - p[2]) * t]; };
const bed = (o) => along(o)[1] - 0.1;
function strip(m) {
  const f = new Frame(...A); raisedBed(m, f, { edge: EDGE, inner: [[15.3, -9.5], [15.3, -12.76], [15.3, -15.2], [16.72, -17.66], [16.72, -20.26], [16.72, -22.66], [16.72, -24.4]], foot: 4.3, kerb: 0.66, face: { stone: GREY_RUBBLE }, seed: 51 });
  const up = [[16.7, -10.5, 0.5, 0.95, 0], [16.0, -11.5, 0.7, 1.2, 1], [17.3, -12.2, 0.5, 0.8, 2], [16.4, -13.5, 0.75, 1.2, 0], [18.2, -14.4, 0.5, 0.8, 1], [17.6, -16.4, 0.65, 1.05, 1], [18.9, -17.2, 0.45, 0.6, 2], [18.0, -18.7, 0.65, 1.0, 0], [18.3, -20.6, 0.7, 1.15, 1], [18.2, -22.6, 0.65, 1.0, 1], [19.3, -23.9, 0.5, 0.75, 0]];
  const KIND = [[0x5f7436, 0x4c6230, 0x74853f], [0x46592e, 0x566a37, 0x3a4b28], [0x8a5a35, 0x77502f, 0x6d6a38]], mound = (u, o, y, r, h, k, seed) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, y], r, h, { looks: KIND[k].map((c) => of('render', c)), inside: of('render', 0x35432a), afar: [of('render', KIND[k][0])], many: 1900, size: 0.064, loose: 1.6, crown: 0.6, seed }); };
  for (const [i, [u, o, r, h, k]] of up.entries()) mound(u, o, bed(o) - 0.05, r, h, k, i + 1);
  mound(20.75, -22.9, 5.25, 0.3, 0.6, 1, 21); // what hangs over the wall near the next house
  if (m.level > 1) plant(m.mesh, OWN.gardens.behindtownhall.map(([kind, x, z, , ...more]) => [kind, x, z, bed(-509.26 - z), ...more]), m.level);
  else for (let o = -11; o > -23.9; o -= 1.6) { const [x, , z] = f.at(along(o)[0] - 0.3, o, 0); leafMound(m, [x, z, bed(o)], 0.62, 0.24, { afar: [of('render', 0xa98a34)], seed: 3 }); } // the flowers from afar
}

export const BEHIND_TOWN_HALL = { 232913837: built(flats, strip), 346618728: built(cottage), 992434202: built(store) };
