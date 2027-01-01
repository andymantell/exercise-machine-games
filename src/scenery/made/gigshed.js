// The Sussex gig shed above the east shore of Bryher (OpenStreetMap 232236189), from P1080 at its door and P1184 from the track behind, with P135 over its far end; the three cameras were solved together
// with the shed: an old rubble building under weathered double Roman tiles, and on its north-east end a boarded porch with newer tiles, its two doors standing open.
// Beside it, over the shore, the tall pole with the diamond that warns boats off the cable which lands there (P1184, P135, P151 from the water).
// Judged: what the scrub hides of the north-west wall; the far corner inside the porch, and the shed behind it, which is shut; how the pole is stayed on its far side.
// u runs along the south-east wall from its south-west end, o out towards the sea; heights are above mean sea level.
import { plant } from '../garden.js';
import { hewn, fitted, oldwall } from '../hewn.js';
import { PAINTS, block, boulder, chance, ridge, rolltiles, shiplap, timber } from '../kit.js';
import { Frame, Maker, lin } from '../parts.js';
import { bank, oval } from '../thicket.js';
import { LAYER } from '../textures.js';
import OWN from './own.gen.js';

const G = new Frame(-1832.495, -5226.558, 0.83661, -0.5478), L = 10.06, END = 11.83, MID = -2.37, FRONT = -0.42, BACK = -4.4, FOOT = 4.3, FLOOR = 4.95;
const TOP = 8.13, EAVE = [-0.36, 6.62], REAR = [-4.47, 6.62], P0 = -0.854, P1 = -4.1, PTOP = 8.03, PE = [-0.81, 6.83], PR = [-4.14, 6.83]; // the roofs are given by the tops of their tiles
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) }), hexes = (l) => l.map(lin);
const RUBBLE = of('rubble', 0xb3aa9b), POINTING = of('concrete', 0x9c9281), CEMENT = of('concrete', 0x96928c), EAVES = of('concrete', 0x4a4138), DARK = of('concrete', 0x1f1b17), STEEL = gloss(0xa3adb2, 'grey', 120), WHITE = gloss(0xe6ebee), GREY = gloss(0x9aa0a3, 'grey', 150), YELLOW = gloss(0xe39a22, 'white', 140), PLY = 0x8c6843;
const WARM = [0xafa594, 0xa29784, 0xbab1a2, 0xb39c84, 0x968b7b, 0xc3bcae, 0xa98f78, 0xb5ad9d], COLD = [0xa39f98, 0x8f8c85, 0xb1ada6, 0x7f7d76, 0xbcb8b0];
const SILVER = [0x8b8d90, 0x818386, 0x959698, 0x797c80], OLD = hexes([0x935a48, 0x85503f, 0x9c6652, 0x7a4a3b, 0x976a5a, 0x8c5f4f]), NEW = hexes([0x845044, 0x8c584a, 0x79473c, 0x875547]), GREYED = hexes([0x6f5146, 0x7a5a4d, 0x63493f, 0x80665a, 0x6a5a50, 0x845f50]), CREST = of('concrete', 0xa0694d);
const slope = (top, [o, y]) => (p) => top - ((top - y) * Math.abs(p - MID)) / Math.abs(o - MID), main = (p) => (p > MID ? slope(TOP, EAVE) : slope(TOP, REAR))(p), porch = (p) => (p > MID ? slope(PTOP, PE) : slope(PTOP, PR))(p);
const shift = (f, o) => { const c = f.at(0, o, 0); return new Frame(c[0], c[2], ...f.t); };

