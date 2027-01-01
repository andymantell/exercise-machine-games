// The corner at the west end of the Parade, Hugh Town, as it was in 2014: the shop Tideline (342191893), the restaurant Blues beside it (992434298; another business by P1124, which is later), and the tall white
// house across the alley (992434306). Fronts from P308 and P398, with P309 and P1124 for the whole corner and P45 for the white house's other end; backs from the air in P24 and P1403, their heights from the
// laser survey. Eight cameras and the houses were solved together, on average within 1.4 pixels.
// Judged: how the back wings' walls are divided, the rooms, all writing on the boards but the names. Left out: the towels drying on the railings, a bin, people. The strings of coloured flags are P309's (2018).
// Each house has its own frame: u along its front, left to right from the street, o out from the wall; heights are above mean sea level.
import OWN from './own.gen.js';
import { block, boulder, carriageLamp, hippedDormer, tub } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { plainPot } from '../kit/chimneys.js';
import { bentPipe, chalkedBoard, leafedNoticeCase, streetBunting, wallDish } from '../kit/fittings.js';
import { flowerpot, steelTrolley } from '../kit/furniture.js';
import { graniteKerb, pavement, roadStrip } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { kerbRailings, stoneSteps } from '../kit/metal.js';
import { set } from '../kit/planting.js';
import { clippedGable, clippedRoof, hippedRoof } from '../kit/roofs.js';
import { backBlock, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, shopGoods, sills, splayedShopWindow } from '../kit/windows.js';

const T = new Frame(277.44, -544.71, 0.7623, 0.6473), R = new Frame(272.44, -541.21, 0.6585, -0.7526), W = new Frame(287.54, -537.68, 0.9296, 0.3686), FOOT = 3.2;
const WHITE = gloss(0xf1f2ef), BLACK = gloss(0x232427, 'black'), BROWN = gloss(0x5d4a40, 'brown'), BARE = gloss(0x69574b, 'brown'), RED = gloss(0x3d1815, 'brown'), BLUE = gloss(0x1d4da8, 'blue'), NAVY = gloss(0x34507f, 'navy'), IRON = of('concrete', 0x5e3a26), SLATE_SILL = of('slate', 0x44474b), STEP = of('concrete', 0x8d8474), LEAD = of('render', 0x7c8184), FELT = of('concrete', 0x6f7376), LIME = of('render', 0xe6e4dc), CEMENT = of('concrete', 0xa19a8c);
const stones = (list, mortar, more) => ({ tones: hexes(list), look: of('coursed', list[0]), mortar: of('concrete', mortar), rag: 0.03, joint: 0.01, vary: 0.24, swell: 0.014, rough: 0.014, split: 0.25, ...more });
const TAN = stones([0x887d6e, 0x796e60, 0x94897a, 0x6e6457, 0x857564, 0x9a8f80, 0x6c6359], 0x7f7566, { high: [0.15, 0.33], long: [0.2, 0.8], rag: 0.04, split: 0.35 }), ROUGH = stones([0x7c7164, 0x6e6458, 0x8b8072, 0x655b50, 0x806e5e, 0x918677], 0x766c5e, { high: [0.16, 0.34], long: [0.2, 0.62], split: 0.42, swell: 0.02 });
const PINK = stones([0xb3a08a, 0xa08e7b, 0xbfae98, 0x917f6d, 0xb5977f, 0xa89b8b, 0xc2b19e], 0x9f8f7c, { high: [0.17, 0.37], long: [0.3, 1.05], rag: 0.035 }), GREY = stones([0x8d8271, 0x7e7464, 0x9c907e, 0x736a5c, 0x91836f, 0xa59a89], 0x857a69, { high: [0.15, 0.32], long: [0.2, 0.6], split: 0.45, swell: 0.02 });
const SKIN = { slate: [0x6b675f, 0x757168, 0x5f5c56, 0x7e7a70], growth: [0x8d8763, 0x9a9370, 0x7f7a5c, 0xa39b78], grown: lichen({ ridge: 0.35, all: 0.16, seed: 4 }), wide: 0.25, gauge: 0.17 }, CAPS = of('concrete', 0x77736a);
const light = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'pair', make: 'casement', paint: WHITE, deep: 0.1, ajar: false, sill: false, ...more });
// A dormer on a slope: its front at o, sash, boarded or painted gable, sides hung with slates.
const attic = (m, f, o, u0, u1, y0, y1, peak, more) => m.dormer(f, o, { u0, u1, y0, y1, peak, sill: false, wide: 0.1, eave: 0.1, foot: 0.3, into: 1.35, lip: 0.1, over: 0.09, cheeks: of('slate', 0x7b7f80), cover: of('slate', 0x6f6b62), style: { split: [], grid: [3, 2] }, make: 'sash', frame: 0.045, ajar: false, ...more });


