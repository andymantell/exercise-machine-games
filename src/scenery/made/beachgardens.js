// The gardens between the cottages, the bungalows and the sea wall at the west end of Porthcressa, Hugh Town, and the wall itself with its rail, as P453 and P447 show them in August 2015; P1431 and P1121, from the Garrison, have the line of the wall, and the laser survey its foot.
// Each piece is drawn with the house it is nearest to (beachrow.js, beachbungalows.js, beachwhitehouse.js). Trees, hedges, grass and small plants are in tools/scenery/own/beachrow.json.
// Left out as temporary: the people, the beach tent, towels, bins and bags, the boats drawn up on the sand.
// Judged: how deep each thing stands in the view, good to a metre or two, for both cameras look along the gardens almost level.
// B: the bungalows' frame, R: the cottages', W: the white house's; heights are above mean sea level.
import { clippedHedge } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { gloss, of, placed } from '../kit/basics.js';
import { beachWall, boulders, closeFence, slattedFence } from '../kit/yardwalls.js';
import { tubeRail } from '../kit/metal.js';
import { cabbagePalm, domedTree, leafMound } from '../kit/planting.js';
import { picnicTable, plankBench, washingLine } from '../kit/furniture.js';
import { slackWire, steppedPole } from '../kit/fittings.js';
import { ridgedShed } from '../kit/porches.js';

const B = new Frame(158.257, -433.745, 0.93015, -0.36717), R = new Frame(146.209, -414.536, -0.17469, -0.98462);
const LINE = [[-15, 25.7, 6.2, 3.9], [-8, 22.0, 6.12, 3.8], [-4, 20.7, 6.1, 3.7], [0, 20.0, 6.1, 3.7], [5, 19.3, 6.1, 3.65], [12, 18.7, 6.1, 3.5], [20, 18.2, 6.1, 3.4], [28, 18.0, 6.1, 3.4], [36, 18.0, 6.12, 3.5], [42, 18.3, 6.25, 3.6], [50, 19.3, 6.4, 3.8], [59, 20.8, 6.4, 4.2], [70, 23.2, 6.35, 4.3], [79, 25.4, 6.2, 4.3], [86, 26.6, 5.9, 4.4]];
const PALE = gloss(0xb9bfc0, 'grey'), THICK = of('render', 0x7f8682), // drawn thicker from afar, and so darker
  TEAL = [0x163b39, 0x1b4440, 0x133331, 0x204945], GREENS = [0x5d7439, 0x4f6531, 0x6f8446, 0x40562a], WHITE = of('render', 0xe6e7e3), HEDGE = { high: 1.5, wide: 1.5, tint: GREENS };
const hedge = (m, f, list, how) => { if (m.level > 0) clippedHedge(m.mesh, list.map(([u, o, y]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }), { ...HEDGE, coat: m.level > 2 ? 0.8 : 0.2, under: m.level > 1 ? 0x263518 : 0x4d5f30, ...how }, m.level); };
const mound = (m, f, u, o, y, r, h, how) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, y], r, h, { many: r > 1.5 ? 1150 : 1400, thick: r > 1.5 ? 0.8 : 1, ...how }); };
const OCHRE = [0xa4967e, 0x988b76, 0xb0a28a, 0x91836d, 0xad9870, 0xb3a894].map(lin), GREYER = [0x938a80, 0x9d9488, 0x887f76, 0xa3998e, 0x90887d, 0xa79f94].map(lin); // yellow with lichen at its west end, greyer all the way along
const wall = (m, from, to, seed, how) => { for (let i = from; i < to - 1; i++) { const k = Math.min(1, Math.max(0, (i - 1) / 5)), tones = OCHRE.map((c, n) => c.map((v, j) => v + (GREYER[n][j] - v) * k)); beachWall(m, B, LINE.slice(i, i + 2), { seed: seed + i, ground: of('render', 0x5b6440), how: { tones, look: { ...of('squared', 0), color: tones[0] } }, ...how }); } };
const rail = (m, from, to) => { const list = []; for (let u = from; u <= to + 0.01; u += 2.1) { const i = Math.max(1, LINE.findIndex((p) => p[0] >= u)), [a, p, t] = LINE[i - 1], [b, q, s] = LINE[i], k = (u - a) / (b - a); list.push([u, p + (q - p) * k - 0.28, t + (s - t) * k]); } tubeRail(m, B, list, { high: 1.0, r: 0.028, mid: 0.5, look: m.level > 1 ? PALE : THICK }); };
const PINKS = [0xb56a8c, 0xc58aa4, 0x9a6fa8, 0xd0a3b4].map((c) => of('render', c)), MAUVE = [0x7a6bb0, 0x8f78ba, 0xa584b6, 0x6a62a6].map((c) => of('render', c)), YELLOW = [0xc9a92e, 0xd8be4a].map((c) => of('render', c)), CREAMS = [0xe4e1cf, 0xd8d6bd].map((c) => of('render', c)), BRAMBLE = [0x55632f, 0x6b6c38, 0x46552a, 0x7d7746, 0x5b5230, 0x3e4d26].map((c) => of('render', c));