function walls(m) {
  const near = m.level > 2, how = { mortar: POINTING, lay: fitted, size: [0.33, 0.21], big: 0.2, small: 0.3, joint: 0.034, cell: 0.07 }, stone = (g, w, more) => (near ? oldwall(m, g, w, { ...how, ...more }) : m.wall(g, { ...w, look: RUBBLE })), S = shift(G, FRONT);
  // the two great stones by the porch, which no courses run through
  const great = [[[8.66, 5.52], [9.3, 5.44], [9.98, 5.5], [10.02, 5.9], [9.95, 6.19], [9.3, 6.24], [8.74, 6.15], [8.6, 5.8]], [[8.1, 6.27], [9.2, 6.29], [10.01, 6.26], [10.02, 6.48], [8.9, 6.52], [8.14, 6.48]]];
  stone(S, { u0: 0, u1: L, y0: FOOT, top: [[0, 6.63], [L, 6.63]] }, { tones: hexes(WARM), pale: 0.22, seed: 3, skip: [{ u0: 8.63, u1: 10.05, y0: 5.47, y1: 6.21 }, { u0: 8.12, u1: 10.05, y0: 6.26, y1: 6.5 }] });
  if (near) great.forEach((p, i) => hewn(m, S, p, { color: lin(i ? 0xa08f7c : 0xa19f94) }, { seed: 41 + i, pale: 0.28, out: 0.03, rough: 1.3, cell: 0.06 }));
  stone(shift(G.back(0, 0), -BACK), { u0: -L, u1: 0, y0: FOOT, top: [[-L, 6.63], [0, 6.63]] }, { tones: hexes(COLD), pale: 0.3, moss: 0.1, seed: 11 });
  const line = [[BACK, main(BACK) - 0.05], [MID, TOP - 0.05], [FRONT, main(FRONT) - 0.05]], hole = { u0: -2.38, u1: -2.23, y0: 7.29, y1: 7.41 }, W = G.across(0, 0, -1);
  stone(W, { u0: BACK, u1: FRONT, y0: FOOT, top: line, holes: near ? [{ ...hole, style: null, sill: false, deep: 0.3 }] : [] }, { tones: hexes([...COLD, ...WARM.slice(0, 2)]), pale: 0.6, moss: 0.06, seed: 23 });
  if (near) m.flat(W, [[hole.u0, -0.29, hole.y0], [hole.u1, -0.29, hole.y0], [hole.u1, -0.29, hole.y1], [hole.u0, -0.29, hole.y1]], [0, 1, 0], DARK);
  m.wall(G.across(L, 0, 1), { u0: -FRONT, u1: -BACK, y0: FOOT, top: line.map(([u, y]) => [-u, y]).reverse(), look: RUBBLE });
  if (m.level > 1) { // the big pale boulder built into its foot, and the white meter box on legs in front
    boulder(m, W, -2.25, 0.02, 5.25, [0.85, 0.34, 0.95], 0.1, 5, { tones: [lin(0xb9b6ac)], lichen: lin(0xd6d4cb), rough: 0.05, square: 0.3 });
    m.box(W, -4.22, -3.86, 0.12, 0.42, 5.62, 6.36, WHITE, { back: true, under: true }); m.box(W, -4.24, -3.84, 0.1, 0.44, 6.36, 6.39, WHITE, { under: true, back: true }); for (const u of [-4.18, -3.93]) m.box(W, u, u + 0.05, 0.22, 0.28, 4.5, 5.62, GREY, { back: true });
    for (const [u, lean, r, c] of [[3.75, 0.5, 0.055, 0xa9a294], [4.15, 0.62, 0.07, 0x9a9387], [4.5, 0.42, 0.05, 0xb3aa98]]) m.mesh.bar(G.at(u, 0.05, 4.7), G.at(u + lean, FRONT + 0.1, 6.15 - lean * 0.2), r, of('concrete', c), near ? 9 : 5); // three old spars leaning on the wall
  }
}

// A skylight's kerb and glass on the slope, and its ribbed metal cover propped up off it, hinged at the top. a, b: up the slope from the eave, m
function light(m, [o, y], u0, u1, a, b, lift) {
  const s = Math.sign(o - MID), l = Math.hypot(o - MID, TOP - y), d = [(MID - o) / l, (TOP - y) / l], n = [d[1] * s, Math.abs(d[0])], P = (u, t, h) => [u, o + d[0] * t + n[0] * h, y + d[1] * t + n[1] * h], up = [0, n[0], n[1]];
  const slab = (p, q, t0, t1, h0, h1, k, look, rise = 0) => { const H = (t) => (rise * (t1 - t)) / (t1 - t0), c = (u, t, h) => P(u, t, h + H(t)); m.flat(G, [c(p, t0, h1), c(q, t0, h1), c(q, t1, h1), c(p, t1, h1)], up, look); if (k) m.flat(G, [c(p, t0, h0), c(q, t0, h0), c(q, t1, h0), c(p, t1, h0)], up.map((v) => -v), look); for (const u of [p, q]) m.flat(G, [c(u, t0, h0), c(u, t1, h0), c(u, t1, h1), c(u, t0, h1)], [u === p ? -1 : 1, 0, 0], look); m.flat(G, [c(p, t0, h0), c(q, t0, h0), c(q, t0, h1), c(p, t0, h1)], [0, -d[0], -d[1]], look); };
  slab(u0, u1, a, b, 0, 0.08, false, GREY); slab(u0 + 0.05, u1 - 0.05, a + 0.05, b - 0.05, 0.06, 0.085, false, gloss(0x39434a, 'black', 60));
  slab(u0 - 0.03, u1 + 0.03, a - 0.06, b + 0.02, 0.09, 0.105, true, STEEL, lift); if (m.level > 2) for (let i = 0; i <= 4; i++) { const u = u0 - 0.02 + ((u1 - u0 + 0.02) * i) / 4; slab(u, u + 0.02, a - 0.06, b + 0.02, 0.105, 0.125, false, STEEL, lift); }
}

