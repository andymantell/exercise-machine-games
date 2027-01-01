// Porthcressa View, Hugh Town: the row of four houses behind Porthcressa Beach, numbers 1 to 4 going east up the street (OpenStreetMap 992434003, ..006, ..004 and ..005).
// P1382 stands before numbers 2 to 4, P1540 before numbers 1 to 3, P1431 looks over all four roofs from the Garrison; the backs from the air in P24 and P1403. The three cameras and the row were solved
// together, with the laser survey's roofs and street as ties, within 2 pixels. The builder's plan is Silver Street's, whose gardens back on to these, so its slates, piers and bows are used again; here the
// slates stand a foot out over the stone and flare at their foot, gutters and pipes are white, and numbers 1 and 3 have a flat window where 2 and 4 have a bow.
// Not seen, so judged: number 4's door (made as number 3's), the far part of number 1's end wall, the back walls below their upper windows, the rooms. Left out: a bicycle against number 3.
// u runs along the front from its west end, left to right as seen from the street, o out from the stone's face; heights are above mean sea level.
import { PAINTS, ashlar, block, chance, gutter, ridge, shiplap, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { bow, pier, plain, slates, split } from './silverstreet.js';

const F = new Frame(260.9, -491.56, 0.8436, 0.537);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WHITE = gloss(0xf0f1f1), BLACK = gloss(0x1b1c1f, 'black'), DARK = of('render', 0x1d1c1c), NAVY = gloss(0x24347c), STEEL = gloss(0x9a9da0, 'grey'), RENDER = of('render', 0xeceae4), PALE = of('render', 0xd9d5ca), BRASS = gloss(0x7d6a3c, 'black');
const TONES = [0xa38f6e, 0x9c8667, 0xad9774, 0x948267, 0xa9916c, 0xa0907b, 0xa38660, 0x95846e, 0xb19e80, 0xa79374].map(lin), GRANITE = of('rubble', 0xa8967a), POINTING = of('concrete', 0x928670), PIERS = [0xa08b6a, 0x96805f, 0x998d79, 0xa39070, 0x938164].map((c) => of('concrete', c));
const SLATE = of('slate', 0x4b4b50), HUNG = of('slate', 0x85858a), BACKHUNG = of('slate', 0x54555a), GAP = of('render', 0x26272b), TILE = of('concrete', 0x8a4a3a), STEP = of('concrete', 0x9a958a), FELT = of('concrete', 0x4d4e50), LEAD = of('render', 0x83888c);
const PAVING = of('concrete', 0x8d857a), KERBS = [0x968a76, 0x8b806f, 0xa09482, 0x8f8371].map((c) => of('concrete', c));
// the slates' colours, with how many of a hundred have each: silver grey, with as many gone buff
const SHADES = [[0x888785, 24], [0x93908a, 20], [0x7d7c7d, 15], [0x8f8a7d, 15], [0x97907f, 10], [0x727273, 7], [0x88806f, 5], [0x9e998e, 4]].map(([c, n]) => [lin(c), n / 100]);
const W = 6.13, MID = -3.62, BACK = -7.3, EDGE = 0.55, FLARE = 1.15, HANG = 0.255, SOFFIT = 9.4, EAVE = 9.54, FOOT = 7.09, RIDGE = 11.33, BASE = 3.2, FALL = (RIDGE - EAVE) / (EDGE - MID), REACH = 0.45, END = 24.6;
const STREET = [[-1, 4.7], [0, 4.75], [6.1, 4.88], [12.3, 5.13], [18.4, 5.63], [24, 6.1], [29, 6.3]], KERB = [[-0.7, 4.65], [0.6, 4.2], [3.3, 3.6], [9.2, 2.7], [12, 2.05], [14.5, 2.2], [17, 2.25], [20, 3.0], [24.6, 4.0]];
const along = (line) => (u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0] || i === line.length - 1) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a); } }, street = along(STREET), kerb = along(KERB);

