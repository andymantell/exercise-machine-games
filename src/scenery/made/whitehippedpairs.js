// The two white pairs of houses with low hipped roofs on the Garrison slope above west Porthcressa, Hugh Town (A: OpenStreetMap 233004747 with 992434034, its ridge running north; B, lower down: 233004742 with 992434035, its ridge running east),
// and the white bungalow behind them (C: 233006740) with the lower part built on at its north end.
// Read from P447 (2015, over the bay), P1121 (B's south front from close to), P1430, and P84 from the air (the east faces); the cameras solved together with the finished pairs behind and the laser survey's roofs, 1 to 3 pixels. A and B are one plan: two floors,
// a wide and a narrow window to each house upstairs, one small window half way up the stairs in the end wall. The newer slates on B's east half are from P1121.
// Judged, for no photograph shows them: all four backs, the ground floors but for the heads of A's windows, the doors, the lean-to before B (the survey and the map have it, P1121 only its dark roof), the bungalow's west side, north end and doors.
// u runs along each front from its left end (A, C: from south to north, looking east; B: from west to east, looking south), o out; the corner of the eaves is 0, 0. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { pipeRun, telegraphPole } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { vergeBed } from '../kit/roofs.js';
import { gabledBlock, hippedBlock, leanBlock } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';

const A = new Frame(138.547, -504.376, -0.04841, -0.99883), B = new Frame(142.378, -508.812, 0.99678, -0.08017), C = new Frame(138.022, -522.436, 0.02554, -0.99967);
const WALL = of('render', 0xf0eeea), WHITE = gloss(0xf1f2f1), SILL = of('render', 0xeae8e2), PIPE = gloss(0xe6e7e6), SOIL = gloss(0x6d7073, 'grey'), DOOR = gloss(0x3f5563, 'blue'), STEP = of('concrete', 0x9b978c), BED = of('concrete', 0xb3ab9b), BOLD = of('slate', 0x45423f);
const light = (u0, u1, y0, y1, split = [], vent = [0]) => casement(u0, u1, y0, y1, { split, vent }), twin = (u, w, y0, y1) => light(u - w / 2, u + w / 2, y0, y1, [0.5], [0, 0.72]), wide = (u0, u1, y0, y1) => light(u0, u1, y0, y1, [0.25, 0.79], [0, 0, 0]), topped = (u0, u1, y0, y1) => light(u0, u1, y0, y1, [], [0.7]);
const door = (u0, u1, y0, paint = DOOR, leaf = 'half') => ({ u0, u1, y0, y1: y0 + 2.02, style: 'door', leaf, panes: [1, 1], paint, deep: 0.1, sill: false, step: false });
const OLD = { slate: [0x524d49, 0x5a5550, 0x4a4642, 0x625d56], growth: [0x857353, 0x77716a, 0x8f7b56], bed: BOLD }, NEW = { slate: [0x5b5e66, 0x62656d, 0x565961, 0x666a72], growth: [0x757469, 0x6d6d6a], vary: 0.1, bed: BOLD }, RUST = { slate: [0x524a4b, 0x5b5253, 0x4b4446, 0x62595a], growth: [0x7d6c58, 0x746a62], bed: BOLD };
const sills = (m, f, o, back, front, rear) => { const walled = (l) => l.filter((h) => h.style !== 'door'); sillsAt(m, f, o, walled(front), SILL, 0.07); if (m.level > 0.5) sillsAt(m, f.back(0, 0), -back, walled(rear).map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })), SILL, 0.07); };

