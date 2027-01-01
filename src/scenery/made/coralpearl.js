// Coral and Pearl, the Sea Garden, Tresco: one long low building under a great hipped slate roof, white render and oak glass to the sea behind a raised terrace, boards gone silver behind, where a hipped wing stands at each end.
// Read from P1229 (the front), P1230 and P1342 (the backs) and P1273 (the south end, from below), solved together with the laser survey and the row before it (photo-tools/house).
// u runs along the front from its south end, o out from it to the sea, metres over mean sea. Coral is the south half; the wall between the two stands at u 14.
// Judged: the rooms, the two end walls, what the cabbage palms hide of the middle doors.
import { PAINTS, chance, shiplap, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { BLACK, LOOSE, by, gloss, of, on, paving, post, rowsOf, tubChair } from './seagarden.js';
import { WHITE, across, core, dry, flank, flowerpot, lamp, level, lounger, oak, shade, sign } from './seagardenslate.js';

const PLACE = [-776.31, -5791.63, 0.1939, -0.981], front = () => new Frame(...PLACE);
export const WEATHER = of('boards', 0x7c7369), BARE = of('render', 0xd9d4c6), DARKOAK = gloss(0x655337, 'brown'), FRAME = 0x6e5d43, TEAK = 0x9a7b55, CANE = of('boards', 0x7b6a55);
const COVER = of('slate', 0x555c62), HIPS = of('concrete', 0x857a69), POT = of('render', 0xa4512f), S = { o: -5.74, y: 16.76 }, FALL = 0.47, REAR = -11.65, FACE = 0.1, PARTY = 14, FLOOR = 11.6, FOOT = 10.6;
const under = (o) => S.y - FALL * Math.abs(o - S.o) - 0.04;

// Boards laid level on a wall, gone silver in the weather, each a little its own shade. top: a line of [u, y], which may peak once.
export function clad(m, g, { u0, u1, o = 0, y0, y1, top = [[u0, y1], [u1, y1]], holes = [], look = WEATHER, high = 0.15, seed = 1 }) {
  m.wall(g, { u0, u1, o, y0, top, look, holes }); if (m.level < 3) return;
  const span = (y) => { let a = null, b = null; for (let i = 1; i < top.length; i++) { const [p, v] = top[i - 1], [q, w] = top[i]; if (Math.max(v, w) < y) continue; const at = (v === w) ? null : p + ((q - p) * (y - v)) / (w - v), l = v >= y ? p : at, r = w >= y ? q : at; if (a === null) a = l; b = r; } return a === null ? [0, 0] : [a, b]; };
  shiplap(m, g, { o, y0, y1: Math.max(...top.map((t) => t[1])), span, holes }, look, { high, thick: 0.018, seed, vary: 0.17 });
}
// Oak posts at the edges of openings, from y0 to y1.
export const jambs = (m, g, list, o, y0, y1, w = 0.12, hex = FRAME, deep = 0.06) => { if (m.level > 1) for (const u of list) post(m, g, u - w / 2, u + w / 2, o, o + deep, y0, y1, hex); };
// A dark cowl on a chimney's pot.
export const cowl = (m, f, u, o, y) => { if (m.level < 2) return; const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.05, y - 0.06], [0.06, y + 0.08], [0.15, y + 0.09], [0.15, y + 0.12], [0.07, y + 0.15], [0.14, y + 0.19], [0.13, y + 0.23], [0.01, y + 0.27]], ...BLACK }); };

// A low stack on the ridge at u: rendered, a flat cap, one red pot and its cowl.
export function flue(m, f, S, u, look, pot, high = 0.52) {
  const top = S.y + high, [x, , z] = f.at(u, S.o, 0); m.box(f, u - 0.37, u + 0.37, S.o - 0.37, S.o + 0.37, S.y - 0.6, top, look, { back: true }); if (m.level < 0.6) return; m.box(f, u - 0.44, u + 0.44, S.o - 0.44, S.o + 0.44, top, top + 0.06, of('concrete', 0x8b8780), { back: true, under: true });
  m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.13, top + 0.06], [0.13, top + 0.2], [0.15, top + 0.21], [0.15, top + 0.26], [0.1, top + 0.28], [0.01, top + 0.28]], ...pot }); cowl(m, f, u, S.o, top + 0.28);
}