export const light = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: WHITE, frame: 0.075, deep: 0.02, ajar: false, sill: false, ...more });
const BOW = { style: { split: [], vent: [0.77], head: [2, 1], grid: [2, 3], net: 'full' } };
const HOUSES = [ // drop: how much higher it stands than number 1. lichen: stones by its door gone white or black. ajar: which light stands open
  { id: 992434003, no: 1, drop: 0, step: 4.86, seed: 5, plate: null },
  { id: 992434006, no: 2, drop: 0.36, step: 5.33, seed: 17, bow: BOW, tiled: true, plate: [5.5, 6.55] },
  { id: 992434004, no: 3, drop: 0.76, step: 5.56, seed: 31, tiled: true, ajar: true, lichen: [[3.62, 6.55, 0], [3.4, 6.55, 1], [3.86, 6.28, 1]] },
  { id: 992434005, no: 4, drop: 1.3, step: 6.02, seed: 47, bow: BOW, plate: [4.08, 7.13] },
].map((h, i, all) => ({ ...h, at: i * W, first: !i, last: i === all.length - 1 }));

// The slates' own frame: flat above, and flaring out toward their foot (from afar straight, or its pieces would part where they bend).
export const hang = (h, level, base = F) => { const y0 = FOOT + h.drop, f = new Frame(base.x, base.z, base.t[0], base.t[1]); f.at = level < 2 ? (u, o, y) => base.at(u, o + HANG - 0.02, y) : (u, o, y) => base.at(u, o + HANG - 0.045 + 0.09 * Math.max(0, 1 - (y - y0) / FLARE) ** 2, y); return f; };
export const masonry = (h) => ({ tones: TONES, look: GRANITE, mortar: POINTING, high: [0.2, 0.42], long: [0.2, 0.56], joint: 0.007, rag: 0.034, vary: 0.36, swell: 0.012, rough: 0.022, split: 0.5, fill: true, seed: h.seed });

function doorway(m, h, a, b) {
  const f = F, y0 = h.step, y1 = 6.8 + h.drop, near = m.level > 2, D = -REACH, box = (p, q, o, t, y, z, look) => m.box(f, p, q, o, t, y, z, look, { under: true });
  if (m.level < 1) { m.flat(f, [[a, 0.03, y0], [b, 0.03, y0], [b, 0.03, y1], [a, 0.03, y1]], [0, 1, 0], DARK); return; }
  for (const [u, way] of [[a, 1], [b, -1]]) {
    const g = f.across(u, 0, way), [p, q] = way > 0 ? [0, REACH] : [-REACH, 0]; // `across` runs u inward here for 1, outward for -1
    m.wall(g, { u0: p, u1: q, o: -0.012, y0: BASE, top: [[p, y1], [q, y1]], look: m.level > 1 ? POINTING : GRANITE });
    if (m.level > 1) for (let y = street(u) - 0.12, i = 0; y < y1 - 0.02; i++) { const z = Math.min(y1, y + 0.24 + 0.2 * chance(h.seed + i * 4.1 + way)), look = PIERS[Math.floor(chance(h.seed + i * 3.9 + way) * 5)], t = 0.86 + 0.2 * chance(h.seed + i + way); split(m, g, p + 0.004, q - 0.004, -0.03, 0.016, y + 0.006, z - 0.006, { ...look, color: look.color.map((v) => v * t) }, h.seed + i * 5, 0.008); y = z; }
  }
  m.flat(f, [[a, 0.02, y1], [b, 0.02, y1], [b, D, y1], [a, D, y1]], [0, 0, -1], WHITE); m.flat(f, [[a, D, y0 - 0.1], [b, D, y0 - 0.1], [b, D, y1], [a, D, y1]], [0, 1, 0], WHITE);
  m.box(f, a, b, D, h.tiled ? 0.06 : 0.01, BASE, y0, h.tiled ? TILE : STEP); if (h.tiled) { box(a - 0.02, b, D, 0.05, BASE, y0 - 0.1, STEP); if (near) for (let u = a + 0.15; u < b; u += 0.15) m.box(f, u - 0.003, u + 0.003, D, 0.0615, y0 - 0.1, y0 + 0.0012, STEP); }
  const c = a + 0.76, paint = { paint: WHITE, frame: 0.06, deep: 0, ajar: false }; // the leaf at the left, and beside it a fixed panel, glass above and white below
  if (h.no < 3) m.window(f, D + 0.02, { u0: a, u1: c, y0: y0 + 0.02, y1, style: 'door', leaf: 'glazed', panes: [3, 5], ...paint, frame: WHITE, step: false, lock: 'right', metal: STEEL, plate: false });
  else m.window(f, D + 0.02, { u0: a, u1: c, y0: y0 + 0.02, y1, style: 'door', leaf: 'glazed', panes: [1, 2], ...paint, frame: WHITE, step: false, lock: 'right', metal: STEEL, plate: false });
  const s = y0 + (y1 - y0) * (h.no < 3 ? 0.45 : 0.43), side = (y, z) => m.window(f, D + 0.02, { u0: c, u1: b, y0: y, y1: z, style: { split: [] }, make: 'casement', ...paint }); side(s, y1);
  if (h.no > 2) side(y0 + 0.1, s); else { box(c, b, D, D + 0.05, y0 + 0.02, s, WHITE); if (near) box(c + 0.08, b - 0.08, D + 0.05, D + 0.062, y0 + 0.14, s - 0.08, WHITE); }
}

