// Three bungalows of bare concrete blocks under hipped roofs at Pelistry, St Mary's (OpenStreetMap 1312786847, 233404816 and 233404812), with the first one's garden on the lane: P1068.
// Its camera was solved with the laser survey to 0.8 of a pixel. u runs along each front from its left end, o out from it, metres over mean sea level; the garden is in the first house's frame.
// Judged: every wall behind the hedge and every back: no photograph shows them, so they are left plain, and no door is drawn because none can be seen. The flat-roofed parts have their sizes from the survey.
// Left out: the dustbins behind the left fence, and what lay for sale on the trolley.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward, xz } from '../kit/basics.js';
import { blockwork } from '../kit/walls.js';
import { flushCasement } from '../kit/windows.js';
import { hippedRoof, hippedTiles } from '../kit/roofs.js';
import { batteredStack, plainPot, squareStack } from '../kit/chimneys.js';
import { bentPipe, wire } from '../kit/fittings.js';
import { boardTrolley } from '../kit/furniture.js';
import { barGate, chamferedPost, roundPales, splitPost } from '../kit/yardwalls.js';
import { grow, hedgeOrBlock, leafLitter, leafMound } from '../kit/planting.js';

const A = [2382.31, -1757.62, 0.9262, -0.3771], B = [2392.09, -1760.33, 0.9247, -0.3808], C = [2401.88, -1769.38, 0.9153, -0.4029], GROUND = 31.1;
const TILES = { far: 0x5f584e, worn: 0.42, tones: [0x6b645a, 0x716a5f, 0x655e54, 0x777064], wide: 0.34, gauge: 0.32, gold: { down: 0.16, tones: [0x8a662f, 0x7a5c30, 0x94702f, 0x6b5638] } }, OCHRE = of('concrete', 0x705739), BROWN = gloss(0x3d2c26, 'brown'), WHITE = gloss(0xf0f1ef), PALE = gloss(0xd9d8d0), CEMENT = of('concrete', 0x77736a), RED = of('concrete', 0x6e3129), FELT = of('concrete', 0x6d6f6c), BLOCK = of('concrete', 0x716f68);
const GREYS = { tones: [0x73716a, 0x6e6c65, 0x797770, 0x6a6861], mortar: 0x817e75, look: BLOCK };
// The four walls of a house in bare blocks, its openings in the front.
function walls(m, f, [u0, u1, o0, o1], head, holes = [], seed = 1) {
  const y0 = GROUND - 0.5, top = (a, b) => [[a, head], [b, head]]; blockwork(m, f, { u0, u1, o: o1, y0, top: top(u0, u1), holes }, { ...GREYS, seed }); blockwork(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0, top: top(-u1, -u0) }, { ...GREYS, seed: seed + 1 });
  for (const [u, way] of [[u0, -1], [u1, 1]]) { const { g, s } = outward(f, u, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1); blockwork(m, g, { u0: a, u1: b, y0, top: top(a, b) }, { ...GREYS, seed: seed + 2 + way }); }
}
// A flat-roofed part: blocks, a pale edge, grey felt.
function flatPart(m, f, [u0, u1, o0, o1], top, seed) { walls(m, f, [u0, u1, o0, o1], top - 0.05, [], seed); m.box(f, u0 - 0.08, u1 + 0.08, o0 - 0.08, o1 + 0.08, top - 0.16, top, PALE, { back: true, under: true }); m.flat(f, [[u0 - 0.05, o0 - 0.05, top + 0.01], [u1 + 0.05, o0 - 0.05, top + 0.01], [u1 + 0.05, o1 + 0.05, top + 0.01], [u0 - 0.05, o1 + 0.05, top + 0.01]], [0, 0, 1], { ...FELT, whole: true }); }
// A tall stack of grey cement with a thicker slab for its head, and its pots [o or u, height].
function stack(m, f, [u0, u1, o0, o1], top, pots, slab = 0.17) { batteredStack(m, f, [u0, u1, o0, o1], 33.8, [u0, u1, o0, o1], top - slab - 0.01, { look: CEMENT, rise: 0.01, inn: 0.01, growth: 0x5f5c54 }); m.box(f, u0 - 0.03, u1 + 0.03, o0 - 0.03, o1 + 0.03, top - slab, top, of('concrete', 0x746b4c), { under: true, back: true }); for (const [u, o, high] of pots) plainPot(m, f, u, o, top, { high, look: RED }); }
const light = (u0, u1, y0, y1) => flushCasement(u0, u1, y0, y1, { split: [0.5], vent: [0.74, 0.74] }, { paint: WHITE, frame: 0.065, deep: 0.07, ledge: WHITE });

