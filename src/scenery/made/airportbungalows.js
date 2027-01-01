// The two bungalows behind the airport's fire station, St Mary's (OpenStreetMap 233426227, the nearer, and 233426222): twins, each an L under brown concrete tiles, hipped at every end, with a low flat-roofed porch in the inner corner.
// P510 looks at their roofs over the clipped hedge from 140 m off; roofs, ridges and eaves were fitted to the laser survey and that camera together, to 3.5 pixels (0.08 m). P463 shows the same two roofs from further off.
// Judged: everything below the eaves. The hedge hides it, and no photograph shows a wall, a window or a door, so walls are plain pale render with windows of the plain white kind bungalows of their age have.
// u runs from the north-east end to the south-west along the back (north-west) wall, o out from it; the porch and the airport lie at less o. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, flipped, gloss, of, outward } from '../kit/basics.js';
import { edgedFelt, hippedEll } from '../kit/roofs.js';
import { casement, sillsAt } from '../kit/windows.js';
import { leafMound, tallPine } from '../kit/planting.js';

const TILE = { far: 0x5f5751, tones: [0x655c56, 0x5e5650, 0x6b625b, 0x585049], wide: 0.34, gauge: 0.333, rolls: 2, high: 0.026, worn: 0.25 }, LICHEN = [0xa8782c, 0x94692e, 0x8a6a45, 0xb08436];
const RENDER = of('render', 0xe4e0d5), WHITE = gloss(0xf0f1ef), FELT = of('concrete', 0x7f8a96), EDGE = gloss(0xe3e4e2), HIP = of('concrete', 0x75675a), SILL = of('concrete', 0xb5b0a5), IN = 0.34; // how far the walls stand in under the eaves

// at: the frame; then the eaves' plan and heights; porch: [u, the o it reaches, top]; gold: where orange lichen has taken the tiles, a share from 0 to 1 at so many metres along a face and down it.
const HOUSES = {
  nearer: { at: [1970.7, -545.2, -11.1, 5.0], u0: -0.51, u1: 7.81, u2: 11.13, o0: -10.36, o1: -0.92, o2: -5.98, eave: 35.73, pitch: 0.625, floor: 33.55, porch: [11.05, -7.7, 35.92], seed: 3, gold: {} },
  further: { at: [1965.0, -556.7, -10.54, 4.53], u0: -0.44, u1: 8.1, u2: 11.07, o0: -9.44, o1: -0.27, o2: -5.2, eave: 35.04, pitch: 0.62, floor: 32.85, porch: [10.2, -7.2, 35.2], seed: 31, gold: { back: (u, d) => { const inn = 3.83 + d * 0.85 - u; return inn < -0.2 ? 0 : d < 1.7 && inn < 1.5 ? 0.75 - 0.3 * d : d < 2.7 && inn < 2.4 ? 0.14 : 0.015; } } },
};

// lichen: [u from the roof's middle, how far down in plan, wide, deep, which colour]
const PATCHES = [[-0.15, 0.2, 0.3, 0.3, 1], [-0.1, 0.55, 0.45, 0.28, 2], [-0.55, 0.85, 0.5, 0.28, 2], [0.1, 0.85, 0.55, 0.28, 0], [-0.85, 1.15, 0.45, 0.28, 1], [0.5, 1.4, 0.3, 0.28, 2], [0.3, 2.3, 0.35, 0.28, 2], [1.3, 2.3, 0.5, 0.25, 2], [-0.9, 2.4, 0.3, 0.25, 2]];

