// Middle Town, St Agnes: the two houses where New Lane leaves the road to the lighthouse, opposite the telephone box. Read from P1094, P1640, P1669, P1636, P259 and P252, solved together with the laser survey.
// Heights are metres over mean sea level. A: the rendered gable, u along its front from the west, o out of it to the south; the back falls away in a longer slope, and a lean-to under corrugated sheet stands before the gable.
// B: the two-storey house, its front to the west, u from the north. C: its low wing along the lane, u from the west, its front to the lane.
// P1669, P1636 and P259 are older than P1094: an aerial pole stood between the houses then. It is gone in P1094, and here.
// Judged: everything downstairs on A's front and its back wall, B's lower south window's foot, the wing's door and its panel, the yard shed's walls, the far face of the wall on New Lane.
import { PAINTS, block, brickStack, chance, corrugated, gutter } from '../kit.js';
import { boulderWall } from '../drywall.js';
import { stump } from '../hewn.js';
import { oval } from '../thicket.js';
import { Frame, Maker, lin } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import { THICKET } from './agnesmiddletown.gen.js';
import { box, end, pot, rubble, sash, slates } from './agneshighertown.js';
import { OLD, gloss, grow, of } from './garrisongate.js';

const A = new Frame(-1895.81, 1839.53, 0.9358, -0.3526), B = new Frame(-1885.94, 1836.46, 0.1415, 0.9899), C = new Frame(-1879.42, 1844.7, 0.999, 0.0439), G = new Frame(0, 0, 1, 0); // G: the map's own x and z
const WHITE = gloss(0xe9e9e4), DARK = of('concrete', 0x35343a), LIME = of('concrete', 0xaaa69b), SILL = of('concrete', 0x8d8a80), hues = (l) => l.map(lin);
// A's front, light grey with pale pointing; its shaded end, grey-brown; the lean-to's tawny rubble; B's squared granite; the wing's small brown stones.
const FRONT = { ...OLD, tones: hues([0x86827a, 0x918c83, 0x7a766f, 0x99948a, 0x857d71, 0x8f8470]), look: of('coursed', 0x8a867d), mortar: of('concrete', 0xa09b90), high: [0.12, 0.27], long: [0.15, 0.44], joint: 0.012, rag: 0.05, swell: 0.014, vary: 0.2 };
const SHADE = { ...OLD, tones: hues([0x655f57, 0x726b61, 0x5b5650, 0x7c7468, 0x6b6054]), look: of('coursed', 0x6a655d), mortar: of('concrete', 0x6b6458), high: [0.12, 0.3], long: [0.18, 0.56], joint: 0.01, rag: 0.06, swell: 0.022, split: 0.4 };
const TAWNY = { ...OLD, tones: hues([0x8a7b65, 0x7d705d, 0x96866c, 0x746a5c, 0x857d71, 0x937f5f]), look: of('rubble', 0x857967), mortar: of('concrete', 0xa09683), high: [0.1, 0.26], long: [0.14, 0.42], joint: 0.014, rag: 0.07, swell: 0.022, split: 0.42, vary: 0.24 };
const SQUARED = { ...OLD, tones: hues([0x7c766b, 0x888175, 0x716b62, 0x918a7c, 0x7f7565, 0x8a7c68]), look: of('coursed', 0x7d776c), mortar: of('concrete', 0x9a9384), high: [0.13, 0.27], long: [0.16, 0.48], joint: 0.013, rag: 0.05, swell: 0.012, vary: 0.2 };
const BROWN = { tones: hues([0x7f6c56, 0x8c7860, 0x73634f, 0x96826a, 0x85725f, 0x6d6255]), look: of('coursed', 0x7d6d5a), mortar: of('concrete', 0x7f705c), size: [0.3, 0.17], big: 0.1, grain: 0.06, vary: 0.24, joint: 0.011, swell: 0.016, round: 0.2, stain: null, lichen: null };
const PURPLE = [0x62626e, 0x6c6c78, 0x595a66, 0x757480, 0x67636c], MOSS = [0x7b7a66, 0x6f7060, 0x8a8674], PALE = [0x77777a, 0x828285, 0x6c6d70, 0x8d8c8c, 0x7a7670], LICHEN = [0x9a9886, 0x8d8b78, 0xa5a294], VIOLET = [0x494a5a, 0x525364, 0x414250, 0x5b5a68];

