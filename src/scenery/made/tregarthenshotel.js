// Tregarthen's Hotel, Hugh Town (OpenStreetMap 233006485), and the tall white house with a balcony that stands behind it and belongs to it (233006487): white render, grown together from a dozen parts under flat roofs and slate.
// Read from P1606 (the front, 2018), P762 (the sides to the harbour, from the water), P464 (the end to the town and the balcony, 2015), P928 (front and side from the quay, 2013), P1118 and P1138; the first four and those two solved together with the laser survey, whose heights give the flat roofs.
// Judged, for no photograph shows them: the walls round the sunk court and the light wells, the south side of the tall house, the dining room's far side, and the porch's own doors, of which P1606 shows the head and P928 a few bars.
// Frames: T along the front from its south-east end, o out to the car park; M along the tall house's wall to the harbour; F along the bedrooms' wall to the harbour; D the old stone house beside it. Metres over mean sea level.
import { plant } from '../garden.js';
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { between, built, flipped, gloss, hexes, of, outward } from '../kit/basics.js';
import { bentPipe, flagpole, wallDish } from '../kit/fittings.js';
import { lettering } from '../kit/lettering.js';
import { barRail } from '../kit/metal.js';
import { uncutWalls } from '../kit/parapets.js';
import { forkedPalm, grow, thicket, tubPalm } from '../kit/planting.js';
import { bargeLine, boxDormer, clippedGable, clippedRoof, facetSlope, glassLean, hippedRoof } from '../kit/roofs.js';
import { lineWall } from '../kit/yardwalls.js';
import { gabledBlock, GREY_RUBBLE, laidFlank, laidWall } from '../kit/walls.js';
import { archedSash, boxSash, casement, roundArch, windowPapers } from '../kit/windows.js';
import { farHalf } from './tregarthenscottage.js';

const T = new Frame(114.721, -676.609, -0.7783, -0.6279), M = new Frame(88.436, -670.981, -0.9605, 0.2784), F = new Frame(83.2, -683.2, -0.838, -0.545), D = new Frame(93.18, -691.09, 0.4899, -0.8718), LAND = new Frame(0, 0, 1, 0);
const WALL = of('render', 0xf7f8f5), SMOOTH = of('render', 0xfafaf8), WHITE = gloss(0xf2f3f1), BLACK = gloss(0x25282c, 'black'), NAVY = gloss(0x1b3a86, 'blue'), DUSK = gloss(0x1d2a4a, 'blue'), LEAD = of('concrete', 0x4c4f53), FELT = of('concrete', 0x8b857b), PALE = of('concrete', 0x9b9a94), CREST = of('concrete', 0x6b675c), SLATE = of('slate', 0x5b5b57), DARK = of('slate', 0x47494e), BRICK = of('concrete', 0x66584b), LETTER = gloss(0x3a3f46, 'grey'), SHADE = of('render', 0x8f918e), GAPPED = of('render', 0x23262b);
const OLD = { slate: [0x62625c, 0x6b6a62, 0x585853, 0x74726a], growth: [0x9a8a3e, 0x8a7d40, 0xa8984c, 0x7f7745], wide: 0.3, gauge: 0.21, vary: 0.16, grown: lichen({ ridge: 0.75, all: 0.16, seed: 4 }), back: { grown: lichen({ ridge: 0.4, all: 0.12, seed: 14 }) } };
const GREY = { slate: [0x4f5156, 0x585a5f, 0x484a4f, 0x606267], growth: [0x77745f, 0x686653, 0x86826c], wide: 0.32, gauge: 0.22, vary: 0.13, grown: lichen({ ridge: 0.15, all: 0.05, seed: 8 }) };
const BROWN = { ...GREY, slate: [0x6a5f55, 0x736759, 0x5f564e, 0x7c7062], grown: lichen({ ridge: 0.2, all: 0.1, seed: 5 }) };
const sash = (u0, u1, y0, y1, more) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, ledge: SMOOTH, ...more });
const light = (u0, u1, y0, y1, split = [], more) => casement(u0, u1, y0, y1, { split, ...more?.style }, { paint: WHITE, frame: 0.06, deep: 0.09, ledge: SMOOTH, ...more, ...(more && { style: { split, ...more.style } }) });
// A wall between two places on the map, the left one first as it is seen from outside; holes in metres from the left.
const run = (m, a, b, y0, top, holes = [], look = WALL, seed = 1) => { const { f, long } = between(a, b); laidWall(m, f, { u0: 0, u1: long, y0, top: [[0, top], [long, top]] }, { look, holes }, 1, seed); return { f, long }; };
const at = (f, u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; };
const lid = (m, places, y, look = FELT) => m.flat(LAND, places.map(([x, z]) => [x, z, y]), [0, 0, 1], look);
// A thin painted edge that closes a flat roof, along places on the map, seen from outside.
const edge = (m, places, y0, y1, look, out = 0.07) => { for (let i = 1; i < places.length; i++) { const { f, long } = between(places[i - 1], places[i]); m.box(f, -0.02, long + 0.02, -0.25, out, y0, y1, { ...look, whole: true }, { under: true, back: true }); } };

