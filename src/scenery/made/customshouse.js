// The Old Customs House in the lane behind The Bank, Hugh Town, and the white house joined to its left (one outline on OpenStreetMap, 233006944); and across the lane the far end of the long white house that begins with Prospect (992434137).
// P1401 looks square at the Customs House's front through the gap from Hugh Street: painted rubble, a boarded meter door, an oval plate. P92 shows the backs and roofs of all three from the air, its camera solved with the laser survey's roofs.
// Judged, as no photograph shows them: the left house's front but for its bare render and white pipe, the top of the front gable (the survey's; it has a bump there that may be a small stack, which P92 does not show, so there is none), the side to the lane on the north-west, the end and back of the long house, all doors but one.
// Its front door has the round-headed glass of P1401, with a net behind it.
// Left out: the year on the plate, which can't be read, and a wire up the front.
// H: u along the front from the south-east, o out to the lane. F: Prospect's own front, which the long house carries on. Heights are above mean sea level.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, mirrored, of } from '../kit/basics.js';
import { bowedLettering } from '../kit/lettering.js';
import { ovalBoard } from '../kit/fittings.js';
import { slatePitch } from '../kit/roofs.js';
import { backBlock, laidWall, PAINTED_RUBBLE, plainAfar as plain, wallFace } from '../kit/walls.js';

const H = new Frame(204.2, -565.4, -0.768, -0.64), FOOT = 3.3, JOIN = 5.1, CORNER = 11.3, DEEP = -9.4, MID = 8.25, TOP = 10.05, LOW = 8.4, HIGH = 8.5;
const WHITE = of('render', 0xeff0f1), SMOOTH = of('render', 0xe9ebec), PALE = of('render', 0xdfe6ea), UPVC = gloss(0xf3f4f4), TRIM = gloss(0xe6e7e6), BROWN = gloss(0x2a1512, 'brown'), BLACK = gloss(0x17181a, 'black'), GREYSILL = of('concrete', 0xb4b3aa), LINE = of('concrete', 0x8b9093), TILES = of('concrete', 0x55585d), LEAD = of('concrete', 0x8e959a);
const SLATES = { slate: [0x4a4f56, 0x53585f, 0x42474e, 0x5b6067], growth: [0x62625a, 0x6d6c62], vary: 0.18, grown: lichen({ ridge: 0.2, all: 0.08, seed: 4 }) }, EDGE = { fascia: TRIM, spout: TRIM, high: 0.1 };
const light = (u0, u1, y0, y1, style = { split: [] }, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.09, ajar: false, sill: false, ...more });

