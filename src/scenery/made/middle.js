// The middle of Hugh Town's harbour front: the houses on Town Beach that two photographs from the harbour show square on, the tall house by the hotel and
// the Atlantic's bar. Openings and heights were read off those photographs, lined up with the game's camera and flattened to elevations in metres (good to
// about 0.2 m up and 0.3 m along); plans come from the laser survey. Backs, and walls that face away from the sea, are judged. Heights are above mean sea level.
import { Frame, LOOK, WALLS, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';
import { WET, block, drain, guess, house, put, side, wallTop } from './westfront.js';

const PINK = { layer: LAYER.render, color: lin(0xe6d3c3) }, STONE = { layer: LAYER.squared, color: lin(0xb8a992) }, MIXED = { layer: LAYER.squared, color: lin(0xac9f8b) }, DUN = { layer: LAYER.render, color: lin(0xa89c8f) }, BAND = { layer: LAYER.squared, color: lin(0xb8ab9b) };
const MOSSY = { layer: LAYER.slate, color: lin(0x6c6351) }, GREYSLATE = { layer: LAYER.slate, color: lin(0x696763) }, WEATHERED = { layer: LAYER.slate, color: lin(0x6d6a60) }, FELT = { layer: LAYER.concrete, color: lin(0x7d8181) }, SHADE = { layer: LAYER.render, color: lin(0x4a3f36) };
const TERRACOTTA = { layer: LAYER.render, color: lin(0xa4583f) }, CREAM = { layer: LAYER.render, color: lin(0xe3d9bd) }, DARKSLATE = { layer: LAYER.slate, color: lin(0x45484b) };
const RIGHT = { split: [0.64], vent: [0, 0] }, LEFT = { split: [0.3], vent: [0, 0] };
const lid = new Frame(0, 0, 1, 0);

// A window as an elevation gives it, with the dark slate sill these houses have.
const ledge = (m, f, holes) => { if (m.level > 1) for (const h of holes) m.box(f, h.u0 - 0.12, h.u1 + 0.12, 0, 0.09, h.y0 - 0.12, h.y0, SHADE, { under: true }); };
const win = (u0, u1, y0, y1, style = 1) => ({ u0, u1, y0, y1, style, sill: false });

// The tall pink house: its gable comes to the sea like a prow, folded down the middle under the ridge, and a wing with two dormers stands back on its right.
function prow(m) {
  const E = [296.9, -582.0], F = [292.6, -583.35], C = [288.5, -582.1], V = [287.2, -580.4], W = [282.1, -582.4], Q = [279.7, -576.2], R = [286, -573.8], S = [285.3, -571.3], T = [292.6, -569.1], foot = 2.0, eave = 11.0, top = 14.55, wing = 14.2;
  const a = side(E, F), b = side(F, C), c = side(C, V), d = side(V, W), stone = 4.3;
  const ha = [win(0.6, 4.05, 9.15, 10.45, { split: [0.52, 0.86], vent: [0, 0, 0] }), win(0.45, 4.05, 5.1, 6.6, { split: [0.3, 0.71], vent: [0, 0, 0] }), win(0.4, 1.45, 2.75, 3.85, 1)];
  m.wall(a.f, { u0: 0, u1: a.long, y0: stone, top: [[0, eave], [0.35, eave], [a.long, top]], look: PINK, holes: ha.slice(0, 2) }); m.wall(a.f, { u0: 0, u1: a.long, o: 0.06, y0: foot, top: [[0, stone], [a.long, stone]], look: MIXED, holes: [{ ...ha[2], deep: 0.18 }] });
  const hb = [win(3.05, 3.95, 9.2, 10.4), win(3.05, 3.95, 6.05, 7.3), win(2.35, 2.75, 2.6, 4.5, 'door'), win(3.0, 3.85, 2.6, 4.5, 'door'), win(0.7, 1.45, 12.0, 13.1)];
  m.wall(b.f, { u0: 0, u1: b.long, y0: foot, top: [[0, top], [2.75, 13.2], [b.long, eave + 0.05]], look: PINK, holes: hb });
  const hc = [win(0.5, 1.45, 9.15, 10.45), win(0.5, 1.4, 6.0, 7.3), win(0.5, 1.55, 3.4, 4.4, { split: [], vent: [0.74] })];
  m.wall(c.f, { u0: 0, u1: c.long, y0: foot, top: [[0, eave], [c.long, eave]], look: PINK, holes: hc });
  const hd = [win(0.3, 1.85, 9.3, 10.45, RIGHT), win(2.8, 4.45, 9.3, 10.45, LEFT), win(0.3, 1.85, 6.45, 7.6, RIGHT), win(2.8, 4.45, 6.45, 7.6, LEFT), win(0.65, 1.25, 2.6, 4.7, { split: [], vent: [0], grid: [2, 5] }), win(1.25, 1.85, 2.6, 4.7, 'door'), win(1.95, 4.15, 3.45, 4.7, { split: [0.5], vent: [0.84, 0.84] })];
  m.wall(d.f, { u0: 0, u1: d.long, y0: foot, top: [[0, eave], [d.long, eave]], look: PINK, holes: hd });
  ledge(m, a.f, ha.slice(0, 2)); ledge(m, b.f, hb.slice(0, 2)); ledge(m, c.f, hc.slice(0, 2)); if (m.level > 1) for (const h of hd.slice(0, 4)) m.box(d.f, h.u0 - 0.08, h.u1 + 0.08, 0, 0.07, h.y0 - 0.08, h.y0, PINK, { under: true });
  // the walls that are not seen from the sea
  const e = side(W, Q), g = side(Q, R), h = side(R, S), i = side(S, T), j = side(T, E), half = e.long / 2;
  m.wall(e.f, { u0: 0, u1: e.long, y0: foot, top: [[0, eave], [half, wing], [e.long, eave]], look: PINK });
  for (const s of [g, h, j]) m.wall(s.f, { u0: 0, u1: s.long, y0: foot, top: [[0, eave], [s.long, eave]], look: PINK, holes: s === j ? [] : guess(s.long, 3.6, 1.2, [0, 2.9, 5.7], 2) });
  m.wall(i.f, { u0: 0, u1: i.long, y0: foot, top: [[0, eave], [i.long / 2, top], [i.long, eave]], look: PINK, holes: guess(i.long, 3.6, 1.2, [0, 2.9, 5.7], 2) });
  // roofs: both run to the one ridge, the west side of the great gable in two pitches, steep at the foot
  const mid = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], up = (p, y) => [p[0], p[1], y + 0.09], B = mid(S, T, 0.5), K = mid(F, C, 0.64), KB = mid(B, S, 0.64), out = (p, q, by) => mid(p, q, 1 + by);
  const E1 = out(F, E, 0.06), T1 = out(B, T, 0.06), C1 = out(F, C, 0.05), S1 = out(B, S, 0.05), F1 = [F[0] + 0.05, F[1] - 0.2], a1 = [E1[0], E1[1] - 0.18], k1 = [K[0], K[1] - 0.18], c1 = [C1[0], C1[1] - 0.18];
  m.flat(lid, [up(F1, top), up(B, top), up(T1, eave - 0.2), up(a1, eave - 0.2)], [1, 0, 1], WEATHERED);
  m.flat(lid, [up(F1, top), up(B, top), up(KB, 13.2), up(k1, 13.2)], [-1, 0, 2], MOSSY); m.flat(lid, [up(k1, 13.2), up(KB, 13.2), up(S1, eave - 0.1), up(c1, eave - 0.1)], [-2, 0, 1], MOSSY);
  const w0 = mid(W, Q, 0.5), w1 = [290.6, -575.7], vf = [V[0] + 0.6, V[1] - 0.05];
  const fall = d.f.n, lip = (p, by) => [p[0] + fall[0] * by, p[1] + fall[1] * by];
  m.flat(lid, [up(w0, wing), up(w1, wing), up(lip(vf, 0.22), eave - 0.1), up(lip(W, 0.22), eave - 0.1)], [fall[0], fall[1], 1], MOSSY); m.flat(lid, [up(w0, wing), up(w1, wing), up(lip([288.6, -572.9], 0), eave - 0.1), up(Q, eave - 0.1)], [-fall[0], -fall[1], 1], WEATHERED);
  // white boards up the gable, a gutter along the wing, lichen on the ridges
  const board = (s, u0, y0, u1, y1) => m.flat(s.f, [[u0, 0.12, y0 - 0.1], [u1, 0.12, y1 - 0.1], [u1, 0.12, y1 + 0.1], [u0, 0.12, y0 + 0.1]], [0, 1, 0], LOOK.white);
  board(a, 0.2, eave - 0.05, a.long, top); board(b, 0, top, 2.75, 13.2); board(b, 2.75, 13.2, b.long + 0.1, eave);
  for (const [s, u0, u1] of [[c, 0, c.long], [d, -0.1, d.long + 0.1]]) m.box(s.f, u0, u1, 0, 0.2, eave - 0.14, eave + 0.02, LOOK.white, { under: true });
  m.box(b.f, 0, b.long, 0, 0.03, eave - 0.24, eave - 0.18, PINK, { under: true });
  const ridge = side(F, B), cap = side(w0, w1); m.box(ridge.f, 0, ridge.long, -0.12, 0.12, top + 0.06, top + 0.18, LOOK.lichen, { back: true }); m.box(cap.f, 0, cap.long, -0.12, 0.12, wing + 0.06, wing + 0.18, LOOK.lichen, { back: true });
  for (const u of [1.55, 4.0]) m.dormer(d.f, -0.55, { u0: u - 0.5, u1: u + 0.5, y0: 11.65, y1: 13.0, peak: 0.85, into: 2.9, wide: 0.2, style: 2, look: PINK, cheeks: PINK, cover: MOSSY, foot: 0.4 });
  m.chimney(e.f, { u: half, o: -0.45, y0: 12.6, y1: 15.35, l: 0.8, w: 1.25, look: PINK, pots: 0 });
  drain(m, d.f, d.long - 0.12, 0, foot, eave - 0.3); drain(m, a.f, 0.08, 0.05, 3.2, eave - 0.3);
  // the low wall of the yard in the crook of the house
  wallTop(m, [289.6, -584.6], [283.2, -585.4], 1.8, 3.15, 0.4, MIXED, 3.3);
}

