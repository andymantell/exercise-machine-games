// Three houses behind the Tourist Information Centre at Porthcressa, Hugh Town: the white house over old stone by the telegraph pole with its two wings behind (OpenStreetMap 232913838), the yellow one with two white dormers at the end of the white row (232913841),
// and the long white building behind them with solar panels on its roof (232913843).
// P22 (September 2018) and P92 look at the fronts from the Garrison and Buzza Hill, P102 (before 2013) and P1430 from across the bay, P24 and P1403 at the backs from the air, P1612 at the stone corner from the beach. All solved together with the laser survey, to a pixel or so each (photo-tools/house).
// Small in every picture but P1612, so judged: how windows and doors are made in detail. In no photo: the east end of the white house and the sides of its lower wing, left plain; the ground floor of the long building behind its neighbours' roofs.
// u runs along each front from west to east, o out towards the sea from that front, which is 0. Heights are above mean sea level.
import { lichen } from '../recipes.js';
import { Frame, lin } from '../parts.js';
import { built, gloss, hexes, of, xz } from '../kit/basics.js';
import { pipeRun, telegraphPole } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { roundConservatory } from '../kit/porches.js';
import { catslideDormer, slatedDormer, solarPanels } from '../kit/roofs.js';
import { gabledBlock, gabledCross, hungSlates, laidFlank, laidWall } from '../kit/walls.js';
import { casement, halfDoor, sillsAt } from '../kit/windows.js';

const FOOT = 4.2, TRIM = gloss(0xf3f4f3), BLACK = gloss(0x24262a, 'black'), STONY = of('concrete', 0x9d9686), SLATY = of('slate', 0x6d675f), BARE = of('concrete', 0x6f6a60);
const WHITE = of('render', 0xefefe9), YELLOW = of('render', 0xefc97e), OCHRE = of('render', 0xd9b46c), CREAM = of('render', 0xebe7da);
const RUBBLE = { tones: hexes([0xa39b8a, 0x948c7c, 0xb0a897, 0x8a8274, 0xbcb4a2, 0x9c9382, 0x8f8674]), mortar: of('concrete', 0xa0947e), far: of('rubble', 0xa0978a), size: [0.34, 0.21], big: 0.2, small: 0.42, joint: 0.022, pale: 0.12, cell: 0.13 };
const shares = (list) => list.map(([c, n]) => [lin(c), n]); // the slates' colours and how many of a hundred have each
const pane = { deep: 0.08, frame: 0.065 }, lid = { deep: 0.04, frame: 0.085 };
const win = (u0, u1, y0, y1, split = [], more) => casement(u0, u1, y0, y1, { split }, { ...pane, ...more }), lit = (u0, u1, y0, y1, n, rows, more) => casement(u0, u1, y0, y1, { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n), grid: [1, rows] }, { ...pane, frame: 0.085, ...more }), behind = (u0, u1, ...more) => win(-u1, -u0, ...more), hole = (u0, u1, y0, y1, deep) => ({ u0, u1, y0, y1, style: null, deep, sill: false });

