// The old stone house at the top of Tregarthen's car park, Hugh Town (OpenStreetMap 992434173): pink and brown granite under slate, a stack with moss on it over its north-east gable, and a stone porch on its front.
// Read from P1606 (the front and that gable, 2018), P762 (the gable and the back, from the water) and P928 (the roofs); cameras solved together with the laser survey.
// The range runs on to the south-west under the same roof, past a party coping and a second stack at u -0.7, inside the hotel's own outline (233006485): `farHalf`, drawn with the hotel (tregarthenshotel.js).
// Judged: the back's doors and windows, of which P762 shows one pale patch. u runs along the front from its south-west end, o out to the car park; metres over mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { bentPipe } from '../kit/fittings.js';
import { grow, growShrubs } from '../kit/planting.js';
import { mossClumps } from '../kit/roofs.js';
import { gabledBlock, gabledCross, jambStones } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';

const D = new Frame(93.18, -691.09, 0.4899, -0.8718), A = -0.72, L = 9.19, W = 4.47, TOP = [-2.24, 13.26], FOOT = 5.3;
const WHITE = gloss(0xf3f4f2), SLATE = of('slate', 0x55565b), LIME = of('concrete', 0x9c8f7c), CREST = of('concrete', 0x77735f), ROUGH = of('concrete', 0x8f7d55), BLOCK = of('ashlar', 0x927f6d);
const TONES = hexes([0xa18a70, 0xad957a, 0x957d68, 0xb19b7e, 0x8d7a69, 0xa48f76, 0x9c816a, 0xb49f86]), GOLD = hexes([0xa18d6b, 0xae9a78, 0x94805f, 0xb3a07f, 0x8d7b61]);
const stone = (tones, cell = 0.13) => ({ hewn: { tones, mortar: LIME, high: [0.17, 0.34], long: [0.9, 1.9], slips: 0.25, joint: 0.018, fit: true, pale: 0.14, moss: 0.03, cell }, stone: { tones, mortar: LIME, high: [0.17, 0.34], long: [0.25, 0.6], split: 0.35, swell: 0, look: of('coursed', 0x8d7b69) }, look: of('coursed', 0x8d7b69), block: BLOCK });
const sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { deep: 0.07, paint: WHITE });
const SLATES = { slate: [0x56585d, 0x5f6166, 0x4e5055, 0x66676a], growth: [0x857c5f, 0x736c55, 0x958b6b], wide: 0.3, gauge: 0.2, vary: 0.14, grown: lichen({ ridge: 0.5, all: 0.06, seed: 6 }), back: { slate: [0x77705f, 0x80795f, 0x6e6959, 0x87806c], grown: lichen({ ridge: 0.5, all: 0.3, seed: 9 }) } };
const FRONT = [sash(1.55, 2.5, 9.85, 10.95), sash(3.8, 4.8, 9.85, 10.98), sash(6.1, 7.12, 9.8, 11.0), sash(6.15, 7.1, 7.75, 8.78)], END = [sash(-1.27, -0.43, 9.8, 11.0), sash(-1.27, -0.43, 7.5, 8.78)];

