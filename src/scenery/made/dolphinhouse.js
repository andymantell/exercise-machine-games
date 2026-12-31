// Dolphin House, above New Grimsby on Tresco (P1201 from the lawn, P1202 from the terrace, P1203 and P1206 from the air; the four cameras and the house were solved together, mostly within
// a pixel or two, and the laser survey agrees to about 0.2 m): a double-fronted granite house under new slates, hipped every way, a porch of rough blocks, two dormers, a stack on each end;
// a rubble wing of 2024 with its date cut in the gable; and the low range behind, white to the yard, joined on by a link.
// Not in a photograph, so judged: the back and the right-hand end of the house, the back of the wing and of the range, the rooms, and what the trees hide: the drive's way out to the lane,
// the pen by the yard inside, the garden's edges under the branches.
// u runs along the front from its left corner as seen from the lawn, o out to the lawn; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, brickStack, chance, cobble, gutter, hippedDormer, pipe, ridge, tub } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lettering } from './lettering.js';

export const F = new Frame(-900.861, -5350.928, -0.734878, -0.678199);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const W = 11.79, D = -8.51, HEAD = 23.31, TOP = 26.15, MID = -4.2, R0 = 3.85, R1 = 8.05, FLOOR = 17.95, X = -7.89, XF = -0.63, XB = -5.81, XM = -3.2, XE = 20.23, XT = 21.95;
const WHITE = gloss(0xf2f1ed), LIME = of('render', 0xe9e6de), BLACK = gloss(0x1b1c1e, 'black'), CLAY = of('concrete', 0x925744), PALE = of('concrete', 0xc9b6a2), SLATE = of('slate', 0x4b535e), OLDSLATE = of('slate', 0x6b6a66), OAK = of('boards', 0xb08f74), STONE = of('concrete', 0x9c9184), SILL = of('slate', 0x5f7488), DARK = of('concrete', 0x15130f), LEAD = of('concrete', 0x7f858c);
const tones = (list) => list.map(lin), GRANITE = { tones: tones([0x8b8174, 0x988d7e, 0x7d756b, 0xa39786, 0x8f8677, 0x867a6b, 0x9a8c78]), look: of('rubble', 0x968b7c), mortar: of('rubble', 0x8a8074), high: [0.27, 0.4], long: [0.35, 0.95], joint: 0.008, rag: 0.018, vary: 0.34 };
const RUBBLE = { tones: tones([0xb09a80, 0xa28d75, 0xbba68c, 0x9a8874, 0xae9270, 0xc2ae96, 0x8f8478, 0xb59f86]), look: of('rubble', 0xb39f86), mortar: of('rubble', 0xc4b49c), high: [0.14, 0.32], long: [0.18, 0.56], joint: 0.014, rag: 0.05, vary: 0.3, swell: 0.02, split: 0.3 };
const ROUGH = { tones: tones([0x8d8272, 0x9d907e, 0x7b7165, 0xa89a86]), look: of('rubble', 0x93887a), mortar: of('rubble', 0x6f675c), high: [0.3, 0.46], long: [0.35, 0.8], joint: 0.012, rag: 0.07, vary: 0.34, swell: 0.045 }; // the porch's blocks
const FALL = (TOP - HEAD) / -MID, FL = (TOP - HEAD) / R0, FR = (TOP - HEAD) / (W - R1), roof = (o) => HEAD - o * FALL;

// The ground here off the laser survey, every 3 m: rows of o from -20, u from -24, in tenths of a metre.
const LAND = [[227, 229, 232, 232, 229, 228, 228, 227, 225, 222, 221, 218, 213, 209, 204, 197, 195], [222, 225, 227, 228, 225, 225, 224, 222, 209, 209, 214, 211, 207, 193, 193, 188, 187], [217, 219, 219, 220, 219, 217, 208, 190, 186, 185, 188, 199, 191, 180, 180, 179, 180], [212, 215, 217, 215, 216, 215, 209, 189, 184, 183, 182, 182, 180, 179, 179, 178, 178], [208, 209, 212, 213, 210, 208, 203, 189, 186, 183, 182, 181, 180, 179, 178, 177, 177], [203, 203, 201, 198, 197, 195, 194, 188, 187, 184, 180, 179, 180, 180, 177, 176, 176], [198, 196, 193, 190, 190, 189, 188, 186, 184, 183, 179, 177, 179, 179, 176, 174, 171], [193, 192, 188, 186, 186, 186, 185, 183, 182, 182, 179, 176, 179, 178, 175, 172, 169], [189, 189, 186, 184, 183, 183, 182, 180, 180, 180, 180, 179, 179, 179, 176, 174, 168], [184, 186, 184, 181, 180, 179, 178, 177, 179, 178, 177, 176, 176, 176, 172, 171, 167], [180, 180, 180, 176, 176, 175, 174, 174, 174, 169, 169, 170, 172, 168, 167, 167, 164], [176, 175, 176, 172, 171, 171, 170, 169, 167, 164, 163, 164, 164, 162, 161, 161, 158], [172, 171, 171, 168, 166, 165, 164, 162, 161, 160, 158, 158, 158, 158, 157, 152, 147], [168, 168, 167, 164, 161, 160, 159, 159, 158, 156, 156, 156, 160, 154, 151, 142, 142], [165, 165, 163, 162, 158, 157, 156, 154, 153, 152, 152, 159, 151, 141, 138, 138, 140], [161, 161, 159, 158, 155, 153, 152, 151, 149, 148, 148, 146, 136, 134, 135, 136, 136], [157, 156, 155, 156, 153, 150, 148, 146, 145, 143, 138, 130, 129, 130, 134, 138, 132], [153, 151, 150, 152, 151, 150, 144, 141, 141, 135, 124, 125, 126, 128, 131, 133, 131], [150, 146, 145, 147, 149, 150, 141, 129, 126, 120, 121, 121, 123, 125, 125, 126, 125]];
const land = (u, o) => { const a = Math.max(0, Math.min(15.99, (u + 24) / 3)), b = Math.max(0, Math.min(17.99, (o + 20) / 3)), i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j; return ((LAND[j][i] * (1 - s) + LAND[j][i + 1] * s) * (1 - t) + (LAND[j + 1][i] * (1 - s) + LAND[j + 1][i + 1] * s) * t) / 10; };
// The wall across F at u, looking along s: its frame, and a stretch of o in that frame's own way.
const cross = (u, s) => [F.across(u, 0, s), (a, b = a) => (s < 0 ? [a, b] : [-b, -a])];
const hole = (u0, u1, y0, y1, deep = 0.16) => ({ u0, u1, y0, y1, style: null, deep, sill: false });
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.06, deep: 0.14, ajar: false, sill: false, ...more });

// Stones one by one close to; from the middle distance only in the walls that say `far`, for there each is still two triangles.
const lay = (m, f, wall, how) => (m.level > 2 ? ashlar(m, f, wall, how) : m.level > 1 && how.far ? ashlar(m, f, wall, { ...how, rag: 0, high: how.high.map((v) => v * 1.3), long: how.long.map((v) => v * 1.4) }) : m.wall(f, { ...wall, look: how.look }));

