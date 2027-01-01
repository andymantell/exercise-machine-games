// The white house alone on the hill behind the campsite, Middle Town, St Martin's (OpenStreetMap 233562827): a square bungalow under a hipped slate roof, a tall stack against either end.
// Read from P777 (from the campsite below it, about 9 pixels to a metre), its camera solved on the roof of the laser survey to 1 pixel. u runs along the south-west front from its west corner, o out of that front. Metres over mean sea.
// Seen: the west end with its window, its door under a light and the cream stack that stands up through the eave, three windows along the south-west front, dark hips, the second stack at the far end.
// Judged: the two sides turned away from every photograph, and the low rooms behind, which have only their roofs in the survey.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { lichen } from '../recipes.js';
import { laidStack } from '../kit/chimneys.js';
import { hippedRoof } from '../kit/roofs.js';
import { laidFlank, laidWall, pentBlock } from '../kit/walls.js';
import { casement, sills } from '../kit/windows.js';

const D = new Frame(2294.1, -5910.2, 0.8271, 0.5621), WHITE = gloss(0xefeeea), BLACK = gloss(0x2c2e33, 'black'), LIME = of('limewash', 0xe9ebe9), STACK = { look: of('render', 0x87837b), stain: { marks: [0x80796a, 0x948c7b], much: 0.25, cell: 0.1 } }, CAP = of('concrete', 0x77746c), CLAY = of('render', 0x7d5b4c), DARK = gloss(0x49525c, 'grey');
const win = (u0, u1, y0, y1, split = [0.5]) => casement(u0, u1, y0, y1, { split }, { paint: WHITE, frame: 0.07, deep: 0.14, sill: false }), door = (u0, u1) => ({ u0, u1, y0: 28.4, y1: 30.4, style: 'door', leaf: 'half', paint: DARK, frame: WHITE, deep: 0.14, sill: false, step: false });
const [U0, U1, O0, O1, FOOT, HEAD] = [0.6, 12.6, -0.6, -8.95, 27.4, 30.62];
function house(m) {
  const some = (list) => (m.level > 0.5 ? list : []), w = { look: LIME }, front = some([win(2.4, 3.5, 29.25, 30.35), win(6.85, 7.95, 29.25, 30.35), win(11.0, 12.1, 29.25, 30.35)]), west = some([win(-8.1, -7.4, 29.3, 30.4, []), door(-2.2, -1.45)]);
  laidWall(m, D, { u0: U0, u1: U1, o: O0, y0: FOOT, top: [[U0, HEAD], [U1, HEAD]] }, { ...w, holes: front }, 1, 3);
  laidWall(m, D.back(0, 0), { u0: -U1, u1: -U0, o: -O1, y0: FOOT, top: [[-U1, HEAD], [-U0, HEAD]] }, { ...w, holes: some([win(-3.4, -2.4, 29.3, 30.35), win(-7.0, -6.0, 29.3, 30.35)]) }, 1, 5);
  laidFlank(m, D, U0, -1, { o0: O1, o1: O0, y0: FOOT, top: HEAD }, { ...w, holes: west }, 7); laidFlank(m, D, U1, 1, { o0: O1, o1: O0, y0: FOOT, top: HEAD }, { ...w, holes: some([win(-7.9, -6.9, 29.35, 30.4), win(-2.6, -1.6, 29.35, 30.4)]) }, 9);
  hippedRoof(m, D, { u0: U0, u1: U1, o0: O0, o1: O1, R: [[5.0, -4.78], [8.4, -4.78]], top: 33.72, eave: 30.66, over: 0.32, slate: [0x6f747d, 0x697079, 0x767b83, 0x646a73], growth: [0x86877c, 0x7c7d72], grown: lichen({ ridge: 0.1, all: 0.05, long: 12, seed: 5 }), wide: 0.3, gauge: 0.22, fascia: BLACK, hips: of('concrete', 0x504a4d), seed: 11 });
  if (m.level > 1) sills(m, D, front, WHITE, O0 + 0.06);
  // a stack against either end, standing up through the eave
  laidStack(m, D, { u0: 0.35, u1: 1.0, o0: -5.72, o1: -5.08, y0: 30.3, y1: 33.55 }, STACK, { look: CAP, high: 0.1, over: 0.05 }, [[0.67, -5.4, 'short']], CLAY, 13); laidStack(m, D, { u0: 12.15, u1: 12.8, o0: -3.75, o1: -3.1, y0: 30.3, y1: 33.35 }, STACK, { look: CAP, high: 0.1, over: 0.05 }, [[12.47, -3.42, 'short']], CLAY, 17);
  // the low rooms behind
  const low = { cover: of('sheet', 0x8d9297), verge: WHITE, deep: 0.14, foot: 27.8 };
  pentBlock(m, D, { ...low, u0: 10.6, u1: 12.6, high: [O1, 30.55], low: [-11.4, 30.25], over: [0, 0.1, 0, 0.12], walls: { back: w, right: w }, seed: 19 }); pentBlock(m, D, { ...low, u0: 8.3, u1: 10.6, high: [O1, 30.5], low: [-13.1, 30.0], over: [0.1, 0.05, 0, 0.12], walls: { back: { ...w, holes: some([win(9.0, 9.8, 29.0, 29.8, [])]) }, left: { ...w, holes: some([door(-10.9, -10.1)]) }, right: w }, seed: 23 });
}
export const HILL_ALONE = { 233562827: built(house) };
