// Maiden Bower, Mincarlo and Merrick, New Grimsby, Tresco: three houses of one design in a row behind the beach, of granite in front, under orange pantiles gold with lichen, each with a low link at its west end.
// Read from P1260 (all three fronts), P1338 and P1216 (their east gables and the backs of the roofs), P1337. Solved together, photos and laser survey, with the shared tools (photo-tools/house).
// Each stands in its own frame: u along the front from its west corner, o out from the front wall. The table H has what differs. Heights are metres over mean sea.
// Judged: the backs' windows and doors but Merrick's east one, Mincarlo's and Merrick's west gables but for what P1260 shows, all rooms, what the plants hide of the fronts' feet.
import { PAINTS, ashlar, chance, gutter, pipe, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import own from './own.gen.js';
import { lichen, pantiles } from '../recipes.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const WHITE = gloss(0xf2f3f1), BLACK = gloss(0x24221f, 'black'), LEAD = of('render', 0x9a9c98), GOLD = of('concrete', 0xaf752a), CAST = of('concrete', 0x9c9179), SILL = of('concrete', 0x77706a);
const RUBBLE = of('coursed', 0x93816a), POINTING = of('concrete', 0x8f806a), STONES = [0x91806c, 0x86765f, 0xa08f79, 0x796a59, 0x957d63, 0x8b8174, 0xa99b87, 0x80746a, 0x6f6356].map(lin), CAST_ON = of('render', 0xa5937b), PALE = of('render', 0xe7e4dc), BEIGE = of('render', 0xb9a78e);
const L = 9.57, EAVE = 0.24, TOP = -2.79, REAR = -5.41, LOW = -7.93, SIDE = 6.65, LINK = -3.7, FRONT = -3.0, CREST = -5.52, FOOT = 5.5, F1 = 0.766, F2 = 0.848, F3 = 0.79; // where walls and ridges stand; the falls of the front, the back and the link's front slope
const H = {
  maiden: { at: [-1099.09, -4870.98, 0.8409, 0.5411], R: 13.24, floor: 6.72, up: [[2.09, 2.95], [4, 4.73], [7.48, 8.2]], low: [[2.09, 2.95, 7.5, 8.83], [7.46, 8.2, 7.5, 8.83]], door: [4.03, 4.73, 6.8, 8.83], slide: [-2.62, -1.0, 6.98, 8.78], pipe: 9.38, stony: true, flue: [-0.12, 14.2, 0x8f8a80] },
  mincarlo: { at: [-1093.13, -4855.58, 0.843, 0.5379], R: 13.24, floor: 6.62, up: [[2.16, 3.02], [4.05, 4.77], [7.54, 8.27]], low: [[2.13, 3.01, 7.33, 8.78], [7.51, 8.25, 7.33, 8.78]], door: [4.05, 4.81, 6.68, 8.78], lamp: [4.42, 8.95], slide: [-2.55, -0.95, 6.83, 8.75], pipe: 9.48, flue: [-0.2, 14.55, 0x4a4744] },
  merrick: { at: [-1083.07, -4846.82, 0.8432, 0.5376], R: 13.02, floor: 6.42, up: [[1.8, 2.67], [3.88, 4.62], [7.41, 8.13]], low: [[1.8, 2.67, 7.08, 8.52], [7.41, 8.15, 7.08, 8.52]], door: [3.9, 4.62, 6.5, 8.52], lamp: [4.27, 8.72], slide: [-2.8, -1.13, 6.75, 8.5], pipe: 0.2 },
};
const BLOCKS = { tones: STONES, look: RUBBLE, mortar: POINTING, high: [0.14, 0.3], long: [0.16, 0.55], rag: 0.075, joint: 0.009, vary: 0.24, swell: 0.02, split: 0.45 };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.075, deep: 0.1, sill: false, ajar: false, ...more });

