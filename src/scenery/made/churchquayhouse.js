// The white house by Church Quay, Bryher, two dwellings under two roofs: the red-tiled half with the great window (OpenStreetMap 1025182615) and the slated half with the porch (232371959), from P145 over the beach,
// P134 from the water and P625 from the quay, all about 2009 to 2011, solved together with the laser survey.
// Before it a round-headed tree, a rail of poles down to the gate, a rusty half-round shelter, boats laid up on the grass, New Zealand flax and great boulders along the shore.
// Judged: the whole back (no photograph shows it; its roofs are the survey's); the upper window behind the tree, taken to be its fellow's twin; what lies between the shelter and the gate.
// Left out: the two cars, the trailer on the sand, stacks of timber. The scrub that has since grown up between house and beach is left out too, so that the house stands as in the photographs.
// u runs along the front from its south-west end, o out to the south-east; heights are above mean sea level.
import { Frame } from '../parts.js';
import { glazing, ridge, rolltiles } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { steppedStack } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { grow } from '../kit/planting.js';
import { archedShelter, gabledPorch } from '../kit/porches.js';
import { laidUpBoat, smallContainer } from '../kit/quayside.js';
import { bargeLine, eaveBoards, hipTiles, slatePitch } from '../kit/roofs.js';
import { wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, casement } from '../kit/windows.js';
import { barGate, boulders, poleRail, wornPost } from '../kit/yardwalls.js';

const H = new Frame(-2019.18, -4983.12, 0.4677, -0.8839), A = 0.29, JOIN = 8.75, B = 17.41, FOOT = 4.3;
const WALL = of('render', 0xe9ebec), BLACK = gloss(0x25272a, 'black'), DARK = gloss(0x2f2c29, 'black'), OLIVE = gloss(0x6d715c, 'grey'), SAGE = gloss(0x858b7c, 'grey'), SILL = of('slate', 0x3e4145), WHITE = gloss(0xf1f2ef), CLAY = of('concrete', 0xa24e3e), FLASH = of('render', 0xe6e7e4);
const TILES = { tones: hexes([0x96403a, 0x8b3a35, 0x9f473e, 0x8e3d37, 0xa35047]), far: of('pantile', 0x8a3a33) }, SLATES = { slate: [0x6b747d, 0x646d76, 0x727b83, 0x5d666f], growth: [0x757b7c, 0x6e7576, 0x7d8180] };
const RED = { top: [-3.31, 11.54], front: [0.15, 9.17], back: [-7.72, 8.2] }, SLATE = { top: [-3.01, 12.14], front: [0.15, 9.91], back: [-6.15, 9.9] };
const on = ([a, p], [b, q], o) => p + ((q - p) * (o - a)) / (b - a), under = (r, o) => (o > r.top[0] ? on(r.top, r.front, o) : on(r.top, r.back, o)) - 0.06;