// Before the cream cottage: a washing line, a small dark shed under a grey lid, clipped shrubs, the overgrown bank down to the wall, a picnic table on the grass.
export function creamGarden(m) {
  washingLine(m, R, [-2.3, 3.1], [1.9, 2.9], 8.7, 11.95, { wash: [0x7a2430, 0, 0x7fc8c6, 0x86cfcb, 0x7ac0c0, 0, 0xcf7fa4, 0xd9d6ea], seed: 4 });
  { const [p, , q] = R.at(-3.75, 2.6, 0), [r, , s] = R.at(-2.05, 2.6, 0), DARK = of('boards', 0x2b3f35); ridgedShed(m, [p, q], [r, s], 0.75, { y0: 8.0, eave: 11.15, ridge: 11.55, looks: [DARK, DARK, DARK], cover: of('concrete', 0x8d979c), verge: 0.12 }); }
  hedge(m, R, [[-5.9, 3.4, 8.1], [-3.2, 3.7, 8.5]], { high: 2.3, wide: 1.9, tint: [0x66793a, 0x566a31, 0x768a46, 0x45562a] }); mound(m, R, -6.8, 0.6, 8.6, 0.95, 3.1, { looks: [0x2f4a26, 0x3a582e, 0x26401f].map((c) => of('render', c)), seed: 7 });
  mound(m, R, 2.5, 4.6, 8.55, 1.5, 2.0, { seed: 9 }); mound(m, R, 5.9, 2.4, 9.05, 1.25, 1.45, { flowers: 0.34, flower: PINKS, petal: 0.06, seed: 11 }); mound(m, R, 7.1, 2.9, 9.25, 0.8, 1.0, { flowers: 0.34, flower: MAUVE, petal: 0.06, seed: 12 }); mound(m, R, 4.3, 3.6, 8.85, 0.75, 1.1, { flowers: 0.3, flower: CREAMS, petal: 0.045, seed: 13 });
  for (const [u, o, y, r, h, i, k] of [[-10.6, 20.4, 7.3, 2.3, 2.5, 3], [-12.8, 21.6, 7.6, 2.2, 2.4, 4], [-15.6, 22.0, 7.9, 2.6, 3.1, 5], [-8.2, 17.0, 7.5, 2.2, 2.3, 6, 1], [-6.0, 15.6, 7.6, 2.1, 2.3, 8, 1], [-9.8, 15.0, 7.6, 2.0, 2.1, 10, 1], [-5.6, 17.9, 7.1, 1.7, 1.7, 14, 1]]) mound(m, B, u, o, y - 0.3, r, h, { looks: k ? BRAMBLE : undefined, flowers: i === 6 ? 0.03 : 0, flower: YELLOW, seed: i });
  closeFence(m, R, [[2.9, 6.8], [4.3, 7.2], [6.0, 8.2]], 7.9, 9.3, 3, { look: of('boards', 0x3a4a3e), tones: [0x3a4a3e, 0x445547, 0x334137] });
  for (const [u, o, y, r, h, i] of [[-7.6, 21.6, 5.5, 0.9, 1.1, 71], [-6.3, 21.5, 4.6, 0.75, 1.3, 72], [-5.5, 21.4, 5.2, 0.7, 1.0, 73], [-4.6, 21.2, 3.6, 0.9, 1.0, 74], [-13.0, 23.2, 6.0, 1.5, 1.6, 75], [-10.6, 21.9, 5.9, 1.4, 1.5, 76], [-8.4, 20.5, 5.9, 1.3, 1.5, 77], [-6.2, 19.6, 5.8, 1.2, 1.3, 78], [-4.2, 18.9, 5.9, 1.0, 0.9, 79]]) mound(m, B, u, o, y, r, h, { looks: BRAMBLE, seed: i }); // grown down over the wall, and along the steep bank behind it
  if (m.level > 1) picnicTable(m, B, 0.0, 17.5, 6.35, of('boards', 0x8d8577)); if (m.level > 2) { m.box(B, -4.6, -3.9, 18.2, 18.7, 6.2, 6.95, of('boards', 0xa58c68), { back: true }); const [x, , z] = R.at(-1.6, 6, 0); m.mesh.lathe({ x, z, sides: 14, rings: [[0.001, 9.02], [0.16, 9.08], [0.24, 9.25], [0.24, 9.33], [0.16, 9.5], [0.001, 9.56]], ...gloss(0x2456a8, 'blue') }); } // a box, and a blue buoy hung up in the bushes
}