// The white house over stone: rubble up to the floor upstairs at the front and west, plain dark slates; behind, a wing at right angles with its gable hung with slates, and a low one run on from that.
const W = new Frame(367.75, -475.79, 1, -0.0091), WB = W.back(0, 0), LONG = 9.35, STONE = 6.84, BLUE = { slate: [0x4c525a, 0x535a62, 0x464c54, 0x59606a], growth: [0x6b675c, 0x77705f], vary: 0.12, wide: 0.27, gauge: 0.2 }, BLUEFAR = of('slate', 0x4e545c);
function stoneHouse(m) {
  const k = uncutWalls(m), fine = m.level > 1, TILES = { ...BLUE, grown: lichen({ ridge: 0.15, all: 0.04, long: LONG, seed: 5 }) }, up = [lit(1.83, 4.15, 7.85, 9.08, 4, 2), lit(6.7, 7.75, 8.1, 9.05, 2, 2)], down = [lit(1.85, 4.1, 5.1, 6.5, 4, 1), lit(6.7, 7.75, 5.35, 6.6, 2, 2)];
  gabledBlock(k, W, { u0: 0, u1: LONG, ridge: [-3.04, 11.91], front: { o: 0, eave: [0.15, 9.37] }, back: { o: -6.2, eave: [-6.35, 9.33] }, foot: FOOT, walls: { front: { look: WHITE, holes: up, foot: STONE }, back: { look: WHITE, holes: [win(7.6, 9.0, 8.1, 9.1, [0.33, 0.67])] }, left: { look: WHITE, foot: STONE, verge: BARE, holes: [win(-4.9, -4.2, 7.9, 9.0)] }, right: { look: WHITE, verge: BARE } }, over: [0.03, 0.03], fascia: BLACK, slates: TILES, cover: BLUEFAR, crest: of('concrete', 0x8a6a52), seed: 4 });
  laidWall(k, W, { u0: 0, u1: LONG, o: 0, y0: FOOT, top: [[0, STONE], [LONG, STONE]] }, { worn: RUBBLE, holes: down, blocks: [[1.6, 4.35, 6.53, 6.76], [6.5, 7.95, 6.63, 6.8]], block: STONY }, 1, 9); laidFlank(k, W, 0, -1, { o0: -6.2, o1: 0, y0: FOOT, top: STONE }, { worn: RUBBLE }, 11);
  if (fine) sillsAt(m, W, 0, [...up, ...down], STONY, 0.1);
  // the upper wing, its gable over the low one hung with slates
  const half = 3.4, mid = 4.05, top = 11.4, eave = [3.52, 8.58], end = -9.25, tip = [[-mid - half, 8.63], [-mid, top - 0.06], [-mid + half, 8.63]];
  gabledCross(k, W, { way: -1, mid, half, from: -3.6, to: end, top, eave, foot: FOOT, over: 0.06, walls: { low: { look: WHITE }, high: { look: WHITE }, end: { look: of('slate', 0x4a4c50) } }, slates: TILES, cover: BLUEFAR, crest: of('concrete', 0x6b6257), spout: BLACK, seed: 14 });
  hungSlates(m, new Frame(...xz(WB, 0, -end), ...WB.t), { u0: -mid - half, u1: -mid + half, y0: 6.7, y1: top - 0.06, under: tip, holes: [], seed: 6, size: [0.26, 0.19], tones: shares([[0x4d5054, 0.42], [0x565a5f, 0.25], [0x45484c, 0.25], [0x605c55, 0.08]]), hung: of('slate', 0x4a4c50) });
  // and the low one
  gabledCross(k, W, { way: -1, mid: 3.57, half: 3.67, from: end, to: -17.05, top: 8.95, eave: [3.82, 6.78], foot: FOOT, over: 0.1, walls: { low: { look: WHITE }, high: { look: WHITE }, end: { look: WHITE } }, barge: { look: TRIM, high: 0.18 }, slates: TILES, cover: BLUEFAR, crest: of('concrete', 0x6b6257), spout: BLACK, seed: 24 });
  // the wall with a pale cap that closes the passage beside the yellow house, and the pole by the corner of the store in front
  laidWall(k, W, { u0: LONG, u1: LONG + 0.86, o: -0.5, y0: FOOT, top: [[LONG, 6.5], [LONG + 0.86, 6.5]] }, { worn: RUBBLE }, 1, 31); laidWall(k, WB, { u0: -LONG - 0.86, u1: -LONG, o: 0.8, y0: FOOT, top: [[-LONG - 0.86, 6.5], [-LONG, 6.5]] }, { worn: RUBBLE }, 1, 32); m.box(W, LONG - 0.01, LONG + 0.86, -0.85, -0.45, 6.49, 6.6, of('concrete', 0xbdb8aa), { under: true, back: true });
  telegraphPole(m, [374.35, -470.05], FOOT, 11.5, { turn: 0.1, look: of('boards', 0x6f6252), r: 0.12 });
}

