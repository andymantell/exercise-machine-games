// The shed on the north track of Bryher (OpenStreetMap 232251891): an old steep roof of red sheets run on over a wider lean-to under grey ones, a white party tent along its north side, and the walled pen beside it with its blue netting.
// Seen in one photograph only, P94, from the air over the sea to the west, at 8 pixels to a metre; its roofs and heights also in the laser survey, which has no tent there (the map's outline does).
// N: u runs east along the ridge from the west gable, o out to the south. Heights are metres over mean sea.
// From the photograph: both roofs and where they meet, the grey west gable, the pale south wall, the tent with two arched windows in its end, the pen's netting, the pale blue sheet and five small grey boxes in it.
// Judged: that the walls are old granite, the brown door in the west gable, the doors on the east side where the gravel ends, the north wall, the clear sheets among the grey, the small trailer before the tent, what the five boxes are.
import { Frame } from '../parts.js';
import { corrugated } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { partyTent } from '../kit/furniture.js';
import { boxTrailer } from '../kit/quayside.js';
import { oldSheets } from '../kit/roofs.js';
import { laidFlank, laidWall, TAWNY_RUBBLE } from '../kit/walls.js';
import { windbreakFence } from '../kit/yardwalls.js';

const N = new Frame(-2359.823, -4918.828, 0.8867, 0.4623), W = new Frame(0, 0, 1, 0), L = 6.7, FOOT = 4.4, FLOOR = 4.9;
const NORTH = [4.74, 8.02], RIDGE = [6.76, 9.34], STEP = [8.87, 7.7], SOUTH = [12.5, 6.78]; // where each slope begins and ends: [o, y]
const STONE = { ...TAWNY_RUBBLE, tones: hexes([0x8d8980, 0x7f7c75, 0x9a958a, 0x757370, 0x928a7c, 0x868481, 0xa39e93]), mortar: of('concrete', 0x8b867b), far: of('rubble', 0x8a867d), cell: 0.1, size: [0.38, 0.27] };
const RED = of('sheet', 0x935242), GREYS = [0xa9a9ad, 0xb2b1b2, 0x9fa0a6, 0xa7a4a2], CLEAR = 0xa9c2cb, BROWN = of('boards', 0x6a4338), EDGE = of('boards', 0x8d887e), UNDER = of('render', 0x2a2724);
const plank = (u0, u1, y1, paint) => ({ u0, u1, y0: FLOOR, y1, style: 'door', leaf: 'plank', paint, frame: paint, deep: 0.14, sill: false, step: false });

function shed(m) {
  const H = (list) => (m.level > 0.5 ? list : []), low = ([o, y]) => [o, y - 0.09], gable = [NORTH, RIDGE, STEP, SOUTH].map(low), a = -0.12, b = L + 0.12, fine = m.level > 1, waves = { pitch: 0.15, deep: 0.03 };
  laidFlank(m, N, 0, -1, { o0: NORTH[0], o1: SOUTH[0], y0: FOOT, top: gable }, { worn: STONE, holes: H([plank(5.5, 6.55, 6.85, BROWN)]) }, 3); laidFlank(m, N, L, 1, { o0: NORTH[0], o1: SOUTH[0], y0: FOOT, top: gable }, { worn: STONE, holes: H([plank(7.6, 9.9, 7.0, of('boards', 0x7d776b))]) }, 5);
  laidWall(m, N, { u0: 0, u1: L, o: SOUTH[0], y0: FOOT, top: [[0, SOUTH[1] - 0.09], [L, SOUTH[1] - 0.09]] }, { worn: { ...STONE, tones: hexes([0xb5b1a4, 0xa8a498, 0xc0bcae, 0xa09d94]), mortar: of('concrete', 0xb3ae9f), far: of('rubble', 0xb0ac9f) } }, 1, 7); laidWall(m, N.back(0, 0), { u0: -L, u1: 0, o: -NORTH[0], y0: FOOT, top: [[-L, NORTH[1] - 0.09], [0, NORTH[1] - 0.09]] }, { worn: STONE }, -1, 9);
  // the roofs: red over the old shed, grey over its lean-to, one length lapping the next, three clear sheets among the grey
  const on = ([o, y], [p, q], t) => [o + (p - o) * t, y + (q - y) * t]; corrugated(m, N, { u0: a, u1: b, o0: RIDGE[0], y0: RIDGE[1], ...(([o1, y1]) => ({ o1, y1 }))(on(RIDGE, STEP, 1.06)) }, RED, { ...waves, seed: 2, vary: 0.16 });
  oldSheets(m, N, { u0: a, u1: b, rows: [on(STEP, SOUTH, -0.02), on(STEP, SOUTH, 0.5), on(STEP, SOUTH, 1.05)], wide: 0.99, tones: GREYS, seed: 4, slips: { '0,1': [0, 0, CLEAR], '0,4': [0, 0, CLEAR], '1,2': [0, 0, CLEAR] } }, waves); oldSheets(m, N, { u0: a, u1: b, rows: [RIDGE, on(RIDGE, NORTH, 1.07)], wide: 0.99, tones: GREYS, seed: 6 }, waves);
  for (const [p, q, s] of [[RIDGE, on(RIDGE, NORTH, 1.07), -1], [RIDGE, on(RIDGE, STEP, 1.06), 1], [STEP, on(STEP, SOUTH, 1.05), 1]]) { const d = m.level < 1 ? 0.28 : 0.15; m.flat(N, [[a, p[0], p[1] - 0.05], [b, p[0], p[1] - 0.05], [b, q[0], q[1] - 0.05], [a, q[0], q[1] - 0.05]], [0, 0, -1], UNDER);
    for (const [u, w] of [[a, -1], [b, 1]]) for (const k of [1, -1]) m.flat(N, [[u - w * (k < 0 ? 0.03 : 0), p[0], p[1] + 0.02], [u - w * (k < 0 ? 0.03 : 0), q[0], q[1] + 0.02], [u - w * (k < 0 ? 0.03 : 0), q[0], q[1] - d], [u - w * (k < 0 ? 0.03 : 0), p[0], p[1] - d]], [w * k, 0, 0], { ...EDGE, whole: true }); m.flat(N, [[a, q[0], q[1] + 0.01], [b, q[0], q[1] + 0.01], [b, q[0], q[1] - d], [a, q[0], q[1] - d]], [0, s, 0], { ...EDGE, whole: true }); }
  if (fine) for (const s of [-1, 1]) { const q = s < 0 ? NORTH : STEP, k = (RIDGE[1] - q[1]) / Math.abs(q[0] - RIDGE[0]); m.flat(N, [[a, RIDGE[0], RIDGE[1] + 0.07], [b, RIDGE[0], RIDGE[1] + 0.07], [b, RIDGE[0] + s * 0.2, RIDGE[1] + 0.06 - 0.2 * k], [a, RIDGE[0] + s * 0.2, RIDGE[1] + 0.06 - 0.2 * k]], [0, s * k, 1], of('sheet', 0xa85c46)); }
}