// ---- the front block with the name on it, flat-roofed behind a parapet
const TALL = { a: 2.5, b: 10.7, o: -5.2, back: -14.1, top: 19.8 };
function frontBlock(m) {
  const fine = m.level > 1, { a, b, o, back, top } = TALL, trio = (u0, u1) => light(u0, u1, 17.97, 18.87, [0.33, 0.67], { style: { grid: [1, 2] }, frame: 0.07 });
  const front = [trio(3.95, 5.35), trio(8.15, 9.65), sash(3.83, 4.45, 15.2, 16.2), sash(9.3, 10.05, 15.05, 16.35), light(3.75, 4.4, 13.2, 14.05), light(6.9, 7.95, 13.25, 14.25, [0.5]), light(9.2, 10.0, 13.2, 14.25)];
  laidWall(m, T, { u0: a, u1: b, o, y0: 12.3, top: [[a, top], [b, top]] }, { look: WALL, holes: front }, 1, 3);
  laidFlank(m, T, a, -1, { o0: back, o1: o, y0: 14.6, top }, { look: WALL, holes: [[-13.4, -12.45], [-10.9, -9.95], [-8.55, -7.55]].flatMap(([p, q]) => [sash(p, q, 17.5, 18.85), sash(p, q, 15.2, 16.3)]) }, 5);
  laidFlank(m, T, b, 1, { o0: back, o1: o, y0: 15.4, top }, { look: WALL }, 6); laidWall(m, T.back(0, 0), { u0: -b, u1: -a, o: -back, y0: 15.4, top: [[-b, top], [-a, top]] }, { look: WALL }, 1, 7);
  lid(m, [[a, o], [b, o], [b, back], [a, back]].map(([u, v]) => at(T, u, v)), top - 0.04, PALE); edge(m, [[a, o], [b, o], [b, back], [a, back], [a, o]].map(([u, v]) => at(T, u, v)), top - 0.02, top + 0.07, SMOOTH, 0.05);
  // a white stack on the parapet, two small pots on it
  m.box(T, 6.13, 7.0, o - 0.6, o - 0.02, top, 21.0, WALL, { back: true }); if (fine) { m.box(T, 6.07, 7.06, o - 0.66, o + 0.04, 20.8, 20.92, SMOOTH, { under: true, back: true }); for (const u of [6.36, 6.78]) m.mesh.bar(T.at(u, o - 0.3, 21), T.at(u, o - 0.3, 21.3), 0.09, of('concrete', 0x8b8d8d), 8); }
  lettering(m, T, 'tregarthens', { mid: 6.93, o: o + 0.02, y: 16.66, high: 0.44, wide: 5.25, look: LETTER });
  if (fine) { m.pipe(T, 3.25, o, 12.65, 19.75, of('concrete', 0xb9bcbc)); wallDish(m, T, 6.35, o, 13.75, gloss(0x565b60, 'grey'), 0.3); }
  // the dark brick stack behind it, and a white one beside that, both through the small wing's roof
  for (const [o0, o1, y, look] of [[-18.9, -18.1, 21.1, BRICK], [-17.05, -16.35, 20.75, WALL]]) m.box(T, 14.05, 14.8, o0, o1, 15.5, y, look, { back: true }); if (fine) { m.box(T, 13.98, 14.87, -18.97, -18.03, 20.7, 20.85, BRICK, { under: true, back: true }); m.mesh.bar(T.at(14.4, -18.5, 21), T.at(14.4, -18.5, 21.45), 0.12, of('concrete', 0xa8664a), 10); }
}

// ---- the slate wing at its right, flush with it
const ARCH = roundArch({ c: 15.0, r: 0.4, foot: 16.1, spring: 17.45 });
function slateWing(m) {
  const fine = m.level > 1, u0 = TALL.b, u1 = 19.76, o = TALL.o, up = [sash(11.6, 12.35, 16.1, 18.0), sash(17.65, 18.45, 16.1, 18.0)], low = [[11.5, 12.35], [13.05, 13.9], [14.55, 15.4], [16.1, 16.95], [17.6, 18.45]].map(([a, b]) => sash(a, b, 13.25, 15.03, { curtains: 'net' }));
  gabledBlock(m, T, { u0, u1, ridge: [-8.4, 21.08], front: { o, eave: [o + 0.17, 18.45] }, back: { o: -12, eave: [-12.17, 18.45] }, foot: 12.3, cover: SLATE, slates: OLD, crest: CREST, fascia: WHITE, spout: WHITE, barge: { look: BLACK, high: 0.1 }, over: [0, 0.07], seed: 11, walls: { front: { look: WALL, holes: [...up, ...low, ...(fine ? ARCH.holes : [])] }, back: { look: WALL, foot: 15.3 }, left: { look: DARK, foot: 18 }, right: { look: WALL, holes: [sash(-8.9, -8.2, 16.1, 17.6)] } } });
  archedSash(m, new Frame(...at(T, 0, o), ...T.t), ARCH, m.level > 1 ? -0.07 : 0.12, { look: WHITE, reveal: SMOOTH });
  windowPapers(m, T, o - 0.045, [[11.5, 12.35], [13.05, 13.9], [14.55, 15.4], [16.1, 16.95], [17.6, 18.45]].flatMap(([a, b], i) => [[a + 0.1, b - 0.1, 14.19, 14.93, 0xc3c8c4], [a + 0.1, b - 0.1, 13.72 + 0.09 * (i % 3), 14.09, 0xb7bdba]]));
  if (m.level > 0.5) for (const [a, b] of [[11.6, 12.35], [14.6, 15.4], [17.65, 18.45]]) m.box(T, a - 0.32, b + 0.32, o, o + 0.05, 15.72, 15.9, SMOOTH, { under: true });
  if (fine) bentPipe(m, T, [[16.1, o + 0.16, 18.35], [16.1, o + 0.08, 18.15], [16.1, o + 0.08, 15.95], [15.75, o + 0.08, 15.65], [15.75, o + 0.08, 12.7]], WHITE, 0.04);
}

