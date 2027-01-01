// Three houses on the slope above Porthmellon, Hugh Town, next to the band of dormers: the yellow house with a stone ground floor (OpenStreetMap 232911339), the house hung with blue-grey slates under two gablets (232911344), and behind them the white house with a tall slim chimney and a long dormer (233004441).
// From P102 and P120 over the town and P84 from the air the other way, each camera solved again on these three roofs (2 to 3 pixels), with the laser survey (ridges and eaves within 15 cm of it).
// Y, P and G: u along the ridge, left to right as seen from the front, o out to the front; zero in the middle of the walls. Heights are above mean sea level. Y and P look west over the town, G's front here is its north side, the one with the dormer.
// Judged: what shrubs hide of both ground floors, the yellow house's back and south end, the two ends of the slate-hung one, and the white house's south side. What the yellow house's north gable is hung with is read from its dark colour only.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { cappedStack, plainPot } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { gabledPorch } from '../kit/porches.js';
import { shedDormer, tiledFace, tileSlope } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall, pentBlock } from '../kit/walls.js';
import { upAndOver } from '../kit/windows.js';

const UPVC = gloss(0xf1f2f2), WHITE = of('render', 0xf0eee8), YELLOW = of('render', 0xf7e2b8), IVORY = of('render', 0xeee6d6), LID = of('concrete', 0x85868a), CAP = of('concrete', 0x9a958c), TEAL = gloss(0x4f7478), CLAY = of('concrete', 0x9c5a44);
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const door = (u0, y0, more = {}) => ({ u0, u1: u0 + 0.9, y0, y1: y0 + 2.0, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.1, sill: false, ...more });
const tiles = (far, tones, moss, grown, size = {}) => ({ far, tones, wide: 0.3, gauge: 0.3, high: 0.02, growth: { tones: moss, grown: lichen(grown) }, ...size });
const laid = (kind) => (m, f, { u0: a, u1: b, top, foot, seed }) => tileSlope(m, f, { left: () => a, right: () => b, top, foot, kind, seed });
const GREY = tiles(0x706a69, [0x6d6767, 0x736d6b, 0x6a6464, 0x767070], [0x7d7568, 0x857b6b], { ridge: 0.15, all: 0.03, seed: 21 });
const BLUE = tiles(0x454954, [0x464a55, 0x41454f, 0x4b4f5a, 0x444852], [0x666962, 0x5d605b], { ridge: 0.05, all: 0.02, seed: 22 });
const BROWN = tiles(0x6b5950, [0x69574e, 0x6e5c53, 0x655349, 0x715f56], [0x776858, 0x7c6e5b], { ridge: 0.2, all: 0.03, seed: 23 }, { gauge: 0.34 });
const HUNG_BLUE = { look: of('slate', 0x7c8491), hung: { size: [0.25, 0.19], uneven: 0.08, vary: 0.1, lip: 0.05, tones: [[0x79818e, 0.4], [0x808894, 0.35], [0x757d89, 0.25]].map(([c, s]) => [of('slate', c).color, s]), hung: of('slate', 0x7c8491) } };
const HUNG_DARK = { look: of('slate', 0x4d525c), hung: { size: [0.25, 0.19], uneven: 0.08, vary: 0.12, lip: 0.05, tones: [[0x4b505a, 0.5], [0x525761, 0.3], [0x464b54, 0.2]].map(([c, s]) => [of('slate', c).color, s]), hung: of('slate', 0x4d525c) } };
const roof = (kind, crest) => ({ cover: of('slate', kind.far), lay: laid(kind), crest, spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.18 } });
const fine = (m, v) => (m.level > 0.5 ? v : []), fall = (r, e) => (r[1] - e[1]) / Math.abs(e[0] - r[0]), on = (r, e, o) => r[1] - fall(r, e) * Math.abs(o - r[0]);
// The white edge of a roof from afar, where no gutter is drawn: along [o, y], the slates' foot.
const edge = (m, f, u0, u1, [o, y]) => { if (m.level <= 1) m.flat(f, [[u0, o + 0.02, y - 0.13], [u1, o + 0.02, y - 0.13], [u1, o + 0.02, y], [u0, o + 0.02, y]], [0, 1, 0], { ...UPVC, whole: true }); };