// The glass to the sea, each opening from the terrace to the head: [u0, u1, splits, which light has a bar across].
const GLASS = [[1.1, 4.2, [0.22, 0.58], []], [6.3, 9.5, [0.4, 0.77], [0, 0, 1]], [10.6, 13.85, [0.42, 0.83], [0, 0, 1]], [14.95, 18.3, [0.42, 0.84], [0, 0, 1]], [19.25, 22.8, [0.12, 0.47, 0.83], [1, 0, 0, 1]]];
const HEAD = 13.56, bars = (list, y0) => list.map((v) => (v ? (12.32 - y0) / (HEAD - y0) : 0));
function half(m, a, b) { // from u a to b: Coral's or Pearl's
  const f = front(), W = f.back(0, 0), fine = m.level > 1, near = m.level > 2, south = a < 1, u0 = south ? 0.05 : a, u1 = south ? b : 23.45, hole = ([p, q, split, v]) => oak(p, q, FLOOR + 0.02, HEAD, split, { paint: DARKOAK, frame: 0.1, style: { split, vent: bars(v, FLOOR) } });
  const glass = GLASS.filter((g) => g[0] >= a && g[1] <= b), y1 = under(FACE);
  m.wall(f, { u0, u1, o: FACE, y0: FOOT, top: [[u0, y1], [u1, y1]], look: BARE, holes: glass.map(hole) });
  m.box(f, u0, u1, FACE, FACE + 0.05, HEAD + 0.02, y1 - 0.03, timber(f, 0x5d4d3b, 'u'), { under: true }); jambs(m, f, glass.flatMap(([p, q, split]) => [p - 0.05, q + 0.05, ...split.filter((_, i) => i || p > 19).map((s) => p + (q - p) * s)]), FACE, FLOOR - 0.1, HEAD + 0.02, 0.15);
  if (fine) { m.box(f, u0, u1, FACE, FACE + 0.12, FLOOR - 0.25, FLOOR + 0.02, of('slate', 0x6b6a66)); for (const g of glass) lamp(m, f, (g[0] + g[1]) / 2 + 0.3, 13.72, FACE + 0.03); }
  // the roof over this half, hipped at its own end, and the wing behind, hipped too
  m.roof(f, { u0: south ? -0.38 : a, u1: south ? b : 23.87, mid: S.o, ridge: S.y, front: [FACE, under(FACE) + 0.04], back: [REAR, under(REAR) + 0.04], cover: COVER, eaves: 0.45, spout: BLACK, tiles: HIPS, hip: south ? { left: 6.14 } : { right: 6.07 } });
  const [p, q, w0, w1, end] = south ? [0.17, 5.9, 0.75, 5.4, -14.9] : [17.63, 23.29, 18.2, 22.95, -14.9], C = (p + q) / 2, H = (q - p) / 2, [cx, , cz] = f.at(C, 0, 0), w = new Frame(cx, cz, -f.n[0], -f.n[1]), top = 15.2, low = (d) => top - FALL * d;
  m.roof(w, { u0: 8.75, u1: 15.33, mid: 0, ridge: top, front: [H - 0.42, low(H - 0.42)], back: [0.42 - H, low(H - 0.42)], cover: COVER, eaves: 0.42, spout: BLACK, tiles: HIPS, hip: { right: 2.92 } });
  // behind: level boards, oak corners and glass
  const head = 13.66, hind = (l) => across(-1, l), B = south ? [oak(6.0, 8.4, FLOOR, head, [0.34, 0.67], { paint: DARKOAK, style: { split: [0.34, 0.67], vent: [0.45, 0.45, 0.45] } }), oak(10.55, 11.2, 12.68, 13.62, [], { paint: DARKOAK }), oak(12.3, 13.0, 12.68, 13.62, [], { paint: DARKOAK })] : [oak(15.0, 17.5, FLOOR, head, [0.34, 0.67], { paint: DARKOAK, style: { split: [0.34, 0.67], vent: [0.45, 0.45, 0.45] } })];
  clad(m, W, { u0: -u1, u1: -u0, o: -REAR, y0: FOOT, y1: under(REAR), holes: hind(B), seed: a + 3 });
  const G = south ? oak(1.95, 4.35, 12.3, 13.68, [0.34, 0.67], { paint: DARKOAK }) : oak(19.25, 21.85, 12.3, 13.68, [0.34, 0.67], { paint: DARKOAK }), wy = low(Math.max(w1 - C, C - w0)) - 0.05;
  clad(m, W, { u0: -w1, u1: -w0, o: -end, y0: FOOT, y1: wy, holes: hind([G]), seed: a + 5 });
  for (const [u, way, o1] of [[w0, -1, REAR], [w1, 1, REAR]]) { const { g, a: i, b: j } = flank(m, f, u, way, { o0: end, o1, y0: FOOT, y1: wy, look: WEATHER }); if (near) shiplap(m, g, { y0: FOOT, y1: wy, span: () => [i, j] }, WEATHER, { high: 0.15, thick: 0.018, seed: u, vary: 0.17 }); jambs(m, g, [i + 0.05, j - 0.05], 0, FOOT, wy, 0.1, 0x8a7a62, 0.035); }
  jambs(m, W, [-w1 + 0.05, -w0 - 0.05], -end, FOOT, wy, 0.1, 0x8a7a62, 0.035); jambs(m, W, hind([G]).flatMap((h) => [h.u0 - 0.03, h.u1 + 0.03]), -end, 12.24, 13.72, 0.1); jambs(m, W, hind(B).flatMap((h) => [h.u0 - 0.03, h.u1 + 0.03]), -REAR, FLOOR - 0.1, 13.72, 0.1);
  if (fine) { m.box(W, -G.u1 - 0.1, -G.u0 + 0.1, -end, -end + 0.1, 12.22, 12.3, timber(W, FRAME, 'u'), { under: true }); m.pipe(W, south ? -1.35 : -18.75, -end, FOOT + 0.6, 13.85, BLACK); m.pipe(W, south ? -8.75 : -14.95, -REAR, FOOT + 0.6, 13.9, BLACK); m.pipe(f, south ? 0.45 : 23.1, FACE, FOOT + 0.6, 13.8, BLACK); }
  // the end wall: boards, the front corner rendered
  { const way = south ? -1 : 1, u = south ? 0.05 : 23.45, { g, a: i, b: j } = flank(m, f, u, way, { o0: REAR, o1: FACE, y0: FOOT, y1: under(REAR), look: WEATHER }); if (near) shiplap(m, g, { y0: FOOT, y1: under(REAR), span: () => [i, j] }, WEATHER, { high: 0.15, thick: 0.018, seed: u, vary: 0.17 }); jambs(m, g, [i + 0.06, j - 0.06], 0, FOOT, under(REAR), 0.12, 0x8a7a62, 0.035); }
  const k = south ? 6.77 : 16.84; flue(m, f, S, k, BARE, POT);
  if (fine) for (const u of south ? [10.35, 13.4] : [19.2]) m.skylight(f, { u0: u - 0.3, u1: u + 0.3, mid: S.o, ridge: S.y, o: REAR, y: under(REAR) + 0.04, from: 0.45, to: 0.62 });
}

