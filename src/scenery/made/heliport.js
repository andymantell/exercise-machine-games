// Tresco's heliport building and the shed behind it: a long low range of silvered boards under a dark roof, mint windows, an open bay for the luggage, a glazed office at its east end; the fire engine, the passengers' wagon and a tractor drawn up beside it.
// Read from P181 (from the road, about 150 m off), solved with the laser survey's roofs (photo-tools/house); P64 (2005, from the air) for the west gable's window and the shed's open front.
// u runs along the front from near its west end, o out from it to the south, metres over mean sea. Gorse, paths and ground: tools/scenery/own/heliport.json.
// Judged, not seen: the backs, the east gable, the sills that the gorse hides, how deep the open bay is.
import { Frame } from '../parts.js';
import { timber } from '../kit.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { picnicTable, plankBench } from '../kit/furniture.js';
import { leafMound } from '../kit/planting.js';
import { cabTractor, fireTruck, passengerWagon } from '../kit/quayside.js';
import { crest, eaveBoards, tileSlope } from '../kit/roofs.js';
import { boardedBarn, laidFlank, laidWall } from '../kit/walls.js';
import { lightPane } from '../kit/windows.js';
import { boardRail } from '../kit/yardwalls.js';

export const HELIPORT = [-754.904, -4044.966, 0.9437, -0.3308];
const SHED = [-740.085, -4078.77, 0.2661, 0.964], W = -3.5, E = 16.75, RD = -3.6, TOP = 9.72, K = 0.368, BACK = -7.2, EAVE = 0.35, FAR = 0.95, STEP = 13.38, FL = 5.78, FOOT = 5.5, roof = (o) => TOP - K * Math.abs(o - RD), under = (o) => roof(o) - 0.1;
const MINT = gloss(0x93c9bb), BLUE = gloss(0x1f5f8c, 'blue'), DARK = of('boards', 0x4b4a48), BLACK = gloss(0x2c2e30, 'black'), WHITE = of('render', 0xd9d7d0), SILVER = [0x9a9288, 0x8b847b, 0xa79f94, 0x7f7870, 0xb0a89c, 0x948b85], BOARDS = { boards: { tones: SILVER, look: of('boards', 0x968e84), wide: 0.16, vary: 0.22 } };
const SHEET = { far: 0x4d565c, tones: [0x4d565c, 0x495258, 0x515a60], wide: 0.3, gauge: 0.35, high: 0.02 };
const pane = (a, b, c, d, split = [], vent) => lightPane(a, b, c, d, MINT, { style: { split, ...(vent && { vent }) }, frame: 0.1, deep: 0.06 });

