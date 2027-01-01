// The Tourist Information Centre on Porthcressa's promenade, Hugh Town (OpenStreetMap 266416268): a low building of glass and stone under a roof of turf that runs in one wave, with its brick forecourt, walls, raised bed and seats.
// Read from P1612 (2013, new), P1611 (2018, the newest: the big palm with its stake, grey screens), P1150 (its west end) and P447 (the roof from above), solved together with the laser survey (photo-tools/house).
// u runs along the front from west to east, o out to the beach; heights are above mean sea level. Ground, paths and walls: tools/scenery/own/touristinformation.json.
// Judged, for no photograph shows them: the back wall, left in stone without openings; the middle of the glass front; what stands inside. Left out: the notices on the glass, people, the car behind.
import { Frame } from '../parts.js';
import { block, glazing, PAINTS } from '../kit.js';
import { fitted } from '../hewn.js';
import { built, edged, gloss, hexes, landTable, lineAt, of, outward, turnedAt } from '../kit/basics.js';
import { ovalLamp } from '../kit/fittings.js';
import { bowBench } from '../kit/furniture.js';
import { drainCover, herringboneRing } from '../kit/ground.js';
import { growShrubs, palmMops } from '../kit/planting.js';
import { waveRoof, waveUnder } from '../kit/roofs.js';
import { bigQuoins, laidFlank, laidWall, post, uprightBoards } from '../kit/walls.js';
import { beddedWall, heapedWall } from '../kit/yardwalls.js';

const T = new Frame(351.47, -453.43, 0.9523, 0.3052), W = 3.5, E = 16.1, S = -0.78, N = -11.2, FOOT = 5.0, FLOOR = 6.0;
const LINE = [[0.47, 9.17], [0, 9.34], [-1, 9.6], [-2, 9.73], [-3, 9.77], [-4, 9.68], [-5, 9.42], [-6, 9.05], [-7, 8.67], [-8, 8.38], [-9, 8.2], [-10, 8.1], [-11.35, 8.06]], under = waveUnder(LINE);
const FRAME = gloss(0xc9ccca), CORNER = gloss(0xd6d8d4), PLASTER = of('render', 0xe9e8dd), SLAB = of('concrete', 0x4a4d4f), ZINC = gloss(0x9aa2a3, 'grey'), BLUE = gloss(0x1c2f5c, 'navy'), PALE = gloss(0xc9d3d8), WARM = [0x5e3324, 0x6a3c2a, 0x52291e], RUSTY = of('render', 0x8a3a24), DARK = gloss(0x26292a, 'black'), DUSK = gloss(0x2c3438, 'grey');
// stone fitted without courses, tan and gold and brown, in broad sandy mortar
const TAN = hexes([0xa8977a, 0x95866c, 0xb7a684, 0x85765e, 0xa48d66, 0xab9262, 0x9d8f7c, 0x766a58, 0xbcae94]), MORTAR = of('concrete', 0xa3947a), FAR = of('coursed', 0x9d8d71); // from further off one flat wall
const WALL = { hewn: { tones: TAN, mortar: MORTAR, lay: fitted, size: [0.34, 0.15], big: 0.22, small: 0.4, joint: 0.02, pale: 0.1, cell: 0.1, out: 0.014, grow: 0.002 }, look: FAR }, LOW = { ...WALL, hewn: { ...WALL.hewn, size: [0.36, 0.16], joint: 0.024, out: 0.02, cell: 0.13 } };
const WHITISH = of('concrete', 0xbdb5a2), ROUND = hexes([0xb3a488, 0xa39479, 0xc2b497, 0x94866e, 0xae9d7c, 0xa39a8a]), BED = { hewn: { tones: ROUND, mortar: WHITISH, lay: fitted, size: [0.28, 0.18], big: 0.2, small: 0.35, joint: 0.046, pale: 0.16, cell: 0.13, out: 0.03, grow: 0.002 }, look: of('coursed', 0xb0a48b) };

