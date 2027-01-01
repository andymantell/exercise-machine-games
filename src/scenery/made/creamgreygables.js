// Two houses side by side below the Garrison wall, Hugh Town, above the pairs of pale houses: the cream one with three big windows under its wide gable (OpenStreetMap 233004741) and the grey gabled one to the south of it (233004418); with five small outlines round the cream one (992434081 to 992434085).
// Read from P444, P447 and P442 (2015), P445 (a very long lens from Town Beach: the cream house's sills, cellar windows and north side), P1430 (the cellar wall bare of its hedge) and P210; six cameras solved together with the laser survey, most corners within a pixel.
// Judged, for no photograph shows them: both houses' backs, the cream house's south window, how its north wall lies under the creeper, the grey house's door and what stands in its recess, and the low range behind the grey house below its surveyed roof.
// C: the cream house, G: the grey one; in each u runs along the front from south to north and o out to the east. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { pipeRun } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { ivyCoat, leafMound } from '../kit/planting.js';
import { hippedRoof } from '../kit/roofs.js';
import { gabledCross, laidFlank, laidWall, pentBlock } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';

const C = new Frame(99.375, -545.129, 0.04074, -0.99917), G = new Frame(97.27, -525.524, -0.0035, -1);
const WHITE = gloss(0xf1f0ec), SILL = of('render', 0xeeebe2), DARK = gloss(0x3a3a3c, 'grey'), SPOUT = gloss(0xd9d2c4), CREST = of('concrete', 0x6f665a);
const light = (u0, u1, y0, y1, split = [], vent = [0], more) => casement(u0, u1, y0, y1, { split, vent }, more);
const door = (u0, u1, y0, y1, paint, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, panes: [1, 1], paint, deep: 0.1, sill: false, step: false });

// ---- the cream house: one floor on the bank's level behind, a cellar floor under its front
const CREAM = of('render', 0xddcfb3), APRICOT = of('render', 0xd8bd93), LID = of('concrete', 0xb9ac93), BLUE = gloss(0xb4c0cf, 'grey'), WARM = { slate: [0x504841, 0x574f47, 0x49423c, 0x5c544a], growth: [0x706244, 0x685c40, 0x76684c], vary: 0.18 };
const FRONT = -0.46, REAR = -9.6, MID = 5.25, TOP = 26.13, HALF = 5.25, EAVE = [5.38, 24.2], CELLAR = 17.2, GROUND = 20.2;
const WING = { mid: 10.95, half: 3.05, top: 24.7, eave: [3.2, 23.35], from: -12.7, to: -7.65 };

function creamHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, W = C.back(0, 0), slates = (seed, ridge = 0.25) => ({ ...WARM, grown: lichen({ ridge, all: 0.07, seed }), wide: 0.27, gauge: 0.2 });
  // three windows of a broad pane between two narrow ones, all with a light over them; two low ones in the cellar
  const big = [[0.9, 3.05], [4.22, 6.38], [7.55, 9.75]].map(([a, b]) => light(a, b, 21.76, 23.55, [0.22, 0.78], [0.76, 0.76, 0.76], { frame: 0.085 })), low = [light(4.5, 6.25, 20.02, 20.5, [0.5], [0, 0]), light(9.25, 10.1, 20.02, 20.45)];
  const south = [light(-8.7, -7.0, 22.0, 23.25, [0.5], [0, 0.72])];
  gabledCross(m, C, { way: 1, mid: MID, half: HALF, from: REAR, to: FRONT, top: TOP, eave: EAVE, over: 0.1, foot: CELLAR, cover: of('slate', 0x514942), slates: slates(11), crest: CREST, fascia: WHITE, spout: SPOUT, seed: 11, barge: { look: of('render', 0xe3d9c4), high: 0.12 },
    walls: { low: { look: CREAM, holes: south }, high: { look: CREAM }, end: { look: CREAM, holes: [...big, ...low] } } });
  sillsAt(m, C, FRONT, [...big, ...low], SILL, 0.09);
  // the head of the gable in a warmer colour over a thin ledge
  const y = (u, d) => TOP - d - ((TOP - EAVE[1]) / EAVE[0]) * Math.abs(u - MID), LEDGE = 24.42, reach = ((TOP - 0.13 - LEDGE) * EAVE[0]) / (TOP - EAVE[1]);
  m.flat(C, [[MID - reach, FRONT + 0.022, LEDGE], [MID + reach, FRONT + 0.022, LEDGE], [MID, FRONT + 0.022, y(MID, 0.13)]], [0, 1, 0], APRICOT); if (some) m.box(C, MID - reach, MID + reach, FRONT, FRONT + 0.05, LEDGE - 0.05, LEDGE, APRICOT, { under: true });
  if (some) pipeRun(m, C, [[-0.02, -5.0, 24.15], [-0.12, -5.0, 23.95], [-0.12, -5.0, CELLAR + 1.5]], WHITE);
  // its back gable, and the lean-to against the south end of that
  laidWall(m, W, { u0: -2 * HALF, u1: 0, o: -REAR, y0: GROUND, top: [[-2 * HALF, EAVE[1] - 0.05], [-MID, TOP - 0.06], [0, EAVE[1] - 0.05]] }, { look: CREAM });
  pentBlock(m, C, { u0: 0.02, u1: 4.5, high: [REAR, 24.0], low: [-12.1, 22.62], foot: GROUND, over: [0.08, 0.1, 0, 0.15], cover: of('slate', 0x514942), seed: 13, walls: { left: { look: CREAM }, right: { look: CREAM, holes: [door(-11.6, -10.75, 21.1, 22.55, WHITE)] }, back: { look: CREAM, holes: [light(1.4, 2.8, 21.5, 22.25, [0.5], [0, 0])] } } });
  // the wing across behind: a half gable past the house's north side, with its door and windows
  const w = WING, east = [light(10.72, 11.28, 21.85, 22.72), door(11.74, 12.5, 20.72, 22.75, BLUE), light(12.72, 13.6, 21.86, 22.86, [], [0], { frame: 0.09 })];
  gabledCross(m, C, { way: 1, ...w, over: 0.1, foot: GROUND - 0.6, cover: of('slate', 0x514942), slates: slates(17, 0.15), crest: CREST, fascia: WHITE, spout: WHITE, seed: 17, barge: { look: of('render', 0xe3d9c4), high: 0.1 },
    walls: { low: { look: CREAM, holes: [light(-11.9, -10.9, 21.9, 22.9, [0.5], [0, 0])] }, high: { look: CREAM, holes: [light(-11.3, -9.9, 21.9, 22.9, [0.5], [0, 0])] }, end: { look: CREAM, holes: east } } });
  laidWall(m, W, { u0: -(w.mid + w.half), u1: -(w.mid - w.half), o: -w.from, y0: GROUND, top: [[-(w.mid + w.half), w.eave[1]], [-w.mid, w.top - 0.06], [-(w.mid - w.half), w.eave[1]]] }, { look: CREAM, holes: [light(-11.9, -10.3, 21.9, 23.0, [0.5], [0, 0.72])] });
  sillsAt(m, C, w.to, [east[0], east[2]], SILL, 0.09);
  if (some) m.box(C, 11.6, 12.65, w.to, w.to + 0.6, 20, 20.7, LID, { under: true });
  // the tall chimney up the outside of the north wall, and a small one on the wing's ridge
  const stack = { ...CREAM, whole: true }; m.box(C, 10.45, 10.98, -3.12, -2.5, CELLAR, 24.2, stack, { under: true, back: true }); cappedStack(m, C, { u: 10.73, o: -2.81, l: 0.5, w: 0.6, y0: 23.4, y1: 27.65, look: stack, cap: LID }); cappedStack(m, C, { u: 10.9, o: -8.4, l: 0.42, w: 0.42, y0: 24.0, y1: 26.05, look: stack, cap: LID });
  creeper(m);
}
// What has grown over the whole of the north wall but its front edge (P445, P444): dark leaves, bare brown stems at its near edge
const CREEP = [0x43552f, 0x4e6138, 0x3a4a2a, 0x5a5f3b, 0x5f5138].map((c) => of('render', c));
function creeper(m) {
  const { g, s } = outward(C, 2 * HALF, 1), [a, b] = [s * -0.62, s * -7.6].sort((p, q) => p - q), spread = (u, y) => { const o = s * u, edge = Math.min((-0.5 - o) / 0.7, (24.1 - y) / 0.5); return Math.max(0, Math.min(1.5, edge * 1.4)) * (0.85 + 0.18 * Math.sin(o * 2.1 + y * 1.7)); };
  ivyCoat(m, g, { u0: a, u1: b, y0: CELLAR + 0.5, y1: 24.05, spread, deep: 0.3, looks: CREEP, shade: of('render', 0x343f29), seed: 5 });
}

