// Two pairs of pale houses on the Garrison slope above west Porthcressa, Hugh Town, just below Haycocks (OpenStreetMap 992434049 and 992434048 to the south, 232913829 and 992434047 to the north): one plan, each pair the mirror of its halves, two floors,
// a small gabled porch to each house, three stacks along each ridge, and low slated stores between the pairs and at the north end; with the brown shed (992434045) below the south corner.
// Read from P447 (2015, the fronts and south gables), P445 (2015, a very long lens from Town Beach: the roofs, stacks and rooflights), P1430, P44 (2018, the north pair from behind), and P84 and P210 for the porches; four cameras solved with the laser survey,
// about 1 pixel each (P447 has under 6 pixels to a metre, P445 and P44 17).
// Judged: the ground floors, which bushes and roofs hide but for two windows and the heads of the porches; the porches' sides; everything behind but the north pair's roof and one window; the stores' doors; the shed's door and roof; how far the south solar panels run; the panes of all windows.
// u runs along each front from south to north, o out to the east; heights are above mean sea level. The north pair stands 0.6 m higher.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { cappedStack, plainPot } from '../kit/chimneys.js';
import { pipeRun } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { feltShed, gabledPorch } from '../kit/porches.js';
import { solarPanels, vergeBed } from '../kit/roofs.js';
import { gabledBlock, partyWall } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';

const S = new Frame(123.058, -505.22, -0.04182, -0.99913), N = new Frame(123.325, -526.707, -0.03974, -0.99921);
const WHITE = gloss(0xf1f2f0), SILL = of('render', 0xe9e4da), GUTTER = gloss(0x55524e, 'grey'), CAP = of('concrete', 0xb3a894), BED = of('concrete', 0xb7ad9c), POT = of('render', 0x8a7767), STEEL = gloss(0x3d4043, 'grey'), DOOR = gloss(0x4d5a62, 'grey'), SHED = gloss(0x6c7a78, 'grey');
const COVER = of('slate', 0x544e4a), CREST = of('concrete', 0x50463f), GREYBACK = of('render', 0xb9b2a6);
const tiles = (seed, all = 0.1) => ({ slate: [0x524d4a, 0x5a5551, 0x494543, 0x625c57], growth: [0x857353, 0x77716a, 0x8f7b56], grown: lichen({ ridge: 0.3, all: all * 0.6, seed }), wide: 0.24, gauge: 0.18, vary: 0.2 });
const light = (u0, u1, y0, y1, split = [0.5], vent = [0, 0.72]) => casement(u0, u1, y0, y1, { split, vent });
const door = (u0, u1, y0, y1, paint, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, panes: [1, 1], paint, deep: 0.1, sill: false, step: false });

// ---- each pair: its frame, what it adds to the heights of the south one, its roof, the finish of front and gable, its stacks with their colours
const A = 0.13, Z = 15.54, MID = 7.79, BACK = -7.02;
const PAIRS = {
  S: { f: S, up: 0, ridge: [-3.34, 20.5], eave: [0.2, 17.96], rear: [-7.2, 17.84], front: of('render', 0xded8d0), gable: of('render', 0xeee5d5), porch: of('render', 0xeeebe4), stacks: [[0.5, 21.45, 0xaa9c80], [MID, 21.38, 0xe2dccf], [15.24, 21.46, 0xd8d0bd]], floor: 13.35 },
  N: { f: N, up: 0.6, ridge: [-3.48, 21.1], eave: [0.2, 18.57], rear: [-7.2, 18.6], front: of('render', 0xe9dfd7), gable: of('render', 0xeadccf), porch: of('render', 0xf0ece6), stacks: [[0.42, 22.0, 0xb0a48c], [MID, 21.84, 0xb39b6c], [15.26, 21.82, 0xb8ad98]], floor: 13.9 },
};