// ---- A
const pairA = (level) => {
  const m = uncutWalls(level), some = m.level > 0.5, W = [0.37, 13.04, -0.37, -6.83], FLOOR = 10.85;
  const front = [twin(2.2, 1.0, 14.25, 15.25), twin(5.1, 1.3, 14.25, 15.25), twin(8.3, 1.25, 14.25, 15.25), twin(11.45, 1.0, 14.25, 15.25), twin(2.5, 1.3, 11.75, 12.85), door(4.85, 5.7, FLOOR, WHITE, 'glazed'), twin(11.0, 1.3, 11.75, 12.85), door(7.7, 8.55, FLOOR, WHITE, 'glazed')];
  const back = [twin(2.2, 1.15, 14.25, 15.25), topped(4.9, 5.45, 14.5, 15.25), topped(7.9, 8.45, 14.5, 15.25), twin(11.1, 1.15, 14.25, 15.25), twin(2.4, 1.5, 11.85, 12.9), door(4.7, 5.55, FLOOR), door(7.75, 8.6, FLOOR), twin(10.9, 1.5, 11.85, 12.9)];
  hippedBlock(m, A, { u0: W[0], u1: W[1], o0: W[2], o1: W[3], foot: 9.6, eave: 15.77, top: 17.24, inn: 2.9, over: 0.37, walls: { front: { look: WALL, holes: front }, back: { look: WALL, holes: back }, left: { look: WALL, holes: [topped(-3.95, -3.1, 13.35, 14.35)] }, right: { look: WALL, holes: [topped(-3.95, -3.1, 13.35, 14.35)] } },
    slates: { ...OLD, grown: lichen({ ridge: 0.25, all: 0.07, seed: 5 }) }, hips: of('concrete', 0x857b6c), fascia: WHITE, seed: 5 });
  sills(m, A, W[2], W[3], front, back);
  if (some) { for (const u of [4.75, 7.6]) m.box(A, u, u + 1.05, W[2], W[2] + 0.75, 9.9, FLOOR - 0.02, STEP, { under: true }); pipeRun(m, A, [[6.5, 0.06, 15.55], [6.5, -0.3, 15.2], [6.5, -0.3, 10.7]], PIPE); pipeRun(m, A, [[6.35, -7.25, 15.55], [6.35, -6.9, 15.2], [6.35, -6.9, 10.8]], PIPE); pipeRun(m, A, [[9.3, -6.92, 10.8], [9.3, -6.92, 15.3]], SOIL, 0.05); }
  telegraphPole(m, [142, -502.66], 9.0, 17.5, { turn: 0.9 }); // P447 and P1430 both show it; they can't tell its distance to better than a few metres
};

// ---- B: its front stands over lower ground; the lean-to covers both front doors
const pairB = (level) => {
  const m = uncutWalls(level), some = m.level > 0.5, W = [0.35, 12.85, -0.35, -6.64], FLOOR = 9.2;
  const front = [topped(1.5, 2.3, 13.1, 14.05), wide(3.62, 5.9, 12.98, 14.05), { ...wide(7.2, 9.48, 12.98, 14.05), style: { split: [0.21, 0.75], vent: [0, 0, 0] } }, topped(10.8, 11.6, 13.1, 14.05), twin(2.3, 1.5, 10.3, 11.4), twin(11.75, 0.95, 10.3, 11.4)];
  const back = [twin(2.2, 1.15, 13.0, 14.05), topped(4.7, 5.25, 13.25, 14.05), topped(7.85, 8.4, 13.25, 14.05), twin(10.9, 1.15, 13.0, 14.05), twin(2.3, 1.4, 10.5, 11.55), door(4.5, 5.35, FLOOR, WHITE), door(7.75, 8.6, FLOOR, WHITE), twin(10.8, 1.4, 10.5, 11.55)];
  const stair = { look: WALL, holes: [topped(-4.1, -3.25, 12.15, 13.1)] };
  hippedBlock(m, B, { u0: W[0], u1: W[1], o0: W[2], o1: W[3], foot: 7.4, eave: 14.54, top: 15.86, inn: 2.9, over: 0.35, walls: { front: { look: WALL, holes: front }, back: { look: WALL, holes: back }, left: stair, right: stair },
    parts: [[['front', 'back', 'left'], { ...NEW, grown: (u) => (Math.abs(u) < 6.3 ? 0.3 : 0.02) }], [['right'], { ...RUST, grown: lichen({ ridge: 0.2, all: 0.12, seed: 8 }) }]], hips: of('concrete', 0x77716a), fascia: WHITE, seed: 9 });
  sills(m, B, W[2], W[3], front, back);
  const o = W[2], e = 1.0; leanBlock(m, B, { u0: 4.5, u1: 10.6, o0: o, o1: e, top: [o, 11.95], foot: [e + 0.18, 11.42], base: 7.4, walls: { left: { look: WALL }, right: { look: WALL }, long: { look: WALL, holes: [door(5.3, 6.15, FLOOR), door(6.95, 7.8, FLOOR), light(8.4, 10.0, 10.2, 11.2, [0.33, 0.67], [0, 0, 0])] } }, slates: { slate: [0x47484c, 0x4f5054, 0x404145], growth: [0x6f6b60] }, spout: PIPE, seed: 33 });
  if (some) { m.box(B, 5.1, 8.0, e, e + 0.9, 7.4, FLOOR - 0.03, STEP, { under: true }); pipeRun(m, B, [[12.94, -2.83, 13.1], [12.94, -2.83, 8.0]], SOIL, 0.05); pipeRun(m, B, [[12.6, 0.06, 14.25], [12.6, -0.28, 13.95], [12.6, -0.28, 8.0]], PIPE); pipeRun(m, B, [[6.6, -7.05, 14.25], [6.6, -6.72, 13.95], [6.6, -6.72, 9.2]], PIPE); }
};