// A white rod through points [u, o, y], with a collar at each bend: a rain pipe that turns.
const rod = (m, f, points, look = WHITE, r = 0.034) => { if (m.level > 1) for (let i = 1; i < points.length; i++) m.mesh.bar(f.at(...points[i - 1]), f.at(...points[i]), r, look, m.level > 2 ? 10 : 5); };
// A board on edge that climbs from [u, o, y] to another, `deep` high and `thick` out.
function raked(m, f, [u0, o0, y0], [u1, o1, y1], out, deep, thick, look) {
  const k = ([a, b], t) => [a + out[0] * t, b + out[1] * t], P = (t, d) => [[...k([u0, o0], t), y0 - d], [...k([u1, o1], t), y1 - d]], [a, b] = P(thick, 0), [c, d] = P(thick, deep), [e, g] = P(0, 0), [h, i] = P(0, deep);
  m.flat(f, [a, b, d, c], [...out, 0], look); m.flat(f, [e, g, b, a], [0, 0, 1], look); m.flat(f, [h, i, d, c], [0, 0, -1], look); for (const [p, q, r, s, w] of [[a, c, h, e, -1], [b, d, i, g, 1]]) m.flat(f, [p, q, r, s], [(u1 - u0) * w, (o1 - o0) * w, 0], look);
}
// One slope of slates with its foot and its ends, for a roof that does not fall the same way on both sides.
function fall(m, f, u0, u1, top, foot, kind, seed) {
  slated(m, f, { left: () => u0, right: () => u1, top, foot, ...kind, seed }); const s = Math.sign(foot[0] - top[0]), P = (u, [o, y], d) => [u, o, y + d];
  if (m.level > 0.5) m.flat(f, [P(u0, top, -0.05), P(u1, top, -0.05), P(u1, foot, -0.05), P(u0, foot, -0.05)], [0, -s, -1], DARK);
  m.flat(f, [P(u0, foot, -0.05), P(u1, foot, -0.05), P(u1, foot, 0.03), P(u0, foot, 0.03)], [0, s, 0], DARK); for (const [u, w] of [[u0, -1], [u1, 1]]) m.flat(f, [P(u, top, -0.05), P(u, foot, -0.05), P(u, foot, 0.03), P(u, top, 0.03)], [w, 0, 0], DARK);
}
const old = (m, f, [u0, u1, o0, o1, y0, y1], more) => (m.level > 1 ? stump(m, f, { u0, u1, o0, o1, y0, y1 }, { tones: hues([0x8a8068, 0x7c7462, 0x968b74, 0x716a5d]), moss: 0.15, pale: 0.5, ragged: 0.02, ...more }) : m.box(f, u0, u1, o0, o1, y0, y1, of('concrete', 0x857c68), { back: true }));
const lintels = (m, f, holes, o = 0) => { if (m.level > 1) for (const h of holes) { box(m, f, h.u0 - 0.14, h.u1 + 0.14, o - 0.1, o + 0.014, h.y1, h.y1 + 0.24, of('concrete', 0x9b9487)); box(m, f, h.u0 - 0.06, h.u1 + 0.06, o - 0.12, o + 0.06, h.y0 - 0.08, h.y0, SILL); } };

