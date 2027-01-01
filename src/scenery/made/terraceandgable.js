// The white and grey terrace of three on the slope below the Garrison, Hugh Town (OpenStreetMap 992434071, 233006488 and 992434106), and below it the white house with the tall gable (775546617) and the flat-roofed white block behind that (775546616).
// Read from P447, P444, P210 and P82, all from far off, and for the gabled house P92 from the other side; the five solved together with the laser survey's roofs, corners within 1 to 2 pixels (the gabled house's dormer in P444 and P210 within 4).
// The roofs behind the ridge are the survey's. Judged, for no photograph shows them: every wall and opening at the backs, the terrace's low door and window in the middle house, the gabled house's long front and north end, the flat-roofed block's west side.
// T: the terrace, G: the gabled house, B: the flat-roofed block; in each u runs from south to north and o out to the east, towards the harbour. Heights are above mean sea level.
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, mirrored, of } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { pipeRun } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { leafMound } from '../kit/planting.js';
import { bowedPorch } from '../kit/porches.js';
import { bargeBoard, boxDormer, eaveBoards, fasciaLid, slatedFace } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall, leanBlock } from '../kit/walls.js';
import { archedSash, casement, roundArch, sillsAt } from '../kit/windows.js';
import { copedWall } from '../kit/yardwalls.js';

const T = new Frame(124.6, -579.7, 0.2991, -0.9542), G = new Frame(157, -579.7, 0.2217, -0.9751), B = new Frame(157, -579.7, 0.1843, -0.9829);
const T_PORCH = new Frame(...T.at(0, 1.45, 0).filter((_, i) => i !== 1), 0.2991, -0.9542);
const LIME = of('render', 0xf1f0eb), ROSE = of('render', 0xc8b1a5), FAWN = of('render', 0xbbad9b), CREAM = of('render', 0xeeeade), WHITE = gloss(0xf3f4f3), SILL = of('render', 0xefede7), COPE = of('render', 0xe6e4dc), DARK = gloss(0x2b2e33, 'black', 150), NIGHT = gloss(0x2c3336, 'black', 150), SPOUT = gloss(0x6d6f70, 'grey'), FELT = of('concrete', 0xb3b1a8), PALE = of('render', 0xcdb6ad), EDGE = gloss(0x85878a, 'grey'), TARRED = of('concrete', 0x6c6c6e), BED = of('render', 0x3b3b40);
const light = (u0, u1, y0, y1, split = [], vent = [0], more) => casement(u0, u1, y0, y1, { split, vent }, more), flat = (u0, u1, y) => [[u0, y], [u1, y]];
const door = (u0, u1, y0, y1, paint = WHITE, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, panes: [1, 1], paint, deep: 0.1, sill: false, step: false });

// ---- the terrace: one roof over all three, its ridge along o = -2.03
const RO = -2.03, RY = 20.12, K = 0.79, OUT = 0.42, FOOT = 13.5, y = (o) => RY - K * Math.abs(o - RO), E = y(OUT), J = 12.15, N = 21.75, END = 27.5;
const SLATES = { slate: [0x5d5c62, 0x646368, 0x56555c, 0x68676c], growth: [0x85827a, 0x7d7b74], vary: 0.13 }, roofed = (seed) => ({ slates: SLATES, grown: lichen({ ridge: 0.12, all: 0.08, seed }), bed: BED, wide: 0.27, gauge: 0.2, seed });
const front = (m, u0, u1, holes, look) => { laidWall(m, T, { u0, u1, y0: FOOT, top: flat(u0, u1, y(0) - 0.05) }, { look, holes }); sillsAt(m, T, 0, holes.filter((h) => h.style !== 'door'), SILL, 0.07); };
const party = (m, u, way, back) => laidFlank(m, T, u, way, { o0: back, o1: -0.1, y0: FOOT, top: [[back, y(back) - 0.16], [RO, RY - 0.16], [-0.1, y(-0.1) - 0.16]] }, { look: BED });
const ridgeTiles = (m, f, u0, u1, o, h, look = of('concrete', 0x77767a)) => { if (m.level > 1) m.box(f, u0, u1, o - 0.11, o + 0.11, h - 0.05, h + 0.06, look, { back: true }); };
const stack = (m, u, look, l = 0.5) => cappedStack(m, T, { u, o: RO, l, w: 0.62, y0: RY - 0.4, y1: 20.88, look, cap: COPE });
const gutter = (m, u0, u1) => eaveBoards(m, T, u0, u1, OUT, E - 0.06, { look: SPOUT, spout: SPOUT, deep: m.level < 1 ? 0.26 : 0.15 });

function whiteHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, s = -0.5, [b0, c0, c1] = [-1.42, 5.6, -4.36], rear = -4.6;
  front(m, s, J, [light(0.75, 1.3, 17.1, 17.75), light(2.92, 3.47, 17.1, 17.75), light(6.42, 7.0, 17.0, 17.75), light(10.2, 10.85, 17.0, 17.75), light(6.42, 7.0, 15.0, 15.65), light(10.2, 10.85, 15.0, 15.65)], LIME);
  // the south end is cut off aslant, as the map and the survey have it: a short wall, then a long one running back to the rear wall
  laidFlank(m, T, s, -1, { o0: b0, o1: 0, y0: FOOT, top: 18.45 }, { look: LIME });
  const P = T.at(c0, c1, 0), Q = T.at(s, b0, 0), D = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(c0 - s, c1 - b0), at = (u) => (L * (c0 - u)) / (c0 - s); laidWall(m, D, { u0: 0, u1: L, y0: FOOT, top: [[0, y(c1) - 0.16], [at(0.7), 19.9], [L, 18.42]] }, { look: LIME, holes: [light(3.2, 3.8, 17.0, 17.8)] });
  laidWall(m, T.back(0, 0), { u0: -J, u1: -c0, o: -rear + 0.15, y0: FOOT, top: flat(-J, -c0, y(rear + 0.15) - 0.05) }, { look: LIME }); party(m, J, 1, rear + 0.15);
  const A = [0.7, RO, RY], e = [J, -4.85, y(-4.85)], v = [5.9, -4.85, y(-4.85)];
  slatedFace(m, T, [[-0.72, OUT, E], [J + 0.04, OUT, E], [J + 0.04, RO, RY], A], roofed(3)); slatedFace(m, T, [[J, RO, RY], e, v, A], roofed(5)); slatedFace(m, T, [A, [-0.72, OUT, E], [-0.72, -1.72, E]], roofed(7));
  const verge = of('concrete', 0x8f8d88), lid = (p, q, r, t, out) => { if (m.level > 0.5) m.flat(T, [p, q, r, t].map(([u, o, h]) => [u, o, h + 0.045]), out, { ...verge, whole: true }); }; lid(A, v, [v[0] + 0.5, v[1], v[2]], [A[0] + 0.3, A[1], A[2]], [0, -0.79, 1]); lid(A, [-0.72, OUT, E], [-0.5, OUT, E], [0.92, RO, RY], [0, 0.79, 1]); // the mortar along the cut edge and the hip
  eaveBoards(m, T, 5.9, J, -4.85, v[2] - 0.06, { look: SPOUT, spout: SPOUT, way: -1 });
  bargeBoard(m, T, [0.7, RO, RY], v, [-0.43, -0.9, 0], of('concrete', 0x8f8d88), 0.16); bargeBoard(m, T, [-0.72, OUT, E], [-0.72, -1.72, E], [-1, 0, 0], WHITE, 0.16); bargeBoard(m, T, [-0.72, -1.72, E], A, [-0.2, -1, 0], of('concrete', 0x8f8d88), 0.16);
  gutter(m, -0.72, J); ridgeTiles(m, T, 0.7, J, RO, RY); stack(m, 4.93, LIME); stack(m, 12.3, of('render', 0xcfc8b8), 0.44); if (some) pipeRun(m, T, [[4.22, 0.26, E - 0.16], [4.22, 0.06, E - 0.4], [4.22, 0.06, 14.1]], SPOUT, 0.04);
  // a low store against the back, cut into the slope
  leanBlock(m, T, { u0: 7.7, u1: J, o0: -4.45, o1: -7.3, top: [-4.45, 17.45], foot: [-7.45, 16.7], base: 15, walls: { left: { look: LIME, holes: [door(-5.9, -5.1, 15.2, 16.95, DARK, 'plain')] }, long: { look: LIME } }, slates: SLATES, seed: 11 });
  // the porch under its rounded roof, glazed to a round head
  const p = roundArch({ c: 8.85, r: 0.66, foot: 14.3, spring: 15.2, steps: m.level > 2 ? 9 : 4 }), glass = some ? p.holes : [];
  bowedPorch(m, T, { u0: 7.95, u1: 9.75, out: 1.45, foot: FOOT, spring: 15.55, rise: 0.78, walls: { front: { look: LIME, holes: glass }, left: { look: LIME, holes: [light(-1.1, -0.4, 14.6, 15.4)] }, right: { look: LIME, holes: [door(0.35, 1.15, 14.0, 15.5)] } }, slab: of('slate', 0x4a4a4f), seed: 4 });
  archedSash(m, T_PORCH, p, some ? -0.05 : 0.02, { look: WHITE, reveal: LIME, meet: 0.45 });
  copedWall(m, T, [[12.2, 0.02, 16.4], [12.2, 1.5, 15.75], [12.2, 3.9, 14.95]], FOOT - 0.3, 0.28, LIME, COPE);
}

