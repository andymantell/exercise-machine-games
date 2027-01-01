// Woolpack Battery on the Garrison, St Mary's: the gateway with its low arch, the north wall it stands in, the two parapets with their openings for guns, four ship's guns on white iron carriages, and the barred door of the pillbox in the corner. The corner's outer faces and the pillbox itself are drawn with the lookout (woolpacklookout.js).
// Read from P689 (2007, through the gateway from the north-east) and P690 (2018, the south parapet and two guns from inside), solved together with P235 and the laser survey (1 and 2.5 pixels). Heights are metres over mean sea level.
// S: the south parapet's inner face, seen from inside, from its east end; V: the west parapet's, from the south; N: the gateway's outer face, seen from outside, from its east end; o out of each.
// Seen: every stone of the gateway's outer face, the sign, three openings of the south parapet and one of the west, three guns, the door. Judged: the other openings and the fourth gun, which are the survey's and the map's, made like their neighbours; the gateway's inner face; the north wall away from the gateway, whose line and height are the survey's.
import { ironGun } from '../cannon.js';
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { granite } from '../recipes.js';
import { sward } from '../thicket.js';
import { built, hexes, of, stretch } from '../kit/basics.js';
import { barredDoor, embrasuredWall, roughCourses, stoneGateway } from '../kit/forts.js';
import { wornPaving } from '../kit/ground.js';
import { enamelPlate } from '../kit/lettering.js';
import { leafMound } from '../kit/planting.js';

const S = new Frame(-197.107, 117.95, -0.8904, 0.4552), N = new Frame(-205.234, 99.318, -0.9715, -0.2372), IN = [-223.386, 125.98], V = new Frame(...IN, -0.2815, -0.9596);
const MORTAR = of('concrete', 0x51483c), TANS = { tones: hexes([0xa18a74, 0x917c68, 0xad9780, 0x85725f, 0x9b8672, 0x8b7b6b, 0xa48b73]), look: of('squared', 0x978371), mortar: MORTAR, high: [0.17, 0.3], long: [0.3, 0.85], rag: 0.012, joint: 0.005, vary: 0.24, swell: 0.01, split: 0.18, rough: 0.005 };
const GREYS = { ...TANS, tones: hexes([0x938b7b, 0x867e6f, 0x9d9482, 0x7d766a, 0x8f8672, 0x999180]), look: of('squared', 0x8e8675) }, ROUGH = { ...TANS, tones: hexes([0x7b7367, 0x70685c, 0x867d6e, 0x686155, 0x786e5f, 0x807969]), look: of('coursed', 0x776e61), high: [0.2, 0.36], long: [0.35, 1.0], rag: 0.025, joint: 0.007, split: 0.3, swell: 0.02, rough: 0.012 };
const SOUTH = [1.3, 7.2, 13.04, 18.585, 24.32], WEST = [0.3, 6.0, 11.28, 16.5, 21.8];

function parapets(m) {
  embrasuredWall(m, S, { u0: -3, u1: 27, foot: 11, top: 13.35, low: 13.05, sill: [12.29, 12.03], thick: 1.45, cuts: SOUTH.map((u) => ({ u, half: 0.29, out: u > 24 ? 1.26 : 1.1 })), outer: { u1: 19.63, foot: 9.3, lean: 0.75 }, stone: TANS, outside: GREYS, seed: 3 });
  { const [f, long] = stretch(S, [25.0, 0.01], [26.5, 1.06]); granite(m, f, { u0: 0, u1: long, y0: 11, top: [[0, 13.35], [long, 13.38]] }, 'squared', { ...TANS, seed: 8 }); m.flat(S, [[25.0, 0.01, 13.34], [26.5, 1.06, 13.37], [27.4, -0.6, 13.34]], [0, 0, 1], { ...of('coursed', 0x8d8472), whole: true }); } // where it bends in to the pillbox
  embrasuredWall(m, V, { u0: -3.2, u1: 26, foot: 11, top: 13.35, low: 13.05, sill: [12.26, 12.03], thick: 1.8, cuts: WEST.map((u) => ({ u, half: 0.37, out: 1.35 })), outer: { u0: 2.6, foot: 9.3, lean: 0.75 }, stone: GREYS, seed: 19 });
}