// ---- the Customs House: its gable to the lane
const WIDE = light(6.25, 8.07, 4.68, 5.52, { split: [], net: 'full' }, { deep: 0.07 }), LIGHTS = light(6.25, 8.07, 5.52, 5.9, { split: [0.49], net: 'full' }, { deep: 0.07 }), UPPER = light(6.55, 7.78, 7.26, 8.46, { split: [0.5], vent: [0.5, 0.5], net: 'full' }, { deep: 0.1 }), NARROW = light(10.05, 10.6, 7.24, 8.42, { split: [], vent: [0.52], net: 'full' }, { deep: 0.1 });
const DOOR = { u0: 10.02, u1: 10.876, y0: 3.817, y1: 5.893, style: 'door', leaf: 'half', sun: { stile: 0.06, net: true }, lock: 'left', plate: [0.77, 0.85], platelook: UPVC, paint: BROWN, frame: UPVC, sill: false, step: false, deep: 0.07 }, OVER = light(9.857, 10.8, 5.95, 6.375, { split: [], curtains: false }, { frame: 0.03, deep: 0.1, paint: BROWN });
function front(m) {
  const holes = [WIDE, LIGHTS, UPPER, NARROW, DOOR, OVER], top = [[JOIN, LOW], [MID, TOP - 0.03], [CORNER, HIGH]], fine = m.level > 1;
  if (fine) wallFace(m, H, { u0: JOIN, u1: CORNER, y0: FOOT, top, holes, stone: { ...PAINTED_RUBBLE, swell: 0.013, split: 0.6, rag: 0.09, high: [0.12, 0.32], long: [0.16, 0.6] }, seed: 7 }); else plain(m, H, { u0: JOIN, u1: CORNER, y0: FOOT, top, look: PAINTED_RUBBLE.look, holes });
  if (!fine) return; const box = (a, b, y, z, out, look) => block(m, H, a, b, -0.05, out, y, z, look, { c: 0.006 });
  for (const [a, b] of [[5.2, 7.2], [7.22, 7.68], [7.7, 8.5], [8.52, 9.9], [9.92, 11.3]]) m.box(H, a, b, 0, 0.34, 3.3, 3.74, of('concrete', 0x605e5b)); // the strip of old concrete along its foot
  // smooth plaster round the wide window, its thin slab and long sill; sills and slabs of the others
  for (const q of [[5.9, 6.25, 4.66, 6.0], [8.07, 8.35, 4.66, 6.0], [6.25, 8.07, 5.9, 6.0]]) box(...q, 0.03, SMOOTH); box(6.08, 8.18, 5.93, 6.0, 0.1, GREYSILL); box(5.87, 8.39, 4.56, 4.67, 0.1, SMOOTH);
  box(6.5, 7.84, 7.2, 7.26, 0.08, GREYSILL); box(6.5, 7.84, 8.46, 8.52, 0.06, SMOOTH); box(10.0, 10.67, 7.18, 7.24, 0.08, GREYSILL); box(9.98, 10.9, 6.49, 6.62, 0.045, SMOOTH); box(9.8, 10.87, 6.425, 6.49, 0.08, GREYSILL); box(9.8, 10.86, 6.375, 6.425, 0.04, SMOOTH); box(9.8, 10.02, 3.7, 5.9, 0.03, SMOOTH); box(9.8, 9.857, 5.9, 6.38, 0.03, SMOOTH); box(10.876, 10.96, 3.7, 6.38, 0.03, SMOOTH); box(9.84, 10.88, 5.895, 5.95, 0.035, UPVC);
  block(m, H, 10.06, 10.9, -0.1, 0.12, 3.5, 3.81, of('concrete', 0xd6d4c8), { c: 0.015 });
  // the boarded door of the meters on its two white straps
  for (let i = 0; i < 6; i++) m.box(H, 8.49 + i * 0.123, 8.49 + i * 0.123 + 0.119, 0, 0.05, 3.99, 5.01, BROWN, { under: true }); if (m.level > 2) for (const y of [4.24, 4.77]) { m.flat(H, [[8.86, 0.056, y - 0.008], [9.18, 0.056, y - 0.03], [9.18, 0.056, y + 0.03], [8.86, 0.056, y + 0.008]], [0, 1, 0], UPVC); m.box(H, 9.17, 9.23, 0.05, 0.06, y - 0.07, y + 0.07, UPVC); } m.box(H, 8.55, 8.58, 0.05, 0.075, 4.66, 4.84, UPVC);
  ovalBoard(m, H, 9.5, 5.18, null, { o: 0.03, wide: 0.48, high: 0.36, look: BLACK }); if (m.level < 3) return;
  const o = 0.06, W = gloss(0xe9eaea), bar = (a, b, r = 0.005) => m.mesh.bar(H.at(a[0], o, a[1]), H.at(b[0], o, b[1]), r, W, 4); bowedLettering(m, H, 'customs olde', { mid: 9.5, o, y: 5.18, rx: 0.165, ry: 0.105, high: 0.042, from: 2.25, to: 0.89, look: W }); bowedLettering(m, H, 'customs house', { mid: 9.5, o, y: 5.18, rx: 0.205, ry: 0.15, high: -0.042, from: 3.5, to: 5.92, look: W });
  bar([9.45, 5.25], [9.53, 5.12]); bar([9.44, 5.21], [9.5, 5.25]); bar([9.47, 5.12], [9.53, 5.12]); bar([9.53, 5.12], [9.57, 5.17]); // its anchor
}
function customsBack(m) {
  const B = H.back(0, 0), E = H.across(JOIN, 0, -1), W = H.across(CORNER, 0, 1), some = m.level > 0.5;
  // its back: a square white piece with a stack on it that hides half the gable, and the rest of the gable a little behind
  m.box(H, 8.05, CORNER, DEEP, DEEP + 0.5, FOOT, 9.2, PALE, { back: true }); m.box(H, 7.95, 9.2, DEEP, DEEP + 0.55, 9.0, 11.15, WHITE, { back: true }); if (some) m.box(H, 7.88, 9.27, DEEP - 0.07, DEEP + 0.62, 11.15, 11.27, LEAD, { back: true, under: true });
  laidWall(m, B, { u0: -CORNER, u1: -JOIN, o: -DEEP - 0.35, y0: FOOT, top: [[-CORNER, HIGH - 0.03], [-MID, TOP - 0.03], [-JOIN, LOW - 0.03]] }, { look: PALE, holes: [light(-7.95, -7.72, 5.5, 7.7, { split: [], curtains: false }, { frame: 0.03 })] });
  m.wall(E, { u0: DEEP + 0.35, u1: -5.9, y0: FOOT, top: [[DEEP + 0.35, LOW - 0.02], [-5.9, LOW - 0.02]], look: WHITE }); m.wall(W, { u0: 0, u1: -DEEP, y0: FOOT, top: [[0, HIGH], [-DEEP, HIGH]], look: WHITE, holes: [light(1.6, 2.5, 6.9, 7.9, { split: [0.5] }), light(5.2, 6.1, 6.9, 7.9, { split: [0.5] })] });
  const run = MID - JOIN, fall = CORNER - MID; slatePitch(m, E, { u0: DEEP + 0.28, u1: 0.1, top: [-run, TOP + 0.05], foot: [0.12, LOW - 0.03], kind: SLATES, seed: 3, trough: false, ...EDGE }); slatePitch(m, W, { u0: -0.1, u1: -DEEP - 0.45, top: [-fall, TOP + 0.05], foot: [0.12, HIGH - 0.03], kind: SLATES, seed: 5, ...EDGE });
  m.box(H, MID - 0.1, MID + 0.1, DEEP + 0.5, 0.1, TOP, TOP + 0.13, TILES, { back: true });
  if (m.level > 1) { m.pipe(H, 4.98, 0, 3.9, 8.0, UPVC); m.pipe(B, -4.95, 6.0, 4.2, 8.1, LINE); }
}

