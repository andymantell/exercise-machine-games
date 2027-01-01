// The lane above Hugh Town by The Lookout (P1070, P1185, both cameras solved together with the houses within about 1.6 pixels): an old cottage of squared granite (232919303) with white sashes, a tiled porch and a roof
// speckled with lichen, right on the tar; The Lookout itself (232919314), white, behind it; and across a garden a terrace of four cream stone houses with dormers (232763651, 992433925, ..926, ..927 from the south), with the fence, wall, hedge and trees along the lane.
// Judged, as no photograph shows them: every wall of The Lookout but its blind north-west gable; the backs and far gables of the others; the doors, second windows and second dormers of the pair, behind a tree.
// Heights are above mean sea level. In each frame u runs to the right as one faces the front, o out of it.
import { plant } from '../garden.js';
import { brickStack, hippedDormer, tub } from '../kit.js';
import { Frame } from '../parts.js';
import { granite, lichen } from '../recipes.js';
import { oldwall } from '../hewn.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { cementStack, plainPot } from '../kit/chimneys.js';
import { forkedPalm, grow, growShrubs, hedgeOrBlock } from '../kit/planting.js';
import { tiledPorch } from '../kit/porches.js';
import { bargeLine, crest, rafterFeet, shedDormer, slatePitch, twoSlopesAcross } from '../kit/roofs.js';
import { backBlock, brokenWall, evenWindows, lichenPatches } from '../kit/walls.js';
import { boxSash, paintedGap, paintedSash, threeSash } from '../kit/windows.js';
import { paleFence, plankFence } from '../kit/yardwalls.js';

const WHITE = gloss(0xf3f3ef), LIMEWASH = of('render', 0xf3f2ec), BLACK = gloss(0x26282b, 'black'), SLATESILL = of('slate', 0x45484b), CEMENT = of('concrete', 0x8c887e), RED = of('render', 0x7f5344), RUST = of('render', 0x7e4838);

