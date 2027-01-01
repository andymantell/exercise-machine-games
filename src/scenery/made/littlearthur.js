// Little Arthur Cafe & Bistro, the red-tiled range beside the vineyard, Higher Town, St Martin's (OpenStreetMap 233644538, with its flat-roofed back part 1329040105).
// Read from P801 (2019) and P804 (2017), both from the south-west over the fields about 370 m off, solved together with the laser survey to under a pixel, which is 25 cm here. P865 (2016) and P388 (2012) show the same roofs.
// Seen: the four red roofs, the three little dormers low on the middle roof, the one on the right-hand roof, the rooflight behind, the glazed veranda with its flat roof, the flat-roofed front room, the walls' colours, the white wind turbine.
// From the survey alone: the flat roofs between the red ones and at the back. Judged: the kind of stone, how panes divide, the dormers' build (a dark light over a white board), every wall that faces north or east, and the doors there.
// u runs along the front from west to east, o out to the south over the lawn. Heights are metres over mean sea.
import { glazing, rolltiles } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { boardPicnic } from '../kit/furniture.js';
import { windTurbine } from '../kit/metal.js';
import { uncutWalls } from '../kit/parapets.js';
import { boxDormer, capTiles, dormerSkirt, fasciaLid } from '../kit/roofs.js';
import { OLD_RUBBLE, gabledBlock, laidFlank, laidWall } from '../kit/walls.js';
import { casement, halfDoor, lightPane } from '../kit/windows.js';

const A = new Frame(3248.3, -5537.3, 0.99976, -0.022), FLOOR = 16.25;
const WHITE = gloss(0xeeefec), DARK = gloss(0x26282a, 'black'), BOARD = of('boards', 0x3a3a38), FASCIA = gloss(0xc9c8c2), FELT = of('concrete', 0x9a9995), RENDER = of('render', 0xd3cabb), CREAM = of('render', 0xd9d0c6), GLASS = { paint: WHITE };
const stone = (tones, look, mortar) => ({ stone: { ...OLD_RUBBLE, tones: hexes(tones), look: of('coursed', look), mortar: of('concrete', mortar), high: [0.15, 0.34], long: [0.2, 0.6] } });
const GREY = stone([0x8b867e, 0x7f7b74, 0x98928a, 0x76736d, 0x8a8277, 0xa19b91], 0x8a857d, 0x8b857a), PALE = stone([0xb9b2a6, 0xada69a, 0xc4bdb0, 0xa29b90, 0xb5a99b, 0xcac3b7], 0xb6afa3, 0xb2aa9c), PINK = stone([0xbba999, 0xae9b8b, 0xc6b5a6, 0xa49384, 0xb7a08e, 0xcdbfb1], 0xb8a696, 0xb5a594);
const clay = (tones, far) => ({ tones: hexes(tones), far: of('pantile', far), dark: 0x5a3226 });
const BROWN = clay([0x8a5347, 0x80493f, 0x935b4d, 0x77443a, 0x8d5649], 0x895245), ORANGE = clay([0xb06a50, 0xa56148, 0xbb775b, 0x9a5945, 0xb47256, 0xab7a5a], 0xae6b52), RED = clay([0x9f5a48, 0x945142, 0xa86450, 0x8a4b3d, 0xa25f4d], 0x9d5a48);
const tiles = (T) => (m, f, { u0, u1, top, foot, seed }) => rolltiles(m, f, { u0, u1, mid: top[0], ridge: top[1], o: foot[0], y: foot[1], wide: 0.24, rolls: 1, high: 0.045, courses: Math.round(Math.hypot(foot[0] - top[0], foot[1] - top[1]) / 0.33), tones: T.tones, lichen: { color: hexes([0xb9a184])[0], much: 0.12, size: 0.9 }, seed });
const split = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, { split: [0.5] }, { ...GLASS, deep: 0.16, ...more }), behind = (u0, u1, y0, y1) => split(-u1, -u0, y0, y1);

// One red-roofed block, its gables edged with a dark board, half-round tiles along its ridge
function red(m, T, { u0, u1, ridge, seed, ...more }) {
  gabledBlock(m, A, { u0, u1, ridge, over: [0.1, 0.1], cover: T.far, lay: tiles(T), barge: { look: of('boards', 0x55504a), high: 0.1 }, spout: DARK, seed, ...more });
  capTiles(m, A, [u0 - 0.1, ridge[0], ridge[1] + 0.03], [u1 + 0.1, ridge[0], ridge[1] + 0.03], { r: 0.1, tones: [0xa9644c, 0xb5735a, 0x9c5a45], much: 0.2, seed });
}

