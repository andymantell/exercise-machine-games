// The boat shed above Porth Loo, St Mary's, and the stores round it, as P133 has them from far across the water and P700 from the slip: the slated shed with its boarded upper half (OpenStreetMap 233102197), the long store below it, half rubble and half concrete (233113645), the open range behind that (233417494), the low
// hut beside them (233102198) and, on its own to the south, the small hut with an orange door (880593805). Roofs from the laser survey within about 10 cm; the photos solved on them.
// Seen: everything that looks to the sea. Judged: every back, the shed's two far ends, and which sheets are on the roofs. The open range was gone when the survey was flown in 2023; it is built as P700 and P133 show it.
// u runs along each front from its left end as seen from the sea, o out towards it; heights are above mean sea level.
import { Frame } from '../parts.js';
import { timber } from '../kit.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { grow } from '../kit/planting.js';
import { bareMast, trailerBoat } from '../kit/quayside.js';
import { clearSheets, oldSheets } from '../kit/roofs.js';
import { boardedBarn, gabledBlock, laidWall, pentBlock, uprightBoards } from '../kit/walls.js';
import { frenchDoors } from '../kit/windows.js';
import { beddedWall, heapedWall, postAndRail } from '../kit/yardwalls.js';

const G = new Frame(924.5, -1391.6, 0.6397, 0.7686), S = new Frame(898.994, -1404.492, 0.8078, 0.5895), H = new Frame(937.956, -1329.272, 0.9145, -0.4045), Q = new Frame(902.8, -1415.4, 0.7924, 0.61), R = new Frame(939.616, -1406.995, -0.7197, 0.6943), LAND = new Frame(0, 0, 1, 0);
const stone = (tones, mortar, far, more) => ({ worn: { tones: hexes(tones), mortar: of('concrete', mortar), far: of('rubble', far), fit: true, high: [0.18, 0.36], long: [0.3, 0.95], slips: 0.5, joint: 0.022, out: 0.014, cell: 0.1, pale: 0.25, ...more } });
const GOLDEN = stone([0xbfa27c, 0xb09370, 0xcbb08a, 0xa78a68, 0xb99d7c, 0xc4a784], 0xb9a07c, 0xbda07b), RUBBLE = stone([0x95887a, 0x857a6d, 0xa39688, 0x786d61, 0x8f8071, 0x9b9084], 0x8a7f72, 0x918577);
const SILVERED = [0xb4b6b8, 0xa8abae, 0xbec0c1, 0xa0a4a7, 0xb0b2b3], BLUEBLACK = { slate: [0x293040, 0x303747, 0x242b3a, 0x363d4d], growth: [0x3d4350, 0x434955], grown: () => 0.01, wide: 0.26, gauge: 0.19, vary: 0.16 }, SLATES = of('slate', 0x262d3d), DARK = of('render', 0x17181a), PALE = of('boards', 0xd2d3d0), EDGE = of('boards', 0x3b3d42), GLASS = gloss(0x262c33, 'black', 60);

