// The two houses behind the Strand's east end, Hugh Town, one outline on the map (OpenStreetMap 233007280): a granite cottage and, up against its far end, a tall cream house under a hipped roof.
// P597, P463, P124 and P131 show them over the Strand's roofs, all four cameras solved together with the laser survey within 1 pixel.
// The Strand hides everything below about 12 m, so judged: the lower windows and doors; and the far sides of the cream house and of the two flat-roofed blocks behind, whose heights are the survey's.
// u runs along the cottage's front towards the cream house, o out to the Strand; heights are above mean sea level.
import { plant } from '../garden.js';
import { gutter, pipe } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { leaningBreast, plainPot } from '../kit/chimneys.js';
import { hippedRoof } from '../kit/roofs.js';
import { gabledBlock } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';
import own from './own.gen.js';

const F = new Frame(634.154, -654.217, 0.55265, 0.83342), UPVC = gloss(0xf1f0ea), CREAM = of('render', 0xf0dfb0), GREY = of('render', 0xd3cec3), DARK = of('render', 0x22221f), FELT = of('concrete', 0x77797a), SLAB = of('concrete', 0x9a9384), BUFF = of('concrete', 0xa69a86), CLAY = of('concrete', 0xa8664a);
const STONE = { tones: [0xa08a6e, 0x94805f, 0xab9778, 0x8a7962, 0x9c8468, 0xb0a083].map(lin), look: of('coursed', 0x9d8868), mortar: of('concrete', 0x94846a), swell: 0.006 };
const OLDSLATE = { slate: [0x7c7b70, 0x848275, 0x727267, 0x8b877a, 0x777a6d], growth: [0x86856a, 0x8f8b6e, 0x7d8267], grown: lichen({ ridge: 0.2, all: 0.3, seed: 4 }), vary: 0.2, wide: 0.3, gauge: 0.22 }, DARKSLATE = { slate: [0x4a4745, 0x524e4b, 0x434140, 0x575350], growth: [0x5f594d, 0x675f4c], grown: lichen({ ridge: 0.3, all: 0.02, seed: 2 }), vary: 0.14 };
const sash = (u0, u1, y0, y1, more) => boxSash(u0, u1, y0, y1, 2, { paint: UPVC, frame: 0.08, deep: 0.1, ...more }), door = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, sill: false, deep: 0.12, step: false, ...more });

