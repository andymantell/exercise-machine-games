// The gun platform of Woolpack Battery on the Garrison, St Mary's (w991175048), cast in concrete for a six-inch gun about 1900 and turned to the yard behind it, where the shells came in.
// Read from P1687 (2013, through the gateway to the north), solved with the laser survey within a pixel. Heights are metres over mean sea level. u runs along the platform's edge from its east end, o out of it to the yard.
// Seen: the floor with its slope, notches and steps, the gun's own floor over open shell stores, the parapet round it, the two wings that hold earth back, the doorway in the west passage, the low box of walls on the crest, the gateway's two piers, the folding table.
// Judged: the far side of the parapet, the stores' depth, the box on the crest from every side but the north, the rail and wall at the pit west of it, of which the photograph has only the edge. The white plate on the west wing has words nobody can read there, and has none here.
import { Frame, lin } from '../parts.js';
import { block, boulder } from '../kit.js';
import { built, gloss, hexes, landTable, of } from '../kit/basics.js';
import { castCrack, castMass, castSlope, castSteps, softCorners, wallRing } from '../kit/concrete.js';
import { foldingTable } from '../kit/furniture.js';
import { tubeRail } from '../kit/metal.js';
import { granitePier } from '../kit/walls.js';
import { gravel } from '../kit/ground.js';
import { mat } from '../kit/planting.js';
import { plant } from '../garden.js';
import { sward } from '../thicket.js';
import OWN from './own.gen.js';

const G = new Frame(-179.31, -139.744, -0.96382, -0.26654), FLOOR = 40.67, GUN = 41.85, PAR = 42.45, YARD = 39.42, FOOT = 39.0;
const CAST = of('concrete', 0x827f76), FLOORS = of('concrete', 0x8b877d), SLOPE = of('concrete', 0x62605a), RISER = of('concrete', 0x55524b), INSIDE = of('concrete', 0x45423c), HOLE = of('concrete', 0x232220), EARTH = of('concrete', 0x5d5238);

