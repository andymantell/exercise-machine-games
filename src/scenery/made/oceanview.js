// Ocean View, Old Grimsby, Tresco: dark granite in courses with an end of cream render, both under slate with pale stacks, and a little rendered porch behind.
// Read from P1268, P1267, P708, P1355 and P1356, solved together with the laser survey (photo-tools/house).
// u runs along the front from its left end as seen from the shore, o out from it. Metres over mean sea.
// Judged: the left gable, which no photograph shows; the back's doors behind its shrubs.
import { Frame } from '../parts.js';
import { chance } from '../kit.js';
import { POINTING, lichen } from '../recipes.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { BLACK, hexes, of, on, side } from './seagarden.js';
import { SILL, doors, gloss, leaf, pane, sash } from './oldgrimsby.js';
import own from './own.gen.js';
import { bigFlags as flags } from '../kit/ground.js';
import { gabledBlock as gabled, gabledCross as wing } from '../kit/walls.js';
import { laidStack as stack } from '../kit/chimneys.js';
import { lettering } from '../kit/lettering.js';
import { poleParasol as parasolAt, teakSet } from '../kit/furniture.js';
import { wallDish as dish } from '../kit/fittings.js';

const AT = [-653.089, -5619.206, -0.7517, -0.6595], J = 10.05, END = 14.14, O = -3.54, SET = -0.73, BACK = -6.46, FOOT = 3.2, FLOOR = 3.95;
const BLUE = gloss(0x83a6c0), CREAM = of('render', 0xcabb9c), PALE = of('render', 0xd6cab2), STACK = of('render', 0xdcd3c0), BUFF = of('concrete', 0xcfa68a), CAP = of('slate', 0x6b7174), LINE = of('render', 0x9c8f74);
const DARK = { tones: hexes([0x766f64, 0x6b6459, 0x827a6e, 0x605a51, 0x7c7262, 0x8d8475, 0x70695f]), look: of('coursed', 0x7d7466), mortar: of('concrete', 0xa3916d), high: [0.15, 0.27], long: [0.24, 0.62], split: 0.3, joint: 0.011, vary: 0.3 }, HONEY = { tones: hexes([0xb9a184, 0xa99074, 0xc6b196, 0x9a8269, 0xb89871, 0xcbb9a2]), look: of('rubble', 0xb19a7e), mortar: POINTING.pale, high: [0.15, 0.34], long: [0.2, 0.75], split: 0.5 };
const LINTEL = of('concrete', 0x827a6c), NEW = of('slate', 0x626b71), OLD = of('slate', 0x565b61), CREST = of('slate', 0x4a5057);

