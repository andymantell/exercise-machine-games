// The way in to Tresco Abbey Garden: ranges of silvered boards under dark green sheet roofs on three sides of a sandy court, the museum in the wing to the east with two lower roofs stepping down before its gable, and the boarded hut by the drive.
// Read from P100 and the laser survey (photo-tools/house). In frame K u runs north-east along the court's north range, from the museum's west side, o out from it to the south-east; the floor is at 5.0 m over mean sea.
// Judged, not seen in P100: everything behind, the whole west wing but its roof (only the survey shows it), the driftwood arch and the blue chairs (from visitors' pictures, looked at and not kept), what stands on the tables.
import { Frame } from '../parts.js';
import { buggy } from '../buggy.js';
import { plant } from '../garden.js';
import { boulder, chance } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { teakTable, whiteChair } from '../kit/furniture.js';
import { boardedBarn, uprightBoards, wallFlank } from '../kit/walls.js';
import { branchArch, closeFence } from '../kit/yardwalls.js';
import { hungSash } from '../kit/windows.js';
import OWN from './own.gen.js';

const K = [-721.48, -4147.032, 0.4451, -0.8955], Y = 5.0, FOOT = 4.6;
const SHEET = gloss(0x333b36, 'green', 190), ROSY = [0xa08d86, 0x94817a, 0xad9a92, 0x8a7871, 0xa5948e], CEDAR = [0xb0672f, 0xa45e2a, 0xbb7239, 0x9a5727], PALE = of('boards', 0xb9a8a0), DIM = of('boards', 0x3b342f), POST = of('boards', 0x453e39), BLUE = gloss(0x7fa9b8), BLUES = { bare: true }, WAVES = { pitch: 0.2, deep: 0.03, vary: 0.05 };
const COVER = { sheet: SHEET, waves: WAVES }, window = (u0, u1, y0, y1, split = [0.5]) => hungSash(u0, u1, y0, y1, BLUE, { style: { split, ...BLUES }, deep: 0.08, ledge: BLUE });
const post = (m, f, u, o, y1, r = 0.08, look = POST) => m.box(f, u - r, u + r, o - r, o + r, FOOT, y1, look, { back: true });

