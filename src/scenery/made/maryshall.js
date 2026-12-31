// St Mary's Hall Hotel, Hugh Town (P1490, from the church tower: its camera solved with the house, the survey's roofs and the tower itself, within 1.5 pixels; the north side and the great stack from
// P206, P459 and P463, the end wall in the sun from P43; OpenStreetMap 232776785). Two tall storeys of squared granite under old slates hipped at both ends, three dormers, two square bays with a white
// balcony between them, a stack as big as a small tower with a steel flue up its side, a flat-roofed white block at the west, and behind it a flat link and a long bedroom wing under brown tiles.
// Not in the photographs, so judged: the ground floor between the bays, the front of the west block behind its tree, the lower windows on the west, and just how the rooms at the east wall's foot join.
// u runs along the front from its left corner as seen from the garden, o out to the garden; heights are above mean sea level.
import gardens from './gardens.gen.js';
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, gutter, hippedDormer } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';

const F = new Frame(592.6, -579.4, 0.96698, -0.25485), FOOT = 6.6, W = -0.15, B = -10.06, E = 22.28, WEST = 5.55, MID = -5.63, TOP = 19.37, EAVE = 16.13, FALL = (TOP - EAVE) / (W - MID), FLAT = 16.55;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const STONES = [0x9a8f7f, 0xa4998a, 0x8f8577, 0xab9f8c, 0x958a7d, 0x9f9483, 0x887e72, 0xa3957f].map(lin), GRANITE = of('rubble', 0x9c9182), POINTING = of('concrete', 0x8d8475), PALE = [0xb0a592, 0xbab09c, 0xa89d8b, 0xb5a994].map(lin), SMOKED = [0x857a6e, 0x91867a, 0x7a7067, 0x978b7c, 0x8b7f70].map(lin);
const SLATE = of('slate', 0x80807e), HUNG = of('slate', 0x4d5157), RED = of('concrete', 0x9c5a40), TILE = of('pantile', 0x5a5450), WHITE = gloss(0xf1f2ef), GREEN = of('render', 0xdfe3d9), CREAM = of('render', 0xe9e1cc), CHALK = of('render', 0xedece6), FELT = of('concrete', 0x8e8b83), LEAD = of('concrete', 0xb4b3ae), BOARD = of('boards', 0x5a463b), BRICK = of('concrete', 0x5a4a42), STEEL = gloss(0xb9bfc4, 'grey', 110), BLACK = gloss(0x22252a, 'black'), DARK = of('render', 0x23211f), CONCRETE = of('concrete', 0x8a8c8a), SHEET = gloss(0x93a9bd, 'grey', 120), POT = of('concrete', 0x8c3f2c), CAP = of('concrete', 0x9d8a5e), BROWN = gloss(0x4a3b34, 'brown', 160);
const win = (u0, u1, y0, y1, style = { split: [0.5], vent: [0.5, 0.5] }, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.12, ajar: false, sill: false, ...more });
const TALL = { split: [0.5], vent: [0.7, 0.7], grid: [1, 3] }, SASH = { split: [], vent: [0.6] }, LIGHT = { split: [], vent: [0.72] }, back = (o) => TOP - ((MID - o) * (TOP - EAVE)) / (MID - B), slope = (o) => TOP - (o - MID) * FALL;
const at = (g, u, o) => { const p = F.at(u, o, 0); return (p[0] - g.x) * g.t[0] + (p[2] - g.z) * g.t[1]; }; // where a place falls on another wall's line
const facing = (u, way) => F.across(u, 0, way), STONE = { look: GRANITE, mortar: POINTING, tones: STONES, high: [0.24, 0.36], long: [0.3, 0.85], joint: 0.006, rag: 0.012, vary: 0.2 };