const PASSAGE_W = [[9.15, -3.0], [9.2, -4.2], [9.2, -5.4], [8.95, -7.0], [7.3, -8.7]], ARC = [...PASSAGE_W, [5.7, -9.35], [3.4, -9.35], [1.6, -8.7], [0.6, -7.5], [1.05, -6.5]];
function floors(m) {
  const fine = m.level > 1;
  castSlope(m, G, { head: [[1.25, -1.6], [9.05, -1.6]], foot: [[0.75, 0.5], [9.6, 0.5]], y0: YARD - 0.03, y1: FLOOR, notches: [[2.94, 3.42], [4.71, 5.29], [6.67, 7.18]], look: SLOPE, stain: { much: 0.8, grown: 0x3d2319, low: 39.7, over: 0.5, seed: 4 } });
  castMass(m, G, { ring: [[-0.5, -1.6], [9.9, -1.6], [10.3, -9.4], [0, -9.4]], y0: FLOOR - 0.3, top: FLOOR, nose: 0, open: [0, 1, 2, 3], look: FLOORS, stain: { much: 0.5, seed: 2 } });
  castSteps(m, G, { left: [[9.05, -1.6], [9.6, 0.5]], right: [[9.95, -1.6], [10.6, 0.5]], y0: YARD - 0.05, y1: FLOOR, look: RISER, tread: FLOORS }); castSteps(m, G, { left: [[0.1, -1.6], [-0.35, 0.5]], right: [[1.25, -1.6], [0.75, 0.5]], y0: YARD - 0.05, y1: FLOOR, look: RISER, tread: FLOORS });
  // the gun's floor: a slab over two open stores, a pier between them, its east flank splayed
  const slab = [[2.5, -3.85], [3.75, -3.55], [6.45, -3.55], [8.66, -3.85], [8.66, -4.9], [7.5, -5.6], [7.4, -7.6], [7.5, -8.9], [5.7, -9.5], [3.4, -9.5], [1.5, -8.9], [1.05, -6.5]];
  castMass(m, G, { ring: slab, y0: GUN - 0.14, top: GUN, nose: 0.03, under: true, open: [7, 8, 9, 10], look: CAST, stain: { seed: 5 } }); castMass(m, G, { ring: [[2.45, -4.9], [8.64, -4.9], [7.45, -5.7], [7.35, -7.6], [7.45, -8.9], [1.6, -8.9], [1.1, -6.5]], y0: FLOOR - 0.05, top: GUN - 0.13, nose: 0, lid: false, open: [4, 5], look: INSIDE });
  castMass(m, G, { ring: [[2.52, -3.87], [2.62, -3.84], [2.62, -5], [1.08, -6.5]], y0: FLOOR - 0.05, top: GUN - 0.13, nose: 0, lid: false, look: CAST, stain: { seed: 6 } }); castMass(m, G, { ring: [[3.76, -3.57], [6.43, -3.57], [6.43, -5], [3.76, -5]], y0: FLOOR - 0.05, top: GUN - 0.13, nose: 0, lid: false, open: [2], boards: 0.38, look: CAST, stain: { seed: 7 } });
  castMass(m, G, { ring: [[7.4, -4.0], [7.95, -4.0], [7.95, -5], [7.4, -5]], y0: FLOOR - 0.05, top: GUN - 0.13, nose: 0, lid: false, open: [2], look: CAST, stain: { seed: 8 } }); castMass(m, G, { ring: [[4.62, -4.0], [5.84, -4.0], [5.84, -5.2], [4.62, -5.2]], y0: GUN - 0.01, top: GUN + 0.1, nose: 0.02, look: FLOORS });
  if (!fine) return; castCrack(m, G, [[5.72, GUN - 0.16], [6.05, 41.3], [6.42, 40.85]], { o: -3.57, w: 0.016, seed: 3 }); castCrack(m, G, [[4.6, 41.25], [5.5, 41.55], [6.42, 41.5]], { o: -3.57, seed: 5 }); castCrack(m, G, [[4.0, 41.5], [4.3, 41.38], [4.2, 41.0]], { o: -3.57, w: 0.008, seed: 8 });
  const flank = new Frame(G.at(1.05, -6.5, 0)[0], G.at(1.05, -6.5, 0)[2], G.at(2.5, -3.85, 0)[0] - G.at(1.05, -6.5, 0)[0], G.at(2.5, -3.85, 0)[2] - G.at(1.05, -6.5, 0)[2]); for (const y of [41.56, 41.06]) m.flat(flank, [[2.45, 0.004, y], [2.62, 0.004, y - 0.05], [2.62, 0.004, y + 0.09], [2.45, 0.004, y + 0.11]], [0, 1, 0], HOLE); // where brackets were
}

function parapet(m) {
  const stain = { much: 0.7, seed: 11 }, edge = wallRing(ARC, 0.62);
  castMass(m, G, { ring: edge, y0: FLOOR - 0.1, top: PAR, nose: 0.07, look: CAST, stain, open: [] });
  // the west passage is closed by a cross wall with a doorway
  castMass(m, G, { ring: [[7.95, -4.05], [9.3, -4.05], [9.3, -4.35], [7.95, -4.35]], y0: 41.9, top: 42.4, nose: 0.05, under: true, look: CAST, stain }); castMass(m, G, { ring: [[8.64, -4.05], [8.84, -4.05], [8.84, -5.2], [8.64, -5.2]], y0: FLOOR - 0.05, top: 41.9, nose: 0, lid: false, look: CAST, stain }); m.flat(G, [[8.84, -5.2, FLOOR], [9.2, -5.2, FLOOR], [9.2, -5.2, 41.9], [8.84, -5.2, 41.9]], [0, 1, 0], INSIDE); // the passage behind it turns, in deep shade
  // the east wing, splayed, and the low wall that runs on from it round the bank
  castMass(m, G, { ring: softCorners([[0.85, -2.0], [0.1, -2.0], [-1.0, -4.6], [-0.95, -5.7], [0.3, -6.9], [0.62, -7.4], [1.06, -6.5], [0.2, -5.5], [-0.3, -4.5], [0.85, -2.7]], m.level > 2 ? { 1: 0.1, 0: 0.1 } : {}), y0: FOOT, top: 42.27, nose: 0.07, look: CAST, stain: { much: 0.7, seed: 13 } });
  castMass(m, G, { ring: wallRing([[0.15, -2.05], [-5.55, -1.75], [-5.75, 5.2], [-5.9, 9.6], [-5.5, 11.1], [-4.3, 11.9]], -0.42), y0: FOOT, top: (u, o) => (o > 4 ? 41.58 - 0.045 * (o - 4) : 41.58), nose: 0.06, look: CAST, stain: { much: 0.7, seed: 17 } });
}

