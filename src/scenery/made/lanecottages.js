// Higher Town, St Martin's, up the lane from the phone box: the terrace of three granite houses with the low house at its end, and the white house across the lane from it.
// Read from P287 (1983: the terrace's walls, windows and garden wall from the north-east), P289 (the same view about thirty years later: slates, pots, what has grown), P710 (the terrace's south-west gable, the white house's front) and P54 (from the air: porches, glasshouse, the low house, the white house's back), solved together with the laser survey.
// A, B and C are the three houses' walls on the lane, left to right, which bend a little at each join; D the low house in C's frame; H the white house's front: u from the left as each is seen from the lane, o out of it. Heights are metres over mean sea.
// Judged: the terrace's back walls and their windows (the survey has only the roofs), the lower openings behind shrubs and glass, what the two porches are built of, the low house's ends; the white house's north-east and south-west sides.
import { brickStack, ridge } from '../kit.js';
import { laid } from '../hewn.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, mirrored, of, outward } from '../kit/basics.js';
import { blockStack, chimneyPot, drumCowl, louvredPot, pipeStem, wornStack } from '../kit/chimneys.js';
import { bentPipe } from '../kit/fittings.js';
import { grow } from '../kit/planting.js';
import { archedPorch, flatRoom, glassPorch, glazedLean } from '../kit/porches.js';
import { bargeLine, leanRoof, slatePitch } from '../kit/roofs.js';
import { endWall, gabledCross, granitePier, rubbleFace } from '../kit/walls.js';
import { boxSash, casement, sills } from '../kit/windows.js';
import { cementTopped, heapedWall, lineWall, roughWall, wornPost } from '../kit/yardwalls.js';

const A = new Frame(3035.22, -5544.51, 0.7309, -0.6825), B = new Frame(3043.26, -5552.0, 0.6924, -0.7215), C = new Frame(3050.06, -5559.15, 0.6797, -0.7335), H = new Frame(3048.21, -5545.3, -0.7812, 0.6243), box = edged(0.006);
const WHITE = gloss(0xe9eae6), BLACK = gloss(0x26282b, 'black'), GREY = gloss(0x8b9193, 'grey'), DARK = of('concrete', 0x35353a), SLAB = of('slate', 0x55565a), CEMENT = of('concrete', 0x8d8778), POT = of('concrete', 0x7b4e42), CREAM = of('render', 0xd9c48f);
// The terrace's stone: brown-grey granite in big roughly squared blocks with small ones between, the pointing flush and nearly the same colour (P710, P287).
const STONE = { tones: hexes([0x7f7769, 0x72695b, 0x8b8273, 0x776e60, 0x93897a, 0x6a6356, 0x857662]), mortar: of('concrete', 0x7b7161), far: of('rubble', 0x7c7466), lay: laid, high: [0.14, 0.42], long: [0.8, 2.3], slips: 0.9, joint: 0.022, pale: 0.1, moss: 0.05, cell: 0.08 };
const SLATES = { slate: [0x585c62, 0x62666b, 0x50545a, 0x6b6e71, 0x5c5f63], growth: [0x8b8468, 0x7c775f, 0x9a927a], vary: 0.13 }, LOWSLATES = { slate: [0x45474c, 0x4e5055, 0x3e4045, 0x54565a], growth: [0x77714f], vary: 0.13 };
const RENDER = of('render', 0xa69c8b), LIME = of('render', 0xe6e3d7), LEADED = of('concrete', 0x50535a), FELT = of('render', 0x6f7360);
const made = (how, seed) => (m) => (g, w) => (how.tones ? rubbleFace(m, g, w, how, seed) : m.wall(g, { ...w, look: how }));
const sash = (c, w, y0, y1, more) => boxSash(c - w / 2, c + w / 2, y0, y1, 2, { paint: WHITE, deep: 0.17, frame: 0.065, ...more });