// --- The two ranges behind and the wing at the west
function ranges(m) {
  const f = new Frame(...K), fine = m.level > 1, common = { foot: FOOT, tones: ROSY, verge: PALE, cap: SHEET, cover: COVER, over: 0.12, wide: 0.145 };
  // the low range across the back of the court: its front stands in under the eave behind dark posts
  boardedBarn(m, f, { ...common, u0: -11.3, u1: 1.15, ridge: [-21.1, 9.85], front: { o: -17.5, eave: [-16.7, 7.36] }, back: { o: -24.8, eave: [-25.4, 7.36] }, seed: 3, walls: { front: { holes: [window(-2.84, -1.6, 5.75, 6.72, [0.5]), { u0: -4.3, u1: -3.7, y0: 5.66, y1: 6.58, style: null, look: DIM }, { u0: -10.9, u1: -8.2, y0: Y, y1: 7.1, style: null, look: DIM }] }, back: { holes: [window(-9.2, -8, 5.9, 6.8), window(-5.2, -4, 5.9, 6.8), window(-1.5, -0.3, 5.9, 6.8)] } } });
  boardedBarn(m, f, { ...common, u0: -20.6, u1: -11.5, ridge: [-21.1, 10.72], front: { o: -17.5, eave: [-16.7, 8.38] }, back: { o: -24.8, eave: [-25.4, 8.38] }, seed: 9, walls: { back: { holes: [window(-18.2, -17, 6, 6.9), window(-15.2, -14, 6, 6.9)] }, left: { holes: [window(-22.4, -19.8, 5.1, 7.1, [0.33, 0.67])] } } });
  const g = f.across(-15.9, 0, 1); // u runs toward the court's open side as o grows less: its u is -o of f, its o is u
  boardedBarn(m, g, { ...common, u0: 0.5, u1: 17.3, ridge: [0, 9.07], front: { o: 2.5, eave: [3.1, 7.38] }, back: { o: -2.8, eave: [-3.4, 7.38] }, seed: 15, walls: { front: { holes: [1.4, 4.4, 7.4, 10.4].map((u) => window(u, u + 1.9, 5.1, 7.0, [0.5])) }, back: { holes: [3, 8, 13].map((u) => window(u, u + 1.2, 5.9, 6.8)) }, left: { holes: [window(-1.3, 1.3, 5.1, 7.2, [0.33, 0.67])] } } });
  for (const u of [-11.1, -7.9, -3.35]) post(m, f, u, -16.95, 7.4); if (fine) m.box(f, -11.3, 1.1, -17.0, -16.86, 7.24, 7.4, POST, { back: true, under: true });
  m.box(f, -11.1, -3.5, -17.78, -17.72, FOOT, 7.2, of('render', 0x2c2723), { back: true }); // the dark inside
  // panels of plants on the wall between the way in and the window
  if (fine) { for (let i = 0; i < 3; i++) m.box(f, -7.45 + i * 1.02, -6.5 + i * 1.02, -17.46, -17.4, 5.2, 6.95, of('boards', 0xb7a79a), { under: true }); if (m.level > 2) for (let i = 0; i < 24; i++) { const a = -7.45 + (i % 8) * 0.4, y = 5.3 + (i >> 3) * 0.56; m.mesh.bar(f.at(a, -17.38, y), f.at(Math.min(-4.5, a + 0.5), -17.38, y + 0.5), 0.014, of('boards', 0x6d5b4d), 4); } }
  m.box(f, 0.1, 5.9, -17.5, -14.5, FOOT, 7.15, of('boards', 0x94817a), { back: true, under: true }); m.box(f, 0, 6.05, -17.6, -14.4, 7.1, 7.25, SHEET, { back: true, under: true });
}

// --- The museum: the east wing, open under its eave on the court's side, and the two roofs that step down before its gable
function museum(m) {
  const f = new Frame(...K), g = f.across(2.95, 0, 1), fine = m.level > 1, turned = (u) => u - 2.95, common = { foot: FOOT, tones: ROSY, verge: PALE, cap: SHEET, cover: COVER, wide: 0.145 }; // g: u is -o of f, o is u of f less the ridge's
  boardedBarn(m, g, { ...common, u0: 3.75, u1: 14.5, over: 0.62, ridge: [0, 9.82], front: { o: 3.75, eave: [4.4, 7.33] }, back: { o: turned(0.15), eave: [turned(-1.55), 7.25] }, seed: 21, walls: { back: { tones: CEDAR }, front: { holes: [5.5, 9, 12.2].map((u) => window(u, u + 1.1, 5.9, 6.8)) } } });
  const line = (top, half, low, [a, b]) => { for (const s of [-1, 1]) { const P = [[0, top], [s * half, low]]; m.flat(a, [[P[0][0], b, P[0][1]], [P[1][0], b, P[1][1]], [P[1][0], b, P[1][1] - 0.17], [P[0][0], b, P[0][1] - 0.17]], [0, 1, 0], { ...PALE, whole: true }); m.flat(a, [[P[0][0], b - 0.1, P[0][1] + 0.42], [P[1][0], b - 0.1, P[1][1] + 0.42], [P[1][0], b - 0.1, P[1][1]], [P[0][0], b - 0.1, P[0][1]]], [0, 1, 0], { ...DIM, whole: true }); } }, F = f.across ? new Frame(...(([x, , z]) => [x, z])(f.at(2.95, 0, 0)), K[2], K[3]) : f;
  line(9.18, 4.0, 6.97, [F, -3.13]); // the second barge, hung below and behind the first
  // the porch before the gable
  boardedBarn(m, g, { ...common, u0: 0.95, u1: 3.75, over: 0.42, ridge: [0, 8.6], front: { o: 3.0, eave: [3.4, 6.7] }, back: { o: turned(0.25), eave: [turned(-0.45), 6.7] }, seed: 27, walls: { back: { tones: CEDAR }, left: { holes: [window(turned(0.55), turned(1.55), 5.95, 7.0, [0.5])] } } });
  for (const o of [-15.4, -13.5, -11.6, -9.7, -7.8, -5.9, -4.05]) post(m, f, -1.15, o, 7.42); if (fine) m.box(f, -1.22, -1.08, -15.5, -3.9, 7.2, 7.36, POST, { back: true, under: true });
  for (const [u, o, y] of [[-0.72, -3.5, 7.1], [-0.32, -0.72, 6.9], [6.15, -0.72, 6.9], [-0.32, -2.2, 6.9]]) post(m, f, u, o, y, 0.085);
}

