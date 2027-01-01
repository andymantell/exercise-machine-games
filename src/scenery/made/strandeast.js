// The Strand, Hugh Town: its east end, six houses on from Rose Cottage. Two low ones in its row (OpenStreetMap 992434279, ..278), three tall ones under one steep slate roof (..275, 232777080, ..276) and the brown-tiled house set back behind its garden wall and hedge (..277).
// P1146 and P319 along the street, P206 and P80 from the quay, P459 and P463 over the water, solved together with the laser survey and with Rose Cottage where it already stood.
// Not seen, so judged: everything behind the ridges below the roofs (the wings' places and heights are the survey's, their walls and windows by rule), and the brown house's ground floor behind the hedge.
// u runs along the front westwards, 0 at Rose Cottage, so the tall houses are at -17 to -32; o out from it; heights are above mean sea level.
import { block, chance, gutter, pipe, ridge } from '../kit.js';
import { hewn, blunt, fitted, oldwall, stump } from '../hewn.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { chimneyPot, wornStack } from '../kit/chimneys.js';
import { downpipe, rustRun, wallCable } from '../kit/fittings.js';
import { pavement } from '../kit/ground.js';
import { grow, hedgeAlong } from '../kit/planting.js';
import { tileSlope, vergeBed } from '../kit/roofs.js';
import { backBlock, gabledWing, OLD_RUBBLE as RUBBLE } from '../kit/walls.js';
import { boxSash, casement, doorBand, sillsAt, stoneSides } from '../kit/windows.js';
import { lineWall } from '../kit/yardwalls.js';

export const M = new Frame(539.146, -612.651, -0.83529744, 0.54979831), N = new Frame(576.206, -631.093, -0.84370932, 0.53680032);
const street = (u) => 4.86 - 0.0135 * u, FOOT = 3.9, EDGE = 0.14;
const WHITE = gloss(0xeff0ee), STAINED = gloss(0x2b2421, 'brown'), BLACK = gloss(0x1b1c1e, 'black'), IRON = gloss(0x34332f, 'black'), PLANKS = gloss(0xe2e1dc), DUN = gloss(0x6d675c, 'brown'), BROWN_DOOR = gloss(0x5c3f2a, 'brown'), GREEN_DOOR = gloss(0x1d382e, 'green'), BEIGE = gloss(0xb9a98a), TIMBER = of('boards', 0x94856c);
const MORTAR = of('concrete', 0x8b8070), CEMENT = of('concrete', 0x7d776a), STACK = of('concrete', 0x68645a), SILL = of('slate', 0x5b5a55), BACKS = of('render', 0xc9c3b4), DASH = of('render', 0x8c7d68), TAN = of('render', 0xc2ae8a), RIDGE = of('slate', 0x7a6b4c), CLAY = of('concrete', 0x5f2a23), VERGE = of('concrete', 0x85734c), EARTH = of('concrete', 0x5d5038), REDDISH = of('concrete', 0x5d4c43);
const TILES = { far: 0x534b46, tones: [0x534b46, 0x4e4642, 0x59504a], wide: 0.3, gauge: 0.34 };
const KERBS = [0x827d72, 0x7a756a, 0x888276].map((c) => of('concrete', c));
const TONES = [0x968a76, 0xa19583, 0x8b806f, 0xa89e8d, 0x867b68, 0xa49881, 0x928672, 0x9d9383].map(lin), GABLE = [0x7f7767, 0x8a8170, 0x756d5f, 0x8f8676, 0x6e675a, 0x857a66].map(lin), MIXED = [0x999183, 0xa59e90, 0x8f887c, 0xb1a99a, 0x9d8e79, 0x968e81, 0xa79782, 0x878175, 0x9e978b, 0xa88973, 0x9b9487, 0x918a7e].map(lin), DRESSED = [0x918470, 0x8c8273, 0x9b8c75, 0x8e7c65].map(lin);
const SLATES = { slate: [0x62605c, 0x6a6863, 0x5a5955, 0x706e68], growth: [0x8a7846, 0x957f45, 0x7c6e48, 0xa3833f] };