// ---- the white house on its left: its ridge along the lane, its end to the south-east
const BACK = -6, CREST = -3.05, PEAK = 9.72, EAVE = 8.05;
function leftHouse(m) {
  const B = H.back(0, 0), E = H.across(0, 0, -1), K = { kind: SLATES, ...EDGE }, rear = EAVE + 0.1;
  plain(m, H, { u0: 0, u1: JOIN, y0: FOOT, top: [[0, EAVE], [JOIN, EAVE]], look: SMOOTH, holes: [light(1.5, 2.45, 6.5, 7.5, { split: [0.5] }), light(1.5, 2.45, 4.5, 5.6, { split: [0.5] }), { u0: 3.1, u1: 3.95, y0: 3.85, y1: 5.85, style: 'door', leaf: 'panel', paint: UPVC, frame: UPVC, sill: false, deep: 0.1 }] });
  laidWall(m, E, { u0: BACK, u1: 0, y0: FOOT, top: [[BACK, rear], [CREST, PEAK - 0.03], [0, EAVE]] }, { look: WHITE, holes: [light(-4.55, -4.1, 7.65, 8.5), light(-3.2, -2.55, 7.6, 8.95, { split: [], vent: [0.6] })] });
  plain(m, B, { u0: -JOIN - 0.1, u1: 0, o: -BACK, y0: FOOT, top: [[-JOIN - 0.1, rear], [0, rear]], look: WHITE, holes: mirrored([light(2.65, 3.15, 7.45, 7.95), light(3.22, 3.72, 7.45, 7.95), light(2.2, 2.85, 5.25, 5.97), light(1.3, 1.95, 5.25, 5.97)]).sort((p, q) => p.u0 - q.u0) });
  slatePitch(m, H, { u0: -0.1, u1: JOIN, top: [CREST, PEAK + 0.05], foot: [0.13, EAVE - 0.02], seed: 11, ...K }); slatePitch(m, H, { u0: -0.1, u1: JOIN, top: [CREST, PEAK + 0.05], foot: [BACK - 0.13, rear - 0.02], seed: 13, ...K });
  const f = (PEAK - EAVE) / -CREST, g = (PEAK - rear) / (CREST - BACK); for (const [o, k] of [[-0.4, f], [BACK + 0.4, -g]]) { const y = PEAK + 0.05 - (o - CREST) * k, run = Math.hypot(o - CREST, PEAK + 0.05 - y); slated(m, H, { left: () => JOIN, right: (v) => JOIN + 0.1 + 2.45 * (1 - v / run), top: [CREST, PEAK + 0.05], foot: [o, y], thick: 0.016, wide: 0.27, gauge: 0.19, ...SLATES, seed: 17 + o }); } // where its roof runs on to the valley
  m.box(H, -0.1, JOIN + 2.35, CREST - 0.1, CREST + 0.1, PEAK, PEAK + 0.13, TILES, { back: true });
  backBlock(m, H, 2.95, JOIN, -8.1, BACK, 5.95, 6.1, of('rubble', 0x8a8172), { roof: of('concrete', 0x6a6d6f), foot: FOOT }); // the low roof in the corner behind
}

