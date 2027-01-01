// The garden round Tresco Abbey, from P93 (from the air), P1104, P381 and P222 (the rockery below the tower): the terrace before the house on its rubble wall, the great clipped hedges either side, the swimming pool with its house, palms and solar panels, and the rocks and plants on the slopes.
// Places were read off the photographs on the survey's ground; the small plants between those one can tell apart stand by eye. Rows of plants are in tools/scenery/own/trescoabbey.json.
import own from './own.gen.js';
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import { boulder } from '../kit.js';
import { gloss, hexes, landTable, of } from '../kit/basics.js';
import { flowerpot, lounger, picnicTable, seat, slatArmchair, teakSet } from '../kit/furniture.js';
import { poolSlide, swimmingPool } from '../kit/ground.js';
import { stoneSteps } from '../kit/metal.js';
import { agave, clippedMass, grow, hedgeAlong, leafMound, palmMops } from '../kit/planting.js';
import { hippedTiles, solarPanels } from '../kit/roofs.js';
import { laidWall } from '../kit/walls.js';
import { beddedWall, heapedWall } from '../kit/yardwalls.js';
import { POINTING } from '../recipes.js';

const O = new Frame(0, 0, 1, 0), H = new Frame(-457.2, -4250.3, 0.731, 0.682), S = new Frame(-462.2, -4234.6, 0.989, -0.15);
// The ground there, every four metres.
const LAND = landTable([-516, -512, -508, -504, -500, -496, -492, -488, -484, -480, -476, -472, -468, -464, -460, -456, -452, -448, -444, -440, -436, -432, -428, -424, -420], [-4294, -4290, -4286, -4282, -4278, -4274, -4270, -4266, -4262, -4258, -4254, -4250, -4246, -4242, -4238, -4234, -4230], [
  [21.2, 20.2, 17.3, 16.6, 15.2, 13.5, 12.8, 12.8, 12.6, 12.5, 12.4, 12.6, 11.6, 8.9, 7.6, 6.4, 5.6, 5, 4.5, 4.1, 3.8, 3.5, 3.4, 3.2, 3.1],
  [21, 20.6, 18.6, 17.7, 16, 14.3, 12.8, 12.8, 12.7, 12.6, 12.6, 12.6, 11.9, 10, 8.5, 7.1, 6.1, 5.5, 4.9, 4.4, 4, 3.7, 3.5, 3.3, 3.1],
  [20.2, 20.2, 19.1, 17.1, 15.7, 14.2, 12.9, 12.7, 12.8, 12.7, 12.7, 12.7, 12.5, 11.1, 9.5, 8.1, 7, 5.9, 5.2, 4.8, 4.3, 3.8, 3.4, 3.2, 3],
  [19.1, 19.2, 18.3, 16.2, 14.9, 13.5, 12.6, 12.7, 12.7, 12.8, 12.7, 12.7, 12.5, 11.4, 10.2, 9.3, 8.2, 6.5, 5.6, 5.1, 4.6, 4, 3.4, 3.2, 2.9],
  [16.1, 17.5, 17.8, 15.4, 14.2, 12.7, 12.5, 12.7, 12.7, 12.7, 12.7, 12.7, 12.7, 12.2, 11.4, 10.2, 8.9, 6.9, 5.8, 5.1, 4.6, 4, 3.3, 3.1, 2.8],
  [16, 15.6, 14.4, 12.7, 12.3, 12.3, 12.4, 12.6, 12.7, 12.6, 12.5, 12.5, 12.7, 12.6, 12.3, 10.5, 8.9, 7.3, 5.8, 5.3, 4.7, 4.1, 3.1, 2.9, 2.7],
  [13.5, 13.2, 11.7, 11.7, 12.1, 12.5, 12.4, 12.4, 12.5, 12.5, 12.4, 12.3, 12.6, 12.4, 11.4, 10.1, 8.8, 7.5, 6.3, 5.2, 4.6, 3.4, 2.6, 2.5, 2.6],
  [10.8, 11.1, 11.3, 11.7, 12.3, 12.7, 12.5, 12.4, 12.4, 12.4, 12, 11.9, 11.6, 10.5, 9.5, 9.1, 8, 6.4, 5.6, 4.7, 3.9, 2.6, 2.4, 2.4, 2.5],
  [10.2, 10.9, 11.5, 11.5, 11.5, 12.3, 12.4, 12.3, 12.1, 10.8, 10, 10, 9.8, 9.2, 8.4, 8.3, 7.2, 5.8, 5.1, 4.3, 3.5, 3, 2.7, 2.5, 2.4],
  [8.3, 9, 9.3, 8.7, 8.4, 10.9, 11.1, 10.7, 9.7, 9.4, 9.4, 8.9, 8.5, 8.2, 8.2, 7.9, 6.7, 5.2, 4.6, 4.1, 3.6, 3.1, 2.8, 2.6, 2.5],
  [6.5, 6.2, 6.3, 6.4, 6.6, 7.5, 8.1, 8, 8.4, 8.6, 8.6, 7.8, 7.5, 7.1, 6.5, 6.5, 5.9, 5.1, 4.3, 3.9, 3.7, 3.2, 2.9, 2.6, 2.4],
  [7, 6.4, 6.1, 6.1, 5.9, 6.7, 7.2, 7.1, 7.6, 7.3, 7, 6.6, 6.3, 6.3, 6, 5.9, 5.5, 4.9, 4.1, 3.7, 3.5, 3.3, 3, 2.6, 2.5],
  [7.2, 6.6, 6.3, 6.1, 6.2, 7.2, 7.6, 6.8, 6.4, 6.3, 6.3, 6.3, 6.3, 6.3, 6.2, 5.9, 5.7, 5.4, 4.8, 4.1, 4, 3.5, 3.4, 2.7, 2.5],
  [6.7, 6.3, 6.1, 6, 6.3, 7.3, 7, 6.4, 6.4, 6.3, 6.3, 6.3, 6.3, 6.3, 6.3, 5.8, 5.8, 5.3, 4.5, 4.1, 4, 3.7, 3.1, 2.5, 2.4],
  [6, 5.9, 5.9, 5.7, 6.2, 6.6, 6.6, 6.3, 6.3, 6.3, 6.5, 6.2, 6.1, 5.9, 5.8, 5.7, 5.4, 5, 4.1, 3.9, 3.8, 3.4, 2.8, 2.5, 2.4],
  [5.9, 5.7, 5.4, 5.3, 5.7, 6.1, 6.2, 6.2, 6.3, 6.1, 6.1, 6, 5.8, 5.5, 5.2, 4.9, 4.6, 4.2, 3.9, 3.8, 3.7, 3.2, 2.8, 2.6, 2.5],
  [5.2, 5.2, 5, 4.9, 5.2, 5.5, 5.8, 5.8, 5.9, 5.6, 5.4, 5.2, 4.9, 4.8, 4.6, 4.4, 4.2, 4, 3.7, 3.7, 3.6, 3.2, 2.8, 2.6, 2.6],
]);