// the middle house, rendered pink, with a second roof behind the first and a dark glazed lean-to before its door
function pinkHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, W = T.back(0, 0), V = -4.3, R2 = [-6.2, 19.65], back = -8.1, low = [-8.35, 17.6], yb = (o) => (o > R2[0] ? R2[1] - ((R2[1] - y(V)) * (o - R2[0])) / (V - R2[0]) : R2[1] - ((R2[1] - low[1]) * (R2[0] - o)) / (R2[0] - low[0]));
  front(m, J, N, [light(14.3, 14.95, 17.1, 17.92), light(18.8, 19.45, 17.1, 17.92), light(18.95, 19.65, 15.1, 15.75), door(13.3, 14.2, 14.0, 15.9, DARK)], ROSE);
  if (some) m.box(T, 20.2, N, -0.02, 0.012, FOOT, y(0) - 0.06, FAWN); // the strip by the next house is a greyer render
  const rear = [light(13.4, 14.2, 16.55, 17.3), light(16.3, 17.2, 16.55, 17.3, [0.5], [0, 0])], wing = [18.4, N, -10.5];
  laidWall(m, W, { u0: -N, u1: -J, o: -back, y0: FOOT, top: flat(-N, -J, yb(back) - 0.05) }, { look: FAWN, holes: mirrored(rear) }); sillsAt(m, W, -back, mirrored(rear), SILL, 0.06);
  for (const [u, way] of [[J, -1], [N, 1]]) { party(m, u, way, V); laidFlank(m, T, u, way, { o0: back, o1: V, y0: FOOT, top: [[back, yb(back) - 0.1], [R2[0], R2[1] - 0.1], [V, y(V) - 0.1]] }, { look: FAWN }); }
  slatedFace(m, T, [[J, OUT, E], [N, OUT, E], [N, RO, RY], [J, RO, RY]], roofed(13)); slatedFace(m, T, [[J, V, y(V)], [N, V, y(V)], [N, RO, RY], [J, RO, RY]], roofed(15)); slatedFace(m, T, [[J, V, y(V)], [N, V, y(V)], [N, ...R2], [J, ...R2]], roofed(17)); slatedFace(m, T, [[J, ...low], [N, ...low], [N, ...R2], [J, ...R2]], roofed(19));
  gutter(m, J, N); eaveBoards(m, T, J, 18.4, low[0], low[1] - 0.06, { look: WHITE, spout: SPOUT, way: -1 }); ridgeTiles(m, T, J, N, RO, RY); ridgeTiles(m, T, J, N, ...R2); bargeBoard(m, T, [J, ...R2], [J, V, y(V)], [-1, 0, 0], WHITE, 0.16); bargeBoard(m, T, [J, ...R2], [J, ...low], [-1, 0, 0], WHITE, 0.16);
  laidFlank(m, T, wing[0], -1, { o0: wing[2], o1: back, y0: 15.3, top: 18.15 }, { look: FAWN, holes: [door(-9.9, -9.1, 16.1, 17.95, DARK, 'plain')] }); laidFlank(m, T, N, 1, { o0: wing[2], o1: back, y0: 15.3, top: 18.15 }, { look: FAWN }); laidWall(m, W, { u0: -N, u1: -wing[0], o: -wing[2], y0: 15.3, top: flat(-N, -wing[0], 18.15) }, { look: FAWN }); fasciaLid(m, T.back(0, 0), { u0: -N, u1: -wing[0] + 0.1, o0: 8.1, o1: 10.62, y: 18.4, deep: 0.28, look: WHITE, felt: FELT });
  // the lean-to, its roof and its frames dark: wide as far as u 17, then a shallower length
  for (const [a, b, out, h, n] of [[12.75, 17, 2.8, 16.1, 4], [17, 18.6, 1.95, 16.25, 1]]) {
    const panes = Array.from({ length: n }, (_, i) => { const w = (b - a - 0.2) / n; return light(a + 0.14 + i * w, a + 0.06 + (i + 1) * w, 14.55, h - 0.28, [0.5], [0, 0], { paint: DARK, frame: 0.055 }); });
    laidWall(m, T, { u0: a, u1: b, o: out, y0: FOOT - 0.2, top: flat(a, b, h - 0.03) }, { look: NIGHT, holes: panes }); const line = [[0, 16.85], [out, h - 0.03]]; if (a < 13) laidFlank(m, T, a, -1, { o0: 0, o1: out, y0: FOOT - 0.2, top: line }, { look: NIGHT }); laidFlank(m, T, b, 1, { o0: 0, o1: out, y0: FOOT - 0.2, top: line }, { look: NIGHT, holes: n === 1 ? [door(0.5, 1.35, 14.05, 15.95, DARK)] : [] });
    slatedFace(m, T, [[a - 0.08, 0, 16.9], [b + 0.06, 0, 16.9], [b + 0.06, out + 0.14, h], [a - 0.08, out + 0.14, h]], { slates: { slate: [0x5b5e61, 0x63666a, 0x54575a], growth: [0x77756c], vary: 0.12 }, grown: () => 0.05, bed: of('slate', 0x3a3d40), seed: 21 + n }); m.box(T, a - 0.08, b + 0.06, out + 0.08, out + 0.16, h - 0.2, h - 0.02, { ...DARK, whole: true }, { under: true, back: true });
  }
  m.box(T, 12.75, 18.66, 0, 0.1, 16.84, 17.02, { ...of('boards', 0x6b4a42), whole: true }, { under: true }); // the red-brown board where its roof meets the wall
  stack(m, 21.3, of('render', 0xd8c6a6));
}

