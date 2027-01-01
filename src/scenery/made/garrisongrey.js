// The long grey terrace below the pale one on the Garrison slope, Porthcressa, Hugh Town: two houses under one roof line with a step (OpenStreetMap 233003456, the south one, and 992434056), and the low cream house further along the slope (763681354).
// Read from P447 (2015), P1430, P445 and P82, all from across the bay or the beach, solved together with the laser survey: the roofs' corners came within about a pixel.
// Judged, for no photograph shows them: everything that faces the bank behind, the north gable, the grey terrace's front doors and the south house's lowest windows but for two (the cream row before it hides them), how the windows are divided,
// and the whole front of the cream house below its eave. Its plan is the survey's: two halves under one ridge, the back one shifted 2.3 m to the south.
// u runs along the fronts from south to north, o out to the east; heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { eaveGutter, pipeRun } from '../kit/fittings.js';
import { looseSteps } from '../kit/metal.js';
import { uncutWalls } from '../kit/parapets.js';
import { vergeBed } from '../kit/roofs.js';
import { gabledBlock, partyWall } from '../kit/walls.js';
import { casement, doorSlab, sillsAt } from '../kit/windows.js';
import { concretePostFence } from '../kit/yardwalls.js';

const A = new Frame(132.714, -456.226, -0.30874, -0.95115), C = new Frame(143.674, -486.951, -0.11142, -0.99377);
const WHITE = gloss(0xf1f2f0), SILL = of('render', 0xece6dc), PIPE = gloss(0x77726c, 'grey'), BOARD = gloss(0x8f8a84, 'grey'), SPOUT = gloss(0x4c4a48, 'grey'), STACK = of('render', 0xc4b8a6), CAP = of('concrete', 0xa79d8c), CEMENT = of('concrete', 0xc2b6a2), CREST = of('concrete', 0x6d6055);
const tiles = (seed, ridge, all) => ({ slate: [0x5f564f, 0x695f58, 0x564d48, 0x71665c], growth: [0x8d7044, 0x9a7d48, 0x7d6a48], grown: lichen({ ridge, all, seed }), wide: 0.25, gauge: 0.19, vary: 0.2 });
const light = (u0, u1, y0, y1, split = [0.5], vent = [0, 0.72]) => casement(u0, u1, y0, y1, { split, vent }), one = (u0, u1, y0, y1) => light(u0, u1, y0, y1, [], [0]);
const door = (u0, u1, y0, paint) => ({ u0, u1, y0, y1: y0 + 2.02, style: 'door', leaf: 'half', panes: [1, 1], paint, deep: 0.1, sill: false, step: false });
const turned = (holes) => holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 }));

// ---- the grey terrace
const MID = -3.72, BACK = -7.54, GREY = [
  { u0: 0, u1: 9.81, top: 19.64, eave: 16.89, behind: 16.84, wall: of('render', 0xcdbdb0), stack: [3.6, 21.1], floor: 12.1, seed: 31, pipe: 9.55,
    up: [light(1.8, 2.8, 15.4, 16.5), light(4.1, 5.1, 15.4, 16.5)], low: [light(1.5, 2.7, 12.95, 14.2), one(4.45, 5.05, 13.2, 14.2), light(6.9, 8.1, 12.95, 14.2)], doors: [door(3.35, 4.22, 12.12, WHITE)],
    rear: [light(1.6, 2.7, 15.1, 16.1), light(5.0, 5.7, 15.3, 16.1, [], [0]), light(7.3, 8.4, 15.1, 16.1), light(1.5, 2.9, 13.2, 14.3), light(6.9, 8.3, 13.2, 14.3)], out: [door(4.2, 5.08, 12.22, WHITE)] },
  { u0: 9.81, u1: 19.26, top: 20.03, eave: 17.24, behind: 17.68, wall: of('render', 0xe3d9c6), stack: [14.6, 21.15], floor: 12.25, seed: 34, pipe: 19.05,
    up: [light(10.8, 11.9, 15.7, 16.85), light(13.4, 14.5, 15.7, 16.85), light(16.1, 17.2, 15.7, 16.85), one(18.3, 18.82, 15.65, 16.6)], low: [light(13.2, 14.3, 13.1, 14.3), light(15.8, 17.0, 13.1, 14.3)], doors: [door(10.6, 11.48, 12.27, WHITE)],
    rear: [light(11.0, 12.1, 15.7, 16.8), one(14.2, 14.9, 15.9, 16.8), light(16.8, 17.9, 15.7, 16.8), light(11.0, 12.4, 13.4, 14.5), light(16.5, 17.9, 13.4, 14.5)], out: [door(14.1, 14.98, 12.4, WHITE)] },
];
const grey = (k) => (level) => {
  const m = uncutWalls(level), H = GREY[k], { u0, u1, top, eave, behind, wall: look, seed } = H, some = m.level > 0.5, lap = m.level <= 1 ? 0.02 : 0, front = [...H.up, ...H.low, ...H.doors], rear = [...H.rear, ...H.out], W = A.back(0, 0), south = [one(-4.65, -3.75, 15.3, 16.3), one(-4.65, -3.7, 13.05, 14.2)];
  gabledBlock(m, A, { u0: k ? u0 - lap : u0, u1: k ? u1 : u1 + lap, ridge: [MID, top], front: { o: 0, eave: [0.2, eave - 0.1] }, back: { o: BACK, eave: [BACK - 0.2, behind - 0.1] }, foot: 10.6, cover: of('slate', 0x5f564f), slates: tiles(seed, 0.35, 0.12), crest: CREST, fascia: BOARD, spout: SPOUT, seed,
    walls: { front: { look, holes: front }, back: { look, holes: rear }, left: k ? { look, foot: 16, verge: CEMENT } : { look, verge: of('render', 0xe0d4c8), holes: south }, right: k ? { look } : null } });
  if (m.level <= 1) partyWall(m, A, k ? u0 : u1, k ? -1 : 1, { foot: 11.5, ridge: [MID, top], front: [0, eave], back: [BACK, behind], look });
  sillsAt(m, A, 0, [...H.up, ...H.low], SILL, 0.08);
  if (some) { sillsAt(m, W, -BACK, turned(H.rear), SILL, 0.07); if (!k) sillsAt(m, A.across(0, 0, -1), 0, south, SILL, 0.07); }
  cappedStack(m, A, { u: H.stack[0], o: MID, l: 0.55, w: 1.1, y0: top - 0.7, y1: H.stack[1], look: STACK, cap: CAP });
  if (k) vergeBed(m, A, u0 + 0.06, [[BACK - 0.2, behind - 0.1], [MID, top], [0.2, eave - 0.1]], { w: 0.14, look: CEMENT, side: -1 });
  if (some) pipeRun(m, A, [[H.pipe, 0.16, eave - 0.22], [H.pipe, 0.06, eave - 0.5], [H.pipe, 0.06, 11.4]], PIPE);
  for (const d of H.doors) { doorSlab(m, A, d.u0 - 0.15, d.u1 + 0.15, d.y0, 10.9, CAP, 0.9); if (some) looseSteps(m, A, d.u0 - 0.1, d.u1 + 0.1, 0.9, d.y0, 7, 0.17, 0.27); } if (some) for (const d of H.out) m.box(A, d.u0 - 0.1, d.u1 + 0.1, BACK - 0.9, BACK, 11.6, d.y0 - 0.01, CAP, { back: true });
  if (k) concretePostFence(m, A, [0, 1, 2].map((i) => [u0, BACK - 0.5 - i * 2.2, [11.75, 12.2, 12.9][i], [13.0, 13.45, 14.15][i]]), { seed });
};