// Before the white pair: a boarded terrace with a thin rail and a slatted bench, green fences going down in steps.
export function whiteGarden(m) {
  const DECK = of('boards', 0x5b5045), THIN = gloss(0x3c4143, 'grey'); m.box(R, 9.7, 15.3, 2.25, 3.7, 8.2, 9.5, DECK, { back: true });
  tubeRail(m, R, [[9.75, 3.62, 9.5], [11.6, 3.62, 9.5], [13.1, 3.62, 9.5]], { high: 0.85, r: 0.016, look: THIN }); tubeRail(m, R, [[14.1, 3.62, 9.5], [15.2, 3.62, 9.5], [16.6, 3.62, 8.75]], { high: 0.9, r: 0.018, look: PALE }); for (let i = 0; i < 4; i++) m.box(R, 15.3 + i * 0.32, 15.62 + i * 0.32, 2.6, 3.6, 8.1, 9.3 - i * 0.2, DECK, { back: true });
  plankBench(m, R, 10.3, 12.1, 2.5, 2.95, 9.5, 0x4a3a30); if (m.level > 1) for (let y = 10.03; y < 10.43; y += 0.13) m.box(R, 10.3, 12.1, 2.45, 2.49, y, y + 0.09, of('boards', 0x4a3a30), { back: true, under: true });
  slattedFence(m, R, [[7.1, 1.5, 9.35, 10.9], [7.9, 4.6, 9.05, 10.35], [9.1, 5.9, 8.8, 9.95], [11.5, 7.2, 8.6, 9.65], [14.7, 8.6, 8.35, 9.5], [17.4, 9.3, 8.3, 9.4], [20.0, 9.9, 8.3, 9.35]], { seed: 3 });
  for (const [u, o, y, r, h, i, c] of [[17.0, 2.6, 9.5, 0.8, 1.0, 21, CREAMS], [18.9, 3.0, 9.4, 0.95, 1.15, 22], [20.4, 2.9, 9.45, 0.9, 1.1, 23, YELLOW], [22.5, 2.6, 9.5, 1.0, 1.25, 24, CREAMS]]) mound(m, R, u, o, y - 0.1, r, h, { flowers: c ? 0.25 : 0, flower: c, petal: 0.05, seed: i });
}

// Round the teal shed: its gate and fence, the long clipped hedge by the path, the wall's west end.
export function shedGarden(m) {
  wall(m, 0, 5, 3); rail(m, -15.1, 4); slattedFence(m, R, [[12.9, 12.0, 7.8, 9.55], [14.3, 12.3, 7.75, 9.55], [15.7, 13.0, 7.7, 9.3]], { tones: TEAL, wide: 0.16, gap: 0.01, seed: 5 });
  hedge(m, B, [[-6.4, 12.9, 7.5], [-2.2, 13.2, 7.0], [3, 13.6, 6.65], [7.2, 13.5, 6.4]], { high: 1.65, wide: 1.7 }); mound(m, R, 6.7, 11.4, 7.6, 0.85, 1.25, { seed: 31 }); mound(m, B, -2.6, 7.6, 7.1, 0.7, 0.75, { flowers: 0.2, flower: YELLOW, seed: 32 }); mound(m, B, 0.2, 6.3, 7.0, 0.6, 0.6, { flowers: 0.2, flower: YELLOW, seed: 33 });
  // the pale boulders heaped at the wall's west end, one of them large and dark
  if (m.level > 0) { const lie = (x, z) => 3.95 - 0.13 * (x - 161) - 0.08 * (z + 411), part = (v) => Math.sin(v) * 43758.5 - Math.floor(Math.sin(v) * 43758.5), S = Array.from({ length: 60 }, (_, i) => { const r = 0.16 + 0.5 * part(i * 3.7) ** 1.6, [x, , z] = B.at(-11 + 10.5 * part(i * 12.99), 23.9 + 6 * part(i * 78.2) ** 1.8, 0); return [x, z, r, lie(x, z) + r * 0.75]; });
    boulders(m, [[159.0, -406.9, 1.1, 4.75]], { under: 1.5 }); boulders(m, m.level > 1 ? S : S.filter((p) => p[2] > 0.42), { pale: true, under: 0.7 }); }
}

