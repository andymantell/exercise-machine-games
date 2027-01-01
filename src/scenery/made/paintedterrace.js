// Three houses of a painted terrace in Hugh Town, one roof over all: Tean, blue (P1393 from over its garden, P1386), Armorel, pink (P1369), and Parkside, cream (P1386, P1387).
// Four cameras and the front were solved together, with the ridge, the ends and the pavement of the laser survey: lines fall within 2 or 3 pixels, and what two photographs show agrees within
// 0.15 m. u runs along the front from the join of the blue house and the pink, o out from it to the road; heights are above mean sea level.
// Judged: everything behind (its shape is the survey's, its openings made up), the blue garden west of the door, and the rooms. The palm is as in P1386 and P1387; in P1369, which is
// later, only its bare trunk stands.
import gardens from './gardens.gen.js';
import { plant } from '../garden.js';
import { PAINTS, block, chance, cobble, tub } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';

export const F = new Frame(347.9, -544.9, 0.9951, -0.0989), RIDGE = 10.1, MID = -2.17, EAVE = 8.08, BACK = -4.2, FALL = (RIDGE - EAVE) / -MID, REAR = RIDGE - FALL * (MID - BACK), FOOT = 3.3;
const paint = (hex, layer = LAYER.render) => ({ layer, color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) }), mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const SKY = paint(0xcadfff), PINK = paint(0xf9e0e2), CREAM = paint(0xf8f0d2), WHITE = gloss(0xf3f3f0), PLASTIC = gloss(0xc3c7c9), BOARD = gloss(0xb9babb), STONE = paint(0x554b40, LAYER.squared), SLATE = paint(0x4a4c50, LAYER.slate), SILL = paint(0x55524c, LAYER.concrete), PALE = paint(0xc4bfb2, LAYER.concrete);
const FELT = paint(0x77787a, LAYER.concrete), RED = paint(0x6b3023, LAYER.concrete), LICHEN = paint(0x615c4f, LAYER.squared), RUST = paint(0x635647, LAYER.squared), TAR = gloss(0x1b1c1e, 'black'), BRASS = gloss(0xb99b52, 'varnish'), EARTH = paint(0x4b4033, LAYER.concrete), CONCRETE = paint(0xa9a49a, LAYER.concrete), COPE = paint(0xf1eedd), ROCKS = [0x74685a, 0x62594e, 0x84735f, 0x756350, 0x6b6157].map((c) => paint(c, LAYER.concrete)), GREY = [0x7b7973, 0x6b6b67, 0x88857d, 0x73706a].map((c) => paint(c, LAYER.concrete)), FLAG = [0x3b414c, 0x343a45, 0x454b57, 0x30353f, 0x40454f].map((c) => paint(c, LAYER.slate));
const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
const where = ([x, , z]) => [(x - F.x) * F.t[0] + (z - F.z) * F.t[1], (x - F.x) * F.n[0] + (z - F.z) * F.n[1]];

// Evergreen and Pelistry (evergreen.js) go on with this terrace to the west, in the same frame.
// A sash window with its box showing white round it. panes: across, one row to a sash.
export const sash = (u0, u1, y0, y1, panes, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [panes, 2], ...more?.style }, make: 'sash', paint: WHITE, frame: 0.12, deep: 0.17, ajar: false, sill: false, ...more, ...(more?.style && { style: { split: [], grid: [panes, 2], ...more.style } }) });