// The old cottage
const C = new Frame(531.22, -451.33, -0.4744, 0.8803), CL = 10.92, CMID = -2.69, CTOP = 11.4, CEAVE = 9.23, CBACK = -5.32, CFOOT = 5.2;
const WORN = { tones: hexes([0x8f8474, 0x897f70, 0x968a79, 0x847a6d, 0x93846f, 0x8b8375, 0x998870]), mortar: of('concrete', 0x857b6c), high: [0.16, 0.25], long: [1.4, 3.6], slips: 0.25, joint: 0.008, out: 0.0055, grow: 0.012, pale: 0.3, moss: 0.06, cell: 0.1, fit: true }, FAR = of('coursed', 0x92887a), masonry = (m) => (g, w, seed) => (m.level > 1 ? oldwall(m, g, w, { ...WORN, cell: m.level > 2 ? 0.1 : 0.4, seed }) : m.wall(g, { ...w, look: FAR }));
const SPECKLED = { slate: [0x54575a, 0x5f6163, 0x4b4e51, 0x67676a], growth: [0xc4c4ba, 0xb3b3aa, 0xd2d1c8, 0xa09c8c] }, BRICKS = [0x875847, 0x80654f, 0x947560, 0x70564a, 0x9a8670, 0x8a7c6c].map((h) => of('concrete', h));
const CLAYS = [0x957256, 0x978560, 0x85604a].map((h) => of('concrete', h));
const PANES = [[1.7, 2.5, 8.2, 9.05], [1.7, 2.5, 6.5, 7.3], [6.0, 6.8, 8.06, 9.08], [6.0, 6.8, 6.48, 7.42], [8.42, 9.25, 8.28, 9.08], [8.42, 9.25, 6.53, 7.5]].map((p) => paintedGap(...p, { band: 0.055 }));
function cottage(m) {
  const f = C, fine = m.level > 1, near = m.level > 2, lay = masonry(m), gable = (way, u, seed) => { const g = f.across(u, 0, way), s = -way, line = [[0, CEAVE - 0.05], [s * CMID, CTOP - 0.05], [s * CBACK, CEAVE - 0.03]]; lay(g, { u0: Math.min(0, s * CBACK), u1: Math.max(0, s * CBACK), y0: CFOOT, top: way > 0 ? line : line.reverse() }, seed); return [g, s]; };
  lay(f, { u0: 0, u1: CL, y0: CFOOT, top: [[0, CEAVE - 0.05], [CL, CEAVE - 0.05]], holes: PANES }, 3);
  for (const h of PANES) { paintedSash(m, f, h, 0, LIMEWASH); if (fine) m.box(f, h.u0 - 0.1, h.u1 + 0.1, -0.05, 0.1, h.y0 - 0.11, h.y0 - 0.055, SLATESILL, { under: true }); }
  const ends = [gable(-1, 0, 7), gable(1, CL, 9)]; m.wall(f.back(0, CBACK), { u0: -CL, u1: 0, y0: CFOOT, top: [[-CL, CEAVE - 0.05], [0, CEAVE - 0.05]], look: FAR });
  const grown = lichen({ ridge: 0.45, all: 0.34, long: CL, seed: 2 }), pitch = { u0: -0.05, u1: CL + 0.05, top: [CMID, CTOP], kind: SPECKLED, grown, wide: 0.2, gauge: 0.125, high: 0.05, fascia: of('boards', 0x4a463f), spout: gloss(0x3c3f42, 'grey') }; slatePitch(m, f, { ...pitch, foot: [0.1, CEAVE - 0.06], seed: 4 }); slatePitch(m, f, { ...pitch, foot: [CBACK - 0.1, CEAVE - 0.06], seed: 8 });
  if (fine) { crest(m, f, [0, CMID, CTOP + 0.03], [CL, CMID, CTOP + 0.03], of('concrete', 0x7d776b), 0.06); for (const [g, s] of ends) bargeLine(m, g, [[0, CEAVE - 0.02], [s * CMID, CTOP - 0.01], [s * CBACK, CEAVE - 0.02]], 0.05, 0.08, of('slate', 0x3c3e40)); m.pipe(f, 0.15, 0, 5.7, 9.05, gloss(0x4b4e52, 'grey')); }
  // its two chimneys: brick and stone mixed, patched with cement, red pots
  brickStack(m, f, { u: 0.5, o: CMID, y0: 10.6, y1: 11.85, w: 0.9, l: 0.62, bricks: BRICKS, mortar: of('concrete', 0xa59a88), pots: 2, clay: RED, pot: 'tall', foot: 0.55, footing: CEMENT, seed: 3 }); brickStack(m, f, { u: 10.5, o: CMID, y0: 10.7, y1: 12.0, w: 0.56, l: 0.62, bricks: BRICKS, mortar: of('concrete', 0x8f7f6c), pots: 0, foot: 0.65, footing: of('concrete', 0xa3a6a6), seed: 9 }); plainPot(m, f, 10.5, CMID, 12.0, { high: 0.78, look: RED });
  tiledPorch(m, f, { u: 4.65, half: 0.72, out: 1.15, y0: CFOOT, eave: 7.4, peak: 7.92, door: [4.26, 5.04, 7.28], lay, tiles: { clay: [0x744534, 0x6a3e2e, 0x7e4e3b], growth: [0xa8997f, 0x97896f, 0x5f5f30, 0xb5a78f], grown: () => 0.52, wide: 0.24 }, seed: 5 });
  // behind, known only from the laser survey: a lower part under one slope
  backBlock(m, f, 4, CL, -8.4, CBACK, 8.0, 8.9, FAR, { roof: of('slate', 0x5a5c5e), foot: 5.6, holes: [boxSash(5.2, 6.1, 6.6, 7.6, 2), boxSash(8.6, 9.5, 6.6, 7.6, 2)] });
  if (!fine) return;
  const rows = [['tuft', 5.55, 0.28, 0.26], ['weeds', 6.45, 0.38, 0], ['leafy', 7.25, 0.4, 0.3], ['leafy', 8.1, 0.44, 0.24], ['tuft', 8.95, 0.48, 0.42]], y = (u) => 5.8 + 0.03 * (u - 5.5); for (const [, u, o] of rows) tub(m, f, u, o, y(u) - 0.06, 0.37, CLAYS[Math.round(u * 10) % 3]);
  plant(m.mesh, rows.filter((r) => r[3]).map(([kind, u, o, s], i) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y(u) + 0.22, s, i, 0]; }), m.level, true); if (near) m.box(f, 6.15, 6.22, 0.02, 0.09, 5.7, 6.1, WHITE, { under: true });
  m.box(f, 2.4, 5.5, 0, 1.9, 5.3, 5.62, of('concrete', 0x8b877c), { back: true }); // the cement before the porch
}

