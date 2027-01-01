// The white house on the slope behind St Mary's church, Hugh Town (OpenStreetMap 233003457): P466 from across the bay, P463 from the Garrison and P124 from the harbour, solved together within a pixel, with the laser survey.
// White render under lilac-grey slates: the main block with two slated dormers, a lower block at its north-west end with a roof light, and a small gabled wing before that. White capping runs up every gable on both its slopes.
// u runs along the front that looks south-west over the town, from the joint of the two blocks; o out. Heights are above mean sea level.
// Judged: the back and the south-east gable, which no photograph shows; how far the glazed lean-to at that end runs (P124 shows only its front corner); the wing's far side and everything below the bushes; the front's foot below 17.5 m.
import { block as stone } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { aerial, downpipe } from '../kit/fittings.js';
import { leafMound } from '../kit/planting.js';
import { glazedLean } from '../kit/porches.js';
import { vergeBed } from '../kit/roofs.js';
import { slateFacedDormer, gabledBlock } from '../kit/walls.js';
import { roundWindow } from '../kit/windows.js';

const F = new Frame(684.27, -597.08, 0.7023, 0.7119), L = 6.72, N = -3.73, FOOT = 15.2, RIDGE = [-3.6, 24.28], LOW = [-3.43, 23.54], SLOPE = 4.17 / 3.76;
const WHITE = of('render', 0xf0ece4), UPVC = gloss(0xf4f5f4), TONES = [0x74716f, 0x6c6967, 0x7e7a77, 0x656261], COVER = of('slate', 0x6f6c6a), BROWN = [0x6e625f, 0x675b58, 0x776a66, 0x60555a];
const SLATES = { slate: TONES, growth: [0x8d887c, 0x857f70], wide: 0.3, gauge: 0.21, grown: lichen({ ridge: 0.2, all: 0.06, seed: 3 }) }, HUNG = TONES.map((c) => [lin(c), 0.25]);
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const block = (m, more) => gabledBlock(m, F, { foot: FOOT, cover: COVER, slates: SLATES, crest: of('concrete', 0x77737a), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.16 }, ...more });
const capping = (m, u, side, lines) => { for (const line of lines) vergeBed(m, F, u, line, { w: 0.11, look: UPVC, side }); };

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, list = (l) => (some ? l : []);
  block(m, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: [0.16, 20.11] }, back: { o: -6.9, eave: [-7.06, 20.44] }, over: [0.2, 0.2], seed: 5, walls: {
    front: { look: WHITE, holes: list([pane(3.9, 6.15, 18.1, 19.55, [5.7], { deep: 0.4 })]) }, left: { look: WHITE }, right: { look: WHITE, holes: list([pane(-2.9, -1.9, 21.1, 22.2, [-2.4])]) },
    back: { look: WHITE, foot: 17, holes: list([pane(1.0, 2.2, 18.9, 19.9, [1.6]), pane(4.2, 5.4, 18.9, 19.9, [4.8])]) } } });
  block(m, { u0: N, u1: 0, ridge: LOW, front: { o: -0.56, eave: [-0.41, 19.97] }, back: { o: -6.3, eave: [-6.45, 19.97] }, over: [0.2, 0], seed: 9, walls: {
    front: { look: WHITE, holes: list([pane(-2.65, -1.5, 18.1, 19.3, [-2.08])]) }, back: { look: WHITE, foot: 16.5, holes: list([{ ...pane(-2.4, -1.5, 17.2, 19.2), style: 'door', leaf: 'half', ledge: undefined, step: false }]) },
    left: { look: WHITE, holes: list([pane(-3.6, -2.6, 21.05, 21.9, [], { deep: 0.25 }), pane(-2.75, -1.15, 17.35, 19.45, [-1.95], { deep: 0.2 })]) } } });
  block(m, { u0: -4.9, u1: N, ridge: [-4.95, 21.39], front: { o: -3.55, eave: [-3.4, 19.48] }, back: { o: -6.35, eave: [-6.5, 19.48] }, over: [0.18, 0], seed: 13, cover: of('slate', 0x6b5f5c), slates: { ...SLATES, slate: BROWN }, walls: { front: { look: WHITE }, back: { look: WHITE }, left: { look: WHITE, holes: list([pane(-5.25, -4.15, 18.5, 19.3)]) } } });
  capping(m, -0.165, -1, [[[0.16, 20.11], RIDGE, [-7.06, 20.44]]]); capping(m, L + 0.165, 1, [[[0.16, 20.11], RIDGE, [-7.06, 20.44]]]); capping(m, N - 0.165, -1, [[[-0.41, 19.97], LOW, [-6.45, 19.97]]]); capping(m, -5.045, -1, [[[-3.4, 19.48], [-4.95, 21.39], [-6.5, 19.48]]]);
  for (const [a, b, win, n] of [[1.1, 3.0, pane(1.45, 2.85, 21.15, 22.15, [2.08]), 21], [4.3, 6.1, pane(4.55, 5.95, 21.2, 22.15, [5.25]), 31]]) slateFacedDormer(m, f, { u0: a, u1: b, o: -0.45, y0: 20.72, y1: 22.56, slope: SLOPE, rise: 0.38, holes: [win], slates: SLATES, tones: HUNG, hung: COVER, seed: n });
  if (some) m.skylight(f, { u0: -2.0, u1: -0.9, mid: LOW[0], ridge: LOW[1], o: -0.41, y: 19.97, from: 0.4, to: 0.68, sash: gloss(0x35363a, 'grey') });
  if (some) roundWindow(m, f, 2.15, 18.78, 0, { r: 0.28, ring: 0.3, cement: WHITE, glass: gloss(0x4d5d68, 'grey') }); if (fine) { downpipe(m, f, -0.28, -0.56, 16.2, 19.85, UPVC); }
  // the chimney up the outside of the far gable, its head rounded off, and the aerial
  m.box(f, L - 0.25, 7.1, -4.05, -3.15, FOOT, 24.75, WHITE, { back: true }); if (fine) stone(m, f, L - 0.25, 7.1, -4.05, -3.15, 24.6, 25.03, WHITE, { c: 0.15, back: true }); else if (some) m.box(f, L - 0.13, 6.98, -3.93, -3.27, 24.75, 25.0, WHITE, { under: true, back: true });
  if (fine) { const [x, , z] = f.at(6.79, -3.6, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.12, 25.0], [0.1, 25.3], [0.08, 25.3], [0.07, 25.1], [0.001, 25.1]], ...of('concrete', 0xb9b2a6) }); } aerial(m, f, 1.8, -3.6, 24.28, 1.25, 1);
  // the glazed lean-to at the far end
  glazedLean(m, f.across(L, 0, 1), { u0: 0.15, u1: 3.0, out: 1.35, y0: 16.6, dwarf: 0.9, top: 20.45, low: 19.85, wall: WHITE, look: UPVC, bays: 3, foot: 15.2 });
}
// The dark red shrubs along the front, and the green ones round the north-west end.
const RED = { looks: [0x4a1c22, 0x5a2328, 0x3b161c, 0x6b2f2c].map((h) => of('render', h)), afar: [0x3a161b, 0x47201f].map((h) => of('render', h)), inside: of('render', 0x241013) };
const GREEN = { looks: [0x4c5a26, 0x3d4b21, 0x5e6a2c, 0x344220].map((h) => of('render', h)), afar: [0x45522a, 0x54602b].map((h) => of('render', h)), inside: of('render', 0x232c17) };
function garden(m) {
  const mound = (u, o, y, r, h, kind, n) => { const [x, , z] = F.at(u, o, 0); leafMound(m, [x, z, y], r, h, { ...kind, many: m.level > 2 ? 900 : 500, size: 0.1, core: 0.9, seed: n }); };
  for (const [u, o, r, h, n] of [[2.6, 1.0, 0.8, 1.5, 1], [3.8, 1.3, 0.95, 1.7, 2], [5.0, 0.9, 1.0, 1.95, 3], [6.2, 1.3, 1.1, 2.1, 4], [7.4, 1.0, 1.0, 2.0, 5]]) mound(u, o, 15.9, r, h, RED, n);
  for (const [u, o, y, r, h, n] of [[-5.9, -5.9, 16.9, 1.1, 2.5, 11], [-6.1, -4.1, 16.8, 1.1, 2.2, 12], [-5.6, -2.3, 16.6, 0.8, 1.1, 13], [-7.6, -5.2, 16.9, 1.2, 1.9, 14]]) mound(u, o, y, r, h, GREEN, n);
}
export const BEHIND_CHURCH = { 233003457: built(house, garden) };