// The front wall and the roof over it. slates: a colour, or how it changes from place to place.
function shell(m, { u0, u1, wall, holes, slates, tiles }) {
  const cover = { layer: LAYER.slate, color: slates[0], stain: (p) => { const [u, o] = where(p), d = Math.min(1, Math.max(0, (o - MID) / -MID)); return o < MID ? slates[0] : slates[1](u, d, chance(Math.round(u * 3.4) * 3.1 + Math.round(d * 8) * 7.7)); } };
  m.wall(F, { u0, u1, y0: FOOT, top: [[u0, EAVE], [u1, EAVE]], look: wall, holes });
  m.roof(F, { u0, u1, mid: MID, ridge: RIDGE, front: [0, EAVE], cover, eaves: 0.2, spout: PLASTIC, tiles }); m.roof(F, { u0, u1, mid: MID, ridge: RIDGE, back: [BACK, REAR], cover: { layer: LAYER.slate, color: slates[0] }, eaves: 0, gutter: false, tiles: null });
}
// Behind: a wall at `o1` under slates that run on down from the house's back, or a block under a flat felt roof at `h`.
function lean(m, u0, u1, y0, o1, y1, wall, holes = []) {
  const b = F.back(0, 0); m.wall(b, { u0: -u1, u1: -u0, o: -o1, y0: FOOT, top: [[-u1, y1], [-u0, y1]], look: wall, holes: holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) });
  for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(F, [[u, BACK, FOOT], [u, o1, FOOT], [u, o1, y1], [u, BACK, y0]], [s, 0, 0], wall);
  const k = (y0 - y1) / (BACK - o1), e = 0.15; m.flat(F, [[u0, BACK + 0.05, y0 + 0.05 + k * 0.05], [u1, BACK + 0.05, y0 + 0.05 + k * 0.05], [u1, o1 - e, y1 + 0.05 - k * e], [u0, o1 - e, y1 + 0.05 - k * e]], [0, -k, 1], SLATE);
  if (m.level > 0) m.box(F, u0, u1, o1 - e - 0.1, o1 - e, y1 - k * e - 0.07, y1 - k * e + 0.04, PLASTIC, { under: true, back: true });
}
function flatBlock(m, u0, u1, o0, o1, h, wall, holes = []) {
  const b = F.back(0, 0); m.wall(b, { u0: -u1, u1: -u0, o: -o0, y0: FOOT, top: [[-u1, h], [-u0, h]], look: wall, holes: holes.map((w) => ({ ...w, u0: -w.u1, u1: -w.u0 })) });
  m.wall(F.across(u0, 0, -1), { u0: o0, u1: o1, y0: FOOT, top: [[o0, h], [o1, h]], look: wall }); m.wall(F.across(u1, 0, 1), { u0: -o1, u1: -o0, y0: FOOT, top: [[-o1, h], [-o0, h]], look: wall }); if (h > REAR) m.wall(F, { u0, u1, o: o1, y0: REAR - 0.6, top: [[u0, h], [u1, h]], look: wall });
  m.box(F, u0 - 0.05, u1 + 0.05, o0 - 0.05, o1 + 0.02, h - 0.02, h + 0.12, WHITE, { under: true, back: true }); m.flat(F, [[u0, o0, h + 0.126], [u1, o0, h + 0.126], [u1, o1, h + 0.126], [u0, o1, h + 0.126]], [0, 0, 1], FELT);
}
// A stack of bare cement: its shaft, a thin course standing out, more shaft, and a top that slopes in to its pots.
export function stack(m, u0, u1, o0, o1, { band, top, look, inn = 0.14, rise = 0.1 }) {
  const B = (g, y0, y1, l = look, way) => block(m, F, u0 - g, u1 + g, o0 - g, o1 + g, y0, y1, l, { c: 0.02, back: true, ...(way && { way }) }); B(0, 9.2, band); if (m.level > 1) B(0.045, band, band + 0.05); B(0, band + 0.05, top);
  const cu = (u0 + u1) / 2, co = (o0 + o1) / 2; B(0, top, top + rise, look, ([u, o, y]) => { const t = 1 - (inn * 2 * (y - top)) / rise / 0.6; return [cu + (u - cu) * t, co + (o - co) * Math.min(1, t + 0.15), y]; });
}
export const pot = (m, u, o, y, h, r, look) => { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 1 ? 14 : 6, rings: [[r * 1.05, y], [r * 0.95, y + h * 0.75], [r * 1.15, y + h * 0.82], [r * 1.12, y + h], [r * 0.75, y + h], [r * 0.7, y + h - 0.08], [0.001, y + h - 0.08]], ...look }); };
const board = (m, u0, u1, look) => { if (m.level > 0) m.box(F, u0, u1, 0, 0.07, 7.85, 7.94, look, { under: true }); }; // under the gutter
const ledge = (m, u0, u1, y, look, out = 0.06, high = 0.045) => { if (m.level > 1) m.box(F, u0, u1, -0.17, out, y - high, y, look, { under: true }); };
// The front gardens' outer edge, which draws nearer the houses from left to right.
const edge = (u) => 2.07 - (u - 7.1) * 0.08;