// ---- the yellow house
const turn = (deg) => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
const Y = new Frame(777.31, -483.35, ...turn(76.7)), YR = [1.49, 27.03], YE = [4.1, 25.55], YB = [-4.18, 23.83], YW = 3.85, YF = 19.9, BAND = 22.75, NORTH = -4.94, STEP = -3.4, SOUTH = 4.94;
const STONE = { worn: { tones: hexes([0xa09a90, 0x938d83, 0xa8a196, 0x8b867d, 0x9b9184]), mortar: of('concrete', 0xaaa498), far: of('coursed', 0x9a958c), high: [0.18, 0.32], long: [0.3, 0.9], joint: 0.012, out: 0.007, moss: 0, pale: 0.1, cell: 0.14, fit: true } };
function yellow(m) {
  const back = (o) => [o, on(YR, YB, o)], same = { ridge: YR, foot: YF, ...roof(GREY, of('concrete', 0x6b6461)) }, front = { o: YW, eave: YE }, up = (u) => pane(u, u + 1.2, 24.0, 25.12, [u + 0.6]);
  const upper = (u0, u1) => ({ look: YELLOW, foot: BAND, holes: fine(m, [-3.5, -0.75, 2.05].map(up).filter((h) => h.u0 > u0 && h.u1 < u1)) });
  // the main part, whose slates run down low behind, and its north end, where they stop half way
  gabledBlock(m, Y, { u0: STEP, u1: SOUTH, front, back: { o: -4.0, eave: YB }, over: [0.02, 0.12], ...same, seed: 31, walls: {
    back: { look: IVORY, holes: fine(m, [door(-1.9, 21.45), pane(-0.4, 1.2, 22.4, 23.4, [0.4]), pane(2.4, 3.6, 22.4, 23.4, [3.0])]) }, right: { look: YELLOW, holes: fine(m, [pane(0.9, 2.1, 24.3, 25.4, [1.5]), pane(-2.9, -1.7, 22.3, 23.3)]) } } });
  gabledBlock(m, Y, { u0: NORTH, u1: STEP + 0.02, front, back: { o: -1.8, eave: back(-1.95) }, over: [0.12, 0], ...same, seed: 31, walls: { back: { look: IVORY, holes: fine(m, [pane(-4.6, -3.8, 23.4, 24.3)]) }, left: { ...HUNG_DARK, foot: 22.6 } } });
  laidFlank(m, Y, NORTH, -1, { o0: -1.8, o1: YW, y0: YF, top: 22.62 }, { look: IVORY });
  laidFlank(m, Y, STEP, -1, { o0: -4.0, o1: -1.8, y0: YF, top: [[-4.0, back(-4.0)[1] - 0.05], [-1.8, back(-1.8)[1] - 0.05]] }, { look: IVORY });
  // its front: yellow over stone, with the slates of the gable brought round the corner
  const head = on(YR, YE, YW) - 0.15, corner = -4.42; laidWall(m, Y, { u0: corner, u1: SOUTH, o: YW, y0: BAND, top: [[corner, head], [SOUTH, head]] }, upper(NORTH, SOUTH), 1, 32); laidWall(m, Y, { u0: NORTH, u1: corner, o: YW, y0: 22.6, top: [[NORTH, head], [corner, head]] }, HUNG_DARK, 1, 33);
  laidWall(m, Y, { u0: NORTH, u1: SOUTH, o: YW, y0: YF, top: [[NORTH, BAND], [SOUTH, BAND]] }, { ...STONE, holes: fine(m, [pane(-3.65, -2.4, 21.15, 22.25, [-3.02]), { ...pane(-0.7, 0.95, 20.1, 22.3, [0.12]), ledge: null }, pane(2.45, 3.75, 21.15, 22.25, [3.1])]) }, 1, 34);
  m.box(Y, corner, SOUTH, YW - 0.05, YW + 0.035, BAND - 0.07, BAND + 0.04, IVORY, { under: true });
  // the piece of the low slope that runs on past its south end, over a store (the survey)
  pentBlock(m, Y, { u0: SOUTH - 0.02, u1: 5.44, high: [-2.2, back(-2.2)[1] + 0.05], low: [-4.0, back(-4.0)[1] + 0.05], foot: 20.5, cover: of('slate', GREY.far), lay: (g, f, { u0: a, u1: b, rows: [A, B] }) => tileSlope(g, f, { left: () => a, right: () => b, top: A, foot: B, kind: GREY, seed: 35 }), verge: UPVC, over: [0, 0.06, 0.05, 0.15], walls: { front: { look: IVORY }, back: { look: IVORY }, right: { look: IVORY } } });
  // the low flat-roofed part at its north end (the survey)
  pentBlock(m, Y, { u0: -6.5, u1: NORTH + 0.02, high: [-1.8, 22.95], low: [3.1, 22.75], foot: YF, cover: LID, verge: of('boards', 0x6f6358), walls: { front: { look: IVORY, holes: fine(m, [door(-6.15, 20.1)]) }, back: { look: IVORY }, left: { look: IVORY, holes: fine(m, [pane(-0.2, 1.2, 21.5, 22.4, [0.5])]) } } });
  cappedStack(m, Y, { u: -4.55, o: -0.95, l: 0.5, w: 0.5, y0: 24.75, y1: 27.45, look: of('render', 0x55524f), cap: of('concrete', 0x47454a) });
  edge(m, Y, NORTH - 0.12, SOUTH + 0.12, YE); edge(m, Y.back(0, 0), -SOUTH - 0.12, -STEP, [-YB[0], YB[1]]);
  if (m.level > 1) { downpipe(m, Y, corner + 0.1, YW, 20.2, 25.45, UPVC); downpipe(m, Y, SOUTH - 0.12, YW, 20.2, 25.45, UPVC); downpipe(m, Y.back(0, 0), -SOUTH + 0.2, 4.0, 21.5, 23.7, UPVC); }
}

