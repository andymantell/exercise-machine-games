// Lower Town Farm, St Agnes, read from P1645 (from the lane, looking north-north-east) and the laser survey.
// F: the south gables, u from the west corner to the east, o out to the lane (south). N: the west wall of the low range behind, u from its north end to the south, o out (west). Heights are metres over mean sea level.
// Judged: everything east of the second gable's ridge, which a great bush hides (the survey gives its roofs), the north side, the roofs of the low buildings behind but for the first, every window but the gable's, the porch's and the two in the low range.
import { ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, flipped, gloss, of, outward, turnedAt } from '../kit/basics.js';
import { blockStack, turnedPot } from '../kit/chimneys.js';
import { bentPipe } from '../kit/fittings.js';
import { grow, leafMound, oldTree } from '../kit/planting.js';
import { bargeBoard, patchedGlass, slatePitch, slopeByHeight, vergeBed } from '../kit/roofs.js';
import { evenWindows, laidWall, wallRear } from '../kit/walls.js';
import { grainedStone } from '../kit/yardwalls.js';

const F = new Frame(-2063.68, 1607.993, 0.9721, -0.2344), N = new Frame(-2067.53, 1585.6, 0.2093, 0.9779), FOOT = 4.5, box = edged(0.008);
const WHITE = gloss(0xe9e9e5), LIME = of('render', 0xe4e0da), CEMENT = of('concrete', 0x8f8a80), OAK = of('boards', 0x3f3a34), DARK = of('render', 0x2a2724);
// Granite of every size squared roughly and laid in broad mortar: grey and tawny in the gables, darker on the side the rain comes from, small brown stuff in the low range.
const LAID = { high: [0.16, 0.34], long: [0.85, 2.1], slips: 0.5, joint: 0.034, out: 0.012, cell: 0.15, pale: 0.22, fit: true };
const GABLE = { worn: { ...LAID, tones: [0x7f776b, 0x8c806c, 0x716b61, 0x8f826c, 0x7a7165, 0x868076, 0x67625a, 0x8c7e68].map(lin), mortar: of('concrete', 0x878072), far: of('coursed', 0x807769) } };
const DARKER = { worn: { ...LAID, high: [0.13, 0.27], tones: [0x67625b, 0x736d64, 0x5b5751, 0x7c7467, 0x6a6257].map(lin), mortar: of('concrete', 0x6f6a62), far: of('coursed', 0x69645c) } };
const SMALL = { worn: { ...LAID, cell: 0.24, high: [0.08, 0.17], tones: [0x8a7964, 0x97866f, 0x7a6b59, 0xa39079, 0x84765f].map(lin), mortar: of('concrete', 0x8f8069), far: of('coursed', 0x8a7a65) } };
const OLD = { slate: [0x4d4a45, 0x58544d, 0x44423e, 0x625c52], growth: [0x777060, 0x86795a, 0x6b6656], thick: 0.02 }, NEWER = { slate: [0x3f4248, 0x484b52, 0x383b41, 0x50535a], growth: [0x6a6a62, 0x74736a], thick: 0.014 }, ORANGE = of('concrete', 0xb5762e);
const pane = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'plain', make: 'casement', paint: WHITE, frame: 0.06, deep: 0.1, sill: false, ...more }), twoLights = { style: { split: [0.5], grid: [1, 2] }, paint: WHITE, make: 'casement', deep: 0.1, sill: false };
// A wall of a house's own stone that runs out along o at u. holes give their places in o.
const along = (m, f, u, way, o0, o1, top, w, seed) => { const { g, s } = outward(f, u, way), line = typeof top === 'number' ? [[o0, top], [o1, top]] : top; laidWall(m, g, { u0: Math.min(s * o0, s * o1), u1: Math.max(s * o0, s * o1), y0: FOOT, top: line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]) }, w, s, seed); return { g, s }; };
// A slope that falls to one side of a ridge running back: from o0 to o1, off the ridge at u.
const side = (m, f, u, way, o0, o1, top, foot, how) => { const { g, s } = outward(f, u, way); slatePitch(m, g, { u0: Math.min(s * o0, s * o1), u1: Math.max(s * o0, s * o1), top: [0, top], foot, wide: 0.27, gauge: 0.19, fascia: DARK, high: 0.12, spout: WHITE, trough: false, ...how }); return { g, s }; };