function house(m, h, n) {
  const [x, z, a, b] = h.at, f = new Frame(x, z, a, b), R = h.R, fine = m.level > 1, near = m.level > 2, front = (o) => R - F1 * (o - TOP), back = (o) => R - F2 * (TOP - o), link = (o) => back(CREST) - F3 * (o - CREST), W = f.back(0, 0), E = f.across(L, 0, 1), G = f.across(0, 0, -1);
  const ups = h.up.map(([p, q]) => sash(p, q, R - 3.54, R - 2.48)), lows = h.low.map((w) => sash(...w)), [d0, d1, d2, d3] = h.door, T = front(0) - 0.03;
  ashlar(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, T], [L, T]], holes: [...ups, ...lows, { u0: d0, u1: d1, y0: d2, y1: d3, style: 'door', leaf: 'glazed', paint: WHITE, frame: WHITE, deep: 0.1, sill: false, lock: 'right' }] }, { ...BLOCKS, seed: 3 + n * 10 });
  // the gables: rough grey-brown render at the east, with two small windows; at the west stone or render
  const east = (g, s, look, holes, laid) => { const line = [[0, T], [TOP, R - 0.03], [REAR, back(REAR) - 0.03]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), w = { u0: line[0][0], u1: line[2][0], y0: FOOT, top: line, look, holes }; if (laid) ashlar(m, g, w, { ...BLOCKS, seed: 7 + n }); else m.wall(g, w); };
  const s = Math.sign((E.at(1, 0, 0)[0] - E.at(0, 0, 0)[0]) * f.n[0] + (E.at(1, 0, 0)[2] - E.at(0, 0, 0)[2]) * f.n[1]), hole = (o0, o1, y0, y1, k) => sash(Math.min(k * o0, k * o1), Math.max(k * o0, k * o1), y0, y1);
  east(E, s, CAST_ON, [hole(-1.66, -1.14, R - 3.57, R - 2.48, s), hole(-1.66, -1.14, R - 5.85, R - 4.6, s)]); east(G, -s, h.stony ? RUBBLE : BEIGE, h.stony ? [hole(-1.6, -0.75, 7.4, 8.95, -s)] : [], h.stony);
  // behind: the wall under the eave at the east, and the low white part under the long slope
  m.wall(W, { u0: -L, u1: -SIDE, o: -REAR, y0: FOOT, top: [[-L, back(REAR) - 0.03], [-SIDE, back(REAR) - 0.03]], look: PALE }); m.wall(W, { u0: -SIDE, u1: -LINK, o: -LOW, y0: FOOT, top: [[-SIDE, back(LOW) - 0.03], [-LINK, back(LOW) - 0.03]], look: PALE, holes: [sash(-5.4, -4.6, h.floor + 1.0, back(LOW) - 0.22), sash(-2.6, -1.8, h.floor + 1.0, back(LOW) - 0.22), sash(1.4, 2.4, h.floor + 1.0, back(LOW) - 0.22)] });
  { const Q = f.across(SIDE, 0, 1), ln = [[REAR, back(REAR) - 0.03], [LOW, back(LOW) - 0.03]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), o0 = Math.min(s * -7.5, s * -6.72), o1 = Math.max(s * -7.5, s * -6.72); m.wall(Q, { u0: ln[0][0], u1: ln[1][0], y0: FOOT, top: ln, look: PALE, holes: [{ u0: o0, u1: o1, y0: h.floor + 0.12, y1: R - 4.64, style: 'door', leaf: 'boards', straps: false, paint: gloss(0x2a2623, 'black'), deep: 0.09, sill: false }] }); if (fine) { m.box(Q, s * -7.78 - 0.09, s * -7.78 + 0.09, 0, 0.02, R - 5.3, R - 5.16, BLACK, { under: true }); m.pipe(Q, s * -5.62, 0, h.floor, back(-5.62) - 0.1, BLACK); } }
  // the link: a room under a ridge of its own whose back slope runs on with the house's
  m.wall(f, { u0: LINK, u1: 0, o: FRONT, y0: FOOT, top: [[LINK, link(FRONT) - 0.03], [0, link(FRONT) - 0.03]], look: BEIGE, holes: [{ u0: h.slide[0], u1: h.slide[1], y0: h.slide[2], y1: h.slide[3], style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.1, deep: 0.08, sill: false, ajar: false }] });
  { const g = f.across(LINK, 0, -1), ln = [[FRONT, link(FRONT) - 0.03], [CREST, back(CREST) - 0.03], [LOW, back(LOW) - 0.03]].map(([o, y]) => [-s * o, y]).sort((p, q) => p[0] - q[0]), w = { u0: ln[0][0], u1: ln[2][0], y0: FOOT, top: ln, look: h.stony ? RUBBLE : BEIGE, holes: h.stony ? [hole(-4.6, -3.76, 7.35, 8.75, -s)] : [] }; if (h.stony) ashlar(m, g, w, { ...BLOCKS, seed: 17 }); else m.wall(g, w); }
  // the roofs
  const A = -0.06, B = L + 0.06, old = lichen({ ridge: 0.95, all: 0.17 - 0.03 * n, left: 0.75, right: 0.15, long: L, seed: n * 2.3 + 1 }), thin = lichen({ ridge: 0.8, all: 0.12, seed: n + 5 }), y = (o, g) => g(o);
  pantiles(m, f, { u0: A, u1: B, top: [TOP, R], foot: [EAVE, front(EAVE)], grown: old, seed: 11 + n });
  pantiles(m, f, { u0: A, u1: B, top: [TOP, R], foot: [REAR - 0.14, back(REAR - 0.14)], grown: thin, seed: 21 + n }); pantiles(m, f, { u0: A, u1: SIDE + 0.06, top: [REAR - 0.14, back(REAR - 0.14)], foot: [LOW - 0.16, back(LOW - 0.16)], grown: (u, v) => thin(u, v + 2.6), seed: 31 + n });
  pantiles(m, f, { u0: LINK - 0.06, u1: 0, top: [CREST, back(CREST)], foot: [FRONT + 0.2, link(FRONT + 0.2)], grown: lichen({ ridge: 0.95, all: n ? 0.22 : 0.15, seed: n + 8 }), seed: 41 + n }); pantiles(m, f, { u0: LINK - 0.06, u1: A, top: [CREST, back(CREST)], foot: [LOW - 0.16, back(LOW - 0.16)], grown: thin, seed: 51 + n });
  if (!near && fine) m.box(f, A, B, TOP - 0.12, TOP + 0.12, R + 0.02, R + 0.12, GOLD); if (near) { ridge(m, f, A, B, TOP, R + 0.13, F1, GOLD, { r: 0.12, long: 0.42 }); ridge(m, f, LINK - 0.06, -0.02, CREST, back(CREST) + 0.13, F3, GOLD, { r: 0.12, long: 0.42 }); }
  // the stack on the west gable: rendered, a broad slab on it, lead at its foot; two of them with a flue beside
  const S = [0.02, 0.66, -3.12, -2.44]; m.box(f, ...S, R - 0.5, R + 0.56, h.stony ? of('concrete', 0xa08a52) : CAST, { back: true }); if (m.level > 0) m.box(f, S[0] - 0.08, S[1] + 0.08, S[2] - 0.08, S[3] + 0.08, R + 0.56, R + 0.68, h.stony ? GOLD : CAST, { back: true, under: true });
  if (fine) { m.box(f, S[0] - 0.02, S[1] + 0.12, S[2] - 0.12, S[3] + 0.12, R - 0.34, R + 0.02, LEAD, { back: true }); if (h.flue) { const [u, t, hex] = h.flue; m.mesh.bar(f.at(u, TOP + 0.05, h.stony ? R - 1 : 7.6), f.at(u, TOP + 0.05, t), 0.075, gloss(hex, 'black'), near ? 12 : 6); m.mesh.bar(f.at(u, TOP + 0.05, t - 0.06), f.at(u, TOP + 0.05, t + 0.1), 0.1, gloss(hex, 'black'), near ? 12 : 6); } }
  if (!fine) return;
  // a roof light in the back slope and a white vent
  m.skylight(f, { u0: 5.0, u1: 6.05, mid: TOP, ridge: R + 0.03, o: LOW, y: back(LOW) + 0.03, from: 0.42, to: 0.6 }); m.mesh.bar(f.at(2.1, -3.3, back(-3.3)), f.at(2.1, -3.3, back(-3.3) + 0.6), 0.055, WHITE, near ? 10 : 5);
  // stone sills, the round lamp, gutters, pipes, corner stones, the meter's box
  for (const [p, q, t] of [...h.up.map(([p, q]) => [p, q, R - 3.54]), ...h.low.map(([p, q, t]) => [p, q, t])]) { m.box(f, p - 0.09, q + 0.12, -0.08, 0.06, t - 0.085, t, SILL, { under: true }); m.box(f, p - 0.02, q + 0.02, -0.09, 0.035, t, t + 0.07, WHITE); }
  m.box(f, h.slide[0] - 0.05, h.slide[1] + 0.05, FRONT - 0.05, FRONT + 0.06, h.slide[2] - 0.09, h.slide[2], WHITE, { under: true }); m.box(f, d0 - 0.1, d1 + 0.1, -0.05, 0.3, d2 - 0.16, d2 - 0.02, SILL);
  if (h.lamp) { const [x1, , z1] = f.at(h.lamp[0], 0.07, 0); m.mesh.lathe({ x: x1, z: z1, sides: near ? 12 : 6, rings: [[0.02, h.lamp[1] - 0.11], [0.08, h.lamp[1] - 0.07], [0.11, h.lamp[1]], [0.08, h.lamp[1] + 0.07], [0.01, h.lamp[1] + 0.11]], ...WHITE }); }
  const gut = (u0, u1, o, t, way = 1) => (near ? gutter(m, f, u0, u1, o, t, BLACK, way) : m.box(f, u0, u1, Math.min(o, o + way * 0.11), Math.max(o, o + way * 0.11), t - 0.07, t + 0.03, BLACK, { under: true, back: true })); gut(A, B, EAVE - 0.03, front(EAVE) - 0.03); gut(LINK, -0.02, FRONT + 0.17, link(FRONT + 0.2) - 0.03); gut(SIDE + 0.1, B, REAR - 0.11, back(REAR - 0.14) - 0.03, -1); gut(LINK, SIDE, LOW - 0.13, back(LOW - 0.16) - 0.03, -1);
  if (near) pipe(m, f, h.pipe, 0, h.floor - 0.05, front(EAVE) - 0.08, BLACK, EAVE + 0.03); else m.pipe(f, h.pipe, 0, h.floor, front(EAVE), BLACK);
  m.quoins(E, { u: 0, o: 0, y0: h.floor, y1: T - 0.1, way: -s, look: of('concrete', 0xa08e78), high: 0.32 }); if (n === 2) m.box(E, Math.min(s * -4.86, s * -5.26), Math.max(s * -4.86, s * -5.26), 0, 0.2, 7.0, 7.5, gloss(0xe9e7df), { under: true });
}

