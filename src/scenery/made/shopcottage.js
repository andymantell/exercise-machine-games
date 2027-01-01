// The cottage with the green shop window on the lane at Middle Town, St Martin's (A, OpenStreetMap 233561753), the house joined to its east end (B, 233561996), the store across the lane (S, 233561991) with a low shed (233561994), and the two dark red huts beyond.
// Read from P951, P70, P1054, P816 and P1030, all from far off or from the air (3 to 6 pixels to a metre), their cameras solved on the laser survey and the finished neighbours, and P292, taken in the lane in 1978. u runs east along the lane's fronts, o south.
// Seen. A: two roofs of slates, the eastern one 0.3 m higher, three stacks, the cream east gable, the small windows under the eaves. Its shop window, the slates over it and the old stones behind them are as in 1978; later photographs show a pale low roof there.
// B: tiles on its west half and slates on its east, the white west gable with a dark opening, the window by the corner. S: its wavy cement roof, pale eave board and a window (P292), two windows (P1054). The huts: dark red boards, pale roofs, one white window.
// Judged: every north side, the lower windows and doors of A and B, which hedges hide, the walls of the low shed, the inside of the shop but for what stands on its sill.
import { Frame } from '../parts.js';
import { block, chance } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { leafMound } from '../kit/planting.js';
import { oldSheets, rolledRidge, slatePitch } from '../kit/roofs.js';
import { pantiles } from '../recipes.js';
import { gabledBlock, laidFlank, laidWall, leanBlock } from '../kit/walls.js';
import { casement, sills } from '../kit/windows.js';
import { lineWall, wornPost } from '../kit/yardwalls.js';
import { plant } from '../garden.js';
import { place } from './middletownhuts.js';
import own from './own.gen.js';

const V = new Frame(1626.67, -6168.54, 0.99506, -0.09932), G = new Frame(1645.5, -6167.72, 0.9962, -0.0872), S = new Frame(1645.5, -6162.0, 0, 1), L = new Frame(1655.9, -6160.1, -0.0454, 0.999);
const WHITE = gloss(0xeeede7), BLACK = gloss(0x26282b, 'black'), DARK = of('render', 0x1b1a18), CAP = of('concrete', 0x8f8a80), CLAY = of('render', 0xa9694c), DOOR = gloss(0x4a5148, 'green');
const win = (u0, u1, y0, y1, split = [0.5], more = {}) => casement(u0, u1, y0, y1, { split }, { paint: WHITE, frame: 0.065, deep: 0.16, sill: false, ...more }), leaf = (u0, u1, y0, y1, kind = 'boards', paint = DOOR) => ({ u0, u1, y0, y1, style: 'door', leaf: kind, paint, frame: paint, deep: 0.18, sill: false, step: false });
const some = (m, list) => (m.level > 0.5 ? list : []);
const SLATES = [0x686b72, 0x62656c, 0x6e7177, 0x666970], MOSS = [0x77766c, 0x7f7d70], slates = (long, seed, all = 0.06) => ({ slate: SLATES, growth: MOSS, wide: 0.27, gauge: 0.19, vary: 0.08, grown: lichen({ ridge: 0.14, all, long, seed }) });
// What lies on a slope in front of its ridge or behind it: `how` gets a frame that looks down the slope.
const laid = (how) => (m, f, { u0, u1, top, foot, seed }) => (foot[0] < top[0] ? how(m, f.back(0, 0), { u0: -u1, u1: -u0, top: [-top[0], top[1]], foot: [-foot[0], foot[1]], seed }) : how(m, f, { u0, u1, top, foot, seed }));