// Each house: a, b its ends; up, low: its windows [u0, u1, y0, y1]; door [u0, u1, y0, y1]; its paint, how far its windows stand back, its slates' lichen.
const LOW = { ridge: [-2.65, 10.52], eave: 8.8, rear: [-8.2, 8.5] }, TALL = { ridge: [-4.47, 12.93], eave: 9.64, rear: [-8.6, 9.95] };
const HOUSES = {
  992434279: { ...LOW, a: -9.2, b: -0.49, seed: 3, paint: WHITE, spout: BLACK, grown: { ridge: 0.4, all: 0.06 }, up: [[-7.17, -6.5, 6.99, 8.23], [-5.1, -4.44, 7.0, 8.23], [-3.08, -2.4, 6.99, 8.22]], low: [[-7.24, -6.57, 5.27, 6.54], [-3.07, -2.39, 5.25, 6.48]], door: [-5.32, -4.57, 4.97, 6.78], leaf: BROWN_DOOR, band: 0.13 },
  992434278: { ...LOW, a: -17.05, b: -9.2, seed: 5, paint: WHITE, spout: WHITE, grown: { ridge: 0.45, all: 0.07, left: 0.15 }, up: [[-15.48, -14.78, 7.42, 8.55], [-13.53, -12.82, 7.42, 8.43], [-11.55, -10.86, 7.42, 8.43]], low: [[-15.48, -14.8, 5.6, 6.87], [-11.56, -10.85, 5.62, 6.85]], door: [-13.68, -12.93, 5.03, 6.95], leaf: GREEN_DOOR, band: 0.15 },
  992434275: { ...TALL, a: -22, b: -17.05, seed: 7, paint: WHITE, spout: WHITE, grown: { ridge: 0.65, all: 0.14 }, up: [[-21.54, -20.87, 7.74, 8.86], [-19.51, -18.8, 7.7, 8.85]], low: [[-19.55, -18.86, 5.59, 7.01]], door: [-21.6, -20.8, 5.13, 7.03], leaf: DUN, heads: [[-19.8, -18.5, 8.85, 9.14], [-21.95, -18.5, 7.03, 7.3]] },
  232777080: { ...TALL, a: -26.75, b: -22, seed: 11, paint: STAINED, spout: WHITE, deep: 0.17, grown: { ridge: 0.6, all: 0.14 }, up: [[-25.79, -25.07, 7.72, 8.91], [-22.96, -22.28, 7.71, 8.89]], low: [[-25.79, -25.01, 5.72, 7.06]], door: [-23, -22.2, 5.15, 7.04], leaf: STAINED, heads: [[-26.1, -24.75, 7.06, 7.33], [-23.3, -21.96, 7.04, 7.32]] },
  992434276: { ...TALL, a: -32.25, b: -26.75, seed: 13, paint: WHITE, spout: WHITE, grown: { ridge: 0.7, all: 0.18, left: 0.5 }, up: [[-30.41, -29.68, 7.74, 8.93]], low: [[-30.66, -29.77, 5.81, 7.0]], door: [-28.57, -27.77, 5.22, 7.03], leaf: PLANKS, heads: [[-30.9, -29.5, 8.95, 9.22], [-28.9, -27.5, 7.03, 7.32], [-31, -29.45, 7.0, 7.26]] },
};