// ---- the sun terrace along the front: glass between white pillars under a flat roof with a blue board
const PILLARS = [[1.65, 1.9], [2.72, 3.12], [5.4, 5.85], [8.1, 8.5], [10.8, 11.1], [13.5, 14.05], [16.1, 16.6], [18.85, 19.65]], OPENS = [[3.95, 4.7], [6.2, 7.0], [9.1, 10.0], [11.85, 12.65], [14.5, 15.35], [17.25, 18.2]], BLIND = [0xb9cbc6, 0xa9bdb9, 0xc4d2cc];
function terrace(m) {
  const fine = m.level > 1, a = 1.65, b = 19.65, y0 = 10.8, y1 = 12.0, holes = OPENS.map(([p, q], i) => { const l = PILLARS[i + 1][1], r = PILLARS[i + 2][0], w = r - l; return light(l, r, y0, y1, [(p - l) / w, (q - l) / w], { style: { vent: [0, 0.78, 0] }, frame: 0.055, deep: 0.06, ledge: false, curtains: false }); });
  laidWall(m, T, { u0: a, u1: b, o: 0, y0: 8.6, top: [[a, 12.1], [b, 12.1]] }, { look: WALL, holes: [light(2.0, 2.5, 10.7, 11.6, [], { ledge: false }), ...holes] }, 1, 13);
  for (const [u, w] of [[a, -1], [b, 1]]) laidFlank(m, T, u, w, { o0: TALL.o, o1: 0, y0: 8.6, top: 12.1 }, { look: WALL }, 14);
  lid(m, [[a - 0.1, 0.12], [b + 0.12, 0.12], [b + 0.12, TALL.o], [a - 0.1, TALL.o]].map(([u, v]) => at(T, u, v)), 12.645, FELT);
  const rim = [[a, TALL.o], [a, 0], [b, 0], [b, TALL.o]].map(([u, v]) => at(T, u, v)); edge(m, rim, 11.98, 12.5, NAVY, 0.07); edge(m, rim, 12.5, 12.65, LEAD, 0.14);
  if (m.level > 0.5) { for (const [p, q] of PILLARS.slice(1)) m.box(T, p, q, 0, 0.06, y0 - 0.1, y1, SMOOTH); m.box(T, a, b, 0, 0.09, 10.66, 10.76, SMOOTH, { under: true }); m.box(T, a, b, 0, 0.05, 10.12, 10.24, SMOOTH, { under: true }); }
  if (!fine) return;
  OPENS.forEach(([p, q], i) => { const l = PILLARS[i + 1][1], r = PILLARS[i + 2][0], f = T, y = y0 + 0.07, t = y1 - 0.07; windowPapers(m, f, -0.052, [[l + 0.07, p - 0.06, y, t, BLIND[i % 3]], [q + 0.06, r - 0.07, y, t, BLIND[(i + 1) % 3]]]); m.box(T, p - 0.07, q + 0.07, -0.05, 0.03, y0, y0 + 0.08, WHITE); for (const u of [p - 0.05, q + 0.05]) m.box(T, u - 0.045, u + 0.045, -0.05, 0.03, y0, y1, WHITE); m.box(T, p, q, -0.05, 0.03, y1 - 0.34, y1 - 0.27, WHITE, { under: true }); });
  for (const u of [10.95, 16.35]) m.pipe(T, u, 0.1, 8.9, 12.6, WHITE);
  m.flat(T, [[2.1, -0.07, 11.0], [2.35, -0.07, 11.0], [2.35, -0.07, 11.18], [2.1, -0.07, 11.18]], [0, 1, 0], of('render', 0xd8dad4));
}