// ---- The terrace. Each house: where its wall runs, gutter, ridge and where the ridge lies; the lean-to roof behind it from `off` on
const ROW = [
  { f: A, u0: -0.86, u1: 11.19, eave: 31.71, top: 33.32, mid: -2.19, off: 3.4, deep: -8.5, seed: 3, spout: BLACK, holes: [sash(2.1, 0.92, 30.4, 31.5), sash(5.15, 0.92, 30.4, 31.5), sash(8.5, 0.92, 30.4, 31.5), sash(2.0, 0.92, 28.5, 29.65), sash(5.6, 0.95, 28.65, 29.8), { u0: 7.1, u1: 8.0, y0: 27.85, y1: 29.8, style: 'door', leaf: 'boards', paint: WHITE, sill: false, deep: 0.16 }, sash(9.5, 0.95, 28.65, 29.8)] },
  { f: B, u0: 0, u1: 9.99, eave: 31.44, top: 33.19, mid: -2.16, off: 0, deep: -8.6, seed: 5, spout: WHITE, holes: [sash(3.1, 0.87, 30.2, 31.24), sash(7.25, 0.87, 30.2, 31.24), sash(3.0, 0.92, 28.7, 29.85), { u0: 4.65, u1: 5.55, y0: 27.8, y1: 29.8, style: 'door', paint: WHITE, sill: false, deep: 0.16 }, sash(7.2, 0.92, 28.6, 29.75)] },
  { f: C, u0: 0, u1: 9.1, eave: 31.27, top: 33.13, mid: -2.51, off: 0, deep: -7.9, seed: 9, spout: BLACK, boards: [[0, 1.9], [2.96, 6.82], [7.88, 9.1]], holes: [sash(2.43, 0.98, 29.98, 31.19), sash(7.35, 1.0, 29.98, 31.19), sash(2.4, 0.98, 28.1, 29.35), { u0: 4.15, u1: 5.05, y0: 27.5, y1: 29.35, style: 'door', paint: WHITE, sill: false, deep: 0.18 }, sash(7.25, 1.05, 28.1, 29.35)] }];
