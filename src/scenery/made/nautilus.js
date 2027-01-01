// Nautilus, by itself on the rocks at the south end of Old Grimsby, Tresco: ochre render under slates, blue frames, a deck of weathered boards along its front, a second one high up at its seaward end, an old stone outhouse at the other.
// Read from P1340 (from the bank before it), P1264 and P1341 (across the cove), P973 (the back, from Dolphin Town's side) and P1018 from the air, solved together with the laser survey (photo-tools/house). u runs along the front from its left end, o out from it to the cove; metres over mean sea.
// Judged: the outhouse's back and the earth side of its walls. No photograph shows how one gets on to the high deck, so the gable has no door.
import { chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, landTable, of } from '../kit/basics.js';
import { ridgeStack } from '../kit/chimneys.js';
import { roundLamp } from '../kit/fittings.js';
import { caneChair, kettleGrill, sunshade, teakTable } from '../kit/furniture.js';
import { timberSteps } from '../kit/metal.js';
import { forkedPalm, grow, growTall } from '../kit/planting.js';
import { glassRail, raisedDeck, squareRails } from '../kit/porches.js';
import { rafterFeet } from '../kit/roofs.js';
import { gabledBlock, post, TAWNY_RUBBLE } from '../kit/walls.js';
import { hungSash, lightPane } from '../kit/windows.js';
import { boulderLine, closeFence, rockArmour, steppedWall, terraceWall } from '../kit/yardwalls.js';

const PLACE = [-687.34, -5935.99, 0.8048, -0.5936], BLUE = gloss(0x5aaccb), BLACK = gloss(0x24262a, 'black'), LINE = of('render', 0x94703f), SILL = of('slate', 0x59605f), RENDER = { look: of('render', 0xccab84), lines: [10.25], drip: LINE };
const ROOF = { slates: { slate: [0x7c8a8c, 0x899698, 0x707d80, 0x95a0a0], growth: [0xa3a79a, 0xb0b2a3], wide: 0.25, gauge: 0.16, vary: 0.2, grown: lichen({ ridge: 0.08, all: 0.04 }) }, cover: of('slate', 0x808d8f), crest: of('concrete', 0xb5583e) };
const GRANITE = { ...TAWNY_RUBBLE, size: [0.42, 0.28] }, GREY_WOOD = [0x9a9186, 0x8d8479, 0xa59c90, 0x857c72], FLOOR = 7.45, HIGH = 9.7;
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, BLUE, { frame: 0.1, deep: 0.14, ledge: SILL, ...more }), doors = (a, b) => ({ ...lightPane(a, b, FLOOR + 0.02, 9.55, BLUE, { frame: 0.1, style: { split: [0.52], grid: [1, 1] } }) });

