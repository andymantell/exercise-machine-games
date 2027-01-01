// The white house with a ramp on the hill at Porthmellon, St Mary's, across the lane from Neap Tide (OpenStreetMap 232961109): P1154 from the lane, P457 from the harbour and P84 from the air for its lower side
// (P1154's camera solved with Neap Tide and the house on the corner, within about 1 pixel, and the roof against the laser survey).
// A long low roof of dark rolled tiles, gold with lichen along its ridge and its near edge; a boarded porch on the end, a concrete ramp up to it with a white rail of three boards, a yard of red tiles, and an old wall of field stones that starts from one great stone.
// Only its near end is in P1154, so judged: the front wall past the shrub, the far gable, the doors on to the flat roof behind (P84 shows a long pale opening there), the openings' bars on the lower side, and the garden wall beyond the picture's edge.
// u runs along the lane front from the porch end, o out to the lane; heights are above mean sea level.
import { plant } from '../garden.js';
import { block, pipe, rolltiles, boulder } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { fitted } from '../hewn.js';
import { built, gloss, of } from '../kit/basics.js';
import { squareStack } from '../kit/chimneys.js';
import { kerbedPavement, tileRows } from '../kit/ground.js';
import { leafMound } from '../kit/planting.js';
import { gabledBlock } from '../kit/walls.js';
import { beddedWall, boardRail } from '../kit/yardwalls.js';
import own from './own.gen.js';

const F = new Frame(805.233, -609.311, 0.57695, 0.81678), L = 13.2, EAVE = [0.4, 12.85], RIDGE = [-4.16, 15.5], BACK = -8.4, LOW = -10.2, DECK = 10.3, FOOT = 5.4;
const WHITE = of('render', 0xf1f2f0), UPVC = gloss(0xf4f5f3), TILE = { far: of('concrete', 0x3f3a37), tones: [0x4a433f, 0x443e3a, 0x4c4541, 0x413b37].map(lin) }, GOLD = { far: of('concrete', 0x6d5430), color: lin(0xb07a22) }, FELT = of('concrete', 0x7d7f7e), SLATY = of('slate', 0x4b4c4e), CEMENT = of('concrete', 0xb9b8b0), OLD = of('concrete', 0x8b887f), DARK = of('render', 0x2b2a28);
const pane = (u0, u1, y0, y1, split = [], vent = [], more) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)), vent }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.1, ajar: false, sill: false, ...more });