// Glass in two rows, tall lights and small ones over them; at: the middles of its posts.
const bay = (m, f, u0, u1, at, seed, y0 = 7.1, mid = [8.1, 8.19], head = 8.74) => { if (m.level < 2) { m.flat(f, [[u0, 0, y0], [u1, 0, y0], [u1, 0, head], [u0, 0, head]], [0, 1, 0], DUSK); m.box(f, u0, u1, -0.05, 0.02, mid[0], mid[1] + 0.03, FRAME); for (const u of [u0, u1]) m.box(f, u - 0.05, u + 0.05, -0.05, 0.02, y0, head, FRAME); return; } glazing(m, f, 0, { u0, u1, y0, top: [[u0, mid[0]], [u1, mid[0]]], at, look: FRAME, w: 0.06, seed, bare: true }); glazing(m, f, 0, { u0, u1, y0: mid[1], top: [[u0, head], [u1, head]], at, look: FRAME, w: 0.045, seed: seed + 2, bare: true }); m.box(f, u0, u1, -0.05, 0.015, mid[0] - 0.01, mid[1], FRAME, { under: true }); };
// A door's pale badge: a ring with an upright in it.
function badge(m, f, u, y, o, r = 0.15) { if (m.level < 3) return; for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.2832, b = ((i + 1) / 20) * 6.2832, P = (t, k) => [u + Math.cos(t) * r * k, o, y + Math.sin(t) * r * k * 1.1]; m.flat(f, [P(a, 0.78), P(b, 0.78), P(b, 1), P(a, 1)], [0, 1, 0], PALE); } m.box(f, u - 0.016, u + 0.016, o - 0.002, o + 0.002, y - r * 0.55, y + r * 0.6, PALE); m.box(f, u - r * 0.42, u + r * 0.42, o - 0.002, o + 0.002, y + r * 0.2, y + r * 0.3, PALE); m.box(f, u - r * 0.5, u + r * 0.5, o - 0.002, o + 0.002, y - r * 0.55, y - r * 0.42, PALE); }
const blueDoor = (m, f, a, b, y1, seed) => { m.box(f, a, b, -0.05, 0.012, FLOOR, y1, FRAME); m.box(f, a + 0.06, b - 0.06, -0.02, 0.03, FLOOR + 0.04, y1 - 0.06, BLUE); badge(m, f, (a + b) / 2, 7.55, 0.036); if (m.level > 2) m.mesh.bar(f.at(b - 0.13, 0.08, 6.85), f.at(b - 0.13, 0.08, 7.25), 0.012, ZINC, 6); };
const soffitLine = (a, b, step = 0.5) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => { const o = a + ((b - a) * i) / n; return [o, under(o) + 0.03]; }); };

