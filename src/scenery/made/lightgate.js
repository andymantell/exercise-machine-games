// The two low houses by the lighthouse gate, St Agnes, with the gate, its piers and the garden's stone walls.
// Read from P1086, P1637, P1673 (its west window, close), P252, P1192 and P631, with P88 from the air; solved together with the lighthouse and the laser survey. Heights over mean sea level.
// A: the house towards the lane, once the reading room: u along its south-west front from the west corner, o out of it. B: the one the gate hangs beside, u along its blind south-east wall from the south corner.
// P252 (1995) and P1637 show A bare grey; in P88, the newest, its link and right half are painted white, so they are white here. B's garden side is from P88 alone.
// Judged: A's south-east end, white like its front (grey in 1995), its back windows' bars, rooms; B's garden lights and doors; how the yard's walls go; the stone heap's length.
import { block, boulder, chance, corrugated, gutter, pipe } from '../kit.js';
import { Frame, Maker } from '../parts.js';
import { granite, lichen, oldBoards, slated } from '../recipes.js';
import { OLD_RUBBLE as OLD } from '../kit/walls.js';
import { gloss, hexes as hues, of } from '../kit/basics.js';
import { grow } from '../kit/planting.js';
import { octagon } from '../kit/chimneys.js';

const A = new Frame(-1959.6, 1831.01, 0.7886, 0.6149), B = new Frame(-1961.37, 1827.14, 0.6163, -0.7875), LOW = 26.4;
const PAINT = of('render', 0xeae7dc), WHITE = gloss(0xeceae2), WORN = gloss(0xd9d6cb), CEMENT = of('render', 0x8c8b86), CAST = of('concrete', 0x99968c), MORTAR = of('concrete', 0x8b8880), IRON = gloss(0x3a3b3c, 'black'), RUSTY = of('render', 0xa79a8a), SOFFIT = of('concrete', 0x5a5751), STEMS = [0x6d5f50, 0x8a7a68].map((c) => of('concrete', c));
// A's west half: rough stones under what is left of old render; B's: thin brown rubble brought to rough courses, in pale pointing; the garden wall: bigger, darker stones set in broad white mortar.
const WEST = { ...OLD, tones: hues([0x7a7068, 0x837972, 0x6e655d, 0x8d837a, 0x68605a, 0x86796e]), look: of('rubble', 0x8a7f73), mortar: of('concrete', 0x968a7b), high: [0.08, 0.22], long: [0.1, 0.36], joint: 0.004, rag: 0.034, swell: 0.02, split: 0.5, rough: 0.02, vary: 0.26 };
const BROWN = { ...OLD, tones: hues([0x917f6b, 0x9e8c77, 0x847462, 0xa8967f, 0x8c7b67, 0x988671, 0x8f7f73]), look: of('coursed', 0x8f8373), mortar: of('concrete', 0xaaa08d), high: [0.08, 0.19], long: [0.12, 0.42], joint: 0.005, rag: 0.028, swell: 0.012, split: 0.4, vary: 0.24 };
const FIELD = { ...OLD, tones: hues([0x6f665b, 0x7c7265, 0x665d53, 0x877b6b, 0x5e574f]), look: of('rubble', 0x8a8377), mortar: of('concrete', 0x9f988a), high: [0.1, 0.25], long: [0.12, 0.42], joint: 0.006, rag: 0.026, swell: 0.02, split: 0.35, vary: 0.28 };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.085, deep: 0.16, sill: false, ajar: false, ...more });
const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.01, back: true }) : m.box(f, ...q, { under: true, back: true })), stones = (m, how, seed) => (g, w) => granite(m, g, w, 'coursed', { ...how, seed });