function roofs(m) {
  const fine = m.level > 1, near = m.level > 2, far = of('pantile', 0x9c6a58), FRESH = of('pantile', 0xa05844), moss = { color: lin(0xc4b8a6), much: 0.62 }, lid = 9.84;
  for (const [e, s] of [[EAVE, 1], [REAR, -1]]) {
    const LIGHTS = s > 0 ? [[4.2, 4.66, 0.83, 1.55]] : [[2.55, 3.2, 0.95, 1.7]], long = Math.hypot(e[0] - MID, TOP - e[1]);
    rolltiles(m, G, { u0: -0.02, u1: lid, mid: MID, ridge: TOP, o: e[0], y: e[1], wide: 0.3, rolls: 2, high: 0.045, courses: 9, tones: s > 0 ? OLD : GREYED, lichen: s > 0 ? moss : { color: lin(0xa39d90), much: 0.5 }, far, seed: 31 + s });
    rolltiles(m, G, { u0: L + 0.02, u1: END + 0.01, mid: MID, ridge: PTOP, ...(s > 0 ? { o: PE[0], y: PE[1] } : { o: PR[0], y: PR[1] }), wide: 0.3, rolls: 2, high: 0.045, courses: 7, tones: NEW, far: FRESH, seed: 61 + s, vary: 0.6 });
    // what is under the tiles: a dark board at the eaves, and the slope closed from below
    const [w, pw] = s > 0 ? [FRONT, P0] : [BACK, P1], pe = s > 0 ? PE : PR, q = (a, b) => [Math.min(a, b), Math.max(a, b)]; m.box(G, 0.02, lid, ...q(w, w + s * 0.05), 6.49, e[1] - 0.005, EAVES, { under: true, back: true }); m.flat(G, [[-0.02, e[0], e[1] - 0.05], [lid, e[0], e[1] - 0.05], [lid, w, main(w) - 0.05], [-0.02, w, main(w) - 0.05]], [0, 0, -1], DARK);
    m.flat(G, [[L, pe[0], pe[1] - 0.05], [END, pe[0], pe[1] - 0.05], [END, pw, porch(pw) - 0.05], [L, pw, porch(pw) - 0.05]], [0, 0, -1], DARK);
    if (fine) for (const [u0, u1, a, b] of LIGHTS) light(m, e, u0, u1, a, b, s > 0 ? 0.1 : 0.17); if (fine && s > 0) { const P = (u, t) => [u, e[0] + ((MID - e[0]) * t) / long, e[1] + ((TOP - e[1]) * t) / long + 0.07]; m.flat(G, [P(5.58, -0.05), P(5.88, -0.05), P(5.88, 0.32), P(5.58, 0.32)], [0, 0.6, 1], gloss(0xb9c0c2, 'grey', 120)); }
    // the mortar along the tiles' end over the far gable
    const v = (p, h) => [-0.03, p, main(p) + h]; m.flat(G, [v(MID, 0.02), v(e[0], 0.02), v(e[0], -0.09), v(MID, -0.09)], [-1, 0, 0], of('concrete', 0x8d8478));
    // the band of cement up the near gable, over the porch's roof, and the old barge board's end below it
    const on = (k) => ([u, p, h]) => [u, p, main(p) + h + k]; block(m, G, lid - 0.02, L + 0.05, ...q(MID, e[0] - s * 0.02), -0.3, 0.1, CEMENT, { c: near ? 0.025 : 0.01, back: true, way: on(0) }); if (fine) block(m, G, lid + 0.08, L + 0.045, ...q(e[0] - s * 0.34, e[0] + s * 0.09), -0.29, -0.06, timber(G, 0x858687, 'o'), { back: true, way: on(0) });
    // the porch's boxed barge boards, cut off upright at their feet
    const pon = ([u, p, h]) => [u, p, porch(p) + h]; block(m, G, END - 0.02, END + 0.13, ...q(MID - s * 0.02, pe[0] + s * 0.1), -0.16, 0.085, timber(G, 0x8c8e91, 'o', s), { back: true, way: pon });
  }
  m.box(G, L, END, MID - 0.1, MID + 0.1, PTOP - 0.02, PTOP + 0.05, CREST, {}); m.box(G, 0, lid, MID - 0.1, MID + 0.1, TOP - 0.02, TOP + 0.05, CREST, {});
  if (fine) { ridge(m, G, -0.02, lid, MID, TOP + 0.1, 0.78, CREST, { r: 0.12, long: 0.44 }); ridge(m, G, L + 0.03, END - 0.02, MID, PTOP + 0.08, 0.72, CREST, { r: 0.11, long: 0.44 }); }
  if (near) for (const [a, b, t, s] of [[0, lid, TOP, main], [L, END, PTOP, porch]]) for (const w of [1, -1]) for (let u = a; u < b - 0.1; u += 0.15) m.mesh.bar(G.at(u, MID + w * 0.15, s(MID + w * 0.15) + 0.055), G.at(Math.min(b, u + 0.16), MID + w * (0.15 + 0.02 * chance(u * 9)), s(MID + w * 0.15) + 0.055), 0.035 + 0.01 * chance(u * 7), { ...CEMENT, color: CEMENT.color.map((v) => v * (0.8 + 0.3 * chance(u * 13))) }, 5); // the mortar the ridge is bedded in
  if (near) for (let i = 0; i < 60; i++) { const u = lid * (1 - 0.35 * chance(i * 3.1) ** 2 * (i % 3 ? 1 : 2.6)), a = (chance(i * 5.7) - 0.3) * 1.4, r = 0.012 + 0.025 * chance(i * 7.3), c = G.at(Math.max(0.1, u), MID + Math.sin(a) * 0.122, TOP - 0.02 + Math.cos(a) * 0.122); m.mesh.lathe({ x: c[0], z: c[2], sides: 6, rings: [[r, c[1] - 0.01], [r * 0.9, c[1] + 0.004], [0.001, c[1] + 0.006]], ...of('concrete', i % 3 ? 0xd9d6cc : 0xc8902e) }); } // white and gold lichen
}

