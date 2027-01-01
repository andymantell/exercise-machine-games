// Samphire, Hugh Town (OpenStreetMap 232919307), across the lane from Claremont: a square rendered house, pale yellow, under brown rolled tiles, its blue door beneath a small white gable, four pots along
// its foot. Read from P1404 and P1496 (one picture), the left two thirds of its front; the camera was solved with Claremont's row. Ridge and eaves are the laser survey's too.
// Not seen, so judged: the right third of the front (a window to each floor, as the ones beside them), the ends, the back, the rooms.
// u runs along the front from its left end as seen from the lane, o out from it; heights are above mean sea level.
import { PAINTS, block, gutter, pipe, porch, ridge, rolltiles, tub } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { plant } from '../garden.js';
import { lettering } from './lettering.js';
import own from './own.gen.js';

const F = new Frame(509.98, -445.44, -0.4268, 0.9043), W = 8.1, D = 7.9, MID = -3.9, RIDGE = 13.55, EAVE = 10.98, EDGE = 0.16, UP = (RIDGE - EAVE) / (EDGE - MID), FOOT = 5.4, of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WALL = of('render', 0xe4dfbf), WHITE = gloss(0xeff0ef), BLUE = gloss(0x47748c, 'blue'), TILE = of('concrete', 0x4f443c), TILES = [0x52463d, 0x493f39, 0x5b4d42, 0x443b36].map(lin), GREY = of('concrete', 0x77756f), STEP = of('concrete', 0x85837c), TAR = of('render', 0x232323), CLAY = of('render', 0xa9623f), TAN = of('render', 0xa98460), STEEL = gloss(0x6d6c69, 'grey'), DARK = gloss(0x17191b, 'black');
const pane = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: WHITE, frame: 0.075, deep: 0.09, sill: false, ajar: false, ...more });
const PAIR = { split: [0.42] }, LOW = { split: [0.42], vent: [0.34] }, FRONT = [pane(3.2, 4.43, 9.33, 10.57, PAIR), pane(3.82, 5.05, 6.6, 8.22, LOW), pane(6.2, 7.3, 9.33, 10.57, PAIR), pane(6.25, 7.35, 6.6, 8.22, LOW)], DOOR = { u0: 1.06, u1: 2.1, y0: 6.1, y1: 8.18, style: 'door', leaf: 'slit', pane: [0.17, 0.97, 1.83], paint: BLUE, lock: 'left', step: false, deep: 0.1, sill: false };

