// Ashvale Farm, Lower Town, St Martin's: the farmhouse and the workshop built against its west side (P980 from the lane, P983 from behind, P858 the corner between them, P1064 from the south).
// Three cameras and the house were solved together, with the laser survey as a guide: openings, eaves and stacks agree with the photographs to a few centimetres on the near walls and about 0.1 m elsewhere.
// Judged: the shed right of the path, which the map has and the photograph's bush hides, the east side, the farmhouse front behind the big bush (two windows), the south gable but for the one window seen, the workshop's north window's left half, rooms. The name on the sign and
// in the window is left off. u runs east, o out to the south; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, block, boulder, brickStack, carriageLamp, chance, gutter, packed, pipe, ridge, rolltiles, timber, tub } from '../kit.js';
import { LAYER } from '../textures.js';
import { COVERS, Frame, Maker, lin } from '../parts.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), F = new Frame(1594.8, -6161.8, 16, -0.1);
const SAND = lin(0x967f5a), PALE = lin(0xb4b0a5), POINT = of('concrete', 0x7b6b52);
const GABLE = { tones: [0x979081, 0xaaa395, 0x898174, 0xa3967c, 0x7f7668, 0xb5ae9d].map(lin), look: of('rubble', 0xb3a58e), mortar: POINT, size: [0.44, 0.25], big: 0.13, grain: 0.04, vary: 0.34, joint: 0.015, swell: 0.042, round: 0.38, stain: { color: SAND, much: 0.3 }, lichen: { color: PALE, much: 0.12 } };
const NORTH = { ...GABLE, tones: [0x7b7672, 0x86817c, 0x6f6a66, 0x8b8274, 0x7f7975, 0x928b80].map(lin), look: of('rubble', 0x9d9281), mortar: of('concrete', 0x988a72), size: [0.46, 0.33], big: 0.1, joint: 0.02, round: 0.45, stain: { color: lin(0x957a52), much: 0.3 }, lichen: { color: lin(0xb9b8b0), much: 0.06 } };
const HOUSE = { ...GABLE, tones: [0x8f8373, 0x857b6c, 0x9a8c74, 0x8c867c, 0x7a7061, 0xa19679].map(lin), look: of('rubble', 0xb09c7c), size: [0.42, 0.21], big: 0.05, grain: 0.07, joint: 0.014, swell: 0.035, round: 0.5, stain: { color: lin(0x957a52), much: 0.42 }, lichen: null };
const ROCK = { tones: [0x777268, 0x858073, 0x6b665c, 0x918a7b, 0x73695a].map(lin), lichen: { color: PALE, much: 0.14 } };
const SLATE = { layer: LAYER.slate, color: lin(0x6b6a62) }, TILE = [0x8a5e4d, 0x7d5243, 0x966e5a, 0x866152, 0x9b836b].map(lin), WHITE = PAINTS.white, BLACK = PAINTS.black, OAK = { ...PAINTS.varnish, color: lin(0xb4763a) }, SILL = of('concrete', 0x5e615f), LINTEL = of('concrete', 0x9f937d), MORTAR = of('concrete', 0xaba392), BROWN = { ...PAINTS.brown, color: lin(0x4a3228) }, IRON = { ...PAINTS.grey, color: lin(0x7d8285) };
const U = { w: 0.43, a: 9.53, b: 16.75, m: 13.16 }, O = { n: -0.16, s: 5.07, r: 2.39, gn: -0.27, gs: 12.12 }, Y = { r: 11.64, n: 9.95, s: 9.8, t: 13.19, e: 10.77 }, FOOT = 5.9, K = 0.667, KT = (Y.r - Y.n) / (O.r - O.n), KS = (Y.r - Y.s) / (O.s - O.r);
const over = (h, more = 0) => ({ u0: h.u0 - 0.24, u1: h.u1 + 0.22, y0: h.y1, y1: h.y1 + 0.27 + more });
const stone = (m, f, wall, how, seed) => { if (m.level < 3) m.wall(f, { ...wall, look: how.look }); else packed(m, f, wall, { ...how, seed }); };
const sash = (u0, u1, y0, y1, more = {}) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.5], grid: [2, 1], net: true }, make: 'sash', paint: WHITE, frame: 0.085, deep: 0.1, sill: false, ...more });
const dress = (m, f, o, h, lintel = true) => { if (m.level < 2) return; block(m, f, h.u0 - 0.07, h.u1 + 0.07, o - 0.05, o + 0.09, h.y0 - 0.06, h.y0, SILL); if (lintel) block(m, f, h.u0 - 0.24, h.u1 + 0.22, o - 0.1, o + 0.028, h.y1, h.y1 + 0.27, LINTEL, { c: 0.02 }); };