// ---- the dining room: one storey under a wide flat roof, glazed to the car park, and the porch before it
const DINING = [[1.8, -3.4], [-5.95, -3.4], [-14.2, -6.94], [-17.3, -6.5], [-17.1, -13.4], [-15, -13.8], [-15, -15.1], [-13.1, -16.7], [-7.9, -18.9], [2.5, -19.1]];
function diningRoom(m) {
  const fine = m.level > 1, P = DINING.map(([u, o]) => at(T, u, o)), top = 14.95, bay = (u0, u1, split) => light(u0, u1, 13.15, 14.55, split, { style: { vent: split.map(() => 0.8).concat(0.8) }, frame: 0.075, deep: 0.08, ledge: false, curtains: false });
  laidWall(m, T, { u0: -5.95, u1: 1.8, o: -3.4, y0: 8.8, top: [[-5.95, top], [1.8, top]] }, { look: WALL, holes: [bay(-5.8, -2.6, [0.25, 0.5, 0.75]), bay(-1.9, 0.95, [0.34, 0.68])] }, 1, 21);
  laidFlank(m, T, 1.8, 1, { o0: TALL.o, o1: -3.4, y0: 12.3, top }, { look: WALL }, 22); m.flat(T, [[1.8, TALL.o + 0.02, 12.4], [2.52, TALL.o + 0.02, 12.4], [2.52, TALL.o + 0.02, top], [1.8, TALL.o + 0.02, top]], [0, 1, 0], DUSK);
  const turned = [[1.75, 2.45], [2.95, 3.9], [4.9, 5.6], [5.85, 6.55]]; // from the corner, as P928 shows them over the roof in front
  P.slice(1).forEach((b, i) => { if (i < 1) return; const a = P[i], { long } = between(b, a), holes = i === 1 ? turned.map(([p, q]) => light(long - q, long - p, 13.05, 14.3, [], { style: { vent: [0.72] } })) : i === 3 ? [light(1.2, 2.6, 13.1, 14.3, [0.5]), light(4.0, 5.4, 13.1, 14.3, [0.5])] : []; run(m, b, a, 11, top, holes, WALL, 23 + i); });
  const cut = [0, 1, 8, 9].map((i) => P[i]); lid(m, cut, top + 0.06); lid(m, [1, 2, 5, 6, 7, 8].map((i) => P[i]), top + 0.06); lid(m, [2, 3, 4, 5].map((i) => P[i]), top + 0.06); lid(m, [[1.8, -3.4], [2.55, -5.2], [2.55, -19.1]].map(([u, o]) => at(T, u, o)), top + 0.06);
  const rim = [...P].reverse(); edge(m, rim, 14.63, 14.9, NAVY, 0.09); edge(m, rim, 14.9, top + 0.07, LEAD, 0.14);
  // the porch: glass on three sides and overhead, falling to the front between white bars, a tall white pier at its right-hand end
  const a = -3.3, b = 1.42, out = 2.1, bars = [0.2, 0.4, 0.6, 0.8];
  glassLean(m, T, { u0: a, u1: b, top: [-3.38, 12.5], foot: [out, 11.95], pane: 0.78, look: WHITE });
  laidWall(m, T, { u0: a, u1: b, o: out, y0: 8.6, top: [[a, 11.98], [b, 11.98]] }, { look: WHITE, holes: [light(a + 0.06, b - 0.06, 9.7, 11.9, bars, { style: { vent: [0.68, 0.68, 0.68, 0.68, 0.68] }, frame: 0.075, deep: 0.05, ledge: false, curtains: false })] }, 1, 31);
  for (const [u, w] of [[a, -1], [b, 1]]) laidFlank(m, T, u, w, { o0: -3.4, o1: out, y0: 8.6, top: [[-3.4, 12.46], [out, 11.95]] }, { look: WHITE, holes: [light(-3.2, out - 0.08, 9.9, 11.85, [0.25, 0.5, 0.75], { frame: 0.075, deep: 0.05, ledge: false, curtains: false })] }, 32);
  if (fine) { const n = 5, w = (b - a - 0.12) / n, sky = gloss(0x9fb0b4, 'varnish'); for (let i = 0; i < n; i++) for (const [p, q] of [[9.78, 11.12], [11.24, 11.84]]) { const u = a + 0.06 + i * w; m.flat(T, [[u + 0.07, out - 0.045, p], [u + w - 0.07, out - 0.045, p], [u + w - 0.07, out - 0.045, q], [u + 0.07, out - 0.045, q]], [0, 1, 0], sky); } }
  m.box(T, 1.4, 1.85, out - 0.9, out + 0.06, 8.6, 12.72, SMOOTH, { back: true }); if (fine) m.box(T, a - 0.05, b, out - 0.02, out + 0.09, 11.9, 12.02, WHITE, { under: true });
  // the tall white flagpole on the terrace behind, seen over the roof from the quay and the beach (P928, P464, P82); its flag is left out
  if (m.level > 0.5) flagpole(m, T, -7.35, -22.6, 15.2, 24.1, { r: 0.07, look: { ...WHITE, whole: true } });
}