const TR = { mid: -3.95, ridge: 10.67, front: [0, 8.12], back: [-6.55, 8.98] }, TL = 8.92;
function tideline(m) {
  const fine = m.level > 1, near = m.level > 2, up = (a, b, y0 = 6.54, y1 = 7.68) => boxSash(a, b, y0, y1, 2, { deep: 0.06, frame: 0.1, style: { net: 'half' } }), door = { u0: 4.16, u1: 4.98, y0: 3.82, y1: 5.72, style: 'door', leaf: 'half', panes: [1, 1], paint: BLUE, frame: BLUE, deep: 0.34, step: false, lock: 'right', sill: false };
  const holes = [up(1.96, 2.88), up(4.09, 4.87), up(6.09, 7.03), { u0: 1.98, u1: 2.97, y0: 4.25, y1: 5.72, style: { split: [] }, make: 'casement', paint: WHITE, frame: 0.1, deep: 0.1, ajar: false, sill: false }, door];
  wallFace(m, T, { u0: 0, u1: TL, y0: FOOT, top: [[0, TR.front[1]], [TL, TR.front[1]]], holes, stone: TAN, seed: 3 }); sills(m, T, holes.slice(0, 4), SLATE_SILL, 0.07);
  wallFlank(m, T, TL, 1, { o0: TR.back[0], o1: 0, y0: FOOT, top: clippedGable(TR, 9.2), stone: ROUGH, seed: 7 }); wallFlank(m, T, 0, -1, { o0: TR.back[0], o1: 0, y0: FOOT, top: clippedGable(TR, 9.2), stone: ROUGH, seed: 9 });
  wallRear(m, T, { u0: 0, u1: TL, o: TR.back[0], y0: FOOT, top: [[0, TR.back[1]], [TL, TR.back[1]]], look: LIME, holes: [light(1.2, 2.1, 7.4, 8.4, { make: 'sash', style: { split: [], grid: [2, 2] } })] });
  clippedRoof(m, T, { u0: 0, u1: TL, ...TR, left: [9.2, 2.9], right: [9.2, 2.1], skin: SKIN, caps: CAPS, verge: WHITE, seed: 5 });
  for (const [a, b] of [[2.31, 3.35], [5.46, 6.6]]) attic(m, T, -0.62, a + 0.1, b - 0.1, 8.7, 9.5, 0.42, { look: WHITE });
  if (near) for (const [a, b] of [[2.31, 3.35], [5.46, 6.6]]) for (const [y, k] of [[9.64, 1], [9.76, 0.72], [9.88, 0.44]]) m.box(T, (a + b) / 2 - ((b - a) / 2 + 0.02) * k, (a + b) / 2 + ((b - a) / 2 + 0.02) * k, -0.62, -0.612, y, y + 0.007, of('boards', 0xb9bcbc), { under: true }); // the boards of their gables
  { const g = T.back(0, 0); m.dormer(g, 5.2, { u0: -3.9, u1: -3.1, y0: 9.55, y1: 10.2, peak: 0.35, wide: 0.12, foot: 0.3, into: 1.0, eave: 0.08, look: WHITE, cheeks: of('slate', 0x7b7f80), cover: of('slate', 0x6f6b62), style: { split: [], grid: [2, 2] } }); } // the one behind (P24)
  // stacks: a tall rendered one at the left end, a slimmer one at the right, and their pots
  m.box(T, 0.16, 0.7, -3.4, -2.5, 9.0, 11.2, CEMENT, { back: true }); m.box(T, 8.38, 8.92, -3.7, -2.95, 9.0, 10.9, CEMENT, { back: true }); if (fine) { block(m, T, 0.11, 0.75, -3.45, -2.45, 11.15, 11.27, CEMENT, { back: true, c: 0.02 }); block(m, T, 8.33, 8.97, -3.75, -2.9, 10.85, 10.97, CEMENT, { back: true, c: 0.02 }); for (const o of [-2.72, -3.16]) plainPot(m, T, 0.43, o, 11.25, { high: 0.46 }); plainPot(m, T, 8.65, -3.3, 10.95, { high: 0.4, look: of('concrete', 0xb39a5c) }); }
  // behind: a long wing under slates, its near side limewashed, and a low flat room in the yard beside it
  const A = 4.75, E = 8.45, D = -15.4, O = TR.back[0]; wallFlank(m, T, A, -1, { o0: D, o1: O, y0: FOOT, top: E, look: LIME, holes: [light(-8.6, -7.6, 7.0, 8.0), light(-12.2, -11.2, 7.0, 8.0), light(-10.4, -9.5, 3.9, 5.9, { style: 'door', leaf: 'half', paint: BLUE, step: false })] }); wallFlank(m, T, TL, 1, { o0: D, o1: O, y0: FOOT, top: E, stone: ROUGH, seed: 15 }); wallRear(m, T, { u0: A, u1: TL, o: D, y0: FOOT, top: [[A, E], [TL, E]], look: LIME, holes: [light(6.3, 7.3, 6.6, 7.7)] });
  hippedRoof(m, T, { u0: A, u1: TL, o0: O + 0.9, o1: D, R: [[6.83, O + 0.9], [6.83, D + 1.9]], top: 9.45, eave: E, sides: ['right', 'back', 'left'], slate: SKIN.slate, growth: SKIN.growth, grown: lichen({ ridge: 0.3, all: 0.2 }), fascia: WHITE, seed: 21, hips: CAPS });
  backBlock(m, T, 0.1, 2.75, -12.4, O, 6.6, 6.7, LIME, { roof: FELT, foot: FOOT, holes: [light(0.8, 1.9, 4.6, 5.6)] });

  // the shop window on its stone base
  splayedShopWindow(m, T, { u0: 5.5, u1: 7.8, y0: 4.02, y1: 5.86, deep: 0.52, splay: 0.5, foot: FOOT, fascia: 0.2, rise: 0.2, look: WHITE, lead: LEAD, base: (g, w, i) => wallFace(m, g, { ...w, stone: TAN, seed: 31 + i }), seed: 8, goods: (g, l, i) => shopGoods(m, g, -0.015, { hang: [0.2, l - 0.15, 5.68, 4.7], sill: [0.1, l - 0.1, 4.06, 0.3], seed: 3 + i * 9 }) });
  shopGoods(m, T, -0.03, { hang: [2.15, 2.8, 5.55, 4.9], sill: [2.1, 2.85, 4.33, 0.35], seed: 41 });
  if (!fine) { m.box(T, 4.02, 5.05, 0, 0.05, 5.82, 6.47, gloss(0x3f7fe0, 'blue')); return; }
  stoneSteps(m, T, 3.95, 5.2, 0, 3.4, 3.8, 1, STEP); m.box(T, door.u0, door.u1, -0.34, 0.02, 3.5, 3.82, STEP);
  // its sign: a hill of sand under a blue sky, the letters standing on the sand
  const a = 4.0, b = 5.06, lo = 5.8, hi = 6.46, sand = (t) => lo + 0.17 + 0.075 * Math.sin(Math.max(0, t) * 5.1 + 0.15), n = near ? 14 : 5; m.box(T, a, b, 0, 0.055, lo, hi, gloss(0x3f7fe0, 'blue')); for (let i = 0; i < n; i++) { const p = i / n, q = (i + 1) / n, x = (t) => a + (b - a) * t; m.flat(T, [[x(p), 0.058, lo], [x(q), 0.058, lo], [x(q), 0.058, sand(q)], [x(p), 0.058, sand(p)]], [0, 1, 0], gloss(0xf0b23c, 'cream')); }
  if (near) { let u = a + 0.17; const word = [['t', 0.3], ['i', 0.29], ['d', 0.27], ['e', 0.26], ['l', 0.25], ['i', 0.24], ['n', 0.23], ['e', 0.22]], wide = { t: 0.51, i: 0.16, d: 0.44, e: 0.43, l: 0.16, n: 0.43 }; for (const [c, h] of word) { const w = wide[c] * h * 0.86; lettering(m, T, `tideline ${c}`, { mid: u + w / 2, o: 0.063, y: sand((u + w / 2 - a) / (b - a)) - 0.005, high: h * 0.86, wide: w, look: WHITE }); u += w + 0.022; } }
  // the boatmen's boards
  const chalk = 0x22262a, pale = 0xd9dad4; chalkedBoard(m, T, 3.42, 3.92, 4.78, 5.62, [[1, chalk, pale, 0.07]], { seed: 3 }); m.box(T, 3.46, 3.92, 0, 0.03, 4.3, 4.72, of('concrete', chalk)); if (near) { lettering(m, T, 'boat tickets boat', { mid: 3.73, o: 0.04, y: 5.5, high: 0.045, wide: 0.17, look: WHITE }); lettering(m, T, 'boat tickets tickets', { mid: 3.73, o: 0.04, y: 5.43, high: 0.045, wide: 0.25, look: WHITE }); m.flat(T, [[3.455, 0.037, 5.46], [3.56, 0.037, 5.585], [3.455, 0.037, 5.585]], [0, 1, 0], gloss(0x9a2f35, 'red')); }
  chalkedBoard(m, T, 5.1, 5.48, 4.95, 5.78, [[0.58, 0xc22a2c, 0xf0d9d4, 0.05], [0.42, chalk, pale, 0.09]], { edge: gloss(0xa82426, 'red'), rim: 0.015, seed: 5 }); chalkedBoard(m, T, 5.1, 5.48, 4.1, 4.9, [[0.2, 0xe9e8e3], [0.8, chalk, pale, 0.06]], { seed: 7 }); lettering(m, T, 'calypso', { mid: 5.29, o: 0.04, y: 4.77, high: 0.06, wide: 0.27, look: of('render', 0xb3323a) });
  { const g = T.across(TL, 0, 1); chalkedBoard(m, g, 0.95, 1.5, 4.0, 5.45, [[0.25, 0xe9e8e3], [0.75, chalk, pale, 0.08]], { seed: 9 }); lettering(m, g, 'calypso', { mid: 1.225, o: 0.04, y: 5.3, high: 0.07, wide: 0.38, look: of('render', 0xb3323a) }); m.pipe(g, 0.6, 0, 3.6, 7.95, BLACK); boulder(m, g, 0.35, 0.16, 3.5, [0.34, 0.3, 0.75], 0.2, 6, { tones: hexes([0x8d8272]), square: 0.4 }); }
  // a rusty bracket that held a lamp or a sign once
  m.mesh.bar(T.at(8.5, 0, 7.05), T.at(8.5, 0.16, 6.82), 0.022, IRON, 6); m.mesh.bar(T.at(8.5, 0.16, 6.82), T.at(8.5, 0.02, 6.6), 0.03, IRON, 6);
  // plants for sale on a trolley, a striped agave and pots
  steelTrolley(m, T, 2.75, 3.5, 0.18, 0.62, 3.66, 0.82); for (const [u, o, s] of [[2.25, 0.3, 0.36], [5.3, 0.32, 0.3]]) tub(m, T, u, o, 3.64, s, of('concrete', 0x7c3f2f)); set(m, T, [['agave', 2.25, 0.3, 3.98, 0.75, 0.4], ['tuft', 2.95, 0.4, 4.46, 0.4, 0], ['fern', 3.3, 0.42, 4.46, 0.42, 1], ['marigold', 5.3, 0.32, 3.9, 0.36, 0]]);
}