// A board shutter swung back against the wall: from its hinge at u, `way` along it; two ledges, a brace falling from the hinge's foot.
function shutter(m, f, o, u, way, y0, y1, w, turn) {
  const c = Math.cos(turn), s = Math.sin(turn), sw = ([p, q, y]) => [u + way * p * c - way * q * s * 0, o + p * s + q, y], wood = (i) => timber(f, [0x9a8b7c, 0xa49687, 0x90816f, 0xab9c88][i % 4], 'y', i * 0.31 + u), n = 4;
  for (let i = 0; i < n; i++) block(m, f, (w * i) / n + 0.003, (w * (i + 1)) / n - 0.003, 0, 0.024, y0 + 0.012 * chance(i + u), y1, wood(i), { way: sw, back: true });
  const flat = timber(f, 0xa39382, 'u', u), H = y1 - y0; for (const [a, b] of [[0.13, 0.29], [0.74, 0.92]]) block(m, f, 0.01, w - 0.01, 0.024, 0.05, y0 + H * a, y0 + H * b, flat, { way: sw });
  block(m, f, 0, 0.15, 0.024, 0.048, y0 + H * 0.29, y0 + H * 0.74, timber(f, 0xaa9982, 'y', 3), { way: ([p, q, y]) => { const t = (y - y0 - H * 0.29) / (H * 0.45); return sw([0.03 + p + (w - 0.21) * t, q, y]); } });
  if (m.level > 2) for (const t of [0.2, 0.83]) { block(m, f, -0.03, 0.1, 0.05, 0.062, y0 + H * t - 0.02, y0 + H * t + 0.02, IRON, { way: sw }); for (let i = 0; i < 6; i++) block(m, f, 0.06 + ((w - 0.12) * i) / 5 - 0.005, 0.06 + ((w - 0.12) * i) / 5 + 0.005, 0.05, 0.054, y0 + H * t + (i % 2 ? 0.045 : -0.05), y0 + H * t + (i % 2 ? 0.055 : -0.04), BLACK, { way: sw }); }
}

