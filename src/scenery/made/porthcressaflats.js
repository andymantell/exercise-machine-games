// Behind Porthcressa beach, Hugh Town: Porthcressa Flats (OpenStreetMap 232764130), three storeys over a row of garages; the white bungalow before them, two homes under one hipped roof (992433865 the west half, 232913846 the
// east half with its flat-roofed room); and the long white house to the west (992433991), with the house under the same roof (232913835). P1071, P1152, P22, P92, P102 and P1430, solved together.
// Judged: the flats' east wall, their garages and windows east of the middle on the lane (P1071 shows them too small to read), the doors under the terrace, the bungalow's back, and what the shrubs before its middle hide. 232913835 is drawn as it was before the work
// of P22, where it stands in scaffolding with new dormers; the scaffolding on the flats is left out too.
// B, H: the south walls of the bungalow and the long house; N: the flats' north wall on the lane, S: their south wall. u runs left to right as seen from outside, o out; heights are above mean sea level.
import OWN from './own.gen.js';
import { block, boulder } from '../kit.js';
import { Frame } from '../parts.js';
import { clippedHedge, plant } from '../garden.js';
import { brickWalk } from '../kit/ground.js';
import { openTopGate, windShelter } from '../kit/yardwalls.js';
import { built, gloss, of } from '../kit/basics.js';
import { shaft, chimneyPot } from '../kit/chimneys.js';
import { crest, eaveBoards, hippedTiles, solarPanels, tileSlope } from '../kit/roofs.js';
import { backBlock, hungSlates, wallFlank, wallRear } from '../kit/walls.js';
import { casement, panelled, panelLight, sillsAt } from '../kit/windows.js';

const WHITE = gloss(0xf0f1ee), ROUGHCAST = of('render', 0xebe7de), PALE = of('render', 0xe9e9e6), CEMENT = of('concrete', 0x8f8b82), CLAY = of('pantile', 0xa9573a), FELT = of('concrete', 0x5d5b5a), SLATE = of('slate', 0x5c6063), GOLD = of('concrete', 0x8c6a34), CAPS = of('concrete', 0x655b4b);
const lights = (u0, u1, y0, y1, n = 2, more) => casement(u0, u1, y0, y1, { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n) }, { ajar: false, ...more }), vented = (u0, u1, y0, y1, n = 2) => casement(u0, u1, y0, y1, { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n), vent: [0.68] }, { ajar: false }), door = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.08, step: false, sill: false, ...more });