const house = (P, north) => (level) => {
  const m = uncutWalls(level), { f, up, ridge, eave, rear, front: look, gable, floor } = P, some = m.level > 0.5, lap = m.level <= 1 ? 0.02 : 0, u0 = north ? MID : A, u1 = north ? Z : MID, turn = (a, b) => (north ? [15.67 - b, 15.67 - a] : [a, b]);
  const up0 = 16.86 + up, up1 = up ? 18.5 : 17.9, lo0 = 14.55 + up, lo1 = 15.85 + up, PU = north ? 11.72 : 4.05;
  const front = [light(...turn(2.05, 3.0), up0 + (up ? 0.1 : 0), up1), light(...turn(5.72, 6.67), up0 + (up ? 0.1 : 0), up1), light(...turn(0.85, 1.72), lo0, lo1), light(...turn(5.75, 6.65), lo0, lo1)];
  const back = [light(...turn(1.2, 2.1), up0 + 0.3, up1 - 0.1), light(...turn(4.4, 5.3), up0 + 0.3, up1 - 0.1), light(...turn(1.0, 2.3), lo0 + 0.1, lo1), door(...turn(4.5, 5.35), floor + 0.02, floor + 2.02, WHITE)];
  gabledBlock(m, f, {
    u0: north ? u0 - lap : u0, u1: north ? u1 : u1 + lap, ridge, front: { o: 0, eave: [eave[0], eave[1]] }, back: { o: BACK, eave: rear }, foot: floor - 1.5, cover: COVER, slates: tiles(up ? 7 + north : 3 + north, up ? 0.12 : 0.08), crest: CREST, fascia: WHITE, spout: GUTTER, seed: (up ? 31 : 11) + north,
    walls: { front: { look, holes: front }, back: { look: GREYBACK, holes: back }, left: north ? null : { look: gable, verge: gable, holes: up ? [] : [light(-3.72, -3.05, 17.42, 18.06, [])] }, right: north ? { look: gable, verge: gable } : null },
  });
  if (m.level <= 1) partyWall(m, f, MID, north ? -1 : 1, { foot: floor, ridge, front: [0, eave[1]], back: [BACK, rear[1]], look }); // from afar each half is looked at by itself
  sillsAt(m, f, 0, front, SILL, 0.07); if (some) sillsAt(m, f.back(0, 0), -BACK, back.slice(0, 3).map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })), SILL, 0.07);
  // the porch, its roof's edges dark against the white
  gabledPorch(m, f, { u: PU, half: 1.34, out: 1.42, peak: 16.9 + up, eave: 15.62 + up, look: P.porch, cover: COVER, tiles: CREST, boards: false, foot: floor - 1.2, front: some ? [door(PU - 0.44, PU + 0.44, floor + 0.08, floor + 2.14, DOOR, 'glazed')] : [], side: some ? [{ ...casement(0, 1, floor + 1.05, floor + 1.85, { split: [], vent: [0] }), o0: 0.45, o1: 1.0 }] : [] });
  if (some) m.box(f, PU - 0.7, PU + 0.7, 1.4, 1.95, floor - 1.1, floor + 0.05, CAP, { under: true });
  // stacks: the south half has the one at its end and the shared one
  for (const [i, [u, y, hue]] of P.stacks.entries()) if (north ? i === 2 : i < 2) {
    cappedStack(m, f, { u, o: ridge[0], l: 0.56, w: 0.98, y0: ridge[1] - 1.24, y1: y, look: of('render', hue), cap: CAP }); if (i === 1 && some) { plainPot(m, f, u, ridge[0] + 0.25, y, { high: 0.22, look: POT }); plainPot(m, f, u, ridge[0] - 0.25, y, { high: 0.22, look: POT, cowl: STEEL }); }
  }
  if (!north) vergeBed(m, f, u0 + 0.04, [[rear[0], rear[1]], ridge, [eave[0], eave[1]]], { w: 0.1, look: BED, side: -1 }); else vergeBed(m, f, u1 - 0.04, [[rear[0], rear[1]], ridge, [eave[0], eave[1]]], { w: 0.1, look: BED, side: 1 });
  if (!up && north) for (const u of [9.75, 12.65]) m.skylight(f, { u0: u, u1: u + 0.92, mid: ridge[0], ridge: ridge[1], o: eave[0], y: eave[1], from: 0.13, to: 0.35 });
  if (up) { const g = f.back(0, 0), y = (o) => ridge[1] + ((rear[1] - ridge[1]) * (o - ridge[0])) / (rear[0] - ridge[0]), [a, b, n] = north ? [8.28, 14.68, 4] : [1.5, 6.62, 3]; solarPanels(m, g, { u0: -b, u1: -a, top: [4.8, y(-4.8)], foot: [6.5, y(-6.5)], across: n, down: 2, cells: of('render', 0x171b2b), frame: of('render', 0x10131c) });
    m.flat(g, [[-b, 4.8, y(-4.8) + 0.07], [-a, 4.8, y(-4.8) + 0.07], [-a, 6.5, y(-6.5) + 0.07], [-b, 6.5, y(-6.5) + 0.07]], [0, 0.5, 1], of('render', 0x10131c)); } // no tiles show between them
  if (some) for (const u of north ? [] : up ? [1.84, MID - 0.15] : [MID - 0.15]) pipeRun(m, f, [[u, 0.2, eave[1] - 0.12], [u, 0.06, eave[1] - 0.42], [u, 0.06, floor - 0.1]], GUTTER);
  // its store, built on at its end
  const s = north ? [Z - 0.05, up ? 18.55 : 18.52] : up ? [-2.98, A + 0.05] : null; if (s) store(m, f, s, up ? 17.62 : 17.5, floor + 0.05, north ? { right: !!up } : {}, look, (up ? 50 : 40) + north);
};