// A number on a small white plate beside the door, its strokes laid on as thin bars.
const STROKES = { 2: [[-0.03, 0.03], [-0.02, 0.05], [0.005, 0.056], [0.028, 0.044], [0.03, 0.022], [-0.032, -0.05], [0.034, -0.05]], 3: [[-0.03, 0.045], [0, 0.056], [0.027, 0.04], [0.024, 0.015], [-0.005, 0.004], [0.028, -0.01], [0.03, -0.036], [0, -0.054], [-0.032, -0.04]], 4: [[0.016, -0.055], [0.016, 0.056], [-0.036, -0.02], [0.036, -0.02]] };
function lichened(m, u, y, r, seed, black) { // a stone gone white with lichen and spotted black, or the other way about
  const pale = of('concrete', 0xc2beb2), dark = of('concrete', 0x4f4e49), white = of('concrete', 0xe0dccf); split(m, F, u - r, u + r, -0.02, 0.052, y - r * 0.85, y + r * 0.85, black ? dark : pale, seed, 0.004); if (m.level < 3) return;
  for (let i = 0; i < r * 260; i++) { const a = u + r * 1.75 * (chance(i * 3.1 + seed) - 0.5), b = y + r * 1.45 * (chance(i * 7.7 + seed) - 0.5), q = 0.006 + 0.018 * chance(i * 1.9 + seed); m.flat(F, Array.from({ length: 6 }, (_, j) => [a + q * Math.cos(j * 1.047) * (0.6 + 0.6 * chance(i + j)), 0.066 + i * 0.0001, b + q * Math.sin(j * 1.047) * (0.6 + 0.6 * chance(i * 2 + j))]), [0, 1, 0], i % 3 === (black ? 0 : 1) ? white : dark); }
}
function plate(m, h) {
  if (m.level < 2) return; for (const [u, y, black] of h.lichen ?? []) lichened(m, h.at + u, y, 0.1, h.seed + u * 7, black); if (!h.plate) return; const [u, y] = [h.at + h.plate[0], h.plate[1]], p = STROKES[h.no], at = (v) => F.at(u + v[0] * 1.25, 0.084, y + v[1] * 1.25);
  if (h.no === 2) lichened(m, u, y, 0.18, 3, 0);
  const w = h.no === 4 ? 0.11 : 0.07, tall = h.no === 4 ? 0.16 : 0.09; m.box(F, u - w, u + w, 0, 0.08, y - tall, y + tall, WHITE, { under: true }); if (m.level > 2) for (let i = 1; i < p.length; i++) m.mesh.bar(at(p[i - 1]), at(p[i]), 0.0075, NAVY, 5);
}