// ---- A, the house with the rendered gable
const AL = 13.09, AM = -2.1, AR = 27.95, AF = 0.7476, K = -4.77, KY = 26.02, N = -7.6, NY = 24.72, RANGE = 4.15, FOOT = 21.5, aFront = (o) => AR - (o - AM) * AF, aBack = (o) => (o > K ? AR - (AM - o) * 0.7228 : KY - (K - o) * 0.459);
function house(m) {
  const f = A, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, T = aFront(0) - 0.04, RENDER = of('render', 0x8f9194), back = f.back(0, 0);
  const ups = [sash(4.95, 5.75, 25.0, 25.95), sash(10.4, 11.2, 25.0, 25.95)], lows = [sash(1.9, 2.75, 23.45, 24.45), sash(4.95, 5.8, 23.35, 24.4)], door = { u0: 7.55, u1: 8.4, y0: 22.45, y1: 24.4, style: 'door', leaf: 'boards', paint: WHITE, frame: WHITE, deep: 0.18, sill: false };
  granite(m, f, { u0: 0, u1: AL, y0: FOOT, top: [[0, T], [AL, T]], holes: some ? [...ups, ...lows, door] : ups }, 'coursed', { ...FRONT, seed: 11 }); if (some) lintels(m, f, [...lows, { ...door, y0: 22.45 }]);
  // the west gable under smooth cement, streaked below its stump of a stack; the back's two lengths; the far end
  end(m, f, 0, -1, [[0, T], [AM, AR - 0.04], [-4.56, aBack(-4.56) - 0.04]], (g, w) => m.wall(g, { ...w, look: RENDER }), FOOT);
  if (near) { const g = f.across(0, 0, -1); for (let i = 0; i < 46; i++) { const o = -4.4 + 4.3 * chance(i * 3.7), t = Math.min(aBack(Math.min(o, AM)), aFront(Math.max(o, AM))) - 0.12 - 0.3 * chance(i * 5.1), l = (0.3 + 1.1 * chance(i * 7.3)) * (Math.abs(o - AM) < 0.5 ? 1.3 : 0.8), w = 0.012 + 0.05 * chance(i * 1.9), b = Math.max(25.62, t - l); if (t > b) m.flat(g, [[o - w, 0.003 + i * 2e-5, t], [o + w, 0.003 + i * 2e-5, t], [o + w * 0.3, 0.003 + i * 2e-5, b], [o - w * 0.4, 0.003 + i * 2e-5, b]], [0, 1, 0], of('render', i % 3 ? 0x88898a : 0x989a9b)); } }
  granite(m, back, { u0: -RANGE, u1: 0, o: 4.56, y0: FOOT, top: [[-RANGE, aBack(-4.56) - 0.05], [0, aBack(-4.56) - 0.05]] }, 'coursed', { ...SHADE, seed: 13 });
  const pane = { u0: -4.95, u1: -4.62, y0: 24.72, y1: 25.48, style: 'one', make: 'casement', paint: WHITE, frame: 0.05, deep: 0.1, sill: false, ajar: false };
  end(m, f, RANGE, -1, [[-4.5, aBack(-4.5) - 0.05], [K, KY - 0.05], [N, NY - 0.05]], rubble(m, TAWNY, 15), FOOT, some ? [pane] : []);
  granite(m, back, { u0: -AL, u1: -RANGE, o: -N, y0: FOOT, top: [[-AL, NY - 0.05], [-RANGE, NY - 0.05]], holes: some ? [sash(-6.6, -5.8, 23.1, 23.95), sash(-11.4, -10.6, 23.1, 23.95)] : [] }, 'coursed', { ...SHADE, seed: 17 });
  end(m, f, AL, 1, [[0, T], [AM, AR - 0.04], [K, KY - 0.05], [N, NY - 0.05]], rubble(m, SHADE, 19), FOOT);
  // the bump behind, under the end of the same slope
  { const a = 7.6, b = 9.3, q = -8.55, y = (o) => NY - (N - o) * 0.5; m.wall(back, { u0: -b, u1: -a, o: -q, y0: FOOT, top: [[-b, y(q) - 0.05], [-a, y(q) - 0.05]], look: SHADE.look }); for (const [u, w] of [[a, -1], [b, 1]]) end(m, f, u, w, [[N, NY - 0.05], [q, y(q) - 0.05]], (g, k) => m.wall(g, { ...k, look: SHADE.look }), FOOT); fall(m, f, a - 0.1, b + 0.1, [N - 0.2, y(N - 0.2) + 0.04], [q - 0.15, y(q - 0.15)], { slate: PURPLE, growth: MOSS, grown: lichen({ ridge: 0, all: 0.14 }) }, 29); }
  const slate = { slate: PURPLE, growth: MOSS, wide: 0.3, gauge: 0.22 };
  slates(m, f, { u0: -0.09, u1: AL + 0.06, mid: AM, top: AR, front: [0.28, aFront(0.28)], back: [K - 0.1, aBack(K - 0.1)], ...slate, grown: lichen({ ridge: 0.18, all: 0.1, seed: 3 }), along: of('concrete', 0x6a6970), seed: 21 });
  fall(m, f, RANGE - 0.07, AL + 0.06, [K, KY + 0.01], [N - 0.25, aBack(N - 0.25)], { ...slate, grown: lichen({ ridge: 0, all: 0.16, seed: 6 }) }, 27);
  if (fine) m.skylight(f, { u0: 5.65, u1: 6.3, mid: AM, ridge: AR, o: K, y: KY, from: 0.5, to: 0.76 });
  // what is left of the west stack, flush with the render; the east one of old stone, a breast below it; a small one at the back's far end
  old(m, f, [0.03, 0.55, -2.39, -1.84, 27.3, 28.13], { courses: [0.42], seed: 3, pale: 0.6, tones: hues([0x85827a, 0x8f8c84, 0x7a776f]) }); if (fine) { raked(m, f, [0.66, AM - 0.06, AR + 0.09], [1.3, AM - 0.06, AR + 0.07], [0, 1], 0.07, 0.12, LIME); }
  { const g = f.across(AL + 0.34, 0, 1), y = 27.5; for (const [h, w] of [[g, { u0: 1.66, u1: 2.6, top: [[1.66, y - 0.12], [2.6, y - 0.12]] }]]) granite(m, h, { ...w, y0: FOOT }, 'coursed', { ...SHADE, seed: 31 }); for (const [h, w] of [[f, { u0: AL, u1: AL + 0.34, o: -1.66 }], [back, { u0: -AL - 0.34, u1: -AL, o: 2.6 }]]) granite(m, h, { ...w, y0: FOOT, top: [[w.u0, y - (w.u0 < 0 ? 0.12 : 0)], [w.u1, y - (w.u0 < 0 ? 0 : 0.12)]] }, 'coursed', { ...SHADE, seed: 33 }); m.flat(f, [[AL - 0.05, -2.64, y + 0.02], [AL - 0.05, -1.62, y + 0.02], [AL + 0.38, -1.62, y - 0.13], [AL + 0.38, -2.64, y - 0.13]], [0.3, 0, 1], LIME); }
  old(m, f, [AL - 0.62, AL + 0.1, -2.55, -1.65, 27.2, 27.95], { seed: 7, courses: [0.3] }); old(m, f, [AL - 0.56, AL + 0.04, -2.46, -1.74, 27.8, 28.42], { seed: 9, courses: [0.3] });
  pot(m, f, AL - 0.26, AM, [[0.15, 28.36], [0.145, 28.44], [0.125, 28.5], [0.12, 28.68], [0.165, 28.78], [0.175, 28.84], [0.13, 28.84]], of('concrete', 0x8f8570));
  old(m, f, [11.84, 12.42, -6.98, -6.14, 24.7, 26.44], { seed: 15, courses: [0.5, 0.9, 1.3], tones: hues([0x857a67, 0x776e5f, 0x938773]) }); pot(m, f, 12.13, -6.56, [[0.14, 26.4], [0.13, 26.48], [0.105, 26.78], [0.125, 26.8], [0.125, 26.85], [0.09, 26.85]], of('concrete', 0x9a5a3c));
  // gutters and pipes: the front's runs down the corner and off along the lean-to
  const e = aFront(0.28); if (near) { gutter(m, f, -0.06, AL + 0.04, 0.25, e - 0.0, WHITE); gutter(m, back, -4.1, 0.05, 4.86, aBack(-4.86), WHITE); gutter(m, back, -AL, -9.45, 7.82, aBack(-7.84), DARK); gutter(m, back, -7.45, -RANGE, 7.82, aBack(-7.84), DARK); } else if (some) m.box(f, -0.06, AL + 0.04, 0.25, 0.36, e - 0.07, e + 0.01, WHITE, { under: true });
  rod(m, f, [[0.06, 0.3, e - 0.04], [0.06, 0.12, e - 0.2], [0.06, 0.07, e - 0.26], [0.06, 0.07, 25.66], [-0.1, 0.1, 25.6], [-0.85, 0.12, 25.54]]); rod(m, f, [[-0.05, -4.84, 25.98], [-0.05, -4.63, 25.84], [-0.05, -4.63, 23.1]]); rod(m, f, [[RANGE - 0.05, -4.66, 24.55], [RANGE - 0.05, -7.75, 24.5]], WHITE, 0.028);
}
// The lean-to before the gable: old stone with the last of its limewash, grey corrugated sheets between white boards.
function lean(m) {
  const f = A, g = f.across(0, 0, -1), L = 5.59, a = -4.5, b = 0.2, top = 25.55, low = 25.08, y = (d) => top - ((top - low) * d) / L, some = m.level > 0.5, near = m.level > 2, back = f.back(0, 0);
  granite(m, g, { u0: a + 0.1, u1: b - 0.1, o: L - 0.1, y0: FOOT + 1, top: [[a + 0.1, y(L) - 0.1], [b - 0.1, y(L) - 0.1]] }, 'coursed', { ...TAWNY, seed: 41 });
  granite(m, f, { u0: 0.1 - L, u1: 0, o: b - 0.1, y0: FOOT + 1, top: [[0.1 - L, y(L) - 0.08], [0, top - 0.06]] }, 'coursed', { ...TAWNY, seed: 43 }); granite(m, back, { u0: 0, u1: L - 0.1, o: -a - 0.1, y0: FOOT, top: [[0, top - 0.06], [L - 0.1, y(L) - 0.08]] }, 'coursed', { ...TAWNY, seed: 45 });
  corrugated(m, g, { u0: a, u1: b, o0: 0, y0: top, o1: L, y1: low }, of('concrete', 0x57565a), { pitch: 0.146, deep: 0.05, seed: 4, vary: 0.1 });
  if (some) { m.box(g, a, b, L - 0.1, L - 0.03, low - 0.19, low - 0.02, WHITE, { under: true }); for (const [u, s] of [[b, 1], [a, -1]]) raked(m, g, [u - s * 0.02, 0, top + 0.03], [u - s * 0.02, L - 0.03, low + 0.03], [s, 0], 0.17, 0.035, WHITE); m.box(g, a + 0.05, b - 0.05, -0.01, 0.06, top - 0.03, top + 0.11, of('concrete', 0x9b988f)); }
  if (near) for (let i = 0; i < 420; i++) { const q = (k) => chance(i * 4.7 + k * 13.1), c = Math.floor(q(9) * 7), u = a + 0.35 + (c / 7) * 4.1 + 0.55 * (q(1) + q(2) - 1), h = 23.25 + 1.55 * ((c * 0.37) % 1) * 0.8 + 0.7 * (q(3) - 0.2), s = 0.03 + 0.1 * q(4) ** 1.5; if (u < a + 0.2 || u > b - 0.25 || h > low - 0.25) continue; m.flat(g, Array.from({ length: 7 }, (_, k) => { const t = (k / 7) * 6.283, r = s * (0.6 + 0.6 * q(20 + k)); return [u + Math.cos(t) * r, L - 0.1 + 0.03 + i * 2e-5, h + Math.sin(t) * r * 1.35]; }), [0, 1, 0], of('render', [0xbab4a6, 0xc6c0b3, 0xaca594][i % 3])); } // the last of the limewash, in flakes that hang together
}