// ---- The bungalow ----
const B = new Frame(426.38, -448.632, 0.9986, 0.0531), MID = 10.3, LONG = 20.91, END = 24.17, DEEP = -6.3, LOW = 5.0, EAVE = 8.49, RIDGE = 11.13, DARK = { far: 0x454443, tones: [0x484746, 0x434241, 0x4d4b49, 0x464442], wide: 0.33, gauge: 0.34 };
const SOUTH = [lights(1.74, 2.4, 7.03, 8.2, 1), lights(4.68, 6.15, 7.03, 8.2, 3), lights(8.45, 8.95, 7.2, 8.2, 1), { ...door(10.9, 11.8, 5.95, 8.05) }, lights(12.5, 13.5, 7.03, 8.2, 2), { ...casement(14.64, 16.28, 5.95, 8.24, { split: [0.5] }, { frame: 0.1, ajar: false }), sill: false }, lights(17.95, 19.54, 7.05, 8.24, 3)];
function half(m, a, b, more) { const holes = SOUTH.filter((h) => h.u0 >= a && h.u1 <= b); m.wall(B, { u0: a, u1: b, y0: LOW, top: [[a, 8.4], [b, 8.4]], look: ROUGHCAST, holes }); if (m.level > 1) { sillsAt(m, B, 0, holes.filter((h) => h.y0 > 6.5), SLATE, 0.06); m.box(B, a, b, 0, 0.025, LOW, 6.22, ROUGHCAST); } wallRear(m, B, { u0: a, u1: b, o: DEEP, y0: LOW, top: [[a, 8.4], [b, 8.4]], look: ROUGHCAST, holes: more }); }
function west(m) {
  half(m, 0, MID, [lights(8.2, 9.3, 7.0, 8.1)]); wallFlank(m, B, 0, -1, { o0: DEEP, o1: 0, y0: LOW, top: 8.4, look: PALE, holes: [lights(-4.9, -4.0, 7.05, 8.15), lights(-2.2, -1.3, 7.05, 8.15)] });
  hippedTiles(m, B, { u0: -0.1, u1: LONG + 0.1, o0: DEEP - 0.12, o1: 0.12, eave: EAVE - 0.03, mid: -3.17, ridge: RIDGE, left: 3.6, right: 3.35, kind: DARK, caps: CAPS, seed: 3 }); // over both halves
  backBlock(m, B, 0.4, 7.3, -8.3, DEEP, 7.75, 8.3, ROUGHCAST, { holes: [lights(1.4, 2.4, 6.6, 7.5), door(3.4, 4.25, 5.5, 7.5), lights(5.2, 6.2, 6.6, 7.5)], roof: FELT, foot: LOW });
  for (const [u, n] of [[7.2, 1], [14.05, 2]]) stack(m, u, n); plant(m.mesh, OWN.gardens.porthcressabungalow ?? [], m.level);
}
function stack(m, u, pots) { shaft(m, B, u - 0.36, u + 0.36, -3.5, -2.9, 10.4, 11.82, CEMENT, m.level > 1 ? GOLD : CEMENT); for (let i = 0; i < pots; i++) chimneyPot(m, B, u + (i - (pots - 1) / 2) * 0.3, -3.2, 11.84, 0.4, CLAY, 0.12); }
function east(m) {
  half(m, MID, LONG, [lights(11.2, 12.3, 7.0, 8.1)]); backBlock(m, B, 13.3, 19.6, -8.3, DEEP, 7.75, 8.3, ROUGHCAST, { holes: [lights(14.2, 15.2, 6.6, 7.5), door(16.1, 16.95, 5.5, 7.5), lights(17.7, 18.7, 6.6, 7.5)], roof: FELT, foot: LOW });
  wallFlank(m, B, LONG, 1, { o0: DEEP, o1: 0, y0: 7.9, top: 8.4, look: ROUGHCAST });
  // the flat-roofed room on its end, three sheets of dark panel lying on it (P22)
  const T = 8.26, V = lights(21.5, 23.1, 6.87, 7.93, 3); m.wall(B, { u0: LONG - 0.06, u1: END, o: 0.02, y0: LOW, top: [[LONG - 0.06, T], [END, T]], look: ROUGHCAST, holes: [V] }); if (m.level > 1) { sillsAt(m, B, 0.02, [V], SLATE, 0.06); m.box(B, LONG - 0.06, END, 0.02, 0.045, LOW, 6.2, ROUGHCAST); } wallFlank(m, B, END, 1, { o0: -6.7, o1: 0.02, y0: LOW, top: T, look: ROUGHCAST, holes: [lights(-3.8, -2.6, 6.87, 7.93)] }); wallRear(m, B, { u0: LONG - 0.3, u1: END, o: -6.7, y0: LOW, top: [[LONG - 0.3, T], [END, T]], look: ROUGHCAST });
  m.flat(B, [[LONG - 0.3, -6.8, T + 0.14], [END + 0.1, -6.8, T + 0.14], [END + 0.1, 0.12, T + 0.14], [LONG - 0.3, 0.12, T + 0.14]], [0, 0, 1], FELT); m.box(B, LONG + 0.15, END + 0.12, -0.05, 0.14, T - 0.1, T + 0.17, WHITE, { under: true, back: true }); m.box(B, END - 0.05, END + 0.12, -6.8, -0.05, T - 0.1, T + 0.17, WHITE, { under: true }); m.box(B, LONG - 0.3, END + 0.1, -6.82, -6.68, T - 0.1, T + 0.17, WHITE, { under: true, back: true });
  if (m.level > 1) { solarPanels(m, B, { u0: 21.5, u1: 23.6, top: [-5.2, T + 0.1], foot: [-1.1, T + 0.1], across: 3 }); m.box(B, 16.95, 17.15, 0, 0.14, 7.85, 8.1, gloss(0x4a3f33, 'brown'), { under: true }); }
}

