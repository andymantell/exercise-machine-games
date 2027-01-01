// The long low granite row below Abbey Farm at New Grimsby, Tresco, from Curlew to Plover under one roof of brown rolled tiles, and Snipe, which stands out from its end gable first.
// Read from P1231 (Curlew's front), P1307 (Snipe's gable), P1278, P1252 and P1292 (all of it from the air), solved together with the laser survey (photo-tools/house).
// R: u along the garden front from where Barn Flat's roof crosses it, o out to the gardens; N: the same for Snipe's gable. Metres over mean sea.
// Judged: everything on the side of the lane, and Snipe's two long sides.
import { gutter, ridge, rolltiles, carriageLamp } from '../kit.js';
import { Frame } from '../parts.js';
import { BIG, GREEN, HOUSE, UP, WHITE, hole, sash } from './abbeyfarm.js';
import { aroundCurlew, aroundPlover, aroundSnipe } from './abbeyrowgarden.js';
import { bargeLine as barge } from '../kit/roofs.js';
import { built as by, hexes, of } from '../kit/basics.js';
import { lettering } from '../kit/lettering.js';
import { paintedBoards as level, wallFace as face, wallFlank as flank, wallRear as rear } from '../kit/walls.js';

export const ROW = new Frame(-1023.983, -4850.576, 0.4861, -0.8739), SNIPE = new Frame(-1008.218, -4864.321, 0.4668, -0.8843);
const TILES = { tones: hexes([0x5a3b33, 0x51352f, 0x634139, 0x4a322d, 0x6a463b, 0x573a34]), far: of('pantile', 0x5b3d35) }, CREST = of('concrete', 0x86603c), EDGE = of('concrete', 0x75564a), BLACK = of('render', 0x2a2b2d), SOFFIT = of('boards', 0x33453a), PEBBLE = of('render', 0xa59d92);
const WALLS = { ...HOUSE, high: [0.2, 0.42], long: [0.26, 0.75], split: 0.5 };
const FOOT = 3.0, R = { o: -3.429, y: 8.166 + UP, eave: 0.3, back: -7.16, k: 0.661 }, lid = (o) => R.y - R.k * Math.abs(o - R.o) - 0.06, HEAD = 5.466;
const light = (u0, u1, y0, style = 'one', more) => hole(u0, u1, y0, HEAD, { style, make: 'casement', frame: 0.075, deep: 0.14, ledge: true, ...more });
const OPEN = [light(3.54, 4.36, 3.49), light(5.54, 6.4, 3.97), light(8.69, 9.35, 4.17), light(10.31, 12.16, 3.42, { split: [0.5], vent: [0.42, 0.42] }, { ledge: false, frame: 0.1 }), light(13.8, 14.52, 4.23), light(16.04, 18.92, 3.5, { split: [0.52, 0.75], vent: [0, 0.4, 0.4] }, { ledge: false, frame: 0.09 })];

