// Higher Town, St Agnes: Rose Cottage, Myrtle Cottage, Atlantic Cottage and the barn, four listed buildings round the bend of the lane. Read from P1087, P1199, P1200 and P1642, solved together with the laser survey;
// what no photograph shows of Myrtle Cottage is from the measured drawings of its 2016 repair, looked at in the council's planning register, and Rose Cottage's porch likewise. Heights are metres over mean sea level.
// Each house has its own frame: u along its front, o out of it. A: Rose Cottage, its front to the lane, u from the north. W: its low wing, from the porch's corner to the south-east. M: Myrtle Cottage, u from the north-east, its front to the lane.
// D: Atlantic Cottage's long wall to the lane, u from its stack. C: the barn, its front to the north-west, u from the north-east.
// P1199, P1200 and P1642 are older than P1087: Myrtle Cottage was white then. It stands here as P1087 has it, cleaned to its granite under new slates.
// Judged: Rose Cottage's back and its flat-roofed room, the wing's far sides; Myrtle Cottage's garden room as drawn; Atlantic Cottage's south-west side and most of the barn, from their listings; all rooms.
import { PAINTS, block, boulder, chance, corrugated, glazing, gutter, pipe, ridge, shiplap, slateEdge } from '../kit.js';
import { Frame, Maker, lin } from '../parts.js';
import { granite, lichen, oldBoards, slated } from '../recipes.js';
import { OLD, gloss, grow, of } from './garrisongate.js';

const A = new Frame(-1645.98, 1730.79, -0.4781, 0.8783), M = new Frame(-1651.92, 1748.51, -0.6892, 0.7246), D = new Frame(-1658.01, 1741.36, -0.7894, -0.6139);
const within = (f, u, o, du, dv) => { const [x, , z] = f.at(u, o, 0); return new Frame(x, z, f.t[0] * du + f.n[0] * dv, f.t[1] * du + f.n[1] * dv); }; // a frame turned inside another
const W = within(A, 12.36, -5.38, 0.1144, -1), C = within(new Frame(-1661.3, 1750.8, -0.7299, 0.6825), 0, 4.2, 1, 0);
const WHITE = gloss(0xeeeeea), BLACK = gloss(0x1d1e20, 'black'), IRON = of('concrete', 0x33302d), CEMENT = of('concrete', 0x86837a), REVEAL = of('render', 0x8f8d88), SILL = of('concrete', 0x5f5a53), CLAY = of('concrete', 0xb09468);
const stones = (list) => list.map((c) => of('concrete', c)), hues = (list) => list.map(lin);
// The lane front and north end of Rose Cottage, grey and weathered; its south end, brown stones in broad cream pointing; the wing's rougher rubble; Myrtle Cottage's cleaned pink-grey granite; Atlantic Cottage's worn whitewash.
const FRONT = { ...OLD, tones: hues([0x827c72, 0x79736a, 0x8b857a, 0x736d65, 0x857b6f, 0x918b81]), look: of('coursed', 0x7d7a74), mortar: of('concrete', 0x857d70), high: [0.16, 0.32], long: [0.2, 0.56], joint: 0.006, rag: 0.05, vary: 0.14, swell: 0.008, rough: 0.012, split: 0.34 };
const SOUTH = { tones: hues([0x6f665a, 0x7a6f61, 0x665e54, 0x81776a, 0x756a5c, 0x6b655c]), look: of('coursed', 0x766f66), mortar: of('concrete', 0xb5a78a), size: [0.4, 0.23], big: 0.08, grain: 0.06, vary: 0.26, joint: 0.017, swell: 0.014, round: 0.12, stain: null, lichen: null };
const NORTH = { tones: hues([0x7d786f, 0x88827a, 0x736e66, 0x8f897e, 0x7b7366]), look: of('coursed', 0x7d7972), mortar: of('concrete', 0x9a8c74), size: [0.44, 0.2], big: 0.06, grain: 0.08, vary: 0.26, joint: 0.014, swell: 0.014, round: 0.12, stain: null, lichen: null };
const WING = { ...OLD, tones: hues([0x7b7060, 0x857a69, 0x6f665a, 0x908574, 0x7d6b5a, 0x877d70]), look: of('rubble', 0x7f7b75), mortar: of('concrete', 0x857a68), high: [0.12, 0.3], long: [0.16, 0.46], joint: 0.01, rag: 0.06, swell: 0.026, split: 0.4 };
const CLEAN = { ...OLD, tones: hues([0x9c9284, 0x91877a, 0xa89f91, 0x888074, 0x9e907f, 0xaca496]), look: of('coursed', 0x918f8d), mortar: of('concrete', 0xab9d86), high: [0.18, 0.36], long: [0.24, 0.66], joint: 0.007, rag: 0.034, swell: 0.012 };
const WASH = { ...OLD, tones: hues([0xb0aca3, 0xbab6ad, 0xa5a198, 0xc0bdb5, 0xa09a90, 0xb4b0a7]), look: of('coursed', 0xb4aea3), mortar: of('concrete', 0xb3ada1), joint: 0.004, rag: 0.05, swell: 0.012, vary: 0.2, rough: 0.014, split: 0.34 };
const BARN = { ...OLD, tones: hues([0x8a8274, 0x7e7669, 0x968d7e, 0x736b60]), look: of('rubble', 0x7d7b77), mortar: of('concrete', 0x8b806d), joint: 0.01, rag: 0.05, swell: 0.02, split: 0.36 };