// The Lookout
const K = new Frame(540.61, -448.74, -0.4752, 0.8799), KE = [-0.28, 9.92], KMID = 4.82, KTOP = 14.93, KEAVE = 11.93, KBACK = -8.5;
function lookout(m) {
  const f = K, [a, b] = KE, foot = 5.6, fine = m.level > 1, mid = KTOP - 0.06, low = KEAVE - 0.02, line = [[a, low], [KMID, mid], [b, low]], rear = f.back(0, KBACK), GREY = { slate: [0x54585d, 0x5d6166, 0x4c5054, 0x63666a], growth: [0x77776c, 0x807d6e, 0x6e6f66, 0x88836f] };
  const two = (long) => evenWindows(long, foot, 1.15, [2.0, 4.6], { split: [0.5], vent: [0.72, 0.72] }, 2.9).map((h) => ({ ...h, paint: WHITE, make: 'casement', ajar: false }));
  m.wall(f, { u0: a, u1: b, y0: foot, top: line, look: LIMEWASH }); m.wall(rear, { u0: -b, u1: -a, y0: foot + 0.8, top: line.map(([u, y]) => [-u, y]).reverse(), look: LIMEWASH, holes: two(b - a).map((h) => ({ ...h, u0: h.u0 - b, u1: h.u1 - b })) });
  m.wall(f.across(a, 0, -1), { u0: KBACK, u1: 0, y0: foot, top: [[KBACK, low], [0, low]], look: LIMEWASH, holes: two(-KBACK).map((h) => ({ ...h, u0: h.u0 + KBACK, u1: h.u1 + KBACK })) }); m.wall(f.across(b, 0, 1), { u0: 0, u1: -KBACK, y0: foot, top: [[0, low], [-KBACK, low]], look: LIMEWASH, holes: two(-KBACK) });
  const e = 0.18, k = (KTOP - KEAVE) / (KMID - a); twoSlopesAcross(m, f, { o0: KBACK - 0.14, o1: 0.14, mid: KMID, top: KTOP, west: [a - e, KEAVE - e * k], east: [b + e, KEAVE - e * k], ...GREY, grown: lichen({ ridge: 0.25, all: 0.06, seed: 5 }), gauge: 0.22, wide: 0.3, seed: 6, edge: WHITE, tiles: fine ? of('concrete', 0x5f6163) : undefined });
  if (m.level > 0.5) for (const [g, s] of [[f, 1], [rear, -1]]) { const roofline = [[a - e, KEAVE - e * k], [KMID, KTOP], [b + e, KEAVE - e * k]].map(([u, y]) => [s * u, y - 0.02]); bargeLine(m, g, s > 0 ? roofline : roofline.reverse(), 0.15, 0.25, WHITE); }
}