function house(m) {
  const f = new Frame(...PLACE), fine = m.level > 1;
  gabledBlock(m, f, { u0: 0.1, u1: 11.37, ridge: [-3.5, 14.47], front: { o: 0, eave: [0.3, 12.62] }, back: { o: -7.2, eave: [-7.38, 12.72] }, foot: 6.3, over: [0.18, 0.1], ...ROOF, seed: 7, walls: {
    front: { ...RENDER, holes: [sash(1.49, 2.62, 10.93, 12.23), sash(5.13, 6.25, 10.93, 12.23), sash(8.47, 10.14, 10.93, 12.23, { style: { split: [0.5], grid: [1, 2] } }), doors(1.2, 2.91), doors(4.86, 6.52), doors(8.48, 10.18)] }, left: RENDER, right: RENDER,
    back: { ...RENDER, holes: [sash(8.0, 9.83, 10.76, 12.27, { style: { split: [0.5], grid: [1, 2] } }), sash(4.12, 5.31, 11.29, 12.31, { style: { split: [0.5], grid: [1, 2] } }), sash(1.82, 2.36, 11.06, 12.3), sash(9.25, 10.08, 8.24, 9.42), sash(6.27, 6.82, 8.42, 9.38), sash(3.08, 3.8, 8.38, 9.38)] } } });
  ridgeStack(m, f, { o: -3.5, y: 14.39 }, 10.45, 11.3, RENDER.look);
  // an old stone outhouse against its left end
  gabledBlock(m, f, { u0: -3.1, u1: 0.12, ridge: [-5.0, 10.95], front: { o: -3.4, eave: [-3.2, 10.2] }, back: { o: -6.7, eave: [-6.9, 10.18] }, foot: 6.8, over: [0.1, 0], ...ROOF, seed: 17, walls: { front: { worn: GRANITE, holes: [{ u0: -2.05, u1: -1.3, y0: 7.55, y1: 9.65, style: 'door', leaf: 'plank', paint: BLUE, frame: BLUE, sill: false, deep: 0.14 }, lightPane(-1.1, -0.35, 7.9, 9.65, gloss(0x8a7a64, 'brown'), { frame: 0.12 })] }, left: { worn: GRANITE }, back: { worn: GRANITE } } });
  steppedWall(m, f, { u0: 0.14, u1: 0.62, foot: 6.2, steps: [[0, 0.55, 9.75], [0.55, 1.1, 9.1], [1.1, 1.65, 8.6], [1.65, 2.2, 8.25]], worn: GRANITE, seed: 21 });
  if (!fine) return; rafterFeet(m, f, 0.2, 11.3, [0.28, 12.6], 0.5, { gap: 0.42, look: BLUE }); for (const u of [3.35, 6.87, 10.55]) roundLamp(m, f, u, 9.9); const b = f.at(0, -7.2, 0), B = new Frame(b[0], b[2], -f.t[0], -f.t[1]); for (const u of [7.53, 4.32]) roundLamp(m, B, -u, 9.5); m.pipe(B, -5.7, 0, 7.4, 12.6, BLACK); const s = f.at(0, -3.4, 0); m.pipe(new Frame(s[0], s[2], ...f.t), -2.35, 0, 7.5, 10.15, BLACK);
}