const A = 0.14, C = 8.79, D = 14.21, BACK = -5.3;
function cottage(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, list = (l) => (some ? l : []), walls = { stone: STONE }, holes = [sash(2.1, 3.1, 12.15, 13.32), sash(6.5, 7.28, 12.25, 13.32), ...list([sash(2.1, 3.1, 10.35, 11.5), sash(6.5, 7.3, 11.15, 11.85), door(4.35, 5.2, 10.2, 12.0)])];
  gabledBlock(m, f, { u0: A, u1: C, ridge: [-2.61, 15.5], front: { o: 0, eave: [0.12, 13.52] }, back: { o: BACK, eave: [BACK - 0.05, 13.52] }, foot: 8.8, over: [0.06, 0], cover: of('slate', 0x7d7b70), slates: OLDSLATE, crest: of('pantile', 0xa86348), spout: gloss(0x8f8f8a, 'grey'), seed: 4, walls: { front: { ...walls, holes }, back: { ...walls, holes: list([sash(1.5, 2.3, 12.35, 13.3), sash(4.4, 5.2, 12.35, 13.3)]) }, left: walls } });
  if (some) for (const h of holes) m.box(f, h.u0 - 0.06, h.u1 + 0.06, -0.1, 0.06, h.y0 - 0.06, h.y0, SLAB, { under: true }); if (fine) pipe(m, f, 0.66, 0, 9.8, 13.4, UPVC, 0.14);
  // the chimney up its end, cement gone pale, leaning out to the back at its foot
  const g = f.across(A, 0, -1); leaningBreast(m, g, { left: [[-4.15, 8.8], [-4.1, 12.6], [-3.12, 13.95], [-3.1, 15.78]], right: [[-1.8, 8.8], [-1.8, 12.6], [-1.82, 13.95], [-1.84, 15.78]], deep: 0.55, into: 0.25, look: GREY, lines: [14.84] }); plainPot(m, f, A - 0.2, -2.45, 15.84, { high: 0.36, look: of('concrete', 0xc9b795) });
  // two blocks behind under flat roofs, the higher one open to the lower one's roof
  const block2 = (u0, u1, o0, y0, y1, cuts) => { m.wall(f.across(u0, 0, -1), { u0: o0, u1: BACK, y0, top: [[o0, y1], [BACK, y1]], look: GREY, holes: cuts }); m.wall(f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0, top: [[-u1, y1], [-u0, y1]], look: GREY, holes: list([sash(-(u0 + u1) / 2 - 0.5, -(u0 + u1) / 2 + 0.5, y1 - 1.5, y1 - 0.5)]) }); m.wall(f.across(u1, 0, 1), { u0: -BACK, u1: -o0, y0, top: [[-BACK, y1], [-o0, y1]], look: GREY }); m.box(f, u0 - 0.1, u1 + 0.1, o0 - 0.1, BACK, y1 - 0.06, y1 + 0.16, of('concrete', 0x8b8c8a), { back: true, under: true }); m.flat(f, [[u0, o0, y1 + 0.165], [u1, o0, y1 + 0.165], [u1, BACK, y1 + 0.165], [u0, BACK, y1 + 0.165]], [0, 0, 1], FELT); };
  block2(0.4, 6.5, -9.1, 8.6, 11.95, []); block2(6.5, C, -12.6, 8.9, 13.75, [{ u0: -8.3, u1: -5.75, y0: 12.45, y1: 13.45, style: { split: [0.33, 0.67] }, make: 'casement', paint: gloss(0x3b3a37, 'grey'), frame: 0.06, deep: 0.25, sill: false, ajar: false }]);
}
function tall(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, list = (l) => (some ? l : []), O = 0.19, B = -10.62, EAVE = 16.16, FOOT = 9.6, slim = (a, b, y0, y1) => sash(a, b, y0, y1, { frame: 0.12, style: { grid: [1, 2] } });
  m.wall(f, { u0: C, u1: D, o: O, y0: FOOT, top: [[C, EAVE], [D, EAVE]], look: CREAM, holes: [slim(9.48, 10.02, 14.85, 15.96), slim(11.9, 12.5, 14.85, 15.96), sash(9.5, 9.92, 11.9, 13.28, { style: { grid: [1, 1] }, make: 'casement', frame: 0.04, paint: gloss(0x2b2a27, 'brown') }), sash(11.8, 12.36, 12.25, 13.25, { frame: 0.05, paint: gloss(0x4a4740, 'brown') })] });
  m.wall(f.across(C, 0, -1), { u0: B, u1: O, y0: FOOT, top: [[B, EAVE], [O, EAVE]], look: CREAM }); m.wall(f.across(D, 0, 1), { u0: -O, u1: -B, y0: FOOT, top: [[-O, EAVE], [-B, EAVE]], look: CREAM, holes: list([sash(1.6, 2.5, 14.5, 15.8), sash(4.6, 5.5, 14.5, 15.8), sash(7.8, 8.7, 14.5, 15.8)]) });
  m.wall(f.back(0, 0), { u0: -D, u1: -C, o: -B, y0: FOOT, top: [[-D, EAVE], [-C, EAVE]], look: CREAM, holes: list([sash(-13.1, -12.2, 14.5, 15.8), sash(-10.8, -9.9, 14.5, 15.8)]) });
  hippedRoof(m, f, { u0: C, u1: D, o0: O, o1: B, R: [[11.5, -2.8], [11.5, -7.68]], top: 18.38, eave: EAVE + 0.04, over: 0.22, ...DARKSLATE, hips: (side) => (side === 'ridge' ? of('concrete', 0x8a6a3a) : of('concrete', 0x3d3b39)), fascia: gloss(0x8d8573, 'grey'), seed: 6 });
  if (!some) m.box(f, C - 0.15, D + 0.15, B - 0.15, O + 0.15, EAVE - 0.3, EAVE + 0.02, CREAM, { back: true, under: true });
  if (some) for (const [a, b, y] of [[9.4, 10.1, 14.85], [11.82, 12.58, 14.85]]) m.box(f, a, b, O - 0.05, O + 0.05, y - 0.07, y, UPVC, { under: true });
  // a slim stack in each long wall: bare cement towards the cottage, and one on the far side with a red pot
  for (const [u0, u1, look, y] of [[C - 0.02, C + 0.4, BUFF, 17.62], [D - 0.4, D + 0.02, of('concrete', 0xb89a78), 17.72]]) { m.box(f, u0, u1, -2.63, -2.11, 15.9, y, look, { back: true }); m.box(f, u0 - 0.04, u1 + 0.04, -2.67, -2.07, y - 0.16, y - 0.06, look, { back: true, under: true }); } plainPot(m, f, D - 0.19, -2.37, 17.71, { high: 0.5, look: CLAY });
  if (fine) { m.mesh.bar(f.at(14.4, 0.1, 15.6), f.at(14.62, 0.0, 17.75), 0.018, gloss(0xb9b7ac, 'grey'), 5); pipe(m, f, 8.98, O, 11.5, 16.0, UPVC, O + 0.2); }
  plant(m.mesh, own.gardens.behindstrand, m.level > 2 ? 3 : m.level < 1 ? m.level : 1, true);
}

export const BEHIND_STRAND = { 233007280: built(cottage, tall) };
