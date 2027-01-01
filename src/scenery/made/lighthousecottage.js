// Lighthouse Cottage above the beach at Old Grimsby, Tresco: two ochre rendered ranges under blue-grey slates, the one across ending to the sea in an open gable of new cedar with a balcony in it, a second balcony on posts at the south end, a cedar bay to the north.
// Read from P1257 (the beach side), P1258 (the garden side) and P1230 (the north side and the far roof, from a mast), solved together with the laser survey (photo-tools/house).
// u runs along the beach front from its south end, o out from it to the sea, metres over mean sea. Its trees, hedges and ground: tools/scenery/own/baywatch.json.
// Judged, not seen: the low wing at the west end but for its roof and a hand of its wall, the foot of the north side, the rooms.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { glazing, timber } from '../kit.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack, louvredPot } from '../kit/chimneys.js';
import { floodlight, nameplate, roundLamp } from '../kit/fittings.js';
import { adirondack, basketTub, flowerpot, openParasol, tubTable } from '../kit/furniture.js';
import { bigFlags } from '../kit/ground.js';
import { grow, hedgeAlong, mownLawn } from '../kit/planting.js';
import { beamBalcony, trussGable } from '../kit/porches.js';
import { slatePitch, slateSlope, slateVent } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, laidFlank } from '../kit/walls.js';
import { hungSash, lightPane, openDoorway, openLeaf } from '../kit/windows.js';
import { archedGate, closeFence, dryWall } from '../kit/yardwalls.js';

export const LIGHTHOUSE = [-707.152, -5709.782, 0.11488, -0.99338];
const FOOT = 4.0, S = 9.153, N = 14.722, MID = 11.945, D = -5.682, RIDGE = -2.765, W = -13.274, E = 1.153, K = 0.7, TOP = 11.644, BACK = -0.45, DECK = 7.42, BAY = [-7.05, -3.35, 15.9];
const OCHRE = { look: of('render', 0xf0c483), lines: [7.32], drip: of('render', 0x9c7436) }, GREY = gloss(0xdde3e8), WHITE = gloss(0xeef0f0), BLACK = gloss(0x1f2124, 'black'), LEDGE = of('slate', 0x4a4f55), SLAB = of('concrete', 0xb9b6ac);
const COVER = of('slate', 0x666d72), SLATE = { slate: [0x636a70, 0x6b7277, 0x5c6369, 0x747a7d], growth: [0x7c8280, 0x858a84], wide: 0.3, gauge: 0.2, vary: 0.06, thick: 0.01 }, CREST = of('concrete', 0x44494e), grown = () => 0;
const SILVER = { boards: { tones: [0xa89a90, 0x9c8f87, 0xb3a59a, 0x93877f, 0xbaa898], look: of('boards', 0xa5978d), wide: 0.14 } }, WARM = { boards: { tones: [0xb08058, 0xa27450, 0xbd8f66, 0x966a4a, 0xc49a72], look: of('boards', 0xad7f59), wide: 0.14 } }, PINK = { boards: { tones: [0xbd9580, 0xb08a76, 0xc8a18b], look: of('boards', 0xbb9480), wide: 0.14 } }, NEW = (f) => timber(f, 0xcdb09a, 'u'), CANE = [0xb3a28c, 0xc2b29c, 0x94836f].map((h) => of('render', h));
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, GREY, { frame: 0.08, deep: 0.12, ledge: LEDGE, ...more }), line = (u) => TOP - K * Math.abs(u - MID), front = () => new Frame(...LIGHTHOUSE);
const PANE = { style: { split: [] }, make: 'casement', look: GREY, frame: 0.1, ajar: false };
// A pair of glazed doors standing wide open, back towards the wall.
const thrown = (m, f, o, [a, b, y0, y1], wide, t) => { openDoorway(m, f, o, { u0: a, u1: b, y0, y1 }, { frame: GREY, wide: 0.06 }); if (m.level > 1) { openLeaf(m, f, a, o + 0.04, wide, y0 + 0.03, y1 - 0.03, t[0], -1, PANE); openLeaf(m, f, b, o + 0.04, wide, y0 + 0.03, y1 - 0.03, t[1], 1, PANE); } };
const gap = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.1 });