function walls(m) {
  const near = m.level > 2, fine = m.level > 1, front = T.at(0, S, 0), f = new Frame(front[0], front[2], ...T.t), top = under(S) + 0.03;
  // the long front: a low stone wall under a dark slab, glass over it, white plaster up to the eave
  laidWall(m, f, { u0: W, u1: E, y0: FOOT, top: [[W, 7.0], [E, 7.0]] }, WALL, 1, 3); m.box(f, W - 0.05, E + 0.05, -0.1, 0.14, 7.0, 7.07, SLAB, { under: true });
  const joint = [6.9, 10.3, 13.35]; [W + 0.2, ...joint, E - 0.26].forEach((a, i, all) => { const b = all[i + 1]; if (!b) return; const w = b - a, two = w > 2.3 ? [a + w * 0.29, a + w * 0.64] : [a + w / 2]; bay(m, f, a, b, fine ? (i === 2 ? [a + 0.62, a + 1.84] : two) : [], 31 + i * 5); }); for (const [a, b] of [[E - 0.26, E], [W, W + 0.2]]) m.box(f, a, b, -0.1, 0.02, 7.07, 8.76, CORNER);
  m.wall(f, { u0: W, u1: E, o: -0.005, y0: 8.74, top: [[W, top], [E, top]], look: PLASTER });
  // the east end
  const { g, s } = outward(T, E, 1), at = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)], side = (o0, o1, y0, look, holes) => { const line = soffitLine(o0, o1).map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), [u0, u1] = at(o0, o1); m.wall(g, { u0, u1, y0, top: line, look, holes }); };
  side(-4.85, S, 8.76, PLASTER); m.box(g, ...at(-1.03, S), -0.1, 0.02, FOOT, 8.77, CORNER); { const [a, b] = at(-3.93, -1.03); bay(m, g, a, b, fine ? [s * -1.92, s * -2.87] : [], 61, FLOOR, [8.34, 8.42], 8.76); const [c, d] = at(-4.85, -3.93); blueDoor(m, g, c, d, 8.34, 5); bay(m, g, c, d, [], 66, 8.3, [8.34, 8.42], 8.76); m.wall(g, { u0: a, u1: d > b ? d : b, y0: FOOT, top: [[a, FLOOR], [Math.max(b, d), FLOOR]], look: SLAB }); }
  if (fine) { // the glass door, standing open
    const OPEN = 1.4, h = turnedAt(g, s * -2.9, 0.03, s < 0 ? -OPEN : Math.PI + OPEN), w = 0.96, B = edged(0.006); m.flat(h, [[0.08, 0.02, 6.2], [w - 0.08, 0.02, 6.2], [w - 0.08, 0.02, 8.24], [0.08, 0.02, 8.24]], [0, 1, 0], gloss(0x4b5859, 'grey', 40)); for (const q of [[0, 0.09, 6.03, 8.33], [w - 0.09, w, 6.03, 8.33], [0.09, w - 0.09, 6.03, 6.17], [0.09, w - 0.09, 8.24, 8.33]]) B(m, h, q[0], q[1], 0, 0.045, q[2], q[3], CORNER); for (const o of [-0.05, 0.09]) m.mesh.bar(h.at(w - 0.05, o, 6.95), h.at(w - 0.05, o, 7.25), 0.012, DARK, 5);
    for (const [o, y] of [[-2.6, 9.0], [-5.05, 8.9]]) ovalLamp(m, g, s * o, Math.min(y, under(o) - 0.14), { o: 0.01, wide: 0.34, high: 0.24, deep: 0.17 });
  }
  const stone = (f0, u, way, o0, o1, y0, seed) => laidFlank(m, f0, u, way, { o0, o1, y0, top: soffitLine(o0, o1, fine ? 0.5 : 1.1) }, WALL, seed);
  stone(T, E, 1, -9.1, -4.85, FOOT, 7); side(N, -9.1, FOOT, PLASTER);
  if (fine) { for (const [o, y, look] of [[-5.45, 8.6, RUSTY], [-5.45, 8.24, RUSTY], [-8.25, 7.62, RUSTY], [-6.0, 8.2, DARK]]) { const w = look === DARK ? 0.05 : 0.085; m.box(g, s * o - w, s * o + w, 0, 0.022, y - 0.085, y + 0.085, look, { under: true }); if (look !== DARK) m.box(g, s * o - w + 0.02, s * o + w - 0.02, 0, 0.026, y - 0.065, y + 0.065, of('render', 0x5e2617)); }
    m.mesh.bar(g.at(s * -5.15, 0.09, 7.17), g.at(s * -6.25, 0.09, 6.83), 0.035, of('boards', 0x86603a), near ? 8 : 5); for (const [a, b] of [[-9.62, -9.6], [-10.28, -10.27], [-10.95, -10.93]]) m.box(g, ...at(a, b), 0, 0.004, 5.45, 7.25, of('render', 0x8f8f86)); if (near) for (const o of [-9.61, -10.94]) for (const y of [5.9, 6.35, 6.8, 7.15]) m.box(g, s * o - 0.02, s * o + 0.02, 0, 0.018, y, y + 0.1, ZINC, { under: true }); }
  // the west end: a blue door and narrow lights, stone behind
  { const { g: w, s: t } = outward(T, W, -1), on = (a, b) => [Math.min(t * a, t * b), Math.max(t * a, t * b)], line = (a, b) => soffitLine(a, b).map(([o, y]) => [t * o, y]).sort((p, q) => p[0] - q[0]); const [a, b] = on(-4.75, S); m.wall(w, { u0: a, u1: b, y0: 8.56, top: line(-4.75, S), look: PLASTER }); m.wall(w, { u0: a, u1: b, o: -0.06, y0: FOOT, top: [[a, 8.6], [b, 8.6]], look: CORNER }); blueDoor(m, w, ...on(-4.68, -3.84), 8.3, 9); for (const [p, q, n] of [[-3.76, -2.98, 71], [-2.84, -1.92, 74], [-1.84, -1.02, 77]]) bay(m, w, ...on(p, q), [], n, FLOOR, [8.28, 8.36], 8.56); bay(m, w, ...on(-4.68, -3.84), [], 80, 8.24, [8.28, 8.36], 8.56);
    laidFlank(m, T, W, -1, { o0: N, o1: -4.75, y0: FOOT, top: soffitLine(N, -4.75) }, WALL, 12); }
  const B = T.back(0, 0); laidWall(m, B, { u0: -E, u1: -W, o: -N, y0: FOOT, top: [[-E, under(N) + 0.03], [-W, under(N) + 0.03]] }, WALL, -1, 21); bigQuoins(m, T, E, N, -1, 1, 5.1, under(N) - 0.03, hexes([0xa4937c, 0x93826c, 0xb0a08a]), 6, 0.72);
}