function redHalf(m) {
  const some = m.level > 0.5, fine = m.level > 1, line = [[-7.5, under(RED, -7.5)], [RED.top[0], RED.top[1] - 0.06], [0, under(RED, 0)]], four = (a, b, y0, y1) => casement(a, b, y0, y1, { split: [0.25, 0.5, 0.75] }, { paint: DARK, frame: 0.07, deep: 0.12 });
  const big = { u0: 2.03, u1: 5.2, y0: 5.2, y1: 8.88 }, slim = (y0, y1) => casement(-3.55, -3.05, y0, y1, 'one', { paint: DARK, frame: 0.06, deep: 0.12 });
  wallFace(m, H, { u0: A, u1: JOIN, y0: FOOT, look: WALL, top: [[A, 9.12], [JOIN, 9.12]], holes: some ? [{ ...big, style: null, deep: 0.14, sill: false }, four(6.44, 8.08, 8.3, 8.87), four(6.44, 8.08, 5.98, 7.3)] : [] });
  wallFlank(m, H, A, -1, { o0: -7.5, o1: 0, y0: FOOT, top: line, look: WALL, holes: some ? [slim(6.15, 7.25), slim(8.75, 9.8)] : [] }); wallRear(m, H, { u0: A, u1: JOIN, o: -7.5, y0: FOOT, look: WALL, top: [[A, 8.22], [JOIN, 8.22]], holes: some ? [casement(2.2, 3.4, 6.3, 7.4, { split: [0.5] }, { paint: DARK, deep: 0.12 }), { u0: 5.6, u1: 6.5, y0: 5.3, y1: 7.35, style: 'door', leaf: 'half', paint: SAGE, frame: SAGE, sill: false }] : [] });
  // six tall lights over a painted band, and under it six more, the middle pair doors
  const at = [1, 2, 3, 4, 5].map((i) => big.u0 + ((big.u1 - big.u0) * i) / 6), o = -0.1; if (some) {
    glazing(m, H, o, { u0: big.u0, u1: big.u1, y0: 7.7, top: [[big.u0, 8.88], [big.u1, 8.88]], at, look: SAGE, w: 0.07, seed: 4 }); glazing(m, H, o, { u0: big.u0, u1: big.u1, y0: 5.25, top: [[big.u0, 7.3], [big.u1, 7.3]], at, rails: [6.0], look: SAGE, w: 0.075, seed: 8 }); m.box(H, big.u0, big.u1, o - 0.05, o + 0.05, 7.28, 7.72, OLIVE, { under: true });
    if (fine) { for (const u of [at[1], at[2], at[3]]) m.box(H, u - 0.06, u + 0.06, o, o + 0.035, 5.3, 7.26, SAGE); m.box(H, at[2] - 0.1, at[2] - 0.075, o + 0.035, o + 0.07, 6.2, 6.36, gloss(0xb9bcbb, 'grey')); m.box(H, big.u0 - 0.05, big.u1 + 0.05, -0.1, 0.06, 5.14, 5.22, SILL); }
  } else m.box(H, big.u0, big.u1, 0, 0.02, big.y0, big.y1, of('render', 0x5e6a70));
  if (fine) { for (const [a, b, y] of [[6.44, 8.08, 8.3], [6.44, 8.08, 5.98]]) m.box(H, a - 0.05, b + 0.05, -0.05, 0.05, y - 0.06, y, SILL, { under: true }); m.box(H, 5.66, 5.98, 0, 0.02, 6.1, 6.18, DARK, { under: true }); }
  for (const [[fo, y], seed] of [[RED.front, 3], [RED.back, 5]]) { const n = Math.round(Math.hypot(fo - RED.top[0], RED.top[1] - y) / 0.3); rolltiles(m, H, { u0: A - 0.1, u1: JOIN, mid: RED.top[0], ridge: RED.top[1], o: fo, y, wide: 0.3, rolls: 1, high: 0.045, courses: n, ...TILES, lichen: { color: hexes([0xd8c3b4])[0], much: 0.14, size: 0.5 }, seed }); eaveBoards(m, H, A - 0.1, JOIN, fo, y - 0.02, { look: BLACK, spout: BLACK, way: fo > 0 ? 1 : -1 }); }
  if (fine) ridge(m, H, A - 0.1, JOIN, RED.top[0], RED.top[1] + 0.05, 0.45, CLAY); const { g, s } = outward(H, A, -1); bargeLine(m, g, [RED.back, RED.top, RED.front].map(([q, y]) => [s * q, y]).sort((p, q) => p[0] - q[0]), 0.11, m.level < 1 ? 0.27 : 0.15, CLAY);
  downpipe(m, H, A + 0.08, 0, 5.2, 8.9, BLACK);
}

