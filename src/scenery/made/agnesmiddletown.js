// Middle Town, St Agnes: the two houses where New Lane leaves the road to the lighthouse, opposite the telephone box. Read from P1094, P1640, P1669, P1636, P259 and P252, solved together with the laser survey.
// Heights are metres over mean sea level. A: the rendered gable, u along its front from the west, o out of it to the south; the back falls away in a longer slope, and a lean-to under corrugated sheet stands before the gable.
// B: the two-storey house, its front to the west, u from the north. C: its low wing along the lane, u from the west, its front to the lane.
// P1669, P1636 and P259 are older than P1094: an aerial pole stood between the houses then. It is gone in P1094, and here.
// Judged: everything downstairs on A's front and its back wall, B's lower south window's foot, the wing's door and its panel, the yard shed's walls, the far face of the wall on New Lane.
import { boulderWall } from '../drywall.js';
import { brickStack, corrugated, gutter, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes as hues, of } from '../kit/basics.js';
import { oldStack, turnedPot } from '../kit/chimneys.js';
import { bentPipe, telegraphPole } from '../kit/fittings.js';
import { BRIER, forkedTrunk, grow, leafMound, roseHeads, thicket } from '../kit/planting.js';
import { bargeBoard, slatePitch } from '../kit/roofs.js';
import { limeFlakes, OLD_RUBBLE as OLD, streaks, wallFace, wallFlank } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';
import { iviedWall } from '../kit/yardwalls.js';
import { THICKET } from './agnesmiddletown.gen.js';

const A = new Frame(-1895.81, 1839.53, 0.9358, -0.3526), B = new Frame(-1885.94, 1836.46, 0.1415, 0.9899), C = new Frame(-1879.42, 1844.7, 0.999, 0.0439), G = new Frame(0, 0, 1, 0); // G: the map's own x and z
const WHITE = gloss(0xe9e9e4), DARK = of('concrete', 0x35343a), LIME = of('concrete', 0xaaa69b), box = edged(0.01);
// A's front, light grey with pale pointing; its shaded end, grey-brown; the lean-to's tawny rubble; B's squared granite; the wing's small brown stones.
const FRONT = { ...OLD, tones: hues([0x86827a, 0x918c83, 0x7a766f, 0x99948a, 0x857d71, 0x8f8470]), look: of('coursed', 0x8a867d), mortar: of('concrete', 0xa09b90), high: [0.12, 0.27], long: [0.15, 0.44], joint: 0.012, rag: 0.05, swell: 0.014, vary: 0.2 };
const SHADE = { ...OLD, tones: hues([0x655f57, 0x726b61, 0x5b5650, 0x7c7468, 0x6b6054]), look: of('coursed', 0x6a655d), mortar: of('concrete', 0x6b6458), high: [0.12, 0.3], long: [0.18, 0.56], joint: 0.01, rag: 0.06, swell: 0.022, split: 0.4 };
const TAWNY = { ...OLD, tones: hues([0x8a7b65, 0x7d705d, 0x96866c, 0x746a5c, 0x857d71, 0x937f5f]), look: of('rubble', 0x857967), mortar: of('concrete', 0xa09683), high: [0.1, 0.26], long: [0.14, 0.42], joint: 0.014, rag: 0.07, swell: 0.022, split: 0.42, vary: 0.24 };
const SQUARED = { ...OLD, tones: hues([0x7c766b, 0x888175, 0x716b62, 0x918a7c, 0x7f7565, 0x8a7c68]), look: of('coursed', 0x7d776c), mortar: of('concrete', 0x9a9384), high: [0.13, 0.27], long: [0.16, 0.48], joint: 0.013, rag: 0.05, swell: 0.012, vary: 0.2 };
const BROWN = { ...OLD, tones: hues([0x7f6c56, 0x8c7860, 0x73634f, 0x96826a, 0x85725f, 0x6d6255]), look: of('coursed', 0x7d6d5a), mortar: of('concrete', 0x7f705c), high: [0.1, 0.22], long: [0.12, 0.36], joint: 0.01, rag: 0.07, swell: 0.02, split: 0.4 };
const PURPLE = [0x62626e, 0x6c6c78, 0x595a66, 0x757480, 0x67636c], MOSS = [0x7b7a66, 0x6f7060, 0x8a8674], PALE = [0x77777a, 0x828285, 0x6c6d70, 0x8d8c8c, 0x7a7670], LICHEN = [0x9a9886, 0x8d8b78, 0xa5a294], VIOLET = [0x494a5a, 0x525364, 0x414250, 0x5b5a68];