// The row's stretch from a to b. first, last: it ends the row there.
function stretch(m, a, b, last) {
  const f = ROW, near = m.level > 2, end = b + (last ? 0.12 : 0), T = (p, q, o) => [[p, lid(o)], [q, lid(o)]], holes = OPEN.filter((h) => h.u0 > a && h.u1 < b);
  face(m, f, { u0: a, u1: b, y0: FOOT, top: T(a, b, 0), holes, stone: WALLS, seed: 201 + Math.round(a) }); rear(m, f, { u0: a, u1: b, o: -6.86, y0: FOOT, top: T(a, b, -6.86), stone: WALLS, seed: 211 + Math.round(a), holes: a > 1 ? [sash(a + 1.6, a + 2.4, 4.6, 5.5), sash(b - 2.6, b - 1.8, 4.6, 5.5)] : [] });
  if (last) { const { g, s } = flank(m, f, b, 1, { o0: -6.86, o1: 0, y0: FOOT, top: [[-6.86, lid(-6.86)], [R.o, lid(R.o)], [0, lid(0)]], stone: WALLS, seed: 221 }); barge(m, g, [[s * R.eave, lid(R.eave)], [s * R.o, R.y - 0.05], [s * R.back, lid(R.back)]], 0.1, 0.2, GREEN); }
  for (const o of [R.eave, R.back]) { rolltiles(m, f, { u0: a, u1: end, mid: R.o, ridge: R.y, o, y: lid(o) + 0.06, wide: 0.3, rolls: 1, high: 0.04, ...TILES, seed: 230 + o + Math.round(a) }); if (near) gutter(m, f, a, end, o, lid(o) - 0.02, BLACK, o > 0 ? 1 : -1); m.box(f, a, end, Math.min(o - Math.sign(o - R.o) * 0.12, o), Math.max(o - Math.sign(o - R.o) * 0.12, o), lid(o) - 0.2, lid(o) - 0.02, GREEN, { under: true, back: true }); }
  if (near) ridge(m, f, a, end, R.o, R.y + 0.12, 0.66, CREST, { r: 0.12, long: 0.42 }); else if (m.level > 1) m.box(f, a, end, R.o - 0.11, R.o + 0.11, R.y, R.y + 0.1, CREST);
}
const plate = (m, f, u, y, name, wide) => { if (m.level < 2) return; m.box(f, u - 0.23, u + 0.23, 0, 0.035, y - 0.09, y + 0.09, of('slate', 0x33373c), { under: true }); if (m.level > 2) lettering(m, f, name, { mid: u, o: 0.038, y: y - 0.032, high: 0.064, wide, look: of('render', 0xe6e6e1) }); };

