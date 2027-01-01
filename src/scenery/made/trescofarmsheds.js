// The farm's big sheds behind New Grimsby, Tresco: the double shed of old green-grey sheets with clear strips (OpenStreetMap 232632555), the long grey shed with one slope across the yard from it (232630667), the white shed with three dark rooflights (232630668), the longest with two rows of clear sheets down each slope (232630669), the low blue-grey one among the trees by the lane (232632186), the plain one behind the double shed (1301801526) and one by the pond that is on no map; and what stands in the yard between them.
// Read from P1260, P86 and P99 (from the air, the yard gables and all roofs), P1256 (the same at dusk), P171 (from the lane) and P1281 (the one by the pond); roofs, ridges and eaves are the laser survey's, and the photos' cameras were solved on them.
// Each shed has a frame of its own: u along its ridge from the end that looks to the yard or the lane, o across it. Metres over mean sea; the survey reads roofs a little high, LOW puts that back.
// Judged, as no photograph shows them: the far gables, the walls towards the pond, the doors on the longest shed below the roofs before it, all of the plain shed behind, and what stands inside the open bays.
import { Frame } from '../parts.js';
import { corrugated } from '../kit.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { bulkBag, cabTractor, pallets, sheetedHeap, smallContainer, steelTank, tarpaulin } from '../kit/quayside.js';
import { minibus } from '../kit/vehicles.js';
import { openBay, pentBlock, piercedGable, railDoor, sheetShed } from '../kit/walls.js';

const turn = (x, z, deg) => () => new Frame(x, z, Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)), LOW = -0.15;
const silver = (tones, far) => ({ look: of('boards', far), boards: { tones, look: of('boards', far), wide: 0.18, vary: 0.3, from: 2 } });
const GREYED = silver([0x8a8480, 0x7c7672, 0x989089, 0x706a67, 0x8f8781], 0x85807b), SHADED = silver([0x6a6664, 0x5f5b59, 0x747070, 0x585452], 0x666261), BLACKENED = silver([0x4a4948, 0x424140, 0x545251, 0x3b3a3a], 0x494847);
const BARGE = of('boards', 0x35332f), EDGE = of('sheet', 0x8c8d87), DARK = of('render', 0x232426), CREAM = gloss(0xd9d3bd, 'white', 90), CONCRETE = of('concrete', 0x8a867e);
const flip = (s, a, b) => ({ u0: Math.min(s * a, s * b), u1: Math.max(s * a, s * b) });
const bare = (o0, o1, y0, y1) => ({ u0: o0, u1: o1, y0, y1, style: null, sill: false, deep: 0.1 }); // an opening in a gable, given in o
const strips = (side, list, rows, half = 0.52) => rows.flatMap(([from, to]) => list.map((u) => ({ side, u0: u - half, u1: u + half, from, to })));
// A clear way into a shed's gable at u: what stands dark behind it.
const inside = (m, f, u, way, list, deep) => { const { g, s } = outward(f, u, way); for (const [o0, o1, y0, y1] of list) openBay(m, g, { ...flip(s, o0, o1), y0, y1, deep, look: DARK, floor: CONCRETE }); return { g, s }; };

// Dark boards up a gable under the roof's edge, with a paler lip over them. ridge, ends: [o, y] of the roof.
const barges = (m, g, s, [c, top], ends, look = BARGE, out = 0.34) => { const deep = m.level < 2 ? 0.5 : 0.4; for (const [o, y] of ends) for (const [d, e, k, paint] of [[0, deep, 0, look], [-0.03, 0.05, 0.012, EDGE]]) { if (k && m.level < 1) continue; const P = [[s * c, out + k, top + LOW - d], [s * o, out + k, y + LOW - d], [s * o, out + k, y + LOW - e], [s * c, out + k, top + LOW - e]]; m.flat(g, P, [0, 1, 0], { ...paint, whole: true }); } };