function roof(m) {
  waveRoof(m, T, { u0: 0.43, u1: 17.05, line: LINE, seed: 4 });
  // the eave's round steel posts, a tapered rafter of brown timber over each
  const wood = of('boards', 0x7d5532), fine = m.level > 1; for (const u of [16.05, 13.35, 10.3, 6.95, 3.85, 0.8]) {
    m.mesh.bar(T.at(u, -0.13, 5.5), T.at(u, -0.13, under(-0.13) - (fine ? 0.1 : 0)), fine ? 0.057 : 0.07, ZINC, m.level > 2 ? 14 : fine ? 7 : 4); if (!fine) continue;
    const a = under(S), b = under(0.28), P = (x) => [[x, S, a], [x, 0.28, b], [x, 0.28, b - 0.04], [x, -0.1, under(-0.1) - 0.12], [x, S, a - 0.22]]; for (const [x, w] of [[u - 0.07, -1], [u + 0.07, 1]]) m.flat(T, P(x), [w, 0, 0], wood); for (const [p, q] of [[2, 3], [3, 4]]) { const [l, r] = [P(u - 0.07), P(u + 0.07)]; m.flat(T, [l[p], r[p], r[q], l[q]], [0, 0.3, -1], wood); } m.flat(T, [P(u - 0.07)[1], P(u + 0.07)[1], P(u + 0.07)[2], P(u - 0.07)[2]], [0, 1, 0], wood); }
}

// The ground as the game draws it there, read off on the spot; by the bed the brick path lies lower than the survey has it.
const LAND = landTable([-2, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26], [-12, -10, -8, -6, -4, -2, 0, 2, 4, 6, 8], [
  [5.23, 5.2, 5.17, 5.16, 5.17, 5.17, 5.16, 5.17, 5.16, 5.16, 5.22, 5.36, 5.48, 5.61, 5.69], [5.3, 5.27, 5.26, 5.28, 5.3, 5.29, 5.29, 5.28, 5.28, 5.21, 5.27, 5.41, 5.53, 5.73, 5.93], [5.44, 5.39, 5.39, 5.41, 5.44, 5.43, 5.42, 5.41, 5.41, 5.38, 5.4, 5.5, 5.66, 5.99, 6.28], [5.66, 5.58, 5.54, 5.55, 5.57, 5.56, 5.53, 5.52, 5.53, 5.54, 5.56, 5.63, 5.75, 6.13, 6.45], [5.96, 5.86, 5.74, 5.69, 5.71, 5.7, 5.66, 5.64, 5.64, 5.64, 5.67, 5.74, 5.86, 6.27, 6.4], [6.06, 6.03, 5.94, 5.84, 5.85, 5.84, 5.79, 5.76, 5.75, 5.74, 5.76, 5.8, 5.88, 6.12, 6.28],
  [6.1, 6.04, 5.98, 5.95, 5.98, 5.99, 5.94, 5.88, 5.83, 5.8, 5.8, 5.8, 5.82, 5.92, 6.12], [6.2, 6.08, 6.02, 5.98, 5.98, 5.98, 5.94, 5.9, 5.86, 5.82, 5.74, 5.75, 5.74, 5.78, 5.94], [6.3, 6.2, 6.09, 6.03, 5.91, 5.83, 5.89, 5.88, 5.86, 5.76, 5.72, 5.71, 5.7, 5.71, 5.71], [5.9, 5.86, 5.83, 5.75, 5.66, 5.67, 5.7, 5.67, 5.64, 5.65, 5.65, 5.6, 5.6, 5.64, 5.59], [5.67, 5.66, 5.64, 5.61, 5.58, 5.44, 5.42, 5.52, 5.34, 5.24, 5.24, 5.26, 5.08, 4.95, 4.93]]);
