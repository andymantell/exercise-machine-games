// The row of four council houses at the back of Old Town's street, St Mary's, faced upstairs with level boards painted dark red over white walls (OpenStreetMap 993655851, 233134941, 993655853 and 993655852, from the north-east end to the south-west).
// Read from P1650 (2011) and P238 for the north-west front, P1651 for its south-west end, P536 and P240 for the four white stacks and the white gable over the roofs; solved together with the laser survey.
// The houses are two mirrored pairs, each pair with a flat-topped store and porch built out over its party wall at the front and a lower lean-to at the back: where a photograph shows one house, its twin has the same.
// Judged: the walls below the boards on both long sides, which other houses hide in every photograph; the whole south-east side but for its roof, which P245 has from far off as red over white.
// Left out: the red car and what may be a low fence before the porch in P238, too small to make out. The two cabbage palms stand where P1651 and P238 cross.
// u runs along the north-west front from its north-east end, o out of it; heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { gabledBlock, levelBoards, partyWall, uprightBoards } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';
import { fasciaLid, roofCap } from '../kit/roofs.js';
import { paintedStack } from '../kit/chimneys.js';
import { pipeRun } from '../kit/fittings.js';
import { cabbagePalm } from '../kit/planting.js';
import { uncutWalls } from '../kit/parapets.js';

const N = new Frame(1440.279, -233.919, -0.8334, 0.5526), ENDS = [0.3, 7.45, 14.6, 21.7, 28.7], DEEP = -7.31, MID = -3.68, TOP = 12.05, FRONT = [0.24, 9.72], BACK = [-7.55, 9.72], FOOT = 4.4, Y = 5.2, SEAM = 7.72;
const RED = of('boards', 0x7c2f2a), WHITE = of('render', 0xefeeea), UPVC = gloss(0xf2f3f2), SCARLET = gloss(0xa3201f, 'red'), TILE = of('concrete', 0x5e574d);
const TILES = { clay: [0x5f594f, 0x565047, 0x69635a, 0x4e4942, 0x716a5f], growth: [0x8a6d3c, 0x7c6440, 0x957a48, 0x736753], under: 0x29231f, wide: 0.2, gauge: 0.34 }, WEATHERED = [0x8b857c, 0x7f7a72, 0x979086, 0x77726b];
const light = (u0, u1, y0, y1, split = [], vent = [0]) => casement(u0, u1, y0, y1, { split, vent });

