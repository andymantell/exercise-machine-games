// Lobster and Oyster, the pair of rendered houses at the inland end of the Sea Garden, Old Grimsby, Tresco: one slated roof along the sea, a balcony each under a stretch of it carried on, and a wing each behind whose lower storey is granite under a slate ledge.
// Read from P1259 and P1280 (the landward side), P1271 (Oyster's seaward side), P1018 from the air, P46, P1214 and P973, solved together with the laser survey (photo-tools/house). u runs along the seaward front from its left end, o out from it to the sea; metres over mean sea.
// Judged, not seen: Lobster's seaward front, all but its roof and its stone wall, is taken to be Oyster's again (P973 shows the same roof over the same balcony), and so are its terrace and lawn.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { ridgeStack } from '../kit/chimneys.js';
import { nameSlate, roundLamp } from '../kit/fittings.js';
import { balcony } from '../kit/porches.js';
import { eaveOver, slateVent } from '../kit/roofs.js';
import { FAWN_RUBBLE, gabledBlock, gabledCross, stoneStorey, tonedBoards } from '../kit/walls.js';
import { hungSash, lightPane, oakLight } from '../kit/windows.js';
import { steppedWall } from '../kit/yardwalls.js';
import { lobsterGarden, oysterGarden } from './lobsteroystergarden.js';

export const PAIR = [-687.84, -5906.3, -0.5692, -0.8222];
const AQUA = gloss(0x74bdb4), BLACK = gloss(0x24262a, 'black'), SILL = of('slate', 0x596166), LINE = of('render', 0x8f8471), WARM = { look: of('render', 0xd3b999), lines: [10.37], drip: LINE }, CREAM = { look: of('render', 0xd8cebc), lines: [10.37], drip: LINE };
const SLATE = { slate: [0x76827f, 0x84908c, 0x6a7675, 0x929c96, 0x7c8a8a], growth: [0xa3a79a, 0xb0b2a3, 0x989c90], wide: 0.24, gauge: 0.15, vary: 0.24, grown: lichen({ ridge: 0.1, all: 0.05 }) }, COVER = of('slate', 0x7c8884), CREST = of('concrete', 0xb06a4c);
const FOOT = 7.25, MAIN = { ridge: [-3.84, 15.27], front: { o: -0.25, eave: [-0.04, 12.74] }, back: { o: -7.25, eave: [-7.42, 12.76] } }, W = 7.71;
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, AQUA, { frame: 0.085, deep: 0.16, ledge: SILL, ...more });

