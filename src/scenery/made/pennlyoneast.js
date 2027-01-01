// The cluster of low houses just east of Pennlyon, above Porthcressa, Hugh Town: the blue house with its north wing and its two garage doors, the gabled wing beside the palms, the white upper storey with the round window
// and the long balcony, the glazed front room, and the brown hipped roof behind (all OpenStreetMap 233000852); the white slated house in front of the blue one (992434015); the grey slated one towards the lane (992434016).
// P22 (September 2018, from the air), P1431, P1121 (2024), P44 and P24, with P447: cameras solved together with the height survey's roofs, each within 1.3 pixels. P1412 shows the white slated house's front close to, P102 the corner of the glazed room.
// The blue house is as it was in 2018; P1121 shows it painted white, and the survey that its north wing has since been raised by more than a metre.
// Judged, for no photograph shows them: every wall that looks north, the grey house's walls and openings, the west wall of the gabled wing below the hedge, what stands behind the long glazing.
// T is the blue house's frame, B the white one's: u runs to the east, o out to the south; heights are above mean sea level.
import { glazing } from '../kit.js';
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { bunting, hoop, pipeRun } from '../kit/fittings.js';
import { barRail } from '../kit/metal.js';
import { boxDormer, crest, hippedEnd, hippedRoof, hippedSlope, vergeBed } from '../kit/roofs.js';
import { flatBlock, gabledBlock, gabledCross, GREY_RUBBLE, laidWall } from '../kit/walls.js';
import { casement, roundWindow, sillsAt, upAndOver } from '../kit/windows.js';
import { eastTerrace, palmGarden } from './pennlyoneastgarden.js';

const T = new Frame(240.946, -471.723, 0.97446, 0.22456), B = new Frame(250.69, -458.322, 0.9276, 0.37357), BN = B.back(0, 0), BE = (u) => B.across(u, 0, 1), BW = (u) => B.across(u, 0, -1);
const WHITE = of('render', 0xf0f0ec), BLUE = of('render', 0x2f7ca8), TRIM = gloss(0xf3f4f3), DARK = gloss(0x25282b, 'black'), TAN = gloss(0x84541f, 'brown'), FELT = of('concrete', 0x8b8f8f), PALE = of('concrete', 0xb9b8b0), OCHRE = of('concrete', 0xa0763c), GREYCREST = of('concrete', 0x757a7a), CURB = of('concrete', 0xa9a9a2);
const kind = (slate, growth, grown, afar, more) => ({ cover: of('slate', afar), slates: { slate, growth, grown, wide: 0.27, gauge: 0.2, vary: 0.07, ...more } });
const GREEN = kind([0x66706d, 0x6c7672, 0x5f6966], [0x7b8479, 0x838a7c], lichen({ ridge: 0.1, all: 0.05 }), 0x67716e), GREY = kind([0x757c7b, 0x7b8280, 0x6f7675], [0x888d86, 0x7f857c], lichen({ ridge: 0.04, all: 0.03 }), 0x757c7b, { vary: 0.07 });
const DUSK = kind([0x464950, 0x4b4f54, 0x41444a], [0x595850, 0x605d50], lichen({ ridge: 0.1, all: 0.05 }), 0x474b50), UMBER = kind([0x565049, 0x5c554f, 0x504944], [0x7c6136, 0x886b3a], lichen({ ridge: 0.3, all: 0.04 }), 0x58514a), BROWN = kind([0x655a4c, 0x6d6051, 0x5e5346], [0x9b7230, 0xaa7e36, 0x906a34], lichen({ ridge: 0.5, all: 0.05 }), 0x675b4c);
const INK = kind([0x4d5661, 0x535c67, 0x475059], [0x646a6c, 0x6b6e6a], lichen({ ridge: 0.06, all: 0.04 }), 0x4e5762), SEDGE = kind([0x51473d, 0x584d42, 0x4a4138], [0x705b37, 0x7b643a], lichen({ ridge: 0.3, all: 0.1 }), 0x544940), PEARL = kind([0x868c8c, 0x8d9392, 0x7f8585], [0x999d95, 0xa09f90], lichen({ ridge: 0.06, all: 0.05 }), 0x868c8c);
const two = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: TRIM, ...more }), dark = (u0, u1, y0, y1, split = []) => casement(u0, u1, y0, y1, { split }, { paint: DARK, frame: 0.05, deep: 0.1 }), gap = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.12 });
const some = (m, list) => (m.level > 0.5 ? list : []), door = (u0, u1, y0, y1, paint = TRIM, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, paint, frame: TRIM, step: false, sill: false, deep: 0.1 });
const place = (f, list) => list.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z]; });