// The pair of cream stone houses; the party wall at u 0.1. Both are drawn by one hand, the second turned over.
const T = new Frame(546.21, -458.62, 0.1275, 0.9918), PARTY = 0.1, TMID = -2.95, TTOP = 13.15, TEAVE = 9.3, TOUT = 0.16, TBACK = -6.5, TFOOT = 5.4, FALL = (TTOP - TEAVE) / (TOUT - TMID), REAR = (TTOP - 9.05) / (TMID - TBACK), front = (o) => TTOP + (TMID - o) * FALL;
const CREAM = { tones: hexes([0xc2b9a6, 0xb5ab97, 0xccc4b2, 0xaba28f, 0xbfb39c]), look: of('squared', 0xbcb29e), mortar: of('concrete', 0xa39a89), high: [0.1, 0.14], long: [0.2, 0.44], joint: 0.007, rag: 0.008, vary: 0.13, swell: 0.008 }, SMOOTH = of('render', 0xc6bda8), TSLATE = { slate: [0x6b7178, 0x747a81, 0x62686f, 0x7b8087], growth: [0x8b8d86, 0x94948a, 0x7f827e, 0x9b9888] }, CHEEK = of('slate', 0x565b61), TSLATED = of('slate', 0x6b7178), PLANK = gloss(0x3c5a6b, 'blue');
// side: 1 a house south of its party wall, -1 one north of it; party, far: where it begins and ends; open: its far end stands free; dormers, lights: dormers and roof lights, metres from the party wall; deep: how far back its flat-roofed part runs; stacks: [from, to, pots, foot]
const terrace = ({ side, party = PARTY, far, open = true, dormers = [1.95, 6.45], lights = [], deep = -10.6, stacks = [] }) => (m) => {
  const f = T, fine = m.level > 1, across = (p, q) => [party + side * p, party + side * q].sort((v, w) => v - w), [a, b] = across(0, Math.abs(far - party)), ends = [[a, TEAVE - 0.06], [b, TEAVE - 0.06]];
  const wide = [across(1.05, 2.55), across(5.7, 7.2)].map(([p, q]) => threeSash(p, q, 7.0, 8.45, { deep: 0.06 })), [d0, d1] = across(3.75, 4.65), door = { u0: d0, u1: d1, y0: 6.15, y1: 8.2, style: 'door', leaf: 'half', deep: 0.12, paint: PLANK, sill: false };
  granite(m, f, { u0: a, u1: b, y0: TFOOT, top: ends, holes: [...wide, door] }, 'squared', { ...CREAM, seed: 20 + side });
  if (fine) for (const h of wide) { for (const [p, q] of [[h.u0 - 0.3, h.u0], [h.u1, h.u1 + 0.3]]) m.box(f, p, q, -0.02, 0.022, 6.3, TEAVE - 0.1, SMOOTH); m.box(f, h.u0 - 0.1, h.u1 + 0.1, -0.05, 0.09, 6.93, 7.0, SLATESILL, { under: true }); }
  slatePitch(m, f, { u0: a, u1: b, top: [TMID, TTOP], foot: [TOUT, TEAVE], kind: TSLATE, grown: lichen({ ridge: 0.3, all: 0.08, seed: 4 }), wide: 0.25, gauge: 0.17, fascia: { ...WHITE, whole: true }, spout: WHITE, high: 0.05, seed: 31 }); slatePitch(m, f, { u0: a, u1: b, top: [TMID, TTOP], foot: [TBACK, 9.05], kind: TSLATE, wide: 0.25, gauge: 0.17, trough: false, seed: 33, fascia: { ...BLACK, whole: true } });
  rafterFeet(m, f, a + 0.1, b - 0.1, [TOUT, TEAVE], FALL, { look: of('boards', 0x6c6256) }); if (fine) { crest(m, f, [a, TMID, TTOP + 0.02], [b, TMID, TTOP + 0.02], of('concrete', 0x6d7073), 0.1); if (side < 0) m.pipe(f, party - 0.55, 0, 6.2, 9.2, WHITE); }
  for (const c of fine ? lights : []) { const [p, q] = across(c - 0.38, c + 0.38); m.skylight(f, { u0: p, u1: q, mid: TMID, ridge: TTOP, o: TOUT, y: TEAVE, from: 0.2, to: 0.52, sash: of('slate', 0x3a3d41) }); }
  for (const c of dormers) { const [p, q] = across(c - 0.58, c + 0.58), o = -0.55; hippedDormer(m, f, o, { a0: p, a1: q, u0: p, u1: q, y0: front(o + 0.05) + 0.02, step: front(o + 0.05) + 0.06, eave: 11.4, rise: 0.78, glass: [p + 0.14, q - 0.14, front(o + 0.05) + 0.12, 11.3], roof: (v) => front(v) + 0.03, look: WHITE, cheeks: CHEEK, cover: CHEEK, style: { split: [], grid: [1, 2] }, cap: CEMENT, lip: 0.07 }); if (fine) { const u0 = p - 0.12, u1 = q + 0.12; m.flat(f, [[u0, o + 0.3, front(o + 0.3) + 0.055], [u1, o + 0.3, front(o + 0.3) + 0.055], [u1, o, front(o) + 0.055], [u0, o, front(o) + 0.055]], [0, FALL, 1], of('concrete', 0xa9adb0)); } }
  // behind: a flat-roofed part as the survey has it, its openings judged
  const holes = [across(1.2, 2.4), across(5.6, 6.8)].map(([p, q]) => boxSash(p, q, 7.0, 8.1, 2)); backBlock(m, f, a, b, deep, TBACK + 0.2, 8.95, 9.05, CREAM.look, { foot: TFOOT, holes });
  const end = side > 0 ? f.across(b, 0, 1) : f.across(a, 0, -1), s = -side, line = [[0, TEAVE - 0.05], [s * TMID, TTOP - 0.05], [s * TBACK, 9.0]], gable = { u0: Math.min(0, s * TBACK), u1: Math.max(0, s * TBACK), y0: TFOOT, top: side > 0 ? line : line.reverse() }; if (open) granite(m, end, gable, 'squared', { ...CREAM, seed: 40 + side }); else m.wall(end, { ...gable, look: CREAM.look });
  if (m.level <= 1 && party !== PARTY) m.wall(f.across(b, 0, 1), { u0: 0, u1: -TBACK, y0: TFOOT, top: [[0, TEAVE - 0.05], [-TMID, TTOP - 0.05], [-TBACK, 9.0]], look: CREAM.look }); // its near end, hidden by its neighbour but open when seen alone from afar
  for (const [u0, u1, pots, foot = 12.4] of stacks) { cementStack(m, f, u0, u1, TMID - 0.45, TMID + 0.45, { foot, band: 13.75, top: 14.06, look: of('concrete', 0x9b978c), inn: 0.06, rise: 0.06 }); for (let i = 0; i < pots; i++) plainPot(m, f, u0 + ((u1 - u0) * (i + 0.5)) / pots, TMID, 14.1, { high: 0.36, look: RUST }); }
};
const SOUTH = terrace({ side: 1, far: 8.6, stacks: [[0, 1.05, 3], [7.9, 8.6, 2]] }), THIRD = terrace({ side: -1, far: -7.85, open: false });
// the two beyond, 992433926 and ..927: in no photo from the lane, so walls, doors and windows are their twins'. Roofs, stacks and roof lights are P466's and the survey's, which has one dormer on each front by 2023
const SECOND = terrace({ side: -1, party: -7.85, far: -15.95, open: false, dormers: [5.55], lights: [1.75], deep: -7.6, stacks: [[-8.45, -7.4, 3]] }), FIRST = terrace({ side: -1, party: -15.95, far: -24.1, dormers: [5.55], lights: [1.3], deep: -7.6, stacks: [[-16.4, -15.55, 2], [-24.5, -23.7, 2, TFOOT]] });
// one dormer in the back of each, under a roof that runs down from the ridge (P79); and their low wings behind (the survey)
const shed = (u) => (m) => { const g = T.back(0, 0), o = 5.05; shedDormer(m, g, { u0: -u - 1.05, u1: -u + 1.05, o, y0: TTOP - (o + TMID) * REAR + 0.02, y1: 11.9, slope: REAR, rise: 0.42, holes: [{ u0: -u - 0.92, u1: -u + 0.92, y0: 10.9, y1: 11.72, style: { split: [0.33, 0.67], grid: [1, 1] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.05, ajar: false, sill: false }], look: WHITE, hung: [0x565b61, 0x4e5358, 0x5f646a], cover: TSLATED }); };
const wing = (u0, u1, o0, y0, holes = []) => (m) => backBlock(m, T, u0, u1, o0, -7.55, y0, 8.85, CREAM.look, { foot: TFOOT, holes });
// 992433925 has a dormer behind as well, by the survey
const rearDormer = (m) => { const f = T, g = f.back(0, 0); m.wall(g, { u0: 2.2, u1: 4.2, o: 5.6, y0: 9.5, top: [[2.2, 11.6], [3.2, 12.25], [4.2, 11.6]], look: CHEEK, holes: [boxSash(2.7, 3.7, 10.2, 11.4, 2)] }); for (const [u, q, s] of [[-2.2, -3.2, 1], [-4.2, -3.2, -1]]) { m.flat(f, [[q, -5.7, 12.3], [q, TMID, 12.3], [u + s * 0.1, TMID, 11.6], [u + s * 0.1, -5.7, 11.6]], [s * 0.6, 0, 1], CHEEK); m.flat(f, [[u, -5.6, 9.5], [u, TMID, 9.5], [u, TMID, 11.6], [u, -5.6, 11.6]], [s, 0, 0], CHEEK); } };

// Along the lane: s, metres from the corner of the garden nearest the harbour; o out to the lane
const D = new Frame(526.1, -470.5, 0.0242, 0.9997);
const BROWNS = [0x6e5440, 0x624a39, 0x7a5f4a, 0x574334], GREYS = [0x9d9484, 0x8e8677, 0xa89f8e, 0x857c6e];
function lane(m) {
  const fine = m.level > 1, near = m.level > 2, d = D, brown = of('boards', 0x6a513e), grey = of('boards', 0x948b7c);
  // old cement wall under three grey boards, a gate of pales, then five brown boards
  m.box(d, 1.5, 6.0, -0.2, 0, 4.4, 5.12, of('concrete', 0xa39b88), { back: true }); if (near) { const STAIN = [0x918a72, 0x868069, 0xb3ac98, 0x938760].map((h) => of('concrete', h)); lichenPatches(m, d, { u0: 1.55, u1: 5.95, o: -0.027, y0: 4.5, y1: 5.1, n: 900, size: [0.006, 0.028], tones: STAIN, seed: 4 }); }
  plankFence(m, d, { planks: [[1.44, 6.05, 5.62], [1.44, 6.05, 5.48], [1.44, 6.05, 5.34]], posts: [[1.5, 5.68], [3.7, 5.64], [6.0, 5.7]], foot: 4.7, high: 0.095, look: grey, wood: GREYS });
  if (m.level > 0.5) { for (const [u, y] of [[1.44, 5.7], [6.02, 5.95], [6.85, 6.1], [10.45, 6.05]]) { m.box(d, u - 0.06, u + 0.06, -0.14, -0.02, 4.5, y, u < 2 ? grey : brown, { back: true }); m.box(d, u - 0.075, u + 0.075, -0.155, -0.005, y, y + 0.03, u < 2 ? grey : brown, { back: true, under: true }); } paleFence(m, d, [6.1, -0.03], [6.76, -0.03], 4.9, 1.08, 6, 3); paleFence(m, d, [0.1, -0.03], [1.36, -0.03], 4.72, 0.82, 9, 5); }
  plankFence(m, d, { planks: [6.03, 5.82, 5.61, 5.4, 5.19].map((y) => [6.95, 10.42, y]), posts: [[8.7, 6.03]], foot: 4.9, high: 0.15, look: brown, wood: BROWNS });
  const [x, , z] = d.at(6.95, -0.15, 0), run = new Frame(x, z, 3.5, 4.9); plankFence(m, run, { planks: [6.12, 5.9, 5.68, 5.46].map((y) => [0, 5.6, y]), posts: [[1.9, 6.1], [3.8, 6.1], [5.55, 6.15]], foot: 5.0, high: 0.15, look: brown, wood: BROWNS });
  // the clipped hedge, from the brown boards round to the porch
  const clipped = { high: 1.28, wide: 0.95, tint: [0x4c7a2c, 0x5f9138, 0x3f6a26, 0x76a646] }; hedgeOrBlock(m, [[526.95, -459.9, 5.1], [527.1, -454.7, 5.3]], clipped); hedgeOrBlock(m, [[528.3, -452.0, 5.5], [528.3, -449.3, 5.6]], clipped);
  // the ruined wall between the garden and the cottage
  brokenWall(m, new Frame(533.3, -450.6, 0.06, -1), [0.2, 4.8], [-0.3, 0.3], 5.4, [[0.2, 7.05], [1.6, 7.3], [2.2, 7.75], [2.6, 8.05], [3.8, 8.1], [4.8, 7.9]], { seed: 3 });
}
function garden(m) {
  if (m.level < 1) return; const near = m.level > 2;
  const W = new Frame(0, 0, 1, 0), palm = (x, z, foot, fork, r, heads, plumes, kind = 'darkcrown') => forkedPalm(m, W, { at: [x, z], foot, fork, r, heads, plumes, kind });
  palm(530.8, -454.7, 5.4, 7.7, 0.08, [[530.8, -454.7, 8.5, 1.75]]); palm(528.7, -452.9, 5.4, 8.0, 0.1, [[528.6, -453.0, 9.55, 1.9], [528.95, -452.6, 8.9, 1.7], [528.4, -452.5, 8.7, 1.5]], [[528.9, -453.2, 9.7]]); palm(532.7, -460.3, 5.0, 7.4, 0.12, [[532.7, -460.3, 8.05, 2.3]], [], 'saltcrown'); palm(534.96, -464.26, 4.9, 6.3, 0.03, [[534.96, -464.26, 6.55, 0.9]]);
  m.mesh.bar([526.5, 5.6, -440.2], [526.62, 12.4, -440.25], 0.075, of('concrete', 0x2b2a29), near ? 10 : 5); m.box(W, 531.82, 531.88, -463.88, -463.82, 4.8, 6.1, of('boards', 0x7d6a55), { back: true }); grow(m, 'thelookout'); growShrubs(m, 'lookoutshrubs');
}

export const THE_LOOKOUT = {
  232919303: built(cottage),
  232919314: built(lookout),
  232763651: built(SOUTH, shed(5.2), lane, garden),
  992433925: built(THIRD, rearDormer),
  992433926: built(SECOND, shed(-11.2), wing(-11.0, -8.3, -13.5, 8.4, [boxSash(-10.2, -9.2, 6.9, 8.0, 2)])),
  992433927: built(FIRST, shed(-19.0), wing(-24.0, -21.4, -11.5, 8.2, [boxSash(-23.2, -22.2, 6.8, 7.8, 2)])),
};