function front(m, h) {
  const f = F, G = hang(h, m.level), d = h.drop, at = h.at, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, end = h.last ? END : at + W, S = SOFFIT + d, foot = FOOT + d, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  const up = light(at + 0.87, at + 2.71, 8.28 + d, 9.3 + d, { split: [0.36, 0.69], vent: [0, 0.66, 0], grid: [2, 3], head: [2, 1], net: 'full' }, { ajar: h.ajar ? 2 : false }), over = light(at + 4.18, at + 5.44, 8.27 + d, 9.31 + d, { split: [0.5], vent: [0.66, 0], grid: [2, 3], head: [2, 1], net: 'full' }, { ajar: h.ajar ? 0 : false });
  const low = light(at + 0.8, at + 3.07, 5.49 + d, 6.79 + d, { split: [0.25, 0.5, 0.75], vent: [0.77, 0.77, 0.77, 0.77], grid: [2, 3], head: [2, 1], net: 'full' }, { deep: 0.03, ajar: h.ajar ? 3 : false }), gate = [at + 4.27, at + 5.4], bare = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.02 });
  // the stone below: single stones in the piers, squared rubble between
  if (!some) plain(m, f, { u0: at, u1: end, y0: BASE, top: [[at, foot + 0.03], [end, foot + 0.03]], look: GRANITE, holes: h.bow ? [] : [low] });
  else ashlar(m, f, { u0: at, u1: end, y0: BASE, top: [[at, foot + 0.03], [end, foot + 0.03]], holes: [h.bow ? bare(at + 0.8, at + 3.2, 5.45 + d, 6.75 + d) : low, bare(...gate, street(gate[0]) - 0.3, 6.8 + d)] }, masonry(h));
  doorway(m, h, ...gate); plate(m, h);
  if (h.bow) bow(m, h, { f, a: at + 0.8, b: at + 3.2, y0: 5.47 + d, y1: 6.75 + d, rise: 0.3, hood: 0.2 }); else if (fine) box(low.u0 - 0.03, low.u1 + 0.03, 0, 0.075, low.y0 - 0.05, low.y0 + 0.01, WHITE);
  if (h.bow && fine) for (const u of [1.35, 2.65]) box(at + u - 0.02, at + u + 0.02, 0, 0.2, 5.27 + d, 5.36 + d, WHITE); // small brackets under it
  const stone = { f, tones: PIERS, far: GRANITE, foot: BASE, proud: 0.12, swell: 0.008 };
  if (h.first) { pier(m, -0.05, street(0), foot, 3, 0.36, stone); pier(m, -0.03, foot, S, 8, 0.24, { ...stone, foot, proud: HANG + 0.06 }); } else pier(m, at - 0.12, street(at), foot, h.seed, 0.35, stone);
  if (h.last) { pier(m, 24.25, street(24.4), foot, 61, 0.35, stone); pier(m, 24.25, foot, S, 66, 0.35, { ...stone, foot, proud: HANG + 0.04 }); }

  // the slates: their right end runs on a little way under the next house's
  const a = at + (h.first ? 0.2 : 0.1), b = h.last ? 24.27 : at + W + 0.1, holes = [up, over, bare(up.u0, up.u1, up.y1 - 0.001, S), bare(over.u0, over.u1, over.y1 - 0.001, S)], kin = { size: [0.178, 0.1], uneven: 0.16, tones: SHADES, hung: HUNG, rounded: lin(0xa2a2a5) };
  slates(m, G, { u0: a, u1: b, y0: foot, y1: S, holes, round: [up, over], seed: h.seed, ...kin, bands: some ? [0.3, 0.65, 1.12].map((v) => foot + v) : [] });
  if (!h.last) { const next = HOUSES[h.no], t = FOOT + next.drop + 0.04; slates(m, G, { u0: b, u1: b + 0.12, y0: foot, y1: t, holes: [], seed: h.seed + 1, ...kin }); m.flat(G, [[b + 0.12, -0.2, foot], [b + 0.12, 0.05, foot], [b + 0.12, 0.05, t], [b + 0.12, -0.2, t]], [1, 0, 0], GAP); }
  const cheek = (u, way) => { const n = 4; for (let i = 0; i < n; i++) { const p = foot + (FLARE * i) / n, q = i === n - 1 ? S : foot + (FLARE * (i + 1)) / n; m.flat(G, [[u, -0.2, p], [u, 0.05, p], [u, 0.05, q], [u, -0.2, q]], [way, 0, 0], GAP); } }; if (some) { cheek(a, -1); if (h.last) cheek(b, 1); }
  m.flat(f, [[a, 0, foot], [h.last ? b : b + 0.12, 0, foot], [h.last ? b : b + 0.12, HANG + 0.09, foot], [a, HANG + 0.09, foot]], [0, 0, -1], DARK);
  // the windows' white cases, standing a little out of the slates, and the board over each
  const O = HANG + 0.045; if (some) for (const w of [up, over]) { for (const [p, q] of [[w.u0 - 0.04, w.u0 + 0.01], [w.u1 - 0.01, w.u1 + 0.04]]) box(p, q, HANG - 0.05, O, w.y0, w === up ? S : w.y1 + 0.1, WHITE); box(w.u0 - 0.055, w.u1 + 0.055, HANG - 0.05, O + 0.03, w.y0 - 0.045, w.y0 + 0.004, WHITE); }
  m.flat(f, [[up.u0, HANG + 0.012, up.y1 - 0.005], [up.u1, HANG + 0.012, up.y1 - 0.005], [up.u1, HANG + 0.012, S], [up.u0, HANG + 0.012, S]], [0, 1, 0], WHITE);

  // the eaves, broken by the gablet: a white box under a white gutter
  const l = over.u0 - 0.04, r = over.u1 + 0.04, E = EAVE + d, from = h.first ? -0.1 : at + 0.18, to = h.last ? END + 0.05 : at + W + 0.42;
  for (const [p, q] of [[from, l], [r, to]]) {
    m.flat(f, [[p, 0.1, S], [q, 0.1, S], [q, EDGE, S], [p, EDGE, S]], [0, 0, -1], WHITE); m.flat(f, [[p, EDGE, S - 0.01], [q, EDGE, S - 0.01], [q, EDGE, E], [p, EDGE, E]], [0, 1, 0], WHITE);
    for (const [s, u] of [[-1, p], [1, q]]) m.flat(f, [[u, 0.1, S - 0.01], [u, EDGE, S - 0.01], [u, EDGE, E], [u, 0.1, E + (EDGE - 0.1) * FALL]], [s, 0, 0], WHITE);
    if (near) gutter(m, f, p - 0.02, q + 0.02, EDGE, E - 0.01, WHITE); else if (some) box(p, q, EDGE, EDGE + 0.11, E - 0.08, E - 0.005, WHITE);
  }
  // the rain pipe: from the lower house's gutter and its own into a hopper, down before the slates, back under their foot and down the stone
  const pour = (u, from, own) => {
    if (!fine) return; const N = near ? 10 : 6, bar = (p, q, R = 0.034) => m.mesh.bar(f.at(...p), f.at(...q), R, WHITE, N), front = HANG + 0.09, low2 = foot + 0.06, v = u - 0.02, g = street(v);
    if (from) { box(u - 0.07, u + 0.07, HANG + 0.03, HANG + 0.17, from - 0.2, from - 0.06, WHITE); if (own) bar([u, EDGE + 0.05, own - 0.06], [u, front, own - 0.25]); if (own) bar([u, front, own - 0.24], [u, front, from - 0.08]); } else bar([u, EDGE + 0.05, own - 0.06], [u, front, own - 0.3]);
    bar([u, front, (from || own) - 0.18], [u, front, foot + 0.35]); bar([u, front, foot + 0.36], [u, HANG + 0.135, low2]); bar([u, HANG + 0.135, low2 + 0.02], [v, 0.075, foot - 0.32]); bar([v, 0.075, foot - 0.3], [v, 0.075, g + 0.05]);
    if (near) for (const [y, o] of [[foot + 0.42, front], [foot + 1.4, front], [foot - 0.36, 0.075], [g + 0.75, 0.075]]) bar([o > 0.2 ? u : v, o, y], [o > 0.2 ? u : v, o, y + 0.05], 0.041);
  };
  if (h.first) pour(0.47, 0, E); else pour(at + 0.42, EAVE + HOUSES[h.no - 2].drop, E); if (h.last) pour(24.14, 0, E);
  gablet(m, h, over, S);
}