function range(m) {
  const f = new Frame(...HELIPORT), fine = m.level > 1, list = (l) => (m.level > 0.5 ? l : []), a = W - 0.25, b = E + 0.25, B = (p, q, c, d, y, z, l) => m.box(f, p, q, c, d, y, z, l, { under: true, back: true });
  tileSlope(m, f, { left: () => a, right: () => b, top: [RD, TOP], foot: [EAVE, roof(EAVE)], kind: SHEET, seed: 3 }); tileSlope(m, f, { left: () => STEP - 0.05, right: () => b, top: [EAVE - 0.03, roof(EAVE - 0.03)], foot: [FAR, roof(FAR)], kind: SHEET, seed: 4 }); tileSlope(m, f, { left: () => a, right: () => b, top: [RD, TOP], foot: [BACK - 0.35, roof(BACK - 0.35)], kind: SHEET, seed: 5 }); crest(m, f, [a, RD, TOP + 0.01], [b, RD, TOP + 0.01], of('slate', 0x454d53), 0.08);
  eaveBoards(m, f, a, STEP, EAVE, roof(EAVE), { deep: 0.16, inn: 0.38, look: DARK, spout: BLACK }); eaveBoards(m, f, STEP - 0.05, b, FAR, roof(FAR), { deep: 0.16, inn: 0.38, look: DARK, spout: BLACK }); eaveBoards(m, f, a, b, BACK - 0.35, roof(BACK - 0.35), { deep: 0.16, inn: 0.38, look: DARK, spout: BLACK, way: -1 });
  for (const [u, s, o1] of [[a, -1, EAVE], [b, 1, FAR]]) { const g = outward(f, u, s), x = (o) => g.s * o; for (const o of [BACK - 0.35, o1]) { m.flat(g.g, [[x(RD), 0.01, TOP + 0.02], [x(o), 0.01, roof(o) + 0.02], [x(o), 0.01, roof(o) - 0.28], [x(RD), 0.01, TOP - 0.28]], [0, 1, 0], { ...(s < 0 ? gloss(0xb9bdbd, 'grey') : DARK), whole: true }); m.flat(g.g, [[x(RD), 0.01, TOP - 0.26], [x(o), 0.01, roof(o) - 0.26], [x(o), -0.27, roof(o) - 0.26], [x(RD), -0.27, TOP - 0.26]], [0, 0, -1], { ...DARK, whole: true }); } }
  const bay = { u0: 8.91, u1: 11.78, y0: FL, y1: 7.87, style: null, sill: false, deep: 0.16 }, door = lightPane(12.72, STEP - 0.03, FL + 0.03, 7.88, MINT, { frame: 0.1, deep: 0.05 });
  laidWall(m, f, { u0: W, u1: STEP, y0: FOOT, top: [[W, under(0)], [STEP, under(0)]] }, { ...BOARDS, holes: [...list([pane(-2.61, -0.05, 6.75, 7.76, [0.34, 0.67]), pane(1.79, 3.49, 6.75, 7.84, [0.5]), pane(5.68, 7.51, 5.84, 7.86, [0.5], [0.4, 0.4]), door]), bay] }, 1, 11);
  // the open bay: white inside, a blue door standing back against its side
  const inn = { u0: 8.91, u1: 11.78 }; m.flat(f, [[inn.u0, -2.6, FL], [inn.u1, -2.6, FL], [inn.u1, -2.6, 7.95], [inn.u0, -2.6, 7.95]], [0, 1, 0], { ...WHITE, whole: true }); m.flat(f, [[inn.u0, -2.6, FL + 0.01], [inn.u1, -2.6, FL + 0.01], [inn.u1, 0, FL + 0.01], [inn.u0, 0, FL + 0.01]], [0, 0, 1], of('concrete', 0x8b867d)); m.flat(f, [[inn.u0, -2.6, 7.95], [inn.u1, -2.6, 7.95], [inn.u1, 0, 7.95], [inn.u0, 0, 7.95]], [0, 0, -1], WHITE); for (const [u, s] of [[inn.u0, 1], [inn.u1, -1]]) m.flat(f, [[u, -2.6, FL], [u, 0, FL], [u, 0, 7.95], [u, -2.6, 7.95]], [s, 0, 0], { ...WHITE, whole: true }); if (m.level > 0.5) B(8.95, 9.62, -2.58, -2.52, FL, 7.8, BLUE); if (fine) { B(8.93, 9.0, -1.3, -0.35, FL, 7.8, BLUE); B(8.91, 11.78, -0.14, 0.02, 7.87, 8.0, of('boards', 0x8d857b)); B(10.4, 11.5, -2.3, -1.7, FL, FL + 0.85, of('boards', 0x8a3c2c)); plankBench(m, f, 9.75, 10.3, -2.5, -2.1, FL); }
  // the office, which stands out under the lower eave, glazed round its corner
  const win = pane(13.6, 16.66, 6.91, 7.87, [0.33, 0.7]); laidWall(m, f, { u0: STEP, u1: E, o: 0.6, y0: FOOT, top: [[STEP, under(0.6)], [E, under(0.6)]] }, { ...BOARDS, holes: list([win]) }, 1, 13); laidFlank(m, f, STEP, -1, { o0: 0, o1: 0.6, y0: FOOT, top: under(0.6) }, BOARDS, 15); if (fine) { B(STEP - 0.02, STEP + 0.12, 0.5, 0.63, FL, 7.95, MINT); B(13.4, 16.8, 0.58, 0.68, 6.83, 6.91, MINT); B(E - 0.08, E + 0.03, 0.5, 0.63, 6.85, 7.95, MINT); }
  const line = (o0, o1) => [[o0, under(o0)], [RD, TOP - 0.1], [o1, under(o1)]]; laidFlank(m, f, W, -1, { o0: BACK, o1: 0, y0: FOOT, top: line(BACK, 0) }, { ...BOARDS, holes: list([pane(-3.3, -2.7, 7.2, 8.6)]) }, 17); laidFlank(m, f, E, 1, { o0: BACK, o1: 0.6, y0: FOOT, top: line(BACK, 0.6) }, BOARDS, 19); laidWall(m, f.back(0, 0), { u0: -E, u1: -W, o: -BACK, y0: FOOT, top: [[-E, under(BACK)], [-W, under(BACK)]] }, BOARDS, 1, 21);
  if (fine) { for (const u of [8.06, 11.9]) downpipe(m, f, u, 0, FL, 7.95, BLACK); }
  // the wireless mast by the east gable, a pole lashed to a thicker one
  m.mesh.bar(f.at(17.15, -1, FOOT), f.at(17.22, -1, 9.3), 0.05, gloss(0xb5b7b6, 'grey'), 6); m.mesh.bar(f.at(17.24, -1, 8.2), f.at(17.36, -1, 15.4), 0.035, { ...gloss(0xd9dad8, 'grey'), whole: true }, 6);
}

