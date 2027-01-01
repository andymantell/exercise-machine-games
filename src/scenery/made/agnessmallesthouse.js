// The smallest house on St Agnes, at Higher Town (OpenStreetMap 883614056): one room of golden granite under red pantiles, and a lower bit beside it with the door (P1641, November 2011); and the brown boarded hut behind Covean Cottage (234967153), of which P630 shows the end of its east side between cabbage palms.
// One camera, solved with the laser survey to under a pixel. Judged, not seen: the back of the house, plain stone with no opening, and its hidden end wall; the hut's other three sides and its door.
// u runs along the front from its west corner, o out from it to the track; heights are above mean sea level. The ground lies at 21.1 before the front and at 24 against the west wall.
import { lin, Frame } from '../parts.js';
import { rolltiles } from '../kit.js';
import { laid } from '../hewn.js';
import { plant } from '../garden.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { lichenedStack } from '../kit/chimneys.js';
import { forkedPalm, ivyCoat, leafMound, oldTree, seedHead } from '../kit/planting.js';
import { edgedFelt } from '../kit/roofs.js';
import { rustedCab } from '../kit/vehicles.js';
import { gabledBlock, levelBoards } from '../kit/walls.js';
import { stableDoor, windowPapers } from '../kit/windows.js';
import { greatBoulder } from '../kit/ground.js';
import own from './own.gen.js';