// The gablet over the door: white boards in a steep little roof of its own that runs back into the slates.
export function gablet(m, h, w, S, f = F, c = h.at + 4.77) {
  const near = m.level > 2, some = m.level > 0.5, half = [w.u0 - c - 0.05, w.u1 - c + 0.05], y0 = 9.72 + h.drop, top = 10.52 + h.drop, E = EAVE + h.drop, o = HANG + 0.02, reach = (y) => EDGE - (y - E) / FALL, Y = (d) => top - ((top - y0) * Math.abs(d)) / Math.abs(d < 0 ? half[0] : half[1]);
  m.flat(f, [[w.u0 - 0.04, o, w.y1], [w.u1 + 0.04, o, w.y1], [w.u1 + 0.04, o, Y(half[1] - 0.01) - 0.02], [c, o, top - 0.02], [w.u0 - 0.04, o, Y(half[0] + 0.01) - 0.02]], [0, 1, 0], WHITE);
  const span = (y) => (y < y0 ? [w.u0 - 0.04, w.u1 + 0.04] : [c + (half[0] * (top - y)) / (top - y0) + 0.01, c + (half[1] * (top - y)) / (top - y0) - 0.01]);
  shiplap(m, f, { o, y0: w.y1, y1: top - 0.06, span }, WHITE, { high: 0.17, thick: 0.014, seed: h.seed, vary: 0.03 });
  for (const s of [0, 1]) {
    const d = half[s], u = c + d, e = o + 0.1, T = 0.035, way = s ? 1 : -1;
    m.flat(f, [[c, e, top + T], [c, reach(top) - 0.05, top + T], [u, reach(y0) - 0.05, y0 + T], [u, e, y0 + T]], [way, 0, 0.7], SLATE); m.flat(f, [[c, e, top], [c, e, top + T], [u, e, y0 + T], [u, e, y0]], [0, 1, 0], SLATE); m.flat(f, [[c, e, top], [c, o, top], [u, o, y0], [u, e, y0]], [-way, 0, -1], WHITE);
    if (some) block(m, f, 0, Math.abs(d), o, e - 0.02, -0.1, 0, WHITE, { c: 0.004, back: true, way: ([a, p, y]) => [c + way * a, p, top - ((top - y0) * a) / Math.abs(d) + y] });
    m.flat(f, [[u, 0.1, S - 0.02], [u, o, S - 0.02], [u, o, y0 + T], [u, 0.1, y0 + T]], [way, 0, 0], WHITE);
    if (near) for (let i = 1; i < 7; i++) { const q = i / 7, y = top + T - (top - y0) * q; m.mesh.bar(f.at(c + d * q, e, y + 0.002), f.at(c + d * q, reach(y), y + 0.002), 0.005, SLATE, 4); }
  }
  if (m.level > 1) m.mesh.bar(f.at(c, o + 0.11, top + 0.045), f.at(c, reach(top) - 0.05, top + 0.045), 0.035, SLATE, near ? 8 : 5);
}