function workshop(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, w = f.across(U.w, 0, -1), n = f.back(0, 0);
  // the gable to the lane: the shop window in its oak frame, open shutters, a green-weathered lintel, the little hatch below
  const win = { u0: 1.83, u1: 3.08, y0: 8.29, y1: 9.91, style: { split: [0.5], vent: [0.5, 0.5] }, make: 'casement', paint: OAK, frame: 0.08, deep: 0.1, sill: false, ajar: false, seed: 12 }, hatch = { u0: 1.86, u1: 2.73, y0: 7.66, y1: 8.19, style: null, deep: 0.1, sill: false };
  stone(m, w, { u0: O.n, u1: O.s, y0: FOOT + 1, top: [[O.n, Y.n], [O.r, Y.r], [O.s, Y.s]], holes: [win, hatch] }, { ...GABLE, skip: [{ u0: 1.48, u1: 3.34, y0: 9.9, y1: 10.18 }, { u0: 1.7, u1: 3.22, y0: 8.18, y1: 8.3 }] }, 71);
  if (some) m.box(w, 1.5, 3.32, -0.12, 0.055, 9.92, 10.17, timber(w, 0x7f9478), { under: true });
  m.flat(w, [[hatch.u0, -0.09, hatch.y0], [hatch.u1, -0.09, hatch.y0], [hatch.u1, -0.09, hatch.y1], [hatch.u0, -0.09, hatch.y1]], [0, 1, 0], timber(w, 0x6a5f56, 'u'));
  if (fine) {
    shutter(m, w, 0.03, 1.77, -1, 8.29, 9.98, 0.68, 0.16); shutter(m, w, 0.03, 3.1, 1, 8.25, 9.94, 0.66, 0.16); block(m, w, 1.74, 1.83, -0.1, 0.03, 8.28, 9.92, timber(w, 0x8c8a82, 'y')); block(m, w, win.u0 - 0.12, win.u1 + 0.12, -0.1, 0.09, 8.2, 8.28, timber(w, 0x837b70));
    const green = timber(w, 0x7c7d62, 'y'), b = (a, c, y, z) => block(m, w, a, c, -0.09, -0.03, y, z, green); b(1.95, 2.05, 7.7, 8.16); b(2.52, 2.62, 7.7, 8.16); b(2.05, 2.52, 7.7, 7.8); b(2.05, 2.52, 8.08, 8.16); block(m, w, 1.86, 1.95, -0.09, 0, 7.66, 8.19, timber(w, 0x837d74, 'y')); block(m, w, 2.62, 2.73, -0.09, 0, 7.66, 8.19, timber(w, 0x6e6b66, 'y')); block(m, w, 1.82, 2.77, -0.09, 0.07, 7.6, 7.66, timber(w, 0x7a7266)); if (near) for (const y of [7.74, 8.09]) block(m, w, 2.58, 2.68, -0.03, 0.012, y - 0.035, y + 0.035, { ...PAINTS.black, color: lin(0x33433a) });
  }
  // the north wall of big rounded stones: a brown window, a white meter box on its pipe
  const small = { u0: -3.55, u1: -2.6, y0: 8.42, y1: 9.16, style: 'one', make: 'casement', paint: BROWN, frame: 0.09, deep: 0.08, sill: false }; stone(m, n, { u0: -U.a, u1: -U.w, o: -O.n, y0: FOOT, top: [[-U.a, Y.n], [-U.w, Y.n]], holes: [small] }, NORTH, 72); if (fine) block(m, n, small.u0 - 0.06, small.u1 + 0.06, 0.06, 0.25, 8.35, 8.42, SILL);
  if (some) m.box(n, -8.16, -7.56, 0.14, 0.36, 7.44, 8.19, of('render', 0xd8d6c6), { under: true }); if (fine) { m.mesh.bar(n.at(-8.07, 0.25, 6.6), n.at(-8.07, 0.25, 7.46), 0.024, of('render', 0xa9a491), 8); block(m, n, -8.18, -7.54, 0.14, 0.385, 8.18, 8.21, of('render', 0xc3c4a8)); if (near) block(m, n, -8.13, -7.6, 0.36, 0.366, 7.48, 8.15, of('render', 0xe0decf), { c: 0.003 }); }
  // the south wall
  const up = { u0: 4.85, u1: 5.85, y0: 8.78, y1: 9.55, style: 'pair', make: 'casement', paint: WHITE, frame: 0.07, deep: 0.05, sill: false }, low = { u0: 5.1, u1: 6.05, y0: 7.45, y1: 8.22, style: 'one', make: 'casement', paint: WHITE, frame: 0.07, deep: 0.1, sill: false }, wide = { u0: 7.2, u1: 8.5, y0: 7.3, y1: 8.27, style: 3, make: 'casement', paint: WHITE, frame: 0.065, deep: 0.08, sill: false };
  stone(m, f, { u0: U.w, u1: U.a, o: O.s, y0: FOOT, top: [[U.w, Y.s], [U.a, Y.s]], holes: [up, low, wide] }, { ...GABLE, grain: 0.08, skip: [{ u0: 7.05, u1: 8.7, y0: 8.27, y1: 8.43 }] }, 73); if (fine) { for (const h of [up, low, wide]) block(m, f, h.u0 - 0.06, h.u1 + 0.06, O.s - 0.05, O.s + 0.1, h.y0 - 0.05, h.y0, SILL); block(m, f, 7.05, 8.7, O.s - 0.08, O.s + 0.03, 8.27, 8.43, of('render', 0xd5d0c2)); }
  // pantiles, pale mortar along the ridge and up the gable, two rooflights, brown timber gutter behind
  const far = { ...COVERS.pantile, color: lin(0x8d6756) }, side = (o, y, seed) => rolltiles(m, f, { u0: U.w + 0.12, u1: U.a, mid: O.r, ridge: Y.r, o, y, wide: 0.24, rolls: 1, high: 0.045, tones: TILE, far, seed }), oN = O.n - 0.16, oS = O.s + 0.16, yN = Y.n - 0.16 * KT, yS = Y.s - 0.16 * KS; side(oN, yN, 61); side(oS, yS, 62);
  if (some) for (const [o, y] of [[oN, yN], [oS, yS]]) { const s = Math.sign(o - O.r); m.flat(f, [[U.w, O.r, Y.r - 0.05], [U.a, O.r, Y.r - 0.05], [U.a, o, y - 0.05], [U.w, o, y - 0.05]], [0, 0, -1], of('boards', 0x3a332c)); m.flat(f, [[U.w - 0.02, O.r, Y.r + 0.07], [U.w + 0.2, O.r, Y.r + 0.07], [U.w + 0.2, o, y + 0.055], [U.w - 0.02, o, y + 0.055]], [0, s, 1], MORTAR); m.flat(w, [[O.r, 0.02, Y.r + 0.07], [o, 0.02, y + 0.055], [o, 0.02, y - 0.05], [O.r, 0.02, Y.r - 0.05]], [0, 1, 0], MORTAR); }
  if (fine) {
    ridge(m, f, U.w, U.a - 0.8, O.r, Y.r + 0.1, KT, MORTAR, { long: 0.4, r: 0.12 }); if (near) boulder(m, w, O.r, -0.12, Y.r + 0.12, [0.27, 0.26, 0.2], 0.4, 3, ROCK); // the stone on the gable's point
    for (const [a, b, p, q] of [[5.88, 6.55, 0.3, 0.55], [8.15, 8.82, 0.3, 0.56]]) m.skylight(f, { u0: a, u1: b, mid: O.r, ridge: Y.r, o: oS, y: yS, from: p, to: q });
    gutter(m, n, -U.a + 0.02, -U.w, -oN - 0.02, yN + 0.0, BROWN); gutter(m, f, U.w, U.a - 0.1, oS - 0.02, yS, BROWN); pipe(m, f, U.a - 0.14, O.s, 6.7, yS - 0.05, { color: lin(0x4a5560) }, oS + 0.03);
    // the rendered stack where the roof meets the farmhouse, its lead and pierced pot
    block(m, f, 8.72, 9.44, O.r - 0.3, O.r + 0.3, 11.3, 12.28, of('concrete', 0x77726a), { c: 0.05, back: true }); block(m, f, 8.68, 9.48, O.r - 0.34, O.r + 0.34, 11.3, 11.72, { ...PAINTS.grey, color: lin(0x84898d) }, { back: true });
    const [x, , z] = f.at(9.08, O.r, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [[0.13, 12.26], [0.12, 12.5], [0.15, 12.52], [0.15, 12.62], [0.13, 12.64], [0.03, 12.66]], ...PAINTS.brown, color: lin(0xa5583c) });
  }
}