const HI = 6.73, D0 = 1.87, D1 = 3.64; // the doorway, measured inward from G
function porchwalls(m) {
  const near = m.level > 2, some = m.level > 0.5, wood = (f, k = 'u') => timber(f, 0x8d8f92, k), N = G.across(END, 0, 1), A = shift(G, P0), B = shift(G.back(0, 0), -P1), BASE = 4.75;
  const face = (f, u0, u1, top, holes, seed) => { m.wall(f, { u0, u1, y0: near ? 4.4 : 4.3, top, look: near ? of('concrete', 0x5f6164) : of('boards', 0x96989a), holes }); if (!near) return; const span = (y) => { const t = top.length > 2 ? top : null; if (!t || y <= t[0][1]) return [u0, u1]; const k = (y - t[0][1]) / (t[1][1] - t[0][1]); return [u0 + (t[1][0] - u0) * k, u1 - (u1 - t[1][0]) * k]; };
    shiplap(m, f, { o: 0, y0: BASE, y1: top.length > 2 ? top[1][1] : top[0][1], span, holes }, { ...wood(f), color: lin(SILVER[0]) }, { high: 0.1443, thick: 0.022, seed, vary: 0.13 }); };
  face(A, L, END, [[L, 6.86], [END, 6.86]], [], 5); face(B, -END, -L, [[-END, 6.86], [-L, 6.86]], [], 9);
  const line = [[-P0, porch(P0) - 0.07], [-MID, PTOP - 0.07], [-P1, porch(P1) - 0.07]], door = { u0: D0, u1: D1, y0: FLOOR, y1: HI, style: null, sill: false, deep: 0.12 }; face(N, -P0, -P1, line, some ? [door] : [], 13);
  if (!some) return;
  for (const [f, a, b] of [[A, END - 0.1, END + 0.03], [B, -END - 0.03, -END + 0.1], [A, L, L + 0.07], [N, -P0 - 0.03, -P0 + 0.09], [N, -P1 - 0.09, -P1 + 0.03]]) m.box(f, a, b, 0, 0.035, 4.4, 6.72, wood(f, 'y')); // corner posts
  for (const [f, a, b] of [[A, L, END], [B, -END, -L]]) m.box(f, a, b, 0, 0.034, 6.69, 6.84, wood(f), { under: true }); m.box(N, D0 - 0.3, D1 + 0.3, 0, 0.035, HI, HI + 0.14, wood(N), { under: true }); // the boards under the eaves and over the door
  // inside: a lobby lined with new wood, a red display on the left, two shelves on the back wall at the right
  const ply = (k) => of('concrete', k), back = L + 0.06, q = (pts, out, look) => m.flat(G, pts, out, look); q([[back, -D1 - 0.2, FLOOR], [back, -D0 + 0.2, FLOOR], [back, -D0 + 0.2, 6.9], [back, -D1 - 0.2, 6.9]], [1, 0, 0], ply(PLY));
  q([[back, -D0 + 0.2, FLOOR], [END - 0.1, -D0 + 0.2, FLOOR], [END - 0.1, -D0 + 0.2, 6.9], [back, -D0 + 0.2, 6.9]], [0, -1, 0], ply(0x6c3a30)); q([[back, -D1 - 0.2, FLOOR], [END - 0.1, -D1 - 0.2, FLOOR], [END - 0.1, -D1 - 0.2, 6.9], [back, -D1 - 0.2, 6.9]], [0, 1, 0], ply(PLY));
  q([[back, -D1 - 0.2, 6.9], [END - 0.1, -D1 - 0.2, 6.9], [END - 0.1, -D0 + 0.2, 6.9], [back, -D0 + 0.2, 6.9]], [0, 0, -1], ply(0x3f3226)); for (const s of [0, 1]) { const v = s ? -D1 - 0.2 : -D0, w = s ? -D1 : -D0 + 0.2; q([[END - 0.1, v, FLOOR], [END - 0.1, w, FLOOR], [END - 0.1, w, 6.9], [END - 0.1, v, 6.9]], [-1, 0, 0], ply(PLY)); }
  m.box(G, L - 0.1, END + 0.02, -D1 - 0.1, -D0 + 0.1, 4.4, FLOOR, CEMENT, {}); // the floor, and the apron before the door
  if (m.level > 1) {
    m.box(G, END, 13.35, -3.75, -1.55, 4.4, FLOOR - 0.03, of('concrete', 0xb3afa7), {});
    m.box(G, back, back + 0.05, -2.6, -2.5, FLOOR, 6.9, ply(0xa9835a)); for (const y of [5.62, 6.22]) m.box(G, back, back + 0.24, -D1 - 0.2, -2.6, y, y + 0.03, ply(0xb08a5e), { under: true }); m.box(G, back, back + 0.2, -D1 - 0.2, -2.6, FLOOR, FLOOR + 0.13, CEMENT);
    for (const [a, b] of [[D0 - 0.01, D0 + 0.06], [D1 - 0.11, D1 + 0.01]]) m.box(N, a, b, -0.14, 0.045, FLOOR, HI, timber(N, 0xb7986c, 'y'), { under: true }); m.box(N, D0, D1, -0.14, 0.02, HI - 0.05, HI + 0.01, timber(N, 0x8a7052, 'u'), { under: true });
    // the two doors, folded back almost against the wall: upright boards outside, a frame and rails within, which is the side that shows
    for (const [o, turn, s] of [[D0 - 0.03, 0.13, -1], [D1 + 0.18, 0.1, 1]]) { const h = N.at(o, 0.09, 0), c = Math.cos(turn), k = Math.sin(turn) * s, t = [s * (N.t[0] * c) + N.n[0] * Math.abs(k), s * (N.t[1] * c) + N.n[1] * Math.abs(k)], f = s > 0 ? new Frame(h[0], h[2], ...t) : new Frame(h[0], h[2], -t[0], -t[1]), at = (a, b) => (s > 0 ? [a, b] : [-b, -a]), W = 0.9, leaf = (a, b, p, q, y, z, look) => { const [u, v] = at(a, b); m.box(f, u, v, p, q, y, z, look, { under: true, back: true }); };
      for (let i = 0; i < 6; i++) leaf((W * i) / 6 + 0.002, (W * (i + 1)) / 6 - 0.002, 0, 0.022, 4.78, 6.74, timber(f, SILVER[i % 4], 'y', i)); for (const [a, b] of [[0, 0.1], [W - 0.1, W]]) leaf(a, b, 0.022, 0.07, 4.78, 6.74, timber(f, 0x8f8d86, 'y', a)); for (const y of [4.95, 5.72, 6.56]) leaf(0.1, W - 0.1, 0.022, 0.06, y, y + 0.12, timber(f, 0x8a8984, 'u', y));
      if (near && s < 0) for (const y of [5.1, 6.28]) { const u = -0.72; for (const [p, q] of [[[u, 0.07, y], [u, 0.16, y]], [[u, 0.16, y], [u + 0.05, 0.19, y + 0.02]], [[u + 0.05, 0.19, y + 0.02], [u + 0.05, 0.15, y + 0.06]]]) m.mesh.bar(f.at(...p), f.at(...q), 0.009, gloss(0xdfe3e4), 6); } } // white hooks
    // a dark painted board hung from a hook in the gable, with a white bar and a ribbed foot
    const NAVY = gloss(0x3b4a5a, 'black', 140); m.box(N, 2.43, 2.65, 0.024, 0.045, 6.84, 7.24, NAVY, { under: true }); for (const u of [2.43, 2.58]) m.box(N, u, u + 0.07, 0.024, 0.045, 7.24, 7.29, NAVY); if (near) { m.box(N, 2.45, 2.49, 0.045, 0.05, 7.0, 7.06, WHITE); for (let y = 6.86; y < 6.98; y += 0.025) m.box(N, 2.44, 2.64, 0.045, 0.049, y, y + 0.01, gloss(0x8fa0ab)); m.mesh.bar(N.at(2.54, 0.03, 7.24), N.at(2.54, 0.05, 7.33), 0.006, DARK, 6); }
    lectern(m);
  }
}

