// The stone cottage by the road near Holy Vale, St Mary's (OpenStreetMap 49991751), and its red-tiled store (1312786813). Made as in 2018 from P514 (the front and the south-east end); P1658 (the north-west end and the store, 2008) gives the rest.
// Both cameras were solved together with the laser survey. u runs along the front from its left end, o out from it over the road, metres over mean sea level; the store has a frame of its own, its gable to the road.
// Judged: the whole back, which no photograph shows: the wing behind has its size from the survey and its rooflight, gutter and white wall from a glimpse in P514; its other walls and the cottage's own back are left without windows.
// From 2008, and smaller or gone by 2018: the great mound of purple ice plant beside the store. Left out: the words on the plaque, which cannot be read, and the pink thing on the gatepost.
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { fitted } from '../hewn.js';
import { block, chance } from '../kit.js';
import { built, gloss, hexes, of, outward, xz } from '../kit/basics.js';
import { gabledBlock, laidWall, lichenPatches, OLD_RUBBLE } from '../kit/walls.js';
import { laidStack, turnedPot } from '../kit/chimneys.js';
import { slatePitch, slateSlope, solarPanels, sunPanels, vergeSlates } from '../kit/roofs.js';
import { stoneSides } from '../kit/windows.js';
import { aerial, bentPipe, roundedPlaque, windowTrough } from '../kit/fittings.js';
import { flowerpot } from '../kit/furniture.js';
import { looseStone, picketGate } from '../kit/yardwalls.js';
import { grow, growShrubs, leafMound, osteospermums } from '../kit/planting.js';

const AT = [2125.25, -1636.19, 0.8534, 0.5212], STORE = [2117.22, -1642.14, 0.8156, 0.5785], L = 9.71, N = 11.49, FOOT = 24.9, RIDGE = [-2.56, 31.68], EAVE = [0.13, 29.63], BACK = -5;
const WHITE = gloss(0xf1f2f1), MAROON = gloss(0x401c1d, 'brown'), DARK = of('slate', 0x34363a), SILL = of('slate', 0x4b4d4e), CEMENT = of('concrete', 0x85837c), LIME = of('render', 0xe9e8e2), LEAD = of('concrete', 0x8d9194), GREY = gloss(0x6d737a, 'grey');
const STONES = hexes([0x7a7266, 0x716c61, 0x817a6e, 0x69635a, 0x766c5b, 0x867f73, 0x70685f, 0x79716a]), MORTAR = of('concrete', 0x9c988f), RUBBLE = { ...OLD_RUBBLE, tones: STONES, look: of('coursed', 0x7d766b), mortar: MORTAR };
const WALL = { tones: STONES, mortar: MORTAR, high: [0.17, 0.36], long: [0.9, 2.3], slips: 0.35, joint: 0.016, fit: true, pale: 0.12, moss: 0.02, cell: 0.08 }, GABLE = { ...WALL, high: [0.11, 0.25], long: [1.1, 2.9], slips: 0.5, joint: 0.019, pale: 0.08 }, CROWN = { ...WALL, high: [0.2, 0.3], long: [1, 2], moss: 0.12, slips: 0, joint: 0.01 };
const SLATES = { slate: [0x3f4145, 0x46484c, 0x393b3f, 0x4b4c4e], growth: [0x6d6b5c, 0x7b7560, 0x5e5d54, 0x867d62], wide: 0.29, gauge: 0.2, vary: 0.14 }, CLAY = [0x5f3d35, 0x573731, 0x68443b, 0x51332e], ROOF = of('slate', 0x404246);
const front = () => new Frame(...AT), store = () => new Frame(...STORE), ground = (u) => 26.33 - 0.088 * u;
const light = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.5], grid: [2, 1], head: [2, 1] }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.17, sill: false, ledge: SILL, ajar: false, ...more });
const UPPER = [light(1.83, 2.75, 28.49, 29.56, { ajar: 0 }), light(4.12, 5.05, 28.49, 29.56), light(6.17, 7.05, 28.49, 29.56, { ajar: 0 })], LOWER = [light(1.88, 2.83, 26.5, 27.72), light(6.2, 7.1, 26.47, 27.68)], LEAN = light(10.1, 10.8, 26.77, 27.68, { style: { split: [], vent: [0.6], grid: [2, 2], head: [2, 1] } });
const DOOR = { u0: 4.35, u1: 5.17, y0: 25.9, y1: 27.7, style: 'door', leaf: 'slit', pane: [0.1, 1.12, 1.5], paint: MAROON, frame: MAROON, deep: 0.19, sill: false };
const wall = (hewn, more) => ({ hewn, stone: RUBBLE, look: RUBBLE.look, block: of('ashlar', 0xa69b89), ...more });