// Hip tiles bedded one by one, from a foot to a tip; both sorts are in the photographs, plain red and limewashed.
function hip(m, a, b, looks, r = 0.095) {
  const n = m.level > 2 ? Math.round(Math.hypot(...a.map((v, i) => v - b[i])) / 0.42) : 1, P = (k) => F.at(...a.map((v, i) => v + (b[i] - v) * k));
  for (let i = 0; i < n; i++) { const l = looks[Math.floor(chance(i * 3.7 + a[0]) * looks.length)], t = 0.85 + 0.3 * chance(i * 1.9 + a[1]); m.mesh.bar(P(i / n), P((i + 1.04) / n), r * (i % 2 ? 1 : 1.05), { ...l, color: l.color.map((v) => v * t) }, m.level > 2 ? 8 : m.level > 1 ? 4 : 3); }
}

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  // the front: three windows over two, a stone sill and a long lintel to each
  const three = [[1.95, 3.76, 21.27, 22.86], [8.14, 9.94, 21.27, 22.86]], mid = [5.42, 6.41, 21.27, 22.86], two = [[1.95, 3.76, 18.57, 20.1], [8.14, 9.94, 18.57, 20.1]], all = [...three, mid, ...two];
  lay(m, f, { u0: 0, u1: W, y0: 17.5, top: [[0, HEAD - 0.05], [W, HEAD - 0.05]], holes: all.map(([a, b, y, z]) => hole(a, b, y, z)) }, { ...GRANITE, seed: 3, low: 18.35, far: true });
  for (const [a, b, y, z] of all) {
    if (some) { block(m, f, a - 0.1, b + 0.12, -0.05, 0.07, y - 0.13, y, STONE, { c: 0.012 }); if (fine) { const n = b - a > 1.2 ? 1 : 1; for (let i = 0; i < n; i++) block(m, f, a - 0.2, b + 0.2, -0.05, 0.022, z, Math.min(HEAD - 0.07, z + 0.33), { ...of('concrete', 0xa1968a), color: lin(0xa1968a).map((v) => v * (0.92 + 0.16 * chance(a + y))) }, { c: 0.012 }); } }
    const lights = b - a < 1.2 ? [[a, b, [2, 2]]] : y > 20 ? [[a, a + 0.34, [1, 2]], [a + 0.34, b - 0.34, [2, 2]], [b - 0.34, b, [1, 2]]] : [[a, (a + b) / 2 - 0.05, [2, 2]], [(a + b) / 2 + 0.05, b, [2, 2]]];
    if (!fine) { m.window(f, -0.15, { u0: a, u1: b, y0: y, y1: z, style: lights.length, look: WHITE }); continue; }
    lights.forEach(([p, q, grid], i) => m.window(f, -0.15, { u0: p, u1: q, y0: y, y1: z, style: { split: [], grid, ...(lights.length < 2 && { net: 'full' }) }, make: 'sash', frame: 0.055, look: WHITE, paint: WHITE, ajar: false, seed: Math.round(a * 7 + y) + (i > 5 ? 1 : 0) }));
    if (lights.length === 2) box((a + b) / 2 - 0.055, (a + b) / 2 + 0.055, -0.15, -0.055, y, z, WHITE); if (near && lights.length === 3) for (const u of [a + 0.34, b - 0.34]) box(u - 0.03, u + 0.03, -0.15, -0.06, y, z, WHITE);
  }
  // the ends and the back
  for (const s of [-1, 1]) {
    const [g, L] = cross(s < 0 ? 0 : W, s), [a, b] = L(D, 0); lay(m, g, { u0: a, u1: b, y0: 17.4, top: [[a, HEAD - 0.05], [b, HEAD - 0.05]] }, { ...GRANITE, seed: 5 + s, tones: tones(s < 0 ? [0xa8967e, 0x9a8a76, 0xb5a48c, 0x8d8172, 0xa39078, 0xad9c85] : [0x8b8174, 0x988d7e, 0x7d756b, 0xa39786, 0x8f8677]) });
    if (s < 0 && some) { m.box(g, -1.62, -1.42, 0, 0.13, 22.72, 23.2, BLACK, { under: true }); // the black lamp under the eaves, and the slab of a sundial with its iron
      block(m, g, -0.62, -0.22, -0.02, 0.045, 21.1, 21.58, of('concrete', 0xb9ab98), { c: 0.01 }); if (fine) { m.mesh.bar(g.at(-0.42, 0.05, 21.46), g.at(-0.42, 0.2, 21.26), 0.009, BLACK, 5); m.mesh.bar(g.at(-0.42, 0.045, 21.2), g.at(-0.42, 0.2, 21.26), 0.007, BLACK, 5); } }
    if (near) pipe(m, f, s < 0 ? 0.09 : W - 0.09, 0.0, 18.0, HEAD - 0.06, BLACK, 0.12);
  }
  const back = f.back(0, 0), rear = [[-10.4, -9.3], [-3.2, -2.1]].flatMap(([a, b]) => [sash(a, b, 21.2, 22.7), sash(a, b, 18.9, 20.2)]); lay(m, back, { u0: -W, u1: 0, o: -D, y0: 17.5, top: [[-W, HEAD - 0.05], [0, HEAD - 0.05]], holes: some ? [...rear, sash(-6.9, -5.9, 21.9, 23.0)] : [] }, { ...GRANITE, seed: 9 });
  // the roof, and its tiles: red up the two hips at the left, limewashed along the ridge and down the right
  const e = 0.1; m.roof(f, { u0: -e, u1: W + e, mid: MID, ridge: TOP, front: [0, HEAD], back: [D, HEAD], cover: SLATE, eaves: e, spout: BLACK, tiles: null, hip: { left: R0 + e, right: W - R1 + e } });
  const T = 0.09, foot = (u, o) => [u, o, HEAD - e * FALL + T], crest = (u) => [u, MID, TOP + T]; if (some) { for (const o of [e, D - e]) { hip(m, foot(-e, o), crest(R0), [CLAY, CLAY, of('concrete', 0x8a5341), PALE]); hip(m, foot(W + e, o), crest(R1), [PALE, PALE, of('concrete', 0xd6ccbd), CLAY]); } }
  if (some) hip(m, crest(R0), crest(R1), [PALE, of('concrete', 0xbf8f6e), PALE, of('concrete', 0xd6ccbd)], 0.11);
  // the dormers, and a cast vent or two in the slates
  for (const u of [4.44, 7.51]) {
    const w = 0.55; if (!some) { m.box(f, u - w, u + w, -2.9, -1.66, 24.2, 25.5, WHITE); continue; }
    hippedDormer(m, f, -1.66, { a0: u - w, a1: u + w, u0: u - w, u1: u + w, y0: 24.3, step: 24.38, eave: 25.5, rise: 0.36, glass: [u - 0.46, u + 0.46, 24.39, 25.45], roof, cheeks: SLATE, cover: SLATE, style: { split: [], grid: [2, 2] }, cap: CLAY });
    if (fine) { const tip = [u, -1.66 - w, 25.89], run = (a, b) => hip(m, a, b, [CLAY, of('concrete', 0x8a5341)], 0.05); run([u, tip[1], 25.89], [u, -3.75, 25.89]); run([u - w - 0.03, -1.575, 25.51], tip); run([u + w + 0.03, -1.575, 25.51], tip); }
  }
  if (fine) for (const [u, o] of [[6.05, -1.1], [9.1, -2.2], [3.1, -0.9]]) block(m, f, u - 0.09, u + 0.09, 0, 0.24, 0, 0.05, BLACK, { back: true, way: ([a, p, h]) => [a, o - p, roof(o - p) + 0.05 + h] });
  // a stack on each end wall: granite to a shoulder, brick above it, one pot; and the little slated roof that throws the rain round it
  const stack = (s, u0, u1, o0, o1, b0, b1, stone, brick, pot) => {
    const mids = (o0 + o1) / 2, long = o1 - o0, c = (b0 + b1) / 2; if (!near) { box(u0, u1, o0, o1, 22.9, stone, STONE, { back: true }); box(b0, b1, o0 + 0.15, o1 - 0.1, stone, brick, of('concrete', 0x8d6457), { back: true }); if (some) m.mesh.bar(f.at(c, mids, brick), f.at(c, mids, pot), 0.13, CLAY, 5); return; }
    box(u0 + 0.02, u1 - 0.02, o0 + 0.02, o1 - 0.02, 22.9, stone - 0.02, GRANITE.mortar, { back: true });
    for (let y = 23.1, i = 0; y < stone - 0.1; i++) { const h = Math.min(0.36, stone - y), n = 3 - (i % 2); for (let k = 0; k < n; k++) { const t = GRANITE.tones[Math.floor(chance(i * 3 + k + s) * 7)].map((v) => v * (0.95 + 0.3 * chance(i + k * 5))), a = o0 + (long * k) / n, b = o0 + (long * (k + 1)) / n; block(m, f, u0, u1, a + 0.008, b - 0.008, y + 0.006, y + h - 0.006, { layer: LAYER.concrete, color: t }, { c: 0.02, back: true }); } y += h; }
    block(m, f, u0 + 0.0, u1 - 0.0, o0, o1, 0, 1, STONE, { back: true, c: 0.01, way: ([a, p, h]) => [h > 0.5 ? c + (a - c) * ((b1 - b0) / (u1 - u0)) : a, h > 0.5 ? mids + (p - mids) * 0.9 : p, stone - 0.02 + h * 0.2] });
    brickStack(m, f, { u: c, o: mids, y0: stone + 0.1, y1: brick, w: b1 - b0, l: long * 0.86, bricks: [0x945848, 0xa06a5a, 0x844c3f, 0xb08a78].map((h) => of('concrete', h)), mortar: of('concrete', 0xb7aa9a), pots: 1, pot: 'tall', clay: of('concrete', 0x94503a), seed: 4 + s });
    const y = brick + 0.6; m.mesh.lathe({ x: f.at(c, mids, 0)[0], z: f.at(c, mids, 0)[2], sides: near ? 14 : 6, rings: [[0.1, y], [0.1, y + 0.12], [0.17, y + 0.14], [0.17, y + 0.17], [0.05, y + 0.25], [0.001, y + 0.26]], ...of('concrete', 0x84452f) });
    if (pot > brick + 0.95) m.mesh.bar(f.at(c, mids, y + 0.2), f.at(c, mids, pot), 0.05, of('concrete', 0x84452f), 6);
  };
  stack(-1, 0, 0.78, -5.44, -3.2, 0.12, 0.65, 26.1, 27.3, 28.1); stack(1, 11.0, 11.82, -5.35, -3.3, 11.15, 11.7, 26.5, 27.3, 27.9);
  for (const [u, s, fall] of [[0.76, 1, FL], [11.02, -1, FR]]) { const y = 24.95, far = s > 0 ? (y - HEAD) / fall : W - (y - HEAD) / fall, low = HEAD + fall * (s > 0 ? u : W - u); if (some) for (const k of [1, -1]) { const o = -4.32 + k * 1.02; m.flat(f, [[u, -4.32, y + 0.07], [far, -4.32, y + 0.07], [u, o, low + 0.07]], [0, k, 1], SLATE); } if (fine) hip(m, [u, -4.32, y + 0.08], [far, -4.32, y + 0.08], [s > 0 ? CLAY : PALE], 0.07); }
}