// The two gables on the lane. The west block's ridge runs back by itself; the second one's dies into the long ridge behind.
const W = 3.974, W2 = 8.061, A = { u: 2.105, y: 10.715, west: 8.97, east: 9.188, back: -7.8 }, B = { u: 6.152, y: 10.823, east: 9.576 }, C = { o: -4.6, y: 10.823, front: [-1.7, 9.35], back: [-7.75, 9.45], end: 12.6 };
const KW = (A.y - A.west) / A.u, KB = (B.y - A.east) / (B.u - W), KE = (B.y - B.east) / (W2 - B.u), KN = (C.y - C.back[1]) / (C.o - C.back[0]);
const INNER = pane(0.55, 1.2, 5.95, 6.95); // the window behind the glass
function gables(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, win = { u0: 1.5, u1: 2.72, y0: 8.22, y1: 9.43, ...twoLights };
  laidWall(m, F, { u0: 0, u1: W, y0: FOOT, top: [[0, A.west - 0.05], [A.u, A.y - 0.05], [W, A.east - 0.05]] }, { ...GABLE, holes: some ? [win, INNER] : [] }, 1, 11); laidWall(m, F, { u0: W, u1: W2, o: 0.043, y0: FOOT, top: [[W, A.east - 0.05], [B.u, B.y - 0.05], [W2, B.east - 0.05]] }, { ...GABLE, holes: some ? [pane(5.55, 6.7, 8.3, 9.45, twoLights)] : [] }, 1, 12);
  if (some) m.box(F, W - 0.03, W + 0.02, -0.25, 0.041, FOOT, A.east - 0.03, GABLE.worn.far, { back: true }); // where the one stands a little before the other
  if (fine) for (const [a, b] of [[1.5, 2.72], [5.55, 6.7]]) { box(m, F, a - 0.13, b + 0.13, -0.05, a > 3 ? 0.07 : 0.03, 9.43, 9.53, OAK); box(m, F, a - 0.05, b + 0.05, -0.05, a > 3 ? 0.12 : 0.08, 8.15, 8.22, WHITE); }
  along(m, F, 0, -1, A.back, 0, A.west - 0.05, DARKER, 13); laidWall(m, F.back(0, 0), { u0: -W, u1: 0, o: -A.back, y0: FOOT, top: [[-W, A.east - 0.05], [-A.u, A.y - 0.05], [0, A.west - 0.05]] }, { look: DARKER.worn.far }, -1, 14);
  const w = side(m, F, A.u, -1, A.back - 0.06, 0.09, A.y, [A.u + 0.13, A.west - KW * 0.13], { kind: OLD, grown: lichen({ ridge: 0.5, all: 0.3, seed: 3 }), seed: 21, trough: true, fascia: WHITE, high: 0.1 }); side(m, F, A.u, 1, A.back - 0.06, 0.09, A.y, [W - A.u, A.east], { kind: OLD, grown: lichen({ ridge: 0.5, all: 0.3, seed: 5 }), seed: 22 });
  if (some) for (const [way, d, y] of [[-1, A.u + 0.13, A.west - KW * 0.13], [1, W - A.u, A.east]]) { const { g, s } = outward(F, A.u, way); vergeBed(m, g, s * 0.06, [[0, A.y], [d, y]], { w: 0.13, look: CEMENT, side: s }); }
  if (fine) ridge(m, w.g, Math.min(w.s * 0.08, w.s * A.back), Math.max(w.s * 0.08, w.s * A.back), 0, A.y + 0.05, KW, ORANGE, { r: 0.1, long: 0.42 });
  if (some) bentPipe(m, F, [[-0.16, A.back + 0.08, A.west - 0.2], [-0.07, A.back + 0.08, A.west - 0.42], [-0.07, A.back + 0.08, 4.9]], WHITE, 0.045);
  // the second gable: white boards up both slopes, and a roof newer than its neighbour's that ends against the long one
  const back = (y) => C.o - (B.y - y) / KN, v = outward(F, B.u, -1), low = { ...NEWER, wide: 0.26, gauge: 0.19, grown: lichen({ ridge: 0.05, all: 0.03, seed: 8 }) }; slopeByHeight(m, v.g, { top: [0, B.y], foot: [B.u - W, A.east], left: v.s > 0 ? (y) => Math.max(C.back[0], back(y)) : -0.16, right: v.s > 0 ? 0.16 : (y) => -Math.max(C.back[0], back(y)), ...low, seed: 31 });
  side(m, F, B.u, 1, C.o, 0.16, B.y, [W2 - B.u + 0.12, B.east - KE * 0.12], { kind: NEWER, grown: low.grown, seed: 32, trough: true });
  if (some) for (const [u, y] of [[W + 0.05, A.east + KB * 0.05], [W2 + 0.14, B.east - KE * 0.14]]) bargeBoard(m, F, [B.u, 0.17, B.y + 0.03], [u, 0.17, y + 0.03], [0, 1], WHITE, 0.2);
  if (near) { const q = outward(F, B.u, 1); ridge(m, q.g, Math.min(q.s * C.o, q.s * 0.14), Math.max(q.s * C.o, q.s * 0.14), 0, B.y + 0.05, KE, of('concrete', 0x4c4e52), { r: 0.09, long: 0.42 }); }
}