// One house of the row: its front of old granite, its two slopes, its back wall, gutter and pavement.
function house(m, h) {
  const { a, b, seed, ridge: [mid, top], eave, rear: [back, low], deep = 0.12, door: [u0, u1, y0, y1] } = h, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, fall = (top - eave) / (EDGE - mid), rise = (top - low) / (mid - back), tall = top > 12;
  const win = (w) => boxSash(...w, 2, { paint: h.paint, frame: 0.07, deep, ...(h.paint === STAINED && { style: { grid: [1, 2] } }) }), wins = [...h.up, ...h.low].map(win), door = { u0, u1, y0, y1, style: 'door', leaf: tall ? 'boards' : 'panel', plain: tall, straps: false, paint: h.leaf, frame: h.band ? WHITE : h.leaf, deep: 0.2, step: false, sill: false };
  const heads = (h.heads ?? h.low.map(([p, q, , y], i) => [p - 0.27, q + 0.25 + 0.1 * (i % 2), y, y + 0.28])).map(([p, q, r, s]) => ({ u0: p, u1: q, y0: r, y1: s })), lay = near ? { high: tall ? [0.2, 0.42] : [0.16, 0.34], long: [0.9, 2.2], slips: 0.3, cell: 0.08 } : { high: [0.26, 0.44], long: [1.4, 2.6], slips: 0.05 };
  oldwall(m, M, { u0: a, u1: b, y0: near ? 4.5 : FOOT, top: [[a, eave + 0.02], [b, eave + 0.02]], holes: [...wins, door] }, { tones: TONES, mortar: MORTAR, fit: true, pale: 0.07, seed, skip: heads, joint: 0.018, ...lay });
  if (fine) heads.forEach((q, i) => hewn(m, M, blunt(q.u0, q.u1, q.y0, q.y1, seed + i), { color: TONES[[3, 1, 5][(i + seed) % 3]] }, { seed: seed + i * 3.1, pale: 0.15, cell: 0.08 }));
  sillsAt(m, M, 0.01, wins, SILL, 0.05); stoneSides(m, M, [...wins, ...(h.band ? [] : [door])], 0.19); if (h.band) doorBand(m, M, door, { wide: h.band, foot: y0 - 0.1 }); if (some) m.box(M, u0 - 0.04, u1 + 0.04, -0.22, 0.09, y0 - 0.35, y0, CEMENT);
  // the roof; over its own gable the tall one's slates run on behind the lower house's stack
  const jog = h === HOUSES[992434275] ? (mid + 2.1) * -Math.hypot(1, fall) : 0, grown = lichen({ ...h.grown, long: b - a, seed }), from = a - (a < -32 ? 0.05 : 0), lay2 = { left: () => from, ...SLATES, grown, seed };
  slated(m, M, { ...lay2, right: (v) => (jog && v < jog ? -16.5 : b), top: [mid, top], foot: [EDGE, eave], gauge: 0.2, wide: 0.3 }); slated(m, M, { ...lay2, right: () => (jog ? -16.5 : b), top: [mid, top], foot: [back - 0.12, low - 0.12 * rise], seed: seed + 9, gauge: near ? 0.25 : 0.2, wide: near ? 0.38 : 0.3 }); ridge(m, M, from, jog ? -16.5 : b, mid, top + 0.1, fall, RIDGE);
  m.wall(M.back(0, 0), { u0: -b, u1: -a, o: -back, y0: FOOT, top: [[-b, low - 0.02], [-a, low - 0.02]], look: BACKS, holes: [0.25, 0.68].map((t) => boxSash(-b + (b - a) * t, -b + (b - a) * t + 0.8, low - 1.5, low - 0.4, 2, { paint: h.paint })) });
  if (near) gutter(m, M, a, b, 0.085, eave - 0.03, h.spout); else if (some) m.box(M, a, b, 0.06, 0.2, eave - 0.11, eave - 0.02, h.spout, { under: true });
  pavement(m, M, a, b, street, { seed });
}

const profile = ({ ridge: [mid, top], eave, rear: [back, low] }, d = 0.03) => [[back, low - d], [mid, top - d], [0, eave + (EDGE * (top - eave)) / (EDGE - mid) - d]], turned = (p) => p.map(([o, y]) => [-o, y]).reverse();
const sheer = (m, u, way, h, y0, look) => m.wall(M.across(u, 0, way), way < 0 ? { u0: h.rear[0], u1: 0, y0, top: profile(h), look } : { u0: 0, u1: -h.rear[0], y0, top: turned(profile(h)), look });