// ---- the slated shed: a tall part, stone with pale boards over it, and a lower one of golden stone
function boatShed(m) {
  const fine = m.level > 1, O = -3.45, T = 13.9, k = 0.556, L = 12.2, q = 0.578, e = 0.14, B = -6.9, bd = { boards: { tones: SILVERED, look: timber(G, 0xaeb1b3, 'y'), wide: 0.2, from: 2, joint: of('boards', 0x8d9093) }, look: of('boards', 0xaeb1b3) }, roof = (top, fall) => ({ ridge: [O, top], front: { o: 0, eave: [e, top - fall * (e - O)] }, back: { o: B, eave: [B - e, top - fall * (O - B + e)] }, cover: SLATES, slates: BLUEBLACK, crest: of('slate', 0x232937), spout: of('sheet', 0x2f3236), barge: { look: EDGE, high: 0.12 } });
  gabledBlock(m, G, { ...roof(T, k), u0: 0, u1: 10, foot: 7.5, over: [0.1, 0.1], seed: 5, walls: { front: bd, back: bd, left: GOLDEN, right: bd } });
  gabledBlock(m, G, { ...roof(L, q), u0: 10, u1: 25.6, foot: 7.5, over: [0, 0.1], seed: 9, walls: { front: { ...GOLDEN, holes: [{ u0: 13.7, u1: 15.5, y0: 8.55, y1: 10.05, style: null, sill: false, deep: 0.12 }] }, back: GOLDEN, right: GOLDEN } });
  // the near gable: boards over the stone down to a dark line, and a small square opening in a pale surround under it
  const { g, s } = outward(G, 0, -1), y = (o) => T - 0.06 - k * Math.abs(o - O), pts = [[s * B, y(B)], [s * O, y(O)], [0, y(0)]].sort((a, b) => a[0] - b[0]), [a, b] = [pts[0][0], pts[2][0]], low = 10.95; uprightBoards(m, g, { u0: a, u1: b, o: 0.05, y0: low, top: pts, tones: [0xbabab9, 0xadaeae, 0xc5c5c3, 0xa4a6a7], look: timber(g, 0xa9aaaa, 'y'), wide: 0.2, from: 2, joint: of('boards', 0x868787), seed: 4 }); if (m.level > 0.5) m.box(g, a, b, 0, 0.09, low - 0.1, low, EDGE, { under: true });
  if (m.level > 0.5) { const c = s * -3.45; m.box(g, c - 0.5, c + 0.5, 0, 0.03, 10.1, 10.84, of('concrete', 0xc9bda7), { under: true }); m.box(g, c - 0.33, c + 0.33, 0.03, 0.04, 10.2, 10.78, DARK, { under: true }); if (fine) m.box(g, c - 0.56, c + 0.56, 0.03, 0.08, 10.08, 10.16, of('concrete', 0xbfb39d), { under: true }); }
  // two narrow lights beside a white post
  if (m.level > 0.5) for (const [p, r] of [[3.99, 4.34], [4.49, 4.84]]) { m.box(G, p - 0.06, r + 0.06, 0.02, 0.05, 9.9, 10.81, PALE, { under: true }); m.box(G, p, r, 0.05, 0.056, 9.96, 10.75, GLASS, { under: true }); }
  // the glazed doors of the low part, up to its eave, with a light beside them
  if (m.level > 0.5) { frenchDoors(m, G, [13.72, 15.48, 8.57, 10.03], { o: -0.08, leaves: 3, rows: 2, sill: 0.12, brass: false }); if (fine) m.box(G, 13.5, 15.7, -0.1, 0.05, 10.05, 10.2, PALE, { under: true }); }
  // the garden wall that runs on beyond it, lower as it goes
  const W = [[25.6, -0.05, 9.95], [27.5, 0, 9.7], [29.5, 0.1, 9.4], [31.5, 0.3, 9.2]]; if (m.level > 0.5) beddedWall(m, G, W, { foot: 8.2, wide: 0.45, face: GOLDEN, caps: [0xb39a78, 0xa68c6b, 0xbfa684], bed: of('concrete', 0xb9a382), seed: 5 }); else m.box(G, 25.6, 31.5, -0.3, 0.1, 8.2, 9.6, of('rubble', 0xb9a07c), { back: true });
  // the boat under a blue cover before it, her mast up
  const P = (u, o, y) => { const p = G.at(u, o, y); return [p[0], p[2], y]; }; trailerBoat(m, P(9.1, 2.5, 8.36), P(4.6, 2.7, 8.36), { beam: 1.8, high: 0.75, keel: 0.4, hull: [0xd9dcdc, 0xd9dcdc, 0xe3e5e5, 0xe3e5e5], cover: { look: of('render', 0x3f6cb4), drop: 0.4 }, seed: 4 }); bareMast(m, G.at(6.0, 2.64, 9.0), 7.8, { r: 0.05, look: gloss(0xe8e9e6), stays: [G.at(4.7, 2.7, 9.4), G.at(7.6, 1.8, 9.3), G.at(7.6, 3.4, 9.3)] });
  grow(m, 'porthlooboatshed');
}