// The tall house by the hotel: six windows over six in dun render, on a band of pale stone, on the old sea wall; its gable to the quay is white and blind.
function tall(m) {
  const { f, long } = house(m, [228.7, -601.1], [242.9, -592.0], 3.7, { y0: 6.9, eave: 12.0, ridge: 14.35, look: DUN, cover: MOSSY, front: () => [
    ...[[1.6, 3.1, 3], [4.4, 5.4, 1], [6.5, 7.4, 1], [8.6, 9.6, 1], [11.1, 12.0, 1], [13.4, 15.1, 3]].map(([u, v, n]) => win(u, v, 10.6, 11.75, n)), ...[[4.3, 5.2], [6.2, 7.1], [8.5, 9.2], [11.0, 12.0]].map(([u, v]) => win(u, v, 8.1, 9.15, { split: [0.45], vent: [0, 0] })),
    win(1.6, 3.1, 7.3, 9.15, { split: [0.66], vent: [0.32, 0.32] }), win(13.3, 15.0, 7.35, 9.15, { split: [0.36], vent: [0.3, 0.3] })], back: (n) => guess(n, 7.6, 1.2, [0, 2.9], 2).map((h) => ({ ...h, u0: h.u0 - n, u1: h.u1 - n })), verge: 0.18 });
  const g = f.across(long, 0, 1), h = f.across(0, 0, -1), foot = 1.0, w = 3.7;
  for (const [q, look] of [[g, WALLS.white], [h, DUN]]) { m.flat(q, [[-w, 0.01, 3], [w, 0.01, 3], [w, 0.01, 12], [0, 0.01, 14.33], [-w, 0.01, 12]], [0, 1, 0], look); }
  m.flat(f, [[0, -w, 3], [long, -w, 3], [long, -w, 6.95], [0, -w, 6.95]], [0, -1, 0], DUN);
  m.wall(f, { u0: 0, u1: long, o: w + 0.04, y0: 5.0, top: [[0, 6.9], [long, 6.9]], look: BAND }); m.box(f, -0.02, long + 0.02, w, w + 0.09, 6.84, 6.94, LOOK.coping, { under: true });
  for (const u of [5.95, 6.8, 14.6]) m.box(f, u - 0.17, u + 0.17, w, w + 0.055, 6.2, 6.5, SHADE);
  m.wall(f, { u0: -0.2, u1: long + 0.2, o: w + 0.16, y0: foot, top: [[-0.2, 5.0], [long + 0.2, 5.0]], look: MIXED }); m.box(f, -0.2, long + 0.2, w, w + 0.2, 4.94, 5.06, LOOK.coping, { under: true });
  m.flat(f, [[-0.2, w + 0.175, foot], [long + 0.2, w + 0.175, foot], [long + 0.2, w + 0.175, 2.3], [-0.2, w + 0.175, 2.5]], [0, 1, 0], WET); if (m.level > 1) m.box(f, 6.9, 7.25, w + 0.16, w + 0.3, foot, 4.95, WET);
  for (const [q, s] of [[g, w + 0.16], [h, -w - 0.16]]) m.box(q, Math.min(0, -s), Math.max(0, -s) + (s > 0 ? 0 : 0.0), 0, 0.12, foot, 5.0, MIXED);
  drain(m, f, 0.1, w, 1.5, 11.6); drain(m, f, long - 0.1, w, 5, 11.6);
  m.chimney(f, { u: 0.35, o: 0, y0: 13.6, y1: 15.1, l: 0.9, w: 0.6, look: MIXED, pots: 1 }); m.chimney(f, { u: long - 0.3, o: 0, y0: 13.6, y1: 15.3, l: 0.9, w: 0.6, look: MIXED, pots: 1 }); m.skylight(f, { u0: 6.6, u1: 7.3, mid: 0, ridge: 14.35, o: 3.9, y: 11.9, from: 0.35, to: 0.55 });
  // the sea wall each way: to the boat shed, and round to the hotel's bar
  for (const [p, q, y1, y2] of [[[252.6, -591], [244.2, -595.8], 4.5, 5.0], [[230.3, -604.6], [225, -608], 5.0, 5.0], [[225, -608], [214.9, -614.6], 4.9, 4.4]]) { const t = wallTop(m, p, q, foot - 0.4, y1, 0.5, MIXED, y2); m.flat(t.f, [[0, 0.265, foot - 0.4], [t.long, 0.265, foot - 0.4], [t.long, 0.265, 2.2], [0, 0.265, 2.4]], [0, 1, 0], WET); }
  // the house behind it on the street, by rule from the survey
  const street = side([233.4, -573.4], [217.9, -588.2]);
  house(m, [218.9, -589.3], [234.4, -574.5], 3.7, { y0: 3.0, eave: 9.9, ridge: 12.8, look: WALLS.white, cover: GREYSLATE, front: (n) => guess(n, 4.2, 1.4, [0, 2.9]), back: (n) => guess(n, 4.2, 1.4, [0, 2.9]).map((v) => ({ ...v, u0: v.u0 - n, u1: v.u1 - n })) });
  m.chimney(street.f, { u: street.long / 2, o: -1, y0: 11.8, y1: 14, look: MIXED });
  block(m, [[235.6, -591.6], [226.8, -597.4], [221.8, -589.8], [231, -584]], { y0: 3, top: 10.75, look: WALLS.white, sunk: 0.2, roof: FELT }); block(m, [[244.2, -587.8], [236.9, -591.4], [234.2, -585.8], [241.7, -582.3]], { y0: 2.4, top: 7.2, look: WALLS.white, sunk: 0.2, roof: FELT });
}