// One of the pair: s is how far along the front it starts, e where it ends; gable: the holes of its end wall, if it has one.
function house(m, { s, e, name, gable, party, low = [], high = [], pipes = [], seed }) {
  const f = new Frame(...PAIR), fine = m.level > 1, S = (l) => l.map((h) => ({ ...h, u0: h.u0 + s, u1: h.u1 + s })), mid = s + 5.77, far = -13.25, B = f.back(0, 0), roof = { cover: COVER, slates: SLATE, crest: CREST, fascia: AQUA, barge: { look: AQUA, high: 0.2 }, seed };
  gabledBlock(m, f, { u0: s, u1: e, ...MAIN, foot: FOOT, over: [party ? 0.02 : 0, gable ? 0.1 : 0], ...roof, walls: {
    front: { ...WARM, holes: S([lightPane(1.52, 3.5, 11.1, 12.37, AQUA, { style: { split: [0.335, 0.665], grid: [1, 2] }, ledge: SILL, frame: 0.09 }), oakLight(4.9, 5.72, 10.3, 12.33, [], { style: { split: [], grid: [1, 3] } }), sash(6.83, 7.5, 11.12, 12.33), oakLight(1.12, 4.0, 7.86, 9.77, [0.3, 0.73], { frame: 0.11 }), sash(5.76, 6.9, 8.35, 9.77)]) },
    back: { ...CREAM, holes: S([sash(1.55, 2.5, 11.1, 12.35), oakLight(0.55, 3.35, 7.86, 9.8, [0.27, 0.5, 0.73], { frame: 0.1 })]) }, ...(party ? { left: { ...CREAM, lines: [], foot: 11.2 } } : {}), ...(gable ? { right: { ...CREAM, holes: gable } } : {}) } });
  ridgeStack(m, f, { o: -3.65, y: 15.06 }, s, s + 0.66, of('render', 0xd9c9ac));
  // the balcony, under the slates that run on over it, and the boarded cheek at its right
  eaveOver(m, f, { u0: s + 4.3, u1: Math.min(e + 0.1, s + 8.1), from: [-0.06, 12.79], to: [0.77, 12.24], slates: SLATE, cover: COVER, board: AQUA, seed: seed + 3 });
  const H = f.across(0, 0, 1), P = f.at(0, -0.25, 0), h = new Frame(P[0], P[2], ...f.t), b1 = Math.min(e - 0.02, s + 8.02); balcony(m, h, { b0: s + 4.4, b1, deep: 0.98, deck: 10.25, rail: 11.35, stands: [s + 5.65, s + 6.85], rests: [s + 4.46], foot: 7.8, seats: [[s + 6.2, 0.4], [s + 7.3, -0.3]] });
  for (const way of [-1, 1]) { const { g, s: k } = outward(f, b1 + way * 0.03, way), a = Math.min(k * -0.25, k * 0.72), b = Math.max(k * -0.25, k * 0.72), top = [[k * -0.25, 12.72], [k * 0.72, 12.1]].sort((p, q) => p[0] - q[0]); tonedBoards(m, g, { u0: a, u1: b, y0: 10.1, top, hex: 0x8f877d, seed: seed + way }); }
  m.flat(f, [[b1 - 0.03, 0.73, 10.1], [b1 + 0.03, 0.73, 10.1], [b1 + 0.03, 0.73, 12.1], [b1 - 0.03, 0.73, 12.1]], [0, 1, 0], of('boards', 0x8f877d));
  // the wing: render over granite
  gabledCross(m, f, { way: -1, mid, half: 1.85, from: -5.2, to: far, top: 14.18, eave: [2.0, 12.72], foot: 10.1, over: 0.1, ...roof, seed: seed + 11, walls: { low: { ...CREAM, lines: [], holes: low.filter((q) => q.y0 > 10) }, high: { ...CREAM, lines: [], holes: high.filter((q) => q.y0 > 10) }, end: { ...CREAM, lines: [12.55], holes: [sash(mid - 0.485, mid + 0.485, 11.05, 12.38)] } } });
  const stone = (holes, quoins) => ({ worn: { ...FAWN_RUBBLE, quoins }, holes });
  stoneStorey(m, f, { way: -1, mid, half: 2.0, from: -7.2, to: -13.45, y0: FOOT, y1: 10.02, y2: 10.17, seed: seed + 21, walls: { low: stone(low.filter((q) => q.y0 < 10), ['left']), high: stone(high.filter((q) => q.y0 < 10), ['right']), end: stone([sash(mid - 0.49, mid + 0.49, 8.35, 9.5)], ['left', 'right']) } });
  if (!fine) return; roundLamp(m, h, s + 2.35, 10.1); roundLamp(m, h, s + 6.05, 12.2); { const q = f.at(0, -7.25, 0), g = new Frame(q[0], q[2], ...B.t); roundLamp(m, g, -s - 1.95, 10.08); }
  m.box(B, -mid - 0.74, -mid + 0.74, 13.4, 13.49, 9.5, 9.57, SILL, { under: true }); nameSlate(m, B, name, -mid + 1.74, 13.47, 8.75, 0.33); slateVent(m, f, s + 2.9, -5.7, 14.02, 0.7); slateVent(m, f, s + 3.2, -1.6, 13.83, 0.666);
  m.pipe(h, s + 4.05, 0, FOOT + 0.5, 12.6, BLACK); m.pipe(h, b1 - 0.12, 1.0, 9.0, 12.1, BLACK);
  for (const [way, o] of pipes) { const { g, s: k } = outward(f, mid + way * 1.85, way); m.pipe(g, k * o, 0, 10.25, 12.6, BLACK); m.pipe(g, k * o, 0.15, FOOT + 0.4, 10.0, BLACK); m.mesh.bar(g.at(k * o, 0.06, 10.3), g.at(k * o, 0.25, 9.95), 0.035, BLACK, 6); }
}

// The stone wall that keeps the two terraces apart: high against the house, stepped down in great flat stones to a planter of red flowers at its end (P1271).
const divider = (m) => {
  const f = new Frame(...PAIR), worn = { ...FAWN_RUBBLE, size: [0.3, 0.2] }; steppedWall(m, f, { u0: 8.08, u1: 8.62, foot: 7.3, steps: [[-0.25, 2.1, 9.92], [2.1, 2.55, 9.68], [2.55, 2.95, 9.36], [2.95, 3.5, 9.02]], slab: 1, worn, seed: 41 });
  steppedWall(m, f, { u0: 7.98, u1: 9.1, foot: 7.2, steps: [[3.3, 4.55, 8.56]], worn, bed: 8.46, seed: 51 });
};

const SIDES = {
  oyster: { low: [sash(-12.0, -10.95, 11.05, 12.4), sash(-8.25, -7.5, 11.45, 12.4), sash(-11.75, -10.65, 8.35, 9.45)], high: [], pipes: [[-1, -12.7], [1, -12.8]] },
  lobster: { low: [sash(-12.0, -10.95, 11.05, 12.4), sash(-8.25, -7.5, 11.45, 12.4), sash(-11.75, -10.65, 8.35, 9.45), door(-8.0, -7.35, 9.8)], high: [sash(-8.7, -8.1, 11.6, 12.55), door(-8.35, -7.65, 9.9)], pipes: [[-1, -12.7], [1, -12.95]] },
};
function door(a, b, top) { return { u0: a, u1: b, y0: 7.86, y1: top, style: 'door', leaf: 'plank', paint: AQUA, frame: AQUA, sill: false, deep: 0.12 }; }

const oyster = (m) => { house(m, { s: 0, e: W, name: 'oyster', party: true, ...SIDES.oyster, seed: 1 }); divider(m); };
const lobster = (m) => house(m, { s: W, e: 15.49, name: 'lobster', gable: [sash(-2.05, -1.5, 11.35, 12.25), sash(-5.7, -5.1, 10.1, 11.35)], ...SIDES.lobster, seed: 2 });
export const LOBSTER_OYSTER = { 493958705: built(oyster, oysterGarden), 493958706: built(lobster, lobsterGarden) };