// The porch: blocks hardly squared, a white-edged gable of old slates, a sash to the lawn, and its door in the side towards the wing.
function porch(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, c = 5.93, half = 1.32, O = 1.86, apex = 20.98, slope = 0.79, at = (d) => apex - d * slope, win = sash(5.42, 6.36, 18.88, 20.05, { style: { split: [], grid: [3, 2] } });
  lay(m, f, { u0: c - half, u1: c + half, o: O, y0: 17.4, top: [[c - half, at(half)], [c, apex - 0.05], [c + half, at(half)]], holes: [{ ...win, deep: 0.2 }] }, { ...ROUGH, seed: 11, far: true }); if (some) block(m, f, win.u0 - 0.14, win.u1 + 0.14, O - 0.05, O + 0.09, win.y0 - 0.15, win.y0, STONE, { c: 0.02 });
  for (const s of [-1, 1]) {
    const [g, L] = cross(c + s * half, s), [a, b] = L(0, O), door = hole(0.2, 1.05, 18.17, 19.85, 0.1); lay(m, g, { u0: a, u1: b, y0: 17.4, top: [[a, at(half)], [b, at(half)]], holes: s < 0 ? [door] : [] }, { ...ROUGH, seed: 13 + s });
    if (s < 0) { m.door(g, -0.1, { u0: door.u0, u1: door.u1, y0: door.y0, y1: door.y1, kind: 'panel', look: WHITE, frame: WHITE, step: false, lock: 'right' }); if (some) m.box(g, 0.08, 1.2, 0, 0.5, 17.9, 18.15, STONE); }
    // eaves and pipe
    if (near) { gutter(m, g, a - 0.02, b + 0.2, 0.28, at(half + 0.3) + 0.02, BLACK); pipe(m, f, c + s * (half + 0.05), O, 18.0, at(half) - 0.1, BLACK, O + 0.1); }
  }
  for (const s of [-1, 1]) { const w = half + 0.32, P = (d, o, t) => [c + s * d, o, at(d) + t]; m.flat(f, [P(0, 0, 0.08), P(0, O + 0.2, 0.08), P(w, O + 0.2, 0.08), P(w, 0, 0.08)], [s * slope, 0, 1], { ...OLDSLATE, whole: true }); m.flat(f, [P(0, 0, 0), P(0, O + 0.2, 0), P(w, O + 0.2, 0), P(w, 0, 0)], [-s * slope, 0, -1], WHITE);
    m.flat(f, [P(0, O + 0.2, -0.17), P(0, O + 0.2, 0.09), P(w, O + 0.2, 0.09), P(w, O + 0.2, -0.14)], [0, 1, 0], WHITE); if (fine) block(m, f, 0, w, O + 0.16, O + 0.205, -0.17, 0.1, WHITE, { back: true, way: ([d, o, h]) => P(d, o, h) }); m.flat(f, [P(w, 0, 0), P(w, O + 0.2, 0), P(w, O + 0.2, 0.08), P(w, 0, 0.08)], [s, 0, 0], OLDSLATE); }
  if (some) hip(m, [c, 0, apex + 0.1], [c, O + 0.2, apex + 0.1], [of('concrete', 0x8c8577)], 0.08);
}

// The wing of 2024: rubble in pale mortar, oak boards up its gable, its date in a smooth stone, folding glass doors standing open on a white room.
function wing(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, [end, E] = cross(X, -1), way = hole(-4.6, -2.28, FLOOR, 19.85, 0.34), slope = (XT - XE) / (XF - XM), wins = [[-6.95, -6.15], [-3.95, -3.1], [-1.0, -0.2]];
  lay(m, f, { u0: X, u1: 0, o: XF, y0: 17.4, top: [[X, XE], [0, XE]], holes: wins.map(([a, b]) => sash(a, b, 18.42, 19.86, { deep: 0.24, style: { split: [], grid: [2, 2] } })) }, { ...RUBBLE, seed: 21 }); if (some) for (const [a, b] of wins) block(m, f, a - 0.05, b + 0.05, XF - 0.2, XF + 0.07, 18.36, 18.42, SILL, { c: 0.01 });
  lay(m, end, { u0: XB, u1: XF, y0: 17.4, top: [[XB, XE], [XM, XT - 0.03], [XF, XE]], holes: [way] }, { ...RUBBLE, seed: 23 }); lay(m, f.back(0, 0), { u0: 0, u1: -X, o: -XB, y0: 17.6, top: [[0, XE], [-X, XE]] }, { ...RUBBLE, seed: 25 });
  if (some) { block(m, end, -3.44, -3.0, -0.02, 0.035, 20.71, 21.17, of('concrete', 0xb4a998), { c: 0.008 }); lettering(m, end, '2024', { mid: -3.22, o: 0.038, y: 20.875, high: 0.115, look: DARK }); }
  m.roof(f, { u0: X - 0.1, u1: 0, mid: XM, ridge: XT, front: [XF, XE], back: [XB, XE], cover: SLATE, eaves: 0.16, spout: BLACK, tiles: null }); if (some) hip(m, [X - 0.1, XM, XT + 0.1], [0, XM, XT + 0.1], [CLAY, of('concrete', 0x9a604c), of('concrete', 0x93513c)]);
  for (const s of [-1, 1]) { const w = s > 0 ? XF - XM : XM - XB, way2 = ([d, o, h]) => [XM + s * d, o, XT - d * slope + h]; if (fine) block(m, end, 0, w + 0.16, 0.03, 0.09, -0.19, 0.05, OAK, { back: true, way: way2 }); else m.flat(end, [[0, 0.1, -0.19], [0, 0.1, 0.09], [w + 0.16, 0.1, 0.09], [w + 0.16, 0.1, -0.19]].map(way2), [0, 1, 0], OAK); if (some) m.flat(end, [[0, 0, -0.02], [0, 0.1, -0.02], [w + 0.16, 0.1, -0.02], [w + 0.16, 0, -0.02]].map(way2), [0, 0, -1], OAK); }
  if (near) { pipe(m, f, -4.55, XF, 18.0, XE - 0.1, BLACK, XF + 0.16); for (const u of [-6.55, -3.5]) block(m, f, u - 0.05, u + 0.05, XF, XF + 0.1, 18.1, 18.22, BLACK); }
  // lead where its roof runs into the house
  if (fine) for (const s of [-1, 1]) { const w = s > 0 ? XF - XM : XM - XB; m.flat(f, [[-0.012, XM, XT + 0.07], [-0.012, XM + s * w, XE + 0.07], [-0.012, XM + s * w, XE + 0.24], [-0.012, XM, XT + 0.24]], [-1, 0, 0], LEAD); }
  // the doors: two leaves folded out at each side, one more beside each; behind them the room
  if (!fine) { m.window(end, -0.3, { u0: way.u0, u1: way.u1, y0: FLOOR, y1: way.y1, style: 4, look: WHITE }); return; }
  const leaf = (p, q) => { const P = end.at(...p, 0), Q = end.at(...q, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), l = Math.hypot(Q[0] - P[0], Q[2] - P[2]); for (const h of [g, g.back(l, 0)]) { const B = (a, b, y, z, t = 0.022) => m.box(h, a, b, 0, t, y, z, WHITE, { under: true }); m.flat(h, [[0.06, 0.004, 18.06], [l - 0.06, 0.004, 18.06], [l - 0.06, 0.004, 19.72], [0.06, 0.004, 19.72]], [0, 1, 0], { layer: LAYER.render, color: lin(0xffffff), open: 7, whole: true, door: 1, seed: 90, face: [l, 1.7], uv: (p3) => [(p3[0] - h.x) * h.t[0] + (p3[2] - h.z) * h.t[1], p3[1] - 18] });
    B(0, 0.075, FLOOR + 0.02, 19.8); B(l - 0.075, l, FLOOR + 0.02, 19.8); B(0.075, l - 0.075, FLOOR + 0.02, 18.12); B(0.075, l - 0.075, 19.71, 19.8); B(l / 2 - 0.013, l / 2 + 0.013, 18.12, 19.71, 0.016); for (let i = 1; i < 4; i++) B(0.075, l - 0.075, 18.12 + i * 0.4 - 0.013, 18.12 + i * 0.4 + 0.013, 0.016); } };
  leaf([-4.55, 0.02], [-4.86, 0.52]); leaf([-4.82, 0.55], [-4.6, 0.04]); leaf([-2.33, 0.02], [-1.98, 0.5]); leaf([-2.02, 0.55], [-2.28, 0.04]);
  for (const o of [way.u0, way.u1 - 0.06]) m.box(end, o, o + 0.06, -0.3, -0.18, FLOOR, 19.85, WHITE, { back: true }); m.box(end, way.u0, way.u1, -0.3, -0.18, 19.78, 19.85, WHITE, { under: true, back: true });
  const [u0, u1, a, b] = [X + 0.34, -3.6, -5.5, -0.95], top = 20.05, boards = of('boards', 0x9a948a), side = (pts, out, look) => m.flat(f, pts, out, look); side([[u0, a, FLOOR + 0.01], [u1, a, FLOOR + 0.01], [u1, b, FLOOR + 0.01], [u0, b, FLOOR + 0.01]], [0, 0, 1], of('boards', 0x5f4f40)); side([[X, way.u0, FLOOR + 0.012], [u0, way.u0, FLOOR + 0.012], [u0, way.u1, FLOOR + 0.012], [X, way.u1, FLOOR + 0.012]], [0, 0, 1], of('concrete', 0x77797c));
  side([[u1, a, FLOOR], [u1, b, FLOOR], [u1, b, top], [u1, a, top]], [-1, 0, 0], boards); side([[u0, a, FLOOR], [u1, a, FLOOR], [u1, a, top], [u0, a, top]], [0, 1, 0], boards); side([[u0, a, top], [u1, a, top], [u1, b, top], [u0, b, top]], [0, 0, -1], of('render', 0x8c8880));
  { const g = f; m.box(g, u1 - 0.42, u1, -4.7, -3.4, 18.05, 18.75, gloss(0x1f2836, 'navy'), { back: true }); m.box(g, u1 - 0.03, u1, -4.45, -3.65, 19.0, 19.65, of('boards', 0x74624e), { back: true }); m.box(g, u1 - 0.035, u1 - 0.03, -4.38, -3.72, 19.07, 19.58, of('render', 0x7a8f97), { back: true }); // a navy sideboard under a picture; a table in a green cloth
    m.box(g, -6.1, -5.1, -3.3, -1.9, 18.62, 18.68, of('boards', 0x7d5f43), { under: true, back: true }); m.box(g, -6.12, -5.08, -2.85, -2.4, 18.45, 18.69, of('render', 0x2f6a52), { back: true }); for (const [p, q] of [[-6, -3.2], [-5.2, -3.2], [-6, -2], [-5.2, -2]]) m.box(g, p - 0.03, p + 0.03, q - 0.03, q + 0.03, FLOOR, 18.62, of('boards', 0x7d5f43), { back: true }); }
}

