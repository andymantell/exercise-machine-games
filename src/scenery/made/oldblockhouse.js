// The Old Blockhouse above Old Grimsby, Tresco, of 1548 to 1552: a gun platform on a crag, its landward wall with the doorway and the steps, and the later lean-to room with its chimney, all roofless.
// Read from P375 and P1593 (from the west), P1594 and P1592 (from the south-west), solved together (photo-tools/house), and laid on the laser survey; P974, a skyline over the water, for the north-west side.
// u runs along the landward wall from its rounded west corner, o out from it towards the turf and the steps. Metres over mean sea.
// Judged, not seen: the stones of the two walls towards the sea, whose lines and heights are the survey's; the paving; the top of the room's south-east wall between the survey's points.
import { boulder, chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { bigFlags, greatBoulder } from '../kit/ground.js';
import { greatStone, jambStones, ruinWall } from '../kit/walls.js';

const AT = [-271.84, -5466.25, 0.6691, 0.7431], FLOOR = 21.0, EARTH = 19.6;
const N = [-263.7, -5472.1], E = [-260.6, -5465.2], S = [-264.5, -5460.0]; // the platform's other corners, outside its walls
const TONES = hexes([0x6f6b61, 0x68645c, 0x76726b, 0x635f58, 0x6e6659, 0x7a756e, 0x6a6154, 0x726a5c]), FAR = of('rubble', 0x696459), MORTAR = of('concrete', 0x5f594d), DRESSED = of('concrete', 0x6e685e), ROCK = [0x6f6d68, 0x5d5b57, 0x7f7d77, 0x676560], LICHEN = { color: lin(0xb9b7ad), much: 0.2 };
const WORN = { tones: TONES, far: FAR, mortar: MORTAR, high: [0.14, 0.36], long: [0.8, 2.4], slips: 0.45, joint: 0.02, out: 0.03, grow: 0.01, pale: 0.16, moss: 0.05, cell: 0.1, fit: true }, SMALL = { ...WORN, high: [0.12, 0.3], long: [0.7, 1.9], pale: 0.14 };
const where = () => new Frame(...AT);
const DOOR = { u0: 1.51, u1: 3.0, y0: 20.72, y1: 22.56 }, PEEP = { u0: 6.6, u1: 7.3, y0: 22.43, y1: 22.95, blind: 0.5 }, SQUINT = { u0: 7.0, u1: 7.62, y0: 20.66, y1: 21.36 }, SIDE = { u0: 0.67, u1: 1.07, y0: 20.44, y1: 21.02 };

// A frame along a wall of the platform, from one corner to the next, left to right from outside.
const from = (a, b) => [new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]), Math.hypot(b[0] - a[0], b[1] - a[1])];

function platform(m) {
  const f = where(), at = (u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; }, wall = (g, w) => ruinWall(m, g, { o1: 0, worn: WORN, block: DRESSED, ...w });
  // the landward wall: the rounded corner over the boulders, the doorway under its one long stone, and on behind the room
  wall(f, { u0: -0.15, u1: 10.12, o0: -0.95, foot: 18.1, back: FLOOR - 0.2, top: [[-0.15, 22.72], [0.5, 22.86], [1.5, 22.98], [2.3, 23.04], [3.0, 23.0], [3.1, 23.14], [4.2, 23.16], [4.45, 23.42], [4.9, 23.26], [5.5, 23.14], [6.4, 23.12], [7.4, 23.2], [7.7, 23.32], [8.6, 23.34], [9.05, 23.16], [9.12, 22.42], [9.7, 22.34], [10.12, 22.4]], holes: [DOOR, PEEP], blocks: [...jambStones([DOOR], { long: [0.62, 0.34], high: 0.4, over: 0 }), [1.3, 3.12, 22.58, 22.96], [6.45, 7.45, 22.97, 23.16]], ends: [false, true], seed: 3 });
  const bend = [[-0.15, 0, 22.72], [-0.62, -0.2, 22.66], [-0.95, -0.6, 22.55], [-1.08, -1.2, 22.6], [-1.02, -2.35, 22.56]]; // [u, o, top] round the corner
  for (let i = 1; i < bend.length; i++) { const [a, b] = [bend[i], bend[i - 1]], [g, l] = from(at(a[0], a[1]), at(b[0], b[1])); wall(g, { u0: -0.02, u1: l + 0.02, o0: -0.9, foot: 18.2, back: FLOOR - 0.2, top: [[-0.02, a[2]], [l + 0.02, b[2]]], ends: [i === 4, false], worn: SMALL, seed: 11 + i }); }
  const [n, ln] = from(N, at(-1.02, -2.35)), [e, le] = from(E, N), [s, ls] = from(S, E);
  wall(n, { u0: 0, u1: ln, o0: -0.9, foot: 15.6, back: FLOOR - 0.2, top: [[0, 21.3], [2, 21.36], [4.4, 21.42], [6, 21.5], [ln, 21.62]], ends: [false, false], seed: 21 });
  wall(e, { u0: 0, u1: le, o0: -0.9, foot: 14.6, back: FLOOR - 0.2, top: [[0, 21.2], [1.5, 21.12], [3.2, 21.2], [5.5, 21.24], [le, 21.3]], ends: [false, false], seed: 31 });
  wall(s, { u0: 0, u1: ls, o0: -0.9, foot: 16.4, back: FLOOR - 0.2, top: [[0, 22.86], [1.5, 22.72], [2.1, 22.1], [2.8, 21.55], [4.2, 21.3], [ls, 21.2]], ends: [true, false], seed: 41 });
  const edge = [at(-0.15, -0.3), at(-0.95, -0.8), at(-0.6, -2.3), N, E, S, at(8.9, -0.3)], mid = [-266, -5466], map = new Frame(0, 0, 1, 0); edge.forEach((p, i) => m.flat(map, [mid, p, edge[(i + 1) % edge.length]].map(([x, z]) => [x, z, FLOOR]), [0, 0, 1], FAR));
  if (m.level > 2) bigFlags(m, f, 0.2, 7.6, -6.6, -0.95, FLOOR + 0.02, hexes([0x6f6a5e, 0x666156, 0x777266, 0x5f5b50]).map((color) => ({ layer: DRESSED.layer, color })), { size: 0.8, seed: 5 });
}