// The stones of the gateway's face as the photograph has them, each pier from the top down; the last number is its colour.
const s = (u0, u1, y0, y1, tone = 0, over = false) => ({ u0, u1, y0, y1, tone, over });
const STONES = [
  s(-0.02, 0.61, 14.99, 15.34, 1, true), s(0.62, 1.06, 14.95, 15.34, 3, true), { line: [[-0.01, 14.69], [0.75, 14.69], [0.49, 14.97], [-0.01, 14.98]], tone: 2 }, s(-0.02, 0.17, 14.3, 14.68, 0), s(0.18, 0.53, 14.3, 14.68, 3), s(0.55, 0.77, 14.3, 14.68, 1), s(-0.03, 0.78, 13.95, 14.29, 2), s(-0.02, 0.35, 13.6, 13.94, 4), s(0.36, 0.49, 13.6, 13.94, 1), s(0.5, 0.77, 13.6, 13.94, 0), s(-0.02, 0.44, 13.13, 13.58, 3), s(0.45, 0.77, 13.13, 13.58, 2), s(-0.02, 0.4, 12.85, 13.12, 0), s(0.41, 0.57, 12.85, 13.12, 2), s(0.58, 0.77, 12.85, 13.12, 1), s(-0.02, 0.14, 12.3, 12.84, 3), s(0.15, 0.77, 12.3, 12.84, 1),
  s(2.83, 3.43, 14.95, 15.34, 1, true), s(3.44, 4.17, 15.0, 15.33, 2), { line: [[3.27, 14.69], [4.14, 14.68], [4.15, 14.99], [3.43, 14.99]], tone: 3 }, s(3.25, 3.45, 14.28, 14.67, 0), s(3.46, 3.89, 14.28, 14.67, 2), s(3.9, 4.17, 14.28, 14.67, 4), s(3.25, 4.16, 13.97, 14.27, 1), s(3.25, 3.63, 13.55, 13.96, 3), s(3.64, 3.95, 13.81, 13.96, 2), s(3.64, 3.9, 13.55, 13.8, 0), s(3.92, 4.18, 13.55, 13.8, 2), s(3.25, 4.17, 13.08, 13.53, 4), s(3.25, 3.52, 12.79, 13.07, 2), s(3.54, 4.17, 12.77, 13.07, 0), s(3.25, 3.5, 12.3, 12.77, 3), s(3.52, 4.17, 12.3, 12.76, 1)];
const SIDES = [[12.3, 12.77, 5, 0.55], [12.79, 13.1, 5, 0.3], [13.11, 13.56, 6, 0], [13.58, 13.96, 2, 0.35], [13.97, 14.27, 5, 0], [14.28, 14.67, 6, 0.3]], ENDS = [[14.25, 14.67, 5, 0.45], [14.68, 14.98, 6, 0.5], [14.99, 15.33, 5, 0]];

function gateway(m) {
  stoneGateway(m, N, { open: [0.77, 3.25], piers: [-0.03, 4.17], foot: 12.1, spring: 14.68, top: 15.34, rise: 0.29, ring: 0.34, thick: 0.6, crown: 0.09, stones: STONES, jambs: SIDES, ends: ENDS, tones: [0x7f7566, 0x8a7f6c, 0x766c5e, 0x948871, 0x82786a, 0xa0957f, 0xa99c82], seed: 4 });
  enamelPlate(m, N, { u0: 3.42, u1: 3.92, y0: 14.02, y1: 14.13, o: 0.075, rim: 0.006, face: of('render', 0x2a7a60), edge: of('render', 0x2c8a66), words: [['woolpack battery', null, 14.052, 0.038, 0.43]] });
  if (m.level > 2) for (const [u, y] of [[0.65, 13.985], [3.46, 13.85]]) m.flat(N, Array.from({ length: 10 }, (_, i) => [u + 0.03 * Math.cos(i * 0.628), 0.052, y + 0.03 * Math.sin(i * 0.628)]), [0, 1, 0], of('concrete', 0x1f1b17)); // holes where a gate's irons were
}