// One slope of the roof. Gold lichen covers the rows by the ridge and the tiles along the near edge.
const ROWS = 16, CAP = 4, VERGE = 0.34;
function slope(m, f, { u0, u1, top: [mid, ridge], foot: [o, y], seed }) {
  const all = { u0, u1, mid, ridge, o, y, wide: 0.33, rolls: 2, courses: ROWS, high: 0.03, tones: TILE.tones, seed }, high = (j) => j >= ROWS - CAP, back = o < mid, a = back ? u1 : u0;
  rolltiles(m, f, { ...all, far: TILE.far, from: (j) => (high(j) ? u1 : back ? u0 : a + VERGE), to: () => u1, vary: 0.55 });
  for (const [p, q, much, edge] of [[ROWS - 2, ROWS, 0.66], [ROWS - CAP, ROWS - 2, 0.3], [0, ROWS - CAP, 0.42, true]]) rolltiles(m, f, { ...all, far: GOLD.far, lichen: { color: GOLD.color, much }, from: (j) => (j >= p && j < q ? u0 : u1), to: () => (edge ? (back ? u0 : a + VERGE) : u1) });
}
function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, list = (l) => (some ? l : []), rear = f.back(0, 0), sill = some ? 12.7 : 12.5, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  gabledBlock(m, f, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: EAVE }, back: { o: BACK, eave: [BACK - 0.34, 12.85] }, foot: FOOT, over: [0.1, 0.1], lay: slope, cover: TILE.far, crest: of('concrete', 0x8a642c), spout: UPVC, barge: { look: of('concrete', 0x5b4a33), high: 0.07 }, seed: 5,
    walls: { front: { look: WHITE, foot: 8.6, holes: list([pane(5.2, 7.0, 11.15, 12.35, [6.1]), pane(9.4, 11.2, 11.15, 12.35, [10.3])]) }, left: { look: WHITE, holes: list([pane(-6.1, -5.25, 11.2, 12.3, [], [0.7])]) }, right: { look: WHITE, holes: list([pane(-5.1, -3.5, 11.2, 12.3, [-4.3])]) },
      back: { look: WHITE, foot: DECK, holes: [pane(0.95, 2.55, 11.2, 12.4, [1.75]), pane(4.15, 6.25, 11.2, 12.25, [4.85, 5.55]), pane(8.2, 12.8, DECK + 0.1, 12.5, [9.35, 10.5, 11.65], [], { frame: 0.09 })] } } });
  box(-0.1, L + 0.1, 0, 0.36, sill, 12.8, UPVC, { back: true }); box(-0.1, L + 0.1, BACK - 0.3, BACK, sill, 12.8, UPVC, { back: true }); // shallow white boxes under both gutters
  // the lower storeys stand out behind under a flat roof with a white edge
  m.wall(rear, { u0: -L, u1: 0, o: -LOW, y0: FOOT, top: [[-L, 10.05], [0, 10.05]], look: WHITE, holes: [...[[1.45, 2.4], [2.8, 3.6], [5.8, 6.7], [7.0, 7.9], [10.3, 11.2], [11.6, 12.5]].map(([a, b]) => pane(-b, -a, 8.45, 9.5)), ...list([pane(-2.35, -1.45, 6.35, 7.1), { u0: -5.3, u1: -4.4, y0: 6.0, y1: 8.05, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, sill: false, deep: 0.1, step: false }])] });
  m.wall(f.across(0, 0, -1), { u0: LOW, u1: BACK, y0: FOOT, top: [[LOW, 10.05], [BACK, 10.05]], look: WHITE }); m.wall(f.across(L, 0, 1), { u0: -BACK, u1: -LOW, y0: FOOT, top: [[-BACK, 10.05], [-LOW, 10.05]], look: WHITE });
  m.box(f, -0.1, L + 0.1, LOW - 0.12, BACK, 10.0, DECK + 0.08, UPVC, { back: true, under: true }); m.flat(f, [[0, BACK, DECK + 0.085], [L, BACK, DECK + 0.085], [L, LOW, DECK + 0.085], [0, LOW, DECK + 0.085]], [0, 0, 1], FELT);
  squareStack(m, f, 9.7, RIDGE[0], 0.75, 14.9, 16.15, 0.62, WHITE, 1);
  if (fine) { pipe(m, rear, -0.25, -LOW, 6, 10, UPVC); // the grab rail by the porch door
    m.mesh.bar(f.at(0.16, 0.06, 10.87), f.at(0.16, 0.06, 11.55), 0.017, UPVC, 8); for (const y of [10.9, 11.52]) { m.mesh.bar(f.at(0.16, 0, y), f.at(0.16, 0.06, y), 0.017, UPVC, 6); block(m, f, 0.11, 0.21, 0, 0.012, y - 0.05, y + 0.05, UPVC, { c: 0.004 }); } }
}