// The yellow house: its ground floor let in a hand's breadth under the upper one at the east, two white dormers under grey lids, a slate-hung panel; behind, a gabled wing beside a strip under the main roof run down, a slate-footed dormer and a round-ended garden room.
const M = new Frame(387.84, -477.25, 0.9981, -0.0618), MB = M.back(0, 0), WEST = -9.95, RIDGE = [-3.25, 12.87], EAVE = [0.15, 9.42];
function yellow(m) {
  const k = uncutWalls(m), fine = m.level > 1, old = (long, seed) => ({ slate: [0x757970, 0x7d8176, 0x6b7069, 0x838478], growth: [0x9a9478, 0x8b8a70, 0xa5a08a, 0x8c7a58], grown: lichen({ ridge: 0.35, all: 0.2, long, seed }), wide: 0.27, gauge: 0.19, vary: 0.17 }), COVER = of('slate', 0x767a72), crest = of('concrete', 0x8a8474);
  const ups = [win(-9.07, -6.67, 8.05, 9.35, [0.25, 0.72]), win(-5.52, -4.72, 8.2, 9.2), win(-3.92, -1.52, 8.3, 9.3, [0.25, 0.72])], both = { ridge: RIDGE, foot: FOOT, fascia: TRIM, spout: TRIM, cover: COVER, crest }, front = { o: 0, eave: EAVE };
  gabledBlock(k, M, { ...both, u0: WEST, u1: -1.2, front, back: { o: -5.9, eave: [-6.05, 9.68] }, walls: { back: { look: OCHRE, holes: [win(-9.15, -7.55, 8.45, 9.35, [0.27])] }, left: { look: YELLOW, verge: TRIM } }, over: [0.03, 0], slates: old(8.8, 3), seed: 3 });
  gabledBlock(k, M, { ...both, u0: -1.2, u1: 0, front, back: { o: -8.6, eave: [-8.76, 9.6] }, walls: { back: { look: OCHRE, holes: [win(-0.85, -0.4, 8.7, 9.3), hole(-1.1, -0.45, 4.72, 6.8, 0.3)] }, right: { look: YELLOW, verge: SLATY } }, over: [0, 0], slates: old(1.2, 8), seed: 8 });
  laidWall(k, M, { u0: WEST, u1: 0, y0: 6.98, top: [[WEST, 9.52], [0, 9.52]] }, { look: YELLOW, holes: ups }, 1, 4); laidFlank(k, M, -1.2, -1, { o0: -8.6, o1: -3.2, y0: FOOT, top: [[-8.6, 9.6], [-3.2, 12.8]] }, { look: SLATY }, 13);
  m.flat(MB, [[0.44, 8.3, 4.7], [1.11, 8.3, 4.7], [1.11, 8.3, 6.81], [0.44, 8.3, 6.81]], [0, 1, 0], of('boards', 0x3d3630));
  // the ground floor, and the panel of hung slates over the middle window
  const S = -6.1, low = -0.16, door = halfDoor(-1.07, -0.27, 4.72, 6.72, TRIM, { frame: TRIM, step: false }), G = [lit(-8.77, -6.62, 5.7, 6.9, 4, 1)], H = [win(-6.02, -4.22, 5.6, 6.8, [0.5]), hole(-3.67, -1.52, 4.72, 6.9, 1.1), door];
  laidWall(k, M, { u0: WEST, u1: S, y0: FOOT, top: [[WEST, 6.99], [S, 6.99]] }, { look: YELLOW, holes: G }, 1, 5); laidWall(k, M, { u0: S, u1: 0, o: low, y0: FOOT, top: [[S, 6.99], [0, 6.99]] }, { look: YELLOW, holes: H }, 1, 6); m.flat(M, [[S, low, 6.98], [0, low, 6.98], [0, 0, 6.98], [S, 0, 6.98]], [0, 0, -1], YELLOW);
  if (fine) { laidFlank(m, M, S, 1, { o0: low, o1: 0, y0: FOOT, top: 6.99 }, { look: YELLOW }, 7); m.box(M, -6.02, -4.22, low, low + 0.03, 4.75, 5.52, TRIM); sillsAt(m, M, 0, [ups[0], ups[2], ...G], TRIM, 0.1); m.flat(M, [[-3.67, low - 1.08, 4.72], [-1.52, low - 1.08, 4.72], [-1.52, low - 1.08, 6.9], [-3.67, low - 1.08, 6.9]], [0, 1, 0], of('boards', 0x4a4038)); pipeRun(m, M, [[-0.3, 0.16, 9.3], [-0.3, 0.07, 9.1], [-0.3, 0.07, 4.6]], TRIM, 0.045); }
  hungSlates(m, M, { u0: -6.02, u1: -4.22, y0: 7.3, y1: 9.3, holes: [ups[1]], seed: 12, size: [0.24, 0.17], tones: shares([[0x5a6066, 0.5], [0x666b70, 0.3], [0x50565b, 0.2]]), hung: of('slate', 0x5a6066) });
  const LEADS = of('concrete', 0x98a19c), slopes = (o) => RIDGE[1] - ((RIDGE[1] - EAVE[1]) / (EAVE[0] - RIDGE[0])) * (o - RIDGE[0]);
  for (const [a, b] of [[-8.84, -6.07], [-4.24, -1.2]]) { // their lids of old lead run up to the ridge
    const h = [[0.09, 0.22], [0.28, 0.62], [0.7, 0.83]].map(([p, q]) => win(a + (b - a) * p, a + (b - a) * q, 11.05, 11.8, [], lid)); catslideDormer(k, M, { u0: a, u1: b, o: -1.15, roof: slopes, eave: 12.04, head: [-3.1, 12.71], holes: h, look: TRIM, cheeks: TRIM, cover: LEADS, over: 0.1 }); if (!fine) continue; sillsAt(m, M, -1.15, h, TRIM, 0.1);
    m.flat(M, [[a - 0.12, -1.13, slopes(-1.13) + 0.05], [b + 0.12, -1.13, slopes(-1.13) + 0.05], [b + 0.12, -0.87, slopes(-0.87) + 0.05], [a - 0.12, -0.87, slopes(-0.87) + 0.05]], [0, 1, 1], LEADS); for (let i = 1; i < 5; i++) { const u = a + ((b - a) * i) / 5; m.mesh.bar(M.at(u, -1.1, 12.06), M.at(u, -3.05, 12.73), 0.02, LEADS, 5); } // and its rolls
  }
  // behind: the gabled wing, with its windows in yellow-brown render
  gabledCross(k, M, { way: -1, mid: -4.3, half: 3.15, from: -3.3, to: -8.5, top: 12.75, eave: [3.27, 9.72], foot: FOOT, over: 0.1, walls: { low: { look: OCHRE }, end: { look: OCHRE, holes: [win(-6.25, -4.7, 8.3, 9.45, [0.66]), win(-3.75, -2.05, 8.3, 9.45, [0.35]), win(-6.3, -5.0, 6.1, 7.0, [0.5]), halfDoor(-3.8, -3.0, 4.72, 6.8, gloss(0x3a3430, 'brown'), { frame: TRIM, step: false })] } }, barge: { look: TRIM, high: 0.18 }, slates: old(5.2, 14), cover: COVER, crest, spout: TRIM, seed: 16 });
  slatedDormer(m, MB, { mid: 8.5, half: 0.8, face: 5.2, back: 3.5, foot: 10.55, eave: 12.05, top: 12.55, clad: of('slate', 0x6b7076), slates: old(2, 21), win: { half: 0.66, y0: 11.08, y1: 11.95 }, holes: [lit(7.86, 9.14, 11.08, 11.95, 2, 1, lid)], seed: 5 });
  roundConservatory(m, MB, { u0: 7.45, u1: 9.95, o: 5.9, out: 2.75, foot: FOOT, sill: 5.3, head: 6.75, top: 7.45 });
}