// ---- the white first floor that runs on over the old stone house's end, and the bedrooms in two storeys along the harbour side
const G1 = at(T, 19.76, -8.4), G2 = at(D, -6.35, -4.05), G3 = at(D, -11.95, -4.05);
function link(m) {
  const top = 15.25; run(m, G1, G2, 12, top, [light(0.1, 3.6, 13.0, 14.45, [0.2, 0.4, 0.6, 0.8], { frame: 0.075, curtains: false })], WALL, 41); run(m, G2, G3, 12, top, [light(1.05, 3.7, 12.85, 13.8, [0.2, 0.4, 0.6, 0.8], { frame: 0.075 })], WALL, 42);
  m.flat(LAND, [G1, G2, G3, at(D, -11.95, 4.6), at(T, 19.76, -12)].map(([x, z]) => [x, z, 12.0]), [0, 0, -1], SHADE);
  const A = at(D, -7.3, 4.9), B = at(D, -7.2, -3.2), C = at(D, -11.95, -3.2); run(m, A, B, 6.4, 12.02, [], SHADE, 43); run(m, B, C, 6.4, 12.02, [], SHADE, 44);
  edge(m, [G1, G2, G3], top - 0.02, top + 0.1, SMOOTH, 0.05);
}
const COLUMNS = [[2.2, 3.2], [5.1, 6.05], [7.75, 8.8], [10.4, 11.3], [13.1, 14.0]];
const END = [at(F, 15.3, 0), [66.9, -688.4]], COURT = [[71.6, -682.9], [71.6, -680], [73.4, -676.6], [76.3, -676.4], [79.3, -679.3]];
function bedrooms(m) {
  const top = 16.25, L = 15.3, flat = 16.2, low = 13.2, hole = (u0, u1, y0, y1) => light(u0, u1, y0, y1, [0.5], { style: { vent: [0, 0.7] } });
  laidWall(m, F, { u0: -1.2, u1: L, y0: 9.6, top: [[-1.2, top], [L, top]] }, { look: WALL, holes: [light(-0.72, -0.3, 12.25, 12.7), { u0: 0.1, u1: 0.85, y0: 10.5, y1: 12.65, style: 'door', leaf: 'half', paint: of('boards', 0x5f6163), frame: WHITE, deep: 0.12, sill: false }, ...COLUMNS.flatMap(([a, b]) => [hole(a, b, 14.0, 15.35), hole(a, b, 11.35, 12.6)])] }, 1, 51);
  run(m, END[0], END[1], 9.6, top, [light(1.7, 2.1, 14.0, 14.8)], WALL, 52); run(m, END[1], [71.9, -684], 12.5, top, [], WALL, 53); run(m, [71.6, -682.9], [66.7, -681.9], 12.5, 13.5, [], WALL, 54); run(m, [66.9, -688.4], [66.7, -681.9], 12, 13.5, [], WALL, 55); run(m, [66.7, -681.9], [71.5, -666.5], 12.5, top, [], WALL, 56);
  // its flat roof, in pieces round the sunk court
  const felt = FELT, hi = (p) => lid(m, p, flat, felt), lo = (p, y = low) => lid(m, p, y, felt), W = at(M, 16.8, -0.76), E = at(M, 0.54, -0.76);
  hi([[83.2, -683.2], END[0], END[1], [71.9, -684], [79.3, -679.3], [82.5, -677.3]]); hi([[66.7, -681.9], [71.6, -682.9], [73.4, -676.6], W, [71.5, -666.5]]); hi([[73.4, -676.6], [85, -676], E, W]); hi([[79.3, -679.3], [82.5, -677.3], [82.5, -676.12], [76.3, -676.45]]);
  lo([END[1], [71.9, -684], [71.6, -682.9], [66.7, -681.9]], 13.42); lo([[71.9, -684], ...COURT.slice().reverse(), [71.6, -682.9]].slice(0, 6)); lo([at(F, -1.2, 0), [83.2, -683.2], [82.5, -676.1], [85, -676], [85, -682]], 13.0);
  const pit = [...COURT, [71.9, -684]]; pit.forEach((p, i) => run(m, pit[(i + 1) % pit.length], p, low - 0.1, top - 0.02, [], WALL, 60 + i));
  run(m, [82.5, -676.1], [83.2, -683.2], 12.9, top - 0.02, [], WALL, 66); run(m, [85, -676], [82.5, -676.1], 12.9, top - 0.02, [], WALL, 67); run(m, G3, [85, -676], 12.9, 15.6, [], WALL, 68); run(m, [85, -676], E, 15.3, top, [], WALL, 69);
  // over the link and behind the slate wing it lies a step lower
  const B0 = at(T, 19.76, -12), B1 = at(T, 10.7, -12); lid(m, [G2, G1, B0, [85, -676], G3], 15.3, felt); lid(m, [B0, B1, at(T, 9.6, -19.3), E, [85, -676]], 15.55, felt); lid(m, [at(T, 9.6, -19.3), at(M, 0.54, -5.05), E], 15.55, felt); run(m, B0, G1, 15.2, 15.3, [], WALL, 70);
  edge(m, [at(F, -1.2, 0), at(F, L, 0), END[1]], top - 0.03, top + 0.09, SMOOTH, 0.05);
  // the tall white stack at its far corner
  m.box(F, 15.5, 16.4, -4.2, -3.3, 9.6, 17.4, WALL, { back: true }); if (m.level > 1) { m.box(F, 15.44, 16.46, -4.26, -3.24, 17.25, 17.42, SMOOTH, { under: true, back: true }); m.mesh.bar(F.at(15.95, -3.75, 17.4), F.at(15.95, -3.75, 17.75), 0.11, of('concrete', 0x8a5a45), 8); }
}

// ---- the small gabled wing behind the front block
function smallWing(m) {
  gabledBlock(m, T, { u0: 2.5, u1: 16.4, ridge: [-17.05, 20.15], front: { o: -14.15, eave: [-14.0, 18.35] }, back: { o: -19.1, eave: [-19.2, 18.5] }, foot: 14.6, cover: SLATE, slates: { ...BROWN, back: undefined }, crest: CREST, fascia: BLACK, spout: BLACK, barge: { look: WHITE, high: 0.16 }, over: [0.14, 0.05], seed: 71, walls: { front: { look: WALL, foot: 15.3 }, back: { look: WALL }, left: { look: WALL, holes: [light(-17.55, -16.6, 15.5, 17.4, [0.5], { style: { vent: [0.62, 0.62] }, ledge: false })] }, right: { look: WALL } } });
  const { g, s } = outward(T, 2.5, -1); if (m.level > 0) bargeLine(m, g, [[-19.22, 18.5], [-17.05, 20.16], [-13.98, 18.35]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), 0.17, 0.2, BLACK);
}

const hotel = (m) => { const w = uncutWalls(m); frontBlock(w); slateWing(w); terrace(w); diningRoom(w); link(w); bedrooms(w); smallWing(w); farHalf(m); garden(m); };