// The north wall, [u, o of its outer face, its top]: from the gateway east, and west to the parapet.
const WALLS = [[[-16.3, -2.1, 13.9], [-12, -1.3, 13.6], [-8, -1.05, 13.65], [-4, -0.6, 14.0], [-0.03, 0.0, 14.27]], [[4.17, 0, 14.2], [8, 0.42, 14.15], [13, 0.5, 14.0], [18, 0.72, 14.05], [22, 1.25, 14.2], [25.2, 1.95, 14.2]]], THICK = 0.9;
function northWall(m) {
  WALLS.forEach((line, k) => { for (let i = 1; i < line.length; i++) {
    const [a, p, h] = line[i - 1], [b, q, j] = line[i], [f, long] = stretch(N, [a, p], [b, q]), g = f.back(0, -THICK), n = m.level > 2 ? Math.round(long / 0.7) : 1, e = 0.04;
    { const w = { u0: -e, u1: long + e, y0: 11.9, top: [[-e, h], [long + e, j]] }, by = k ? i === 1 : i === line.length - 1; if (by) roughCourses(m, f, w, { tones: [0x7f7566, 0x8a7f6c, 0x766c5e, 0x948871, 0x82786a], far: ROUGH, seed: 5 + k }); else granite(m, f, w, 'coursed', { ...ROUGH, seed: k * 20 + i }); } granite(m, g, { u0: -long - 0.12, u1: 0.12, y0: 11.7, top: [[-long - 0.12, j], [0.12, h]] }, 'coursed', { ...ROUGH, seed: k * 20 + i + 9 });
    for (let t = 0; t < n; t++) { const P = (v, o) => [v * long, o, h + (j - h) * v + 0.008]; m.flat(f, [P(t / n, 0.01), P((t + 1) / n, 0.01), P((t + 1) / n, -THICK - 0.01), P(t / n, -THICK - 0.01)], [0, 0, 1], { ...of('coursed', [0x8f8674, 0x857b69, 0x978d79][(t + i) % 3]), whole: true }); }
  } const end = k ? line.at(-1) : line[0], g = N.across(end[0], end[1], k ? 1 : -1), x = k ? 1 : -1; m.wall(g, { u0: Math.min(0, x * THICK), u1: Math.max(0, x * THICK), y0: 11.8, top: [[Math.min(0, x * THICK), end[2]], [Math.max(0, x * THICK), end[2]]], look: ROUGH.look }); });
  for (const [u, way, h] of [[-0.02, 1, 14.27], [4.16, -1, 14.2]]) { const a = Math.min(-way * -0.58, -way * -1.02), b = Math.max(-way * -0.58, -way * -1.02); m.wall(N.across(u, 0, way), { u0: a, u1: b, y0: 11.7, top: [[a, h], [b, h]], look: ROUGH.look }); } // the wall is thicker than the gateway: its ends beside it
}

// The guns: [x, z] of the front axle, the way the muzzle points, the ground, how high the barrel lies. The last is on the map and in no photograph.
const GUNS = [[-209.85, 121.613, 0.497, 0.868, 11.63, 1.08], [-214.634, 123.214, 0.4448, 0.8956, 11.68, 1.08], [-224.7, 114.38, -0.9565, 0.2916, 11.58, 0.985], [-223.5, 119.7, -0.9565, 0.2916, 11.6, 0.985]];
function guns(m) {
  for (const [x, z, a, b, y, high] of GUNS) ironGun(m, new Frame(x, z, a, b), 0, 0, y, { up: 0.16, high: high - 0.05, quoin: of('boards', 0xa8743f), pads: false, arms: false });
  const tan = { tones: hexes([0xc4a27c, 0xb8966f, 0xcdad88, 0xbf9b74]), bed: of('concrete', 0x8a7652), heave: 0.004, rough: 0.7, pale: 0.04, moss: 0.02, stones: { high: [0.28, 0.4], long: [0.9, 2.1], widest: 1.4, joint: 0.014, slips: 0 } };
  wornPaving(m, S, [[11.4, 2.0], [14.5, 2.0], [14.6, 5.7], [11.2, 5.7]], 11.61, { ...tan, seed: 2 }); wornPaving(m, S, [[16.4, 2.0], [19.5, 2.0], [19.7, 5.6], [16.6, 5.6]], 11.66, { ...tan, seed: 5 });
  for (const [i, y] of [[2, 11.56], [3, 11.58]]) { const [x, z, a, b] = GUNS[i]; wornPaving(m, new Frame(x, z, a, b), [[0.7, -1.2], [0.7, 1.2], [-1.9, 1.5], [-1.9, -1.5]], y, { ...tan, seed: 7 + i }); }
}