// The Atlantic's bar on the beach: a stone wall with two wide windows, its name on a black board, a white cornice.
function bar(m) {
  const A = [214.8, -614.5], B = [208.8, -622.3], C = [204.4, -618.9], D = [210.4, -611.1], s = side(A, B), foot = 0.6;
  const holes = [win(0.3, 3.05, 4.05, 5.62, { split: [0.35, 0.92], vent: [0.5, 0, 0.5] }), win(4.85, 6.75, 4.15, 5.65, { split: [0.33, 0.66], vent: [0, 0.5, 0] })];
  m.wall(s.f, { u0: 0, u1: s.long, y0: foot, top: [[0, 6.1], [s.long, 6.1]], look: STONE, holes }); m.flat(s.f, [[0, 0.015, foot], [s.long, 0.015, foot], [s.long, 0.015, 2.9], [0, 0.015, 3.0]], [0, 1, 0], WET);
  m.box(s.f, 0.1, 3.15, 0, 0.06, 5.66, 6.08, LOOK.black, { under: true }); lettering(m, s.f, 'atlantic inn', { mid: 1.65, o: 0.07, y: 5.76, high: 0.21, wide: 2.75, look: { layer: LAYER.render, color: lin(0x9a9a9c) } }); m.box(s.f, 0.15, 3.2, 0, 0.1, 3.93, 4.05, LOOK.black, { under: true });
  m.box(s.f, -0.1, 4.1, -0.3, 0.16, 6.1, 6.4, LOOK.white, { under: true, back: true }); m.box(s.f, 4.1, s.long + 0.1, -0.3, 0.12, 6.0, 6.25, LOOK.white, { under: true, back: true }); m.box(s.f, -0.1, 4.1, -0.3, 0.18, 6.4, 6.46, LOOK.lead);
  for (const w of [side(B, C), side(C, D), side(D, A)]) m.wall(w.f, { u0: 0, u1: w.long, y0: foot, top: [[0, 6.2], [w.long, 6.2]], look: WALLS.white });
  m.flat(lid, [A, B, C, D].map(([x, z]) => [x, z, 6.24]), [0, 0, 1], FELT);
  const k = side([213.0, -613.6], [207.2, -621.1]); m.wall(k.f, { u0: 0, u1: k.long, y0: 6.2, top: [[0, 7.4], [4.6, 7.4], [5.0, 7.15], [k.long, 7.15]], look: LOOK.white }); m.flat(k.f, [[0, -0.25, 6.2], [k.long, -0.25, 6.2], [k.long, -0.25, 7.15], [0, -0.25, 7.4]], [0, -1, 0], LOOK.white); m.box(k.f, 0, k.long, -0.25, 0.02, 7.1, 7.15, LOOK.white); // the raised roof behind
  // the wall under the hotel's end
  const n = side(B, [207.6, -628.4]); m.wall(n.f, { u0: 0, u1: n.long, y0: foot, top: [[0, 4.1], [n.long, 4.1]], look: STONE });
}