const NORTH = [[-2, -0.4], [-1.3, 0.8], [-0.3, 1.6], [1.3, 2.2], [3, 2.3], [5, 1.5], [7, 0.7], [10, 1.3], [13, 1.9], [15.6, 2], [17.1, 2.1], [17.45, 2.35], [17.5, 2.9], [17.2, 3.2], [13, 3.75], [9.3, 4.2], [8.9, 3.4], [8.1, 2.8], [7.1, 2.7], [6.3, 3.1], [5.7, 3.8], [5.5, 4.7]], SOIL = [lineAt([[-2, -0.3], ...NORTH.slice(1, 11), [17.5, 2.5]]), lineAt([[-2, 5.5], [5.5, 4.7], [5.7, 3.8], [6.3, 3.1], [7.1, 2.7], [8.1, 2.8], [8.9, 3.4], [9.3, 4.2], [13, 3.75], [17.2, 3.2], [17.5, 2.8]])];
const RED = [0x9f897b, 0x968072, 0xa69083, 0x8f7869, 0xa08d80, 0x8a7668].map((h) => of('concrete', h)), RESIN = of('concrete', 0xb9b1a1), HUB = [21.2, 4, 3.5], rim = (u) => HUB[1] - Math.sqrt(Math.max(0, HUB[2] ** 2 - (u - HUB[0]) ** 2));

