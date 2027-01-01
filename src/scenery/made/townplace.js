// Signal Rock and the three houses below it at the west end of Higher Town, St Martin's: the granite end of a long slated house with a small wing to the south, a brown-roofed cottage on the lane, and a low white row behind it.
// Read from P1056 (from beside the rock), P54 (from the air), P337 (1995, from the air) and P224 (the white chimneys from the beach), solved together with the laser survey (photo-tools/house).
// A: the granite end, u east along its south front, o south. S: the cottage, u south-east along the lane, o towards the lane. B: the white row, u north-east along its front, o south-east. V: the rock as P1056 sees it, u to the right, o towards whoever looks. Metres over mean sea.
// Judged: every side no photo sees (the backs of all three, the cottage's far gable), doors and panes too small to read in the air photos, and what stands behind the big tree before the white row. The cottage's lane front is as in 1995, the only view of it. Its west neighbour, white with the same roof, is another house and not made here.
import { chance } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, edged, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { torSlab } from '../kit/ground.js';
import { grow } from '../kit/planting.js';
import { flatRoom } from '../kit/porches.js';
import { leanRoof } from '../kit/roofs.js';
import { jambStones, gabledBlock, gabledCross } from '../kit/walls.js';
import { boxSash, casement, sills } from '../kit/windows.js';
import { copedWall } from '../kit/yardwalls.js';

const A = new Frame(2945.14, -5481.07, 0.9274, 0.374), S = new Frame(2966.3, -5496.56, 0.6637, 0.748), B = new Frame(2969.8, -5463.8, 9.5, -9.9), V = new Frame(2931.13, -5464.4, 0.0689, 0.9976), box = edged(0.006);
const WHITE = gloss(0xf1f1ee), BLACK = gloss(0x2c2e31, 'black'), DARK = gloss(0x3a3029, 'brown'), BAY = gloss(0x4a342c, 'brown'), PALE = of('concrete', 0xa39b8c), CAP = of('concrete', 0x99917f), CLAY = of('render', 0x9a4e36), LIME = of('limewash', 0xeceae2), CREST = of('concrete', 0x5c5d5f);
const GRANITE = { tones: hexes([0x9b9488, 0x8f887c, 0xa69e90, 0x877e72, 0x94897a, 0xaaa396]), look: of('coursed', 0x9a9285), mortar: of('concrete', 0xc2bbad), high: [0.18, 0.4], long: [0.24, 0.75], rag: 0.04, joint: 0.03, swell: 0.01, rough: 0.012, split: 0.24, vary: 0.2 };
const HOUSE = { stone: GRANITE, look: GRANITE.look, block: of('concrete', 0x9d9588), hewn: { tones: GRANITE.tones, mortar: GRANITE.mortar, high: [0.18, 0.4], long: [0.9, 2.2], slips: 0.5, joint: 0.032, pale: 0.16, cell: 0.13 } };
const BROWNSTONE = { ...GRANITE, tones: hexes([0x8b7c6b, 0x7e7061, 0x978877, 0x74685a]), look: of('coursed', 0x85776a), mortar: of('concrete', 0x9a8e7e), swell: 0 }, BROWNED = { stone: BROWNSTONE, look: BROWNSTONE.look }, PALESTONE = { stone: { ...GRANITE, tones: hexes([0xb3a892, 0xa79c87, 0xbeb39e, 0x9c917d]), look: of('coursed', 0xb0a590), mortar: of('concrete', 0xb5ab99), swell: 0 }, look: of('coursed', 0xb0a590) };
const COVER = of('slate', 0x464c55), SLATE = { slate: [0x464c55, 0x4d535b, 0x3f454d, 0x555a61], growth: [0x7c7c6c, 0x8a8668], wide: 0.26, gauge: 0.18, vary: 0.14 };
const TILED = of('slate', 0x5b534f), TILE = { slate: [0x5c524c, 0x665b54, 0x524944, 0x6d6159], growth: [0x8a7c5c, 0x7c7460], wide: 0.27, gauge: 0.17, vary: 0.16 }, WORN = of('slate', 0x635d59), WORNSLATE = { slate: [0x635d59, 0x6c6560, 0x595350, 0x746c65], growth: [0x93876a, 0x857c64], wide: 0.28, gauge: 0.2, vary: 0.16 };
const slates = (kind, ridge, long, seed, all = 0.05) => ({ ...kind, grown: lichen({ ridge, all, long, seed }) }), two = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.1, frame: 0.07, ...more }), one = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, 'one', { paint: WHITE, deep: 0.1, frame: 0.07, ...more });
const leaf = (u0, u1, y0, y1, paint) => ({ u0, u1, y0, y1, style: 'door', leaf: 'boards', paint, frame: paint, deep: 0.15, sill: false, step: false });