const FRONT = [light(2.42, 3.68, 32.06, 33.26), light(6.42, 7.74, 32.08, 33.26)];
function first(m) {
  const f = new Frame(...A); hippedTiles(m, f, { u0: -0.3, u1: 9.95, o0: -8.25, o1: 0.27, eave: 33.76, mid: -3.99, ridge: 36.52, left: 4.25, right: 4.43, kind: TILES, caps: OCHRE, deep: 0.16, boards: BROWN, spout: BROWN, seed: 3 }); walls(m, f, [0, 9.65, -7.98, 0], 33.72, FRONT, 5);
  m.box(f, -0.28, 9.93, 0, 0.26, 33.56, 33.6, BROWN, { under: true }); if (m.level > 0.5) for (const w of FRONT) m.box(f, w.u0 - 0.05, w.u1 + 0.05, -0.04, 0.06, w.y0 - 0.09, w.y0, WHITE, { under: true });
  stack(m, f, [1.66, 2.92, -4.85, -4.2], 37.05, [[1.98, -4.52, 0.62], [2.34, -4.52, 0.5], [2.68, -4.52, 0.46]]); if (m.level > 1) { bentPipe(m, f, [[1.98, -4.52, 37.6], [1.98, -4.52, 37.85]], of('concrete', 0x3c3a37), 0.03); wire(m, f, [[3.98, 0.02, 33.55], [3.96, 0.02, 33.1], [3.99, 0.02, 32.2], [3.98, 0.02, 31.1]], gloss(0x2c2b29, 'black'), 0.012); wire(m, f, [[1.2, -4.1, 35.2], [1.2, -4.1, 36.3], [1.28, -4.1, 36.42]], gloss(0x4a4a48, 'black'), 0.018); }
  flatPart(m, f, [-3.9, 0, -7.6, -1.1], 33.82, 21);
}
function second(m) { // its narrow end to the lane, diamond slates of blue-grey with orange tiles down the hips
  const f = new Frame(...B); hippedRoof(m, f, { u0: -0.93, u1: 6.57, o0: -1.64, o1: -12.85, R: [[2.78, -5.65], [2.78, -9.3]], top: 36.12, eave: 33.35, slate: [0x5f666d, 0x565d64, 0x686f75, 0x50565d, 0x61676a], growth: [0x7d8078, 0x8a8b80, 0x70746f, 0x94927e], grown: lichen({ ridge: 0.1, all: 0.08, seed: 5 }), wide: 0.3, gauge: 0.25, seed: 7, fascia: PALE, hips: of('concrete', 0x7c5a40) });
  walls(m, f, [-0.93, 6.57, -12.85, -1.64], 33.33, [], 31); squareStack(m, f, 3.15, -6.35, 0.62, 35.5, 36.86, 0.6, of('render', 0xe3dcc4), 0); if (m.level > 1) { m.box(f, 2.8, 3.5, -6.69, -6.01, 36.72, 36.88, of('render', 0xe3dcc4), { under: true, back: true }); const [x, z] = xz(f, 3.15, -6.35); m.mesh.lathe({ x, z, sides: 12, rings: [[0.11, 36.9], [0.11, 37.1], [0.15, 37.12], [0.15, 37.26], [0.02, 37.3]], ...gloss(0x9a9d9c, 'grey') }); }
  flatPart(m, f, [6.57, 7.8, -7.8, -5.6], 34.0, 41);
}
function third(m) {
  const f = new Frame(...C); hippedTiles(m, f, { u0: -0.3, u1: 9.73, o0: -8.45, o1: 0.27, eave: 34.26, mid: -4.0, ridge: 37.04, left: 4.85, right: 4.33, kind: TILES, caps: OCHRE, deep: 0.16, boards: PALE, spout: PALE, seed: 9 }); walls(m, f, [0, 9.43, -8.18, 0], 34.22, [], 51);
  stack(m, f, [1.6, 2.85, -4.5, -3.85], 37.65, [[1.95, -4.18, 0.58], [2.25, -4.18, 0.5], [2.55, -4.18, 0.54]], 0.3); stack(m, f, [6.75, 7.95, -4.5, -3.85], 37.55, [[7.15, -4.18, 0.5], [7.45, -4.18, 0.42]], 0.12); flatPart(m, f, [-1.4, 0, -5.4, -2.6], 33.9, 61);
}
// The garden's edge on the lane, and what grows inside it
const OLD = [0x67625a, 0x5b564d, 0x726c62, 0x504b43, 0x625b4e], LEAF = [0x8ea650, 0xa5ba66, 0x789242, 0xb4c47a];
const SHRUB = [0x3a5a2a, 0x4c6e30, 0x5f8436, 0x86a63e, 0x2f4c24, 0x9ab84c].map((h) => of('render', h)), GOLD = [0x8fae3a, 0xa8c04c, 0xbccb5e, 0x7c9c34].map((h) => of('render', h));
function garden(m) {
  const f = new Frame(...A), fine = m.level > 1, at = (u, o) => [...xz(f, u, o), GROUND];
  hedgeOrBlock(m, [at(8.95, 0.9), at(9.55, 4.0), at(9.95, 5.4), at(10.5, 6.9), at(11.5, 8.4)], { high: 2.15, wide: 1.1, tint: LEAF, under: 0x3d5226, leaf: 1, coat: 3.2 });
  chamferedPost(m, f, 6.36, 9.8, GROUND, GROUND + 1.47, { wide: 0.23, deep: 0.22, hex: 0x857d72, hung: [[0.95, 0.05]], seed: 2 }); chamferedPost(m, f, 4.98, 10.07, GROUND, GROUND + 1.48, { wide: 0.19, deep: 0.2, hex: 0x706a60, seed: 5 });
  const pales = { tones: OLD, wide: 0.066, gap: 0.13, rails: [0.16, 1.18], head: 0.35 }; roundPales(m, f, [[6.55, 9.85], [10.1, 9.86]], GROUND, { ...pales, high: 1.5, seed: 3 }); roundPales(m, f, [[10.1, 9.86], [14.5, 10.05]], GROUND, { ...pales, gap: 0.1, high: 1.72, seed: 4 }); roundPales(m, f, [[3.5, 10.98], [4.86, 10.18]], GROUND, { ...pales, high: 1.55, gap: 0.1, seed: 6 });
  // by the field gate: split posts set close, one bound with string, one that carries the hinge
  splitPost(m, f, 3.4, 10.93, GROUND, 1.48, { wide: 0.14, hex: 0x635e53, seed: 3 }); splitPost(m, f, 3.06, 11.2, GROUND, 1.43, { wide: 0.19, hex: 0x6b6755, seed: 6 }); roundPales(m, f, [[3.1, 11.16], [3.38, 10.98]], GROUND, { ...pales, high: 1.3, gap: 0.088, wide: 0.08, rails: [0.3], seed: 8 });
  barGate(m, new Frame(...xz(f, -0.15, 11.75), f.t[0] * 0.987 + f.n[0] * -0.16, f.t[1] * 0.987 + f.n[1] * -0.16), 0, 3.0, 0, GROUND, { high: 1.25, hexes: [0x68635a, 0x5c574e, 0x736d62, 0x544f47], posts: [true, false], rope: false });
  // the shrubs at the left, dark and lime leaves together, and the gold one by the corner of the hedge
  for (const [u, o, w, h, n] of [[-2.9, 2.6, 1.3, 3.6, 2], [-0.3, 4.4, 1.15, 3.7, 1], [0.95, 4.7, 0.8, 3.1, 3], [1.75, 5.1, 0.5, 2.1, 5], [-1.6, 5.6, 1.1, 2.9, 4]]) leafMound(m, at(u, o), w, h, { looks: SHRUB, many: 1100, size: 0.1, core: 0.84, seed: n }); leafMound(m, at(8.1, 1.0), 0.72, 1.75, { looks: GOLD, many: 2000, size: 0.075, core: 0.92, seed: 7 });
  if (!fine) return; for (let i = 0; i < 5; i++) { const y = GROUND + 1.2 + 0.035 * i, r = 0.1, ring = Array.from({ length: 9 }, (_, k) => [3.4 + r * Math.cos(k * 0.7854), 10.93 + r * Math.sin(k * 0.7854), y + 0.02 * Math.sin(k + i)]); wire(m, f, ring, of('render', i % 2 ? 0x3e4a44 : 0x8c8468), 0.005); } wire(m, f, [[2.86, 11.36, GROUND + 1.12], [3.12, 11.32, GROUND + 1.14]], gloss(0x1f1f20, 'black'), 0.022);
  for (const [a, b, p, q] of [[5.1, 6.24, 8.9, 10.0], [3.45, 4.1, 9.0, 9.7], [3.6, 4.15, 9.72, 10.3]]) m.box(f, a, b, p, q, GROUND - 0.1, GROUND + 0.035, of('concrete', 0x9c968a), { under: true }); // slabs in the gateway and behind the fence
  boardTrolley(m, f, 5.16, 5.62, 9.42, 9.78, GROUND + 0.02, 0.66); leafLitter(m, f, [6.9, 8.1], [10.2, 8.3], GROUND + 0.1, { wide: 1.4, high: 0.2, many: 800, seed: 4 });
  grow(m, 'pelistryhouses');
}
export const PELISTRY_HOUSES = { 1312786847: built(first, garden), 233404816: built(second), 233404812: built(third) };