// ---- the long store: rubble under dark sheets with three clear ones, then concrete in bays under pale cement ones
function store(m) {
  const fine = m.level > 1, WAVES = { pitch: 0.146, deep: 0.05 }, top = [-5, 10.95], low = [0, 9.97], CAST = of('concrete', 0x9f9488), cast = (hex) => ({ look: of('concrete', hex), stain: { marks: [0x7a7065, 0x867b6f, 0x6e655b], much: 0.35 } }), lay = (tones, seed) => (M, f, { u0, u1, rows: [A, B] }) => oldSheets(M, f, { u0, u1, rows: [A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], B], tones, seed }, WAVES), J = 8.96, E = 18.9;
  pentBlock(m, S, { u0: 0, u1: J, high: top, low, foot: 6.3, over: [0.12, 0, 0.1, 0.16], lay: lay([0x41454e, 0x3a3e47, 0x494d55, 0x363a42], 3), cover: of('sheet', 0x40444d), verge: of('boards', 0x34363b), seed: 3, walls: { front: { ...RUBBLE, holes: [{ u0: 2.55, u1: 3.15, y0: 8.35, y1: 9.3, style: null, sill: false, deep: 0.3 }] }, back: RUBBLE, left: RUBBLE } }); if (m.level > 0.5) m.box(S, 2.5, 3.2, -0.34, -0.3, 8.3, 9.35, DARK);
  const on = (o) => [o, top[1] + ((low[1] - top[1]) * (o - top[0])) / 5]; clearSheets(m, S, { at: [[1.15, 2.15], [3.4, 4.4], [6.3, 7.3]], top: on(-3.9), foot: on(-1.1), look: of('render', 0xe3e8ea), waves: WAVES, seed: 2 });
  pentBlock(m, S, { u0: J, u1: E, high: top, low, foot: 6.3, over: [0, 0.12, 0.1, 0.16], lay: lay([0xa39a90, 0x9b9188, 0xaba298, 0x948b82], 8), cover: of('concrete', 0xa0978d), verge: CAST, deep: 0.13, seed: 8, walls: { front: cast(0x9c9084), back: cast(0x948a80), right: cast(0x8f8d8a) } });
  // the old wall that goes on from its corner along the bank
  if (fine) for (const side of [1, -1]) heapedWall(m, LAND, [[899.1, -1404.4, 7.3, 9.25], [897.5, -1408, 7.5, 9.3], [896.8, -1413, 7.9, 9.4], [896.5, -1418, 8.1, 9.5]], { side, wide: 0.6, size: 0.42, tones: hexes([0x9a8d7e, 0x877b6d, 0xa99c8d, 0x796e62]), shape: { square: 0.6, rough: 0.12, cut: 0.4, sides: [9, 6] }, seed: 4 + side });
  for (const [a, b] of [[[899.1, -1404.4], [897.5, -1408]], [[897.5, -1408], [896.8, -1413]], [[896.8, -1413], [896.5, -1418]]]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = new Frame(a[0], a[1], (b[0] - a[0]) / l, (b[1] - a[1]) / l); m.box(w, 0, l + 0.1, -0.22, 0.22, 7.0, fine ? 9.1 : 9.35, { ...of('rubble', 0x8f8375), whole: true }, { back: true }); }
  if (!(m.level > 0.5)) return; m.box(S, J, 9.35, 0, 0.012, 7.4, 9.75, DARK, { under: true }); // the dark slit where the two meet
  for (const u of [11.9, 15.35, 18.6]) m.box(S, u - 0.17, u + 0.17, 0, 0.24, 6.3, 9.82, of('concrete', 0x8b8076), { under: true }); if (fine) for (const [a, b] of [[9.35, 11.73], [12.07, 15.18], [15.52, 18.43]]) { m.box(S, a + 0.03, b - 0.03, 0, 0.05, 9.55, 9.78, of('concrete', 0x8a7f74), { under: true }); m.box(S, a, b, 0, 0.03, 7.0, 7.9, of('concrete', 0x8c8378), { under: true }); }
  const { g, s } = outward(S, E, 1), [p, q] = [s * -0.24, s * -1.44].sort((a, b) => a - b); uprightBoards(m, g, { u0: p, u1: q, o: 0.03, y0: 7.6, top: [[p, 9.65], [q, 9.65]], tones: [0x6f7174, 0x67696c, 0x76787a], look: of('boards', 0x6e7073), wide: 0.15, seed: 5 }); if (fine) m.box(g, p - 0.07, q + 0.07, 0, 0.05, 9.65, 9.74, of('boards', 0x5b5d60), { under: true });
}