const tent = (m) => { partyTent(m, N, { u0: -0.1, u1: 5.9, o0: 1.0, o1: 4.05, y: 4.8, windows: { left: [0.26, 0.76] } }); if (m.level > 0.5) boxTrailer(m, N, -1.5, 4.5, 4.72, 1.45, { long: 2.0, wide: 1.2, look: of('boards', 0xb59a8d) }); };

// The pen: netting along two of its sides, the old wall along the others (the map's own); things in it as the photograph shows them, grey boxes on paler pads, and a low shelter under a pale blue sheet
function pen(m) {
  windbreakFence(m, W, [[-2355.4, -4900.1, 5.5], [-2348.4, -4893.1, 6.0], [-2356.6, -4884.4, 5.9], [-2365.6, -4874.9, 5.9]], { high: 1.2, seed: 3 });
  const GREY = of('render', 0x8f9294), PAD = of('concrete', 0xb1afa4), BLUE = gloss(0xbfe3ea);
  for (const [i, [x, z, y]] of [[-2359.0, -4891.3, 5.7], [-2364.3, -4888.9, 5.52], [-2367.5, -4884.4, 5.52], [-2366.1, -4894.1, 5.32], [-2369.6, -4890.5, 5.32]].entries()) { const g = new Frame(x, z, 0.8867, 0.4623 + (i % 3) * 0.06); m.box(g, -0.7, 0.75, -0.7, 0.7, y - 0.3, y + 0.05, PAD, { back: true }); m.box(g, -0.42, 0.42, -0.45, 0.45, y, y + 0.72, GREY, { back: true }); if (m.level < 1) continue; m.box(g, -0.48, 0.48, -0.51, 0.51, y + 0.72, y + 0.78, PAD, { back: true, under: true }); m.box(g, -0.435, -0.415, -0.3, 0.3, y + 0.1, y + 0.6, UNDER, { back: true }); }
  const g = new Frame(-2352.7, -4893.7, 0.707, 0.707); for (const u of [-0.95, 0.95]) m.box(g, u - 0.03, u + 0.03, -0.6, 0.6, 5.6, 6.35, of('boards', 0x8d8371), { back: true }); for (const [d, s] of [[0, 1], [-0.03, -1]]) m.flat(g, [[-1.1, -0.8, 6.62 + d], [1.1, -0.8, 6.62 + d], [1.1, 0.8, 6.28 + d], [-1.1, 0.8, 6.28 + d]], [0, 0.2 * s, s], BLUE);
}

export const NORTH_TRACK_SHED = { 232251891: built(shed, tent, pen) };