// The four walls of a plain block from (u0, o0) to (u1, o1), o0 its front, as frames of their own: s along each from its left end as seen from outside, 0 where u or o is 0.
const four = (f, u0, u1, o0, o1) => ({ front: [new Frame(...pick(f.at(0, o0, 0)), ...f.t), u0, u1], right: [f.across(u1, 0, 1), -o0, -o1], back: [f.back(0, o1), -u1, -u0], left: [f.across(u0, 0, -1), o1, o0] });
const pick = ([x, , z]) => [x, z];
// A hipped roof over such a block. R: its ridge from one end to the other as [u, o]; what lies along the hips; sides: those to be drawn, each with the eave it may have of its own.
function hipped(m, f, { u0, u1, o0, o1, R, top, eave, over = 0.16, slate, growth, grown, wide = 0.34, gauge = 0.24, seed = 1, sides = ['front', 'right', 'back', 'left'], fascia, hips = MORTAR }) {
  const F = four(f, u0, u1, o0, o1), S = { front: ([u, o]) => [u, o - o0], right: ([u, o]) => [-o, u - u1], back: ([u, o]) => [-u, o1 - o], left: ([u, o]) => [o, u0 - u] }, some = m.level > 0.5;
  sides.forEach((name, i) => {
    const [g, a, b] = F[name], P = R.map(S[name]).sort((p, q) => p[0] - q[0]), d = Math.max(...P.map((p) => p[1])), Q = P.filter((p) => p[1] > d - 1e-3), fall = (top - eave) / -d, y = eave - over * fall, run = Math.hypot(over - d, top - y), L = [Q[0][0], a - over], Z = [Q.at(-1)[0], b + over];
    slated(m, g, { left: (v) => L[0] + ((L[1] - L[0]) * v) / run, right: (v) => Z[0] + ((Z[1] - Z[0]) * v) / run, top: [d, top], foot: [over, y], slate, growth, grown: grown ?? lichen({ ridge: 0.2, all: 0.1 }), wide, gauge, seed: seed + i * 7 });
    if (some) { m.flat(g, [[L[1], over, y - 0.04], [Z[1], over, y - 0.04], [b, 0, eave - 0.05], [a, 0, eave - 0.05]], [0, 0, -1], SOFFIT); if (fascia) box(m, g, a - over + 0.01, b + over - 0.01, over - 0.06, over - 0.02, y - 0.15, y + 0.01, fascia); if (fascia && m.level > 2) gutter(m, g, a - over, b + over, over - 0.02, y + 0.0, fascia); }
    if (m.level > 1) for (const [p, q] of [[Q[0][0], a - over], ...(Q.length > 1 || i % 2 === 0 ? [[Q.at(-1)[0], b + over]] : [[Q[0][0], b + over]])]) m.mesh.bar(g.at(p, d, top + 0.025), g.at(q, over, y + 0.035), 0.055, hips, m.level > 2 ? 6 : 4);
  });
  if (m.level > 1) { const [p, q] = R, l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / 0.45)); for (let i = 0; i < n; i++) { const at = (t) => f.at(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, top + 0.03 + 0.008 * chance(i + seed)); m.mesh.bar(at(i / n + 0.004), at((i + 1) / n - 0.004), 0.085, { ...hips, color: hips.color.map((v) => v * (0.88 + 0.2 * chance(i * 3 + seed))) }, m.level > 2 ? 9 : 5); } }
}