function farmhouse(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, w = f.across(U.a, 0, -1), n = f.back(0, 0), e = f.across(U.b, 0, 1), r = f.across(U.m, 0, -1);
  // the front to the garden
  const door = { u0: 6.97, u1: 7.75, y0: 6.72, y1: 8.7, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, panes: [2, 1], sill: false, deep: 0.1, step: true }, a = sash(5.08, 5.78, 9.2, 10.47), b = sash(5.12, 5.81, 7.39, 8.66), c = sash(9.0, 9.7, 9.2, 10.47), d = sash(9.0, 9.7, 7.39, 8.66), top = [[O.gn, Y.e], [O.gs, Y.e]];
  stone(m, w, { u0: O.gn, u1: O.gs, y0: FOOT, top, holes: [a, b, c, d, door] }, { ...HOUSE, skip: [over(b), over(d), { u0: 6.72, u1: 8.02, y0: 8.7, y1: 8.97 }] }, 81); for (const h of [a, c]) dress(m, w, 0, h, false); for (const h of [b, d]) dress(m, w, 0, h);
  if (fine) { block(m, w, 6.72, 8.02, -0.1, 0.03, 8.7, 8.97, LINTEL, { c: 0.02 }); carriageLamp(m, w, 6.3, 0, 8.62); block(m, w, 7.98, 8.2, 0, 0.012, 8.34, 8.4, of('render', 0xe4e0d4)); }
  // the gable to the lane behind
  const g = sash(-12.58, -11.7, 9.13, 10.57), h = sash(-10.89, -10.27, 7.4, 8.62); stone(m, n, { u0: -U.b, u1: -U.a, o: -O.gn, y0: FOOT, top: [[-U.b, Y.e], [-U.m, Y.t], [-U.a, Y.e]], holes: [g, h] }, { ...HOUSE, look: of('rubble', 0xa39378), stain: { color: lin(0x8f7449), much: 0.35 }, skip: [over(g), over(h)] }, 82); for (const q of [g, h]) dress(m, n, -O.gn, q);
  // the whitened gable to the south, the east side
  const s = sash(10.72, 11.59, 9.42, 10.66), s2 = sash(14.6, 15.4, 9.42, 10.66), s3 = sash(11.2, 12.1, 7.4, 8.7); m.wall(f, { u0: U.a, u1: U.b, o: O.gs, y0: FOOT, top: [[U.a, Y.e], [U.m, Y.t], [U.b, Y.e]], look: of('render', 0xe9e6dc), holes: [s, s2, s3] }); for (const q of [s, s2, s3]) dress(m, f, O.gs, q, false);
  const east = [sash(-10.2, -9.4, 9.2, 10.4), sash(-6.4, -5.6, 9.2, 10.4), sash(-2.8, -2.0, 9.2, 10.4), sash(-9.6, -8.7, 7.4, 8.6), sash(-3.2, -2.3, 7.4, 8.6)]; stone(m, e, { u0: -O.gs, u1: -O.gn, y0: FOOT, top: [[-O.gs, Y.e], [-O.gn, Y.e]], holes: east }, { ...HOUSE, size: [0.6, 0.32], grain: 0.12 }, 83); for (const q of east) dress(m, e, 0, q);
  // old slates, grey with lichen; a white board and black gutter under them; thin red ridge
  const v = U.m - U.a; m.roof(r, { u0: O.gn - 0.035, u1: O.gs + 0.035, ridge: Y.t, front: [v, Y.e], back: [-(U.b - U.m), Y.e], cover: { ...SLATE, stain: (p) => { const t = chance(Math.round(p[0] * 7) * 1.7 + Math.round(p[2] * 7) * 3.1), q = 0.86 + 0.3 * t; return SLATE.color.map((k, i) => Math.min(255, k * q * (i === 2 ? 0.96 : 1))); } }, eaves: 0.18, tiles: of('concrete', 0x99674f), spout: BLACK });
  if (some) for (const [o, way] of [[v, 1], [-(U.b - U.m), -1]]) m.box(r, O.gn, O.gs, Math.min(o, o + way * 0.05), Math.max(o, o + way * 0.05), Y.e - 0.2, Y.e - 0.04, WHITE, { under: true });
  if (fine) for (const [q, o, a0, b0, mid] of [[n, -O.gn, -U.b, -U.a, -U.m], [f, O.gs, U.a, U.b, U.m]]) for (const [x, s0] of [[a0, -1], [b0, 1]]) { const L = Math.abs(x - mid) + 0.18, N = near ? 26 : 1; for (let i = 0; i < N; i++) { const p = (L * i) / N, t = (L * (i + 1)) / N - (near ? 0.006 : 0), y = (z) => Y.t + 0.03 - K * z; m.flat(q, [[mid + s0 * p, o + 0.035, y(p)], [mid + s0 * t, o + 0.035, y(t)], [mid + s0 * t, o + 0.035, y(t) - 0.12], [mid + s0 * p, o + 0.035, y(p) - 0.12]], [0, 1, 0], { layer: LAYER.concrete, color: lin([0x6d7378, 0x5d6368, 0x7a7f82][i % 3]) }); } } // slates on edge under the verge
  pipe(m, n, -U.a - 0.12, -O.gn, 10.1, Y.e - 0.1, { color: lin(0x4a5258) }, -O.gn + 0.12); if (near) pipe(m, f, U.a + 0.1, O.gs, 7, Y.e - 0.1, { color: lin(0x4a5258) });
  // a stack of old brick on each gable
  if (some) for (const o of [0.08, O.gs - 0.32]) brickStack(m, r, { u: o, o: 0, y0: 12.75, y1: 14.32, w: 0.6, l: 0.72, bricks: [0x7a4232, 0x8a4c38, 0x6d3b2f, 0x93573f].map((h) => of('brick', h)), mortar: of('concrete', 0x9d8f80), pots: 1, pot: 'short', foot: 0.42, seed: o });
}

