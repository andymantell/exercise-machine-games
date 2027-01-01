// The barn at the top end of Cobbler's Row, New Grimsby, Tresco: one long low store under brown sheets with four milky ones let in, its gable to the lane with tall green doors, and a lean-to under paler sheets along the field side.
// Read from P1285 and P1203 (both from the air over the hill), solved together with the row's own gable and the laser survey (photo-tools/house). P1212 and P1358 do not show it.
// u runs from the far gable to the one on the lane, o out towards the row; the field lies behind. Metres over mean sea. Ground and planting: tools/scenery/own/cobblersbarn.json.
// Judged, not seen: the wall towards the row and the far gable, both left plain; render rather than block under the paint (a pixel is 16 to 25 cm here); what the white car and the small dark one beside it are, beyond their size and colour.
import { Frame } from '../parts.js';
import { hexes, built, gloss, of, outward } from '../kit/basics.js';
import { corrugated } from '../kit.js';
import { smallCar } from '../kit/vehicles.js';
import { grow } from '../kit/planting.js';
import { laidUpBoat } from '../kit/quayside.js';
import { milkyStrip } from '../kit/roofs.js';
import { gabledBlock, pentBlock } from '../kit/walls.js';
import { casement, foldingDoors } from '../kit/windows.js';

const M = new Frame(-1095.59, -5313.03, 0.7985, 0.602), L = 1.25, E = 10.5, R = -3.65, TOP = 10.16, F = -0.15, B = -7.2, FOOT = 5.2;
const CAST = of('render', 0xb5a792), WALL = { look: CAST, stain: { much: 0.3, seed: 4 } }, WHITE = gloss(0xe9e7e0), GREEN = gloss(0x3c4f45, 'green', 170), BROWN = gloss(0x4a3c31, 'black', 170);
const OLD = of('sheet', 0x7a7067), PALE = of('sheet', 0xaaa7a3), MOSS = { color: hexes([0x8a7f58])[0], from: 0.75, all: 0.08 };
const sheets = (look, more) => (m, f, { u0, u1, top, foot, seed }) => corrugated(m, f, { u0, u1, o0: top[0], y0: top[1] + 0.02, o1: foot[0], y1: foot[1] + 0.02 }, look, { pitch: 0.146, deep: 0.05, hollow: 0.4, vary: 0.14, seed, ...more });

function barn(m) {
  const door = { u0: -4.05, u1: -3.4, y0: 5.8, y1: 7.85, style: 'door', leaf: 'boards', paint: BROWN, frame: BROWN, deep: 0.1, sill: false, step: false };
  gabledBlock(m, M, { u0: L, u1: E, ridge: [R, TOP], front: { o: F, eave: [0.02, 9.2] }, back: { o: B, eave: [-7.38, 9.2] }, foot: FOOT, cover: OLD, lay: sheets(OLD, { grown: MOSS }), crest: of('sheet', 0x7a6f64), over: [0.08, 0.08], barge: { look: WHITE, high: 0.17 }, spout: gloss(0x3a3b3d, 'black'), seed: 3, walls: { front: WALL, back: WALL, left: WALL, right: { ...WALL, holes: [door, casement(-2.95, -2.4, 7.05, 7.7, 'one', { paint: WHITE, deep: 0.08, frame: 0.06 })] } } });
  const { g, s } = outward(M, E, 1), [a, b] = [-6.95, -4.6].map((o) => s * o).sort((p, q) => p - q), mid = (a + b) / 2;
  foldingDoors(m, g, { u0: a, u1: b, y0: 5.78, y1: 8.72, o: 0.05, look: GREEN, seams: [mid], hinges: [[a + 0.2, b - 0.2], [6.3, 8.2]], iron: BROWN }); m.box(g, a - 0.1, b + 0.1, 0, 0.1, 8.7, 8.86, CAST, { under: true });
  const k = (TOP - 9.2) / (R + 7.38), at = (t) => [-7.38 + t, 9.2 + t * k]; for (const u of [3.1, 5.2, 7.15, 9.1]) milkyStrip(m, M, { u0: u - 0.4, u1: u + 0.4, top: at(2.3), foot: at(1.0), look: of('render', 0xa89a8d), lift: m.level > 2 ? 0.085 : 0.11, pitch: 0.146 });
}

function leanTo(m) {
  pentBlock(m, M, { u0: 4.1, u1: 10.1, high: [B, 8.74], low: [-9.43, 8.42], foot: FOOT, walls: { back: WALL, left: WALL, right: WALL }, over: [0.1, 0.1, 0, 0.14], lay: (q, f, { u0, u1, rows: [a, b] }) => sheets(PALE)(q, f, { u0, u1, top: a, foot: b, seed: 7 }), cover: PALE, verge: WHITE, deep: 0.13, seed: 9 });
}

// What stands round it in P1285: a white car and a small dark one at the corner of the field, and two boats laid up in the long grass.
function yard(m) {
  smallCar(m, M, 13.1, -10.4, 5.72, { turn: 0.15, long: 3.3, wide: 1.6, high: 1.75, look: gloss(0xe6e8e8) });
  smallCar(m, M, 10.9, -11.3, 5.75, { turn: 1.5, long: 2.9, wide: 1.6, high: 1.95, look: gloss(0x2d2927, 'black', 150) }); m.box(M, 10.25, 11.5, -12.1, -10.7, 7.68, 7.74, gloss(0x74503f, 'red', 190), { under: true, back: true }); // dark, under a brown roof
  laidUpBoat(m, M, -6.4, -7.0, 5.95, { long: 6.4, beam: 2.0, deep: 0.8, turn: -1.3, look: gloss(0xe4e6e6), seed: 2 }); laidUpBoat(m, M, -1.6, -7.3, 5.95, { long: 2.5, beam: 1.2, deep: 0.45, turn: 0.35, over: true, seed: 5 });
  grow(m, 'cobblersbarn');
}
export const COBBLERS_BARN = { 232603970: built(barn, leanTo, yard) };