// The granite end of the long house, its gable blind, with the small wing that looks over the garden wall.
function granite(m) {
  const roof = { cover: COVER, crest: CREST, spout: BLACK, foot: 31.0 }, front = [two(0.7, 1.8, 33.5, 34.4), two(7.4, 8.5, 32.3, 33.5)];
  gabledBlock(m, A, { ...roof, u0: 0, u1: 9.55, ridge: [-2.5, 36.94], front: { o: 0, eave: [0.15, 34.83] }, back: { o: -5.1, eave: [-5.25, 34.86] }, over: [0, 0.08], barge: { look: of('concrete', 0x6b6861), high: 0.1 }, slates: slates(SLATE, 0.15, 9.5, 4), seed: 5, walls: { front: { ...HOUSE, holes: front, blocks: jambStones(front) }, back: { look: GRANITE.look, holes: [] }, right: HOUSE, left: { look: LIME, foot: 34.5 } } });
  sills(m, A, front, PALE, 0.08);
  // the wing to the south: white boards up its gable, a long stone over its window
  const hole = two(4.58, 5.54, 32.35, 33.07);
  gabledCross(m, A, { ...roof, way: 1, mid: 5.09, half: 1.47, from: -0.1, to: 4.96, top: 34.55, eave: [1.6, 33.12], over: 0.14, barge: { look: WHITE, high: 0.17 }, slates: slates(SLATE, 0.1, 5, 7, 0.03), seed: 25, walls: { low: { ...HOUSE, holes: [] }, high: HOUSE, end: { ...HOUSE, holes: [hole], blocks: [[-0.76, 0.79, 33.085, 33.4], [0.52, 0.89, 32.4, 32.75], [-0.86, -0.47, 32.72, 33.07], [-0.76, -0.47, 32.35, 32.7]] } } }); if (m.level > 1) box(m, A, 4.5, 5.62, 4.94, 5.05, 32.28, 32.35, PALE);
  // behind: a slated wing with a white side, and a flat roof beside it
  gabledCross(m, A, { ...roof, way: -1, mid: 5.7, half: 1.5, from: -3.4, to: -8.4, top: 36.25, eave: [1.64, 34.9], over: 0.08, barge: { look: WHITE, high: 0.14 }, slates: slates(SLATE, 0.1, 5, 9, 0.03), seed: 31, walls: { low: { look: GRANITE.look }, high: { look: LIME, holes: [one(-6.9, -6.1, 33.4, 34.3)] }, end: { look: LIME, holes: [two(5.2, 6.2, 33.2, 34.2)] } } });
  flatRoom(m, A, 0, 4.15, 5.0, 9.0, 31.2, 34.55, GRANITE.look);
  // the chimney on the gable: a skirt of pale cement, a squared stack, a red pot under a dark cowl
  const skirt = of('render', 0xb9b2a2); if (m.level > 0.6) { const q = (d, y) => [[8.62 - d, -2.02 + d, y], [9.5 + d * 0.15, -2.02 + d, y], [9.5 + d * 0.15, -2.98 - d, y], [8.62 - d, -2.98 - d, y]], lo = q(0.18, 36.6), hi = q(0, 37.12); for (let i = 0; i < 4; i++) m.flat(A, [lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]], [[0, 1, 0.3], [1, 0, 0.3], [0, -1, 0.3], [-1, 0, 0.3]][i], skirt); }
  laidStack(m, A, { u0: 8.66, u1: 9.48, o0: -2.92, o1: -2.08, y0: 36.4, y1: 37.35 }, { stone: { ...GRANITE, high: [0.18, 0.26], long: [0.28, 0.45] }, look: GRANITE.look }, { look: CAP, high: 0.13, over: 0.05 }, [], CLAY, 21);
  if (m.level > 1) { const [x, , z] = A.at(9.07, -2.5, 0), n = m.level > 2 ? 16 : 7; m.mesh.lathe({ x, z, sides: n, rings: [[0.16, 37.46], [0.14, 37.56], [0.125, 37.86], [0.15, 37.88], [0.15, 37.95], [0.1, 37.96]], ...CLAY }); for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.5; m.mesh.bar([x + 0.1 * Math.cos(a), 37.94, z + 0.1 * Math.sin(a)], [x + 0.1 * Math.cos(a), 38.07, z + 0.1 * Math.sin(a)], 0.012, BLACK, 4); } m.mesh.lathe({ x, z, sides: n, rings: [[0.01, 38.06], [0.2, 38.07], [0.17, 38.12], [0.01, 38.14]], ...BLACK }); }
}