// The low range behind, longer than the house's back, whitewashed to the yard, and the link between.
function range(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, u0 = 3.9, u1 = 14.7, fr = -11.35, bk = -16.1, md = -14.45, top = 22.3, hf = 20.75, hb = 21.35, back = f.back(0, 0), list = (l) => (some ? l : []), pane = (a, b, y, z, grid = [2, 2]) => sash(a, b, y, z, { make: 'casement', style: { split: [], grid } });
  m.wall(f, { u0, u1, o: fr, y0: 17.5, top: [[u0, hf], [u1, hf]], look: LIME, holes: [...list([pane(10.1, 10.75, 19.1, 20.2, [2, 3]), pane(12.6, 13.5, 19.0, 20.1)]), ...list([{ u0: 8.55, u1: 9.4, y0: 18.05, y1: 20.05, style: 'door', leaf: 'half', paint: WHITE, deep: 0.14, sill: false }])] }); lay(m, back, { u0: -u1, u1: -u0, o: -bk, y0: 18, top: [[-u1, hb], [-u0, hb]] }, { ...RUBBLE, swell: 0, seed: 31 });
  for (const [u, s] of [[u0, -1], [u1, 1]]) { const [g, L] = cross(u, s), line = [[bk, hb], [md, top - 0.03], [fr, hf]].map(([o, y]) => [L(o)[0], y]); if (s > 0) line.reverse(); m.wall(g, { u0: line[0][0], u1: line[2][0], y0: 17.5, top: line, look: s < 0 ? LIME : RUBBLE.look, holes: s < 0 ? list([pane(-13.2, -12.3, 19.1, 20.3)]) : [] }); }
  m.roof(f, { u0: u0 - 0.1, u1: u1 + 0.1, mid: md, ridge: top, front: [fr, hf], back: [bk, hb], cover: SLATE, eaves: 0.12, spout: BLACK, tiles: null }); if (some) hip(m, [u0 - 0.1, md, top + 0.1], [u1 + 0.1, md, top + 0.1], [CLAY, of('concrete', 0x9a604c), of('concrete', 0x93513c)]);
  m.chimney(f, { u: 11.2, o: -14.2, y0: 20.8, y1: 23.5, w: 0.8, l: 1.5, look: LIME, pots: 1, pot: 'short', clay: CLAY, cope: LIME });
  // the link
  const c = 6.26, half = 1.7, lt = 21.55, le = 20.45; for (const s of [-1, 1]) { const [g, L] = cross(c + s * half, s), [a, b] = L(fr, D); m.wall(g, { u0: a, u1: b, y0: 17.5, top: [[a, le], [b, le]], look: LIME, holes: list(s < 0 ? [{ u0: -10.5, u1: -9.6, y0: 18.15, y1: 20.1, style: 'door', leaf: 'glazed', paint: WHITE, deep: 0.12, sill: false }] : [pane(9.6, 10.4, 19.1, 20.1)]) });
    m.flat(f, [[c, D, lt + 0.08], [c, -12.8, lt + 0.08], [c + s * (half + 0.12), -11.2, le + 0.02], [c + s * (half + 0.12), D, le + 0.02]], [s, 0, 1.4], { ...SLATE, whole: true }); if (near) gutter(m, g, a, b, 0.12, le, BLACK); }
  if (some) hip(m, [c, D, lt + 0.1], [c, -12.9, lt + 0.1], [CLAY, of('concrete', 0x9a604c)]);
}

// ---- The garden. Everything here is off P1202 and P1206 but where the head of this file says it is judged.
const pt = (poly, u, o) => { let q = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if (b > o !== d > o && u < ((c - a) * (o - b)) / (d - b) + a) q = !q; } return q; };
const TERRACE = [[-7.7, -6.6], [-7.7, 1.4], [-8.6, 1.5], [-9.2, 2.6], [-10.4, 3.5], [-13.6, 3.9], [-14.9, 3.4], [-15.5, 2.5], [-15.5, -0.6], [-14.4, -1.8], [-11.6, -3.2], [-9.9, -4.5], [-9.6, -5.7], [-8.4, -6.6]];
const PATIO = [[3.85, -14.4], [3.85, -11.4], [4.5, -11.4], [4.5, -8.5], [0, -8.5], [0, -5.9], [-3.7, -5.9], [-3.7, -13.5], [-2.3, -13.6]];
const DRIVE = [[7.9, -11.3], [7.9, -8.5], [12.4, -8.5], [12.4, -6.9], [13.1, -6.9], [15.5, -6.9], [15.5, -4.4], [17.9, -2.8], [22.4, -3.4], [22.4, -6.8], [22.9, -8.8], [23.3, -10.8], [23.3, -12.6], [22.8, -13.9], [21.8, -14.6], [18.7, -14.8], [18.6, -11.6]];
const FLAGS = [0x7d8187, 0x878a8f, 0x73777e, 0x8d9092, 0x7a7c80, 0x808790].map((h) => of('concrete', h)), PAVERS = [0x75706c, 0x6b6766, 0x7f7873, 0x716a66, 0x646163].map((h) => of('concrete', h)), DRY = { tones: tones([0x9c9282, 0x8b8172, 0xaba08e, 0x7d7467, 0xa3978a]), look: of('dry', 0xa39a8b), mortar: of('rubble', 0x7a7164), high: [0.14, 0.3], long: [0.2, 0.55], joint: 0.012, rag: 0.05, vary: 0.36, swell: 0.03, split: 0.3 };