const k = (r) => (r.top - r.eave) / (0.14 - r.mid), at = (r, o) => r.top - k(r) * Math.abs(o - r.mid), BACK = -4.45, LOW = 30.35;
const edge = (r, u) => [...(u >= r.off ? [[r.deep, LOW - 0.06]] : []), [BACK, at(r, BACK) - 0.06], [r.mid, r.top - 0.06], [0, at(r, 0) - 0.06]];
function verge(m, r, u, way, line, deep = 0.12) { const { g, s } = outward(r.f, u, way); bargeLine(m, g, line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), 0.06, deep, DARK); }
function house(m, r) {
  const { f, u0, u1, mid, top } = r, fine = m.level > 1, back = f.back(0, 0), grown = lichen({ ridge: 0.3, all: 0.06, seed: r.seed }), glass = (c, y) => ({ u0: c - 0.45, u1: c + 0.45, y0: y, y1: y + 1, style: 'pair', paint: WHITE, frame: 0.065, deep: 0.1 });
  rubbleFace(m, f, { u0, u1, y0: 27.0, top: [[u0, at(r, 0) - 0.06], [u1, at(r, 0) - 0.06]], holes: r.holes }, STONE, r.seed);
  const a = r === ROW[0] ? u0 - 0.1 : u0, b = u1 + 0.07; slatePitch(m, f, { u0: a, u1: b, top: [mid, top], foot: [0.14, r.eave], kind: SLATES, grown, seed: r.seed, wide: 0.3, gauge: 0.2, spout: r.spout, fascia: BLACK, high: 0.1 });
  slatePitch(m, f, { u0: a, u1: b, top: [mid, top], foot: [BACK - 0.1, at(r, BACK - 0.1)], kind: SLATES, grown, seed: r.seed + 1, wide: 0.42, gauge: 0.28, spout: BLACK, trough: r.off > 0 });
  // behind: the long lean-to under the same slates, in cement render; where there is none, the house's own back wall
  const wall = (p, q, o, y, holes) => m.wall(back, { u0: -q, u1: -p, o: -o, y0: 27.4, top: [[-q, y], [-p, y]], look: RENDER, holes: mirrored(holes) }), c = (t) => r.off + (u1 - r.off) * t;
  slatePitch(m, f, { u0: Math.max(r.off - 0.08, a), u1: b, top: [BACK, at(r, BACK) + 0.02], foot: [r.deep - 0.1, LOW], kind: SLATES, grown, seed: r.seed + 2, wide: 0.42, gauge: 0.28, spout: BLACK }); wall(Math.max(r.off, u0), u1, r.deep, LOW - 0.06, [glass(c(0.22), 29.0), glass(c(0.78), 29.0), { u0: c(0.5) - 0.45, u1: c(0.5) + 0.45, y0: 28.3, y1: 30.1, style: 'door', paint: WHITE, sill: false, deep: 0.1 }]);
  if (r.off) { wall(u0, r.off, BACK, at(r, BACK) - 0.06, [glass(1.2, 30.3), glass(1.2, 28.9)]); endWall(m, f, r.off, -1, [[r.deep, LOW - 0.06], [BACK, at(r, BACK) - 0.06]], made(RENDER)(m), 27.4); }
  if (fine) { ridge(m, f, a, b, mid, top + 0.06, k(r), of('concrete', 0xa09a8c), { r: 0.12, long: 0.45 }); sills(m, f, r.holes.filter((h) => h.style !== 'door'), SLAB, 0.1); }
  for (const [p, q] of r.boards ?? []) if (m.level > 0.5) m.box(f, p, q, 0, 0.05, r.eave - 0.23, r.eave - 0.08, gloss(0xc6c8c5), { under: true });
}
function terrace(m) {
  const near = m.level > 2, fine = m.level > 1, [a, b, c] = ROW; for (const r of ROW) house(m, r);
  // the south-west gable, and the steps where one roof stands over the next
  endWall(m, A, a.u0, -1, edge(a, a.u0), made({ ...STONE, high: [0.24, 0.52], cell: 0.065 }, 13)(m), 27.0); verge(m, a, a.u0 - 0.04, -1, [[BACK - 0.1, at(a, BACK - 0.1)], [a.mid, a.top], [0.14, a.eave]]);
  for (const [r, n] of [[a, b], [b, c]]) { endWall(m, r.f, r.u1, 1, edge(r, r.u1), made(SLAB)(m), 29.4); verge(m, r, r.u1 + 0.02, 1, [[r.deep - 0.1, LOW], [BACK, at(r, BACK)], [r.mid, r.top], [0.14, r.eave]], 0.2); void n; }
  endWall(m, C, c.u1, 1, edge(c, c.u1), made({ ...STONE, cell: 0.11 }, 17)(m), 27.0); verge(m, c, c.u1 + 0.02, 1, [[c.deep - 0.1, LOW], [BACK, at(c, BACK)], [c.mid, c.top], [0.14, c.eave]]);
  // chimneys: a cement block on the gable, a rendered one with two red pots on the first join, brick on the second
  wornStack(m, A, [-0.72, 0.12, -2.6, -1.78, 32.6, 34.05], { look: of('concrete', 0x77736b), skirt: 33.15, pots: [[-0.3, a.mid, 0.5]], clay: of('concrete', 0x3f3a37) });
  wornStack(m, B, [0.1, 1.02, -2.62, -1.7, 32.5, 34.05], { look: of('concrete', 0x8a8478), skirt: 33.1, pots: [[0.36, b.mid, 0.45], [0.76, b.mid, 0.4]], clay: POT, slump: 0.05 });
  brickStack(m, C, { u: 0.36, o: c.mid, y0: 32.4, y1: 34.22, w: 0.72, l: 0.92, bricks: [0x5d3b33, 0x6b473c, 0x50322c, 0x74503f].map((h) => of('concrete', h)), mortar: of('concrete', 0x857a6c), pots: 0, foot: 0.75, footing: LEADED, seed: 5 });
  for (const o of [-0.22, 0.22]) chimneyPot(m, C, 0.36, c.mid + o, 34.24, 0.36, POT, 0.125);
  // the glasshouse along the first house's front
  glazedLean(m, A, { u0: 4.0, u1: 11.0, out: 2.35, y0: 27.95, dwarf: 0.62, top: 30.2, low: 29.5, wall: of('render', 0xb3a995), look: WHITE, bays: 9, foot: 27.0 });
  archedPorch(m, B, { u: 5.1, half: 0.95, out: 1.25, foot: 27.3, floor: 27.85, eave: 29.55, peak: 30.1, r: 0.48, spring: 29.1, wall: { stone: STONE }, rim: of('concrete', 0xa79d8a), cover: LEADED, seed: 21 });
  archedPorch(m, C, { u: 4.6, half: 1.0, out: 1.25, foot: 27.0, floor: 27.5, eave: 29.35, peak: 29.85, r: 0.5, spring: 28.85, wall: { look: gloss(0xe6e5de) }, rim: WHITE, cover: LEADED, seed: 23 });
  if (!fine) return;
  // a grey pipe level across the gable (P710); rain pipes at the joins
  m.mesh.bar(A.at(a.u0 - 0.07, 0.3, 31.62), A.at(a.u0 - 0.07, BACK, 31.72), 0.05, GREY, near ? 12 : 6); bentPipe(m, C, [[0.12, 0.17, 31.2], [0.12, 0.06, 30.9], [0.12, 0.06, 27.6]], BLACK, 0.04);
}
// The low house at the end: a long room with two wide windows under dark slates, a second roof behind it.
function lowhouse(m) {
  const fine = m.level > 1, f = C, u0 = 9.1, u1 = 15.45, O = 1.1, E = 30.2, R = 31.35, mid = -1.1, V = [-3.1, 30.25], R2 = [-5.0, 31.0], E2 = [-7.35, 29.75], lay = (top, foot, seed, trough = true) => slatePitch(m, f, { u0, u1: u1 + 0.1, top, foot, kind: LOWSLATES, grown: lichen({ ridge: 0.2, all: 0.06, seed }), seed, wide: 0.34, gauge: 0.24, spout: BLACK, trough });
  const wide = (a, b) => ({ u0: a, u1: b, y0: 28.15, y1: 29.5, style: { split: [0.5], vent: [0.62, 0.62] }, make: 'casement', paint: WHITE, frame: 0.08, deep: 0.08, ajar: false }); const wall = { u0, u1, o: O, y0: 26.9, top: [[u0, E - 0.06], [u1, E - 0.06]], holes: [wide(9.75, 12.15), wide(12.7, 15.1)] };
  rubbleFace(m, f, wall, { ...STONE, cell: 0.1 }, 31); lay([mid, R], [O + 0.15, E], 41); lay([mid, R], V, 43, false); lay(R2, V, 45, false); lay(R2, E2, 47);
  endWall(m, f, u1, 1, [[-7.2, 29.72], [-5, R2[1] - 0.06], [-3.1, V[1] - 0.06], [mid, R - 0.06], [O, E]], made(RENDER)(m), 26.9); endWall(m, f, u0 + 0.01, -1, [[mid, R - 0.06], [O, E]].map((p, i) => (i ? p : [0, 30.72])), made(RENDER)(m), 27);
  m.wall(f.back(0, 0), { u0: -u1, u1: -u0, o: 7.2, y0: 27.2, top: [[-u1, 29.7], [-u0, 29.7]], look: RENDER, holes: [{ u0: -13.6, u1: -12.6, y0: 28.5, y1: 29.5, style: 'pair', paint: WHITE, deep: 0.1 }] }); if (fine) { ridge(m, f, u0, u1 + 0.1, mid, R + 0.06, 0.5, DARK, { r: 0.1, long: 0.45 }); ridge(m, f, u0, u1 + 0.1, R2[0], R2[1] + 0.06, 0.4, DARK, { r: 0.1, long: 0.45 }); }
}