const F = () => new Frame(-1600.222, 1760.867, 0.9384, -0.3456), L = 4.5, R = 5.63, FOOT = 20.7;
const GOLD = { tones: [0xd6bd92, 0xcdb388, 0xdcc59c, 0xc6a97c, 0xd6b68a, 0xe0cca8, 0xcba774, 0xd1bf9c].map(lin), mortar: of('concrete', 0xcdb791), far: of('rubble', 0xc2a67a), lay: laid, high: [0.17, 0.33], long: [0.9, 2.0], slips: 0.35, joint: 0.014, pale: 0.16, cell: 0.075 };
const TILES = [0xa2604a, 0x9d5b46, 0xa76651, 0x985743, 0xa4634d, 0x9f5f4a].map(lin), PANTILE = of('pantile', 0xac6850), WHITE = gloss(0xf2f2ef), BLACK = gloss(0x1b1d20, 'black'), SLATE = of('slate', 0x5f6263), STONE = of('concrete', 0xb9a07a);
const pantiles = (m, f, { u0, u1, top, foot, seed }) => rolltiles(m, f, { u0, u1, mid: top[0], ridge: top[1] + 0.01, o: foot[0], y: foot[1] + 0.02, wide: 0.265, rolls: 1, high: 0.058, tones: TILES, far: PANTILE, vary: 0.22, worn: 0.03, dark: of('concrete', 0x6e3f31), seed });
const WIN = { u0: 1.98, u1: 3.15, y0: 22.07, y1: 23.14 }, DOOR = { u0: 4.5, u1: 5.12, y0: 21.38, y1: 23.12 }, gap = (h, deep) => ({ ...h, style: null, sill: false, deep });
function house(m) {
  const f = F(), fine = m.level > 1, near = m.level > 2, how = { foot: FOOT, cover: PANTILE, lay: pantiles, crest: of('concrete', 0xb0654a), fascia: BLACK, spout: WHITE }, stone = { worn: GOLD };
  gabledBlock(m, f, { ...how, u0: 0, u1: L, ridge: [-4.05, 26.05], front: { o: 0, eave: [0.13, 23.37] }, back: { o: -7.1, eave: [-7.24, 23.97] }, over: [0.03, 0.04], barge: { look: BLACK, high: 0.16 }, seed: 5, walls: { front: { ...stone, holes: [gap(WIN, 0.3)] }, back: { ...stone }, left: { ...stone }, right: stone } });
  gabledBlock(m, f, { ...how, u0: L + 0.01, u1: R, ridge: [-3.6, 25.62], front: { o: -0.01, eave: [0.12, 23.27] }, back: { o: -7.06, eave: [-7.2, 23.55] }, over: [0, 0.1], barge: { look: BLACK, high: 0.16 }, seed: 9, walls: { front: { ...stone, holes: [gap(DOOR, 0.27)] }, back: { ...stone }, right: { ...stone } } });
  // the window: a fixed light of eight panes, and beside it a casement of six under a low toplight
  const o = -0.27, mid = 2.57, pane = (u0, u1, y0, y1, grid) => m.window(f, o, { u0, u1, y0, y1, style: { split: [], grid, curtains: false }, make: 'casement', paint: WHITE, frame: 0.055, ajar: false, sill: false }); if (m.level < 1) m.window(f, 0.02, { ...WIN, style: 2, look: WHITE }); else { pane(WIN.u0, mid, WIN.y0, WIN.y1, [2, 4]); pane(mid, WIN.u1, WIN.y0, 22.87, [2, 3]); pane(mid, WIN.u1, 22.87, WIN.y1, [2, 1]); }
  if (fine) { m.box(f, WIN.u0 - 0.12, WIN.u1 + 0.14, -0.3, 0.07, WIN.y0 - 0.1, WIN.y0, SLATE, { under: true }); windowPapers(m, f, o + 0.02, [[2.1, 2.24, 22.18, 22.36, 0xd9d6cc], [2.92, 3.02, 22.16, 22.33, 0xc9b9a0]]); }
  stableDoor(m, f, m.level < 1 ? 0.03 : -0.24, { ...DOOR, cut: 22.28, pane: [4.66, 4.84, 22.57, 22.8] });
  m.box(f, L - 0.02, R + 0.02, -0.3, 0.03, 20.8, 21.36, STONE); if (m.level > 0.5) { m.box(f, L + 0.05, 5.15, 0, 0.3, 20.8, 21.3, STONE); } if (fine) greatBoulder(m, f, 5.3, 0.46, 20.98, [1.2, 0.6, 0.36], { square: 0.9, cut: 3, rough: 0.03, tones: [0xc0aa85, 0xb19b78, 0xcdb994], lichen: 0.1, fine: near ? 0.03 : 0.1, seed: 4 });
  // the stack on the west gable, its tawny blocks, and the cement where the tiles meet it
  const GRAIN = { ...{ tones: [0xc8ab7c, 0xb89a6c, 0xd2ba8e, 0xa98b62].map(lin), look: of('coursed', 0xbb9f74), mortar: of('concrete', 0xb39a74), high: [0.16, 0.26], long: [0.2, 0.42], joint: 0.01, rough: 0.01, swell: 0.01, split: 0.2, rag: 0.02, vary: 0.2 } }; lichenedStack(m, f, -0.27, 0.25, -4.4, -3.7, { foot: 23.2, top: 26.72, how: GRAIN, seed: 3 }); if (fine) m.box(f, -0.3, 0.4, -4.45, -3.64, 25.9, 26.06, of('concrete', 0xb9ad9a));
  { const { g, s } = outward(f, 0, -1), [a, b] = [s * -7.0, s * -0.3].sort((p, q) => p - q); if (m.level > 0.5) ivyCoat(m, g, { u0: a, u1: b, y0: 22.6, y1: 25.9, o: 0.02, spread: (u, y) => Math.min(1, Math.max(0, (23.5 + (1 - Math.abs(Math.abs(u) - 4.05) / 4.05) * 2.6 - y) * 1.4)), deep: 0.16, seed: 6 }); }
}
function garden(m) {
  const f = F(), fine = m.level > 1, near = m.level > 2; if (m.level < 0.5) return;
  if (fine) plant(m.mesh, own.gardens?.agnessmallesthouse ?? [], m.level); rustedCab(m, f, -1.35, 4.1, 21.22, -0.16, 3);
  if (near) for (const [u, o, h, a, b] of [[1.7, 0.55, 21.85, 0.05, 0.1], [2.6, 0.6, 21.95, 0.1, 0.1], [3.9, 0.7, 21.9, -0.1, 0.2], [4.3, 0.75, 21.98, 0.2, 0.15], [4.45, 0.9, 21.75, 0.3, 0.2], [4.35, 0.6, 22.02, 0.12, 0]]) seedHead(m, f, [u, o, 21.1], [u + a, o + b, h], u * 3, true);
  if (fine) greatBoulder(m, f, 6.1, -0.5, 21.25, [0.95, 0.85, 0.8], { square: 0.45, cut: 6, tones: [0xb8a78a, 0xa39278, 0xc7b798], lichen: 0.2, fine: near ? 0.045 : 0.15, seed: 7 });
  const at = (u, o, y) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }, GREEN = [0x47592f, 0x566b38, 0x3b4c28, 0x657a45].map((h) => of('render', h)), SILVER = [0x8f9b86, 0x7e8b77, 0xa2ad98, 0x6f7c68].map((h) => of('render', h));
  leafMound(m, at(6.9, -2.2, 21.0), 0.75, 0.9, { looks: SILVER, many: 900, size: 0.06, loose: 1.3, crown: 0.6, seed: 3 }); leafMound(m, at(7.7, -3.2, 21.0), 1.5, 2.3, { looks: GREEN, many: 800, size: 0.08, loose: 1.3, crown: 0.4, seed: 5 }); const IVY = [0x3f5a2c, 0x4a6632, 0x34492a, 0x587040].map((h) => of('render', h)), DEEP = [0x2f4226, 0x3a4f2c, 0x28381f, 0x465c34].map((h) => of('render', h));
  // the ivied bank between the house and the wreck, the dark shrubs behind, and the old spreading tree on it with its yellow-green leaves
  for (const [u, o, y, r, h, looks, n] of [[-0.95, 0.25, 21.5, 0.85, 1.5, IVY, 8], [-2.2, 0.5, 21.5, 1.0, 1.65, IVY, 12], [-3.5, 0.3, 21.6, 1.15, 1.75, IVY, 15], [-5.0, 0.2, 21.8, 1.3, 1.9, IVY, 21], [-1.3, -4.6, 23.2, 1.1, 2.9, DEEP, 5], [-2.9, -5.2, 23.4, 1.4, 2.7, DEEP, 9], [-5.2, -2.6, 23.2, 1.5, 2.7, DEEP, 14], [-7.0, -1.4, 23.2, 1.7, 2.4, GREEN, 18], [-4.4, -6.4, 23.6, 1.6, 2.6, DEEP, 23]]) leafMound(m, at(u, o, y), r, h, { looks, many: 750, size: 0.07, loose: 1.4, crown: 0.6, seed: n });
  const LIME = [0x8b9a3c, 0xa0ab4a, 0x748532, 0x667a30, 0x93a144], limb = (...pts) => pts.map(([u, o, y], i) => [u, o, y, [0.1, 0.07, 0.045, 0.025][i]]);
  if (fine) oldTree(m, f, { stems: [limb([-2.5, -1.2, 22.8], [-2.4, -1.1, 23.3], [-1.9, -1.0, 23.8], [-1.3, -0.9, 24.0]), limb([-2.4, -1.1, 23.3], [-2.1, -1.5, 24.0], [-1.7, -1.8, 24.4], [-1.3, -2.0, 24.6]), limb([-2.45, -1.1, 23.2], [-3.0, -0.9, 23.7], [-3.6, -0.8, 23.9], [-4.2, -0.7, 23.9]), limb([-2.45, -1.1, 23.3], [-2.7, -1.3, 24.1], [-3.0, -1.5, 24.5], [-3.3, -1.6, 24.7]), limb([-2.4, -1.1, 23.2], [-2.0, -0.6, 23.5], [-1.6, -0.3, 23.7], [-1.2, -0.1, 23.6]), limb([-2.45, -1.1, 23.2], [-2.8, -0.5, 23.6], [-3.1, -0.1, 23.7], [-3.5, 0.1, 23.6])], twigs: 4, reach: 0.55, up: 0.15, from: 0.3, every: 0.26, leaves: near ? 22 : 11, leaf: near ? 0.085 : 0.13, looks: LIME.map((h) => of('render', h)), seed: 4 });
}