// The clipped hedges along the front of both gardens, the gate between them, and the brick paths with boulders along their edge (P1152).
const LEAVES = { tint: [0x84925e, 0x6e7d4b, 0x9aa676, 0x596a3b] }, hedge = (m, line, high, wide) => clippedHedge(m.mesh, line.map(([u, o, y]) => { const [x, , z] = B.at(u, o, 0); return [x, z, y]; }), { ...LEAVES, high, wide, under: m.level > 1 ? 0x323f22 : 0x56683b, ...(m.level > 2 ? { leaf: 0.9, coat: 3 } : {}) }, m.level);
function westGarden(m) {
  hedge(m, [[14.45, 4.3, 5.68], [12.2, 4.1, 5.74]], 1.38, 1.15); hedge(m, [[12.2, 3.75, 5.72], [9, 3.45, 5.8], [3, 2.8, 5.82], [-2, 1.2, 5.84], [-4.2, -1.4, 5.77]], 2.15, 1.6);
  brickWalk(m, B, [[14.9, 5.95, 5.69], [12, 5.75, 5.77], [8, 5.3, 5.88], [4, 4.7, 5.9], [0, 3.6, 5.97], [-3.4, 2.1, 6.0], [-5.6, 1.2, 5.98]], 1.25); brickWalk(m, B, [[-6.3, -17, 5.45], [-6.3, -12, 5.69], [-6.3, -6, 5.79], [-6.3, -1, 5.87], [-6.3, 3, 6.05], [-6.3, 7.5, 6.12], [-6.3, 11, 6.08]], 1.75);
}
function eastGarden(m) {
  hedge(m, [[15.4, 4.35, 5.6], [20, 4.7, 5.46], [26, 5.2, 5.28]], 1.45, 1.4); hedge(m, [[26, 5.2, 5.28], [33.2, 5.7, 5.1]], 1.85, 1.5); openTopGate(m, B, 14.46, 15.34, 4.95, 5.63, 1.1, 0x746c5f); brickWalk(m, B, [[14.9, 5.05, 5.68], [14.9, 5.95, 5.69]], 0.95);
  brickWalk(m, B, [[14.9, 5.95, 5.69], [20, 6.4, 5.53], [24, 6.85, 5.49], [28, 7.15, 5.5], [32, 7.5, 5.3], [34.5, 7.8, 5.2]], 1.25); if (m.level > 1) [[15.3, 6.95, 0.32], [16.35, 7.0, 0.27], [17.4, 7.05, 0.12], [18.3, 7.15, 0.24], [19.5, 7.2, 0.17], [20.3, 7.3, 0.2], [21.9, 7.4, 0.15], [23.4, 7.6, 0.2], [25.6, 7.85, 0.16]].forEach(([u, o, w], i) => boulder(m, B, u, o, 5.62 - Math.max(0, u - 15) * 0.015 + w * 0.3 - 0.13, [w * 1.7, w * 1.25, w * 0.95], i * 1.3, i + 3, { tones: [0xa9a69b, 0x9c988c, 0xb5b2a8].map((h) => of('concrete', h).color) }));
}

// The promenade's shelters, each set into the low wall of a lawn.
const shelter = (x, z, tx, tz) => (m) => windShelter(m, new Frame(x, z, tx, tz), 0, 0.1, 5.85);