// a wall across the front's line at u, from o `p` to `q`, looking to `way`; its windows [o0, o1, y0, y1, style, more]
function cross(m, u, way, p, q, y0, y1, look, holes = [], stone = null) {
  const g = facing(u, way), s = (o) => -way * o, a = Math.min(s(p), s(q)), b = Math.max(s(p), s(q)), w = { u0: a, u1: b, y0, top: [[a, y1], [b, y1]], look, holes: m.level > 0.5 ? holes.map(([c, d, ...r]) => win(Math.min(s(c), s(d)), Math.max(s(c), s(d)), ...r)) : [] };
  if (stone) ashlar(m, g, w, stone); else m.wall(g, w); return g;
}
function rear(m, o, a, b, y0, y1, look, holes = []) { m.wall(F.back(0, 0), { u0: -b, u1: -a, o: -o, y0, top: [[-b, y1], [-a, y1]], look, holes: m.level > 0.5 ? holes.map(([c, d, ...r]) => win(-d, -c, ...r)) : [] }); }
const lid = (m, a, b, p, q, y, look, kerb, high = 0.12) => { // a flat roof with a kerb round it
  m.flat(F, [[a, p, y], [b, p, y], [b, q, y], [a, q, y]], [0, 0, 1], look); if (!kerb || m.level < 1) return; const w = 0.14, k = { under: true, back: true };
  m.box(F, a - 0.05, b + 0.05, q, q + w, y - 0.12, y + high, kerb, k); m.box(F, a - 0.05, b + 0.05, p - w, p, y - 0.12, y + high, kerb, k); m.box(F, a - 0.05, a + w - 0.05, q + w, p - w, y - 0.12, y + high, kerb, k); m.box(F, b - w + 0.05, b + 0.05, q + w, p - w, y - 0.12, y + high, kerb, k);
};
const pots = (m, list) => { if (m.level > 0) for (const [u, o, y, h, r, look] of list) { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[r * 1.05, y - 0.04], [r * 0.9, y + h * 0.75], [r * 1.15, y + h * 0.82], [r * 1.15, y + h * 0.94], [r, y + h], [r * 0.72, y + h], [r * 0.7, y + h - 0.12], [0.001, y + h - 0.12]], ...look }); } };

