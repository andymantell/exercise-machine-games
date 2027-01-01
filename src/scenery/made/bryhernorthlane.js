// The lane north of Hell Bay, Bryher: the barn under pale sheets (OpenStreetMap 232451859), the boarded house in the field across the lane (232451862), the two grey houses side by side on the slope (1025182542 and 232301904), and below them the flower farm's five polytunnels (232302116, 232302027, 1025182537, 1025182538, 232302025) with the low store at their head (232302113).
// Read from P94 (from the air, from the west, 7 pixels to a metre), its camera solved again on these roofs, with the laser survey's roofs. T: the boarded house's side to its garden, u from the end that looks west. B: the barn's side to the white house. L, M: the sides of the near and the far grey house to the sun. Heights are metres over mean sea.
// P94 shows: every roof, the gable of the boarded house with its window, the dark sides of the barn and the grey houses, the white lines of their eaves, the tunnels' open ends. Judged, as nothing shows them: how any window is divided, all walls to the south and the east, the barn's doors, what the grey houses' gables are made of (grey boards here), the bay on each (the map and the survey have it, P94 only its roof).
// The survey was flown when the tunnels were not standing; it does show the store, which the map calls a tunnel and P94 shows as a narrow white roof.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { poleParasol, slattedTable, whiteChair } from '../kit/furniture.js';
import { bulkBag } from '../kit/quayside.js';
import { corrugated } from '../kit.js';
import { polytunnel } from '../kit/porches.js';
import { slatePitch } from '../kit/roofs.js';
import { smallCar } from '../kit/vehicles.js';
import { boardedBarn, gabledBlock, laidFlank, laidWall, uprightBoards } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const T = new Frame(-2238.96, -4758.58, 0.9302, -0.3671), B = new Frame(-2302.46, -4740.52, 0.8803, -0.4744), M = new Frame(-2274.43, -4771.1, 0.9941, -0.1081), L = new Frame(-2285.59, -4768.11, 0.995, -0.0994), S = new Frame(-2276.7, -4699.1, 0.9797, -0.2007);
const WHITE = gloss(0xeff0ee), BLACK = gloss(0x25272a, 'black'), SLATE_GREY = gloss(0x4a5058, 'grey'), CONCRETE = of('concrete', 0xb9b2a4), STEEL = gloss(0xb4b9bb, 'grey');
const some = (m, list) => (m.level > 0.5 ? list : []);
const BLUE_SLATE = { slate: [0x6f7680, 0x676e79, 0x78808a, 0x6b7079], growth: [0x7f837f, 0x888a82] }, PLUM_SLATE = { slate: [0x6a666f, 0x625e68, 0x737079, 0x676470], growth: [0x7d7a72, 0x86837a] };
const slates = (k, all, seed) => ({ ...k, wide: 0.28, gauge: 0.21, vary: 0.07, grown: lichen({ ridge: 0.1, all, seed }) });
const PALE_BOARDS = { tones: [0xa3a1a0, 0x989796, 0xadaba8, 0x9f9c9c, 0xa8a5a1], look: of('boards', 0xa19f9d), wide: 0.15 }, DARK_BOARDS = { tones: [0x646b73, 0x5c636b, 0x6c737a, 0x60666c, 0x686d72], look: of('boards', 0x636a71), wide: 0.15 };
const win = (paint, u0, u1, y0, y1, split = [0.5], more = {}) => casement(u0, u1, y0, y1, { split }, { paint, frame: 0.07, deep: 0.07, ...more }), door = (paint, u0, u1, y0, y1, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, paint, frame: paint, sill: false, step: false, straps: false, deep: 0.08 });