function room(m) {
  const f = where(), G = [4.45, 10.13], O = 3.07, wall = (g, w) => ruinWall(m, g, { worn: WORN, block: DRESSED, ...w });
  wall(f, { u0: G[0], u1: G[1], o0: O - 0.6, o1: O, foot: 18.2, back: EARTH - 0.2, top: [[G[0], 21.74], [5.2, 21.84], [6.6, 21.8], [8, 21.78], [9.2, 21.84], [G[1], 21.84]], holes: [SQUINT], blocks: [...jambStones([SQUINT], { long: [0.3, 0.2], high: 0.36, over: 0 }), [6.85, 7.85, 21.37, 21.6]], ends: [false, false], seed: 51 });
  const low = f.across(G[0], 0, -1), high = f.across(G[1], 0, 1); // its two gables, one slope each, up against the old wall
  wall(low, { u0: 0, u1: O, o0: -0.6, o1: 0, foot: 18.1, back: EARTH - 0.2, top: [[0, 23.4], [1, 22.9], [2, 22.36], [O, 21.74]], holes: [SIDE], blocks: [[0.45, 1.3, 21.03, 21.2]], ends: [false, false], seed: 61 });
  wall(high, { u0: -O, u1: 0, o0: -0.6, o1: 0, foot: 18.1, back: EARTH - 0.2, top: [[-O, 21.84], [-2, 21.95], [-1.2, 22.3], [0, 23.1]], ends: [false, false], seed: 71 });
  wall(f, { u0: 9.18, u1: G[1] + 0.01, o0: O - 0.89, o1: O + 0.01, foot: 21.7, top: [[9.18, 23.24], [G[1] + 0.01, 23.24]], worn: { ...WORN, long: [0.6, 1.2] }, loose: 0, seed: 81 });
  m.box(f, 9.14, 10.17, O - 0.93, O + 0.05, 23.24, 23.33, DRESSED, { under: true, back: true });
  m.flat(f, [[5, 0, EARTH], [9.6, 0, EARTH], [9.6, O - 0.5, EARTH], [5, O - 0.5, EARTH]], [0, 0, 1], of('render', 0x5a5a38));
  if (m.level < 2) return;
  for (const [a, b, p, q, out] of [[4.4, 5.3, 18.2, 18.72, 0.1], [7.1, 7.72, 18.3, 19.1, 0.34], [7.9, 9.3, 18.2, 18.84, 0.14], [9.5, 10.3, 18.2, 18.66, 0.16]]) greatStone(m, f, a, b, p, q, O + out, 0.6, a * 7, TONES, LICHEN); // the great stones along its foot
}