const pair = { // the two low houses, 279 and 278
  992434279(m) {
    const h = HOUSES[992434279]; house(m, h); sheer(m, h.b, 1, h, 7.6, CEMENT);
    wornStack(m, M, [-9.15, -8.05, -2.95, -2.2, 10, 11.02], { look: STACK, skirt: 10.5, slump: 0.07, pots: [[-8.93, -2.57, 0.3], [-8.59, -2.57, 0.33], [-8.25, -2.57, 0.3]], clay: CLAY, r: 0.13 });
    wornStack(m, M, [-8.95, -8.25, -5.85, -5.2, 9.2, 10.55], { look: STACK, pots: [[-8.77, -5.52, 0.4], [-8.45, -5.52, 0.4]], clay: CLAY }); if (m.level > 2) { pipe(m, M, -1.07, 0.02, street(-1), 8.72, BLACK, 0.14); m.box(M, -5.1, -4.8, 0.01, 0.03, 6.96, 7.07, WHITE, { under: true }); }
    backBlock(m, M, -5.4, -0.6, -10.3, -8.2, 7.4, 7.55, BACKS, { foot: FOOT, holes: [casement(-3.4, -2.5, 5.9, 7, { split: [0.5] })] });
  },
  992434278(m) {
    const h = HOUSES[992434278]; house(m, h); if (m.level > 1) { pipe(m, M, -9.36, 0.02, street(-9), 8.72, WHITE, 0.14); vergeBed(m, M, -17, [[EDGE, 8.8], [-2.1, 10.32]], { w: 0.14 }); } wallCable(m, M, [[-13.85, 7], [-13.85, 8.6]]);
    backBlock(m, M, -16.2, -12.6, -13.4, -8.2, 6.5, 6.7, BACKS, { foot: FOOT, holes: [casement(-15, -14, 5.2, 6.1, { split: [0.5] })] });
  },
};