// --- A, the cottage ---------------------------------------------------------------------------------------------------------------------------
const CREAM = of('render', 0xd6cdb8), BAY = { look: of('render', 0xc9bf9f), stain: { marks: [0x9c927a, 0xada388, 0x857c68], much: 0.3, cell: 0.1 } }, COVER = of('slate', SLATES[0]);
function cottage(m) {
  const roof = { cover: COVER, crest: of('concrete', 0x76706a), spout: BLACK, foot: 6.3 }, W = { look: CREAM };
  const up = [win(1.45, 2.3, 9.72, 10.36), win(3.75, 4.55, 9.72, 10.36)], low = [win(1.4, 2.4, 7.75, 8.85), win(3.7, 4.7, 7.75, 8.85)];
  gabledBlock(m, V, { ...roof, u0: 0, u1: 9.9, ridge: [0, 12.72], front: { o: 2.5, eave: [2.7, 10.56] }, back: { o: -3.0, eave: [-3.18, 10.3] }, over: [0.05, 0], gaps: [[5.9, 8.15]], slates: slates(10, 3), seed: 3, walls: { front: { ...W, sill: 10.4, holes: some(m, [...up, ...low]) }, back: { ...W, holes: some(m, [win(2.2, 3.1, 9.0, 10.0), win(6.4, 7.3, 9.0, 10.0)]) }, left: W, right: W } });
  gabledBlock(m, V, { ...roof, u0: 9.9, u1: 15.0, ridge: [0.05, 13.02], front: { o: 2.36, eave: [2.56, 11.0] }, back: { o: -4.3, eave: [-4.48, 10.5] }, over: [0.06, 0.06], barge: { look: WHITE, high: 0.1 }, slates: slates(5, 7), seed: 9, walls: { front: { ...W, holes: some(m, [win(11.6, 12.6, 7.8, 8.9)]) }, back: { ...W, holes: some(m, [win(11.6, 12.5, 9.0, 10.0)]) }, left: W, right: W } });
  if (m.level > 1) { sills(m, V, [...up, ...low], CREAM, 2.56); sills(m, V, [win(11.6, 12.6, 7.8, 8.9)], CREAM, 2.42); }
  // three stacks: a thin one of stone at the west end, a small white one where the two roofs meet, a tall cream one behind the ridge at the east end
  laidStack(m, V, { u0: 0.05, u1: 0.6, o0: -0.35, o1: 0.35, y0: 11.9, y1: 13.45 }, { look: of('render', 0x9d8a72) }, { look: CAP, high: 0.07, over: 0.04 }, [[0.32, 0, 'short']], CLAY, 3);
  laidStack(m, V, { u0: 9.95, u1: 10.5, o0: -0.3, o1: 0.4, y0: 12.2, y1: 13.55 }, { look: WHITE }, { look: WHITE, high: 0.07, over: 0.04 }, [[10.22, 0.05, 'short']], CLAY, 5);
  laidStack(m, V, { u0: 14.35, u1: 14.98, o0: -2.95, o1: -2.0, y0: 11.0, y1: 13.32 }, { look: of('render', 0xe2dccb) }, { look: CAP, high: 0.08, over: 0.05 }, [[14.66, -2.72, 'short'], [14.66, -2.24, 'short']], CLAY, 7);
  // the piece built out to the lane, its slates running on down from the main roof, and the shop bay on its west side
  const bay = some(m, [{ u0: 2.62, u1: 4.0, y0: 7.79, y1: 8.7, style: null, sill: false, deep: 0.55 }]), old = { slate: [0x7a7264, 0x716a5d, 0x847b6b, 0x6a655b], growth: [0x8f8768, 0x9a8f6a], wide: 0.14, gauge: 0.085, vary: 0.12 };
  leanBlock(m, V, { u0: 6.96, u1: 8.1, o0: 2.1, o1: 4.03, top: [2.05, 11.02], foot: [4.17, 9.42], base: 6.2, over: [0.05, 0.05], slates: old, grown: lichen({ ridge: 0, all: 0.1, long: 2, seed: 4 }), spout: BLACK, fascia: BAY.look, seed: 11, walls: { left: BAY, right: W, long: { ...BAY, holes: some(m, [leaf(7.2, 7.95, 6.75, 8.75, 'half')]) } } });
  { const top = [2.05, 11.06], foot = [2.68, 10.57]; if (m.level > 2) slatePitch(m, V, { u0: 5.88, u1: 6.95, top, foot, kind: slates(2, 5), seed: 12, fascia: CREAM }); else m.flat(V, [[5.88, ...top], [6.96, ...top], [6.96, ...foot], [5.88, ...foot]], [0, 0.78, 1], { ...COVER, whole: true }); } // the main slope runs on to the wall beside it, without a gutter
  const X = V.across(6.96, 0, -1); leanBlock(m, X, { u0: 2.45, u1: 4.03, o0: 0, o1: 1.0, top: [0, 9.62], foot: [1.13, 8.82], base: 6.2, over: [0, 0.05], slates: old, grown: lichen({ ridge: 0, all: 0.14, long: 2, seed: 6 }), fascia: GREEN, seed: 13, walls: { right: BAY, long: { ...BAY, holes: bay } } });
  if (m.level > 0.5) shopWindow(m, X);
  if (m.level > 1) { // the head of the old wall over the slates: rough stones bedded flat, pale, one orange with lichen at the corner
    const AGED = { look: of('render', 0xc0b397), stain: { marks: [0xc08a4c, 0xd6cab0, 0x9a8b70, 0xb9773a], much: 0.5, cell: 0.05 } };
    m.box(X, 2.45, 4.03, -0.1, 0.12, 9.5, 9.7, AGED.look, { back: true }); laidWall(m, X, { u0: 2.45, u1: 4.03, o: 0.125, y0: 9.54, top: [[2.45, 9.7], [4.03, 9.72]] }, AGED, 1, 61);
    for (let u = 2.45, i = 0; u < 3.95; i++) { const long = Math.min(4.05 - u, 0.1 + 0.16 * chance(i * 3.7)), end = 4.05 - u - long < 0.05; block(m, X, u, u + long, -0.1, 0.12 + 0.03 * chance(i), 9.66, 9.715 + 0.045 * chance(i * 1.9) + (end ? 0.03 : 0), of('concrete', end ? 0xc19255 : [0xbfb196, 0xcabfa4, 0xa99b80, 0xbc9f74][i % 4]), { c: 0.025, back: true }); u += long + 0.006; }
  }
}
const GREEN = gloss(0x86b795, 'green', 190), PALE = of('limewash', 0xd6d0ba);
// The window on the lane: small panes in a green frame, a deep board over it and a sill below, pale planks behind, and what stands on the sill. In the bay's own frame: u out to the lane, o west.
function shopWindow(m, X) {
  const box = (u0, u1, o0, o1, y0, y1, look, more = { under: true, back: true }) => m.box(X, u0, u1, o0, o1, y0, y1, look, more), fine = m.level > 1, near = m.level > 2;
  box(2.5, 4.08, 1.0, 1.06, 8.68, 8.86, GREEN); box(2.5, 4.12, 0.98, 1.11, 7.72, 7.8, GREEN); for (const [a, b] of [[2.56, 2.66], [3.91, 4.03]]) box(a, b, 0.9, 1.03, 7.8, 8.68, GREEN);
  m.flat(X, [[2.6, 0.46, 7.7], [4.0, 0.46, 7.7], [4.0, 0.46, 8.75], [2.6, 0.46, 8.75]], [0, 1, 0], DARK);
  if (!fine) return;
  for (const u of [2.95, 3.42]) box(u - 0.022, u + 0.022, 0.93, 0.985, 7.8, 8.68, GREEN); box(2.66, 3.91, 0.935, 0.98, 8.285, 8.325, GREEN);
  box(2.62, 4.0, 0.47, 0.93, 7.74, 7.82, of('boards', 0x4b4a40));
  for (const [a, b] of [[2.68, 2.9], [3.03, 3.37], [3.5, 3.84]]) { const n = Math.round((b - a) / 0.085), w = (b - a) / n; for (let i = 0; i < n; i++) box(a + i * w + 0.003, a + (i + 1) * w - 0.003, 0.6, 0.615 + 0.004 * (i % 2), 7.93, 8.67, { ...PALE, color: PALE.color.map((v) => v * (0.9 + 0.12 * chance(i + a))) }); }
  if (!near) return;
  const stand = (u, o) => { const p = X.at(u, o, 0); return { x: p[0], z: p[2] }; }, JUG = gloss(0x1f2c2c, 'green', 60), BAYHORSE = gloss(0xa5622c, 'varnish', 90), part = (a, b, r, look) => m.mesh.bar(X.at(...a), X.at(...b), r, look, 8), y = 7.82;
  m.mesh.lathe({ ...stand(3.27, 0.8), sides: 18, rings: [[0.001, y], [0.05, y], [0.058, y + 0.05], [0.055, y + 0.12], [0.05, y + 0.17], [0.056, y + 0.19], [0.046, y + 0.19], [0.042, y + 0.12]], ...JUG }); for (const [p, q] of [[[3.215, 0.8, y + 0.16], [3.18, 0.8, y + 0.15]], [[3.18, 0.8, y + 0.15], [3.175, 0.8, y + 0.08]], [[3.175, 0.8, y + 0.08], [3.212, 0.8, y + 0.05]]]) part(p, q, 0.008, JUG);
  part([3.7, 0.84, y + 0.085], [3.8, 0.84, y + 0.09], 0.024, BAYHORSE); part([3.8, 0.84, y + 0.095], [3.835, 0.84, y + 0.14], 0.014, BAYHORSE); part([3.83, 0.84, y + 0.145], [3.86, 0.845, y + 0.125], 0.011, BAYHORSE); part([3.692, 0.84, y + 0.095], [3.675, 0.84, y + 0.04], 0.006, JUG); for (const [u, o] of [[3.71, 0.828], [3.71, 0.852], [3.79, 0.828], [3.79, 0.852]]) part([u, o, y], [u, o, y + 0.08], 0.006, BAYHORSE);
  m.mesh.ball?.(X.at(3.1, 0.84, y + 0.035), 0.03, WHITE); part([3.085, 0.84, y + 0.03], [3.125, 0.84, y + 0.035], 0.026, WHITE); part([3.12, 0.84, y + 0.04], [3.13, 0.84, y + 0.075], 0.011, WHITE); part([3.13, 0.84, y + 0.075], [3.13, 0.84, y + 0.088], 0.006, gloss(0xb8452c, 'red'));
}

