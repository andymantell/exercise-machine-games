// The Warren, on the track along the shore at New Grimsby, Tresco: a grey granite cottage whose roof runs down low behind, with a slated porch to the sea and a low room that joins it to the row beside it.
// Read from P704 (from a boat) and P1325 (its smooth end, from the air), solved with P158, P162 and the laser survey (photo-tools/house).
// u runs along the front from its north end, o out from it to the sea. Metres over mean sea. The plants that stand on the land: tools/scenery/own/thewarren.json.
// Judged, not seen: the back under the long slope, how the low room joins on behind, the door's side of the porch below its glass, the rooms.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack, oldStack, turnedPot } from '../kit/chimneys.js';
import { growTall, leafMound } from '../kit/planting.js';
import { capTiles, slatePitch } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, wallFlank, wallRear } from '../kit/walls.js';
import { halfDoor, hungSash, lightPane } from '../kit/windows.js';
import { paintedFence, roughWall } from '../kit/yardwalls.js';

export const WARREN = [-1098.895, -5129.021, 0.2687, 0.9632];
const L = 9.01, O = -2.17, BACK = -7.3, RIDGE = 10.55, FOOT = 4.5;
const WHITE = gloss(0xf2f1ed), SPOUT = gloss(0xd9dad8), LEDGE = of('slate', 0x56524e), CEMENT = of('render', 0x9b9a95), POT = of('concrete', 0xa85c40), RED = [0xb4563a, 0xa64c34, 0xbf6242];
const STONE = { tones: hexes([0x8d7c68, 0x80725f, 0x998874, 0x776b5b, 0x8a7a69, 0xa1917c, 0x857460, 0x6f6558]), far: of('coursed', 0x85765f), mortar: of('concrete', 0x8b7f6f), high: [0.16, 0.3], long: [1.3, 3.0], slips: 0.4, joint: 0.012, out: 0.008, grow: 0.01, pale: 0.3, moss: 0.02, cell: 0.1, fit: true }, DARK = { ...STONE, tones: hexes([0x6f645a, 0x655b52, 0x7b6f63, 0x5d554d]), far: of('coursed', 0x6b6057) };
const COVER = of('slate', 0x74746f), SLATES = { slate: [0x6c6d6a, 0x777772, 0x62635f, 0x7f7d75], growth: [0x8f8a6c, 0x86826c, 0x9a8f66], wide: 0.24, gauge: 0.18, vary: 0.24 };
const DARKLEAF = [0x3a5230, 0x46603a, 0x2e4427, 0x55703f].map((h) => of('render', h));
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { frame: 0.09, deep: 0.06, ledge: LEDGE, ...more });