export const SAMPHIRE = { 232919307: (mesh, level, b, Maker) => {
  const m = new Maker(mesh, level), f = F, some = level > 0.5, fine = level > 1, near = level > 2, B = f.back(0, 0), box = (a, c, p, q, y, z, look, more) => m.box(f, a, c, p, q, y, z, look, { under: true, ...more }), T = EAVE - 0.02;
  m.wall(f, { u0: 0, u1: W, y0: FOOT, top: [[0, T], [W, T]], look: WALL, holes: [...FRONT, DOOR] });
  for (const s of [1, -1]) m.wall(f.across(s > 0 ? W : 0, 0, s), { u0: s > 0 ? 0 : -D, u1: s > 0 ? D : 0, y0: FOOT, top: s > 0 ? [[0, T], [-MID, RIDGE - 0.05], [D, T]] : [[-D, T], [MID, RIDGE - 0.05], [0, T]], look: WALL, holes: some ? [pane(s * 2.2 - 0.45, s * 2.2 + 0.45, 9.4, 10.5, PAIR)] : [] });
  m.wall(B, { u0: -W, u1: 0, o: D, y0: FOOT, top: [[-W, T], [0, T]], look: WALL, holes: some ? [pane(-7, -5.9, 9.4, 10.5, PAIR), pane(-3, -1.9, 9.4, 10.5, PAIR), pane(-6.9, -5.6, 6.7, 8, PAIR), pane(-2.6, -1.7, 6.2, 8.2, 'door', { leaf: 'glazed', step: false })] : [] });
  // the roof: rolled tiles, white gutter on a white board, white verges
  const cover = (end, mid) => near ? rolltiles(m, f, { u0: -0.12, u1: W + 0.12, mid, ridge: RIDGE, o: end, y: EAVE, wide: 0.3, rolls: 2, tones: TILES, far: TILE, seed: 5 }) : m.flat(f, [[-0.12, end, EAVE], [W + 0.12, end, EAVE], [W + 0.12, mid, RIDGE], [-0.12, mid, RIDGE]], [0, Math.sign(end - mid) * UP, 1], { ...TILE, whole: true });
  cover(EDGE, MID); cover(2 * MID - EDGE, MID);
  if (fine) { ridge(m, f, -0.12, W + 0.12, MID, RIDGE + 0.06, UP, TILE); box(-0.02, W + 0.02, 0, 0.06, EAVE - 0.2, EAVE - 0.03, WHITE); }
  if (near) gutter(m, f, -0.12, W + 0.12, EDGE - 0.02, EAVE - 0.03, WHITE); else if (some) box(-0.12, W + 0.12, 0.08, 0.24, EAVE - 0.13, EAVE - 0.02, WHITE);
  if (some) for (const u of [-0.12, W + 0.09]) for (const e of [EDGE, 2 * MID - EDGE]) { const P = (o, y, v) => [v, o, y]; for (const v of [u, u + 0.03]) m.flat(f, [P(MID, RIDGE - 0.15, v), P(e, EAVE - 0.15, v), P(e, EAVE + 0.02, v), P(MID, RIDGE + 0.02, v)], [v > W / 2 ? 1 : -1, 0, 0], WHITE); }
  // the stack half way along the ridge: grey, a slab on it, a clay pot and one under a metal cowl
  if (some) { box(3.58, 4.5, MID - 0.3, MID + 0.3, 13.1, 14.06, GREY, { back: true }); box(3.53, 4.55, MID - 0.35, MID + 0.35, 14.06, 14.17, STEP, { back: true }); }
  if (fine) { const N = near ? 16 : 7, pot = (u, rings, look) => { const [x, , z] = f.at(u, MID, 0); m.mesh.lathe({ x, z, sides: N, rings, ...look }); }; box(3.5, 4.58, MID - 0.38, MID + 0.38, 13.3, 13.45, of('render', 0x9ba0a3), { back: true }); pot(3.84, [[0.13, 14.17], [0.12, 14.36], [0.14, 14.38], [0.14, 14.46], [0.1, 14.46]], TAN); pot(4.22, [[0.13, 14.17], [0.12, 14.3], [0.07, 14.31], [0.07, 14.42]], TAN); pot(4.22, [[0.2, 14.42], [0.17, 14.47], [0.001, 14.5]], STEEL); }
  if (!some) return;
  for (const h of FRONT) { box(h.u0 - 0.06, h.u1 + 0.06, -0.1, 0.06, h.y0 - 0.07, h.y0, WALL); if (fine) box(h.u0 - 0.14, h.u1 + 0.14, 0, 0.022, h.y1 + 0.01, h.y1 + 0.06, WALL); }
  // the door's hood, its two long brackets down the wall; steps of granite with a squared stone beside them
  porch(m, f, 0, { kind: 'hood', u0: 0.86, u1: 2.3, y0: 6.1, deep: 0.55, high: 2.3, rise: 0.44, over: 0.1, look: WHITE, cover: of('slate', 0x4a4947), tiles: TILE });
  if (fine) { for (const u of [0.93, 2.22]) { block(m, f, u - 0.04, u + 0.04, 0, 0.06, 7.52, 8.38, WHITE, { c: 0.01 }); block(m, f, u - 0.05, u + 0.05, 0, 0.075, 7.52, 7.6, WHITE, { c: 0.01 }); } box(0.96, 2.2, 0, 0.02, 8.18, 8.24, WHITE); }
  block(m, f, 0.85, 2.15, -0.12, 0.42, 5.55, 6.07, STEP, { c: 0.02 }); block(m, f, 0.85, 2.15, 0.4, 0.75, 5.5, 5.86, STEP, { c: 0.02 }); if (fine) block(m, f, 2.12, 2.28, 0.05, 0.3, 5.65, 6.02, STEP, { c: 0.04, back: true });
  for (const [p, q] of [[2.15, 5.1], [5.1, W]]) box(p, q, 0, 0.015, 5.5, 6.04, TAR);
  if (fine) { block(m, f, 2.46, 2.91, 0, 0.02, 7.47, 7.62, DARK, { c: 0.003 }); lettering(m, f, 'samphire house', { mid: 2.685, o: 0.022, y: 7.515, high: 0.062, look: WHITE }); pipe(m, f, 7.95, 0.03, 5.8, EAVE - 0.08, WHITE, 0.1); }
  if (fine) { for (const [u, s] of [[2.52, 0.38], [2.96, 0.4], [3.52, 0.43], [3.9, 0.36]]) tub(m, f, u, 0.3, 5.82, s, CLAY); plant(m.mesh, own.gardens.samphire, level); }
} };