// --- the boarded house in the field ---------------------------------------------------------------------------------------------------------
function boardedHouse(m) {
  const a = 0.75, b = 13.15, fine = m.level > 1, R = T.back(0, 0), A = 5.0, E = 10.25, y = (o) => 17.35 - 0.528 * (-o - 1.92), W = (holes) => ({ look: PALE_BOARDS.look, boards: PALE_BOARDS, holes: some(m, holes) });
  gabledBlock(m, T, { u0: a, u1: b, ridge: [-1.92, 17.35], front: { o: -0.05, eave: [0.13, 15.98] }, back: { o: -4.2, eave: [-4.42, 16.03] }, foot: 12.9, cover: of('slate', BLUE_SLATE.slate[0]), slates: slates(BLUE_SLATE, 0.03, 3), crest: of('concrete', 0x777b80), over: [0.14, 0.14], barge: { look: of('boards', 0x8f8d8b), high: 0.15 }, fascia: BLACK, spout: BLACK, seed: 3, walls: {
    left: W([win(WHITE, -2.25, -1.2, 15.85, 16.68)]), right: W([win(WHITE, -2.6, -1.5, 15.7, 16.5)]), front: W([win(WHITE, 1.6, 3.4, 13.65, 15.65, [0.5], { sill: false }), win(WHITE, 4.7, 5.9, 14.5, 15.6), win(WHITE, 7.3, 8.5, 14.5, 15.6), win(WHITE, 10.2, 11.4, 14.5, 15.6)]), back: W([win(WHITE, 2.4, 3.3, 14.6, 15.5, []), door(BLACK, 11.0, 11.9, 13.6, 15.65, 'boards')]) } });
  // the middle of its lane side stands forward a little, the slates running on over it; the door is in the corner beyond
  laidWall(m, R, { u0: -E, u1: -A, o: 4.65, y0: 12.9, top: [[-E, y(-4.65) - 0.12], [-A, y(-4.65) - 0.12]] }, W([win(WHITE, 5.8, 6.7, 14.6, 15.45, []), win(WHITE, 8.4, 9.3, 14.6, 15.45, [])]), -1, 11); for (const [u, w] of [[A, -1], [E, 1]]) laidFlank(m, T, u, w, { o0: -4.65, o1: -4.2, y0: 12.9, top: [[-4.65, y(-4.65) - 0.1], [-4.2, y(-4.2) - 0.1]] }, W([]), 13);
  const top = [4.25, y(-4.25) + 0.035], foot = [4.9, y(-4.9) + 0.035]; if (fine) slatePitch(m, R, { u0: -E - 0.08, u1: -A + 0.08, top, foot, kind: BLUE_SLATE, grown: lichen({ ridge: 0, all: 0.03, seed: 5 }), seed: 15, fascia: BLACK, spout: BLACK }); else { m.flat(R, [[-E, ...top], [-A, ...top], [-A, ...foot], [-E, ...foot]], [0, 0.5, 1], of('slate', BLUE_SLATE.slate[0])); }
  if (fine) { m.pipe(T, 0.95, 0.02, 13.5, 15.9, BLACK); m.pipe(T, 12.95, 0.02, 13.5, 15.9, BLACK); }
}
// The pale terrace before its gable, a brown table on it, two white chairs out on the grass
function terrace(m) {
  m.box(T, -1.05, 0.75, -3.5, 0.6, 12.9, 13.6, CONCRETE, { back: true }); if (m.level < 2) return;
  slattedTable(m, T, -0.35, 0.4, -2.75, -1.3, 13.6, 0x6b4638); for (const o of [-3.0, -1.05]) slattedTable(m, T, -0.25, 0.3, o - 0.2, o + 0.2, 13.6, 0x6b4638);
  whiteChair(m, T, -10.2, -2.2, 13.9, 2.2, of('render', 0xe9e8e4)); whiteChair(m, T, -10.5, -1.3, 13.8, 1.2, of('render', 0xe9e8e4));
}