// The porch on the end: white frames over white panels, boards up the side of its roof of slates that falls away from the gable.
const P0 = -1.45, O0 = -4.6, O1 = -1.24, LAND = 10.12;
function porch(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, face = f.across(P0, 0, -1), back = f.back(0, 0), top = (u) => 13.0 + u * 0.36, HEAD = 12.37, FASCIA = [[P0 - 0.1, top(P0 - 0.1) - 0.06], [0, top(0) - 0.06]];
  m.wall(f, { u0: P0, u1: 0, o: O1, y0: 8.2, top: [[P0, top(P0) - 0.1], [0, top(0) - 0.1]], look: WHITE, holes: [pane(-1.35, -0.7, 11.13, 12.34, [], [], { frame: 0.06 }), { u0: -0.66, u1: -0.02, y0: LAND + 0.03, y1: 12.28, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, sill: false, deep: 0.06, step: false }] });
  m.wall(face, { u0: O0, u1: O1, y0: 7.2, top: [[O0, HEAD + 0.05], [O1, HEAD + 0.05]], look: WHITE, holes: [pane(-4.45, -3.82, 11.13, 12.3), pane(-3.66, -3.02, 11.13, 12.3), pane(-2.78, -1.4, 11.13, 12.3, [-2.32, -1.86], [0.72, 0.72, 0.72])] });
  m.wall(back, { u0: 0, u1: -P0, o: -O0, y0: 7.2, top: [[0, top(0) - 0.1], [-P0, top(P0) - 0.1]], look: WHITE });
  const roof = (d, way) => m.flat(f, [[P0 - 0.14, O0 - 0.1, top(P0 - 0.14) - d], [0, O0 - 0.1, top(0) - d], [0, O1 + 0.1, top(0) - d], [P0 - 0.14, O1 + 0.1, top(P0 - 0.14) - d]], [-0.36 * way, 0, way], SLATY); roof(0, 1); roof(0.05, -1);
  for (const [o, s] of [[O1 + 0.09, 1], [O0 - 0.09, -1]]) m.flat(f, [[P0 - 0.1, o, HEAD - 0.01], [0, o, HEAD - 0.01], [0, o, FASCIA[1][1]], [P0 - 0.1, o, FASCIA[0][1]]], [0, s, 0], UPVC); m.box(face, O0 - 0.1, O1 + 0.1, 0, 0.13, HEAD - 0.06, top(P0 - 0.14) - 0.02, UPVC, { back: true, under: true });
  if (fine) { for (const y of [0.1, 0.24, 0.38]) { const a = Math.max(P0 - 0.1, (HEAD + y + 0.06 - 13.0) / 0.36); m.flat(f, [[a, O1 + 0.094, HEAD + y], [0, O1 + 0.094, HEAD + y], [0, O1 + 0.094, HEAD + y + 0.008], [a, O1 + 0.094, HEAD + y + 0.008]], [0, 1, 0], of('render', 0xb9bab8)); } // the joints of the boards
    m.box(f, P0 - 0.03, -0.7, O1, O1 + 0.07, 11.05, 11.13, UPVC, { under: true }); m.box(face, O0, O1 + 0.05, 0, 0.06, 11.05, 11.13, UPVC, { under: true }); m.box(f, P0 - 0.005, P0 + 0.14, O1, O1 + 0.02, LAND, HEAD, UPVC, { under: true });
    block(m, f, -0.63, -0.6, O1 - 0.03, O1 + 0.012, 11.18, 11.42, DARK, { c: 0.006 }); m.mesh.bar(f.at(-0.615, O1 + 0.045, 11.32), f.at(-0.5, O1 + 0.045, 11.32), 0.01, DARK, 6); // the door's black handle
    block(m, f, -0.62, -0.02, -1.0, -0.55, LAND, LAND + 0.018, of('concrete', 0x8a7357), { c: 0.008 }); } // the mat
  if (some) boulder(m, f, -0.98, O1 + 0.18, LAND + 0.05, [0.3, 0.16, 0.15], 0.1, 7, { tones: [lin(0x8f8d80)], square: 0.5 });
}

