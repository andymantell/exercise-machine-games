// Three houses on the lane between Hell Bay and Green Bay, Bryher: the cream and granite one (OpenStreetMap 232405616), the grey-roofed one with gables across from it (232451858) and the white terrace behind that (232405622). Glenhope, below them, is in bryher.js.
// Read from P1625 (from the lane, at sunset) and P94 (from the air, from the west), with the roofs of the laser survey. Each has the frame of its own front, u from the left as seen from outside: A looks at the lane from its upper side, B has its back to its garden (its frame looks at the lane), C looks over its lawn to the south-west. Heights are metres over mean sea.
// Judged, for no photograph shows them near to: every north and east side, the windows of B and C (P94 shows where they are, not how they are divided), all of B's and C's ends away from the sea.
// B is as P94 has it, with its wing and terrace; the survey, which is later, has one wide flat roof there instead.
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, edged, gloss, hexes, of, outward, xz } from '../kit/basics.js';
import { chimneyPot, cowl, slabStack } from '../kit/chimneys.js';
import { slattedTable } from '../kit/furniture.js';
import { forkedPalm, grow } from '../kit/planting.js';
import { slatedDormer, slatePitch, solarPanels } from '../kit/roofs.js';
import { FAWN_RUBBLE, gabledBlock, gabledCross, hungSlates, jambStones, laidFlank, laidWall } from '../kit/walls.js';
import { boxSash, casement, sillsAt } from '../kit/windows.js';

const A = new Frame(-2419.87, -4758.07, 0.96, -0.2801), B = new Frame(-2400.49, -4746.63, -0.9023, -0.4311), C = new Frame(-2396.62, -4722.34, 0.8207, 0.5713), box = edged(0.008);
const WHITE = gloss(0xeff0ee), BLACK = gloss(0x25272a, 'black'), BROWN = gloss(0x46302a, 'brown'), CREAM = of('render', 0xe9dfc8), LIME = of('render', 0xe8e8e3), GREY = of('render', 0xc9c8c0), CEMENT = of('concrete', 0x98938a), LEAD = of('render', 0x7f8486), DARK = of('render', 0x2b2a2b), CLAY = of('concrete', 0xb5583a);
const some = (m, list) => (m.level > 0.5 ? list : []);
const SLATE = { slate: [0x555960, 0x4e5259, 0x5d6067, 0x585a60], growth: [0x6f6f6a, 0x77766e] }, OLD = { slate: [0x77777a, 0x6e6e70, 0x808080, 0x74716f], growth: [0x8f8a7c, 0x99927f] }, PALE = { slate: [0x858d92, 0x7d858a, 0x8e9599, 0x838a8d], growth: [0x92968f, 0x8b9089] }, GREEN = { slate: [0x6c7674, 0x65706f, 0x747e7c, 0x6a7271], growth: [0x808676, 0x7a8072] };
const slates = (k, all, seed, ridge = 0.1) => ({ ...k, wide: 0.27, gauge: 0.21, thick: 0.014, vary: 0.07, grown: lichen({ ridge, all, seed }) });
const cover = (k) => of('slate', k.slate[0]);
const sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, frame: 0.1, deep: 0.07 }), white = (u0, u1, y0, y1, split = [0.5], more = {}) => casement(u0, u1, y0, y1, { split, ...more }, { paint: WHITE, frame: 0.07, deep: 0.08 });
const brown = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, { split: [0.5], grid: [1, 2] }, { paint: BROWN, frame: 0.085, deep: 0.1 });
const door = (u0, u1, y0, y1, paint = WHITE, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, paint, frame: paint, sill: false, step: false, straps: false, deep: 0.12 });
const glassDoors = (u0, u1, y0, y1) => ({ ...white(u0, u1, y0, y1, [0.25, 0.5, 0.75]), sill: false });
// A stack of plain render under a slab, one clay pot on it
const stack = (m, f, u0, u1, o0, o1, foot, cap, tip, look, over = 0.07) => slabStack(m, f, { u0, u1, o0, o1, foot, cap, tip, look, over });

