// Just Home and Porth, the terrace at the head of Old Grimsby's beach, Tresco: granite with a gabled wing and a small block at its left, then pebble-dash with three dormers, under one line of slates.
// Read from P1279, P1345, P1346, P1274 and P1268, with P1267, P1355 and P708 for the far side, solved together with the laser survey (photo-tools/house).
// u runs along the front from where the wing meets the stone, o out from the stone's wall to the beach. Metres over mean sea.
// Judged: the whole back (only its roof is seen, from far off), the rooms, the lower window of the stone part behind its palms. Sandy Lane, the low house joined on at the left, is not made yet.
import { ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { POINTING, lichen } from '../recipes.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { BLACK, hexes, of, on } from './seagarden.js';
import { LEAD, SILL, WHITE, doors, gloss, leaf, sash } from './oldgrimsby.js';
import own from './own.gen.js';
import { bigFlags as flags } from '../kit/ground.js';
import { gabledBlock as gabled, gabledCross as wing } from '../kit/walls.js';
import { laidStack as stack } from '../kit/chimneys.js';
import { poleParasol as parasolAt, slattedChair as teakChair, teakSet } from '../kit/furniture.js';
import { wallDish as dish } from '../kit/fittings.js';

const AT = [-656.305, -5583.905, 0.6373, -0.7706], J = 6.09, END = 14.58, O = -2.06, FOOT = 4.4;
const DASH = { look: of('render', 0x8c847a), drip: of('render', 0x6a6259) }, STONE = { tones: hexes([0xa3937d, 0x96866f, 0xb0a18b, 0x887a67, 0xa8957a, 0xb9ac98, 0x8f8272]), look: of('rubble', 0xa0907a), mortar: POINTING.tan, high: [0.17, 0.36], long: [0.22, 0.8], split: 0.5 };
const COVER = of('slate', 0x35404b), SLATE = { slate: [0x2c3743, 0x323d49, 0x28323d, 0x38434e], growth: [0x7d6a35, 0x8a743a, 0x6f6340, 0x94783a], wide: 0.3, gauge: 0.21, vary: 0.12 }, CREST = of('concrete', 0x94702f), VERGE = { look: of('concrete', 0xa89f92), high: 0.13 };
const STACKS = { look: of('render', 0x9c9382), growth: [0xa8883e, 0x96803f, 0xb5923f] }, CAP = of('concrete', 0xa09470), RED = of('concrete', 0x8f4f3c), LIME = of('slate', 0x5b6873), FLAGS = [0x9c8c7c, 0x8f8071, 0xa79887, 0x94877a].map((h) => of('concrete', h));
const RUBBLE = [0xc9b8a4, 0xbba793, 0xd6c8b6, 0xb09f8f, 0xc8ae96].map((h) => of('concrete', h)), frame = () => new Frame(...AT);

export function JUST_HOME(m) {
  const f = frame(), y = lichen({ ridge: 0.85, all: 0.07, long: 10.4, seed: 5 });
  gabled(m, f, { u0: -4.35, u1: J, ridge: [O, 11.21], front: { o: 0, eave: [0.14, 9.55] }, back: { o: -4.6, eave: [-4.73, 9.57] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: y }, crest: CREST, over: [0.05, 0.04], seed: 11, walls: {
    front: { stone: STONE, block: of('concrete', 0x9a8b76), holes: [sash(1.05, 1.9, 8.53, 9.44), sash(3.7, 4.55, 8.53, 9.44), doors(0.6, 1.75, 5.32, 7.28, WHITE, { ledge: of('concrete', 0x8f8576) }), sash(3.45, 4.45, 5.95, 7.45)], blocks: [[0.3, 2.1, 7.29, 7.62], [3.2, 4.8, 7.46, 7.78]] },
    back: { look: DASH.look, holes: [sash(-2.6, -1.8, 7.4, 8.5), sash(2.0, 2.8, 7.4, 8.5), leaf(0.2, 1.05, 5.3, 7.25), sash(3.6, 4.5, 5.9, 7.1)] }, left: { look: DASH.look, foot: 9 }, right: { look: LEAD, foot: 9.2 } } });
  // the gabled wing
  wing(m, f, { way: 1, mid: -2.03, half: 2.26, from: -2.0, to: 2.97, top: 10.9, eave: [2.36, 9.33], foot: FOOT, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.8, all: 0.34, long: 5, seed: 3 }) }, crest: CREST, barge: VERGE, over: 0.06, seed: 17, walls: { low: { look: DASH.look }, high: { look: DASH.look },
    end: { ...DASH, holes: [sash(-2.32, -1.62, 8.75, 9.67), doors(-2.7, -1.3, 5.2, 7.07, WHITE, { ledge: of('concrete', 0x8f8576) })] } } });
  // the small block at its left
  gabled(m, f, { u0: -8.0, u1: -4.35, ridge: [O, 10.45], front: { o: 0.35, eave: [0.5, 9.08] }, back: { o: -4.6, eave: [-4.75, 8.95] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.8, all: 0.1, long: 4, seed: 9 }) }, crest: CREST, over: [0.08, 0], seed: 23, walls: { front: { ...DASH, holes: [sash(-6.35, -5.55, 7.72, 8.8)] }, back: { look: DASH.look, holes: [sash(-6.6, -5.8, 7.5, 8.5)] }, left: { look: DASH.look } } });
  stack(m, f, { u0: 0.28, u1: 1.18, o0: O - 0.42, o1: O + 0.42, y0: 10.5, y1: 12.45 }, STACKS, { look: CAP, high: 0.24, hip: 0.14, over: 0.1 }, [[0.5, O, 'red'], [0.74, O, 'red'], [0.98, O, 'red']], RED, 31);
  if (m.level < 2) return; for (const [u, w, r] of [[0.16, 0.13, 1.0], [0.42, 0.14, 1.25], [0.74, 0.17, 1.6], [1.06, 0.13, 1.1], [1.3, 0.12, 0.7]]) for (const s of [1, -1]) m.flat(f, [[u - w, O + s * 0.42, 10.97], [u + w, O + s * 0.42, 10.97], [u + w * 0.5, O + s * (0.42 + r * 0.6), 10.97 - r * 0.6 * 0.74], [u - w * 0.5, O + s * (0.42 + r * 0.6), 10.97 - r * 0.6 * 0.74]], [0, s, 1.4], LIME); // lime washed down the slates from its foot
  m.pipe(f, 5.95, 0.02, FOOT + 0.6, 9.3, BLACK); m.pipe(f, -7.8, 0.37, 7, 8.9, BLACK); m.mesh.bar(f.at(2.25, 0.02, 7.6), f.at(2.25, 0.02, 9.4), 0.012, BLACK, 4); m.box(f, 0.28, 0.46, 0, 0.12, 7.0, 7.3, BLACK, { back: true, under: true }); dish(m, f, 5.5, 0, 8.82, of('render', 0x6f7377), 0.36, -0.2);
}