function ranges(m) {
  const f = front(), fine = m.level > 1, slates = { ...SLATE, grown };
  // the range along the beach
  gabledBlock(m, f, { u0: 0, u1: S, ridge: [RIDGE, 11.56], front: { o: 0, eave: [0.266, 9.46] }, back: { o: D, eave: [D - 0.266, 9.46] }, foot: FOOT, cover: COVER, slates, crest: CREST, over: [0.223, 0], barge: { look: WHITE, high: 0.17 }, fascia: WHITE, spout: BLACK, seed: 11, walls: {
    front: { ...OCHRE, holes: [sash(4.37, 5.35, 7.8, 9.12), sash(7.55, 8.53, 7.8, 9.12), gap(1.55, 3.0, DECK, 9.22), sash(4.37, 5.38, 5.22, 6.66), sash(7.55, 8.56, 5.22, 6.66), lightPane(1.5, 3.05, 4.62, 6.7, GREY, { style: { split: [0.5] }, frame: 0.11, ledge: null })] },
    back: { ...OCHRE, holes: [sash(1.58, 2.56, 7.84, 9.16), sash(4.18, 5.14, 7.84, 9.16), sash(7.38, 8.36, 7.84, 9.16), sash(1.62, 2.6, 5.24, 6.68), sash(4.2, 5.18, 5.24, 6.68), gap(7.05, 8.7, 4.72, 6.74)] }, left: OCHRE } });
  thrown(m, f, 0, [1.55, 3.0, DECK, 9.22], 0.68, [1.1, 1.2]); { const g = f.back(0, 0); thrown(m, g, -D, [-8.7, -7.05, 4.72, 6.74], 0.78, [1.45, 1.5]); }
  // its slopes run on into the other range's
  for (const s of [1, -1]) slateSlope(m, f, { top: [RIDGE, 11.535], foot: [RIDGE + s * 2.7, 11.535 - 2.7 * 0.6929], left: () => S - 0.02, right: (v) => Math.max(S, 11.83 - 0.81 * v), kind: SLATE, gold: grown, seed: 31 + s, wide: 0.3, trough: false, lip: 0.02 }); if (fine) m.box(f, S, 11.8, RIDGE - 0.1, RIDGE + 0.1, 11.5, 11.64, CREST);
  // the range across, its ridge to the sea; seen from the north its eave stops for the bay
  const g = f.across(MID, 0, 1); gabledBlock(m, g, { u0: -E, u1: -W, ridge: [0, TOP], front: { o: N - MID, eave: [3.05, 9.51] }, gaps: [[-BAY[1] - 0.15, -BAY[0] + 0.15]], back: { o: S - MID, eave: [-3.05, 9.51] }, foot: FOOT, cover: COVER, slates, crest: CREST, over: [0.14, 0.14], barge: { look: WHITE, high: 0.2 }, fascia: WHITE, spout: BLACK, seed: 41, walls: { right: { ...OCHRE, holes: [sash(1.15, 2.0, 7.86, 9.14)] } } });
  const side = [hungSash(-11.68, -10.68, 7.84, 9.16, GREY, { frame: 0.08, deep: 0.12, ledge: LEDGE }), sash(-7.74, -6.74, 7.84, 9.16), sash(-11.68, -10.68, 5.24, 6.7), lightPane(-7.16, -6.5, 4.76, 6.72, WHITE, { frame: 0.1, deep: 0.14, ledge: null }), gap(-7.95, -7.16, 4.76, 6.72)];
  laidFlank(m, f, S, -1, { o0: W, o1: D, y0: FOOT, top: 9.62 }, { ...OCHRE, holes: side }); laidFlank(m, f, N, 1, { o0: W, o1: BAY[0], y0: FOOT, top: 9.62 }, { ...OCHRE, holes: [lightPane(-8.45, -8.0, 5.75, 6.35, GREY, { ledge: LEDGE })] }); laidFlank(m, f, N, 1, { o0: BAY[1], o1: E - 0.02, y0: FOOT, top: 9.5 }, { ...SILVER });
  if (m.level > 0) m.box(f.across(S, 0, -1), -7.95, -7.16, -0.2, -0.1, 4.76, 6.72, WHITE, { back: true }); if (fine) { const q = f.across(S, 0, -1); for (const [a, b] of [[-11.85, -10.5], [-8.15, -6.35]]) m.box(q, a, b, 0, 0.03, 6.76, 6.79, OCHRE.drip, { under: true }); m.box(q, W, D, 0, 0.012, 4.88, 4.9, OCHRE.drip); for (const [s, l] of [[f, [[4.2, 5.55], [7.38, 8.75]]], [f.back(0, -D * -1), [[-2.75, -1.45], [-5.3, -4.05], [-8.85, -6.9]]]]) for (const [a, b] of l) m.box(s, a, b, 0, 0.03, 6.72, 6.75, OCHRE.drip, { under: true });
    const b = f.across(N, 0, 1); m.box(b, -E, -BAY[1], 0, 0.035, 7.02, 7.2, of('boards', 0x9a8d84), { under: true }); floodlight(m, b, 1.75, 6.62, { look: BLACK }); roundLamp(m, b, 3.1, 6.35); roundLamp(m, q, -8.3, 6.3); m.box(q, -6.25, -5.85, 0, 0.16, 9.18, 9.36, WHITE); }
  // on the roofs
  m.skylight(f, { u0: 4.8, u1: 5.5, mid: RIDGE, ridge: 11.56, o: D - 0.266, y: 9.46, from: 0.08, to: 0.44 }); slateVent(m, f, 3.15, -3.8, 10.85, 0.69); slateVent(m, f, 5.66, -1.84, 10.94, 0.69);
  for (const [a, k] of [[5.1, 0.24], [7.5, 0.3]]) m.skylight(g, { u0: a, u1: a + 0.72, mid: 0, ridge: TOP, o: 3.05, y: 9.51, from: 1 - k - 0.4, to: 1 - k }); const ALLOY = gloss(0xa9b0b4, 'grey', 120);
  if (fine) { const pipe = (q, a, b, r) => m.mesh.bar(q.at(...a), q.at(...b), r, ALLOY, 8); pipe(f, [3.75, -1.83, 10.8], [3.75, -1.83, 11.62], 0.055); pipe(f, [3.75, -1.83, 11.6], [3.75, -1.83, 11.66], 0.09); for (const a of [5.45, 6.35]) pipe(g, [a, 0.72, 11.0], [a, 0.72, 11.75], 0.05); }
  laidStack(m, f, { u0: 0.02, u1: 0.73, o0: -3.05, o1: -2.42, y0: 10.9, y1: 12.28 }, { look: of('render', 0xf0d8a8) }, { look: SLAB, high: 0.13, over: 0.13 }, [], SLAB, 51); louvredPot(m, f, 0.37, -2.73, 12.4, { high: 0.82, look: of('render', 0xc9a27c), cap: of('render', 0xbf9c7c) });
  // the bay on the north side, all cedar, under the same slope run down
  const [A, B, U] = BAY, low = (o) => TOP - K * o, run = [2.35, low(2.35) - 0.0], eave = [U - MID + 0.28, low(U - MID + 0.28)];
  slatePitch(m, g, { u0: -B - 0.18, u1: -A + 0.18, top: run, foot: eave, kind: { ...SLATE, thick: 0.016 }, grown, seed: 61, wide: 0.3, gauge: 0.2, spout: BLACK, fascia: NEW(g) });
  const l2 = (u) => low(u - MID) - 0.12, hole = { u0: 14.8, u1: 15.57 }; laidWall(m, f, { u0: N, u1: U, o: B, y0: FOOT, top: [[N, l2(N)], [U, l2(U)]] }, PINK, 1, 63); glazing(m, f, B + 0.05, { ...hole, y0: 7.35, top: [[14.8, l2(14.8) - 0.3], [15.57, l2(15.57) - 0.3]], look: GREY, w: 0.07 }); m.window(f, B + 0.05, { ...hole, y0: 4.6, y1: 6.64, ...PANE });
  for (const way of [0, 1]) { const o = way ? A - 0.18 : B + 0.18, s = way ? -1 : 1, pts = [[N + 0.05, low(N + 0.05 - MID)], [MID + eave[0], eave[1]]]; m.flat(f, [[pts[0][0], o, pts[0][1]], [pts[1][0], o, pts[1][1]], [pts[1][0], o, pts[1][1] - 0.24], [pts[0][0], o, pts[0][1] - 0.24]], [0, s, 0], NEW(f)); m.flat(f, [[pts[0][0], o, pts[0][1] - 0.2], [pts[1][0], o, pts[1][1] - 0.2], [pts[1][0], o - s * 0.2, pts[1][1] - 0.2], [pts[0][0], o - s * 0.2, pts[0][1] - 0.2]], [0, 0, -1], NEW(f)); }
  laidFlank(m, f, U, 1, { o0: A, o1: B, y0: FOOT, top: l2(U) }, { ...SILVER }); { const q = f.back(0, 0); laidWall(m, q, { u0: -U, u1: -N, o: -A, y0: FOOT, top: [[-U, l2(U)], [-N, l2(N)]] }, { ...SILVER, holes: [lightPane(-15.45, -15.0, 7.5, 8.5, GREY, { deep: 0.05 })] }, 1, 67); }
  if (fine) { m.box(f, N, U + 0.03, B, B + 0.035, 6.95, 7.13, of('boards', 0xb58a76), { under: true }); m.box(f.across(U, 0, 1), -B, -A, 0, 0.035, 6.95, 7.13, of('boards', 0x9a8d84), { under: true }); m.pipe(f.across(U, 0, 1), -A - 0.12, 0.02, FOOT + 0.5, eave[1] - 0.1, BLACK); }
  // the low wing at the west end
  gabledCross(m, f, { way: -1, mid: 12.4, half: 1.98, from: W, to: -18.4, top: 8.1, eave: [2.28, 6.96], foot: FOOT, cover: COVER, slates, crest: CREST, barge: { look: WHITE, high: 0.16 }, over: 0.12, fascia: WHITE, spout: BLACK, seed: 71, walls: { low: { look: OCHRE.look }, high: { look: OCHRE.look, holes: [lightPane(-16.6, -15.6, 5.5, 6.4, GREY, { ledge: LEDGE })] }, end: { look: OCHRE.look } } });
  m.pipe(f, 0.2, 0.02, FOOT + 0.5, 9.3, BLACK); m.pipe(f.back(0, 0), -0.06, -D + 0.02, FOOT + 0.6, 9.3, BLACK); m.pipe(f.across(S, 0, -1), W + 0.15, 0.02, FOOT + 0.6, 9.35, BLACK); m.pipe(f.across(N, 0, 1), -E + 0.1, 0.02, FOOT + 0.5, 9.4, BLACK);
}