// ---- the grey house: a hipped roof, a gable built forward at its south end and a small one over the window at the other
const GREY = of('render', 0xcbc1bb), TAUPE = of('render', 0xb0a298), TRIM = gloss(0xe6e0d9), FLUE = of('render', 0x8d8674), COVER = of('slate', 0x554f4a), SLATES = { slate: [0x514c48, 0x58514d, 0x4b4542, 0x5d5751], growth: [0x93723f, 0x87683e, 0x9c7c46] };
const [g0, g1, B0, B1, FOOT] = [0.3, 10.1, -1.26, -7.6, 19.3], RIDGE = 26.66, HIP = 23.64;

function greyHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, W = G.back(0, 0), slates = (seed, ridge) => ({ ...SLATES, grown: lichen({ ridge, all: 0.05, seed }), wide: 0.25, gauge: 0.19 }), head = HIP - 0.04, flat = (a, b) => [[a, head], [b, head]];
  const front = [light(4.52, 5.45, 21.35, 22.5, [0.5], [0, 0], { paint: TRIM }), door(5.74, 6.42, 20.75, 22.8, DARK, 'glazed')], rear = [light(6.0, 7.2, 21.7, 22.9, [0.5], [0, 0.72]), light(8.4, 9.3, 21.9, 22.9, [0.5], [0, 0])];
  laidWall(m, G, { u0: g0, u1: g1, o: B0, y0: FOOT, top: flat(g0, g1) }, { look: GREY, holes: front }); laidWall(m, W, { u0: -g1, u1: -g0, o: -B1, y0: GROUND, top: flat(-g1, -g0) }, { look: GREY, holes: rear.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) });
  laidFlank(m, G, g0, -1, { o0: B1, o1: B0, y0: FOOT, top: head }, { look: GREY, holes: [light(-7.1, -5.4, 21.6, 23.0, [0.5], [0.72, 0.72], { frame: 0.09 })] }); laidFlank(m, G, g1, 1, { o0: B1, o1: B0, y0: FOOT, top: head }, { look: GREY, holes: [light(-5.2, -4.1, 21.8, 22.9, [0.5], [0, 0])] });
  sillsAt(m, G, B0, [front[0]], TRIM); m.box(G, 4.45, 6.5, B0, B0 + 0.05, 22.84, 23.1, { ...TRIM, whole: true }, { under: true });
  hippedRoof(m, G, { u0: g0, u1: g1, o0: B0, o1: B1, R: [[3.28, -4.42], [6.7, -4.42]], top: RIDGE, eave: HIP, over: 0.22, ...slates(21, 0.75), fascia: TRIM, soffit: TRIM, bed: of('slate', 0x45413e), hips: of('concrete', 0x7d6c52), seed: 21 });
  // the gable built forward: pale boards up its edges, and a pale panel over a wide dark window
  const wide = light(1.36, 3.04, 21.35, 22.47, [0.5], [0, 0], { paint: TRIM });
  gabledCross(m, G, { way: 1, mid: 2.22, half: 2.1, from: -3.3, to: 0.04, top: 25.5, eave: [2.34, 23.3], over: 0.1, foot: FOOT - 0.9, cover: COVER, slates: slates(23, 0.2), crest: CREST, fascia: TRIM, spout: TRIM, seed: 23, barge: { look: TRIM, high: 0.27 }, walls: { low: { look: GREY }, high: { look: GREY }, end: { look: GREY, holes: [wide] } } });
  const e = 1.84; m.flat(G, [[2.22 - e, 0.062, 23.34], [2.22 + e, 0.062, 23.34], [2.22, 0.062, 23.34 + (e * 2.2) / 2.34]], [0, 1, 0], TAUPE);
  m.box(G, 1.2, 3.2, 0.04, 0.09, 22.49, 22.97, { ...TRIM, whole: true }, { under: true }); sillsAt(m, G, 0.04, [wide], TRIM, 0.1);
  // the little gable over the north window
  const bay = light(8.26, 9.4, 21.72, 22.97, [0.5], [0.66, 0.66], { paint: TRIM, frame: 0.12 });
  gabledCross(m, G, { way: 1, mid: 8.83, half: 0.98, from: -2.15, to: -0.95, top: 24.42, eave: [1.22, 23.24], over: 0.1, foot: FOOT - 0.3, cover: COVER, slates: slates(25, 0.1), crest: CREST, spout: null, seed: 25, barge: { look: TRIM, high: 0.2 }, walls: { low: { look: GREY }, high: { look: GREY }, end: { look: GREY, holes: [bay] } } }); sillsAt(m, G, -0.95, [bay], TRIM, 0.1);
  if (some) pipeRun(m, G, [[9.98, -1.02, 23.35], [9.98, -1.18, 23.1], [9.98, -1.18, FOOT]], TRIM);
  // a tall plain chimney against the south wall
  const flue = { ...FLUE, whole: true }; m.box(G, -0.22, 0.32, -4.38, -3.72, FOOT, 24, flue, { under: true, back: true }); cappedStack(m, G, { u: 0.05, o: -4.05, l: 0.5, w: 0.62, y0: 23.5, y1: 27.5, look: flue, cap: of('concrete', 0x8a8474) });
  // the low range behind, white-framed glass along its south side
  pentBlock(m, G, { u0: 0.1, u1: 5.0, high: [B1, 23.28], low: [-10.9, 22.72], foot: GROUND, over: [0.1, 0.1, 0, 0.15], cover: of('slate', 0x5f5a56), seed: 27, walls: { left: { look: GREY, holes: [light(-10.3, -8.0, 21.6, 22.65, [0.33, 0.67], [0, 0, 0])] }, right: { look: GREY, holes: [door(-9.6, -8.75, 20.75, 22.65, TRIM)] }, back: { look: GREY } } });
}

