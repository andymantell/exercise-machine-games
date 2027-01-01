// The Moorings, by the quay at Old Grimsby, Tresco: a tall granite house under white boards, a garden room of glass and grey timber at its left end, and a long low roof behind with lights in it.
// Read from P1263, P1339, P1346, P1267 and P708, solved together with the laser survey (photo-tools/house).
// u runs along the front from its left end as seen from the sea, o out from it. Metres over mean sea.
// Judged: the downstairs of the front, behind its garden in every photograph; the small porch there, known only from the map and the survey; the far gable's openings. P1339 is older than the garden room, so the later photographs are followed.
import { Frame } from '../parts.js';
import { glazing, timber } from '../kit.js';
import { POINTING, granite, lichen } from '../recipes.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { BLACK, hexes, of, on, post, side } from './seagarden.js';
import { WHITE, gloss, leaf, pane, sash } from './oldgrimsby.js';
import own from './own.gen.js';
import { bigFlags as flags } from '../kit/ground.js';
import { gabledBlock as gabled, gabledCross as wing } from '../kit/walls.js';
import { laidStack as stack } from '../kit/chimneys.js';
import { wallDish as dish } from '../kit/fittings.js';

const AT = [-643.502, -5599.966, 0.6277, -0.7784], L = 11.39, D = -5.02, O = -2.47, FOOT = 4.0, NE = 7.51, SW = -5.84;
const STONE = { tones: hexes([0x9c8f7b, 0x8d816e, 0xaba08c, 0x7f7565, 0xa59478, 0xb5aa97, 0x877c6d]), look: of('rubble', 0x998c78), mortar: POINTING.tan, high: [0.16, 0.36], long: [0.22, 0.8], split: 0.5 }, LINTEL = of('concrete', 0x978b77), CUT = { ...STONE, tones: hexes([0x9d8f72, 0x8c7f66, 0xaa9a72, 0x7f7462, 0xa58d55]), high: [0.26, 0.36], long: [0.35, 0.7], split: 0.15 };
const COVER = of('slate', 0x4b4f56), SLATE = { slate: [0x42464f, 0x494d55, 0x3c4149, 0x4f5257], growth: [0x8a743a, 0x94783a, 0x7d6a35, 0x6f6340], wide: 0.3, gauge: 0.21, vary: 0.14 }, NEW = of('slate', 0x50565e), CREST = of('concrete', 0x9b7a33), GREYCREST = of('slate', 0x5d646c), CAP = of('concrete', 0xab9148), RED = of('concrete', 0x8f4a36), GREY = gloss(0x7c7a76, 'grey'), TIMBER = 0x8b867d;

// The low stone walls behind, and glass.
const gabledWall = (m, g, wall, seed = 0) => { if (m.level > 1) granite(m, g, wall, 'coursed', { ...STONE, seed: 77 + seed }); else m.wall(g, { ...wall, look: STONE.look }); for (const h of m.level > 1 ? wall.holes : []) m.box(g, h.u0 - 0.06, h.u1 + 0.06, wall.o - 0.1, wall.o + 0.06, h.y0 - 0.055, h.y0, h.ledge, { under: true }); };
const glass = (m, g, p) => glazing(m, g, 0, p);