function decks(m) {
  const f = new Frame(...PLACE), fine = m.level > 1, a = 0.66, b = 11.26, d = 1.9;
  raisedDeck(m, f, [[a, b, 0.02, d]], FLOOR, { deep: 0.2, legs: [], tones: GREY_WOOD }); { const q = f.at(0, d - 0.05, 0), g = new Frame(q[0], q[2], ...f.t), rows = m.level > 2 ? 7 : 1, h = 1.15 / rows; for (let r = 0; r < rows; r++) m.box(g, a, b, -0.04, 0, FLOOR - 0.16 - (r + 1) * h, FLOOR - 0.16 - r * h - (rows > 1 ? 0.012 : 0), of('boards', [0xa88a6c, 0x9c7f63, 0xb39577][r % 3]), { back: true, under: true }); const e = f.at(b - 0.02, 0, 0), E = new Frame(e[0], e[2], -f.n[0], -f.n[1]); m.box(E, -d, 0, -0.04, 0, FLOOR - 1.3, FLOOR - 0.1, of('boards', 0xa88a6c), { back: true }); }
  if (m.level < 1) m.box(f, a, b, d - 0.12, d, FLOOR - 1.3, FLOOR + 1.0, of('boards', GREY_WOOD[0]), { back: true }); else { squareRails(m, f, [[a + 0.06, d - 0.07], [b - 0.06, d - 0.07]], FLOOR, { high: 1.0, posts: 20, tones: GREY_WOOD }); squareRails(m, f, [[b - 0.06, d - 0.07], [b - 0.06, 1.25]], FLOOR, { high: 1.0, posts: 20, tones: GREY_WOOD }); squareRails(m, f, [[a + 0.06, d - 0.07], [a + 0.06, 0.1]], FLOOR, { high: 1.0, posts: 20, tones: GREY_WOOD }); for (const u of [1.65, 4.3, 7.0, 9.42, b - 0.06]) m.box(f, u - 0.07, u + 0.07, d - 0.14, d, FLOOR - 0.1, FLOOR + 1.12, BLUE, { back: true }); }
  // steps down at the far end, with a post and rails
  const p = f.at(b, 1.2, 0), g = new Frame(p[0], p[2], -f.n[0], -f.n[1]); if (fine) { timberSteps(m, g, [0, 1.05], [1.95, 6.45], [0, FLOOR], { n: 6, tread: of('boards', GREY_WOOD[0]), side: of('boards', GREY_WOOD[1]), rail: of('boards', GREY_WOOD[2]) }); m.box(f, 13.2, 13.34, 1.1, 1.24, 6.2, 7.5, BLUE, { back: true }); }
  // the high deck, boarded out over the bank on tall posts
  const L = 11.45, R = 16.65, near = -3.75, far = -10.8; raisedDeck(m, f, [[L, R, far, near]], HIGH, { deep: 0.26, tones: GREY_WOOD, legs: [[11.7, near - 0.15, 6.2], [14.1, near - 0.15, 6.0], [16.5, near - 0.15, 5.9], [14.1, -7.2, 6.8], [16.5, -7.2, 6.8], [16.5, far + 0.15, 7.6], [14.1, far + 0.15, 7.8], [11.7, far + 0.15, 7.8]], braces: [[[11.7, near - 0.15, 8.2], [13.0, near - 0.15, 9.45]], [[16.5, near - 0.15, 8.2], [15.2, near - 0.15, 9.45]]] });
  glassRail(m, f, [[L + 0.05, near - 0.08], [R - 0.08, near - 0.08], [R - 0.08, far + 0.08], [L + 0.05, far + 0.08]], HIGH, { high: 1.15, bays: ['gggg', 'ggggg', 'bbbb'] }); m.box(f, L - 0.05, L + 0.1, -10.8, -7.2, HIGH, HIGH + 1.15, of('boards', GREY_WOOD[1]), { back: true });
  if (!fine) return; kettleGrill(m, f, 12.5, -4.5, HIGH); teakTable(m, f, 14.3, -5.4, 1.9, 0.9, HIGH); for (const u of [13.8, 14.8]) { caneChair(m, f, u, -4.55, HIGH, Math.PI, 0.6); caneChair(m, f, u, -6.25, HIGH, 0, 0.6); } sunshade(m, f, 12.9, -8.4, HIGH, { top: 2.4, r: 1.2 });
  for (const [u, o, t, w] of [[3.7, 0.95, 0.1, 1.25], [7.5, 0.95, 0, 1.25], [7.0 + 0.15, 0.2, 0, 0.6], [4.35, 0.5, 0.2, 0.6]]) if (w > 1) caneChair(m, f, u, o, FLOOR, t, w); teakTable(m, f, 2.5, 1.0, 1.1, 0.6, FLOOR); teakTable(m, f, 9.3, 1.0, 1.1, 0.6, FLOOR);
}