// ---- the double shed
const TWIN = turn(-962.9, -4982.5, -63.56), OLD = of('sheet', 0x565a51), OLDER = of('sheet', 0x4e524a), FLOOR = 6.35;
function twin(m) {
  const f = TWIN(), old = { pitch: 0.18, deep: 0.04, vary: 0.2, hollow: 0.25 }, V = 6.77, VY = 10.38 + LOW, common = { foot: 5.9, sheet: { front: OLDER, back: OLD }, lengths: [0.36, 0.69], waves: old, light: CREAM, ridgeLook: EDGE, verge: BARGE, over: 0.28 };
  const first = [[2.0, 3.7, 7.6, 10.15], [2.5, 3.3, 11.1, 11.75]], second = [[9.0, 12.3, FLOOR, 10.15], [10.3, 11.1, 11.1, 11.75]];
  sheetShed(m, f, { ...common, u0: -0.5, u1: 20.4, ridge: [2.86, 13.14 + LOW], back: { o: -1.6, eave: [-1.95, 9.8 + LOW] }, front: { o: V, eave: [V, VY] }, lights: strips(-1, [7.6, 9.5], [[1.16, 2.5]]), walls: { back: SHADED, left: { ...GREYED, holes: first.map((h) => bare(...h)) }, right: SHADED }, seed: 3 });
  sheetShed(m, f, { ...common, u0: -0.5, u1: 20.2, ridge: [10.67, 13.16 + LOW], back: { o: V, eave: [V, VY] }, front: { o: 15.15, eave: [15.5, 9.72 + LOW] }, lights: strips(-1, [2.1, 4.0, 7.2, 9.2, 12.1, 14.3, 17.2, 19.2], [[1.97, 3.3]]), walls: { front: SHADED, left: { ...GREYED, holes: second.map((h) => bare(...h)) }, right: SHADED }, seed: 11 });
  m.box(f, -0.7, 20.4, V - 0.16, V + 0.16, VY - 0.2, VY + 0.03, EDGE, { back: true }); // the gutter in the valley
  const { g, s } = inside(m, f, -0.5, -1, [...first, ...second], 3.2);
  railDoor(m, g, { ...flip(s, 12.45, 14.9), y0: FLOOR + 0.05, y1: 10.2, leaves: 1, way: s > 0 ? -1 : 1, look: of('boards', 0x716c69), trim: of('boards', 0x8b8580) });
  for (const [r, a, b] of [[[2.86, 13.14], [-1.95, 9.8], [V, 10.38]], [[10.67, 13.16], [V, 10.38], [15.5, 9.72]]]) barges(m, g, s, r, [a, b]);
  if (m.level < 1) return; for (const [a, b] of [[2.0, 3.7], [9.0, 12.3]]) { const q = flip(s, a, b); m.box(g, q.u0 - 0.15, q.u1 + 0.15, 0, 0.06, 10.15, 10.33, BARGE, { under: true }); } { const q = flip(s, 2.0, 3.7); m.box(g, q.u0 - 0.1, q.u1 + 0.1, 0, 0.08, 7.42, 7.6, EDGE, { under: true }); }
  if (m.level > 1) { m.box(g, ...Object.values(flip(s, 10.1, 11.9)), -3.1, -1.4, FLOOR, 8.2, of('render', 0x6f5d44), { back: true }); m.box(g, ...Object.values(flip(s, 9.2, 10)), -2.9, -2.1, FLOOR, 7.3, of('render', 0x47566a), { back: true }); } // what is stored in the big bay
}

