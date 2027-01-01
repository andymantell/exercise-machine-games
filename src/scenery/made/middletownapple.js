// Apple Tree, the long white house at the bend of the lane in Middle Town, St Martin's: an old lower part and a longer one under two roofs, a gabled porch to the south, and the granite wall with its clipped hedge that runs round the corner.
// Read from P981 (from the lane, close to) with P1064 and P951 (older, from across the fields), the camera and the house solved together on the laser survey of 2023 (photo-tools/house). The house stands about a metre west of the map's outline.
// F: u east along its south front, o south towards the lane. Metres over mean sea.
// Judged: everything below the hedge's top (the lower windows' sills, the porch door's foot), the back and its openings, the west end, the little tree on the name plate. Left out: the telephone wires.
import { Frame, LOOK } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, of } from '../kit/basics.js';
import { chimneyPot, laidStack } from '../kit/chimneys.js';
import { bareBracket, floodlight, ovalBoard } from '../kit/fittings.js';
import { ironCover } from '../kit/ground.js';
import { bowedLettering } from '../kit/lettering.js';
import { grow, hedgeOrBlock, leafMound } from '../kit/planting.js';
import { gabledBlock, gabledCross, leanBlock } from '../kit/walls.js';
import { boxSash, casement, sills } from '../kit/windows.js';
import { beddedWall, castCoping } from '../kit/yardwalls.js';

const F = new Frame(1584.06, -6167.29, 0.956, -0.2935), box = edged(0.006);
const WHITE = gloss(0xf3f3f0), BLACK = gloss(0x26282b, 'black'), LIME = of('render', 0xeee5ce), SILL = of('concrete', 0x8b857a), VERGE = of('concrete', 0x8d887c), CLAY = of('render', 0xc4734e), IRON = gloss(0x1d1f22, 'black');
const COVER = of('slate', 0x50555d), SLATE = { slate: [0x50555d, 0x575c64, 0x494e56, 0x5e636a], growth: [0x6d6f68, 0x7b7a68], wide: 0.26, gauge: 0.18, vary: 0.11 }, slates = (long, seed, all = 0.03) => ({ ...SLATE, grown: lichen({ ridge: 0.06, all, long, seed }) });
const wall = { look: LIME }, FOOT = 7.9, two = (u0, u1, y0, y1, more) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.16, sill: false, ...more }), leaf = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', paint: WHITE, frame: WHITE, deep: 0.12, sill: false, step: false });