// --- The hut by the drive, its open porch and the golf buggy beside it
function hut(m) {
  const S = new Frame(-706.8, -4136.7, 1, 0), g = S.across(0, 0, 1), fine = m.level > 1, WHITE = gloss(0xe6e6e2), LID = of('concrete', 0xa69c90); // S looks south; g: u runs north
  boardedBarn(m, g, { u0: 0, u1: 10.6, over: 0.22, ridge: [0, 8.66], front: { o: 2.85, eave: [3.1, 7.5] }, back: { o: -2.95, eave: [-3.2, 7.47] }, foot: FOOT - 0.2, tones: CEDAR, lapped: false, wide: 0.13, verge: WHITE, cap: of('concrete', 0x8b5a45), cover: { sheet: LID, waves: { pitch: 0.3, deep: 0.03, vary: 0.12 } }, seed: 33, walls: { back: { holes: [window(6.4, 7.5, 5.9, 6.8)] } } });
  const a = -2.3, b = 0.3, q = 1.4; m.flat(S, [[a - 0.12, 0, 7.7], [b + 0.12, 0, 7.7], [b + 0.12, q + 0.15, 7.06], [a - 0.12, q + 0.15, 7.06]], [0, 0.4, 1], SHEET); m.flat(S, [[a - 0.12, 0, 7.62], [b + 0.12, 0, 7.62], [b + 0.12, q + 0.15, 6.98], [a - 0.12, q + 0.15, 6.98]], [0, 0, -1], DIM); m.box(S, a - 0.12, b + 0.12, q + 0.1, q + 0.16, 6.93, 7.08, SHEET, { under: true, back: true });
  for (const [u, way] of [[a, -1], [b, 1]]) for (const s of [1, -1]) wallFlank(m, S, u + s * 0.02 * way, way * s, { o0: 0, o1: q, y0: FOOT, top: [[0, 7.6], [q, 7.04]], look: of('boards', 0xb0672f) });
  if (m.level > 2) for (const [u, way] of [[a - 0.025, -1], [b + 0.025, 1], [a + 0.025, 1]]) { const h = S.across(u, 0, way), s = h.at(1, 0, 0)[2] > S.at(u, 0, 0)[2] ? 1 : -1, line = [[0, 7.58], [s * q, 7.02]].sort((p, r) => p[0] - r[0]); uprightBoards(m, h, { u0: line[0][0], u1: line[1][0], y0: FOOT, top: line, tones: CEDAR, wide: 0.13, seed: 41 }); }
  for (const u of [a + 0.03, b - 0.03]) m.box(S, u - 0.06, u + 0.06, q - 0.04, q + 0.08, FOOT, 7.02, of('boards', 0xd9b98a), { back: true }); m.box(S, a, b, q - 0.03, q + 0.06, 6.86, 7.0, of('boards', 0xd9b98a), { back: true, under: true });
  if (fine) m.box(S, a, b, 0, q, 4.86, 4.93, of('concrete', 0x9d9484)); if (m.level > 0.9) buggy(m, new Frame(-714.6, -4141.2, 0.75, -0.66), 0, 0, 4.92, 0.25);
}