// ---- the long grey shed across the yard, its one slope falling to the yard
const LONG = turn(-941.9, -4976, 50.28);
function grey(m) {
  const f = LONG(); pentBlock(m, f, { u0: -0.3, u1: 15.55, high: [-9.45, 10.5 + LOW], low: [0.95, 9.6 + LOW], foot: 5.8, over: [0.22, 0.22, 0.3, 0.33], cover: of('sheet', 0x5f5e5b), verge: of('boards', 0x57534f), walls: { front: GREYED, back: SHADED, left: { ...GREYED, holes: [] }, right: SHADED }, seed: 21,
    lay: (M, F, { u0, u1, rows: [A, B] }) => sheets(M, F, u0, u1, A, B, of('sheet', 0x5f5e5b), 23) });
  if (m.level < 1) return; for (const [i, a] of [2.2, 7.4].entries()) railDoor(m, f, { u0: a, u1: a + 3.6, y0: 6.2, y1: 9.0, o: 0.95, leaves: 2, way: i ? 1 : -1, look: of('boards', 0x7d7773), trim: of('boards', 0x908a84), seed: 5 + i });
  m.mesh.bar(f.at(12.6, -4.5, 9.9), f.at(12.6, -4.5, 11.2), 0.05, gloss(0xe4e2dc), 6);
}
const sheets = (m, f, u0, u1, A, B, look, seed) => { const way = Math.sign(B[0] - A[0]), n = 2; for (let i = 0; i < n; i++) { const at = (t, up) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t + up], p = at(i / n - (i ? 0.02 : 0), 0), q = at((i + 1) / n, i ? 0 : 0.022); waved(m, f, u0, u1, p, q, look, seed + i * 3, way); } };
const waved = (m, f, u0, u1, p, q, look, seed) => corrugated(m, f, { u0, u1, o0: p[0], y0: p[1], o1: q[0], y1: q[1] }, look, { pitch: 0.18, deep: 0.04, vary: 0.16, hollow: 0.25, seed });

// ---- the white shed
const PALE = turn(-952.9, -4964.5, -42), WHITE = gloss(0xdfe5e3, 'white', 70), STEEL = of('sheet', 0x77818b), PALED = of('sheet', 0xb4bcc0);
function white(m) {
  const f = PALE(), bay = [3.7, 7.7, 5.9, 8.35]; sheetShed(m, f, { u0: -1.15, u1: 12.0, ridge: [7.46, 10.52 + LOW], back: { o: -0.6, eave: [-0.9, 7.93 + LOW] }, front: { o: 12.5, eave: [12.8, 8.82 + LOW] }, foot: 4.9, sheet: WHITE, lengths: [], waves: { pitch: 0.2, deep: 0.03, vary: 0.05, hollow: 0.06 }, light: gloss(0x39434a, 'black', 120), lights: strips(-1, [0.65, 5.45, 9.15], [[1.96, 3.46]], 0.45), ridgeLook: gloss(0xe9eeec, 'white', 70), verge: gloss(0xc9d0d0, 'grey', 90), over: 0.18, spout: gloss(0xd5dad9, 'white', 90), walls: { back: { sheet: STEEL }, front: { sheet: PALED }, right: { sheet: STEEL } }, seed: 31 });
  const { g, s } = inside(m, f, -1.15, -1, [bay], 4.5), Y = (o) => 10.45 + LOW - 0.02 - (o > 7.46 ? ((o - 7.46) * 1.7) / 5.34 : ((7.46 - o) * 2.59) / 8.36), line = [[-0.6, Y(-0.6)], [7.46, Y(7.46)], [12.5, Y(12.5)]].map(([o, y]) => [s * o, y]).sort((a, b) => a[0] - b[0]);
  piercedGable(m, g, { y0: 4.9, top: line, holes: m.level > 0.5 ? [{ ...flip(s, bay[0], bay[1]), y0: bay[2], y1: bay[3] }] : [] }, STEEL, { seed: 33 });
  if (m.level < 1) return; const B = (a, b, o, y0, y1, look) => m.box(g, ...Object.values(flip(s, a, b)), 0, o, y0, y1, look, { under: true }); B(bay[0] - 0.15, bay[1] + 0.15, 0.09, bay[3], bay[3] + 0.2, PALED); railDoor(m, g, { ...flip(s, 7.95, 12.3), y0: 5.75, y1: 8.3, leaves: 2, way: s > 0 ? 1 : -1, look: PALED, trim: gloss(0xc4cbcd, 'grey', 90) });
}