function house(m) {
  const f = new Frame(...AT), fine = m.level > 1, blue = (a, b, c, d, more) => sash(a, b, c, d, BLUE, more);
  gabled(m, f, { u0: 0, u1: J, ridge: [O, 10.41], front: { o: 0, eave: [0.15, 8.18] }, back: { o: BACK, eave: [BACK - 0.15, 8.08] }, foot: FOOT, cover: NEW, slates: { slate: [0x626b72, 0x697279, 0x5c656c, 0x6d757a], vary: 0.1, wide: 0.3, gauge: 0.2, grown: () => 0.01 }, crest: CREST, fascia: BLUE, over: [0.1, 0.02], seed: 91, walls: {
    front: { stone: DARK, block: LINTEL, holes: [[2.1, 3.0], [4.5, 5.4], [6.95, 7.85]].map(([a, b]) => blue(a, b, 6.65, 7.9)).concat([blue(2.05, 3.22, 4.6, 5.75), blue(7.05, 7.92, 4.55, 5.8), { ...leaf(4.75, 5.5, FLOOR, 5.78, BLUE), leaf: 'glazed' }]), blocks: [[1.6, 3.7, 5.77, 6.12], [4.4, 5.9, 5.8, 6.05], [6.75, 8.25, 5.82, 6.12]] },
    back: { stone: HONEY, block: of('concrete', 0xa8937a), holes: [blue(8.39, 8.94, 6.95, 7.75), blue(5.39, 5.94, 6.3, 7.75, { style: { split: [], grid: [1, 2] } }), { ...pane(2.9, 4.2, 7.0, 7.8, BLUE), style: { split: [0.5], grid: [2, 2] }, ledge: SILL }, doors(2.85, 4.2, FLOOR - 0.1, 5.95, BLUE)], blocks: [[2.6, 4.5, 5.97, 6.25]] }, left: { stone: HONEY, verge: CAP }, right: { look: NEW, foot: 7.4, verge: of('slate', 0x6a7175) } } });
  gabled(m, f, { u0: J, u1: END, ridge: [O, 9.72], front: { o: SET, eave: [SET + 0.15, 8.06] }, back: { o: BACK, eave: [BACK - 0.15, 8.0] }, foot: FOOT, cover: OLD, slates: { slate: [0x4d5259, 0x565c62, 0x464b52, 0x5f6366], vary: 0.2, wide: 0.3, gauge: 0.2, grown: lichen({ ridge: 0.2, all: 0.06, long: 4, seed: 8 }) }, crest: CREST, fascia: BLUE, barge: { look: BLUE, high: 0.16 }, over: [0, 0.14], seed: 97, walls: {
    front: { look: CREAM, drip: LINE, lines: [6.25], holes: [blue(10.8, 11.75, 6.7, 7.72), blue(12.4, 13.3, 6.7, 7.72), blue(10.8, 11.75, 4.62, 5.85), blue(12.4, 13.35, 4.6, 5.85)] }, back: { look: PALE, drip: LINE, lines: [6.3], holes: [blue(12.39, 12.99, 6.95, 7.78), blue(10.84, 11.39, 6.95, 7.78)] }, right: { look: PALE, drip: LINE, lines: [6.2, 8.0] } } });
  m.wall(side(f, J, 1).g, (() => { const s = side(f, J, 1).s, a = Math.min(s * SET, 0), b = Math.max(s * SET, 0); return { u0: a, u1: b, y0: FOOT, top: [[a, 7.7], [b, 7.7]], look: DARK.look }; })()); // the stone's return where the render stands back
  for (const [a, b, y, s] of [[0.18, 1.0, 11.05, 101], [9.2, 10.02, 11.15, 103], [13.46, 14.14, 10.62, 107]]) stack(m, f, { u0: a, u1: b, o0: O - 0.36, o1: O + 0.36, y0: 9.4, y1: y }, { look: STACK }, { look: CAP, high: 0.06, over: 0.1 }, [[(a + b) / 2, O, a < 1 ? 'red' : 'ringed']], BUFF, s);
  // the porch behind: its door to the side
  wing(m, f, { way: -1, mid: 7.73, half: 1.17, from: BACK + 0.3, to: -10.15, top: 6.9, eave: [1.3, 6.2], foot: FOOT, cover: OLD, slates: { slate: [0x4d5259, 0x5a6066, 0x444950, 0x666a6c], grown: lichen({ ridge: 0.1, all: 0.08, seed: 4 }) }, crest: CREST, barge: { look: BLUE, high: 0.15 }, over: 0.12, seed: 111, walls: { high: { look: PALE, holes: [{ ...leaf(-7.7, -6.85, FLOOR - 0.25, 5.85, BLUE) }] }, low: { look: PALE }, end: { look: PALE, holes: [pane(7.5, 8.0, 5.0, 5.75, BLUE, { ledge: SILL })] } } });
  if (!fine) return; for (const [u, o] of [[0.08, 0.02], [END - 0.1, SET + 0.02]]) m.pipe(f, u, o, FOOT + 0.5, 7.95, BLACK); { const g = f.back(0, 0); m.pipe(g, -(J + 0.05), -BACK + 0.02, FOOT + 0.5, 7.9, BLACK); dish(m, g, -6.35, -BACK, 7.1, of('render', 0x8d8a86), 0.36, 0.5); }
  m.lamp(f, 5.02, 0, 6.17, BLACK); m.box(f, 5.66, 6.2, 0, 0.03, 5.38, 5.54, of('slate', 0x3c4147), { under: true }); if (m.level > 2) lettering(m, f, 'ocean view', { mid: 5.93, o: 0.033, y: 5.43, high: 0.062, wide: 0.45, look: of('render', 0xd8d6ce) });
}
// Before it a bed of bricks let into the lawn with a teak table, a low rubble wall on the left and clipped hedges to the shore; behind, its hidden garden of shrubs and palms.
const BRICK = [0x9a735c, 0x8a6650, 0xa98269, 0x7f5f4d].map((h) => of('concrete', h)), LOOKS = [0xa59a88, 0x958a79, 0xb3a897, 0x887e70].map((h) => of('concrete', h));
function garden(m) {
  const f = new Frame(...AT), rows = own.gardens.oceanview; plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[4] > 1.7), m.level);
  const hedge = (line, how) => clippedHedge(m.mesh, on(f, line, 3.85), { leaf: 0.9, coat: 1.9, tint: [0x54683a, 0x677d47, 0x445530, 0x7a8f54], under: 0x26301d, ...how }, m.level); if (m.level > 0) { hedge([[-0.5, 7.9], [5.4, 8.5]], { high: 0.7, wide: 0.9 }); }
  if (m.level < 2) return; const y = 3.97; m.box(f, 2.6, 9.55, 0.05, 3.75, y - 0.4, y - 0.008, m.level > 2 ? of('concrete', 0x6c5a4a) : BRICK[0], { back: true });
  if (m.level > 2) for (let i = 0, u = 2.6; u < 9.5; i++, u += 0.118) for (let j = 0, o = 0.05 - (i % 2) * 0.12; o < 3.7; j++, o += 0.24) { const a = Math.max(0.05, o), b = Math.min(3.75, o + 0.232); m.flat(f, [[u, a, y], [u + 0.108, a, y], [u + 0.108, b, y], [u, b, y]], [0, 0, 1], BRICK[Math.floor(chance(i * 3.1 + j * 7.3) * 4)]); }
  teakSet(m, f, 5.0, 7.3, 1.35, 2.35, y, { side: 3, hex: 0x8d7a68 }); parasolAt(m, f, 3.6, 2.6, y, { shut: true, top: 2.5 });
  boulderWall(m, f, [[-0.8, 0.2, 3.6, 4.75], [-0.6, 6.5, 3.6, 4.6]], { looks: LOOKS, side: -1, wide: 0.45, size: 0.36, seed: 21 });
  flags(m, f, 1.5, 5.6, -8.6, BACK - 0.05, 3.62, [0x9a9184, 0x8c8376, 0xa69d90].map((h) => of('concrete', h)), { seed: 31 }); teakSet(m, f, 2.6, 4.1, -8.2, -7.5, 3.62, { side: 1, hex: 0x9d958a });
}
export const OCEAN_VIEW = (m) => { house(m); garden(m); };