// The long roof behind, running east to a stack on its far gable: its heights are the survey's, its openings judged.
function long(m) {
  const some = m.level > 0.5, [s, e] = C.front, [n, k] = C.back, how = { ...NEWER, wide: 0.26, gauge: 0.19, grown: lichen({ ridge: 0.05, all: 0.03, seed: 9 }) }, sash = { grid: [2, 2], split: [] };
  laidWall(m, F, { u0: W2, u1: C.end, o: s, y0: FOOT, top: [[W2, e - 0.05], [C.end, e - 0.05]] }, { ...GABLE, holes: some ? evenWindows(C.end - W2, 5.1, 1.15, [0.85, 3.0], sash, 2.2).map((h) => ({ ...h, u0: h.u0 + W2, u1: h.u1 + W2, paint: WHITE })) : [] }, 1, 41); wallRear(m, F, { u0: W, u1: C.end, o: n, y0: FOOT, top: [[W, A.east + 0.1], [W + 0.3, k - 0.05], [C.end, k - 0.05]], look: DARKER.worn.far, seed: 42 });
  along(m, F, C.end, 1, n, s, [[n, k - 0.05], [C.o, C.y - 0.05], [s, e - 0.05]], { ...GABLE }, 43); along(m, F, W2, 1, s, 0.043, B.east - 0.05, GABLE, 44);
  const hip = (y) => B.u - (B.y - y) / KB, over = 0.14, ks = (C.y - e) / (s - C.o); slopeByHeight(m, F, { top: [C.o, C.y], foot: [n - over, k - KN * over], left: (y) => Math.max(W, hip(y)), right: C.end + 0.1, ...how, seed: 45 }); slatePitch(m, F, { u0: B.u, u1: C.end + 0.1, top: [C.o, C.y], foot: [s + over, e - ks * over], kind: NEWER, grown: how.grown, wide: 0.26, gauge: 0.19, seed: 46, fascia: WHITE, high: 0.14, spout: WHITE });
  if (m.level > 1) ridge(m, F, B.u, C.end - 0.85, C.o, C.y + 0.05, KN, of('concrete', 0x4c4e52), { r: 0.09, long: 0.42 }); if (some) for (const [o, y] of [[s + over, e - ks * over], [n - over, k - KN * over]]) bargeBoard(m, F, [C.end + 0.11, C.o, C.y + 0.03], [C.end + 0.11, o, y + 0.03], [1, 0], WHITE, 0.18);
  blockStack(m, F, C.end - 0.42, C.o, 0.72, 1.0, 9.6, 11.55, CEMENT); if (m.level > 1) { box(m, F, C.end - 0.83, C.end - 0.01, C.o - 0.55, C.o + 0.55, 11.5, 11.6, CEMENT); for (const o of [-0.24, 0.24]) turnedPot(m, F, C.end - 0.42, C.o + o, [[0.13, 11.58], [0.12, 11.66], [0.105, 11.92], [0.13, 11.94], [0.13, 11.99], [0.09, 11.99]], of('concrete', 0xa35a3c)); }
}