function snipe(m) {
  const f = SNIPE, near = m.level > 2, fine = m.level > 1, C = 3.437, T = 8.108 + UP, L = [0.05, 5.73 + UP], Z = [8.79, 4.853 + UP], kl = (T - L[1]) / (C - L[0]), kr = (T - Z[1]) / (Z[0] - C), y = (u) => T - (u < C ? kl * (C - u) : kr * (u - C)) - 0.06, a = 0.22, b = 8.0, e = 8.62, D = 0.06;
  const w = f.across(C, 0, 1), back = (u) => (u < C ? 10.4 - ((C - u) / (C - L[0])) * 3.35 : Math.max(7.05, 10.4 - ((u - C) / (7.4 - C)) * 3.35)); // w runs back from the gable, its o along +u
  face(m, f, { u0: a, u1: b, y0: FOOT - 0.4, top: [[a, y(a)], [C, y(C)], [b, y(b)]], stone: WALLS, seed: 241, holes: [hole(0.85, 1.8, 4.61, 5.98, { style: 'one', make: 'casement', frame: 0.075, deep: 0.1, ledge: true }), hole(2.87, 4.11, 5.82, 7.02, { style: 'one', make: 'casement', frame: 0.08, deep: 0.1, ledge: true }), hole(2.87, 4.13, 2.93, 4.71, { style: 'door', leaf: 'glazed', frame: WHITE, plain: true, deep: 0.12, step: false, paint: WHITE, leaves: 1 }), hole(6.29, 7.35, 3.91, 5.16, { style: 'one', make: 'casement', frame: 0.08, deep: 0.1, ledge: true })] });
  // the raking heads of two windows: glass over the wall between white bars
  for (const p of [[[0.85, 5.98], [1.8, 5.98], [1.8, 6.52], [0.85, 5.9]], [[2.87, 7.02], [4.11, 7.02], [4.11, 7.3], [3.45, 7.66], [2.87, 7.3]]]) {
    const q = p.map(([u, v]) => [u, D, v + UP]); m.flat(f, q, [0, 1, 0], fine ? { ...of('render', 0xffffff), whole: true, open: 7, door: 0, seed: 5, face: [0.6, 1], uv: () => [0.3, 0.3] } : of('render', 0x3e484d)); if (fine) q.forEach((s, i) => { const t = q[(i + 1) % q.length]; m.mesh.bar(f.at(s[0], 0.06, s[2]), f.at(t[0], 0.06, t[2]), 0.035, WHITE, 4); });
  }
  flank(m, f, a, -1, { o0: -7.0, o1: 0, y0: FOOT - 0.4, top: y(a), stone: WALLS, seed: 243 }); flank(m, f, e, 1, { o0: -7.0, o1: -0.35, y0: FOOT - 0.4, top: y(e), look: PEBBLE }); m.wall(f, { u0: b, u1: e, o: -0.35, y0: FOOT - 0.4, top: [[b, y(b)], [e, y(e)]], look: PEBBLE }); rear(m, f, { u0: 6.2, u1: e, o: -7.0, y0: FOOT - 0.4, top: [[6.2, y(6.2)], [e, y(e)]], stone: WALLS, seed: 245 }); m.flat(f, [[b, 0, FOOT], [b, -0.35, FOOT], [b, -0.35, y(b)], [b, 0, y(b)]], [1, 0, 0], PEBBLE);
  for (const [i, [u, v]] of [Z, L].entries()) {
    const o = u - C, run = Math.hypot(o, T - v), cut = (d) => back(C + (o * Math.min(run, Math.max(0, d))) / run);
    if (fine) rolltiles(m, w, { u0: -0.16, u1: 10.4, mid: 0, ridge: T, o, y: v, wide: 0.3, rolls: 1, high: 0.04, ...TILES, seed: 251 + i, to: (s) => cut(s) }); else { const q = [[-0.16, 0, T], [cut(0), 0, T], ...(i ? [] : [[7.05, 7.4 - C, T - kr * (7.4 - C)]]), [cut(run), o, v], [-0.16, o, v]]; m.flat(w, q, [0, Math.sign(o), 1], { ...TILES.far, whole: true }); }
    m.flat(w, [[-0.16, 0, T - 0.08], [7.0, 0, T - 0.08], [7.0, o, v - 0.08], [-0.16, o, v - 0.08]], [0, 0, -1], SOFFIT); m.box(w, -0.16, 7.05, Math.min(o - Math.sign(o) * 0.1, o), Math.max(o - Math.sign(o) * 0.1, o), v - 0.18, v - 0.02, GREEN, { under: true, back: true }); if (near) gutter(m, w, -0.1, 7.05, o, v - 0.03, BLACK, Math.sign(o));
  }
  barge(m, f, [L, [C, T], Z].map(([u, v]) => [u, v - 0.02]), 0.14, 0.24, GREEN); if (fine) for (const [p, q] of [[L, [C, T]], [[C, T], Z]]) m.flat(f, [[p[0], 0.18, p[1] - 0.05], [q[0], 0.18, q[1] - 0.05], [q[0], 0.18, q[1] + 0.06], [p[0], 0.18, p[1] + 0.06]], [0, 1, 0], EDGE);
  if (near) ridge(m, w, -0.16, 10.2, 0, T + 0.12, 0.65, EDGE, { r: 0.12, long: 0.42 }); else if (fine) m.box(w, -0.16, 10.2, -0.11, 0.11, T, T + 0.1, EDGE);
  if (near) { m.mesh.bar(f.at(C, 0.2, T - 0.1), f.at(C, 0.2, T + 0.42), 0.012, of('render', 0x8f9498), 5); m.mesh.bar(f.at(C - 0.09, 0.2, T - 0.06), f.at(C, 0.2, T + 0.1), 0.012, of('render', 0x8f9498), 5); }
  // what is left of an old wall runs out from the gable, stones loose along its top, a smooth grey patch down its end
  { const u0 = 5.2, u1 = 5.85, O = 1.9, line = [[0, 6.85 + UP], [0.9, 6.35 + UP], [1.45, 5.85 + UP], [O, 5.7 + UP]], rough = { ...HOUSE, high: [0.1, 0.26], long: [0.12, 0.42], split: 0.8, rag: 0.05 }; for (const [u, way] of [[u0, -1], [u1, 1]]) flank(m, f, u, way, { o0: 0, o1: O, y0: FOOT - 0.4, top: line, stone: rough, seed: 261 + way }); face(m, f, { u0, u1, o: O, y0: FOOT - 0.4, top: [[u0, 5.7 + UP], [u1, 5.7 + UP]], look: of('render', 0xa9aaa8) });
    for (let i = 1; i < line.length; i++) { const [p, v] = line[i - 1], [q, h] = line[i]; m.flat(f, [[u0, p, v], [u1, p, v], [u1, q, h], [u0, q, h]], [0, 0.3, 1], BIG.look); }
    if (fine) for (let i = 0; i < 9; i++) { const o = 0.15 + i * 0.2, j = line.findIndex(([p]) => p > o), [p, v] = line[j - 1], [q, h] = line[j], t = v + ((h - v) * (o - p)) / (q - p), k = 0.17 + 0.05 * Math.sin(i * 7.3), [x, , z] = f.at(5.36 + 0.33 * (i % 2), o, 0); m.mesh.lathe({ x, z, sides: near ? 7 : 5, rings: [[k * 0.8, t - 0.05], [k, t + 0.05], [k * 0.75, t + 0.14], [0.01, t + 0.17]], ...of('concrete', [0x9d968b, 0x8c857a, 0xaaa398][i % 3]) }); } }
  plate(m, f, 2.25, 4.7, 'snipe', 0.27);
}
function curlewSign(m) { plate(m, ROW, 12.45, 5.0, 'curlew', 0.36); if (m.level > 2) carriageLamp(m, ROW, 12.45, 0, 5.32); }