// ---- The long white house ----
const H = new Frame(392.634, -459.349, 0.9981, -0.0621), SEAM = 9.8, FAR = 24.45, NORTH = -6.08, HEAD = 11.5, TAN = { far: 0x716c61, tones: [0x767166, 0x6e695f, 0x7b766a, 0x726d62], wide: 0.33, gauge: 0.34 }, HFOOT = 5.4;
function longRoof(m, a, b, left) { hippedTiles(m, H, { u0: a, u1: b, o0: NORTH - 0.2, o1: 0.28, eave: 8.97, mid: -3.1, ridge: HEAD, left, right: 0, kind: TAN, caps: GOLD, seed: a + 4 }); }
function white(m) {
  const small = (u0, u1, n) => casement(u0, u1, 7.15, 8.45, { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n), grid: [1, 3] }, { ajar: false }), holes = [small(1.1, 1.95, 2), small(4.05, 5.6, 4), lights(7.3, 8.0, 7.2, 8.4, 1)]; m.wall(H, { u0: 0, u1: SEAM, y0: HFOOT, top: [[0, 8.9], [SEAM, 8.9]], look: PALE, holes }); if (m.level > 1) sillsAt(m, H, 0, holes, SLATE, 0.06);
  // a glazed porch in front of its door (P22)
  m.wall(H, { u0: 8.35, u1: 9.75, o: 1.0, y0: HFOOT, top: [[8.35, 8.25], [9.75, 8.25]], look: PALE, holes: [door(8.6, 9.45, 6.0, 8.05)] }); for (const [u, w] of [[8.35, -1], [9.75, 1]]) wallFlank(m, H, u, w, { o0: 0, o1: 1, y0: HFOOT, top: 8.25, look: PALE, holes: [lights(0.2, 0.8, 7, 8, 1)] }); m.box(H, 8.25, 9.85, 0, 1.12, 8.25, 8.4, WHITE, { under: true });
  wallFlank(m, H, 0, -1, { o0: -11.2, o1: 0, y0: HFOOT, top: [[-11.2, 8.9], [0, 8.9]], look: PALE, holes: [lights(-3.9, -2.7, 7.1, 8.3)] }); longRoof(m, -0.28, SEAM, 3.68); flatPart(m, 0, SEAM, [lights(1.5, 2.7, 7.0, 8.2), door(4.2, 5.1, 5.9, 8), lights(6.6, 7.8, 7.0, 8.2)]); plant(m.mesh, OWN.gardens.porthcressawhite ?? [], m.level);
}
// Behind, under a flat roof a little over the eaves.
function flatPart(m, a, b, holes) { const Y = 9.35, back = -11.2; wallRear(m, H, { u0: a, u1: b, o: back, y0: HFOOT, top: [[a, Y], [b, Y]], look: PALE, holes }); m.flat(H, [[a, back - 0.1, Y + 0.1], [b, back - 0.1, Y + 0.1], [b, -5.5, Y + 0.1], [a, -5.5, Y + 0.1]], [0, 0, 1], FELT); m.box(H, a - 0.05, b, back - 0.12, back + 0.05, Y - 0.14, Y + 0.12, WHITE, { under: true, back: true }); for (const [u, w] of [[a, -1], [b, 1]]) wallFlank(m, H, u, w, { o0: back, o1: -5.3, y0: w > 0 ? HFOOT : 8.8, top: Y + 0.1, look: PALE }); }
function beside(m) {
  const holes = [lights(12.4, 13.4, 7.1, 8.3), { ...casement(14.4, 16.4, 5.95, 8.3, { split: [0.33, 0.66] }, { ajar: false }), sill: false }, lights(17.6, 19.0, 7.1, 8.3, 3), lights(21.6, 23.2, 7.1, 8.3, 3)]; m.wall(H, { u0: SEAM, u1: FAR, y0: HFOOT, top: [[SEAM, 8.9], [FAR, 8.9]], look: PALE, holes }); if (m.level > 1) sillsAt(m, H, 0, holes.filter((h) => h.y0 > 6.5), SLATE, 0.06);
  wallRear(m, H, { u0: SEAM, u1: FAR, o: NORTH, y0: HFOOT, top: [[SEAM, 8.9], [FAR, 8.9]], look: PALE, holes: [lights(15, 16.2, 7.1, 8.3), lights(20.4, 21.6, 7.1, 8.3)] }); wallFlank(m, H, FAR, 1, { o0: NORTH, o1: 0, y0: HFOOT, top: 8.9, look: PALE });
  const a = SEAM, b = FAR + 0.28; hippedTiles(m, H, { u0: a, u1: b, o0: NORTH - 0.2, o1: 0.28, eave: 8.97, mid: -3.1, ridge: HEAD, left: 0, right: 3.6, kind: TAN, caps: GOLD, seed: 9 }); flatPart(m, SEAM, 13.5, [lights(10.8, 12, 7, 8.2)]);
}

