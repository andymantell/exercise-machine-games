// Harbourside, Hugh Town (OpenStreetMap 992434322): one plot between the street and the sea. To the harbour, two stone blocks with balconies either side of a white court with a glazed gable at its back (P1542 = P1380, P464,
// P188, P122, solved together within about 3 pixels); to the street, the white house over the Sandpiper shop, with its bays, pillared porch and two dormers (P1123, with P312 and P213). The two sides were solved apart and meet over the flat roof.
// Not in the photographs, so judged: how far back the court's rooms run, the left side wall's door, the house's rear behind the flat roof below its eaves on the left, all rooms, what stands in the lobby behind the porch.
// A: the sea front, u from the flats' rain pipe (south) to the grey house, o out to sea. B: the street front, u from the grey house's end (north) to the granite house, o out to the street. Heights are above mean sea level.
import { PAINTS, ashlar, block, chance, dentils, glazing, gutter, moulding, outset, pipe, ridge, sashBay, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lettering } from './lettering.js';

const A = new Frame(191.0, -661.0, -4.28, -9.5), B = new Frame(172.7, -664.9, 4.3, 10.4);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const STONES = [0xb5a282, 0xa69075, 0xc2b193, 0x9b8a72, 0xb39a7e, 0xa99d88, 0xc8b999, 0x92806a].map(lin), RUBBLE = of('rubble', 0xb3a28b), MORTAR = of('concrete', 0xc3b49b), CEMENT = of('concrete', 0x8e8879), WET = of('rubble', 0x6b6252);
const WHITE = of('render', 0xf1f1ef), PAINT = gloss(0xf3f3f1), WOOD = gloss(0x4f2015, 'brown', 95), OAK = of('boards', 0x3a2e26), PALE = of('boards', 0x8d7a64), IRON = gloss(0x3d4652, 'grey', 110), STEEL = gloss(0x7f868d, 'grey', 70), FELT = of('concrete', 0x5d6064), LEAD = of('concrete', 0x767b82), SILL = of('concrete', 0x5b5f64), LEDGE = of('concrete', 0xb3a68f), PAVING = of('concrete', 0x9d968a), DARK = of('render', 0x1b1c1e);
const SLATE = of('slate', 0x55565c), RIDGES = of('concrete', 0x4a4c51), DECK = of('render', 0xdde0d8), PANE = gloss(0xb9cccd, 'white', 40);
const BLACK = gloss(0x17181b, 'black', 90), TAR = of('render', 0x17181b), BROWN = of('slate', 0x5b514b), OLD = of('slate', 0x625c57), RUST = of('concrete', 0x8a6a45);

// ---- to the harbour
const H = 11.08, L = 3.99, R = 7.35, FOOT = 0.4, TOP = 7.52, ROOF = 7.84, BACK = -3.12, FAR = -6.81, FLOOR = 3.27, IN = -9.25, MID = (L + R) / 2;
const lights = (split, more) => ({ style: { split, net: 'full' }, make: 'casement', paint: WOOD, frame: 0.075, ajar: false, sill: false, deep: 0.12, ...more });
const DOWN = [[1.17, 3.16, 5.27, 7.24, 1.23, 3.13], [8.46, 10.39, 5.25, 7.21, 8.41, 10.34]];