// --- the two grey houses --------------------------------------------------------------------------------------------------------------------
// Built alike, one stepped behind the other: slates, white eaves, grey boards, and a flat-topped bay of glass at the south corner of the gable that looks to the sea.
function greyHouse(m, f, { b, om, ym, front, back, floor, seed, flue }) {
  const a = 1.85, fine = m.level > 1, W = (holes) => ({ look: DARK_BOARDS.look, boards: DARK_BOARDS, holes: some(m, holes) }), foot = floor - 1.4, g = (u0, u1, y0, y1, split) => win(WHITE, u0, u1, floor + y0, floor + y1, split);
  gabledBlock(m, f, { u0: a, u1: b, ridge: [om, ym], front: { o: front[0] - 0.24, eave: front }, back: { o: back[0] + 0.24, eave: back }, foot, cover: of('slate', PLUM_SLATE.slate[0]), slates: slates(PLUM_SLATE, 0.04, seed), crest: of('concrete', 0x77747a), over: [0.14, 0.14], barge: { look: SLATE_GREY, high: 0.17 }, fascia: WHITE, spout: WHITE, seed, walls: {
    front: W([win(WHITE, 2.6, 4.9, floor + 0.05, floor + 2.15, [0.25, 0.5, 0.75], { sill: false }), g(6.0, 7.3, 0.95, 2.1), g(8.2, 9.2, 0.95, 2.1)]), back: W([g(2.9, 3.9, 1.1, 2.1), door(WHITE, 5.3, 6.2, floor + 0.05, floor + 2.1), g(7.6, 8.6, 1.1, 2.1)]), left: W([g(om - 2.7, om - 1.5, 0.95, 2.1)]), right: W([g(om - 2.4, om - 1.2, 0.95, 2.1), g(om + 1.0, om + 2.2, 0.95, 2.1), g(om - 0.55, om + 0.55, 3.0, 3.95)]) } });
  const [o0, o1, u0] = [om + (seed === 7 ? 0.9 : 0.6), front[0] - 0.4, 0.5], top = ym - 1.72, glass = (p, q) => [win(WHITE, p, q, floor + 0.35, floor + 2.0, q - p > 2 ? [0.33, 0.67] : []), win(WHITE, p, q, floor + 2.2, top - 0.35, q - p > 2 ? [0.33, 0.67] : [])];
  laidFlank(m, f, u0, -1, { o0, o1, y0: foot, top: top - 0.1 }, W(glass(o0 + 0.25, o1 - 0.25)), seed + 20); laidWall(m, f, { u0, u1: a, o: o1, y0: foot, top: [[u0, top - 0.1], [a, top - 0.1]] }, W(glass(u0 + 0.2, a - 0.15)), 1, seed + 21); laidWall(m, f.back(0, 0), { u0: -a, u1: -u0, o: -o0, y0: foot, top: [[-a, top - 0.1], [-u0, top - 0.1]] }, W([]), -1, seed + 22);
  m.box(f, u0 - 0.12, a, o0 - 0.12, o1 + 0.12, top - 0.14, top + 0.03, of('sheet', 0x8c9199), { under: true, back: true });
  if (flue && fine) { m.mesh.bar(f.at(a - 0.16, om - 0.72, floor + 0.9), f.at(a - 0.16, om - 0.72, ym + 0.5), 0.1, STEEL, 10); m.box(f, a - 0.3, a - 0.02, om - 0.86, om - 0.58, ym + 0.5, ym + 0.54, STEEL, { back: true, under: true }); }
  if (fine) { m.pipe(f, b - 0.15, front[0] - 0.2, floor, front[1] - 0.1, WHITE); m.box(f, a, 7.6, front[0] - 0.24, front[0] + 1.9, foot, floor + 0.02, CONCRETE, { back: true }); } else m.box(f, a, 7.6, front[0] - 0.24, front[0] + 1.9, foot, floor + 0.02, CONCRETE, { back: true });
}
const nearHouse = (m) => greyHouse(m, L, { b: 9.8, om: -4.26, ym: 23.8, front: [0.05, 21.45], back: [-8.6, 21.4], floor: 18.55, seed: 7 }), farHouse = (m) => greyHouse(m, M, { b: 9.95, om: -3.94, ym: 23.62, front: [0.33, 21.17], back: [-8.25, 21.22], floor: 18.65, seed: 9, flue: true });
// The turquoise parasol in the garden between them and the lane
function parasol(m) { if (m.level < 1) return; poleParasol(m, M, 3.0, 4.6, 17.3, { top: 2.35, r: 1.35, look: of('render', 0x6fb9a8), pole: of('boards', 0xa39a8a) }); if (m.level > 1) slattedTable(m, M, 2.5, 3.5, 4.2, 5.0, 17.3); }

// --- the barn -------------------------------------------------------------------------------------------------------------------------------
const BARN = [0x6a665f, 0x625e58, 0x726e67, 0x67635e];
function barn(m) {
  const a = 0.6, b = 14.2, back = -6.5, R = B.back(0, 0), y = 18.72, look = of('boards', 0x68645e), post = of('boards', 0x5a544c);
  boardedBarn(m, B, { u0: a, u1: b, ridge: [-3.18, 19.95], front: { o: 0.3, eave: [0.48, 18.83] }, back: { o: back, eave: [-6.73, 18.9] }, foot: 14.3, cover: { sheet: of('sheet', 0xcfd2cf), lengths: [0.5], waves: { hollow: 0.3 } }, tones: BARN, look, verge: of('boards', 0x77746d), cap: of('concrete', 0xc3c5c1), fascia: of('boards', 0x77746d), over: 0.16, seed: 21, walls: { back: { open: true }, front: { holes: some(m, [{ ...door(of('boards', 0x5d584f), 5.6, 8.6, 15.0, 17.9, 'boards') }]) } } });
  for (const [p, q] of [[a, 1.9], [10.2, b]]) uprightBoards(m, R, { u0: -q, u1: -p, o: -back, y0: 14.3, top: [[-q, y], [-p, y]], tones: BARN, look, wide: 0.17, seed: p }); for (const u of [1.9, 4.6, 7.4, 10.2]) m.box(B, u - 0.1, u + 0.1, back - 0.02, back + 0.18, 14.3, y, { ...post, whole: true }, { back: true }); m.box(B, a, b, back - 0.02, back + 0.16, y - 0.24, y, post, { back: true, under: true });
  m.box(B, a + 0.1, b - 0.1, back + 0.1, 0.2, 14.3, 15.4, of('concrete', 0x8a857b), { back: true });
  if (m.level > 1) for (const [u, o, k] of [[5.2, -6.0, 1], [6.3, -6.1, 2], [7.9, -5.9, 3], [6.0, -4.9, 4]]) bulkBag(m, B, u, o, 15.4, { turn: k * 0.4, seed: k }); // the white things P94 has under its eave
}
// The red car on the pale yard at the end of the white house
function car(m) { if (m.level > 0.5) smallCar(m, B, 34.4, 7.3, 14.25, { turn: 1.25, look: gloss(0x7c2c2a, 'red') }); }