// The porch along the front: at its west end a glass roof on white bars over a wall of whitewashed blocks, then old slates on the same slope, which come further out. Under the glass the house's own wall is whitewashed.
const P = { u: -1.428, glass: 1.3, end: 8.2, top: 8.138, low: 6.965, out: 2.991, far: 4.05, sill: 6.95, foot: 5.0 }, KP = (P.top - P.low) / P.out, lean = (o) => P.top - KP * o;
function porch(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, { g, s } = outward(F, P.u, -1), X = (o) => s * o, span = (a, b) => [Math.min(X(a), X(b)), Math.max(X(a), X(b))], BLOCKS = of('render', 0xdfe0dc), SEAM = of('render', 0xb9bab5), GREYED = gloss(0xd6d6d0);
  m.wall(g, { u0: span(0, P.out)[0], u1: span(0, P.out)[1], y0: FOOT, top: span(0, P.out).map((u) => [u, P.sill]), look: BLOCKS }); m.wall(F.back(0, 0), { u0: 0, u1: -P.u, o: 0, y0: FOOT, top: [[0, P.top], [-P.u, P.top]], look: LIME });
  if (near) for (let i = 1; i < 10; i++) { const [a, b] = span(0, P.out), y = P.sill - i * 0.205; m.flat(g, [[a, 0.003, y - 0.006], [b, 0.003, y - 0.006], [b, 0.003, y + 0.006], [a, 0.003, y + 0.006]], [0, 1, 0], SEAM); for (let j = 0; j < 7; j++) { const o = 0.25 + j * 0.45 + (i % 2) * 0.22; if (o < P.out - 0.05) m.flat(g, [[X(o) - 0.004, 0.002, y], [X(o) + 0.004, 0.002, y], [X(o) + 0.004, 0.002, y + 0.2], [X(o) - 0.004, 0.002, y + 0.2]], [0, 1, 0], of('render', 0xcfd0cb)); } } // blocks laid in courses under the paint
  // the glazed end over it: studs up to the sloping top, old glass between them
  const studs = [0.05, 0.6, 1.0, 1.45, 1.8, 2.1, 2.4], ends = [...studs, P.out - 0.1]; m.flat(g, [[X(0), -0.04, P.sill], [X(P.out), -0.04, P.sill], [X(P.out), -0.04, lean(P.out)], [X(0), -0.04, lean(0)]], [0, 1, 0], gloss(0x5c645f, 'varnish'));
  if (fine) { for (let i = 1; i < ends.length; i++) { const [a, b] = [ends[i - 1], ends[i]]; m.flat(g, [[X(a), -0.03, P.sill], [X(b), -0.03, P.sill], [X(b), -0.03, lean(b) - 0.08], [X(a), -0.03, lean(a) - 0.08]], [0, 1, 0], gloss([0x4f5a50, 0x6b736c, 0x57604f, 0x747a74][i % 4], 'varnish')); } for (const o of studs) { const [a, b] = span(o - 0.035, o + 0.035); box(m, g, a, b, -0.07, 0.015, P.sill, lean(o) - 0.06, GREYED); } }
  if (some) { const [a, b] = span(0, P.out); box(m, g, a, b, -0.1, 0.05, P.sill - 0.05, P.sill + 0.03, GREYED); bargeBoard(m, g, [X(-0.02), 0.06, P.top + 0.02], [X(P.out + 0.03), 0.06, P.low + 0.02], [0, 1], WHITE, 0.13); }
  patchedGlass(m, F, { u0: P.u - 0.04, u1: P.glass, top: [0, P.top], foot: [P.out + 0.04, P.low - 0.015], pane: 0.39, look: WHITE, seed: 5 }); if (some) m.box(F, P.u - 0.04, P.glass, 0, 0.06, P.top, P.top + 0.09, CEMENT, { under: true });
  // the open front under its gutter, and what shows behind it
  if (some) { box(m, F, P.u, P.glass, P.out - 0.12, P.out - 0.02, P.low - 0.15, P.low - 0.02, WHITE); m.box(F, P.u - 0.06, P.glass, P.out + 0.04, P.out + 0.14, P.low - 0.09, P.low - 0.01, WHITE, { under: true, back: true }); for (const u of [-1.38, -0.92, 0.02, 0.62, 1.24]) box(m, F, u - 0.045, u + 0.045, P.out - 0.12, P.out - 0.03, FOOT, P.low - 0.1, WHITE); }
  m.wall(F, { u0: P.u + 0.1, u1: P.glass, o: 0.07, y0: FOOT, top: [[P.u + 0.1, P.top - 0.08], [P.glass, P.top - 0.08]], look: LIME, holes: fine ? [{ ...INNER, style: null, deep: 0.08 }] : [] }); m.flat(F, [[P.u, 0, P.foot + 0.06], [P.glass, 0, P.foot + 0.06], [P.glass, P.out, P.foot + 0.06], [P.u, P.out, P.foot + 0.06]], [0, 0, 1], of('concrete', 0x8d877d));
  // the slated part
  const q = [pane(2.4, 3.3, 5.75, 6.3), pane(6.6, 7.5, 5.75, 6.3)], front = lean(P.far) - 0.04; m.wall(F, { u0: P.glass, u1: P.end, o: P.far - 0.1, y0: FOOT, top: [[P.glass, front], [P.end, front]], look: LIME, holes: some ? q : [] }); for (const [u, way] of [[P.glass, -1], [P.end, 1]]) { const t = outward(F, u, way), at = [[0, P.top - 0.06], [P.far - 0.1, front]].map(([o, y]) => [t.s * o, y]).sort((a, b) => a[0] - b[0]); m.wall(t.g, { u0: at[0][0], u1: at[1][0], y0: FOOT, top: at, look: LIME }); }
  slatePitch(m, F, { u0: P.glass + 0.02, u1: P.end + 0.1, top: [0, P.top], foot: [P.far + 0.05, lean(P.far + 0.05)], kind: OLD, grown: lichen({ ridge: 0.1, all: 0.35, seed: 12 }), seed: 51, fascia: WHITE, high: 0.12, spout: WHITE }); if (some) { m.flat(F, [[P.glass - 0.08, 0, P.top + 0.06], [P.glass + 0.08, 0, P.top + 0.06], [P.glass + 0.08, P.out + 0.05, lean(P.out + 0.05) + 0.06], [P.glass - 0.08, P.out + 0.05, lean(P.out + 0.05) + 0.06]], [0, KP, 1], WHITE); m.flat(F, [[P.glass - 0.08, 0, P.top - 0.02], [P.glass - 0.08, P.out + 0.05, lean(P.out + 0.05) - 0.02], [P.glass - 0.08, P.out + 0.05, lean(P.out + 0.05) + 0.06], [P.glass - 0.08, 0, P.top + 0.06]], [-1, 0, 0], WHITE); }
}

