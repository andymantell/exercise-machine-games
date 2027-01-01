// The white bungalow above the hedge at the Old Town turning, St Mary's (OpenStreetMap 232699463): a long roof of weathered brown slates, a tall white gable across its west end and a wide white dormer beside it.
// P1696, taken from the pavement across the road, shows all of it that stands above the hedge; the laser survey gives the roofs behind: the cross wing running far back, a small wing to the west and a second dormer at the back.
// Judged, for no photograph shows them: every wall below the eaves with its windows and doors, the back dormer's windows, the two flat-roofed corners beside the cross wing.
// The small wing is as long as P1696 has it (June 2018); by the survey and the map it has been carried on 2.1 m further west since.
// u runs along the front from west to east, o out to the road; heights are above mean sea level.
import { lichen, slated } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { gabledBlock, gabledCross } from '../kit/walls.js';
import { flatRoom } from '../kit/porches.js';
import { boxDormer, vergeBed } from '../kit/roofs.js';
import { casement, sillsAt } from '../kit/windows.js';
import { laidStack } from '../kit/chimneys.js';
import { pipeRun } from '../kit/fittings.js';

const F = new Frame(884.4, -322.8, 0.6062, -0.7953), B = F.back(0, 0), FOOT = 25.7;
const WHITE = of('render', 0xf0f1ef), TRIM = gloss(0xf1f2f1), LEAD = of('concrete', 0x777a7c), CREST = of('concrete', 0x6e6357), BUFF = of('concrete', 0xa08f76), CHEEK = of('slate', 0x3c3a3b), COVER = of('slate', 0x68635e), BARE = of('slate', 0x474344);
const RIDGE = [-4.1, 31.8], EAVE = [0.28, 27.94], REAR = [-9.25, 27.6], EAST = 15.25, W = 3.3, TOP = 31.8;
const OLD = { slate: [0x474345, 0x4c484a, 0x423f41], growth: [0x75706a, 0x7f7972, 0x69645e, 0x878179], grown: lichen({ ridge: 0.5, all: 0.42 }), wide: 0.28, gauge: 0.21, vary: 0.2 };
const pane = { deep: 0.07 }, wide = (u0, u1, y0, y1, split = [0.5]) => casement(u0, u1, y0, y1, { split }, pane);

// The front slope: pale with lichen all over, but for the slates between gable and dormer, which are bare and dark.
const bare = (u, v) => v > 1.4 + 0.3 * Math.sin(u * 2.3) && u > 5.6 && u < 8.3 - 0.25 * Math.sin(v * 3);
const weathered = (m, f, { u0, u1, top, foot, seed }) => { const front = foot[0] > top[0], grown = (u, v) => (front && bare(u + u0, v) ? 0 : Math.min(1, 0.45 + OLD.grown(u, v))); slated(m, f, { left: () => u0, right: () => u1, top, foot, ...OLD, grown, seed }); };

// The long range, its ridge along the front, with a dormer on each slope.
function range(m) {
  const fronts = [wide(8.6, 10.6, 26.55, 27.65, [1 / 3, 2 / 3]), wide(12.1, 14.1, 26.55, 27.65, [1 / 3, 2 / 3])], backs = [wide(12.9, 14.3, 26.55, 27.5), wide(9.4, 10.6, 26.55, 27.5)];
  gabledBlock(m, F, { u0: W + 0.05, u1: EAST, ridge: RIDGE, front: { o: 0, eave: EAVE }, back: { o: -9.0, eave: REAR }, over: [0, 0.12], foot: FOOT, cover: COVER, lay: weathered, crest: CREST, spout: TRIM, seed: 3, gaps: [[W + 0.05, 6.6]], walls: { front: { look: WHITE, sill: FOOT + 0.01, holes: fronts }, back: { look: WHITE, holes: backs }, right: { look: WHITE, holes: [wide(-4.9, -3.3, 29.0, 30.1), wide(-3.4, -2.2, 26.6, 27.7)] } } });
  m.box(F, 6.62, EAST + 0.12, 0, 0.22, 27.8, 27.94, TRIM, { under: true }); m.box(B, -EAST - 0.12, -7.2, 9.0, 9.2, 27.45, 27.6, TRIM, { under: true }); sillsAt(m, F, 0, fronts); sillsAt(m, B, 9.0, backs.map((w) => ({ ...w, u0: -w.u1, u1: -w.u0 })));
  const o = -1.3, lid = 30.66, K = (RIDGE[1] - EAVE[1]) / (EAVE[0] - RIDGE[0]), on = (v) => RIDGE[1] - K * (v - RIDGE[0]), light = (u0, u1) => casement(u0 - 0.06, u1 + 0.08, 29.3, 30.32, { split: [] }, { deep: 0.05, frame: 0.05 });
  if (m.level > 0.4 && m.level <= 2) m.flat(F, [[5.9, -2.9, on(-2.9) + 0.05], [7.9, -2.9, on(-2.9) + 0.05], [7.9, -0.3, on(-0.3) + 0.05], [5.9, -0.3, on(-0.3) + 0.05]], [0, K, 1], BARE); // the dark slates, from further off
  boxDormer(m, F, { u0: 8.16, u1: 14.14, o, foot: on(o), lid, slope: [RIDGE, EAVE], holes: [light(8.42, 8.96), light(9.14, 10.69), light(11.48, 11.95), light(12.18, 13.09), light(13.3, 13.83)], look: TRIM, cheeks: CHEEK, edge: TRIM, cover: LEAD, thick: 0.22, over: 0.12 });
  if (m.level > 1) { m.box(F, 8.3, 13.95, o, o + 0.07, 29.23, 29.3, TRIM, { under: true }); m.flat(F, [[8.1, o + 0.01, on(o) + 0.07], [14.2, o + 0.01, on(o) + 0.07], [14.2, o + 0.25, on(o + 0.25) + 0.06], [8.1, o + 0.25, on(o + 0.25) + 0.06]], [0, K, 1], LEAD); }
  boxDormer(m, B, { u0: -10.7, u1: -7.5, o: 6.85, foot: 29.55, lid: 30.9, slope: [[-RIDGE[0], RIDGE[1]], [-REAR[0], REAR[1]]], holes: [wide(-10.4, -9.3, 29.8, 30.7), wide(-8.9, -7.8, 29.8, 30.7)], look: TRIM, cheeks: CHEEK, edge: TRIM, cover: LEAD, thick: 0.18, over: 0.1 });
  vergeBed(m, F, EAST + 0.12, [EAVE, RIDGE, REAR], { w: 0.1, side: 1 });
  if (m.level > 1) pipeRun(m, F, [[15.05, 0.3, 27.85], [15.05, 0.06, 27.6], [15.05, 0.06, 25.9]], TRIM);
}