export const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.09, deep: 0.15, sill: false, ajar: false, ...more });
export const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.01, back: true }) : m.box(f, ...q, { under: true, back: true }));
export const rubble = (m, kind, seed) => (g, w) => granite(m, g, w, kind.size ? 'packed' : 'coursed', { ...kind, seed }), plain = (m, look) => (g, w) => m.wall(g, { ...w, look });
// A wall across a frame at u, looking along `way`, its top a line of [o, y]. holes in o too; `more` for lintels and the like, given the wall's frame and the sign of its u.
export function end(m, f, u, way, line, make, foot, holes = []) {
  const g = f.across(u, 0, way), s = -way, top = line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]);
  make(g, { u0: top[0][0], u1: top.at(-1)[0], y0: foot, top, holes: holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) });
  return [g, (a, b, ...q) => box(m, g, Math.min(s * a, s * b), Math.max(s * a, s * b), ...q)];
}
// A stack that is one block of bare cement, with nothing standing out round its top.
const stack = (m, f, u, o, w, l, y0, y1, look) => (m.level > 2 ? block(m, f, u - w / 2, u + w / 2, o - l / 2, o + l / 2, y0, y1, look, { back: true, c: 0.03 }) : m.box(f, u - w / 2, u + w / 2, o - l / 2, o + l / 2, y0, y1, look, { back: true }));
// Two slopes of slates laid one by one, their undersides and ends, and what lies along the ridge.
export function slates(m, f, { u0, u1, mid, top, front, back, slate, growth, grown, along, wide = 0.27, gauge = 0.19, seed = 1 }) {
  const DARK = of('concrete', 0x3a3936);
  for (const [i, foot] of [front, back].entries()) { slated(m, f, { left: () => u0, right: () => u1, top: [mid, top], foot, wide, gauge, slate, growth, grown, seed: seed + i * 9 });
    if (m.level > 0.5) m.flat(f, [[u0, mid, top - 0.05], [u1, mid, top - 0.05], [u1, foot[0], foot[1] - 0.05], [u0, foot[0], foot[1] - 0.05]], [0, i ? 1 : -1, -1], DARK);
    m.flat(f, [[u0, foot[0], foot[1] - 0.05], [u1, foot[0], foot[1] - 0.05], [u1, foot[0], foot[1] + 0.03], [u0, foot[0], foot[1] + 0.03]], [0, i ? -1 : 1, 0], DARK);
    for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, mid, top - 0.05], [u, foot[0], foot[1] - 0.05], [u, foot[0], foot[1] + 0.03], [u, mid, top + 0.03]], [s, 0, 0], DARK); }
  if (along) ridge(m, f, u0, u1, mid, top + 0.075, Math.abs((top - front[1]) / (front[0] - mid)), along, { r: 0.11, long: 0.4 });
}
export const pot = (m, f, u, o, rings, look) => { if (m.level < 0.5) return; const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 8, rings, ...look }); };
const wire = (m, f, points, look = WHITE, r = 0.007) => { if (m.level > 1) for (let i = 1; i < points.length; i++) m.mesh.bar(f.at(...points[i - 1]), f.at(...points[i]), r, look, 5); };
// A television aerial of the old sort: a boom from one point [u, o, y] to another, `n` rods across it, each `wide` long.
const aerial = (m, f, a, b, n, wide, look = IRON) => { if (m.level < 2) return; const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), c = [-d[1] / l, d[0] / l]; wire(m, f, [a, b], look, 0.009); for (let i = 0; i < n; i++) { const t = (i + 0.3) / n, w = wide * (0.62 + 0.38 * (1 - t)) * 0.5, p = a.map((v, k) => v + (b[k] - v) * t); wire(m, f, [[p[0] + c[0] * w, p[1] + c[1] * w, p[2]], [p[0] - c[0] * w, p[1] - c[1] * w, p[2]]], look, 0.0045); } };

// Bigger stones up a front's two corners, long and short by turns, standing a little proud of both faces.
function corners(m, f, u0, u1, right, left, { y0 = 26, y1 = 30.2, high = 0.34 } = {}) {
  if (m.level < 2) return; for (const [u, s, how] of [[u0, 1, left], [u1, -1, right]]) if (how) for (let y = y0, i = 0; y < y1 - 0.12; i++) {
    const h = Math.min(y1 - y, high * (0.75 + 0.5 * chance(i * 3.1 + u))), long = i % 2, l = (long ? 0.52 : 0.3) * (0.85 + 0.3 * chance(i * 7.7 + u)), d = (long ? 0.28 : 0.55) * (0.85 + 0.3 * chance(i * 5.3 + u)), c = how.tones[Math.floor(chance(i * 1.9 + u) * how.tones.length)].map((v) => v * (0.92 + 0.16 * chance(i + u)));
    block(m, f, Math.min(u - s * 0.017, u + s * l), Math.max(u - s * 0.017, u + s * l), -d, 0.007, y + 0.008, y + h - 0.012, { ...of('concrete', 0), color: c }, { back: true, c: 0.022 }); y += h; }
}