// A rooflight in a slope: f looks down it, its ridge `mid` and its eave at o, y; k: the shares of the slope it lies between
const light = (m, f, u0, u1, [mid, ridge], [o, y], from, to, sash) => { if (m.level > 0.5) m.skylight(f, { u0, u1, mid, ridge, o, y, from, to, sash }); };

// The blue house: one long roof, three small dark windows in its west gable, a lower wing to the lane with the garage doors in its side
function blueHouse(m) {
  const foot = 4.2, ridge = [-2.87, 10.03], front = { o: -0.22, eave: [0.05, 7.88] }, back = { o: -5.85, eave: [-6.1, 7.65] }, garage = [[-10.86, -8.89], [-8.2, -6.23]].map(([a, b]) => gap(a, b, 4.6, 6.9));
  gabledBlock(m, T, { u0: -0.19, u1: 12.67, ridge, front, back, foot, ...GREEN, crest: GREYCREST, over: [0.1, 0.05], barge: { look: DARK, high: 0.2 }, spout: DARK, seed: 3, walls: { front: { look: BLUE }, left: { look: BLUE, holes: some(m, [dark(-4.88, -4.15, 5.85, 6.92), dark(-3.77, -3.25, 5.85, 6.9), dark(-2.5, -1.26, 5.85, 6.86, [0.5])]) }, right: { look: WHITE }, back: { look: BLUE, holes: some(m, [dark(4.9, 6.5, 5.7, 6.9, [0.5]), two(2.2, 3.4, 5.75, 6.9)]) } } });
  gabledCross(m, T, { way: -1, mid: 9.8, half: 2.45, from: -4.2, to: -11.3, top: 8.7, eave: [2.62, 6.96], foot, ...SEDGE, crest: GREYCREST, over: 0.08, barge: { look: DARK, high: 0.16 }, spout: DARK, seed: 5, walls: { low: { look: BLUE, holes: some(m, garage) }, high: { look: BLUE }, end: { look: BLUE, holes: some(m, [two(9.2, 10.4, 5.7, 6.9)]) } } });
  if (m.level > 0.5) for (const h of garage) upAndOver(m, T.across(7.35, 0, -1), { ...h, look: TAN });
  // two rooflights at the west end, a larger one propped open at the east (P1431, P22)
  const S = [ridge, [0.05, 7.88]]; light(m, T, 1.05, 1.75, ...S, 0.36, 0.72); light(m, T, 2.8, 3.5, ...S, 0.36, 0.72); light(m, T, 8.55, 9.6, ...S, 0.3, 0.66, DARK); if (m.level > 1) { m.flat(T, [[8.6, -1.9, 9.42], [9.55, -1.9, 9.42], [9.55, -0.98, 9.1], [8.6, -0.98, 9.1]], [0, 0.33, 1], gloss(0x9fb0ba, 'grey')); m.flat(T, [[8.6, -1.9, 9.39], [9.55, -1.9, 9.39], [9.55, -0.98, 9.07], [8.6, -0.98, 9.07]], [0, -0.33, -1], DARK); }
}