// --- B, the house joined on the east, and the low roof between the two --------------------------------------------------------------------------
const PINK = of('render', 0xddd3c0), LIME = of('limewash', 0xeeebe2), TILE = of('render', 0x6f5145);
function joined(m) {
  const mid = 6.98, side = { ridge: [0, 11.78], front: { o: 2.3, eave: [2.48, 10.02] }, back: { o: -2.9, eave: [-3.08, 9.64] }, foot: 6.1, spout: BLACK }, W = { look: PINK };
  const a = [win(1.6, 2.45, 9.05, 9.72)], b = [win(9.9, 10.75, 9.05, 9.72)], low = [win(1.5, 2.55, 7.5, 8.6), leaf(4.6, 5.45, 6.75, 8.7, 'half')], east = [win(8.2, 9.2, 7.5, 8.6), win(11.0, 12.0, 7.5, 8.6)];
  gabledBlock(m, G, { ...side, u0: 0, u1: mid, cover: TILE, crest: of('render', 0x75564a), over: [0.05, 0], barge: { look: LIME, high: 0.08 }, seed: 21, lay: laid((q, f, { seed, ...more }) => pantiles(q, f, { ...more, clay: [0x6f5145, 0x684a3f, 0x775a4d, 0x63483f], growth: [0x7b6858, 0x746658], grown: lichen({ ridge: 0.1, all: 0.08, long: 7, seed: 5 }), seed: Math.round(seed) })), walls: { front: { ...W, holes: some(m, [...a, ...low]) }, back: { ...W, holes: [] }, left: { look: LIME, holes: some(m, [leaf(-0.32, 0.38, 9.1, 10.55, 'boards', BLACK)]) } } });
  gabledBlock(m, G, { ...side, u0: mid, u1: 12.95, cover: COVER, crest: of('concrete', 0x6f6a66), over: [0, 0.06], slates: slates(6, 15, 0.04), seed: 25, walls: { front: { ...W, holes: some(m, [...b, ...east]) }, back: { ...W, holes: some(m, [win(9.4, 10.3, 8.9, 9.6)]) }, right: { ...W, holes: some(m, [win(-0.5, 0.4, 9.3, 10.3)]) } } });
  if (m.level > 1) sills(m, G, [...a, ...low.slice(0, 1), ...b, ...east], LIME, 2.36);
  // the low felted roof behind and between, falling to the north (the survey's; P951 shows its edge pale)
  const FELT = { ...of('concrete', 0x8b8a86), whole: true }, EDGE = { ...of('boards', 0xb8b4a8), whole: true }, y = (o) => 10.16 + 0.125 * (o + 0.3), u0 = -3.95, far = -5.7;
  for (const [p, q, o] of [[u0, 0.02, -0.1], [0, 4.1, -2.85]]) { m.flat(G, [[p, o, y(o)], [q, o, y(o)], [q, far - 0.1, y(far - 0.1)], [p, far - 0.1, y(far - 0.1)]], [0, 0, 1], FELT); m.flat(G, [[p, o, y(o) - 0.16], [q, o, y(o) - 0.16], [q, far - 0.1, y(far) - 0.16], [p, far - 0.1, y(far) - 0.16]], [0, 0, -1], EDGE); }
  m.box(G, u0, 0, -0.22, -0.1, y(-0.1) - 0.2, y(-0.1) + 0.03, EDGE, { under: true, back: true }); m.box(G, u0, 4.1, far - 0.14, far - 0.02, y(far) - 0.2, y(far) + 0.02, EDGE, { under: true, back: true }); m.box(G, 4.04, 4.14, far - 0.1, -2.9, y(far) - 0.2, y(-2.9) + 0.02, EDGE, { under: true, back: true });
  laidWall(m, G, { u0, u1: 0, o: -0.3, y0: 6.3, top: [[u0, y(-0.3) - 0.1], [0, y(-0.3) - 0.1]] }, { look: LIME, holes: some(m, [leaf(-1.6, -0.75, 7.2, 9.2, 'half'), win(-3.2, -2.2, 8.0, 9.1)]) }, 1, 31); laidWall(m, G.back(0, 0), { u0: -4.0, u1: -u0, o: -far, y0: 7.2, top: [[-4.0, y(far) - 0.1], [-u0, y(far) - 0.1]] }, { look: LIME, holes: some(m, [win(-2.4, -1.5, 8.5, 9.2)]) }, 1, 33); laidFlank(m, G, 4.0, 1, { o0: far, o1: -2.9, y0: 7.2, top: [[far, y(far) - 0.1], [-2.9, y(-2.9) - 0.1]] }, { look: LIME }, 35); laidFlank(m, G, u0 + 0.05, -1, { o0: far, o1: -0.3, y0: 7.2, top: [[far, y(far) - 0.1], [-0.3, y(-0.3) - 0.1]] }, { look: LIME }, 37);
}