function harbour(m) {
  const f = A, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), bar = (g, a, b, r, look, n = 6) => m.mesh.bar(g.at(...a), g.at(...b), r, look, n);
  const stone = { tones: STONES, look: RUBBLE, mortar: MORTAR, high: near ? [0.13, 0.33] : [0.2, 0.46], long: near ? [0.16, 0.56] : [0.26, 0.85], joint: 0.007, rag: 0.034, vary: 0.3, swell: 0.02, split: 0.4 };
  DOWN.forEach(([a, b, y, z, c, d], i) => {
    const [u0, u1] = i ? [R, H] : [0, L];
    ashlar(m, f, { u0, u1, y0: FOOT, top: [[u0, TOP], [u1, TOP]], holes: [{ u0: a, u1: b, y0: y, y1: z, ...lights([0.18, 0.46, 0.75]) }, { u0: c, u1: d, y0: 3.72, y1: 4.88, ...lights([0.2, 0.46, 0.73]) }] }, { ...stone, seed: 11 + i * 7, low: 1.85 });
    if (some) { box(i ? 6.2 : 0, i ? H : 4.7, 0, 0.5, FOOT, 1.98, WET, { under: false }); box(i ? 6.2 : 0, i ? H : 4.7, 0, 0.53, 1.98, 2.14, CEMENT); } // the ledge they stand on, which the tide covers (P464)
    // big squared stones up the corners of the court
    const e = i ? R : L, s = i ? 1 : -1;
    if (fine) for (let y0 = 2.4, k = 0; y0 < 7.3; k++) { const h = 0.24 + 0.17 * chance(k * 3.1 + i), w = (k % 2 ? 0.4 : 0.24) + 0.16 * chance(k * 5.7 + i * 3), t = { ...of('concrete', 0), color: STONES[Math.floor(chance(k * 1.9 + i) * 8)].map((v) => v * (i ? 0.86 : 0.98)) }; block(m, f, Math.min(e, e + s * w), Math.max(e, e + s * w), -0.3, 0.048, y0 + 0.008, Math.min(7.48, y0 + h), t, { c: 0.03 }); y0 += h; }
    // oak over the openings, slates and a thin ledge under
    box(c - 0.31, c + 2.21, -0.1, 0.062, 4.9, 5.14, i ? PALE : OAK); box(a - 0.26, a + 2.24, -0.1, 0.06, 7.25, 7.5, OAK);
    if (fine) { box(c - 0.1, d - 0.02, -0.1, 0.07, 3.58, 3.72, SILL); box(c - 0.06, d + 0.1, -0.02, 0.09, 3.53, 3.58, LEDGE); box(a - 0.02, b + 0.02, -0.1, 0.06, 5.14, 5.26, SILL); }
    // white boards and a grey edge to the flat roof
    box(u0 + (i ? 0.06 : 0.13), u1 - 0.02, 0, 0.23, 7.5, 7.73, WHITE); box(u0 + (i ? 0.06 : 0.13), u1 - 0.02, 0, 0.25, 7.73, ROOF, FELT);
    // the balcony: only a rail, a hand's breadth out
    const p = a - 0.18, q = b + 0.13; if (some) { box(p, q, 0.09, 0.15, 6.25, 6.3, IRON, { back: true }); box(p, q, 0.09, 0.15, 5.21, 5.25, IRON, { back: true }); }
    if (fine) { for (let n = near ? 21 : 10, k = 0; k <= n; k++) bar(f, [p + 0.04 + ((q - p - 0.08) * k) / n, 0.12, 5.24], [p + 0.04 + ((q - p - 0.08) * k) / n, 0.12, 6.26], k % (near ? 21 : 10) ? 0.01 : 0.014, k % (near ? 21 : 10) ? STEEL : IRON, near ? 6 : 3); for (const u of [p + 0.03, q - 0.03]) for (const y1 of [5.23, 6.27]) box(u - 0.015, u + 0.015, -0.02, 0.1, y1 - 0.015, y1 + 0.015, IRON); }
    if (near) { for (const [g, h] of [[0.03, 0.44], [0.48, 0.73]]) box(a + (b - a) * g + 0.05, a + (b - a) * h, -0.16, -0.095, y + 0.05, y + 0.27, WOOD); for (const [u, h] of i ? [[7.9, 6.7], [10.8, 5.6]] : [[0.12, 7.2], [0.4, 6.35], [0.2, 5.2], [0.3, 3.65]]) block(m, f, u, u + 0.09, 0, 0.026, h, h + 0.06, DARK, { c: 0.01 }); } // holes left in the wall
  });
  // the court: white walls, a stone return at the left corner, pipes
  const right = f.across(R, 0, -1), left = f.across(L, 0, 1), way = (g, s) => (o0, o1, p, q, y, z, look) => m.box(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), p, q, y, z, look, { under: true });
  for (const [g, s] of [[right, 1], [left, -1]]) {
    const b = way(g, s), lo = Math.min(0, s * BACK), hi = Math.max(0, s * BACK), door = [s * -2.78, s * -1.55].sort((p, q) => p - q); m.wall(g, { u0: lo, u1: hi, y0: FOOT, top: [[lo, 7.7], [hi, 7.7]], look: WHITE, holes: [{ u0: door[0], u1: door[1], y0: 3.29, y1: 4.66, style: { split: [] }, make: 'casement', paint: WOOD, frame: 0.09, deep: 0.05, ajar: false, sill: false }] });
    if (!fine) continue; b(-1.48, 0, 0, 0.05, FLOOR, 4.86, WHITE); b(-2.85, -1.48, 0, 0.05, 4.7, 4.86, WHITE); // the lower wall stands a little prouder
    if (near) { gutter(m, g, Math.min(0, s * -3), Math.max(0, s * -3), 0.02, 7.66, PAINT); gutter(m, g, Math.min(0, s * -2.3), Math.max(0, s * -2.3), 0.05, 4.94, PAINT); } else if (fine) { b(-3, 0, 0, 0.11, 7.6, 7.67, PAINT); b(-2.3, 0, 0.05, 0.14, 4.87, 4.94, PAINT); }
    if (fine) { const P = (a, c, r = 0.034) => bar(g, [s * a[0], a[1], a[2]], [s * c[0], c[1], c[2]], r, PAINT, near ? 10 : 5); P([-0.3, 0.06, 7.6], [-0.3, 0.06, 4.98]); P([-0.3, 0.06, 5.0], [-0.1, 0.1, 4.8]); P([-0.1, 0.1, 4.82], [-0.1, 0.1, 3.32]); P([-3.05, 0.06, 7.0], [-0.3, 0.06, 5.8]); if (near) for (const [a, y] of [[-2.3, 6.67], [-1.4, 6.28], [-0.3, 7.2], [-0.3, 6.4], [-0.3, 5.4]]) block(m, g, s * a - 0.05, s * a + 0.05, 0, 0.1, y - 0.02, y + 0.02, PAINT, { c: 0.004 }); }
  }
  // the glazed gable at its back, brown boards up its edges, a slate roof with a chunky tile at the ridge's end
  glazing(m, f, BACK, { u0: L, u1: R, y0: 5.0, top: [[L, 6.8], [MID, 8.08], [R, 6.8]], at: [4.24, 4.82, 6.52, 7.1], rails: [], look: WOOD, w: 0.09, seed: 12 });
  const k = (8.17 - 6.85) / (R - MID), r = f.across(MID, 0, 1); m.roof(r, { u0: -BACK - 0.14, u1: -FAR, ridge: 8.17, front: [R - MID, 6.85], back: [MID - R, 6.85], cover: SLATE, eaves: 0, gutter: false, tiles: null });
  if (some) for (const s of [-1, 1]) block(m, f, 0, R - MID, BACK, BACK + 0.15, -0.2, 0.02, WOOD, { way: ([a, p, y]) => [MID + s * a, p, 8.19 - a * k + y] });
  if (near) { ridge(m, r, -BACK - 0.1, -FAR, 0, 8.3, k, RIDGES); block(m, f, MID - 0.12, MID + 0.12, BACK + 0.04, BACK + 0.22, 8.1, 8.36, RIDGES, { c: 0.03, back: true }); } else if (fine) bar(r, [-BACK - 0.14, 0, 8.24], [-FAR, 0, 8.24], 0.09, RIDGES, 5);
  // the balcony before it, level boards that lean out towards the top; glazed doors below, set back
  const lean = (y) => -2.18 + ((y - 4.97) / 1.05) * 0.45, n = fine ? 7 : 1; for (let i = 0; i < n; i++) { const y0 = 4.97 + (1.05 * i) / n, y1 = 4.97 + (1.05 * (i + 1)) / n - (fine ? 0.012 : 0), c = { ...DECK, color: DECK.color.map((v) => v * (0.93 + 0.1 * chance(i * 4.3))) }; m.flat(f, [[L, lean(y0), y0], [R, lean(y0), y0], [R, lean(y1), y1], [L, lean(y1), y1]], [0, 1, -0.4], c); if (near) m.flat(f, [[L, lean(y1), y1], [R, lean(y1), y1], [R, lean(y1) - 0.02, y1 + 0.012], [L, lean(y1) - 0.02, y1 + 0.012]], [0, 1, 0.3], of('boards', 0x6f716c)); }
  m.flat(f, [[L, lean(6.02) - 0.04, 5.0], [R, lean(6.02) - 0.04, 5.0], [R, lean(6.02) - 0.04, 6.02], [L, lean(6.02) - 0.04, 6.02]], [0, -1, 0], DECK); m.flat(f, [[L, lean(6.02) - 0.05, 6.02], [R, lean(6.02) - 0.05, 6.02], [R, lean(6.02), 6.02], [L, lean(6.02), 6.02]], [0, 0, 1], DECK);
  m.flat(f, [[L, BACK, 5.0], [R, BACK, 5.0], [R, -1.8, 5.0], [L, -1.8, 5.0]], [0, 0, 1], PAVING); m.flat(f, [[L, BACK, 4.76], [R, BACK, 4.76], [R, -2.22, 4.76], [L, -2.22, 4.76]], [0, 0, -1], WHITE); box(L, R, -2.3, -2.2, 4.76, 4.98, WOOD);
  if (fine) bar(f, [L, -1.76, 6.08], [R, -1.76, 6.08], 0.022, STEEL, near ? 8 : 4);
  m.wall(f, { u0: L, u1: R, o: -2.95, y0: FLOOR, top: [[L, 4.76], [R, 4.76]], look: WHITE, holes: [{ u0: L + 0.05, u1: R - 0.05, y0: FLOOR + 0.02, y1: 4.68, ...lights([0.24, 0.5, 0.76], { frame: 0.1, deep: 0.02, style: { split: [0.24, 0.5, 0.76] } }) }] });
  // its floor over the rocks, a white kerb, and steps straight out down to the sand
  ashlar(m, f, { u0: L, u1: R, y0: FOOT, top: [[L, 3.2], [R, 3.2]] }, { ...stone, tones: STONES.map((c) => c.map((v) => v * 0.8)), seed: 31, low: 1.85 }); m.flat(f, [[L, -3, FLOOR], [R, -3, FLOOR], [R, 0, FLOOR], [L, 0, FLOOR]], [0, 0, 1], PAVING); box(L, R, -0.12, 0.09, 3.19, FLOOR + 0.03, WHITE);
  for (let i = 0; i < 10; i++) { const y = 3.07 - i * 0.24, t = { ...of('concrete', 0x7e766a), color: lin([0x837b6e, 0x746c60, 0x8b8274][i % 3]).map((v) => v * (i > 4 ? 0.5 : i > 2 ? 0.75 : 0.95)) }; if (fine) for (const [a, b] of [[4.98, 5.4 + 0.3 * chance(i)], [5.4 + 0.3 * chance(i), 6.12]]) block(m, f, a + 0.006, b - 0.006, i ? 0.06 + i * 0.29 : 0, 0.38 + i * 0.29, y - 0.22, y - 0.02 * chance(i + a), t, { c: 0.03 }); if (fine || (some && i % 3 === 1)) box(5.02, 6.08, 0, 0.34 + i * 0.29, FOOT, y - 0.04, WET, { under: false }); }
  if (fine) for (let i = 0; i < 9; i++) box(4.74, 5.03, 0, 0.3 + i * 0.29, FOOT, 3.0 - i * 0.26, WET, { under: false }); // its left cheek, with rough stones on it that were once painted white
  if (fine) for (let i = 0; i < 9; i++) block(m, f, 4.7 + 0.05 * chance(i * 3), 5.04, 0.02 + i * 0.28, 0.3 + i * 0.28, 2.84 - i * 0.26, 3.1 - i * 0.26 + 0.1 * chance(i * 7), i < 4 ? of('concrete', 0xc4bcab) : of('concrete', 0x77705f), { c: 0.07 });
  if (some) {
    // glass in a steel frame along the edge, with a gate in it; two rails down the steps
    for (const [a, b, z] of [[4.2, 5.0, 3.82], [5.16, 5.8, 3.75], [5.87, 7.18, 3.82]]) { for (const s of [1, -1]) m.flat(f, [[a, -0.03, 3.36], [b, -0.03, 3.36], [b, -0.03, 3.38], [a, -0.03, 3.38]], [0, s, 0], PANE); if (!fine) continue; for (const u of [a, b]) bar(f, [u, -0.03, FLOOR], [u, -0.03, z], 0.019, STEEL, near ? 8 : 4); bar(f, [a, -0.03, z], [b, -0.03, z], 0.019, STEEL, near ? 8 : 4); bar(f, [a, -0.03, 3.37], [b, -0.03, 3.37], 0.012, STEEL, 4); }
    if (fine) for (const u of [5.06, 6.05]) { const h = (o) => 4.22 - o * 0.83; bar(f, [u, 0, h(0)], [u, 1.3, h(1.3)], 0.027, STEEL, near ? 9 : 4); if (fine) for (const o of [0.55, 1.22]) bar(f, [u, o, h(o) - 1.15], [u, o, h(o)], 0.018, STEEL, near ? 8 : 4); }
    if (near) { block(m, f, 3.96, 4.18, -0.04, 0.12, 3.24, 3.78, PAINT, { c: 0.05, back: true }); const [x, y, z] = f.at(4.05, 0.12, 3.62); bar(f, [4.05, 0.11, 3.62], [4.05, 0.128, 3.62], 0.035, WOOD, 14); }
  }
  // the flat roof behind it all
  const q = (g, u, o) => { const [x, , z] = g.at(u, o, 0), dx = x - A.x, dz = z - A.z; return [dx * A.t[0] + dz * A.t[1], dx * A.n[0] + dz * A.n[1], ROOF]; }, b0 = q(B, 11.6, -5.5), b1 = q(B, 0.2, -5.5);
  for (const p of [[[0, 0.02], [L, 0.02], [L, FAR], [0, FAR]], [[R, 0.02], [H, 0.02], [H, FAR], [R, FAR]], [[0, FAR], [H, FAR], b1, b0]]) m.flat(f, p.map(([u, o]) => [u, o, ROOF]), [0, 0, 1], FELT);
  for (const [u, s] of [[L, 1], [R, -1]]) m.flat(f, [[u, BACK, 6.8], [u, FAR, 6.8], [u, FAR, ROOF], [u, BACK, ROOF]], [s, 0, 0], WHITE); m.flat(f, [[L, FAR, 6.8], [R, FAR, 6.8], [R, FAR, ROOF], [L, FAR, ROOF]], [0, 1, 0], WHITE); m.flat(f, [[L, BACK + 0.01, 6.8], [MID, BACK - 0.05, 8.1], [R, BACK + 0.01, 6.8], [R, BACK - 0.05, ROOF], [L, BACK - 0.05, ROOF]].slice(0, 3), [0, -1, 0], WHITE);
  m.wall(f.across(H, 0, 1), { u0: 0, u1: -IN, y0: FOOT, top: [[0, ROOF], [-IN, ROOF]], look: RUBBLE }); m.wall(f.across(0, 0, -1), { u0: IN, u1: 0, y0: FOOT, top: [[IN, ROOF], [0, ROOF]], look: RUBBLE });
}