// The white slated house: P1412 stands before its front: two dark rooflights, a window with a narrow light and a broad one, another by the palm
function slatedHouse(m) {
  const foot = 4.2, ridge = [3.81, 9.57], eave = [6.98, 7.39], panes = [casement(7.55, 9.2, 5.65, 6.72, { split: [0.3] }, { deep: 0.07, paint: TRIM }), casement(10.75, 12.2, 5.65, 6.72, { split: [0.5] }, { deep: 0.07, paint: TRIM })];
  gabledBlock(m, T, { u0: 6.8, u1: 12.64, ridge, front: { o: 6.8, eave }, back: { o: 0.25, eave: [0.12, 7.03] }, foot, ...GREY, crest: GREYCREST, over: [0.06, 0.06], barge: { look: PALE, high: 0.15 }, fascia: TRIM, spout: TRIM, seed: 7, walls: { front: { look: WHITE, holes: some(m, panes) }, left: { look: WHITE, holes: some(m, [gap(0.85, 2.87, 4.5, 6.8), door(3.34, 4.15, 4.6, 6.8, TAN, 'panel')]) }, right: { look: WHITE }, back: { look: WHITE } } });
  if (m.level > 0.5) { upAndOver(m, T.across(6.8, 0, -1), { u0: 0.85, u1: 2.87, y0: 4.5, y1: 6.8, look: TAN }); m.box(T, 7.42, 9.32, 6.8, 6.86, 6.76, 6.84, TRIM, { under: true }); }
  if (m.level > 1) { sillsAt(m, T, 6.8, panes, TRIM, 0.09); pipeRun(m, T, [[12.5, 6.86, 7.3], [12.5, 6.86, 4.6]], TRIM); }
  for (const [a, b] of [[7.7, 8.5], [9.95, 10.75]]) light(m, T, a, b, ridge, eave, 0.43, 0.83, DARK);
}

// The grey house by the lane: a steep slated roof with a rooflight in each side; its walls are made up, in the granite the map gives them
function laneHouse(m) {
  const foot = 4.1, wall = (holes = []) => ({ stone: GREY_RUBBLE, holes: some(m, holes) });
  gabledCross(m, T, { way: -1, mid: 15.31, half: 2.5, from: -6.4, to: -14.6, top: 10.25, eave: [2.66, 7.52], foot, ...PEARL, crest: GREYCREST, over: 0.08, barge: { look: TRIM, high: 0.16 }, spout: DARK, seed: 9, walls: { low: wall([two(-12.6, -11.5, 5.6, 6.8)]), high: wall([two(-12.8, -11.6, 5.9, 7.0), two(-9.6, -8.4, 5.9, 7.0)]), end: wall([door(14.1, 15.0, 4.75, 6.8, DARK), two(15.7, 16.8, 5.7, 6.8)]) } });
  laidWall(m, T, { u0: 12.81, u1: 17.81, o: -6.4, y0: foot, top: [[12.81, 7.6], [15.31, 10.17], [17.81, 7.6]] }, wall([two(14.6, 16, 5.8, 6.9)]), 1, 11); light(m, T.across(15.31, 0, 1), 11.75, 12.55, [0, 10.25], [2.66, 7.52], 0.34, 0.66, DARK); light(m, T.across(15.31, 0, -1), -8.0, -7.2, [0, 10.25], [2.66, 7.52], 0.25, 0.55, DARK);
}

// The gabled wing beside the palms, in two lengths: browner slates as far as a pale seam, darker ones beyond
function gableWing(m) {
  const foot = 4.2, set = { way: 1, mid: 2.76, half: 2.78, top: 9.9, eave: [2.92, 7.57], foot, crest: OCHRE, spout: DARK, over: 0 };
  gabledCross(m, B, { ...set, ...DUSK, crest: GREYCREST, from: -13.9, to: -4.1, seed: 13, walls: { low: { look: WHITE, holes: some(m, [two(-12.6, -11.6, 5.7, 6.8)]) }, high: { look: WHITE } } });
  gabledCross(m, B, { ...set, ...UMBER, from: -4.1, to: 0.36, over: 0.1, barge: { look: DARK, high: 0.2 }, seed: 15, walls: { low: { look: WHITE }, high: { look: WHITE, holes: some(m, [dark(-0.9, -0.2, 6.3, 7.25)]) }, end: { look: WHITE, holes: some(m, [door(0.9, 2.1, 5.0, 7.0, TRIM, 'half'), dark(3.75, 4.35, 6.3, 7.22), dark(4.5, 5.15, 6.3, 7.22)]) } } });
  laidWall(m, BN, { u0: -5.54, u1: 0.02, o: 13.9, y0: foot, top: [[-5.54, 7.6], [-2.76, 9.82], [0.02, 7.6]] }, { look: WHITE }, 1, 17);
  if (m.level > 0.5) { vergeBed(m, BW(2.76), -4.1, [[0, 9.92], [2.92, 7.6]], { w: 0.2, look: CURB }); roundWindow(m, B, 2.55, 8.6, 0.36, { r: 0.13, ring: 0.2, frame: TRIM, cement: TRIM, glass: gloss(0x23292d, 'black') }); }
  if (m.level > 1) pipeRun(m, BW(-0.02), [[-4.1, 0.06, 7.5], [-4.1, 0.06, 4.6]], DARK);
}