// The hotel's white house: two windows that break the eaves under black-edged gablets.
function gablets(m) {
  const { f, long } = house(m, [197.4, -622.8], [202.2, -615.4], 4.6, { y0: 2, eave: 10.5, ridge: 14.1, look: WALLS.white, cover: GREYSLATE, back: (n) => guess(n, 3.4, 1.4, [0, 2.8, 5.2]).map((h) => ({ ...h, u0: h.u0 - n, u1: h.u1 - n })), ends: [[], [win(-0.5, 0.5, 7.2, 8.5, 2)]],
    front: () => [...[0.8, 4.2].map((u) => ({ ...win(u, u + 1.6, 9.15, 10.4, { split: [0.33, 0.66], vent: [0.55, 0.55, 0.55] }), sill: true })), win(1.5, 2.6, 6.9, 8.1, 2), win(4.4, 5.3, 6.0, 8.1, 'door')] });
  for (const u of [1.6, 5.0]) {
    const w = 1.25, y = 10.45, peak = 11.45, o = 4.62;
    m.flat(f, [[u - w, o, y], [u + w, o, y], [u, o, peak]], [0, 1, 0], WALLS.white);
    for (const s of [1, -1]) { m.flat(f, [[u, o + 0.2, peak + 0.1], [u, o - 1.6, peak + 0.1], [u + s * (w + 0.15), o - 0.1, y - 0.03], [u + s * (w + 0.15), o + 0.2, y - 0.03]], [s, 0, 1], GREYSLATE); m.flat(f, [[u, o + 0.2, peak - 0.08], [u, o + 0.2, peak + 0.1], [u + s * (w + 0.15), o + 0.2, y - 0.03], [u + s * (w + 0.15), o + 0.2, y - 0.21]], [0, 1, 0], LOOK.black); }
  }
  for (const u of [0.5, 2.9, long - 0.1]) drain(m, f, u, 4.6, 6.3, 10.2); m.chimney(f, { u: 2.6, o: -0.7, y0: 13, y1: 14.3, l: 0.8, w: 1.0, look: WALLS.bluegrey, pots: 0 });
}