function cottage(m) {
  const f = front(), fine = m.level > 1, near = m.level > 2, holes = [...UPPER, ...LOWER, DOOR], grown = lichen({ ridge: 0.3, all: 0.05, seed: 4 });
  gabledBlock(m, f, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: EAVE }, back: { o: BACK, eave: [BACK - 0.12, EAVE[1]] }, foot: FOOT, cover: ROOF, slates: { ...SLATES, grown }, crest: of('concrete', 0x62605b), over: [0.03, 0.03], barge: { look: DARK, high: 0.17 }, fascia: WHITE, spout: WHITE, seed: 11, walls: {
    front: wall({ ...WALL, tint: (u, y) => ({ pale: Math.max(0, 0.42 - 0.13 * (y - 25.8)) * (u < 7 ? 1 : 0.35) }) }, { holes, blocks: [[1.72, 2.98, 27.72, 28.0], [4.05, 5.3, 27.7, 28.02], [6.05, 7.85, 27.7, 28.05]] }),
    back: wall(WALL), left: wall(GABLE), right: wall({ ...GABLE, lay: fitted, size: [0.27, 0.165], big: 0.18, small: 0.45, joint: 0.032, out: 0.016 }) } });
  stoneSides(m, f, holes, 0.17, CEMENT); roundedPlaque(m, f, 5.63, 0.02, 27.13, 0.7, 0.34, MAROON);
  if (fine) { m.box(f, DOOR.u0, DOOR.u1, -0.17, 0.12, 25.6, 25.9, of('concrete', 0x7d776b), { under: true }); m.box(f, DOOR.u0 + 0.07, DOOR.u1 - 0.07, -0.17, -0.14, 26.74, 26.79, MAROON, { under: true }); windowTrough(m, f, 6.34, 6.98, 26.47, 'redpetunias'); windowTrough(m, f, 2.1, 2.62, 26.5, 'greenmadeira'); }
  // white lichen in patches on the lower stones, thickest at the left
  lichenPatches(m, f, { u0: 0.05, u1: 6.1, o: -0.006, y0: 25.9, y1: 27.6, n: 620, size: [0.012, 0.13], rag: 0.75, tones: [0xd9d9d2, 0xcfcfc6, 0xe3e2db, 0xbfc0b6].map((h) => of('concrete', h)), seed: 5, holes }); lichenPatches(m, f, { u0: 6.1, u1: L, o: -0.006, y0: 25.7, y1: 28.4, n: 150, size: [0.012, 0.12], rag: 0.75, tones: [0xd9d9d2, 0xcfcfc6, 0xbfc0b6].map((h) => of('concrete', h)), seed: 8, holes });
  const pipe = (pts) => { bentPipe(m, f, pts, WHITE, 0.04); if (near) for (const y of [28.95, 27.6, 26.3]) if (y < pts[0][2]) m.box(f, pts.at(-1)[0] - 0.075, pts.at(-1)[0] + 0.075, 0, pts.at(-1)[1] + 0.045, y, y + 0.045, WHITE, { under: true }); }; pipe([[9.28, 0.2, 29.56], [9.28, 0.2, 29.46], [9.45, 0.075, 29.33], [9.45, 0.075, 25.5]]); pipe([[11.6, -0.06, 27.83], [11.6, -0.06, 27.72], [11.58, 0.06, 27.66], [11.4, 0.075, 27.58], [11.4, 0.075, 25.45]]);
  // what is fixed to the roof: two rows of photovoltaic panels raised on rails, two flat collectors for hot water
  const on = (s) => [EAVE[0] + ((RIDGE[0] - EAVE[0]) * s) / 3.382, EAVE[1] + ((RIDGE[1] - EAVE[1]) * s) / 3.382]; solarPanels(m, f, { u0: 0.1, u1: 5.0, top: on(2.7), foot: on(0.62), across: 5, down: 2, lift: 0.19 }); sunPanels(m, f, 5.3, 8.35, [RIDGE[0], RIDGE[1] + 0.01], [EAVE[0], EAVE[1] + 0.01], 0.45, 3.02);
}
const STACKS = [[L - 0.5, L + 0.05, -3.05, -2.05, 31.74, 31.9, 32.14], [-0.05, 0.5, -3.0, -2.0, 31.45, 31.57, 31.84]];
function stacks(m) { // granite, each with one course standing out
  const f = front(), w = { hewn: CROWN, stone: { ...RUBBLE, split: 0 }, look: RUBBLE.look }, cap = of('ashlar', 0x6f6a61), rim = (r, y, k, waist = r * 0.86) => [[r * 1.08, y], [r * 1.06, y + 0.06 * k], [waist, y + 0.1 * k], [waist, y + 0.4 * k], [r, y + 0.42 * k], [r, y + 0.46 * k], [waist, y + 0.48 * k], [waist, y + 0.54 * k], [r * 1.12, y + 0.57 * k], [r * 1.12, y + 0.62 * k], [r * 0.7, y + 0.62 * k], [0.001, y + 0.5 * k]];
  STACKS.forEach(([u0, u1, o0, o1, a, b, c], i) => { laidStack(m, f, { u0, u1, o0, o1, y0: 30.95, y1: a }, w, { look: cap, high: b - a, over: 0.07 }, [], cap, 41 + i * 9); laidStack(m, f, { u0: u0 - 0.02, u1: u1 + 0.02, o0: o0 - 0.02, o1: o1 + 0.02, y0: b - 0.01, y1: c }, w, { look: of('concrete', 0x767365), high: 0.05, over: -0.03 }, [], cap, 45 + i * 9);
    if (m.level > 1) for (const u of i ? [u1] : [u0]) m.box(f, u - 0.02, u + 0.02, o0 - 0.1, o1 + 0.12, 30.95, 31.62 - 0.1 * i, LEAD); });
  for (const o of [-2.72, -2.42]) turnedPot(m, f, L - 0.25, o, rim(0.135, 32.17, 0.86), of('concrete', 0x6b382f)); turnedPot(m, f, 0.24, -2.45, rim(0.13, 31.86, 0.9), of('concrete', 0x957549));
  if (m.level > 1) m.mesh.bar(f.at(0.2, -1.94, 30.9), f.at(0.2, -1.94, 33.3), 0.026, of('concrete', 0x6f685c), 6); aerial(m, f, 0.2, -1.94, 31.9, 0.85, -1);
}
function lean(m) { // the lean-to on its right-hand end, which the survey carries back past the house, with white gutter and dark slates up its edge
  const f = front(), b = f.across(0, 0, 1), top = [L, 28.82], foot = [11.62, 27.92], q = outward(f, N, 1);
  slatePitch(m, b, { u0: -0.05, u1: 8.3, top, foot, kind: SLATES, grown: lichen({ ridge: 0.25, all: 0.05, seed: 7 }), seed: 21, wide: 0.29, gauge: 0.2, fascia: WHITE, spout: WHITE }); vergeSlates(m, f, [L, 28.8], [11.66, 27.9], 3, { looks: [0x3a3b3e, 0x424246, 0x343539, 0x3f4043].map((h) => of('slate', h)), wide: 0.5, deep: 0.17 }); m.box(f, L - 0.02, L + 0.12, -5.0, 0.03, 28.78, 28.9, CEMENT, { under: true });
  laidWall(m, f, { u0: L, u1: N, y0: FOOT, top: [[L, 28.74], [N, 27.89]] }, wall({ ...WALL, high: [0.2, 0.4], long: [0.9, 1.9] }, { holes: [LEAN] }), 1, 23); stoneSides(m, f, [LEAN], 0.17, CEMENT); if (m.level > 2) { flowerpot(m, f, 10.42, 0.0, 26.77, 0.6); leafMound(m, [...xz(f, 10.42, 0.0), 27.02], 0.13, 0.22, { looks: hexes([0xa0522c, 0x8a5a34, 0x6b7a3a]).map((color) => ({ ...of('render', 0), color })), many: 60, size: 0.04, core: 0.3 }); }
  laidWall(m, q.g, { u0: Math.min(0, q.s * -8.25), u1: Math.max(0, q.s * -8.25), y0: FOOT, top: [[Math.min(0, q.s * -8.25), 27.88], [Math.max(0, q.s * -8.25), 27.88]] }, wall({ ...WALL, high: [0.2, 0.4] }), q.s, 25); laidWall(m, f.back(0, 0), { u0: -N, u1: -L, o: 8.25, y0: FOOT, top: [[-N, 27.88], [-L, 28.74]] }, wall(WALL), -1, 27);
}
function wing(m) { // behind, across the house: its ridge runs into the back slope
  const f = front(), M = 7.78, half = 1.93, g = f.across(M, 0, 1), top = [0, 31.25], low = 29.72, run = Math.hypot(half + 0.15, top[1] - low), cream = { look: LIME };
  for (const s of [1, -1]) { slateSlope(m, g, { top, foot: [s * (half + 0.15), low], left: (v) => 3.06 + (1.98 * v) / run, right: () => 8.6, kind: SLATES, gold: lichen({ ridge: 0.4, all: 0.08, seed: 9 + s }), seed: 31 + s, eave: WHITE, trough: false }); m.box(g, 5.1, 8.6, s > 0 ? half + 0.14 : -half - 0.25, s > 0 ? half + 0.25 : -half - 0.14, low - 0.1, low + 0.01, WHITE, { under: true, back: true });
    const { g: q, s: k } = outward(f, M + s * half, s), a = k * -8.5, b = k * -4.9; laidWall(m, q, { u0: Math.min(a, b), u1: Math.max(a, b), y0: FOOT, top: [[Math.min(a, b), low + 0.1], [Math.max(a, b), low + 0.1]] }, cream); }
  laidWall(m, f.back(0, 0), { u0: -M - half, u1: half - M, o: 8.5, y0: FOOT, top: [[-M - half, low + 0.1], [-M, 31.16], [half - M, low + 0.1]] }, cream); if (m.level > 1) { m.box(g, 3.1, 8.62, -0.11, 0.11, 31.2, 31.3, of('concrete', 0x6f6a5c)); m.skylight(g, { u0: 5.6, u1: 6.3, mid: 0, ridge: 31.25, o: half + 0.15, y: low, from: 0.45, to: 0.85 }); }
}
function shed(m) { // the store: fitted field stones in grey mortar, wide grey boards up its gable, red-brown rolled tiles
  const f = store(), mid = 2.07, g = f.across(mid, 0, -1), hewn = { tones: hexes([0x6e6b68, 0x78746e, 0x625f5b, 0x726e69, 0x7c756b, 0x5c5a57]), mortar: of('concrete', 0x6c6b68), high: [0.11, 0.27], long: [0.9, 2.4], slips: 0.6, joint: 0.022, pale: 0.35, moss: 0.08, cell: 0.08, out: 0.04, rough: 1.6 }, w = { hewn, stone: RUBBLE, look: RUBBLE.look }, board = of('boards', 0x85868a);
  const lay = (k, q, { u0, u1, top, foot, seed }) => pantiles(k, q, { u0, u1, top, foot, clay: CLAY, growth: [0x7a5a44, 0x8a6a4c, 0x6a5242, 0x93785a], grown: lichen({ ridge: 0.25, all: 0.06, seed }), seed });
  gabledBlock(m, g, { u0: -5.2, u1: 0, ridge: [0, 29.75], front: { o: mid, eave: [mid + 0.16, 28.55] }, back: { o: mid - 4.15, eave: [mid - 4.15 - 0.16, 28.55] }, foot: 25.9, cover: of('pantile', 0x673b34), lay, crest: of('concrete', 0x6b4137), over: [0.08, 0.1], barge: { look: board, high: 0.17 }, fascia: board, spout: GREY, seed: 61, walls: { front: w, back: w, left: w, right: { ...w, block: of('ashlar', 0x625f5a), blocks: [[-0.95, 0.15, 28.5, 28.84], [-0.3, 0.28, 27.7, 28.2], [0.62, 0.9, 27.6, 28.1], [1.45, 1.95, 27.0, 27.45]] } } });
  bentPipe(m, f, [[4.38, -0.9, 28.45], [4.22, -0.9, 28.3], [4.22, -0.9, 26.6]], GREY, 0.035);
}
// The strip along the road: what grows at the walls' foot, the gate and its posts, the bank between house and store
const PURPLE = [0xa63fb0, 0xb552bd, 0x97369f, 0xc46fca].map((h) => of('render', h));
function garden(m) {
  const f = front(), fine = m.level > 1, at = (u, o, y) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }, granite = of('ashlar', 0x8b8577); grow(m, 'roadcottage');
  // at the right: a gate of maroon boards in the side line of the house, a granite post and the shrub over it
  const g = f.across(11.56, 0, 1); picketGate(m, g, 0.12, 1.84, 0, 25.12, { high: 1.12, rise: 0, paint: MAROON, gap: 0.03, boards: 10 }); const post = (F, u, o, y0, y1, w, d, n) => (fine ? block(m, F, u - w / 2, u + w / 2, o - d / 2, o + d / 2, y0, y1, granite, { c: 0.05, back: true, way: ([p, q, y]) => [p + 0.02 * Math.sin(n + y * 4), q, y - 0.05 * Math.sin(p * 5 + n)] }) : m.box(F, u - w / 2, u + w / 2, o - d / 2, o + d / 2, y0, y1, granite, { back: true }));
  post(f, 11.62, -2.16, 24.9, 26.42, 0.36, 0.52, 1); post(f, -2.6, -0.74, 25.9, 27.64, 0.34, 0.3, 4);
  growShrubs(m, 'roadshrub');
  leafMound(m, at(13.0, -0.8, 24.95), 0.9, 1.25, { looks: [0x465126, 0x556032, 0x3a4521, 0x666a3c].map((h) => of('render', h)), many: 6000, size: 0.06, seed: 12 }); // small-leaved, like box
  leafMound(m, at(-5.0, -0.55, 26.0), 0.9, 1.9, { looks: [0x5c7434, 0x6d8440, 0x4c642c].map((h) => of('render', h)), flower: PURPLE, flowers: 0.85, petal: 0.085, many: 2600, size: 0.05, core: 0.86, seed: 3 });
  if (!fine) return;
  for (const [u, o, s, n] of [[8.75, 0.34, 0.75, 1], [9.5, 0.42, 0.95, 2], [10.3, 0.42, 1.0, 3], [11.0, 0.36, 0.75, 4]]) osteospermums(m, f, u, o, ground(u) - 0.05, s, n * 17, 0.05, 1.9, true);
  for (const [u, s, n] of [[2.9, 0.5, 5], [3.5, 0.45, 6]]) osteospermums(m, f, u, 0.25, ground(u), s, n * 13, 0.05, 1.2, true);
  for (const [u, o, k] of [[4.02, 0.3, 0.55], [5.35, 0.28, 0.6], [5.62, 0.34, 0.5]]) flowerpot(m, f, u, o, ground(u), k);
  for (const [i, [u, o, l, w, h]] of [[-3.3, -0.55, 0.85, 0.6, 0.8], [-3.9, -0.3, 0.6, 0.5, 0.45], [-3.1, -0.2, 0.55, 0.45, 0.35], [-3.6, -1.2, 0.9, 0.7, 1.1], [0.2, 0.22, 0.4, 0.3, 0.25]].entries()) { const q = f.at(u, o, 0); looseStone(m, new Frame(q[0], q[2], f.t[0] + 0.2 * chance(i), f.t[1]), ground(u) - 0.1, { l, w, h }, { ...granite, color: granite.color.map((v) => v * (0.9 + 0.2 * chance(i * 3))) }, i + 2); }
}
export const ROAD_COTTAGE = { 49991751: built(cottage, stacks, lean, wing, garden), 1312786813: built(shed) };
