// Two pink terraces on the Garrison slope above Porthcressa, Hugh Town: the long one high up (OpenStreetMap 232913836, its south house, and 992434069) and the pair below it with two gabled porches (992434052, south, and 992434050),
// with the pair's low wing behind and the small slated building that stands between it and the next row (992434051).
// Read from P447 (2015), P1430 and P445 from across the bay, P82 and P84 (from the air), solved together with the laser survey: the roofs' corners came within about a pixel.
// Judged, for no photograph shows them: everything that faces the bank behind, the north gables, how the windows are divided, the lower halves of the pair's ground-floor windows and the porches' doors (bushes stand before them).
// The upper terrace's lowest storey is left plain: bushes and the roofs below hide it in every photograph. The survey of 2023 shows no chimneys here; they are made as the photographs of 2015 have them.
// u runs along the fronts from south to north, o out to the east; heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { pipeRun, wallDish } from '../kit/fittings.js';
import { looseSteps } from '../kit/metal.js';
import { uncutWalls } from '../kit/parapets.js';
import { gabledPorch } from '../kit/porches.js';
import { gabledBlock, partyWall } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';
import { concretePostFence } from '../kit/yardwalls.js';

const P = new Frame(107.458, -471.167, -0.18567, -0.98261), D = new Frame(124.913, -483.314, -0.0498, -0.99876);
const WHITE = gloss(0xf1f2f0), SILL = of('render', 0xf0e6de), PIPE = gloss(0x8d8680, 'grey'), BOARD = gloss(0x8f8a84, 'grey'), SPOUT = gloss(0x4c4a48, 'grey'), CAP = of('concrete', 0xa79d8c), CREST = of('concrete', 0x75684f), PALE = of('render', 0xeaddd0);
const tiles = (seed, ridge = 0.5, all = 0.14, slate = [0x655b50, 0x6f6458, 0x5b5249, 0x786c5c]) => ({ slate, growth: [0xa08a4c, 0xb09a52, 0x8a7846], grown: lichen({ ridge, all, seed }), wide: 0.25, gauge: 0.19, vary: 0.2 });
const light = (u0, u1, y0, y1, split = [0.5], vent = [0, 0.72]) => casement(u0, u1, y0, y1, { split, vent }), one = (u0, u1, y0, y1) => light(u0, u1, y0, y1, [], [0]);
const door = (u0, u1, y0, paint = WHITE) => ({ u0, u1, y0, y1: y0 + 2, style: 'door', leaf: 'half', panes: [1, 1], paint, deep: 0.1, sill: false, step: false });
const turned = (holes) => holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })), glazed = (list) => list.filter((h) => h.style !== 'door');

// one house of a pair: `T` the pair's roof and walls, `H` the house
function half(m, f, T, H, south) {
  const { ridge: [om, top], eave, back, behind, foot } = T, { u0, u1, look, front, rear, seed } = H, lap = m.level <= 1 ? 0.02 : 0;
  gabledBlock(m, f, { u0: south ? u0 : u0 - lap, u1: south ? u1 + lap : u1, ridge: [om, top], front: { o: 0, eave: [0.2, eave - 0.1] }, back: { o: back, eave: [back - 0.2, behind - 0.1] }, foot, cover: of('slate', 0x685e52), slates: tiles(seed), crest: CREST, fascia: BOARD, spout: SPOUT, seed,
    walls: { front: { look, holes: front }, back: { look, holes: rear }, left: south ? { look: T.gable, verge: PALE } : null, right: south ? null : { look, verge: PALE } } });
  if (m.level <= 1) partyWall(m, f, south ? u1 : u0, south ? 1 : -1, { foot: foot + 1, ridge: [om, top], front: [0, eave], back: [back, behind], look });
  sillsAt(m, f, 0, glazed(front), SILL, 0.08); if (m.level > 0.5) { sillsAt(m, f.back(0, 0), -back, turned(glazed(rear)), SILL, 0.07); for (const u of H.pipes) pipeRun(m, f, [[u, 0.16, eave - 0.22], [u, 0.06, eave - 0.5], [u, 0.06, foot + 1.5]], H.pipe ?? PIPE); }
  for (const [u, y, stack] of H.stacks) cappedStack(m, f, { u, o: om, l: 0.5, w: 0.95, y0: top - 0.7, y1: y, look: of('render', stack), cap: CAP });
  if (m.level > 0.5) for (const d of rear.filter((h) => h.style === 'door')) m.box(f, d.u0 - 0.1, d.u1 + 0.1, back - 0.9, back, d.y0 - 0.6, d.y0 - 0.01, CAP, { back: true });
  if (!south) concretePostFence(m, f, [0, 1, 2].map((i) => [u0, back - 0.5 - i * 2.2, T.land[i], T.land[i] + 1.25]), { seed });
}