// --- S, the store across the lane, and the low shed beyond it -------------------------------------------------------------------------------------
const WAVES = { pitch: 0.146, deep: 0.045, hollow: 0.35 }, GREY = [0x9b9890, 0x938f86, 0xa4a199, 0x8d897f], BLOCK = { look: of('render', 0xbdb59c), stain: { marks: [0x8f886f, 0x9f9779, 0x7d7763], much: 0.25, cell: 0.1 } };
const sheets = (rows, wide = 0.78, tones = GREY) => laid((m, f, { u0, u1, top, foot, seed }) => oldSheets(m, f, { u0, u1, wide, tones, seed: Math.round(seed), rows: Array.from({ length: rows + 1 }, (_, i) => [top[0] + ((foot[0] - top[0]) * i) / rows, top[1] + ((foot[1] - top[1]) * i) / rows]) }, WAVES));
function store(m) {
  const cover = of('sheet', GREY[0]), BOARD = of('boards', 0xc9c2ab), roof = { cover, spout: null, fascia: BOARD, barge: { look: of('concrete', 0x8d897f), high: 0.1 } }, pane = (a, b, y0, y1) => win(a, b, y0, y1, [0.5], { paint: of('boards', 0x6a6a5c), deep: 0.12 });
  gabledBlock(m, S, { ...roof, foot: 5.7, u0: 0, u1: 6.7, ridge: [0, 10.1], front: { o: 3.3, eave: [3.45, 9.07] }, back: { o: -3.45, eave: [-3.6, 9.05] }, over: [0.1, 0.06], lay: sheets(2), seed: 41, walls: { front: { ...BLOCK, holes: some(m, [pane(2.1, 3.1, 7.55, 8.42), pane(4.7, 5.6, 7.55, 8.42)]) }, back: BLOCK, left: { ...BLOCK, holes: some(m, [leaf(-1.2, 0.9, 6.4, 8.55, 'garage', of('boards', 0x6f6a58))]) }, right: BLOCK } });
  gabledBlock(m, S, { ...roof, foot: 5.3, u0: 6.7, u1: 12.95, ridge: [-1.9, 8.8], front: { o: -0.72, eave: [-0.6, 8.2] }, back: { o: -4.25, eave: [-4.4, 7.68] }, over: [0, 0.08], lay: sheets(1), seed: 45, walls: { front: { ...BLOCK, holes: some(m, [pane(9.4, 10.3, 6.9, 7.7)]) }, back: BLOCK, right: { ...BLOCK, holes: some(m, [leaf(-2.6, -1.5, 5.95, 7.95, 'boards', BLACK)]) } } });
  if (m.level > 1) { rolledRidge(m, S, -0.1, 6.76, 0, 10.12, 0.3, of('sheet', 0x8d897f)); rolledRidge(m, S, 6.7, 13.0, -1.9, 8.82, 0.45, of('sheet', 0x8d897f)); m.box(S, 0.9, 6.7, 3.3, 3.34, 8.62, 8.83, BOARD, { under: true }); }
  if (m.level > 0) lane(m);
}
const shed = (m) => { const B = { look: of('limewash', 0xe6e3da) };
  gabledBlock(m, L, { cover: of('sheet', 0x9fa3a8), spout: null, fascia: of('boards', 0x8f8b80), foot: 5.2, u0: 0, u1: 10.9, ridge: [0, 9.1], front: { o: 2.45, eave: [2.6, 7.85] }, back: { o: -2.35, eave: [-2.5, 7.85] }, over: [0.08, 0.08], lay: sheets(2, 0.95, [0x9ea3a9, 0x969ba2, 0xa8aaac, 0xa79c98]), seed: 51, walls: { front: { ...B, holes: some(m, [win(2.0, 3.0, 6.9, 7.6), win(7.0, 8.0, 6.7, 7.5)]) }, back: B, left: B, right: { ...B, holes: some(m, [leaf(-0.6, 0.5, 5.9, 7.8)]) } } });
  if (m.level > 1) rolledRidge(m, L, -0.08, 10.98, 0, 9.12, 0.5, of('sheet', 0x969ba2));
};