const door = { u0: 13.02, u1: 13.78, y0: 5.32, y1: 7.42, style: 'door', leaf: 'half', paint: DARK, frame: DARK, sill: false, step: false, deep: 0.1 };
function slateHalf(m) {
  const some = m.level > 0.5, fine = m.level > 1, D = -5.95, line = [[D, under(SLATE, D)], [SLATE.top[0], SLATE.top[1] - 0.06], [0, under(SLATE, 0)]], sash = (a, b, y0, y1) => boxSash(a, b, y0, y1, 2, { frame: 0.075 }), wins = [sash(10.7, 11.4, 6.29, 7.46), sash(10.7, 11.4, 8.59, 9.43), sash(15.19, 15.87, 6.29, 7.46), sash(15.19, 15.87, 8.59, 9.43)];
  wallFace(m, H, { u0: JOIN, u1: B, y0: FOOT, look: WALL, top: [[JOIN, 9.86], [B, 9.86]], holes: some ? wins : [] }); wallFlank(m, H, B, 1, { o0: D, o1: 0, y0: FOOT, look: WALL, top: line }); wallFlank(m, H, JOIN, -1, { o0: D, o1: 0, y0: FOOT, look: WALL, top: line });
  wallRear(m, H, { u0: JOIN, u1: B, o: D, y0: FOOT, look: WALL, top: [[JOIN, 9.85], [B, 9.85]], holes: some ? [sash(11.2, 11.9, 8.75, 9.5), sash(14.6, 15.3, 8.75, 9.5)] : [] });
  const pitch = (foot, seed, more) => slatePitch(m, H, { u0: JOIN - 0.1, u1: B + 0.1, top: SLATE.top, foot, kind: SLATES, grown: lichen({ ridge: 0.1, all: 0.06, seed }), seed, wide: 0.28, gauge: 0.2, fascia: BLACK, spout: BLACK, high: 0.2, ...more }); pitch(SLATE.front, 2); pitch(SLATE.back, 3);
  hipTiles(m, H, [JOIN - 0.1, SLATE.top[0], SLATE.top[1] + 0.01], [B + 0.1, SLATE.top[0], SLATE.top[1] + 0.01], { look: CLAY, r: 0.11, joint: of('concrete', 0x7c4034) });
  for (const [u, way] of [[JOIN, -1], [B, 1]]) { const { g, s } = outward(H, u, way); bargeLine(m, g, [SLATE.back, SLATE.top, SLATE.front].map(([q, y]) => [s * q, y + 0.03]).sort((p, q) => p[0] - q[0]), 0.11, m.level < 1 ? 0.27 : 0.14, FLASH); }
  if (fine) for (const w of wins) m.box(H, w.u0 - 0.08, w.u1 + 0.08, -0.04, 0.06, w.y0 - 0.07, w.y0, SILL, { under: true }); downpipe(m, H, B - 0.08, 0, 5.2, 9.65, BLACK);
  // behind, a low lean-to under slates, as the survey has it
  wallRear(m, H, { u0: 9.6, u1: 16.4, o: -7.35, y0: FOOT, look: WALL, top: [[9.6, 7.5], [16.4, 7.5]], holes: some ? [sash(11, 11.8, 6.3, 7.2), { u0: 13.2, u1: 14.1, y0: 5.3, y1: 7.3, style: 'door', leaf: 'half', paint: SAGE, frame: SAGE, sill: false }] : [] });
  for (const [u, way] of [[9.6, -1], [16.4, 1]]) wallFlank(m, H, u, way, { o0: -7.35, o1: D, y0: FOOT, look: WALL, top: [[-7.35, 7.5], [D, 8.45]] }); slatePitch(m, H, { u0: 9.5, u1: 16.5, top: [D, 8.52], foot: [-7.5, 7.46], kind: SLATES, seed: 6, fascia: BLACK, spout: BLACK });
  // the porch: a white gable on low walls, black boards, a dark door standing between two narrow lights
  const light = (a, b) => casement(a, b, 6.3, 7.35, 'one', { paint: WHITE, frame: 0.05, deep: 0.06 }); gabledPorch(m, H, { u: 13.25, half: 1.5, out: 1.02, peak: 8.36, eave: 7.42, look: WALL, cover: of('slate', 0x6b747d), tiles: BLACK, boards: false, front: some ? [light(12.28, 12.72), door, light(14.06, 14.44)] : [], foot: FOOT, flash: LEADEN });
  if (some) { const b = (u, y) => [u, y]; bargeLine(m, H, [b(11.72, 7.38), b(13.25, 8.42), b(14.78, 7.38)], 1.19, 0.18, BLACK); } if (fine) for (const [a, c] of [[11.88, 12.86], [13.94, 14.62]]) m.box(H, a, c, 0.98, 1.08, 6.2, 6.28, SILL, { under: true }); if (fine) m.box(H, 12.85, 13.95, 1.0, 1.5, 4.9, 5.28, of('concrete', 0x9b978c));
}
const LEADEN = of('render', 0x8d9599);

function stacks(m) {
  for (const [a, b, foot] of [[8.74, 9.7, 11.0], [16.5, 17.42, 11.5]]) { steppedStack(m, H, a, b, -3.46, -2.62, [[foot, 12.55, 0], [12.55, 12.66, 0.05], [12.66, 12.98, 0], [12.98, 13.1, 0.06]], WALL, []); if (m.level > 1) m.box(H, a - 0.015, b + 0.015, -3.48, -2.6, 11.55, 11.72, LEADEN, { back: true }); }
}