function house(m) {
  const f = new Frame(...AT), fine = m.level > 1, gold = lichen({ ridge: 0.85, all: 0.07, left: 0.6, right: 0.4, long: L, seed: 4 }), sill = { ledge: LINTEL };
  gabled(m, f, { u0: 0, u1: L, ridge: [O, 11.88], front: { o: 0, eave: [0.28, 9.93] }, back: { o: D, eave: [-5.3, 9.88] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: gold }, crest: CREST, over: [0.23, 0.23], barge: { look: WHITE, high: 0.27 }, fascia: WHITE, spout: WHITE, seed: 51, walls: {
    front: { stone: STONE, block: LINTEL, holes: [...[[1.75, 2.45], [5.25, 5.95], [8.55, 9.22]].map(([a, b]) => sash(a, b, 8.65, 9.72, WHITE, sill)), sash(1.6, 2.5, 5.9, 7.2, WHITE, sill), sash(8.4, 9.3, 5.6, 6.9, WHITE, sill)], blocks: [[1.3, 2.8, 7.2, 7.5], [8.1, 9.6, 6.9, 7.2]] },
    back: { stone: STONE, block: LINTEL, holes: [sash(L - 4.62, L - 4.2, 8.68, 9.45, WHITE, sill)], blocks: [[L - 5.15, L - 3.95, 9.47, 9.72]] }, left: { stone: STONE }, right: { stone: STONE, block: LINTEL } } });
  for (const [a, b, s] of [[0.0, 0.92, 61], [L - 0.92, L, 67]]) stack(m, f, { u0: a, u1: b, o0: O - 0.52, o1: O + 0.52, y0: 11.1, y1: 12.5 }, { stone: CUT }, { look: CAP, high: 0.3, hip: 0.16, over: 0.11 }, [[(a + b) / 2, O, 'red']], RED, s);
  // the porch before it, from the map and the survey alone
  wing(m, f, { way: 1, mid: 5.03, half: 1.38, from: -0.1, to: 1.15, top: 7.7, eave: [1.5, 6.85], foot: FOOT, cover: COVER, crest: GREYCREST, barge: { look: WHITE, high: 0.18 }, seed: 71, walls: { low: { stone: STONE }, high: { stone: STONE }, end: { stone: STONE, holes: [{ ...leaf(4.55, 5.5, 4.85, 6.85), leaf: 'glazed' }] } } });
  // behind: one long slope from the eaves of the low wall up to the house, and on past its end to Porth
  const W = f.back(0, 0), low = (o) => 6.82 + ((o + 7.59) * 1.41) / 2.57, top = low(-3.05), T = m.level > 2 ? 0.05 : 0.09, WALL = -7.45, way = [0, -1.41 / 2.57, 1];
  for (const [a, b, o] of [[0, NE + 0.12, D], [SW, 0, -3.05]]) { m.flat(f, [[a, o, low(o)], [b, o, low(o)], [b, -7.6, low(-7.6)], [a, -7.6, low(-7.6)]], way, NEW); m.flat(f, [[a, o, low(o) - T], [b, o, low(o) - T], [b, -7.6, low(-7.6) - T], [a, -7.6, low(-7.6) - T]], [0, 0, -1], BLACK); }
  m.flat(f, [[SW, -3.05, top], [0, -3.05, top], [0, -0.9, top - 1.18], [SW, -0.9, top - 1.18]], [0, 0.549, 1], NEW); m.wall(f, { u0: SW, u1: 0, o: -1.0, y0: FOOT, top: [[SW, top - 1.2], [0, top - 1.2]], look: STONE.look });
  m.box(f, SW, NE + 0.12, -7.7, -7.59, 6.72, 6.84, BLACK, { back: true, under: true }); m.flat(f, [[SW, -7.6, 6.72], [NE + 0.12, -7.6, 6.72], [NE + 0.12, -7.6, 6.83], [SW, -7.6, 6.83]], [0, -1, 0], BLACK);
  const eaves = { u0: -NE, u1: -SW, o: -WALL, y0: FOOT, top: [[-NE, 6.85], [-SW, 6.85]], holes: [[-3.42, -2.62], [0.98, 1.5]].map(([a, b]) => sash(a, b, 5.95, 6.76, WHITE, { ledge: LINTEL })) };
  gabledWall(m, W, eaves);
  { const { g, s } = side(f, NE, 1), P = (o) => s * o, ends = [[WALL, low(WALL)], [D, low(D)]].map(([o, y]) => [P(o), y - 0.06]).sort((p, q) => p[0] - q[0]), u0 = ends[0][0], u1 = ends[1][0], Y = 6.82, cut = s > 0 ? [P(-7.4), P(D)] : [P(D), P(-7.4)];
    gabledWall(m, g, { u0, u1, o: 0, y0: FOOT, top: [[u0, Y], [u1, Y]], holes: [] }, 3); const line = [[cut[0], low(cut[0] * s) - 0.1], [cut[1], low(cut[1] * s) - 0.1]], n = (k) => cut[0] + (cut[1] - cut[0]) * k;
    glass(m, g, { u0: cut[0], u1: cut[1], y0: Y, top: line, at: [n(0.28), n(0.62)], look: WHITE }); m.flat(g, [[u0, 0.14, ends[0][1] + 0.1], [u1, 0.14, ends[1][1] + 0.1], [u1, 0.14, ends[1][1] - 0.08], [u0, 0.14, ends[0][1] - 0.08]], [0, 1, 0], of('boards', 0x5b554f)); if (fine) m.pipe(g, P(D) - s * 0.12, 0.05, 6.9, 9.8, WHITE); }
  if (fine) { m.box(W, -NE, 0, 5.0, 5.05, 8.2, 8.42, of('render', 0xaea99f), { under: true }); const s = { mid: D, ridge: low(D), o: -7.6, y: low(-7.6) }; for (const u of [3.47, 0.77, -2.5, -3.85]) m.skylight(f, { u0: u, u1: u + 0.58, ...s, from: 0.14, to: 0.5 }); }
}
// The garden room: a low white wall on its left, then glass between grey posts, and its whole gable glass under a tie of timber.
function room(m) {
  const f = new Frame(...AT), fine = m.level > 1, mid = -2.2, half = 2.0, out = 5.05, top = 9.28, eave = 7.96, head = 7.78, floor = 5.45, gy = (u) => top - ((top - eave) * Math.abs(u - mid)) / 2.14 - 0.12, [nx, , nz] = f.at(0, out, 0), N = new Frame(nx, nz, ...f.t), a = mid - half, b = mid + half;
  wing(m, f, { way: 1, mid, half, from: -2.1, to: out, top, eave: [2.14, eave], foot: FOOT, cover: NEW, crest: GREYCREST, over: 0.27, barge: { look: of('boards', 0xb9b4aa), high: 0.2 }, seed: 81, walls: { low: { look: of('render', 0xd2cfc6), holes: [[1.2, 1.9], [3.05, 3.85], [3.95, 4.9]].map(([p, q], i) => pane(p, q, i ? floor + 0.1 : 6.3, head - 0.15, GREY, { frame: 0.06 })) }, high: { look: of('render', 0xd2cfc6), holes: [[0.6, 1.9], [2.0, 3.3], [3.4, 4.9]].map(([p, q]) => pane(p, q, floor + 0.1, head - 0.15, GREY, { frame: 0.06, style: { split: [0.5] } })) } } });
  const look = GREY; glass(m, N, { u0: a, u1: b, y0: floor, top: [[a, head], [b, head]], at: [a + 1.0, a + 2.0, a + 3.0], look }); m.wall(N, { u0: a, u1: b, y0: FOOT, top: [[a, floor], [b, floor]], look: STONE.look }); glass(m, N, { u0: a, u1: mid, y0: head + 0.16, top: [[a, gy(a) + 0.02], [mid, gy(mid)]], look }); glass(m, N, { u0: mid, u1: b, y0: head + 0.16, top: [[mid, gy(mid)], [b, gy(b) + 0.02]], look });
  post(m, N, a - 0.02, b + 0.02, -0.06, 0.1, head - 0.02, head + 0.18, TIMBER, 'u'); for (const u of [a, mid - 0.07, b - 0.14]) post(m, N, u, u + 0.14, -0.05, 0.1, FOOT + 1, u === mid - 0.07 ? gy(mid) : head, TIMBER);
  if (!fine) return; for (const k of [-1, 1]) { const q = mid + k * 1.05; m.mesh.bar(N.at(mid + k * 0.1, 0.06, head + 0.2), N.at(q, 0.06, gy(q) - 0.05), 0.05, timber(N, TIMBER, 'y', k), 4); } // struts up to the rafters
  const w = f.across(mid, 0, -1); for (const u of [-0.1, 1.7]) m.skylight(w, { u0: u, u1: u + 0.62, mid: 0, ridge: top, o: 2.14, y: eave, from: 0.3, to: 0.72 });
  dish(m, side(f, 0, -1).g, side(f, 0, -1).s * -1.7, 0, 9.5, of('render', 0x8b8781), 0.3, 0.2); { const { g, s } = side(f, 0, -1); m.box(g, s * O - 0.35, s * O - 0.05, 0, 0.16, 11.2, 11.42, WHITE, { back: true, under: true }); }
}