// The ramp: pale concrete from the lane to a landing before the porch, its near side standing clear of the yard, with a white rail along the other.
const yard = (u, o) => 9.74 + (Math.max(0, o) / 5.7) * (0.3 + (u - 0.8) * 0.12);
const TOPL = [P0, 0.4, LAND], TOPR = [0, 0, LAND], LEFT = [-0.71, 5.06, 9.76], RIGHT = [0.84, 5.59, 10.06], BEND = [0.66, 3.45, 9.97];
function ramp(m) {
  const f = F, near = m.level > 2, tri = (a, b, c, look) => m.flat(f, [a, b, c], [0, 0, 1], look), mid = [-1.04, 2.98, 9.93];
  m.flat(f, [[P0, O1, LAND], [0, O1, LAND], TOPR, TOPL], [0, 0, 1], CEMENT); tri(TOPL, TOPR, mid, CEMENT); tri(TOPR, BEND, mid, CEMENT); tri(mid, BEND, LEFT, CEMENT); tri(BEND, RIGHT, LEFT, CEMENT);
  const side = (a, b, way, look) => m.flat(f, [[a[0], a[1], a[2] - 1.6], [b[0], b[1], b[2] - 1.6], b, a], way, look); side([P0, O1, LAND], TOPL, [-1, 0, 0], WHITE); side(TOPL, mid, [-1, 0, 0], WHITE); side(mid, LEFT, [-1, 0, 0], WHITE); side(TOPR, BEND, [1, 0, 0], OLD); side(BEND, RIGHT, [1, 0, 0], OLD); side(LEFT, RIGHT, [0, 1, 0], OLD);
  if (near) { m.flat(f, [[P0, 0.39, LAND + 0.003], [0, -0.01, LAND + 0.003], [0, 0.015, LAND + 0.003], [P0, 0.415, LAND + 0.003]], [0, 0, 1], OLD); // the joint, and the marks of the broom across the slope
    for (let i = 1; i < 46; i++) { const t = i / 46, o = 0.3 + 4.7 * t, l = P0 + 0.158 * (o - 0.4) + 0.05, r = Math.min(0.2 * o - 0.03, 0.66 + 0.08 * (o - 3.45)), y = (k) => { const a = o < 2.98 ? LAND - ((o - 0.4) * 0.19) / 2.58 : 9.93 - ((o - 2.98) * 0.17) / 2.08, b = o < 3.45 ? LAND - (o * 0.15) / 3.45 : 9.97 + ((o - 3.45) * 0.09) / 2.14; return a + (b - a) * k + 0.006; }; if (i % 3) m.flat(f, [[l, o + 0.05, y(0)], [r, o - 0.05, y(1)], [r, o - 0.042, y(1)], [l, o + 0.058, y(0)]], [0, 0, 1], of('concrete', i % 2 ? 0xa9a8a0 : 0xc4c3bb)); } }
  boardRail(m, f, [[-0.68, 4.98, 9.72, 10.6], [P0 + 0.03, 0.42, LAND - 0.05, 11.05], [P0 + 0.05, O1 + 0.06, LAND, 11.04]], { boards: [0, 0.27, 0.56], deep: 0.145, r: 0.05, bolted: false, paint: 0xf0f1ef, post: UPVC });
  { const s = (o) => 0.207 * o + 0.03; m.flat(f, [[s(0.05), 0.03, 9.9], [s(0.05) + 0.3, 0.03, 9.9], [s(1.9) + 0.26, 1.88, 9.98], [s(1.9), 1.94, 9.98]], [0, 0, 1], OLD); m.flat(f, [[s(0.05) + 0.3, 0.03, 9.6], [s(1.9) + 0.26, 1.88, 9.6], [s(1.9) + 0.26, 1.88, 9.98], [s(0.05) + 0.3, 0.03, 9.9]], [1, 0, 0], OLD); m.flat(f, [[s(1.9), 1.94, 9.6], [s(1.9) + 0.26, 1.88, 9.6], [s(1.9) + 0.26, 1.88, 9.98], [s(1.9), 1.94, 9.98]], [0, 1, 0], OLD); } // the step beside it
  // the drive's low white wall at the ramp's foot
  for (const [o, s] of [[0.06, 1], [-0.06, -1]]) { const a = f.at(-2.5, 4.72, 0), b = f.at(-1.0, 4.4, 0), g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]), l = 1.53; m.flat(g, [[0, o, 9.1], [l, o, 9.1], [l, o, 9.98], [0, o, 9.86]], [0, s, 0], WHITE); if (s > 0) { m.flat(g, [[0, -0.06, 9.86], [l, -0.06, 9.98], [l, 0.06, 9.98], [0, 0.06, 9.86]], [0, 0, 1], WHITE); m.flat(g, [[0, -0.06, 9.1], [0, 0.06, 9.1], [0, 0.06, 9.86], [0, -0.06, 9.86]], [-1, 0, 0], WHITE); } }
}