// The store north of Snipe that no map has: render below, green boards in its gable, brown tiles (P1278, and the laser survey for its place). Judged: its far end and its long sides.
function store(m) {
  const E0 = SNIPE.at(0.7, 0, 0), f = new Frame(E0[0], E0[2], ...SNIPE.t), near = m.level > 2, fine = m.level > 1, a = 8.35, b = 14.75, C = 11.55, T = 8.35, E = 6.42, O = -7.0, Z = -15.6, F0 = 3.6, SAND = of('render', 0xb3a48e), k = (T - E) / (C - a), top = (u) => T - k * Math.abs(u - C) - 0.06, w = f.across(C, 0, 1), g = f.at(0, O, 0), front = new Frame(g[0], g[2], ...f.t);
  m.wall(front, { u0: a, u1: b, y0: F0, top: [[a, E - 0.06], [b, E - 0.06]], look: SAND }); level(m, front, 0.03, a, b, E - 0.06, T, GREEN, [], [[a, top(a)], [C, top(C)], [b, top(b)]]);
  m.wall(f.back(0, 0), { u0: -b, u1: -a, o: -Z, y0: F0, top: [[-b, top(b)], [-C, top(C)], [-a, top(a)]], look: SAND }); for (const [u, way] of [[a, -1], [b, 1]]) flank(m, f, u, way, { o0: Z, o1: O, y0: F0, top: top(u), look: SAND });
  for (const [i, o] of [b + 0.12 - C, a - 0.12 - C].entries()) { const e = T - k * Math.abs(o), u0 = -O - 0.18, u1 = -Z + 0.12; if (fine) rolltiles(m, w, { u0, u1, mid: 0, ridge: T, o, y: e, wide: 0.3, rolls: 1, high: 0.04, ...TILES, seed: 271 + i }); else m.flat(w, [[u0, 0, T], [u1, 0, T], [u1, o, e], [u0, o, e]], [0, Math.sign(o), 1], { ...TILES.far, whole: true }); m.box(w, u0 + 0.05, u1, Math.min(o - Math.sign(o) * 0.1, o), Math.max(o - Math.sign(o) * 0.1, o), e - 0.16, e - 0.02, GREEN, { under: true, back: true }); }
  barge(m, front, [[a - 0.12, E - 0.1], [C, T - 0.02], [b + 0.12, E - 0.1]], 0.13, 0.18, GREEN); if (!fine) return;
  for (const [p, q] of [[[a - 0.12, E - 0.08], [C, T]], [[C, T], [b + 0.12, E - 0.08]]]) m.flat(front, [[p[0], 0.17, p[1] - 0.05], [q[0], 0.17, q[1] - 0.05], [q[0], 0.17, q[1] + 0.07], [p[0], 0.17, p[1] + 0.07]], [0, 1, 0], EDGE);
  if (near) ridge(m, w, -O - 0.18, -Z + 0.1, 0, T + 0.12, 0.65, EDGE, { r: 0.12, long: 0.42 }); else m.box(w, -O - 0.18, -Z + 0.1, -0.11, 0.11, T, T + 0.1, EDGE);
  m.box(front, 11.98, 13.12, 0, 0.05, 4.4, E - 0.02, GREEN, { under: true }); level(m, front, 0.055, 12.1, 13.0, 4.45, E - 0.12, GREEN); m.box(front, C - 0.17, C + 0.17, 0.04, 0.12, T - 0.72, T - 0.3, GREEN, { under: true }); m.box(front, 11.5, 11.75, 0.03, 0.07, E - 0.05, E + 0.32, WHITE, { under: true }); const pole = w.at(-Z - 5.2, 1.0, 0); m.mesh.bar([pole[0], T - 0.7, pole[2]], [pole[0], T + 0.35, pole[2]], 0.055, WHITE, 8);
  { const y = 4.42; m.box(front, 10.1, 11.4, 0.05, 0.5, y + 0.4, y + 0.46, GREEN, { under: true, back: true }); m.box(front, 10.1, 11.4, 0.05, 0.1, y + 0.46, y + 0.85, GREEN, { under: true, back: true }); for (const u of [10.12, 11.32]) m.box(front, u, u + 0.06, 0.05, 0.5, y - 0.3, y + 0.4, GREEN, { back: true }); m.box(front, 11.0, 11.4, 0.05, 0.4, y + 0.85, y + 1.2, GREEN, { under: true, back: true }); }
  { const [x, , z] = f.at(a - 0.55, -9.3, 0), P = of('render', 0xc9c2b8), y = 6.1, d = f.n; m.mesh.bar(f.at(a, -9.3, y - 0.2), [x, y, z], 0.03, BLACK, 5); const n = near ? 16 : 8, rim = (r, q) => [...Array(n)].map((_, i) => { const t = (i * 2 * Math.PI) / n; return [x + d[0] * q - d[1] * r * Math.cos(t), y + r * Math.sin(t), z + d[1] * q + d[0] * r * Math.cos(t)]; }); const c = [x + d[0] * 0.04, y, z + d[1] * 0.04], ring = rim(0.42, 0.14); for (let i = 0; i < n; i++) { const p = ring[i], q = ring[(i + 1) % n]; m.mesh.poly([p, q, c], P); m.mesh.poly([p, c, q], P); } }
  // the low tank behind it, a pale slab for its lid
  m.box(f, 16.6, 19.0, -14.9, -12.7, 4.6, 6.5, SAND, { back: true }); m.box(f, 16.5, 19.1, -15.0, -12.6, 6.5, 6.62, of('concrete', 0xb9bab4), { back: true, under: true });
}

export const ABBEY_ROW = {
  493955252: by((m) => stretch(m, -0.5, 7.4)), // its ridge runs on under Heron's roof (barns.js)
  493955251: by((m) => stretch(m, 7.4, 13.1), curlewSign, aroundCurlew),
  493955250: by((m) => stretch(m, 13.1, 25.96, true), aroundPlover),
  493955249: by(snipe, store, aroundSnipe),
};
