// Porthloo Terrace, St Mary's: four houses of squared granite in two pairs, each pair under one hipped roof of slates, looking west over the boat yard to the sea. P700 and P133, with the laser survey's roofs as ties, to about 1.5 pixels.
// From the north (left): w880593803 and w880593804 are pair A; w880593801 and w880593802 are pair B, which stands 1.5 m further forward.
// Under the eaves behind, the roof stands 2 m over the back wall, as P700 shows at the south end. Not seen, so judged: the back's openings, and the north end. In the yard before it: the boat cradles and the trailer of old tarpaulins of P700 (porthlooYard, a landmark of its own, since they stand 30 m off).
// u runs along each pair's front from its north corner, o out from the wall; heights are above mean sea level.
import { ashlar, block, chance, pipe } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward, turnedAt } from '../kit/basics.js';
import { chimneyPot, wornStack } from '../kit/chimneys.js';
import { gutterEither } from '../kit/fittings.js';
import { hopperPipe } from '../kit/metal.js';
import { grow } from '../kit/planting.js';
import { cornicePorch } from '../kit/porches.js';
import { boatCradle, flatTrailer } from '../kit/quayside.js';
import { slateSlope } from '../kit/roofs.js';
import { wallRear } from '../kit/walls.js';
import { boxSash, halfDoor } from '../kit/windows.js';
import { cleftPales } from '../kit/yardwalls.js';
import { tyre } from '../kit/furniture.js';

const A = new Frame(922.94, -1320.65, 0.3419, 0.9397), B = new Frame(928.0, -1302.35, 0.3461, 0.9382), FOOT = 4.3, DEEP = -6.35, REAR = -8.12, MID = -4.06, OVER = 0.33;
const WHITE = gloss(0xeef0ee), BLACK = gloss(0x1c1d1f, 'black'), HEAD = of('concrete', 0xaaa297), SILL = of('concrete', 0xa69e93), MOULD = of('concrete', 0x8a8780), RENDER = of('render', 0x9a9285), DULL = of('render', 0xa39c90), FASCIA = of('render', 0xd6d5cd), CREST = of('slate', 0x5b636c), RED = of('concrete', 0xb0533a);
const STONE = { tones: hexes([0xa0978a, 0xa69d90, 0xaba294, 0x989082, 0xafa698, 0xa29886, 0xa89e8e, 0x938b7e, 0xa49b91]), look: of('coursed', 0xa29889), mortar: of('concrete', 0x928a7d), high: [0.17, 0.27], long: [0.2, 0.52], joint: 0.007, rag: 0.01, vary: 0.12, swell: 0.006, rough: 0.01, split: 0.2 };
const SLATE = { slate: [0x6a737d, 0x616a74, 0x747d87, 0x666e77], growth: [0x9c8350, 0xa98a48, 0x8f815c, 0xb08f45] };
const masonry = (m) => (f, wall, seed, skip = []) => (m.level < 1 ? m.wall(f, { ...wall, look: STONE.look }) : ashlar(m, f, wall, { ...STONE, seed, skip }));

// A pair: L its length, mid where the two houses meet, eave and ridge; up, down: the middles of the sashes upstairs and below; porch: [u0, u1] of its walls.
const PA = { f: A, L: 18.59, mid: 9.85, eave: 11.11, ridge: 14.29, y0: 8.95, y1: 10.35, up: [2.05, 4.95, 7.9, 11.9, 14.7, 17.6], down: [2.0, 7.9, 11.9, 17.6], porch: [[4.02, 5.84], [13.78, 15.6]], stack: [9.8, 10.5, 14.2], pots: [0.35, 0.38, 0.33], pipes: [] };
const PB = { f: B, L: 20.63, mid: 10.39, eave: 11.18, ridge: 14.37, y0: 9.0, y1: 10.45, up: [2.65, 5.5, 8.4, 12.4, 15.3, 18.1], down: [2.9, 8.5, 12.35, 18.0], porch: [[4.47, 6.3], [14.48, 16.31]], stack: [10.1, 10.85, 14.38], pots: [0.5], pipes: [20.45] };
const IN = 4.31;

