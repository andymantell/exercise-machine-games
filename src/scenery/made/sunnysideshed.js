// Sunnyside Farm's long shed (112445626) behind Farmer Brown's Bulb Shop, and the round-roofed hut (233105378) 390 m south of it, below the white house, St Mary's. The shed is at the right of P1565 over an ivied wall: two wide bays side by side under olive-grey asbestos with strips of milky sheet,
// and a lower lean-to along its east side. The hut is at the edge of P85, from the air: a Nissen hut with a white end.
// Measured: the shed's roof, its strips and the lean-to (P1565 and the laser survey, 0.8 pixels); the hut's width, height and length (the survey) and its south-east end (P85, about 11 pixels to a metre).
// Judged: everything of the shed below its eaves, with its doors at the north, as no photograph shows them; the far bay's strips; the hut's other end; the shape of what fills its doorway.
// S: u runs north along the shed's east wall from its south end, o out to the east. H: u along the hut from its north-west end, o out to the south-west. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { corrugated } from '../kit.js';
import { telegraphPole } from '../kit/fittings.js';
import { ivyCoat } from '../kit/planting.js';
import { nissenHut } from '../kit/porches.js';
import { milkyStrip, oldSheets, rolledRidge } from '../kit/roofs.js';
import { blockwork, uprightBoards } from '../kit/walls.js';

const S = new Frame(1491.82, -1155.11, 0.308, -0.9514);
const A = 1.4, B = 19.8, WEST = -19.45, FOOT = 24.5, RIDGE = 29.9, EAVE = 28.41, VALLEY = [-9.8, 28.6], R1 = -5.0, R2 = -14.65; // the shed's ends, its back wall, its roofs
const SHEETS = [0x7c7763, 0x827d69, 0x75705d, 0x88826c, 0x7e7864], LEANTO = [0x9a957f, 0xa39e88, 0x918c77, 0x8b8773], ASBESTOS = { pitch: 0.146, deep: 0.05 };
const BLOCKS = { tones: [0x7f7b76, 0x78746f, 0x86827c, 0x74706c], mortar: 0x6e6b66, look: of('concrete', 0x7c7873) }, TIN = of('sheet', 0x8f9aa4), RAIL = gloss(0x7d878f, 'grey'), MILK = of('render', 0xc9cbc2);

function shed(m) {
  const f = S, W = f.back(0, WEST), south = f.across(A, 0, -1), north = f.across(B, 0, 1), walls = (g, w, seed) => blockwork(m, g, w, { ...BLOCKS, seed });
  // walls: the long ones, then the two bays' gables at either end
  walls(f, { u0: A, u1: B, y0: FOOT, top: [[A, EAVE + 0.045], [B, EAVE + 0.045]], holes: [] }, 1); walls(W, { u0: -B, u1: -A, y0: FOOT, top: [[-B, 28.54], [-A, 28.54]], holes: [] }, 3);
  const bays = [[WEST, 28.54, R2, VALLEY[0], 5], [VALLEY[0], VALLEY[1] - 0.05, R1, 0, 7]];
  for (const [a, y, r, b, seed] of bays) {
    const z = b === 0 ? EAVE + 0.045 : VALLEY[1] - 0.05, door = [r - 1.9, r + 1.9]; walls(south, { u0: a, u1: b, y0: FOOT, top: [[a, y], [r, RIDGE - 0.05], [b, z]], holes: [] }, seed);
    walls(north, { u0: -b, u1: -a, y0: FOOT, top: [[-b, z], [-r, RIDGE - 0.05], [-a, y]], holes: [] }, seed + 1);
    // two leaves of pale tin hung from a rail across each bay's north end
    m.box(north, -door[1] - 0.5, -door[0] + 0.5, 0, 0.1, 28.3, 28.4, RAIL, { under: true }); for (const [p, q, k] of [[-door[1], -r - 0.01, 1], [-r + 0.01, -door[0], 2]]) corrugated(m, north, { u0: p, u1: q, o0: 0.06, y0: 28.28, o1: 0.0605, y1: 25.42 }, TIN, { pitch: 0.1, deep: 0.022, seed: seed + k, vary: 0.12 });
  }
  // the roofs, each slope in two lengths, the strips that light the shed in the slope towards the road and in the far bay's like it
  const slope = (r, [o, y], seed) => oldSheets(m, f, { u0: A - 0.12, u1: B + 0.12, rows: [[r, RIDGE], [(r + o) / 2, (RIDGE + y) / 2], [o, y]], wide: 1.05, tones: SHEETS, seed }, ASBESTOS);
  slope(R1, [0.21, EAVE], 3); slope(R1, VALLEY, 5); slope(R2, VALLEY, 7); slope(R2, [WEST - 0.2, 28.5], 9);
  for (const u of [4.95, 9.3, 13.45, 17.75]) for (const [r, k] of [[R1, (RIDGE - EAVE) / (R1 - 0.21)], [R2, (RIDGE - VALLEY[1]) / (R2 - VALLEY[0])]]) { const at = (o) => [r + o, RIDGE + k * o]; milkyStrip(m, f, { u0: u - 0.45, u1: u + 0.45, top: at(1.8), foot: at(4.1), look: MILK, lift: 0.07, pitch: 0.146 }); }
  for (const r of [R1, R2]) rolledRidge(m, f, A - 0.12, B + 0.12, r, RIDGE, 0.29, of('sheet', 0x77725f), { seed: 2 - r });
  if (m.level > 1) m.box(f, A, B, VALLEY[0] - 0.14, VALLEY[0] + 0.14, VALLEY[1] - 0.02, VALLEY[1] + 0.06, of('sheet', 0x5d5a50), { under: true }); // the gutter between the bays
  // the lean-to, longer than the shed by 5 m at the north, and a lower one before it at the south
  const L = [7.3, 24.9], edge = [4.05, 27.31], back = -0.7, k = (27.95 - 27.31) / 4.05, top = (o) => 27.95 - o * k, out = f.across(L[1], 0, 1), low = f.across(L[0], 0, -1);
  oldSheets(m, f, { u0: L[0] - 0.1, u1: B + 0.1, rows: [[0.02, 27.95], edge], wide: 1.05, tones: LEANTO, seed: 11 }, ASBESTOS); oldSheets(m, f, { u0: B + 0.1, u1: L[1] + 0.1, rows: [[back - 0.1, top(back - 0.1)], edge], wide: 1.05, tones: LEANTO, seed: 13 }, ASBESTOS);
  walls(new Frame(...place(3.95), f.t[0], f.t[1]), { u0: L[0], u1: L[1], y0: FOOT, top: [[L[0], 27.28], [L[1], 27.28]], holes: [] }, 15);
  walls(low, { u0: 0, u1: 3.95, y0: FOOT, top: [[0, top(0) - 0.04], [3.95, 27.28]], holes: [] }, 17); m.wall(f.back(0, back), { u0: -L[1], u1: -B, y0: FOOT, top: [[-L[1], top(back) - 0.05], [-B, top(back) - 0.05]], look: BLOCKS.look });
  walls(out, { u0: -3.95, u1: -back, y0: FOOT, top: [[-3.95, 27.28], [-back, top(back) - 0.04]], holes: [] }, 19); corrugated(m, out, { u0: -3.0, u1: -0.5, o0: 0.06, y0: 27.1, o1: 0.0605, y1: 25.42 }, TIN, { pitch: 0.1, deep: 0.022, seed: 4, vary: 0.12 }); m.box(out, -3.3, -0.2, 0, 0.1, 27.12, 27.2, RAIL, { under: true });
  oldSheets(m, f, { u0: 4.4, u1: L[0], rows: [[0.02, 27.0], [2.05, 26.72]], wide: 1.0, tones: LEANTO, seed: 21 }, ASBESTOS); const g = new Frame(...place(1.95), f.t[0], f.t[1]); m.wall(g, { u0: 4.5, u1: L[0], y0: FOOT, top: [[4.5, 26.7], [L[0], 26.7]], look: BLOCKS.look }); m.wall(f.across(4.5, 0, -1), { u0: 0, u1: 1.95, y0: FOOT, top: [[0, 26.96], [1.95, 26.7]], look: BLOCKS.look });
}
function place(o) { const [x, , z] = S.at(0, o, 0); return [x, z]; }

