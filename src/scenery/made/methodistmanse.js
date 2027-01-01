// The Methodist Manse, Church Street, Hugh Town (OpenStreetMap 233003464): a cream rendered house under a hipped slate roof, a gabled dormer on each of three sides, two bays to its front garden.
// P305 and P1490 see its front and west side with the garden, P466 its south and west from the harbour, P84 its east side from the hill; solved together with the laser survey.
// Judged: the front door (hidden between the bays), the ground floor's west and back windows, and the gate. The chimney on the east eave stands in P84 and P79, not in the survey.
// u runs along the front from its east corner, o out to Church Street; heights are above mean sea level.
import { Frame } from '../parts.js';
import { fitted } from '../hewn.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { grow, leafMound } from '../kit/planting.js';
import { hippedRoof, slatedDormer } from '../kit/roofs.js';
import { boxSash, casement, sillsAt } from '../kit/windows.js';
import { backBlock, OLD_RUBBLE } from '../kit/walls.js';
import { beddedWall } from '../kit/yardwalls.js';

const M = new Frame(610.11, -545.48, -0.9665, 0.2566), BACK = M.back(0, 0), WEST = M.across(10.12, 0, 1), EAST = M.across(0, 0, -1), L = 10.12, D = 11.55, EAVE = 14.05, RIDGE = 16.95, FOOT = 7.1, FLOOR = 7.75;
const WALL = of('render', 0xf4f0e2), WHITE = gloss(0xf2f4f3), SILL = of('render', 0xdedbd0), LID = of('slate', 0x4c4a49), CHEEK = of('slate', 0x4a4644), STACK = of('render', 0xe9e8e2), LEAN = of('slate', 0x55565a), GREY = gloss(0xa9adb0, 'grey');
const SLATES = { slate: [0x56524f, 0x4c4947, 0x5f5954, 0x514e4c], growth: [0x6b6450, 0x625d4e], grown: lichen({ ridge: 0.1, all: 0.03 }) };
const DARKLEAF = hexes([0x2f4420, 0x263a1b, 0x3a5228, 0x465c30]).map((c) => ({ ...of('render', 0), color: c }));
// The street wall's rubble, buff and grey in wide pale pointing (P305), and the same from further off.
const TONES = hexes([0x928876, 0x9a907e, 0x8b8171, 0xa09580, 0x91897c]), RUBBLE = { tones: TONES, mortar: of('concrete', 0xa3987f), lay: fitted, size: [0.32, 0.2], big: 0.14, small: 0.35, joint: 0.034, pale: 0.14, cell: 0.1, out: 0.014, grow: 0.002 }, FAR = { ...OLD_RUBBLE, tones: TONES, mortar: RUBBLE.mortar, joint: 0.02, look: of('coursed', 0x9b917f) };