const ROCK = hexes([0x8d8576, 0x7b7568, 0x9b9282, 0x6e695e, 0x877c6b, 0xa39a88]), LICHENED = hexes([0x7d7a6d, 0x706d63, 0x8a8574, 0x66645c]), RUBBLE = { tones: hexes([0x9b8a70, 0xa8967a, 0x8b7b64, 0xb19e80, 0x94805f, 0x7f735f]), look: of('coursed', 0x9a8a70), mortar: POINTING.tan, high: [0.12, 0.24], long: [0.16, 0.42], split: 0.45, rag: 0.05, joint: 0.01, swell: 0, rough: 0.012, vary: 0.3 };
const stone = (m, [x, z, l, w, h, turn = 0, up = 0], seed, tones = ROCK) => boulder(m, O, x, z, LAND(x, z) + up, [l, w, h], turn, seed, { tones, sides: m.level > 2 ? [14, 8] : [8, 5], square: 0.55, rough: 0.09, cut: 6 });
const greens = (list) => list.map((h) => of('render', h)), DARK = greens([0x35452a, 0x2c3a22, 0x40502f, 0x4b5a33]), OLIVE = greens([0x5a6436, 0x4c562e, 0x687040, 0x737a48]), GREY = greens([0x6c7560, 0x7b8470, 0x5d6652, 0x858d79]), FRESH = greens([0x4f6b30, 0x5f7d3a, 0x43592a, 0x6d8a45]);