function west(m) {
  red(m, BROWN, { u0: 4.7, u1: 9.2, ridge: [-9.41, 22.31], front: { o: -6.95, eave: [-6.73, 19.96] }, back: { o: -12.3, eave: [-12.5, 19.36] }, foot: 15.6, seed: 3, walls: { front: { ...PALE, holes: [split(6.0, 6.65, 19.1, 19.7), split(7.35, 8.0, 19.1, 19.7)] }, back: GREY, left: GREY, right: GREY } });
}

// The middle house. Its three little dormers stand on the front wall itself and cut the eave: white boards, a dark light over them
const C = { ridge: [-4.15, 21.97], eave: [-1.3, 19.67] }, UPS = [[11.55, 12.6], [14.0, 15.05], [16.35, 17.3]];
function middle(m) {
  red(m, ORANGE, { u0: 9.75, u1: 18.6, ridge: C.ridge, front: { o: -1.5, eave: C.eave }, back: { o: -6.2, eave: [-6.35, 20.2] }, foot: 14.9, gaps: UPS, seed: 7, walls: { front: { ...PINK, sill: 19.25 }, back: GREY, left: GREY, right: GREY } });
  for (const [a, b] of UPS) boxDormer(m, A, { u0: a, u1: b, o: -1.46, foot: 19.3, lid: 20.5, slope: [C.ridge, C.eave], holes: [lightPane(a + 0.07, b - 0.07, 19.95, 20.45, DARK, { style: { split: [0.5] }, deep: 0.04, frame: 0.05 })], look: WHITE, cheeks: of('slate', 0x6a6560), edge: of('concrete', 0x8f8a84), cover: ORANGE.far, thick: 0.07, over: 0.06 });
}

const E = { ridge: [-3.17, 21.39], eave: [0.67, 18.2] };
function east(m) {
  red(m, RED, { u0: 18.72, u1: 24.5, ridge: E.ridge, front: { o: 0.45, eave: E.eave }, back: { o: -6.5, eave: [-6.65, 18.25] }, foot: 14.8, seed: 11, walls: { front: PALE, back: GREY, left: GREY, right: GREY } });
  const a = 21.75, b = 23.1, o = -1.38; boxDormer(m, A, { u0: a, u1: b, o, foot: 19.75, lid: 20.42, slope: [E.ridge, E.eave], holes: [lightPane(a + 0.07, b - 0.07, 19.93, 20.38, DARK, { style: { split: [0.5] }, deep: 0.04, frame: 0.05 })], look: WHITE, cheeks: of('slate', 0x6a6560), edge: of('concrete', 0x8f8a84), cover: RED.far, thick: 0.07, over: 0.06 });
  dormerSkirt(m, A, { mid: (a + b) / 2, half: (b - a) / 2, o: o + 0.02, y: 19.95, to: -0.38, slope: [E.ridge, E.eave] });
}

function north(m) {
  const ridge = [-10.6, 23.71], eave = [-7.1, 20.45]; red(m, RED, { u0: 18.95, u1: 24.6, ridge, front: { o: -7.3, eave }, back: { o: -13.9, eave: [-14.1, 20.55] }, foot: 15.8, seed: 15, walls: { front: GREY, back: { ...GREY, holes: [behind(20.4, 21.4, 19.3, 20.2)] }, left: { ...PALE, foot: 17.5 }, right: GREY } });
  m.skylight(A, { u0: 22.1, u1: 22.75, mid: ridge[0], ridge: ridge[1], o: eave[0], y: eave[1], from: 0.64, to: 0.8 });
}

// The flat-roofed parts: what lies between the red roofs, and the back part let into the slope
const lid = (m, u0, u1, o0, o1, y, deep = 0.22) => fasciaLid(m, A, { u0: u0 - 0.06, u1: u1 + 0.06, o0: o0 - 0.06, o1: o1 + 0.06, y, deep, look: FASCIA, felt: FELT });
function room(m, { u0, u1, o0, o1, foot, top, front = [], back = [], left = [], look = RENDER, seed = 1, sides = [1, 1, 1, 1] }) {
  const t = top - 0.1, line = (a, b) => [[a, t], [b, t]], wall = (holes) => (look.stone ? { ...look, holes } : { look, holes });
  if (sides[0]) laidWall(m, A, { u0, u1, o: o1, y0: foot, top: line(u0, u1) }, wall(front), 1, seed); if (sides[1]) laidWall(m, A.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0: foot, top: line(-u1, -u0) }, wall(back), 1, seed + 1);
  if (sides[2]) laidFlank(m, A, u0, -1, { o0, o1, y0: foot, top: t }, wall(left), seed + 2); if (sides[3]) laidFlank(m, A, u1, 1, { o0, o1, y0: foot, top: t }, wall([]), seed + 3); lid(m, u0, u1, o0, o1, top);
}
function flats(m) {
  room(m, { u0: 11.9, u1: 18.95, o0: -10.4, o1: -6.2, foot: 16.5, top: 20.25, sides: [0, 1, 1, 0], seed: 21 });
  room(m, { u0: 18.72, u1: 24.5, o0: -7.3, o1: -6.5, foot: 15.5, top: 18.3, sides: [0, 0, 0, 1], seed: 25 });
}
function rear(m) {
  room(m, { u0: 13.3, u1: 17.3, o0: -13.7, o1: -10.35, foot: 17, top: 20.65, sides: [1, 0, 1, 1], seed: 31 });
  room(m, { u0: 10.2, u1: 17.35, o0: -16.3, o1: -13.6, foot: 17.6, top: 21.25, front: [lightPane(10.55, 12.7, 19.9, 20.95, DARK, { style: { split: [0.34, 0.67] }, deep: 0.08 })], left: [halfDoor(-15.1, -14.2, 18.95, 20.9, WHITE)], seed: 35 });
}