// the north house, white, a flat-roofed room before it and a big flat roof behind its ridge
function northHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, W = T.back(0, 0), TOP = 20.14, H = TOP - 0.28, [a, b, c, d] = [-8.5, 24.6, -12.3, 15.3];
  front(m, N, END, [light(22.75, 23.9, 16.95, 17.95, [0.5], [0, 0]), light(25.9, 27.1, 16.95, 17.95, [0.5], [0, 0]), door(22.1, 22.85, 14.2, 16.2, DARK)], LIME);
  laidFlank(m, T, END, 1, { o0: a, o1: 0, y0: FOOT, top: [[a, H], [RO - 0.25, H], [RO - 0.2, RY - 0.08], [RO, RY - 0.06], [0, y(0) - 0.05]] }, { look: LIME, holes: [light(-5.6, -4.6, 17.9, 18.9, [0.5], [0, 0])] }); laidFlank(m, T, N, -1, { o0: c, o1: RO, y0: FOOT, top: H }, { look: LIME }); party(m, N, -1, RO);
  const rear = [light(25.4, 26.5, 18.0, 19.0, [0.5], [0, 0])], far = [light(22.6, 23.6, 18.1, 19.0, [0.5], [0, 0])];
  laidWall(m, W, { u0: -END, u1: -b, o: -a, y0: d, top: flat(-END, -b, H) }, { look: LIME, holes: mirrored(rear) }); laidWall(m, W, { u0: -b, u1: -N, o: -c, y0: d, top: flat(-b, -N, H) }, { look: LIME, holes: mirrored(far) }); laidFlank(m, T, b, 1, { o0: c, o1: a, y0: d, top: H }, { look: LIME, holes: [door(-10.9, -10.05, 17.2, 19.2, WHITE)] });
  sillsAt(m, W, -a, mirrored(rear), SILL, 0.06); sillsAt(m, W, -c, mirrored(far), SILL, 0.06);
  slatedFace(m, T, [[N - 0.04, OUT, E], [END + 0.17, OUT, E], [END + 0.17, RO, RY], [N - 0.04, RO, RY]], roofed(23)); gutter(m, N, END + 0.17); ridgeTiles(m, T, N, END + 0.17, RO, RY); bargeBoard(m, T, [END + 0.17, RO, RY], [END + 0.17, OUT, E], [1, 0, 0], WHITE, 0.22);
  fasciaLid(m, W, { u0: -END - 0.12, u1: -N, o0: -RO + 0.02, o1: -a + 0.12, y: TOP, deep: 0.3, look: EDGE, felt: TARRED }); fasciaLid(m, W, { u0: -b - 0.12, u1: -N, o0: -a + 0.12, o1: -c + 0.12, y: TOP, deep: 0.3, look: EDGE, felt: TARRED });
  // the room before it, and the low white upstand round its roof
  const [p, q, o] = [23.1, 27.5, 2.8]; laidWall(m, T, { u0: p, u1: q, o, y0: FOOT, top: flat(p, q, 16.45) }, { look: LIME, holes: [light(23.95, 25.05, 15.0, 16.05, [0.5], [0, 0]), light(25.3, 25.95, 14.15, 16.05)] }); laidFlank(m, T, p, -1, { o0: 0, o1: o, y0: FOOT, top: 16.45 }, { look: LIME }); laidFlank(m, T, q, 1, { o0: 0, o1: o, y0: FOOT, top: 16.45 }, { look: LIME });
  fasciaLid(m, T, { u0: p - 0.1, u1: q + 0.1, o0: 0, o1: o + 0.12, y: 16.65, deep: 0.22, look: gloss(0x5c605f, 'grey'), felt: FELT }); for (const [u0, u1, o0, o1] of [[p - 0.06, q + 0.06, o + 0.02, o + 0.08], [p - 0.06, p, 0.02, o + 0.02], [q, q + 0.06, 0.02, o + 0.02]]) m.box(T, u0, u1, o0, o1, 16.64, 17.0, { ...WHITE, whole: true }, { back: true });
  copedWall(m, T, [[27.56, 2.6, 15.9], [32.4, 2.6, 16], [32.6, 6.5, 16.05]], 12.6, 0.26, LIME, COPE); // the white garden wall on from it
  const [x, , z] = T.at(29.5, 1.1, 0); leafMound(m, [x, z, 15.1], 1.25, 2.7, { looks: [0x7f7a5c, 0x8b8566, 0x6f6c4f].map((h) => of('render', h)), flowers: 0.55, flower: PALE, afar: [of('render', 0xb5a597), of('render', 0xa3957f)], dapple: true, many: 1400, size: 0.07, loose: 1.6, seed: 5 });
}