// The west wing: earth behind a low wall with a round corner, its two ends ramped up to the high walls; the thin high wall that keeps people from the pit beyond it.
function wing(m) {
  const stain = { much: 0.6, seed: 21 }, soft = m.level > 2 ? 7 : 3, ramp = (u, o) => (o > -1.25 ? 41.72 : o < -2.7 ? 42.42 : 41.72 + ((-1.25 - o) / 1.45) * 0.7);
  castMass(m, G, { ring: softCorners([[10.14, -0.85], [13.0, -0.85], [13.0, -1.27], [10.02, -1.27]], { 0: 0.36 }, soft), y0: FOOT, top: 41.72, nose: 0.06, look: CAST, stain, boards: 0.9 });
  castMass(m, G, { ring: [[9.15, -4.0], [9.15, -3.0], [9.35, -2.57], [9.95, -1.28], [10.5, -1.28], [9.85, -2.7], [9.75, -4.0]], y0: FOOT, top: ramp, nose: 0.06, look: CAST, stain }); // splayed, its coping climbing
  castMass(m, G, { ring: [[12.0, -2.15], [13.9, -2.35], [13.9, -3.6], [13.55, -3.6], [13.55, -2.68], [12.0, -2.5]], y0: 36.2, top: (u) => 42.78 + (u - 12) * 0.17, nose: 0.06, look: CAST, stain });
  if (m.level > 0.5) { const skin = { ...CAST, whole: true }; m.flat(G, [[12.55, -1.2, 41.72], [13.0, -1.2, 41.72], [12.52, -2.16, 42.86], [12.0, -2.16, 42.78]], [0, 1, 1], skin); m.flat(G, [[13.0, -1.2, 36.3], [13.0, -1.2, 41.72], [12.52, -2.16, 42.86], [13.0, -2.3, 42.9], [13.0, -2.3, 36.3]], [1, 0, 0], skin); m.flat(G, [[12.55, -1.2, 41.5], [12.55, -1.2, 41.72], [12.0, -2.16, 42.78], [12.0, -2.16, 41.5]], [-1, 0, 0], skin); m.flat(G, [[9.9, -1.2, 41.64], [13.0, -1.2, 41.64], [13.0, -4.2, 42.3], [9.6, -4.2, 42.2]], [0, 0.2, 1], { ...EARTH, whole: true }); m.box(G, 12.96, 13.3, -2.3, -0.85, 36.2, 41.7, CAST); }
  // the pit's south wall, a rail along it and one down its stair
  castMass(m, G, { ring: wallRing([[13.6, -3.45], [27.05, -3.3], [27.1, -1.5]], -0.4), y0: 36.1, top: 42.0, nose: 0.05, look: CAST, stain: { much: 0.8, seed: 25 }, boards: 0.9 });
  const ZINC = gloss(0x9aa1a5, 'grey'); if (m.level > 1) { tubeRail(m, G, [13.9, 15.8, 17.7, 19.6, 21.5, 23.4, 25.3, 26.9].map((u) => [u, -3.62, 42.0]), { high: 0.95, r: 0.022, look: ZINC }); m.mesh.bar(G.at(14.1, -3.2, 41.95), G.at(15.2, -2.2, 40.6), 0.026, gloss(0xd7dcde), 8); const [x, , z] = G.at(14.85, -4.1, 0); m.mesh.lathe({ x, z, rings: [[0.11, 41.9], [0.11, 42.45], [0.2, 42.5], [0.2, 42.56], [0.13, 42.62], [0.13, 42.78], [0.05, 42.86], [0, 42.87]], sides: m.level > 2 ? 16 : 8, ...gloss(0x3d4346, 'black') }); }
  if (m.level > 1) { const A = G.at(9.15, -3.0, 0), B = G.at(10.0, -1.18, 0), w = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), a = new Frame(B[0], B[2], A[0] - B[0], A[2] - B[2]); const L = Math.hypot(B[0] - A[0], B[2] - A[2]), s = a.at(0, 1, 0), g = (s[0] - B[0]) * G.t[0] + (s[2] - B[2]) * G.t[1] < 0 ? a : w, at = g === w ? 0.45 : L - 0.45; block(m, g, at - 0.1, at + 0.1, 0, 0.012, 41.28, 41.84, gloss(0xeef0ee)); }
}