// ---- the tall house behind: four square walls under a hipped roof, its name along the harbour side
const S = { u0: 0.54, u1: 16.8, o0: -0.76, o1: -12.66 };
function tallHouse(m) {
  const eave = 22.7, n = [[2.4, 3.25], [6.35, 7.1], [10.3, 11.15], [14.25, 15.05]].flatMap(([a, b]) => [sash(a, b, 20.2, 21.9), sash(a, b, 16.7, 18.45)]), W = { y0: 15.4, top: eave };
  laidWall(m, M, { u0: S.u0, u1: S.u1, o: S.o0, y0: W.y0, top: [[S.u0, eave], [S.u1, eave]] }, { look: WALL, holes: n }, 1, 81); laidWall(m, M.back(0, 0), { u0: -S.u1, u1: -S.u0, o: -S.o1, y0: 15.4, top: [[-S.u1, eave], [-S.u0, eave]] }, { look: WALL, holes: flipped(-1, [sash(3, 3.9, 19.9, 21.5), sash(7.5, 8.4, 19.9, 21.5), sash(12.5, 13.4, 19.9, 21.5)]) }, 1, 82); for (const [u, w] of [[S.u0, -1], [S.u1, 1]]) laidFlank(m, M, u, w, { o0: S.o1, o1: S.o0, ...W }, { look: WALL }, 83);
  hippedRoof(m, M, { ...S, R: [[7.0, -6.73], [11.2, -6.73]], top: 26.78, eave, over: 0.17, slate: GREY.slate, growth: GREY.growth, grown: GREY.grown, wide: 0.34, gauge: 0.24, seed: 84, fascia: WHITE, hips: CREST });
  lettering(m, M, 'tregarthens hotel', { mid: 8.8, o: S.o0 + 0.02, y: 18.75, high: 0.6, wide: 12.4, look: gloss(0x23262e, 'black') });
  if (m.level > 1) for (const [u, o] of [[5.6, -8.9], [7.4, -9.3], [9.4, -8.8]]) m.box(M, u - 0.16, u + 0.16, o - 0.16, o + 0.16, 24.9, 25.95 - 0.68 * (Math.abs(o + 6.73) - 2) * 1, DARK, { back: true });
}
const slopes = (m, a, b, top, foot, { slate, growth, grown, wide, gauge, seed }, c) => { const d = Math.hypot(foot[0] - top[0], foot[1] - top[1]); slated(m, M, { left: (v) => a + ((c - a) * v) / d, right: (v) => b - (2.4 * v) / d, top, foot, slate, growth, grown, wide, gauge, seed }); };
// The roofs that tie it to the gabled house before it, brown slate, and the white box below them
function tie(m) {
  const P = [-4.24, -7.4], ridgeY = 24.3, skin = (seed) => ({ slate: BROWN.slate, growth: BROWN.growth, grown: BROWN.grown, wide: 0.32, gauge: 0.23, seed }), tip = [8.5, -21.6, ridgeY];
  laidWall(m, T, { u0: 4.3, u1: 9.68, o: -19.45, y0: 15.3, top: [[4.3, 22.5], [9.68, 22.55]] }, { look: WALL, holes: [light(5.6, 7.4, 20.7, 21.6, [0.33, 0.67])] }, 1, 91); laidFlank(m, T, 4.3, -1, { o0: -23.5, o1: -19.45, y0: 20, top: 22.5 }, { look: WALL }, 92); laidWall(m, M, { u0: -5.3, u1: 0.56, o: -5.05, y0: 15.4, top: [[-5.3, 22.55], [0.56, 22.6]] }, { look: WALL, holes: [sash(-1.4, -0.45, 19.4, 20.85)] }, 1, 93);
  const o = { over: 0.14, ...skin(94) }; facetSlope(m, T, [4.3, -23.9], [4.3, -19.45], 22.5, tip, o); facetSlope(m, T, [4.3, -19.45], [9.68, -19.45], 22.5, tip, { ...o, seed: 95 });
  // along the tall house's own line: one slope to the harbour, a long low one back to the town
  const foot = [-5.05, 22.6]; for (const [seed, top, low] of [[96, [P[1], ridgeY], [foot[0] + 0.14, foot[1] - 0.1]], [97, [P[1], ridgeY], [-12.7, 22.4]]]) m.level > 1 ? slopes(m, P[0], 4.5, top, low, skin(seed), seed === 96 ? -5.35 : -2.6) : m.flat(M, [[P[0], ...top], [4.5, ...top], [2, ...low], [seed === 96 ? -5.35 : -2.6, ...low]], [0, 0, 1], { ...of('slate', 0x6a6056), whole: true });
  if (m.level > 1) m.mesh.bar(M.at(P[0], P[1], ridgeY + 0.05), M.at(4.2, P[1], ridgeY + 0.05), 0.075, CREST, 7); if (m.level > 0.5) m.box(M, -5.3, 0.5, -5.05, -4.93, 22.36, 22.5, WHITE, { under: true });
  laidWall(m, M.back(0, 0), { u0: -0.56, u1: 3.0, o: 12.6, y0: 16, top: [[-0.56, 22.4], [3.0, 22.4]] }, { look: WALL }, 1, 98);
}