// The stand before the door: a sloping board with a printed sheet, on a leg sawn in a curve from thick planks
function lectern(m) {
  const c = G.at(12.49, -0.3, 0), a = [0.97, 0.243], t = [G.t[0] * a[0] + G.n[0] * a[1], G.t[1] * a[0] + G.n[1] * a[1]], f = new Frame(c[0], c[2], ...t), oak = (k, w) => timber(f, k, w), tilt = ([u, o, y]) => [u, o, y - o * 0.36]; // u along its long edge, o down the slope towards the reader
  const g = f; block(m, g, 0, 0.62, 0, 0.46, 5.93, 5.975, oak(0xb5925f, 'u'), { back: true, way: tilt }); block(m, g, 0.03, 0.59, 0.03, 0.43, 5.975, 5.982, of('render', 0xf0efec), { c: 0.002, way: tilt });
  for (const [u0, u1, o0, o1, k] of [[0.05, 0.17, 0.05, 0.19, 0xb52b3a], [0.05, 0.17, 0.22, 0.4, 0xb52b3a], [0.24, 0.55, 0.06, 0.1, 0x5d6168], [0.24, 0.5, 0.14, 0.4, 0xaab2b8]]) block(m, g, u0, u1, o0, o1, 5.982, 5.985, of('render', k), { c: 0.001, way: tilt });
  const edge = [[0.14, 5.92], [0.19, 5.75], [0.1, 5.55], [0.02, 5.35], [0.03, 5.15], [0.1, 4.97], [0.1, 4.9], [0.4, 4.9], [0.42, 5.0], [0.34, 5.2], [0.32, 5.4], [0.38, 5.6], [0.4, 5.78]]; for (const o of [0.1, 0.28]) { const n = edge.length, half = [[12, 0, 1], [11, 12, 1], [11, 1, 2], [10, 11, 2], [10, 2, 3], [9, 10, 3], [9, 3, 4], [8, 9, 4], [8, 4, 5], [7, 8, 5], [7, 5, 6]]; for (const [v, w] of [[o, -1], [o + 0.07, 1]]) for (const k of half) m.flat(g, k.map((i) => [edge[i][0] + 0.06, v, edge[i][1] - v * 0.36 * (edge[i][1] > 5.7)]), [0, w, 0], oak(0xb8956a, 'y')); for (let i = 0; i < n; i++) { const p = edge[i], q = edge[(i + 1) % n], d = [q[1] - p[1], -(q[0] - p[0])], P = (e, v) => [e[0] + 0.06, v, e[1] - v * 0.36 * (e[1] > 5.7)]; m.flat(g, [P(p, o), P(p, o + 0.07), P(q, o + 0.07), P(q, o)], [-d[0], 0, -d[1]], oak(0xa98658, 'y')); } }
  m.box(g, 0.08, 0.54, 0.02, 0.44, 4.88, 4.95, oak(0xae8a5b, 'u'));
}