const SHORE = landTable([-6, -4, -2, 0, 2, 4, 6, 8, 10, 12, 14, 16], [8, 10, 12, 14, 16, 18, 20, 22, 24], [[7.3, 7.5, 7.2, 6.8, 5.0, 4.6, 4.3, 4.2, 3.9, 4.8, 5.2, 5.3], [7.3, 7.6, 7.3, 6.8, 4.3, 4.0, 3.6, 3.2, 3.2, 4.4, 4.8, 4.5], [7.3, 7.2, 6.5, 6.2, 4.1, 3.0, 3.1, 3.0, 3.1, 3.2, 3.4, 3.5], [7.0, 6.3, 4.6, 4.3, 3.2, 3.0, 2.8, 2.7, 2.7, 2.6, 3.0, 3.0], [6.4, 5.5, 3.8, 3.1, 3.0, 2.6, 2.6, 2.5, 2.3, 2.4, 2.4, 2.4], [5.4, 3.5, 3.2, 2.8, 2.6, 2.4, 2.2, 2.2, 2.2, 2.1, 1.9, 2.1], [4.8, 3.3, 3.0, 2.5, 2.2, 2.0, 1.9, 1.9, 1.7, 1.7, 1.9, 1.5], [4.2, 3.1, 2.5, 2.2, 2.0, 1.8, 1.5, 1.6, 1.5, 1.3, 1.2, 1.2], [3.1, 2.9, 2.4, 2.1, 1.8, 1.4, 1.4, 1.2, 1.1, 0.9, 0.8, 1.0]]);
const TOE = [[-6.5, 20.4], [-4.5, 17.3], [-2, 15], [1, 13], [4, 10.8], [9.5, 9.2], [12, 10.4], [16, 9.6]], toe = (u) => { const i = Math.max(1, TOE.findIndex(([x]) => x >= u)), [a, p] = TOE[i - 1], [b, q] = TOE[i]; return p + ((q - p) * (u - a)) / (b - a); };
const BLOCKS = Array.from({ length: 29 }, (_, i) => Array.from({ length: 8 }, (_, k) => { const c = (n) => chance(i * 3.7 + k * 11.3 + n), u = -5.8 + i * 0.76 + 0.4 * (c(1) - 0.5), o = toe(u) + 0.45 + k * 0.72 + 0.4 * (c(2) - 0.5); return [u, o, SHORE(u, o), 0.55 + 0.5 * c(3)]; })).flat();
// Before the house: dry walls by the gate, two old cabbage palms, the bank of flowers and the pale wall at its foot.
function garden(m) {
  const f = new Frame(...PLACE); (m.level > 1 ? grow : growTall)(m, 'nautilus'); const wall = [[-6.5, 20.4, 3.4], [-4.5, 17.3, 3.4], [-2, 15, 3.4], [1, 13, 3.5], [4, 10.8, 3.55], [9.5, 9.2, 3.6]]; terraceWall(m, f, wall, 4.62, { worn: { ...TAWNY_RUBBLE, tones: [0xb9b3a6, 0xaaa396, 0xc6c0b3, 0xb1a998, 0xa39b8b].map(lin), size: [0.34, 0.24] }, cope: of('concrete', 0xb3aa98), wide: 0.4, lip: 0.02, seed: 31 });
  for (const [at, foot, fork, heads] of [[[-1.08, 1.6], 6.85, 8.3, [[-1.7, 1.5, 9.9, 1.5], [-1.0, 1.2, 10.6, 1.55], [-0.7, 2.2, 9.6, 1.35]]], [[-0.43, 2.3], 6.75, 8.6, [[-0.35, 2.0, 11.0, 1.6], [0.35, 2.7, 10.3, 1.5], [-0.6, 2.8, 9.9, 1.3]]]]) forkedPalm(m, f, { at, foot, fork, r: 0.13, heads }); if (m.level < 2) return;
  rockArmour(m, f, BLOCKS, 51); boulderLine(m, f, [[-3.05, 2.5, 7.55], [-1.6, 2.75, 7.65], [0.1, 2.3, 7.75]], 6.6, 7.6, { side: -1, seed: 41, size: 0.3 }); boulderLine(m, f, [[-3.9, 3.4, 7.6], [-4.4, 5.5, 7.3], [-5.4, 8.0, 6.9]], 6.2, 7.4, { side: 1, seed: 43, size: 0.34 }); m.box(f, -3.65, -3.15, 2.5, 3.0, 6.5, 7.95, GRANITE.far, { back: true }); post(m, f, -3.5, -3.34, 2.95, 3.11, 6.6, 8.1, 0x8a8378); closeFence(m, f, [[-6.6, -2.4], [-3.15, -3.3]], 7.5, 9.1, 47);
}
const both = (m) => { house(m); decks(m); };
export const NAUTILUS = { 232660597: built(both, garden) };