// ---- A
function readingRoom(m) {
  const f = A, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, E = 29.84, D = -6, a = 4.92, b = 6.7, L = 13.09, BIG = { slate: [0x77767c, 0x808086, 0x6d6c72, 0x8a898d], growth: [0x8f8a70, 0x867f68], wide: 0.42, gauge: 0.27 };
  // the west half
  const west = sash(2.1, 3.2, 28.15, 29.35, { paint: WORN, frame: 0.1, deep: 0.22 }), wb = sash(-1.8, -0.9, 28.55, 29.5), W = four(f, 0, a, 0, D);
  stones(m, WEST, 3)(W.front[0], { u0: 0, u1: a, y0: LOW, top: [[0, E], [a, E]], holes: [west] }); stones(m, WEST, 4)(W.left[0], { u0: D, u1: 0, y0: LOW, top: [[D, E], [0, E]] }); stones(m, WEST, 5)(W.back[0], { u0: -a, u1: 0, y0: LOW, top: [[-a, E], [0, E]], holes: [wb] }); m.wall(W.right[0], { u0: 0, u1: -D, y0: 28.9, top: [[0, E], [-D, E]], look: CEMENT });
  hipped(m, f, { u0: 0, u1: a, o0: 0, o1: D, R: [[a / 2, -1.86], [a / 2, D + 1.86]], top: 31.62, eave: E, ...BIG, grown: lichen({ ridge: 0.45, all: 0.1, seed: 3 }), seed: 11, fascia: null });
  if (fine) { // the window's reveals and a cement edge round it; patches of old render that still hold
    for (const [u, s] of [[2.1, 1], [3.2, -1]]) m.flat(f, [[u + s * 0.004, 0.02, 28.15], [u + s * 0.004, -0.22, 28.15], [u + s * 0.004, -0.22, 29.35], [u + s * 0.004, 0.02, 29.35]], [s, 0, 0], CEMENT); box(m, f, 1.98, 2.1, -0.05, 0.02, 28.05, 29.4, CEMENT); box(m, f, 2.0, 3.3, -0.05, 0.035, 29.35, 29.5, CEMENT); box(m, f, 1.95, 3.3, -0.2, 0.07, 28.05, 28.15, CAST); box(m, f, 2.02, 3.24, 0.0, 0.05, E - 0.16, E - 0.04, of('concrete', 0x5b544b));
    for (let i = 0; i < (near ? 60 : 14); i++) { const u = 0.15 + 4.6 * chance(i * 3.1), y = 27.3 + 2.4 * chance(i * 7.7), r = 0.08 + 0.26 * chance(i * 5.3); if (u > 1.8 - r && u < 3.4 + r && y > 27.9 - r) continue; const n = 9; m.flat(f, Array.from({ length: n }, (_, k) => { const t = (k / n) * 6.283, q = r * (0.7 + 0.5 * chance(i * 9 + k)); return [Math.min(a - 0.02, Math.max(0.02, u + q * Math.cos(t))), 0.022 + 0.004 * chance(i), y + q * 0.8 * Math.sin(t)]; }), [0, 1, 0], of('render', [0x8f877e, 0x837b73, 0x989088][i % 3])); }
  }
  if (near) for (let i = 0; i < 46; i++) { // the bare stems of a dead creeper, up under the eave right of the window
    let u = 2.9 + 1.9 * chance(i * 3.3), y = 28.9 + 0.8 * chance(i * 5.9), d = 6.283 * chance(i * 7.1); for (let k = 0; k < 6; k++) { const v = Math.max(3.36, Math.min(4.88, u + 0.13 * Math.cos(d))), z = Math.min(29.72, y + 0.1 * Math.sin(d) + 0.02); m.mesh.bar(f.at(Math.max(3.36, u), 0.035 + 0.02 * chance(i + k), y), f.at(v, 0.035 + 0.02 * chance(i + k + 1), z), 0.005 - k * 0.0005, STEMS[i % 2], 3); u = v; y = z; d += 1.1 * (chance(i * 2.3 + k) - 0.5); } }
  if (near) ornaments(m, f, 2.1, 3.2, 28.15, 29.35, -0.22);
  // the link between, lower, with its boarded door and the big light in its roof
  const e = 29.24, r = 30.35, fall = (r - e) / 3, door = { u0: 5.4, u1: 6.35, y0: 27.15, y1: 29.05, style: null, deep: 0.12, sill: false };
  m.wall(f, { u0: a, u1: b, y0: LOW, top: [[a, e], [b, e]], look: PAINT, holes: [door] }); m.wall(f.back(0, D), { u0: -b, u1: -a, y0: LOW, top: [[-b, e], [-a, e]], look: CEMENT });
  m.flat(f, [[5.4, -0.12, 27.15], [6.35, -0.12, 27.15], [6.35, -0.12, 29.05], [5.4, -0.12, 29.05]], [0, 1, 0], WORN); if (fine) { oldBoards(m, f, { u0: 5.5, u1: 6.25, o: -0.11, y0: 27.2, y1: 28.95, way: 'y', wide: 0.125, wood: [0xdedbd0, 0xd3cfc3, 0xe4e1d7, 0xc9c4b6], nails: false, loose: 0.5, seed: 4 }); for (const [p, q] of [[5.36, 5.5], [6.25, 6.4]]) box(m, f, p, q, -0.12, 0.02, 27.12, 29.1, WORN); box(m, f, 5.36, 6.4, -0.12, 0.02, 28.95, 29.12, WORN); box(m, f, 5.3, 6.45, -0.1, 0.14, 27.0, 27.14, CAST); }
  for (const s of [1, -1]) slated(m, f, { left: () => a, right: () => b, top: [-3, r], foot: [s > 0 ? 0.16 : D - 0.16, e - 0.16 * fall], ...BIG, slate: [0x5f6067, 0x6a6b71, 0x55565c], grown: lichen({ ridge: 0.1, all: 0.08 }), seed: 20 + s }); if (fine) m.mesh.bar(f.at(a - 0.8, -3, r + 0.02), f.at(b + 1.2, -3, r + 0.02), 0.07, MORTAR, 7);
  if (some) { const Y = (o) => r - fall * Math.abs(o + 3), slope = (p, q, c, d, t, l) => block(m, f, p, q, c, d, 0.02, t, l, { back: true, way: ([u, o, y]) => [u, o, Y(o) + y] }); if (fine) slope(5.18, 6.22, -2.55, -0.75, 0.11, gloss(0xb9bcbc)); m.flat(f, [[5.24, -2.48, Y(-2.48) + 0.125], [6.16, -2.48, Y(-2.48) + 0.125], [6.16, -0.82, Y(-0.82) + 0.125], [5.24, -0.82, Y(-0.82) + 0.125]], [0, 0, 1], gloss(0xc3ced6)); if (fine) for (const u of [5.55, 5.86]) slope(u - 0.012, u + 0.012, -2.5, -0.8, 0.14, WHITE); }
  if (near) gutter(m, f, a - 0.1, b + 0.1, 0.12, e - 0.03, RUSTY); if (fine) { box(m, f, a, b, 0, 0.12, e - 0.2, e - 0.06, WORN); pipe(m, f, 6.8, 0, 27.2, 29.0, IRON); }
  // the right half
  const bars = { style: { split: [], grid: [3, 2] } }, front = [[8.2, 9.1], [10.65, 11.6]].map(([p, q]) => sash(p, q, 28.4, 29.6, bars)), end = sash(2.6, 3.6, 28.1, 29.45, bars), rear = [[-12.1, -11.1], [-9.2, -8.3]].map(([p, q]) => sash(p, q, 28.3, 29.5, bars)), R = four(f, b, L, 0, D);
  m.wall(R.front[0], { u0: b, u1: L, y0: LOW, top: [[b, E], [L, E]], look: PAINT, holes: front }); m.wall(R.right[0], { u0: 0, u1: -D, y0: LOW, top: [[0, E], [-D, E]], look: PAINT, holes: [end] }); m.wall(R.back[0], { u0: -L, u1: -b, y0: LOW, top: [[-L, E], [-b, E]], look: CEMENT, holes: rear }); m.wall(R.left[0], { u0: D, u1: 0, y0: 28.9, top: [[D, E], [0, E]], look: CEMENT });
  if (fine) for (const [g, hs] of [[R.front[0], front], [R.right[0], [end]], [R.back[0], rear]]) for (const h of hs) box(m, g, h.u0 - 0.07, h.u1 + 0.07, -0.12, 0.07, h.y0 - 0.1, h.y0, WHITE);
  hipped(m, f, { u0: b, u1: L, o0: 0, o1: D, R: [[9.37, -3], [10.42, -3]], top: 32.08, eave: E, slate: [0x6b6a6d, 0x757477, 0x615f63, 0x7f7c7b], growth: [0x8f8468, 0x9c8a5c], grown: lichen({ ridge: 0.35, all: 0.12, seed: 6 }), wide: 0.34, gauge: 0.23, seed: 31, fascia: gloss(0x4a4b4d) });
  // the square stack at the back: bare cement, a course round it and a flat cap
  box(m, f, 6.85, 7.75, -6.05, -5.55, 29.2, 31.84, CEMENT); if (some) { box(m, f, 6.8, 7.8, -6.1, -5.5, 31.6, 31.68, CEMENT); box(m, f, 6.79, 7.81, -6.11, -5.49, 31.82, 32.1, CAST); }
}
// On the sashes of the west window: a white china horse and a collecting box in the shape of a lifeboat (P1673), each in low relief before the glass.
function ornaments(m, f, u0, u1, y0, y1, back) {
  const at = (pts, o, dy, du, s, look) => { const p = pts.map(([u, y]) => [du + u * s, o, dy + y * s]); for (let i = 1; i < p.length - 1; i++) m.flat(f, [p[0], p[i], p[i + 1]], [0, 1, 0], look); }, o = back + 0.012, mid = (y0 + y1) / 2 + 0.03, HORSE = gloss(0xe8eaea), P = (...q) => at(...q);
  for (const part of [[[0.02, 0.42], [0.3, 0.38], [0.42, 0.48], [0.44, 0.62], [0.3, 0.66], [0.06, 0.64], [0, 0.55]], [[0.34, 0.5], [0.44, 0.52], [0.58, 0.86], [0.5, 0.92]], [[0.5, 0.86], [0.7, 0.76], [0.72, 0.82], [0.57, 0.95], [0.5, 0.94]], [[0.54, 0.92], [0.57, 0.93], [0.56, 1.0]], [[0.0, 0.5], [0.08, 0.44], [0.1, 0], [0.05, 0]], [[0.08, 0.44], [0.14, 0.42], [0.17, 0.02], [0.13, 0.02]], [[0.28, 0.42], [0.35, 0.42], [0.31, 0], [0.26, 0]], [[0.37, 0.44], [0.44, 0.5], [0.47, 0.02], [0.43, 0.02]], [[-0.02, 0.56], [0.03, 0.6], [0.0, 0.2], [-0.04, 0.2]]]) P(part, o, mid, u0 + 0.13, 0.24, HORSE);
  const u = u0 + 0.16, y = y0 + 0.1; P([[0.08, 0], [0.8, 0], [1.0, 0.16], [0.02, 0.16]], o, y, u, 0.34, gloss(0x1f2c6a)); P([[0.02, 0.16], [1.0, 0.16], [1.03, 0.32], [0.0, 0.3]], o, y, u, 0.34, gloss(0xe9e6dc)); P([[0, 0.29], [1.03, 0.31], [1.03, 0.34], [0, 0.32]], o + 0.002, y, u, 0.34, gloss(0xb3202a)); P([[0.0, 0.32], [0.18, 0.32], [0.14, 0.42], [0.02, 0.42]], o, y, u, 0.34, gloss(0xe9e6dc)); P([[0.8, 0.34], [1.03, 0.34], [1.02, 0.41], [0.86, 0.41]], o, y, u, 0.34, gloss(0xe9e6dc)); P([[0.18, 0.32], [0.8, 0.34], [0.78, 0.38], [0.2, 0.37]], o, y, u, 0.34, gloss(0x27357a));
}

