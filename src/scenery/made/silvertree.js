// Silvertree, on the path behind the beach at Old Grimsby, Tresco: a long stone house under dark slates with a white gable to the south, a glazed porch before it, a wing across its south end and a long low slope of slates behind.
// Read from P87 (from the air, south) and P621 (from the water, 2008), with P377 (from the quay, 2012), solved together with the laser survey to about 2 pixels; all three show it small.
// u runs along the front from its south end, o out from it to the beach. Metres over mean sea. Trees, ground and the plants of its garden: tools/scenery/own/silvertree.json.
// Judged, not seen: downstairs at the front south of the porch, which shrubs hide; how the porch is glazed; the back, the wing's west gable and the low part on the north end, whose roofs only the survey gives. The wider of the south gable's two windows is in P87 and not in P621: it is newer, and kept.
import { block, brickStack } from '../kit.js';
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { grow, leafMound } from '../kit/planting.js';
import own from './own.gen.js';
import { gabledBlock, gabledCross, laidWall, leanBlock } from '../kit/walls.js';
import { halfDoor, hungSash, lightPane, pairDoors } from '../kit/windows.js';

export const SILVERTREE = [-692.045, -5666.792, -0.3366, -0.9416];
const FOOT = 3.1, FLOOR = 3.5, L = 13.3, O = -2.67, TOP = 10.36, BACK = -7.55, J = 3.98;
const WHITE = gloss(0xf3f3f0), BLACK = gloss(0x24272b, 'black'), LIMED = { look: of('render', 0xf1f1ee) }, LEDGE = of('slate', 0x6a6c70), PALE = of('concrete', 0xd8d6cf);
const STONE = { worn: { tones: hexes([0x8a837b, 0x837c74, 0x938a80, 0x7d756e, 0x8e8177, 0x877e77, 0x968e84, 0x86786d]), far: of('coursed', 0x857e76), mortar: of('concrete', 0x8b847a), high: [0.18, 0.36], long: [1.2, 3.0], slips: 0.35, joint: 0.012, out: 0.01, grow: 0.01, pale: 0.12, moss: 0.02, cell: 0.1, fit: true } };
const COVER = of('slate', 0x515358), SLATES = { slate: [0x505257, 0x56585d, 0x4b4d52, 0x5b5a5c, 0x535154], growth: [0x77705c, 0x857c62, 0x6b675a], wide: 0.25, gauge: 0.18, vary: 0.09 }, CREST = of('concrete', 0x5d5a54);
const grown = (long, seed) => lichen({ ridge: 0.15, all: 0.02, long, seed });
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { frame: 0.085, deep: 0.12, ledge: PALE, ...more });