// ---- to the street
const W0 = 0.28, W1 = 11.55, EAVE = 10.5, CREST = 12.86, SPINE = -2.9, REAR = -5.55, LOW = 10.66, STREET = 4.0, FALL = (CREST - EAVE) / -SPINE;
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 1] }, make: 'sash', paint: PAINT, frame: 0.085, deep: 0.17, ajar: false, sill: false, seed: 12, ...more });

function street(m) {
  const f = B, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), bar = (a, b, r, look, n = 6) => m.mesh.bar(f.at(...a), f.at(...b), r, look, n);
  const lobby = { u0: 5.6, u1: 8.06, y0: STREET, y1: 7.1, style: null, sill: false, deep: 0.02 };
  m.wall(f, { u0: W0, u1: W1, y0: STREET, top: [[W0, EAVE], [6.05, EAVE], [6.052, 9.62], [7.65, 9.62], [7.652, EAVE], [9, EAVE], [9.002, 9.62], [10.63, 9.62], [10.632, EAVE], [W1, EAVE]], look: WHITE, holes: [sash(6.33, 7.37, 7.62, 9.24), sash(9.29, 10.34, 7.62, 9.24), sash(9.29, 10.34, 5.11, 6.82), lobby, { u0: 2.1, u1: 4.3, y0: 8.8, y1: EAVE, style: null, sill: false, deep: 0.01 }] });
  if (fine) for (const [a, b, y] of [[9.17, 10.5, 7.61], [9.17, 10.5, 5.1]]) block(m, f, a, b, -0.16, 0.09, y - 0.15, y + 0.01, WHITE, { c: 0.015 });
  // the roof, and the two dormers whose faces are the wall itself, breaking the gutter
  for (const [a, b, face] of [[W0 - 0.03, 6.04], [6.04, 7.64, 1], [7.64, 8.99], [8.99, 10.64, 1], [10.64, W1 + 0.05]]) m.roof(f, { u0: a, u1: b, mid: SPINE, ridge: CREST, front: face ? [-0.32, EAVE + 0.32 * FALL] : [0, EAVE], back: null, cover: OLD, eaves: face ? 0 : 0.1, gutter: false, tiles: null });
  m.roof(f, { u0: W0 - 0.03, u1: W1 + 0.05, mid: SPINE, ridge: CREST, front: null, back: [REAR, LOW], cover: OLD, eaves: 0.1, gutter: false, tiles: RUST });
  for (const [a, b] of [[W0, 1.98], [4.45, 6.02], [7.7, 9.0], [10.66, W1]]) { if (near) gutter(m, f, a, b, 0.1, EAVE - 0.07, BLACK); else if (fine) box(a, b, 0.1, 0.21, EAVE - 0.14, EAVE - 0.06, BLACK, { back: true }); if (fine) box(a, b, 0, 0.03, EAVE - 0.2, EAVE - 0.02, WHITE); }
  for (const [a, b, l, r] of [[6.33, 7.37, 0.33, 0.27], [9.29, 10.34, 0.31, 0.3]]) {
    const w = (l + r) / 2; m.dormer(f, 0.003, { u0: a, u1: b, y0: 10.02, y1: 11.29, peak: 0.72, into: 2.3, wide: w, foot: 0.42, look: WHITE, cheeks: of('concrete', 0x59514b), cover: OLD, trim: WHITE, lip: 0.1, over: 0.07, ...sash(a, b, 10.02, 11.29) });
    if (fine) block(m, f, a - 0.16, b + 0.16, -0.16, 0.1, 9.85, 10.0, WHITE, { c: 0.015 }); if (!fine) continue;
    const c = (a + b) / 2, k = 0.72 / ((b - a) / 2 + w); for (const s of [-1, 1]) block(m, f, 0, (b - a) / 2 + w + 0.13, 0.02, 0.1, -0.0, 0.07, BLACK, { back: true, way: ([u, o, y]) => [c + s * u, o, 11.29 + 0.16 + 0.72 - u * k + y] }); m.mesh.bar(f.at(c, 0.08, 12.26), f.at(c, -2.1, 12.26), 0.07, RUST, near ? 7 : 4);
  }
  // the upper bay: sashes, a cornice with black teeth, a roof of its own that runs back into the house's
  const bay = [[2.08, 0], [2.5, 0.62], [3.95, 0.62], [4.34, 0]], P = (g, y, plan = bay) => outset(plan, g).map(([u, o]) => [u, o, y]), lid = (g, y, look, up = 1) => m.flat(f, P(g, y), [0, 0, up], look);
  sashBay(m, f, 0, { u0: 2.08, u1: 4.34, deep: 0.62, splay: 0.4, y0: 8.73, y1: 10.98, look: PAINT, style: { split: [], grid: [2, 1] }, ends: { split: [], grid: [1, 1] }, post: 0.11, rail: 0.06, head: 0.24, top: false, teeth: false });
  { const g = 0.3; moulding(m, f, bay, [[0.02, 10.97], [0.05, 11.05], [0.09, 11.1], [g - 0.04, 11.14]], BLACK); if (near) dentils(m, f, bay, 0.09, 11.02, 11.11, BLACK, { pitch: 0.11, out: 0.05 }); lid(g, 11.14, WHITE, -1); moulding(m, f, bay, [[g, 11.14], [g, 11.32]], PAINT);
    const e = P(g + 0.05, 11.33), t = [3.2, -0.18, 12.12], back = [3.2, SPINE + (CREST - 12.12) / FALL, 12.12], o0 = -(11.33 - EAVE) / FALL, el = [e[0][0], o0 - 0.1, 11.33], er = [e[3][0], o0 - 0.1, 11.33]; for (const [pts, n] of [[[e[1], e[2], t], [0, 1, 1]], [[e[0], e[1], t], [-1, 1, 1]], [[e[2], e[3], t], [1, 1, 1]], [[el, e[0], t, back], [-1, 0, 1]], [[e[3], er, back, t], [1, 0, 1]]]) m.flat(f, pts, n, BROWN);
    for (const [u, s] of [[2.08, -1], [4.34, 1]]) m.flat(f, [[u, 0, EAVE - 0.1], [u, o0 - 0.1, EAVE - 0.1], [u, o0 - 0.1, 11.33], [u, 0, 11.33]], [s, 0, 0], of('concrete', 0x5d6066)); if (fine) { for (const p of [e[1], e[2]]) bar(p, t, 0.03, BROWN, 5); bar(t, back, 0.06, RUST, 6); } }
  // stone slates over the shop window, lead at their head
  const skirt = [[0.36, 8.14], [0.05, 8.62]], S0 = P(...skirt[0]), S1 = P(...skirt[1]), N = near ? 3 : 1; lid(skirt[0][0], 8.12, DARK, -1);
  for (let k = 0; k < 3; k++) { if (near) m.flat(f, [S0[k], S0[k + 1], S1[k + 1], S1[k]], [k - 1, 1, 1], DARK); const n = [[-1, 0.7, 1], [0, 1, 1], [1, 0.7, 1]][k], mix = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t); for (let i = 0; i < N; i++) { const a0 = mix(S0[k], S1[k], i / N), b0 = mix(S0[k + 1], S1[k + 1], i / N), a1 = mix(S0[k], S1[k], (i + 1) / N), b1 = mix(S0[k + 1], S1[k + 1], (i + 1) / N), up = (p, h) => [p[0], p[1], p[2] + h], C = near ? Math.max(1, Math.round(Math.hypot(b0[0] - a0[0], b0[1] - a0[1]) / 0.3)) : 1; for (let j = 0; j < C; j++) { const t0 = (j + (j ? 0.25 * (chance(i * 5 + j + k) - 0.5) : 0)) / C, t1 = (j + 1 + (j < C - 1 ? 0.25 * (chance(i * 5 + j + 1 + k) - 0.5) : 0)) / C - (near ? 0.012 : 0), q = near ? 0.022 : 0, look = { ...BROWN, color: BROWN.color.map((v) => v * (0.82 + 0.36 * chance(i * 7 + j * 3 + k))) }; m.flat(f, [up(mix(a0, b0, t0), q), up(mix(a0, b0, t1), q), up(mix(a1, b1, t1), 0.004), up(mix(a1, b1, t0), 0.004)], n, look); if (near) m.flat(f, [mix(a0, b0, t0), mix(a0, b0, t1), up(mix(a0, b0, t1), q), up(mix(a0, b0, t0), q)], [n[0], n[1], 0], look); } } }
  for (let k = 0; k < 3; k++) m.flat(f, [S1[k], S1[k + 1], P(0.02, 8.76)[k + 1], P(0.02, 8.76)[k]], [k - 1, 1, 0.2], LEAD);
  if (fine) { moulding(m, f, bay, [[0.36, 8.05], [0.44, 8.08], [0.46, 8.15]], BLACK); lid(0.36, 8.05, WHITE, -1); moulding(m, f, bay, [[0.24, 7.97], [0.32, 7.98], [0.34, 8.06]], PAINT); }
  // the shop window under them: four rows of panes, the upper two half screened, things for sale in the lower two
  const shop = [[2.05, 0], [2.5, 0.66], [3.95, 0.66], [4.4, 0]]; for (let k = 1; k < 4; k++) {
    const a = f.at(...shop[k - 1], 0), b = f.at(...shop[k], 0), g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]), l = Math.hypot(b[0] - a[0], b[2] - a[2]); m.wall(g, { u0: 0, u1: l, y0: STREET, top: [[0, 7.98], [l, 7.98]], look: WHITE, holes: [{ u0: 0.045, u1: l - 0.045, y0: 5.32, y1: 7.79, style: { split: k === 2 ? [0.5] : [], grid: [1, 4] }, make: 'casement', paint: PAINT, frame: 0.045, deep: 0.03, ajar: false, sill: false, seed: 12 }] });
    if (fine) block(m, g, -0.03, l + 0.03, 0, 0.06, 5.22, 5.32, PAINT, { c: 0.012 }); if (!near) continue;
    const sheet = (pts, look, o = 0.012) => m.flat(g, pts.map(([u, y]) => [u, o, y]), [0, 1, 0], look), film = gloss(0xb8bec0, 'white', 80);
    const shirt = (c, y, w, look) => { const p = (u, h) => [c + u * w, y + h * w]; sheet([p(-0.32, -0.75), p(0.32, -0.75), p(0.3, 0.3), p(-0.3, 0.3)], look); sheet([p(-0.3, 0.3), p(-0.28, 0.02), p(-0.5, -0.2), p(-0.62, -0.05)], look); sheet([p(0.3, 0.3), p(0.62, -0.05), p(0.5, -0.2), p(0.28, 0.02)], look); };
    const halves = k === 2 ? [[0.1, l / 2 - 0.03], [l / 2 + 0.03, l - 0.1]] : [[0.1, l - 0.1]]; if (k < 3) halves.slice(0, k === 2 ? 1 : 2).forEach(([p, q]) => { for (const [y, z] of [[6.55, 7.13], [7.17, 7.72]]) sheet([[p, y], [q, y], [q, z], [p, z]], film); });
    const cloth = (hex) => of('render', hex); if (k === 1) { shirt(0.27, 6.3, 0.3, cloth(0x5d6d80)); shirt(0.5, 5.72, 0.4, cloth(0x2d5a7c)); lettering(m, g, 'sandpiper', { mid: l / 2, o: 0.016, y: 6.88, high: 0.13, wide: l - 0.24, look: BLACK }); } if (k === 2) { shirt(0.4, 6.35, 0.5, cloth(0xa07c36)); shirt(0.36, 5.72, 0.46, cloth(0x4d9184)); shirt(1.05, 5.75, 0.42, cloth(0x8c9aa0)); lettering(m, g, 'sandpiper wall', { mid: 0.75, o: 0.004, y: 4.98, high: 0.11, wide: 0.72, look: gloss(0x4a86a8, 'grey') }); }
  }
  moulding(m, f, shop, [[0.01, 7.79], [0.03, 7.84], [0.06, 7.86], [0.06, 7.9], [0.2, 7.96], [0.22, 7.98]], BLACK); if (near) dentils(m, f, shop, 0.05, 7.87, 7.94, BLACK, { pitch: 0.1, out: 0.05 });
  // the porch: two stout white columns on black blocks, a black cornice with teeth, black posts against the wall
  const porch = [[5.22, 0], [5.22, 0.72], [8.6, 0.72], [8.6, 0]], cap = (g, y, look, up = 1) => m.flat(f, outset(porch, g).map(([u, o]) => [u, o, y]), [0, 0, up], look);
  moulding(m, f, porch, [[0, 7.1], [0, 7.2], [0.03, 7.22], [0.03, 7.26], [0.07, 7.28], [0.17, 7.36], [0.2, 7.42], [0.2, 7.5]], BLACK); if (near) dentils(m, f, porch, 0.05, 7.22, 7.31, BLACK, { pitch: 0.12, out: 0.05 }); cap(0, 7.1, BLACK, -1); cap(0.2, 7.5, LEAD);
  for (const u of [5.36, 8.44]) {
    box(u - 0.24, u + 0.24, 0.33, 0.81, STREET, 4.87, BLACK, { back: true }); const [x, , z] = f.at(u, 0.57, 0), s = near ? 24 : fine ? 12 : 6; m.mesh.lathe({ x, z, sides: s, rings: fine ? [[0.2, 4.87], [0.205, 4.91], [0.175, 4.95], [0.168, 5.0], [0.166, 5.6], [0.158, 6.3], [0.145, 6.86], [0.165, 6.88], [0.165, 6.91], [0.145, 6.93], [0.15, 6.97], [0.19, 7.02]] : [[0.17, 4.87], [0.15, 7.02]], ...PAINT }); if (fine) box(u - 0.21, u + 0.21, 0.36, 0.78, 7.02, 7.1, PAINT, { back: true });
    const p = u < 7 ? [5.2, 5.6] : [8.06, 8.44]; box(...p, 0, 0.07, STREET, 7.1, BLACK); if (fine) { box(p[0] - 0.03, p[1] + 0.03, 0, 0.11, STREET, 4.87, BLACK); box(p[0] - 0.03, p[1] + 0.03, 0, 0.11, 6.98, 7.1, BLACK); }
  }
  // behind it a shallow lobby in black: the shop's door, a post, the house's door
  const D = -0.42; for (const [u, s] of [[5.6, 1], [8.06, -1]]) m.flat(f, [[u, 0, STREET], [u, D, STREET], [u, D, 7.1], [u, 0, 7.1]], [s, 0, 0], TAR); m.flat(f, [[5.6, D, 7.09], [8.06, D, 7.09], [8.06, 0, 7.09], [5.6, 0, 7.09]], [0, 0, -1], TAR);
  m.wall(f, { u0: 5.6, u1: 8.06, o: D, y0: STREET, top: [[5.6, 7.1], [8.06, 7.1]], look: TAR, holes: [[5.72, 6.62], [7.12, 8.0]].map(([a, b]) => ({ u0: a, u1: b, y0: 4.75, y1: 6.85, style: 'door', leaf: 'half', panes: [1, 1], paint: BLACK, frame: BLACK, deep: 0.03, step: false, sill: false })) }); box(5.6, 8.06, D, 0.0, STREET, 4.74, PAVING);
  if (near) { const note = (a, b, y, z, hex) => m.flat(f, [[a, D + 0.03, y], [b, D + 0.03, y], [b, D + 0.03, z], [a, D + 0.03, z]], [0, 1, 0], of('render', hex)); note(5.86, 6.02, 4.95, 5.35, 0xe8e8e4); note(6.06, 6.42, 4.95, 5.37, 0xeeeeea); note(6.02, 6.14, 6.42, 6.6, 0xdfe6e6); const [x] = [0]; bar([6.18, D - 0.0, 6.1], [6.18, D + 0.034, 6.1], 0.13, gloss(0x3d9fc0, 'grey', 80), 24); bar([6.18, D - 0.0, 6.1], [6.18, D + 0.037, 6.1], 0.075, gloss(0xdce9ec, 'white', 80), 20); }
  // rain pipes, the box on the wall
  if (fine) { const P = (...a) => (near ? pipe(m, f, ...a) : m.pipe(f, a[0], a[1], a[2], a[3], BLACK)); P(1.86, 0, 8.3, EAVE - 0.1, BLACK, 0.16); P(8.86, 0, 4.55, EAVE - 0.1, BLACK, 0.16); P(11.43, 0, 9.0, EAVE - 0.1, BLACK, 0.16); P(1.72, 0, 4.8, 7.75, BLACK); const J = near ? 10 : 5; bar([2.2, 0.35, 8.1], [2.1, 0.2, 7.9], 0.034, BLACK, J); bar([2.1, 0.2, 7.9], [1.72, 0.055, 7.78], 0.034, BLACK, J); bar([1.72, 0.055, 7.8], [1.72, 0.055, 7.6], 0.034, BLACK, J); block(m, f, 8.46, 8.74, 0, 0.14, 7.74, 8.2, TAR, { c: 0.015 }); }
  // the back, over the flat roof: rubble, three brown windows, a long white dormer of three lights, two white pipes; and the stacks
  const g = f.back(0, 0), hole = (a, b, y, z) => ({ u0: -b, u1: -a, y0: y, y1: z, style: { split: [0.5] }, make: 'casement', paint: WOOD, frame: 0.05, deep: 0.16, ajar: false, sill: false }), O = -REAR;
  (near ? ashlar : (m, f, w, { look }) => m.wall(f, { ...w, look }))(m, g, { u0: -W1, u1: -W0, o: O, y0: ROOF - 0.05, top: [[-W1, LOW], [-W0, LOW]], holes: some ? [hole(7.36, 8.44, 8.36, 9.37), hole(4.66, 5.77, 8.35, 9.32), hole(1.45, 2.5, 9.3, 10.42)] : [] }, { tones: STONES.map((c) => c.map((v) => v * 0.86)), look: { ...RUBBLE, color: lin(0x9d8f7c) }, mortar: of('concrete', 0x968a78), high: [0.14, 0.3], long: [0.2, 0.55], joint: 0.014, rag: 0.045, vary: 0.25, seed: 71 });
  m.wall(g, { u0: -8.72, u1: -4.42, o: O - 0.05, y0: LOW - 0.12, top: [[-8.72, 11.98], [-4.42, 11.98]], look: of('slate', 0x4f4f52), holes: [[7.28, 8.6], [6.03, 7.2], [4.58, 5.95]].map(([a, b]) => ({ u0: -b, u1: -a, y0: 10.66, y1: 11.84, style: 'one', make: 'casement', paint: PAINT, frame: 0.1, deep: 0.02, ajar: false, sill: false })) }); m.box(g, -9.4, -4.3, O - 2.0, O + 0.08, 11.98, 12.12, WHITE, { under: true }); for (const [u, s] of [[-8.72, -1], [-4.42, 1]]) m.flat(g, [[u, O - 0.05, 10.5], [u, O - 1.9, 11.9], [u, O - 0.05, 11.98]], [s, 0, 0], SLATE);
  if (fine) for (const u of [-6.64, -4.4]) { if (near) pipe(m, g, u, O, ROOF, LOW - 0.1, PAINT, O + 0.12); else m.pipe(g, u, O, ROOF, LOW - 0.1, PAINT); }
  for (const [u, s] of [[W0, -1], [W1, 1]]) m.wall(f.across(u, 0, s), { u0: s < 0 ? REAR : 0, u1: s < 0 ? 0 : -REAR, y0: STREET, top: s < 0 ? [[REAR, LOW], [SPINE, CREST], [0, EAVE]] : [[0, EAVE], [-SPINE, CREST], [-REAR, LOW]], look: WHITE });
  m.chimney(f, { u: 11.2, o: SPINE, y0: 11.8, y1: 13.45, l: 0.62, w: 0.95, look: of('rubble', 0x6b5f50), pots: 0, plain: true });
}