// --- the flower farm ------------------------------------------------------------------------------------------------------------------------
const along = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0); return [new Frame(x0, z0, (x1 - x0) / l, (z1 - z0) / l), l]; };
const tunnel = (x0, z0, x1, z1, half, y, high, seed) => (m) => { const [f, l] = along(x0, z0, x1, z1); polytunnel(m, f, { u0: 0, u1: l, o: 0, half, y, high, seed }); };
// The low store under the hedge: a narrow white roof, its back in the bank
function store(m) {
  const a = 0.15, b = 8.05, o0 = -2.6, o1 = -0.62, foot = 6.0, y = (o) => 8.78 + 0.05 * (o - o1), box = of('boards', 0x8b887f), tones = [0x8f8c83, 0x858279, 0x98958c, 0x8b877d], R = S.back(0, 0), holes = some(m, [door(of('boards', 0x6f7a72), 1.0, 1.9, 6.55, 8.45, 'boards'), win(WHITE, 3.1, 4.1, 7.5, 8.3), door(of('boards', 0x6f7a72), 5.5, 7.2, 6.5, 8.45, 'boards')]);
  uprightBoards(m, S, { u0: a, u1: b, o: o1, y0: foot, top: [[a, y(o1) - 0.06], [b, y(o1) - 0.06]], holes, tones, look: box, wide: 0.15, seed: 31 }); uprightBoards(m, R, { u0: -b, u1: -a, o: -o0, y0: foot, top: [[-b, y(o0) - 0.06], [-a, y(o0) - 0.06]], tones, look: box, wide: 0.15, seed: 32 }); for (const [u, w] of [[a, -1], [b, 1]]) laidFlank(m, S, u, w, { o0, o1, y0: foot, top: y(o0) - 0.06 }, { look: box, boards: { tones, look: box, wide: 0.15 }, holes: [] }, 33);
  const p = o0 - 0.15, q = o1 + 0.2; corrugated(m, S, { u0: a - 0.12, u1: b + 0.12, o0: p, y0: y(p) + 0.02, o1: q, y1: y(q) + 0.02 }, of('sheet', 0xe3e5e3), { pitch: 0.15, deep: 0.028, vary: 0.06 }); m.box(S, a - 0.1, b + 0.1, p + 0.02, q - 0.02, y(p) - 0.12, y(p) - 0.02, { ...box, whole: true }, { under: true, back: true });
}

export const BRYHER_NORTH_LANE = { 232451859: built(barn, car), 232451862: built(boardedHouse, terrace), 1025182542: built(nearHouse), 232301904: built(farHouse, parasol), 232302113: built(store),
  232302116: built(tunnel(-2267.5, -4728.1, -2265.0, -4710.6, 2.2, [10.1, 7.95], 2.3, 1)), 232302027: built(tunnel(-2273.65, -4698.85, -2270.95, -4683.9, 2.5, [6.1, 5.0], 2.5, 2)), 1025182537: built(tunnel(-2270.4, -4680.8, -2268.7, -4670.95, 3.05, [4.7, 4.2], 2.7, 3)), 1025182538: built(tunnel(-2268.15, -4668.95, -2267.0, -4661.05, 3.05, [4.0, 3.7], 2.7, 4)), 232302025: built(tunnel(-2265.9, -4659.0, -2263.55, -4645.65, 3.35, [3.5, 3.2], 2.8, 5)) };