// Tean. Its left end is cut where the map has the next house begin, 1 m short of where P1386 puts the join.
function tean(m) {
  const fine = m.level > 1, u0 = -9.65, u1 = -0.1, w = (a, b, y0, y1) => sash(a, b, y0, y1, 2, { deep: 0.13, frame: 0.13 }), SKYSILL = paint(0xd5e1f2), old = lin(0x35322f), low = 4.07;
  const holes = [w(-7.77, -6.89, 6.49, 7.55), w(-5.6, -4.73, 6.49, 7.55), w(-3.34, -2.47, 6.49, 7.57), w(-7.8, -6.93, 4.5, 5.75), w(-3.35, -2.48, 4.45, 5.73), { u0: -5.6, u1: -4.74, y0: 4.1, y1: 5.83, style: 'door', leaf: 'slit', boarded: true, pane: [0.19, 1.11, 1.44], lock: 'left', step: false, paint: gloss(0x5c1512, 'red'), frame: gloss(0x521210, 'red'), deep: 0.13, sill: false }];
  // slates old and brown, pale with cement for the first half metre under the stack at the join
  shell(m, { u0, u1, wall: SKY, holes, tiles: paint(0x5f4336, LAYER.concrete), slates: [old, (u, d, q) => (u > -2.6 && d < 0.22 ? lin(0xc2baa8) : mix(old, lin(0x4a463d), q * 0.6))] });
  board(m, u0, u1, BOARD);
  if (fine) {
    for (const h of holes.slice(0, 3)) ledge(m, h.u0 - 0.07, h.u1 + 0.07, h.y0, SKYSILL, 0.07, 0.05); for (const h of holes.slice(3, 5)) { ledge(m, h.u0 - 0.06, h.u1 + 0.05, h.y0, paint(0xa19a88, LAYER.concrete), 0.09, 0.07); }
    for (const h of holes.slice(3)) m.box(F, h.u0 - 0.1, h.u1 + 0.12, -0.01, 0.09, h.y1 + 0.01, h.y1 + 0.055, SKYSILL, { under: true }); // a drip board over each lower opening
    for (const h of holes.slice(0, 5)) for (const [u, s] of [[h.u0 + 0.002, 1], [h.u1 - 0.002, -1]]) m.flat(F, [[u, 0.001, h.y0], [u, -0.13, h.y0], [u, -0.13, h.y1], [u, 0.001, h.y1]], [s, 0, 0], WHITE); // the sides of the openings are white
    m.box(F, -5.66, -4.68, -0.13, 0.1, low - 0.04, 4.11, gloss(0x5b2018, 'red')); // its wooden threshold
  }
  stack(m, -9.6, -8.75, -3.2, -2.3, { band: 10.55, top: 11.05, look: paint(0x77726a, LAYER.concrete) }); if (m.level > 0) pot(m, -9.18, -2.75, 11.1, 0.34, 0.12, paint(0x5a4038, LAYER.concrete));
  // the tall flat-roofed block behind, higher than the ridge, and lower ones beyond it
  const pane = (a, b, y0, y1) => ({ u0: a, u1: b, y0, y1, style: 'pair', make: 'casement', paint: WHITE, deep: 0.08, ajar: false, sill: false });
  flatBlock(m, -8.0, -0.05, -9.9, -4.5, 10.7, WHITEWASH, [pane(-2.6, -1.4, 8.6, 9.8), pane(-2.6, -1.4, 6.1, 7.3)]); flatBlock(m, -7.4, -3.3, -11.6, -9.9, 10.7, WHITEWASH, [pane(-6.6, -5.2, 8.6, 9.8), pane(-6.6, -5.2, 6.1, 7.3)]); flatBlock(m, -6.6, -1.7, -18.3, -11.6, 7.2, WHITEWASH, [pane(-5.6, -4.2, 4.9, 6.2)]);
  lean(m, -9.6, -8.0, 8.2, -4.9, 7.75, SKY);
  if (m.level === 0) return;

  // the garden: slates laid in courses with pale joints; a bank of boulders set upright along the road with leaves between, and rubble holding up the pink garden
  const near = 2.05, out = (u) => edge(u) + 0.28; m.flat(F, [[u0, -0.02, low], [-0.5, -0.02, low], [-0.45, near, low], [u0, near, low]], [0, 0, 1], paint(0x6e7276, LAYER.concrete));
  m.flat(F, [[u0, near - 0.1, low + 0.06], [-0.45, near - 0.1, low + 0.06], [-0.45, out(-0.45), 3.98], [u0, out(u0), 4.05]], [0, 0.1, 1], EARTH); m.flat(F, [[u0, out(u0), 3.4], [-0.45, out(-0.45), 3.4], [-0.45, out(-0.45), 3.98], [u0, out(u0), 4.05]], [0, 1, 0], EARTH);
  if (!fine) { for (let u = u0 + 0.3; u < -0.6; u += 0.85) cobble(m, F, u, out(u) - 0.25, 4.05, [0.6, 0.5, 0.7], 0.2, u * 5, GREY[Math.abs(Math.round(u * 3)) % 4]); return; }
  for (let r = 0, o = 0.02; o < near - 0.05; r++) { const d = [0.15, 0.2, 0.13, 0.22, 0.17][r % 5]; for (let u = u0 + 0.01, i = 0; u < -0.55; i++) { const l = 0.2 + 0.24 * chance(r * 13.1 + i * 2.7), e = Math.min(-0.5, u + l), z = low + 0.004 + 0.004 * chance(r + i * 3), g = 0.006; m.flat(F, [[u + g, o + g, z], [e - g, o + g, z], [e - g, Math.min(near, o + d) - g, z], [u + g, Math.min(near, o + d) - g, z]], [0, 0, 1], FLAG[Math.floor(chance(r * 5.3 + i * 1.9) * 5)]); u += l; } o += d; }
  for (let i = 0, u = u0 + 0.35; u < -0.6; i++) { const q = chance(i * 4.3 + 2), l = 0.34 + 0.26 * q; cobble(m, F, u, out(u) - 0.28 + 0.12 * (chance(i * 7) - 0.5), 4.02, [l, 0.62, 0.72 + 0.2 * chance(i * 3.3)], 0.35 * (q - 0.5), i * 3 + 1, GREY[i % 4]); u += l + 0.3 + 0.28 * chance(i * 9.1); }
  for (let row = 0; row < 3; row++) for (let o = 0.25 + 0.1 * row, i = 0; o < out(0) - 0.15; i++) { const l = 0.24 + 0.16 * chance(i * 3.7 + row * 5); cobble(m, F, -0.46 + 0.05 * row, o + l / 2, low + 0.05 + row * 0.15, [l * 1.1, 0.3, 0.2], Math.PI / 2 + 0.2 * (chance(i) - 0.5), i * 5 + row, ROCKS[(i * 2 + row) % 5]); o += l; }
  const at = (u, o) => { const [x, , z] = F.at(u, o, 0); return [x, z]; }, turn = (a, b) => Math.atan2(F.t[1] * a + F.n[1] * b, F.t[0] * a + F.n[0] * b), black = gloss(0x1d1e20, 'black');
  tub(m, F, -6.1, 0.42, low, 0.5, black); tub(m, F, -0.85, 0.42, low, 0.4, black); m.box(F, -6.62, -6.12, 0.72, 0.92, low, low + 0.16, gloss(0x1f4a3c, 'green')); m.box(F, -6.08, -5.72, 0.62, 0.76, low, low + 0.11, paint(0xb0683c, LAYER.concrete)); tub(m, F, -5.86, 0.2, low, 0.2, black);
  plant(m.mesh, [['redbench', ...at(-1.68, 0.95), low, 1.28, turn(-0.324, 0.946)], ['shoots', ...at(-6.1, 0.42), low + 0.36, 0.95, 0], ['tuft', ...at(-6.05, 0.5), low + 0.38, 0.5, 0], ['flax', ...at(-0.85, 0.42), low + 0.3, 0.55, 0], ['daisies', ...at(-6.4, 0.82), low + 0.14, 0.24, 0], ['geranium', ...at(-5.86, 0.2), low + 0.14, 0.3, 0]], m.level, true);
}
const WHITEWASH = paint(0xeeeeea);