// On the crest before the gun: a box of low walls, open to the sky, with two slits to the yard; beside it a low hump of old cement under turf.
function crest(m) {
  const stain = { much: 0.6, seed: 31 }, piece = (ring, more) => castMass(m, G, { ring, y0: 41.6, top: 42.86, nose: 0.03, look: CAST, stain, ...more });
  piece([[2.05, -11.9], [2.62, -10.3], [3.36, -10.3], [3.36, -10.6], [2.85, -10.6], [2.35, -11.9]]); piece([[3.68, -10.3], [4.1, -10.3], [4.1, -10.6], [3.68, -10.6]]); piece([[4.36, -10.3], [5.95, -10.3], [5.95, -12.0], [2.05, -12.0], [2.05, -11.7], [5.65, -11.7], [5.65, -10.6], [4.36, -10.6]]);
  castMass(m, G, { ring: [[2.3, -10.5], [5.8, -10.5], [5.8, -11.8], [2.3, -11.8]], y0: 41.6, top: 42.3, nose: 0, look: INSIDE }); castMass(m, G, { ring: [[6.4, -11.3], [9.0, -10.9], [9.3, -12.4], [6.5, -12.8]], y0: 41.6, top: 42.58, nose: 0.1, look: of('concrete', 0x6e6a60), stain });
}