// ---- the hut
const HUT = () => new Frame(-1607.4, 1752.7, 0.21133, -0.97742), W = 3.8, D = 2.8, HEAD = 27.3, BROWN = of('boards', 0x6e4524), TRIM = of('boards', 0x9c7a56);
function hut(m) {
  const f = HUT(), fine = m.level > 1, T = { under: true }, light = { u0: 2.35, u1: 3.45, y0: 26.33, y1: 27.05 }, door = { u0: -1.5, u1: -0.72, y0: 24.95, y1: 26.85 };
  const wall = (g, u0, u1, o, y1, holes, seed) => levelBoards(m, g, { u0, u1, o, y0: 24.2, y1, holes: m.level < 1 ? [] : holes, look: BROWN, high: 0.13, thick: 0.01, vary: 0.2, seed }); wall(f, 0, W, 0, HEAD - 0.06, [gap(light, 0.06)], 3); wall(f.back(0, 0), -W, 0, D, HEAD - 0.06, [], 5);
  const S = f.across(0, 0, -1), N = f.across(W, 0, 1); wall(S, -D, 0, 0, HEAD - 0.06, [gap(door, 0.05)], 7); wall(N, 0, D, 0, HEAD - 0.06, [], 9);
  if (m.level < 1) m.window(f, 0.02, { ...light, style: 2, look: TRIM }); else { m.window(f, -0.05, { ...light, style: { split: [0.5], curtains: false }, make: 'casement', paint: TRIM, frame: 0.06, ajar: false, sill: false }); m.window(S, -0.05, { ...door, style: 'door', leaf: 'plank', paint: BROWN, frame: 0.05, step: false }); if (fine) for (const [a, b] of [[2.42, 2.87], [2.94, 3.39]]) m.box(f, a, b, -0.05, -0.02, 26.5, 26.54, gloss(0xd8d6cf), T); }
  if (fine) for (const [a, b] of [[0, 0.09], [light.u0 - 0.1, light.u0 - 0.02], [light.u1 + 0.02, light.u1 + 0.1], [W - 0.09, W]]) m.box(f, a, b, 0, 0.03, 24.3, HEAD - 0.1, TRIM, T); edgedFelt(m, f, { u0: 0, u1: W, o0: -D, o1: 0, y: HEAD + 0.04, look: of('render', 0x77756e), edge: of('boards', 0xa89d8c), high: 0.14, over: 0.1 }); if (m.level < 1) m.box(f, -0.08, W + 0.08, -D - 0.08, 0.08, HEAD - 0.1, HEAD + 0.03, of('boards', 0xa89d8c), { back: true, under: true });
  if (m.level < 0.5) return; for (const p of [{ at: [1.6, 1.2], foot: 24.2, fork: 25.7, r: 0.1, heads: [[1.3, 1.2, 27.6, 2.1], [2.2, 1.35, 26.6, 1.7], [1.5, 1.7, 26.7, 1.9]] }, { at: [-0.9, 1.3], foot: 24.2, fork: 25.9, r: 0.1, heads: [[-1.2, 1.3, 27.4, 2.0], [-0.6, 1.5, 28.1, 2.2], [-0.7, 1.9, 26.8, 1.9]] }, { at: [0.2, 1.5], foot: 24.2, fork: 26.1, r: 0.1, heads: [[0.0, 1.5, 28.3, 2.2], [0.7, 1.5, 28.0, 2.1], [0.3, 1.9, 27.2, 2.0]] }]) forkedPalm(m, f, { ...p, afar: 0x5d6a35 });
  const SAGE = [0x7c8558, 0x8d9567, 0x69744a, 0x9aa078].map((h) => of('render', h)); for (const [u, o, r, h, n] of [[-1.6, 3.0, 1.2, 2.3, 4], [0.2, 3.2, 1.3, 2.5, 9], [1.9, 3.0, 1.2, 2.1, 13], [3.5, 2.6, 1.0, 1.7, 17]]) { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, 23.8], r, h, { looks: SAGE, many: 700, size: 0.075, loose: 1.4, crown: 0.6, seed: n }); }
}

export const AGNES_SMALLEST_HOUSE = { 883614056: built(house, garden), 234967153: built(hut) };