function roof(m, h) {
  const f = F, d = h.drop, fine = m.level > 1, near = m.level > 2, a = h.first ? -0.1 : h.at + 0.1, b = h.last ? END + 0.05 : h.at + W + 0.1, T = 0.03, R = RIDGE + d, E = EAVE + d, hi = (o) => E + (EDGE - o) * FALL + T, l = h.at + 4.14, r = h.at + 5.48, E2 = -7.65, down = 0.41, back = R - down * (MID - E2), slate = { ...SLATE, whole: true };
  for (const [p, q, o] of [[a, l, EDGE], [l, r, 0], [r, b, EDGE]]) { m.flat(f, [[p, o, hi(o)], [q, o, hi(o)], [q, MID, R + T], [p, MID, R + T]], [0, FALL, 1], slate); if (o > 0 && near) slateEdge(m, f, p, q, o, hi(o), FALL, SLATE); }
  if (!h.last) m.flat(f, [[b, 0.2, hi(0.2)], [b, EDGE, hi(EDGE)], [b + 0.32, EDGE, hi(EDGE)], [b + 0.32, 0.2, hi(0.2)]], [0, FALL, 1], slate); // the lower eaves end before the higher house's slates
  m.flat(f, [[a, E2, back + T], [b, E2, back + T], [b, MID, R + T], [a, MID, R + T]], [0, -down, 1], slate); m.flat(f, [[a, E2, back - 0.2], [b, E2, back - 0.2], [b, E2, back + T], [a, E2, back + T]], [0, -1, 0], WHITE); m.flat(f, [[a, E2, back - 0.2], [b, E2, back - 0.2], [b, BACK, back - 0.2], [a, BACK, back - 0.2]], [0, 0, -1], WHITE);
  if (near) gutter(m, f.back(0, 0), -b, -a, -E2, back - 0.01, BLACK); if (fine) ridge(m, f, a, b, MID, R + 0.08, FALL, SLATE);
  // the side that shows above the lower house: slates again; number 1's end has a white board
  const edge = (u, s, deep, look) => { m.flat(f, [[u, EDGE, E - deep], [u, EDGE, E + T], [u, MID, R + T], [u, MID, R - deep]], [s, 0, 0], look); m.flat(f, [[u, E2, back - deep], [u, E2, back + T], [u, MID, R + T], [u, MID, R - deep]], [s, 0, 0], look); if (fine) for (const [o, y] of [[EDGE, E], [E2, back]]) m.mesh.bar(f.at(u, o, y + T), f.at(u, MID, R + T), 0.022, SLATE, near ? 6 : 4); };
  edge(a, -1, h.first ? 0.16 : 0.6, h.first ? WHITE : BACKHUNG); if (h.last) edge(b, 1, 0.14, WHITE);
  if (fine) { const u = h.at + 3.2, o = MID + 0.15, bar = (p, q, r2, look) => m.mesh.bar(f.at(u, o, R + p), f.at(u, o, R + q), r2, look, near ? 12 : 6); bar(-0.25, 0.42, 0.09, WHITE); bar(0.4, 0.5, 0.06, BRASS); bar(0.5, 0.58, 0.095, BRASS); bar(-0.25, -0.02, 0.13, LEAD); } else if (m.level > 0.5) m.box(f, h.at + 3.11, h.at + 3.29, MID + 0.06, MID + 0.24, R - 0.2, R + 0.56, WHITE);
}