function timberwork(m) {
  const f = front(), fine = m.level > 1, half = (N - S) / 2 + 0.02, under = (u) => line(u) - 0.17;
  // behind the open gable: a ceiling and a wall of warm boards, and its two sides
  for (const s of [-1, 1]) m.flat(f, [[MID, BACK, under(MID)], [MID, E + 0.12, under(MID)], [MID + s * 2.95, E + 0.12, under(MID + 2.95)], [MID + s * 2.95, BACK, under(MID + 2.95)]], [-s * K, 0, -1], WARM.boards.look);
  const up = [11.15, 12.65, DECK + 0.02, 9.36], low = [11.15, 12.65, 4.62, 6.76]; laidWall(m, f, { u0: S, u1: N, o: BACK, y0: 4.2, top: [[S, under(S)], [MID, under(MID)], [N, under(N)]] }, { ...WARM, holes: [gap(...up), gap(...low)] }, 1, 81); thrown(m, f, BACK, up, 0.72, [0.45, 0.6]); thrown(m, f, BACK, low, 0.72, [0.5, 0.6]);
  for (const [u, way] of [[S, 1], [N, -1]]) { const light = way > 0 ? [gap(0.1, 0.72, 8.52, 9.15)] : []; laidFlank(m, f, u + way * 0.05, way, { o0: BACK, o1: E - 0.25, y0: 4.2, top: 9.5 }, { ...WARM, holes: light }); if (way > 0) { laidFlank(m, f, u - 0.01, -1, { o0: 0, o1: E - 0.02, y0: FOOT, top: 9.5 }, { ...SILVER, holes: light }); } }
  trussGable(m, f, { mid: MID, half, o: E, top: TOP, pitch: K, foot: FOOT, collar: 9.65, posts: [[10.28, 10.54], [13.39, 13.65]], corner: 0.42, band: 7.08, rafter: 0.25, drop: 0.3 });
  { const b = (s) => [[MID + s * 3.07, TOP - 3.07 * K + 0.02], [MID, TOP + 0.02]]; for (const s of [-1, 1]) { const [p, q] = b(s), o = E + 0.15; m.flat(f, [[p[0], o, p[1]], [q[0], o, q[1]], [q[0], o, q[1] - 0.3], [p[0], o, p[1] - 0.3]], [0, 1, 0], NEW(f)); m.flat(f, [[p[0], o, p[1] - 0.3], [q[0], o, q[1] - 0.3], [q[0], E - 0.05, q[1] - 0.3], [p[0], E - 0.05, p[1] - 0.3]], [0, 0, -1], NEW(f)); m.box(f, Math.min(p[0], MID + s * half), Math.max(p[0], MID + s * half), E - 0.02, o - 0.01, p[1] - 0.42, p[1] - 0.28, NEW(f), { under: true, back: true }); } }
  beamBalcony(m, f, { u0: S + 0.42, u1: N - 0.42, o: BACK, out: E + 0.0, deck: DECK, rail: 8.5, foot: FOOT, between: [11.26, 12.72], posts: false });
  // the balcony that stands on its own posts at the south end
  beamBalcony(m, f, { u0: 0.52, u1: 3.68, out: 1.42, deck: DECK, rail: 8.47, foot: FOOT, between: [1.2, 2.88], wing: 0.62 });
  if (!fine) return; nameplate(m, f, 10.58, 11.06, 6.2, 6.33, [['lighthouse', 6.235, 0.42]], 0.06, BACK + 0.02); roundLamp(m, f.across(S + 0.05, 0, 1), -0.3, 6.35);
  tubTable(m, f, 12.1, 0.42, DECK, { r: 0.42, chairs: [1.5, -1.5], cane: CANE }); tubTable(m, f, 2.1, 0.7, DECK, { r: 0.36, chairs: [1.5, -1.5], cane: CANE });
  adirondack(m, f, 9.95, 2.0, 4.6, 0.5); adirondack(m, f, 11.3, 1.9, 4.6, -0.2); adirondack(m, f, 12.7, 2.2, 4.6, 0.9); adirondack(m, f, 13.15, 2.0, 4.6, 0.7);
  m.box(f, 13.5, 14.3, 1.45, 1.85, 4.55, 5.1, of('concrete', 0xc07a4c), { back: true }); m.box(f, 13.45, 14.35, 1.4, 1.9, 5.0, 5.1, of('concrete', 0xcb8757), { back: true, under: true });
}