// Made ground: the terrace before the houses, held by a wall of granite with a flat coping.
const EDGE = 5.83, STONE = { look: of('rubble', 0xa89c8c), cope: of('slate', 0x8f8a80) };
// A cabbage palm with its tan flower heads (P1229): a grey trunk that forks, a great shock of leaves on each arm. heads: [along, out, height, size]; plumes: the same.
const BARK = of('rubble', 0x8f8577);
export function palm(m, f, u, o, y, heads, plumes = [], fork = 0.55) {
  const at = (a, b, h) => { const [x, , z] = f.at(u + a, o + b, 0); return [x, h, z]; }, n = m.level > 2 ? 10 : m.level > 1 ? 7 : 3, mid = y + (Math.min(...heads.map((h) => h[2])) - y) * fork;
  m.mesh.bar(at(0, 0, y - 0.2), at(0.05, 0, mid), 0.13, BARK, n); for (const [a, b, h] of heads) m.mesh.bar(at(0.05, 0, mid - 0.06), at(a, b, h), 0.085, BARK, n);
  const rows = (kind, l) => l.map(([a, b, h, size], i) => { const [x, , z] = at(a, b, 0); return [kind, x, z, h, size * (kind === 'tanplume' ? 1.3 : 1.12), i * 1.7]; }); plant(m.mesh, rows('darkcrown', heads), m.level); if (m.level > 1) plant(m.mesh, rows('tanplume', plumes), m.level);
}
const PLUMED = [[[-0.5, 0, 14.0, 2.3], [0.55, 0.3, 14.3, 2.2], [0.1, -0.5, 13.5, 2.3], [0.5, -0.2, 12.9, 2.1]], [[-1.1, 0.2, 14.35, 0.62], [-0.75, -0.3, 13.75, 0.62], [-0.35, 0.3, 14.85, 0.66], [0.25, -0.2, 14.95, 0.62], [-0.1, 0.5, 14.1, 0.6], [1.05, 0.1, 14.2, 0.66], [1.25, 0.3, 13.6, 0.6], [0.8, 0.5, 13.9, 0.55], [-1.3, 0.1, 13.5, 0.6], [-0.3, 0.7, 13.55, 0.6], [0.55, 0.6, 14.75, 0.62], [1.5, -0.1, 13.9, 0.55]]];
const shift = (l, a, h) => l.map(([x, o, y, s]) => [x + a, o, y + h, s]);
function terrace(m) { // before both
  const f = front(); rowsOf(m, 'coral'); const u1 = 20.2; level(m, f, [[-0.8, FACE], [u1 + 3.4, FACE], [u1 + 3.4, 3.4], [u1, EDGE - 0.1], [-0.8, EDGE - 0.1]], FLOOR - 0.01, of('concrete', 0x94826f));
  m.box(f, 0.45, u1, EDGE - 0.35, EDGE, 10.5, 11.77, STONE.look, { back: true }); m.box(f, 0.4, u1 + 0.05, EDGE - 0.42, EDGE + 0.06, 11.77, 11.85, STONE.cope, { back: true, under: true });
  palm(m, f, 5.7, 3, FLOOR, ...PLUMED); palm(m, f, 9.3, 3, FLOOR, shift(PLUMED[0], 0.15, 0.55), shift(PLUMED[1], 0.15, 0.6)); palm(m, f, 13.76, 2.5, FLOOR, [[-0.1, 0, 13.35, 1.9]]); palm(m, f, 15.55, 2.5, FLOOR, [[0.1, 0, 13.55, 1.5]], [[0.2, 0.3, 14.0, 0.5], [-0.15, 0, 13.7, 0.4]]);
  palm(m, f, 18.77, 2.5, FLOOR, [[-0.6, 0, 14.1, 2.0], [0.5, 0, 14.25, 2.2], [1.1, -0.3, 13.9, 2.1]], [[-1.1, 0.2, 14.6, 0.55], [-0.5, 0.4, 14.7, 0.55], [0.5, 0.4, 14.5, 0.5], [1.4, 0.1, 13.4, 0.5]]); palm(m, f, 22.7, 2.4, FLOOR, [[0, 0, 13.3, 2.1], [0.9, 0.2, 14.6, 1.9]], [[0.3, 0.3, 15.1, 0.55], [1.3, 0.2, 14.9, 0.5]]);
  const low = [[-3, 13.0, 10.5], [2, 13.35, 10.35], [7, 13.5, 10.05], [12, 13.5, 9.75], [17, 12.4, 9.6], [21, 10.6, 9.7]], lows = [[-6.5, 12.2, 10.6], ...low]; core(m, f, lows, 8.4, 10.4);
  const walls = [[[0.55, 2.1, 12.6], [0.55, 0.3, 13.35]], [[-5.4, 1.5, 12.35], [-1, 1.5, 12.6], [0.4, 1.5, 12.95]], [[14.3, 2.2, 12.6], [14.3, 0.3, 13.3]], [[23.3, 0.9, 13.3], [27.4, 1.8, 12.9]]]; for (const l of walls) core(m, f, l, 10.6, 12.6); if (m.level < 2) return;
  dry(m, f, [[0.45, EDGE + 0.02, 11.74], [u1, EDGE + 0.02, 11.74]], 10.75, 11.74, { size: 0.3, wide: 0.28, seed: 31 }); dry(m, f, [[u1, EDGE, 11.74], [u1 + 3.2, 3.6, 11.74]], 10.75, 11.74, { size: 0.34, seed: 33 });
  dry(m, f, lows, 8.7, 10.3, { size: 0.42, wide: 0.55, seed: 35 }); walls.forEach((l, i) => { dry(m, f, l, 11.0, 13, { size: 0.36, seed: 41 + i }); if (i !== 1) dry(m, f, l, 11.0, 13, { side: -1, size: 0.36, seed: 47 + i }); });
  paving(m, f, 0.5, u1, 4.6, EDGE - 0.42, FLOOR); paving(m, f, 0.5, 5.0, 0.2, 4.6, FLOOR); paving(m, f, 6.6, 8.5, 0.2, 4.6, FLOOR); paving(m, f, 16.3, 23, 0.2, 3.6, FLOOR); sign(m, f, 'coral', -1.46, 1.78, 11.81, 0.3);
  for (const [u, o, t] of [[1.9, 3.6, 0.15], [3.9, 3.4, -0.1], [18.1, 3.2, 0.1], [20.9, 2.6, -0.1]]) lounger(m, f, u, o, FLOOR, t); { const [x, , z] = f.at(5.0, 4.2, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 8, rings: [[0.2, FLOOR], [0.3, FLOOR + 0.6], [0.32, FLOOR + 0.6], [0.32, FLOOR + 0.66], [0.26, FLOOR + 0.66], [0.01, FLOOR + 0.6]], ...of('concrete', 0xb98a66) }); }
  shade(m, f, -2.6, -4.2, 11.5, 1.5); // the parasol by the round seat at the south end
  nest(m, f, -1.9, -11.2, 11.5, [1.3, 3.0, 4.7]);
}
// A round table of woven cane with curved seats about it. turns: where each seat stands.
export function nest(m, f, u, o, y, turns, r = 0.75) {
  const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 22 : 9; m.mesh.lathe({ x, z, sides: n, rings: [[r * 0.45, y], [r * 0.5, y + 0.64], [r, y + 0.66], [r, y + 0.71], [0.01, y + 0.72]], ...CANE });
  for (const t of turns) for (let i = -3; i <= 3; i++) { const a = t + i * 0.2, [X, , Z] = f.at(u + Math.sin(a) * (r + 0.75), o + Math.cos(a) * (r + 0.75), 0), c = Math.cos(a), s = Math.sin(a), g = new Frame(X, Z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), w = 0.17; m.box(g, -w, w, -0.35, 0.22, y + 0.03, y + 0.42, CANE, { back: true }); m.box(g, -w, w, 0.14, 0.28, y + 0.4, y + 0.82, CANE, { back: true, under: true }); }
}
// A teak garden table and chairs, gone grey.
export function seat(m, f, u, o, y, turn, hex = 0xa39a8a) { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), B = (...a) => m.box(g, ...a, timber(g, hex, 'y', u), { back: true, under: true }); B(-0.26, 0.26, -0.24, 0.24, y + 0.41, y + 0.45); for (const p of [-0.26, 0.21]) for (const q of [-0.24, 0.19]) B(p, p + 0.05, q, q + 0.05, y, y + (q < 0 ? 0.96 : 0.64)); for (let i = 0; i < 6; i++) B(-0.185 + i * 0.07, -0.145 + i * 0.07, -0.235, -0.21, y + 0.45, y + 0.9); B(-0.26, 0.26, -0.24, -0.195, y + 0.88, y + 0.96); for (const p of [-0.28, 0.22]) B(p, p + 0.06, -0.24, 0.27, y + 0.62, y + 0.66); }
function behind(m) { // the two patios behind, the wall between them and the beds beyond
  const f = front(); rowsOf(m, 'pearl'); const y = 11.58, wall = [[13.55, -11.9, 13.25], [13.5, -14.2, 12.9], [13.3, -16.6, 12.3]]; core(m, f, wall, 10.8, 13); if (m.level < 2) return;
  for (const side of [1, -1]) dry(m, f, wall, 11.3, 13, { side, size: 0.36, seed: 61 + side }); paving(m, f, 5.5, 13.2, -14.3, REAR - 0.02, y); paving(m, f, 13.85, 18.1, -14.6, REAR - 0.02, y); paving(m, f, -4, 0.0, -14, -8, y - 0.04);
  plant(m.mesh, [['goldmat', 13.5, -13.2, 13.0, 0.5], ['roundbush', 13.4, -14.6, 12.8, 0.55], ['roundbush', 13.35, -15.6, 12.5, 0.5], ['goldmat', 13.55, -12.3, 13.15, 0.45]].map(([k, u, o, h, s]) => { const [x, , z] = f.at(u, o, 0); return [k, x, z, h, s, 1]; }), m.level);
  m.box(f, 8.3, 10.5, -13.3, -12.5, y + 0.68, y + 0.73, timber(f, 0xa39a8a, 'u'), { back: true, under: true }); for (const u of [8.4, 10.3]) for (const o of [-13.2, -12.7]) post(m, f, u, u + 0.08, o, o + 0.08, y, y + 0.68, 0xa39a8a); for (const [u, o, t] of [[8.9, -13.8, 0], [9.9, -13.8, 0], [7.8, -12.9, -1.5], [8.9, -12.0, 3.14], [9.9, -12.0, 3.14]]) seat(m, f, u, o, y, t);
  { const [x, , z] = f.at(15.9, -13.1, 0), n = m.level > 2 ? 24 : 10; m.mesh.lathe({ x, z, sides: n, rings: [[0.1, y], [0.1, y + 0.66], [0.8, y + 0.67], [0.82, y + 0.72], [0.01, y + 0.73]], ...of('boards', TEAK) }); shade(m, f, 15.9, -13.1, y, 1.5); for (let i = 0; i < 6; i++) { const t = i * 1.047 + 0.3; seat(m, f, 15.9 + Math.sin(t) * 1.25, -13.1 + Math.cos(t) * 1.25, y, Math.PI - t, 0xa98a63); } }
  m.box(f, 17.55, 18.05, -14.5, -13.7, y, y + 0.55, CANE, { back: true }); for (let i = 0; i < 3; i++) m.box(f, 2.9, 4.2, -22.3 - i * 0.35, -21.95 - i * 0.35, 11.2, 11.85 + i * 0.16, of('concrete', 0xd6d2c8), { back: true });
}
export const CORAL_PEARL = {
  493956689: by((m) => half(m, 0, PARTY), terrace),
  493956690: by((m) => half(m, PARTY, 24), behind),
};