const light = (u0, u1, y0, y1, split = [0.5], vent = [0.72, null]) => casement(u0, u1, y0, y1, { split, net: 'half', vent }, { deep: 0.09 });
function bungalow(H) {
  return (m) => {
    const { u0, u1, u2, o0, o1, o2, eave: E, floor: Y, porch: [pu, po, top] } = H, [x, z, a, b] = H.at, f = new Frame(x, z, a, b), B = f.back(0, 0), some = m.level > 0.5, foot = Y - 0.9, up = E - 0.1, sill = Y + 0.95, head = Y + 2.0;
    const A = [u0 + IN, u1 - IN, u2 - IN, o0 + IN, o1 - IN, o2 + IN], wall = (g, p, q, o, holes = [], y = up) => { m.wall(g, { u0: p, u1: q, o, y0: foot, top: [[p, y], [q, y]], look: RENDER, holes: some ? holes : [] }); sillsAt(m, g, o, holes.filter((h) => h.make === 'casement'), SILL, 0.06); };
    const kinds = Object.fromEntries(Object.entries(H.gold).map(([k, grown]) => [k, { ...TILE, growth: { tones: LICHEN, grown } }]));
    hippedEll(m, f, { u0, u1, u2, o0, o1, o2, eave: E, pitch: H.pitch, kind: TILE, kinds, hips: [HIP, { r: 0.105, long: 0.45, joint: of('concrete', 0x9a9184) }], deep: 0.17, boards: WHITE, spout: WHITE, seed: H.seed });
    // from further off the same lichen is a few patches laid on the tiles of the back slope
    if (H.gold.back && m.level > 0.5 && m.level < 3) { const c = (u0 + u1) / 2, y = (o) => E + H.pitch * (o - o0) + 0.05, top = o0 + (u1 - u0) / 2; for (const [u, d, w, h, k] of PATCHES) { const o = top - d, a = c + u; m.flat(f, [[a, o, y(o)], [a + w, o - 0.02, y(o - 0.02)], [a + w * 0.9, o - h, y(o - h)], [a + w * 0.1, o - h * 0.9, y(o - h * 0.9)]], [0, -H.pitch, 1], of('render', LICHEN[k])); } }
    // soffits
    for (const [p, q, s, t] of [[u0, u1, o0, o1], [u1, u2, o2, o1]]) m.flat(f, [[p + 0.02, s + 0.02, E - 0.16], [q - 0.02, s + 0.02, E - 0.16], [q - 0.02, t - 0.02, E - 0.16], [p + 0.02, t - 0.02, E - 0.16]], [0, 0, -1], WHITE);
    // the walls: the long side to the north-west, the back and the two sides; a kitchen, a bathroom and bedrooms behind them, as such houses have
    wall(f, A[0], A[2], A[4], [light(1.2, 2.9, sill, head), light(4.6, 5.3, sill + 0.35, head, [], [0.6]), light(6.9, 8.6, sill, head)]);
    wall(B, -A[1], -A[0], -A[3], [light(-6.4, -4.6, sill, head), light(-2.9, -1.3, sill, head)]);
    { const { g, s } = outward(f, A[0], -1), e = [s * A[3], s * A[4]].sort((p, q) => p - q); wall(g, ...e, 0, flipped(s, [light(-8.3, -6.7, sill, head), light(-3.6, -2.0, sill, head)])); }
    { const { g, s } = outward(f, A[1], 1), e = [s * A[3], s * A[5]].sort((p, q) => p - q); wall(g, ...e, 0, flipped(s, [light(o0 + 0.75, po - 0.55, sill, head, [])])); }
    { const { g, s } = outward(f, A[2], 1), e = [s * A[5], s * A[4]].sort((p, q) => p - q), c = (A[4] + A[5]) / 2; wall(g, ...e, 0, flipped(s, [light(c - 1.15, c + 1.15, sill, head, [0.33, 0.67], [0.72, null, 0.72])])); }
    wall(B, -A[2], -A[1], -A[5]);
    // the flat-roofed porch in the corner, its door to the road
    const d = (po + A[5]) / 2, way = { u0: d - 0.48, u1: d + 0.48, y0: Y, y1: Y + 2.02, style: 'door', leaf: 'glazed', paint: WHITE, sill: false, step: false, deep: 0.1 }, { g, s } = outward(f, pu, 1), e = [s * po, s * A[5]].sort((p, q) => p - q);
    wall(g, ...e, 0, flipped(s, [way]), top - 0.1); wall(B, -pu, -A[1], -po, [light(-pu + 0.9, -pu + 2.1, sill, head)], top - 0.1); if (pu > A[2]) wall(f, A[2], pu, A[5], [], top - 0.1);
    edgedFelt(m, f, { u0: A[1], u1: pu, o0: po, o1: o2 + 0.25, y: top, look: { ...FELT, whole: true }, edge: EDGE, high: 0.15, over: 0.07, sides: [pu > u2, true, false, true] }); if (!some) m.box(f, A[1], pu + 0.05, po - 0.05, o2 + 0.2, top - 0.2, top - 0.04, EDGE, { back: true });
    m.box(g, e[0], e[1], 0, 0.75, foot, Y - 0.03, of('concrete', 0xa09a8d), { back: true }); // the doorstep
  };
}

const BOUGHS = [[1973.39, -559.83, 40.32, 1.2], [1974.2, -559.07, 39.93, 1.3], [1974.99, -560.0, 41.13, 1.3], [1975.75, -558.9, 41.5, 1.5], [1976.79, -558.27, 41.6, 1.6], [1978.14, -559.11, 41.3, 1.5], [1979.23, -560.7, 40.77, 1.2], [1976.54, -561.03, 40.49, 1.6], [1977.65, -560.58, 40.59, 1.6], [1976.56, -558.81, 39.57, 1.2], [1978.74, -559.35, 39.41, 1.1], [1979.37, -558.18, 39.22, 1.1], [1979.88, -557.63, 39.07, 0.7], [1973.73, -559.19, 39.39, 1.0], [1977.67, -558.47, 39.78, 1.1], [1975.9, -561.64, 39.3, 1.0]];
const NEEDLES = [0x3c4a2c, 0x46552f, 0x333f28, 0x566238, 0x2b3523].map((c) => of('render', c));
// The great pine behind the nearer one, dense and leaning to the north-east, as P510 has it against the sky: u is east, o south.
function pine(m) {
  tallPine(m, new Frame(0, 0, 1, 0), { trunk: [[1977.5, -559.45, 31.3, 0.3], [1977.38, -559.5, 37.1, 0.22], [1976.96, -559.7, 38.7, 0.17], [1976.6, -559.85, 39.8, 0.12], [1976.45, -559.94, 41.2, 0.06]], boughs: BOUGHS, from: 0.5, many: 90, deep: 1.3, needle: 0.24, core: 0.6, looks: NEEDLES, bark: 0x4c4038, seed: 5 });
  // the dense needles of each bough, which hide most of its limbs
  BOUGHS.forEach(([x, z, y, r], i) => leafMound(m, [x, z, y - r * (0.35 + 0.1 * (i % 3))], r * 0.86, r * (0.85 + 0.1 * (i % 2)), { looks: NEEDLES, many: 420, size: 0.12, core: 0.9, loose: 1.6, inside: of('render', 0x26301f), afar: [0x34422a, 0x2e3a26, 0x3d4c2e].map((c) => of('render', c)), seed: i + 3 }));
}

export const AIRPORTBUNGALOWS = { 233426227: built(bungalow(HOUSES.nearer), pine), 233426222: built(bungalow(HOUSES.further)) };