const RR = { mid: -2.9, ridge: 11.45, front: [0, 9.42], back: [-5.6, 9.45] }, RL = 6.77;
function blues(m) {
  const fine = m.level > 1, near = m.level > 2, sash = (a, b, y0, y1, paint) => boxSash(a, b, y0, y1, 2, { deep: 0.1, frame: 0.1, paint, style: { net: false } }), door = { u0: 0.6, u1: 1.47, y0: 3.95, y1: 5.91, style: 'door', leaf: 'farm', panes: [4, 3], paint: RED, frame: RED, deep: 0.16, step: false, lock: 'right', sill: false };
  const holes = [sash(0.6, 1.51, 6.97, 8.25, BROWN), sash(2.81, 3.65, 6.97, 8.25, BROWN), sash(4.85, 5.68, 6.97, 8.25, BROWN), sash(2.78, 3.65, 4.66, 5.92, RED), sash(4.86, 5.69, 4.66, 5.92, RED), door];
  wallFace(m, R, { u0: 0, u1: RL, y0: FOOT - 0.3, top: [[0, 9.42], [RL, 9.42]], holes, stone: PINK, seed: 13 }); sills(m, R, holes.slice(0, 5), SLATE_SILL, 0.06);
  wallFlank(m, R, 0, -1, { o0: RR.back[0], o1: 0, y0: FOOT, top: clippedGable(RR, 10.1), stone: ROUGH, seed: 17 }); wallFlank(m, R, RL, 1, { o0: RR.back[0], o1: 0, y0: FOOT, top: clippedGable(RR, 10.1), stone: ROUGH, seed: 19 }); wallRear(m, R, { u0: 0, u1: RL, o: RR.back[0], y0: FOOT, top: [[0, RR.back[1]], [RL, RR.back[1]]], stone: ROUGH, seed: 23 });
  clippedRoof(m, R, { u0: 0, u1: RL, ...RR, left: [10.1, 1.25], right: [10.1, 1.0], skin: { ...SKIN, grown: lichen({ ridge: 0.3, all: 0.12, seed: 8 }) }, caps: CAPS, verge: CAPS, seed: 15 });
  for (const [a, b] of [[0.85, 1.78], [4.61, 5.52]]) hippedDormer(m, R, -0.28, { a0: a, a1: b, u0: a, u1: b, y0: 9.6, step: 9.62, eave: 10.5, rise: 0.27, glass: [a + 0.15, b - 0.15, 9.72, 10.42], roof: (o) => 9.45 - o * 0.69, look: BARE, cheeks: of('slate', 0x6f6e69), cover: of('slate', 0x6f6b62), cap: CAPS, style: { split: [], grid: [2, 2] }, lip: 0.06 });
  m.box(R, 6.2, 6.72, -2.85, -2.05, 10.3, 11.25, CEMENT, { back: true }); if (fine) { block(m, R, 6.15, 6.77, -2.9, -2.0, 11.2, 11.32, CEMENT, { back: true, c: 0.02 }); plainPot(m, R, 6.46, -2.35, 11.3, { high: 0.5, look: of('concrete', 0xa9562f) }); }
  // behind and at its right: flat-topped stone rooms, a low wing, and the long white wing with its own slates
  backBlock(m, R, 2.5, RL, -10.3, -5.6, 9.9, 9.95, of('coursed', 0x8d7c66), { roof: FELT, foot: FOOT, holes: [light(3.2, 4.1, 7.3, 8.4), light(5.2, 6.1, 7.3, 8.4)] }); backBlock(m, R, 0.1, 2.5, -10.3, -5.6, 8.35, 8.6, of('coursed', 0x8d7c66), { roof: of('slate', 0x5e5b55), foot: FOOT, ends: [true, false] });
  const S = [RL, 16.8, -10, -6.4]; wallRear(m, R, { u0: S[0], u1: S[1], o: S[2], y0: FOOT, top: [[S[0], 8.2], [S[1], 8.2]], look: LIME, holes: [light(8.4, 9.5, 6.6, 7.6), light(11.2, 12.3, 6.6, 7.6), light(14, 15.1, 6.6, 7.6)] }); wallFace(m, R, { u0: S[0], u1: S[1], o: S[3], y0: FOOT, top: [[S[0], 8.2], [S[1], 8.2]], look: LIME, holes: [light(9, 10, 6.9, 7.8), light(13, 14, 6.9, 7.8)] }); wallFlank(m, R, S[1], 1, { o0: S[2], o1: S[3], y0: FOOT, top: [[S[2], 8.2], [-8.2, 9.3], [S[3], 8.2]], look: LIME });
  m.roof(R, { u0: S[0], u1: S[1], mid: -8.2, ridge: 9.3, front: [S[3], 8.2], back: [S[2], 8.2], cover: of('slate', 0x5f5d58), eaves: 0.12, gutter: false, tiles: CAPS }); backBlock(m, R, RL, 10.6, -6.4, -1.2, 8.75, 8.55, of('coursed', 0x857564), { roof: of('slate', 0x66635c), foot: FOOT, ends: [false, true] }); wallFace(m, R, { u0: RL, u1: 10.6, o: -1.2, y0: FOOT, top: [[RL, 8.55], [10.6, 8.55]], look: of('coursed', 0x857564), holes: [light(8.3, 9.2, 6.6, 7.7)] });
  backBlock(m, R, 10.6, 16.8, -6.4, -3.5, 6.5, 6.4, of('coursed', 0x857564), { roof: FELT, foot: FOOT, ends: [false, true] }); wallFace(m, R, { u0: 10.6, u1: 16.8, o: -3.5, y0: FOOT, top: [[10.6, 6.4], [16.8, 6.4]], look: of('coursed', 0x857564), holes: [light(12, 13, 4.7, 5.7)] });

  m.box(R, 0.52, 1.77, 0, 0.055, 6.05, 6.88, gloss(0x6aa5c2, 'sage')); if (!fine) return;
  // the board: the name brushed in white over one broad stroke
  lettering(m, R, 'blues', { mid: 1.16, o: 0.062, y: 6.42, high: 0.19, wide: 0.78, look: WHITE }); { const y = 6.33, h = 0.045, pts = [[0.63, y], [0.68, y - h], [1.2, y - h - 0.008], [1.6, y - h + 0.01], [1.66, y], [1.58, y + h - 0.015], [1.0, y + h], [0.66, y + h - 0.01]]; m.flat(R, pts.map(([u, v]) => [u, 0.062, v]), [0, 1, 0], WHITE); }
  for (const u of [0.4, 1.72]) carriageLamp(m, R, u, 0.02, 5.72, 0.11);
  stoneSteps(m, R, 0.35, 1.75, 0, 3.4, 3.93, 2, STEP); if (near) for (const u of [2.25, 4.45]) { m.mesh.bar(R.at(u, 0, 5.98), R.at(u + 0.03, 0.05, 5.7), 0.011, IRON, 5); m.mesh.bar(R.at(u, 0.01, 5.95), R.at(u - 0.05, 0.03, 5.78), 0.009, IRON, 4); }
  // blue railings round the sunk area in front, a tall gate in the gap by Tideline, seats and pots inside and before them
  const Y = 3.62; kerbRailings(m, R, 1.66, 5.75, 1.0, Y, 4.42, NAVY); kerbRailings(m, R.across(1.66, 0, -1), 0, 1.0, 0, Y, 4.42, NAVY); kerbRailings(m, R.across(5.75, 0, 1), -1.0, 0, 0, Y, 4.42, NAVY); for (const u of [1.66, 5.75]) m.box(R, u - 0.03, u + 0.03, 0.97, 1.03, Y - 0.1, 4.5, NAVY, { back: true });
  kerbRailings(m, R, 6.1, 6.72, 0.05, 3.75, 5.2, NAVY); for (const u of [6.06, 6.74]) m.box(R, u - 0.035, u + 0.035, 0.01, 0.09, 3.5, 5.32, NAVY, { back: true });
  m.box(R, 2.9, 3.75, 0.25, 0.62, Y + 0.38, Y + 0.43, NAVY, { under: true, back: true }); for (const u of [2.95, 3.7]) for (const o of [0.3, 0.58]) m.mesh.bar(R.at(u, o, Y), R.at(u, o, Y + 0.4), 0.014, NAVY, 5); m.box(R, 2.9, 3.75, 0.24, 0.27, Y + 0.5, Y + 0.82, NAVY, { back: true });
  flowerpot(m, R, 3.35, 1.25, Y); tub(m, R, 3.95, 1.3, Y, 0.5, of('concrete', 0xa4532f)); set(m, R, [['cordyline', 3.75, 0.55, Y - 0.1, 1.15, 0.5], ['tuft', 3.35, 1.25, Y + 0.42, 0.5, 0], ['bush', 3.95, 1.3, Y + 0.42, 0.55, 1], ['tuft', 5.9, 0.35, Y, 0.3, 2], ['tuft', 0.2, 0.3, Y, 0.25, 1]]);
  wallDish(m, R, 6.1, -0.9, 10.55, of('concrete', 0x5d2c27), 0.3, 0.3);
}