// Armorel: two panes to a light above, three below; a white stack at its left with a pot that ends in two drums, to draw in any wind.
function armorel(m) {
  const fine = m.level > 1, u0 = -0.1, u1 = 7.1, blue = lin(0x3f4246), three = (a, b, y0, y1, n) => sash(a, b, y0, y1, n, { style: { net: 'full' } });
  const holes = [three(0.98, 1.83, 6.75, 7.84, 2), three(2.83, 3.7, 6.75, 7.84, 2), three(4.82, 5.68, 6.75, 7.84, 2), three(0.95, 1.91, 4.8, 5.81, 3), three(4.76, 5.75, 4.77, 5.78, 3), { u0: 2.86, u1: 3.72, y0: 4.1, y1: 5.79, style: 'door', leaf: 'slit', pane: [0.18, 0.87, 1.27], step: false, lock: 'left', paint: gloss(0x33291f, 'brown'), frame: WHITE, deep: 0.17, sill: false }];
  shell(m, { u0, u1, wall: PINK, holes, tiles: paint(0x603a2f, LAYER.concrete), slates: [blue, (u, d, q) => { const pale = Math.max(0, 1 - Math.abs(u - 7.5 + d * 0.5) / 0.7) * (0.9 - 0.5 * d); return mix(mix(blue, lin(0x6d6647), d > 0.55 && u > 3.4 && q > 0.55 ? 0.4 : 0.1 * q), lin(0xc9cbc7), pale); }] });
  board(m, u0, u1, BOARD);
  if (m.level > 0) for (const [k, l] of [[0, PALE]]) block(m, F, u0 - 0.09, u0 + 0.05, 0, 1, 0.045, 0.09 + k, l, { way: ([u, s, y]) => [u, MID + s * (-MID + 0.18), RIDGE - FALL * s * (-MID + 0.18) + y] }); // cement down the join of the two roofs
  if (fine) {
    for (const h of holes.slice(0, 5)) ledge(m, h.u0 - 0.06, h.u1 + 0.05, h.y0, SILL, 0.05); m.box(F, 2.84, 3.74, -0.17, 0.05, 4.02, 4.1, WHITE, { under: true });
    m.box(F, 3.16, 3.42, -0.15, -0.13, 4.8, 4.84, BRASS, { under: true }); m.pipe(F, 0.15, 0, 4.05, 7.88, WHITE);
  }
  const [a, b, c, d] = [-0.63, 0.03, -2.85, -1.8], cu = (a + b) / 2, co = (c + d) / 2; block(m, F, a, b, c, d, 9.2, 10.78, WHITE_WASHED, { c: 0.02, back: true }); // the white stack, its shoulders drawn in
  block(m, F, a + 0.02, b - 0.02, c + 0.02, d - 0.02, 10.78, 11.14, WHITE_WASHED, { c: 0.05, back: true, way: ([u, o, y]) => { const t = 1 - 0.75 * Math.max(0, (y - 10.8) / 0.34) ** 1.6 * 0.6; return [cu + (u - cu) * t, co + (o - co) * t, y]; } });
  if (m.level > 0) {
    const n = fine ? 14 : 6, tube = (p, q, r) => m.mesh.bar(F.at(...p), F.at(...q), r, RED, n); tube([cu, co, 11.1], [cu, co, 12.2], 0.115); tube([cu - 0.1, co + 0.26, 12.18], [cu + 0.1, co - 0.26, 12.18], 0.1);
    for (const s of [1, -1]) { const [x, , z] = F.at(cu - 0.1 * s, co + 0.27 * s, 0); m.mesh.lathe({ x, z, sides: n, rings: [[0.001, 11.98], [0.1, 11.98], [0.1, 11.93], [0.125, 11.93], [0.125, 12.42], [0.1, 12.42], [0.1, 12.36], [0.001, 12.36]], ...RED }); }
  }
  const pane = (p, q, y0, y1) => ({ u0: p, u1: q, y0, y1, style: 'pair', make: 'casement', paint: WHITE, deep: 0.08, ajar: false, sill: false });
  flatBlock(m, 1.3, 7.02, -7.5, -4.1, 9.0, PINK, [pane(2.2, 3.4, 6.7, 7.8), pane(4.8, 6.0, 6.7, 7.8), pane(4.8, 6.0, 4.6, 5.8), { u0: 2.4, u1: 3.3, y0: 3.85, y1: 5.85, style: 'door', leaf: 'half', paint: WHITE, sill: false, deep: 0.08 }]); lean(m, 0, 1.3, 8.2, -7.0, 6.4, PINK);
  if (m.level === 0) return;

  // the garden: two beds held by low walls of beach stones, a concrete path between them down to the road, and the palm
  const out = (u) => edge(u) + 0.12, soil = 4.12;
  for (const [p, q] of [[-0.4, 2.82], [3.55, 7.08]]) { m.flat(F, [[p, 0, soil], [q, 0, soil], [q, out(q) - 0.2, soil - 0.06], [p, out(p) - 0.2, soil - 0.06]], [0, 0, 1], EARTH); m.flat(F, [[p, out(p) - 0.16, 3.4], [q, out(q) - 0.16, 3.4], [q, out(q) - 0.2, soil - 0.06], [p, out(p) - 0.2, soil - 0.06]], [0, 1, 0], EARTH); }
  for (const [u, s] of [[2.82, 1], [3.55, -1]]) m.flat(F, [[u, 0, 3.4], [u, out(u) - 0.18, 3.4], [u, out(u) - 0.18, soil - 0.06], [u, 0, soil]], [s, 0, 0], EARTH);
  m.flat(F, [[2.8, 0.75, 3.98], [3.57, 0.75, 3.98], [3.57, 2.5, 3.77], [2.8, 2.5, 3.77]], [0, 0.1, 1], CONCRETE); m.box(F, 2.78, 3.58, 0, 0.78, 3.7, 4.05, CONCRETE);
  if (fine) for (const [p, q] of [[-0.45, 2.85], [3.55, 7.0]]) for (let row = 0; row < 3; row++) for (let u = p + 0.08 * row, i = 0; u < q - 0.12; i++) { const l = Math.min(q - u, (row ? 0.26 : 0.32) + 0.2 * chance(i * 3.9 + row * 7 + p)); cobble(m, F, u + l / 2, out(u) - 0.14 - 0.04 * row, 3.8 + row * 0.155, [l * 1.08, 0.34, 0.23 + 0.05 * chance(i + row)], 0.25 * (chance(i * 5 + row) - 0.5) - 0.1, i * 7 + row + p, ROCKS[(i * 3 + row) % 5]); u += l * 0.97; }
  if (fine) for (const [u, o0] of [[2.86, 0.8], [3.5, 0.8]]) for (let o = o0, i = 0; o < 2.0; i++) { const l = 0.26 + 0.14 * chance(i * 3 + u); cobble(m, F, u, o + l / 2, 4.0 - 0.02 * i, [l * 1.1, 0.26, 0.26], Math.PI / 2, i * 5 + u, ROCKS[(i + 2) % 5]); o += l; }
  const bark = paint(0x6b6257, LAYER.rubble), trunk = [[6.49, 1.17, 3.9], [6.47, 1.17, 5.0], [6.5, 1.17, 6.1]], [x, , z] = F.at(6.52, 1.15, 0);
  for (let i = 1; i < 3; i++) m.mesh.bar(F.at(...trunk[i - 1]), F.at(...trunk[i]), 0.125 - 0.01 * i, bark, 9); if (fine) { m.mesh.bar(F.at(6.5, 1.17, 6.02), F.at(6.22, 1.3, 6.36), 0.07, bark, 7); m.mesh.bar(F.at(6.22, 1.3, 6.34), F.at(6.14, 1.33, 6.52), 0.06, bark, 7); }
  plant(m.mesh, [['mophead', x, z, 6.2, 1.3, Math.atan2(F.t[1], F.t[0]) - 0.3]], m.level, true);
}
const WHITE_WASHED = paint(0xf0f1f1);