// The two banks before the gateway, where the earth was heaped up: long grass over the survey's ground on the left, and on the right a metre of scrub and grass, whose top the laser met. Places are the map's own, [x, z].
const W = new Frame(0, 0, 1, 0), LEFT = landTable([-178.5, -177.5, -176.5, -175.5, -174.5, -173.5, -172.5, -171.5, -170.5, -169.5, -168.5], [-161.0, -160.0, -159.0, -158.0, -157.0, -156.0, -155.0, -154.0, -153.0, -152.0, -151.0, -150.0, -149.0, -148.0, -147.0], [[39.81, 39.79, 39.76, 39.77, 39.78, 39.79, 39.79, 39.8, 39.83, 39.84, 39.88], [39.81, 39.74, 39.71, 39.74, 39.79, 39.81, 39.79, 39.76, 39.75, 39.75, 39.79], [39.8, 39.71, 39.7, 39.8, 39.97, 40.11, 40.11, 40.03, 39.9, 39.77, 39.75], [39.74, 39.67, 39.72, 39.99, 40.29, 40.53, 40.56, 40.47, 40.19, 39.93, 39.78], [39.63, 39.63, 39.81, 40.26, 40.57, 40.77, 40.81, 40.77, 40.51, 40.19, 39.95], [39.56, 39.62, 40.01, 40.54, 40.81, 40.91, 40.93, 40.93, 40.82, 40.52, 40.24], [39.52, 39.68, 40.27, 40.78, 40.96, 40.96, 40.97, 41.01, 41.01, 40.9, 40.68], [39.49, 39.74, 40.44, 40.93, 41.04, 41.02, 41.0, 41.05, 41.11, 41.19, 41.09], [39.45, 39.72, 40.42, 40.97, 41.1, 41.09, 41.06, 41.1, 41.19, 41.33, 41.28], [39.43, 39.61, 40.08, 40.7, 40.99, 41.06, 41.04, 41.1, 41.23, 41.34, 41.31], [39.41, 39.48, 39.65, 40.06, 40.39, 40.59, 40.65, 40.83, 41.1, 41.25, 41.2], [39.39, 39.41, 39.46, 39.54, 39.67, 39.87, 40.03, 40.36, 40.76, 41.08, 41.08], [39.38, 39.38, 39.38, 39.39, 39.41, 39.48, 39.64, 39.95, 40.38, 40.8, 40.98], [39.38, 39.38, 39.38, 39.38, 39.38, 39.38, 39.49, 39.73, 40.17, 40.59, 40.89], [39.38, 39.38, 39.39, 39.4, 39.4, 39.4, 39.48, 39.75, 40.15, 40.52, 40.86]]), RIGHT = landTable([-190.0, -189.0, -188.0, -187.0, -186.0, -185.0, -184.0, -183.0, -182.0, -181.0, -180.0, -179.0, -178.0], [-163.0, -162.0, -161.0, -160.0, -159.0, -158.0, -157.0, -156.0, -155.0, -154.0, -153.0, -152.0], [[40.13, 40.01, 39.98, 39.97, 39.95, 39.95, 39.94, 39.91, 39.88, 39.89, 39.94, 40.04, 40.06], [40.53, 40.31, 40.25, 40.29, 40.26, 40.18, 40.06, 39.94, 39.88, 39.85, 39.85, 39.87, 39.89], [40.9, 40.74, 40.69, 40.75, 40.76, 40.66, 40.49, 40.28, 40.14, 40.02, 39.92, 39.88, 39.83], [41.12, 41.08, 41.04, 41.06, 41.06, 41.0, 40.88, 40.7, 40.51, 40.35, 40.2, 40.05, 39.87], [41.18, 41.17, 41.17, 41.19, 41.16, 41.09, 41.03, 40.91, 40.76, 40.65, 40.5, 40.21, 39.87], [41.24, 41.2, 41.19, 41.22, 41.17, 41.08, 41.02, 40.92, 40.82, 40.79, 40.61, 40.17, 39.79], [41.33, 41.29, 41.25, 41.25, 41.19, 41.1, 41.01, 40.9, 40.86, 40.8, 40.47, 39.97, 39.68], [41.05, 41.13, 41.21, 41.3, 41.31, 41.22, 41.1, 41.0, 40.93, 40.72, 40.22, 39.75, 39.62], [40.32, 40.52, 40.82, 41.1, 41.24, 41.25, 41.19, 41.1, 40.94, 40.53, 39.95, 39.6, 39.64], [39.82, 39.86, 40.11, 40.38, 40.58, 40.76, 40.89, 40.89, 40.71, 40.22, 39.7, 39.5, 39.67], [39.89, 39.6, 39.57, 39.65, 39.78, 39.97, 40.15, 40.24, 40.15, 39.82, 39.52, 39.46, 39.72], [39.98, 39.58, 39.42, 39.4, 39.43, 39.49, 39.56, 39.62, 39.62, 39.51, 39.43, 39.48, 39.78]]);
const WILD = [0x536d28, 0x617c2f, 0x465f23, 0x71883a, 0x4f672a, 0x837c3c].map((c) => of('render', c)), SCRUB = [0x4f6b2c, 0x5f7c34, 0x425c27, 0x6e8a3e, 0x59702f];
function banks(m) {
  if (m.level > 0.5) mat(m, W, [-189, -179.5], () => -161, (u) => (u < -186 ? -154.6 : -153.1), (u, o) => RIGHT(u, o) - 0.34, { rough: 0.45, thick: 60, leaf: 0.28, tall: 0.1, long: 0.2, leaves: SCRUB, under: [0x3f5322, 0x4a5f28, 0x36491e], blades: [0x7d9440, 0x6d8a36, 0x8f8850] });
  if (m.level < 3) return; const near = { fine: true, looks: WILD, wide: 0.006, thin: 0.12 };
  sward(m, W, { ring: [[-176.5, -150.2], [-176.5, -153.4], [-175.9, -157], [-174.7, -159.4], [-171, -159.7], [-169.2, -156], [-169.2, -150.6], [-173, -150.2]], floor: LEFT, many: 560, high: [0.07, 0.25], ...near, wide: 0.0055, seed: 3 });
  sward(m, W, { ring: [[-189, -163], [-179, -163], [-178.9, -157], [-179.3, -153.1], [-186, -153.1], [-189, -154.6]], floor: (u, o) => RIGHT(u, o) - 0.12, many: 360, high: [0.14, 0.38], ...near, wide: 0.009, seed: 5 });
}