// ---- the longest shed
const BIG = turn(-948.4, -4946.6, -40.42), SLATY = of('sheet', 0x54575b), SLATIER = of('sheet', 0x4d5054), CLEAR = [0.9, 5.8, 10.6, 12.5, 17.6, 19.4, 24.5, 29.4];
function big(m) {
  const f = BIG(), rows = [[2.2, 4.8], [7.0, 8.5]]; sheetShed(m, f, { u0: -0.8, u1: 33.45, ridge: [7.76, 12.69 + LOW], back: { o: -1.25, eave: [-1.6, 9.74 + LOW] }, front: { o: 17.1, eave: [17.45, 9.6 + LOW] }, foot: 3.0, sheet: { front: SLATIER, back: SLATY }, lengths: [0.3, 0.62], waves: { pitch: 0.18, deep: 0.04, vary: 0.14, hollow: 0.25 }, light: CREAM, lights: [...strips(-1, CLEAR, rows), ...strips(1, CLEAR, rows)], ridgeLook: of('sheet', 0x777a7c), verge: BARGE, over: 0.24, walls: { back: GREYED, front: SHADED, left: BLACKENED, right: SHADED }, seed: 41 });
  for (const [u, way] of [[-0.8, -1], [33.45, 1]]) { const { g, s } = outward(f, u, way); barges(m, g, s, [7.76, 12.69], [[-1.6, 9.74], [17.45, 9.6]], BARGE, 0.3); }
  if (m.level < 1) return; const r = f.back(0, 0), pale = of('sheet', 0xa9adb0), dull = of('sheet', 0x8d9194);
  railDoor(m, r, { u0: -10.2, u1: -4.0, y0: 5.75, y1: 9.15, o: 1.25, leaves: 2, way: 1, look: pale, trim: gloss(0xbcc0c2, 'grey', 90), seed: 43 });
  railDoor(m, r, { u0: -26.4, u1: -21.0, y0: 5.5, y1: 9.1, o: 1.25, leaves: 2, way: -1, look: dull, seed: 47 });
}

// ---- the low shed among the trees by the lane
const AMONG = turn(-977, -4941, 70.65);
function low(m) {
  const f = AMONG(), blue = of('sheet', 0x7b8790); sheetShed(m, f, { u0: 0, u1: 25.35, ridge: [-6.5, 10.24 + LOW], back: { o: -16.8, eave: [-17.15, 7.8 + LOW] }, front: { o: 1.65, eave: [2.0, 8.43 + LOW] }, foot: 4.3, sheet: { front: blue, back: of('sheet', 0x717c84) }, lengths: [0.5], waves: { pitch: 0.2, deep: 0.035, vary: 0.12, hollow: 0.2 }, light: CREAM, lights: strips(1, [3.4, 12.2], [[2.2, 4.4]], 0.5), ridgeLook: of('sheet', 0x8b969d), verge: of('boards', 0x4c4b49), over: 0.22, walls: { back: SHADED, front: SHADED, left: BLACKENED, right: BLACKENED }, seed: 51 });
  if (m.level < 1) return; const { g, s } = outward(f, 0, -1); railDoor(m, g, { ...flip(s, -9.8, -3.5), y0: 5.5, y1: 7.5, leaves: 3, way: s > 0 ? 1 : -1, look: of('sheet', 0xa7a79f), trim: of('sheet', 0xb9b9b1), seed: 53 });
}