// The white upper storey: brown slates yellow with lichen along the ridge, a round window in a dark ring, slits, and below it the long glazed wall under the balcony
function whiteHouse(m) {
  const E = BE(12.62), top = 8.64, O = (a, b) => [Math.min(-a, -b), Math.max(-a, -b)];
  gabledCross(m, B, { way: 1, mid: 7.67, half: 2.155, from: -14.13, to: -4.37, top: 12.07, eave: [2.32, 10.53], foot: 7.3, ...BROWN, crest: OCHRE, over: 0.08, barge: { look: of('concrete', 0x6b6258), high: 0.12 }, spout: TRIM, seed: 19, walls: { low: { look: WHITE, holes: some(m, [dark(-11.9, -11.05, 9.88, 10.3), dark(-8.92, -8.1, 9.88, 10.28)]) }, high: { look: WHITE, holes: some(m, [dark(-8.36, -8.02, 9.64, 10.42), dark(-10.26, -9.92, 9.66, 10.44), dark(-12.0, -11.26, 9.2, 10.12, [0.5])]) }, end: { look: WHITE, holes: some(m, [casement(7.2, 8.06, 9.76, 10.38, { split: [0.5] }, { deep: 0.08, paint: TRIM })]) } } });
  laidWall(m, BN, { u0: -9.825, u1: -5.515, o: 14.13, y0: 8.4, top: [[-9.825, 10.6], [-7.67, 12.0], [-5.515, 10.6]] }, { look: WHITE }, 1, 21);
  if (m.level > 0.5) { const g = BE(9.825); roundWindow(m, g, 6.04, 9.71, 0, { r: 0.24, ring: 0.3, frame: DARK, cement: DARK, glass: gloss(0x2c3a42, 'grey') }); hoop(m, g, 6.04, 9.71, 0.03, 0.66, 0.05, () => DARK); m.box(B, 7.1, 8.16, -4.37, -4.28, 9.68, 9.76, TRIM, { under: true, back: true }); }
  cappedStack(m, B, { u: 5.66, o: -6.57, l: 0.5, w: 0.52, y0: 9.9, y1: 12.45, look: of('render', 0xe2ddd0), cap: of('concrete', 0xb9713d) });
  // the ground floor that stands out below it, its flat roof the balcony
  const wide = [-6.75, -11.05], [a, b] = O(...wide), list = [casement(4.55, 5.2, 6.75, 7.75, { split: [] }, { deep: 0.07, paint: TRIM }), door(5.62, 6.3, 5.95, 7.9, TAN, 'panel'), gap(a, b, 5.95, 8.05), door(11.5, 12.05, 5.95, 7.95, TRIM, 'glazed'), door(12.6, 13.2, 5.95, 7.95, TRIM, 'glazed')];
  m.wall(E, { u0: 4.3, u1: 13.95, y0: 5.0, top: [[4.3, top], [13.95, top]], look: WHITE, holes: some(m, list) }); if (m.level > 0.5) glazing(m, E, -0.1, { u0: a, u1: b, y0: 5.95, top: [[a, 8.05], [b, 8.05]], at: [0.16, 0.33, 0.5, 0.67, 0.84].map((k) => a + (b - a) * k), look: TRIM, w: 0.13, bare: true, seed: 31 }); else m.flat(E, [[a, 0.03, 6], [b, 0.03, 6], [b, 0.03, 8], [a, 0.03, 8]], [0, 1, 0], DARK);
  m.flat(B, [[9.8, -13.95, top], [12.6, -13.95, top], [12.6, -4.35, top], [9.8, -4.35, top]], [0, 0, 1], PALE); m.box(E, 4.28, 13.97, -0.02, 0.07, top - 0.16, top + 0.05, TRIM, { under: true, back: true }); barRail(m, B, [[12.56, -4.5, top], [12.56, -6.9, top], [12.56, -9.3, top], [12.56, -11.6, top], [12.56, -13.6, top]], { high: 0.98, gap: 0.16, look: TRIM, r: 0.012 });
}