// ---- Rose Cottage
const AL = 10.96, AB = -5.41, AR = 32.19, AM = -2.7, AF = 0.705, aRoof = (o) => AR - Math.abs(o - AM) * AF, ROSE = 25.5;
const BLUEGREY = [0x6b6d73, 0x75777c, 0x62646a, 0x7d7e82, 0x706e6a], MOSS = [0x77704f, 0x6b6750, 0x84795a];
function rose(m) {
  const f = A, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, T = aRoof(0) - 0.03;
  const ups = [[2.28, 3.35], [4.22, 5.38], [6.42, 7.5]].map(([a, b]) => sash(a, b, 28.8, 29.95)), lows = [[2.4, 3.5, 26.85, 28.05], [6.42, 7.62, 26.7, 27.95]].map((q) => sash(...q));
  granite(m, f, { u0: 0, u1: AL, y0: ROSE, top: [[0, T], [AL, T]], holes: [...ups, ...lows] }, 'coursed', { ...FRONT, seed: 41 });
  for (const h of [...ups, ...lows]) if (some) { // the reveals are rendered, their edges run a little on to the stones; slate sills upstairs, painted ones below
    for (const [u, s] of [[h.u0, 1], [h.u1, -1]]) m.flat(f, [[u + s * 0.004, 0.004, h.y0], [u + s * 0.004, -0.15, h.y0], [u + s * 0.004, -0.15, h.y1], [u + s * 0.004, 0.004, h.y1]], [s, 0, 0], REVEAL);
    if (fine) { if (h.y0 > 28) box(m, f, h.u0 - 0.1, h.u1 + 0.1, -0.13, 0.09, h.y0 - 0.1, h.y0, SILL); else box(m, f, h.u0, h.u1, -0.13, 0.025, h.y0 - 0.02, h.y0 + 0.05, WHITE); box(m, f, h.u0 - 0.24, h.u1 + 0.22, -0.05, 0.014, h.y1, h.y1 + 0.24, of('concrete', 0x857f76)); }
  }
  const line = [[0, T], [AM, AR - 0.03], [AB, aRoof(AB) - 0.03]], win = sash(-4.86, -3.92, 28.65, 29.84);
  const [, sb] = end(m, f, AL, 1, line, rubble(m, SOUTH, 43), ROSE, [win]); end(m, f, 0, -1, line, rubble(m, NORTH, 45), ROSE);
  const back = f.back(0, 0); granite(m, back, { u0: -AL, u1: 0, o: -AB, y0: ROSE, top: [[-AL, aRoof(AB) - 0.03], [0, aRoof(AB) - 0.03]] }, 'coursed', { ...FRONT, seed: 47 });
  slates(m, f, { u0: -0.05, u1: AL + 0.05, mid: AM, top: AR, front: [0.17, aRoof(0.17)], back: [AB - 0.17, aRoof(AB - 0.17)], slate: BLUEGREY, growth: MOSS, grown: lichen({ ridge: 0.45, all: 0.13, seed: 4 }), along: of('concrete', 0x5d5b58), seed: 11 });
  // the stacks: bare cement, the south one flush with the gable and carrying a pot under a round black cowl
  stack(m, f, AL - 0.31, -2.62, 0.6, 0.86, 31.2, 32.62, CEMENT); stack(m, f, 0.27, -2.62, 0.5, 0.53, 31.2, 32.71, CEMENT);
  pot(m, f, AL - 0.32, -2.62, [[0.15, 32.6], [0.14, 32.7], [0.13, 32.79], [0.15, 32.8]], of('concrete', 0x6e4236)); pot(m, f, AL - 0.32, -2.62, [[0.13, 32.78], [0.12, 32.83], [0.19, 32.835], [0.175, 32.88], [0.1, 32.93], [0.001, 32.945]], BLACK);
  if (some) { // grey boards under the white gutter; cement up the gables' edges
    box(m, f, 0.02, AL - 0.02, 0, 0.13, T - 0.2, T - 0.05, of('concrete', 0x77756f));
    for (const [g, s, w, look] of [[f.across(0, 0, -1), 1, 0.23, CEMENT], [f.across(AL, 0, 1), -1, 0.12, of('concrete', 0xb3a68c)]]) for (const [a, b] of [[0, AM], [AB, AM]]) m.flat(g, [[s * a, 0.02, aRoof(a) - 0.04], [s * b, 0.02, AR - 0.04], [s * b, 0.02, AR - 0.05 - w], [s * a, 0.02, aRoof(a) - 0.05 - w]], [0, 1, 0], look);
  }
  if (near) gutter(m, f, -0.06, AL + 0.06, 0.13, T + 0.0, WHITE); else if (some) m.box(f, -0.06, AL + 0.06, 0.13, 0.25, T - 0.06, T + 0.01, WHITE, { under: true });
  if (!fine) return;
  sb(-5.02, -3.68, -0.04, 0.02, 29.84, 30.12, of('concrete', 0x776d5f)); sb(-4.98, -3.8, -0.1, 0.09, 28.54, 28.64, SILL);
  // a square pipe at the north corner that turns off round the end, over the garden wall
  { const q = 0.035, k = (a, b, c, d, y, z) => box(m, f, a, b, c, d, y, z, WHITE); k(0.1 - q, 0.1 + q, 0.03, 0.03 + 2 * q, 28.85, 30.12); k(0.07, 0.13, 0.03, 0.22, 30.06, 30.13); for (const y of [29.95, 29.0]) k(0.05, 0.15, 0.02, 0.115, y, y + 0.05); m.mesh.bar(f.at(0.1, 0.065, 28.88), f.at(-0.06, 0.05, 28.8), 0.05, WHITE, 4); m.mesh.bar(f.at(-0.06, 0.07, 28.82), f.at(-0.06, -0.85, 28.35), 0.05, WHITE, 4); }
  wire(m, f, [[2.12, 0.02, 29.9], [2.14, 0.02, 28.72], [2.16, 0.02, 27.2]]); wire(m, f, [[6.25, 0.02, 30.0], [6.27, 0.02, 28.7], [6.3, 0.02, 26.7]]);
  for (const [u, b, n] of [[2.05, -1.15, 10], [6.45, -1.0, 9]]) { box(m, f, u - 0.05, u + 0.05, 0, 0.14, 29.5, 29.7, BLACK); wire(m, f, [[u, 0.12, 29.55], [u + 0.01, 0.32, 29.9], [u + 0.02, 0.34, 30.52]], IRON, 0.009); aerial(m, f, [u + 0.15, 0.34, 30.5], [u + b, 0.5, 30.58], n, 0.5, of('concrete', 0x8f8f8c)); }
  corners(m, f, 0, AL, SOUTH);
}
// The porch in the corner between the gable and the wing, new about 2015: oiled boards on a low stone wall, a white door between two narrow lights of clouded glass, a slate lid.
function porch(m) {
  const f = A, g = f.across(AL, 0, 1), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, P = 1.1, a = 3.48, b = 5.37, FLOOR = 26.03, lid = (o) => 28.5 - o * 0.255, BOARD = of('concrete', 0x59381f), TRIM = of('concrete', 0x684125), SMOKE = of('concrete', 0x8f9a9e), DAMP = { ...WING, seed: 51 };
  const light = { u0: 0.22, u1: 0.98, y0: 27.4, y1: 27.94, style: 'one', make: 'casement', paint: WHITE, frame: 0.05, deep: 0.05, sill: false, ajar: false }, side = new Frame(...[0, 2].map((i) => f.at(AL, -a, 0)[i]), ...f.t), top = [[0, lid(0) - 0.04], [P, lid(P) - 0.04]];
  m.wall(side, { u0: 0, u1: P, y0: 26.82, top, look: BOARD, holes: [light] }); granite(m, side, { u0: 0, u1: P, o: 0.01, y0: ROSE, top: [[0, 26.82], [P, 26.82]] }, 'coursed', DAMP);
  if (near) for (const [y0, y1, holes] of [[26.82, 27.9, [light]], [27.9, lid(P) - 0.05, [light]]]) shiplap(m, side, { o: 0, y0, y1, span: () => [0, P], holes }, BOARD, { high: 0.15, thick: 0.018, seed: 6, vary: 0.12 });
  if (near) for (let y = lid(P) - 0.05; y < lid(0) - 0.09; y += 0.12) shiplap(m, side, { o: 0, y0: y, y1: Math.min(y + 0.12, lid(0) - 0.06), span: (h) => [0, Math.max(0.02, Math.min(P, (28.46 - h) / 0.255))] }, BOARD, { high: 0.12, thick: 0.018, seed: y, vary: 0.12 });
  const head = lid(P) - 0.05, door = { u0: 4.0, u1: 4.86, y0: FLOOR, y1: 28.02, style: 'door', leaf: 'half', panes: [1, 1], paint: WHITE, frame: TRIM, deep: 0.07, sill: false, step: false }, narrow = [[3.6, 3.78], [5.05, 5.22]].map(([u0, u1]) => ({ u0, u1, y0: 27.0, y1: 27.98 }));
  m.wall(g, { u0: a, u1: b, o: P, y0: 26.82, top: [[a, head], [b, head]], look: BOARD, holes: [{ ...door, y0: 26.82, style: null }] }); m.opening(g, P, door, BOARD);
  for (const [u0, u1] of [[a, 4.0], [4.86, b]]) granite(m, g, { u0, u1, o: P + 0.01, y0: ROSE, top: [[u0, 26.82], [u1, 26.82]] }, 'coursed', { ...DAMP, seed: 53 }); m.flat(g, [[4.0, P, ROSE], [4.86, P, ROSE], [4.86, P, FLOOR], [4.0, P, FLOOR]], [0, 1, 0], CEMENT);
  if (some) for (const { u0, u1, y0, y1 } of narrow) m.flat(g, [[u0, P + 0.022, y0], [u1, P + 0.022, y0], [u1, P + 0.022, y1], [u0, P + 0.022, y1]], [0, 1, 0], SMOKE);
  if (near) { const holes = narrow; shiplap(m, g, { o: P, y0: 26.82, y1: 28.02, span: () => [a, 3.93], holes }, BOARD, { high: 0.085, thick: 0.02, seed: 8, vary: 0.14 }); shiplap(m, g, { o: P, y0: 26.82, y1: 28.02, span: () => [4.93, b], holes }, BOARD, { high: 0.085, thick: 0.02, seed: 9, vary: 0.14 }); }
  if (fine) { for (const [u0, u1, y0, y1] of [[3.93, 4.0, FLOOR - 0.03, 28.08], [4.86, 4.93, FLOOR - 0.03, 28.08], [a, b, 28.02, head]]) box(m, g, u0, u1, P - 0.05, P + 0.035, y0, y1, TRIM); box(m, g, 3.96, 4.9, P - 0.05, P + 0.12, FLOOR - 0.08, FLOOR - 0.01, of('concrete', 0x77706a)); box(m, g, a - 0.03, a + 0.06, P - 0.04, P + 0.03, 26.7, head, BLACK); box(m, f, AL + 0.0, AL + 0.05, -a, -a + 0.14, 27.72, 27.86, WHITE); wire(m, f, [[AL + 0.02, -a + 0.05, 27.72], [AL + 0.02, -a + 0.05, 26.5]], WHITE, 0.012); }
  slated(m, g, { left: () => a - 0.1, right: () => b + 0.02, top: [0, lid(0)], foot: [P + 0.24, lid(P + 0.24)], slate: [0x3f4246, 0x474a4e, 0x393b40], growth: [0x55564c], grown: lichen({ ridge: 0, all: 0.05 }), wide: 0.25, gauge: 0.2, seed: 21 });
  if (some) { const q = P + 0.24, DK = of('concrete', 0x2d2c2b); m.flat(g, [[a - 0.1, 0, lid(0) - 0.05], [b + 0.02, 0, lid(0) - 0.05], [b + 0.02, q, lid(q) - 0.05], [a - 0.1, q, lid(q) - 0.05]], [0, 0, -1], DK); m.flat(g, [[a - 0.1, 0, lid(0) - 0.05], [a - 0.1, q, lid(q) - 0.05], [a - 0.1, q, lid(q) + 0.03], [a - 0.1, 0, lid(0) + 0.03]], [-1, 0, 0], DK); m.flat(g, [[a - 0.1, q, lid(q) - 0.05], [b + 0.02, q, lid(q) - 0.05], [b + 0.02, q, lid(q) + 0.03], [a - 0.1, q, lid(q) + 0.03]], [0, 1, 0], DK); }
  if (near) gutter(m, g, a - 0.1, b, P + 0.2, lid(P + 0.24) - 0.0, BLACK); if (!some) return;
  // the water butt under the corner's pipe, ribbed, blue-black
  { const r = [[0.27, 26.0]]; for (let i = 0; i < 5; i++) { const y = 26.04 + i * 0.17; r.push([0.285 + 0.012 * Math.sin(i), y], [0.3 + 0.012 * Math.sin(i), y + 0.02], [0.3 + 0.012 * Math.sin(i), y + 0.13], [0.285 + 0.012 * Math.sin(i), y + 0.15]); } r.push([0.27, 26.9], [0.25, 26.93], [0.25, 26.96], [0.2, 26.99], [0.001, 27.0]); pot(m, f, 12.36, -3.62, fine ? r : [r[0], [0.3, 26.5], [0.27, 26.9], [0.001, 27.0]], gloss(0x26343d, 'black')); if (fine) wire(m, f, [[AL + P + 0.07, -a + 0.0, 27.3], [12.2, -3.52, 27.2], [12.3, -3.6, 27.0]], BLACK, 0.03); }
}
// The wing behind, older and one storey: grey slates under a slurry of cement, a hip of newer dark ones against the house, a tall stack at the far end with a clay pot under a horned cowl.
const WL = 7.55, WM = -2.85, WR = 31.1, WF = 0.64, wRoof = (o) => WR - Math.abs(o - WM) * WF, WE = 0.16, HIP = 1.25;
function wing(m) {
  const f = W, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, T = wRoof(0) - 0.05, SLURRY = [0x7d7c76, 0x86847d, 0x74736e, 0x8c8a82], GREYER = [0x9b9a90, 0x8f8d7e], back = f.back(0, 0);
  granite(m, f, { u0: 0, u1: WL, y0: ROSE, top: [[0, T], [WL, T]] }, 'coursed', { ...WING, seed: 55 }); granite(m, back, { u0: -WL, u1: 0, o: -2 * WM, y0: ROSE, top: [[-WL, T], [0, T]] }, 'coursed', { ...WING, seed: 57 });
  end(m, f, WL, 1, [[0, T], [WM, WR - 0.05], [2 * WM, T]], rubble(m, WING, 59), ROSE); { const g = f.across(0, 0, -1); granite(m, g, { u0: 2 * WM, u1: 0, y0: ROSE, top: [[2 * WM, T], [0, T]] }, 'coursed', { ...WING, seed: 61, mortar: of('concrete', 0x8d8778) }); }
  const e = wRoof(WE), run = Math.hypot(WE - WM, WR - e), slope = (v) => (HIP * (run - v)) / run - (0.12 * v) / run, grown = lichen({ ridge: 0.25, all: 0.16, seed: 8 }), DARK = of('concrete', 0x3a3936);
  slated(m, f, { left: slope, right: () => WL + 0.06, top: [WM, WR], foot: [WE, e], slate: SLURRY, growth: GREYER, grown, wide: 0.24, gauge: 0.2, thick: 0.022, seed: 31 }); slated(m, f, { left: slope, right: () => WL + 0.06, top: [WM, WR], foot: [2 * WM - WE, e], slate: SLURRY, growth: GREYER, grown, wide: 0.24, gauge: 0.2, thick: 0.022, seed: 33 });
  { const g = f.across(0, 0, -1), hr = Math.hypot(HIP + 0.12, WR - e); slated(m, g, { left: (v) => WM - ((-WM + WE) * v) / hr, right: (v) => WM + ((-WM + WE) * v) / hr, top: [-HIP, WR], foot: [0.12, e], slate: [0x3b3f45, 0x454950, 0x34383d], growth: [0x565a5c], grown: lichen({ ridge: 0, all: 0.04 }), wide: 0.25, gauge: 0.17, seed: 35 }); }
  if (some) for (const o of [WE, 2 * WM - WE]) { m.flat(f, [[-0.12, o, e - 0.06], [WL + 0.06, o, e - 0.06], [WL + 0.06, o, e + 0.03], [-0.12, o, e + 0.03]], [0, o > 0 ? 1 : -1, 0], DARK); m.flat(f, [[-0.12, o, e - 0.06], [WL + 0.06, o, e - 0.06], [WL + 0.06, WM, e - 0.06], [-0.12, WM, e - 0.06]], [0, 0, -1], DARK); m.flat(f, [[WL + 0.06, o, e - 0.05], [WL + 0.06, WM, WR - 0.05], [WL + 0.06, WM, WR + 0.03], [WL + 0.06, o, e + 0.03]], [1, 0, 0], DARK); }
  if (some) m.flat(f, [[-0.12, WE, e - 0.06], [-0.12, 2 * WM - WE, e - 0.06], [-0.12, 2 * WM - WE, e + 0.03], [-0.12, WE, e + 0.03]], [-1, 0, 0], DARK);
  if (fine) { const LIME = of('concrete', 0x8f8c82); m.mesh.bar(f.at(HIP, WM, WR + 0.02), f.at(WL, WM, WR + 0.02), 0.06, LIME, 6); for (const o of [WE, 2 * WM - WE]) m.mesh.bar(f.at(HIP, WM, WR + 0.02), f.at(-0.1, o, e + 0.02), 0.055, LIME, 6); }
  if (near) { gutter(m, f, -0.1, WL, WE - 0.02, e - 0.01, BLACK); gutter(m, f.across(0, 0, -1), -1.75, 0.18, 0.1, e - 0.01, BLACK); }
  // the stack: a drip course low down, its corners off, dark with weather
  const OLDCEM = of('concrete', 0x5f5a50), s = [WL - 0.36, WM]; box(m, f, s[0] - 0.36, s[0] + 0.36, s[1] - 0.4, s[1] + 0.4, 30.6, 31.38, OLDCEM); if (some) box(m, f, s[0] - 0.42, s[0] + 0.42, s[1] - 0.46, s[1] + 0.46, 31.32, 31.42, OLDCEM); block(m, f, s[0] - 0.3, s[0] + 0.3, s[1] - 0.33, s[1] + 0.33, 31.4, 32.4, OLDCEM, { back: true, c: 0.06 });
  pot(m, f, ...s, [[0.14, 32.36], [0.14, 32.46], [0.12, 32.48], [0.115, 32.62], [0.135, 32.63], [0.135, 32.67], [0.09, 32.67]], of('concrete', 0xa98a4e));
  if (fine) for (const k of [-1, 1]) { const x = s[1] + k * 0.17; m.mesh.bar(f.at(s[0], s[1], 32.74), f.at(s[0], x, 32.74), 0.05, OLDCEM, 8); m.mesh.bar(f.at(s[0], x, 32.64), f.at(s[0], x, 32.94), 0.055, OLDCEM, 8); }
}
// The flat-roofed room between the house and the wing. Of it P1087 shows only a dark edge with a white pipe over it.
function flat(m) {
  const f = A, a = 3.6, b = 7.4, q = -12.6, T = 28.86, WALL = of('render', 0xc9c5ba), EDGE = gloss(0x2b2a29, 'black'); m.wall(f.back(0, 0), { u0: -b, u1: -a, o: -q, y0: ROSE, top: [[-b, T], [-a, T]], look: WALL, holes: m.level > 0.5 ? [sash(-6.4, -4.8, 27.6, 28.6, { style: 2, make: 'casement' })] : [] }); end(m, f, a, -1, [[AB, T], [q, T]], plain(m, WALL), ROSE, m.level > 0.5 ? [sash(-9.6, -8.4, 27.6, 28.6, { style: 2, make: 'casement' })] : []);
  m.box(f, a - 0.12, b, q - 0.12, AB, T - 0.02, 29.04, of('concrete', 0x5d5e5e), { under: true, back: true }); if (m.level > 1) { box(m, f, a - 0.15, a - 0.12, q - 0.15, AB, T - 0.12, 29.06, EDGE); m.mesh.bar(f.at(a - 0.2, -5.6, 29.0), f.at(a - 0.2, -5.6, 26.8), 0.04, WHITE, 8); }
}