// The pillbox's door to the battery, in a wall of brown concrete.
function door(m) {
  const D = new Frame(-221.044, 129.076, -1, 0.02), W = of('concrete', 0x8a7560); m.box(D, 0, 1.9, -0.3, 0.03, 11, 13.38, W, { under: true }); m.box(D, 0, 1.9, -0.3, 0.02, 13.38, 14.2, of('concrete', 0x85705c), { under: true });
  barredDoor(m, D, { u0: 0.37, u1: 1.28, y0: 12.07, y1: 13.38, o: 0.035, across: 4, up: 6, notice: [0.55, 0.9, 13.2, 13.37] });
}

const GREEN = [0x64803a, 0x748c3e, 0x52702e, 0x8a9a55].map((c) => of('render', c)), DRY = [0xa59a62, 0xb8ab74, 0x8d8a50].map((c) => of('render', c));
function grown(m) {
  if (m.level > 0.5) for (const [u, o, r, h] of [[14.7, -3.1, 0.8, 3.05], [15.7, -3.5, 0.8, 2.6], [13.8, -3.6, 0.8, 2.3]]) { const [x, , z] = S.at(u, o, 0); leafMound(m, [x, z, 9.6], r, h, { looks: GREEN, many: 500, size: 0.08, loose: 1.6, afar: [of('render', 0x5f7a38)], seed: Math.round(u * 3) }); } // the bushes outside, seen through the third opening
  if (m.level < 2) return;
  sward(m, N, { ring: [[2.5, -0.1], [3.4, -0.1], [3.4, -0.5], [2.5, -0.5]], floor: (u) => (u < 2.83 ? 15.17 : 15.33), many: 300, high: [0.06, 0.2], wide: 0.005, fine: true, looks: [...DRY, ...GREEN], seed: 3 });
  sward(m, N, { ring: [[2.6, -0.1], [3.1, 0.9], [4.6, 1.1], [7, 0.9], [7, 0.45], [4.2, 0.06], [3.2, 0.06], [2.9, -0.3]], floor: () => 12.72, many: 520, high: [0.1, 0.34], wide: 0.008, fine: true, looks: GREEN, seed: 6 });
  sward(m, N, { ring: [[-3, 0.1], [0.5, 0.12], [1.0, 0.4], [0.3, 0.7], [-3, 0.5]], floor: () => 12.72, many: 420, high: [0.06, 0.2], wide: 0.007, fine: true, looks: GREEN, seed: 7 });
  sward(m, S, { ring: [[21.1, -0.2], [22.3, -0.2], [22.3, -0.9], [21.1, -0.9]], floor: () => 13.3, many: 260, high: [0.04, 0.14], wide: 0.006, fine: true, looks: [...GREEN, ...DRY], seed: 9 });
  plant(m.mesh, [[3.5, 0.75], [3.9, 0.6], [4.5, 0.8], [5.2, 0.7], [5.9, 0.75]].map(([u, o], i) => { const [x, , z] = N.at(u, o, 0); return ['thrift', x, z, 12.74, 0.4, i * 1.7]; }), m.level);
}

export const woolpackBattery = built(parapets, gateway, northWall, guns, door, grown);