// The low buildings behind, round a yard roofed over: the first, along the lane side, has a hipped north end grown orange; the rest are roofs the survey gives, on plain walls.
const E = { eave: 6.66, top: 8.289, in: 2.496, L: 15.0, back: -4.9 }, KR = (E.top - E.eave) / E.in;
function low(m) {
  const some = m.level > 0.5, fine = m.level > 1, f = N, holes = [pane(2.75, 3.6, 4.7, 6.12, { style: 'door', leaf: 'boards', paint: gloss(0x3a3a38, 'grey'), frame: WHITE, step: false, deep: 0.14 }), pane(7.45, 8.55, 5.3, 6.38, twoLights)];
  laidWall(m, f, { u0: 0, u1: E.L, y0: FOOT, top: [[0, E.eave - 0.05], [E.L, E.eave - 0.05]] }, { ...SMALL, holes: some ? holes : [] }, 1, 61); if (fine) { box(m, f, 2.25, 2.72, 0.0, 0.06, 4.7, 6.1, WHITE); box(m, f, 7.38, 8.62, -0.06, 0.09, 5.23, 5.3, WHITE); }
  along(m, f, 0, -1, E.back, 0, E.eave - 0.05, SMALL, 62);
  const o = 0.14, e = E.eave - KR * o, inn = (y) => ((y - e) / (E.top - e)) * (E.in + o) - o, kind = { ...NEWER, wide: 0.27, gauge: 0.2, grown: lichen({ ridge: 0.05, all: 0.04, seed: 14 }) };
  slopeByHeight(m, f, { top: [-E.in, E.top], foot: [o, e], left: inn, right: E.L, ...kind, seed: 63 }); slopeByHeight(m, f, { top: [-E.in, E.top], foot: [E.back, E.top - 0.6 * (-E.in - E.back)], left: inn, right: E.L, ...kind, seed: 64 }); const q = outward(f, 0, -1); const back = (y) => E.back + ((y - e) / (E.top - e)) * (-E.in - E.back), fore = (y) => -inn(y); slopeByHeight(m, q.g, { top: [-E.in, E.top], foot: [o, e], left: q.s > 0 ? back : (y) => -fore(y), right: q.s > 0 ? fore : (y) => -back(y), ...kind, seed: 65 });
  if (fine) { const a = f.at(-o, o, e + 0.05), b = f.at(E.in, -E.in, E.top + 0.05), n = m.level > 2 ? 9 : 2, mixd = (t) => a.map((v, i) => v + (b[i] - v) * t); for (let i = 0; i < n; i++) m.mesh.bar(mixd(i / n + 0.004), mixd((i + 1) / n), 0.075 + 0.012 * (i % 2), of('concrete', [0xb97a2c, 0xa86a28, 0xc58a3c][i % 3]), 7); ridge(m, f, E.in, E.L, -E.in, E.top + 0.05, KR, of('concrete', 0x6b6558), { r: 0.1, long: 0.42 }); }
  if (some) m.box(f, -o, E.L - 0.1, o, o + 0.11, e - 0.07, e + 0.02, WHITE, { under: true, back: true });
  // the roofs beyond, each from its ridge to the valleys beside it
  const Z = -16.2, rows = [[0.7, 7.05, 3.6, 8.1, 6.3, 7.2], [6.3, 7.2, 10.1, 8.0, 12.7, 7.25]], PLAIN = { ...DARKER.worn.far }; for (const [i, [a, p, r, y, b, z]] of rows.entries()) for (const [t, h] of [[a, p], [b, z]]) side(m, f, r, Math.sign(t - r), Z, -E.in - 0.9, y, [Math.abs(t - r), h], { kind: NEWER, grown: kind.grown, seed: 71 + i * 2 + (t > r), high: 0.05 });
  m.wall(f, { u0: 0.7, u1: 6.3, o: -E.in - 0.9, y0: 6.4, top: [[0.7, 7.0], [3.6, 8.05], [6.3, 7.15]], look: PLAIN }); along(m, f, 0.72, -1, Z, -E.in - 0.9, 7.0, { look: PLAIN }, 70); m.wall(f.back(0, 0), { u0: -12.7, u1: -0.7, o: -Z, y0: FOOT, top: [[-12.7, 7.2], [-10.1, 7.95], [-6.3, 7.15], [-3.6, 8.05], [-0.7, 7.0]], look: PLAIN });
  m.box(f, 6.5, E.L, -20.6, Z + 0.02, FOOT, 7.2, PLAIN, { back: true }); m.box(f, 12.7, E.L, Z, E.back, FOOT, 7.2, PLAIN, { back: true }); for (const [a, b, c, d] of [[6.4, E.L, -20.7, Z + 0.1], [12.6, E.L, Z, E.back]]) m.box(f, a, b, c, d, 7.2, 7.28, of('concrete', 0x5d5b57), { under: true, back: true });
  // a last low roof from the long house's far gable to the next house
  const V = { u0: C.end, u1: 19.0, o: -4.6, y: 8.05, s: [-2.3, 6.8], n: [-7.2, 7.2] }; m.wall(F, { u0: V.u0, u1: V.u1, o: V.s[0], y0: FOOT, top: [[V.u0, V.s[1]], [V.u1, V.s[1]]], look: GABLE.worn.far, holes: some ? [pane(14.3, 15.2, 5.6, 6.5), pane(17.0, 17.9, 5.0, 6.7, { style: 'door', leaf: 'boards', paint: gloss(0x3f5a52), frame: WHITE })] : [] });
  for (const [o2, y2] of [V.s, V.n]) slatePitch(m, F, { u0: V.u0, u1: V.u1, top: [V.o, V.y], foot: [o2 + Math.sign(o2 - V.o) * 0.12, y2], kind: NEWER, grown: kind.grown, seed: 81 + o2, trough: o2 > -4, fascia: WHITE, high: 0.1, spout: WHITE }); along(m, F, V.u1, 1, V.n[0], V.s[0], [[V.n[0], V.n[1] - 0.05], [V.o, V.y - 0.05], [V.s[0], V.s[1] - 0.05]], { look: GABLE.worn.far }, 84);
}
// The way in: a great pier with a slab and a stepped cap on it and a round boulder on top, a lesser one with an egg of granite, a letter box let into its face, and the wall that runs on behind the bush.
const STONES = [0x8d8373, 0x9b907e, 0x7d7465, 0xa69a86].map(lin), MOSSY = of('concrete', 0x5d5a3a), TOPS = of('concrete', 0x77716a);
const ball = (m, f, u, o, y, w, h, tone) => grainedStone(m, f, (a, t) => { const r = (w / 2) * Math.sin(Math.PI * t) ** 0.9 * (1 + 0.03 * Math.sin(a * 3 + t * 5)); return [u + Math.cos(a) * r, y + (h * (1 - Math.cos(Math.PI * t))) / 2, o + Math.sin(a) * r]; }, m.level > 2 ? 22 : 8, m.level > 2 ? 14 : 5, tone, 3, 0.003);
function gate(m) {
  const near = m.level > 2, a = turnedAt(F, -1.87, 3.2, 0.62), b = turnedAt(F, -2.72, -0.42, 0.33), wall = { worn: { ...LAID, pale: 0.85, tones: [0x8f8678, 0xa39a8a, 0x7b7366, 0xb0a796].map(lin), mortar: of('concrete', 0xa09786), far: of('coursed', 0x948b7d) } };
  for (const [f, w, top, seed] of [[a, 0.33, 5.9, 91], [b, 0.25, 5.68, 95]]) for (const [g, k] of [[f, 0], [f.back(0, 0), 1], [outward(f, 0, 1).g, 2], [outward(f, 0, -1).g, 3]]) laidWall(m, g, { u0: -w, u1: w, o: w, y0: 4.7, top: [[-w, top], [w, top]] }, near || k < 4 ? wall : { look: TOPS }, 1, seed + k);
  const slab = edged(0.025); slab(m, a, -0.43, 0.43, -0.4, 0.4, 5.89, 6.2, TOPS); slab(m, a, -0.34, 0.36, -0.33, 0.33, 6.2, 6.34, near ? MOSSY : TOPS); ball(m, a, 0.02, 0, 6.31, 0.36, 0.33, STONES[3]);
  slab(m, b, -0.36, 0.36, -0.34, 0.34, 5.68, 5.87, of('concrete', 0x9a9183)); ball(m, b, 0, 0.02, 5.85, 0.45, 0.29, lin(0xb39a7c)); if (m.level > 1) { box(m, b, -0.02, 0.2, 0.24, 0.3, 5.2, 5.56, gloss(0x1f2123, 'black')); box(m, b, 0.02, 0.16, 0.29, 0.31, 5.47, 5.5, gloss(0x4b4e50, 'grey')); }
  const line = [[-1.5, 3.5], [0.3, 4.9], [3.0, 6.3]]; for (let i = 1; i < line.length; i++) { const [[p, q], [r, t]] = [line[i - 1], line[i]], [A, B] = [F.at(p, q, 0), F.at(r, t, 0)], g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); for (const [h, s] of [[g, 1], [g.back(0, 0), -1]]) laidWall(m, h, { u0: s > 0 ? 0 : -L, u1: s > 0 ? L : 0, o: 0.2, y0: 4.7, top: [[s > 0 ? 0 : -L, 5.95], [s > 0 ? L : 0, 5.95]] }, wall, 1, 101 + i); slab(m, g, 0, L, -0.22, 0.22, 5.94, 6.02, TOPS); }
}