const sash = (u0, u1, y0, y1, grid = [2, 2]) => ({ ...boxSash(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.15 }), style: { split: [], grid } });
// A wall across a frame under a line of [o, y], of stone or of one finish; a slope of slates with dark edges and no gutter of its own.
const flank = (m, f, u, way, top, made, y0, { holes = [], seed = 1 } = {}) => { const os = top.map((p) => p[0]); wallFlank(m, f, u, way, { o0: Math.min(...os), o1: Math.max(...os), y0, top: [...top].sort((p, q) => p[0] - q[0]), holes, seed, ...(made.tones ? { stone: made } : { look: made }) }); };
const slope = (m, f, u0, u1, top, foot, kind, grown, seed, size) => slatePitch(m, f, { u0, u1, top, foot, kind: { thick: 0.03, ...kind }, grown: lichen({ ridge: 0, all: 0.14, ...grown }), seed, trough: false, fascia: DARK, high: 0.05, wide: 0.28, gauge: 0.21, ...size });
const said = (list) => list.map((h) => ({ ...h, ledge: h.style !== 'door', head: true })); // with a slate sill and a long stone over it

// ---- A, the house with the rendered gable
const AL = 13.09, AM = -2.1, AR = 27.95, AF = 0.7476, K = -4.77, KY = 26.02, N = -7.6, NY = 24.72, RANGE = 4.15, FOOT = 21.5, aFront = (o) => AR - (o - AM) * AF, aBack = (o) => (o > K ? AR - (AM - o) * 0.7228 : KY - (K - o) * 0.459);
function house(m) {
  const f = A, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, T = aFront(0) - 0.04, RENDER = of('render', 0x8f9194), back = f.back(0, 0), purple = { slate: PURPLE, growth: MOSS }, big = { wide: 0.3, gauge: 0.22 };
  const ups = [sash(4.95, 5.75, 25.0, 25.95), sash(10.4, 11.2, 25.0, 25.95)], lows = said([sash(1.9, 2.75, 23.45, 24.45), sash(4.95, 5.8, 23.35, 24.4), { u0: 7.55, u1: 8.4, y0: 22.45, y1: 24.4, style: 'door', leaf: 'boards', paint: WHITE, frame: WHITE, deep: 0.18, sill: false }]);
  wallFace(m, f, { u0: 0, u1: AL, y0: FOOT, top: [[0, T], [AL, T]], holes: some ? [...ups, ...lows] : ups, stone: FRONT, seed: 11 });
  // the west gable under smooth cement, streaked; the back's two lengths; the far end
  flank(m, f, 0, -1, [[0, T], [AM, AR - 0.04], [-4.56, aBack(-4.56) - 0.04]], RENDER, FOOT); streaks(m, f.across(0, 0, -1), { top: [[-4.56, aBack(-4.56)], [AM, AR], [0, T]], foot: 25.62 });
  wallFace(m, back, { u0: -RANGE, u1: 0, o: 4.56, y0: FOOT, top: [[-RANGE, aBack(-4.56) - 0.05], [0, aBack(-4.56) - 0.05]], stone: SHADE, seed: 13 });
  const pane = { u0: -4.95, u1: -4.62, y0: 24.72, y1: 25.48, style: 'one', make: 'casement', paint: WHITE, frame: 0.05, deep: 0.1, sill: false, ajar: false };
  flank(m, f, RANGE, -1, [[-4.5, aBack(-4.5) - 0.05], [K, KY - 0.05], [N, NY - 0.05]], TAWNY, FOOT, { holes: some ? [pane] : [], seed: 15 });
  wallFace(m, back, { u0: -AL, u1: -RANGE, o: -N, y0: FOOT, top: [[-AL, NY - 0.05], [-RANGE, NY - 0.05]], holes: some ? [sash(-6.6, -5.8, 23.1, 23.95), sash(-11.4, -10.6, 23.1, 23.95)] : [], stone: SHADE, seed: 17 });
  flank(m, f, AL, 1, [[0, T], [AM, AR - 0.04], [K, KY - 0.05], [N, NY - 0.05]], SHADE, FOOT, { seed: 19 });
  // the bump behind, under the end of the same slope
  { const a = 7.6, b = 9.3, q = -8.55, y = (o) => NY - (N - o) * 0.5; m.wall(back, { u0: -b, u1: -a, o: -q, y0: FOOT, top: [[-b, y(q) - 0.05], [-a, y(q) - 0.05]], look: SHADE.look }); for (const [u, w] of [[a, -1], [b, 1]]) flank(m, f, u, w, [[N, NY - 0.05], [q, y(q) - 0.05]], SHADE.look, FOOT); slope(m, f, a - 0.1, b + 0.1, [N - 0.2, y(N - 0.2) + 0.04], [q - 0.15, y(q - 0.15)], purple, {}, 29); }
  slope(m, f, -0.09, AL + 0.06, [AM, AR], [0.28, aFront(0.28)], purple, { ridge: 0.18, all: 0.1, seed: 3 }, 21, big); slope(m, f, -0.09, AL + 0.06, [AM, AR], [K - 0.1, aBack(K - 0.1)], purple, { ridge: 0.18, all: 0.1, seed: 3 }, 30, big);
  slope(m, f, RANGE - 0.07, AL + 0.06, [K, KY + 0.01], [N - 0.25, aBack(N - 0.25)], purple, { all: 0.16, seed: 6 }, 27, big); ridge(m, f, 0.5, AL - 0.5, AM, AR + 0.075, AF, of('concrete', 0x6a6970), { r: 0.11, long: 0.4 });
  if (fine) m.skylight(f, { u0: 5.65, u1: 6.3, mid: AM, ridge: AR, o: K, y: KY, from: 0.5, to: 0.76 });
  // what is left of the west stack; the east one of old stone with a breast below it; a small one at the back's far end
  oldStack(m, f, [0.03, 0.55, -2.39, -1.84, 27.3, 28.13], { courses: [0.42], seed: 3, pale: 0.6, tones: hues([0x85827a, 0x8f8c84, 0x7a776f]) }); if (fine) box(m, f, 0.5, 1.3, AM - 0.07, AM + 0.07, AR, AR + 0.1, LIME);
  { const a = AL, b = AL + 0.34, y = 27.5; flank(m, f, b, 1, [[-1.66, y - 0.12], [-2.6, y - 0.12]], SHADE, FOOT, { seed: 31 }); wallFace(m, f, { u0: a, u1: b, o: -1.66, y0: FOOT, top: [[a, y], [b, y - 0.12]], stone: SHADE, seed: 33 }); wallFace(m, back, { u0: -b, u1: -a, o: 2.6, y0: FOOT, top: [[-b, y - 0.12], [-a, y]], stone: SHADE, seed: 35 }); m.flat(f, [[a - 0.05, -2.64, y + 0.02], [a - 0.05, -1.62, y + 0.02], [b + 0.04, -1.62, y - 0.13], [b + 0.04, -2.64, y - 0.13]], [0.3, 0, 1], LIME); }
  oldStack(m, f, [AL - 0.62, AL + 0.1, -2.55, -1.65, 27.2, 27.95], { seed: 7, courses: [0.3] }); oldStack(m, f, [AL - 0.56, AL + 0.04, -2.46, -1.74, 27.8, 28.42], { seed: 9, courses: [0.3] });
  turnedPot(m, f, AL - 0.26, AM, [[0.15, 28.36], [0.145, 28.44], [0.125, 28.5], [0.12, 28.68], [0.165, 28.78], [0.175, 28.84], [0.13, 28.84]], of('concrete', 0x8f8570));
  oldStack(m, f, [11.84, 12.42, -6.98, -6.14, 24.7, 26.44], { seed: 15, courses: [0.5, 0.9, 1.3], tones: hues([0x857a67, 0x776e5f, 0x938773]) }); turnedPot(m, f, 12.13, -6.56, [[0.14, 26.4], [0.13, 26.48], [0.105, 26.78], [0.125, 26.8], [0.125, 26.85], [0.09, 26.85]], of('concrete', 0x8a5140));
  // gutters and pipes: the front's runs down the corner and off along the lean-to
  const e = aFront(0.28); if (near) { gutter(m, f, -0.06, AL + 0.04, 0.25, e, WHITE); gutter(m, back, -4.1, 0.05, 4.86, aBack(-4.86), WHITE); for (const [a, b] of [[-AL, -9.45], [-7.45, -RANGE]]) gutter(m, back, a, b, 7.82, aBack(-7.84), DARK); } else if (some) m.box(f, -0.06, AL + 0.04, 0.25, 0.36, e - 0.07, e + 0.01, WHITE, { under: true });
  bentPipe(m, f, [[0.06, 0.3, e - 0.04], [0.06, 0.12, e - 0.2], [0.06, 0.07, e - 0.26], [0.06, 0.07, 25.66], [-0.1, 0.1, 25.6], [-0.85, 0.12, 25.54]], WHITE); bentPipe(m, f, [[-0.05, -4.84, 25.98], [-0.05, -4.63, 25.84], [-0.05, -4.63, 23.1]], WHITE); bentPipe(m, f, [[RANGE - 0.05, -4.66, 24.55], [RANGE - 0.05, -7.75, 24.5]], WHITE, 0.028);
}
// The lean-to before the gable: old stone with the last of its limewash, grey corrugated sheets between white boards.
function lean(m) {
  const f = A, g = f.across(0, 0, -1), L = 5.59, a = -4.5, b = 0.2, top = 25.55, low = 25.08, y = (d) => top - ((top - low) * d) / L, back = f.back(0, 0), put = (k, w, seed) => wallFace(m, k, { ...w, stone: TAWNY, seed });
  put(g, { u0: a + 0.1, u1: b - 0.1, o: L - 0.1, y0: FOOT + 1, top: [[a + 0.1, y(L) - 0.1], [b - 0.1, y(L) - 0.1]] }, 41); put(f, { u0: 0.1 - L, u1: 0, o: b - 0.1, y0: FOOT + 1, top: [[0.1 - L, y(L) - 0.08], [0, top - 0.06]] }, 43); put(back, { u0: 0, u1: L - 0.1, o: -a - 0.1, y0: FOOT, top: [[0, top - 0.06], [L - 0.1, y(L) - 0.08]] }, 45);
  limeFlakes(m, g, { u0: a + 0.2, u1: b - 0.25, o: L - 0.1, y0: 23.3, y1: low - 0.2, many: 420 }); corrugated(m, g, { u0: a, u1: b, o0: 0, y0: top, o1: L, y1: low }, of('concrete', 0x57565a), { pitch: 0.146, deep: 0.05, seed: 4, vary: 0.1 }); if (m.level <= 0.5) return;
  bargeBoard(m, g, [a, L - 0.03, low - 0.02], [b, L - 0.03, low - 0.02], [0, 1], WHITE, 0.17); bargeBoard(m, g, [b, 0, top + 0.01], [b, L - 0.03, low + 0.01], [1, 0], WHITE, 0.16); bargeBoard(m, g, [a, 0, top + 0.01], [a, L - 0.03, low + 0.01], [-1, 0], WHITE, 0.16); m.box(g, a + 0.05, b - 0.05, -0.01, 0.06, top - 0.03, top + 0.11, of('concrete', 0x9b988f));
}