const WR = { mid: -2.95, ridge: 13.8, front: [0, 11.72], back: [-5.9, 11.72] }, WL = 8.45;
function whiteHouse(m) {
  const fine = m.level > 1, near = m.level > 2, sash = (a, b, y0, y1, grid) => boxSash(a, b, y0, y1, 2, { deep: 0.17, frame: 0.085, style: { net: 'half', grid } }), FRONT = of('render', 0xebe8dd), SIDE = of('render', 0xd9d8d2), TAR = of('render', 0x26282b), door = { u0: 5.13, u1: 5.96, y0: 4.05, y1: 6.3, style: 'door', leaf: 'panel', paint: gloss(0x2a2b2b, 'black'), frame: WHITE, deep: 0.3, step: false, lock: 'left', sill: false };
  const holes = [sash(2.37, 3.16, 9.87, 11.18, [2, 2]), sash(5.1, 5.89, 9.87, 11.18, [2, 2]), sash(2.22, 3.32, 7.38, 9.02, [2, 2]), sash(5.07, 5.96, 7.38, 9.02, [2, 2]), sash(2.23, 3.31, 4.67, 6.34, [2, 2]), door], y = WR.front[1];
  wallFace(m, W, { u0: 0, u1: WL, y0: FOOT, top: [[0, y], [WL, y]], holes, look: FRONT }); sills(m, W, holes.slice(0, 5), SLATE_SILL, 0.09);
  wallFlank(m, W, 0, -1, { o0: WR.back[0], o1: 0, y0: FOOT, top: clippedGable(WR, 12.35), stone: GREY, seed: 29 }); wallFlank(m, W, WL, 1, { o0: WR.back[0], o1: 0, y0: FOOT, top: clippedGable(WR, 12.35), look: SIDE, holes: [{ u0: -1.5, u1: -1.1, y0: 10.9, y1: 11.3, style: { split: [] }, make: 'casement', paint: WHITE, deep: 0.08, ajar: false, sill: false }] });
  wallRear(m, W, { u0: 0, u1: WL, o: WR.back[0], y0: FOOT, top: [[0, y], [WL, y]], look: of('render', 0xb9ab95), holes: [light(1.6, 2.4, 9.6, 10.8, { make: 'sash', style: { split: [], grid: [2, 2] } }), light(5.9, 6.7, 9.9, 10.9)] });
  clippedRoof(m, W, { u0: 0, u1: WL, ...WR, left: [12.35, 2.2], right: [12.35, 1.1], skin: { ...SKIN, growth: [0x8f8240, 0x9d8d45, 0x85793f, 0xa8984e], grown: lichen({ ridge: 0.3, all: 0.42, seed: 3 }) }, caps: CAPS, verge: of('concrete', 0x6c6a63), seed: 25 });
  // a stack of the gable's own stone with two red pots, weeds in its joints; a broad rendered one hung with slates at the other end
  wallFace(m, W, { u0: 0, u1: 0.6, o: -2.0, y0: 12, top: [[0, 13.1], [0.6, 13.1]], stone: GREY, seed: 33 }); m.box(W, 0.005, 0.6, -3.1, -2.01, 12, 13.1, of('coursed', 0x8d8271), { back: true }); m.box(W, WL - 0.75, WL + 0.01, -3.55, -2.2, 12.2, 13.85, of('slate', 0x5b5e60), { back: true });
  if (fine) { block(m, W, -0.05, 0.65, -3.15, -1.95, 13.06, 13.18, CEMENT, { back: true, c: 0.03 }); for (const o of [-2.3, -2.8]) plainPot(m, W, 0.3, o, 13.16, { high: 0.45, look: of('concrete', 0x8c3b2a) }); block(m, W, WL - 0.8, WL + 0.06, -3.6, -2.15, 13.78, 13.92, CEMENT, { back: true, c: 0.02 }); m.box(W.across(WL, 0, 1), 0, 0.45, 0, 0.03, 6.5, 11.5, of('slate', 0x4d5052)); }
  // behind: a stone room as wide as half the house under hipped slates, and a flat-roofed store beyond the yard
  const A = 0.1, B = 5.3, D = -9.5, E = 8.05, O = WR.back[0]; wallFlank(m, W, A, -1, { o0: D, o1: O, y0: FOOT, top: E, stone: GREY, seed: 37 }); wallFlank(m, W, B, 1, { o0: D, o1: O, y0: FOOT, top: E, look: of('coursed', 0x8d8271) }); wallRear(m, W, { u0: A, u1: B, o: D, y0: FOOT, top: [[A, E], [B, E]], stone: GREY, seed: 39, holes: [light(2.1, 3.0, 6.6, 7.7, { make: 'sash', style: { split: [], grid: [2, 2] } })] });
  hippedRoof(m, W, { u0: A, u1: B, o0: O, o1: D, R: [[2.1, O - 1.3], [3.3, O - 1.3]], top: 9.25, eave: E, slate: SKIN.slate, growth: SKIN.growth, grown: lichen({ ridge: 0.3, all: 0.12 }), sides: ['right', 'back', 'left'], fascia: BLACK, seed: 41, hips: CAPS }); m.flat(W, [[A, O, E], [B, O, E], [3.3, O - 1.3, 9.25], [2.1, O - 1.3, 9.25]], [0, 1, 0.6], of('slate', 0x6b675f));
  backBlock(m, W, 4.3, 7.9, -16.6, -11.4, 6.6, 6.8, of('coursed', 0x8d8271), { roof: FELT, foot: FOOT, holes: [light(5.3, 6.4, 4.8, 5.8)] }); wallFace(m, W, { u0: 4.3, u1: 7.9, o: -11.4, y0: FOOT, top: [[4.3, 6.8], [7.9, 6.8]], look: of('coursed', 0x8d8271) });
  pavement(m, W, 0, WL, (u) => 3.79 + 0.013 * u, { wide: 1.5, seed: 3 });
  if (m.level > 0.5) { m.box(W, 0, door.u0 - 0.03, 0, 0.025, FOOT, 4.05, TAR); m.box(W, door.u1 + 0.03, WL, 0, 0.025, FOOT, 4.05, TAR); } if (!fine) return;
  stoneSteps(m, W, 4.85, 6.25, 0, 3.4, 4.03, 1, STEP); m.box(W, door.u0, door.u1, -0.3, 0.0, 3.5, 4.05, STEP); for (const [a, b] of [[4.86, 5.1], [5.99, 6.23]]) block(m, W, a, b, 0.02, 0.2, 3.9, 4.28, TAR, { c: 0.02, back: true }); // a tarred block either side of the door (P45)
  m.box(W, 0.03, door.u0, 0, 0.006, 6.44, 6.455, of('render', 0xb9b5a8)); for (const u of [0.25, 8.72 - 0.5]) m.box(W, u, u + 0.13, 0, 0.012, 5.3, 5.48, gloss(0xd9b53a, 'cream'));
  const g = W.across(0, 0, -1); bentPipe(m, g, [[-0.2, 0.06, 11.45], [-0.2, 0.06, 3.7]], gloss(0xdfe1df)); bentPipe(m, W, [[0.1, 0.12, 11.6], [0.07, 0.05, 11.3], [0.07, 0.05, 3.75]], gloss(0xdfe1df)); leafedNoticeCase(m, g, -1.8, -0.35, 4.55, 5.75, { leaves: 2, look: gloss(0x6b2a22, 'brown'), seed: 4 }); m.pipe(g, -2.6, 0, 3.6, 7.5, BLACK); bentPipe(m, g, [[-5.6, 0.08, 12.7], [-5.6, 0.08, 7.4]], gloss(0xdfe1df), 0.05);
  if (near) set(m, W, [['tuft', 0.1, -2.05, 12.75, 0.35, 0], ['tuft', -0.02, -0.9, 11.9, 0.28, 1]]);
}