// ---- the range behind it, open to the sea: one slope of ragged cement sheets on posts
function openRange(m) {
  const L = 15.9, D = -4.2, top = [D, 12.14], low = [0, 11.25], OLD = [0x5f5c57, 0x6b6862, 0x54514d, 0x77736a, 0x625f58, 0x827d70], POST = of('boards', 0x3d3a36), slips = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`1,${(i * 5 + 1) % 17}`, [0.05 + 0.03 * (i % 4), 0.02 * ((i % 3) - 1)]]));
  pentBlock(m, Q, { u0: 0, u1: L, high: top, low, foot: 7.6, over: [0.3, 0.6, 0.15, 0.3], lay: (M, f, { u0, u1, rows: [A, B] }) => oldSheets(M, f, { u0, u1, rows: [A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], B], tones: OLD, slips, seed: 6 }, { pitch: 0.146, deep: 0.05 }), cover: of('concrete', 0x66635c), verge: POST, deep: 0.12, under: of('concrete', 0x2b2926), seed: 2, walls: { back: { look: of('boards', 0x4a4640) }, left: { look: of('boards', 0x4a4640) } } });
  m.wall(Q, { u0: 0, u1: L, o: D + 0.06, y0: 7.6, top: [[0, 11.95], [L, 11.95]], look: of('boards', 0x35322e) }); for (let i = 0; i < 6; i++) m.box(Q, (L * i) / 5 - 0.09 + (i ? 0 : 0.09), (L * i) / 5 + 0.09, -0.2, -0.02, 7.4, 11.15, POST, { back: true }); if (m.level > 1) m.box(Q, 0, L, -0.16, -0.06, 10.98, 11.14, POST, { under: true, back: true });
}

// ---- the low hut beside the shed: a shallow felted gable roof, white windows and a red-brown wall under it
function lowHut(m) {
  const fine = m.level > 1, O = -4.685, T = 12.2, k = 0.189, L = 6.8, B = -8.1, felt = of('concrete', 0x7f8a86), red = { boards: { level: true, look: of('boards', 0x7a3a30), high: 0.16, vary: 0.16 }, look: of('boards', 0x7a3a30) };
  gabledBlock(m, R, { u0: 0, u1: L, ridge: [O, T], front: { o: 0, eave: [0.25, T - k * 4.935] }, back: { o: B, eave: [B - 0.25, T - k * 3.665] }, foot: 8.7, over: [0.2, 0.45], cover: felt, spout: null, barge: { look: of('boards', 0x3a3c3f), high: 0.3 }, fascia: of('boards', 0x3a3c3f), seed: 4, walls: { front: red, back: red, left: red, right: red } });
  if (!(m.level > 0.5)) return; const { g, s } = outward(R, L, 1), W = gloss(0xe7e8e4), y = (v) => T - 0.34 - k * Math.abs(v * s - O), [a, b] = [s * -1.0, s * -4.05].sort((p, q) => p - q), w = (b - a - 0.1) / 3;
  m.wall(g, { u0: a, u1: b, o: 0.05, y0: 9.4, top: [[a, y(a)], [b, y(b)]], look: W }); for (let i = 0; i < 3; i++) { const p = a + 0.1 + w * i, q = p + w - 0.1, f = i === 1 ? 9.55 : 10.15; m.flat(g, [[p, 0.06, f], [q, 0.06, f], [q, 0.06, y(q) - 0.1], [p, 0.06, y(p) - 0.1]], [0, 1, 0], GLASS); if (fine && i !== 1) m.box(g, p, q, 0.05, 0.075, 10.75, 10.81, W, { under: true }); } // white lights up to the slope of the roof, a door between them
}