function hall(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, D = 1.38, BAYS = [[6.65, 10.07], [17.5, 20.68]], box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), list = (l) => (some ? l : []);
  // the front between and beside the bays, with the way out to the balcony; the walls of the bays; the east wall
  ashlar(m, f, { u0: WEST, u1: E, o: W, y0: FOOT, top: [[WEST, EAVE], [E, EAVE]], holes: list([win(12.9, 14.25, 12.1, 14.92, { split: [0.5], vent: [0.76, 0.76] }), win(12.6, 14.4, 8.2, 10.6, { split: [0.33, 0.67], vent: [0.8, 0.8, 0.8] }), win(15.3, 16.5, 9.0, 10.6, TALL), win(10.7, 11.7, 9.0, 10.6, TALL)]) }, { ...STONE, seed: 11 });
  for (const [i, [a, b]] of BAYS.entries()) {
    const k = i ? [[a + 0.62, a + 1.48], [b - 1.12, b - 0.24]] : [[a + 0.36, a + 1.26], [b - 1.26, b - 0.42]], face = k.flatMap(([p, q]) => [win(p, q, 12.93, 14.8, SASH, { make: 'sash', deep: 0.16 }), win(p, q, 9.1, 11.2, SASH, { make: 'sash', deep: 0.16 })]);
    ashlar(m, f, { u0: a, u1: b, o: D, y0: FOOT, top: [[a, 15.56], [b, 15.56]], holes: list(face) }, { ...STONE, tones: PALE, seed: 21 + i });
    for (const [u, way] of [[a, -1], [b, 1]]) cross(m, u, way, W, D, FOOT, 15.56, GRANITE, [[0.05, 0.86, 13.0, 14.78, LIGHT], [0.05, 0.87, 9.05, 10.9, LIGHT]], { ...STONE, seed: 31 + i * 2 + way });
    m.flat(f, [[a, D, 15.62], [b, D, 15.62], [b, W, 15.66], [a, W, 15.66]], [0, 0, 1], LEAD); if (some) { box(a - 0.09, b + 0.09, D - 0.3, D + 0.09, 15.54, 15.7, LEAD); box(a - 0.09, a + 0.2, W, D - 0.3, 15.54, 15.7, LEAD); box(b - 0.2, b + 0.09, W, D - 0.3, 15.54, 15.7, LEAD); }
    if (fine) for (const [p, q] of k) for (const y of [12.93, 9.1]) box(p - 0.08, q + 0.08, D - 0.1, D + 0.06, y - 0.13, y, of('concrete', 0xb3a895));
  }
  const g = cross(m, E, 1, B, W, FOOT, EAVE, GRANITE, [[-3.21, -1.97, 13.18, 15.04, TALL], [-8.56, -7.58, 13.06, 14.71, TALL], [-2.83, -1.28, 9.05, 11.23, TALL], [-6.14, -5.21, 12.22, 14.35, 'door', { leaf: 'half', step: false }]], { ...STONE, seed: 5 });
  if (fine) for (const [p, q, y] of [[1.97, 3.21, 13.18], [7.58, 8.56, 13.06], [1.28, 2.83, 9.05]]) m.box(g, p - 0.06, q + 0.06, -0.08, 0.06, y - 0.1, y, WHITE, { under: true });
  // at its foot a rendered face with an arched way in between two narrow lights, a landing over it and a steel stair down to the garden
  if (some) {
    const face = 0.5, h = facing(E + face, 1), c = 7.65, r = 0.9, spring = 10.12, n = fine ? 10 : 4, arc = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [c + Math.cos(a) * r, spring + Math.sin(a) * 0.8]; });
    m.wall(h, { u0: 5.3, u1: 9.5, y0: FOOT, top: [[5.3, 11.36], [9.5, 11.36]], look: CONCRETE, holes: [{ u0: c - r, u1: c + r, y0: FOOT, y1: 10.92, style: null, sill: false, deep: face - 0.01 }, win(5.62, 6.05, 9.25, 10.32, 'one'), win(8.72, 9.22, 9.25, 10.32, 'one')] });
    for (let i = 0; i < n; i++) { const [p, q] = [arc[i], arc[i + 1]]; m.flat(h, [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 0, 10.92], [p[0], 0, 10.92]], [0, 1, 0], CONCRETE); m.flat(h, [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], -face, q[1]], [p[0], -face, p[1]]], [0, 0, -1], CONCRETE); }
    m.flat(g, [[c - r, 0.012, FOOT], [c + r, 0.012, FOOT], [c + r, 0.012, 10.92], [c - r, 0.012, 10.92]], [0, 1, 0], DARK); m.box(g, 5.3, 9.5, 0, face + 0.04, 11.36, 11.46, CONCRETE, { under: true });
    const y0 = 12.18; m.box(g, 4.7, 6.7, 0, 1.0, y0 - 0.1, y0, STEEL, { under: true }); if (fine) { const bar = (a, b, k = 0.018) => m.mesh.bar(g.at(...a), g.at(...b), k, STEEL, near ? 7 : 4), foot = 0.6, rise = (y0 - 8.4) / (4.7 - foot);
      for (const u of [4.75, 5.4, 6.05, 6.65]) bar([u, 0.96, y0], [u, 0.96, y0 + 1.0]); for (const y of [0.5, 1.0]) { bar([4.75, 0.96, y0 + y], [6.65, 0.96, y0 + y]); bar([6.65, 0.05, y0 + y], [6.65, 0.96, y0 + y]); for (const o of [0.1, 0.96]) bar([foot, o, 8.4 + y], [4.7, o, y0 + y]); }
      for (const o of [0.1, 0.96]) { m.flat(g, [[foot, o, 8.3], [4.7, o, y0 - 0.12], [4.7, o, y0 + 0.06], [foot, o, 8.5]], [0, 1, 0], STEEL); m.flat(g, [[foot, o, 8.3], [4.7, o, y0 - 0.12], [4.7, o, y0 + 0.06], [foot, o, 8.5]], [0, -1, 0], STEEL); bar([foot, o, 8.0], [foot, o, 9.4]); bar([2.7, o, 8.0], [2.7, o, 8.4 + (2.7 - foot) * rise + 1]); }
      for (let i = 0; i < 20; i++) { const u = foot + ((4.7 - foot) * (i + 0.5)) / 20; m.box(g, u - 0.12, u + 0.12, 0.1, 0.96, 8.4 + (u - foot) * rise - 0.02, 8.4 + (u - foot) * rise + 0.02, STEEL, { under: true, back: true }); } for (const o of [0.1, 0.96]) bar([6.65, o, 11.46], [6.65, o, y0]); }
  }
  // the slates, hipped at both ends, with red tiles along the top
  m.roof(f, { u0: 5.15, u1: E + 0.19, mid: MID, ridge: TOP, front: [W, EAVE], back: [B, EAVE], cover: SLATE, eaves: 0.19, spout: BLACK, tiles: RED, hip: { left: 4.85, right: 5.33 } });
  rear(m, B, 8.6, E, 10.6, EAVE, GRANITE); m.wall(facing(WEST, -1), { u0: B, u1: W, y0: FLAT - 0.1, top: [[B, EAVE], [MID, 16.6], [W, EAVE]], look: GRANITE });
  for (const [i, c] of [8.85, 13.35, 17.6].entries()) hippedDormer(m, f, -0.9, { a0: c - 0.8, a1: c + 0.8, u0: c - 0.8, u1: c + 0.8, y0: 16.58, step: 16.7, eave: 18.0, rise: 0.62, glass: [c - 0.52, c + 0.52, 16.92, 17.82], roof: slope, look: WHITE, cheeks: HUNG, cover: SLATE, cap: RED, style: { split: [0.5], vent: [i === 2 ? 0.62 : 0.62, 0.62] } });
  if (some) for (const [u, k] of [[9.3, 0.46], [11.1, 0.42], [13.3, 0.42]]) m.skylight(f, { u0: u, u1: u + 0.62, mid: MID, ridge: TOP, o: B, y: EAVE, from: k, to: k + 0.17 });
  // white pipes at its corners
  if (fine) { m.pipe(f, 22.13, W, 8.0, 15.9, WHITE); m.pipe(g, 9.9, 0, 8.4, 15.9, BLACK); }
  // the balcony between the bays: white balusters on a slab
  { const a = 11, b = 17.48, o = 1.24, y = 12.06; box(a, b, W, o, y - 0.16, y, of('concrete', 0xc9c5ba)); if (some) { box(a, b, o - 0.1, o, 12.98, 13.07, WHITE); box(a, a + 0.1, W, o - 0.1, 12.98, 13.07, WHITE); box(a, b, o - 0.09, o - 0.01, y + 0.06, y + 0.13, WHITE); } if (fine) { for (const u of [a, 13.1, 15.2, b - 0.1]) box(u, u + 0.1, o - 0.1, o, y, 13.07, WHITE); for (let u = a + 0.2; u < b - 0.12; u += 0.125) box(u, u + 0.045, o - 0.075, o - 0.03, y + 0.1, 12.99, WHITE, { back: true }); for (let q = W + 0.12; q < o - 0.12; q += 0.125) box(a + 0.03, a + 0.075, q, q + 0.045, y, 12.99, WHITE, { back: true }); } for (const u of [11.1, 14.2]) if (some) box(u, u + 0.16, o - 0.2, o - 0.04, FOOT, y - 0.16, WHITE); }
}