// The yard of red tiles, the stone wall, the pavement and the kerb.
const STONES = { tones: [0xa39f92, 0xb3ae9f, 0x918e83, 0xa99f8d, 0xbdb8a8, 0x98917f, 0xac9a86].map(lin), mortar: of('concrete', 0x5f5a4c), lay: fitted, size: [0.36, 0.24], big: 0.2, small: 0.34, joint: 0.028, pale: 0.42, moss: 0.22, cell: 0.08 };
const GLOSSY = [0x6f8230, 0x55702a, 0x8d9238, 0x48622a, 0x9a9a42, 0x3d5526, 0x6a6a2c, 0x5f7a2e].map((h) => of('render', h));
const KERB = [[-7.2, 4.6, 8.95], [-5.2, 5.45, 9.2], [-3.2, 5.95, 9.47], [-0.84, 6.26, 9.84], [0.96, 6.7, 10.15], [1.94, 7.0, 10.3], [2.96, 7.13, 10.44], [4.32, 7.42, 10.66], [6.6, 7.75, 10.98], [9.4, 7.95, 11.45], [12.6, 8.1, 11.9]], INNER = [[-7.4, 3.9, 8.95], [-5.4, 4.45, 9.2], [-3.2, 4.85, 9.47], [-0.71, 5.06, 9.79], [0.84, 5.59, 10.09], [2.45, 5.86, 10.27], [3.04, 6.1, 10.36], [4.3, 6.4, 10.56], [6.6, 6.7, 10.92], [9.4, 6.9, 11.36], [12.6, 7.05, 11.82]];
function yards(m) {
  const f = F, some = m.level > 0.5, near = m.level > 2, from = [0.84, 5.6];
  tileRows(m, f, [[0.7, 3.5], [0.84, 5.59], [2.45, 5.86], [2.44, 3.5]], yard, { from, seed: 3 }); tileRows(m, f, [[0.1, 0.01], [0.7, 3.5], [2.44, 3.5], [3.2, 0.01]], yard, { from, seed: 5 });
  for (const [[a, p], [b, q]] of [[[2.38, 5.6], [2.42, 3.6]], [[2.42, 3.6], [3.2, 0.02]]]) { const A = f.at(a, p, 0), B = f.at(b, q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), l = Math.hypot(b - a, q - p); m.box(g, 0, l, -0.05, 0.05, 9.5, 10.17, DARK, { back: true }); m.box(g, 0, l, -0.06, 0.06, 10.17, 10.23, UPVC, { back: true, under: true }); } // the bed's white edge
  kerbedPavement(m, f, INNER, KERB, { look: of('concrete', 0x87857d), stone: of('concrete', 0x8d8b82), wide: 0.15, drop: 0.1 });
  if (near) for (let i = 0; i < 15; i++) { const t = i / 14, a = [0.0 + 2.1 * t, 5.42 + 0.42 * t], b = [-0.1 + 2.1 * t, 6.32 + 0.52 * t], y = (u) => 9.86 + 0.172 * (u + 0.5); m.flat(f, [[...a, y(a[0]) + 0.02], [a[0] + 0.014, a[1], y(a[0]) + 0.02], [b[0] + 0.014, b[1], y(b[0]) + 0.02], [...b, y(b[0]) + 0.02]], [0, 0, 1], of('concrete', 0x5c5a54)); } // lines drawn in the wet cement where it is steepest
  if (!some) { const a = f.at(2.5, 5.85, 0), b = f.at(12.5, 6.8, 0), g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]); m.flat(g, [[0, 0, 9.8], [10, 0, 9.7], [10, 0, 12.3], [0, 0, 10.9]], [0, 1, 0], of('rubble', 0x8c887b)); m.flat(g, [[0, -0.4, 9.8], [10, -0.4, 9.7], [10, -0.4, 12.3], [0, -0.4, 10.9]], [0, -1, 0], of('rubble', 0x8c887b)); return; }
  // the great stone at the wall's end stands on another; field stones gone pale with lichen run on from it
  const S = { tones: [lin(0x74736b)], lichen: { color: lin(0xa9ab9c), much: 0.35 }, sides: [26, 15], rough: 0.05 }; boulder(m, f, 2.72, 5.78, 10.24, [0.62, 0.5, 0.78], 0.26, 11, { ...S, square: 0.8 }); boulder(m, f, 2.69, 5.76, 10.78, [0.52, 0.44, 0.62], 0.3, 4, { ...S, square: 0.55 });
  beddedWall(m, f, [[2.9, 5.84, 10.86], [4.14, 6.18, 11.03], [6.6, 6.5, 11.4], [9.4, 6.7, 11.85], [12.4, 6.85, 12.3]], { foot: 9.7, wide: 0.46, face: { worn: { far: of('rubble', 0x8c887b), ...STONES }, hewn: STONES, look: of('rubble', 0x8c887b) }, caps: [0x8f8d80, 0x9d9b8d, 0x7f7c70, 0xa6a496, 0x877b6d], bed: of('concrete', 0x6a6454), ends: [false, true], seed: 9 });
}
function garden(m) {
  const f = F, small = m.level < 1;
  for (const [u, o, r, h, n] of [[3.75, 1.6, 0.92, 1.8, 1], [3.12, 2.3, 0.6, 0.95, 2], [4.1, 2.6, 0.75, 1.15, 3]]) { const [x, , z] = f.at(u, o, 0); if (small) { m.mesh.lathe({ x, z, sides: 6, rings: [[r, 9.6], [r, 9.72 + h * 0.6], [0.05, 9.72 + h]], ...of('render', 0x66742f) }); continue; } leafMound(m, [x, z, 9.72], r, h, { looks: GLOSSY, many: 4200, size: 0.075, core: 0.92, seed: n, afar: [0x6f7a35, 0x5d6c2d, 0x7c8438].map((h) => of('render', h)), inside: of('render', 0x39451f) }); } // the glossy shrub, half its leaves gone yellow
  plant(m.mesh, m.level > 1 ? own.gardens.hillwhitehouse : own.gardens.hillwhitehouse.filter((r) => r[4] > 0.9), m.level > 2 ? 3 : small ? m.level : 1, true);
}

export const HILL_WHITE_HOUSE = { 232961109: built(house, porch, ramp, yards, garden) };
