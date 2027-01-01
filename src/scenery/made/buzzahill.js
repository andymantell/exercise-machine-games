// Buzza Hill round its tower, St Mary's: the broken edge of the mound with its boulders and bare slabs, the ivied wall and brambles along the path from the east, the covered water tank, and the old burial chamber to the west.
// Read from P1610 (the boulders, one by one), P1654 (the burial chamber, close), P1609 (the path, the wall, the thicket) and the laser survey (the tank: a flat top half a metre to a metre over the ground, which no photograph shows). Places are metres, x east, z south.
// Judged: how the boulders look from behind, the tank's finish, and where the chamber's stones lie that grass hides.
import { boulder } from '../kit.js';
import { Frame, Maker } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { greatSlab, iviedWall } from '../kit/yardwalls.js';
import { plant } from '../garden.js';
import OWN from './own.gen.js';

const GRANITE = hexes([0x76746a, 0x807d73, 0x6d6b62]), OLD_GREY = hexes([0x5c5a52]), LICHEN = { color: hexes([0xc6c5b8])[0], much: 0.2 }, YELLOW = { color: hexes([0xa3a268])[0], much: 0.12 };
// Frames that look back at the two cameras, so that along is across the picture: [x, z] of each stone's middle, its length, depth and height, the height of its middle, and a turn.
const STONES = [[637.95, -379.9, 0.5, 0.5, 0.45, 31.62, 0.2], [638.0, -379.3, 0.62, 0.5, 0.5, 31.6, 0], [638.25, -378.75, 0.4, 0.45, 0.42, 31.66, 0.3], [638.5, -378.4, 0.38, 0.42, 0.38, 31.68, 0], [638.35, -377.9, 0.4, 0.45, 0.36, 31.62, 0.4], [638.4, -377.15, 0.58, 0.55, 0.58, 31.55, 0.1],
  [639.3, -375.95, 1.2, 0.8, 0.6, 31.55, 0.05], [640.75, -375.55, 0.58, 0.55, 0.52, 31.6, -0.2], [639.6, -375.1, 1.55, 0.7, 0.3, 31.5, 0.1], [641.5, -374.9, 0.7, 0.5, 0.28, 31.52, 0], [641.1, -373.6, 0.95, 0.9, 0.62, 31.25, 0.2], [638.35, -373.95, 2.15, 1.45, 0.62, 31.12, 0.12], [637.55, -372.85, 1.35, 0.7, 0.3, 31.0, 0.2]];
function mound(m) {
  const f = new Frame(0, 0, 0.484, 0.875), back = new Frame(0, 0, -0.484, -0.875), at = (x, z) => [x * 0.484 + z * 0.875, -x * 0.875 + z * 0.484]; void back;
  STONES.forEach(([x, z, l, w, h, y, turn], i) => { if (m.level < 1 && l < 1) return; const [u, o] = at(x, z), flat = h < 0.35; boulder(m, f, u, o, y, [l * (flat || l > 2 ? 1 : 1.06), w * 1.05, h * 1.1], turn, 3 + i * 1.7, { tones: GRANITE, lichen: LICHEN, sides: l > 1 ? [30, 16] : [22, 12], square: flat ? 0.6 : 0.62, rough: 0.09, cut: flat ? 0 : 2 }); });
}
function eastPath(m) {
  const squared = { tones: hexes([0x807868, 0x8c8474, 0x766e60, 0x938a7a]), mortar: of('concrete', 0x4c463c), pale: 0.25, moss: 0.15, joint: 0.022, cell: 0.1 };
  iviedWall(m, [[660.1, -372.05, 29.2, 1.85], [663.2, -371.95, 29.3, 1.85], [666.3, -371.75, 29.4, 1.75]], { squared, bare: 1.05, seed: 5 }); iviedWall(m, [[666.3, -371.75, 29.4, 1.65], [668.3, -371.6, 29.45, 1.6]], { squared, bare: 1.45, leaves: 900, seed: 8 });
  if (m.level > 1) { m.mesh.bar([664.6, 30.2, -377.9], [664.6, 31.75, -377.9], 0.03, gloss(0x8b8f8c), 6); m.box(new Frame(664.64, -377.9, 0.06, -1), -0.11, 0.11, 0, 0.015, 31.55, 31.85, gloss(0xf0f1ec), { back: true, under: true }); plant(m.mesh, OWN.gardens.buzzahill, m.level); }
}
export function buzzaHill(mesh, level, _, Make = Maker) { const m = new Make(mesh, level); mound(m); eastPath(m); }

// The burial chamber: one great slab lying on a block at its south end and on the earth at the other, a lower slab before it, sunk in the grass. u runs along it from the north, o towards the west.
export function buzzaChamber(mesh, level, _, Make = Maker) {
  const m = new Make(mesh, level), f = new Frame(601.35, -378.85, 0.02, 1), stone = (u, o, y, size, turn, seed, how) => boulder(m, f, u, o, y, size, turn, seed, { tones: OLD_GREY, lichen: YELLOW, square: 0.4, rough: 0.08, ...how });
  greatSlab(m, f, { long: 4.0, o: -0.1, top: [[0, 29.34], [0.75, 29.58], [1.75, 29.72], [2.7, 29.6], [3.4, 29.52], [4, 29.34]], under: [[0, 28.9], [0.8, 28.78], [1.8, 28.62], [2.7, 28.76], [3.3, 29.0], [4, 29.14]], deep: [[0, 1.3], [1, 1.9], [2.2, 2.1], [3.2, 1.9], [4, 1.1]], tone: OLD_GREY[0], pale: 0.36, seed: 4 });
  stone(3.15, 0.45, 28.9, [0.95, 0.85, 0.72], 0.5, 7.7, { sides: [26, 14], cut: 3 }); greatSlab(m, new Frame(600.05, -376.6, 0.25, 1), { long: 2.0, top: [[0, 28.86], [0.9, 28.96], [2, 28.84]], under: [[0, 28.5], [2, 28.5]], deep: [[0, 0.7], [1, 1.1], [2, 0.8]], tone: OLD_GREY[0], pale: 0.36, seed: 9 }); stone(0.55, 0.85, 28.76, [0.55, 0.45, 0.32], 0.3, 9.1);
}
export function farChamber(m) { buzzaChamber(m, 0.5); }

// The covered tank north of the path: walls of cement just out of the ground, a flat top, two hatches.
function tank(m) {
  const f = new Frame(666.5, -380.8, 18.3, 1.6), CEMENT = of('concrete', 0x8f8c82), TOP = of('concrete', 0x87867a); m.box(f, 0.1, 18.3, -7, 0, 29.0, 31.06, CEMENT, { back: true }); m.box(f, 0, 18.4, -7.1, 0.1, 31.0, 31.12, TOP, { back: true, under: true });
  for (const [u, o] of [[1.6, -4.6], [17.2, -3.6]]) m.box(f, u - 0.45, u + 0.45, o - 0.45, o + 0.45, 31.1, 31.38, CEMENT, { back: true }); if (m.level > 1) for (const [u, o] of [[1.6, -4.6], [17.2, -3.6]]) m.box(f, u - 0.36, u + 0.36, o - 0.36, o + 0.36, 31.38, 31.42, gloss(0x6c7068), { back: true });
}
export const BUZZA_TANK = { 233003471: built(tank) };