// ---- Porthcressa Flats ----
const N = new Frame(467.138, -474.164, -0.9989, 0.0472), L = 43.72, BACK = -4.91, WING = 5.24, OUT = 8.8, S = N.back(L, BACK), EAVES = 12.47, CREST = 13.75, OVER = 0.37, INNER = L - WING, GROUND = 4.4, TOP = 12.35, TERRACE = 7.45;
const CREAM = of('render', 0xe0dccf), DULL = of('render', 0xb9b3a8), BAND = of('concrete', 0xb9b4a6), STEEL = gloss(0xb9c2cb, 'grey'), RUSSET = { far: 0x7d6444, tones: [0x836a48, 0x75593c, 0x8e7449, 0x6d5842, 0x94763f], wide: 0.3, gauge: 0.34 }, HUNGS = [[0x74767b, 45], [0x6c6e74, 35], [0x7c7d81, 20]].map(([c, n]) => [of('slate', c).color, n / 100]);
const hung = (m, f, u0, u1, y0, y1, holes, seed) => hungSlates(m, f, { u0, u1, y0, y1, holes, seed, tones: HUNGS, hung: of('slate', 0x6e7076), size: [0.27, 0.13], uneven: 0.06, lip: 0.04 }), within = (list, a, b) => list.filter((h) => h.u0 > a - 0.01 && h.u1 < b + 0.01);
// A wall with panels of hung slate let into it: the wall between, and each panel with its own openings. [u0, u1, foot, head] each.
function clad(m, f, { u0, u1, y0, top, look = CREAM, holes, panels = [], seed }) {
  const cuts = panels.map(([a, b, p, q]) => ({ u0: a, u1: b, y0: p, y1: q, style: null, deep: 0.005, sill: false })), on = (h) => panels.some(([a, b, p, q]) => h.u0 > a - 0.01 && h.u1 < b + 0.01 && h.y0 > p - 0.01 && h.y1 < q + 0.01); m.wall(f, { u0, u1, y0, top: [[u0, top], [u1, top]], look, holes: [...cuts, ...holes.filter((h) => !on(h))] });
  if (m.level > 0.5) for (const [a, b, p, q] of panels) for (const [c, d] of [[a - 0.03, a + 0.012], [b - 0.012, b + 0.03]]) m.box(f, c, d, 0, 0.065, p, q, look); panels.forEach(([a, b, p, q], i) => hung(m, f, a, b, p, q, within(holes, a, b).filter((h) => h.y0 > p - 0.01 && h.y1 < q + 0.01), seed + i)); if (m.level > 1) sillsAt(m, f, 0, holes.filter((h) => !on(h) && h.y0 > 5.5 && h.sill !== 0), CEMENT, 0.06);
}
const IRON = gloss(0x5d6166, 'grey'), DOORS = [41.2, 38.3, 35.3, 32.3, 29.25, 26.3, 23.6, 20.75, 17.8, 14.9, 12, 9, 6, 3];
function lane(m) { // the north wall
  const garages = DOORS.map((u, i) => ({ u0: u, u1: u + 2.0, y0: 5.0, y1: 7.05, style: 'door', leaf: 'garage', straps: false, metal: IRON, paint: i ? STEEL : WHITE, frame: WHITE, deep: 0.12, step: false, sill: false })), up = (u, w = 1.1) => vented(u, u + w, 10.95, 12.0), mid = (u, w = 1.3) => lights(u, u + w, 8.5, 9.5), long = (u) => panelLight(u, u + 1.0, 7.42, 9.5, 8.3);
  const P = [[41, 43.25, 7.32, TOP], [26, 31.3, 7.32, TOP], [10.8, 15.5, 7.32, TOP]], holes = [...garages, up(41.9, 1.1), ...[39, 36.8, 34.3, 32.2, 24, 21.8, 19.4, 17, 8.1, 6.2, 4.2, 2.2].map((u) => up(u)), up(30.1, 1), up(27.05, 1), up(14.1, 0.9), up(11.3, 0.9), ...[37, 34.25, 21.3, 18.6, 7.2, 4.3].map((u) => mid(u)), long(41.85), long(30.1), long(27.05), long(14.1), long(11.3)];
  clad(m, N, { u0: 0, u1: L, y0: GROUND, top: TOP, holes, panels: P, seed: 5 }); panelled(m, N, holes, 0.055); for (const [a, b] of P) m.box(N, a - 0.02, b + 0.02, 0, 0.06, 7.07, 7.32, BAND, { under: true });
  if (m.level > 1) { for (const u of [31.45, 15.7, 6]) m.pipe(N, u, 0.02, 5.0, 12.2, WHITE); m.box(N, 0, L, 0, 0.02, GROUND, 4.98, of('concrete', 0x3e3d3b)); }
}
function ends(m) {
  const W = N.across(L, 0, 1); m.wall(W, { u0: 0, u1: -BACK, y0: GROUND, top: [[0, TOP], [-BACK, TOP]], look: CREAM }); if (m.level > 1) { m.pipe(W, 0.35, 0, 5.0, 12.2, WHITE); block(m, W, 4.5, 4.75, 0, 0.14, 9.3, 9.55, WHITE, { c: 0.02, back: true }); m.box(W, 0, -BACK, 0, 0.02, GROUND, 4.98, of('concrete', 0x3e3d3b)); }
  const E = [...[[-12.3, -11.2], [-8.8, -7.7], [-5, -3.9], [-2.4, -1.3]].flatMap(([a, b]) => [vented(a, b, 11.0, 12.05), lights(a, b, 8.5, 9.6)]), door(-10.4, -9.4, 5.2, 7.25)]; wallFlank(m, N, 0, -1, { o0: BACK - OUT, o1: 0, y0: GROUND, top: TOP, look: CREAM, holes: E });
}
// The south side, seen over the bungalow: two bands of hung slate with white porches before their doors, a long terrace at the height of the first floor with doors under it, steps down from it at both parts.
const PORCH = [[5.6, 9.6], [20.1, 24.3]], QUIET = [lights(0.5, 2.1, 8.35, 9.6, 3), lights(12.1, 13.7, 8.35, 9.6, 3), lights(15.3, 16.9, 8.35, 9.6, 3), lights(26.8, 28.3, 8.35, 9.6, 3), lights(30.1, 31.5, 8.35, 9.6, 2)];
function beach(m) {
  const top = (u, n = 2) => vented(u, u + 1.4, 11.0, 12.0, n), holes = [...[0.55, 5.3, 8.1, 12.2, 15.6, 19.5, 22.4, 26.8, 30.2, 34.2, 36.6].map((u) => top(u)), ...QUIET, ...[[6.2, 7.1], [8.1, 9.0], [21.0, 21.9], [22.6, 23.5], [34.8, 35.7], [36.8, 37.7]].map(([a, b]) => door(a, b, TERRACE, 9.45)), ...[[21.6, 22.5], [24.6, 25.4], [27.4, 28.2], [30, 30.9], [32.8, 33.6], [35.4, 36.3]].map(([a, b], i) => (i % 2 ? door(a, b, 5.2, 7.1) : lights(a, b, 5.9, 6.95, 1)))];
  clad(m, S, { u0: 0, u1: INNER, y0: GROUND, top: TOP, holes, panels: [[4.6, 10, TERRACE, TOP], [19.2, 24.7, TERRACE, TOP], [33.9, INNER, TERRACE, TOP]], seed: 21 });
  for (const [a, b] of [...PORCH, [35, INNER]]) { const o = 1.5, y = 9.72, h = [door(a + 0.5, a + 1.2, TERRACE + 0.02, 9.4), casement(b - 1.25, b - 0.6, 8.45, 9.4, 'one', { ajar: false })]; m.wall(S, { u0: a, u1: b, o, y0: TERRACE, top: [[a, y], [b, y]], look: PALE, holes: h }); wallFlank(m, S, a, -1, { o0: 0, o1: o, y0: TERRACE, top: y, look: PALE }); if (b < INNER) wallFlank(m, S, b, 1, { o0: 0, o1: o, y0: TERRACE, top: y, look: PALE }); m.box(S, a - 0.1, b + 0.1, 0, o + 0.12, y, y + 0.14, WHITE, { under: true }); }
  // the two terraces: a slab on a white wall, a kerb along its edge; steps down between them
  const deep = 2.6, slab = of('concrete', 0x9d988c); for (const [a, b] of [[2.6, 10.8], [19.7, INNER]]) { const open = b === INNER, list = open ? [lights(21.4, 22.3, 5.9, 6.95, 1), lights(24.6, 25.5, 5.9, 6.95, 1), door(27.3, 28.2, 5.2, 7.1), lights(30.0, 30.9, 5.9, 6.95, 1), door(32.7, 33.6, 5.2, 7.1), lights(35.2, 36.1, 5.9, 6.95, 1)] : []; m.wall(S, { u0: a, u1: b, o: deep, y0: GROUND, top: [[a, TERRACE + 0.14], [b, TERRACE + 0.14]], look: CREAM, holes: list }); wallFlank(m, S, a, -1, { o0: 0, o1: deep, y0: GROUND, top: TERRACE + 0.14, look: CREAM }); if (!open) wallFlank(m, S, b, 1, { o0: 0, o1: deep, y0: GROUND, top: TERRACE + 0.14, look: CREAM }); m.flat(S, [[a, 0, TERRACE], [b, 0, TERRACE], [b, deep - 0.18, TERRACE], [a, deep - 0.18, TERRACE]], [0, 0, 1], slab); m.flat(S, [[a, deep - 0.18, TERRACE + 0.14], [b, deep - 0.18, TERRACE + 0.14], [b, deep, TERRACE + 0.14], [a, deep, TERRACE + 0.14]], [0, 0, 1], slab); m.flat(S, [[a, deep - 0.18, TERRACE], [b, deep - 0.18, TERRACE], [b, deep - 0.18, TERRACE + 0.14], [a, deep - 0.18, TERRACE + 0.14]], [0, -1, 0], slab);
    if (m.level > 1) { const rail = gloss(0xd9dbd8), p = (u, o, y) => S.at(u, o, y), line = (u, o, v, q) => { for (const h of [0.5, 0.95]) m.mesh.bar(p(u, o, TERRACE + 0.14 + h), p(v, q, TERRACE + 0.14 + h), 0.02, rail, 5); const k = Math.max(1, Math.round(Math.hypot(v - u, q - o) / 1.8)); for (let i = 0; i <= k; i++) m.mesh.bar(p(u + ((v - u) * i) / k, o + ((q - o) * i) / k, TERRACE), p(u + ((v - u) * i) / k, o + ((q - o) * i) / k, TERRACE + 1.1), 0.022, rail, 5); }; line(a + 0.1, deep - 0.09, b - 0.05, deep - 0.09); } }
  steps(m, 10.8, 14.4, deep); steps(m, 19.7, 16.1, deep);
}
// A flight against the wall from a terrace at u0 down to the ground at u1.
function steps(m, u0, u1, deep) { const n = 11, h = (TERRACE - 5.45) / n, s = Math.sign(u1 - u0), look = of('concrete', 0xa7a195); if (m.level < 2) { m.flat(S, [[u0, deep - 1.3, TERRACE], [u0, deep, TERRACE], [u1, deep, 5.45], [u1, deep - 1.3, 5.45]], [0, 0, 1], look); for (const [o, k] of [[deep, 1], [deep - 1.3, -1]]) m.flat(S, [[u0, o, TERRACE], [u1, o, 5.45], [u0, o, 5]], [0, k, 0], CREAM); return; } for (let i = 1; i <= n; i++) { const a = u0 + ((u1 - u0) * (i - 1)) / n, b = u0 + ((u1 - u0) * i) / n; m.box(S, Math.min(a, b), Math.max(a, b), deep - 1.3, deep, 5.0, TERRACE - h * i, look, { back: true }); } m.mesh.bar(S.at(u0, deep - 0.06, TERRACE + 1), S.at(u1, deep - 0.06, 6.4), 0.02, gloss(0xd9dbd8), 6); m.mesh.bar(S.at(u1 - s * 0.05, deep - 0.06, 5.2), S.at(u1 - s * 0.05, deep - 0.06, 6.4), 0.022, gloss(0xd9dbd8), 6); }
// The wing that runs out towards the sea at the east end.
function wing(m) {
  const g = S.across(INNER, 0, -1), holes = [panelLight(0.45, 1.8, 9.9, 11.9, 10.9), door(0.4, 1.3, TERRACE, 9.45), casement(2.1, 2.75, 8.45, 9.35, 'one', { ajar: false }), lights(5.1, 6.45, 8.2, 9.4)]; clad(m, g, { u0: 0, u1: OUT, y0: GROUND, top: TOP, look: DULL, holes, panels: [[0, 2.82, 9.6, TOP]], seed: 41 }); panelled(m, g, holes, 0.055); if (m.level > 1) m.mesh.bar(g.at(3.3, 0.06, 5.5), g.at(3.3, 0.06, 12.2), 0.04, WHITE, 6);
  const e = INNER, h = [vented(e + 1.0, e + 2.05, 11.2, 12.2), vented(e + 3.3, e + 4.35, 11.2, 12.2), lights(e + 1.5, e + 3.9, 8.4, 9.6, 3)]; m.wall(S, { u0: e, u1: L, o: OUT, y0: GROUND, top: [[e, TOP], [L, TOP]], look: CREAM, holes: h }); if (m.level > 1) sillsAt(m, S, OUT, h, CEMENT, 0.06);
}
function roofs(m) {
  const mid = BACK / 2, a = -OVER, half = WING / 2 + OVER, run = -mid + OVER, x = WING / 2, end = BACK - OUT - OVER, K = GOLD, tile = (f, left, right, top, foot, seed) => tileSlope(m, f, { left: (t) => left[0] + (left[1] - left[0]) * t, right: (t) => right[0] + (right[1] - right[0]) * t, top, foot, kind: RUSSET, seed });
  tile(N, [x, a], [L + OVER - run, L + OVER], [mid, CREST], [OVER, EAVES], 3); tile(S, [run - OVER, -OVER], [L - x, INNER - OVER], [mid, CREST], [OVER, EAVES], 5); // the long slopes: the south one ends in the valley
  const W = N.across(L + OVER, 0, 1), E = N.across(-OVER, 0, -1), I = S.across(INNER - OVER, 0, -1), T = S; tile(W, [-mid, -OVER], [-mid, -BACK + OVER], [-run, CREST], [0, EAVES], 7);
  tile(E, [end + half, end], [mid, OVER], [-half, CREST], [0, EAVES], 9); tile(I, [mid, OVER], [OUT + OVER - half, OUT + OVER], [-half, CREST], [0, EAVES], 11); tile(T, [L - x, INNER - OVER], [L - x, L + OVER], [OUT + OVER - half, CREST], [OUT + OVER, EAVES], 13);
  eaveBoards(m, N, a, L + OVER, OVER, EAVES, { inn: OVER }); eaveBoards(m, S, -OVER, INNER, OVER, EAVES, { inn: OVER }); eaveBoards(m, W, -OVER, -BACK + OVER, 0, EAVES, { inn: OVER }); eaveBoards(m, E, end, OVER, 0, EAVES, { inn: OVER }); eaveBoards(m, I, 0, OUT + OVER, 0, EAVES, { inn: OVER }); eaveBoards(m, S, INNER - OVER, L + OVER, OUT + OVER, EAVES, { inn: OVER });
  const up = 0.04, line = (p, q, r) => crest(m, N, [p[0], p[1], p[2] + up], [q[0], q[1], q[2] + up], K, r); line([x, mid, CREST], [L + OVER - run, mid, CREST], 0.1); line([x, mid, CREST], [x, end + half, CREST], 0.1); for (const [p, q] of [[[a, OVER], [x, mid]], [[L + OVER, OVER], [L + OVER - run, mid]], [[L + OVER, BACK - OVER], [L + OVER - run, mid]], [[a, end], [x, end + half]], [[WING + OVER, end], [x, end + half]]]) line([...p, EAVES], [...q, CREST], 0.09);
  // solar panels along the south slope and on the wing's west one (P22)
  const fall = (CREST - EAVES) / run, y = (o) => EAVES + fall * (OVER - o); solarPanels(m, S, { u0: 3.2, u1: 28.7, top: [-1.95, y(-1.95)], foot: [-0.12, y(-0.12)], across: 25 }); const k = (CREST - EAVES) / half; solarPanels(m, I, { u0: 1.1, u1: 7.3, top: [-half + 0.55, CREST - 0.55 * k], foot: [-0.55, EAVES + 0.55 * k], across: 6 });
}

export const PORTHCRESSA_FLATS = { 992433865: built(west, westGarden, shelter(433.1, -430.8, 0.965, 0.262)), 232913846: built(east, eastGarden), 992433991: built(white, shelter(405.1, -437.9, 0.984, 0.178), shelter(387.5, -441, 0.984, 0.178)), 232913835: built(beside), 232764130: built(lane, ends, beach, wing, roofs, (m) => plant(m.mesh, OWN.gardens.porthcressaflats ?? [], m.level)) };