const STEPS = hexes([0x8b877d, 0x827e75, 0x96928a]), TREADS = [[0.97, 20.53], [1.27, 20.23], [1.61, 19.92], [1.86, 19.62], [2.17, 19.33], [2.45, 19.02], [2.76, 18.7]]; // how far out each step's edge is, and its top (P375)
function crag(m) {
  const f = where(), fine = m.level > 1;
  TREADS.forEach(([o, y], i) => {
    const back = i ? TREADS[i - 1][0] : 0; m.box(f, 1.27, 2.72, Math.min(back, o) - 0.3, o - 0.06, 18, y - 0.03, FAR);
    if (fine) { const k = 1.95 + 0.35 * (chance(i * 3.7) - 0.5), w = o - back + 0.24; for (const [a, b] of i % 3 === 1 ? [[1.22, 2.77]] : [[1.22, k], [k, 2.77]]) boulder(m, f, (a + b) / 2, o - w / 2, y - 0.16, [b - a + 0.01, w, 0.34], 0, i * 5 + a, { tones: STEPS, lichen: LICHEN, sides: [22, 12], square: 0.95, rough: 0.07 }); }
  });
  // what the wall stands on: the ledge, the two great boulders one on the other, those beyond the steps, and the rock along the north-west side
  const rock = (g, u, o, y, size, seed, more) => greatBoulder(m, g, u, o, y, size, { tones: ROCK, square: 0.55, seed, ...more });
  rock(f, -0.25, -0.75, 20.58, [2.5, 2.6, 0.6], 3, { square: 0.7, tilt: 0.05 }); rock(f, -0.02, -0.72, 19.84, [3.15, 3.4, 1.5], 7, { square: 0.75, tilt: 0.06, cut: 3 }); rock(f, 0.05, -0.65, 18.55, [3.2, 3.3, 1.3], 12, { square: 0.75, cut: 3 });
  rock(f, 3.75, -0.15, 19.25, [1.9, 1.15, 1.85], 17, { square: 0.7 }); rock(f, 3.85, -0.15, 20.46, [1.75, 1.0, 0.62], 21, { square: 0.5, tilt: 0.25 });
  const w = f.at(-1.02, -2.35, 0), [n, l] = from(N, [w[0], w[2]]); rock(n, l - 0.6, -0.35, 19.65, [4.4, 2.3, 1.8], 25, { square: 0.7, tilt: 0.1, cut: 3 }); rock(n, l - 2.0, -0.4, 18.1, [6.6, 2.4, 1.9], 29, { square: 0.7 }); rock(n, 2.6, -0.3, 16.9, [4.6, 2.0, 2.2], 33);
  const stone = (u, o, y, size, turn, seed, more) => rock(f, u, o, y, size, seed, { turn, ...more });
  stone(-4.3, 2.4, 17.95, [2.8, 1.9, 1.8], 0.55, 4, { cut: 7, tilt: -0.2, lichen: 0.45 }); stone(-3.45, -0.2, 18.3, [2.1, 1.8, 1.8], 0.3, 9, { cut: 7, lichen: 0.45 }); stone(2.75, 5.95, 18.24, [1.4, 1.05, 0.9], 0.3, 14, { square: 0.2, lichen: 0.5 }); stone(11.1, 1.9, 18.75, [2.7, 1.5, 1.3], 0.5, 19, { tilt: -0.5 }); stone(12.5, 0.6, 18.3, [1.6, 1.3, 1.2], 0.2, 23);
  stone(-5.75, -5.0, 18.1, [1.6, 1.1, 0.85], 0.6, 28);
  if (!fine) return;
  for (const [u, o, y, size, turn, seed] of [[0.6, 4.75, 18.17, [2.3, 1.15, 0.24], 0.6, 31], [-5.5, -2.4, 17.9, [1.5, 0.9, 0.26], 0.3, 35], [3.1, 9.95, 17.84, [2.5, 0.85, 0.42], 0.1, 38], [1.15, 11.1, 17.66, [0.5, 0.35, 0.3], 0.4, 41], [2.0, 8.4, 17.98, [1.15, 0.42, 0.16], 0.1, 44], [3.0, 3.35, 18.48, [0.5, 0.35, 0.26], 0.4, 47]]) stone(u, o, y, size, turn, seed, { square: 0.5 });
  // the plate that tells its story, on a stone plinth in the turf
  const PLATE = gloss(0x59636b, 'grey'), BRACKEN = { color: lin(0xa0602c), much: 0.2 }, HEWN = hexes([0x6e6558, 0x7b7063, 0x665d52]), fall = (o) => 17.94 - 0.33 * (o - 7.5), under = ([p, q, r]) => [p, q, r - Math.max(0, r) * q * 0.9];
  for (const [o, w, seed] of [[7.72, 0.46, 3], [8.17, 0.46, 5]]) { const y = fall(o) - 0.02; boulder(m, f, -4.42, o, y - 0.31, [0.42, w + 0.04, 0.62], 0, seed, { tones: HEWN, lichen: BRACKEN, sides: [26, 14], square: 0.94, rough: 0.09, way: under }); }
  const c = [[-4.64, 7.47], [-4.2, 7.47], [-4.2, 8.43], [-4.64, 8.43]]; m.flat(f, c.map(([u, o]) => [u, o, fall(o) + 0.05]), [0, 0.3, 1], PLATE); c.forEach(([u, o], i) => { const [a, b] = c[(i + 1) % 4]; m.flat(f, [[u, o, fall(o) + 0.02], [a, b, fall(b) + 0.02], [a, b, fall(b) + 0.05], [u, o, fall(o) + 0.05]], [b - o, a - u, 0].map((v, k) => (k === 0 ? -Math.sign(b - o) : k === 1 ? -Math.sign(u - a) * -1 : 0)), PLATE); });
}
export const oldBlockhouse = built(platform, room, crag);
// For the kit's sheet; landmarks.js draws it in the game.
export const OLD_BLOCKHOUSE = { 232670316: oldBlockhouse };