// The terrace: its wall with a ragged top of boulders, the pier at its east end, the pale curb at its west, and what stands on it.
function terrace(m) {
  const line = [[-483.4, -4261.3, 12.45], [-481.2, -4262.8, 12.55], [-478.6, -4264.6, 12.75], [-476.2, -4265.5, 12.8], [-473, -4265.9, 12.8], [-469, -4265.7, 12.85], [-466.2, -4266.7, 12.85], [-464.9, -4267.6, 12.9]];
  beddedWall(m, O, line, { foot: 9.3, wide: 0.55, face: { stone: RUBBLE }, caps: [0x9a8c74, 0x877a66, 0xa89a80, 0x776c5c], seed: 211 });
  if (m.level < 1) return; for (const [i, b] of [[-464.9, -4267.5, 1.1, 1.0, 1.5, 0.3, 2.2], [-464.7, -4267.3, 0.8, 0.7, 1.3, 0.8, 3.1], [-465.6, -4267.0, 0.8, 0.6, 0.7, 0.2, 2.2], [-463.9, -4266.3, 0.9, 0.9, 1.2, 1.1], [-462.0, -4265.1, 0.8, 0.9, 1.7, 0.5], [-464.3, -4268.6, 1.2, 0.9, 0.9, 0.9]].entries()) if (m.level > 1 || i < 2) stone(m, b, 220 + i);
  for (let k = 0; k < 2; k++) { const r = 1.5 + k * 0.22; for (let i = 0; i < 7; i++) { const a = 0.5 + i * 0.3, b = a + 0.31, p = (t, q, y) => [-483.9 + Math.cos(t) * q, -4262.9 + Math.sin(t) * q * 0.8, y]; if (k) continue; m.flat(O, [p(a, r, 12.75), p(b, r, 12.75), p(b, r + 0.22, 12.75), p(a, r + 0.22, 12.75)], [0, 0, 1], of('concrete', 0xcfc4ae)); for (const [q, s] of [[r, -1], [r + 0.22, 1]]) m.flat(O, [p(a, q, 12), p(b, q, 12), p(b, q, 12.75), p(a, q, 12.75)], [Math.cos(a) * s, Math.sin(a) * s, 0], of('concrete', 0xbdb19b)); } } // the pale curb where the path comes onto it
  stoneSteps(m, new Frame(-463.3, -4266.2, 0.9, 0.42), -0.7, 0.7, 0, 9.3, 11.6, 8, of('concrete', 0x8f8674));
  if (m.level < 2) return; const g = (x, z) => LAND(x, z) + 0.04;
  seat(m, O, -479.4, -4265.7, 12.38, { turn: -0.62, wide: 1.5 }); slatArmchair(m, O, -477.3, -4268, 12.45, 0.9, [0x8f8470, 0x9b907b, 0x827762]); stone(m, [-476.1, -4268, 1.1, 0.7, 0.12, 0.1, 0.66], 231); for (const s of [-0.35, 0.35]) stone(m, [-476.1 + s, -4268, 0.24, 0.5, 0.7, 0, 0.3], 232 + s); teakSet(m, O, -471.2, -468.2, -4269.0, -4268.0, 12.34, { side: 4, ends: true, hex: 0x8f8470 });
  for (const [x, z, r, h, looks] of [[-488.3, -4263.3, 0.95, 1.5, FRESH], [-486.4, -4264.4, 0.5, 0.6, FRESH], [-492.6, -4260.6, 0.45, 0.6, OLIVE], [-466.9, -4269.2, 0.7, 0.9, GREY], [-465.9, -4268.6, 0.5, 0.7, FRESH]]) leafMound(m, [x, z, g(x, z) - 0.1], r, h, { looks, many: 900, size: 0.07, seed: Math.round(-x) });
}