// ---- C: the bungalow, its ridge running north like A's, and a lower gabled part on its north end against the bank
const bungalow = (level) => {
  const m = uncutWalls(level), some = m.level > 0.5, MID = -3.92, FLOOR = 11.3, cover = of('slate', 0x564d49), crest = of('concrete', 0x5d524b), brown = { slate: [0x544a46, 0x5d534e, 0x4b4340, 0x655a53], growth: [0x857353, 0x7c7064], wide: 0.27, gauge: 0.2 };
  const front = [twin(2.6, 1.15, 12.85, 13.9), twin(5.75, 1.15, 12.85, 13.9)], back = [twin(2.0, 1.15, 12.85, 13.9), door(3.9, 4.75, 11.72, WHITE), twin(6.4, 1.15, 12.85, 13.9)], block = (u0, u1, ridge, o0, o1, eave, fall, walls, seed) => gabledBlock(m, C, { u0, u1, ridge, front: { o: o0, eave: [o0 + 0.25, eave] }, back: { o: o1, eave: [o1 - 0.25, eave] }, foot: 9.4, over: [0.06, 0.06], cover, slates: { ...brown, grown: lichen({ ridge: 0.25, all: 0.1, seed }) }, crest, fascia: WHITE, spout: PIPE, seed, walls });
  block(0.12, 8.42, [MID, 16.4], -0.25, -7.59, 14.32, 0, { front: { look: WALL, holes: front }, back: { look: WALL, holes: back }, left: { look: WALL, verge: WALL }, right: { look: WALL, verge: WALL } }, 17);
  const low = [door(9.3, 10.15, FLOOR - 0.6, WHITE), twin(11.2, 0.95, 12.6, 13.6)], R = -5.55; block(8.4, 12.3, [R, 15.28], -3.75, -7.35, 14.3, 0, { front: { look: WALL, holes: low }, back: { look: WALL, holes: [twin(10.4, 1.1, 12.75, 13.8)] }, left: null, right: { look: WALL, verge: WALL } }, 23);
  sills(m, C, -0.25, -7.59, front, back); sillsAt(m, C, -3.75, [low[1]], SILL, 0.06);
  vergeBed(m, C, 0.1, [[-7.84, 14.32], [MID, 16.4], [0, 14.32]], { w: 0.1, look: BED, side: -1 }); if (some) { m.box(C, 9.2, 10.25, -3.75, -2.9, 9.4, FLOOR - 0.62, STEP, { under: true }); pipeRun(m, C, [[8.3, -0.02, 14.15], [8.3, -0.19, 13.9], [8.3, -0.19, 9.9]], PIPE); }
};

export const WHITE_HIPPED_PAIRS = { 233004747: built(pairA), 992434034: built(() => {}), 233004742: built(pairB), 992434035: built(() => {}), 233006740: built(bungalow) };