// ---- the cream house: a front half and a back half under one ridge. Each is drawn as a block whose other slope is a hand's breadth long, so its tall wall stands just behind the ridge
const CREAM = of('render', 0xf1ebd6), R = [-6, 14.43], COVER = of('slate', 0x66605a), STUB = 0.3;
function cream(level) {
  const m = uncutWalls(level), some = m.level > 0.5, W = C.back(0, 0), slates = { ...tiles(41, 0.25, 0.1), slate: [0x67615b, 0x716a63, 0x5d5752, 0x7a736b] };
  const front = [light(1.0, 2.5, 10.95, 12.0), door(3.55, 4.43, 10.07, WHITE), light(5.3, 6.5, 10.95, 12.0), light(7.6, 9.0, 10.95, 12.0)], south = [one(-4.2, -3.6, 11.6, 12.3), one(-2.35, -1.5, 11.4, 12.3)];
  const rear = [light(-1.2, 0.2, 11.2, 12.25), door(1.6, 2.48, 10.2, WHITE), light(3.6, 4.9, 11.2, 12.25), one(6.0, 6.7, 11.5, 12.25)], high = [one(-7.5, -6.6, 13.0, 13.6)], common = { cover: COVER, slates, fascia: null, spout: null, foot: 9.4 };
  gabledBlock(m, C, { ...common, u0: 0, u1: 9.9, ridge: R, front: { o: 0, eave: [0.2, 12.1] }, back: { o: R[0] - 0.25, eave: [R[0] - STUB, R[1] - 0.14] }, crest: CREST, seed: 41, walls: { front: { look: CREAM, holes: front }, back: { look: CREAM }, left: { look: CREAM, verge: WHITE, holes: south }, right: { look: CREAM, verge: WHITE } } });
  gabledBlock(m, C, { ...common, u0: -2.3, u1: 7.5, ridge: [R[0], R[1] - 0.02], front: { o: R[0] + 0.25, eave: [R[0] + STUB, R[1] - 0.16] }, back: { o: -11.29, eave: [-11.49, 12.49] }, crest: CREST, seed: 43, walls: { front: { look: CREAM }, back: { look: CREAM, holes: rear }, left: { look: CREAM, verge: WHITE, holes: high }, right: { look: CREAM, verge: WHITE } } });
  for (const [f, a, b, o, y] of [[C, 0, 9.9, 0.15, 12.12], [W, -7.5, 2.3, 11.44, 12.5]]) { m.box(f, a, b, o - 0.12, o, y - 0.2, y - 0.03, WHITE, { under: true, back: true }); eaveGutter(m, f, a, b, o, y - 0.03, WHITE); }
  sillsAt(m, C, 0, front.filter((h) => h.style !== 'door'), SILL, 0.07); if (some) { sillsAt(m, W, 11.29, turned(rear.filter((h) => h.style !== 'door')), SILL, 0.07); sillsAt(m, C.across(0, 0, -1), 0, south, SILL, 0.07); pipeRun(m, C, [[9.65, 0.14, 11.95], [9.65, 0.06, 11.7], [9.65, 0.06, 10.0]], gloss(0xe4e2da)); }
  cappedStack(m, C, { u: 6.2, o: R[0], l: 0.5, w: 0.8, y0: 13.9, y1: 15.3, look: of('render', 0xe6dfcf), cap: CAP });
  doorSlab(m, C, 3.3, 4.7, 10.05, 9.6, CAP, 1.0);
}

export const GARRISON_GREY = { 233003456: built(grey(0)), 992434056: built(grey(1)), 763681354: built(cream) };