// The great clipped hedges: one runs out from the terrace's west end, the other in a curve down the east side of the pool garden. The brown winter one south of the pool has an arch of green in it.
const LOW = { high: 0.85, wide: 0.9, tint: [0x4c5a30, 0x3f4c28, 0x5a683a, 0x36431f] };
function hedges(m) {
  const how = { seed: 31 }; clippedMass(m, [[-493.4, -4256.6, 13], [-484, -4257.6, 13.1], [-485.2, -4252, 13.1], [-488, -4248.4, 12.95], [-493.3, -4249.6, 12.9]], LAND, { ...how, open: [3] }); clippedMass(m, [[-493.3, -4250.6, 12.85], [-488, -4249.2, 12.9], [-490.2, -4245.3, 12.8], [-491.6, -4239.4, 12.8], [-495.6, -4239.4, 12.85], [-495.2, -4245, 12.85]], LAND, { ...how, seed: 32, open: [0] });
  for (const [i, r] of [[[-456.6, -4266.9, 13.7], [-452.6, -4267.3, 13.5], [-452.8, -4263.6, 11.4], [-456.6, -4264.4, 12.9]], [[-456.7, -4264, 12], [-452.8, -4264, 11.3], [-451.5, -4260.2, 10.8], [-455.8, -4259.4, 11.3]], [[-458.6, -4257.4, 12.7], [-455.6, -4258.2, 12.5], [-451.6, -4253, 12.3], [-454.5, -4252, 12.3]], [[-455, -4252.9, 12.3], [-452.2, -4254.2, 12.2], [-447.1, -4249.8, 12], [-449.1, -4247.6, 12.05]], [[-449.5, -4248.6, 12.05], [-447.6, -4250.5, 12], [-443, -4247.2, 11.8], [-443.2, -4244, 11.8], [-445.6, -4243.9, 11.7]]].entries()) clippedMass(m, r, LAND, { seed: 41 + i, open: i > 2 ? [0] : [] });
  if (m.level < 1) return; hedgeAlong(m, O, [[-477, -4261.4], [-472, -4261.3], [-466.8, -4261.4]], LAND(-472, -4261), LOW); hedgeAlong(m, O, [[-463.4, -4262.6], [-460.6, -4262.3]], LAND(-462, -4262), LOW);
  const brown = { high: 2, wide: 0.9, tint: [0x7d6550, 0x6e5843, 0x8c745c, 0x5f4b39], under: 0x5a4737 }; hedgeAlong(m, O, [[-474.6, -4238.6], [-473.6, -4237.5], [-468.5, -4236]], 6.2, brown); hedgeAlong(m, O, [[-466.2, -4236.2], [-463.5, -4238.3], [-456, -4241]], 6.05, brown); hedgeAlong(m, O, [[-456, -4241], [-449.1, -4243.6]], 5.6, { ...brown, high: 2.2 });
  for (const s of [-468.4, -466.3]) leafMound(m, [s, -4236.1, 6], 0.4, 2.1, { looks: FRESH, many: 700, size: 0.08, seed: 5 }); for (let i = 0; i < 4; i++) stone(m, [-467.6 + i * 0.2, -4234.9 + i * 0.62, 1.2, 0.42, 0.14, 0.33, 0], 205 + i); // the steps through it
}