// ---- the house hung with slates
const P = new Frame(768.14, -498.5, ...turn(83.2)), PR = [0.28, 27.05], PE = [3.53, 24.67], PB = [-3.45, 24.6], PW = 3.2, PF = 19.3, PU = 4.47, HANG = 22.08, GABLETS = [-2.45, 2.85], PORCH = { u: 0.25, out: 1.85 };
function hung(m) {
  const blue = (more) => ({ ...HUNG_BLUE, ...more }), three = (c) => pane(c - 0.68, c + 0.68, 23.0, 24.35, [c - 0.26, c + 0.26]), crest = of('concrete', 0x9a5646), skin = roof(BLUE, crest);
  gabledBlock(m, P, { u0: -PU, u1: PU, ridge: PR, front: { o: PW, eave: PE }, back: { o: -PW, eave: PB }, foot: PF, over: [0.1, 0.1], gaps: GABLETS.map((c) => [c - 1.05, c + 1.05]), ...skin, seed: 41, walls: {
    front: blue({ foot: HANG, sill: 24.62, holes: fine(m, GABLETS.map(three)) }), back: { look: WHITE, holes: fine(m, [pane(1.5, 2.5, 23.45, 24.3), pane(-1.5, -0.3, 23.45, 24.3, [-0.9]), pane(-3.6, -2.4, 23.45, 24.3, [-3.0]), door(-0.4, 19.95), pane(1.5, 2.9, 20.9, 21.95, [2.2]), pane(-3.4, -2.0, 20.9, 21.95, [-2.7])]) },
    left: { look: WHITE, holes: fine(m, [pane(-1.7, -0.7, 23.3, 24.3)]) }, right: { look: WHITE, holes: fine(m, [pane(0.6, 1.6, 23.3, 24.3), pane(-2.2, -1.0, 20.9, 21.95, [-1.6])]) } } });
  // two gablets standing in the line of the eaves
  for (const c of GABLETS) gabledCross(m, P, { way: 1, mid: c, half: 1.06, from: 2.2, to: PW, top: 25.47, eave: [1.24, 24.66], over: 0.3, foot: 24.58, ...skin, spout: null, barge: { look: UPVC, high: 0.26 }, seed: 43 + c, walls: { end: blue() } });
  const main = (o) => on(PR, PE, o), pitch = 0.81 / 1.24, O = [2.78, 3.38]; // the big roof runs on beside each of them as far as the valley
  for (const c of GABLETS) for (const s of [-1, 1]) { const v = O.map((o) => c + s * Math.min(1.06, Math.max(0, (25.47 - main(o)) / pitch - 0.06))); tiledFace(m, P, [[v[0], O[0], main(O[0]) - 0.03], [c + s * 1.07, O[0], main(O[0]) - 0.03], [c + s * 1.07, O[1], main(O[1]) - 0.03]], BLUE, 47); }
  // white render below, with the garage at its right-hand end
  laidWall(m, P, { u0: -PU, u1: PU, o: PW, y0: PF, top: [[-PU, HANG + 0.02], [PU, HANG + 0.02]] }, { look: WHITE, holes: fine(m, [pane(-3.5, -1.9, 20.5, 21.7, [-3.0, -2.4]), { u0: 2.2, u1: 3.62, y0: PF + 0.05, y1: 21.5, style: null, deep: 0.1 }]) }, 1, 45);
  if (m.level > 0.5) upAndOver(m, P, { u0: 2.2, u1: 3.62, y0: PF + 0.05, y1: 21.5, o: PW, deep: 0.1, look: gloss(0xd3d6da) });
  // the porch before its door
  const g = P.at(0, PW, 0), F = new Frame(g[0], g[2], ...P.t); gabledPorch(m, F, { u: PORCH.u, half: 1.35, out: PORCH.out, peak: 23.1, eave: 22.1, look: WHITE, foot: PF, cover: of('slate', BLUE.far), tiles: crest, board: UPVC, front: fine(m, [door(PORCH.u - 0.45, PF + 0.25)]), side: fine(m, [{ ...pane(0.5, 1.3, 20.7, 21.6), o0: 0.5, o1: 1.3 }]) });
  // white boards up its corners, and its pipes
  for (const [a, b] of [[-PU, -PU + 0.14], [PU - 0.2, PU]]) m.box(P, a, b, PW, PW + 0.075, HANG, 24.75, UPVC, { under: true, back: true });
  m.box(P, -PU, PU, PW, PW + 0.07, HANG - 0.05, HANG + 0.03, UPVC, { under: true });
  if (m.level > 1) { downpipe(m, F, 1.72, 0.05, 19.5, 24.55, gloss(0x5c626d)); downpipe(m, P.back(0, 0), PU - 0.15, PW, 19.7, 24.5, UPVC); }
  edge(m, P, -PU - 0.1, PU + 0.1, PE); edge(m, P.back(0, 0), -PU - 0.1, PU + 0.1, [-PB[0], PB[1]]);
  cappedStack(m, P, { u: -PU + 0.37, o: 0.2, l: 0.74, w: 0.74, y0: 26.1, y1: 27.68, look: WHITE, cap: of('render', 0xe4e0d8) }); plainPot(m, P, -PU + 0.37, 0.2, 27.68, { high: 0.2, look: CLAY });
}