// The stacks: the great one with its flue, its window and its flagstaff; and the small ones.
function stacks(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, [a, b, p, q] = [5.5, 8.62, -10.25, -7.05], top = 20.62, box = (u, v, o, w, y, z, look, more) => m.box(f, u, v, o, w, y, z, look, { under: true, ...more }), brick = { ...STONE, tones: SMOKED, high: [0.16, 0.24], long: [0.24, 0.6], joint: 0.005 };
  const look = of('rubble', 0x877c70); ashlar(m, f, { u0: a, u1: b, o: q, y0: 16.4, top: [[a, top], [b, top]] }, { ...brick, look, seed: 71 }); cross(m, b, 1, p, q, 15.9, top, look, [], { ...brick, look, seed: 73 }); cross(m, a, -1, p, q, 11.1, top, look, [], { ...brick, look, seed: 75 });
  ashlar(m, f.back(0, 0), { u0: -b, u1: -a, o: -p, y0: 11.1, top: [[-b, top], [-a, top]], holes: some ? [win(-7.05, -6.3, 17.4, 18.12, 'pair')] : [] }, { ...brick, look, seed: 77 });
  const ring = (g, y, z, k) => m.box(f, a - g, b + g, p - g, q + g, y, z, k, { under: true, back: true }); if (some) { ring(0.05, 20.3, 20.42, look); ring(0.12, top - 0.06, 20.78, look); } ring(some ? 0.2 : 0.1, 20.78, 20.95, CAP);
  if (some) m.mesh.bar(f.at(7.0, -9.3, 20.9), f.at(7.0, -9.3, 24.3), 0.04, WHITE, fine ? 8 : 4);
  if (some) { box(a - 0.62, a - 0.1, -8.95, -8.35, 17.2, 20.65, STEEL, { back: true }); box(a - 0.62, a - 0.1, -10.75, -8.95, 17.2, 17.72, STEEL, { back: true }); box(a - 0.62, a - 0.1, -10.75, -10.2, 16.0, 17.2, STEEL, { back: true }); if (fine) { for (const y of [18.3, 19.5]) box(a - 0.65, a - 0.07, -8.98, -8.32, y, y + 0.05, STEEL, { back: true }); m.mesh.bar(f.at(5.75, p - 0.08, 17.4), f.at(5.75, p - 0.08, 19.4), 0.04, gloss(0x6d7074, 'grey'), 6); } }
  // a low one with two red pots at the west end of the ridge, one on the east eaves, one at the north-east corner
  const small = (u0, u1, o0, o1, y0, y1, k, cap) => { if (fine) { ashlar(m, f, { u0, u1, o: o1, y0, top: [[u0, y1], [u1, y1]] }, { ...brick, tones: k, look: GRANITE, seed: u0 }); cross(m, u1, 1, o0, o1, y0, y1, GRANITE, [], { ...brick, tones: k, seed: u1 }); m.box(f, u0 + 0.01, u1 - 0.01, o0, o1 - 0.01, y0, y1, GRANITE, { back: true }); } else m.box(f, u0, u1, o0, o1, y0, y1, GRANITE, { back: true }); if (some) box(u0 - 0.05, u1 + 0.05, o0 - 0.05, o1 + 0.05, y1, y1 + 0.09, cap, { back: true }); };
  if (some) { small(9.05, 9.6, -5.75, -5.0, 18.2, 19.25, PALE, CAP); pots(m, [[9.32, -5.2, 19.33, 0.5, 0.11, POT], [9.32, -5.55, 19.33, 0.5, 0.11, POT]]); small(21.45, 22.0, -5.32, -4.76, 15.6, 18.05, PALE, CAP); pots(m, [[21.72, -5.04, 18.13, 0.36, 0.12, POT]]); }
  small(19.55, 20.1, -10.02, -9.2, 15.6, 18.75, PALE, CAP); if (some) pots(m, [[19.82, -9.42, 18.83, 0.5, 0.12, POT], [19.82, -9.8, 18.83, 0.42, 0.11, of('concrete', 0xd9d3c6)]]);
}