function house(m) {
  const roof = { cover: COVER, crest: CLAY, spout: BLACK, fascia: WHITE }, up = [two(0.95, 1.9, 11.16, 12.16), two(9.75, 10.74, 11.14, 12.26)], low = [two(1.0, 1.95, 9.3, 10.45), two(3.6, 4.5, 9.3, 10.45), two(9.86, 10.84, 9.35, 10.59)], old = [two(-2.98, -2.2, 11.66, 12.62), two(-1.36, -0.52, 11.66, 12.62)], oldlow = [two(-1.32, -0.55, 10.2, 11.15)];
  gabledBlock(m, F, { ...roof, foot: FOOT, u0: -0.37, u1: 12.56, ridge: [-2.25, 14.31], front: { o: 0, eave: [0.11, 12.55] }, back: { o: -4.0, eave: [-4.06, 12.98] }, over: [0, 0.07], barge: { look: VERGE, high: 0.06 }, slates: slates(13, 3), seed: 5, walls: { front: { ...wall, holes: [...up, ...low] }, back: { ...wall, foot: 12 }, right: wall, left: { ...wall, foot: 12 } } });
  gabledBlock(m, F, { ...roof, foot: 9.2, u0: -3.94, u1: -0.37, ridge: [-2.25, 14.47], front: { o: 0.05, eave: [0.17, 12.86] }, back: { o: -4.6, eave: [-4.72, 12.78] }, over: [0.06, 0.04], barge: { look: of('slate', 0x33363b), high: 0.12 }, slates: slates(4, 7), seed: 15, walls: { front: { ...wall, holes: [...old, ...oldlow] }, back: { ...wall, holes: [two(-2.7, -1.8, 11.9, 12.6)] }, left: wall, right: { ...wall, foot: 12.3 } } });
  sills(m, F, [...up, ...low], SILL, 0.09); { const g = F.at(0, 0.05, 0), f = new Frame(g[0], g[2], ...F.t); sills(m, f, [...old, ...oldlow], SILL, 0.09); }
  // the roof runs on behind, flatter, over the low back rooms
  leanBlock(m, F, { u0: -0.37, u1: 12.56, o0: -4.0, o1: -7.6, top: [-4.0, 13.04], foot: [-7.75, 12.06], base: 8.6, over: [0.02, 0.06], spout: BLACK, slates: SLATE, grown: lichen({ ridge: 0, all: 0.05, long: 13, seed: 9 }), seed: 21, walls: { left: wall, right: wall, long: { ...wall, holes: [casement(2.0, 3.1, 11.0, 11.8, 2, { paint: WHITE, deep: 0.1 }), casement(8.6, 9.7, 10.9, 11.7, 2, { paint: WHITE, deep: 0.1 }), leaf(10.9, 11.8, 9.5, 11.55)] } } });
  // the porch: its gable to the lane under a verge of cement, its glazed door round the east side
  const hole = two(7.12, 7.98, 9.5, 10.8, { deep: 0.1 }); gabledCross(m, F, { ...roof, fascia: LIME, foot: FOOT, way: 1, mid: 7.57, half: 1.585, from: -0.1, to: 2.56, top: 11.73, eave: [1.69, 10.97], over: 0.1, barge: { look: VERGE, high: 0.09 }, crest: of('concrete', 0x8a5a44), slates: slates(3, 11, 0.08), seed: 25, walls: { low: wall, high: { ...wall, holes: [leaf(0.35, 1.28, 8.75, 10.72)] }, end: { ...wall, holes: [hole] } } });
  if (m.level > 1) box(m, F, 7.05, 8.05, 2.5, 2.66, 9.44, 9.5, SILL);
  if (m.level > 2) { // the front is scored to look like blocks of stone: lines no wider than a finger
    const line = of('render', 0xd6cfba), holes = [...up, ...low], free = (u, y) => !holes.some((h) => u > h.u0 - 0.1 && u < h.u1 + 0.1 && y > h.y0 - 0.1 && y < h.y1 + 0.06), strip = (a, b, c, d) => free((a + b) / 2, (c + d) / 2) && m.flat(F, [[a, 0.004, c], [b, 0.004, c], [b, 0.004, d], [a, 0.004, d]], [0, 1, 0], line);
    for (let y = 8.75, i = 0; y < 12.3; y += 0.33, i++) { for (let u = 9.2; u < 12.5; u += 0.11) strip(u, u + 0.11, y, y + 0.008); for (let u = 9.5 + (i % 2) * 0.38; u < 12.5; u += 0.76) strip(u, u + 0.007, y + 0.008, Math.min(y + 0.33, 12.3)); }
  }
}