// The cottage on the lane: brown tiles to the lane, slates behind where its roof runs on down over a low back room; a brown porch in the front.
function cottage(m) {
  const front = [two(3.3, 4.1, 30.3, 31.3), two(5.7, 6.5, 30.3, 31.3), two(7.6, 8.4, 30.3, 31.3), one(12.75, 13.8, 31.3, 32.2, { split: undefined }), two(14.4, 15.3, 30.2, 31.2)], roof = { crest: of('concrete', 0x6d5f55), spout: BLACK, foot: 28.6, ridge: [-2.17, 34.62], front: { o: 0, eave: [0.16, 32.4] }, seed: 45 };
  const lay = (g, f, { u0, u1, top, foot, seed }) => slated(g, f, { left: () => u0, right: () => u1, top, foot, ...slates(foot[0] > top[0] ? TILE : SLATE, 0.35, 9, seed, 0.08), seed }); // tiles to the lane, slates behind
  for (const [a, b, back, ends, n] of [[0.7, 10.7, [-7.6, 31.45], { left: PALESTONE, right: { look: PALESTONE.look } }, 4], [10.7, 16.5, [-5.0, 32.28], { right: PALESTONE }, 8]]) gabledBlock(m, S, { ...roof, u0: a, u1: b, back: { o: back[0], eave: [back[0] - 0.14, back[1]] }, over: n === 4 ? [0.08, 0] : [0, 0.08], cover: TILED, lay, walls: { front: { ...PALESTONE, holes: front.filter((h) => h.u0 > a && h.u1 < b) }, back: { look: PALESTONE.look, foot: 28.6, holes: n === 4 ? [two(3.2, 4.2, 29.9, 30.9), two(7.2, 8.2, 29.9, 30.9)] : [two(13.4, 14.4, 30.3, 31.3)] }, ...ends } });
  sills(m, S, front, PALE, 0.08); if (m.level > 0) m.skylight(S, { u0: 12.95, u1: 13.8, mid: -2.17, ridge: 34.62, o: 0.16, y: 32.4, from: 0.2, to: 0.45 });
  // the porch, P337: a lean-to of brown boards and glass between the windows, its door at the right
  leanRoof(m, S.back(0, 0), -11.9, -8.9, [0, 32.1], [1.25, 31.55], TILED, BAY);
  const wall = { look: BAY }; m.wall(S, { u0: 9.0, u1: 11.8, o: 1.15, y0: 28.6, top: [[9.0, 31.52], [11.8, 31.52]], ...wall, holes: [casement(9.2, 10.7, 30.2, 31.3, 3, { paint: BAY, deep: 0.05 }), leaf(10.9, 11.65, 29.35, 31.35, DARK)] }); for (const [u, w] of [[9.0, -1], [11.8, 1]]) m.flat(S, [[u, 0, 28.6], [u, 1.15, 28.6], [u, 1.15, 31.52], [u, 0, 32.02]], [w, 0, 0], BAY);
  laidStack(m, S, { u0: 8.85, u1: 9.6, o0: -2.55, o1: -1.8, y0: 34.0, y1: 35.2 }, { look: of('render', 0xb5ac9a) }, { look: CAP, high: 0.1, over: 0.05 }, [[9.22, -2.17, 'short']], CLAY, 31); laidStack(m, S, { u0: 15.66, u1: 16.42, o0: -2.6, o1: -1.75, y0: 33.9, y1: 35.2 }, PALESTONE, { look: CAP, high: 0.12, over: 0.06 }, [], CLAY, 34);
}