// ---- the long house's far end
const F = new Frame(180.8, -563.0, 7.8, -11.8), A = 14.1, L = 20.35, GUTTER = 9.72, RISE = [-3.0, 11.8], REAR = [-8.6, 9.35], PAINT = of('render', 0xf0f1f1), DARKSLATE = { ...SLATES, slate: [0x46474d, 0x4d4e54, 0x404147, 0x55565b] };
function longEnd(m) {
  const B = F.back(0, 0), some = m.level > 0.5, sash = (u0, u1, y0, y1) => ({ ...light(u0, u1, y0, y1, { split: [], grid: [2, 2] }, { frame: 0.09, deep: 0.13 }), make: 'sash' }), lights = [sash(15.4, 16.35, 6.88, 8.24), sash(15.1, 16.5, 4.7, 5.95)];
  plain(m, F, { u0: A, u1: L, y0: 3.4, top: [[A, GUTTER], [L, GUTTER]], look: PAINT, holes: lights }); if (some) for (const h of lights) block(m, F, h.u0 - 0.1, h.u1 + 0.1, -0.1, 0.07, h.y0 - 0.13, h.y0 + 0.01, UPVC, { c: 0.01 });
  for (const [g, s] of [[F.across(L, 0, 1), -1], [F.across(A, 0, -1), 1]]) laidWall(m, g, s > 0 ? { u0: REAR[0], u1: 0, y0: 3.4, top: [[REAR[0], REAR[1]], [RISE[0], RISE[1] - 0.04], [0, GUTTER]] } : { u0: 0, u1: -REAR[0], y0: 3.4, top: [[0, GUTTER], [-RISE[0], RISE[1] - 0.04], [-REAR[0], REAR[1]]] }, { look: PAINT });
  m.wall(B, { u0: -L, u1: -A, o: -REAR[0], y0: 3.4, top: [[-L, REAR[1]], [-A, REAR[1]]], look: PAINT, holes: mirrored([sash(18.2, 19.2, 7.0, 8.3), sash(15.2, 16.2, 7.0, 8.3)]) });
  const K = { kind: DARKSLATE, ...EDGE }; slatePitch(m, F, { u0: A, u1: L + 0.08, top: [RISE[0], RISE[1] + 0.04], foot: [0.1, GUTTER - 0.03], seed: 23, ...K }); slatePitch(m, F, { u0: A, u1: L + 0.08, top: [RISE[0], RISE[1] + 0.04], foot: [REAR[0] - 0.1, REAR[1] - 0.03], seed: 25, ...K }); m.box(F, A, L + 0.08, RISE[0] - 0.11, RISE[0] + 0.11, RISE[1], RISE[1] + 0.13, TILES, { back: true });
  for (const u of [14.85, 18.0]) m.dormer(F, 0.015, { u0: u, u1: u + 1.15, y0: 9.55, y1: 10.75, peak: 0.45, into: 2.0, wide: 0.13, foot: 0.2, look: PAINT, cheeks: of('slate', 0x4d4e53), cover: of('slate', 0x4d4e53), trim: UPVC, style: { split: [0.5], grid: [1, 2] }, make: 'casement', paint: UPVC, frame: 0.06, ajar: false, sill: false, seed: 12 });
}

export const CUSTOMS_HOUSE = { 233006944: built(front, customsBack, leftHouse), 992434137: built(longEnd) };