// ---- the gabled house before it, its end to the town cut off at the top by a small hip, a balcony under that
const J = { u0: 0.5, u1: 7.6, mid: -24, ridge: 23.9, front: [-19.15, 19.7], back: [-28.3, 20.15] };
function gabledHouse(m) {
  const fine = m.level > 1, hip = [21.5, 1.5], lineOf = clippedGable(J, hip[0]), glass = (a, b, y0, y1, split = [], more) => light(a, b, y0, y1, split, { ledge: false, ...more });
  const holes = [glass(-25.45, -23.9, 19.35, 21.25, [0.5]), glass(-23.4, -22.1, 19.35, 21.25, [0.6]), glass(-26.6, -25.2, 17.65, 18.8, [0.5]), { u0: -24.25, u1: -23.25, y0: 16.75, y1: 18.8, style: 'door', leaf: 'glazed', paint: gloss(0x4a5157, 'grey'), frame: WHITE, deep: 0.1, sill: false }, glass(-22.5, -20.65, 17.75, 18.75, [0.5])];
  laidFlank(m, T, J.u0, -1, { o0: J.back[0], o1: J.front[0], y0: 15.2, top: lineOf.map(([o, y]) => [o, y - 0.05]) }, { look: WALL, holes }, 101);
  laidWall(m, T, { u0: J.u0, u1: J.u1, o: J.front[0], y0: 15.2, top: [[J.u0, J.front[1]], [J.u1, J.front[1]]] }, { look: WALL, holes: [light(1.15, 1.9, 17.7, 18.65)] }, 1, 102); laidWall(m, T.back(0, 0), { u0: -J.u1, u1: -J.u0, o: -J.back[0], y0: 15.2, top: [[-J.u1, J.back[1]], [-J.u0, J.back[1]]] }, { look: WALL }, 1, 103);
  clippedRoof(m, T, { ...J, left: hip, over: 0.16, skin: { slate: [0x6a6a66, 0x74736e, 0x605f5c, 0x7d7b74], growth: GREY.growth, grown: GREY.grown, wide: 0.3, gauge: 0.22 }, caps: LEAD, verge: BLACK, spout: BLACK, small: { slate: [0x42464d, 0x4a4e55, 0x3c4047, 0x52565c], grown: () => 0 }, seed: 104 });
  if (fine) for (const u of [3.6, 4.5, 5.4]) m.box(T, u - 0.12, u + 0.12, -22.5, -22.2, 22.2, 22.72, DARK, { back: true });
  // the dormer to the harbour: dark slate cheeks under a small hipped roof
  const P = [[J.mid, J.ridge], J.front]; boxDormer(m, T, { u0: 1.7, u1: 3.4, o: -19.5, foot: 19.95, lid: 21.55, slope: P, holes: [light(1.85, 3.25, 20.4, 21.45, [0.5], { ledge: false })], look: WHITE, cheeks: DARK, edge: WHITE, cover: DARK, over: 0.1, thick: 0.1 });
  const cap = (u0, u1, o0, o1, ridge, top, eave, seed, sides) => hippedRoof(m, T, { u0, u1, o0, o1, R: ridge, top, eave, over: 0.1, slate: [0x42464d, 0x4a4e55, 0x3c4047, 0x52565c], growth: GREY.growth, grown: () => 0, wide: 0.28, gauge: 0.2, seed, sides, hips: LEAD });
  cap(1.65, 3.45, -19.42, -23.4, [[2.55, -20.4], [2.55, -23.2]], 22.5, 21.58, 105, ['front', 'left', 'right']);
  // its fellow on the other slope, of which P464 shows the roof and the survey the ridge; its window is judged
  const B = T.back(0, 0), turned = P.map(([o, y]) => [-o, y]); turned[1] = [-J.back[0], J.back[1]]; boxDormer(m, B, { u0: -3.9, u1: -2.0, o: 27.75, foot: 20.3, lid: 22.02, slope: turned, holes: [light(-3.7, -2.2, 20.95, 21.95, [0.5], { ledge: false })], look: WHITE, cheeks: DARK, edge: WHITE, cover: DARK, over: 0.1, thick: 0.1 });
  cap(1.95, 3.95, -25, -27.8, [[2.95, -25.1], [2.95, -26.8]], 22.9, 22.05, 106, ['back', 'left', 'right']);
  // the balcony: a dark deck on brackets and a rail of thin bars
  const { g, s } = outward(T, J.u0, -1), a = Math.min(s * -25.8, s * -21.95), b = Math.max(s * -25.8, s * -21.95), y = 19.3, IRON = gloss(0x3b3c3f, 'black'); m.box(g, a, b, 0, 1.1, y - 0.2, y, { ...IRON, whole: true }, { under: true, back: true });
  if (fine) { for (const u of [a + 0.3, (a + b) / 2, b - 0.3]) m.mesh.bar(g.at(u, 0.02, y - 0.85), g.at(u, 0.95, y - 0.2), 0.035, IRON, 5); barRail(m, g, [[a + 0.05, 0.02, y], [a + 0.05, 1.05, y], [(a + b) / 2, 1.05, y], [b - 0.05, 1.05, y], [b - 0.05, 0.02, y]], { high: 1.1, gap: 0.12, look: IRON }); for (const d of [0, 1]) m.flat(g, [[a + 0.12, 1.04, y + 0.12], [(a + b) / 2, 1.04, y + 0.12], [(a + b) / 2, 1.04, y + 1.02], [a + 0.12, 1.04, y + 1.02]], [0, d ? 1 : -1, 0], gloss(0x9fb0b4, 'varnish')); } else if (m.level > 0.5) m.box(g, a, b, 1.0, 1.06, y + 0.95, y + 1.12, { ...IRON, whole: true }, { under: true, back: true });
}
// ---- outside: the bank before the sun terrace, grown over with low shrubs down to the car park, a rough wall at its left foot (P1606). The survey, flown another year, has a level top there ten metres up, which would hide the white wall the photograph shows
const RUBBLE = { ...GREY_RUBBLE, swell: 0, tones: hexes([0x8d8273, 0x998d7d, 0x80766a, 0xa39887]), look: of('coursed', 0x998673), mortar: of('concrete', 0x7f7262) };
// How high the shrubs stand at [u, o], in centimetres over 6 m; 0 where there are none.
const shrubs = (u, o) => { if (u < 8.6 || u > 22.6 || o < 1.7 || o > 7.4 - 0.05 * u) return 0; const crest = 335 + 30 * Math.exp(-((u - 11.8) ** 2)) + 55 * Math.min(1, Math.max(0, (u - 16.5) / 3)) - 45 * Math.max(0, u - 21); const lumps = 22 * Math.sin(u * 1.7 + o * 0.6) * Math.cos(o * 1.1 + u * 0.35) + 14 * Math.sin(u * 3.9 - o * 1.9), side = Math.min(u - 8.6, 22.6 - u); return Math.max(40, crest - 48 * Math.max(0, o - 3.4) + lumps * Math.min(1, 0.4 + o * 0.15) - 45 * Math.max(0, 1 - side) - 30 * Math.max(0, 2.4 - o)); };
const SHRUBS = Array.from({ length: 48 }, (_, j) => Array.from({ length: 50 }, (_, i) => { const x = 93.5 + i * 0.5 - T.x, z = -696 + j * 0.5 - T.z; return Math.round(shrubs(x * T.t[0] + z * T.t[1], x * T.n[0] + z * T.n[1])); }));
const GORSEY = [0x5f6b2e, 0x6c7834, 0x525f2a, 0x7c7f3c, 0x475426, 0x8a8446].map((h) => of('render', h));
// The plants on the left of the bank: an old flax, a young feather palm, two young cabbage palms and what grows between. [kind, u, o, height over the sea, size]
const EDGED = [['greenflax', 2.6, 3.2, 9.0, 1.35], ['greenflax', 3.9, 3.6, 8.9, 1.15], ['bronzeflax', 6.7, 3.4, 9.0, 0.95], ['featherbush', 1.9, 3.8, 8.8, 0.7], ['bronzebush', 3.1, 5.0, 8.4, 0.75], ['lushstraps', 4.5, 5.3, 8.3, 0.8], ['featherbush', 5.8, 5.2, 8.2, 0.75], ['lushstraps', 7.3, 4.7, 8.4, 0.8], ['featherbush', 8.3, 5.3, 8.1, 0.8], ['russet', 7.1, 5.6, 8.1, 0.7], ['bronzebush', 13.5, 2.2, 9.1, 0.5]];
function outside(m) {
  const fine = m.level > 1, put = (rows) => plant(m.mesh, rows.map(([kind, u, o, v, size], i) => [kind, ...at(T, u, o), v, size, i * 2.4]), m.level, true);
  thicket(m, { at: [93.5, -696], cell: 0.5, base: 6, heights: SHRUBS, foot: 5.9, deep: 1.6, wild: () => -0.1, bush: GORSEY, leaves: 1300, few: () => 0.4 });
  for (const [line, top, seed] of [[[[1.9, 6.9], [5.2, 6.7], [9.2, 6.5]], [8.45, 8.1], 7], [[[-3.4, 6.6], [0.2, 6.9]], [9.3, 9.0], 9]]) lineWall(m, T, line, { foot: 5.9, top, wide: 0.5, seed, how: RUBBLE, cap: RUBBLE.tones.map((color) => ({ ...of('concrete', 0xffffff), color })) });
  if (m.level > 0.5) { put(fine ? EDGED : EDGED.filter((r) => r[4] > 1)); tubPalm(m, T, 5.3, 3.3, 9.2); for (const [u, o, y, s] of [[8.1, 3.3, 9.0, 0.95], [12.8, 2.6, 9.1, 0.75]]) forkedPalm(m, T, { at: [u, o], foot: y, fork: y + 0.7, r: 0.08, heads: [[u, o, y + 1.0, s]] }); }
  // the hotel's board over the car park: white, sea-green below; what it says can't be read
  if (fine) { const b = [6.05, 7.3], o = 6.2; for (const u of [6.15, 7.2]) m.box(T, u - 0.04, u + 0.04, o - 0.1, o - 0.02, 6, 9.3, WHITE, { back: true }); m.box(T, ...b, o - 0.02, o + 0.02, 8.5, 9.32, WHITE, { under: true, back: true }); m.flat(T, [[b[0] + 0.03, o + 0.022, 8.53], [b[1] - 0.03, o + 0.022, 8.53], [b[1] - 0.03, o + 0.022, 8.86], [b[0] + 0.03, o + 0.022, 8.92]], [0, 1, 0], gloss(0x8fc4c6, 'blue')); }
  // the terrace before the gabled house: its chairs and tables under blue sheets for the night (P464)
  if (fine) for (const [u, o, l, w, h] of [[-1.3, -22.3, 0.85, 0.5, 0.8], [-1.8, -24.2, 0.6, 0.45, 0.7], [-3.8, -21.8, 0.7, 0.45, 0.72]]) { const g = 16.3 - 0.08 * (o + 24); block(m, T, u - l, u + l, o - w, o + w, g - 0.3, g + h, of('render', 0x2a3c62), { c: 0.14, back: true }); }
}
const garden = (m) => { outside(m); grow(m, 'tregarthenshotel'); };
const house = (m) => { const w = uncutWalls(m); tallHouse(w); tie(w); gabledHouse(w); };
export const TREGARTHENS_HOTEL = { 233006485: built(hotel), 233006487: built(house) };