// The galvanised tank standing in the grass before the wall
function tank(m) {
  const [a, b, p, q, y, z] = [4.8, 7.3, 0.35, 1.05, 4.9, 5.78], w = 0.02; for (const r of [[a, b, p, p + w], [a, b, q - w, q], [a, a + w, p, q], [b - w, b, p, q]]) m.box(G, ...r, y, z, STEEL, { back: true }); for (const r of [[a - 0.02, b + 0.02, p - 0.03, p + 0.03], [a - 0.02, b + 0.02, q - 0.03, q + 0.03], [a - 0.03, a + 0.03, p, q], [b - 0.03, b + 0.03, p, q]]) m.box(G, ...r, z - 0.03, z + 0.01, STEEL, { back: true, under: true }); m.box(G, a, b, p, q, y, y + 0.35, of('concrete', 0x59625c));
}

// The ground round the shed from the laser survey, every 2 m from u -4 and o -10
const GROUND = [[5.5, 5.5, 5.5, 5.4, 5.0, 4.8, 4.7, 4.7], [5.3, 5.4, 5.4, 5.1, 5.0, 4.9, 4.8, 4.8], [5.2, 5.2, 5.5, 5.4, 5.3, 5.0, 4.9, 4.9], [5.1, 5.2, 5.6, 5.5, 5.4, 5.1, 5.0, 5.0], [5.2, 5.1, 5.7, 5.7, 5.5, 5.2, 5.0, 4.8], [5.0, 5.2, 5.7, 5.9, 5.6, 5.2, 5.1, 4.8], [5.0, 4.9, 5.7, 5.6, 5.3, 5.2, 5.0, 4.9], [4.9, 4.9, 5.1, 5.5, 5.3, 5.2, 5.0, 5.0], [5.0, 4.8, 4.8, 4.9, 5.0, 4.9, 4.9, 5.0]];
const ground = (u, o) => { const a = Math.max(0, Math.min(7.999, (u + 4) / 2)), b = Math.max(0, Math.min(6.999, (o + 10) / 2)), i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j, g = GROUND; return (g[i][j] * (1 - t) + g[i][j + 1] * t) * (1 - s) + (g[i + 1][j] * (1 - t) + g[i + 1][j + 1] * t) * s; };