// ---- the plain one behind the double shed, and the one by the pond
const PLAIN = turn(-942.9, -5013.2, 38.93), POND = turn(-933, -4903.5, -39.38);
function plain(m) {
  const f = PLAIN(); sheetShed(m, f, { u0: -1, u1: 19, ridge: [5.31, 10.77 + LOW], back: { o: 1.4, eave: [1.13, 9.68 + LOW] }, front: { o: 9.25, eave: [9.52, 9.61 + LOW] }, foot: 5.6, sheet: of('sheet', 0x9a9a95), lengths: [0.5], waves: { pitch: 0.18, deep: 0.04, vary: 0.18, hollow: 0.25 }, ridgeLook: EDGE, verge: BARGE, over: 0.2, walls: { back: SHADED, front: GREYED, left: GREYED, right: SHADED }, seed: 61 });
  if (m.level > 0.5) { const { g, s } = outward(f, -1, -1); railDoor(m, g, { ...flip(s, 3.6, 7.0), y0: 6.5, y1: 9.3, leaves: 2, way: s > 0 ? 1 : -1, look: of('boards', 0x6f6a67), trim: of('boards', 0x8b8580), seed: 63 }); }
}
function pond(m) {
  const f = POND(), pale = of('sheet', 0xb9bab4); sheetShed(m, f, { u0: -0.9, u1: 17.4, ridge: [-0.94, 9.15 + LOW], back: { o: -7.2, eave: [-7.5, 7.12 + LOW] }, front: { o: 6.6, eave: [6.9, 6.66 + LOW] }, foot: 2.8, sheet: pale, lengths: [0.5], waves: { pitch: 0.2, deep: 0.035, vary: 0.1, hollow: 0.16 }, light: gloss(0xe6e8e4, 'white', 90), lights: [...strips(1, [2.2, 6.6, 11, 15], [[1.6, 4.6]]), ...strips(-1, [2.2, 6.6, 11, 15], [[1.4, 4.2]])], verge: of('sheet', 0x8f908a), over: 0.2, walls: { back: SHADED, front: { sheet: of('sheet', 0x8b8e8a) }, left: SHADED, right: SHADED }, seed: 71 });
}