// Flags or pavers laid in courses over a floor, each whole one of them that lies inside it; the floor itself shows as their joints and at the edges. wide: [least, most] along the course.
function laid(m, poly, y, looks, joint, { row, wide, seed = 1, along = false, gap = 0.006, bond = false }) {
  const pts = poly.map(([u, o]) => [u, o, y]); tris(poly).forEach((t) => m.flat(F, t.map((i) => pts[i]), [0, 0, 1], m.level > 2 ? joint : looks[0])); if (m.level < 3) return;
  const us = poly.map((p) => p[along ? 1 : 0]), os = poly.map((p) => p[along ? 0 : 1]), to = (a, b) => (along ? [b, a] : [a, b]);
  for (let b = Math.min(...os) + 0.05, i = 0; b < Math.max(...os); i++) {
    const d = row[0] + (row[1] - row[0]) * chance(i * 2.3 + seed); let a = Math.min(...us) - (bond ? (i % 2) * wide[0] * 0.5 : wide[1] * chance(i + seed));
    for (let k = 0; a < Math.max(...us); k++) { const l = wide[0] + (wide[1] - wide[0]) * chance(i * 7.1 + k * 3.3 + seed), q = [[a, b], [a + l, b], [a + l, b + d], [a, b + d]].map(([p, r]) => to(p, r)); if (q.every(([u, o]) => pt(poly, u, o))) { const g = looks[Math.floor(chance(i * 5 + k * 1.7 + seed) * looks.length)], t = 0.86 + 0.28 * chance(i * 3.1 + k * 7.7), h = y + 0.004 + 0.004 * chance(k + i * 9), n = [[a + gap, b + gap], [a + l - gap, b + gap], [a + l - gap, b + d - gap], [a + gap, b + d - gap]].map(([p, r]) => [...to(p, r), h]); m.flat(F, n, [0, 0, 1], { ...g, color: g.color.map((v) => v * t) }); } a += l; }
    b += d;
  }
}
// A polygon cut into triangles by its ears.
function tris(poly) {
  const left = poly.map((_, i) => i), out = [], turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), way = Math.sign(poly.reduce((s, p, i) => { const q = poly[(i + 1) % poly.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0));
  for (let guard = 0; left.length > 3 && guard < 200; guard++) for (let i = 0; i < left.length; i++) { const [a, b, c] = [left.at(i - 1), left[i], left[(i + 1) % left.length]], [A, B, C] = [poly[a], poly[b], poly[c]]; if (turn(A, B, C) * way <= 1e-9 || left.some((k) => k !== a && k !== b && k !== c && turn(A, B, poly[k]) * way >= 0 && turn(B, C, poly[k]) * way >= 0 && turn(C, A, poly[k]) * way >= 0)) continue; out.push([a, b, c]); left.splice(i, 1); break; }
  out.push([...left]); return out;
}

// A stone wall along a line of [u, o, its top], from y0 up: laid stone by stone on both faces close to, its top of rough stones, set on edge if `edge`.
function stoneWall(m, line, { thick = 0.42, y0, how = DRY, edge = false, white = false, seed = 1, plain = false, small = false, only = 0 }) {
  if (small && m.level < 2) return; if (plain) how = { ...how, swell: 0, split: 0, high: [0.2, 0.36], long: [0.3, 0.75] };
  for (let i = 1; i < line.length; i++) {
    const [a, b, y1] = line[i - 1], [c, d, y2] = line[i], P = F.at(a, b, 0), Q = F.at(c, d, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), l = Math.hypot(Q[0] - P[0], Q[2] - P[2]), h = thick / 2, x = i > 1 ? h * 0.35 : 0, z = i < line.length - 1 ? h * 0.35 : 0, foot = y0 ?? Math.min(land(a, b), land(c, d)) - 0.3;
    for (const [w, s] of [[g, 1], [g.back(l, 0), -1]]) if (!only || s === only) { const top = s > 0 ? [[-x, y1], [l + z, y2]] : [[-z, y2], [l + x, y1]], face = { u0: top[0][0], u1: top[1][0], o: h, y0: foot, top }; if (white && s === white) m.wall(w, { ...face, look: LIME }); else lay(m, w, face, { ...how, seed: seed + i * 2 + s }); if (m.level > 1 && (s > 0 ? i === 1 : i === line.length - 1)) m.flat(w, [[top[0][0], -h, foot], [top[0][0], h, foot], [top[0][0], h, top[0][1]], [top[0][0], -h, top[0][1]]], [-1, 0, 0], how.look); }
    m.flat(g, [[-x, -h, y1], [l + z, -h, y2], [l + z, h, y2], [-x, h, y1]], [0, 0, 1], how.look); if (m.level < 3) continue;
    for (let u = -x, k = 0; u < l + z - 0.06; k++) { const w = edge ? 0.13 + 0.09 * chance(k * 2.1 + seed) : 0.24 + 0.3 * chance(k * 2.1 + seed + i), e = Math.min(l + z, u + w), y = y1 + ((y2 - y1) * (u + e)) / 2 / l, t = how.tones[Math.floor(chance(k * 3.3 + i + seed) * how.tones.length)].map((v) => v * (0.9 + 0.3 * chance(k + i * 7))); if (plain) block(m, g, u + 0.008, e - 0.008, -h - 0.01, h + 0.02 * chance(k * 1.3), y - 0.05, y + 0.05 + 0.09 * chance(k * 7.7 + i), { layer: LAYER.concrete, color: t }, { c: 0.035, back: true }); else cobble(m, g, (u + e) / 2, (edge ? 0.05 : 0.09) * (chance(k * 5) - 0.5), y + (edge ? 0.07 : 0.0), edge ? [e - u + 0.03, thick * 1.02, 0.3] : [e - u + 0.05, thick * 1.0, 0.2], 0, k * 1.7 + i, { layer: LAYER.concrete, color: t }); u = e; }
  }
}

function ground(m) {
  const f = F, some = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, back: true, ...more });
  laid(m, TERRACE, FLOOR - 0.02, FLAGS, of('concrete', 0x5d6166), { row: [0.42, 0.66], wide: [0.5, 1.0], seed: 3 }); laid(m, PATIO, 18.17, FLAGS, of('concrete', 0x64676a), { row: [0.6, 0.6], wide: [0.6, 0.6], seed: 7, bond: false }); laid(m, DRIVE, 17.88, PAVERS, of('concrete', 0x57534f), { row: [0.2, 0.2], wide: [0.4, 0.4], seed: 5, bond: true, gap: 0.004 });
  // three steps from the terrace up to the path away to the left
  for (let i = 0; i < 3; i++) { const u = -15.5 - i * 0.55; box(i < 2 ? u - 0.6 : u - 0.95, u, 0.02, 2.3, 17.7, FLOOR + 0.16 * (i + 1) - 0.01, FLAGS[i]); }
  // walls: the curved one that holds up the bed behind the table, and on beside the steps; its fellow across them; the low one behind the loungers; the kerb of the bed before the wing
  const T = (u, o, up) => [u, o, land(u, o) + up]; stoneWall(m, [[-3.9, -6.1, 19.5], [-7.9, -6.35, 20.3], [-8.7, -6.4, 20.25], [-9.65, -5.7, 20.0], [-10.0, -4.5, 19.75], [-11.7, -3.3, 19.4], [-14.5, -1.95, 18.95], [-15.6, -0.75, 18.85], [-15.8, -0.15, 18.85], [-18.7, -0.2, 19.15], [-21.6, -0.1, 19.5]], { how: RUBBLE, y0: 17.6, thick: 0.46, seed: 3, only: -1 });
  stoneWall(m, [[-8.3, 1.75, 18.35], [-9.1, 2.85, 18.45], [-10.4, 3.75, 18.5], [-13.6, 4.15, 18.55], [-15.0, 3.65, 18.6], [-15.75, 2.65, 18.65], [-18.6, 2.5, 19.0], [-20.9, 2.4, 19.3]], { how: { ...RUBBLE, swell: 0 }, y0: 17.6, thick: 0.4, seed: 5, only: 1 }); stoneWall(m, [[-0.2, 2.4, 18.42], [-0.7, 1.7, 18.36], [-2.5, 1.5, 18.22], [-4.8, 1.55, 18.15], [-6.9, 1.6, 18.12], [-8.3, 1.75, 18.2]], { thick: 0.16, y0: 17.6, seed: 7, plain: true, small: true });
  stoneWall(m, [[-8.7, -6.4, 20.3], [-10.2, -5.5, 20.2], [-12.5, -5.4, 20.15], [-15.9, -5.5, 20.1]], { thick: 0.36, seed: 9, plain: true, small: true });
  // the white walls of the patio, thin and capped, and the tall white one behind it
  stoneWall(m, [[-3.95, -6.1, 19.9], [-3.95, -14.6, 20.2]], { thick: 0.24, y0: 17.8, how: { ...RUBBLE, look: LIME, tones: tones([0xe6e2d8, 0xdedacf]), mortar: LIME, swell: 0 }, seed: 11, plain: true }); box(-0.3, 3.9, -16.9, -15.6, 17.9, 20.3, LIME); if (some) box(-2.4, -0.3, -15.1, -14.9, 17.9, 19.4, LIME);
  // the walled yard at the range's end, its stones on edge, white to the drive; the drive's own wall; the pen of thick stone by the house
  stoneWall(m, [[14.75, -16.05, 19.75], [17.1, -16.05, 19.7], [18.1, -15.5, 19.7], [18.55, -14.2, 19.65], [18.5, -12.1, 19.6], [18.2, -11.8, 19.6]], { edge: true, y0: 17.6, how: { ...RUBBLE, swell: 0 }, thick: 0.4, seed: 13 }); stoneWall(m, [[18.6, -11.85, 19.6], [16.1, -11.85, 19.55]], { edge: true, y0: 17.6, how: { ...RUBBLE, swell: 0 }, thick: 0.36, white: -1, seed: 15 }); m.flat(f, [[14.7, -15.9, 17.93], [18.4, -15.9, 17.93], [18.4, -11.7, 17.93], [14.7, -11.7, 17.93]], [0, 0, 1], of('concrete', 0x9a9b9a));
  stoneWall(m, [[18.7, -15.2, 18.7], [21.0, -15.1, 18.8], [22.2, -14.8, 18.8], [23.2, -14.0, 18.7], [23.7, -12.6, 18.7], [23.6, -10.8, 18.6], [23.2, -8.8, 18.5], [22.7, -6.8, 18.4], [22.8, -4.7, 18.3]], { thick: 0.45, y0: 17.5, seed: 17, plain: true });
  const pen = { how: { ...DRY, tones: tones([0xb3a999, 0xa3998a, 0xc2b8a8, 0x958b7d]), look: of('dry', 0xb8ae9f) }, thick: 0.6, y0: 17.5, plain: true }; stoneWall(m, [[13.15, -4.1, 19.6], [13.15, -6.55, 19.6], [15.25, -6.55, 19.6], [15.25, -4.1, 19.5], [12.9, -4.1, 19.6]], { ...pen, seed: 19 }); stoneWall(m, [[15.3, -4.3, 19.5], [17.9, -2.7, 19.3], [19.6, -1.6, 19.2]], { ...pen, thick: 0.5, seed: 21 });
  // granite steps from the gravel down to the lawn, with an urn at each side of their foot
  const sy = 17.62, st = (i) => sy - i * 0.15; for (let i = 0; i < 5; i++) { const o = 7.35 + i * 0.48; if (near) for (let k = 0, u = 4.45; k < 3; k++) { const w = 0.62 + 0.25 * chance(i * 3 + k), e = k === 2 ? 6.6 + 0.06 * chance(i) : u + w; block(m, f, u + 0.01, e - 0.01, o - 0.1, o + 0.44 + 0.05 * chance(i + k * 3), st(i) - 0.32, st(i) - 0.015 * chance(k + i * 2), of('concrete', [0xa59a88, 0x968b7b, 0xb0a594][(i + k) % 3]), { c: 0.03, back: true }); u = e; } else if (some) box(4.45, 6.6, o - 0.1, o + 0.46, st(i) - 0.32, st(i), STONE); }
  if (some) for (const u of [3.95, 7.1]) { const [x, , z] = f.at(u, 9.35, 0), y = land(u, 9.35) - 0.02; m.mesh.lathe({ x, z, sides: near ? 20 : 7, rings: [[0.2, y], [0.2, y + 0.07], [0.12, y + 0.13], [0.1, y + 0.17], [0.19, y + 0.27], [0.25, y + 0.5], [0.33, y + 0.56], [0.34, y + 0.62], [0.28, y + 0.62], [0.001, y + 0.58]], ...of('concrete', 0xa3765c) }); if (near) for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832; m.mesh.bar([x + 0.17 * Math.cos(a), y + 0.24, z + 0.17 * Math.sin(a)], [x + 0.25 * Math.cos(a), y + 0.48, z + 0.25 * Math.sin(a)], 0.024, of('concrete', 0x9c6f56), 5); } } // fluted below
  if (near) { box(8.5, 9.3, 0.25, 0.75, 18.08, 18.13, of('boards', 0x6f665b)); for (const [u, o, w] of [[1.7, 24.6, 0.9], [-2.5, 27.8, 0.75], [-3.7, 28.5, 0.8], [-4.4, 27.4, 0.7]]) if (o > 25) block(m, f, u - w, u + w, o - 0.5, o + 0.5, land(u, o) - 0.1, land(u, o) + 0.03, STONE, { c: 0.02, back: true }); } // a grating by the porch; flat stones let into the far lawn
}