function forecourt(m) {
  const near = m.level > 2, fine = m.level > 1, up = (u, o) => LAND(u, o) + 0.07, brick = (...ring) => herringboneRing(m, T, ring, up, { size: [0.24, 0.12], tones: RED, bed: of('concrete', 0x85766a), from: [10, 0], seed: 3 }), q = S - 0.02;
  { const edge = lineAt([[-1.9, 0.3], [-1.3, 0.75], [-0.3, 1.5], [1.3, 2.1], [3, 2.2], [7, 0.65], [12, 1.65], [17.2, 2.1], [17.7, 2.35]]), at = [-1.9, -1.3, -0.3, 1.3, 3, 5, 7, 9, 10.5, 12, 14, 16, 17.2, 17.7]; for (let i = 1; i < at.length; i++) { const [a, b] = [at[i - 1], at[i]], half = (u) => (q + edge(u)) / 2; brick([a, q], [b, q], [b, half(b)], [a, half(a)]); brick([a, half(a)], [b, half(b)], [b, edge(b)], [a, edge(a)]); } }
  const cut = [17.7, 18.1, 18.8, 19.8, 21.2, 22.6, 23.4]; for (let i = 1; i < cut.length; i++) brick([cut[i - 1], q], [cut[i], q], [cut[i], rim(cut[i])], [cut[i - 1], rim(cut[i - 1])]); for (const [a, b] of [[-3.5, q], [-6.5, -3.5], [-9, -6.5], [-11.9, -9]]) for (const [c, d] of [[E, 19.5], [19.5, 22.9]]) brick([c, a], [d, a], [d, b], [c, b]);
  // the round of pale gravel bound in resin, open towards the promenade
  { const n = near ? 14 : fine ? 8 : 4, k = near ? 6 : 2, U = (i) => HUB[0] - HUB[2] * Math.cos((i / n) * Math.PI), P = (i, j) => { const u = U(i), a = i === 0 || i === n ? HUB[1] : rim(u), o = a + ((6.6 - a) * j) / k; return [u, o, up(u, o) - 0.006]; }; for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) m.flat(T, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [0, 0, 1], RESIN);
    const M = fine ? 20 : 6, V = (i) => -2 + (19.72 * i) / M, Q = (i, j) => { const u = V(i), a = Math.max(SOIL[1](u) - 0.1, u > 17.3 ? HUB[1] : 0), o = a + ((6.6 - a) * j) / k; return [u, o, up(u, o) - 0.006]; }; for (let i = 0; i < M; i++) for (let j = 0; j < k; j++) m.flat(T, [Q(i, j), Q(i + 1, j), Q(i + 1, j + 1), Q(i, j + 1)], [0, 0, 1], RESIN); }
  // the low wall that hides the ramp to the door, and the raised bed
  beddedWall(m, T, [[15.85, -0.52], [16.6, -0.55], [17.7, -0.67], [18.35, -0.83], [18.9, -1.1], [19.35, -1.48], [19.65, -2.0], [19.8, -2.7], [19.8, -3.5], [19.3, -4.7], [18.4, -5.5]].map(([u, o]) => [u, o, 6.9]), { foot: 5.3, wide: 0.36, face: LOW, caps: [0xb5a68a, 0xa69779, 0xc2b598, 0x97886c], bed: MORTAR, seed: 31 });
  beddedWall(m, T, NORTH.map(([u, o]) => [u, o, u < 4 ? 6.42 : 6.36]), { foot: 5.4, wide: 0.34, face: BED, caps: [0xb8aa8e, 0xa99b80, 0xc6b99d, 0x9a8c73], bed: WHITISH, seed: 41 });
  beddedWall(m, T, [[-2.1, 5.4, 6.42], [-2.6, 2.6, 6.42], [-2, -0.4, 6.42]], { foot: 5.4, wide: 0.34, face: BED, bed: WHITISH, ends: [false, false], seed: 51 });
  beddedWall(m, T, [[5.5, 4.7, 6.34], [1, 5.2, 6.4], [-4, 5.7, 6.45], [-11.3, 6.5, 6.5]], { foot: 5.2, wide: 0.34, face: BED, caps: [0xb8aa8e, 0xa99b80, 0xc6b99d], bed: WHITISH, seed: 47 });
  { const EARTH = [0x5c5136, 0x665a3c, 0x54492f].map((h) => of('concrete', h)), n = fine ? 26 : 8, k = fine ? 4 : 1, y = (i, j) => 6.2 + (near ? 0.08 * Math.sin(i * 1.7 + j * 2.3) : 0), P = (i, j) => { const u = -2 + (19.45 * i) / n, a = SOIL[0](u), b = SOIL[1](u); return [u, a + ((b - a) * j) / k, y(i, j)]; }; for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) m.flat(T, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [0, 0, 1], EARTH[(i * 5 + j * 3) % 3]); }
  if (m.level < 1) return;
  // two screens of upright boards, gone grey, and the stone heap and pier at the forecourt's east side
  for (const [a, b] of [[[19.55, -1.72], [20.85, -1.62]], [[20.7, -3.9], [22.0, -3.6]]]) { const p = T.at(...a, 0), r = T.at(...b, 0), g = new Frame(p[0], p[2], r[0] - p[0], r[2] - p[2]), L = Math.hypot(r[0] - p[0], r[2] - p[2]), y = LAND(...b), top = y + 0.97, how = { y0: y - 0.15, top: [[0, top], [L, top]], tones: [0x8d8477, 0x7f766a, 0x999081], look: of('boards', 0x8b8276), wide: 0.1 }; uprightBoards(m, g, { ...how, u0: 0, u1: L, o: 0.09, seed: 3 }); uprightBoards(m, g.back(0, 0), { ...how, top: [[-L, top], [0, top]], u0: -L, u1: 0, o: 0.09, seed: 8 }); for (const u of [0, L]) post(m, g, u - 0.04, u + 0.04, -0.085, 0.085, y - 0.15, top, 0x857c6f); m.box(g, -0.04, L + 0.04, -0.1, 0.1, top, top + 0.03, of('boards', 0x918879), { under: true, back: true }); }
  beddedWall(m, T, [[24.0, 2.0, 6.34], [24.45, 2.1, 6.34]], { foot: 5.4, wide: 0.5, face: WALL, bed: MORTAR, seed: 53 }); if (!fine) return;
  heapedWall(m, T, [[22.35, 0.55, 5.7, 6.0], [22.75, -0.1, 5.72, 6.4], [23.15, -0.8, 5.75, 6.62], [23.4, -1.7, 5.8, 6.6]], { tones: hexes([0x9c8c72, 0x8b7b62, 0xa89880, 0x7d6e58, 0x93846c]), side: 1, wide: 0.8, size: 0.42, seed: 3, shape: { square: 0.55, rough: 0.12, cut: 5 } });
  // seats of slatted teak under the eave and one beside the bed, looking out to sea
  for (const [a, b, n] of [[12.9, 15.25, 0], [10.55, 12.3, 1], [7.5, 9.2, 2]]) bowBench(m, T, a, b, S + 0.14, up(a, 0), [WARM.map((h) => of('boards', h))[n], of('boards', WARM[(n + 1) % 3])], 0); bowBench(m, T, 14.3, 16.05, 3.72, LAND(15, 4) + 0.02, [0x4f4a42, 0x5a544b].map((h) => of('boards', h)), 0);
  drainCover(m, T, 17.35, 1.5, up(17.35, 1.5) + 0.012, 0.5, 0.3);
}