// ---- the long terrace
const UP = { ridge: [-3.26, 25.21], eave: 23.08, back: -6.43, behind: 22.99, foot: 15.4, land: [18.25, 18.85, 19.4], gable: of('render', 0xf0dccd) }, two = (u) => [light(u, u + 1.15, 21.5, 22.65), light(u, u + 1.15, 19.1, 20.35)];
const UPPER = [
  { u0: 0, u1: 8.07, look: of('render', 0xe2d0c3), front: [...two(1.8), ...two(5.3)], rear: [light(1.2, 2.3, 21.4, 22.4), light(5.6, 6.7, 21.4, 22.4), light(1.2, 2.5, 19.2, 20.2), door(3.6, 4.45, 18.25), light(5.5, 6.8, 19.2, 20.2)], pipes: [7.6], stacks: [[1.85, 26.3, 0xcdbfae], [8.07, 26.9, 0xcdbfae]], seed: 51 },
  { u0: 8.07, u1: 16.13, look: of('render', 0xdfc9be), front: [...two(9.7), ...two(13.1)], rear: [light(9.4, 10.5, 21.4, 22.4), light(13.8, 14.9, 21.4, 22.4), light(9.3, 10.6, 19.2, 20.2), door(11.7, 12.55, 18.25), light(13.7, 15.0, 19.2, 20.2)], pipes: [15.9], stacks: [[14.15, 26.1, 0xcdbfae]], seed: 54 },
];
const upper = (k) => (level) => half(uncutWalls(level), P, UP, UPPER[k], !k);

// ---- the pair below, with its porches
const LOW = { ridge: [-3.27, 20.13], eave: 17.52, back: -6.36, behind: 17.8, foot: 10.6, land: [12.8, 13.2, 13.75], gable: of('render', 0xe6d6cb) }, PINK = of('render', 0xe0cec5), small = (u, w = 0.95) => light(u, u + w, 16.25, 17.3), FLOOR = 12.95;
const LOWER = [
  { u0: 0, u1: 7.75, look: PINK, front: [small(1.95), small(5.55), light(0.95, 2.05, 13.95, 15.1), light(5.45, 6.5, 13.95, 15.1)], rear: [light(1.9, 3.0, 16.2, 17.2), light(5.4, 6.5, 16.2, 17.2), light(1.9, 3.1, 14.0, 15.0), door(4.0, 4.85, FLOOR), light(5.4, 6.7, 14.0, 15.0)], pipes: [6.75], pipe: gloss(0xe9e4dc), porch: 3.65, land: 12.4, stacks: [[0.25, 21.3, 0xcbbba9], [7.75, 21.0, 0xcbbba9]], seed: 61 },
  { u0: 7.75, u1: 15.51, look: PINK, front: [small(8.8), small(12.5, 0.9), light(8.3, 9.5, 13.95, 15.1), light(13.2, 14.3, 13.95, 15.1)], rear: [light(9.0, 10.1, 16.2, 17.2), light(12.7, 13.8, 16.2, 17.2), light(8.9, 10.2, 14.0, 15.0), door(10.9, 11.75, FLOOR), light(12.6, 13.8, 14.0, 15.0)], pipes: [15.25], porch: 11.35, land: 11.5, stacks: [[15.15, 20.95, 0xb39a78]], seed: 64 },
];
const lower = (k) => (level) => {
  const m = uncutWalls(level), H = LOWER[k], u = H.porch, n = Math.max(1, Math.round((FLOOR - H.land) / 0.17)); half(m, D, LOW, H, !k);
  gabledPorch(m, D, { u, half: 1.4, out: 1.6, peak: 16.1, eave: 15.0, look: PINK, cover: of('slate', 0x6a6053), tiles: of('concrete', 0x75684f), front: [door(u - 0.43, u + 0.43, FLOOR)], foot: 10.6, board: WHITE });
  m.box(D, u - 0.8, u + 0.8, 1.55, 2.5, H.land - 0.6, FLOOR - 0.01, CAP); looseSteps(m, D, u - 0.8, u + 0.8, 2.5, FLOOR, n, (FLOOR - H.land) / n, 0.28);
  if (k) return; if (m.level > 0.5) wallDish(m, D, 7.3, 0, 16.7, gloss(0x34373b, 'grey'), 0.24, -0.35);
  // the low wing behind its south end
  gabledBlock(m, D, { u0: -3.5, u1: 1.2, ridge: [-6.05, 16.55], front: { o: -4.0, eave: [-3.85, 14.95] }, back: { o: -8.1, eave: [-8.25, 14.9] }, foot: 11.6, cover: of('slate', 0x685e52), slates: tiles(67, 0.3, 0.1), crest: CREST, fascia: BOARD, spout: SPOUT, seed: 67,
    walls: { front: { look: PINK, holes: [light(-2.6, -1.4, 13.6, 14.6)] }, back: { look: PINK, holes: [light(-2.4, -1.2, 13.7, 14.6)] }, left: { look: PINK, verge: PALE, holes: [door(-6.5, -5.65, 12.6)] }, right: { look: PINK, verge: PALE } } });
};

// ---- the small building between the pair and the next row: white, with a dark roof and two dark openings to the front
function between(level) {
  const m = uncutWalls(level), look = of('render', 0xece8df), dark = [0x45464a, 0x4d4e52, 0x3e3f43, 0x55554f];
  gabledBlock(m, D, { u0: 16.95, u1: 21.05, ridge: [-4.7, 17.35], front: { o: -2.9, eave: [-2.72, 15.55] }, back: { o: -7.7, eave: [-7.88, 15.5] }, foot: 11.2, cover: of('slate', 0x4a4b4f), slates: tiles(71, 0.15, 0.06, dark), crest: of('concrete', 0x5a5956), fascia: BOARD, spout: SPOUT, seed: 71,
    walls: { front: { look, holes: [one(17.2, 17.75, 14.35, 15.3), one(18.95, 19.5, 14.35, 15.3)] }, back: { look, holes: [door(18.5, 19.35, 12.95)] }, left: { look, verge: look }, right: { look, verge: look } } });
}

export const GARRISON_PINK = { 232913836: built(upper(0)), 992434069: built(upper(1)), 992434052: built(lower(0)), 992434050: built(lower(1)), 992434051: built(between) };