// ---- a low slated store: one door and a small window to the front, one door behind
function store(m, f, [u0, u1], top, floor, ends, look, seed) {
  const some = m.level > 0.5, c = (u0 + u1) / 2, O = [-1.95, -6.45], hang = top - 1.35, walls = { look };
  gabledBlock(m, f, { u0, u1, ridge: [-4.1, top], front: { o: O[0], eave: [O[0] + 0.16, hang] }, back: { o: O[1], eave: [O[1] - 0.16, hang] }, foot: floor - 1.4, cover: COVER, slates: tiles(seed, 0.14), crest: CREST, fascia: WHITE, spout: GUTTER, seed,
    walls: { front: { ...walls, holes: some ? [door(c - 0.95, c - 0.12, floor + 0.05, floor + 2.0, SHED, 'boards'), light(c + 0.35, c + 0.95, floor + 1.05, floor + 1.75, [])] : [] }, back: { look: GREYBACK, holes: some ? [door(c - 0.4, c + 0.42, floor + 0.05, floor + 2.0, SHED, 'boards')] : [] }, left: ends.left ? walls : m.level <= 1 ? walls : null, right: ends.right ? walls : m.level <= 1 ? walls : null } });
}

// ---- the brown shed on the bank below the south corner (P447: brown boards under a paler edge)
const SHED_AT = new Frame(126.6, -503.0, -0.0963, -0.99535);
const shed = (m) => feltShed(m, SHED_AT, { u0: 0.05, u1: 3.05, deep: 1.85, ridge: 14.78, eave: 14.3, foot: 10.3, walls: { front: [{ ...door(1.05, 1.9, 12.25, 14.1, of('boards', 0x54453a), 'boards'), frame: of('boards', 0x54453a) }] }, look: of('boards', 0x5b4a3e), trim: of('boards', 0x8d7c6a), felt: of('concrete', 0x67625a), seed: 71 });

export const GARRISON_PAIRS = { 992434049: built(house(PAIRS.S, false)), 992434048: built(house(PAIRS.S, true)), 232913829: built(house(PAIRS.N, false)), 992434047: built(house(PAIRS.N, true)), 992434045: built(shed) };