function shed(m) {
  const g = new Frame(...SHED), SH = [0x8f877d, 0x7f786f, 0x9d958a, 0x746d65, 0xa69d91]; boardedBarn(m, g, { u0: 0.75, u1: 12.25, ridge: [-0.31, 10.35], front: { o: 2.56, eave: [2.87, 9.15] }, back: { o: -3.16, eave: [-3.48, 9.15] }, foot: 5.7, cover: { sheet: of('sheet', 0x4f5558) }, tones: SH, look: of('boards', 0x8a8278), wide: 0.17, verge: DARK, cap: DARK, over: 0.15, spout: null, seed: 9, walls: { right: { holes: [{ u0: -2.03, u1: 1.36, y0: 6.1, y1: 9.02, style: null, deep: 0.16, sill: false }] } } });
  // dark inside, and its floor
  if (m.level > 0.5) { const { g: e, s } = outward(g, 12.25, 1); m.flat(e, [[-3.1, -1.2, 5.9], [3.1, -1.2, 5.9], [3.1, -1.2, 9.1], [-3.1, -1.2, 9.1]].map(([a, b, y]) => [a + 0.3 * s, b, y]), [0, 1, 0], { ...of('render', 0x15161a), whole: true }); m.box(g, 11, 12.3, -3, 2.4, 5.9, 6.15, of('concrete', 0x77726a), { back: true }); }
}

const GORSE = [0x4f5a24, 0x3f4b1f, 0x5d6a2c, 0x353f1b].map((h) => of('render', h)), BLOOM = [0xe3a90c, 0xf0b914, 0xd29608].map((h) => of('render', h));
// Gorse in full flower as P181 has it: [x, z, ground, half its width, height].
const BUSHES = [[-732.7, -3961.1, 6.3, 1.5, 1.15], [-733.2, -3964.2, 6.4, 1.4, 1.0], [-731.6, -3972.2, 6.2, 1.5, 1.35], [-729.8, -3974.4, 6.2, 1.6, 1.55], [-728.7, -3977, 6.2, 1.6, 1.5], [-728.5, -3980, 6.2, 1.4, 1.2], [-725.4, -3987.1, 5.8, 1.4, 1.25], [-723.6, -3988.3, 5.7, 1.5, 1.4], [-721.9, -3989.6, 5.7, 1.2, 1.0], [-719.9, -3974.5, 5.1, 1.1, 1.15], [-713.9, -3985.5, 5.3, 1.2, 1.35], [-712.6, -3986.6, 5.4, 1.2, 1.25], [-715.7, -3982.2, 5.2, 0.9, 0.75], [-708.2, -3987, 5.4, 0.95, 0.6], [-706.9, -3987.6, 5.4, 0.9, 0.55], [-713.5, -4013, 5.1, 0.8, 0.9], [-717.6, -4023, 5.0, 2.2, 2.05], [-714.9, -4021.6, 5.0, 1.7, 1.45], [-717.8, -4085.5, 6.9, 1.9, 1.9], [-714, -4084.2, 6.7, 2.1, 2.0], [-711.4, -4085, 6.6, 0.9, 0.8], [-770.7, -4040, 6.8, 2.2, 1.6], [-767.1, -4041.1, 6.7, 2.2, 1.75], [-763.8, -4042.6, 6.1, 2.0, 2.0]];