// ---- the small hut by the shore, its orange door to the sea, and the fence that climbs the slope behind it
function orangeHut(m) {
  const fine = m.level > 1, O = -1.5, T = 8.8, k = 0.63, L = 5.8, W = -3.1, at = (o) => [o, T - k * Math.abs(o - O)], WHITED = [0xd3d2cb, 0xc9c8c0, 0xdbdad4, 0xc0beb5], ROOF = of('sheet', 0x6b7783), rim = of('boards', 0x585c61);
  boardedBarn(m, H, { u0: 0, u1: L, ridge: [O, T], front: { o: 0, eave: at(0.16) }, back: { o: W, eave: at(W - 0.16) }, foot: 5.1, cover: { sheet: ROOF }, tones: WHITED, look: of('boards', 0xcbcac2), wide: 0.15, verge: of('boards', 0xc8c7c0), cap: ROOF, fascia: rim, over: 0.12, seed: 5 });
  const { g, s } = outward(H, 0, -1), [a, b] = [s * -0.56, s * -2.53].sort((p, q) => p - q), c = (a + b) / 2; uprightBoards(m, g, { u0: a, u1: b, o: 0.04, y0: 5.95, top: [[a, 7.47], [b, 7.47]], tones: [0xd8623c, 0xcd5a36, 0xe06b44], look: of('boards', 0xd6603b), wide: 0.16, seed: 2 });
  if (fine) { for (const [p, q, y, z] of [[a - 0.08, a, 5.9, 7.55], [b, b + 0.08, 5.9, 7.55], [a - 0.08, b + 0.08, 7.47, 7.55]]) m.box(g, p, q, 0, 0.07, y, z, PALE, { under: true }); m.box(g, c - 0.012, c + 0.012, 0.045, 0.052, 5.97, 7.45, DARK, { under: true }); m.box(g, c + 0.06, c + 0.1, 0.05, 0.1, 6.6, 6.8, EDGE, { under: true }); }
  if (m.level > 0.5) { m.box(H, 2.1, 2.8, W - 0.03, W, 6.9, 7.4, PALE, { under: true, back: true }); const K = H.back(0, W); m.box(K, -2.7, -2.2, 0, 0.05, 6.95, 7.4, PALE, { under: true }); m.box(H, -1.5, -0.3, W - 0.9, W - 0.2, 5.3, 6.1, of('render', 0x2b3d55), { back: true }); } // something low and blue at its foot
  if (fine) postAndRail(m, LAND, [[937.4, -1341.6, 6.83], [941.5, -1340.2, 7.2], [945.2, -1339, 7.26], [946.8, -1338, 7.29], [946.2, -1335.7, 6.99]], { high: 1.1, rails: 2, gap: 1.9, tones: [0x5e554a, 0x544c42, 0x6a6054], seed: 3 });
}

export const PORTHLOO_BOAT_SHED = { 233102197: built(boatShed), 233113645: built(store), 233417494: built(openRange), 233102198: built(lowHut), 880593805: built(orangeHut) };