function fixed(m) {
  // the white stack on the east gable under its tall red pot, the grey one between the two roofs
  laidStack(m, F, { u0: 12.02, u1: 12.56, o0: -2.55, o1: -1.95, y0: 13.7, y1: 14.84 }, wall, { look: LIME, high: 0.05, over: 0.01 }, [], CLAY, 3); laidStack(m, F, { u0: -0.34, u1: 0.26, o0: -2.55, o1: -1.95, y0: 13.8, y1: 14.95 }, { look: of('render', 0xb9b6ac) }, { look: of('render', 0xa9a69b), high: 0.06, over: 0.02 }, [], CLAY, 5);
  if (m.level > 0.5) { chimneyPot(m, F, 12.3, -2.25, 14.86, 0.55, of('render', 0x80503f), 0.125); chimneyPot(m, F, -0.04, -2.25, 14.98, 0.3, of('render', 0x80503f), 0.11); chimneyPot(m, F, -0.04, -2.25, 15.28, 0.2, BLACK, 0.1); }
  if (m.level < 2) return;
  m.box(F, 11.94, 12.55, -2.62, -1.88, 13.98, 14.12, of('concrete', 0x6f6d66), { back: true }); m.box(F, -0.4, 0.32, -2.62, -1.88, 14.12, 14.28, of('sheet', 0x54585c), { back: true });
  // gutters' pipes: where the two parts meet, and behind the porch
  m.pipe(F, -0.5, 0.1, 9.6, 12.8, BLACK); m.pipe(F, 9.28, 0.06, 11.0, 12.5, BLACK); m.pipe(F, 9.34, 0.06, 8.7, 10.9, BLACK);
  floodlight(m, F, 5.72, 11.0, { o: 0.05 }); bareBracket(m, F.across(9.155, 0, 1), -1.9, 0, 10.84, { out: 0.34, look: IRON });
  const e = F.across(9.155, 0, 1), [x, , z] = e.at(-1.9, 0.3, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[0.001, 10.02], [0.09, 10.04], [0.16, 10.38], [0.17, 10.4], [0.001, 10.4]], ...of('render', 0x3d3026) }); m.mesh.bar([x, 10.4, z], [x, 10.84, z], 0.006, IRON, 3); leafMound(m, [x, z, 10.36], 0.17, 0.24, { looks: [0x3f5a2c, 0x4d6a34, 0x34491f].map((c) => of('render', c)), flowers: 0.05, flower: gloss(0xf0c61e, 'yellow'), petal: 0.05, size: 0.045, many: 2400, loose: 2, seed: 3 });
  // the oval plate by the corner, a small round one at the far end
  const u = 12.13, y = 10.06; ovalBoard(m, F, u, y, null, { wide: 0.43, high: 0.33, look: gloss(0x8f8a7c) }); const P = new Frame(...[F.at(0, 0.003, 0)].flatMap((p) => [p[0], p[2]]), ...F.t); ovalBoard(m, P, u, y, null, { wide: 0.405, high: 0.305, look: gloss(0x17181a, 'black') });
  bowedLettering(m, F, 'apple tree', { mid: u, o: 0.031, y: y - 0.005, rx: 0.145, ry: 0.098, high: 0.036, look: gloss(0xd9d2b8) }); if (m.level > 2) { const g = gloss(0xb9ad84), disc = (a, b, r, k) => m.flat(F, Array.from({ length: 10 }, (_, i) => [a + r * Math.cos(i * 0.628), 0.031, b + k * r * Math.sin(i * 0.628)]), [0, 1, 0], g); disc(u, y + 0.01, 0.045, 1); m.box(F, u - 0.008, u + 0.008, 0.028, 0.032, y - 0.085, y - 0.03, g); disc(u, y - 0.09, 0.055, 0.25); }
  ovalBoard(m, new Frame(...[F.at(0, 0.05, 0)].flatMap((p) => [p[0], p[2]]), ...F.t), -3.84, 12.28, null, { wide: 0.17, high: 0.17, look: gloss(0x3a3a36, 'black') });
}