// The white row: a low house, then a higher one whose roof grows browner along its length and whose walls turn to bare stone, a wing of two skylights before it, a stone store at its end.
function row(m) {
  const low = [two(1.9, 3.4, 28.9, 29.95), leaf(4.4, 5.05, 27.9, 29.95, WHITE), two(6.0, 7.4, 28.9, 30.0), two(8.4, 9.4, 28.8, 29.95)], white = [one(10.35, 11.0, 30.55, 31.05), one(12.15, 12.75, 30.4, 31.0), one(16.45, 17.05, 30.35, 31.0), two(11.0, 12.2, 28.6, 29.6), two(17.2, 18.4, 28.6, 29.6)], brown = [two(19.55, 20.4, 30.2, 31.0), two(20.8, 21.8, 30.2, 31.0)], roof = { crest: CREST, spout: BLACK, foot: 26.9 };
  gabledBlock(m, B, { ...roof, cover: COVER, u0: 0.6, u1: 9.8, ridge: [-2.1, 32.05], front: { o: 0, eave: [0.14, 30.55] }, back: { o: -4.6, eave: [-4.74, 30.35] }, over: [0.06, 0], barge: { look: WHITE, high: 0.12 }, slates: slates(SLATE, 0.2, 9, 3), seed: 5, walls: { front: { look: LIME, holes: low }, back: { look: LIME, foot: 27.5, holes: [two(6, 7, 28.9, 29.8)] }, left: { look: LIME } } });
  const high = { ...roof, ridge: [-2.3, 33.1], front: { o: 0, eave: [0.15, 31.35] }, back: { o: -5.3, eave: [-5.44, 30.85] } };
  gabledBlock(m, B, { ...high, cover: COVER, u0: 9.8, u1: 19.5, over: [0.1, 0], barge: { look: LIME, high: 0.16 }, slates: slates(SLATE, 0.3, 9, 6), seed: 15, walls: { front: { look: LIME, holes: white }, back: { look: LIME, foot: 27.8, holes: [two(12.2, 13.2, 29.4, 30.3), two(16, 17, 29.4, 30.3)] }, left: { look: LIME, foot: 27.5 } } });
  gabledBlock(m, B, { ...high, cover: WORN, u0: 19.5, u1: 31.8, over: [0, 0.08], barge: { look: of('concrete', 0x77716a), high: 0.1 }, slates: slates(WORNSLATE, 0.4, 12, 9, 0.12), seed: 25, walls: { front: { ...BROWNED, holes: brown }, back: { look: BROWNSTONE.look, foot: 28, holes: [two(25, 26, 29.4, 30.3)] }, right: BROWNED } });
  sills(m, B, [...low.filter((h) => h.style !== 'door'), ...white, ...brown], PALE, 0.08);
  // the porch before the door (a tree hides it), and the wing with its two skylights
  m.wall(B, { u0: 13.7, u1: 16.3, o: 1.7, y0: 25.8, top: [[13.7, 29.7], [16.3, 29.7]], look: LIME, holes: [leaf(14.55, 15.45, 27.55, 29.5, WHITE)] }); for (const [u, w] of [[13.7, -1], [16.3, 1]]) m.flat(B, [[u, 0, 25.8], [u, 1.7, 25.8], [u, 1.7, 29.7], [u, 0, 30.2]], [w, 0, 0], LIME); leanRoof(m, B.back(0, 0), -16.4, -13.6, [0, 30.22], [1.85, 29.68], COVER, WHITE);
  const end = two(24.2, 25.8, 28.45, 29.2), W = B.back(0, 0); m.wall(B, { u0: 22.5, u1: 28.5, o: 5.5, y0: 25.8, top: [[22.5, 29.7], [28.5, 29.7]], look: LIME, holes: [end] }); for (const [u, w] of [[22.5, -1], [28.5, 1]]) m.flat(B, [[u, 0, 25.8], [u, 5.5, 25.8], [u, 5.5, 29.7], [u, 0, 31.0]], [w, 0, 0], LIME); leanRoof(m, W, -28.62, -22.38, [0, 31.06], [5.68, 29.7], COVER, WHITE);
  for (const [a, b] of [[23.3, 24.2], [25.9, 26.8]]) { const y = (o) => 31.11 - (o * 1.36) / 5.68, F = gloss(0xc9ced0, 'grey'), P = (p, q, r, s, h) => [[p, r, y(r) + h], [q, r, y(r) + h], [q, s, y(s) + h], [p, s, y(s) + h]]; if (m.level > 0.6) { m.flat(B, P(a, b, 1.5, 2.9, 0.05), [0, 0.24, 1], F); m.flat(B, P(a + 0.08, b - 0.08, 1.6, 2.8, 0.06), [0, 0.24, 1], gloss(0x2f3a42, 'black')); } }
  // the store at the end, flat on top, and its wall on to the wing
  m.box(B, 31.8, 34.7, -3.6, -0.8, 27.2, 31.0, BROWNSTONE.look, { back: true }); m.box(B, 31.72, 34.78, -3.68, -0.72, 31.0, 31.1, of('concrete', 0x6d6a64), { back: true, under: true });
  for (const [a, b, o, y] of [[9.72, 10.42, -2.3, 34.0], [21.3, 22.0, -2.5, 34.0]]) laidStack(m, B, { u0: a, u1: b, o0: o - 0.4, o1: o + 0.4, y0: y - 1.4, y1: y }, { look: LIME }, { look: LIME, high: 0.1, over: 0.05 }, [[(a + b) / 2, o, 'short']], CLAY, a); if (m.level > 1) m.mesh.bar(B.at(6.5, -1.0, 31.0), B.at(6.5, -1.0, 32.3), 0.06, gloss(0x8d9294, 'grey'), 8);
}