// ---- the white house with the tall gable
const TO = -3.83, TY = 14.9, S = 0.747, yg = (o) => TY - S * Math.abs(o - TO), BROWN = { slate: [0x54473f, 0x5b4d45, 0x4d413a, 0x615249], growth: [0x766b54, 0x6b604c], vary: 0.13 };
function gabledHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, [a, b, f0, k0] = [0.1, 11.2, 0.1, -7.35], east = [light(1.2, 2.5, 9.9, 11.0, [0.5], [0, 0]), light(4.3, 6.1, 9.8, 11.0, [0.33, 0.67], [0, 0, 0])], west = [light(2.2, 3.3, 10.5, 11.5, [0.5], [0, 0]), light(5.4, 6.2, 10.5, 11.5), light(6.9, 7.9, 10.5, 11.5, [0.5], [0, 0])];
  const gable = [light(-4.28, -3.92, 12.9, 13.8, [], [0], { paint: DARK }), light(-3.8, -3.44, 12.9, 13.8, [], [0], { paint: DARK }), light(-5.7, -5.15, 11.05, 11.65), light(-2.45, -1.9, 10.95, 11.75), door(-1.8, -0.95, 10.22, 11.95)];
  gabledBlock(m, G, { u0: a, u1: b, ridge: [TO, TY], front: { o: f0, eave: [0.45, yg(0.45)] }, back: { o: k0, eave: [-7.65, yg(-7.65)] }, foot: 8, over: [0.1, 0.08], cover: of('slate', 0x56493f), slates: { ...BROWN, grown: lichen({ ridge: 0.1, all: 0.12, seed: 31 }), wide: 0.27, gauge: 0.2 }, crest: of('concrete', 0x6a5b50), spout: null, barge: { look: WHITE, high: 0.15 }, seed: 31, walls: { front: { look: CREAM, holes: east }, back: { look: CREAM, holes: west }, left: { look: CREAM, holes: gable }, right: { look: CREAM } } });
  sillsAt(m, G, f0, east, SILL, 0.07); sillsAt(m, G.back(0, 0), -k0, mirrored(west), SILL, 0.07);
  eaveBoards(m, G, a - 0.1, b + 0.08, 0.45, yg(0.45) - 0.06, { look: WHITE, spout: WHITE, deep: 0.2 }); eaveBoards(m, G, a - 0.1, b + 0.08, -7.65, yg(-7.65) - 0.06, { look: WHITE, spout: WHITE, deep: 0.2, way: -1 });
  // the wide dormer: a deep white edge round a pale flat roof, its sides hung with slates, and the low white front with pale panels that stands before its window
  const [u0, u1, face] = [3.25, 7.75, -1.15]; boxDormer(m, G, { u0, u1, o: face, foot: yg(face), lid: 14.36, slope: [[TO, TY], [0.45, yg(0.45)]], holes: [light(3.95, 7.0, yg(face) + 0.06, 14.22, [0.25, 0.5, 0.75], [0, 0, 0, 0])], look: WHITE, cheeks: of('slate', 0x53473f), over: 0.1, to: -3.3 });
  fasciaLid(m, G, { u0: u0 - 0.14, u1: u1 + 0.14, o0: TO + 0.1, o1: -0.5, y: 14.76, deep: 0.4, look: WHITE, felt: of('concrete', 0xc6ccc0) });
  const [r0, r1, r] = [3.45, 8.1, -0.3], top = 12.62; m.box(G, r0, r1, r - 0.05, r, yg(r) - 0.3, top - 0.1, { ...gloss(0xb9c4b4, 'grey'), whole: true }, { back: true }); m.box(G, r0 - 0.04, r1 + 0.04, r - 0.09, r + 0.04, top - 0.1, top, { ...WHITE, whole: true }, { under: true, back: true });
  for (const u of [r0, r1]) { m.flat(G, [[u, r, yg(r) - 0.2], [u, r, top], [u, face, yg(face) + 0.06], [u, face, yg(face) - 0.2]], [u === r0 ? -1 : 1, 0, 0], { ...WHITE, whole: true }); } if (some) for (let i = 1; i < 4; i++) { const u = r0 + ((r1 - r0) * i) / 4; m.box(G, u - 0.03, u + 0.03, r, r + 0.02, yg(r) - 0.05, top - 0.1, WHITE); }
  m.flat(G, [[r0, face, yg(face) + 0.04], [r1, face, yg(face) + 0.04], [r1, r - 0.05, top - 0.06], [r0, r - 0.05, top - 0.06]], [0, 0.3, 1], of('render', 0xe9e9e4));
  cappedStack(m, G, { u: 8.8, o: TO, l: 0.5, w: 0.62, y0: TY - 0.4, y1: 15.65, look: of('render', 0xddd2be), cap: COPE });
  // the lower length at the north end, the small wing to the east and the lean-to to the west
  gabledBlock(m, G, { u0: b, u1: 13.4, ridge: [-4.95, 13.5], front: { o: -3.1, eave: [-2.9, 12.45] }, back: { o: -7.35, eave: [-7.6, 12.15] }, foot: 8, over: [0, 0.1], cover: of('slate', 0x56493f), slates: { ...BROWN, grown: lichen({ ridge: 0.1, all: 0.15, seed: 37 }), wide: 0.27, gauge: 0.2 }, crest: of('concrete', 0x6a5b50), fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.14 }, seed: 37, walls: { front: { look: CREAM, holes: [door(11.9, 12.75, 9.0, 11.0)] }, back: { look: CREAM }, right: { look: CREAM, holes: [light(-5.6, -4.5, 10.6, 11.7, [0.5], [0, 0])] } } });
  leanBlock(m, G, { u0: 8.3, u1: 10.5, o0: f0, o1: 1.15, top: [f0, 11.72], foot: [1.3, 10.85], base: 7.8, walls: { left: { look: CREAM, holes: [light(0.4, 0.82, 10.1, 10.75)] }, right: { look: CREAM }, long: { look: CREAM, holes: [door(8.9, 9.75, 8.75, 10.6)] } }, slates: BROWN, spout: WHITE, seed: 41 });
  leanBlock(m, G, { u0: 8.4, u1: 10.6, o0: k0, o1: -8.7, top: [k0, 11.95], foot: [-8.85, 11.45], base: 9, walls: { left: { look: CREAM, holes: [door(-8.4, -7.6, 9.6, 11.3)] }, right: { look: CREAM }, long: { look: CREAM } }, slates: { slate: [0xb9b6b6, 0xc2bfbe, 0xaeabac], growth: [0xa5a294], vary: 0.06 }, spout: WHITE, seed: 43 });
  // the raised terrace before the gable: a pale floor, solid white panels under a dark rail, steps down at its east end
  const [d0, d1, D, fl] = [-4.35, -0.75, -1.55, 10.18], q = of('render', 0xf3f2ee); m.box(G, D, a, d0, d1, 8.3, fl, { ...of('render', 0xc9c5ba), whole: true }, { back: true });
  for (const [x0, x1, o0, o1] of [[D, D + 0.08, d0, d1], [D, a, d0, d0 + 0.08]]) { m.box(G, x0, x1, o0, o1, fl + 0.06, 11.02, { ...q, whole: true }, { under: true, back: true }); m.box(G, x0 - 0.03, x1 + 0.03, o0 - 0.03, o1 + 0.03, 11.06, 11.14, { ...DARK, whole: true }, { under: true, back: true }); }
  if (some) for (const o of [d0 + 0.04, (d0 + d1) / 2, d1 - 0.04]) m.box(G, D - 0.02, D + 0.1, o - 0.05, o + 0.05, fl, 11.1, DARK, { back: true }); for (let i = 0; i < 5; i++) m.box(G, D + 0.3, a - 0.1, d1 + i * 0.27, d1 + (i + 1) * 0.27, 8.3, fl - 0.2 * (i + 1), of('concrete', 0xa5a198), { back: true });
}