// --- the cream and granite house ------------------------------------------------------------------------------------------------------------
const HOUSE_A = { ...FAWN_RUBBLE, tones: hexes([0x8c7f70, 0x827567, 0x96897a, 0x7a6e61, 0x8f7e6a, 0x877d71, 0x9c9081, 0x86705c]), mortar: of('concrete', 0x85796c), far: of('rubble', 0x877a6d), size: [0.34, 0.22], big: 0.25, joint: 0.022, cell: 0.07, pale: 0.14, grow: 0.005 }, QUOIN = of('squared', 0x9b8c7b), W0 = -0.36, END = 7.76;
function creamHouse(m) {
  const fine = m.level > 1, up = [brown(1.02, 1.98, 12.0, 13.12), brown(5.5, 6.42, 12.0, 13.12)], low = [brown(1.02, 2.02, 9.85, 11.45), brown(3.38, 4.28, 9.95, 11.45), brown(5.57, 6.42, 10.05, 11.45)], all = [...up, ...low], barge = { look: BROWN, high: 0.2 };
  const quoin = Array.from({ length: 10 }, (_, i) => [i % 2 ? -0.24 : -0.62, -0.012, 9.34 + i * 0.4, 9.34 + i * 0.4 + 0.385]);
  gabledBlock(m, A, { u0: W0, u1: END, ridge: [-2.35, 15.47], front: { o: 0, eave: [0.16, 13.5] }, back: { o: -4.33, eave: [-4.33, 14.28] }, foot: 8.2, cover: cover(SLATE), slates: slates(SLATE, 0.02, 31), crest: of('concrete', 0x56575c), over: [0.1, 0.05], barge, fascia: BROWN, spout: BLACK, seed: 31, walls: { front: { worn: HOUSE_A, holes: some(m, all), blocks: fine ? jambStones(all, { long: [0.34, 0.2], over: 0.26, keep: [0, 8] }) : [], block: QUOIN }, left: { look: CREAM, holes: [], blocks: fine ? quoin : [], block: QUOIN }, right: { worn: HOUSE_A, holes: [] } } });
  sillsAt(m, A, 0, all, of('squared', 0x948777), 0.08); if (fine) { m.box(A, W0 - 0.05, W0 + 0.1, -4.33, 0.04, 8.2, 9.3, HOUSE_A.far, { back: true }); m.pipe(A, 7.45, 0.06, 9.9, 13.4, BLACK); }
  const a = W0 - 0.115, c = -2.38; m.box(A, a, 0.2, -2.84, -1.92, 14.95, m.level > 0.5 ? 15.62 : 15.74, CREAM, { back: true, under: true }); m.box(A, a - 0.1, 0.3, -2.94, -1.82, 15.62, 15.74, CREAM, { back: true, under: true }); if (m.level > 0.5) chimneyPot(m, A, -0.08, c, 15.72, 0.64, CLAY, 0.13); // the stack stands flush with the gable, the boards stopping against it
  stack(m, A, 6.92, 7.52, -2.82, -1.9, 14.6, 15.62, 16.3, CEMENT, 0.1); if (fine) cowl(m, A, -0.08, -2.38, 16.34);
  // the range behind it, its gable standing clear of the wing's roof
  gabledBlock(m, A, { u0: W0, u1: END, ridge: [-6.39, 15.38], front: { o: -4.33, eave: [-4.33, 14.28] }, back: { o: -8.4, eave: [-8.56, 14.02] }, foot: 8.6, cover: cover(SLATE), slates: slates(SLATE, 0.02, 33), crest: of('concrete', 0x56575c), over: [0.06, 0.05], barge: { look: BROWN, high: 0.18 }, fascia: BROWN, spout: BLACK, seed: 33, walls: { back: { look: CREAM, holes: some(m, [white(1.5, 2.6, 12.1, 13.2), white(5.4, 6.5, 12.1, 13.2)]) }, left: { look: CREAM, holes: [] }, right: { look: CREAM, holes: [] } } });
  m.box(A, W0, END, -4.5, -4.16, 14.1, 14.27, LEAD, { back: true }); // the gutter between the two roofs
}
function westWing(m) {
  const U = -5.0, four = (y0, y1) => ({ ...white(-7.0, -5.65, y0, y1, [0.25, 0.5, 0.75], { grid: [1, 2] }), deep: 0.07 });
  gabledBlock(m, A, { u0: U, u1: W0, ridge: [-6.51, 15.0], front: { o: -4.06, eave: [-3.94, 13.24] }, back: { o: -8.5, eave: [-8.64, 13.55] }, foot: 7.4, cover: cover(SLATE), slates: slates(SLATE, 0.02, 35), crest: of('concrete', 0x56575c), over: [0.16, 0], barge: { look: BROWN, high: 0.18 }, fascia: BROWN, spout: BLACK, seed: 35, walls: { front: { look: CREAM, holes: some(m, [white(-4.75, -3.95, 12.22, 13.0, [0.5], { grid: [1, 2] })]) }, back: { look: CREAM, holes: some(m, [white(-3.3, -2.2, 9.9, 11.0)]) }, left: { look: CREAM, holes: some(m, [four(12.5, 13.3), four(11.6, 12.4), four(9.5, 10.75)]) } } });
  if (m.level > 1) { box(m, A, -4.78, -3.92, -4.08, -4.02, 11.92, 12.2, WHITE); m.pipe(A, U + 0.1, -4.0, 11.3, 13.2, BLACK); m.box(A, U - 0.06, U, -6.39, -6.26, 11.6, 13.3, WHITE, { back: true }); m.box(A, U - 0.05, U, -7.0, -5.65, 12.38, 12.52, WHITE, { back: true }); }
}
// The room under one slope of slates in the corner between the two: glass at its outer corner, a sheltered place behind posts, a wall of hung slates over that.
const HUNG_GREY = hexes([0x635e66, 0x5b565d, 0x6a656c, 0x555057, 0x676067]).map((c) => [c, 0.2]);
function gardenRoom(m) {
  const fine = m.level > 1, near = m.level > 2, E = [-4.5, -2.0], G = [W0, -1.2], N = -4.06, roof = (u) => 11.22 + ((u + 4.5) / 4.14) * 2.22, [ax, az] = xz(A, ...E), [bx, bz] = xz(A, ...G), L = Math.hypot(bx - ax, bz - az), S = new Frame(ax, az, (bx - ax) / L, (bz - az) / L), y = (s) => roof(-4.5 + (s / L) * 4.14), HEAD = 11.12, LOW = 10.75, FLOOR = 8.75, PINK = of('render', 0xc9a99b);
  // the roof, its sheets cut to the skew south edge
  const top = [[W0, N - 0.02], [W0, G[1] + 0.16]], foot = [[-4.66, N - 0.02], [-4.66, E[1] + 0.16]], P = ([u, o], h) => [u, o, roof(u) + h], lid = (h, look, up) => m.flat(A, [P(top[0], h), P(foot[0], h), P(foot[1], h), P(top[1], h)], [up * -0.5, 0, up], look);
  lid(near ? 0.03 : 0.09, cover(SLATE), 1); lid(-0.1, DARK, -1);
  if (near) { const { g, s } = outward(A, W0, -1), run = Math.hypot(4.3, roof(W0) - roof(-4.66)), n = () => s * (N - 0.02), e = (v) => s * (G[1] + 0.16 + ((E[1] - G[1]) * v) / run); slated(m, g, { left: s > 0 ? n : e, right: s > 0 ? e : n, top: [0, roof(W0) + 0.05], foot: [4.3, roof(-4.66) + 0.05], ...slates(SLATE, 0.03, 37) }); }
  m.flat(A, [P(foot[0], -0.12), P(foot[1], -0.12), P(foot[1], 0.08), P(foot[0], 0.08)], [-1, 0, 0], BROWN); m.flat(A, [P(foot[1], -0.12), P(top[1], -0.12), P(top[1], 0.08), P(foot[1], 0.08)], [0, 1, 0], gloss(0x5c3a33, 'brown'));
  if (fine) { const a = -1.75, b = -0.9; for (const [h, grow2, look] of [[0.1, 0.07, of('render', 0xd9d6cf)], [0.13, 0, { ...gloss(0x9fb0bb), color: of('render', 0x8ea0ad).color }]]) m.flat(A, [P([b + grow2, -3.6 - grow2], h), P([a - grow2, -3.6 - grow2], h), P([a - grow2, -2.3 + grow2], h), P([b + grow2, -2.3 + grow2], h)], [-0.5, 0, 1], look); }
  // the west face: white, two big dark panes over a low wall
  laidFlank(m, A, E[0], -1, { o0: N, o1: E[1], y0: 7.6, top: roof(E[0]) - 0.06 }, { look: LIME, holes: some(m, [white(-3.85, -3.2, 10.15, 11.03, []), white(-2.95, -2.3, 10.15, 11.03, [])]) }, 41);
  if (fine) m.box(A, E[0] - 0.07, E[0], N, E[1] + 0.04, 10.02, 10.1, WHITE, { under: true });
  // the south side: glass, then the sheltered wall set back, a red-brown door by the house
  const C1 = 1.25; laidWall(m, S, { u0: 0, u1: C1, y0: 7.8, top: [[0, HEAD], [C1, HEAD]] }, { look: LIME, holes: some(m, [white(0.14, 0.58, 10.0, 11.0, []), white(0.68, 1.12, 10.0, 11.0, [])]) }, 1, 43); m.box(S, C1 - 0.02, C1 + 0.1, -0.9, 0, 7.8, HEAD, LIME, { back: true });
  laidWall(m, S, { u0: C1, u1: L, o: -0.9, y0: 7.8, top: [[C1, LOW], [L, LOW]] }, { look: PINK, holes: some(m, [door(L - 1.0, L - 0.16, FLOOR + 0.1, 10.7, gloss(0x6a3a30, 'brown'), 'half')]) }, 1, 45); m.box(S, C1, L, -0.9, 0.0, 7.8, FLOOR + 0.08, of('concrete', 0x8f887c), { back: true }); m.flat(S, [[C1, -0.9, LOW], [L, -0.9, LOW], [L, 0, LOW], [C1, 0, LOW]], [0, 0, -1], LIME); m.box(S, L * 0.52, L * 0.52 + 0.1, -0.1, 0, FLOOR, LOW, WHITE, { back: true });
  const edge = [[0.02, y(0.02) - 0.08], [L, y(L) - 0.08]], low = [[C1, HEAD], [L, HEAD]]; for (const [u0, y0, y1, under, seed] of [[0, HEAD, y(L) - 0.08, edge, 47], [C1, LOW, HEAD, low, 48]]) if (fine) hungSlates(m, S, { u0, u1: L, y0, y1, holes: [], seed, size: [0.22, 0.15], tones: HUNG_GREY, hung: of('slate', 0x5f5a62), under }); else m.wall(S, { u0, u1: L, y0: y0 - 0.05, top: under, look: of('slate', 0x5f5a62) });
  m.box(S, 0, C1, -0.06, 0.06, HEAD - 0.1, HEAD + 0.02, WHITE, { under: true, back: true }); m.box(S, C1, L, -0.08, 0.05, LOW - 0.1, LOW + 0.01, BROWN, { under: true, back: true });
}
// The low stone lean-to against its far end, a doorway in it
function eastLean(m) {
  const a = END, b = 11.25, y = (u) => 13.6 - 0.42 * (u - a), fine = m.level > 1; laidWall(m, A, { u0: a, u1: b, o: -0.3, y0: 9.2, top: [[a, y(a) - 0.1], [b, y(b) - 0.1]] }, { worn: HOUSE_A, holes: some(m, [door(8.2, 9.0, 10.05, 11.95, BROWN, 'boards')]), blocks: fine ? [[8.05, 9.3, 11.97, 12.2]] : [], block: QUOIN }, 1, 51); laidFlank(m, A, b, 1, { o0: -5, o1: -0.3, y0: 9.6, top: y(b) - 0.1 }, { worn: HOUSE_A, holes: [] }, 53); laidWall(m, A.back(0, 0), { u0: -b, u1: -a, o: 5, y0: 9.6, top: [[-b, y(b) - 0.1], [-a, y(a) - 0.1]] }, { worn: HOUSE_A, holes: [] }, -1, 55);
  const { g, s } = outward(A, a, 1), o0 = Math.min(s * -5.1, s * -0.18), o1 = Math.max(s * -5.1, s * -0.18), t = [0, y(a)], f = [b - a + 0.14, y(b + 0.14)]; if (fine) slatePitch(m, g, { u0: o0, u1: o1, top: t, foot: f, kind: SLATE, grown: lichen({ ridge: 0.05, all: 0.1, seed: 5 }), seed: 57, fascia: BROWN, spout: BLACK }); else m.flat(g, [[o0, ...t], [o1, ...t], [o1, ...f], [o0, ...f]], [0, 0.4, 1], cover(SLATE));
  for (const [o, n] of [[-0.18, 1], [-5.1, -1]]) m.flat(A, [[a, o, y(a) - 0.16], [b + 0.14, o, y(b + 0.14) - 0.16], [b + 0.14, o, y(b + 0.14) + 0.02], [a, o, y(a) + 0.02]], [0, n, 0], BROWN); if (fine) { m.box(A, 9.22, 9.36, -0.28, -0.12, 11.9, 12.12, BLACK, { back: true, under: true }); }
}
function palmBefore(m) { forkedPalm(m, A, { at: [-5.1, -0.6], foot: 7.9, fork: 10.3, r: 0.085, heads: [[-5.0, -0.6, 11.75, 1.15], [-4.45, -0.5, 11.45, 0.9]], afar: of('render', 0x5a6446) }); }