// ---- the white house behind them, seen from its north side
const G = new Frame(792.16, -498.59, ...turn(160.8)), GR = [0.18, 28.88], GE = [3.55, 26.2], GB = [-3.55, 25.98], GW = 3.3, GF = 21.8, GU = 5.4, D0 = -5.0, D1 = 2.15, DT = 27.2;
function white(m) {
  const slopes = roof(BROWN, of('concrete', 0x6a5148));
  gabledBlock(m, G, { u0: -GU, u1: GU, ridge: GR, front: { o: GW, eave: GE }, back: { o: -GW, eave: GB }, foot: GF, over: [0.1, 0.1], gaps: [[D0 - 0.02, D1 + 0.02]], ...slopes, seed: 51, walls: {
    front: { look: IVORY, sill: 26.3, holes: fine(m, [door(0.6, GF + 0.15), pane(-3.6, -2.0, 22.9, 24.0, [-2.8]), pane(-1.0, 0.0, 22.9, 24.0), pane(3.3, 4.5, 22.9, 24.0, [3.9])]) },
    back: { look: IVORY, holes: fine(m, [pane(-4.1, -2.5, 22.7, 23.9, [-3.3]), { ...pane(-0.9, 0.9, 21.95, 24.0, [0]), ledge: null }, pane(2.6, 4.2, 22.7, 23.9, [3.4])]) },
    left: { look: IVORY, holes: fine(m, [pane(-0.62, 0.6, 24.7, 26.6, [0]), { ...pane(-0.75, 0.2, 21.95, 23.95), ledge: null }, pane(2.0, 2.7, 23.3, 23.95)]) }, right: { look: IVORY } } });
  // the long dormer under slates of its own that start at the ridge, its windows close under its eave
  const rise = (GR[1] - 0.03 - DT) / (GW - GR[0]), y0 = 26.15, w = (u) => pane(u, u + 1.4, 26.3, 26.98, [u + 0.7], { deep: 0.06, paint: TEAL, ledge: UPVC });
  shedDormer(m, G, { u0: D0, u1: D1, o: GW + 0.01, y0, y1: DT, slope: rise + (DT - y0) / (GW - GR[0]), rise, holes: fine(m, [w(-3.75), w(-2.05), w(-0.5)]), look: gloss(0xdfe3e2), cover: of('slate', 0x423a38), edge: UPVC, trim: UPVC, over: 0.12, high: 0.16 });
  edge(m, G, D1, GU + 0.1, GE); edge(m, G.back(0, 0), -GU - 0.1, GU + 0.1, [-GB[0], GB[1]]);
  // the tall chimney at the dormer's end
  cappedStack(m, G, { u: 2.5, o: 2.72, l: 0.56, w: 0.56, y0: 25.95, y1: 29.45, look: IVORY, cap: CAP });
  if (m.level > 1) { downpipe(m, G, GU - 0.15, GW, 22.0, 26.1, UPVC); downpipe(m, G.back(0, 0), -GU + 0.15, GW, 22.0, 25.9, UPVC); }
}
export const YELLOW_ABOVE_PORTHMELLON = { 232911339: built(yellow), 232911344: built(hung), 233004441: built(white) };