function house(P, left) { return (m) => {
  const { f, L, mid, eave } = P, a = left ? 0 : mid, b = left ? mid : L, fine = m.level > 1, near = m.level > 2, lay = masonry(m), head = eave + 0.05, mine = (u) => u > a && u < b, seed = Math.round(f.x) + (left ? 1 : 2);
  const up = P.up.filter(mine).map((u) => boxSash(u - 0.435, u + 0.435, P.y0, P.y1, 3, { paint: WHITE, deep: 0.13, frame: 0.065, style: { grid: [3, 4] } })), down = P.down.filter(mine).map((u) => boxSash(u - 0.575, u + 0.575, 5.95, 7.62, 4, { paint: WHITE, deep: 0.13, frame: 0.07, style: { grid: [4, 4] } })), [p0, p1] = P.porch[left ? 0 : 1], wins = [...up, ...down];
  // the front, its heads and sills of dressed stone
  const dressed = (h, over) => [{ u0: h.u0 - 0.3, u1: h.u1 + 0.3, y0: h.y0 - 0.2, y1: h.y0 }, ...(over ? [{ u0: h.u0 - 0.24, u1: h.u1 + 0.24, y0: h.y1, y1: h.y1 + 0.24 }] : [])];
  lay(f, { u0: a, u1: b, y0: FOOT, top: [[a, head], [b, head]], holes: wins }, seed, [...up.flatMap((h) => dressed(h)), ...down.flatMap((h) => dressed(h, true)), { u0: p0, u1: p1, y0: FOOT, y1: 8.0 }]);
  if (m.level > 0.5) { for (const h of wins) m.box(f, h.u0 - 0.3, h.u1 + 0.3, -0.05, 0.06, h.y0 - 0.19, h.y0, SILL, { under: true }); for (const h of down) m.box(f, h.u0 - 0.24, h.u1 + 0.24, -0.05, 0.016, h.y1, h.y1 + 0.24, HEAD, { under: true }); }
  const c = (p0 + p1) / 2; cornicePorch(m, f, { u0: p0, u1: p1, out: 1.35, foot: FOOT, top: 8.0, window: boxSash(c - 0.575, c + 0.575, 5.98, 7.75, 4, { paint: WHITE, deep: 0.13, frame: 0.07, style: { grid: [4, 4] } }), door: { way: 1, o0: 0.16, o1: 1.08, y0: 5.4, y1: 7.7, light: 7.32 }, lay: (g, w, s) => lay(g, w, seed + s), mould: MOULD, head: HEAD, white: WHITE });
  if (fine) hopperPipe(m, turnedAt(f, 0, 0.05, 0), { u: p1 + 0.28, y0: 5.05, y1: 8.1, look: WHITE }); if (near) m.mesh.bar(f.at(p1 + 0.28, 0.1, 8.1), f.at(p1 + 0.1, 0.16, 8.28), 0.035, WHITE, 6);
  if (P === PB && left && fine) { block(m, f, 9.94, 10.34, 0, 0.05, 9.95, 10.38, HEAD, { c: 0.02 }); m.flat(f, [[9.97, 0.045, 9.98], [10.31, 0.045, 9.98], [10.33, 0.045, 10.25], [10.14, 0.045, 10.42], [9.95, 0.045, 10.25]], [0, 1, 0], of('concrete', 0xb9b2a6)); block(m, f, 6.88, 7.02, 0, 0.1, 6.55, 6.75, of('render', 0xcfccc0), { c: 0.02 }); } // a carved stone between the two houses; a pale box
  // the end wall, and the back
  const u = left ? 0 : L, way = left ? -1 : 1, { g, s } = outward(f, u, way), ends = [Math.min(0, s * DEEP), Math.max(0, s * DEEP)], shed = P === PB && !left; lay(g, { u0: ends[0], u1: ends[1], y0: FOOT, top: ends.map((v) => [v, head]), holes: [] }, seed + 9);
  const plain = (c0, w, y0, y1, grid = [2, 1]) => boxSash(c0 - w / 2, c0 + w / 2, y0, y1, 2, { paint: WHITE, deep: 0.1, frame: 0.07, style: { grid } }), k = left ? 1 : -1, e = left ? a : b; wallRear(m, f, { u0: a, u1: b, o: DEEP, y0: FOOT, top: [[a, head], [b, head]], look: DULL, holes: [plain(e + k * 2.0, 0.9, 8.95, 10.3), plain(e + k * 5.0, 0.9, 9.2, 10.3), plain(e + k * 8.0, 0.9, 8.95, 10.3), plain(e + k * 2.1, 1.1, 6.1, 7.5), plain(e + k * 7.9, 1.1, 6.1, 7.5), halfDoor(e + k * 5 - 0.45, e + k * 5 + 0.45, 5.2, 7.25, WHITE, { deep: 0.08 })] });
  if (shed) { // the broad rendered breast up the south end, its cement lip and the clips of its edge, the pale pier over it
    const put = (o0, o1, d0, d1, y0, y1, look, c) => block(m, g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), d0, d1, y0, y1, look, { c }); put(-6.2, -1.45, 0, 0.52, FOOT, 10.3, RENDER, 0.02); put(-6.28, -1.38, 0, 0.58, 10.28, 10.38, of('render', 0xa3a196), 0.02); put(-4.95, -3.15, 0, 0.12, 10.38, 11.0, FASCIA, 0.01);
    if (near) { for (const o of [-6.16, -1.49]) for (let y = 5.1; y < 10.2; y += 0.55) put(o - 0.025, o + 0.025, 0.5, 0.54, y, y + 0.07, of('sheet', 0xb9b9b3), 0.004); put(-5.42, -5.2, 0.5, 0.535, 6.88, 7.14, of('concrete', 0x8f5a42), 0.008); for (let i = 0; i < 3; i++) put(-5.39, -5.23, 0.53, 0.545, 6.93 + i * 0.07, 6.955 + i * 0.07, of('concrete', 0x3f2c24), 0.003); }
    if (near) { pipe(m, g, s * -0.2, 0.02, 5.0, eave - 0.1, BLACK, OVER); const q = (o, d, y) => g.at(s * o, d, y); m.mesh.bar(q(REAR - OVER + 0.1, OVER - 0.1, eave - 0.1), q(-6.45, 0.06, 9.7), 0.04, BLACK, 7); m.mesh.bar(q(-6.45, 0.06, 9.7), q(-6.45, 0.06, 5), 0.04, BLACK, 7); } else if (fine) m.pipe(g, s * -0.2, 0, 5.0, eave - 0.1, BLACK);
  }
  // the roof: this house's half of the two long slopes, and the hip at its end
  const rx = left ? IN : L - IN, edge = left ? -OVER : L + OVER, run = Math.hypot(OVER - MID, P.ridge - eave), to = (v) => rx + ((edge - rx) * v) / run, how = { kind: SLATE, trough: false, lip: 0.06, wide: 0.3, gauge: 0.22 }, top = [MID, P.ridge];
  const gold = (w) => (x, v) => Math.min(1, w * lichen({ ridge: 0.35, all: 0.2, seed: seed + 3 })(x, v) + 0.9 * Math.exp(-(((x - P.stack[0] - 0.35) / 1.1) ** 2)) * (w === 1 && v > 1.6 ? 0.45 : 0));
  const half = left ? { left: to, right: () => mid } : { left: () => mid, right: to }; slateSlope(m, f, { ...how, ...half, top, foot: [OVER, eave], gold: gold(1), seed }); slateSlope(m, f, { ...how, ...half, top, foot: [REAR - OVER, eave], gold: gold(0.6), seed: seed + 3 });
  const gc = s * MID, d = Math.abs(MID) + OVER; slateSlope(m, g, { ...how, top: [-IN, P.ridge], foot: [OVER, eave], left: (v) => gc - (d * v) / Math.hypot(IN + OVER, P.ridge - eave), right: (v) => gc + (d * v) / Math.hypot(IN + OVER, P.ridge - eave), gold: gold(0.4), seed: seed + 5 });
  if (fine) { m.mesh.bar(f.at(left ? rx : mid, MID, P.ridge + 0.03), f.at(left ? mid : rx, MID, P.ridge + 0.03), 0.075, CREST, 7); for (const o of [OVER, REAR - OVER]) m.mesh.bar(f.at(rx, MID, P.ridge + 0.03), f.at(edge, o, eave + 0.03), 0.05, CREST, 6); }
  const [e0, e1] = left ? [-OVER + 0.03, mid] : [mid, L + OVER - 0.03]; m.box(f, e0, e1, REAR - OVER + 0.05, OVER - 0.05, eave - 0.06, eave + 0.0, FASCIA, { under: true, back: true });
  if (m.level > 0.5) { m.box(f, a - (left ? 0.05 : 0), b + (left ? 0 : 0.05), 0, 0.05, eave - 0.36, eave - 0.05, FASCIA, { under: true }); m.box(g, ends[0], ends[1], 0, 0.05, eave - 0.3, eave - 0.05, FASCIA, { under: true }); }
  gutterEither(m, f, e0, e1, OVER - 0.02, eave, BLACK); gutterEither(m, f, e0, e1, REAR - OVER + 0.02, eave, BLACK, -1); gutterEither(m, g, Math.min(s * (REAR - OVER), s * OVER), Math.max(s * (REAR - OVER), s * OVER), OVER - 0.02, eave, BLACK);
  // stacks: the middle one on the front slope belongs to the right-hand house, one on each hip but A's right
  const GOLDEN = of('concrete', P === PA ? 0xa89a80 : 0x8d8f8c); if (!left) { const [u0, u1, y] = P.stack; wornStack(m, f, [u0, u1, -3.0, -1.8, 11.6, y], { look: GOLDEN }); P.pots.forEach((h, i) => chimneyPot(m, f, (u0 + u1) / 2, -2.4 + (i - (P.pots.length - 1) / 2) * 0.36, y, h, RED, 0.12)); }
  if (left || P === PB) { const u1 = left ? 1.33 : L - 0.3, u0 = u1 - 1.03; wornStack(m, f, [u0, u1, -4.5, -3.6, 11.1, 13.0], { look: of('concrete', 0x8f8d84), skirt: left ? 12.1 : 12.0 }); const o = -4.05, q = (u0 + u1) / 2; chimneyPot(m, f, q, o, 13.0, 0.42, RED, 0.125); if (near) for (let i = 0; i < 5; i++) { const [x, , z] = f.at(q, o, 0); m.mesh.lathe({ x, z, sides: 14, rings: [[0.12, 13.05 + i * 0.065], [0.15, 13.07 + i * 0.065], [0.12, 13.09 + i * 0.065]], ...RED }); } }
}; }