// What lies about it: the old garden wall of boulders from its north corner, the wall of heaped stones across the lane, pale beach stones banked up under the south end, slabs before the porch, a little box of old boards by the corner.
const DRY = hues([0x6f6a60, 0x7b7569, 0x635f56, 0x847d70, 0x71665a]), HEAP = hues([0x7a7268, 0x878075, 0x6c665e, 0x8f897e, 0x7c7064]), BEACH = hues([0x9c9384, 0x8a8174, 0xaba292, 0x7d7468, 0x978a78]);
// Boulders heaped into a wall along [u, o, foot, top] points, each its own shape and smooth, the face at `side` of the line and the top; behind them stands the mapped wall.
function heaped(m, f, line, { tones, side = 1, wide = 0.6, size = 0.36, seed = 1 }) {
  if (m.level < 2) return; const big = m.level > 2 ? 1 : 1.35;
  for (let k = 1; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), e = [d[0] / L, d[1] / L], n = [-e[1] * side, e[0] * side], turn = Math.atan2(e[1], e[0]), high = Math.max(a[3] - a[2], b[3] - b[2]), rows = Math.round(high / (size * big * 0.6));
    for (let j = 0; j <= rows; j++) for (let c = 0, x = 0; x < L; c++) { const s = seed + k * 91 + j * 13.7 + c * 3.31, l = Math.min(size * big * (0.7 + 0.75 * chance(s)), Math.max(0.15, L - x + 0.05)), t = Math.min(1, (x + l / 2) / L), foot = a[2] + (b[2] - a[2]) * t, top = a[3] + (b[3] - a[3]) * t, crown = j === rows, h = ((top - foot) / rows) * (1.15 + 0.35 * chance(s + 1)), y = crown ? top - h * 0.35 : foot + ((top - foot) * (j + 0.45)) / rows + 0.05 * (chance(s + 2) - 0.5), out = crown ? 0 : (wide / 2 - 0.1) * (1.15 - 0.25 * (j / rows)) + 0.07 * (chance(s + 3) - 0.5);
      const at = [a[0] + e[0] * (x + l / 2) + n[0] * out, a[1] + e[1] * (x + l / 2) + n[1] * out]; boulder(m, f, ...at, y, [l * 1.12, crown ? wide * 0.95 : 0.34, h], turn + 0.35 * (chance(s + 4) - 0.5), s, { tones }); x += l * 0.98; } }
}
function about(m) {
  const f = A, near = m.level > 2, fine = m.level > 1; if (m.level < 0.5) return;
  heaped(m, f, [[-0.05, 0.02, 26.7, 28.45], [-7.5, 0.2, 26.6, 28.25]], { tones: DRY, side: -1, wide: 0.6, size: 0.34, seed: 5 });
  m.box(f, 2.0, 8.6, 5.42, 5.9, 26.6, 27.6, of('rubble', 0x7d7367), { back: true, under: true }); heaped(m, f, [[1.9, 5.55, 26.75, 27.85], [5.2, 5.6, 26.7, 27.9], [8.7, 5.5, 26.6, 27.7]], { tones: HEAP, side: -1, wide: 0.6, size: 0.36, seed: 9 }); heaped(m, M, [[-0.9, 2.02, 26.2, 27.45], [2.9, 1.9, 26.0, 27.2], [6.8, 1.79, 25.6, 26.7]], { tones: DRY, side: 1, wide: 0.6, size: 0.36, seed: 13 });
  if (!fine) return; const SLAB = of('concrete', 0x9c978b), FLAG = stones([0x5c5d5f, 0x66676a]);
  for (const [a, b, c, d, y, k] of [[12.55, 13.9, -5.3, -3.9, 26.06, SLAB], [12.1, 12.62, -4.95, -4.45, 26.08, FLAG[0]], [12.15, 12.75, -4.5, -3.95, 26.09, FLAG[1]], [12.6, 13.1, -4.2, -3.75, 26.085, FLAG[0]]]) box(m, f, a, b, c, d, 25.8, y, k);
  oldBoards(m, f, { u0: 10.38, u1: 10.72, o: 0.5, y0: 26.25, y1: 26.62, way: 'u', wide: 0.12, wood: [0x5a4c3b, 0x665743, 0x4e4234], seed: 5 }); box(m, f, 10.38, 10.72, 0.2, 0.5, 26.2, 26.62, of('concrete', 0x4f4436)); box(m, f, 10.34, 10.76, 0.16, 0.56, 26.62, 26.66, of('concrete', 0x6b6150));
  for (let i = 0; i < (near ? 130 : 34); i++) { const q = (k) => chance(i * 5.71 + k * 17.3), t = q(1), w = q(2), u = 12.0 + 0.95 * w + 0.15 * t, o = -3.15 + 2.4 * t, y = 26.06 + (1 - w) * 0.3 + 0.2 * t - (i % 2) * 0.14 + 0.05 * q(3), s = 0.045 + 0.09 * q(4) ** 2; boulder(m, f, u, o, y, [s * 2, s * 1.5, s * 1.1], q(5) * 6.3, i, { tones: BEACH }); }
}