const WINGS = [[3.8, 6.1, 2.6], [3.1, 6.05, 2.6], [3.8, 6.1, 2.6], [3.8, 6.1, 2.6]]; // the flat-roofed rooms built on behind: from, to, how far out
function behind(m, h, i) {
  const f = F, B = f.back(0, 0), d = h.drop, back = RIDGE + d - 0.41 * 4.03 - 0.2, u = (s) => -(h.at + s), at = h.at, end = h.last ? END : at + W, some = m.level > 0.5, head = m.level < 1 ? back + 0.15 : back, base = 4.0 + d * 0.5, low = 7.05 + d;
  const wide = light(u(2.8), u(0.9), 8.2 + d, back - 0.1, { split: [1 / 3, 2 / 3] }, { deep: 0.04 }), two = light(u(5.5), u(4.2), 8.2 + d, back - 0.1, { split: [0.5] }, { deep: 0.04 }), [w0, w1, out] = [WINGS[i][0] + at, WINGS[i][1] + at, WINGS[i][2]], kitchen = light(u(2.7), u(1.2), base + 1.1, base + 2.2, { split: [0.5] }, { deep: 0.08, sill: true });
  plain(m, B, { u0: -end, u1: -at, o: -BACK, y0: low, top: [[-end, head], [-at, head]], look: BACKHUNG, holes: [wide, two] }); plain(m, B, { u0: -end, u1: -at, o: -BACK, y0: BASE, top: [[-end, low], [-at, low]], look: PALE, holes: [kitchen] });
  if (some) for (const w of [wide, two]) m.box(B, w.u0 - 0.04, w.u1 + 0.04, 7.28, 7.38, w.y0 - 0.05, w.y0, WHITE, { under: true });
  const O = 7.3 + out, top = 7.25 + d, L = f.across(w0, 0, -1), R = f.across(w1, 0, 1), c = -(w0 + w1) / 2; plain(m, B, { u0: -w1, u1: -w0, o: O, y0: BASE, top: [[-w1, top], [-w0, top]], look: RENDER, holes: [light(c - 0.45, c + 0.45, top - 1.5, top - 0.55, { split: [0.5] }, { deep: 0.08, sill: true })] });
  m.wall(L, { u0: -O, u1: BACK, y0: BASE, top: [[-O, top], [BACK, top]], look: RENDER }); m.wall(R, { u0: 7.3, u1: O, y0: BASE, top: [[7.3, top], [O, top]], look: RENDER });
  m.box(f, w0 - 0.06, w1 + 0.06, -O - 0.08, BACK, top - (m.level < 1 ? 0.1 : 0.02), top + 0.16, WHITE, { under: true, back: true }); m.flat(f, [[w0, -O, top + 0.165], [w1, -O, top + 0.165], [w1, BACK, top + 0.165], [w0, BACK, top + 0.165]], [0, 0, 1], FELT);
  if (some && i === 1) for (const p of [0.6, 1.5, 2.4]) m.box(f, w0 + p - 0.3, w0 + p + 0.3, -O + 0.4, BACK - 0.3, top + 0.15, top + 0.22, STEEL); // its strips of roof light
  // the ends: number 1's of stone, slates and white boards from the ground up (P1540); number 4's of stone to the top, with one small window
  const roofline = (sign, y, u0 = 0) => [[0, EAVE + d + 0.55 * FALL], [MID, RIDGE + d - 0.02], [BACK, back + 0.1]].map(([o, v]) => [sign * o + u0, Math.max(v, y)]).sort((p, q) => p[0] - q[0]);
  if (h.first) {
    const g = f.across(0, 0, -1), win = light(-4.2, -1.2, 6.7, 8.0, { split: [0.36, 0.7] }, { deep: 0.04 }), flat = (y) => [[BACK, y], [0, y]], wall = { u0: BACK, u1: 0, o: 0.02 };
    if (m.level > 2) ashlar(m, g, { ...wall, y0: BASE, top: flat(6.72), holes: [] }, masonry(h)); else m.wall(g, { ...wall, y0: BASE, top: flat(6.72), look: GRANITE });
    plain(m, g, { ...wall, y0: 6.7, top: flat(9.0), look: BACKHUNG, holes: [win] }); m.wall(g, { ...wall, o: 0.04, y0: 9.0, top: roofline(1, 9.0), look: RENDER }); if (some) { m.box(g, -4.26, -1.14, 0, 0.09, 6.64, 6.71, WHITE, { under: true }); m.box(g, BACK, 0, 0, 0.06, 8.97, 9.05, WHITE, { under: true }); }
  }
  if (h.last) { const g = f.across(END, 0, 1), wall = { u0: 0, u1: 7.3, y0: BASE, top: roofline(-1, 0), holes: [light(3.35, 3.85, 11.05, 11.6, { split: [] }, { deep: 0.1 })] }; if (m.level > 2) ashlar(m, g, wall, { ...masonry(h), swell: 0, seed: 9 }); else plain(m, g, { ...wall, look: GRANITE }); }
}