// --- the grey-roofed house with gables ------------------------------------------------------------------------------------------------------
function greyHouse(m) {
  const a = 1.0, b = 16.05, mid = 13.35, half = 2.7, fine = m.level > 1;
  gabledBlock(m, B, { u0: a, u1: b, ridge: [-3.12, 14.3], front: { o: 0, eave: [0.2, 11.95] }, back: { o: -5.15, eave: [-5.3, 12.25] }, foot: 7.0, cover: cover(SLATE), slates: slates(SLATE, 0.06, 61), crest: of('concrete', 0x5f5f62), over: [0.08, 0.08], barge: { look: CEMENT, high: 0.1 }, fascia: BLACK, spout: BLACK, seed: 61, walls: { front: { look: CREAM, holes: some(m, [white(3.4, 4.3, 10.9, 11.7), white(7.4, 8.3, 10.9, 11.7), white(11.6, 12.5, 10.9, 11.7)]) }, back: { look: LIME, holes: some(m, [white(1.5, 2.5, 10.9, 12.0), white(2.0, 3.4, 8.2, 9.9)]) }, left: { look: CREAM, holes: [] }, right: { look: CREAM, holes: [] } } });
  // the wing at its west end, its side flush with the gable
  gabledCross(m, B, { way: -1, mid, half, from: -3.3, to: -9.0, top: 13.75, eave: [half + 0.03, 11.95], foot: 7.0, cover: cover(SLATE), slates: slates(SLATE, 0.05, 63), crest: of('concrete', 0x5f5f62), over: 0.1, barge: { look: BROWN, high: 0.12 }, spout: null, seed: 63, walls: { low: { look: LIME, holes: some(m, [white(-8.2, -7.2, 10.9, 11.7)]) }, end: { look: LIME, holes: some(m, [white(mid - 0.8, mid + 0.8, 10.9, 12.0, [0.33, 0.67]), glassDoors(mid - 0.9, mid + 0.9, 7.85, 9.9)]) } } });
  laidFlank(m, B, b, 1, { o0: -9.0, o1: -5.1, y0: 7.0, top: 11.86 }, { look: CREAM, holes: [] }, 65); if (fine) m.box(B, b + 0.02, b + 0.12, -9.1, -5.3, 11.8, 11.9, BLACK, { back: true, under: true });
  // two dormers over the garden
  const g = B.back(0, 0); for (const u of [4.7, 8.5]) slatedDormer(m, g, { mid: -u, half: 0.95, face: 5.0, back: 3.5, foot: 11.9, eave: 13.15, top: 13.95, win: { half: 0.7, y0: 12.1, y1: 13.1 }, clad: LIME, cheeks: of('slate', 0x4b4e54), slates: slates(SLATE, 0.05, 67), board: WHITE, ridge: of('concrete', 0x5f5f62), lip: 0.1, seed: 67 + u });
  // the low room in the corner, under a pale flat roof
  const top = 10.45; laidWall(m, g, { u0: -10.66, u1: -5.4, o: 9.1, y0: 7.0, top: [[-10.66, top], [-5.4, top]] }, { look: LIME, holes: some(m, [white(6.0, 7.4, 8.5, 9.9), glassDoors(8.3, 10.0, 7.8, 9.95)]) }, -1, 69); laidFlank(m, B, 5.4, -1, { o0: -9.1, o1: -5.1, y0: 7.0, top }, { look: LIME, holes: some(m, [white(-8.0, -6.6, 8.5, 9.9)]) }, 71);
  m.box(B, 5.25, 10.66, -9.25, -5.1, top - 0.02, top + 0.16, of('sheet', 0xa9adac), { under: true, back: true });
}
// The porch on its gable: white lights all round under a small hipped roof of dark slates
function westPorch(m) {
  const { g, s } = outward(B, 16.05, 1), c = s * -3.5, half = 1.4, out = 1.75, foot = 7.3, top = [[c - half, 9.7], [c + half, 9.7]], three = (a, b) => white(a, b, 8.5, 9.6, [0.33, 0.67]);
  laidWall(m, g, { u0: c - half, u1: c + half, o: out, y0: foot, top }, { look: LIME, holes: some(m, [three(c - 1.2, c + 0.1), door(c + 0.3, c + 1.15, 7.75, 9.62)]) }, 1, 73); for (const way of [-1, 1]) laidFlank(m, g, c + way * half, way, { o0: 0, o1: out, y0: foot, top: 9.7 }, { look: LIME, holes: some(m, [white(0.35, 1.5, 8.5, 9.6)]) }, 75);
  const e = 0.14, y0 = 9.66, y1 = 10.65, R = [c, 0.95, y1], K = [c, 0, y1], a = c - half - e, b = c + half + e, o = out + e, look = cover(SLATE);
  m.flat(g, [[a, o, y0], [b, o, y0], R], [0, 1, 0.7], look); m.flat(g, [[a, 0, y0], [a, o, y0], R, K], [-0.7, 0, 1], look); m.flat(g, [[b, o, y0], [b, 0, y0], K, R], [0.7, 0, 1], look); m.box(g, a, b, 0, o, y0 - 0.14, y0, WHITE, { under: true });
  if (m.level > 1) for (const [p, q] of [[[a, o, y0], R], [[b, o, y0], R], [R, K]]) m.mesh.bar(g.at(p[0], p[1], p[2] + 0.02), g.at(q[0], q[1], q[2] + 0.02), 0.05, of('concrete', 0x5f5f62), 5);
}
// The terrace between its wing and the garden
function terrace(m) {
  if (m.level < 2) return; for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) { const u = 2.0 + i * 1.0, o = -13.3 + k * 1.05; m.box(B, u + 0.01, u + 0.99, o + 0.01, o + 1.04, 7.3, 7.74, of('concrete', [0xb3aa9b, 0xa99f90, 0xbbb2a4, 0xaea393][(i * 3 + k * 5) % 4]), { back: true }); }
  slattedTable(m, B, 3.6, 5.2, -11.8, -10.9, 7.74);
}