// Before the white bungalow: two cabbage palms, the hedge between its garden and the next, the white troughs by the rail.
export function whiteBungalowGarden(m) {
  hedge(m, B, [[13.2, 1.3, 7.0], [13.3, 6, 6.8], [13.6, 10.6, 6.5], [13.2, 13.0, 6.4]], { high: 1.35, wide: 1.2 }); hedge(m, B, [[7.2, 13.5, 6.4], [11, 13.7, 6.3], [15.4, 13.6, 6.2]], { high: 1.55, wide: 1.6 });
  cabbagePalm(m, B, 10.2, 7.4, 6.75, 8.75, [[10.1, 7.3, 9.5, 1.25], [10.35, 7.5, 9.3, 1.1]], 0.13); cabbagePalm(m, B, 16.0, 6.6, 6.5, 9.1, [[15.95, 6.55, 9.75, 1.5], [16.15, 6.7, 9.6, 1.3]], 0.14);
  m.box(B, 22.3, 27.8, 15.9, 16.35, 5.7, 6.62, WHITE, { back: true }); mound(m, B, 8.6, 8.4, 6.7, 0.6, 0.75, { flowers: 0.4, flower: YELLOW, seed: 41 });
}

// The grey path runs on along the wall's top from here, between the rail and the white boxes, with weeds at its landward edge (P1431).
const WALK = { ground: of('concrete', 0x77756d) };
// The wall and its rail below the two white bungalows.
export function wallMiddle(m) { wall(m, 4, 7, 11, { band: 4.65 }); wall(m, 6, 8, 11, { band: 4.65, ...WALK }); rail(m, 3.8, 27); }

// Before the glazed one and the cream one: hedges, a low brick wall, teal fences, hydrangeas (more of them in westgardens.js).
export function eastGarden(m) {
  wall(m, 7, 10, 21, { band: 5.1, ...WALK }); rail(m, 26.9, 37.6); hedge(m, B, [[18.8, 2.2, 6.9], [18.7, 5.6, 6.6], [19.1, 9, 6.3], [17.9, 12.0, 6.2], [15.4, 13.6, 6.2]], { high: 1.3, wide: 1.25 }); hedge(m, B, [[31.3, 0.6, 6.2], [30.8, 4, 6.2], [29.6, 7, 6.1]], { high: 1.55, wide: 1.2 });
  slattedFence(m, B, [[25.0, 10.8, 5.9, 7.05], [26.9, 9.9, 5.9, 7.05], [28.8, 8.9, 5.9, 7.0], [30.6, 7.4, 5.85, 7.0], [32.2, 5.8, 5.8, 6.95]], { tones: TEAL, seed: 6 }); slattedFence(m, B, [[39.4, 12.4, 5.5, 6.4], [41.6, 12.7, 5.5, 6.4], [43.8, 12.9, 5.5, 6.35], [46.0, 12.9, 5.4, 6.3], [48.4, 12.4, 5.4, 6.3]], { tones: TEAL, seed: 7 }); weeds(m);
  m.box(B, 18.0, 18.2, 2.6, 5.2, 6.3, 7.15, of('coursed', 0x9a5238), { back: true }); m.box(B, 30.0, 33.3, 15.9, 16.35, 5.7, 6.6, WHITE, { back: true }); m.box(B, 33.4, 34.1, 15.7, 16.2, 5.7, 6.95, gloss(0x7c2a28, 'red'), { back: true }); m.box(B, 34.2, 36.1, 15.6, 16.2, 5.7, 6.85, of('boards', 0xbdbab0), { back: true });
  for (const [u, o, y, r, h, i, c] of [[33.6, 6.2, 5.8, 1.1, 1.35, 51, MAUVE], [32.6, 8.3, 5.8, 1.0, 1.05, 54], [22.5, 8.2, 6.2, 0.8, 0.8, 55, CREAMS], [24.6, 7.2, 6.2, 0.7, 0.9, 56, PINKS], [20.6, 7.6, 6.3, 0.75, 0.9, 57]]) mound(m, B, u, o, y - 0.1, r, h, { flowers: c ? 0.28 : 0, flower: c, petal: 0.055, seed: i });
}
// The wall's east end, under the white bungalows (westbungalows.js), where a bank of grass runs up against it.
// Weeds along the landward edge of the path, by the white boxes.
function weeds(m) { if (m.level > 1) for (let i = 0; i < 22; i++) { const u = 23 + i * 0.75, c = i * 7.31 % 1; mound(m, B, u, (u < 36.3 ? 16.5 : 16.15) + 0.14 * c, 5.93, 0.16 + 0.12 * c, 0.14 + 0.16 * ((i * 3.77) % 1), { seed: 90 + i, looks: WEEDS }); } }
const WEEDS = [0x7a6a3c, 0x6b6a38, 0x8a7646, 0x5d6434].map((c) => of('render', c));
export function wallEast(m) { wall(m, 9, 15, 31, { behind: [0], band: 5.2 }); }