// The pavement: concrete, wide at the west end and narrow half way, behind a kerb of rough granite blocks.
function pavement(m, h) {
  const f = F, a0 = h.first ? -0.6 : h.at, b0 = h.last ? END : h.at + W, n = m.level > 1 ? Math.round((b0 - a0) / 0.62) : 3, at = (i) => a0 + ((b0 - a0) * i) / n;
  for (let i = 0; i < n; i++) {
    const a = at(i), b = at(i + 1), p = street(a), q = street(b), P = kerb(a), Q = kerb(b), k = 0.2; m.flat(f, [[a, -0.05, p + 0.02], [b, -0.05, q + 0.02], [b, Q - k + 0.01, q - 0.03], [a, P - k + 0.01, p - 0.03]], [0, 0, 1], { ...PAVING, whole: true });
    const look = KERBS[(i * 7 + h.no) % 4], t = 0.85 + 0.25 * chance(i * 3.3 + h.seed), tone = { ...look, color: look.color.map((v) => v * t) };
    if (m.level > 2) { const s = F.at(a, P, 0), e = F.at(b, Q, 0), g = new Frame(s[0], s[2], e[0] - s[0], e[2] - s[2]), L = Math.hypot(b - a, Q - P), lift = (v) => p + ((q - p) * v[0]) / L; block(m, g, 0.006, L - 0.006, -k, 0.02 * chance(i * 5.1) - 0.01, -0.3, -0.015 + 0.015 * chance(i * 2.7), tone, { c: 0.022, way: (v) => [v[0], v[1], v[2] + lift(v)] }); m.flat(f, [[a, P - k, p - 0.05], [b, Q - k, q - 0.05], [b, Q - 0.02, q - 0.05], [a, P - 0.02, p - 0.05]], [0, 0, 1], POINTING); m.flat(f, [[a, P - 0.02, p - 0.3], [b, Q - 0.02, q - 0.3], [b, Q - 0.02, q - 0.05], [a, P - 0.02, p - 0.05]], [0, 1, 0], POINTING); continue; }
    m.flat(f, [[a, P - k, p - 0.03], [b, Q - k, q - 0.03], [b, Q, q - 0.03], [a, P, p - 0.03]], [0, 0, 1], tone); m.flat(f, [[a, P, p - 0.35], [b, Q, q - 0.35], [b, Q, q - 0.03], [a, P, p - 0.03]], [0, 1, 0], tone);
  }
}

export { BACK, BACKHUNG, BASE, BLACK, BRASS, DARK, EAVE, EDGE, FALL, FELT, FLARE, FOOT, GAP, GRANITE, HANG, HUNG, LEAD, MID, PALE, PIERS, POINTING, RENDER, RIDGE, SHADES, SLATE, SOFFIT, STEEL, WHITE }; // for the three houses further on (porthcressagreen.js)
const made = (h, i) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); front(m, h); roof(m, h); behind(m, h, i); pavement(m, h); };
export const PORTHCRESSA_VIEW = Object.fromEntries(HOUSES.map((h, i) => [h.id, made(h, i)]));