// The pool: turquoise water, its blue cover drawn over the corner by the slide, a floor of grey concrete round it, loungers, pots, and the house with its old red roof.
const POOL = [[-477.3, -4242], [-475.1, -4244.5], [-472.3, -4245.2], [-471.7, -4248.6], [-469.4, -4249.7], [-467, -4246.5], [-462, -4246], [-461.8, -4244.2], [-465.1, -4242.4], [-470.5, -4240.9], [-474.4, -4240.3]], FLOOR = of('concrete', 0x77736c), top = 6.55;
function pool(m) {
  const C = [POOL[2], POOL[3], POOL[4], POOL[5]], deck = [[-479.9, -4245.9], [-476, -4248.9], [-474.3, -4249.5], [-469.9, -4251.5], [-461.8, -4252.5], [-458, -4249], [-457.6, -4246.5], [-453.4, -4243.9], [-457.5, -4241.9], [-462.8, -4239.6], [-469, -4238.6], [-477.6, -4239.6]];
  swimmingPool(m, O, POOL, top, { down: 0.11, wide: 0.3, water: gloss(0x125f5b, 'blue', 25), rim: of('render', 0xd9dcd8), tile: of('render', 0x8fc4bf), pieces: [[POOL[0], POOL[1], POOL[2], POOL[9], POOL[10]], [POOL[2], POOL[5], POOL[8], POOL[9]], [POOL[5], POOL[6], POOL[7], POOL[8]], C] });
  m.flat(O, C.map(([x, z]) => [x, z, top - 0.04]), [0, 0, 1], { ...of('render', 0x1c5fb4), whole: true });
  // the floor, in pieces from its edge in to the pool's
  const near = (p) => POOL.reduce((a, q) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(a[0] - p[0], a[1] - p[1]) ? q : a)), flag = (a, i) => m.flat(O, a.map(([x, z]) => [x, z, top]), [0, 0, 1], { ...FLOOR, color: FLOOR.color.map((v) => v * (0.94 + 0.05 * (i % 3))) });
  deck.forEach((p, i) => { const q = deck[(i + 1) % deck.length], a = near(p), b = near(q); flag([p, q, b], i); if (a !== b) flag([p, b, a], i); m.flat(O, [[...p, top - 0.5], [...q, top - 0.5], [...q, top], [...p, top]], [q[1] - p[1], p[0] - q[0], 0].map((v) => v * Math.sign((q[1] - p[1]) * (p[0] + 467) + (p[0] - q[0]) * (p[1] + 4245))), FLOOR); });
  m.flat(O, deck.map(([x, z]) => [x, z, top - 0.2]), [0, 0, 1], { ...FLOOR, whole: true });
  house(m); if (m.level > 0.5) { solarPanels(m, S, { u0: 0, u1: 10.6, top: [0, 7.1], foot: [2.6, 5.75], across: 8, down: 4, cells: gloss(0x35343c, 'grey') }); }
  if (m.level < 1) return; for (const u of [0.3, 3.6, 7, 10.3]) { m.mesh.bar(S.at(u, 0.1, 5), S.at(u, 0.1, 7.05), 0.04, of('concrete', 0x8f8f8b), 5); m.mesh.bar(S.at(u, 2.5, 4.4), S.at(u, 2.5, 5.75), 0.04, of('concrete', 0x8f8f8b), 5); }
  poolSlide(m, O, [[-467.9, -4251.5, 8.3], [-467.6, -4250.6, 8.15], [-467.2, -4249.7, 7.7], [-466.7, -4248.8, 7.2], [-466.4, -4247.9, 6.8], [-466.3, -4247, 6.55]]);
  if (m.level < 2) return; lounger(m, O, -461.5, -4249.8, top, 2.2); for (const [x, z] of [[-476.6, -4247.5], [-463.5, -4251.2], [-458.3, -4244.3]]) flowerpot(m, O, x, z, top, 1.3);
  heapedWall(m, O, [[-473.9, -4250.1, 6.3, 7.1], [-469.2, -4252.2, 6.3, 7.2], [-462.1, -4253.1, 6.2, 7.1], [-458.7, -4250.9, 6.1, 7]], { tones: ROCK, side: 1, size: 0.5, wide: 0.5, seed: 241, shape: { square: 0.55, rough: 0.5, cut: 0.4 } });
  picnicTable(m, H, 1.2, 2.4, 5.95); picnicTable(m, H, 3.6, 3.4, 5.9);
}
const LIME = of('render', 0xd8d2c4), OLDRED = { far: 0x7b5447, tones: [0x7f5346, 0x8a5e50, 0x734a3e, 0x93766a, 0x8a7468, 0x7a4f42], wide: 0.26, gauge: 0.34 };
function house(m) {
  const E = H.across(5.9, 0, 1), W = H.across(0.25, 0, -1), y0 = 5.5, hi = 8.05, flat = (a, b) => [[a, hi], [b, hi]], post = (a, b) => laidWall(m, H, { u0: a, u1: b, o: -0.35, y0, top: flat(a, b) }, { look: LIME }, 1, 251 + a);
  hippedTiles(m, H, { u0: 0, u1: 6.16, o0: -3.9, o1: 0, eave: 8.15, ridge: 9.85, left: 1.9, right: 1.9, kind: OLDRED, caps: of('pantile', 0xa67a68), deep: 0.14, spout: null, boards: of('boards', 0x8f887c), seed: 7 });
  post(0.25, 1.15); post(4.0, 5.9); laidWall(m, E, { u0: 0.35, u1: 3.55, y0, top: flat(0.35, 3.55) }, { stone: RUBBLE }, 1, 255); laidWall(m, W, { u0: -3.55, u1: -0.35, y0, top: flat(-3.55, -0.35) }, { look: LIME }, 1, 256); laidWall(m, H.back(0, 0), { u0: -5.9, u1: -0.25, o: 3.55, y0, top: flat(-5.9, -0.25) }, { stone: RUBBLE }, 1, 257);
  if (m.level < 1) return; m.flat(H, [[1.15, -3.5, y0], [4, -3.5, y0], [4, -3.5, hi], [1.15, -3.5, hi]], [0, 1, 0], LIME); m.flat(H, [[1.15, -3.5, y0], [1.15, -0.35, y0], [1.15, -0.35, hi], [1.15, -3.5, hi]], [1, 0, 0], LIME); m.flat(H, [[4, -3.5, y0], [4, -0.35, y0], [4, -0.35, hi], [4, -3.5, hi]], [-1, 0, 0], LIME); m.flat(H, [[1.15, -3.5, hi], [4, -3.5, hi], [4, -0.35, hi], [1.15, -0.35, hi]], [0, 0, -1], LIME); m.flat(H, [[0, -3.6, 5.98], [6, -3.6, 5.98], [6, 1, 5.98], [0, 1, 5.98]], [0, 0, 1], FLOOR);
  m.box(H, 1.15, 4, -0.4, -0.25, 7.75, hi, of('boards', 0x8f887c), { under: true, back: true }); if (m.level < 2) return;
  m.box(H, 2.9, 3.35, -0.95, -0.9, 9.0, 9.35, gloss(0x39434b, 'grey'), { back: true }); for (const y of [6.7, 7.1, 7.5]) m.box(H, 2.2, 3.9, -3.5, -3.15, y, y + 0.04, of('boards', 0x9a8468), { under: true }); // a skylight, and shelves against the back of the room
}