// The lane wall: granite set in broad cement, a worn coping cast on it, a small-leaved hedge clipped square behind, and the black gate between its end and the house.
const LINE = [[12.36, 1.25, 9.44], [11.66, 2.5, 9.22], [10.78, 4.3, 9.05], [9.98, 5.0, 8.98], [9.42, 5.66, 8.95], [8.95, 5.98, 8.94], [7.4, 6.42, 8.93], [4.2, 7.32, 8.95], [0.9, 8.3, 8.96], [-1.7, 9.1, 8.98]];
const STONES = { tones: hexes([0x82786a, 0x756c60, 0x8f8576, 0x6c645a, 0x8a7a66, 0x7d7468, 0x958b7b]), mortar: of('concrete', 0x857c6d), size: [0.3, 0.19], big: 0.2, small: 0.35, joint: 0.03, pale: 0.12, cell: 0.07, out: 0.012, rough: 0.02 };
const HEDGE = { high: 0.72, wide: 0.62, tint: [0x5f7436, 0x748a45, 0x4d602c, 0x8fa35a], under: 0x3b4c25, leaf: 0.72, coat: 6 };
function lane(m) {
  beddedWall(m, F, LINE.map(([u, o, y]) => [u, o, y - 0.09]), { foot: 7.2, wide: 0.44, face: { look: of('rubble', 0x857b6c), hewn: STONES }, caps: [0x857d70, 0x7d7568], bed: of('concrete', 0x8a8172), seed: 5 }); castCoping(m, F, LINE, { wide: 0.5, thick: 0.13, look: of('concrete', 0x8c8577) });
  const at = (u, o, y) => { const [x, , z] = F.at(u, o, 0); return [x, z, y]; }, inn = LINE.map(([u, o, y], i) => at(u - (i < 4 ? 0.24 : 0.1), o - (i < 4 ? 0.12 : 0.26), y - 0.03 - (i > 7 ? 0.1 : 0))); hedgeOrBlock(m, inn, HEDGE);
  hedgeOrBlock(m, [[-2.1, 1.7, 9.95], [-2.05, 4.2, 9.6], [-1.9, 6.4, 9.25], [-1.8, 8.4, 9.0]].map((p) => at(...p)), { ...HEDGE, high: 1.32, wide: 0.8 });
  if (m.level < 2) return;
  const g = F.across(12.42, 0, 1); for (const y of [8.5, 9.15, 9.72]) m.mesh.bar(g.at(-1.2, 0, y), g.at(-0.1, 0, y), 0.012, IRON, 5); for (let i = 0; i <= 9; i++) m.mesh.bar(g.at(-1.2 + i * 0.122, 0, 8.42), g.at(-1.2 + i * 0.122, 0, 9.74), i % 9 ? 0.007 : 0.014, IRON, 5); m.box(g, -0.14, -0.04, -0.03, 0.05, 9.52, 9.6, IRON, { back: true }); m.box(g, -0.14, -0.04, -0.03, 0.05, 8.62, 8.7, IRON, { back: true });
  m.box(F, 12.1, 12.62, 0.05, 1.3, 7.9, 8.38, of('concrete', 0x8f897d), { back: true });
}

// What stands over the hedge: a rose with red young leaves, the crimson valerian on the corner of the wall.
function shrubs(m) {
  const at = (u, o, y) => { const [x, , z] = F.at(u, o, 0); return [x, z, y]; }, L = (...l) => l.map((c) => of('render', c));
  leafMound(m, at(10.55, 2.6, 8.9), 0.55, 1.55, { looks: L(0x4a5f30, 0x5b6e3a, 0x6f4a30, 0x3b4e26), many: 700, size: 0.07, loose: 2, core: 0.7, inside: of('render', 0x2a331b), seed: 4 }); leafMound(m, at(11.3, 1.9, 8.9), 0.45, 1.05, { looks: L(0x5b6e3a, 0x6c8044, 0x4a5f30), flowers: 0.1, flower: gloss(0xe0745a), many: 900, size: 0.055, loose: 2, seed: 6 });
}
const cover = (m) => m.level > 1 && ironCover(m, F, 12.9, 4.6, 7.645, { w: 0.68, round: true, fall: [0.02, -0.147], look: gloss(0x4e3d33, 'brown') });
export const MIDDLE_TOWN_APPLE = { 233561743: built(house, fixed, lane, shrubs, cover, (m) => grow(m, 'middletownapple')) };