// ---- the flat-roofed white block, in two lengths, the north one set 0.7 m back
function flatHouse(level) {
  const m = uncutWalls(level), W = B.back(0, 0), TOP = 15.45, H = TOP - 0.4, [a, mid, b] = [-1.6, 2.65, 8.55], [f0, f1, k0, k1] = [-12.4, -13.1, -18.3, -17.05], foot = 9.2, wall = (f, u0, u1, o, y0, holes = []) => laidWall(m, f, { u0, u1, o, y0, top: flat(u0, u1, H) }, { look: LIME, holes }), end = (u, way, o0, o1, holes) => laidFlank(m, B, u, way, { o0, o1, y0: foot, top: H }, { look: LIME, holes });
  const r0 = [light(-0.9, 0.3, 13.75, 14.75, [0.5], [0, 0]), door(1.1, 1.95, 12.75, 14.8)], r1 = [light(4.0, 5.2, 13.75, 14.75, [0.5], [0, 0]), light(6.6, 7.4, 13.9, 14.75)];
  wall(B, a, mid, f0, foot); wall(B, mid, b, f1, foot); wall(W, -mid, -a, -k0, 11, mirrored(r0)); wall(W, -b, -mid, -k1, 11, mirrored(r1)); end(a, -1, k0, f0, [light(-16.2, -14.9, 13.7, 14.75, [0.5], [0, 0])]); end(mid, 1, f1, f0); end(mid, 1, k0, k1); end(b, 1, k1, f1);
  sillsAt(m, W, -k0, mirrored([r0[0]]), SILL, 0.06); sillsAt(m, W, -k1, mirrored(r1), SILL, 0.06);
  const how = { y: TOP, deep: 0.42, look: gloss(0xdcdcd5), felt: of('concrete', 0xbfbcb4) }; fasciaLid(m, B, { u0: a - 0.12, u1: mid + 0.06, o0: k0 - 0.12, o1: f0 + 0.12, ...how }); fasciaLid(m, B, { u0: mid + 0.06, u1: b + 0.12, o0: k1 - 0.12, o1: f1 + 0.12, ...how });
  copedWall(m, B, [[-7.4, -12.25, 12.85], [-2.3, -12.55, 12.95]], 9, 0.26, LIME, COPE); // the white wall across the garden south of it
}

export const TERRACE_AND_GABLE = { 992434071: built(whiteHouse), 233006488: built(pinkHouse), 992434106: built(northHouse), 775546617: built(gabledHouse), 775546616: built(flatHouse) };