// What grows against the walls: a deep bed of cow parsley behind (its white heads are in the garden's rows), bramble and agapanthus gone to seed in front, and shoots of bramble up the boards
function scrub(m) {
  const near = m.level > 2, up = (l, h) => l.map(([u, o]) => [u, o, ground(u, o) + h]), lit = m.level > 0.5;
  if (lit) { bank(m, G, { front: [[-0.9, -0.4], [-1.7, -2.2], [-2.0, -3.8], [-1.4, -5.4], [-0.3, -6.7], [1.5, -7.3], [3.2, -7.9], [5.9, -7.9], [9, -7.3], [11.2, -6.2], [11.9, -5]], back: up([[-0.15, -0.5], [-0.15, -2.2], [-0.15, -3.8], [-0.2, -4.6], [0.2, -4.7], [1.6, -4.9], [3.2, -5], [5.9, -5], [9, -4.9], [10.8, -4.7], [11.2, -4.5]], 1.12), floor: ground, fronds: 30, leaves: 220, size: 0.5, low: 0.45, shade: 0.9, fine: true, eye: 9, seed: 3 }); }
  if (lit) bank(m, G, { front: [[11.5, 0.35], [10.2, 1.1], [8.6, 1.5], [7.5, 0.9]], back: [[11.3, -0.6, 5.1], [10.1, -0.55, 5.55], [8.8, -0.2, 5.6], [7.4, -0.2, 5.45]], floor: ground, fronds: 7, leaves: 520, size: 0.62, low: 0.9, shade: 0.85, eye: 9, seed: 8 });
  if (!near) return;
  const green = of('render', 0x8f9f5c), stem = of('render', 0x7f8f4a); // the seed heads
  for (const [u, o, du, doo, h] of [[9.0, 0.02, -0.16, 0.05, 6.5], [9.1, 0.05, 0.12, 0, 6.47], [9.2, 0.0, 0.25, 0.06, 6.7], [9.3, 0.02, 0.33, 0.02, 6.52], [9.3, 0.3, -0.5, 0.2, 5.95]]) { const a = [u, o, 5.0], b = [u + du * 0.55, o + doo * 0.5, 5 + (h - 5) * 0.55], c = [u + du, o + doo, h]; m.mesh.bar(G.at(...a), G.at(...b), 0.009, stem, 6); m.mesh.bar(G.at(...b), G.at(...c), 0.008, stem, 6);
    for (let i = 0; i < 46; i++) { const y = 1 - (1.7 * (i + 0.5)) / 46, e = Math.sqrt(1 - y * y), t = i * 2.4, r = 0.085 + 0.02 * chance(i * 3.1 + u), d = [Math.cos(t) * e, Math.sin(t) * e, y], q = c.map((v, k) => v + d[k] * r); m.mesh.bar(G.at(...c), G.at(...q), 0.0018, stem, 3); m.mesh.bar(G.at(...q), G.at(...q.map((v, k) => v + d[k] * 0.022)), 0.006, i % 3 ? green : of('render', 0xb3bb84), 5); } }
  for (const [u, top, lean, n, s] of [[10.15, 6.3, 0.1, 30, 1], [10.75, 5.85, 0.3, 26, 5], [11.45, 5.72, -0.12, 20, 9]]) for (let i = 0; i < n; i++) { const t = i / n, at = (k) => [u + lean * k + 0.05 * Math.sin(k * 9 + s), P0 + 0.06 + 0.02 * Math.sin(k * 14), 4.85 + (top - 4.85) * k], p = at(t); m.mesh.bar(G.at(...p), G.at(...at(t + 1 / n)), 0.004, stem, 4); for (const w of [-1, 1]) oval(m, G, [p[0] + w * (0.03 + 0.05 * chance(i * 3 + s)), p[1] + 0.02, p[2] + 0.02], [0.5 * w, 1, 0.5], 0.035 + 0.03 * chance(i * 5 + s), of('render', [0x4e6a34, 0x5d7a3c, 0x3f5a2c][i % 3]), 0.9, i + s); }
}