// Before and round it: clipped shrubs, palms, agapanthus and marram towards the beach, a dry wall round the garden, and the sea wall by the quay.
const LOOKS = [0x9a9184, 0x8a8175, 0xaaa294, 0x7c7468, 0xb4ab9b].map((h) => of('concrete', h));
function garden(m) {
  const f = new Frame(...AT), rows = own.gardens.moorings; plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[4] > 1.6 && r[0] !== 'cordyline'), m.level);
  const hedge = (line, how) => clippedHedge(m.mesh, on(f, line.map(([u, o]) => [u, o]), 0).map(([x, z], i) => [x, z, line[i][2]]), { leaf: 0.9, coat: 1.8, tint: [0x5f7140, 0x73854c, 0x4d5e35, 0x869558], under: 0x29351f, ...how }, m.level);
  if (m.level > 0) hedge([[13.9, -6.8, 4.2], [13.9, 1.5, 4.9], [10.5, 5.2, 4.7]], { high: 1.5, wide: 1.4 });
  if (m.level < 2) return; flags(m, f, -4.6, 1.5, 5.1, 7.0, 5.42, [0x9c9183, 0x8f8577, 0xa79c8e].map((h) => of('concrete', h)), { seed: 12 });
  boulderWall(m, f, [[-5.2, 8.2, 4.0, 5.4], [0, 8.1, 3.9, 5.3], [5, 7.9, 3.6, 5.1], [9, 7.5, 3.9, 5.1]], { looks: LOOKS, side: 1, wide: 0.5, size: 0.4, seed: 12 });
}
export const THE_MOORINGS = (m) => { house(m); room(m); garden(m); };