// What stands round them (P1260, P1337): terraces of flags, low walls, gate, hedges and fence. The plants are in tools/scenery/own/redroofs.json, places in these same frames.
const FLAGS = [0x8d8172, 0x978b7a, 0x82776a, 0x9f9382].map((h) => of('concrete', h)), BED = of('concrete', 0x6d6356), SILVER = [0xa9a192, 0x9b9384, 0xb4ac9c].map((h) => of('boards', h)), WALLSTONE = [0x8a7c69, 0x7b6e5c, 0x988a75, 0x6d6151, 0x85796c].map((h) => of('concrete', h)), WIRE = of('render', 0x8d8f8c), REDDISH = of('boards', 0x5d3323), CANVAS = of('render', 0xe2d3b4);
const inside = (ring, u, o) => { let odd = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o && u < a + ((b - a) * (o - p)) / (q - p)) odd = !odd; } return odd; };
// Paving inside a ring of [u, o] that turns no corner inwards along o: one bed, and close to a flag to each 0.6 by 0.45 m on it.
function flags(m, f, ring, y, seed) {
  const us = ring.map((p) => p[0]), os = ring.map((p) => p[1]), O0 = Math.min(...os), O1 = Math.max(...os), near = m.level > 2, step = near ? 0.45 : 0.9, span = (o) => { const x = []; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o) x.push(a + ((b - a) * (o - p)) / (q - p)); } return x.sort((a, b) => a - b); };
  for (let o = O0, j = 0; o < O1 - 0.02; o += step, j++) { const e = Math.min(O1, o + step), x = span((o + e) / 2); for (let k = 1; k < x.length; k += 2) { m.flat(f, [[x[k - 1], o, y], [x[k], o, y], [x[k], e, y], [x[k - 1], e, y]], [0, 0, 1], near ? BED : FLAGS[1]); if (near) for (let u = x[k - 1] - 0.3 * (j % 2), i = 0; u < x[k]; i++) { const w = 0.45 + 0.3 * chance(seed + i * 3.1 + j * 7.7), a = Math.max(u, x[k - 1]) + 0.008, b = Math.min(u + w, x[k]) - 0.008; if (b - a > 0.05) m.flat(f, [[a, o + 0.008, y + 0.012], [b, o + 0.008, y + 0.012], [b, e - 0.008, y + 0.012 + 0.004 * chance(i + j)], [a, e - 0.008, y + 0.012]], [0, 0, 1], FLAGS[Math.floor(chance(seed + i * 5.3 + j * 2.9) * 4)]); u += w; } } }
  for (let i = 0; i < ring.length; i++) { const [a, p] = ring[i], [b, q] = ring[(i + 1) % ring.length]; m.flat(f, [[a, p, y - 0.45], [b, q, y - 0.45], [b, q, y], [a, p, y]], [q - p, a - b, 0], BED); m.flat(f, [[a, p, y - 0.45], [b, q, y - 0.45], [b, q, y], [a, p, y]], [p - q, b - a, 0], BED); }
}
// A low wall of field stones along a line of [u, o], both faces.
function low(m, f, line, foot, top, seed, wide = 0.34) {
  for (let i = 1; i < line.length; i++) { const [a, p] = line[i - 1], [b, q] = line[i], A = f.at(a, p, 0), B = f.at(b, q, 0), l = Math.hypot(b - a, q - p), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); m.box(g, -0.1, l + 0.1, -wide / 2, wide / 2, foot, top - 0.05, m.level > 2 ? POINTING : WALLSTONE[0], { back: true }); }
  if (m.level > 1) for (const side of [1, -1]) boulderWall(m, f, line.map(([u, o]) => [u, o, foot, top]), { looks: WALLSTONE, side, wide, size: 0.26, seed: seed + side });
}
const pale = (m, f, a, b, foot, high, n, seed) => { // upright boards from a to b ([u, o]), on two rails
  const A = f.at(...a, 0), B = f.at(...b, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); if (m.level < 2) { for (const s of [1, -1]) m.flat(g, [[0, 0, foot], [l, 0, foot], [l, 0, foot + high], [0, 0, foot + high]], [0, s, 0], SILVER[0]); return; }
  for (let i = 0; i < n; i++) m.box(g, (l * i) / n + 0.012, (l * (i + 1)) / n - 0.012, -0.01, 0.012, foot + 0.05, foot + high * (0.95 + 0.07 * chance(seed + i)), SILVER[i % 3], { back: true }); for (const h of [0.22, 0.75]) m.box(g, 0, l, -0.05, -0.01, foot + high * h, foot + high * h + 0.07, SILVER[1], { back: true, under: true });
};
const hedge = (m, f, line, y, how) => clippedHedge(m.mesh, line.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }), how, m.level);
const set = (m, f, rows) => plant(m.mesh, rows.map(([kind, u, o, y, size, turn = 0]) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn + Math.atan2(f.n[1], f.n[0])]; }), m.level, true); // turn 0 faces away from the house
// A long table of teak gone silver, its middle at u, o.
function board(m, f, u, o, l, w, y) { const n = Math.round(w / 0.17), d = w / n; for (let k = 0; k < n; k++) m.box(f, u - l / 2, u + l / 2, o - w / 2 + k * d + 0.006, o - w / 2 + (k + 1) * d - 0.006, y + 0.68, y + 0.72, SILVER[k % 3], { under: true, back: true }); for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(f, u + a * (l / 2 - 0.1) - 0.035, u + a * (l / 2 - 0.1) + 0.035, o + b * (w / 2 - 0.08) - 0.035, o + b * (w / 2 - 0.08) + 0.035, y, y + 0.68, SILVER[1], { back: true }); }
const frameOf = (h) => new Frame(...h.at);