// Behind the row: the pole its wires run to, and shrubs on the bank below the Garrison (P1121).
export function behindRow(m) {
  steppedPole(m, R, 16.6, -10.2, 10.5, [16.5, -10.3, 17.2]); const [x, , z] = R.at(16.6, -10.2, 0), top = [x, 17.0, z]; if (m.level > 2) for (const [u, o, y] of [[7.7, -6.2, 15.0], [13.6, -6.2, 14.7], [5.6, -6.8, 14.3], [24.5, -7.5, 15.1]]) { const [p, , q] = R.at(u, o, 0); slackWire(top, [p, y, q], 0.35, 0.011); }
  for (const [u, o, y, r, h, i, c] of [[12.6, -10.6, 11.0, 1.3, 1.6, 61], [9.8, -11.9, 11.3, 1.1, 1.3, 62], [4.3, -10.6, 11.0, 1.7, 1.9, 63], [1.6, -10.4, 10.9, 1.7, 1.9, 64], [1.0, -14.4, 11.7, 1.3, 1.3, 65], [0.2, -13.2, 11.4, 0.9, 1.0, 66, CREAMS], [-2.0, -13.2, 11.45, 1.2, 1.2, 67], [-5.2, -13.6, 11.6, 1.4, 1.3, 68]]) mound(m, R, u, o, y - 0.1, r, h, { flowers: c ? 0.3 : 0, flower: c, petal: 0.055, seed: i });
}

// The leafy trees between the white house and the grey shed, green to the ground (P1121): one belt, their crowns run together.
export function treesBehind(m) {
  const LEAF = [0x4a642a, 0x577132, 0x3c5422, 0x647d3a, 0x465f27, 0x33491e].map((c) => of('render', c)); for (const [x, z, y, r, high, seed] of [[136.3, -411.3, 11.0, 2.3, 5.6, 21], [137.0, -407.4, 11.0, 2.3, 6.2, 3], [137.6, -405.0, 11.0, 2.0, 5.5, 22], [138.0, -402.8, 11.0, 2.2, 6.0, 5], [138.8, -400.3, 11.0, 1.7, 5.5, 23], [139.6, -398.0, 10.8, 1.9, 5.2, 8], [141.0, -395.5, 10.5, 2.1, 5.4, 24], [142.0, -392.7, 10.3, 2.5, 7.2, 13], [143.0, -389.9, 10.2, 2.5, 6.8, 25]]) if (m.level < 1) leafMound(m, [x, z, y], r * 1.12, high * 1.08, { afar: LEAF, seed }); else domedTree(m, [x, z, y], { clear: 0.5, r, high, clumps: 7, stems: 3, looks: LEAF, seed });
}