function house(m) {
  const fine = m.level > 1, wall = (tones, holes, cell) => ({ ...stone(tones, cell), holes, blocks: fine ? jambStones(holes, { over: 0.26, high: 0.36 }) : [] });
  gabledBlock(m, D, { u0: A, u1: L, ridge: TOP, front: { o: 0, eave: [0.15, 11.28] }, back: { o: -W, eave: [-W - 0.15, 11.25] }, foot: FOOT, cover: SLATE, slates: SLATES, crest: CREST, fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.14 }, over: [0, 0.06], seed: 9, walls: { front: wall(TONES, FRONT), back: wall(GOLD, [sash(4.3, 5.1, 8.3, 9.45)], 0.2), left: wall(TONES, [], 0.3), right: wall(TONES, END) } });
  for (const [u0, u1, o0, o1, y, seed] of [[L - 0.74, L + 0.03, -2.64, -1.84, 14.3, 3], [A - 0.12, A + 0.5, -2.66, -1.84, 14.5, 5]]) { laidStack(m, D, { u0, u1, o0, o1, y0: 12.6, y1: y - 0.35 }, stone(hexes([0x85775c, 0x7a6d58, 0x938463, 0x6f6553])), { look: ROUGH, high: 0.1, over: 0.06 }, [], ROUGH, seed); laidStack(m, D, { u0: u0 + 0.05, u1: u1 - 0.05, o0: o0 + 0.05, o1: o1 - 0.05, y0: y - 0.27, y1: y }, { look: ROUGH }, { look: ROUGH, high: 0.05, over: -0.06 }, [], ROUGH, seed + 1); }
  if (fine) { m.box(D, A - 0.02, A + 0.14, -W - 0.05, 0.02, 11.2, 11.3, LIME); for (const s of [1, -1]) { const e = s > 0 ? 0.1 : -W - 0.1, k = (u, h) => [[u, TOP[0], TOP[1] + h], [u, e, 11.3 + h]]; m.flat(D, [k(A - 0.02, 0.1)[0], k(A + 0.16, 0.1)[0], k(A + 0.16, 0.1)[1], k(A - 0.02, 0.1)[1]], [0, s * 0.66, 0.75], LIME); for (const [u, w] of [[A - 0.02, -1], [A + 0.16, 1]]) m.flat(D, [k(u, 0.1)[0], k(u, 0.1)[1], k(u, -0.08)[1], k(u, -0.08)[0]], [w, 0, 0], LIME); } bentPipe(m, D, [[-0.2, 0.22, 11.15], [-0.2, 0.08, 10.9], [-0.2, 0.08, 6.9]], WHITE, 0.037); }
  // the porch: its stone gable to the car park, its north-east side glazed between white posts
  const P = { a: 2.15, b: 5.95, o: 2.1, top: 9.66, eave: 8.95 }, mid = (P.a + P.b) / 2, half = (P.b - P.a) / 2, glass = { paint: WHITE, frame: 0.07, deep: 0.08, sill: false };
  gabledCross(m, D, { way: 1, mid, half, from: 0, to: P.o, top: P.top, eave: [half + 0.14, P.eave - 0.05], over: 0.1, foot: FOOT, cover: SLATE, slates: { ...SLATES, grown: lichen({ ridge: 0.2, all: 0.05, seed: 2 }), back: undefined }, crest: CREST, fascia: WHITE, spout: WHITE, barge: { look: LIME, high: 0.1 }, seed: 19, walls: { low: stone(TONES), high: { ...stone(TONES), holes: [{ u0: 0.14, u1: 0.95, y0: 6.55, y1: 8.72, style: 'door', leaf: 'glazed', ...glass }, { u0: 1.02, u1: 1.95, y0: 7.65, y1: 8.72, style: { split: [0.5] }, make: 'casement', ajar: false, ...glass }] }, end: stone(TONES) } });
  if (fine) m.box(D, P.b - 0.06, P.b + 0.03, P.o - 0.12, P.o + 0.02, 6.4, P.eave - 0.1, WHITE, { back: true });
  grow(m, 'tregarthens'); growShrubs(m, 'tregarthensshrubs');
}
// The same range beyond the coping, up to the hotel's first floor, which stands out over its end. A rooflight in its front slope (P1606); its front wall lies in the shade of the hotel, so its openings are not known.
export function farHalf(m) {
  const B = -5.35, wall = (tones, cell) => ({ ...stone(tones, cell) });
  gabledBlock(m, D, { u0: B, u1: A, ridge: TOP, front: { o: 0, eave: [0.15, 11.28] }, back: { o: -W, eave: [-W - 0.15, 11.25] }, foot: FOOT, cover: SLATE, slates: SLATES, crest: CREST, fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.1 }, over: [0.03, 0], seed: 29, walls: { front: wall(TONES, 0.2), back: wall(GOLD, 0.25), left: wall(TONES, 0.3) } });
  if (m.level > 0.5) m.skylight(D, { u0: -2.75, u1: -2.1, mid: TOP[0], ridge: TOP[1], o: 0.15, y: 11.28, from: 0.3, to: 0.62 });
}
export const TREGARTHENS_COTTAGE = { 992434173: built(house) };