// ---- The white house
const W = { L: 9.95, eave: 31.34, top: 33.3, mid: -2.69, back: -5.38, foot: 27.0 }, slope = (o) => W.top - ((W.top - W.eave) * Math.abs(o - W.mid)) / (0.14 - W.mid);
const PLASTIC = (u0, u1, y0, y1, vent = 0.56) => casement(u0, u1, y0, y1, { split: [], vent: [vent] }, { paint: WHITE, deep: 0.2, frame: 0.07, ajar: true });
function whitehouse(m) {
  const f = H, near = m.level > 2, fine = m.level > 1, grown = lichen({ ridge: 0.12, all: 0.05, seed: 7 }), holes = [PLASTIC(2.55, 3.47, 29.87, 31.12), PLASTIC(4.42, 5.25, 29.87, 31.12), PLASTIC(6.9, 7.85, 29.87, 31.12), PLASTIC(6.9, 7.85, 28.0, 29.15, 0.52), { u0: 4.65, u1: 5.5, y0: 28.05, y1: 29.95 - 0.1, style: 'door', paint: WHITE, sill: false, deep: 0.15 }], ends = [[W.back, slope(W.back) - 0.06], [W.mid, W.top - 0.06], [0, slope(0) - 0.06]];
  m.wall(f, { u0: 0, u1: W.L, y0: W.foot, top: [[0, slope(0) - 0.06], [W.L, slope(0) - 0.06]], look: LIME, holes }); m.wall(f.back(0, 0), { u0: -W.L, u1: 0, o: -W.back, y0: W.foot, top: [[-W.L, slope(W.back) - 0.06], [0, slope(W.back) - 0.06]], look: LIME }); for (const [u, way] of [[0, -1], [W.L, 1]]) endWall(m, f, u, way, ends, made(LIME)(m), W.foot);
  for (const s of [1, -1]) slatePitch(m, f, { u0: -0.06, u1: W.L + 0.06, top: [W.mid, W.top], foot: [s > 0 ? 0.14 : W.back - 0.14, s > 0 ? W.eave : slope(W.back - 0.14)], kind: SLATES, grown, seed: 61 + s, wide: 0.3, gauge: 0.2, spout: BLACK, fascia: BLACK, high: 0.12 }); if (fine) { ridge(m, f, 0.95, W.L - 0.5, W.mid, W.top + 0.06, 0.7, of('concrete', 0xa8815c), { r: 0.11, long: 0.45 }); sills(m, f, holes.slice(0, 4), SLAB, 0.1); }
  // the chimneys, cement over stone: a double cowl on a cream pot at one end, a pot of rings at the other
  blockStack(m, f, 0.4, W.mid, 0.7, 0.66, 32.4, 33.96, of('concrete', 0x85827a)); blockStack(m, f, 0.4, W.mid, 0.52, 0.5, 33.9, 34.06, of('concrete', 0x85827a)); if (m.level >= 1) drumCowl(m, f, 0.4, W.mid, 34.05, CREAM, { look: CREAM, wide: 0.42 });
  blockStack(m, f, 9.3, W.mid, 0.62, 0.7, 32.4, 33.85, of('concrete', 0x6f6c66)); louvredPot(m, f, 9.3, W.mid, 33.84, { high: 0.62, cap: of('render', 0xb59d72) });
  glassPorch(m, f, { u: 5.1, half: 1.03, out: 1.56, foot: 27.3, sill: 28.08, eave: 29.2, peak: 29.8, posts: 4, side: 3, look: WHITE, spout: BLACK, plinth: of('concrete', 0x4c4a46) });
  if (m.level > 0.5) { pipeStem(m, f, 3.72, 0.1, 29.95, 31.15, 0.05, WHITE); pipeStem(m, f, 3.72, 0.2, 31.15, 32.05, 0.05, WHITE); } if (near) { box(m, f, 9.28, 9.62, 0, 0.02, 28.95, 29.13, of('boards', 0x7b6a3e)); bentPipe(m, f, [[9.8, 0.04, 31.2], [9.8, 0.03, 30.7]], BLACK, 0.008); }
  // behind, a wing with its gable to the garden, a low slated porch against it, and flat-roofed rooms either side (P54)
  gabledCross(m, f, { way: -1, mid: 7.0, half: 2.95, foot: W.foot, from: -4.0, to: -10.0, top: 32.85, eave: [3.1, 31.1], cover: of('slate', 0x565a5f), slates: { ...SLATES, grown, wide: 0.42, gauge: 0.28 }, crest: of('concrete', 0x8d867a), over: 0.08, spout: BLACK, seed: 71, walls: { low: { look: LIME }, high: { look: LIME }, end: { look: LIME, holes: [{ u0: 6.5, u1: 7.4, y0: 31.05, y1: 31.7, style: 'pair', paint: WHITE, deep: 0.1 }, { u0: 7.7, u1: 8.9, y0: 27.5, y1: 29.3, style: { split: [0.5] }, paint: WHITE, deep: 0.1, sill: false }] } } });
  leanRoof(m, f, 4.3, 6.5, [10.0, 30.1], [11.75, 29.25], of('slate', 0x4d5056)); { const g = f.back(0, 0), p = [[10, 30.02], [11.6, 29.25]]; m.wall(g, { u0: -6.4, u1: -4.4, o: 11.6, y0: 27, top: [[-6.4, 29.25], [-4.4, 29.25]], look: LIME, holes: [{ u0: -5.9, u1: -4.9, y0: 28.2, y1: 29.1, style: 'pair', paint: WHITE, deep: 0.08 }] }); for (const [u, way] of [[4.4, -1], [6.4, 1]]) endWall(m, f, u, way, p.map(([o, y]) => [-o, y]).reverse(), made(LIME)(m), 27); }
  flatRoom(m, f, -0.2, 3.85, 5.38, 11.2, 26.8, 30.15, LIME, [{ u0: -2.9, u1: -1.2, y0: 28.45, y1: 29.65, style: 3, paint: WHITE, deep: 0.1 }]); flatRoom(m, f, 9.9, 12.5, 5.0, 9.6, 26.9, 30.0, LIME, [{ u0: -11.9, u1: -10.9, y0: 28.4, y1: 29.5, style: 'pair', paint: WHITE, deep: 0.1 }]);
}