const H = new Frame(1518.2, -784.7, 0.56678, 0.82387), MID = -2.97, WHITE = of('render', 0xe2dfd9), WALL = of('render', 0xc9c2b6);
function hut(m) {
  // the end that P85 shows: a small window left of the door, which is filled with old boards, and the rail or lintel over it
  const pane = { u0: 1.26, u1: 1.75, y0: 9.6, y1: 10.77, style: { split: [0.62], grid: [1, 1] }, paint: of('render', 0x8f8d88), frame: 0.05, deep: 0.1, sill: false, ajar: false, curtains: false }, door = { u0: -0.63, u1: 0.47, y0: 8.72, y1: 10.38, style: null, sill: false, deep: 0.16 };
  // u in the end wall runs from the south-west side, on the left as it is seen, so what stands at o is at MID - o there
  const turn = (h) => ({ ...h, u0: -h.u1, u1: -h.u0 }); nissenHut(m, H, { u0: -0.15, u1: 18.3, mid: MID, r: 3.0, spring: 9.62, foot: 7.3, ends: [[], [turn(pane), turn(door)]], look: WALL, seed: 2 });
  const g = H.across(18.3, MID, 1); uprightBoards(m, g, { u0: -0.47, u1: 0.63, o: -0.13, y0: 8.72, top: [[-0.47, 10.38], [0.63, 10.38]], tones: [0xa3968a, 0x97877a, 0xada196, 0x8c7a6c], look: of('boards', 0x9c8d80), wide: 0.16, seed: 3 });
  m.box(g, -1.0, 0.68, 0, 0.1, 10.84, 11.02, WHITE, { under: true }); if (m.level > 0.5) { const P = (u, y) => [u, 0.006, y]; m.flat(g, [P(-2.6, 9.3), P(-1.76, 9.3), P(-1.76, 10.75), P(-2.5, 10.75)], [0, 1, 0], WHITE); m.flat(g, [P(-1.25, 9.3), P(-0.62, 9.3), P(-0.62, 10.75), P(-1.25, 10.75)], [0, 1, 0], WHITE); m.flat(g, [P(-1.76, 9.3), P(-1.25, 9.3), P(-1.25, 9.58), P(-1.76, 9.58)], [0, 1, 0], WHITE); }
  ivyCoat(m, g, { u0: 0.68, u1: 1.5, y0: 8.6, y1: 11.0, deep: 0.16, leaves: 420, size: 0.08, spread: (u, y) => 1.5 - Math.abs(u - 1.05 - 0.1 * Math.sin(y * 3)) * 3.4 - Math.max(0, y - 10.5) * 1.5, seed: 4 });
  telegraphPole(m, [1528.7, -761.0], 6.7, 13.5); // the pole beside the track before it
  // a low stub of wall runs on past each of its corners
  for (const [a, b, y] of [[-3.95, -3.05, 8.75], [3.05, 3.6, 9.1]]) m.box(g, a, b, -0.3, 0.02, 7.2, y, WALL, { back: true });
}

export const SUNNYSIDE_SHEDS = { 112445626: built(shed), 233105378: built(hut) };