// The cross wing: its white gable flush with the front, its back half a little wider, a gable at the far end too.
function cross(m) {
  const gable = casement(2.42, 4.28, 28.98, 30.26, { split: [0.33] }, pane), low = wide(2.2, 4.4, 26.55, 27.75, [1 / 3, 2 / 3]), look = { cover: COVER, slates: { ...OLD, grown: lichen({ ridge: 0.3, all: 0.3 }) }, crest: CREST, spout: TRIM, foot: FOOT };
  gabledCross(m, F, { way: 1, mid: W, half: 3.3, from: -1.5, to: 0, top: TOP - 0.13, eave: [3.55, 28.2], ...look, over: 0.05, barge: { look: TRIM, high: 0.1 }, seed: 11, walls: { low: { look: WHITE }, high: { look: WHITE }, end: { look: WHITE, holes: [gable, low] } } }); sillsAt(m, F, 0, [gable, low]);
  const far = [wide(2.5, 4.1, 29.0, 30.1), wide(0.6, 2.0, 26.55, 27.65), wide(4.6, 6.0, 26.55, 27.65)];
  gabledCross(m, F, { way: -1, mid: W, half: 3.85, from: -1.35, to: -16.15, top: TOP, eave: [4.1, 27.72], ...look, barge: { look: TRIM, high: 0.16 }, seed: 17, walls: { low: { look: WHITE, holes: [wide(-5.2, -3.6, 26.55, 27.65)] }, high: { look: WHITE }, end: { look: WHITE, holes: far } } });
  m.wall(F, { u0: -0.55, u1: 0.02, o: -1.36, y0: FOOT, top: [[-0.55, 27.9], [0.02, 28.46]], look: WHITE });
  laidStack(m, F, { u0: 2.75, u1: 3.4, o0: -3.4, o1: -2.75, y0: 31.0, y1: 32.36 }, { look: BUFF }, { look: BUFF, high: 0.08, over: 0.03 }, [[3.07, -3.08, 'short']], of('concrete', 0x8b6a52), 5);
}

// The small wing at the west, with one rooflight, and the flat-roofed corners on either side of the cross wing's back.
function wing(m) {
  const mid = -8.75, top = 30.55, eave = [-6.4, 28.67], u = -2.63;
  gabledBlock(m, F, { u0: u, u1: 1.2, ridge: [mid, top], front: { o: -6.66, eave }, back: { o: -11.15, eave: [-11.4, 28.43] }, over: [0.1, 0], foot: FOOT, cover: COVER, slates: OLD, crest: CREST, fascia: TRIM, spout: TRIM, seed: 23, walls: { front: { look: WHITE, holes: [wide(-2.2, -1.0, 26.6, 27.8)] }, back: { look: WHITE }, left: { look: WHITE, holes: [wide(-9.4, -8.1, 26.6, 27.8)] } } });
  if (m.level > 1) m.skylight(F, { u0: -2.0, u1: -1.1, mid, ridge: top, o: eave[0], y: eave[1], from: 0.25, to: 0.62 });
  flatRoom(m, F, -2.62, -0.5, 11.1, 16.3, FOOT, 28.3, WHITE, [{ u0: 1.1, u1: 2.0, y0: 26.0, y1: 28.0, style: 'door', paint: TRIM }]); flatRoom(m, F, 7.1, 8.05, 11.55, 14.7, FOOT, 27.55, WHITE);
}

function bungalow(m) { range(m); cross(m); wing(m); }

export const BUS_SHELTER_BUNGALOW = { 232699463: built(bungalow) };