function ground(m) {
  const f = new Frame(...HELIPORT), fine = m.level > 1, B = (p, q, c, d, y, z, l) => m.box(f, p, q, c, d, y, z, l, { under: true, back: true });
  fireTruck(m, f, 19.25, 0.95, 5.7); cabTractor(m, f, 17.95, -4.4, 5.78); passengerWagon(m, f, 20.6, 26.05, -9.2, 5.8);
  for (const [i, [x, z, y, r, h]] of BUSHES.entries()) leafMound(m, [x, z, y - 0.15], r, h, { looks: GORSE, flowers: x === -717.6 || x === -714.9 ? 0.4 : 0.72, flower: BLOOM, petal: 0.055, size: 0.05, many: 900, dapple: true, afar: [0xa5871c, 0x94801f, 0xb08f1c].map((h) => of('render', h)), seed: i * 3 + 1, loose: 1.4 });
  if (m.level < 1) return;
  // the post-and-rail fence by the path, and a hurdle before the wagon
  const P = [[24.5, -6.2, 5.7], [29.7, -6.4, 5.75], [33, -6.1, 5.68], [36, -5.4, 5.55], [38.5, -4.5, 5.43], [41.2, -3.7, 5.33], [44.4, -3.7, 5.14], [47.5, -4.1, 5], [50.5, -4.4, 4.88], [55, -5.5, 4.9], [58.6, -7.4, 4.94]], head = ([u, o, y]) => [u, o, y, y + 1.1]; boardRail(m, f, P.map(head), { low: 0.45, deep: 0.1, r: 0.05, bolted: false, paint: 0x8f877b, post: timber(f, 0x857d72, 'y') });
  // notices, the white pole at the gate, the red-topped post
  const white = gloss(0xeceeed), grey = of('render', 0x8c8e8c), wood = timber(f, 0x7d7467, 'y'); m.mesh.bar(f.at(19.75, 49.1, 5.0), f.at(19.8, 49.1, 9.85), 0.05, { ...white, whole: true }, 8); B(19.48, 19.94, 49.18, 49.21, 5.55, 6.21, white); B(19.5, 19.56, 49.1, 49.17, 5.1, 6.2, wood); B(14.68, 15.82, 47.98, 48.01, 5.5, 6.26, white); B(14.7, 15.28, 48.0, 48.02, 5.52, 5.9, grey); for (const u of [14.75, 15.7]) B(u, u + 0.08, 47.9, 47.97, 5.2, 6.28, wood); B(19.95, 20.07, 50.44, 50.56, 5.0, 6.35, grey); B(19.93, 20.09, 50.42, 50.58, 6.35, 6.5, gloss(0xb8352c, 'red')); B(22.36, 22.46, 33.15, 33.25, 5.2, 6.1, of('boards', 0xb9a55a));
  // picnic tables and a pale seat along the back road
  const OLDWOOD = of('boards', 0x6f675d); for (const [u, o, y] of [[36.6, -6.6, 5.62], [41.3, -5.0, 5.42]]) picnicTable(m, f, u, o, y, OLDWOOD); plankBench(m, f, 52.2, 54.0, -9.4, -8.9, 5.35, 0xb5ada0, 0.5);
}

export const HELIPORT_HOUSES = { 232505444: built(range, ground), 257593945: built(shed) };