// ---- B, the two-storey house
const BL = 8.66, BD = -5.51, BM = -2.83, BR = 28.05, bRoof = (o) => (o > BM ? BR - (o - BM) * 0.629 : BR - (BM - o) * 0.679);
function tall(m) {
  const f = B, some = m.level > 0.5, near = m.level > 2, T = bRoof(0) - 0.04, back = f.back(0, 0), line = [[0, T], [BM, BR - 0.04], [BD, bRoof(BD) - 0.05]], CREAM = of('render', 0xbfae9c);
  const ups = [sash(2.37, 3.12, 24.85, 25.95), sash(5.7, 6.45, 24.8, 25.9)], three = { style: { split: [], grid: [3, 2] } }, lows = [sash(2.4, 3.2, 23.25, 24.32, three), sash(5.65, 6.45, 23.25, 24.3, three)], door = { u0: 4.08, u1: 4.94, y0: 22.35, y1: 24.34, style: 'door', leaf: 'boards', paint: gloss(0x5a3f2b, 'grey'), frame: gloss(0x6a4c35, 'grey'), deep: 0.18, sill: false };
  granite(m, f, { u0: 0, u1: BL, y0: FOOT, top: [[0, T], [BL, T]], holes: [...ups, ...lows, door] }, 'coursed', { ...SQUARED, seed: 51 }); if (some) lintels(m, f, [...lows, { ...door, y0: 22.35 }]); if (m.level > 1) for (const h of ups) box(m, f, h.u0 - 0.06, h.u1 + 0.06, -0.12, 0.055, h.y0 - 0.08, h.y0, SILL);
  end(m, f, 0, -1, line, rubble(m, SHADE, 53), FOOT); end(m, f, BL, 1, line, rubble(m, SQUARED, 55), FOOT);
  m.wall(back, { u0: -BL, u1: 0, o: -BD, y0: FOOT, top: [[-BL, bRoof(BD) - 0.05], [0, bRoof(BD) - 0.05]], look: CREAM, holes: [sash(-3.35, -2.6, 25.2, 25.95)] });
  slates(m, f, { u0: -0.07, u1: BL + 0.07, mid: BM, top: BR, front: [0.28, bRoof(0.28)], back: [BD - 0.25, bRoof(BD - 0.25)], slate: PALE, growth: LICHEN, grown: lichen({ ridge: 0.5, all: 0.2, seed: 8 }), along: of('concrete', 0x8b8a84), wide: 0.22, gauge: 0.17, seed: 57 });
  const RED = [0x86523c, 0x936048, 0x774737, 0x9a6a52, 0x80594a].map((c) => of('concrete', c)), MORTAR = of('concrete', 0xa09482), CLAY = of('concrete', 0x8a5140);
  for (const [u, cowl, s] of [[0.26, true, 3], [8.13, false, 8]]) { brickStack(m, f, { u, o: BM, y0: 27.55, y1: 28.74, w: 0.42, l: 0.84, bricks: RED, mortar: MORTAR, pots: 0, foot: 0.52, footing: MORTAR, seed: s });
    if (near) m.mesh.lathe({ x: f.at(u, BM, 0)[0], z: f.at(u, BM, 0)[2], sides: 14, rings: [[0.25, 28.76], [0.2, 28.82], [0.12, 28.87]], ...MORTAR });
    pot(m, f, u, BM, [[0.115, 28.76], [0.11, 28.85], [0.095, 29.1], [0.115, 29.12], [0.115, 29.17], [0.08, 29.17]], CLAY); if (cowl && some) pot(m, f, u, BM, [[0.06, 29.15], [0.06, 29.25], [0.13, 29.26], [0.12, 29.31], [0.001, 29.34]], of('concrete', 0x3b3a3a)); }
  const e = bRoof(0.28), q = bRoof(BD - 0.25); if (near) { gutter(m, f, -0.05, BL + 0.05, 0.25, e, DARK); gutter(m, back, -BL, 0, -BD + 0.22, q, DARK); }
}
// Its wing along the lane, one storey, the north side stepped back near the end.
const CL = 12.45, CM = -1.9, CR = 25.65, cSouth = (o) => CR - (o - CM) * 0.642, cNorth = (o) => CR - (CM - o) * 0.42, STEP = 8.5;
function wing(m) {
  const f = C, some = m.level > 0.5, near = m.level > 2, T = cSouth(0) - 0.05, E = -4.23, D = -6.05, back = f.back(0, 0), PLANK = gloss(0x4b4740, 'grey'), BLUE = gloss(0xb9c3cc), slate = { slate: VIOLET, growth: MOSS, wide: 0.28, gauge: 0.2 };
  const door = { u0: 8.9, u1: 9.75, y0: 22.35, y1: 24.15, style: 'door', leaf: 'boards', paint: PLANK, frame: gloss(0xa9a396), deep: 0.16, sill: false, step: false };
  granite(m, f, { u0: 0, u1: CL, y0: FOOT, top: [[0, T], [CL, T]], holes: [door] }, 'coursed', { ...SHADE, seed: 61 }); end(m, f, 0, -1, [[0, T], [CM, CR - 0.05], [E, cNorth(E) - 0.05]], rubble(m, SHADE, 63), FOOT);
  end(m, f, CL, 1, [[0, T], [CM, CR - 0.05], [E, cNorth(E) - 0.05]], rubble(m, BROWN, 65), FOOT); end(m, f, STEP, 1, [[E + 0.05, cNorth(E) - 0.05], [D, cNorth(D) - 0.05]], rubble(m, BROWN, 67), FOOT, [{ u0: -5.25, u1: -4.45, y0: 22.0, y1: 24.0, style: 'door', leaf: 'boards', paint: BLUE, frame: BLUE, deep: 0.1, sill: false, step: false }]);
  for (const [a, b, o] of [[-CL, -STEP, E], [-STEP, 0.9, D]]) granite(m, back, { u0: a, u1: b, o: -o, y0: FOOT, top: [[a, cNorth(o) - 0.05], [b, cNorth(o) - 0.05]] }, 'coursed', { ...SHADE, seed: 69 + o });
  fall(m, f, -0.05, CL + 0.06, [CM, CR], [0.26, cSouth(0.26)], { ...slate, grown: lichen({ ridge: 0.2, all: 0.1, seed: 2 }) }, 71); fall(m, f, STEP, CL + 0.06, [CM, CR], [E - 0.2, cNorth(E - 0.2)], { ...slate, grown: lichen({ ridge: 0.2, all: 0.14, seed: 5 }) }, 73); fall(m, f, -0.9, STEP, [CM, CR], [D - 0.2, cNorth(D - 0.2)], { ...slate, grown: lichen({ ridge: 0.2, all: 0.14, seed: 7 }) }, 75);
  if (m.level > 1) m.mesh.bar(f.at(-0.05, CM, CR + 0.04), f.at(CL + 0.05, CM, CR + 0.04), 0.08, of('concrete', 0x5b5960), 8);
  const e = cSouth(0.26); if (near) { gutter(m, f, -0.05, CL + 0.04, 0.23, e, DARK); gutter(m, back, -CL, -STEP, -E + 0.17, cNorth(E - 0.2), WHITE); } rod(m, f, [[CL - 0.08, 0.28, e - 0.05], [CL - 0.08, 0.07, e - 0.2], [CL - 0.08, 0.07, 22.3]], gloss(0xc9c0b0), 0.038); rod(m, f, [[CL - 0.05, E - 0.2, 24.5], [CL + 0.05, E - 0.06, 24.3], [CL + 0.05, E - 0.06, 22.2]], WHITE, 0.038);
}