const PAVING = [0xaab0b1, 0x9ea5a7, 0xb5b9b8, 0x949b9e].map((h) => of('concrete', h)), STONES = [0xc2a888, 0xb0967a, 0xcfb799, 0xa18a72, 0xb9a795].map((h) => of('concrete', h));
function garden(m) {
  const f = front(), fine = m.level > 1, Y = 4.68; // the floor of the garden, as its doors and the photograph have it
  bigFlags(m, f, 0.4, S, -10.2, D, Y, PAVING, { size: 0.62, seed: 3 }); bigFlags(m, f, 7.0, 8.45, -14.55, -10.2, Y, PAVING, { size: 0.62, seed: 5 }); bigFlags(m, f, 7.0, 10.6, -16.2, -14.55, Y, PAVING, { size: 0.62, seed: 7 }); bigFlags(m, f, -1.0, 0.4, -6.8, 1.0, Y, PAVING, { size: 0.62, seed: 9 }); bigFlags(m, f, 9.2, 14.7, BACK, 3.0, 4.6, PAVING, { size: 0.55, seed: 11 });
  mownLawn(m, f, [-1.1, 6.98], -17.2, -10.22, Y);
  closeFence(m, f, [[-1.75, -4.1], [-1.75, -16.5]], 4.2, 6.5, 13, { look: of('boards', 0xa98a67), tones: [0xa98a67, 0x9c7f5f, 0xb59673, 0x927657] }); hedgeAlong(m, f, [[-1.9, 3.0], [-1.8, -0.5], [-1.7, -4.0]], 4.3, { high: 1.85, wide: 1.0, tint: [0x4f5f35, 0x5f6d3e, 0x3f4f2b, 0x6d7a48] });
  dryWall(m, f, [[6.6, 3.2, 4.3, 5.05], [9.0, 3.5, 4.3, 5.12], [12.0, 3.6, 4.3, 5.1], [15.3, 3.3, 4.3, 5.0]], 1, 5, 0.3, { looks: STONES }); dryWall(m, f, [[14.7, -5.0 + 12, 4.0, 4.9], [17.6, 2.4, 4.1, 4.9]].slice(1).concat([[19.4, 1.9, 4.1, 4.9]]), 1, 9, 0.5, { looks: STONES });
  grow(m, 'lighthouse'); if (!fine) return;
  archedGate(m, f, 14.95, 16.6, 1.0, 4.45, { high: 0.95, up: 0.28, n: 8, look: of('boards', 0xd3b3a0) });
  // the table for eight under its parasol
  const [x, o] = [4.35, -8.05]; tubTable(m, f, x - 0.5, o, Y, { r: 0.72, cane: CANE }); tubTable(m, f, x + 0.5, o, Y, { r: 0.72, cane: CANE }); openParasol(m, f, x, o, Y, 1.75);
  for (const [u, p, t] of [[x - 0.95, o - 1.15, 0], [x - 0.32, o - 1.2, 0], [x + 0.32, o - 1.2, 0], [x + 1.05, o - 1.1, 0.35], [x - 0.9, o + 1.1, 3.14], [x, o + 1.15, 3.14], [x + 0.9, o + 1.1, 3.14], [x + 1.75, o, 1.57]]) basketTub(m, f, u, p, Y, t, CANE);
  for (const [u, p] of [[9.7, 2.6], [14.0, 0.6]]) flowerpot(m, f, u, p, 4.6, 0.8);
}
export const LIGHTHOUSE_COTTAGE = { 1328144538: built(ranges, timberwork, garden) };