// Before it: the boulder wall from the workshop to the gate, its tall stone, the sign's post, the iron gate, pots by the door, red valerian everywhere.
function garden(m) {
  if (m.level <= 1) return; const f = F, near = m.level > 2, put = (kind, u, o, y, size, t = u * 5 + o) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, ((t % 6.28) + 6.28) % 6.28, 0]; };
  const run = (p, q, base, top, seed) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), A = f.at(p[0], p[1], 0), B = f.at(q[0], q[1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); if (!near) { m.box(g, 0, L, -0.24, 0.24, base - 0.3, top - 0.08, of('dry', 0xa49b8a), { back: true }); return; }
    m.box(g, 0.24, L - 0.24, -0.1, 0.1, base - 0.3, top - 0.24, of('concrete', 0x3f3a31), { back: true }); for (const s of [-1, 1]) for (let y = base - 0.02, j = 0; y < top - 0.14; j++) { const h = 0.24 + 0.1 * chance(j + seed); for (let u = 0.1 * j, i = 0; u < L - 0.1; i++) { const c = (k) => chance(i * 3.1 + j * 11.7 + s * 5 + k + seed), l = 0.28 + 0.26 * c(1); boulder(m, g, Math.min(u + l / 2, L - 0.12), s * 0.13, y + h / 2, [l + 0.01, 0.27, h + 0.01], 0.15 * (c(2) - 0.5), i * 7 + j + seed, ROCK); u += l; } y += h * 0.92; }
    for (let u = 0.2, i = 0; u < L; i++) { const c = (k) => chance(i * 4.3 + k + seed * 2), l = 0.38 + 0.3 * c(1); boulder(m, g, u + l / 2 - 0.1, 0.02, top - 0.09, [l - 0.02, 0.36, 0.22], 0.5 * (c(2) - 0.5), i * 3 + seed, ROCK); u += l; } };
  run([0.35, 4.72], [-1.6, 5.1], 7.0, 7.95, 3); run([-1.6, 5.1], [-5.95, 5.98], 7.2, 8.0, 5); run([-6.1, 7.45], [-5.7, 10.4], 7.2, 7.95, 9);
  boulder(m, f, -6.18, 6.02, 7.5, [0.34, 0.3, 0.72], 0.3, 5, ROCK); boulder(m, f, -6.18, 6.02, 7.87, [0.42, 0.36, 0.27], 0.1, 8, ROCK); boulder(m, f, -6.02, 7.2, 7.6, [0.36, 0.34, 0.78], 0.2, 12, ROCK); // the two stones of the gateway
  const grey = timber(f, 0x857a6d, 'y'); block(m, f, -6.5, -6.41, 6.2, 6.29, 7.1, 7.86, grey, { back: true }); const p = f.across(-6.5, 0, -1); block(m, p, 6.11, 6.35, 0, 0.022, 7.72, 7.87, timber(p, 0x8b7763), { back: true }); block(m, f, -6.24, -6.13, 6.95, 7.06, 7.1, 7.98, grey, { back: true });
  // the gate stands open, back towards the garden: bars with hoops over them
  const A = f.at(-6.12, 6.92, 0), B = f.at(-5.3, 6.84, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), metal = { ...PAINTS.black, color: lin(0x4a4d50) }, bar = (a, b, r = 0.008) => m.mesh.bar(g.at(...a), g.at(...b), r, metal, near ? 6 : 3); for (const y of [7.36, 7.92]) bar([0, 0, y], [0.8, 0, y], 0.013); for (const u of [0, 0.8]) bar([u, 0, 7.29], [u, 0, 8.02], 0.017);
  for (let i = 1; i < 8; i++) bar([i * 0.1, 0, 7.36], [i * 0.1, 0, 7.98]); if (near) for (let i = 1; i < 7; i += 2) for (let k = 0; k < 6; k++) { const t = (q) => [i * 0.1 + 0.05 - 0.05 * Math.cos((q / 6) * Math.PI), 0, 7.98 + 0.05 * Math.sin((q / 6) * Math.PI)]; bar(t(k), t(k + 1)); }
  // by the door: two pots, a long-handled broom against the wall
  tub(m, f, U.a - 0.32, 6.42, 6.68, 0.42, of('concrete', 0x3f3a36)); tub(m, f, U.a - 0.38, 6.86, 6.68, 0.5, of('concrete', 0xa06a48)); m.mesh.bar(f.at(U.a - 0.42, 6.1, 6.75), f.at(U.a - 0.04, 6.27, 8.2), 0.014, timber(f, 0xd8cdb6, 'y'), 6); block(m, f, U.a - 0.48, U.a - 0.36, 5.95, 6.25, 6.68, 6.78, BLACK);
  const rows = [put('tuft', U.a - 0.32, 6.42, 6.98, 0.3), put('leafy', U.a - 0.38, 6.86, 7.0, 0.75), put('geranium', U.a - 0.5, 5.35, 6.72, 0.7), put('geranium', U.a - 0.95, 5.3, 6.75, 0.55)];
  for (const [u, o, y, s] of [[-0.35, 4.35, 7.1, 0.85], [0.15, 4.1, 7.15, 0.75], [-1.3, 5.6, 7.0, 0.9], [-0.2, 5.6, 6.85, 1.0], [0.9, 5.7, 6.65, 1.0], [2.0, 5.65, 6.6, 0.9], [-6.6, 5.75, 7.25, 0.5], [-6.35, 5.55, 7.27, 0.5], [-6.75, 5.98, 7.25, 0.38], [-5.6, 6.35, 7.25, 0.4], [-4.3, 6.95, 7.15, 0.7], [-3.4, 7.05, 7.1, 0.8], [-2.4, 7.15, 6.9, 0.95], [-1.2, 7.2, 6.8, 0.9], [-7.2, 6.98, 7.25, 0.5], [-7.45, 7.15, 7.27, 0.5], [-7.0, 7.4, 7.27, 0.6], [0.2, 0.55, 7.47, 0.3], [0.22, 1.05, 7.47, 0.32]]) rows.push(put('valerian', u, o, y, s));
  if (near) for (let i = 0; i < 12; i++) rows.push(put('tuft', U.w - 0.12, 0.1 + i * 0.42, 7.42, 0.16 + 0.12 * chance(i)));
  for (const [u, o, s] of [[-3.7, 8.45, 2.1], [-2.6, 8.9, 2.5], [-4.8, 8.9, 1.6], [-3.6, 10.2, 2.4]]) rows.push(put('olearia', u, o, 7.1, s)); // the evergreen bush right of the gate
  plant(m.mesh, rows, near ? 3 : 1, true);
}