function house(m) {
  const f = new Frame(...WARREN), near = m.level > 2, fine = m.level > 1;
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [O, RIDGE], front: { o: 0, eave: [0.19, 8.72] }, back: { o: BACK, eave: [BACK - 0.14, 7.42] }, foot: FOOT, cover: COVER, slates: { ...SLATES, grown: lichen({ ridge: 0.2, all: 0.1, long: L, seed: 3 }) }, over: [0.05, 0.06], spout: SPOUT, seed: 15, walls: {
    front: { worn: STONE, holes: [sash(1.72, 2.5, 7.56, 8.66), sash(5.84, 6.56, 7.6, 8.66), sash(1.72, 2.5, 5.53, 6.6)] }, left: { worn: DARK }, right: { look: CEMENT }, back: { worn: STONE, holes: [sash(2.0, 2.8, 5.9, 6.8), sash(5.9, 6.7, 5.9, 6.8)] } } });
  if (fine) capTiles(m, f, [0.5, O, RIDGE + 0.02], [L - 0.7, O, RIDGE + 0.02], { tones: RED, much: 0.12, seed: 4 }); else m.box(f, 0, L, O - 0.11, O + 0.11, RIDGE - 0.04, RIDGE + 0.08, of('pantile', 0xb4563a));
  // the porch, its door in the side to the north
  gabledCross(m, f, { way: 1, mid: 4.4, half: 0.84, from: 0, to: 1.25, top: 7.12, eave: [0.98, 6.5], foot: FOOT, cover: COVER, slates: { ...SLATES, grown: lichen({ ridge: 0.2, all: 0.1, long: 1.3, seed: 2 }) }, crest: of('pantile', 0xb0583c), barge: { look: WHITE, high: 0.13 }, over: 0.1, spout: SPOUT, seed: 19, walls: {
    low: { worn: STONE, holes: [{ ...halfDoor(0.2, 1.02, 5.0, 6.44, WHITE), deep: 0.06 }] }, high: { worn: STONE }, end: { worn: STONE, holes: [lightPane(4.15, 4.65, 5.75, 6.4, WHITE, { deep: 0.05, ledge: LEDGE })] } } });
  // the chimneys: banded cement with two pots to the north, worn stone to the south
  laidStack(m, f, { u0: -0.02, u1: 0.8, o0: O - 0.42, o1: O + 0.42, y0: 9.9, y1: 10.95 }, { look: CEMENT }, { look: of('concrete', 0xa09c92), high: 0.34, hip: 0.1, over: 0.06 }, [], POT, 5); if (fine) block(m, f, -0.1, 0.88, O - 0.5, O + 0.5, 10.58, 10.72, of('concrete', 0x8d8a82), { back: true, c: 0.02 });
  for (const o of [O - 0.19, O + 0.19]) turnedPot(m, f, 0.39, o, [[0.12, 11.2], [0.11, 11.6], [0.135, 11.62], [0.13, 11.72], [0.15, 11.86], [0.1, 11.86], [0.02, 11.6]], POT);
  oldStack(m, f, [8.36, 8.96, O - 0.32, O + 0.32, 9.9, 11.36], { seed: 6, far: of('concrete', 0x7d7264) }); turnedPot(m, f, 8.65, O, [[0.13, 11.32], [0.12, 11.5], [0.14, 11.52], [0.14, 11.62], [0.03, 11.6]], POT);
  // the low room between it and the row
  { const a = -4.15, from = -6.55, out = -5.0, top = 7.82, y = 6.86; slatePitch(m, f, { u0: a, u1: 0, top: [from, top], foot: [out + 0.16, y], kind: SLATES, grown: lichen({ ridge: 0.2, all: 0.1, long: 4, seed: 5 }), wide: 0.24, gauge: 0.18, seed: 23, spout: SPOUT }); const B = f.back(0, 0); slatePitch(m, B, { u0: 0, u1: -a, top: [-from, top], foot: [-from + 1.7, y], kind: SLATES, grown: lichen({ ridge: 0.2, all: 0.1, long: 4, seed: 7 }), wide: 0.24, gauge: 0.18, seed: 25, spout: SPOUT });
    if (fine) capTiles(m, f, [a + 0.1, from, top + 0.02], [-0.05, from, top + 0.02], { tones: RED, much: 0.12, seed: 8 }); laidWall(m, f, { u0: a, u1: 0, o: out, y0: FOOT, top: [[a, y - 0.04], [0, y - 0.04]] }, { worn: DARK, holes: [lightPane(-1.55, -1.0, 5.85, 6.65, WHITE, { deep: 0.06, ledge: LEDGE })] }, 1, 27); wallRear(m, f, { u0: a, u1: 0, o: from - 1.55, y0: FOOT, top: [[a, y - 0.04], [0, y - 0.04]], worn: DARK, look: DARK.far, seed: 29 });
    wallFlank(m, f, a, -1, { o0: from - 1.55, o1: out, y0: FOOT, top: [[from - 1.55, y - 0.04], [from, top - 0.1], [out, y - 0.04]], worn: DARK, look: DARK.far, seed: 31 }); }
  if (!fine) return;
  m.pipe(f, 0.12, 0.02, 4.8, 8.6, SPOUT); m.pipe(f, L - 0.1, 0.02, 5.0, 8.6, SPOUT); m.flat(f, [[1.2, 0.03, 7.6], [1.62, 0.03, 7.62], [1.6, 0.03, 7.98], [1.26, 0.03, 7.95]], [0, 1, 0], of('concrete', 0x8a5238)); m.box(f, 6.6, L, 0, 0.05, 4.7, 5.22, STONE.mortar, { under: true });
}

function yard(m) {
  const f = new Frame(...WARREN);
  paintedFence(m, f, [[9.25, -0.2], [11.8, -0.2]], 4.8, { high: 0.85, paint: WHITE, gap: 0.13, wide: 0.085 }); if (m.level > 0) roughWall(m, f, [[-4.3, 0.35, 4.5, 5.35], [-2, 0.2, 4.5, 5.3], [-0.15, 0.05, 4.5, 5.25]], { thick: 0.4, seed: 3 });
  for (const [i, [u, o, r, h]] of [[5.1, 2.7, 1.05, 2.45], [5.75, 2.3, 0.8, 1.9], [4.5, 2.6, 0.7, 1.6], [-5.3, 2.7, 1.25, 2.7], [-4.5, 2.4, 0.9, 2.0], [-6.1, 2.5, 0.85, 1.9]].entries()) { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, 4.75], r, h, { looks: DARKLEAF, many: 1000, thick: 1.5, seed: i + 3 }); }
  growTall(m, 'thewarren', true);
}

export const THE_WARREN = { 232609977: built(house, yard) };