// ---- B
const BL = 8.35, BD = -4.52, BE = 30.5, BT = 32.22, BM = -2.44;
// The stacks: a broad foot of stone on the wall's end, a course, a shaft of eight sides, a cap and a small metal cowl.
function agedStack(m, u, o, w, y0, y1, top, seed, foot) {
  const f = B, look = of('concrete', 0x86826f), some = m.level > 0.5; box(m, f, u - w / 2, u + w / 2, o - w / 2, o + w / 2, y0, some ? y1 - 0.1 : y1, foot); if (some) { box(m, f, u - w / 2 - 0.05, u + w / 2 + 0.05, o - w / 2 - 0.05, o + w / 2 + 0.05, y1 - 0.12, y1, look); }
  octagon(m, f, u, o, m.level > 1 ? [[0.27, y1], [0.27, y1 + 0.2], [0.21, y1 + 0.27], [0.2, top - 0.3], [0.245, top - 0.25], [0.245, top - 0.02], [0.21, top]] : [[0.24, y1], [0.21, top - 0.25], [0.24, top]], look, seed);
  if (some) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.1, top - 0.02], [0.1, top + 0.12], [0.14, top + 0.13], [0.13, top + 0.2], [0.06, top + 0.25], [0.01, top + 0.26]], ...of('render', 0x8d969b) }); }
}
function gateHouse(m) {
  const f = B, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, DARKER = { slate: [0x55545a, 0x5f5e63, 0x4b4a50, 0x69666a], growth: [0xa06a24, 0x8f6428, 0xa87a34, 0x7d6a40], wide: 0.3, gauge: 0.2 }, W = four(f, 0, BL, 0, BD), LIT = of('render', 0xe9e8e3), wa = 2.9, wb = 6.5, wo = -6.95, we = 30.05, nb = 30.76;
  stones(m, BROWN, 7)(W.front[0], { u0: 0, u1: BL, y0: LOW, top: [[0, BE], [BL, BE]] }); m.wall(W.right[0], { u0: 0, u1: -BD, y0: LOW, top: [[0, BE], [-BD, BE]], look: LIT });
  const sw = { u0: -3.75, u1: -3.05, y0: 29.3, y1: 30.25, style: { split: [0.5], grid: [1, 2] }, make: 'casement', paint: WHITE, frame: 0.055, deep: 0.14, sill: false, ajar: false }; stones(m, BROWN, 8)(W.left[0], { u0: BD, u1: 0, y0: LOW, top: [[BD, BE], [0, BE]], holes: [sw] }); if (fine) { const g = W.left[0]; box(m, g, -3.85, -2.95, -0.1, 0.05, 29.22, 29.3, WHITE); }
  const back = W.back[0]; m.wall(back, { u0: -wa, u1: 0, y0: LOW, top: [[-wa, BE], [0, BE]], look: LIT, holes: some ? [{ u0: -1.75, u1: -0.85, y0: 28.0, y1: 29.95, style: 'door', leaf: 'half', panes: [2, 3], paint: WHITE, sill: false, deep: 0.12 }] : [] }); m.wall(back, { u0: -BL, u1: -wb, y0: LOW, top: [[-BL, BE], [-wb, BE]], look: LIT });
  hipped(m, f, { u0: 0, u1: BL, o0: 0, o1: BD, R: [[2.0, BM], [6.0, BM]], top: BT, eave: BE, ...DARKER, over: 0.18, grown: (u, v) => Math.min(1, 0.75 * Math.exp(-((v / 0.75) ** 2)) * (0.45 + 0.55 * Math.sin(u * 2.3 + 1) ** 2) + 0.16 * (Math.sin(u * 3.1 + v * 2.7) > 0.55)), seed: 41, fascia: gloss(0xe2e2dc), hips: of('concrete', 0x8b8577) });
  // the wing to the garden: the roof runs on, flatter, over four tall lights
  const fall = (nb - we) / (BD - wo), g = f.back(0, wo), S = f.across(wa, 0, -1), T = f.across(wb, 0, 1), lights = { u0: -6.6, u1: -4.5, y0: 28.85, y1: 29.95, style: 4, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, sill: false, ajar: false }, up = BM - 0.35, uy = BT - ((BT - BE) / (BM - BD)) * 0.35;
  m.wall(g, { u0: -wb, u1: -wa, y0: LOW, top: [[-wb, we], [-wa, we]], look: LIT, holes: some ? [{ u0: -5.7, u1: -3.7, y0: 28.0, y1: 29.75, style: 3, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, sill: false, ajar: false }] : [] }); for (const [q, s, holes] of [[S, 1, [lights]], [T, -1, []]]) { const line = [[s * wo, we], [s * BD, nb], [s * (BM - 0.6), 31.6]].sort((p, k) => p[0] - k[0]); m.wall(q, { u0: line[0][0], u1: line.at(-1)[0], y0: LOW, top: line, look: LIT, holes }); }
  const over = 0.16; slated(m, f, { left: () => wa - 0.12, right: () => wb + 0.12, top: [up, uy + 0.03], foot: [wo - over, we - over * fall], ...DARKER, grown: lichen({ ridge: 0.1, all: 0.06 }), seed: 51 });
  if (some) { m.flat(f, [[wa - 0.12, up, uy - 0.03], [wb + 0.12, up, uy - 0.03], [wb + 0.12, wo - over, we - over * fall - 0.04], [wa - 0.12, wo - over, we - over * fall - 0.04]], [0, 0, -1], SOFFIT); for (const [u, s] of [[wa - 0.13, -1], [wb + 0.13, 1]]) { const p = [[u, up, uy + 0.05], [u, wo - over, we - over * fall + 0.05], [u, wo - over, we - over * fall - 0.14], [u, up, uy - 0.14]]; m.flat(f, p, [s, 0, 0], WHITE); m.flat(f, p, [-s, 0, 0], WHITE); } if (fine) box(m, g, -wb - 0.12, -wa + 0.12, over - 0.03, over + 0.02, we - 0.2, we - 0.03, WHITE); if (near) gutter(m, g, -wb - 0.1, -wa + 0.1, over, we - 0.05, WHITE); }
  if (fine) box(m, g, -wa - 0.02, -wa + 0.02, -0.02, 0.02, LOW, we, LIT);
  const base = of('concrete', 0x8a8371); agedStack(m, 0.3, -2.32, 0.52, 30.3, 31.9, 33.0, 2, base); agedStack(m, 7.98, -2.58, 0.58, 30.3, 31.86, 32.92, 5, base);
  // the roofless pen against the south-west end, then a lean-to under grey sheets
  const pen = (a, b, top, seed, w = 0.36) => wallRun(m, f, [[...a, ...top[0]], [...b, ...top[1]]], { how: BROWN, wide: w, seed, cap: CAST });
  pen([0, -0.1], [-1.9, -0.1], [[27.6, 29.75], [27.5, 29.6]], 61); pen([-1.9, 0.05], [-1.9, -2.1], [[27.5, 29.65], [27.6, 29.65]], 62); pen([-1.9, -2.0], [0, -2.0], [[27.6, 29.65], [27.7, 29.7]], 63);
  const p = [-4.75, -2.05]; pen([p[1], -0.12], [p[0], -0.12], [[27.4, 29.0], [27.3, 28.95]], 64, 0.3); pen([p[0], -0.1], [p[0], -2.05], [[27.3, 29.0], [27.4, 29.35]], 65, 0.3); if (some) corrugated(m, f, { u0: p[0] - 0.2, u1: p[1] + 0.05, o0: -2.35, y0: 29.55, o1: 0.12, y1: 29.12 }, of('sheet', 0x9aa0a2), { seed: 3 }); else for (const s of [1, -1]) m.flat(f, [[p[0], -2.35, 29.55], [p[1], -2.35, 29.55], [p[1], 0.12, 29.12], [p[0], 0.12, 29.12]], [0, 0, s], of('sheet', 0x9aa0a2));
}
// A mortared wall along points [u, o, foot, top], with a rounded cement back that follows it.
function wallRun(m, f, line, { how, wide = 0.42, seed = 1, cap = CAST, high = 0.12 }) {
  for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], P = f.at(a[0], a[1], 0), Q = f.at(b[0], b[1], 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), l = Math.hypot(Q[0] - P[0], Q[2] - P[2]), h = wide / 2, y = [a[3] - high * 0.6, b[3] - high * 0.6], foot = Math.min(a[2], b[2]) - 0.5;
    for (const [k, c, d, s] of [[g, y[0], y[1], 1], [g.back(l, 0), y[1], y[0], 2]]) granite(m, k, { u0: -0.02, u1: l + 0.02, o: h, y0: foot, top: [[-0.02, c], [l + 0.02, d]] }, 'coursed', { ...how, seed: seed + i * 5 + s });
    for (const [u, s, t] of [[-0.02, -1, y[0]], [l + 0.02, 1, y[1]]]) m.flat(g, [[u, -h, foot], [u, h, foot], [u, h, t], [u, -h, t]], [s, 0, 0], how.look);
    const n = m.level > 2 ? 6 : 2, bow = Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * 2 - 1; return [t * (h + 0.03), high * (1 - Math.abs(t) ** 2.4)]; }), cuts = m.level > 2 ? Math.max(1, Math.round(l / 0.7)) : 1; for (let c = 0; c < cuts; c++) { const p = (l * c) / cuts, q = (l * (c + 1)) / cuts, at = (u) => y[0] + ((y[1] - y[0]) * u) / l, tone = 0.88 + 0.2 * chance(seed + c * 3.7 + i); for (let k = 1; k <= n; k++) { const [d, e] = [bow[k - 1], bow[k]]; m.flat(g, [[p, d[0], at(p) + d[1]], [q, d[0], at(q) + d[1]], [q, e[0], at(q) + e[1]], [p, e[0], at(p) + e[1]]], [0, e[0] + d[0], 0.4], { ...cap, color: cap.color.map((v) => v * tone) }); } }
  }
}
// ---- The gate, its piers and the walls that run from them
function gate(m) {
  const f = B, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, GREY = [0x777468, 0x858175, 0x6b685d, 0x8f8b7e], PIER = [0x8f8a7e, 0x7f7a6f, 0x9a958a, 0x87806f].map((c) => of('concrete', c));
  for (const [u, o, foot] of [[8.86, -0.75, 27.9], [11.5, -0.61, 28.0]]) { // cut stones one on another, a pyramid of one stone on top
    let y = foot - 0.4; for (let i = 0; y < 29.7; i++) { const h = Math.min(29.75 - y, 0.36 + 0.14 * chance(i + u)), j = 0.006 * chance(i * 3 + u); block(m, f, u - 0.3 + j, u + 0.3 - j, o - 0.3 + j, o + 0.3 - j, y + 0.006, y + h - 0.006, PIER[(i + Math.round(u)) % 4], { back: true, c: near ? 0.018 : 0 }); y += h; } m.box(f, u - 0.28, u + 0.28, o - 0.28, o + 0.28, foot - 0.4, 29.74, of('concrete', 0x6c675c), { back: true });
    const k = 0.37, C = [[-k, -k], [k, -k], [k, k], [-k, k]]; box(m, f, u - k, u + k, o - k, o + k, 29.72, 29.83, PIER[0]); C.forEach(([p, q], i) => { const [r, s] = C[(i + 1) % 4]; m.flat(f, [[u + p, o + q, 29.83], [u + r, o + s, 29.83], [u, o, 30.14]], [p + r, q + s, 0.8], PIER[i % 2 ? 0 : 3]); });
    if (near) for (let i = 0; i < 16; i++) { const n = 8, r = 0.025 + 0.05 * chance(i * 3.3 + u), p = u - 0.2 + 0.4 * chance(i * 5.1 + u), y0 = foot + 0.2 + 1.4 * chance(i * 7.9 + u); m.flat(f, Array.from({ length: n }, (_, k2) => { const t = (k2 / n) * 6.283, q = r * (0.7 + 0.5 * chance(i * 9 + k2)); return [Math.max(u - 0.28, Math.min(u + 0.28, p + q * Math.cos(t))), o + 0.303, y0 + q * Math.sin(t)]; }), [0, 1, 0], of('concrete', [0xa3a094, 0x77745f, 0x9b978a][i % 3])); }
  }
  // the gate: grey pales on two rails, a brace, a taller post at each side, a small plate
  const o = -0.68, a = 9.2, b = 11.18, y0 = 28.02, y1 = 29.54, wood = (i) => ({ ...of('concrete', GREY[i % 4]), whole: true }); if (!some) m.box(f, a, b, o, o + 0.03, y0 + 0.1, y1, wood(0), { back: true });
  else { const n = 14; for (let i = 0; i < n; i++) { const u = a + 0.14 + ((b - a - 0.28) * i) / (n - 1), t = y1 - 0.04 * chance(i * 3.7), w = 0.03, c = wood(Math.floor(chance(i * 1.9) * 4)); m.box(f, u - w, u + w, o, o + 0.022, y0 + 0.08, t, c, { back: true }); if (fine) for (const p of [o, o + 0.022]) m.flat(f, [[u - w, p, t], [u + w, p, t], [u, p, t + 0.06]], [0, p > o ? 1 : -1, 0], c); }
    for (const u of [a, b]) { m.box(f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, y0 - 0.1, y1 + 0.02, wood(2), { back: true }); if (fine) { const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; C.forEach(([p, q], i) => { const [r, s] = C[(i + 1) % 4]; m.flat(f, [[u + p * 0.05, o + q * 0.05, y1 + 0.02], [u + r * 0.05, o + s * 0.05, y1 + 0.02], [u, o, y1 + 0.1]], [p + r, q + s, 1], wood(1)); }); } }
    for (const y of [28.88, y1 - 0.14]) m.box(f, a, b, o - 0.04, o, y - 0.045, y + 0.045, wood(1), { back: true, under: true }); m.mesh.bar(f.at(a + 0.05, o - 0.025, y0 + 0.28), f.at(b - 0.05, o - 0.025, y1 - 0.14), 0.034, wood(3), 4); if (fine) { box(m, f, 10.0, 10.24, o + 0.022, o + 0.03, y1 - 0.17, y1 - 0.105, gloss(0xc4ccd0)); for (let i = 0; i < 8; i++) { const t = i / 8, s = (i + 1) / 8, c = (v) => 29.36 - 0.28 * (1 - (v * 2 - 1) ** 2) + 0.12 * v; m.mesh.bar(f.at(10.93 + 0.7 * t, o + 0.06, c(t)), f.at(10.93 + 0.7 * s, o + 0.06, c(s)), 0.009, IRON, 4); } } }
  wallRun(m, f, [[BL, -0.62, 27.9, 29.45], [8.6, -0.7, 27.9, 29.5]], { how: BROWN, wide: 0.4, seed: 71 });
  // the long wall down the hill from the right-hand pier: it runs level behind the clump, then turns and drops (P1086 and P252 through the survey's line of it). In the map's own metres
  const run = [[-1954.6, 1817.45, 29.8], [-1953.6, 1815.5, 29.5], [-1953.25, 1813.1, 29.3], [-1953.05, 1811.1, 29.12], [-1952.8, 1809.3, 28.85], [-1951.8, 1807.9, 28.42], [-1950.8, 1806.65, 28.1], [-1949.8, 1805.4, 27.74], [-1948.8, 1804.05, 27.25], [-1947.8, 1802.7, 26.95]]; wallRun(m, new Frame(0, 0, 1, 0), run.map(([x, z, t]) => [x, z, t - 1.75, t]), { how: FIELD, wide: 0.46, seed: 81 });
  // and the one from the lean-to down to the lane, seen from the air
  wallRun(m, A, [[-3.75, 2.6, 27.2, 28.7], [-3.85, 6, 26.9, 28.4], [-3.6, 10, 26.4, 27.9], [-3.4, 14, 25.9, 27.4]], { how: FIELD, wide: 0.46, seed: 95 });
}
function about(m) {
  if (m.level < 2) return; // flat stones laid at the link's door; a heap of stones in the grass before A (P1637)
  box(m, A, 5.1, 6.7, 0.15, 1.2, 26.6, 27.1, CAST); const tones = hues([0x75706a, 0x827b74, 0x69645e, 0x8a837a]);
  // what is left of the wall along the lane: stones a knee high, with a way through where P1637 was taken from (P88)
  const W = new Frame(0, 0, 1, 0); for (const [x, z, y, l, t] of [[-1953.72, 1838.95, 27.08, 0.31, 0.5], [-1954.18, 1838.62, 27.24, 0.25, 1.4], [-1954.42, 1838.86, 27.08, 0.28, 2.6], [-1954.95, 1838.5, 27.06, 0.24, 0.9]]) boulder(m, W, x, z, y, [l, l * 0.72, l * 0.55], t, x * 3 + z, { tones, cut: 10 });
  for (const [a, b, y, z, n] of [[[-1962.7, 1837.6], [-1955.4, 1839.3], 26.95, 27.05, 60], [[-1950.6, 1840.0], [-1944.3, 1839.8], 26.95, 26.6, 48]]) for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, up = i % 2, l = 0.2 + 0.24 * chance(i * 5.1); boulder(m, W, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.26 * (chance(i * 3.3) - 0.5), y + (z - y) * t + 0.1 + up * 0.15, [l, l * 0.8, l * 0.62], i * 1.3, i * 2.7, { tones, cut: 9 }); }
}
// Just inside the gate: an old bench before the tower, a bank of pale stones with red flowers on it, and the end of a stone wall with a rounded cement top (P1086, P631, P1192).
function inside(m) {
  const f = B, some = m.level > 0.5, fine = m.level > 1, W = [0x77746a, 0x86837a, 0x6c6a61].map((c) => of('concrete', c)); wallRun(m, f, [[6.6, -7.3, 28.1, 29.72], [9.45, -6.6, 28.1, 29.72]], { how: { ...OLD, seed: 5 }, wide: 0.6, seed: 105 }); if (!some) return;
  if (fine) { const g = [9.95, 11.35, -4.4, 28.35]; for (const [i, y] of [28.92, 29.05, 29.18].entries()) m.box(f, g[0], g[1], g[2] - 0.05, g[2] - 0.02, y - 0.045, y + 0.04, W[i], { under: true, back: true }); for (let i = 0; i < 4; i++) m.box(f, g[0], g[1], g[2] + i * 0.12, g[2] + i * 0.12 + 0.1, 28.74, 28.775, W[i % 3], { under: true, back: true }); for (const u of [g[0] + 0.06, g[1] - 0.12]) { m.box(f, u, u + 0.06, g[2] - 0.1, g[2] - 0.05, g[3] - 0.3, 29.24, W[0], { back: true }); m.box(f, u, u + 0.06, g[2] + 0.4, g[2] + 0.46, g[3] - 0.3, 28.95, W[1], { back: true }); m.box(f, u - 0.01, u + 0.07, g[2] - 0.05, g[2] + 0.48, 28.93, 28.98, W[2], { under: true, back: true }); } }
  const tones = hues([0xa39c90, 0x8f887c, 0xb0a99c, 0x7f796e]); for (let i = 0; i < (fine ? 46 : 12); i++) { const t = chance(i * 3.7), l = (fine ? 1 : 1.7) * (0.26 + 0.26 * chance(i * 5.1)); boulder(m, f, 11.6 + 3.2 * t, -3.3 - 0.5 * t - 0.4 * chance(i * 7.3), 28.25 + 0.62 * (i / (fine ? 46 : 12)), [l, l * 0.75, l * 0.6], chance(i) * 6, i * 1.7, { tones, cut: 8 }); }
}
export const LIGHT_GATE = {
  234332489: (mesh, level, _, Make = Maker) => { const m = new Make(mesh, level); readingRoom(m); about(m); },
  234332494: (mesh, level, _, Make = Maker) => { const m = new Make(mesh, level); gateHouse(m); gate(m); inside(m); grow(m, 'lightgate'); },
};