// ---- B, the two-storey house
const BL = 8.66, BD = -5.51, BM = -2.83, BR = 28.05, bRoof = (o) => (o > BM ? BR - (o - BM) * 0.629 : BR - (BM - o) * 0.679);
function tall(m) {
  const f = B, some = m.level > 0.5, near = m.level > 2, T = bRoof(0) - 0.04, back = f.back(0, 0), line = [[0, T], [BM, BR - 0.04], [BD, bRoof(BD) - 0.05]], pale = { slate: PALE, growth: LICHEN }, small = { wide: 0.22, gauge: 0.17 }, grown = { ridge: 0.5, all: 0.2, seed: 8 };
  const ups = [sash(2.37, 3.12, 24.85, 25.95), sash(5.7, 6.45, 24.8, 25.9)].map((h) => ({ ...h, ledge: true })), lows = said([sash(2.4, 3.2, 23.25, 24.32, [3, 2]), sash(5.65, 6.45, 23.25, 24.3, [3, 2]), { u0: 4.08, u1: 4.94, y0: 22.35, y1: 24.34, style: 'door', leaf: 'boards', paint: gloss(0x5a3f2b, 'grey'), frame: gloss(0x6a4c35, 'grey'), deep: 0.18, sill: false }]);
  wallFace(m, f, { u0: 0, u1: BL, y0: FOOT, top: [[0, T], [BL, T]], holes: [...ups, ...lows], stone: SQUARED, seed: 51 }); flank(m, f, 0, -1, line, SHADE, FOOT, { seed: 53 }); flank(m, f, BL, 1, line, SQUARED, FOOT, { seed: 55 });
  m.wall(back, { u0: -BL, u1: 0, o: -BD, y0: FOOT, top: [[-BL, bRoof(BD) - 0.05], [0, bRoof(BD) - 0.05]], look: of('render', 0xbfae9c), holes: [sash(-3.35, -2.6, 25.2, 25.95)] });
  slope(m, f, -0.07, BL + 0.07, [BM, BR], [0.28, bRoof(0.28)], pale, grown, 57, small); slope(m, f, -0.07, BL + 0.07, [BM, BR], [BD - 0.25, bRoof(BD - 0.25)], pale, grown, 66, small); ridge(m, f, 0.45, BL - 0.75, BM, BR + 0.075, 0.65, of('concrete', 0x8b8a84), { r: 0.11, long: 0.4 });
  const RED = [0x86523c, 0x936048, 0x774737, 0x9a6a52, 0x80594a].map((c) => of('concrete', c)), MORTAR = of('concrete', 0xa09482);
  for (const [u, cowl, s] of [[0.26, true, 3], [8.13, false, 8]]) { brickStack(m, f, { u, o: BM, y0: 27.55, y1: 28.74, w: 0.42, l: 0.84, bricks: RED, mortar: MORTAR, pots: 0, foot: 0.52, footing: MORTAR, seed: s }); if (near) turnedPot(m, f, u, BM, [[0.25, 28.76], [0.2, 28.82], [0.12, 28.87]], MORTAR);
    turnedPot(m, f, u, BM, [[0.115, 28.76], [0.11, 28.85], [0.095, 29.1], [0.115, 29.12], [0.115, 29.17], [0.08, 29.17]], of('concrete', 0x8a5140)); if (cowl && some) turnedPot(m, f, u, BM, [[0.06, 29.15], [0.06, 29.25], [0.13, 29.26], [0.12, 29.31], [0.001, 29.34]], of('concrete', 0x3b3a3a)); }
  if (near) { gutter(m, f, -0.05, BL + 0.05, 0.25, bRoof(0.28), DARK); gutter(m, back, -BL, 0, -BD + 0.22, bRoof(BD - 0.25), DARK); }
}
// Its wing along the lane, one storey, the north side stepped back near the end.
const CL = 12.45, CM = -1.9, CR = 25.65, cSouth = (o) => CR - (o - CM) * 0.642, cNorth = (o) => CR - (CM - o) * 0.42, STEP = 8.5;
function wing(m) {
  const f = C, near = m.level > 2, T = cSouth(0) - 0.05, E = -4.23, D = -6.05, back = f.back(0, 0), BLUE = gloss(0xb9c3cc), violet = { slate: VIOLET, growth: MOSS }, line = [[0, T], [CM, CR - 0.05], [E, cNorth(E) - 0.05]], plank = { style: 'door', leaf: 'boards', sill: false, step: false };
  wallFace(m, f, { u0: 0, u1: CL, y0: FOOT, top: [[0, T], [CL, T]], holes: [{ ...plank, u0: 8.9, u1: 9.75, y0: 22.35, y1: 24.15, paint: gloss(0x4b4740, 'grey'), frame: gloss(0xa9a396), deep: 0.16 }], stone: SHADE, seed: 61 });
  flank(m, f, 0, -1, line, SHADE, FOOT, { seed: 63 }); flank(m, f, CL, 1, line, BROWN, FOOT, { seed: 65 }); flank(m, f, STEP, 1, [[E + 0.05, cNorth(E) - 0.05], [D, cNorth(D) - 0.05]], BROWN, FOOT, { seed: 67, holes: [{ ...plank, u0: -5.25, u1: -4.45, y0: 22.0, y1: 24.0, paint: BLUE, frame: BLUE, deep: 0.1 }] });
  for (const [a, b, o] of [[-CL, -STEP, E], [-STEP, 0.9, D]]) wallFace(m, back, { u0: a, u1: b, o: -o, y0: FOOT, top: [[a, cNorth(o) - 0.05], [b, cNorth(o) - 0.05]], stone: SHADE, seed: 69 + o });
  slope(m, f, -0.05, CL + 0.06, [CM, CR], [0.26, cSouth(0.26)], violet, { ridge: 0.2, all: 0.1, seed: 2 }, 71); slope(m, f, STEP, CL + 0.06, [CM, CR], [E - 0.2, cNorth(E - 0.2)], violet, { ridge: 0.2, seed: 5 }, 73); slope(m, f, -0.9, STEP, [CM, CR], [D - 0.2, cNorth(D - 0.2)], violet, { ridge: 0.2, seed: 7 }, 75); ridge(m, f, 0, CL + 0.04, CM, CR + 0.07, 0.5, of('concrete', 0x5b5960), { r: 0.1, long: 0.4 });
  const e = cSouth(0.26); if (near) { gutter(m, f, -0.05, CL + 0.04, 0.23, e, DARK); gutter(m, back, -CL, -STEP, -E + 0.17, cNorth(E - 0.2), WHITE); } bentPipe(m, f, [[CL - 0.08, 0.28, e - 0.05], [CL - 0.08, 0.07, e - 0.2], [CL - 0.08, 0.07, 22.3]], gloss(0xc9c0b0), 0.038); bentPipe(m, f, [[CL - 0.05, E - 0.2, 24.5], [CL + 0.05, E - 0.06, 24.3], [CL + 0.05, E - 0.06, 22.2]], WHITE, 0.038);
}