// The white timber glasshouse in the garden south of the house (P1064): glass down to a low rendered wall, eleven lights in the gable, the door in the middle standing open. The glass itself is not drawn close to,
// being clear: what shows is the bars, as in the photograph. Its width and length are the map's, its height the photograph's by that width. Judged: the far gable, how the long sides end, what grows in it.
function glasshouse(m) {
  const f = F, near = m.level > 2, a = 9.9, b = 15.6, mid = 12.75, s = 32.6, n = 25.5, low = 6.0, high = 8.42, g = 4.7, slope = (high - low) / (b - mid), top = (u) => high - slope * Math.abs(u - mid), wall = of('render', 0xc9c7be), glass = { layer: LAYER.glasshouse, color: lin(0xc9d3d2) }, door = [12.55, 13.5];
  if (m.level < 1.5) { for (const o of [s, n]) { const out = o === s ? 1 : -1; m.flat(f, [[a, o, g], [b, o, g], [b, o, low], [a, o, low]], [0, out, 0], wall); m.flat(f, [[a, o, low], [b, o, low], [mid, o, high]], [0, out, 0], glass); } for (const [u, way] of [[a, -1], [b, 1]]) { m.flat(f, [[u, n, g], [u, s, g], [u, s, low], [u, n, low]], [way, 0, 0], wall); m.flat(f, [[u, n, low], [u, s, low], [mid, s, high], [mid, n, high]], [way, 0, 1], glass); } return; }
  const box = (...q) => (near ? block(m, f, ...q, { c: 0.006, back: true }) : m.box(f, ...q, { under: true, back: true })), bar = (p, q, w, t) => { const [u0, o0, y0] = p, [u1, , y1] = q, L = Math.hypot(u1 - u0, y1 - y0), du = (u1 - u0) / L, dy = (y1 - y0) / L; for (const e of [-w / 2, w / 2]) { const P = ([u, o, y], z) => [u - dy * e, o + z, y + du * e]; m.mesh.blade([P(p, 0), P(q, 0), P(q, t), P(p, t)].map((v) => f.at(...v)), [f.t[0] * -dy * Math.sign(e), du * Math.sign(e), f.t[1] * -dy * Math.sign(e)], WHITE); } for (const z of [0, t]) m.mesh.blade([[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([k, h]) => f.at(u0 + (u1 - u0) * h - dy * k * w / 2, o0 + z, y0 + (y1 - y0) * h + du * k * w / 2)), [f.n[0] * (z ? 1 : -1), 0, f.n[1] * (z ? 1 : -1)], WHITE); };
  // the low walls with their white sill, open at the door
  for (const [u0, u1, o0, o1] of [[a, door[0], s - 0.14, s], [door[1], b, s - 0.14, s], [a, b, n, n + 0.14], [a, a + 0.14, n, s], [b - 0.14, b, n, s]]) { box(u0, u1, o0, o1, g, low - 0.05, wall); box(u0 - 0.02, u1 + 0.02, o0 - 0.02, o1 + 0.03, low - 0.05, low, WHITE); } box(door[0], door[1], s - 0.12, s + 0.02, low - 0.06, low + 0.02, WHITE);
  // gables: posts, the sloping boards over them, the panel under the point
  for (const o of [s - 0.1, n + 0.03]) { for (let k = -5; k <= 4; k++) { const u = mid + (k + 0.5) * 0.52; box(u - 0.028, u + 0.028, o, o + 0.07, low, top(u) - 0.05, WHITE); } for (const u of [a - 0.12, b + 0.12]) bar([u, o - 0.01, top(u)], [mid, o - 0.01, high + 0.03], 0.13, 0.1); const y = high - 0.38; box(mid - 0.3, mid + 0.3, o + 0.01, o + 0.06, y, y + 0.17, WHITE); }
  // the long slopes: a bar to every light, purlins, ties across, the ridge board
  const count = 13; for (let i = 1; i < count; i++) { const o = n + ((s - n) * i) / count; for (const u of [a - 0.1, b + 0.1]) bar([u, o - 0.016, top(u)], [mid, o - 0.016, high], 0.05, 0.032); }
  for (const t of [0.36, 0.7]) for (const w of [-1, 1]) { const u = mid + w * (b - mid) * t; box(u - 0.025, u + 0.025, n, s, top(u) - 0.1, top(u) - 0.03, WHITE); } box(mid - 0.03, mid + 0.03, n, s, high - 0.1, high + 0.06, WHITE); for (const u of [a - 0.05, b]) box(u, u + 0.05, n, s, low, low + 0.07, WHITE); for (const o of [27.3, 29.1, 30.9]) box(mid - 1.9, mid + 1.9, o, o + 0.05, 6.78, 6.87, WHITE);
  // the door's two leaves of boards, folded out
  for (const [u, w] of [[door[0], -1], [door[1], 1]]) box(Math.min(u, u + w * 0.05), Math.max(u, u + w * 0.05) + 0, s + 0.03, s + 0.42, 4.95, low - 0.06, WHITE);
  // staging with pots, tomatoes on canes; outside, beans under two blue hoops
  const floor = 5.05, rows = [], put = (kind, u, o, y, size) => { const [x, , z] = f.at(u, o, 0); rows.push([kind, x, z, y, size, (u * 5 + o) % 6.28, 0]); }; for (const [u0, u1] of [[a + 0.2, a + 0.95], [b - 0.95, b - 0.2]]) box(u0, u1, n + 0.4, s - 1.2, 5.82, 5.87, timber(f, 0xa59c8b));
  for (let i = 0; i < 9; i++) { const o = n + 0.7 + i * 0.6; if (near && i % 2) tub(m, f, a + 0.55, o, 5.87, 0.16, of('concrete', 0xa06a48)); put(i % 3 ? 'leafy' : 'geranium', a + 0.55, o, 6.0, 0.42); put('leafy', b - 0.55, o, 5.88, 0.36 + 0.12 * chance(i)); if (near && i % 2 === 0) { m.mesh.bar(f.at(mid + 0.55, o, floor), f.at(mid + 0.55, o, 6.9), 0.01, timber(f, 0xb9a276, 'y'), 4); put('leafy', mid + 0.55, o, floor, 0.75); put('leafy', mid + 0.55, o, floor + 0.6, 0.6); } }
  const blue = { ...PAINTS.white, color: lin(0x4d8fb8) }; if (near) for (const o of [34.6, 35.6]) { const q = (i) => { const t = (i / 14) * Math.PI; return f.at(11.45 - 0.92 * Math.cos(t), o, 5.75 + 0.92 * Math.sin(t)); }; for (let i = 0; i < 14; i++) m.mesh.bar(q(i), q(i + 1), 0.016, blue, 6); for (const u of [10.53, 12.37]) m.mesh.bar(f.at(u, o, 4.8), f.at(u, o, 5.75), 0.016, blue, 6); }
  for (let i = 0; i < 6; i++) put('potato', 11.05 + (i % 2) * 0.8, 34.6 + i * 0.22, 4.95, 0.62 + 0.2 * chance(i)); plant(m.mesh, rows, near ? 3 : 1, true);
}

const make = (...parts) => (mesh, level) => { const m = new Maker(mesh, level); for (const p of parts) p(m); };
export const ASHVALE = { 233561746: make(farmhouse, workshop, garden), 233561995: make(glasshouse),
  1337986734: { edit: (b) => ({ ...b, blocks: b.blocks.map((k) => ({ ...k, eave: 1.45, ridge: 1.95 })) }) }, // the shed in the garden: neither the laser survey nor P980 shows it standing higher than a man's chest above the path, so it is kept low (judged)
};