// The house next to it: a black bay of glass doors on the terrace, a black dormer above, a great rendered stack.
function blackBay(m) {
  const { f } = house(m, [197.9, -613.2], [205.4, -604.3], 4.7, { y0: 2, eave: 9.95, ridge: 13.2, look: WALLS.white, cover: MOSSY, front: () => [win(5.2, 6.3, 7.4, 8.6, 2), win(8.4, 9.5, 7.4, 8.6, 2)], back: (n) => guess(n, 3.4, 1.4, [0, 2.8]).map((h) => ({ ...h, u0: h.u0 - n, u1: h.u1 - n })) });
  m.box(f, 0.05, 2.85, 4.7, 5.35, 6.4, 9.9, LOOK.black, { under: true }); m.window(f, 5.36, { u0: 0.4, u1: 1.15, y0: 6.6, y1: 9.65, style: 1 }); m.window(f, 5.36, { u0: 1.45, u1: 2.5, y0: 6.6, y1: 9.65, style: 1 });
  m.box(f, 3.3, 4.6, 4.7, 5.3, 8.9, 9.8, { layer: LAYER.sheet, color: lin(0x9ba3a8) }, { under: true });
  m.dormer(f, 3.7, { u0: 1.75, u1: 2.75, y0: 10.9, y1: 12.15, peak: 0.6, into: 3.2, wide: 0.24, style: { split: [0.5], vent: [0.5, 0.5] }, look: LOOK.black, cheeks: LOOK.black, cover: MOSSY, foot: 0.3 });
  m.chimney(f, { u: 3.2, o: -0.2, y0: 12, y1: 14.0, l: 1.0, w: 2.6, look: { layer: LAYER.render, color: lin(0xb3b2ab) }, pots: 0 }); if (m.level > 1) for (const u of [2.3, 2.8, 3.3, 3.9]) m.mesh.bar(f.at(u, -0.2, 14.1), f.at(u, -0.2, 14.55), 0.12, TERRACOTTA, 8);
}