// --- the lane in front of them (P292) -----------------------------------------------------------------------------------------------------------
const WORLD = new Frame(1640, -6165, 1, 0), LEAVES = [0x34551f, 0x426628, 0x2a4518, 0x557a33].map((c) => of('render', c));
function lane(m) {
  const fine = m.level > 1;
  if (fine) { wornPost(m, WORLD, 0.35, 4.5, 6.3, 8.05, { wide: 0.34, deep: 0.28, hex: 0xa49c86, seed: 3 }); wornPost(m, WORLD, -9.35, -0.28, 6.5, 7.56, { wide: 0.42, deep: 0.36, hex: 0x8d8672, seed: 8 });
    lineWall(m, WORLD, [[0.6, 4.45], [1.3, 3.95], [2.0, 3.75]], { foot: 6.2, top: [7.82, 7.86], wide: 0.46, seed: 5 }); }
  else m.box(WORLD, 0.4, 2.0, 3.75, 4.35, 6.2, 7.85, of('coursed', 0x81776d), { back: true });
  const mound = (x, z, y, r, h, seed, more = {}) => leafMound(m, [1640 + x, -6165 + z, y], r, h, { looks: LEAVES, many: 800, size: 0.11, loose: 1.4, crown: 0.6, core: 0.86, seed, afar: [of('render', 0x54762f)], ...more });
  mound(1.6, 2.6, 6.5, 0.8, 2.05, 3); mound(0.2, 2.95, 6.5, 0.72, 1.2, 5); mound(2.5, 2.75, 6.5, 0.6, 1.5, 7);
  const DUSKY = [0x2c3f22, 0x38502a, 0x24351c, 0x475c30].map((c) => of('render', c)), dusk = { looks: DUSKY, size: 0.06, many: 1100, afar: [of('render', 0x334627)] }; // darker ones along the wall by the verge
  for (const [x, z, r, h, seed] of m.level <= 0.5 ? [[-2.0, 3.45, 1.35, 1.25, 11], [-4.6, 3.55, 1.35, 1.3, 13]] : [[-1.3, 3.4, 0.75, 1.15, 11], [-2.5, 3.5, 0.85, 1.3, 13], [-3.9, 3.55, 0.8, 1.2, 15], [-5.2, 3.6, 0.75, 1.35, 17]]) mound(x, z, 6.45, r, h, seed, dusk);
  plant(m.mesh, own.gardens.shoplane, m.level); if (m.level > 2) plant(m.mesh, own.gardens.shopweeds, m.level);
}
export const SHOP_COTTAGE = {
  233561753: built(cottage), 233561996: built(joined), 233561991: built(store), 233561994: built(shed),
  1329039998: place({ x: 1663.5, z: -6150.0, turn: [1, 0], top: 9.5, right: [] }),
  1329039999: place({ x: 1675.3, z: -6150.5, turn: [1, 0], top: 9.7, right: [], left: [[1.0, 2.5, 23.5, 24.65, [0.5], [0, 0.6]]] }),
};