// Rock that shows on the slope below the tower, and the walls of boulders that hold the beds up by the path (P1104, P381, P222): x, z, length, depth, height, turn, metres over the ground.
const LEDGES = [[-427, -4273.1, 2.0, 1.3, 0.35, 0.4], [-426.2, -4274.3, 2.4, 1.5, 0.3, 0.9], [-429.6, -4272.7, 2.3, 1.4, 0.4, 0.2], [-431.4, -4272.1, 2, 1.2, 0.5, 0.6], [-434.4, -4273.9, 2.5, 1.4, 0.5, 0.3], [-433.1, -4273.2, 1.7, 1.1, 0.5, 1.2], [-435.5, -4268.5, 1.3, 0.9, 0.6, 0.7], [-440.4, -4267.5, 1.5, 0.9, 0.5, 0.2], [-432.4, -4270.7, 1.3, 0.9, 0.5, 1.5], [-438.6, -4273.4, 2.8, 1.4, 0.5, 0.5], [-441.9, -4275.6, 2.2, 1.2, 0.5, 0.9], [-444.9, -4276.2, 2.6, 1.2, 0.5, 0.3], [-437.1, -4276.5, 1.8, 1.1, 0.5, 1.1], [-425.3, -4273.0, 1.3, 0.9, 0.3, 0.3], [-430.8, -4274.9, 1.6, 1, 0.4, 0.8], [-424.9, -4274.6, 1.8, 1.1, 0.25, 0.1], [-428.3, -4274.3, 1.9, 1.2, 0.3, 1.3], [-428.2, -4272.2, 1.7, 1.0, 0.3, 0.1], [-430.3, -4273.9, 1.8, 1.1, 0.35, 0.5], [-432.5, -4275.3, 1.9, 1.1, 0.4, 0.2], [-436.2, -4275, 2.1, 1.2, 0.4, 0.7], [-440.2, -4274.6, 2.0, 1.1, 0.4, 0.2], [-443.3, -4277.4, 1.7, 1, 0.5, 0.6]], WALLS = [[-425.5, -4278.0, 1.2, 0.7, 0.9, 0.5], [-425.3, -4278.4, 1.2, 0.9, 0.5, 0.4, 0.62], [-424.3, -4278.9, 1.1, 0.8, 1.0, 0.9], [-423.9, -4279.0, 2.0, 1.0, 0.6, 0.2, 0.68], [-422.7, -4278.9, 1.1, 1.0, 1.6, 0.3], [-426.5, -4278.6, 1.1, 0.8, 0.7, 0.2], [-427.9, -4279.1, 0.5, 0.45, 0.9, 0.3], [-427.9, -4279.1, 0.95, 0.6, 0.4, 0.3, 0.75], [-429.3, -4279.3, 1.1, 0.6, 0.7, 0.2], [-430.7, -4279.6, 1.1, 0.6, 0.7, 0.2], [-432.1, -4279.9, 1.0, 0.6, 0.7, 0.1], [-433.5, -4280.5, 1.2, 0.6, 0.7, 0.3], [-435.2, -4281.3, 1.1, 0.6, 0.7, 0.2], [-437, -4282, 1.2, 0.7, 0.8, 0.4], [-439, -4282.9, 1.2, 0.7, 0.8, 0.1], [-441.2, -4283.8, 1.3, 0.7, 0.8, 0.4]]; // the game's ground at each is in a row of marks in the own file
const cluster = (m, x, z, r, h, looks, k) => { const y = LAND(x, z) - 0.2, q = (i) => Math.abs(Math.sin(k * 7.1 + i * 12.9)), dome = (a, d, up, s, t, i) => leafMound(m, [x + Math.cos(a) * d, z + Math.sin(a) * d, y + up], s, t, { looks, afar: looks, many: k === 5 ? 700 : 320, size: k === 5 ? 0.075 : 0.085, core: 0.93, loose: 1.3, seed: k * 11 + i }); dome(0, 0, h * 0.3, r * 0.68, h * 0.7, 0); for (let i = 0; i < (m.level > 1 ? 7 : 1); i++) { const a = i * 2.4 + k, d = r * (0.42 + 0.14 * q(i)); dome(a, d, i % 2 ? h * 0.06 : h * 0.3, r * (0.46 + 0.14 * q(i + 9)), h * (0.4 + 0.12 * q(i + 5)), i + 1); } };
function slope(m) {
  if (m.level > 1) { const marks = own.gardens['trescoabbey stones']; [...LEDGES, ...WALLS].forEach(([x, z, l, w, h, turn, up = 0], i) => boulder(m, O, x, z, marks[i][3] + up - (i < LEDGES.length ? h * 0.45 : 0.12) - (up ? 0.12 : 0) + (i < LEDGES.length ? 0 : h * 0.3), [l, w, h], turn, 261 + i, { tones: LICHENED, sides: m.level > 2 ? [16, 9] : [8, 5], square: i < LEDGES.length ? 0.6 : 0.85, rough: 0.1, cut: 5 })); }
  // the dark trees and round bushes, each a cluster of domes on one stem
  for (const [x, z, r, h, looks, k] of [[-445.4, -4270.6, 2.4, 6.5, DARK, 3], [-435.2, -4264.6, 2.2, 5, FRESH, 5], [-449.8, -4280.7, 2.2, 4.8, OLIVE, 7], [-459.8, -4265.6, 1.5, 2.9, OLIVE, 9], [-504, -4263.4, 1.8, 2.8, GREY, 11]]) cluster(m, x, z, r, h, looks, k);
  for (const [x, z, r, h, looks] of [[-437.6, -4269.2, 1.0, 1.7, OLIVE], [-457.2, -4271.3, 1.3, 1.7, DARK], [-459.3, -4277.4, 0.8, 1.3, OLIVE], [-467, -4263.3, 1.6, 2.1, GREY], [-480.6, -4256.2, 1.2, 1.8, OLIVE], [-462, -4268.6, 1.4, 2.2, FRESH], [-506.5, -4265, 1.5, 2.4, GREY], [-501.5, -4258, 1.3, 1.8, FRESH], [-475, -4257.2, 1.1, 1.5, FRESH], [-468.3, -4256.2, 1.2, 1.6, DARK], [-481.5, -4247.6, 1.1, 1.3, DARK]]) if (m.level > 1 || r > 1.1) leafMound(m, [x, z, LAND(x, z) - 0.2], r, h, { looks, afar: looks, many: 380, size: 0.085, core: 0.93, seed: Math.round(-x * 3) });
  leafMound(m, [-426, -4281.2, LAND(-426, -4281.2) - 0.1], 1.0, 1.7, { looks: FRESH, flowers: 0.45, flower: greens([0xb48ac8, 0xc39ad4, 0xa57abb]), petal: 0.06, many: 700, size: 0.085, seed: 9 });
  // the clump of green agaves with pale edges beside the path
  const green = own.gardens['trescoabbey agaves']; if (m.level > 1) green.forEach(([, x, z, y, size]) => agave(m, O, x, z, y, size * 0.95));
  // rows of stones that hold up the beds between the terrace and the pool
  if (m.level > 1) for (const [a, b, n] of [[[-476.5, -4259.4], [-464.6, -4259.2], 22], [[-465.6, -4261.8], [-460.7, -4265], 10], [[-480, -4258.2], [-477, -4259.3], 5]]) for (let i = 0; i < n; i++) { const t = i / (n - 1), x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; stone(m, [x, z + 0.12 * Math.sin(i * 2.1), 0.42 + 0.1 * Math.sin(i * 3.7), 0.34, 0.5 + 0.12 * Math.sin(i * 1.3), i * 0.9], 301 + i); }
}

// From a garden's length away the palms are their trunks and round heads, and the small plants are left out.
function farPalms(m) {
  const rows = own.gardens['trescoabbey palms']; plant(m.mesh, rows.slice(0, 3), 1);
  for (const [kind, x, z, y, size] of rows.slice(3)) { const big = kind === 'palm'; palmMops(m, [[x, z, y + size, big ? 6.5 : 2.1]], big ? 46 : 15); m.mesh.bar([x, y - 0.2, z], [x, y + size, z], big ? 0.3 : 0.1, of('rubble', 0x77654f), 4); }
}
export function abbeyGarden(m) {
  terrace(m); hedges(m); pool(m); if (m.level < 1) return; slope(m); if (m.level < 2) { farPalms(m); return; } grow(m, 'trescoabbey palms'); plant(m.mesh, own.gardens['trescoabbey beds'].filter((_, i) => m.level > 2 || i % 2), m.level);
}