// House n of the four, 0 to 3: its party wall with its twin is at its far end in 0 and 2, at its near end in 1 and 3.
const house = (n) => function redHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, twin = n % 2, a = ENDS[n], b = ENDS[n + 1], p = twin ? a : b, w = twin ? 1 : -1, at = (d, e, ...r) => light(Math.min(p + w * d, p + w * e), Math.max(p + w * d, p + w * e), ...r), B = N.back(0, 0), turn = (h) => ({ ...h, u0: -h.u1, u1: -h.u0 });
  const door = (d, e, y0, y1, more) => ({ u0: Math.min(p + w * d, p + w * e), u1: Math.max(p + w * d, p + w * e), y0, y1, style: 'door', leaf: 'half', panes: [1, 1], paint: UPVC, deep: 0.05, step: false, sill: false, ...more });
  const up = [at(1.5, 2.5, 8.35, 9.58, [], [0.72]), at(4.78, 5.82, 8.8, 9.58, [0.5], [0, 0.72]), at(6.1, 6.62, 9.0, 9.58)].sort((i, j) => i.u0 - j.u0), low = [at(3.6, 5.5, 6.15, 7.35, [0.5], [0, 0.72])];
  const rearUp = [at(1.2, 2.8, 8.85, 9.58, [0.5], [0, 0.72]), at(4.6, 6.2, 8.4, 9.55, [0.5], [0.72, 0])].map(turn), rearLow = [at(3.2, 5.0, 6.0, 7.3, [0.5], [0, 0.72]), door(5.5, 6.35, Y + 0.05, 7.3)].map(turn), gable = n === 0 ? 'left' : n === 3 ? 'right' : null;
  const flat = (f, o, H, c, d, seed) => { const top = [[c, SEAM], [d, SEAM]]; m.wall(f, { u0: c, u1: d, o, y0: FOOT, top, look: WHITE, holes: H[1] }); levelBoards(m, f, { u0: c, u1: d, o: o + 0.03, y0: SEAM, top: [[c, 9.78], [d, 9.78]], look: RED, high: 0.17, vary: 0.1, holes: H[0], seed }); sillsAt(m, f, o + 0.03, H[0], UPVC, 0.05); sillsAt(m, f, o, H[1], UPVC, 0.05); if (some) m.box(f, c, d, o, o + 0.06, SEAM - 0.05, SEAM + 0.02, UPVC, { under: true }); };
  flat(N, 0, [up, low], a, b, 3 + n); flat(B, -DEEP, [rearUp, rearLow], -b, -a, 13 + n);
  gabledBlock(m, N, { u0: a, u1: b, ridge: [MID, TOP], front: { o: 0, eave: FRONT }, back: { o: DEEP, eave: BACK }, over: [n === 0 ? 0.12 : 0, n === 3 ? 0.12 : 0], foot: FOOT, cover: TILE, lay: (M, f, s) => pantiles(M, f, { ...s, ...TILES, grown: lichen({ ridge: 0.75, all: 0.05, seed: n + 2 }) }), crest: of('concrete', 0x7b6644), fascia: UPVC, spout: UPVC, barge: { look: UPVC, high: 0.13 }, seed: 5 + n, walls: { ...(gable && { [gable]: { look: WHITE } }) } });
  if (m.level <= 1) for (const [u, way] of [[a, -1], [b, 1]]) partyWall(m, N, u, way, { foot: FOOT, ridge: [MID, TOP], front: [0, 9.87], back: [DEEP, 9.87], look: WHITE });
  paintedStack(m, N, { u: p + w * 3.9, o: MID, y0: TOP - 0.6, lead: TOP + 0.05, y1: 13.35, w: 0.86, l: 0.7, seed: 3 + n }); roofCap(m, N, p + w * 6.3, -0.7, TOP - 0.62 * 2.98);
  if (some) pipeRun(m, N, [[p + w * 3.05, 0.2, 9.55], [p + w * 3.05, 0.1, 9.25], [p + w * 3.05, 0.1, Y]], UPVC);
  // its half of the store and porch before the party wall: a white fascia over weathered boards, the house's red front door and a white one in the side
  const q = p + w * 2.0, [c, d] = [Math.min(p, q), Math.max(p, q)], out = 4.35, head = 7.4, { g, s } = outward(N, q, w), S = (h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) }), leaf = (o0, o1, paint, kind = 'half') => S({ u0: o0, u1: o1, y0: Y + 0.05, y1: 7.15, style: 'door', leaf: kind, panes: [1, 1], paint, deep: 0.05, step: false, sill: false });
  const sides = [leaf(0.55, 1.35, SCARLET), S(light(1.4, 1.75, Y + 0.3, 7.15)), leaf(3.62, 4.28, UPVC, 'plain')].sort((i, j) => i.u0 - j.u0), face = [light(Math.min(p + w * 0.75, p + w * 1.35), Math.max(p + w * 0.75, p + w * 1.35), 6.35, 6.95)], u0 = Math.min(0, s * out), u1 = Math.max(0, s * out);
  uprightBoards(m, g, { u0, u1, y0: FOOT, top: [[u0, head], [u1, head]], holes: sides, tones: WEATHERED, look: of('boards', 0x87817a), wide: 0.14, seed: 7 + n }); uprightBoards(m, N, { u0: c, u1: d, o: out, y0: FOOT, top: [[c, head], [d, head]], holes: face, tones: WEATHERED, look: of('boards', 0x87817a), wide: 0.14, seed: 17 + n });
  fasciaLid(m, N, { u0: twin ? p : q - 0.14, u1: twin ? q + 0.14 : p, o0: 0, o1: out + 0.14, y: 7.66, deep: 0.28, look: UPVC, sides: [!twin, !!twin] });
  if (m.level <= 1) { const k = outward(N, p, -w), r = [0, k.s * out].sort((i, j) => i - j); m.wall(k.g, { u0: r[0], u1: r[1], y0: FOOT, top: [[r[0], head], [r[1], head]], look: of('boards', 0x87817a) }); }
  // and of the lean-to behind it
  const bq = p + w * 2.55, L = outward(N, bq, w), back = -1.9 + DEEP, hi = 8.55, lo = 7.75, [e, h] = [Math.min(-p, -bq), Math.max(-p, -bq)], line = [[L.s * DEEP, hi], [L.s * back, lo]].sort((i, j) => i[0] - j[0]), pane = [turn(at(0.7, 1.9, 6.2, 7.3, [0.5], [0, 0.72]))]; m.wall(B, { u0: e, u1: h, o: -back, y0: FOOT, top: [[e, lo], [h, lo]], look: WHITE, holes: pane }); sillsAt(m, B, -back, pane, UPVC, 0.05); m.wall(L.g, { u0: line[0][0], u1: line[1][0], y0: FOOT, top: line, look: WHITE });
  if (m.level <= 1) { const k = outward(N, p, -w), r = [[k.s * DEEP, hi], [k.s * back, lo]].sort((i, j) => i[0] - j[0]); m.wall(k.g, { u0: r[0][0], u1: r[1][0], y0: FOOT, top: r, look: WHITE }); }
  const eu = [Math.min(p, bq) - (twin ? 0 : 0.1), Math.max(p, bq) + (twin ? 0.1 : 0)]; pantiles(m, N, { u0: eu[0], u1: eu[1], top: [DEEP, hi + 0.08], foot: [back - 0.15, lo + 0.02], ...TILES, grown: lichen({ ridge: 0.2, all: 0.08 }), seed: 23 + n }); m.box(N, eu[0], eu[1], back - 0.13, back, lo - 0.16, lo + 0.01, { ...UPVC, whole: true }, { under: true, back: true });
  if (n === 3) palms(m);
};
// The two cabbage palms before the south-west end, each with its heads.
function palms(m) { const X = new Frame(0, 0, 1, 0); cabbagePalm(m, X, 1421.8, -229.7, 5.0, 7.3, [[1422.1, -229.9, 8.8, 2.0], [1421.6, -229.5, 9.3, 1.9]], 0.12); cabbagePalm(m, X, 1420.1, -228.7, 5.0, 7.9, [[1420.4, -228.9, 10.0, 2.1], [1419.6, -228.5, 9.6, 2.0]], 0.13); }

export const OLD_TOWN_RED_ROW = { 993655851: built(house(0)), 233134941: built(house(1)), 993655853: built(house(2)), 993655852: built(house(3)) };