export const MIDDLE = {
  992434330: (mesh, level, b, Maker) => prow(new Maker(mesh, level)),
  992434325: (mesh, level, b, Maker) => tall(new Maker(mesh, level)),
  // The long house on Hugh Street behind the bar: six gabled dormers, white and cream by turns. Its flat part stops at the wall, not under the roof.
  992434324: {
    edit(b) {
      const fronts = []; for (let i = 0; i < b.fronts.length; i += 6) if (b.fronts[i + 5] < 70) fronts.push(...b.fronts.slice(i, i + 6));
      return { ...b, dormers: [], fronts, blocks: b.blocks.map((k, i) => (i ? { ...k, x: k.x + 0.4, z: k.z - 0.4, w: k.w - 1.1 } : { ...k, cover: GREYSLATE })), trim: { board: LOOK.white, gutter: LOOK.black, tiles: TERRACOTTA } };
    },
    add(m) {
      const { f } = side([222, -594.1], [209, -607.1]);
      [2.5, 5.0, 8.6, 11.5, 14.9, 17.7].forEach((u, i) => m.dormer(f, -1.15, { u0: u - 0.42, u1: u + 0.42, y0: 10.45, y1: 11.45, peak: 0.55, into: 2.2, wide: 0.2, style: { split: [], vent: [0.5] }, look: i < 3 ? LOOK.white : CREAM, cheeks: DARKSLATE, cover: GREYSLATE, foot: 0.35 }));
    },
  },
  2326999221: (mesh, level, b, Maker) => gablets(new Maker(mesh, level)),
  232699922: (mesh, level, b, Maker) => blackBay(new Maker(mesh, level)),
  2326999225: (mesh, level, b, Maker) => bar(new Maker(mesh, level)),
};