function aroundMaiden(m) {
  const f = frameOf(H.maiden), y = 6.7; plantOf(m, 'maiden'); if (!m.level) return;
  flags(m, f, [[-0.5, 0], [6.5, 0], [6.5, 1.85], [-0.5, 1.85]], y, 3); flags(m, f, [[-6.6, -4.4], [-5.6, -6.9], [-3.75, -7.2], [-3.75, -3.4], [-4.6, -3.4]], y, 5); low(m, f, [[-3.8, -7.3], [-5.4, -7.3], [-6.6, -6.2], [-7.0, -4.4], [-6.7, -2.4], [-6.1, -0.4], [-5.6, 0.9]], 6.3, 7.85, 11, 0.42);
  if (m.level < 2) return; set(m, f, [['seat', 1.55, 0.42, y, 1.15], ['seat', 2.85, 0.42, y, 1.25], ['seat', 5.35, 0.42, y, 1.15], ['seat', 6.35, 0.42, y, 0.8]]);
  board(m, f, 3.05, 1.3, 1.9, 0.68, y);
}
function aroundMincarlo(m) {
  const f = frameOf(H.mincarlo), y = 6.6; plantOf(m, 'mincarlo'); if (!m.level) return;
  flags(m, f, [[-4.7, -3], [0, -3], [0, 0.0], [2.2, 0.0], [2.2, 2.6], [-3.4, 2.6], [-4.7, 0]], y, 7); low(m, f, [[-2.9, 2.75], [2.25, 2.75], [2.25, 0.35]], 5.9, 7.15, 21);
  hedge(m, f, [[3.5, 8.8], [6.9, 8.6]], 6.15, { high: 1.1, wide: 0.95 }); pale(m, f, [1.75, 9.0], [3.05, 9.0], 6.15, 0.95, 11, 3); pale(m, f, [-2.9, 8.5], [1.6, 8.9], 6.1, 0.75, 30, 5); if (m.level > 1) for (const u of [1.66, 3.14]) m.box(f, u - 0.05, u + 0.05, 8.93, 9.03, 6, 7.2, SILVER[2], { back: true });
  // the field's fence: posts, three wires and a small gate
  const at = (u) => 18.5 - 0.02 * u, ground = (u) => 5.95 + (u < -12 ? (-12 - u) * -0.02 : 0); if (m.level > 1) { for (let u = -24; u < 21; u += 3.75) if (Math.abs(u - 5.9) > 1) m.box(f, u - 0.05, u + 0.05, at(u) - 0.05, at(u) + 0.05, 5.6, ground(u) + 1.05, SILVER[Math.round(u + 30) % 3], { back: true }); for (const [a, b] of [[-24, 5.2], [6.7, 21]]) for (const h of [0.35, 0.65, 0.95]) m.mesh.bar(f.at(a, at(a), ground(a) + h), f.at(b, at(b), ground(b) + h), 0.006, WIRE, 3);
    for (const u of [5.2, 6.7]) m.box(f, u - 0.08, u + 0.08, at(u) - 0.08, at(u) + 0.08, 5.6, 7.15, SILVER[0], { back: true }); for (const h of [0.2, 0.42, 0.66, 0.95]) m.box(f, 5.3, 6.6, at(6) - 0.02, at(6) + 0.02, 5.95 + h, 6.05 + h, SILVER[1], { under: true, back: true }); m.mesh.bar(f.at(5.3, at(6) + 0.03, 6.2), f.at(6.6, at(6) + 0.03, 6.95), 0.035, SILVER[2], 4); }
  if (m.level < 2) return; set(m, f, [['teaset', -2.0, -1.3, y, 0.8], ['seat', -4.1, -1.6, y, 1.2, 0.5]]); { const [x, , z] = f.at(-2.75, -1.9, 0); m.mesh.lathe({ x, z, sides: 9, rings: [[0.03, y + 0.05], [0.2, y + 0.75], [0.17, y + 1.5], [0.06, y + 2.05], [0.01, y + 2.15]], ...CANVAS }); m.mesh.bar([x, y, z], [x, y + 2.2, z], 0.022, SILVER[0], 6); } // a cream parasol, tied up
}
function aroundMerrick(m) {
  const f = frameOf(H.merrick), y = 6.4; plantOf(m, 'merrick'); if (!m.level) return;
  flags(m, f, [[-0.1, 0], [10.3, 0], [10.1, 1.4], [8.6, 2.2], [7, 3.4], [5.6, 3.6], [4.9, 5.2], [4.6, 1.75], [-0.1, 1.75]], y, 9); hedge(m, f, [[-2.2, 9.6], [5.0, 9.8]], 6.0, { high: 1.0, wide: 1.4, tint: [0x5a7430, 0x4c6429, 0x6b8538, 0x415524] }); low(m, f, [[10.9, 1.1], [12.4, 2.9]], 5.9, 7.3, 31);
  { const A = f.at(9.9, 0.2, 0), B = f.at(10.85, 1.0, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); m.box(g, 0, 1.2, -0.02, 0.02, 6.2, 7.6, REDDISH, { back: true, under: true }); }
  if (m.level < 2) return; board(m, f, 7.2, 1.35, 1.9, 0.9, y); const N = Math.PI; set(m, f, [['seat', 3.2, 0.9, y, 0.62, 0.1], ['seat', 3.95, 1.1, y, 0.6, -0.3], ...[-0.6, 0, 0.6].flatMap((d) => [['seat', 7.2 + d, 0.6, y, 0.56], ['seat', 7.2 + d, 2.1, y, 0.56, N]]), ['seat', 5.95, 1.35, y, 0.56, -N / 2], ['seat', 8.45, 1.35, y, 0.56, N / 2]]);
}
// From far off only the bushes are drawn, and in between every other of them.
function plantOf(m, name) { const rows = own.gardens[name], tall = rows.filter((r) => ['bush', 'roundbush', 'leafy', 'silverbush', 'cordyline', 'euonymus'].includes(r[0]) && r[4] > 1.4); plant(m.mesh, m.level > 1 ? rows : m.level < 1 ? tall.filter((r) => r[0] !== 'cordyline') : tall, m.level); }
const AROUND = [aroundMaiden, aroundMincarlo, aroundMerrick];

const by = (h, n) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m, h, n); AROUND[n](m); };
export const RED_ROOFS = { 232632041: by(H.maiden, 0), 232632556: by(H.mincarlo, 1), 232632553: by(H.merrick, 2) };