// Parkside: three panes to a light, two in the middle, the upper sashes let down a hand; a hood on two brackets over the door.
function parkside(m) {
  const fine = m.level > 1, u0 = 7.1, u1 = 16.35, grey = lin(0x484e52), holes = [sash(9.02, 9.93, 6.46, 7.6, 3), sash(10.98, 11.73, 6.46, 7.6, 2), sash(13.05, 14.0, 6.44, 7.58, 3), sash(9.0, 9.92, 4.4, 5.5, 3), sash(13.06, 14.02, 4.36, 5.46, 3),
    { u0: 10.96, u1: 11.73, y0: 3.8, y1: 5.48, style: 'door', leaf: 'boards', straps: false, step: false, lock: 'left', paint: gloss(0x2c1a13, 'brown'), frame: gloss(0x281811, 'brown'), deep: 0.2, sill: false }];
  shell(m, { u0, u1, wall: CREAM, holes, tiles: paint(0x6f665a, LAYER.concrete), slates: [grey, (u, d, q) => { const pale = Math.max(Math.max(0, 1 - Math.abs(u - 7.8 + d * 0.5) / 0.7) * (0.9 - 0.45 * d), Math.max(0, 1 - Math.abs(u - 15.9) / 0.6) * (0.7 - 0.5 * d)); return mix(mix(grey, lin(0x6e674e), q > 0.6 ? 0.5 * q : 0.08), lin(0xc6cac8), pale); }] });
  board(m, u0, u1, gloss(0xc9c8b8));
  // the end by the lane, bare granite in great squared blocks
  const end = F.across(u1, 0, 1); m.wall(end, { u0: 0, u1: -BACK, y0: FOOT, top: [[0, EAVE], [-MID, RIDGE], [-BACK, REAR]], look: STONE });
  if (m.level > 0) for (const [o0, o1, y0, y1] of [[MID, 0.18, RIDGE, EAVE - 0.18 * FALL], [MID, BACK, RIDGE, REAR]]) m.flat(end, [[-o0, 0.02, y0 + 0.05], [-o1, 0.02, y1 + 0.05], [-o1, 0.02, y1 - 0.02], [-o0, 0.02, y0 - 0.02]], [0, 1, 0], PALE);
  if (fine) {
    for (const h of holes.slice(0, 5)) ledge(m, h.u0 - 0.08, h.u1 + 0.13, h.y0, SILL, 0.09, 0.04);
    m.pipe(F, 16.03, 0, 3.85, 7.7, WHITE); m.mesh.bar(F.at(16.03, 0.07, 7.68), F.at(16.16, 0.2, 7.86), 0.036, WHITE, 8);
    m.box(F, 11.22, 11.48, -0.18, -0.16, 4.52, 4.58, BRASS, { under: true });
  }
  if (m.level > 0) { // the hood
    m.box(F, 10.66, 12.05, 0, 0.4, 5.98, 6.02, paint(0x7e8285), { under: true }); m.box(F, 10.69, 12.02, 0, 0.37, 5.93, 5.98, gloss(0xe4e2d4), { under: true });
    for (const u of [10.81, 11.86]) block(m, F, u, u + 0.065, 0, 0.32, 5.48, 5.93, WHITE, { way: ([a, o, y]) => [a, o * (0.28 + 0.72 * Math.min(1, ((y - 5.48) / 0.33) ** 1.5)), y] });
  }
  stack(m, 7.36, 8.0, -2.98, -1.8, { band: 10.66, top: 10.95, look: LICHEN }); stack(m, 15.71, 16.3, -2.75, -1.8, { band: 10.72, top: 11.02, look: RUST, inn: 0.03, rise: 0.04 });
  if (m.level > 0) { pot(m, 7.66, -2.12, 11.0, 0.42, 0.11, RED); pot(m, 7.7, -2.65, 11.0, 0.5, 0.12, RED); pot(m, 15.95, -2.15, 11.04, 0.36, 0.1, RED); const [x, , z] = F.at(15.95, -2.15, 0); m.mesh.lathe({ x, z, sides: fine ? 14 : 6, rings: [[0.12, 11.38], [0.13, 11.46], [0.23, 11.55], [0.24, 11.6], [0.16, 11.68], [0.001, 11.7]], ...paint(0x3a332f, LAYER.concrete) }); }
  const pane = (p, q, y0, y1) => ({ u0: p, u1: q, y0, y1, style: 'pair', make: 'casement', paint: WHITE, deep: 0.08, ajar: false, sill: false });
  lean(m, 7.1, 13.9, 8.2, -8.4, 5.6, CREAM, [pane(8.4, 9.6, 4.4, 5.35), { u0: 10.4, u1: 11.3, y0: 3.75, y1: 5.45, style: 'door', leaf: 'half', paint: WHITE, sill: false, deep: 0.08 }]); lean(m, 13.9, 16.35, 8.15, -7.2, 5.1, STONE, [pane(14.6, 15.4, 4.0, 4.9)]);
  if (m.level === 0) return;

  // the garden: a rendered wall with a rounded top and a tarred foot, a white gate opposite the door, a paved strip before the house and beds along the wall
  const top = (u) => 4.47 - (u - 7.1) * 0.03, ground = (u) => 3.74 - (u - 7.1) * 0.012, right = 16.02, yard = 3.86, t = 0.2;
  const slab = (a, b, o0, o1, y0, y1, look, c = 0.004) => block(m, F, 0, 1, 0, 1, 0, 1, look, { back: true, c, way: ([s, k, h]) => { const u = a + (b - a) * s, lo = y0 === null ? 3.3 : y0(u), hi = y1(u); return [u, edge(u) - t + o0 + (t + o1 - o0) * k, lo + (hi - lo) * h]; } });
  for (const [a, b] of [[7.1, 10.95], [11.72, right]]) { slab(a, b, 0, 0, null, top, CREAM, 0.03); slab(a, b, -0.015, 0.025, (u) => top(u) - 0.05, (u) => top(u) + 0.02, COPE, 0.2); slab(a, b, 0.05, 0.008, null, (u) => ground(u) + 0.15, TAR); }
  const side = (u, o0, o1, tar) => { m.box(F, u, u + t, o0, o1, 3.3, top(u), CREAM, { back: true }); m.box(F, u - 0.02, u + t + 0.02, o0, o1, top(u) - 0.05, top(u) + 0.02, COPE, { back: true }); if (tar) m.box(F, u + 0.05, u + t + 0.008, o0, o1, 3.3, tar, TAR); };
  side(right - t, 0, edge(right), ground(right) + 0.14); side(7.1, 0, edge(7.1) - 0.02); m.box(F, right, right + 0.16, 0.02, 0.34, 3.3, 3.95, COPE);
  m.flat(F, [[7.3, 0, yard], [right - t, 0, yard], [right - t, edge(right) - t, yard], [7.3, edge(7.3) - t, yard]], [0, 0, 1], CONCRETE); m.flat(F, [[10.95, 1.3, yard - 0.004], [11.72, 1.3, yard - 0.004], [11.72, 1.85, 3.72], [10.95, 1.85, 3.72]], [0, 0.2, 1], CONCRETE);
  for (const [a, b] of [[7.3, 10.7], [11.95, right - t]]) m.flat(F, [[a, edge(a) - 0.95, yard + 0.02], [b, edge(b) - (b > 15 ? 0.75 : 0.9), yard + 0.02], [b, edge(b) - t, 4.2], [a, edge(a) - t, 4.25]], [0, -0.4, 1], EARTH); m.flat(F, [[7.3, 0, yard + 0.02], [8.9, 0, yard + 0.02], [8.9, 0.6, yard + 0.02], [7.3, 0.6, yard + 0.02]], [0, 0, 1], EARTH);
  gate(m, 10.97, 11.7, edge(11.3) - 0.12, 3.8, top(11.3) - 0.02); if (!fine) return;
  // sticks tied in a steeple for a climber
  const stick = paint(0x5d5042, LAYER.boards), tip = [8.57, 0.35, 5.36], feet = [[-0.25, -0.2], [0.25, -0.2], [0.25, 0.25], [-0.25, 0.25], [0, 0.28], [0, -0.22]].map(([a, b]) => [8.6 + a, 0.35 + b, 3.9]), on = (p, k) => p.map((v, i) => v + (tip[i] - v) * k);
  for (const p of feet) m.mesh.bar(F.at(...p), F.at(...on(p, 0.97)), 0.013, stick, 5); for (const k of [0.3, 0.52, 0.72, 0.88]) for (let i = 0; i < 4; i++) m.mesh.bar(F.at(...on(feet[i], k)), F.at(...on(feet[(i + 1) % 4], k)), 0.008, stick, 4);
  const at = (u, o) => { const [x, , z] = F.at(u, o, 0); return [x, z]; }, face = Math.atan2(F.n[1], F.n[0]); plant(m.mesh, [['seat', ...at(10.52, 0.42), yard, 0.62, face], ['seat', ...at(12.13, 0.42), yard, 0.62, face]], m.level, true);
}