// ---- What stands about them
// The wall along New Lane under its ivy, higher on the far side where the lane drops (P1640), and the low shed in the yard behind it, of which only a pale flat roof shows.
const NEW_LANE = [[-1900.65, 1836.31, 22.9, 2.0], [-1901.94, 1833.65, 22.7, 2.2], [-1903.28, 1829.62, 22.4, 2.55], [-1905.54, 1824.81, 22.1, 3.0], [-1908.16, 1819.12, 21.9, 3.3]];
function lane(m) { iviedWall(m, NEW_LANE, { stones: TAWNY, seed: 6 }); }
function shed(m) { m.box(A, -2.7, -0.2, -9.1, -6.2, 21.3, 24.28, TAWNY.look, { back: true }); m.box(A, -2.85, -0.05, -9.25, -6.05, 24.28, 24.4, of('concrete', 0xa9b2b8), { back: true, under: true }); }
// The garden before both houses, a rose gone wild, ivy and brambles in one thicket over an old boulder wall (P252, P1094); round shrubs at the lean-to's corner and by B's north end, that one in cream flower; the big cabbage palm by the wing's end (P1636); the pole by the lane.
const OLD_WALL = [[-1900.3, 1841.7, 23.45], [-1899.6, 1842.2, 23.5], [-1898.3, 1842.95, 23.55], [-1896.8, 1843.4, 23.55], [-1894.6, 1843.7, 23.5], [-1892.4, 1843.95, 23.45], [-1890, 1844.15, 23.3], [-1888.6, 1844.4, 23.2]], MAP = new Frame(0, 0, 1, 0);
const SHRUBS = [[A, -5.95, -0.75, 23.3, 0.5, 1.15], [A, -5.75, 0.05, 23.3, 0.55, 1.6], [A, -5.1, 0.5, 23.3, 0.75, 1.75], [A, -4.2, 0.6, 23.3, 0.7, 1.95], [A, -3.2, 0.5, 23.2, 0.7, 2.1], [B, 0.5, 1.15, 22.3, 0.95, 2.75, 0.16], [B, 1.5, 1.35, 22.4, 0.8, 2.3, 0.16], [B, -0.4, 1.9, 22.4, 0.8, 2.5]];
const PALM = C.at(14.9, -1.55, 0), BOUGHS = [[0, 1.15, 25.25], [1.25, 1.2, 25.45], [2.5, 1.15, 25.6], [3.75, 1.2, 25.35], [5, 1.15, 25.4], [0.6, 0.55, 26.25], [3.2, 0.5, 26.35]];
function garden(m) {
  const over = thicket(m, { at: [-1902, 1838], base: 22, heights: THICKET, foot: 23.2, wild: (x) => (x < -1898.5 ? 0.25 : -0.12) });
  for (const [i, [g, u, o, y, r, h, flowers]] of SHRUBS.entries()) { const [x, , z] = g.at(u, o, 0); leafMound(m, [x, z, y], r, h, { looks: i < 2 || i > 4 ? undefined : BRIER, flowers, seed: i + 1 }); }
  const round = SHRUBS.map(([g, u, o, y, r, h]) => { const [x, , z] = g.at(u, o, 0); return (a, b) => { const d = Math.hypot(a - x, b - z) / r; return d < 1 ? y + h * Math.sqrt(1 - d * d) : -Infinity; }; }); roseHeads(m, (x, z) => Math.max(over(x, z), ...round.map((q) => q(x, z))), EYE, BLOOMS);
  boulderWall(m, MAP, OLD_WALL.map(([x, z, y]) => [x, z, y, y + 0.85]), { looks: [0x7d7566, 0x8a806e, 0x70685b, 0x958a76].map((c) => of('concrete', c)), wide: 0.55, size: 0.38, seed: 3, round: true });
  forkedTrunk(m, [PALM[0], PALM[2]], 21.6, 23.95, BOUGHS); telegraphPole(m, [-1900.6, 1847.9], 22.4, 31);
}
const BLOOMS = [[0.534, -0.154, -0.832], [0.63, -0.126, -0.766], [0.678, -0.187, -0.71], [0.705, -0.206, -0.679], [0.763, -0.177, -0.621], [0.828, -0.154, -0.539], [0.82, -0.152, -0.551], [0.717, -0.247, -0.652], [0.673, -0.274, -0.687], [0.661, -0.294, -0.691], [0.772, -0.199, -0.604], [0.916, -0.154, -0.37], [0.929, -0.143, -0.341], [0.922, -0.174, -0.346], [0.945, -0.123, -0.305], [0.947, -0.129, -0.293], [0.954, -0.146, -0.261], [0.932, -0.183, -0.314], [0.864, -0.197, -0.463], [0.716, -0.202, -0.669], [0.736, -0.201, -0.647], [0.766, -0.239, -0.597], [0.775, -0.251, -0.58]], EYE = [-1903.74, 25.56, 1845.88]; // which way each white flower lies from where P1094 was taken

export const AGNES_MIDDLE_TOWN = { 234332495: built(house, lean, lane, (m) => grow(m, 'agnesnewlane')), 234332490: built(tall, wing, garden, (m) => grow(m, 'agnesmiddletown')), 883614014: built(shed) };