export function PORTH(m) {
  const f = frame(), g = lichen({ ridge: 0.3, all: 0.02, long: 8.5, seed: 2 }), ups = [[6.9, 7.75], [9.6, 10.45], [12.45, 13.3]];
  gabled(m, f, { u0: J, u1: END, ridge: [O, 11.0], front: { o: 0, eave: [0.14, 9.4] }, back: { o: -6.65, eave: [-6.79, 8.09] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: g }, crest: CREST, over: [0, 0.08], gaps: ups.map(([a, b]) => [a - 0.24, b + 0.24]), seed: 41, walls: {
    front: { ...DASH, holes: [doors(6.8, 7.85, 5.78, 7.65), sash(9.6, 10.45, 6.48, 7.6), sash(12.45, 13.27, 6.48, 7.6)], sill: 8.79 }, back: { look: DASH.look, holes: [sash(7.4, 8.2, 6.2, 7.3), leaf(9.6, 10.45, 5.3, 7.25), sash(12.2, 13.1, 6.2, 7.3)] }, right: { look: DASH.look } } });
  for (const [a, b] of ups) { m.dormer(f, 0.01, { u0: a, u1: b, y0: 8.8, y1: 9.83, peak: 0.58, into: 2.1, wide: 0.24, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.075, sill: false, ajar: false, look: of('render', 0x85888a), cheeks: of('slate', 0x757a7e), cover: COVER, foot: 0.06, trim: of('slate', 0x8a8b88), lip: 0.1, over: 0.1, eave: 0.06, deep: 0.1, ...(m.level === 2 && { ridge: CREST }) }); if (m.level > 2) ridge(m, f.across((a + b) / 2, 0, -1), -1.6, 0.13, 0, 10.53, 0.88, CREST, { r: 0.1, long: 0.45 }); if (m.level > 1) m.box(f, a - 0.06, b + 0.06, 0, 0.07, 8.74, 8.8, SILL, { under: true }); }
  stack(m, f, { u0: 5.15, u1: 6.05, o0: O - 0.46, o1: O + 0.46, y0: 10.4, y1: 12.62 }, STACKS, { look: CAP, high: 0.26, hip: 0.14, over: 0.1 }, [], RED, 37);
  if (m.level < 2) return; for (const u of [8.72, 11.5, 14.4]) m.pipe(f, u, 0.02, FOOT + 0.8, 9.2, BLACK); for (const [u, w, r] of [[5.3, 0.14, 0.9], [5.62, 0.15, 1.2], [5.9, 0.12, 0.8]]) m.flat(f, [[u - w, O + 0.46, 10.95], [u + w, O + 0.46, 10.95], [u + w * 0.5, O + 0.46 + r * 0.6, 10.95 - r * 0.44], [u - w * 0.5, O + 0.46 + r * 0.6, 10.95 - r * 0.44]], [0, 1, 1.4], LIME); { const [x, , z] = f.at(8.6, O + 0.55, 0); m.mesh.lathe({ x, z, sides: 8, rings: [[0.09, 10.5], [0.09, 10.85], [0.12, 10.86], [0.12, 10.92], [0.02, 10.94]], ...LEAD }); }
}