// The garden between house and shore
const at = (x, z) => { const a = x - H.x, b = z - H.z; return [a * H.t[0] + b * H.t[1], a * H.n[0] + b * H.n[1]]; };
function green(m) {
  const S = new Frame(-2001.6, -4966.2, 0.05, -0.999); archedShelter(m, S, -1.7, 1.7, 0, 4.75, { r: 1.55, high: 1.65 });
  poleRail(m, H, [[14.6, 2.4, 5.15], [13.9, 7.4, 5.0], [13.2, 12.5, 4.9], [12.5, 17.6, 4.75], [11.8, 22.6, 4.4], [10.9, 27.6, 4.15]], { high: 1.0, rails: 2 });
  const G = new Frame(-1989.0, -4974.2, 0.99, 0.14); barGate(m, G, 0, 4.2, 0, 3.75, { high: 1.15 }); for (const [x, z, y, h] of [[-1983.7, -4979.1, 3.6, 1.2]]) { const [u, o] = at(x, z); wornPost(m, H, u, o, y - 0.3, y + h, { wide: 0.42, deep: 0.36, hex: 0x9a958c }); } { const [u, o] = at(-1985.3, -4980.9); m.box(H, u - 0.06, u + 0.06, o - 0.06, o + 0.06, 3.4, 4.85, of('boards', 0xc9b58a), { back: true }); }
  for (let i = 0; i < 7; i++) { const t = i / 6, [u, o] = at(-1999 + 9.3 * t, -4968.6 - 5.2 * t); if (m.level > 1) m.box(H, u - 0.045, u + 0.045, o - 0.045, o + 0.045, 4.0, 5.5 - 0.75 * t + 0.1 * Math.sin(i * 2.3), of('boards', 0x857b6c), { back: true }); } // the posts of an old fence to the gate
  const boat = (x, z, y, turn, more) => { const [u, o] = at(x, z); laidUpBoat(m, H, u, o, y, { turn, ...more }); };
  boat(-1985.0, -4986.6, 4.05, 2.86, { long: 5.9, beam: 2.1, deep: 0.85, look: of('render', 0xeceeed), rail: gloss(0xdfe3e4), inside: of('render', 0xb9b6ad), wrap: 0, seed: 2 }); boat(-2002.0, -5006.1, 5.25, 0.1, { long: 4.2, beam: 1.6, over: true, look: gloss(0x3f7fbe, 'blue'), chocks: false, seed: 3 }); boat(-2009.6, -5011.0, 5.9, 0.3, { long: 3.2, beam: 1.5, over: true, look: of('render', 0xcfd6d6), chocks: false, seed: 4 });
  const [u, o] = at(-1977.5, -4993.0); smallContainer(m, H, u, o, 3.9, { long: 4.2, turn: 0.1, look: gloss(0x274a78, 'blue', 170) });
}

const ROCKS = [[-1981.2, -4966.9, 0.8, 3.6], [-1979.2, -4966.2, 0.95, 3.7], [-1977.4, -4964.2, 0.75, 3.7], [-1976.2, -4966.2, 0.9, 3.7], [-1974.3, -4964.5, 1.15, 3.95], [-1972.6, -4962.4, 0.8, 3.6], [-1971.6, -4964.6, 1.1, 4.0], [-1969.4, -4962.8, 1.25, 4.1], [-1967.8, -4960.6, 0.85, 3.7], [-1966.8, -4963.2, 1.1, 4.5], [-1964.6, -4961.2, 1.2, 4.35], [-1963.0, -4958.8, 0.8, 3.7], [-1961.8, -4960.6, 1.05, 4.25], [-1959.6, -4957.6, 1.0, 3.95], [-1957.4, -4955.2, 0.85, 3.5], [-1970.0, -4960.0, 0.6, 3.0], [-1965.4, -4958.0, 0.65, 2.9], [-1960.4, -4954.6, 0.6, 2.7]];
const SCREE = [[-1956.8, -4956.9, 0.53, 2.3], [-1957.1, -4957.7, 0.76, 2.9], [-1955.4, -4958.9, 0.59, 2.4], [-1956.7, -4960.1, 0.45, 3.0], [-1955.0, -4960.5, 0.71, 2.3], [-1956.2, -4961.8, 0.68, 3.0], [-1954.7, -4963.4, 0.62, 2.8], [-1955.5, -4964.4, 0.56, 2.2], [-1954.4, -4964.8, 0.6, 2.4], [-1954.4, -4966.1, 0.75, 2.9], [-1955.2, -4967.4, 0.62, 2.5], [-1956.0, -4968.6, 0.72, 2.1], [-1956.1, -4969.3, 0.48, 2.6], [-1955.0, -4970.7, 0.8, 2.3], [-1955.1, -4971.9, 0.63, 2.4], [-1955.1, -4972.5, 0.49, 2.7], [-1953.7, -4974.2, 0.38, 2.3], [-1953.9, -4974.7, 0.46, 2.4], [-1955.2, -4976.0, 0.37, 2.8], [-1953.4, -4976.6, 0.68, 3.1], [-1955.4, -4978.3, 0.78, 2.9], [-1954.4, -4978.7, 0.63, 2.9], [-1954.6, -4980.6, 0.55, 2.2], [-1954.3, -4980.9, 0.5, 2.1], [-1955.0, -4982.8, 0.7, 2.5], [-1954.3, -4983.9, 0.79, 2.5]]; // the smaller ones at the foot of the flax bank
const rocks = (m) => { if (m.level >= 1) boulders(m, m.level > 1 ? ROCKS : ROCKS.filter((r) => r[2] > 0.9), { under: 1.9 }); if (m.level > 1) boulders(m, SCREE, { under: 1.2 }); };

const red = [redHalf], slate = [slateHalf, stacks, green, rocks, (m) => grow(m, 'churchquayhouse')];
export const CHURCH_QUAY_HOUSE = { 1025182615: built(...red), 232371959: built(...slate) };