// ---- The gardens' walls on the lane: old rubble under a smear of cement, a square pillar where it steps up to the gate, a rounded post on the gate's far side; dark rubble under pale stones before the white house
const OLD = { tones: hexes([0x787062, 0x686154, 0x877e6f, 0x706a5d, 0x928a7c, 0x5f594d]), look: of('coursed', 0x757063), mortar: of('concrete', 0x857d6f), high: [0.11, 0.26], long: [0.15, 0.5], rag: 0.05, joint: 0.016, swell: 0.014, rough: 0.01, split: 0.35, vary: 0.24 }, DIM = { ...OLD, tones: hexes([0x59544b, 0x4b473f, 0x68625a, 0x524d46, 0x726b60]), look: of('coursed', 0x58534a), mortar: of('concrete', 0x3f3b34) };
function walls(m) {
  cementTopped(m, C, [[18.4, 7.1], [15.2, 6.85], [11.9, 6.5], [10.0, 6.1]], { foot: 26.1, top: [26.85, 27.0, 27.3, 27.42], wide: 0.45, how: { ...OLD, high: [0.1, 0.22], rag: 0.02, joint: 0.008, rough: 0.014 }, cement: of('concrete', 0x8f887a), seed: 3 });
  granitePier(m, C, 9.55, 9.95, 5.85, 6.27, 26.5, 28.02, 5, OLD); roughWall(m, C, [[6.55, 5.72, 27.1, 28.12], [8.2, 5.95, 27.0, 28.0], [9.56, 6.2, 26.9, 27.95]], { how: OLD, seed: 7, thick: 0.42 });
  wornPost(m, C, 5.35, 5.45, 27.0, 28.22, { wide: 0.42, deep: 0.4, hex: 0x7c756a, turn: 0.1, seed: 3 }); roughWall(m, C, [[-2.5, 5.0, 27.5, 28.3], [1.0, 5.1, 27.35, 28.25], [5.15, 5.6, 27.1, 28.1]], { how: OLD, seed: 9, thick: 0.42 });
  lineWall(m, H, [[0.6, 2.75], [5.0, 2.85], [9.5, 3.15], [12.0, 3.55]], { foot: 27.1, top: [28.36, 28.26], wide: 0.42, how: DIM, cap: [0x9b978c, 0x8b877d, 0xaba79c, 0x7a766d].map((h) => of('concrete', h)), capLong: [0.2, 0.5], seed: 11 });
  // across the lane, pale boulders heaped up to the gateway, all but hidden under fuchsias (P289)
  heapedWall(m, C, [[7.6, 9.75, 26.6, 27.5], [11, 10.45, 26.45, 27.35], [14, 11.05, 26.25, 27.1], [16.6, 11.6, 25.9, 26.8], [17.6, 12.5, 25.6, 26.6]], { tones: [0x857f74, 0x7a746a, 0x8f887d, 0x6f6a60].map(lin), side: -1, wide: 0.55, size: 0.5, seed: 5, shape: { square: 0.3, rough: 0.05, cut: 0.1 } });
}
const garden = (m) => grow(m, 'lanecottages');

export const LANE_COTTAGES = { 233563885: built(terrace, lowhouse, walls, garden), 233563870: built(whitehouse) };