// The street front was measured off its own photographs and comes out 0.25 m lower than the survey has the street; the back, measured off the harbour's, does not. So the front is lifted, the roof hinging on its ridge.
function lift(mesh, from) {
  const p = mesh.position, [ox, , oz] = B.at(0, 0, 0);
  for (let i = from; i < p.length; i += 3) { const o = (p[i] - ox) * B.n[0] + (p[i + 2] - oz) * B.n[1]; p[i + 1] += 0.25 * Math.min(1, Math.max(0, (o - SPINE) / -SPINE)); }
}

// The pavement of worn flags and its granite kerb, before this house and the shop to the left (P1123). GROUND: the survey along it, at the wall and at the kerb.
const GROUND = [[-10, 5.34, 5.5], [-6, 5.35, 5.46], [-3, 5.31, 5.38], [0, 5.19, 5.24], [3, 4.97, 5.08], [6, 4.79, 4.96], [9, 4.63, 4.82], [12, 4.48, 4.69], [15, 4.34, 4.56]], KERB = 2.5, FLAGS = [0x8d877c, 0x7f7a71, 0x989083, 0x857d70, 0x938d85].map((c) => of('concrete', c)), GRANITE = [0x9a958a, 0x8b867c, 0xa39d90].map((c) => of('concrete', c));
function pavement(m) {
  if (m.level <= 0.5) return; const f = B, near = m.level > 2, y = (u, o) => { const i = Math.min(GROUND.length - 1, Math.max(1, GROUND.findIndex(([a]) => a >= u))), [a, p, q] = GROUND[i - 1], [b, r, s] = GROUND[i], t = (u - a) / (b - a), wall = p + (r - p) * t, edge = q + (s - q) * t; return wall + ((edge - wall) * o) / KERB + 0.05; };
  const flag = (a, b, p, q, up, look) => m.flat(f, [[a, p, y(a, p) + up], [b, p, y(b, p) + up], [b, q, y(b, q) + up], [a, q, y(a, q) + up]], [0, 0, 1], look), JOINTS = of('concrete', 0x5f5a50);
  for (let i = 1; i < GROUND.length; i++) { const a = GROUND[i - 1][0], b = GROUND[i][0]; flag(a, b, 0, KERB - 0.02, near ? -0.012 : 0, near ? JOINTS : FLAGS[1]); if (m.level > 1) m.flat(f, [[a, KERB, y(a, KERB) - 0.3], [b, KERB, y(b, KERB) - 0.3], [b, KERB, y(b, KERB)], [a, KERB, y(a, KERB)]], [0, 1, 0], GRANITE[i % 3]); }
  if (near) {
    let o = 0.01; for (let r = 0; o < KERB - 0.3; r++) { const w = Math.min([0.62, 0.48, 0.55, 0.7][r % 4], KERB - 0.24 - o), end = KERB - 0.24 - o - w < 0.25 ? KERB - 0.24 : o + w; for (let u = -10 - 0.5 * chance(r * 3.3), k = 0; u < 15; k++) { const l = 0.45 + 0.75 * chance(r * 17 + k * 2.9), a = Math.max(-10, u), b = Math.min(15, u + l), t = 0.86 + 0.26 * chance(r * 5 + k * 1.7), look = FLAGS[Math.floor(chance(r * 11 + k * 7) * 5)]; if (b - a > 0.08) block(m, f, a + 0.006, b - 0.006, o, end - 0.01, -0.03, 0.006 * chance(r * 9 + k), { ...look, color: look.color.map((c) => c * t) }, { c: 0.007, way: ([p, q, s]) => [p, q, y(p, q) + s] }); u += l; } o = end; }
    for (let u = -10, k = 0; u < 15; k++) { const b = Math.min(15, u + 0.7 + 0.7 * chance(k * 3.1)); block(m, f, u + 0.005, b - 0.005, KERB - 0.24, KERB + 0.006 * chance(k), -0.3, 0.004, GRANITE[k % 3], { c: 0.018, way: ([p, q, s]) => [p, q, y(p, q) + s] }); u = b; }
  }
}

export const SANDPIPER = { 992434322: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); harbour(m); const from = mesh.position.length; street(m); lift(mesh, from); pavement(m); } };