// Finishing touches to the houses beside it that townbeach.js makes: their gable windows, the white wall and the red door in the gap.
export const GABLE = [[268.6, -582.95, 8.45, 1.1, 1.05, 1], [269.3, -584.8, 8.4, 1.0, 1.1, 2], [268.6, -583, 5.9, 1.0, 1.1, 2], [269.4, -585.1, 3.9, 1.1, 0.75, 1]]; // [x, z, y, wide, high, kind]
export { PINK, STONE as BROWNSTONE, MOSSY, GREYSLATE, put };
export function porch(m) { // between the stone house and the flats: white render over a lean-to of slate with a red door
  const w = side([306.15, -580.3], [303.35, -567.8]); // the house's side wall, left end nearest the sea
  m.wall(w.f, { u0: 0, u1: w.long, o: 0.05, y0: 2.4, top: [[0, 10], [w.long, 10]], look: WALLS.white, holes: [win(4.2, 5.2, 8.3, 9.6, { split: [], vent: [0.8] }), win(4.1, 5.2, 5.75, 6.9, { split: [], vent: [0.8] })] });
  const p = side([306.2, -578.6], [303.2, -579.3]), top = 5.1; // its front, set back behind the corner of the house
  m.wall(p.f, { u0: 0, u1: p.long, y0: 2.2, top: [[0, top - 0.55], [p.long, top - 0.55]], look: STONE }); m.box(p.f, 1.0, 1.95, 0, 0.04, 2.6, 4.45, { layer: LAYER.boards, color: lin(0x7e2229) }); m.box(p.f, 2.05, 2.6, 0, 0.03, 3.2, 4.4, LOOK.white); m.window(p.f, 0.035, { u0: 2.1, u1: 2.55, y0: 3.25, y1: 4.35, style: 1 });
  m.flat(p.f, [[-0.1, 0.2, top - 0.6], [p.long + 0.1, 0.2, top - 0.6], [p.long + 0.1, -4, top + 0.7], [-0.1, -4, top + 0.7]], [0, 1, 2], GREYSLATE); m.box(p.f, -0.1, p.long + 0.1, 0.14, 0.24, top - 0.74, top - 0.58, LOOK.black, { under: true });
}