// The gate: a frame of white boards, solid below, three slats splayed like a fan in the gap under its top rail.
function gate(m, u0, u1, o, y0, y1) {
  const B = (a, b, c, d, z = 0.04) => m.box(F, a, b, o, o + z, c, d, WHITE, { under: true, back: true }), w = 0.09, gap = y1 - 0.25;
  B(u0, u0 + w, y0 - 0.08, y1 + 0.03, 0.09); B(u1 - w, u1, y0 - 0.08, y1 + 0.03, 0.09); B(u0 + w, u1 - w, y1 - 0.07, y1); B(u0 + w, u1 - w, gap - 0.08, gap); B(u0 + w, u1 - w, y0, gap - 0.08, 0.022); if (m.level < 2) return;
  B(u0 + w, u1 - w, y0, y0 + 0.08); const mid = (u0 + u1) / 2; for (const s of [-1, 0, 1]) block(m, F, -0.03, 0.03, o + 0.005, o + 0.03, gap, y1 - 0.07, WHITE, { back: true, way: ([u, p, y]) => [mid + s * (0.1 + 0.09 * ((y1 - 0.07 - y) / 0.18)) + u, p, y] });
}

const garden = (m, name) => { const rows = gardens[name]; if (rows && m.level > 0) plant(m.mesh, m.level > 1 ? rows : rows.filter(([kind, , , , size]) => kind === 'bush' && size > 0.55), m.level); };
export const PAINTED_TERRACE = {
  992434317: by((m) => { tean(m); garden(m, 'tean'); }), 992434314: by((m) => { armorel(m); garden(m, 'armorel'); }), 992434316: by((m) => { parkside(m); garden(m, 'parkside'); }),
};