function house(m) {
  const f = new Frame(...SILVERTREE), fine = m.level > 1;
  const shape = { ridge: [O, TOP], front: { o: 0, eave: [0.17, 7.98] }, foot: FOOT, cover: COVER, slates: { ...SLATES, grown: grown(L, 3) }, crest: CREST, barge: { look: of('slate', 0x4c4e53), high: 0.07 }, fascia: BLACK, spout: BLACK };
  // two lengths under one ridge: behind the first its slates stop at the wing's eave, behind the rest they run on down
  gabledBlock(m, f, { ...shape, u0: -0.1, u1: J, back: { o: -5.3, eave: [-5.48, TOP + (-5.48 - O) * 0.818] }, over: [0.03, 0], seed: 7, walls: { left: { ...LIMED, holes: [sash(-1.36, -0.7, 6.72, 7.72, { ledge: LEDGE }), lightPane(-3.08, -2.16, 6.72, 7.84, gloss(0x5d6262, 'grey'), { style: { split: [0.5] }, ledge: null })] } } });
  gabledBlock(m, f, { ...shape, u0: J, u1: L, back: { o: BACK, eave: [BACK - 0.16, TOP + (BACK - 0.16 - O) * 0.818] }, over: [0, 0.06], seed: 8, walls: { right: STONE, back: { ...LIMED, holes: [lightPane(5.6, 6.6, 4.6, 5.5, WHITE, { style: { split: [0.5] } }), halfDoor(8.0, 8.85, FLOOR, 5.5, WHITE), lightPane(10.1, 11.1, 4.6, 5.5, WHITE, { style: { split: [0.5] } })] } } });
  laidWall(m, f, { u0: -0.1, u1: L, y0: FOOT, top: [[-0.1, 8.04], [L, 8.04]] }, { ...STONE, holes: [sash(2.2, 2.98, 6.85, 7.72), sash(4.84, 5.6, 6.9, 7.74), sash(7.22, 8.06, 6.78, 7.74), sash(9.35, 10.2, 6.78, 7.74), sash(11.58, 12.44, 6.78, 7.74), pairDoors(11.4, 12.62, FLOOR, 5.42, WHITE)] }, 1, 7);
  // the wing across its south end: one white wall runs on from the gable past a pipe, its gutter meeting the gable's edge
  gabledCross(m, f, { way: -1, mid: 2.0, half: 1.98, from: -5.35, to: -8.5, top: 10.14, eave: [2.06, 8.02], foot: FOOT, cover: COVER, slates: { ...SLATES, grown: grown(6, 5) }, crest: CREST, barge: { look: of('slate', 0x4c4e53), high: 0.07 }, fascia: BLACK, spout: BLACK, over: 0.05, seed: 19, walls: { low: LIMED, high: LIMED, end: { ...LIMED, holes: [sash(1.55, 2.4, 6.7, 7.75, { ledge: LEDGE }), sash(1.45, 2.5, 4.4, 5.6, { ledge: LEDGE })] } } });
  gabledCross(m, f, { way: -1, mid: 2.0, half: 1.9, from: O, to: -5.35, top: 10.14, eave: [1.95, 8.13], foot: FOOT, cover: COVER, slates: { ...SLATES, grown: grown(3, 6) }, crest: CREST, fascia: BLACK, spout: null, over: 0, seed: 23, walls: {} });
  // the porch: slates down to low stone walls, all glass above them, its gable to the beach glazed to the point
  gabledCross(m, f, { way: 1, mid: 5.03, half: 0.98, from: 0, to: 1.55, top: 6.5, eave: [1.12, 5.24], foot: FOOT, cover: COVER, slates: { ...SLATES, grown: grown(1.6, 8) }, crest: CREST, barge: { look: WHITE, high: 0.12 }, over: 0.07, fascia: WHITE, spout: null, seed: 29, walls: { low: { ...STONE, holes: [lightPane(0.18, 1.4, 4.35, 5.16, WHITE, { style: { split: [0.5] }, ledge: PALE })] }, high: { ...STONE, holes: [lightPane(0.18, 1.4, 4.35, 5.16, WHITE, { style: { split: [0.5] }, ledge: PALE })] }, end: { look: of('render', 0xecece8), holes: [{ ...pairDoors(4.22, 5.84, FLOOR, 5.28, WHITE), style: { split: [0.3, 0.7], grid: [1, 2] } }, lightPane(4.58, 5.48, 5.38, 5.82, WHITE, { ledge: null, style: { split: [0.5] } })] } } });
  // the low part on the north end
  { const { g, s } = outward(f, L, 1), a = Math.min(s * -3.5, s * -7.5), b = Math.max(s * -3.5, s * -7.5); leanBlock(m, g, { u0: a, u1: b, o0: 0, o1: 1.35, top: [0, 7.3], foot: [1.48, 6.3], base: FOOT, slates: { ...SLATES, grown: grown(4, 9) }, spout: BLACK, over: [0.05, 0.05], seed: 37, walls: { left: STONE, right: STONE, long: { ...STONE, holes: [lightPane((a + b) / 2 - 0.4, (a + b) / 2 + 0.4, 4.6, 5.5, WHITE)] } } }); }
  brickStack(m, f, { u: 6.0, o: O + 0.12, y0: 9.9, y1: 11.02, w: 0.62, l: 0.72, bricks: BRICKS, mortar: of('concrete', 0x9b8270), pots: 0, seed: 4 });
  if (!fine) return;
  m.pipe(f, 13.05, 0.03, FOOT, 7.85, BLACK); { const { g, s } = outward(f, 0.02, -1); m.pipe(g, s * -5.52, 0.03, FOOT, 7.85, of('render', 0xc9cac8)); }
  block(m, f, 11.2, 12.8, 0, 0.75, FOOT, FLOOR - 0.02, PALE, { back: true, c: 0.02 }); block(m, f, 4.1, 5.96, 1.55, 2.1, FOOT, FLOOR - 0.02, PALE, { back: true, c: 0.02 });
}
const BRICKS = [0x8c6a58, 0x7f5f50, 0x987563, 0x75584c, 0x886656].map((h) => of('concrete', h));

// The bed above the beach path in purple flower: plant by plant close to, from further off a row of low mounds.
const LEAFY = [0x5f7038, 0x6f7f42, 0x8a3f86].map((h) => of('render', h)), BLOOM = [0x93307f, 0xa33f92, 0xc07ab4].map((h) => of('render', h));
const MIXED = [0x76516a, 0x84607a, 0x64703f].map((h) => of('render', h)); // flowers and leaves together, as the eye mixes them from afar
function garden(m) {
  if (m.level > 2) { grow(m, 'silvertree'); return; } if (m.level > 1) { plant(m.mesh, own.gardens.silvertree.filter(([kind], i) => !/harestail|longgrass/.test(kind) && i % 3), m.level); return; } // the dry grass close to only
  const f = new Frame(...SILVERTREE); for (let i = 0; i < 6; i++) { const u = 8.4 + i * 1.15, [x, , z] = f.at(u, 5.05, 0); leafMound(m, [x, z, 3.75], 0.75, 0.65, { looks: LEAFY, flowers: 0.5, flower: BLOOM, afar: MIXED, seed: i + 2 }); }
}
export const SILVERTREE_HOUSE = { 232633791: built(house, garden) };