// Teak, wicker and canvas. A frame at u, o turned by `a` from the house's, for each piece.
const stand = (u, o, a) => { const c = Math.cos(a), s = Math.sin(a), [x, , z] = F.at(u, o, 0); return new Frame(x, z, F.t[0] * c + F.n[0] * s, F.t[1] * c + F.n[1] * s); };
const TEAK = of('boards', 0xa3968a), WICKER = of('boards', 0xa38f6d), CUSHION = of('render', 0x77736b), CANVAS = of('render', 0xe9e1cd), POLE = of('boards', 0x7a4a2e);
function chair(m, f, y) { // weathered teak with arms, sat in looking to +o
  const B = (a, b, p, q, lo, hi) => m.box(f, a, b, p, q, y + lo, y + hi, TEAK, { under: true, back: true }); B(-0.27, 0.27, -0.25, 0.25, 0.41, 0.45); if (m.level < 3) { B(-0.27, 0.27, -0.29, -0.24, 0.45, 0.92); return; }
  for (const s of [-1, 1]) { B(s * 0.27 - 0.025, s * 0.27 + 0.025, -0.29, -0.24, 0, 0.92); B(s * 0.27 - 0.025, s * 0.27 + 0.025, 0.21, 0.26, 0, 0.62); B(s * 0.27 - 0.03, s * 0.27 + 0.03, -0.27, 0.3, 0.62, 0.65); } B(-0.25, 0.25, -0.285, -0.25, 0.84, 0.93); B(-0.25, 0.25, -0.28, -0.255, 0.48, 0.53); for (let i = 0; i < 6; i++) B(-0.215 + i * 0.08, -0.18 + i * 0.08, -0.276, -0.26, 0.53, 0.84);
}
function parasol(m, u, o, y, { top = 2.68, r = 1.65, look = CANVAS, turn = 0 }) {
  const n = 8, C = F.at(u, o, 0), p = (i, k, h) => { const a = (i / n) * 6.2832 + turn; return [C[0] + Math.cos(a) * r * k, y + h, C[2] + Math.sin(a) * r * k]; }, sag = (k) => top - 0.37 * r * k - 0.03 * Math.sin(k * 3.14), near = m.level > 2; m.mesh.bar([C[0], y, C[2]], [C[0], y + top, C[2]], 0.026, POLE, near ? 8 : 4);
  const rows = near ? [0.12, 0.4, 0.7, 1] : [0.12, 1]; for (let i = 0; i < n; i++) for (let j = 1; j < rows.length; j++) { const [a, b] = [rows[j - 1], rows[j]], q = [p(i, a, sag(a)), p(i + 1, a, sag(a)), p(i + 1, b, sag(b)), p(i, b, sag(b))]; m.mesh.poly(q, look); m.mesh.poly(q.slice().reverse(), { ...look, color: look.color.map((v) => v * 0.8) }); }
  if (near) for (let i = 0; i < n; i++) { m.mesh.poly([p(i, 1, sag(1)), p(i + 1, 1, sag(1)), p(i + 1, 1, sag(1) - 0.05), p(i, 1, sag(1) - 0.05)], look); m.mesh.poly([p(i + 1, 1, sag(1)), p(i, 1, sag(1)), p(i, 1, sag(1) - 0.05), p(i + 1, 1, sag(1) - 0.05)], look); m.mesh.bar(p(i, 0.03, sag(0.12) - 0.04), p(i, 0.98, sag(1) - 0.02), 0.011, POLE, 4); m.mesh.bar(p(i, 0.03, top - 0.75), p(i, 0.5, sag(0.5) - 0.03), 0.01, POLE, 4); m.mesh.poly([p(i, 0.0, top + 0.06), p(i + 1, 0.2, top - 0.05), p(i, 0.2, top - 0.05)], look); } // and the little cap over its vent
  m.mesh.lathe({ x: C[0], z: C[2], sides: near ? 10 : 4, rings: [[0.03, y + top], [0.035, y + top + 0.05], [0.015, y + top + 0.08], [0.03, y + top + 0.11], [0.001, y + top + 0.17]], ...POLE }); if (near) m.mesh.lathe({ x: C[0], z: C[2], sides: 14, rings: [[0.26, y], [0.26, y + 0.06], [0.05, y + 0.08], [0.045, y + 0.3], [0.03, y + 0.3]], ...of('concrete', 0x4f4c49) });
}
function lounger(m, u, o, a) { // wicker, a grey cushion on it, its back raised towards +o of its own
  const f = stand(u, o, a), y = FLOOR, B = (p, q, r, s, lo, hi, look, way) => (m.level > 2 ? block(m, f, p, q, r, s, lo, hi, look, { back: true, c: 0.02, way }) : m.box(f, p, q, r, s, y + lo, y + hi, look, { under: true, back: true })), at = ([p, q, h]) => [p, q, y + h], up = ([p, q, h]) => [p, q > 0.25 ? 0.25 + (q - 0.25) * 0.72 - (h - 0.36) * 0.6 : q, y + h + (q > 0.25 ? (q - 0.25) * 0.72 : 0)];
  B(-0.36, 0.36, -1.0, 0.95, 0.04, 0.3, WICKER, at); if (m.level < 3) return; B(-0.36, 0.36, 0.25, 1.05, 0.3, 0.35, WICKER, up); B(-0.33, 0.33, -0.98, 0.25, 0.3, 0.4, CUSHION, at); B(-0.33, 0.33, 0.25, 1.03, 0.36, 0.45, CUSHION, up); for (let i = 1; i < 5; i++) m.box(f, -0.363, 0.363, -1.003, 0.953, y + 0.04 + i * 0.052, y + 0.046 + i * 0.052, of('boards', 0x86765f), { under: true, back: true });
}
function armchair(m, u, o, a) { // the wicker ones on the gravel, looking to +o of their own
  const f = stand(u, o, a), y = land(u, o), B = (p, q, r, s, lo, hi, look = WICKER) => m.box(f, p, q, r, s, y + lo, y + hi, look, { under: true, back: true }); B(-0.42, 0.42, -0.42, 0.4, 0.05, 0.3); B(-0.42, 0.42, -0.42, -0.28, 0.3, 0.78); for (const s of [-1, 1]) B(s * 0.36 - 0.06, s * 0.36 + 0.06, -0.3, 0.4, 0.3, 0.6); B(-0.29, 0.29, -0.27, 0.39, 0.3, 0.44, of('render', 0xd5d3cc)); if (m.level > 2) block(m, f, -0.28, 0.28, -0.28, -0.14, y + 0.42, y + 0.82, of('render', 0xd5d3cc), { c: 0.04, back: true });
}
function furniture(m) {
  const near = m.level > 2; if (m.level < 2) return; const a = Math.atan2(1.9, -2.43), g = stand(-12.6, -1.0, a), L = 1.55, y = FLOOR, B = (p, q, r, s, lo, hi, look = TEAK) => m.box(g, p, q, r, s, y + lo, y + hi, look, { under: true, back: true });
  if (near) { for (let i = 0; i < 6; i++) B(-L, L, -0.48 + i * 0.16 + 0.004, -0.32 + i * 0.16 - 0.004, 0.7, 0.735); for (const p of [-1, 1]) for (const q of [-1, 1]) B(p * (L - 0.15) - 0.045, p * (L - 0.15) + 0.045, q * 0.4 - 0.045, q * 0.4 + 0.045, 0, 0.7); for (const q of [-0.42, 0.39]) B(-L + 0.1, L - 0.1, q, q + 0.03, 0.6, 0.7); } else B(-L, L, -0.48, 0.48, 0.66, 0.735);
  const sit = (p, q, t) => { const P = g.at(p, q, 0), c = Math.cos(t), s = Math.sin(t); chair(m, new Frame(P[0], P[2], g.t[0] * c + g.n[0] * s, g.t[1] * c + g.n[1] * s), y); }; if (near) for (let i = 0; i < 3; i++) { const p = -0.95 + i * 0.93; sit(p, -0.82, 0.05 * (i % 2)); sit(p + 0.06, 0.84, Math.PI + 0.06 * (1 - (i % 3))); } if (near) { sit(-L - 0.42, 0.02, -Math.PI / 2); sit(L + 0.42, -0.04, Math.PI / 2 + 0.1); }
  if (near) { const D = (p, q, r, h, look, k = 0.735) => { const P = g.at(p, q, 0); m.mesh.lathe({ x: P[0], z: P[2], sides: 14, rings: [[r * 0.6, y + k], [r, y + k + h * 0.5], [r, y + k + h], [r * 0.9, y + k + h], [0.001, y + k + h * 0.6]], ...look }); }; D(0.55, 0.05, 0.19, 0.09, of('boards', 0xa06a45)); D(0.98, 0.0, 0.14, 0.07, WHITE); D(-1.1, 0.12, 0.13, 0.03, of('boards', 0x9a7a50)); for (const [p, q, h] of [[-0.62, 0.08, 0.29], [-0.55, -0.02, 0.3], [0.86, 0.28, 0.24]]) D(p, q, 0.037, h, gloss(0x2a2f22, 'green', 40)); for (let i = 0; i < 6; i++) D(1.12 + 0.09 * (i % 3), 0.24 + 0.1 * (i >> 1) * 0.6, 0.03, 0.12, of('render', 0xcfd6d6)); } // a bowl of salad, plates, bottles, glasses
  if (!near) { parasol(m, -12.6, -1.0, y, { turn: 0.3, r: 1.22, top: 2.3 }); parasol(m, -11.5, 2.9, y, { turn: 0.1, r: 1.42, top: 2.46 }); return; } parasol(m, -12.6, -1.0, y, { turn: 0.3, r: 1.22, top: 2.3 }); parasol(m, -11.5, 2.9, y, { turn: 0.1, r: 1.42, top: 2.46 }); if (near) parasol(m, -0.2, -11.2, 18.17, { look: of('render', 0xf0efec), r: 1.5 });
  lounger(m, -10.75, 2.1, 0.12); lounger(m, -12.2, 2.45, -0.05); lounger(m, -13.55, 2.5, -0.12); if (near) lounger(m, -14.6, 2.15, -0.3); if (near) { const t = stand(-12.9, 1.55, 0.2), W2 = (p, q, r, s, lo, hi, look) => block(m, t, p, q, r, s, y + lo, y + hi, look, { back: true, c: 0.015 }); W2(-0.26, 0.26, -0.26, 0.26, 0.03, 0.36, of('boards', 0xc2b7a2)); W2(-0.27, 0.27, -0.27, 0.27, 0.36, 0.375, of('concrete', 0xb9ccc6)); }
  for (const [u, o, t] of [[2.33, 3.12, 0.05], [0.95, 3.18, -0.2], [2.38, 5.25, Math.PI - 0.2], [0.92, 5.2, Math.PI + 0.2]]) armchair(m, u, o, t); for (const u of [2.13, 1.17]) { const h = land(u, 4.2); m.box(F, u - 0.42, u + 0.42, 3.95, 4.45, h + 0.05, h + 0.36, WICKER, { back: true }); m.box(F, u - 0.44, u + 0.44, 3.93, 4.47, h + 0.36, h + 0.38, of('render', 0xe3e4e2), { back: true }); }
  m.box(F, 2.25, 3.5, 0.3, 0.95, 18.2, 18.85, WICKER, { back: true }); if (near) m.box(F, 2.22, 3.53, 0.27, 0.98, 18.85, 18.89, WICKER, { back: true, under: true }); // a wicker chest by the wall
  for (const [u, o, y0, s] of [[-10.0, -3.9, FLOOR, 0.36], [-15.1, -0.35, FLOOR, 0.36], [-15.1, 2.4, FLOOR, 0.36], [-8.25, -0.5, FLOOR, 0.44], [-8.55, 1.35, FLOOR, 0.44]]) tub(m, F, u, o, y0, s, of('concrete', 0xa87455));
}