function manse(m) {
  const near = m.level > 2, fine = m.level > 1;
  const up = [boxSash(2.15, 3.25, 11.75, 13.5, 1), boxSash(5.95, 7.05, 11.75, 13.5, 1)], door = { u0: 4.25, u1: 5.15, y0: FLOOR, y1: 9.95, style: 'door', leaf: 'half', paint: WHITE, sill: false, deep: 0.12 };
  m.wall(M, { u0: 0, u1: L, y0: FOOT, top: [[0, EAVE], [L, EAVE]], look: WALL, holes: [...up, door] }); sillsAt(m, M, 0, up, SILL, 0.09);
  for (const [u0, u1] of [[1.1, 4.05], [5.3, 8.5]]) m.sashBay(M, 0, { u0, u1, deep: 0.85, splay: 0.45, y0: 8.35, y1: 10.3, look: WHITE, post: 0.1, rail: 0.08, head: 0.2, teeth: false, style: { split: [0.5], grid: [1, 2], net: true }, ends: { split: [], grid: [1, 2], net: true }, foot: { y: FOOT, look: WALL, in: 0.04 }, cap: { y: 11.15, in: 0.75, over: 0.18, look: LID } });
  // west, to the lawn: a small window, and two more towards the back
  const west = [casement(2.4, 3.3, 12.25, 13.35, { split: [0.5] }), casement(6.15, 7.0, 12.1, 13.35, { split: [] }), casement(8.9, 10.75, 12.1, 13.35, { split: [0.5] }), casement(7.6, 9.4, 8.7, 10.1, { split: [0.5] })]; m.wall(WEST, { u0: 0, u1: D, y0: FOOT, top: [[0, EAVE], [D, EAVE]], look: WALL, holes: west }); sillsAt(m, WEST, 0, west, SILL);
  const east = [casement(-7.45, -6.6, 12.0, 13.35, { split: [] })]; m.wall(EAST, { u0: -D, u1: 0, y0: FOOT, top: [[-D, EAVE], [0, EAVE]], look: WALL, holes: east }); sillsAt(m, EAST, 0, east, SILL);
  m.wall(BACK, { u0: -L, u1: 0, o: D, y0: FOOT, top: [[-L, EAVE], [0, EAVE]], look: WALL });
  hippedRoof(m, M, { u0: 0, u1: L, o0: 0, o1: -D, R: [[5, -5.3], [5, -6.5]], top: RIDGE, eave: EAVE, over: 0.26, ...SLATES, fascia: WHITE, hips: of('slate', 0x5a544e), seed: 4 });
  for (const [f, a, b, o] of [[M, 0, L, 0], [WEST, 0, D, 0], [BACK, -L, 0, D], [EAST, -D, 0, 0]]) if (m.level > 0.5) m.box(f, a - 0.2, b + 0.2, o, o + 0.2, EAVE - 0.34, EAVE - 0.13, WHITE, { under: true }); // the eaves are boxed in, deep and white
  // three dormers in white boards, their ridges level with the roof's
  const dormer = { clad: WHITE, cheeks: CHEEK, slates: SLATES, board: WHITE, ridge: of('slate', 0x5a544e), lip: 0.1, over: 0.1 }, panes = { style: { split: [0.5], grid: [1, 2] } };
  slatedDormer(m, M, { ...dormer, mid: 5.16, half: 0.97, face: -1.4, back: -5.3, foot: 14.5, eave: 16.5, top: 16.97, win: { half: 0.55, y0: 15.15, y1: 16.3, more: panes }, seed: 11 });
  slatedDormer(m, WEST, { ...dormer, mid: 5.98, half: 1.07, face: -1.22, back: -5.1, foot: 14.5, eave: 16.46, top: 17.04, win: { half: 0.62, y0: 15.15, y1: 16.3, more: panes }, seed: 21 });
  slatedDormer(m, BACK, { ...dormer, mid: -4.64, half: 0.95, face: D - 1.4, back: 6.5, foot: 14.5, eave: 16.4, top: 16.97, win: { half: 0.6, y0: 15.1, y1: 16.3, more: { style: { split: [0.5] } } }, seed: 31 });
  if (m.level > 0.5) m.skylight(WEST, { u0: 3.35, u1: 4.2, mid: -5.12, ridge: RIDGE, o: 0.26, y: EAVE - 0.15, from: 0.38, to: 0.62 });
  m.box(M, -0.1, 0.62, -5.45, -4.6, 13.6, 16.72, STACK, { back: true }); if (fine) m.box(M, -0.16, 0.68, -5.51, -4.54, 16.72, 16.86, STACK, { back: true, under: true });
  // the lean-to on the east side
  backBlock(m, EAST.back(0, 0), 4.6, 9.5, -2.8, 0, 10.6, 11.6, WALL, { foot: FOOT, roof: LEAN, holes: [casement(5.4, 6.8, 8.8, 10.0, { split: [0.5] })] });
  m.pipe(M, L - 0.12, 0, FOOT + 0.3, EAVE - 0.1, WHITE); if (near) m.box(WEST, 0.95, 1.15, 0, 0.02, 10.1, 10.3, GREY, { under: true });
  if (m.level > 1) for (const [u, o, r, h, s] of [[2.9, 0.75, 1.0, 3.6, 3], [3.4, 0.9, 0.95, 4.4, 4], [2.75, 0.55, 0.7, 4.9, 5]]) { const [x, , z] = WEST.at(u, o, 0); leafMound(m, [x, z, 7.4], r, h, { looks: DARKLEAF, many: 1100, size: 0.09, core: 0.92, seed: s }); }
  // the garden: a rubble wall on the street with a bed of shrubs behind it, its other arm between this garden and the terrace's (P305), and a tall dark shrub against the west wall
  const face = { hewn: RUBBLE, stone: FAR, look: FAR.look }; [[[-9.6, 9.75, 9.05], [-2, 9.7, 8.8], [8.3, 9.75, 8.35], 6.9], [[9.5, 9.75, 8.3], [16, 10.1, 8.05], [22.4, 10.5, 7.9], 6.5], [[22.35, 10.3, 8.7], [22.3, 5, 8.85], [22.2, 0.2, 8.9], 6.5]].forEach(([a, b, c, foot], i) => beddedWall(m, M, c ? [a, b, c] : [a, b], { foot, wide: 0.4, face, seed: 5 + i * 20 }));
  if (fine) grow(m, 'methodistmanse');
}

export const METHODIST_MANSE = { 233003464: built(manse) };