// Signal Rock: five slabs of granite heaped up, leaning to the south, and a flat one in the turf before it.
function rock(m) {
  const s = (line, o0, o1, n, more) => torSlab(m, V, line, { o0: -o0, o1: -o1, n, round: 0.35, rough: 0.09, ...more });
  s([[-0.45, 33.6], [0.3, 33.95], [1.2, 33.8], [2.4, 33.1], [2.5, 32.6], [1.9, 31.7], [0.2, 31.7], [-0.3, 32.6]], 4.95, 6.7, 8, { lean: 0.2, tones: [0x5d5951, 0x666359, 0x545048] }); // what the gaps show, in shade
  s([[-0.66, 33.35], [-0.64, 33.7], [-0.4, 33.78], [0.05, 33.7], [0.35, 33.2], [0.75, 32.5], [0.7, 31.7], [-0.05, 31.7], [-0.2, 32.3], [-0.45, 32.9]], 4.45, 6.6, 2, { lean: 0.35, tones: [0x736f63, 0x837e73, 0x666252] });
  s([[0.18, 33.2], [0.33, 33.24], [0.95, 33.1], [1.8, 32.92], [1.92, 32.84], [1.9, 32.7], [1.5, 32.2], [1.3, 31.8], [0.8, 31.8], [0.42, 32.45], [0.24, 32.75]], 3.6, 6.2, 3, { lean: 0.28, lichen: 0.42, tones: [0x938e86, 0x817d74, 0x9d9991] });
  s([[0.0, 33.83], [0.45, 33.9], [1.0, 33.72], [1.6, 33.45], [2.3, 33.15], [2.3, 32.98], [1.6, 33.08], [0.7, 33.24], [0.25, 33.42], [0.05, 33.62]], 4.2, 6.8, 4, { lean: 0.3, tones: [0x716d63, 0x7e796f, 0x646051] });
  s([[-0.42, 34.12], [-0.34, 34.25], [-0.02, 34.25], [0.52, 34.05], [0.58, 33.86], [0.06, 33.76], [-0.18, 33.82], [-0.4, 33.93]], 4.6, 6.6, 5, { lean: 0.3, lichen: 0.42, tones: [0x88847b, 0x78736a, 0x938f85] });
  s([[0.42, 34.18], [0.76, 34.38], [1.06, 34.36], [1.56, 34.12], [2.08, 33.9], [2.55, 33.5], [3.2, 33.24], [3.2, 33.0], [2.6, 33.03], [1.75, 33.36], [1.15, 33.66], [0.6, 33.93]], 4.35, 6.9, 6, { lean: 0.35, lichen: 0.42, tones: [0x8e8a82, 0x7d7871, 0x9a968d] });
  if (m.level > 1) for (const [line, k] of [[[[-0.55, -2.95], [-0.2, -2.85], [0.0, -2.77], [0.46, -2.4], [0.95, -2.12], [1.25, -2.0], [1.1, -1.75], [0.75, -1.5], [0.1, -1.3], [-0.02, -1.72], [-0.17, -2.3], [-0.4, -2.7]], 2], [[[-0.95, -3.22], [-0.7, -3.25], [-0.55, -3.1], [-0.75, -2.95], [-0.92, -3.05]], 3], [[[-2.1, -3.5], [-1.8, -3.5], [-1.55, -3.3], [-1.65, -3.18], [-2.0, -3.36]], 4]]) { const y = 32.2, pts = line.flatMap((p, i) => { const q = line[(i + 1) % line.length]; return [0, 0.25, 0.5, 0.75].map((d) => [0, 1].map((n) => p[n] + (q[n] - p[n]) * d + (d ? 0.055 * (chance(i * 7 + d * 40 + n * 3 + k) - 0.5) : 0))); }), c = [0, 1].map((i) => pts.reduce((t, p) => t + p[i], 0) / pts.length), look = of('concrete', [0xaaa196, 0xb0a89d, 0xa39b90][k - 2]); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], inn = ([a, b]) => [c[0] + (a - c[0]) * 0.8, c[1] + (b - c[1]) * 0.8]; m.flat(V, [[...p, y - 0.12], [...q, y - 0.12], [...inn(q), y], [...inn(p), y]], [p[0] + q[0] - 2 * c[0], p[1] + q[1] - 2 * c[1], 3], { ...look, color: look.color.map((v) => v * 0.8) }); m.flat(V, [[...inn(p), y], [...inn(q), y], [...c, y + 0.03]], [0, 0, 1], look); }); }
}
// The garden wall across from the rock, rendered long ago, with a pale flat coping; the map's line.
const MAP = new Frame(0, 0, 1, 0);
function gardenwall(m) { copedWall(m, MAP, [[2944.8, -5479.8, 32.84], [2940.9, -5472.6, 32.97], [2946.6, -5467.0, 32.95], [2948.2, -5467.8, 32.95]], 31.3, 0.32, of('render', 0x827e77), of('concrete', 0xa9a49a)); }
export const TOWN_PLACE = { 1329040046: built(granite, rock, gardenwall, (m) => grow(m, 'signalrock')), 233563894: built(cottage), 1329040047: built(row, (m) => grow(m, 'townplacerow')) };