const garden = (name) => (m) => grow(m, name);
// The paling along the yard's side of the road. Each pair draws its own stretch.
const PALES = [[-26, 10.9, 5.38], [-20, 10.9, 5.22], [-14, 10.9, 5.14], [-8, 10.9, 5.05], [-2, 10.9, 4.98], [4, 10.9, 4.98], [10, 10.9, 4.88], [15.5, 10.8, 4.78]], PALES2 = [[17.2, 10.8, 4.76], [23, 10.7, 4.72], [29, 10.6, 4.6], [35, 10.4, 4.48], [38.5, 10.3, 4.47]];
const post = (m, u, o, y, h = 1.25) => block(m, B, u - 0.07, u + 0.07, o - 0.07, o + 0.07, y, y + h, of('boards', 0xd2d0c8), { c: 0.015, back: true });
const pales = (m) => cleftPales(m, B, PALES, { seed: 4 }), pales2 = (m) => { cleftPales(m, B, PALES2, { seed: 9 }); if (m.level > 1) { post(m, 15.7, 10.8, 4.7); post(m, 17.0, 10.8, 4.7); } };

// The boat yard: one great cradle beside the track with its posts and fenders, another beyond it, the trailer of tarpaulins, old tyres, and the white board on its post.
const C1 = new Frame(921.927, -1252.339, -0.7159, -0.6982), C2 = turnedAt(C1, 6.1, 10.2, -0.28), C3 = new Frame(927.8, -1259.19, 0.475, -0.88);
function yard(m) {
  boatCradle(m, C1, 4.42, { buffs: [0x37748f, 0xcfc6ae], seed: 3 }); boatCradle(m, C2, 4.45, { wide: 3.3, mast: 2.9, back: 2.6, big: [0.42, 0.24, 3.1], pads: gloss(0x5f6668, 'grey', 200), bar: 3, post: 0.045, seed: 8 }); flatTrailer(m, C3, 4.46, { wide: 1.9, long: 3.9, bar: 0, seed: 5 });
  if (m.level < 1) return; for (const [u, o, t, r] of [[40.3, 13.5, 0.5, 0.42], [39.6, 12.7, 0.9, 0.42]]) tyre(m, turnedAt(B, u, o, t), 0, 0, 4.58, r, 0.24, of('render', 0x2a2724));
  const S = turnedAt(B, 40.53, 13.57, 1.35); block(m, S, -0.05, 0.05, -0.05, 0.05, 4.5, 6.55, of('boards', 0xdedcd4), { c: 0.01, back: true }); block(m, S, -0.02, 0.5, 0.05, 0.08, 5.55, 6.5, gloss(0xe9ebec), { c: 0.005, back: true }); if (m.level > 1) { m.box(S, 0.02, 0.46, 0.08, 0.086, 5.58, 5.78, of('render', 0x3c5f94)); for (let i = 0; i < 9; i++) m.box(S, 0.05, 0.2 + 0.24 * chance(i * 3.3), 0.08, 0.084, 5.86 + i * 0.05, 5.875 + i * 0.05, of('render', 0x8b9196)); }
}
export const porthlooYard = built(yard);
export const PORTHLOO_TERRACE = { 880593803: built(house(PA, true), garden('porthlooterraceA'), pales), 880593804: built(house(PA, false)), 880593801: built(house(PB, true)), 880593802: built(house(PB, false), garden('porthlooterraceB'), pales2) };