// The long white building behind: seven small windows high under the eave, panels in two groups each side of a vent.
const N = new Frame(348.15, -484.2, 1, 0), FAR = 15.04;
function panels(m) {
  const k = uncutWalls(m), top = [-3.4, 11.35], foot = [-0.3, 10.07], small = [4.0, 5.65, 7.0, 8.5, 10.0, 11.6, 13.6].map((u) => lit(u - 0.37, u + 0.37, 8.4, 9.2, 1, 2));
  gabledBlock(k, N, { u0: 0, u1: FAR, ridge: [-4.3, 11.72], front: { o: 0, eave: [0.17, 9.87] }, back: { o: -8.6, eave: [-8.77, 9.84] }, foot: FOOT, walls: { front: { look: CREAM, holes: small }, back: { look: CREAM, holes: [win(1.35, 2.2, 8.7, 9.5, [0.5]), win(3.5, 4.2, 8.7, 9.5), win(5.05, 5.75, 8.7, 9.5), lit(6.45, 7.35, 7.4, 9.4, 2, 3), win(8.3, 8.95, 8.0, 9.3), win(9.7, 10.2, 8.7, 9.45), win(11.3, 11.6, 8.7, 9.45)] }, left: { look: CREAM, verge: TRIM, holes: [win(-6.2, -5.4, 8.5, 9.5, [0.5]), win(-3.8, -3.0, 8.5, 9.5, [0.5]), win(-5.85, -5.15, 5.6, 6.8), win(-3.45, -2.75, 5.6, 6.8)] }, right: { look: CREAM, verge: TRIM } }, over: [0.05, 0.05], fascia: TRIM, spout: TRIM, slates: { slate: [0x756f66, 0x7d776c, 0x6c675f, 0x847d70], growth: [0xa3793f, 0x94703f, 0x8a7c5e], grown: lichen({ ridge: 0.5, all: 0.12, long: FAR, seed: 9 }), wide: 0.3, gauge: 0.21, vary: 0.16 }, cover: of('slate', 0x777168), crest: of('concrete', 0xa17a4b), seed: 9 });
  for (const [u0, u1] of [[0.25, 6.5], [8.0, 14.1]]) solarPanels(m, N, { u0, u1, top, foot, across: 6, down: 2 });
  if (m.level > 1) { const [x, , z] = N.at(7.1, -1.6, 0); m.mesh.bar([x, 10.5, z], [x, 11.35, z], 0.055, TRIM, 8); pipeRun(m, N, [[7.5, 0.18, 9.72], [7.5, 0.07, 9.5], [7.5, 0.07, 4.6]], TRIM, 0.045); }
}

export const INFORMATION_HOUSES = { 232913838: built(stoneHouse), 232913841: built(yellow), 232913843: built(panels) };