// The street before them: a granite kerb and its yellow line, two pale bands across the tar, white paint where the roads meet (P1124) and round the planters further along (P307).
function street(m) {
  const line = (name) => OWN.gardens[`tideline ${name}`].map(([, x, z, y]) => [x, z, y]), PAINT = of('concrete', 0xc9c8c2), lines = {}; for (const [, x, z, y, n] of OWN.gardens['tideline paint']) (lines[n] ??= []).push([x, z, y]);
  graniteKerb(m, line('kerb'), { up: 0.06 }); roadStrip(m, line('yellow'), 0.07, of('concrete', 0xb39a3c)); for (const n of [1, 2]) roadStrip(m, line(`band ${n}`), 0.42, [0x9a9281, 0x8f8776, 0xa59c8b].map((c) => of('concrete', c)), 0.065); for (const k of Object.values(lines)) roadStrip(m, k, 0.1, PAINT);
}

// Coloured flags over the corner (P309, to 4 px): from the edge of Blues to the front of the Bishop and Wolf, whose end is past the picture's edge, from the white house to the curved shop, and further up from the granite house to the restaurant across the way.
const GAY = { flags: [0xd8475f, 0x35a08a, 0xd8cf4a, 0x3f74b8, 0x4fb3a0], gap: 0.52, wide: 0.24, long: 0.27 };
const strings = (m) => { streetBunting(m, R.at(-0.05, 0.05, 8.16), [267.02, 8.94, -526.93], { ...GAY, dip: 0.23 }); streetBunting(m, W.at(0.15, 0.06, 8.05), [287.96, 8.64, -531.5], { ...GAY, dip: 0.35, seed: 2 }); streetBunting(m, [304.8, 8.5, -534.6], [304.4, 8.3, -528.9], { ...GAY, dip: 0.07, gap: 0.4, seed: 3 }); };

export const TIDELINE = { 342191893: built(tideline, street, strings), 992434298: built(blues), 992434306: built(whiteHouse) };