// ---- between the two houses: a yellow-green shrub and a copper one (P447, P444), [u, o of C, foot, across, high, leaves]
const LIME = [0x6f7428, 0x646a26, 0x7e8133, 0x565f26], COPPER = [0x4a3029, 0x55382f, 0x3e2a25, 0x5b4231];
const SHRUBS = [[-7.0, -4.9, 20, 1.5, 3.7, LIME], [-5.6, -4.1, 20, 1.0, 2.7, LIME], [-4.3, -6.3, 20.3, 1.15, 3.9, COPPER], [-3.3, -6.9, 20.4, 0.9, 2.9, COPPER]];
function shrubs(m) {
  for (const [i, [u, o, y, r, h, tones]] of SHRUBS.entries()) { const [x, , z] = C.at(u, o, 0), looks = tones.map((c) => of('render', c)); leafMound(m, [x, z, y], r, h, { looks, many: 700, size: 0.08, loose: 1.5, crown: 0.7, inside: of('render', tones[2]), afar: looks.slice(0, 3).map((l) => ({ ...l, whole: true })), seed: 41 + i * 2 }); }
}

// ---- the five small outlines the map has round the cream house. Three are hardly higher than the ground in the survey and no photograph shows them standing: a terrace in steps, and a low lid. The rest are low stores under the trees, judged but for their height
const PINK = { ...of('rubble', 0xc0a79c), whole: true }, FLAG = of('concrete', 0x8f8478), FELT = of('concrete', 0x6f6e6a), BOARD = of('boards', 0x6d6256), BOX = gloss(0xdcdad3);
function terrace(m) {
  for (const [o0, o1, y] of [[-5, -3.3, 20.66], [-3.3, -1.7, 20.14], [-1.7, 0.1, 19.58]]) { m.box(C, 13.1, 18.1, o0, o1, 17.6, y - 0.06, PINK, { back: true }); m.box(C, 13.06, 18.14, o0 - (o0 < -4 ? 0.04 : 0), o1 + 0.04, y - 0.06, y, { ...FLAG, whole: true }, { under: true, back: true }); }
  // the white box beside it (P444), what it is for unknown: a low white store with a flat lid
  m.box(C, 11.5, 12.95, -1.7, -0.5, 18.4, 21.05, { ...BOX, whole: true }, { back: true }); m.box(C, 11.44, 13.01, -1.76, -0.42, 21.05, 21.13, { ...BOX, whole: true }, { under: true, back: true });
}
const lid = (m) => { m.box(C, -3.7, -1.9, -1.2, 0.75, 18, 19.3, { ...FLAG, whole: true }, { back: true }); m.box(C, -3.76, -1.84, -1.26, 0.81, 19.3, 19.38, { ...FELT, whole: true }, { under: true, back: true }); };
const store = (u0, u1, high, low, foot, look, seed, holes) => (level) => pentBlock(uncutWalls(level), C, { u0, u1, high, low, foot, cover: FELT, seed, walls: { left: { look }, right: { look }, front: { look, holes }, back: { look } } });

export const CREAM_GREY_GABLES = { 233004741: built(creamHouse, shrubs), 233004418: built(greyHouse),
  992434084: built(terrace), 992434081: built(lid), 992434083: built(store(-7.1, -4.0, [-11.7, 23.3], [-8.55, 22.95], 20.2, CREAM, 31, [door(-5.9, -5.05, 20.85, 22.75, DARK, 'boards')])), 992434082: built(store(-3.1, -1.2, [-15.4, 25.1], [-13.0, 24.75], 22.2, BOARD, 33, [])), 992434085: built(store(16.4, 18.5, [-17.6, 24.3], [-15.05, 24.0], 21.4, BOARD, 35, [])) };