// What is built on behind and beside it.
function wings(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  // the flat-roofed block at the west end, white and cream
  const two = [[-2.9, -1.4, 13.3, 14.9], [-2.9, -1.4, 9.4, 11.0], [-7.2, -6.2, 13.3, 14.9], [-7.2, -6.2, 9.4, 11.0]]; m.wall(f, { u0: -0.05, u1: WEST, o: W, y0: FOOT, top: [[-0.05, FLAT], [WEST, FLAT]], look: CREAM, holes: some ? [win(0.9, 2.1, 13.2, 14.9), win(3.4, 4.6, 13.2, 14.9), win(0.9, 2.1, 9.1, 10.9), win(3.4, 4.6, 9.1, 10.9)] : [] });
  cross(m, -0.05, -1, -10.6, W, FOOT, FLAT, CREAM, two); rear(m, -10.6, -0.05, WEST, 11.0, FLAT, CHALK); cross(m, WEST, 1, -10.6, B, 11.0, FLAT, CHALK); lid(m, -0.05, WEST, W, -10.6, FLAT, FELT, of('concrete', 0xd8d6cd), 0.16);
  // the low flat rooms behind that, and the arm that runs on north
  rear(m, -19.5, 4.2, 9, FOOT, 11.15, CHALK, [[5.4, 6.6, 8.9, 10.2]]); cross(m, 0, -1, -29.7, -10.6, FOOT, 11.15, CHALK, [[-27.6, -26.4, 8.7, 10]]); cross(m, 4.2, 1, -29.7, -19.5, FOOT, 11.05, CHALK, [[-22.5, -21.3, 9.0, 10.3], [-26.8, -25.6, 9.0, 10.3]]); rear(m, -29.7, 0, 4.2, FOOT, 11.05, CHALK, [[1.4, 2.6, 8.8, 10.1]]); lid(m, 0, 9, -10.2, -19.5, 11.15, FELT, null); lid(m, 0, 4.2, -19.5, -29.7, 11.05, FELT, of('concrete', 0xcfcdc4), 0.06);
  // the link: three windows over the yard, a pale roof with a white kerb where it meets the wing
  const pane = (o, y0 = 11.75, y1 = 12.85, w = 0.74) => [o - w / 2, o + w / 2, y0, y1]; cross(m, 20.6, 1, -17.5, B, 10.7, 13.8, GREEN, [-12.7, -15.0, -16.6].map((o) => pane(o))); cross(m, 9, -1, -17.5, B, 11.1, 13.7, GREEN, [-12.5, -15.2].map((o) => pane(o))); lid(m, 9, 20.6, B, -17.5, 13.76, FELT, null); if (some) { box(20.5, 20.68, -17.5, B, 13.68, 13.84, of('concrete', 0x7d7b74)); box(9, 20.6, -17.5, -17.2, 13.76, 13.98, LEAD); }
  // the long wing: brown tiles, brown boards in the gable over the link, two rows of windows to the road
  const [a, b, p, q, eave, ridge] = [9, 20.7, -33.4, -17.5, 13.55, 16.45], c = (a + b) / 2, k = (ridge - eave) / (c - a), up = [-18.85, -20.45, -22.8, -24.35, -26.7, -30.6, -32.15];
  cross(m, b, 1, p, q, FOOT, eave, GREEN, [...up.map((o) => pane(o, 11.68, 12.72, 0.78)), ...[-24.3, -28.3, -32.05].map((o) => pane(o, 8.95, 10.05, 0.7)), [-23.1, -22.35, 8.95, 10.05, { split: [0.5], grid: [1, 3] }], [-30.75, -30.2, 8.9, 9.95, { split: [], grid: [1, 2] }], [-27.0, -26.2, 8.0, 10.05, 'door', { leaf: 'half', step: false }]]);
  cross(m, a, -1, p, q, FOOT, eave, CREAM, [-32.3, -29.9, -26.4, -24.0, -21.2].flatMap((o) => [pane(o, 11.68, 12.72, 0.85), pane(o, 9.0, 10.1, 0.85)]));
  const g = F.back(0, 0); m.wall(g, { u0: -b, u1: -a, o: -p, y0: FOOT, top: [[-b, eave], [-c, ridge], [-a, eave]], look: of('render', 0xd9d2c2) }); m.wall(f, { u0: a, u1: b, o: q, y0: 13.6, top: [[a, eave], [c, ridge], [b, eave]], look: BOARD }); m.wall(f, { u0: 20.6, u1: b, o: q, y0: 10.7, top: [[20.6, eave], [b, eave]], look: GREEN });
  if (some) { box(16.1, 16.24, q, q + 0.05, 13.95, ridge - (16.24 - c) * k, of('boards', 0xc9c2b2)); box(15.05, 15.2, q, q + 0.05, 13.95, ridge - (15.2 - c) * k, of('boards', 0x33291f)); }
  for (const [s, u] of [[-1, a], [1, b]]) { const v = u + s * 0.2, y = eave - 0.2 * k; m.flat(f, [[c, p - 0.12, ridge + 0.08], [c, q + 0.14, ridge + 0.08], [v, q + 0.14, y + 0.08], [v, p - 0.12, y + 0.08]], [s * k, 0, 1], { ...TILE, whole: true }); if (some) { for (const [o, w] of [[p - 0.12, -1], [q + 0.14, 1]]) m.flat(f, [[c, o, ridge + 0.09], [v, o, y + 0.09], [v, o, y - 0.09], [c, o, ridge - 0.09]], [0, w, 0], WHITE); m.flat(f, [[v, p - 0.12, y], [v, q + 0.14, y], [u, q + 0.14, eave], [u, p - 0.12, eave]], [0, 0, -1], BROWN); }
    if (fine) { const h = facing(v, s), e = [at(h, v, p - 0.1), at(h, v, q + 0.12)].sort((x, z) => x - z); gutter(m, h, e[0], e[1], 0, y + 0.03, WHITE); } }
  if (some) m.mesh.bar(f.at(c, p - 0.12, ridge + 0.08), f.at(c, q + 0.14, ridge + 0.08), 0.1, of('concrete', 0x7a6242), fine ? 8 : 4);
  if (fine) m.pipe(facing(b, 1), 29.0, 0, 8.6, eave - 0.1, WHITE);
  // the low end by the road, its flat roof edged with brown boards
  const [d, e, r, t, h] = [12.9, 23.55, -36.4, -33.0, 13.1]; m.wall(f, { u0: b, u1: e, o: t, y0: FOOT, top: [[b, h], [e, h]], look: CREAM }); cross(m, e, 1, r, t, FOOT, h, GREEN, [[-35.5, -34.6, 11.6, 12.55, { split: [0.5] }]]); rear(m, r, d, e, FOOT, h, CHALK, [[15, 16.2, 11.4, 12.5], [19, 20.2, 11.4, 12.5]]); cross(m, d, -1, r, p, FOOT, h, CHALK);
  const v = [d - 0.4, e + 0.5, r - 0.4, t + 0.3]; m.flat(f, [[v[0], v[3], 13.66], [v[1], v[3], 13.66], [v[1], v[2], 13.6], [v[0], v[2], 13.6]], [0, 0, 1], of('concrete', 0x6b5f5a)); m.flat(f, [[v[0], v[3], h], [v[1], v[3], h], [v[1], v[2], h], [v[0], v[2], h]], [0, 0, -1], WHITE); m.flat(f, [[b, v[3], h - 0.1], [v[1], v[3], h - 0.1], [v[1], v[3], 13.66], [b, v[3], 13.66]], [0, 1, 0], BROWN); m.flat(f, [[v[1], v[3], h - 0.1], [v[1], v[2], h - 0.1], [v[1], v[2], 13.6], [v[1], v[3], 13.66]], [1, 0, 0], BROWN); m.flat(f, [[v[0], v[2], h - 0.1], [v[1], v[2], h - 0.1], [v[1], v[2], 13.6], [v[0], v[2], 13.6]], [0, -1, 0], BROWN);
  if (some) m.box(facing(e, 1), 34.9, 35.7, 0, 0.04, 10.0, 11.05, gloss(0x7fa4cc, 'blue'));
  // the flat room in the angle of the link, dark brick, and the clear sheets sloping from it to the road
  const [x0, x1, z0, z1, y] = [20.7, 23.5, -17.3, B, 10.85]; cross(m, x1, 1, z0, z1, FOOT, y, BRICK, [[-13.6, -12.6, 9.2, 10.3]]); m.wall(f, { u0: E, u1: x1, o: z1, y0: FOOT, top: [[E, y], [x1, y]], look: BRICK }); rear(m, z0, x0, x1, FOOT, y, BRICK); lid(m, x0, x1, z1, z0, y, of('concrete', 0x747b84), CONCRETE, 0.08);
  if (some) { const s = [[x1, -10.2, 10.6], [x1, -14.2, 10.6], [25.0, -14.2, 9.95], [25.0, -10.2, 9.95]]; m.flat(f, s, [0.4, 0, 1], SHEET); m.flat(f, s, [-0.4, 0, -1], SHEET); if (fine) for (let i = 0; i <= 8; i++) { const o = -10.2 - i * 0.5; m.mesh.bar(f.at(x1, o, 10.63), f.at(25.0, o, 9.98), 0.02, WHITE, 5); } for (const o of [-10.2, -14.2]) box(24.92, 25.0, o - 0.04, o + 0.04, FOOT + 1, 9.95, WHITE, { back: true }); }
}

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
export const MARYS_HALL = { 232776785: by((m) => { hall(m); stacks(m); wings(m); if (m.level > 1 && gardens.maryshall) plant(m.mesh, gardens.maryshall, m.level); }) };