// The yellow-green shrub against the west wall, the bank of flowers and low bushes by the low range, and the great dark bush between the porch and the lane.
const SHADE = of('render', 0x141b10), LOQUAT = [0x6c8234, 0x5a742e, 0x8a9a42, 0x4c6628, 0x3e5622, 0x9aa04c].map((c) => of('render', c)), GLOSSY = [0x2c3a22, 0x35472a, 0x243020, 0x42522e, 0x4d5a36, 0x3b4a2c].map((c) => of('render', c)), GREENER = [0x5a7432, 0x6b853a, 0x4b642c, 0x7c8f48].map((c) => of('render', c)), PINK = [0xc86aa8, 0xb9559a, 0xd98abf].map((c) => of('render', c));
function garden(m) {
  const at = (u, o, y = 5) => { const [x, , z] = F.at(u, o, 0); return [x, z, y]; };
  leafMound(m, at(-0.62, -3.5, 4.95), 0.62, 2.35, { looks: LOQUAT, afar: LOQUAT.slice(1, 4), many: 520, size: 0.13, core: 0.72, loose: 1.8, seed: 3 }); leafMound(m, at(-0.66, -4.5, 4.95), 0.62, 1.9, { looks: LOQUAT, afar: LOQUAT.slice(1, 4), many: 480, size: 0.13, core: 0.72, loose: 1.8, seed: 4 });
  for (const [u, o, y, r, h, seed] of [[-1.72, 4.75, 5.0, 0.55, 1.75, 11], [-1.05, 5.05, 5.0, 0.8, 2.75, 12], [-0.45, 5.35, 5.0, 1.0, 3.6, 17], [0.5, 5.5, 5.0, 1.0, 3.9, 18], [1.5, 6.0, 5.0, 1.3, 4.2, 13], [2.9, 6.3, 5.0, 1.5, 4.5, 14], [4.7, 6.3, 5.0, 1.6, 4.0, 15], [6.6, 6.2, 5.0, 1.4, 3.0, 16]]) leafMound(m, at(u, o, y), r, h, { looks: GLOSSY, many: u > 1 ? 1000 : 1700, size: 0.066, core: 0.7, loose: 2, inside: SHADE, afar: GLOSSY.slice(0, 4), seed });
  oldTree(m, F, { stems: [[[1.6, 6.8, 5, 0.14], [1.2, 6.6, 7, 0.1], [0.6, 6.2, 8.6, 0.06], [-0.3, 5.8, 9.4, 0.025]], [[1.2, 6.6, 7.2, 0.06], [0.3, 5.8, 7.9, 0.035], [-0.3, 5.3, 8.3, 0.015]], [[0.9, 6.4, 7.8, 0.06], [-0.3, 6.1, 8.9, 0.035], [-1.2, 5.8, 9.2, 0.014]], [[1.0, 6.2, 6.4, 0.05], [0.0, 5.3, 6.9, 0.03], [-0.5, 4.9, 7.2, 0.012]]], twigs: 2, reach: 0.6, up: 0.25, from: 0.35, every: 0.34, leaves: 15, leaf: 0.085, looks: GLOSSY, bark: 0x4a4238, seed: 17 });
  // across the lane, a tree whose round leaves hang into the picture
  oldTree(m, F, { stems: [[[-8.2, 6.2, 5.2, 0.15], [-7.7, 6.2, 6.8, 0.12], [-6.9, 6.3, 7.8, 0.07], [-5.7, 6.4, 8.2, 0.02]], [[-7.7, 6.2, 6.8, 0.06], [-6.6, 6.0, 7.2, 0.04], [-5.75, 5.9, 7.3, 0.014]], [[-7.8, 6.1, 6.2, 0.05], [-6.7, 5.8, 6.4, 0.03], [-5.9, 5.6, 6.5, 0.012]]], twigs: 2, reach: 0.55, up: 0.1, from: 0.35, every: 0.34, leaves: 12, leaf: 0.095, looks: GLOSSY, bark: 0x4f473c, seed: 19 });
  for (const [u, o, r, h, flowers, seed] of [[-3.3, -7.2, 0.75, 1.05, 0.55, 21], [-2.5, -7.9, 0.7, 1.0, 0.5, 22], [-4.2, -6.4, 0.8, 0.95, 0.4, 23], [-2.3, -6.1, 0.8, 0.95, 0, 24], [-3.1, -5.0, 0.7, 0.7, 0, 25]]) leafMound(m, at(u, o, 4.95), r, h, { looks: GREENER, flowers, flower: PINK, many: 900, size: 0.07, petal: 0.05, seed });
  if (m.level > 2) grow(m, 'lowertownfarm');
}

export const LOWER_TOWN_FARM = { 234156420: built(gables, long, porch, low, gate, garden) };