const STONES = [0x8c8578, 0x7f796d, 0x999284].map(lin);
const PIER = { tones: hexes([0x98958b, 0x8a877d, 0xa5a297, 0x7d7a72]), mortar: of('concrete', 0x8d897e), look: of('coursed', 0x928e84), high: [0.32, 0.46], long: [0.4, 0.6], rag: 0.02, joint: 0.014, swell: 0.012, loose: false };
function gateway(m) {
  granitePier(m, G, 5.08, 5.54, 11.95, 12.45, YARD - 0.3, 40.58, 3, PIER); granitePier(m, G, 1.0, 1.4, 11.95, 12.45, YARD - 0.3, 40.54, 8, PIER);
  if (m.level > 1) for (const [a, b, y] of [[5.04, 5.58, 40.58], [0.96, 1.43, 40.54]]) block(m, G, a, b, 11.92, 12.48, y - 0.02, y + 0.06, of('concrete', 0xa3a096), { c: 0.02, back: true });
  if (m.level > 2) for (const [i, [u, o, a, b, t]] of [[2.41, 18.79, 0.34, 0.2, 0.3], [2.41, 19.3, 0.34, 0.2, 1], [1.61, 19.67, 0.36, 0.16, 0.2], [2.71, 17.02, 0.34, 0.2, 0.5], [1.62, 17.65, 0.22, 0.14, 1], [0.95, 20.26, 0.34, 0.24, 0.9], [2.54, 17.92, 0.26, 0.16, 0], [1.31, 20.55, 0.3, 0.2, 1.4], [3.42, 14.59, 0.3, 0.2, 0.3], [2.26, 17.44, 0.2, 0.14, 2], [2.2, 20.0, 0.3, 0.2, 0.7], [2.95, 15.9, 0.2, 0.13, 1.1]].entries()) { const [x, , z] = G.at(u, o, 0); boulder(m, W, x, z, LEFT(x, z) + 0.015, [a, b, 0.07], t, i + 3, { tones: STONES, square: 0.35, sides: [10, 6] }); }
  if (m.level > 2) gravel(m, G, [[0.3, 22.4], [1.1, 19.6], [1.9, 17.2], [2.6, 15]], [[2.4, 22.4], [2.9, 19.6], [3.2, 17.2], [3.3, 15]], (u, o) => { const [x, , z] = G.at(u, o, 0); return LEFT(x, z) + 0.1; }, { look: null, many: 170, big: 1.3, stones: [0x8f8a80, 0x6c665d, 0xa39c90, 0x7d766b, 0x5c564d], seed: 4 });
  if (m.level > 2) foldingTable(m, G, 3.52, -2.5, FLOOR, 0.5, 0x8a5b41);
}
// The earth behind the west wing is grown over with tall herbs in flower, the old cement at the slope's foot with moss.
const HERBS = [[10.35, -1.75, 0.8], [10.9, -1.6, 1.0], [11.5, -1.7, 1.05], [12.15, -1.6, 0.85], [10.5, -2.5, 1.0], [11.2, -2.5, 1.15], [11.8, -2.3, 1.1], [10.3, -3.3, 1.05], [11.0, -3.5, 1.1], [11.9, -3.3, 1.05], [12.7, -2.9, 0.9], [12.6, -3.8, 0.9]];
function garden(m) {
  if (m.level < 0.5) return;
  const row = (kind, u, o, y, size, turn) => { const [x, , z] = G.at(u, o, 0); return [kind, x, z, y, size, turn]; };
  plant(m.mesh, [...OWN.gardens.woolpackgun, ...HERBS.map(([u, o, s], i) => row(i % 3 ? 'hogweed' : 'bankalexanders', u, o, 41.6 - (o + 1.2) * 0.2, s, i * 1.7 + 1)), ...HERBS.slice(0, 7).map(([u, o], i) => row('longgrass', u + 0.25, o + 0.2, 41.64 - (o + 1.2) * 0.2, 0.42, i))], m.level);
}
export const woolpackGun = built(floors, parapet, wing, crest, banks, gateway, garden);
export const WOOLPACK_GUN = { 991175048: woolpackGun };