// ---- Myrtle Cottage, as repaired in 2016: bare granite, new slates, black gutters. Sizes from its drawings, set 1.04 m lower than they say so as to stand where the photographs have it.
const ML = 12.95, MB = -5.05, MR = 30.68, MM = -2.55, MF = 0.63, mRoof = (o) => MR - Math.abs(o - MM) * MF, MYRTLE = 24.5, NEW = [0x7f7c79, 0x8a8783, 0x747270, 0x918e89], NEWER = [0x8c887d];
const N = within(M, -3.77, MB, 0.181, 0.984), NL = 5.13; // the lean-to's skew end wall, u from the back
function myrtle(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, T = mRoof(0) - 0.03, back = f.back(0, 0), STONE = of('concrete', 0x9b8e7c), LINTEL = of('concrete', 0x92867a);
  const ups = [[3.31, 4.09, 27.84], [6.26, 7.1, 27.78], [9.98, 10.86, 27.77]].map(([a, b, y]) => sash(a, b, y, 28.76)), lows = [[1.9, 2.79, 26.22, 27.34], [6.1, 7.01, 26.07, 27.19], [10.2, 11.07, 26.05, 27.19]].map((q) => sash(...q));
  const door = { u0: 8.03, u1: 8.94, y0: 25.24, y1: 27.15, style: 'door', leaf: 'half', panes: [2, 2], paint: WHITE, frame: WHITE, deep: 0.16, sill: false, step: false };
  granite(m, f, { u0: 0, u1: ML, y0: MYRTLE, top: [[0, T], [ML, T]], holes: [...ups, ...lows, door] }, 'coursed', { ...CLEAN, seed: 71 });
  if (fine) { for (const h of [...ups, ...lows]) box(m, f, h.u0 - 0.08, h.u1 + 0.08, -0.13, 0.07, h.y0 - 0.07, h.y0, SILL); for (const h of [...lows, door]) box(m, f, h.u0 - (h === lows[0] ? 0.1 : 0.2), h.u1 + (h === lows[0] ? 0.1 : 0.2), -0.1, 0.018, h.y1, h.y1 + 0.17, LINTEL); box(m, f, 7.9, 9.05, -0.1, 0.35, 25.05, 25.24, STONE); box(m, f, 9.42, 9.52, 0, 0.13, 27.35, 27.5, BLACK); pipe(m, f, ML - 0.1, 0, 25.4, T - 0.1, BLACK, 0.18); corners(m, f, 0.02, ML, CLEAN, CLEAN, { y0: 25, y1: 28.8 }); }
  const line = [[0, T], [MM, MR - 0.03], [MB, mRoof(MB) - 0.03]], [, sb] = end(m, f, ML, 1, line, rubble(m, CLEAN, 73), MYRTLE, some ? [sash(-1.43, -0.56, 28.36, 29.12, { style: { split: [0.5] }, make: 'casement', frame: 0.07 })] : []); end(m, f, 0, -1, line, rubble(m, CLEAN, 75), MYRTLE);
  if (fine) sb(-1.55, -0.44, -0.05, 0.02, 29.12, 29.28, LINTEL); if (near) wire(m, f, [[ML + 0.05, 0, 27.95], [ML + 0.05, MB, 27.72]], BLACK, 0.03);
  granite(m, back, { u0: -ML, u1: 0, o: -MB, y0: MYRTLE, top: [[-ML, mRoof(MB) - 0.03], [0, mRoof(MB) - 0.03]], holes: some ? [sash(-8.71, -7.79, 27.55, 28.41), sash(-10.38, -9.5, 25.79, 27.02)] : [] }, 'coursed', { ...CLEAN, seed: 77 }); if (fine) for (const [a, b, y] of [[-8.85, -7.65, 28.41], [-10.5, -9.38, 27.02]]) box(m, back, a, b, -MB - 0.1, -MB + 0.02, y, y + 0.17, LINTEL);
  slates(m, f, { u0: -0.05, u1: ML + 0.05, mid: MM, top: MR, front: [0.22, mRoof(0.22)], back: [MB - 0.2, mRoof(MB - 0.2)], slate: NEW, growth: NEWER, grown: lichen({ ridge: 0.1, all: 0.08, seed: 5 }), along: of('concrete', 0x7c7872), wide: 0.25, gauge: 0.16, seed: 41 });
  if (some) box(m, f, 0, ML, 0, 0.12, T - 0.16, T - 0.05, of('concrete', 0x6a6864)); if (near) { gutter(m, f, -0.05, ML + 0.05, 0.13, T - 0.0, BLACK); gutter(m, back, -ML, 0, -MB + 0.1, mRoof(MB) - 0.03, BLACK); } else if (some) m.box(f, -0.05, ML + 0.05, 0.12, 0.24, T - 0.07, T, BLACK, { under: true });
  // two stacks of granite, each with a band low down, narrower above it: one capped off, one with a tall red pot
  for (const [u, w, top, cap] of [[0.5, 0.31, 31.3, true], [ML - 0.29, 0.29, 31.32, false]]) { const G = of('concrete', 0x8b8478); box(m, f, u - w, u + w, MM - 0.36, MM + 0.36, 29.9, 30.94, G); if (some) box(m, f, u - w - 0.06, u + w + 0.06, MM - 0.42, MM + 0.42, 30.9, 31.0, G); const t = 0.06, q = (r, d, y) => [[u - r, MM - d, y], [u + r, MM - d, y], [u + r, MM + d, y], [u - r, MM + d, y]], a = q(w, 0.36, 30.98), b = q(w - t, 0.3, top); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.flat(f, [a[i], a[j], b[j], b[i]], [(a[i][0] + a[j][0]) / 2 - u, (a[i][1] + a[j][1]) / 2 - MM, 0.1], G); } m.flat(f, b, [0, 0, 1], G);
    if (cap) pot(m, f, u, MM, [[0.27, top - 0.02], [0.12, top + 0.13], [0.1, top + 0.2], [0.001, top + 0.2]], G); else pot(m, f, u, MM, [[0.16, top - 0.02], [0.15, top + 0.05], [0.115, top + 0.5], [0.14, top + 0.52], [0.14, top + 0.58], [0.09, top + 0.58]], of('concrete', 0x7d5448)); }
  if (fine) { const u = ML + 0.12; wire(m, f, [[u, MM + 0.2, 30.2], [u, MM + 0.2, 31.95]], IRON, 0.014); aerial(m, f, [u - 0.45, MM + 0.2, 31.85], [u + 0.5, MM + 0.1, 31.88], 8, 0.5); }
}
// Its lean-to at the north-east, with the skew end wall, and the garden room of 2016 behind: glass between stone cheeks, under slates.
function lean(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, y = (u) => 27.97 + (u + 2.85) * 0.26, back = f.back(0, 0), T0 = 28.73, foot = 27.97;
  granite(m, f, { u0: -2.845, u1: 0, y0: MYRTLE, top: [[-2.845, foot - 0.04], [0, T0 - 0.04]] }, 'coursed', { ...CLEAN, seed: 81 }); granite(m, back, { u0: 0, u1: 3.77, o: -MB, y0: MYRTLE, top: [[0, 28.94], [3.77, foot - 0.04]], holes: some ? [sash(1.86, 2.96, 27.02, 27.75, { style: 3, make: 'casement' })] : [] }, 'coursed', { ...CLEAN, seed: 83 });
  granite(m, N, { u0: 0, u1: NL, y0: MYRTLE, top: [[0, foot - 0.04], [NL, foot - 0.04]], holes: some ? [sash(0.53, 1.34, 27.27, 27.88, { style: 'one', make: 'casement' }), sash(3.38, 4.24, 27.22, 27.88, { style: 'one', make: 'casement' })] : [] }, 'coursed', { ...CLEAN, seed: 85 });
  { const far = 3.85, up = foot + far * 0.26, cut = (v) => v / Math.hypot(far + 0.15, far * 0.26 + 0.04), k = 0.184; // the slates run square to the skew wall, their two sides cut along the house's own front and back
    slated(m, N, { left: (v) => -0.05 + k * far * (1 - cut(v)), right: (v) => NL + 0.05 + k * far * (1 - cut(v)), top: [-far, up], foot: [0.15, foot - 0.04], slate: NEW, growth: NEWER, grown: lichen({ ridge: 0, all: 0.08 }), wide: 0.25, gauge: 0.16, seed: 51 }); if (some) { m.flat(N, [[-0.05, 0.15, foot - 0.1], [NL + 0.05, 0.15, foot - 0.1], [NL + 0.05, 0.15, foot], [-0.05, 0.15, foot]], [0, 1, 0], IRON); m.flat(f, [[-3.0, 0.05, foot - 0.09], [0, 0.05, y(0) - 0.05], [0, 0.05, y(0) + 0.03], [-3.0, 0.05, foot]], [0, 1, 0], IRON); } if (near) gutter(m, N, 0, NL, 0.12, foot - 0.03, BLACK); }
  if (fine) { box(m, f, -1.35, -1.23, 0, 0.03, 27.9, 28.02, IRON); box(m, f, -2.75, -2.65, 0, 0.08, 25.7, 27.75, BLACK); }
  const a = -0.92, b = 7.0, q = -7.98, e = 27.62, h = 28.84, lid = (o) => e + ((h - e) * (o - q)) / (MB - q), G = back, cheek = rubble(m, CLEAN, 87), PALE = gloss(0xdfe0da), look = of('render', 0xb9b2a4);
  end(m, f, a, -1, [[MB, h - 0.05], [q, e - 0.05]], cheek, MYRTLE); end(m, f, b, 1, [[MB, h - 0.05], [q, e - 0.05]], cheek, MYRTLE);
  slated(m, G, { left: () => -b - 0.06, right: () => -a + 0.06, top: [-MB, h], foot: [-q + 0.15, lid(q - 0.15)], slate: NEW, growth: NEWER, grown: lichen({ ridge: 0, all: 0.06 }), wide: 0.25, gauge: 0.16, seed: 53 }); if (some) { const o = -q + 0.15, y1 = lid(q - 0.15); m.flat(G, [[-b - 0.06, o, y1 - 0.1], [-a + 0.06, o, y1 - 0.1], [-a + 0.06, o, y1 + 0.03], [-b - 0.06, o, y1 + 0.03]], [0, 1, 0], PALE); m.flat(G, [[-b - 0.06, o, y1 - 0.1], [-a + 0.06, o, y1 - 0.1], [-a + 0.06, -q, y1 - 0.1], [-b - 0.06, -q, y1 - 0.1]], [0, 0, -1], PALE); }
  const doors = { u0: -2.4, u1: -0.57, y0: 25.43, y1: 27.52, style: 'door', leaf: 'half', panes: [2, 2], leaves: 2, paint: PALE, frame: PALE, deep: 0.06, sill: false, step: false }, runs = [[-6.7, -2.4, 8], [-0.57, 0.55, 2]];
  m.wall(G, { u0: -b, u1: -a, o: -q, y0: MYRTLE, top: [[-b, e - 0.05], [-a, e - 0.05]], look, holes: [doors, ...runs.map(([u0, u1]) => ({ u0, u1, y0: 26.02, y1: 27.52, style: fine ? null : 'one', make: 'casement', deep: 0.05, paint: PALE, sill: false, ajar: false }))] });
  if (fine) for (const [u0, u1, n] of runs) { glazing(m, G, -q - 0.02, { u0, u1, y0: 26.02, top: [[u0, 27.52], [u1, 27.52]], at: Array.from({ length: n - 1 }, (_, i) => u0 + ((u1 - u0) * (i + 1)) / n), rails: [26.76], look: PALE, w: 0.07, seed: 92 }); box(m, G, u0 - 0.05, u1 + 0.05, -q - 0.1, -q + 0.08, 25.95, 26.02, PALE); }
}