const three = { // the three tall ones
  992434275(m) {
    const h = HOUSES[992434275], p = profile(h), y = (o) => h.ridge[1] - ((h.ridge[1] - h.rear[1]) * (h.ridge[0] - o)) / (h.ridge[0] - h.rear[0]), g = M.across(-16.5, 0, 1), cut = -2.1, edge = p[2][1] + ((p[1][1] - p[2][1]) * cut) / h.ridge[0], top = [[-cut, edge], [-h.ridge[0], p[1][1]], [-h.rear[0], p[0][1]]];
    house(m, h); m.wall(M.across(-17.05, 0, 1), { u0: 0, u1: 2.2, y0: 8, top: [[0, p[2][1]], [2.2, edge + 0.05]], look: CEMENT });
    // the gable over the lower roof: cement, with one old opening left as bare stone under its slate (P206)
    m.wall(g, { u0: -cut, u1: -h.rear[0], y0: 7.8, top, look: CEMENT }); m.flat(M, [[-17.06, cut, 7.8], [-16.5, cut, 7.8], [-16.5, cut, edge], [-17.06, cut, edge]], [0, 1, 0], CEMENT);
    if (m.level > 1) { oldwall(m, g, { u0: 3.95, u1: 5.1, y0: 10.6, top: [[3.95, 11.5], [5.1, 11.5]] }, { tones: GABLE, mortar: MORTAR, seed: 5, high: [0.14, 0.24], long: [0.9, 2], joint: 0.012, cell: 0.08 }); m.box(g, 3.8, 5.25, -0.02, 0.06, 11.5, 11.56, SILL, { under: true }); }
    vergeBed(m, M, -17.1, [[EDGE, h.eave], [cut, edge + 0.03]], { side: 1 }); vergeBed(m, M, -16.54, [[cut, edge + 0.03], h.ridge, h.rear], { side: 1, look: CEMENT });
    wornStack(m, M, [-16.98, -16.42, -5.1, -4.15, 12, 13.4], { look: STACK, skirt: 12.95, pots: [[-16.7, -4.85, 0.5], [-16.7, -4.4, 0.52]], clay: CLAY });
    wornStack(m, M, [-17.1, -16.5, -2.95, -2.08, 8.6, 12.17], { look: STACK, pots: [[-16.8, -2.78, 0.45], [-16.8, -2.52, 0.48], [-16.8, -2.26, 0.45]], clay: CLAY, r: 0.095 });
    m.skylight(M, { u0: -20, u1: -19.3, mid: h.ridge[0], ridge: h.ridge[1], o: h.rear[0], y: h.rear[1], from: 0.4, to: 0.58 }); wallCable(m, M, [[-21.8, 7.1], [-21.8, 9.45]]);
    backBlock(m, M, -22, -18, -13, -8.6, 9.6, 9.85, BACKS, { foot: FOOT, holes: [casement(-20.6, -19.5, 8, 9.2, { split: [0.5] }), casement(-20.6, -19.5, 5.7, 6.9, { split: [0.5] })] }); void y;
  },
  232777080(m) {
    const h = HOUSES[232777080], at = { mid: h.ridge[0], ridge: h.ridge[1], o: h.rear[0], y: h.rear[1] }; house(m, h); wallCable(m, M, [[-23.15, 7.2], [-23.15, 9.45]]); wallCable(m, M, [[-25.95, 5.6], [-25.95, 6.7]]);
    for (const [u0, u1, from, to] of [[-24.9, -24.3, 0.42, 0.66], [-24.15, -23.55, 0.42, 0.66], [-25.9, -25.2, 0.42, 0.66]]) m.skylight(M, { ...at, u0, u1, from, to });
    if (m.level > 1) { downpipe(m, M, -26.4, 0.01, street(-26.4), 9.12, WHITE); m.box(M, -26.53, -26.27, 0.02, 0.24, 9.1, 9.46, WHITE, { under: true }); m.box(M, -22.85, -22.55, 0.01, 0.035, 7.1, 7.27, WHITE, { under: true }); }
    backBlock(m, M, -26, -23, -16, -8.6, 7.9, 8.1, BACKS, { foot: FOOT, holes: [casement(-25, -24, 6.1, 7.2, { split: [0.5] })] });
  },
  992434276(m) {
    const h = HOUSES[992434276], g = M.across(-32.25, 0, -1), p = profile(h), near = m.level > 2, pane = { u0: -4.6, u1: -4.2, y0: 8.05, y1: 8.8, make: 'casement', style: { split: [], grid: [2, 3] }, paint: WHITE, frame: 0.045, deep: 0.03, sill: false, ajar: false }, cut = -6.2, over = p[1][1] - ((p[1][1] - p[0][1]) * (h.ridge[0] - cut)) / (h.ridge[0] - h.rear[0]); house(m, h);
    // its gable over the garden: smaller rougher stones, darker; behind the brown house's roof it is only closed
    oldwall(m, g, { u0: cut, u1: 0, y0: near ? 5 : FOOT, top: [[cut, over], p[1], p[2]], holes: [pane] }, { tones: GABLE, mortar: of('concrete', 0x716a5c), pale: 0.12, moss: 0.06, seed: 23, fit: true, high: near ? [0.14, 0.3] : [0.26, 0.42], long: near ? [0.8, 1.9] : [1.3, 2.4], slips: near ? 0.5 : 0, joint: 0.02, cell: near ? 0.09 : undefined }); m.wall(g, { u0: h.rear[0], u1: cut, y0: FOOT, top: [p[0], [cut, over]], look: BACKS });
    for (const line of [[[EDGE, h.eave], [-3.7, h.ridge[1] - 0.77 * 0.709]], [[-5.3, h.ridge[1] - 0.83 * 0.722], h.rear]]) vergeBed(m, M, -32.22, line, { side: -1, w: 0.12, look: VERGE });
    // its stack of bare granite, astride the gable
    const S = { u0: -32.3, u1: -31.5, o0: -5.3, o1: -3.7, y0: 12.0, y1: 13.28 }; if (m.level > 1) { stump(m, M, S, { courses: [0.34, 0.7, 1.03], tones: GABLE, moss: 0.15, pale: 0.2, ragged: 0.018, seed: 6 }); } else m.box(M, S.u0, S.u1, S.o0, S.o1, S.y0, S.y1, { ...CEMENT, color: GABLE[1] }, { back: true }); for (const o of [-4.72, -4.16]) chimneyPot(m, M, -31.88, o, 13.28, 0.55, CLAY, 0.12);
    wornStack(m, M, [-27.5, -26.85, -5.05, -3.85, 11.9, 13.46], { look: STACK, skirt: 12.95, pots: [[-27.18, -4.75, 0.42], [-27.18, -4.25, 0.6]], clay: CLAY });
    m.skylight(M, { u0: -30.5, u1: -29.1, mid: h.ridge[0], ridge: h.ridge[1], o: h.rear[0], y: h.rear[1], from: 0.37, to: 0.64, bar: true });
    rustRun(m, M, -31.75, 5.6, 8.35); if (near) { pipe(m, M, -26.83, 0.02, street(-27), 9.4, IRON, 0.16); pipe(m, M, -26.64, 0.02, street(-27), 9.4, IRON, 0.16); m.box(M, -28.4, -28.2, 0.02, 0.04, 7.1, 7.22, WHITE, { under: true }); } wallCable(m, M, [[-27.8, 7.3], [-27.8, 9.45]]);
    backBlock(m, M, -32.6, -28.8, -20, -8.6, 8.2, 8.35, BACKS, { foot: FOOT, holes: [casement(-31.6, -30.2, 6.2, 7.4, { split: [0.5] })] });
  },
};