// The cable pole: bare grey timber above, painted below, the diamond yellow to the sea and white behind, wire stays and iron steps
function pole(m) {
  const near = m.level > 2, c = [-1816.5, -5234.5], f = new Frame(c[0], c[1], 0.1, -0.995), wide = m.level > 1 ? 0.085 : 0.13, side = near ? 14 : 6, [D0y, D1y] = [9.3, 11.1], mid = 10.2, h = 0.715, LOW = of('concrete', 0xd49a4a), WOOD = of('concrete', 0xa9a8a4);
  m.mesh.lathe({ x: c[0], z: c[1], sides: side, rings: [[wide * 1.15, 3], [wide * 1.05, D0y]], ...LOW }); m.mesh.lathe({ x: c[0], z: c[1], sides: side, rings: [[wide * 1.05, D0y], [wide * 0.85, 13.2], [0.001, 13.22]], ...WOOD });
  const o = wide + 0.03, pts = (d) => [[0, d, D0y], [h, d, mid], [0, d, D1y], [-h, d, mid]]; m.flat(f, pts(o), [0, 1, 0], YELLOW); m.flat(f, pts(o - 0.03), [0, -1, 0], WHITE); for (let i = 0; i < 4; i++) { const a = pts(o), b = pts(o - 0.03), j = (i + 1) % 4; m.flat(f, [a[i], a[j], b[j], b[i]], [a[i][0] + a[j][0], 0, a[i][2] + a[j][2] - 2 * mid], WHITE); }
  if (m.level > 1) for (let i = 0; i < 3; i++) { const a = 0.9 + i * 2.1, q = f.at(Math.cos(a) * 4.6, Math.sin(a) * 4.6, 3.9); m.mesh.bar(f.at(0, 0, 12.7), q, near ? 0.008 : 0.012, GREY, 4); } // P1184 and P151 each show wires going down two sides
  if (near) { for (let y = 8.2, i = 0; y < 13; y += 0.42, i++) m.mesh.bar(f.at(i % 2 ? -0.17 : 0.17, 0, y), f.at(0, 0, y), 0.009, GREY, 5); for (const y of [9.75, 10.2, 10.7]) m.box(f, -0.14, 0.14, wide * 0.5, wide + 0.005, y - 0.02, y + 0.02, GREY, { under: true, back: true }); }
}

export const GIG_SHED = { 232236189: (mesh, level) => { const m = new Maker(mesh, level); walls(m); roofs(m); porchwalls(m); pole(m); scrub(m); if (level > 1) tank(m); if (level > 0.5) plant(mesh, OWN.gardens.gigshed, level, true); } };