// Before them: flagged terraces at the doors, steps of path between clipped banks, and two lower patios behind the beach wall.
const UP = 5.27, PORTHUP = 5.72, LOW = 3.0;
export function TERRACE_GARDEN(m) {
  const f = frame(), rows = own.gardens.justhome; plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[4] > 1.5 && ['cordyline', 'roundbush', 'flax'].includes(r[0])), m.level);
  const hedge = (line, how) => clippedHedge(m.mesh, on(f, line.map(([u, o]) => [u, o]), 0).map(([x, z], i) => [x, z, line[i][2]]), { leaf: 0.85, coat: 3, tint: [0x8fa33c, 0xa6b84c, 0x788c33, 0xb9c75f], under: 0x46581f, ...how }, m.level);
  if (m.level > 0) { hedge([[4.9, 4.6, 4.9], [4.4, 7.4, 4.25]], { high: 1.15, wide: 2.9 }); hedge([[3.95, 7.9, 4.0], [3.5, 12.2, 3.0]], { high: 1.15, wide: 2.3 }); hedge([[-5.2, 11.4, 3.0], [-2.5, 8.3, 3.1]], { high: 0.92, wide: 1.25 }); }
  if (m.level < 2) return;
  flags(m, f, 0.28, 3.3, 0.05, 4.6, UP, FLAGS, { seed: 3 }); flags(m, f, -4.2, 0.28, 3.05, 5.2, UP - 0.1, FLAGS, { seed: 4 }); flags(m, f, 8.9, 13.6, 0.05, 2.9, PORTHUP, FLAGS, { seed: 5 }); flags(m, f, 6.5, 8.0, 0.05, 1.3, PORTHUP, FLAGS, { seed: 6, size: 0.75 });
  flags(m, f, -1.8, 2.5, 8.9, 12.7, LOW, FLAGS, { seed: 7 }); flags(m, f, 4.9, 11.2, 9.1, 13.0, LOW, FLAGS, { seed: 8 });
  const DOWN = [[1.3, 5.66], [4, 5.45], [6, 5.05], [7, 4.7], [8, 4.1], [8.9, LOW + 0.16]], drop = (o) => { const k = Math.max(1, DOWN.findIndex(([q]) => q >= o)), [a, p] = DOWN[k - 1], [b, q] = DOWN[k]; return p + ((q - p) * (o - a)) / (b - a); };
  for (let i = 0, o = 1.3; o < 8.85; i++) { const d = o < 6 ? 0.5 : 0.3, u = 7.25 - 0.065 * (o - 1.3) + 0.04 * Math.sin(i * 1.7), y = drop(Math.min(8.9, o + d * 0.5)); m.box(f, u - 0.36, u + 0.36, o, o + d + 0.02, y - 0.5, y, FLAGS[i % 4], { back: true }); o += d; } // the path's flags, as steps where the bank falls (P1345, P1279)
  // walls: under the clipped banks, and the one that holds the patios over the beach
  boulderWall(m, f, [[8.0, 9.0, 2.9, 3.5], [10.3, 8.9, 2.9, 3.65], [13.0, 8.7, 2.9, 3.8]], { looks: RUBBLE, side: 1, wide: 0.4, size: 0.34, seed: 2 }); boulderWall(m, f, [[-1.95, 8.95, 2.9, 3.7], [0.4, 8.9, 2.9, 3.65], [2.55, 8.9, 2.9, 3.6]], { looks: RUBBLE, side: 1, wide: 0.4, size: 0.34, seed: 4 }); boulderWall(m, f, [[2.6, 14.6, 2.0, 2.95], [3.9, 14.85, 1.7, 3.2], [6, 14.95, 1.6, 3.3], [8, 15, 1.5, 3.35], [11.2, 14.9, 1.4, 3.25], [12.1, 13.2, 1.7, 3.2], [13.2, 9.6, 2.2, 3.5]], { looks: RUBBLE, side: 1, wide: 0.5, size: 0.42, seed: 6 });
  const SCRUB = of('concrete', 0x4d5330); for (const line of [[[-2, 3.6, 4.85], [0, 3.58, 4.9], [2.6, 3.5, 4.75]], [[4.9, 3.2, 4.55], [6.3, 3.35, 4.8]], [[7.55, 3.4, 5.1], [10.3, 3.55, 5.65], [12, 3.6, 5.7], [13.8, 3.7, 5.4]]]) for (let i = 1; i < line.length; i++) { const [a, p, q] = line[i - 1], [b, r, t] = line[i]; m.flat(f, [[a, 8.8, p], [b, 8.8, r], [b, 7.3, t], [a, 7.3, q]], [0, 1, 1], SCRUB); } // the bank's shaded earth under its plants
  const EARTH = of('concrete', 0x6a6743); m.flat(f, [[2.0, 12.7, LOW - 0.02], [11.4, 12.9, LOW - 0.02], [11.2, 14.85, 3.12], [5, 14.85, 3.14], [2.6, 14.6, 2.85]], [0, 0, 1], EARTH);
  // what stands on them
  teakSet(m, f, -0.95, 0.65, 9.55, 10.6, LOW, { side: 2, ends: true }); teakSet(m, f, 6.45, 7.95, 10.35, 11.4, LOW, { side: 2 }); teakSet(m, f, 11.0, 12.5, 1.0, 1.95, PORTHUP, { side: 2 }); parasolAt(m, f, 11.75, 1.47, PORTHUP, { r: 1.35, top: 2.45 }); parasolAt(m, f, 2.9, 1.6, UP, { shut: true, top: 2.3 }); teakChair(m, f, 1.75, 0.75, UP, 0.4); teakChair(m, f, 2.3, 1.7, UP, -2.4);
  const GREY = of('render', 0x848a8c); m.box(f, 5.05, 5.62, 10.75, 12.75, LOW, LOW + 0.62, GREY, { back: true }); m.box(f, 5.02, 5.65, 10.72, 12.78, LOW + 0.62, LOW + 0.68, of('render', 0x9aa1a3), { back: true, under: true }); m.box(f, -1.1, -0.1, 3.5, 4.2, UP - 0.1, UP + 0.5, GREY, { back: true }); m.box(f, -1.13, -0.07, 3.47, 4.23, UP + 0.5, UP + 0.56, of('render', 0x9aa1a3), { back: true, under: true });
  const GREEN = of('render', 0x1d5a52), FRAME = gloss(0xb9bcb8); for (const [u, o, t] of [[9.3, 11.2, -0.12], [10.2, 10.6, -0.16]]) { const [x, , z] = f.at(u, o, 0), c = Math.cos(t), s = Math.sin(t), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), b = (...a) => m.box(g, ...a, { back: true, under: true });
    b(-0.3, 0.3, -0.35, 1.35, LOW + 0.33, LOW + 0.42, GREEN); m.flat(g, [[-0.3, -0.35, LOW + 0.42], [0.3, -0.35, LOW + 0.42], [0.3, -0.85, LOW + 1.05], [-0.3, -0.85, LOW + 1.05]], [0, 1, 1], GREEN); m.flat(g, [[-0.3, -0.43, LOW + 0.36], [0.3, -0.43, LOW + 0.36], [0.3, -0.93, LOW + 1.0], [-0.3, -0.93, LOW + 1.0]], [0, -1, -1], GREEN); for (const p of [-0.35, 0.31]) { b(p, p + 0.04, -0.5, 1.4, LOW + 0.28, LOW + 0.33, FRAME); b(p, p + 0.04, -0.3, 0.35, LOW + 0.6, LOW + 0.64, FRAME); for (const q of [-0.45, 0.3, 1.3]) b(p, p + 0.04, q, q + 0.04, LOW, LOW + (q === 0.3 ? 0.62 : 0.3), FRAME); } }
  const [x, , z] = f.at(6.65, 8.95, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.06, LOW + 0.5], [0.24, LOW + 0.6], [0.29, LOW + 0.76], [0.29, LOW + 0.8], [0.24, LOW + 0.95], [0.08, LOW + 1.02], [0.01, LOW + 1.03]], ...BLACK }); for (const t of [0, 2.09, 4.19]) m.mesh.bar([x + 0.12 * Math.cos(t), LOW + 0.58, z + 0.12 * Math.sin(t)], [x + 0.28 * Math.cos(t), LOW, z + 0.28 * Math.sin(t)], 0.012, LEAD, 5);
}