// ---- What stands about them
const LANE = [[-1900.65, 1836.31, 22.9, 2.0], [-1901.94, 1833.65, 22.7, 2.2], [-1903.28, 1829.62, 22.4, 2.55], [-1905.54, 1824.81, 22.1, 3.0], [-1908.16, 1819.12, 21.9, 3.3]]; // x, z, foot, and how high the ivy stands
const IVY = [0x6f7f35, 0x5d7030, 0x84893f, 0x4d6230, 0x93904a, 0x74702f].map((c) => ({ layer: LAYER.render, color: lin(c) })), UNDER = of('render', 0x46552a);
// The stone wall along New Lane, its upper half and top under old ivy (P1640).
function ivied(m) {
  if (m.level < 0.5) return; const near = m.level > 2, fine = m.level > 1;
  for (let k = 1; k < LANE.length; k++) {
    const [a, b] = [LANE[k - 1], LANE[k]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = new Frame(b[0], b[1], a[0] - b[0], a[1] - b[1]), y = (u) => b[2] + ((a[2] - b[2]) * u) / L, tall = (u) => b[3] + ((a[3] - b[3]) * u) / L, up = (u, h) => y(u) + (h > 1.2 ? 1.2 + ((h - 1.2) * (tall(u) - 1.2)) / 0.85 : h); // it faces the lane
    m.wall(f, { u0: 0, u1: L, o: -0.12, y0: b[2] - 0.7, top: [[0, y(0) + 1.5], [L, y(L) + 1.5]], look: TAWNY.look });
    const ring = [[0.0, 0.85], [0.2, 1.2], [0.1, 1.75], [-0.25, 2.05], [-0.8, 2.03], [-1.1, 1.6], [-1.0, 0.2]], out = (t) => { const s = t * (ring.length - 1), i = Math.min(ring.length - 2, Math.floor(s)), e = s - i; return [0, 1].map((n) => ring[i][n] + (ring[i + 1][n] - ring[i][n]) * e); };
    for (let i = 1; i < ring.length; i++) { const [p, q] = [ring[i - 1], ring[i]], d = fine ? 0.1 : 0; m.flat(f, [[0, p[0] - d, up(0, p[1]) - d], [L, p[0] - d, up(L, p[1]) - d], [L, q[0] - d, up(L, q[1]) - d], [0, q[0] - d, up(0, q[1]) - d]], [0, q[1] - p[1] || 0.01, p[0] - q[0]], fine ? UNDER : { ...IVY[0], color: lin(0x5d6a33) }); }
    if (fine) for (let i = 0; i < L * (near ? 2300 : 150); i++) { const s = k * 977 + i, u = L * chance(s * 1.17), t = chance(s * 2.31) * 0.86, [o, h] = out(t), lump = 0.16 * Math.sin(u * 2.3 + k) * Math.sin(u * 0.9 + t * 7) + 0.1 * (chance(s * 3.9) - 0.1), sag = t < 0.12 ? -0.35 * chance(Math.floor(u * 4) + k * 31) * chance(s * 5.3) : 0, n = t < 0.5 ? [0.5 * (chance(s * 4.7) - 0.5), 1, 0.45] : [0.5 * (chance(s * 4.7) - 0.5), 0.9 - 1.7 * t, 1]; oval(m, f, [u, o + lump * (t < 0.55 ? 1 : 0), up(u, h) + sag + (t > 0.35 ? lump : 0)], n, (near ? 0.068 : 0.2) * (0.7 + 0.7 * chance(s * 6.1)), IVY[Math.floor(chance(s * 7.7) * IVY.length)], 0.75 + 0.5 * chance(s * 8.9), s, false, true); }
  }
  boulderWall(m, G, LANE.map(([x, z, y]) => [x, z, y - 0.1, y + 1.15]), { looks: TAWNY.tones.map((color) => ({ layer: LAYER.concrete, color })), side: -1, wide: 0.5, size: 0.3, seed: 6 });
  // the low shed in the yard behind it: of it only a pale flat roof shows
  const f = A; m.box(f, -2.7, -0.2, -9.1, -6.2, 21.3, 24.28, of('rubble', 0x857a68), { back: true }); m.box(f, -2.85, -0.05, -9.25, -6.05, 24.28, 24.4, of('concrete', 0xa9b2b8), { back: true, under: true });
}
// The garden between the lane and the two houses, grown over: a rose gone wild, ivy and brambles in one thicket over the old wall, its surface read into THICKET.
const ROSE = [0x4c662c, 0x5f7c36, 0x3a5224, 0x72904a, 0x5c6a30, 0x88994c, 0x6b5a34].map((c) => ({ layer: LAYER.render, color: lin(c) })), BUSH = [0x3f5f2c, 0x527838, 0x2f4a22, 0x678c42, 0x466a30].map((c) => ({ layer: LAYER.render, color: lin(c) })), DEEP = of('render', 0x26351a), CREAMY = of('render', 0xd8d3ae);
const TX = -1902, TZ = 1838, leafTop = (i, j) => THICKET[j]?.[i] || 0;
const soft = (x, z, s) => { const n = (p, q) => chance(Math.floor(p) * 1.7 + Math.floor(q) * 9.1 + s), a = x - Math.floor(x), b = z - Math.floor(z), e = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b); return (n(x, z) * (1 - e) + n(x + 1, z) * e) * (1 - g) + (n(x, z + 1) * (1 - e) + n(x + 1, z + 1) * e) * g; }; // 0 to 1, slowly from place to place
const lump = (x, z) => 0.42 * (soft(x * 1.3, z * 1.3, 3) - 0.5) + 0.22 * (soft(x * 3.1, z * 3.1, 7) - 0.5);
// Round bushes of the same leaves where the half-metre squares are too coarse: round the lean-to's corner, and by B's north end, that one in cream flower. [x, z, foot, radius, height, flowers]
const MOUNDS = [[A, -5.95, -0.75, 23.3, 0.5, 1.15], [A, -5.75, 0.05, 23.3, 0.55, 1.6], [A, -5.1, 0.5, 23.3, 0.75, 1.75], [A, -4.2, 0.6, 23.3, 0.7, 1.95], [A, -3.2, 0.5, 23.2, 0.7, 2.1], [B, 0.5, 1.15, 22.3, 0.95, 2.75, true], [B, 1.5, 1.35, 22.4, 0.8, 2.3, true], [B, -0.4, 1.9, 22.4, 0.8, 2.5]];
function thicket(m) {
  if (m.level < 0.5) return; const near = m.level > 2, fine = m.level > 1, f = G, X = TX, Z = TZ, v = leafTop;
  for (const [k, [g, u, o, y, r, h, cream]] of MOUNDS.entries()) { const [x, , z] = g.at(u, o, 0), at = (a, b, e = 1) => { const R = r * (1 + 0.16 * Math.sin(a * 3 + k) + 0.08 * Math.sin(a * 7)) * e; return [x + Math.cos(a) * Math.cos(b) ** 0.6 * R, z + Math.sin(a) * Math.cos(b) ** 0.6 * R, y + Math.sin(b) * h * e]; };
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const [a, b] = [i, i + 1].map((q) => (q / 8) * 6.28318), [c, d] = [j, j + 1].map((q) => (q / 3) * 1.5), e = fine ? 0.84 : 1; m.flat(f, [at(a, c, e), at(b, c, e), at(b, d, e), at(a, d, e)], [Math.cos(a + 0.4), Math.sin(a + 0.4), 0.3 + j * 0.5], fine ? DEEP : BUSH[k % 3]); }
    if (fine) for (let i = 0; i < r * (r + h) * (near ? 2600 : 170); i++) { const s = k * 313 + i * 1.37, a = chance(s) * 6.28318, b = Math.asin(chance(s * 1.9 + 2)), p = at(a, b, 0.86 + 0.24 * chance(s * 2.7)), fl = cream && chance(s * 9.1) < 0.16; oval(m, f, p, [Math.cos(a) * Math.cos(b) + chance(s * 3.1) - 0.5, Math.sin(a) * Math.cos(b) + chance(s * 4.3) - 0.5, Math.sin(b) + 0.3], (near ? (fl ? 0.035 : 0.06) : 0.18) * (0.65 + 0.7 * chance(s * 5.9)), fl ? CREAMY : (k < 2 ? BUSH : ROSE)[Math.floor(chance(s * 6.7) * 5)], 0.6 + 0.6 * chance(s * 7.3), s, false, true); } }
  for (let j = -1; j < THICKET.length; j++) for (let i = -1; i < THICKET[0].length; i++) {
    const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], h = c.map(([a, b]) => v(a, b)), all = h.filter(Boolean); if (!all.length) continue;
    const least = Math.min(...all) / 100 + 22, foot = Math.min(least - 0.3, 23.2), p = c.map(([a, b], k) => { const x = X + a / 2, z = Z + b / 2; return [x, z, h[k] ? 22 + h[k] / 100 + lump(x, z) : foot]; }), sink = fine ? 0.16 : 0.02, steep = all.length < 4;
    for (const t of [[0, 1, 2], [0, 2, 3]]) m.flat(f, t.map((k) => [p[k][0], p[k][1], p[k][2] - sink]), [0, 0, 1], fine ? DEEP : { ...DEEP, color: BUSH[(i * 3 + j) % 3].color ?? DEEP.color }); if (!fine) continue;
    const at = (a, b) => [0, 1, 2].map((k) => (p[0][k] * (1 - a) + p[1][k] * a) * (1 - b) + (p[3][k] * (1 - a) + p[2][k] * a) * b), gx = (p[1][2] + p[2][2] - p[0][2] - p[3][2]), gz = (p[3][2] + p[2][2] - p[0][2] - p[1][2]), slope = Math.hypot(1, gx, gz);
    for (let k = 0; k < (near ? 380 : 26) * Math.min(3, slope) * (steep ? 0.8 : 1); k++) { const s = i * 131 + j * 977 + k * 1.37, q = at(chance(s), chance(s * 1.9 + 3)), e = chance(s * 2.7) * 0.2 - 0.08, N = [-gx / slope, -gz / slope, 1 / slope], wild = soft(q[0] * 0.8, q[1] * 0.8, 21) + (q[0] < -1898.5 ? 0.25 : -0.12) > 0.5, set = wild ? ROSE : BUSH;
      oval(m, f, [q[0] + N[0] * e, q[1] + N[1] * e, q[2] + N[2] * e], [N[0] + 1.1 * (chance(s * 3.1) - 0.5), N[1] + 1.1 * (chance(s * 4.3) - 0.5), N[2] + 0.3], (near ? (wild ? 0.05 : 0.065) : 0.2) * (0.65 + 0.75 * chance(s * 5.9)), set[Math.floor(chance(s * 6.7) ** (wild ? 1.4 : 1) * set.length)], (0.55 + 2.4 * (e + 0.08)) * (0.85 + 0.3 * chance(s * 7.3)), s, false, true); }
    if (near) for (let k = 0; k < 2; k++) { const s = i * 31 + j * 57 + k * 7.7; if (chance(s) > 0.55) continue; const q = at(chance(s + 1), chance(s + 2)), L = 0.16 + 0.34 * chance(s + 3) ** 2, a = chance(s + 4) * 6.283, w = 0.25 + 0.5 * chance(s + 5), tip = (t) => [q[0] + Math.cos(a) * w * L * t * t, q[1] + Math.sin(a) * w * L * t * t, q[2] + L * t]; m.mesh.bar(f.at(...tip(0)), f.at(...tip(1)), 0.004, ROSE[4], 3); for (let b = 0; b < 9; b++) oval(m, f, tip(0.25 + b * 0.094), [Math.cos(b * 2.4), Math.sin(b * 2.4), 0.7], 0.05 - b * 0.0025, ROSE[b > 6 ? 6 : b % 4], 1.05, s + b, true, true); }
  }
}
// The old boulder wall under the garden's plants (P252), the white flowers over them as P1094 has them, the big cabbage palm by the wing's end (P1636), the pole by the lane.
const EDGE = [[-1900.3, 1841.7, 23.45], [-1899.6, 1842.2, 23.5], [-1898.3, 1842.95, 23.55], [-1896.8, 1843.4, 23.55], [-1894.6, 1843.7, 23.5], [-1892.4, 1843.95, 23.45], [-1890, 1844.15, 23.3], [-1888.6, 1844.4, 23.2]];
function about(m) {
  const near = m.level > 2, fine = m.level > 1, STONE = hues([0x8d8472, 0x9c917c, 0x7e7565, 0xa89c84]);
  boulderWall(m, G, EDGE.map(([x, z, y]) => [x, z, y, y + 0.85]), { looks: STONE.map((color) => ({ layer: LAYER.concrete, color })), side: 1, wide: 0.55, size: 0.38, seed: 3, round: true });
  const P = C.at(14.9, -1.55, 0), BARK = of('rubble', 0x8f7c66), heads = [[0, 2.9, 1.9, 0], [1.3, 0.35, 1.7, 1.25], [1.15, 1.2, 1.85, 2.5], [1.25, 0.9, 1.75, 3.75], [1.2, 0.5, 1.7, 5.0]];
  const bar = (a, b, r) => m.mesh.bar(a, b, r, BARK, near ? 10 : fine ? 6 : 3), F = [P[0], 24.3, P[2]]; if (m.level > 0.5) { bar([P[0], 21.6, P[2]], [P[0], 22.3, P[2]], 0.27); bar([P[0], 22.2, P[2]], F, 0.21); for (const [r, , , t] of heads) { const q = [P[0] + Math.cos(t) * r * 0.55, 25.1, P[2] + Math.sin(t) * r * 0.55]; bar(F, q, 0.11); bar(q, [P[0] + Math.cos(t) * r * 0.95, 26.1, P[2] + Math.sin(t) * r * 0.95], 0.085); } } else if (m.level > 0) m.mesh.bar([P[0], 21.6, P[2]], [P[0], 26, P[2]], 0.2, BARK, 3);
  if (m.level > 0.5) { const p = [-1900.6, 1847.9], WOOD = of('concrete', 0x5d5346); m.mesh.bar([p[0], 22.4, p[1]], [p[0], 31.0, p[1]], 0.13, WOOD, near ? 12 : 5); if (fine) for (const y of [30.5, 30.1]) m.mesh.bar([p[0] - 0.28, y, p[1] + 0.05], [p[0] + 0.28, y, p[1] - 0.05], 0.025, of('concrete', 0x3a3836), 5); }
  const over = (x, z) => { const a = (x - TX) * 2, b = (z - TZ) * 2, i = Math.floor(a), j = Math.floor(b), q = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]].map(([p, n]) => leafTop(p, n)); return q.every(Boolean) ? 22 + ((q[0] * (1 - a + i) + q[1] * (a - i)) * (1 - b + j) + (q[2] * (1 - a + i) + q[3] * (a - i)) * (b - j)) / 100 + lump(x, z) : 0; };
  if (near) for (const [i, d] of BLOOMS.entries()) { let t = 1.5; const at = (k) => EYE.map((v, n) => v + d[n] * k); while (t < 22 && at(t)[1] > over(at(t)[0], at(t)[2]) + 0.13) t += 0.03; if (t >= 22) continue; const [x, y, z] = at(t), r = 0.05 + 0.02 * chance(i * 3.3); for (let k = 0; k < 9; k++) { const a = k * 2.4 + i, e = k < 5 ? 0.5 : 0.15; oval(m, G, [x + Math.cos(a) * 0.012, z + Math.sin(a) * 0.012, y], [Math.cos(a) * e - 0.35, Math.sin(a) * e + 0.35, 0.75], r, { layer: LAYER.render, color: lin(k > 6 ? 0xefe8c8 : 0xf4f2ea) }, 1, i * 11 + k, true); } }
}
const BLOOMS = [[-1898.7, 24.08, 1841.02, 0.07], [-1898.02, 24.24, 1841.23, 0.063], [-1897.09, 24.33, 1841.56, 0.064], [-1897.2, 24.35, 1841.49, 0.067], [-1898.74, 23.84, 1841.33, 0.064], [-1899.14, 23.69, 1841.19, 0.053], [-1898.03, 24.09, 1841.42, 0.063], [-1895.18, 24.12, 1842.43, 0.064], [-1894.64, 24.15, 1842.54, 0.062], [-1895.12, 23.93, 1842.65, 0.07], [-1893.75, 24.26, 1842.66, 0.059], [-1893.69, 24.19, 1842.78, 0.062], [-1893.48, 23.99, 1843.07, 0.067], [-1894.81, 23.81, 1842.87, 0.051], [-1896.73, 23.96, 1842.12, 0.064], [-1898.6, 24.11, 1841.08, 0.054], [-1898.41, 24.1, 1841.2, 0.069], [-1898.23, 23.85, 1841.59, 0.064], [-1898.19, 23.76, 1841.73, 0.068]]; // x, y, z and how large

const make = (...parts) => (mesh, level, b, Kit = Maker) => { const m = new Kit(mesh, level); for (const p of parts) p(m); };
export const AGNES_MIDDLE_TOWN = { 234332495: make(house, lean, ivied, (m) => grow(m, 'agnesnewlane')), 234332490: make(tall, wing, thicket, about, (m) => grow(m, 'agnesmiddletown')) };