// The brown-tiled house: a front of mixed rubble with sashes three panes wide, pebbledash round the corner, a wing behind.
function brown(m) {
  const near = m.level > 2, some = m.level > 0.5, W = 8.98, mid = -3.65, top = 12.85, eave = 10.7, back = -7.3, low = 10.6, fall = (top - eave) / (0.15 - mid), ends = [[back, low], [mid, top - 0.02], [0, eave + 0.15 * fall - 0.02]], sash = (...w) => boxSash(...w, 3, { paint: WHITE, frame: 0.1, deep: 0.05, style: { grid: [3, 2] } });
  const wins = [sash(1.65, 2.97, 9.22, 10.48), sash(4.2, 5.33, 9.42, 10.47), sash(6.6, 7.88, 9.21, 10.48), sash(1.62, 2.95, 6.55, 7.9), { ...sash(4.2, 5.25, 6.6, 7.88), ajar: 0 }, sash(6.55, 7.78, 6.58, 7.92)], blocks = [];
  for (let y = 5.2, i = 0; y < 10.55; i++) { const h = Math.min(0.28 + 0.16 * ((i * 7) % 5) / 4, 10.62 - y); blocks.push({ u0: 0.02, u1: i % 2 ? 0.34 : 0.62, y0: y, y1: y + h - 0.012, i }); y += h; }
  for (const w of wins) for (const [u0, u1] of [[w.u0 - 0.3, w.u0 - 0.01], [w.u1 + 0.01, w.u1 + 0.32]]) for (let k = 0; k < 3; k++) { const y = w.y0 + (k * (w.y1 - w.y0)) / 3; if (y > 9 || u0 > 4) blocks.push({ u0, u1, y0: y, y1: y + (w.y1 - w.y0) / 3 - 0.014, i: k + Math.round(u0) }); } const caps = wins.slice(3).map((w, i) => ({ u0: w.u0 - 0.3, u1: w.u1 + 0.3, y0: w.y1, y1: w.y1 + 0.3, i }));
  oldwall(m, N, { u0: 0, u1: W, y0: near ? 5 : FOOT, top: [[0, eave], [W, eave]], holes: wins }, { tones: MIXED, mortar: of('concrete', 0x8f8571), fit: true, pale: 0.16, seed: 29, skip: [...blocks, ...caps], high: near ? [0.1, 0.27] : [0.24, 0.4], long: near ? [0.8, 1.8] : [1.2, 2.2], slips: near ? 0.5 : 0, joint: 0.02, cell: near ? 0.09 : undefined });
  if (m.level > 1) for (const q of [...blocks, ...caps]) hewn(m, N, blunt(q.u0, q.u1, q.y0, q.y1, q.i + 3), { color: DRESSED[(q.i * 3) % 4] }, { seed: q.i * 2.3 + q.u0, pale: 0.1, orange: 0.03, cell: 0.09 });
  sillsAt(m, N, 0.02, wins, SILL, 0.06);
  // the end towards number 12: dressed stones at the corner, then pebbledash and two plastic windows
  const g = N.across(0, 0, -1), light = (y0, y1, t) => casement(-1.86, -0.95, y0, y1, { split: [], vent: [t] }); m.wall(g, { u0: back, u1: 0, y0: FOOT, top: ends, look: DASH, holes: [light(9.15, 10.5, 0.52), light(6.45, 7.85, 0.5)] }); sillsAt(m, g, 0.02, [light(9.15, 10.5), light(6.45, 7.85)], SILL, 0.05);
  if (m.level > 1) { for (let y = 5.2, i = 0; y < 10.5; i++) { const h = Math.min(0.28 + 0.16 * ((i * 7) % 5) / 4, 10.62 - y), c = i % 3 ? -0.45 : -2; for (const [p, q] of c < -1 ? [[-0.84, -0.01]] : [[-0.84, c - 0.01], [c, -0.01]]) hewn(m, g, blunt(p, q, y, y + h - 0.012, i + 3), { color: DRESSED[(i * 3 + (p < -0.5 ? 1 : 0)) % 4] }, { seed: i * 2.3 + p, pale: 0.08, orange: 0.04, cell: 0.09 }); y += h; } }
  m.wall(N.across(W, 0, 1), { u0: 0, u1: -back, y0: FOOT, top: turned(ends), look: DASH }); m.wall(N.back(0, 0), { u0: -W, u1: 0, o: -back, y0: FOOT, top: [[-W, low], [0, low]], look: TAN });
  tileSlope(m, N, { left: () => -0.06, right: () => W, top: [mid, top], foot: [0.15, eave], kind: TILES, seed: 3 }); tileSlope(m, N, { left: () => -0.06, right: () => W, top: [mid, top], foot: [back - 0.14, low - 0.1], kind: TILES, seed: 5 }); ridge(m, N, -0.06, W, mid, top + 0.08, fall, REDDISH);
  for (const [a, b] of [[ends[1], [0.14, eave - 0.02]], [ends[1], ends[0]]]) m.flat(N, [[-0.05, a[0], a[1] - 0.1], [-0.05, b[0], b[1] - 0.1], [-0.05, b[0], b[1] + 0.03], [-0.05, a[0], a[1] + 0.03]], [-1, 0, 0], VERGE);
  if (near) { gutter(m, N, -0.1, W, 0.085, eave - 0.03, WHITE); m.mesh.bar(N.at(-0.13, 0.1, eave - 0.08), N.at(-0.13, -0.86, eave - 0.14), 0.05, WHITE, 6); pipe(m, g, -0.88, 0.02, 5.3, eave - 0.14, WHITE, 0.1); } else if (some) { m.box(N, -0.08, W, 0.05, 0.2, eave - 0.12, eave - 0.02, WHITE, { under: true }); if (m.level > 1) m.mesh.bar(g.at(-0.88, 0.07, 5.3), g.at(-0.88, 0.07, eave - 0.1), 0.045, WHITE, 5); }
  if (m.level > 1) { m.box(N, 3.6, 4.02, 0.02, 0.24, 10.28, 10.46, BEIGE, { under: true }); m.box(N, 3.66, 3.96, 0.08, 0.3, 10.2, 10.28, BLACK, { under: true }); }
  gabledWing(m, N, { a: 6, w: [3.1, 2.9], R: 12.6, E: 10.7, d0: 4.1, d1: 15.5, from: 7.3, walls: [TAN, TAN], holes: [casement(6.4, 7.9, 9.4, 10.6, { split: [0.5] })], left: [casement(9.5, 10.5, 9, 10.1, { split: [0.5] })], cover: of('slate', 0x5d564e), foot: FOOT, spout: WHITE });
  backBlock(m, N, -1, 2, -10, back, 8.4, 8.6, TAN, { foot: FOOT });
  garden(m);
}