// ---- the yard
function yard(m) {
  const near = m.level > 0.5, P = new Frame(0, 0, 1, 0), w = PALE(), box = new Frame(-927.9, -4995.1, 0.57, 0.82);
  // two shipping boxes at the head of the yard, one tan and one white (P1260)
  if (m.level < 1) { m.box(box, -2.5, -0.05, -2.9, 2.9, 6.3, 9.15, of('sheet', 0xc79a66), { back: true }); m.box(box, 0.1, 2.55, -2.9, 2.9, 6.3, 9.15, of('sheet', 0xdcd9d2), { back: true }); }
  else for (const [u, look] of [[-1.28, gloss(0xc79a66, 'varnish')], [1.32, gloss(0xdedbd4, 'white', 90)]]) smallContainer(m, box, u, 0, 6.5, { long: 5.9, wide: 2.44, high: 2.62, turn: Math.PI / 2, look, roof: look });
  // something tall under blue sheets between the white shed and the longest (the survey, P86, P99 and P1256 have it)
  m.box(w, 0.85, 5.55, 12.95, 14.25, 5.0, 8.6, of('render', 0x7f9fc0), { back: true }); tarpaulinTop(m, w);
  if (!near) { const t = new Frame(-939.6, -4980.6, 0.57, 0.82), B = (f, a, b, c, d, y0, y1, hex) => m.box(f, a, b, c, d, y0, y1, of('render', hex), { back: true }); B(t, -0.9, 0.9, -1.1, 2.1, 6.3, 7.7, 0xa83a2c); B(t, -0.7, 0.7, -1, 0.5, 7.7, 8.8, 0x8d8f8e); B(w, -6.2, -1.6, 1.95, 3.85, 6.1, 8.2, 0xdcdedd); B(P, -932.3, -931.1, -4991.3, -4990.3, 6.4, 7.4, 0x2f5fa8); B(TWIN(), -2.6, -1.4, 7.4, 8.4, 6.3, 7.8, 0x2f5fa8); B(P, -925.1, -922.8, -4990.8, -4989.8, 6.4, 7.4, 0xd9dbdc); return; }
  cabTractor(m, new Frame(-939.6, -4980.6, 0.57, 0.82), 0, 0, 6.35); minibus(m, w, -3.9, 2.9, 5.95, { turn: 0.15, long: 4.6, wide: 1.9, high: 2.25 });
  for (const [u, o, k] of [[-2.1, 8.6, 1], [-2.0, 9.9, 2], [-2.6, 11.1, 3]]) sheetedHeap(m, w, u, o, 5.75, { l: 1.5, w: 1.1, high: 0.9, turn: k, look: of('render', 0x3b6ea8), seed: k });
  tarpaulin(m, P, -921.9, -4994.8, 6.9, [1.5, 1.2, 1.0], 4); pallets(m, P, -931.7, -4990.8, 6.5, { high: 7, turn: 0.5, seed: 6 }); pallets(m, TWIN(), -2.0, 7.9, 6.4, { high: 10, turn: 0.1, seed: 8 });
  for (const [x, z, k] of [[-924.6, -4990.4, 1], [-923.3, -4990.2, 2], [-926.2, -4987.1, 3]]) bulkBag(m, P, x, z, 6.5, { turn: k, seed: k, high: 0.9 });
  steelTank(m, P, -927.2, -925.9, -4987.6, -4986.2, 6.4, 7.5); m.box(TWIN(), -1.5, -0.6, -0.9, 1.1, 6.2, 7.3, of('render', 0x56616b), { back: true });
}
const tarpaulinTop = (m, f) => { m.box(f, 0.8, 5.6, 12.9, 14.3, 8.6, 10.2, of('render', 0x27417a), { back: true }); if (m.level > 1) for (let u = 1.4; u < 5.5; u += 0.8) for (const o of [12.9, 14.3]) m.mesh.bar(f.at(u, o, 5.6), f.at(u + 0.03, o, 10.15), 0.02, of('render', 0x5d82ad), 4); };
// On the slope above: a small dark hut with a pale roof, and a pen of green netting beside it (P1260)
function slope(m) {
  const f = new Frame(-920.4, -5018.6, 0.8, 0.6), net = of('render', 0x2a5241), Y = 12.55; pentBlock(m, f, { u0: 0, u1: 3.1, high: [-1.1, Y + 2.3], low: [1.1, Y + 1.95], foot: 11.6, walls: { front: BLACKENED, back: BLACKENED, left: BLACKENED, right: BLACKENED }, over: [0.25, 0.25, 0.2, 0.3], cover: of('sheet', 0xc6bdb0), seed: 81 });
  const pen = [[-0.6, 1.3], [-6.8, 1.0], [-7.0, -2.6], [-0.8, -2.5]], y = (u) => Y + u * 0.09; for (let i = 0; i < 4; i++) { const a = pen[i], b = pen[(i + 1) % 4]; for (const s of [1, -1]) m.flat(f, [[...a, y(a[0]) - 0.3], [...b, y(b[0]) - 0.3], [...b, y(b[0]) + 0.95], [...a, y(a[0]) + 0.95]], [s * (b[1] - a[1]), -s * (b[0] - a[0]), 0], { ...net, whole: true }); if (m.level > 1) for (let k = 0; k < 3; k++) { const t = k / 3, u = a[0] + (b[0] - a[0]) * t, o = a[1] + (b[1] - a[1]) * t; m.mesh.bar(f.at(u, o, y(u) - 0.3), f.at(u, o, y(u) + 1.15), 0.04, of('boards', 0x7b746c), 5); } }
  if (m.level > 0.5) { sheetedHeap(m, f, -1.9, 2.3, Y - 0.3, { l: 1.5, w: 1, high: 0.7, look: of('render', 0xd9dad6), seed: 5 }); sheetedHeap(m, f, -5.2, 2.2, Y - 0.7, { l: 1.9, w: 1.1, high: 0.8, look: of('render', 0x6f7d86), seed: 7 }); }
}

export const TRESCO_FARM_SHEDS = { 232632555: built(twin, yard), 232630667: built(grey), 232630668: built(white), 232630669: built(big), 232632186: built(low, pond), 1301801526: built(plain, slope) };