// ---- Atlantic Cottage: its long wall to the lane is worn whitewash; slates with their joints slurried pale, a ridge of crested clay, two stacks.
const DL = 8.6, DB = -5.85, DR = 31.6, DM = -3.05, DF = 0.645, dRoof = (o) => DR - Math.abs(o - DM) * DF, ATLANTIC = 25;
function atlantic(m) {
  const f = D, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, T = dRoof(0) - 0.05, B = dRoof(DB) - 0.05, line = [[0, T], [DM, DR - 0.05], [DB, B]], CREST = of('concrete', 0x9c7a66), GREY = of('concrete', 0x77736a), S = f.back(0, 0), DOOR = gloss(0x3d5866, 'navy');
  granite(m, f, { u0: 0, u1: DL, y0: ATLANTIC, top: [[0, T], [DL, T]], holes: [sash(2.05, 2.95, 28.72, 29.32, { style: { split: [0.5] }, make: 'casement', paint: gloss(0xa9b8c0, 'grey'), frame: 0.07 })] }, 'coursed', { ...WASH, seed: 91 });
  end(m, f, 0, -1, line, rubble(m, WASH, 93), ATLANTIC); end(m, f, DL, 1, line, rubble(m, WASH, 95), ATLANTIC);
  // the garden side by its listing: three windows above; below, a half-glazed door to the left, a panelled one to the right and a window between. Seen from there the outshut stands at the left
  granite(m, S, { u0: -DL, u1: 0, o: -DB, y0: ATLANTIC, top: [[-DL, B], [0, B]], holes: some ? [...[-7.3, -4.3, -1.7].map((u) => sash(u - 0.45, u + 0.45, 28.3, 29.3)), sash(-3.35, -2.4, 26.75, 27.95), { u0: -5.2, u1: -4.3, y0: 26.1, y1: 28.05, style: 'door', leaf: 'half', paint: DOOR, frame: WHITE, deep: 0.15, sill: false }, { u0: -1.35, u1: -0.45, y0: 26.1, y1: 28.05, style: 'door', leaf: 'panel', paint: DOOR, frame: WHITE, deep: 0.15, sill: false }] : [] }, 'coursed', { ...WASH, seed: 97 });
  const E = 5.6, q = -8.2, y = (o) => 27.45 + (o - q) * 0.6; end(m, f, E, -1, [[DB, y(DB) - 0.05], [q, y(q) - 0.05]], rubble(m, WASH, 98), ATLANTIC); end(m, f, DL, 1, [[DB, y(DB) - 0.05], [q, y(q) - 0.05]], rubble(m, WASH, 99), ATLANTIC); granite(m, S, { u0: -DL, u1: -E, o: -q, y0: ATLANTIC, top: [[-DL, y(q) - 0.05], [-E, y(q) - 0.05]], holes: some ? [sash(-7.6, -6.7, 26.3, 27.2)] : [] }, 'coursed', { ...WASH, seed: 96 });
  const old = { slate: [0x4d4e51, 0x58595b, 0x434447, 0x626260], growth: [0xa19e94, 0x8f8c80, 0xb0ada3], grown: lichen({ ridge: 0.1, all: 0.2, seed: 7 }), wide: 0.3, gauge: 0.17 };
  slates(m, f, { u0: -0.06, u1: DL + 0.06, mid: DM, top: DR, front: [0.16, dRoof(0.16)], back: [DB - 0.16, dRoof(DB - 0.16)], ...old, along: CREST, seed: 61 }); slated(m, S, { left: () => -DL - 0.06, right: () => -E + 0.06, top: [-DB, y(DB)], foot: [-q + 0.15, y(q - 0.15)], ...old, seed: 67 }); if (some) for (const [u, s] of [[E - 0.06, -1], [DL + 0.06, 1]]) m.flat(f, [[u, DB, y(DB) - 0.05], [u, q - 0.15, y(q - 0.15) - 0.05], [u, q - 0.15, y(q - 0.15) + 0.03], [u, DB, y(DB) + 0.03]], [s, 0, 0], IRON);
  if (near) for (let u = 1.0, i = 0; u < DL; u += 0.2, i++) block(m, f, u, u + 0.13, DM - 0.018, DM + 0.018, DR + 0.15, DR + 0.255 + 0.01 * chance(i), CREST, { back: true, c: 0.04 }); else if (fine) box(m, f, 0.95, DL, DM - 0.02, DM + 0.02, DR + 0.13, DR + 0.23, CREST);
  if (some) box(m, f, 0, DL, 0, 0.05, T - 0.2, T - 0.02, of('concrete', 0x9b978d)); if (near) gutter(m, f, -0.06, DL + 0.06, 0.08, T - 0.0, BLACK); else if (some) m.box(f, -0.06, DL + 0.06, 0.05, 0.18, T - 0.06, T + 0.02, BLACK, { under: true });
  stack(m, f, 0.4, DM, 0.78, 0.62, 30.6, 31.95, GREY); stack(m, f, DL - 0.35, DM, 0.62, 0.6, 30.6, 31.9, GREY); if (some) box(m, f, 0.04, 0.76, DM - 0.36, DM + 0.36, 31.85, 31.95, GREY);
  pot(m, f, 0.42, DM, [[0.16, 31.93], [0.15, 32.0], [0.125, 32.36], [0.15, 32.37], [0.15, 32.42], [0.12, 32.44], [0.17, 32.45], [0.06, 32.56], [0.001, 32.6]], of('concrete', 0x4a3a35));
}