// A tall gum half gone over: pale bark, a dozen limbs, thin hanging leaves, more brown than green (P1201's left, P1203, P1206).
function gum(m) {
  if (m.level < 2) return; const near = m.level > 2, B = land(-5.1, 15.6), P = ([u, o, y]) => F.at(u, o, y), BARK = [0xa89c8e, 0x978b7e, 0xb8ada0, 0x8d8276].map((h) => of('concrete', h)), tips = []; let seed = 3; const any = () => chance(seed++ * 1.931);
  // each limb wanders up and out in short lengths, thinning, and parts into others that do the same
  const grow = (at, way, tilt, long, r, deep) => {
    const n = near ? (deep > 2 ? 2 : 3) : 1; for (let i = 0; i < n; i++) { way += (any() - 0.5) * 0.7; tilt = Math.min(1.45, Math.max(0.05, tilt + (any() - 0.42) * 0.45)); const l = long / n, to = [at[0] + Math.cos(way) * Math.cos(tilt) * l, at[1] + Math.sin(way) * Math.cos(tilt) * l, at[2] + Math.sin(tilt) * l]; m.mesh.bar(P(at), P(to), r, BARK[(deep + i) % 4], near ? (deep > 2 ? 3 : deep > 1 ? 4 : 6) : 3); at = to; r *= 0.86; if (deep > 1) tips.push(at); if (near && deep < 3 && i < n - 1) grow(at, way + (any() < 0.5 ? -1 : 1) * (0.6 + 0.5 * any()), tilt * 0.8 + 0.1, long * 0.55, r * 0.6, deep + 1); }
    if (deep < (near ? 3 : 1)) for (const k of [-1, 0.8]) grow(at, way + k * (0.35 + 0.4 * any()), tilt + (any() - 0.4) * 0.4, long * 0.66, r * 0.66, deep + 1); else tips.push(at);
  };
  let at = [-5.1, 15.6, B - 0.2], r = 0.19; for (const to of [[-5.06, 15.5, B + 1.1], [-4.93, 15.36, B + 2.0], [-4.95, 15.25, B + 2.75], [-4.8, 15.2, B + 3.7]]) { m.mesh.bar(P(at), P(to), r, BARK[0], near ? 9 : 4); at = to; r *= 0.88; if (to[2] > B + 1.5) for (let k = 0; k < (to[2] > B + 3 ? 3 : 2); k++) grow(at, seed * 2.4, 0.45 + 0.7 * any(), 2.15, r * 0.62, 1); }
  const looks = [0x8a7355, 0x7d6a50, 0x97805f, 0x6f7550, 0x7f8560, 0x66703f].map((h) => of('render', h)), all = near ? 3400 : 70, big = near ? 1.35 : 6.5; for (let i = 0; i < all; i++) { const t = tips[Math.floor((i * tips.length) / all)], a = i * 2.4, q = 0.42 * Math.sqrt(chance(i * 1.7)) * (near ? 1 : 2), h = t[2] + 0.3 * (chance(i * 5.3) - 0.55), u = t[0] + Math.cos(a) * q, o = t[1] + Math.sin(a) * q, l = (0.1 + 0.07 * chance(i * 2.1)) * big, w = 0.014 * big * (near ? 1 : 2), d = 0.9 * (chance(i * 7.1) - 0.5), c = Math.cos(a * 3) * w, z = Math.sin(a * 3) * w; m.mesh.blade([P([u, o, h]), P([u + c + d * l * 0.5, o + z, h - l * 0.45]), P([u + d * l, o, h - l]), P([u - c + d * l * 0.5, o - z, h - l * 0.45])], [0, 1, 0], looks[Math.floor(chance(i * 1.3) * 6)]); }
}

// An agave: thick blue-green leaves out of one heart, each hollow along its middle and drawn to a spine.
function agave(m, u, o, size, seed) {
  const near = m.level > 2, [x, , z] = F.at(u, o, 0), y = land(u, o), n = near ? 30 : 5, looks = [0x7e9a80, 0x6f8c76, 0x8fa88a, 0x5f7c68].map((h) => of('render', h));
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, a = i * 2.39996 + seed, up = 1.45 - 1.15 * k, L = size * (0.75 + 0.3 * k) * (0.9 + 0.2 * chance(i + seed)), c = Math.cos(a), s = Math.sin(a), at = (t, v, dip) => { const b = up - 0.35 * t * k, r = 0.06 + L * t * Math.cos(b), h = L * t * Math.sin(b) - dip; return [x + c * r - s * v, y + 0.08 + h, z + s * r + c * v]; }, w = 0.085 * size, ring = !near ? [[0, 0.9], [1, 0.1]] : [[0, 0.75], [0.3, 0.95], [0.55, 1.1], [0.8, 0.62], [1, 0.03]], look = looks[i % 4];
    for (let j = 1; j < ring.length; j++) for (const e of [-1, 1]) { const [t0, w0] = ring[j - 1], [t1, w1] = ring[j]; m.mesh.blade([at(t0, 0, w * 0.35 * w0), at(t0, e * w * w0, 0), at(t1, e * w * w1, 0), at(t1, 0, w * 0.35 * w1)], [e * -s * 0.4, 0.9, e * c * 0.4], look, [0.75, 0.95, 1.05, 0.85]); } }
}

// The mass of a bed, which the leaves stand up out of: a lumpy green sheet over it, falling to the ground at its edges.
const BEDS = [[[[2.5, 8.4], [2.6, 11.4], [1.9, 13.8], [0.6, 14.8], [-1.4, 13.2], [-2.1, 11.6], [-1.4, 9.2], [0.5, 8.0]], 0.95], [[[3.3, 17.0], [3.3, 15.9], [1.5, 14.9], [0.4, 14.6], [-0.8, 15.2], [-1.4, 17.0]], 0.8], [[[3.5, 18.5], [3.4, 19.9], [-0.7, 20.0], [-1.3, 19.4], [-7.4, 19.3], [-7.4, 18.4]], 0.75], [[[-0.9, 15.3], [-1.5, 17.0], [-7.4, 17.1], [-7.6, 14.2], [-4.4, 13.0], [-1.6, 13.4]], 0.7], [[[4.35, 6.2], [4.3, 8.8], [3.0, 8.6], [1.6, 7.5], [1.2, 6.4]], 0.7], [[[6.9, 6.1], [11.2, 5.7], [11.0, 7.6], [8.3, 8.4], [6.9, 8.2]], 0.75], [[[7.3, 18.3], [11.8, 18.2], [11.8, 19.6], [7.4, 19.6]], 0.7], [[[7.5, 2.0], [7.5, 2.8], [4.3, 2.9], [4.3, 2.0]], 0.5], [[[7.4, 0.1], [8.3, 0.1], [8.3, 2.5], [7.4, 2.6]], 0.5], [[[9.4, 0.1], [11.8, 0.1], [11.8, 1.5], [9.4, 1.4]], 0.65], [[[0.1, 0.1], [2.1, 0.1], [2.0, 1.3], [0.2, 1.4]], 0.5], [[[-0.3, 2.5], [-0.9, 1.75], [-3.7, 1.65], [-3.6, 5.2], [-0.2, 5.4]], 0.6], [[[-3.7, 1.65], [-8.2, 1.85], [-9.3, 3.2], [-9.6, 6.4], [-3.5, 6.0]], 0.42], [[[-0.4, 5.4], [0.9, 6.9], [0.2, 8.6], [-2.0, 9.7], [-3.9, 7.4], [-3.5, 5.4]], 0.7]];
const STRAP = [0x557a30, 0x638a38, 0x466c2c, 0x72963f, 0x4f7332, 0x87944a].map((h) => of('render', h));
function mounds(m) {
  if (m.level < 2) return; const near = m.level > 2, g = near ? 0.4 : 0.85, A = lin(0x3c5224), B = near ? lin(0x4a5f2a) : lin(0x72883a), C = near ? lin(0x33401f) : lin(0x566f2e), lump = (u, o) => 0.6 + 0.25 * Math.sin(u * 2.3 + o) * Math.sin(o * 2.9 - u * 0.7) + 0.35 * chance(Math.round(u * 6) * 3.1 + Math.round(o * 6) * 7.7);
  for (const [poly, h] of BEDS) {
    const us = poly.map((q) => q[0]), os = poly.map((q) => q[1]), u0 = Math.min(...us), u1 = Math.max(...us), o0 = Math.min(...os), o1 = Math.max(...os), n = Math.max(2, Math.ceil((u1 - u0) / g)), k = Math.max(2, Math.ceil((o1 - o0) / g)), M = m.mesh, first = M.vertices, tall = h * (near ? 0.5 : 0.95), high = (u, o) => { let q = 0; for (const [a, b] of [[0, 0], [0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35]]) q += pt(poly, u + a, o + b) ? 0.2 : 0; return q * tall * lump(u, o) - 0.06; };
    for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) { const u = u0 + ((u1 - u0) * i) / n, o = o0 + ((o1 - o0) * j) / k, y = land(u, o), v = high(u, o), e = 0.25, du = (land(u + e, o) + high(u + e, o) - land(u - e, o) - high(u - e, o)) / (2 * e), dv = (land(u, o + e) + high(u, o + e) - land(u, o - e) - high(u, o - e)) / (2 * e), l = Math.hypot(du, dv, 1), t = chance(i * 3.3 + j * 5.1), c = (t < 0.4 ? A : t < 0.75 ? B : C).map((q) => q * (0.6 + Math.max(0, v) / tall * 0.6)); M.position.push(...F.at(u, o, y + v)); M.normal.push((-du * F.t[0] - dv * F.n[0]) / l, 1 / l, (-du * F.t[1] - dv * F.n[1]) / l); M.color.push(...c); M.uv.push(u, o); M.face.push(0, 0); M.kind.push(LAYER.limewash, 0, 0, 0); }
    for (let i = 1; i <= n; i++) for (let j = 1; j <= k; j++) { const d = first + i * (k + 1) + j, c = [[i, j], [i - 1, j], [i, j - 1], [i - 1, j - 1]].filter(([a, b]) => high(u0 + ((u1 - u0) * a) / n, o0 + ((o1 - o0) * b) / k) > -0.05).length; if (c) M.index.push(d, d - 1, d - k - 2, d, d - k - 2, d - k - 1); }    for (let i = 1; i <= n; i++) for (let j = 1; j <= k; j++) { const d = first + i * (k + 1) + j, c = [[i, j], [i - 1, j], [i, j - 1], [i - 1, j - 1]].filter(([a, b]) => high(u0 + ((u1 - u0) * a) / n, o0 + ((o1 - o0) * b) / k) > -0.05).length; if (c) M.index.push(d, d - 1, d - k - 2, d, d - k - 2, d - k - 1); }
    // close to, the bed is leaves: long green straps that rise out of it, arch over and hide the ground
    if (near) for (let i = 0, all = Math.round((u1 - u0) * (o1 - o0) * 55); i < all; i++) {
      const q = (v) => chance(i * 1.37 + v * 19.1 + u0 * 3), u = u0 + (u1 - u0) * q(1), o = o0 + (o1 - o0) * q(2); if (!pt(poly, u, o)) continue;
      const y = land(u, o) + Math.max(0, high(u, o)) - 0.05, t = q(3) * 6.283, L = h * (0.55 + 0.45 * q(4)), c = Math.cos(t), z = Math.sin(t), w = 0.014 + 0.011 * q(5), out = L * (0.35 + 0.5 * q(6)), at = (k2, up, v) => F.at(u + c * out * k2 - z * v, o + z * out * k2 + c * v, y + up * L);
      const n1 = [c * 0.3 * F.t[0], 1, c * 0.3 * F.t[1]], look = STRAP[Math.floor(q(7) * 6)], tip = at(1, 0.72 - 0.3 * q(6), 0); m.mesh.blade([at(0, 0, -w), at(0.4, 0.66, -w), at(0.4, 0.66, w), at(0, 0, w)], n1, look, [0.35, 0.8, 0.8, 0.35]); m.mesh.blade([at(0.4, 0.66, -w), tip, at(0.4, 0.66, w)], n1, look, [0.8, 1.05, 0.8]);
    }
  }
}