// The front room, glazed on the corner, under a low roof that runs up to the white gable; its west end dies into the wing's slates, its east end is hipped
function frontRoom(m) {
  const top = [-4.37, 9.41], eave = [-1.51, 8.31], foot = 4.6, w = 12.12, E = BE(w), panes = [casement(5.95, 7.72, 6.95, 7.95, { split: [0.5] }, { deep: 0.06, paint: TRIM }), casement(8.22, 9.72, 6.95, 7.98, { split: [] }, { deep: 0.06, paint: TRIM }), casement(9.9, 11.98, 6.95, 7.98, { split: [], vent: [0.72] }, { deep: 0.05, paint: TRIM })];
  m.wall(B, { u0: 5.5, u1: w, o: -1.82, y0: foot, top: [[5.5, 8.28], [w, 8.28]], look: WHITE, holes: some(m, panes) }); m.wall(E, { u0: 1.82, u1: 4.6, y0: foot, top: [[1.82, 8.28], [4.6, 8.28]], look: WHITE, holes: some(m, [casement(2.0, 4.3, 7.0, 7.4, { split: [0.5] }, { deep: 0.1, paint: DARK })]) });
  hippedSlope(m, B, 3.35, 12.41, top, eave, { hips: { right: [8.31, 2.59] }, afar: INK.cover, ...INK.slates, seed: 23 }); hippedEnd(m, B.across(0, 0, 1), [4.37, 9.82, 9.41], [1.51, 4.62, 12.41, 8.31], { afar: SEDGE.cover, ...SEDGE.slates, seed: 25 });
  const bed = of('slate', 0x34373a); m.flat(B, [[3.35, -4.37, 9.35], [9.82, -4.37, 9.35], [12.41, -1.51, 8.25], [3.35, -1.51, 8.25]], [0, 0.386, 1], bed);
  // what closes it behind: over the wing's slates and over the balcony
  m.flat(B, [[3.35, -4.38, 9.4], [5.55, -4.38, 9.4], [5.55, -4.38, 7.6]], [0, -1, 0], WHITE); m.flat(B, [[9.8, -4.61, 9.4], [12.41, -4.61, 8.3], [12.41, -4.61, 7.9], [9.8, -4.61, 7.9]], [0, -1, 0], WHITE);
  m.flat(B, [[5.5, -1.82, 8.2], [12.38, -1.82, 8.2], [12.38, -1.54, 8.2], [5.5, -1.54, 8.2]], [0, 0, -1], TRIM); m.flat(B, [[w, -4.6, 8.2], [12.38, -4.6, 8.2], [12.38, -1.82, 8.2], [w, -1.82, 8.2]], [0, 0, -1], TRIM);
  m.box(B, 4.9, 12.41, -1.56, -1.5, 8.1, 8.31, TRIM, { under: true, back: true }); m.box(BE(12.36), 1.5, 4.62, 0, 0.06, 8.1, 8.31, TRIM, { under: true, back: true });
  crest(m, B, [9.82, -4.37, 9.44], [12.41, -1.51, 8.35], of('concrete', 0x857350), 0.055); light(m, B, 7.1, 7.95, top, eave, 0.16, 0.5, TRIM);
  if (m.level > 1) { const n = 6, at = (k, d) => { const y = 9.41 - (1.1 * k) / n; return [2.76 + (9.9 - y) / 0.797 + d, -4.37 + (2.86 * k) / n, y + 0.05]; }; for (let k = 0; k < n; k++) m.flat(B, [at(k, -0.1), at(k, 0.12), at(k + 1, 0.12), at(k + 1, -0.1)], [0, 0.2, 1], CURB); sillsAt(m, B, -1.82, panes, TRIM, 0.08); bunting(m, B, 6.2, 12.2, -1.5, 8.08, 5); }
}