// --- the white terrace ----------------------------------------------------------------------------------------------------------------------
const NEW = 8.9;
function whiteTerrace(m) {
  const fine = m.level > 1, rose = of('concrete', 0xa3827a), out = (holes) => ({ look: LIME, holes: some(m, holes) });
  gabledBlock(m, C, { u0: -4.2, u1: NEW, ridge: [-3.68, 14.15], front: { o: -0.35, eave: [-0.17, 12.05] }, back: { o: -7.0, eave: [-7.15, 11.85] }, foot: 7.5, cover: cover(OLD), slates: slates(OLD, 0.22, 81, 0.5), crest: rose, over: [0.06, 0.02], barge: { look: CEMENT, high: 0.09 }, fascia: WHITE, spout: WHITE, seed: 81, walls: { front: out([white(6.0, 7.6, 10.9, 11.9), white(3.0, 3.9, 10.9, 11.9), white(-3.2, -1.65, 8.95, 10.35), white(4.3, 5.5, 8.95, 10.35), white(6.0, 7.7, 8.95, 10.5, [0.33, 0.67]), door(0.2, 1.05, 8.25, 10.3)]), back: out([white(-2.5, -1.5, 9.1, 10.3), white(2.6, 3.6, 9.1, 10.3), white(6.2, 7.2, 9.1, 10.3)]), left: { look: GREY, holes: some(m, [white(-5.6, -4.45, 8.85, 10.2)]) }, right: { look: LIME, holes: [] } } });
  gabledBlock(m, C, { u0: NEW, u1: 16.6, ridge: [-3.68, 13.6], front: { o: -0.9, eave: [-0.6, 11.9] }, back: { o: -7.0, eave: [-7.15, 11.6] }, foot: 7.5, cover: cover(PALE), slates: slates(PALE, 0.04, 83), crest: of('concrete', 0x8d8f90), over: [0, 0.06], barge: { look: WHITE, high: 0.12 }, fascia: WHITE, spout: WHITE, seed: 83, walls: { front: out([white(9.5, 11.0, 10.85, 11.75, [0.33, 0.67]), glassDoors(9.3, 11.1, 8.4, 10.5)]), back: out([white(10.0, 11.0, 9.1, 10.3), white(13.2, 14.2, 9.1, 10.3)]), right: { look: LIME, holes: some(m, [white(-4.4, -3.0, 9.1, 10.4)]) } } });
  m.box(C, 8.15, 8.95, -0.6, 0.05, 7.5, 11.95, LIME, { back: true }); // the pier where the older part ends
  slatedDormer(m, C, { mid: -2.45, half: 1.05, face: -0.3, back: -2.9, foot: 10.7, eave: 12.45, top: 13.3, win: { half: 0.75, y0: 11.2, y1: 12.35 }, clad: LIME, cheeks: LIME, slates: slates(OLD, 0.25, 85), board: WHITE, ridge: rose, lip: 0.14, seed: 85 });
  stack(m, C, 1.9, 2.5, -4.55, -3.75, 13.4, 14.95, 15.4, CEMENT, 0.06); stack(m, C, 10.7, 11.2, -4.3, -3.7, 12.9, 14.25, 14.65, CEMENT, 0.05);
  // the small lean-to by the door
  const a = 0.0, b = 1.55, t = [-0.35, 11.0], f = [1.25, 10.25]; laidWall(m, C, { u0: a, u1: b, o: 1.1, y0: 7.5, top: [[a, 10.25], [b, 10.25]] }, out([white(0.15, 0.6, 9.0, 10.1, []), door(0.68, 1.42, 8.15, 10.12)]), 1, 87); for (const [u, w] of [[a, -1], [b, 1]]) laidFlank(m, C, u, w, { o0: -0.35, o1: 1.1, y0: 7.5, top: [[-0.35, 10.92], [1.1, 10.25]] }, out([]), 88); if (fine) slatePitch(m, C, { u0: a - 0.1, u1: b + 0.1, top: t, foot: f, kind: OLD, grown: lichen({ ridge: 0.1, all: 0.15, seed: 4 }), seed: 89, fascia: WHITE, spout: WHITE }); else m.flat(C, [[a, ...t], [b, ...t], [b, ...f], [a, ...f]], [0, 0.5, 1], cover(OLD));
}
// The wing that runs out to the lawn from its far end, solar panels on its west slope, the roof carried on over posts
function lawnWing(m) {
  const mid = 14.1, half = 2.4, END = 3.3, TIP = 5.0, fine = m.level > 1;
  gabledCross(m, C, { way: 1, mid, half, from: -3.7, to: TIP, top: 13.35, eave: [half + 0.18, 11.55], foot: 7.5, cover: cover(GREEN), slates: slates(GREEN, 0.05, 91), crest: of('concrete', 0x7d8482), over: 0.05, barge: { look: WHITE, high: 0.16 }, fascia: WHITE, spout: WHITE, seed: 91, walls: { low: null, high: null, end: null } });
  const W = (way, holes) => laidFlank(m, C, mid + way * half, way, { o0: -0.9, o1: END, y0: 7.5, top: 11.6 }, { look: LIME, holes: some(m, holes) }, 93 + way); W(-1, [white(0.0, 1.2, 10.75, 11.5), white(1.3, 3.05, 9.1, 10.55, [0.33, 0.67])]); W(1, [white(0.6, 2.0, 9.2, 10.5)]);
  laidWall(m, C, { u0: mid - half, u1: mid + half, o: END, y0: 7.5, top: [[mid - half, 11.6], [mid, 13.22], [mid + half, 11.6]] }, { look: LIME, holes: some(m, [glassDoors(mid - 1.5, mid + 1.5, 8.4, 10.7), white(mid - 0.6, mid + 0.6, 11.3, 12.3)]) }, 1, 97);
  for (const u of [mid - half + 0.08, mid + half - 0.2]) m.box(C, u, u + 0.14, TIP - 0.24, TIP - 0.1, 8.2, 11.6, WHITE, { back: true }); m.box(C, mid - half, mid + half, TIP - 0.22, TIP - 0.1, 11.45, 11.62, WHITE, { back: true, under: true });
  const g = C.across(mid, 0, -1), y = (d) => 13.35 - (1.8 / 2.58) * d; solarPanels(m, g, { u0: 0.9, u1: 4.5, top: [0.3, y(0.3) + 0.02], foot: [2.0, y(2.0) + 0.02], across: 4, down: 1 });
  if (fine) { const t = 8.47, P = (ring) => m.flat(C, ring.map(([u, o]) => [u, o, t]), [0, 0, 1], of('concrete', 0xbfae93)); P([[8.9, -0.9], [11.7, -0.9], [11.7, 5.3], [8.9, 3.4]]); P([[11.7, 3.3], [16.5, 3.3], [16.5, 6.1], [11.7, 5.3]]); slattedTable(m, C, 9.4, 10.9, 2.6, 3.4, t); }
}

// --- what grows in the lane -----------------------------------------------------------------------------------------------------------------
// The old cabbage palm at the bend, before its gable (P1625's right edge)
function palmAtBend(m) { forkedPalm(m, B, { at: [20.4, -4.6], foot: 8.0, fork: 10.6, r: 0.13, heads: [[21.3, -5.4, 12.3, 1.6], [20.2, -5.3, 12.9, 1.65], [19.7, -4.2, 12.1, 1.4]], afar: of('render', 0x5a6446) }); }

export const BRYHER_LANE = { 232405616: built(creamHouse, westWing, gardenRoom, eastLean, palmBefore, (m) => grow(m, 'bryherlane')), 232451858: built(greyHouse, westPorch, terrace, palmAtBend), 232405622: built(whiteTerrace, lawnWing) };