// The veranda along the front of the two left-hand blocks: dark posts and glass over a pale stone plinth, a door at its right, under a flat roof with a pale edge
function veranda(m) {
  const u0 = 0.15, u1 = 9.7, D = 5.75, top = 17.9, sill = 16.6, more = { look: DARK, w: 0.1, bare: true, ...(m.level < 3 && { glass: gloss(0x23282b, 'black', 70) }) }; // from afar the glass is nearly black, as in both photographs
  laidWall(m, A, { u0, u1: D, o: 0, y0: 14.2, top: [[u0, sill], [D, sill]] }, PALE, 1, 41); laidWall(m, A, { u0: D, u1, o: 0, y0: 14.2, top: [[D, FLOOR], [u1, FLOOR]] }, PALE, 1, 42); laidFlank(m, A, u0, -1, { o0: -6.95, o1: 0, y0: 14.2, top: sill }, PALE, 43);
  const at = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + 0.05 + ((b - a - 0.1) * i) / n); glazing(m, A, -0.04, { u0, u1: D, y0: sill, top: [[u0, top], [D, top]], at: at(u0, D, 5), rails: [sill + 0.05, top - 0.05], ...more }); glazing(m, A, -0.04, { u0: D, u1, y0: FLOOR, top: [[D, top], [u1, top]], at: at(D, u1, 4), rails: [FLOOR + 0.1, top - 0.05], ...more });
  const W = A.across(u0, 0, -1); glazing(m, W, 0, { u0: -6.9, u1: 0, y0: sill, top: [[-6.9, top], [0, top]], at: at(-6.9, 0, 5), rails: [sill + 0.05, top - 0.05], ...more }); laidWall(m, A.back(0, 0), { u0: -4.7, u1: -u0, o: 6.95, y0: 14.2, top: [[-4.7, top], [-u0, top]] }, PALE, 1, 44); lid(m, u0, u1, -7.0, 0.05, 18.22, 0.34);
  const S = of('concrete', 0xa9a396); for (let i = 0; i < 5; i++) m.box(A, 8.2, 9.6, 0, 0.32 * (i + 1), 14.2, FLOOR - 0.02 - i * 0.2, S, { back: true }); m.box(A, D, u1, 0, 0.3, 14.2, FLOOR - 0.02, S);
  if (m.level > 1) boardPicnic(m, A, 6.6, 2.7, 14.7, { turn: 0.06, tones: [0x5b4a42, 0x66534a, 0x4f413b], seed: 5 });
}

// The low front room: its west side brown stone with one white window, its front pale and mostly window; then the stone wall on to the right-hand block
function frontroom(m) {
  room(m, { u0: 12.3, u1: 16.55, o0: -1.5, o1: 1.7, foot: 14.2, top: 18.25, sides: [1, 0, 0, 1], look: CREAM, front: [casement(13.0, 16.1, 16.45, 17.8, { split: [0.25, 0.5, 0.75] }, { ...GLASS, deep: 0.1 })], seed: 51 });
  laidFlank(m, A, 12.3, -1, { o0: -1.5, o1: 1.7, y0: 14.2, top: 18.1 }, { ...GREY, holes: [split(-0.1, 0.95, 16.5, 17.75)] }, 53);
  laidWall(m, A, { u0: 16.55, u1: 19.1, o: 0.6, y0: 14.2, top: [[16.55, 17.95], [19.1, 17.95]] }, PALE, 1, 55); m.box(A, 16.55, 19.1, -1.5, 0.68, 17.9, 18.02, of('concrete', 0xb5aea0), { under: true }); laidFlank(m, A, 19.1, 1, { o0: 0, o1: 0.6, y0: 14.2, top: 17.95 }, PALE, 56);
}
const turbine = (m) => windTurbine(m, A, 9.9, -12.95, 17.8, 25.1, { r: 0.62, turn: -0.8 });
const plain = (draw) => (m) => draw(m.level < 1 ? uncutWalls(m) : m);
export const LITTLE_ARTHUR = { 233644538: built(...[west, middle, east, north, flats, veranda, frontroom].map(plain), turbine), 1329040105: built(plain(rear)) };