// The planting: what grows where, [kind, u, o, size, turn, y]; `fill` strews a kind over a bed.
function planting(m) {
  const rows = [], near = m.level > 2, put = (kind, u, o, size, turn = 0, y = land(u, o)) => { const [x, , z] = F.at(u, o, 0); rows.push([kind, x, z, y, size, turn, 0]); }, fill = (kinds, poly, gap, size, seed) => { const a = poly.map((p) => p[0]), b = poly.map((p) => p[1]), g = near ? gap * 2.3 : gap * (m.level > 1 ? 3.1 : 5); let i = 0; for (let u = Math.min(...a); u < Math.max(...a); u += g) for (let o = Math.min(...b); o < Math.max(...b); o += g) { i++; const p = u + g * 0.8 * (chance(i * 1.7 + seed) - 0.5), q = o + g * 0.8 * (chance(i * 2.9 + seed) - 0.5); if (pt(poly, p, q)) put(kinds[Math.floor(chance(i * 4.3 + seed) * kinds.length)], p, q, size * (near ? 1.22 : m.level > 1 ? 1.9 : 2.6) * (0.8 + 0.4 * chance(i * 7.7 + seed)), i); } };
  fill(['straps', 'straps', 'straps', 'montbretia'], [[2.3, 8.6], [2.4, 11.4], [1.7, 13.6], [0.5, 14.6], [-1.2, 13], [-1.9, 11.6], [-1.2, 9.4], [0.6, 8.2]], 0.62, 1.05, 3); fill(['straps', 'straps', 'montbretia'], [[3.2, 16.4], [1.4, 15.0], [0.4, 14.8], [-0.6, 15.4], [-1.2, 16.9], [3.0, 16.9]], 0.6, 1.0, 5); // the great bed across the lawn, P1201's middle
  fill(['straps', 'montbretia', 'straps'], [[3.4, 18.6], [3.3, 19.7], [-0.4, 19.9], [-0.4, 18.6]], 0.55, 0.85, 7); fill(['straps', 'straps', 'agapanthus'], [[4.3, 6.3], [4.2, 8.6], [3.0, 8.4], [1.7, 7.4], [1.4, 6.5]], 0.6, 0.9, 9); fill(['straps', 'agapanthus'], [[7.0, 6.2], [10.9, 5.9], [10.6, 7.3], [8.2, 8.2], [7.0, 8.0]], 0.62, 0.95, 11); fill(['straps', 'montbretia'], [[7.3, 18.3], [11.5, 18.3], [11.5, 19.3], [7.5, 19.3]], 0.7, 0.8, 13); // each side of the steps and along the path
  fill(['straps'], [[7.5, 0.25], [7.5, 2.4], [5.0, 2.7], [4.4, 2.6], [4.4, 2.05], [7.3, 2.0]], 0.5, 0.75, 15); fill(['straps'], [[9.4, 0.2], [11.6, 0.2], [11.6, 1.4], [9.5, 1.3]], 0.55, 0.85, 17); fill(['straps'], [[0.2, 0.2], [2.1, 0.2], [1.9, 1.2], [0.4, 1.3]], 0.55, 0.75, 19);
  fill(['agapanthus', 'agapanthus', 'montbretia', 'whiteagapanthus', 'straps'], [[-0.5, 2.3], [-1.0, 1.9], [-3.6, 1.9], [-3.2, 4.6], [-0.4, 5.2]], 0.62, 0.8, 21); fill(near ? ['daisies', 'agapanthus', 'montbretia', 'flax', 'straps'] : ['straps', 'montbretia'], [[-3.8, 2.0], [-8.4, 2.3], [-9.3, 3.4], [-9.4, 5.6], [-3.4, 5.4]], 0.85, 0.75, 23); // the bed that P1202 looks across
  fill(['montbretia', 'straps', 'flax'], [[-0.6, 5.6], [0.7, 6.9], [0.0, 9.4], [-1.9, 9.6], [-3.6, 7.2], [-3.4, 5.6]], 0.8, 0.9, 25);
  if (near) { fill(['daisies', 'agapanthus', 'daisies', 'tuft'], [[-10.4, -5.0], [-12.2, -3.8], [-15.2, -2.2], [-16.2, -0.7], [-20.4, -0.9], [-20, -4.9], [-13, -5.0]], 1.25, 0.42, 27); fill(['tuft', 'daisies'], [[-3.6, -7.2], [-3.6, -13.4], [-2.6, -13.4], [-2.4, -7.4]], 0.7, 0.5, 29); fill(['tuft', 'whiteagapanthus'], [[3.7, -14.9], [3.7, -14.0], [-1.6, -13.9], [-1.6, -14.8]], 0.7, 0.6, 31); }
  for (const [u, o, s, k] of [[8.6, 6.5, 3.7], [7.5, 7.2, 3.2], [10.8, 13.6, 6.4], [12.2, 10.6, 6.0], [13.0, 13.6, 5.2], [-8.6, 16.2, 4.4], [-15.1, 9.9, 3.9], [-13.6, 16.4, 4.2], [8.3, 23.6, 4.4], [16.8, 18.9, 5.0]]) if (near || s > (m.level > 1 ? 6.2 : 9)) put('cordyline', u, o, s, k ?? u * 3);
  if (near) { for (const [u, o, y, s] of [[-8.25, -0.5, 18.3, 0.5], [-8.55, 1.35, 18.3, 0.55]]) put('aeonium', u, o, s, 1, y); if (near) { for (const [u, o] of [[-10.0, -3.9], [-15.1, -0.35], [-15.1, 2.4]]) put('leafy', u, o, 0.45, 1, 18.2); put('flax', 10.6, 15.8, 1.6, 1); put('flax', 12.6, 15.4, 1.8, 2); put('euryops', 17.0, -14.9, 1.1, 3); put('geranium', 3.95, 9.35, 0.45, 1, land(3.95, 9.35) + 0.56); put('geranium', 7.1, 9.35, 0.45, 2, land(7.1, 9.35) + 0.56); put('echium', -12.6, 21.4, 2.6, 1); put('echium', -13.3, 21.9, 2.2, 2); } }
  plant(m.mesh, rows, near ? 3 : m.level > 1 ? 1 : 0.5, true); if (m.level > 1) for (const [u, o, s] of [[-3.5, 20.1, 1.4], [-5.4, 20.1, 1.3], [-1.9, 19.9, 1.2], [-0.9, 19.5, 0.9], [-6.9, 19.7, 1.0], [-4.4, 21.0, 0.85]]) agave(m, u, o, s, u * 7);
}

export const DOLPHIN_HOUSE = { 232609970: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); for (const part of [house, porch, wing, range, ground, furniture, gum, mounds, planting]) part(m); } };