// The bed's planting: two palms, one held up by a tripod of stakes, and low green between.
function planting(m) {
  if (m.level > 2) growShrubs(m, 'touristinformation'); else { const near = m.level > 1; for (const [u, o, h] of [[15.3, 2.75, 2.15], [10.9, 2.6, 2.05]]) { const [x, y, z] = T.at(u, o, 6.15); if (near) { palmMops(m, [[x, z, y + h * 0.45, 1.7], [x, z, y + h * 0.85, 2.1]], 50); m.mesh.bar([x, y - 0.1, z], [x, y + h * 0.8, z], 0.1, of('render', 0x8a7350), 5); } else m.mesh.lathe({ x, z, sides: 6, rings: [[0.2, y], [0.5, y + h * 0.3], [0.85, y + h * 0.75], [0.6, y + h * 1.05], [0.01, y + h * 1.25]], ...of('render', 0x5a6a38) }); } if (m.level > 0.5) for (const [u, o, k] of near ? [[13.6, 2.9, 0.6], [12.4, 2.8, 0.7], [8.9, 2, 0.6], [6.6, 1.8, 0.6], [4.2, 3.1, 0.7], [2, 3.4, 0.6], [-0.3, 2.9, 0.7]] : [[9.5, 2.5, 1.1], [2, 3.3, 1.3]]) { const [x, y, z] = T.at(u, o, 6.15); m.mesh.lathe({ x, z, sides: 6, rings: [[k * 0.9, y], [k, y + 0.2], [k * 0.6, y + 0.42], [0.01, y + 0.5]], ...of('render', 0x5d6b38) }); } } if (m.level < 2) return;
  const wood = of('boards', 0x6b4a2e), [u, o] = [15.3, 2.75]; for (const t of [0.4, 2.5, 4.6]) m.mesh.bar(T.at(u + Math.cos(t) * 0.5, o + Math.sin(t) * 0.42, 6.1), T.at(u - Math.cos(t) * 0.07, o - Math.sin(t) * 0.07, 7.15), 0.028, wood, 6);
}

export const TOURIST_INFORMATION = { 266416268: built(walls, roof, forecourt, planting) };