// The garden before it: a wall of squared rubble on the street, a clipped evergreen hedge, a cabbage palm, and what tumbles over the wall.
function garden(m) {
  const WALL = { ...RUBBLE, high: [0.13, 0.25], long: [0.16, 0.36], tones: [0x8f8470, 0x9a8f7b, 0x857a67, 0xa3977f, 0x7f7564, 0x94866c].map(lin), look: of('coursed', 0x91866f), mortar: of('concrete', 0x8a7e69) };
  const face = new Frame(M.at(0, 0.03, 0)[0], M.at(0, 0.03, 0)[2], ...M.t), crest = (u) => 5.86 + 0.0258 * (u + 44.3) + 0.09 * (Math.sin(u * 5.1) * Math.sin(u * 2.3 + 1)), end = M.across(-44.3, 0, -1);
  if (m.level > 2) { // stone by stone close to, its top as uneven as they are
    const how = { tones: TONES, mortar: of('concrete', 0x9a8d75), lay: fitted, size: [0.27, 0.22], big: 0.2, joint: 0.035, seed: 9, pale: 0.12, cell: 0.07 }, tops = Array.from({ length: 41 }, (_, i) => -44.3 + 0.30075 * i).map((u) => [u, crest(u)]); oldwall(m, face, { u0: -44.3, u1: -32.27, y0: 4.9, top: tops }, how);
    m.wall(end, { u0: -0.38, u1: 0.03, y0: 4.9, top: [[-0.38, 5.84], [0.03, 5.84]], look: WALL.look }); for (let i = 1; i < tops.length; i++) m.flat(M, [[tops[i - 1][0], 0.03, tops[i - 1][1] - 0.03], [tops[i][0], 0.03, tops[i][1] - 0.03], [tops[i][0], -0.4, tops[i][1] - 0.06], [tops[i - 1][0], -0.4, tops[i - 1][1] - 0.06]], [0, 0, 1], EARTH);
  } else lineWall(m, M, [[-44.3, -0.17], [-32.27, -0.17]], { foot: 4.7, top: [5.86, 6.17], wide: 0.42, seed: 9, how: WALL, cap: [0x8f8674, 0x857c6b, 0x9a907c, 0x7d7464].map((c) => of('concrete', c)) });
  m.flat(M, [[-44.3, -0.3, 5.6], [-32.3, -0.3, 5.8], [-32.3, -4.8, 5.8], [-44.3, -4.9, 5.6]], [0, 0, 1], EARTH);
  const leaf = { tint: [0x3a5528, 0x2f4822, 0x47642e, 0x283d1e], under: m.level > 1 ? 0x141d0e : 0x2c4020, leaf: 1.15 };
  hedgeAlong(m, M, [[-44.3, -1.0], [-34.4, -1.0]], 5.6, { high: 1.36, wide: 0.95, ...leaf }); hedgeAlong(m, M, [[-34.5, -1.0], [-32.35, -0.78]], 5.7, { high: 1.55, wide: 1.2, ...leaf }); hedgeAlong(m, M, [[-34.3, -2.5], [-32.8, -2.3]], 5.7, { high: 1.9, wide: 1.5, ...leaf, leaf: 1.5 }); hedgeAlong(m, N, [[-0.95, -1.8], [-0.95, -5]], 5.6, { high: 1.45, wide: 0.9, ...leaf });
  if (m.level > 1) { m.box(N, -1.75, -0.3, -1.35, -1.3, 5.82, 5.97, TIMBER, { under: true, back: true }); for (const u of [-1.7, -0.45]) m.box(N, u, u + 0.09, -1.44, -1.35, 5.2, 6.0, TIMBER, { back: true }); }
  // the promenade's rough edge over the way: old kerbstones, no two level, along the far side of the road
  if (m.level > 1) for (let u = -54, i = 0; u < -3; i++) { const w = 0.28 + 0.4 * chance(i * 3.7), y = 5.13 - 0.009 * Math.min(0, Math.max(-40, u) + 8), o = 8.7 + 0.07 * Math.sin(u * 1.3) + 0.06 * chance(i * 1.9); block(m, M, u, u + w - 0.01, o, o + 0.2 + 0.14 * chance(i * 5.1), y - 0.4, y + 0.02 + 0.035 * chance(i * 2.3), KERBS[i % 3], { c: 0.045, back: true }); u += w; }
  grow(m, 'strandeast'); pavement(m, M, -36.7, -32.25, street, { kerb: 0.01, seed: 31, wide: 1.1 });
}

export const STRAND_EAST = { ...Object.fromEntries(Object.entries({ ...pair, ...three }).map(([id, draw]) => [id, built(draw)])), 992434277: built(brown) };