// --- The court and the beds along the drive
const STONES = hexes([0xb3a28b, 0xa69378, 0xc0b09a, 0x98876f]), BEDS = [[[-717.6, -4138.3], [-716.4, -4137.0], [-715, -4136.0], [-713.7, -4135.5], [-712.5, -4135.5]], [[-709.6, -4134.2], [-708.9, -4132.9], [-707.0, -4131.6], [-705.2, -4130.5], [-703.4, -4129.9], [-701.6, -4128.8], [-699.9, -4128.1], [-697.6, -4127.7], [-696.0, -4128.1], [-696.3, -4129.5]], [[-710.4, -4129.6], [-710.9, -4128.0], [-709.0, -4126.7], [-706.6, -4125.9], [-704.4, -4125.8]], [[-728.6, -4142.9], [-726.4, -4142.4], [-724.2, -4142.1]]];
function court(m) {
  const f = new Frame(...K), P = new Frame(0, 0, 1, 0), fine = m.level > 1, near = m.level > 2;
  closeFence(m, f, [[-7.3, -0.75], [-4.6, -0.75]], FOOT, 6.85, 5, { tones: ROSY, look: of('boards', 0x94817a) }); branchArch(m, f, { u: -9.6, o0: -0.9, o1: 1.9, y: Y - 0.05, half: 1.25, high: 2.6, seed: 4 });
  if (!fine) { for (const line of BEDS) for (let i = 1; i < line.length; i++) { const [a, b] = line[i - 1], [c, d] = line[i], l = Math.hypot(c - a, d - b), g = new Frame(a, b, c - a, d - b); m.box(g, 0, l, -0.25, 0.25, 4.6, 5.35, of('rubble', 0xa8977f), { back: true }); } return; }
  BEDS.forEach((line, k) => { for (let i = 1; i < line.length; i++) { const [a, b] = line[i - 1], [c, d] = line[i], l = Math.hypot(c - a, d - b), n = Math.max(1, Math.round(l / (near ? 0.55 : 0.9))); for (let j = 0; j < n; j++) for (const up of near || j % 2 ? [0, 1] : [0]) { const s = k * 60 + i * 11 + j * 3 + up, t = (j + 0.5 + up * 0.4) / n; if (up && chance(s) < 0.35) continue; boulder(m, P, a + (c - a) * t, b + (d - b) * t, 4.98 + up * 0.34, [(l / n) * (1.15 - up * 0.25), 0.5 - up * 0.1, 0.48 - up * 0.1], Math.atan2(d - b, c - a) + 0.5 * (chance(s + 3) - 0.5), s * 1.3 + 2, { tones: STONES, square: 0.45, rough: 0.05, cut: 2, sides: near ? [12, 7] : [7, 4] }); } } });
  // tables out on the sand, with blue chairs
  const CHAIR = gloss(0x3f78a8); for (const [u, o, turn] of [[-4.2, -4.4, 0.2], [-7.2, -6.2, 0], [-4.4, -8.6, -0.15], [-7.4, -10.6, 0.1], [-4.5, -12.8, 0]]) { teakTable(m, f, u, o, 1.3, 0.8, Y); for (const [a, b, t] of [[-0.35, 0.72, 0], [0.38, 0.74, 0.15], [-0.34, -0.72, 3.14], [0.36, -0.75, 3.0]]) whiteChair(m, f, u + a, o + b, Y, t + turn, CHAIR); }
  const rows = OWN.gardens.abbeycourt; if (near) plant(m.mesh, rows, 3); else plant(m.mesh, rows.filter((r) => r[4] > 0.9), 1);
}

export const ABBEY_COURT = { 232605132: built(museum), 232605129: built(ranges, court), 232605130: built(hut) };