// ---- The barn: rubble under grey sheets. P1087 shows its north-east gable only; the rest is as its listing and the survey have it.
const CL = 10.54, CB = -4.2, CR = 28.25, CM = -2.2, FOLD = 23.8, SHEET = of('sheet', 0x8f918f);
function barn(m) {
  const f = C, some = m.level > 0.5, fine = m.level > 1, front = 26.86, rear = 27.26, line = [[0, front], [CM, CR - 0.05], [CB, rear]], S = f.back(0, 0), PLANK = gloss(0x5c6a63, 'grey'), LINTEL = of('concrete', 0x8c857a), OLDCEM = of('concrete', 0x7b766c);
  const shut = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 2, make: 'casement', paint: gloss(0xc9c7bd), frame: 0.06, deep: 0.18, sill: false, ajar: false }), door = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'boards', paint: PLANK, frame: PLANK, deep: 0.2, sill: false, step: false }), holes = [shut(2.2, 3.1, 25.75, 26.5), door(4.8, 5.75, 24.95, 26.6), shut(7.3, 8.2, 25.5, 26.4)], behind = [shut(-7.9, -7.35, 26.3, 26.8), shut(-5.0, -4.45, 26.3, 26.8), door(-2.5, -1.6, 25.35, 27.0)];
  granite(m, f, { u0: 0, u1: CL, y0: FOLD, top: [[0, front], [CL, front]], holes: some ? holes : [] }, 'coursed', { ...BARN, seed: 101 }); granite(m, S, { u0: -CL, u1: 0, o: -CB, y0: FOLD, top: [[-CL, rear], [0, rear]], holes: some ? behind : [] }, 'coursed', { ...BARN, seed: 103 });
  end(m, f, 0, -1, line, rubble(m, BARN, 105), FOLD); end(m, f, CL, 1, line, rubble(m, BARN, 107), FOLD); if (fine) { for (const h of holes) box(m, f, h.u0 - 0.2, h.u1 + 0.2, -0.1, 0.02, h.y1, h.y1 + 0.2, LINTEL); for (const h of behind) box(m, S, h.u0 - 0.15, h.u1 + 0.15, -CB - 0.1, -CB + 0.02, h.y1, h.y1 + 0.16, LINTEL); }
  corrugated(m, f, { u0: -0.08, u1: CL + 0.08, o0: CM, y0: CR, o1: 0.18, y1: front - 0.07 }, SHEET, { seed: 3 }); corrugated(m, f, { u0: -0.08, u1: CL + 0.08, o0: CM, y0: CR, o1: CB - 0.18, y1: rear - 0.03 }, SHEET, { seed: 5 });
  if (some) for (const s of [1, -1]) m.flat(f, [[-0.1, CM, CR + 0.05], [CL + 0.1, CM, CR + 0.05], [CL + 0.1, CM + s * 0.2, CR - 0.07], [-0.1, CM + s * 0.2, CR - 0.07]], [0, s, 2], SHEET); stack(m, f, CL - 0.35, CM, 0.65, 0.7, 27.4, 28.45, OLDCEM);
}

const make = (...parts) => (mesh, level, b, Kit = Maker) => { const m = new Kit(mesh, level); for (const p of parts) p(m); };
export const AGNES_HIGHER_TOWN = { 234965148: make(rose, porch, wing, flat, about, (m) => grow(m, 'agnesrose')), 234965146: make(myrtle, lean, (m) => grow(m, 'agnesmyrtle')), 234967162: make(atlantic, (m) => grow(m, 'agnesatlantic')), 234967157: make(barn) };