// The brown hipped roof behind, with the glazed upper room that opens on the balcony
function hippedHouse(m) {
  const foot = 4.8, R = [[8.9, -17.4], [12.3, -17.4]];
  hippedRoof(m, B, { u0: 5.75, u1: 15.6, o0: -14.0, o1: -20.7, R, top: 11.65, eave: 9.05, over: 0.18, ...SEDGE.slates, seed: 27, fascia: TRIM, hips: OCHRE });
  m.wall(B, { u0: 5.75, u1: 15.6, o: -14.0, y0: foot, top: [[5.75, 9.05], [15.6, 9.05]], look: WHITE, holes: some(m, [two(12.75, 13.85, 7.25, 8.42)]) }); m.wall(BE(15.6), { u0: 14.0, u1: 20.7, y0: foot, top: [[14.0, 9.05], [20.7, 9.05]], look: WHITE, holes: some(m, [two(15.4, 16.6, 7.1, 8.3), two(17.8, 19.0, 7.1, 8.3)]) });
  m.wall(BN, { u0: -15.6, u1: -5.75, o: 20.7, y0: foot, top: [[-15.6, 9.05], [-5.75, 9.05]], look: WHITE }); m.wall(BW(5.75), { u0: -20.7, u1: -14.0, y0: foot, top: [[-20.7, 9.05], [-14.0, 9.05]], look: WHITE });
  boxDormer(m, B, { u0: 9.84, u1: 13.15, o: -13.78, foot: 8.7, lid: 11.08, slope: [[-17.4, 11.65], [-14.0, 9.05]], holes: some(m, [casement(10.1, 11.5, 8.72, 10.95, { split: [0.5] }, { paint: TRIM, deep: 0.06 }), casement(11.62, 13.02, 8.72, 10.95, { split: [0.5] }, { paint: TRIM, deep: 0.06 })]), look: TRIM, cheeks: WHITE, edge: TRIM, cover: of('sheet', 0x7f8d99), thick: 0.12, over: 0.14 });
  const E = B.across(12.3, 0, 1); light(m, E, 17.0, 17.75, [0, 11.65], [3.3, 9.05], 0.26, 0.54, TRIM); light(m, B.across(8.9, 0, -1), -18.0, -17.25, [0, 11.65], [3.15, 9.05], 0.26, 0.5, DARK);
  // the upper room's west side, one dark-framed pane over the slates (P44)
  const W = BW(9.84); if (m.level > 0.5) { m.box(W, -16.45, -14.65, -0.02, 0.05, 9.86, 11.06, DARK, { under: true, back: true }); m.flat(W, [[-16.35, 0.06, 9.96], [-14.75, 0.06, 9.96], [-14.75, 0.06, 10.98], [-16.35, 0.06, 10.98]], [0, 1, 0], gloss(0x7f93ad, 'grey')); }
  // the flat roofs round it, towards the lane and the blue house
  const flat = (list, top, skip = []) => flatBlock(m, place(B, list), { y0: 4.3, top, look: WHITE, sunk: 0.05, roof: FELT, cope: CURB, walls: list.map((_, i) => (skip.includes(i) ? { none: true } : { holes: ({ long }) => (long > 4 ? some(m, [two(long * 0.3 - 0.55, long * 0.3 + 0.55, 6.5, 7.6), ...(long > 6 ? [two(long * 0.7 - 0.55, long * 0.7 + 0.55, 6.5, 7.6)] : [])]) : []) })) });
  flat([[5.72, -14.0], [5.72, -19.0], [2.5, -18.8], [2.5, -14.0]], 8.5, [0]); flat([[10.4, -20.72], [10.4, -24.3], [5.8, -24.3], [5.8, -20.72]], 8.5, [3]); flat([[17.7, -20.5], [18.3, -24.5], [10.42, -25.6], [10.42, -20.72]], 8.52);
}

const cluster = (m) => { blueHouse(m); gableWing(m); whiteHouse(m); frontRoom(m); hippedHouse(m); palmGarden(m); eastTerrace(m); };
export const PENNLYON_EAST = { 233000852: built(cluster), 992434015: built(slatedHouse), 992434016: built(laneHouse) };
