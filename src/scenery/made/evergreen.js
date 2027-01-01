// Evergreen Cottage (992434311) and Pelistry Cottage (992434312), Hugh Town: the west end of the painted terrace, in the same frame (paintedterrace.js: u along the front, o out to the road, heights above mean
// sea level). Evergreen is as in P1406, its plaster off and its garden full: bare granite under timber lintels, grey sashes, a telephone box, a hairy palm, a tower of echium. In P321 (2016) it was still yellow.
// Pelistry is as in P1374: white, lace behind the sashes, ice plants in flower over its wall. P321 looks along the row, P1139 has it from the Parade. Four cameras were solved together with the windows of the
// three houses already made and the laser survey's roofs: everything marked falls within about 2 pixels, P1406 within 3. Evergreen's width is the map's and the survey's (its one photograph alone says 0.7 m less).
// Judged: everything behind (shapes from the survey, openings made up but for two upstairs), what the palm and the driftwood hide, the raised yard's paving, all below the top of Pelistry's flowers, rooms.
import OWN from './own.gen.js';
import { plant } from '../garden.js';
import { PAINTS, block, boulder, chance, cobble, gutter, tub } from '../kit.js';
import { boulderWall } from '../drywall.js';
import { Frame, Maker, lin } from '../parts.js';
import { POINTING, granite, lichen, slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';
import { F, pot, sash, stack } from './paintedterrace.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const LEFT = -28.5, JOIN = -19.2, RIGHT = -9.65, FOOT = 3.4, MID = -2.17, RIDGE = 10.1, HIGH = 8.37, LOW = 8.08; // HIGH and LOW: where the roofs meet the walls, Evergreen's and Pelistry's
const WHITEWALL = of('render', 0xf0f1ee), WHITE = gloss(0xf3f3f0), SILL = of('slate', 0x55585c), GREY = gloss(0x53555a, 'grey'), DARK = gloss(0x2a2b30, 'black'), BOX = gloss(0x3a3b3f, 'black'), PIPE = gloss(0x55585b, 'grey'), ZINC = gloss(0x8d8f8e, 'grey');
const STONE = { tones: [0xc4b49e, 0xb5a48d, 0xd0c1ac, 0xad967c, 0xc0a686, 0xc9b6a1, 0xb08d72, 0xccae88, 0xbbab98, 0xc59d7b].map(lin), look: of('coursed', 0xc4ab8c), mortar: of('concrete', 0xb39a77), high: [0.23, 0.39], long: [0.3, 0.8], rag: 0.03, joint: 0.011, vary: 0.17, swell: 0.013, split: 0.2, rough: 0.016, seed: 5 };
const BIG = [0xc6b199, 0xbba58b, 0xcab8a2].map((c) => of('concrete', c)), BEAM = of('boards', 0x2b211b), LEAD = of('render', 0x56645d), BACKS = of('render', 0xb7ad9a), FELT = of('concrete', 0x77787a), SLATE = of('slate', 0x4d4a47);
const ROCKS = [0x8a7a64, 0x7a6b56, 0x968670, 0x6d6252, 0x84735a].map((c) => of('concrete', c)), EARTH = of('concrete', 0x4b4033), PATH = of('concrete', 0xb3a18d), YARD = of('concrete', 0x9d9384), TEAK = gloss(0x4a2a22, 'varnish'), CANE = [0x9a8163, 0x8a7154, 0xa88e6e].map((c) => of('boards', c)), CUSHION = of('render', 0x857f84), RED = gloss(0xc00d14, 'red');
const at = (u, o) => { const [x, , z] = F.at(u, o, 0); return [x, z]; }, turn = (a, b) => Math.atan2(F.t[1] * a + F.n[1] * b, F.t[0] * a + F.n[0] * b);
const facing = (u, o, a) => { const [x, z] = at(u, o), c = Math.cos(a), s = Math.sin(a); return new Frame(x, z, F.t[0] * c + F.n[0] * s, F.t[1] * c + F.n[1] * s); }; // a frame of its own for a thing that stands at u, o; a: how far its front turns from the road towards the west

// Evergreen's old roof has sunk in the middle, most at the ridge.
const SAG = { __proto__: F, at: (u, o, y) => F.at(u, o, y - 0.14 * Math.sin((Math.PI * Math.min(JOIN - LEFT, Math.max(0, u - LEFT))) / (JOIN - LEFT)) * Math.max(0, 1 - Math.abs(o - MID) / (0.2 - MID))) };

// The front slope of plain tiles, hung one by one, over a roof of the usual sort.
function tiled(m, f, u0, u1, eave, { strips, cover, tiles, spout, back, lift = 0.012, ...skin }) {
  const fall = (RIDGE - eave) / -MID, step = (u1 - u0) / strips; if (!strips) m.roof(f, { u0, u1, mid: MID, ridge: RIDGE, front: [0, eave], back, cover, eaves: 0.2, gutter: false, tiles });
  else for (let i = 0; i < strips; i++) { // the kit's roof is straight; this one bends with its frame
    const a = u0 + ((u1 - u0) * i) / strips, b = u0 + ((u1 - u0) * (i + 1)) / strips, low = eave - fall * 0.2, [ob, yb] = back, k = (RIDGE - yb) / (MID - ob), bar = (o0, y0, o1, y1) => [[a, o0, y0], [b, o0, y0], [b, o1, y1], [a, o1, y1]];
    m.flat(f, bar(0.2, low + 0.04, MID, RIDGE + 0.04), [0, fall, 1], cover); m.flat(f, bar(ob, yb + 0.04, MID, RIDGE + 0.04), [0, -k, 1], cover); if (m.level > 0) { m.flat(f, bar(0, eave - 0.06, 0.2, low - 0.02), [0, 0, -1], of('boards', 0x3a3530)); m.flat(f, bar(0.2, low - 0.02, 0.2, low + 0.04), [0, 1, 0], cover); }
    if (m.level > 1) block(m, f, a, b, MID - 0.11, MID + 0.11, RIDGE - 0.03, RIDGE + 0.1, tiles, { back: true, c: 0.01, way: ([u, o, y]) => [u, o, y - Math.abs(o - MID) * 0.7] });
  }
  if (m.level > 2) gutter(m, F, u0, u1, 0.2, eave - fall * 0.2 + 0.02, spout); else if (m.level > 1) m.box(F, u0, u1, 0.2, 0.31, eave - fall * 0.2 - 0.05, eave - fall * 0.2 + 0.07, spout, { under: true, back: true });
  if (m.level > 1) slated(m, f, { left: () => u0, right: () => u1, top: [MID, RIDGE + 0.05 + lift], foot: [0.25, eave - fall * 0.25 + 0.05 + lift], wide: 0.19, gauge: 0.1, thick: 0.02, backed: !strips, ...skin });
}
// Plain shapes behind: a block under felt; a slope from one line down to another; a gabled wing whose ridge runs away from the front.
const wallAt = (m, f, u0, u1, o, top, look, holes) => m.wall(f, { u0, u1, o, y0: FOOT, top, look, holes });
const turned = (holes) => holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })), B = F.back(0, 0);
function flatBlock(m, u0, u1, o0, o1, h, look, holes = []) {
  wallAt(m, B, -u1, -u0, -o0, [[-u1, h], [-u0, h]], look, turned(holes)); wallAt(m, F.across(u0, 0, -1), o0, o1, 0, [[o0, h], [o1, h]], look); wallAt(m, F.across(u1, 0, 1), -o1, -o0, 0, [[-o1, h], [-o0, h]], look);
  m.flat(F, [[u0, o0, h], [u1, o0, h], [u1, o1, h], [u0, o1, h]], [0, 0, 1], FELT); if (m.level > 0) m.box(F, u0 - 0.04, u1 + 0.04, o0 - 0.05, o0 + 0.03, h - 0.14, h + 0.05, WHITE, { under: true, back: true });
}
function lean(m, u0, u1, oa, ya, ob, yb, look, holes = []) {
  wallAt(m, B, -u1, -u0, -ob, [[-u1, yb], [-u0, yb]], look, turned(holes)); wallAt(m, F.across(u0, 0, -1), ob, oa, 0, [[ob, yb], [oa, ya]], look); wallAt(m, F.across(u1, 0, 1), -oa, -ob, 0, [[-oa, ya], [-ob, yb]], look);
  const k = (ya - yb) / (oa - ob), e = 0.14; m.flat(F, [[u0, oa, ya + 0.05], [u1, oa, ya + 0.05], [u1, ob - e, yb + 0.05 - k * e], [u0, ob - e, yb + 0.05 - k * e]], [0, -k, 1], SLATE); if (m.level > 0) m.box(F, u0, u1, ob - e - 0.1, ob - e, yb - k * e - 0.06, yb - k * e + 0.05, PIPE, { under: true, back: true });
}
function gabled(m, u0, u1, o0, o1, eaves, ridge, mid, look, holes = []) {
  wallAt(m, B, -u1, -u0, -o0, [[-u1, eaves[1]], [-mid, ridge], [-u0, eaves[0]]], look, turned(holes)); wallAt(m, F.across(u0, 0, -1), o0, o1, 0, [[o0, eaves[0]], [o1, eaves[0]]], look); wallAt(m, F.across(u1, 0, 1), -o1, -o0, 0, [[-o1, eaves[1]], [-o0, eaves[1]]], look);
  for (const [u, y] of [[u0, eaves[0]], [u1, eaves[1]]]) { const k = (ridge - y) / Math.abs(u - mid), s = Math.sign(u - mid), e = u + s * 0.15; m.flat(F, [[mid, o0 - 0.1, ridge + 0.05], [mid, o1, ridge + 0.05], [e, o1, y + 0.05 - k * 0.15], [e, o0 - 0.1, y + 0.05 - k * 0.15]], [s * k, 0, 1], SLATE); }
}
const pane = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: 'pair', make: 'casement', paint: WHITE, deep: 0.08, ajar: false, sill: false, ...more }), back = (u0, u1, y0) => pane(u0, u1, y0, y0 + 2, { style: 'door', leaf: 'half' });
const seg = (a, b) => { const p = F.at(...a, 0), q = F.at(...b, 0), d = [q[0] - p[0], q[2] - p[2]], L = Math.hypot(...d); return [new Frame(p[0], p[2], d[0], d[1]), L]; };
// A garden wall of field stones along a line of [u, o], its outer face to the road.
function gardenWall(m, line, foot, top, seed) {
  for (let i = 1; i < line.length; i++) { const [g, L] = seg(line[i - 1], line[i]); m.box(g, -0.06, L + 0.06, -0.16, 0.13, foot - 0.3, top - 0.06, of('rubble', 0x7d6d58), { back: true }); }
  boulderWall(m, F, line.map(([u, o]) => [u, o, foot - 0.05, top]), { looks: ROCKS, wide: 0.5, size: 0.3, seed });
}

function evergreen(m) {
  const fine = m.level > 1, near = m.level > 2, grid = { style: { split: [], grid: [4, 4] }, frame: 0.1, deep: 0.16, paint: GREY }, dark = { style: { split: [], grid: [4, 4], curtains: false } }, up = (a, b, more) => sash(a, b, 6.66, 7.92, 4, { ...grid, ...more }), door = { u0: -23.99, u1: -23.05, y0: 4.25, y1: 6.08 };
  const holes = [up(-26.07, -25.21, { ajar: 0, ...dark }), up(-23.92, -23.07, dark), up(-21.74, -20.85, { ajar: 0, ...dark }), sash(-26.12, -25.03, 4.84, 5.92, 4, { ...grid, ...dark }), sash(-21.7, -20.81, 5.0, 5.92, 4, { ...grid, ...dark }), { ...door, style: 'door', leaf: 'half', deep: 0.34, step: false, lock: 'left', paint: GREY, frame: GREY, sill: false }];
  // timber over the windows upstairs, long stones over those below, a stained board over the door
  const over = [[-26.3, -24.98], [-24.18, -22.8], [-21.95, -20.6]].map(([a, b]) => ({ u0: a, u1: b, y0: 7.92, y1: 8.1 })), long = [[-26.45, -24.85, 5.92, 6.22], [-21.95, -20.6, 5.92, 6.17], [-24.2, -22.86, 6.16, 6.42]];
  const wall = { u0: LEFT, u1: JOIN, y0: FOOT, top: [[LEFT, HIGH - 0.05], [JOIN, HIGH - 0.05]], holes }, skip = [...over, ...long.map(([u0, u1, y0, y1]) => ({ u0, u1, y0, y1 })), { u0: -24.1, u1: -22.95, y0: 6.08, y1: 6.16 }]; granite(m, F, wall, 'coursed', { ...STONE, skip });
  if (fine) { for (const b of over) m.box(F, b.u0, b.u1, -0.14, 0.012, b.y0, b.y1, BEAM, { under: true }); long.forEach(([a, b, y0, y1], i) => block(m, F, a + 0.01, b - 0.01, -0.15, 0.03, y0 + 0.006, y1 - 0.006, BIG[i], { c: 0.02 })); m.box(F, -24.1, -22.95, -0.3, 0.008, 6.08, 6.16, of('boards', 0x5d2f20), { under: true }); }
  // old plain tiles, dark with moss to the west, grey and orange above
  const grown = lichen({ ridge: 0.4, all: 0.07, long: JOIN - LEFT, seed: 4 });
  tiled(m, SAG, LEFT, JOIN, HIGH, { strips: m.level > 1 ? 9 : 1,  back: [-3.95, RIDGE - 1.78 * 0.797], cover: of('slate', 0x5c5049), tiles: of('concrete', 0x6a5f54), spout: ZINC, grown, slate: [0x655850, 0x574b44, 0x70635b, 0x4f4238, 0x7a6e66], growth: [0x8c6236, 0x7d6c5c, 0x946c3e, 0x796857], seed: 7 });
  if (near) for (let i = 0; i < 150; i++) { // cushions of moss lodged on it, thickest at the west end
    const q = chance(i * 3.3 + 2), u = LEFT + 0.25 + (JOIN - LEFT - 0.5) * (i % 2 ? q : q * q), o = 0.1 - 2.1 * chance(i * 5.1 + 1), y = RIDGE - (o - MID) * 0.797 + 0.08, r = 0.022 + 0.045 * chance(i * 7.7) ** 2, [x, h, z] = SAG.at(u, o, y); m.mesh.lathe({ x, z, sides: 6, rings: [[r * 1.15, h - 0.04], [r, h + r * 0.35], [r * 0.5, h + r * 0.75], [0.001, h + r * 0.85]], ...of('render', [0x3b2f24, 0x4a3a2b, 0x33291f][i % 3]) });
  }
  if (m.level > 0) m.flat(F, [[JOIN, 0.2, LOW - 0.2 * 0.931], [JOIN, 0.2, HIGH - 0.2 * 0.797 + 0.06], [JOIN, MID, RIDGE + 0.06], [JOIN, MID, RIDGE]], [1, 0, 0], LEAD); // the step down to Pelistry's roof
  if (fine) { m.box(F, LEFT, LEFT + 0.14, MID, MID + 0.1, RIDGE, RIDGE + 0.1, BACKS); block(m, F, LEFT, LEFT + 0.13, 0, 1, 0.03, 0.12, of('concrete', 0xb5aa98), { way: ([u, s, y]) => [u, MID + s * (0.2 - MID), RIDGE - 0.797 * s * (0.2 - MID) + y] }); } // mortar where it meets the cream house
  stack(m, -19.48, -18.68, -3.35, -2.4, { band: 10.98, top: 11.2, look: of('concrete', 0x7a6852), inn: 0.1, rise: 0.22 }); if (m.level > 0) pot(m, -19.08, -2.85, 11.4, 0.36, 0.13, of('concrete', 0x95402a));
  if (fine) m.pipe(F, JOIN - 0.13, 0, 4.0, 8.12, PIPE);
  // behind: two storeys under felt, a low slope beyond, and a gabled wing beside them
  flatBlock(m, LEFT, -22.3, -7.35, -3.9, 8.62, BACKS, [pane(-27.4, -26.3, 7.3, 8.3), pane(-24.6, -23.5, 7.3, 8.3)]); lean(m, LEFT, -22.3, -7.35, 6.85, -11.2, 6.0, BACKS, [pane(-27, -25.8, 4.9, 5.7), back(-24.2, -23.3, 3.85)]); gabled(m, -22.3, -18.5, -13.6, -2.7, [8.62, 8.6], 9.45, -20.45, BACKS, [pane(-21, -19.9, 6.9, 7.9), pane(-21, -19.9, 4.7, 5.7)]);
  if (!fine) return;

  // on the wall: boxes of petunias, the house's sign, three plaques, a meter's cream door, a red letter box on a stone
  for (const [a, b, i] of [[-26.05, -25.12, 0], [-23.7, -22.92, 1], [-21.9, -20.7, 2]]) block(m, F, a - (i === 1 ? 0.18 : 0), b, 0.01, 0.23, 6.36, 6.56, BOX, { c: 0.004, way: ([u, o, y]) => [u, o * (y < 6.45 ? 0.86 : 1), y] });
  m.box(F, -22.81, -22.19, 0, 0.05, 5.85, 6.15, of('slate', 0x6c6d6a)); lettering(m, F, 'evergreen', { mid: -22.5, o: 0.056, y: 6.025, high: 0.052, wide: 0.51, look: WHITE }); lettering(m, F, 'guest house', { mid: -22.5, o: 0.056, y: 5.915, high: 0.052, wide: 0.335, look: WHITE });
  for (const [u, back, mark] of [[-22.33, 0xeeeeea, 0xb9788c], [-22.17, 0x1f2a73, 0xd98a98], [-22.01, 0xc4261c, 0xf0e6da]]) { m.box(F, u, u + 0.135, 0, 0.04, 5.43, 5.64, gloss(back)); const c = u + 0.0675, R = 0.04; if (near) { m.flat(F, Array.from({ length: 10 }, (_, i) => [c + R * Math.cos(i * 0.628), 0.044, 5.56 + R * 1.1 * Math.sin(i * 0.628)]), [0, 1, 0], gloss(mark)); m.box(F, c - 0.035, c + 0.035, 0.02, 0.043, 5.465, 5.478, gloss(mark)); } }
  m.box(F, -27.46, -27.12, 0, 0.1, 5.36, 5.95, gloss(0xcdbba0, 'cream')); m.box(F, -22.56, -21.98, 0.08, 0.5, 4.3, 4.62, BIG[1]); // and what the letter box stands on
  block(m, F, -22.44, -22.08, 0.16, 0.42, 4.62, 5.06, RED, { c: 0.02, back: true }); block(m, F, -22.47, -22.05, 0.13, 0.46, 5.0, 5.13, RED, { c: 0.05, back: true }); m.box(F, -22.38, -22.14, 0.42, 0.432, 4.93, 4.955, of('concrete', 0x140a0a)); m.box(F, -22.37, -22.15, 0.42, 0.428, 4.7, 4.86, gloss(0xa80b12, 'red'));
}

// A garden chair of cane with grey cushions, `size` 1; looks to +o of its own frame. wide: a seat for two.
function chair(m, u, o, y, a, wide = 0.66) {
  const g = facing(u, o, a), w = wide / 2, near = m.level > 2, L = (i) => CANE[i % 3], box = (p, q, r, s, lo, hi, look, c, way) => block(m, g, p, q, r, s, y + lo, y + hi, look, { back: true, c, way });
  if (!near) { box(-w, w, -0.33, 0.32, 0.05, 0.38, L(0)); box(-w, w, -0.4, -0.27, 0.05, 0.92, L(1)); for (const s of [-1, 1]) box(s * w - 0.05, s * w + 0.05, -0.3, 0.32, 0.05, 0.62, L(0)); m.box(g, -w + 0.06, w - 0.06, -0.26, 0.33, y + 0.38, y + 0.47, CUSHION); return; }
  const lie = ([p, q, h]) => [p * (1 - 0.06 * (h - y - 0.4)), q - 0.16 * Math.max(0, h - y - 0.45), h]; // the back leans
  for (let i = 0; i < 11; i++) { const h = 0.06 + i * 0.03; box(-w, w, -0.33, 0.32, h, h + 0.027, L(i), 0.006); } // rounds of cane below the seat
  for (let i = 0; i < 19; i++) { const h = 0.39 + i * 0.029, t = Math.max(0, (i - 13) / 6), n = w * Math.sqrt(1 - 0.55 * t * t); box(-n, n, -0.4, -0.31, h, h + 0.026, L(i * 2), 0.008, lie); }
  for (const s of [-1, 1]) { for (let i = 0; i < 8; i++) { const h = 0.39 + i * 0.029, e = 0.33 - 0.03 * Math.max(0, i - 5); box(s * w - 0.035, s * w + 0.035, -0.35, e, h, h + 0.026, L(i + s + 1), 0.008); } const P = [[s * w, -0.4, 0.78], [s * (w + 0.01), -0.3, 0.66], [s * (w + 0.015), 0.1, 0.635], [s * (w + 0.01), 0.33, 0.6], [s * w, 0.36, 0.45], [s * w, 0.34, 0.05]]; for (let i = 1; i < P.length; i++) m.mesh.bar(g.at(P[i - 1][0], P[i - 1][1], y + P[i - 1][2]), g.at(P[i][0], P[i][1], y + P[i][2]), 0.036, L(i), 7); }
  for (let k = 0, n = wide > 1 ? 2 : 1; k < n; k++) { const a0 = -w + 0.05 + ((2 * w - 0.1) * k) / n, a1 = a0 + (2 * w - 0.1) / n; box(a0 + 0.006, a1 - 0.006, -0.29, 0.34, 0.385, 0.485, CUSHION, 0.035); box(a0 + 0.02, a1 - 0.02, -0.33, -0.2, 0.47, 0.96, of('render', 0x8e888c), 0.05, lie); }
}

const TERRACE = 4.45, WAY = 4.18, WEST = [[-28.35, 4.3], [-25.6, 4.32], [-23.5, 4.3]], EAST = [[-22.3, 4.3], [-20.6, 4.2], [-19.1, 4.15]];
function evergreenGarden(m) {
  if (m.level === 0) return; const fine = m.level > 1, near = m.level > 2, T = TERRACE, level = (u0, u1, o0, o1, y, look) => m.flat(F, [[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, 1], look), side = (u, o0, o1, s, lo, hi, look) => m.flat(F, [[u, o0, lo], [u, o1, lo], [u, o1, hi], [u, o0, hi]], [s, 0, 0], look);
  level(LEFT, -23.5, 0, 4.2, T, YARD); level(-22.55, JOIN + 0.1, 0, 4.1, T, YARD); level(-23.5, -22.55, -0.3, 4.6, WAY, PATH); side(-23.5, 0, 4.3, 1, 3.7, T, EARTH); side(-22.55, 0, 4.3, -1, 3.7, T, EARTH); side(JOIN + 0.1, 0, 4.1, 1, 3.6, T, of('rubble', 0x8a7a66)); m.flat(F, [[-23.5, 4.6, WAY], [-22.4, 4.6, WAY], [-22.4, 5.3, 4.0], [-23.5, 5.3, 4.0]], [0, 0.2, 1], PATH);
  gardenWall(m, WEST, 3.95, 4.92, 3); gardenWall(m, EAST, 3.95, 4.74, 8);
  // the post at the gateway; a low fence of grey boards down the left of the path
  block(m, F, -22.42, -22.24, 4.28, 4.46, 3.8, 5.25, DARK, { back: true, c: 0.008 });
  const fence = [[-22.98, 1.45, 4.86], [-23.06, 2.7, 4.98], [-23.34, 4.05, 5.04]]; for (const [u, o, y] of fence) block(m, F, u - 0.06, u + 0.06, o - 0.06, o + 0.06, 4.0, y, DARK, { back: true, c: 0.006 });
  for (let i = 1; i < 3; i++) { const [a, b] = [fence[i - 1], fence[i]], [g, L] = seg(a, b), y = (u, h) => a[2] + ((b[2] - a[2]) * u) / L + h; for (const [lo, hi, w] of fine ? [[-0.1, -0.02, 0.05], [-0.5, -0.43, 0.025]] : [[-0.5, -0.02, 0.02]]) block(m, g, 0, L, -w, w, lo, hi, DARK, { back: true, c: 0.005, way: ([u, o, h]) => [u, o, y(u, h)] }); if (near) for (let u = 0.14; u < L - 0.08; u += 0.16) block(m, g, u - 0.02, u + 0.02, -0.018, 0.018, -0.56, -0.08, DARK, { back: true, c: 0.003, way: ([p, o, h]) => [p, o, y(p, h)] }); }
  // the trunks: a windmill palm in its coat of old leaf bases, a cabbage palm that forks twice; heads are plants
  const hair = of('render', 0x2c211b), xz = at(-25.62, 3.4); m.mesh.lathe({ x: xz[0], z: xz[1], sides: near ? 14 : 7, rings: [[0.21, 4.2], [0.185, 4.8], [0.185, 6.2], [0.2, 7.3], [0.14, 8.0]], ...hair });
  if (fine) for (let i = 0, n = near ? 900 : 140; i < n; i++) { const a = i * 2.39996, y = 4.5 + (3.5 * i) / n, c = Math.cos(a), s = Math.sin(a), q = chance(i * 3.1), pale = i % 13 === 0, l = (0.07 + 0.1 * q) * (pale ? 0.5 : 1), w = near ? (pale ? 0.01 : 0.018) : 0.04, r = 0.185, look = of('render', pale ? 0xa89a86 : [0x45372c, 0x33271f, 0x55473a, 0x241b16][i % 4]); m.mesh.blade([[xz[0] + c * r - s * w, y, xz[1] + s * r + c * w], [xz[0] + c * r + s * w, y, xz[1] + s * r - c * w], [xz[0] + c * (r + 0.035 + 0.04 * q) + s * 0.05, y + (q > 0.6 ? -l : l * 0.4), xz[1] + s * (r + 0.035 + 0.04 * q) - c * 0.05]], [c, 0.2, s], look); }
  const bark = of('render', 0x5d5044), limb = (p, q, r, n = 9) => m.mesh.bar(F.at(...p), F.at(...q), r, bark, near ? n : 5); limb([-21.91, 3.3, 4.3], [-21.88, 3.3, 5.7], 0.11); limb([-21.88, 3.3, 5.7], [-21.93, 3.3, 6.65], 0.11); const forks = [[-22.1, 3.35, 7.75], [-20.45, 3.3, 7.95], [-22.65, 3.1, 8.05], [-21.45, 2.9, 8.2], [-21.85, 3.8, 8.1]], knees = [[-22.15, 3.32, 7.1], [-21.3, 3.3, 7.2]];
  if (fine) { for (const k of knees) limb([-21.93, 3.3, 6.58], k, 0.08, 7); forks.forEach((h, i) => limb(knees[i === 1 || i === 3 ? 1 : 0], [h[0], h[1], h[2] - 0.15], 0.06, 6)); } else limb([-21.97, 3.3, 6.6], [-21.65, 3.3, 7.7], 0.12);
  const heads = []; for (const [i, [u, o, y]] of forks.entries()) if (m.level > 0.5 || i < 2) { heads.push(['crown', ...at(u, o), y, fine ? 1.75 : 1.5, i * 1.9, 0]); if (near || m.level === 1) heads.push(['saltcrown', ...at(u, o), y - 0.14, 1.45, i * 2.3 + 1, 0]); } plant(m.mesh, heads, m.level, true);
  windmill(m, -25.62, 3.4, 8.2);
  if (!fine) return;

  chair(m, -25.45, 0.85, T, 0.05); chair(m, -26.95, 0.7, T, -0.25); chair(m, -26.2, 3.35, T, -1.2, 0.74); chair(m, -26.7, 4.05, T, -0.9, 0.74); chair(m, -21.95, 1.45, T, -0.9); chair(m, -20.45, 0.55, T, 0, 1.3); chair(m, -19.65, 1.75, T, 1.35);
  round(m, -26.15, 0.85, T, 0.24, 0.62, of('boards', 0x9b8060)); oval(m, -21.05, 1.55, T, 0.72, 0.5);
  { const g = facing(-24.83, 2.3, 0.05), wood = (i) => of('boards', [0xd2c1b0, 0xc6b3a2, 0xdccdbd][i % 3]); for (let i = 0; i < 4; i++) block(m, g, -0.48 + i * 0.242, -0.485 + (i + 1) * 0.242, -0.3, 0.3, T + 0.47, T + 0.56, wood(i), { back: true, c: 0.008 }); for (const o of [-0.24, 0.2]) m.box(g, -0.44, 0.44, o, o + 0.05, T, T + 0.47, wood(1), { back: true }); m.box(g, -0.45, 0.45, -0.24, 0.25, T + 0.12, T + 0.17, wood(2), { back: true }); } // a low table of thick boards
  // a folding chair, red; the steeple of iron rods in its pot, for a rose
  { const g = facing(-21.45, 0.45, -0.3); for (const s of [-0.21, 0.21]) { m.mesh.bar(g.at(s, 0.2, T), g.at(s, -0.16, T + 0.86), 0.014, RED, 5); m.mesh.bar(g.at(s, -0.2, T), g.at(s, 0.18, T + 0.45), 0.014, RED, 5); } for (let i = 0; i < 4; i++) m.box(g, -0.2, 0.2, -0.16 + i * 0.09, -0.09 + i * 0.09, T + 0.44, T + 0.46, TEAK, { back: true }); for (let i = 0; i < 3; i++) m.box(g, -0.2, 0.2, -0.15 + 0.03 * (2 - i), -0.135 + 0.03 * (2 - i), T + 0.58 + i * 0.1, T + 0.65 + i * 0.1, TEAK, { back: true }); }
  tub(m, F, -24.8, 0.6, T, 0.42, of('concrete', 0x6a655e)); { const tip = [-24.8, 0.6, 6.34], feet = [[-0.18, -0.16], [0.18, -0.16], [0.18, 0.16], [-0.18, 0.16]].map(([a, b]) => [-24.8 + a, 0.6 + b, T + 0.24]), on = (p, k) => p.map((v, i) => v + (tip[i] - v) * k); for (const p of feet) m.mesh.bar(F.at(...p), F.at(...on(p, 0.97)), 0.012, DARK, 5); for (const k of [0.04, 0.22, 0.4, 0.58, 0.76]) for (let i = 0; i < 4; i++) m.mesh.bar(F.at(...on(feet[i], k)), F.at(...on(feet[(i + 1) % 4], k)), 0.008, DARK, 4); const [x, z] = at(-24.8, 0.6); m.mesh.lathe({ x, z, sides: 8, rings: [[0.01, 6.3], [0.03, 6.33], [0.03, 6.36], [0.001, 6.39]], ...DARK }); }
  tub(m, F, -21.78, 0.5, T, 0.34, gloss(0x54201c, 'brown')); m.box(F, -23.0, -22.62, 0.1, 0.4, 4.1, 4.5, BIG[0], { back: true });
  driftwood(m, -24.2, 2.45, T);
  // great stones that hold up the bed beside the path, and under the wall's end
  for (let i = 0; i < 6; i++) boulder(m, F, -22.5 + 0.05 * chance(i), 1.0 + i * 0.6, 4.08, [0.68, 0.34, 0.44 + 0.1 * chance(i * 3)], Math.PI / 2 + 0.15 * (chance(i * 5) - 0.5), i * 3 + 2, { tones: [0xa8937a, 0x9a866e, 0xb39e86].map(lin), square: 0.5 });
}
function round(m, u, o, y, r, h, look) { const [x, z] = at(u, o), n = m.level > 2 ? 18 : 8; m.mesh.lathe({ x, z, sides: n, rings: [[0.001, y + h - 0.03], [r, y + h - 0.03], [r, y + h], [0.001, y + h]], ...look }); for (let i = 0; i < 3; i++) m.mesh.bar([x + Math.cos(i * 2.1) * r * 0.9, y, z + Math.sin(i * 2.1) * r * 0.9], [x - Math.cos(i * 2.1) * r * 0.5, y + h, z - Math.sin(i * 2.1) * r * 0.5], 0.014, look, 5); }
// An oval table of cane with a glass top, a pot of pinks on it.
function oval(m, u, o, y, a, b) {
  const n = m.level > 2 ? 22 : 10, ring = (k, h) => Array.from({ length: n }, (_, i) => [u + a * k * Math.cos((i * 6.2832) / n), o + b * k * Math.sin((i * 6.2832) / n), y + h]), band = (k0, h0, k1, h1, look) => { const p = ring(k0, h0), q = ring(k1, h1); for (let i = 0; i < n; i++) { const j = (i + 1) % n, c = Math.cos(((i + 0.5) * 6.2832) / n), s = Math.sin(((i + 0.5) * 6.2832) / n); m.flat(F, [p[i], p[j], q[j], q[i]], [c, s, k0 > k1 ? 0.5 : 0], look); } };
  for (let i = 0; i < 9; i++) band(0.62 + 0.012 * (i % 2), i * 0.068, 0.62 + 0.012 * (i % 2), (i + 1) * 0.068, CANE[i % 3]); for (let i = 0; i < 3; i++) band(1, 0.61 + i * 0.036, 1, 0.645 + i * 0.036, CANE[(i + 1) % 3]); m.flat(F, ring(1, 0.72), [0, 0, 1], gloss(0xb5b7b2, 'grey')); tub(m, F, u + 0.12, o - 0.1, y + 0.72, 0.2, WHITE);
}
// The head of a windmill palm: fans on stalks, a skirt of dead ones hanging round the trunk (P1406 shows little but the skirt).
function windmill(m, u, o, y) {
  const fine = m.level > 1, near = m.level > 2, [x, z] = at(u, o), green = [0x4b5f30, 0x5c7038, 0x3e5028], dead = [0x5d4838, 0x86705b, 0x463527, 0x9a866e];
  for (let i = 0, n = near ? 44 : fine ? 26 : m.level > 0.5 ? 22 : 7; i < n; i++) {
    const k = (i + 0.5) / n, old = k > 0.52, q = chance(i * 3.7), a = i * 2.39996, c = Math.cos(a), s = Math.sin(a), t = old ? 2.25 + 0.6 * ((k - 0.52) / 0.48) + 0.15 * q : 0.3 + 1.35 * (k / 0.52), stalk = old ? 0.34 + 0.22 * q : 0.6 + 0.2 * q, R = (fine ? 0.62 : 0.8) * (old ? 0.72 : 1), hub = [x + c * (0.12 + Math.sin(t) * stalk), y - (old ? 0.15 : 0) + Math.cos(t) * stalk, z + s * (0.12 + Math.sin(t) * stalk)];
    const look = of('render', (old ? dead : green)[i % (old ? 4 : 3)]), d = [c * Math.sin(t), Math.cos(t) - 0.15, s * Math.sin(t)], e = [-s, 0, c]; if (fine) m.mesh.bar([x + c * 0.08, y - (old ? 0.15 : 0), z + s * 0.08], hub, 0.011, of('render', old ? 0x6a5545 : 0x59693a), 4);
    for (let j = 0, f = near ? (old ? 11 : 15) : fine ? 7 : 3; j < f; j++) { const b = (j / (f - 1) - 0.5) * (old ? 1.15 : 3.6), L = R * (old && near ? 0.55 + 0.6 * chance(i * 5 + j) : 0.75 + 0.3 * chance(i * 5 + j)) * (1 - 0.1 * Math.abs(b)), w = (near ? (old ? 0.0085 : 0.022) : fine ? 0.05 : 0.16), C = Math.cos(b), S = Math.sin(b), v = [0, 1, 2].map((r) => d[r] * C + e[r] * S), p = [0, 1, 2].map((r) => e[r] * C - d[r] * S), mid = [0, 1, 2].map((r) => hub[r] + v[r] * L * 0.55), end = [hub[0] + v[0] * L, hub[1] + v[1] * L - (old ? 0.12 : 0.07), hub[2] + v[2] * L]; m.mesh.blade([hub, mid.map((h, r) => h + p[r] * w), end, mid.map((h, r) => h - p[r] * w)], [c * 0.5, 0.8, s * 0.5], old ? of('render', dead[(i * 3 + j) % 4]) : look, [0.75, 0.95, 1, 0.95]); }
  }
}
// A trunk from the sea set on end, rust red where its bark has gone, silver at its broken top, with a small notice on it.
function driftwood(m, u, o, y) {
  const near = m.level > 2, n = near ? 20 : 8, P = [[0, 0.17, 0], [0.5, 0.16, 0.02], [1.0, 0.17, 0.01], [1.25, 0.125, -0.02], [1.42, 0.075, -0.05], [1.62, 0.05, -0.03], [1.8, 0.055, -0.04], [2.05, 0.014, -0.02]], [X, Z] = at(u, o), ring = (i) => Array.from({ length: n }, (_, k) => { const [h, r, lean] = P[i], a = (k * 6.2832) / n, q = r * (0.82 + 0.36 * chance(k * 3.1 + i * 0.7)); return [X + F.t[0] * lean + Math.cos(a) * q, y + h + 0.05 * (chance(k + i * 5) - 0.5) * (i ? 1 : 0), Z + F.t[1] * lean + Math.sin(a) * q]; });
  for (let i = 1; i < P.length; i++) { const p = ring(i - 1), q = ring(i); for (let k = 0; k < n; k++) { const j = (k + 1) % n, grey = i > 4 || k % 9 === 1 || (i === 4 && k % 3 === 0); m.mesh.poly([p[k], q[k], q[j], p[j]], of('render', grey ? [0xa89f95, 0x8a827a, 0x6d655d][k % 3] : [0x8a4526, 0x773c22, 0x955233, 0x5f3424][(k * 3) % 4])); } }
  m.box(F, u - 0.1, u + 0.12, o + 0.16, o + 0.19, y + 0.95, y + 1.1, WHITE, { back: true });
}

// Variegated agaves, a dozen stiff blades edged with cream.
function agave(m, u, o, y, size) {
  const [x, z] = at(u, o); for (let i = 0, n = m.level > 2 ? 17 : 9; i < n; i++) { const a = i * 2.39996, k = i / n, t = 0.12 + 1.0 * k, L = size * (1.05 - 0.2 * k), c = Math.cos(a), s = Math.sin(a), at2 = (d, w) => [x + c * (0.04 + Math.sin(t) * L * d + 0.12 * d * d * k) - s * w, y + Math.cos(t) * L * d - 0.1 * d * d * k, z + s * (0.04 + Math.sin(t) * L * d + 0.12 * d * d * k) + c * w], W = size * 0.085, n3 = [-c * Math.cos(t), Math.sin(t) + 0.2, -s * Math.cos(t)];
    for (const [p, q, hex] of [[-1, -0.62, 0xb9ad62], [-0.62, 0.62, 0x5d7350], [0.62, 1, 0xb9ad62]]) { const w = (d) => W * [0.7, 1, 0.72, 0.05][d * 3]; for (let d = 0; d < 3; d++) m.mesh.blade([at2(d / 3, p * w(d / 3)), at2(d / 3, q * w(d / 3)), at2((d + 1) / 3, q * w((d + 1) / 3)), at2((d + 1) / 3, p * w((d + 1) / 3))], n3, of('render', hex)); } }
}

function pelistry(m) {
  const fine = m.level > 1, lace = (a, b, y0, y1, net = 'full') => sash(a, b, y0, y1, 3, { frame: 0.11, deep: 0.17, style: { net, curtains: false } });
  const holes = [lace(-17.23, -16.22, 6.57, 7.6), lace(-15.13, -14.1, 6.57, 7.6), lace(-13.15, -12.11, 6.57, 7.6), lace(-17.21, -16.2, 4.74, 5.79), lace(-13.12, -12.1, 4.76, 5.83, false), { u0: -15.07, u1: -14.18, y0: 4.12, y1: 5.93, style: 'door', leaf: 'slit', pane: [0.3, 0.82, 1.62], step: false, lock: 'right', paint: gloss(0x2b1d17, 'brown'), frame: WHITE, deep: 0.3, sill: false }];
  m.wall(F, { u0: JOIN, u1: RIGHT, y0: FOOT, top: [[JOIN, LOW], [RIGHT, LOW]], look: WHITEWALL, holes });
  tiled(m, F, JOIN, RIGHT, LOW, { back: [-4.05, RIDGE - 1.88 * 0.931], cover: of('slate', 0x4f4439), tiles: of('concrete', 0x5d4a3c), spout: WHITE, grown: () => 0.03, slate: [0x5d5044, 0x554839, 0x65584b, 0x4d4135], seed: 3 });
  // a second range behind under a roof of its own, and a wing at the east
  const BY = 8.52, E = -9.5; m.roof(F, { u0: -18.6, u1: RIGHT, mid: -6.8, ridge: 9.65, front: [-4.05, 8.48], back: [E, BY], cover: SLATE, eaves: 0.12, gutter: false, tiles: of('concrete', 0x5d4a3c) }); wallAt(m, B, -RIGHT, 18.6, -E, [[-RIGHT, BY], [18.6, BY]], WHITEWALL, turned([pane(-17.6, -16.8, 6.47, 7.81), pane(-14.85, -14.04, 6.76, 7.85), pane(-17.3, -16.2, 4.7, 5.8), back(-15.2, -14.3, 3.85)]));
  for (const [u, s] of [[-18.6, -1], [RIGHT, 1]]) { const g = F.across(u, 0, s), L = [[E, BY], [-6.8, 9.65], [-4.05, 8.48], [-3.6, 8.48]].map(([o, y]) => [-s * o, y]).sort((p, q) => p[0] - q[0]); wallAt(m, g, L[0][0], L[3][0], 0, L, WHITEWALL); }
  gabled(m, -13.2, -8.05, -13, -9.3, [8.55, 9.05], 9.95, -10, WHITEWALL, [pane(-11.4, -10.2, 7.0, 8.1)]); flatBlock(m, -13.2, -7.75, -18.9, -13, 7.95, WHITEWALL, [pane(-12.2, -11, 6.3, 7.3), pane(-9.8, -8.6, 6.3, 7.3), pane(-12.2, -11, 4.6, 5.6)]);
  if (!fine) return;
  for (const h of holes.slice(0, 3)) block(m, F, h.u0 - 0.1, h.u1 + 0.07, -0.17, 0.075, h.y0 - 0.04, h.y0, SILL, { c: 0.006 });
  m.pipe(F, RIGHT - 0.14, 0, 4.0, 7.84, WHITE);
  // its name on a glazed tile: blue letters, a stem of delphinium and small flowers
  const INK = gloss(0x6f86a8, 'blue'), LEAF = gloss(0x3f5148, 'green'), BLOOM = gloss(0x4a4f80, 'navy'); block(m, F, -14.09, -13.71, 0, 0.022, 5.545, 5.815, gloss(0xdfe4ec), { c: 0.006 }); lettering(m, F, 'pelistry', { mid: -13.875, o: 0.026, y: 5.735, high: 0.045, wide: 0.25, look: INK }); lettering(m, F, 'pelistry cottage', { mid: -13.86, o: 0.026, y: 5.66, high: 0.045, wide: 0.24, look: INK });
  if (m.level > 2) for (const [u, y, a, b, look] of [[-14.047, 5.72, 0.012, 0.06, BLOOM], [-14.06, 5.69, 0.008, 0.035, LEAF], [-14.03, 5.61, 0.018, 0.026, BLOOM], [-14.0, 5.6, 0.014, 0.03, LEAF], [-13.975, 5.615, 0.016, 0.02, LEAF], [-13.89, 5.635, 0.022, 0.008, BLOOM], [-13.86, 5.605, 0.018, 0.012, LEAF], [-13.8, 5.615, 0.018, 0.022, BLOOM]]) m.flat(F, Array.from({ length: 8 }, (_, i) => [u + a * Math.cos(i * 0.785), 0.0255, y + b * Math.sin(i * 0.785)]), [0, 1, 0], look);
}

const FLOOR = 4.06, TURN = [[-19.1, 4.15], [-17.2, 3.95], [-15.7, 2.85], [-14.65, 2.6]], FRONT = [[-13.9, 2.6], [-12, 2.65], [-9.75, 2.75]];
function pelistryGarden(m) {
  if (m.level === 0) return; const fine = m.level > 1, near = m.level > 2;
  m.flat(F, [[JOIN + 0.1, -0.3, FLOOR], [RIGHT, -0.3, FLOOR], [RIGHT, 2.7, FLOOR], [-15.7, 2.75, FLOOR], [-17.2, 3.9, FLOOR], [JOIN + 0.1, 4.1, FLOOR]], [0, 0, 1], YARD); m.flat(F, [[-14.75, 2.6, FLOOR], [-13.8, 2.6, FLOOR], [-13.8, 3.3, 3.98], [-14.75, 3.3, 3.98]], [0, 0.1, 1], PATH);
  gardenWall(m, TURN, 3.9, 4.78, 12); gardenWall(m, FRONT, 3.9, 4.6, 17); if (!fine) return;
  // the gate of dark pales, not quite shut
  const [g] = seg([-14.64, 2.55], [-13.96, 2.35]); for (let i = 0; i < 6; i++) block(m, g, 0.01 + i * 0.118, 0.1 + i * 0.118, 0, 0.02, FLOOR + 0.06, 4.9 + 0.05 * Math.sin((i / 5) * Math.PI), TEAK, { back: true, c: 0.004 }); for (const y of [4.25, 4.6]) m.box(g, 0, 0.7, -0.03, 0, y, y + 0.07, TEAK, { back: true }); cobble(m, F, -14.95, 2.5, 4.32, [0.55, 0.5, 1.0], 0.3, 5, ROCKS[2]); cobble(m, F, -13.68, 2.45, 4.3, [0.5, 0.45, 0.85], -0.2, 9, ROCKS[0]);
  // a teak table and two folding chairs with upright slats
  const fold = (u, o, a) => { const k = facing(u, o, a), y = FLOOR; for (const s of [-0.25, 0.25]) { m.box(k, s - 0.022, s + 0.022, -0.03, 0.03, y, y + 0.02, TEAK); m.mesh.bar(k.at(s, 0.26, y), k.at(s, -0.3, y + 0.98), 0.022, TEAK, 4); m.mesh.bar(k.at(s, -0.28, y), k.at(s, 0.24, y + 0.62), 0.022, TEAK, 4); m.box(k, s - 0.03, s + 0.03, -0.24, 0.28, y + 0.62, y + 0.645, TEAK, { back: true }); } const rail = (o1, y1, w) => m.mesh.bar(k.at(-0.27, o1, y + y1), k.at(0.27, o1, y + y1), w, TEAK, 4); rail(-0.3, 0.98, 0.032); rail(-0.05, 0.46, 0.022); for (let i = 0; i < 7; i++) { const p = -0.18 + i * 0.06; m.mesh.bar(k.at(p, -0.05, y + 0.46), k.at(p, -0.295, y + 0.97), 0.014, TEAK, 4); m.box(k, -0.24, 0.24, -0.16 + i * 0.062, -0.11 + i * 0.062, y + 0.43, y + 0.45, TEAK, { back: true, under: true }); } };
  fold(-17.55, 0.62, 0.1); fold(-16.75, 0.62, -0.05); { const k = facing(-18.3, 0.95, 0.1); for (let i = 0; i < 7; i++) m.box(k, -0.68, 0.68, -0.42 + i * 0.121, -0.31 + i * 0.121, FLOOR + 0.71, FLOOR + 0.74, TEAK, { under: true, back: true }); for (const s of [-1, 1]) for (const t of [-1, 1]) m.mesh.bar(k.at(s * 0.5, t * 0.34, FLOOR), k.at(s * 0.3, -t * 0.1, FLOOR + 0.71), 0.028, TEAK, 4); }
  agave(m, -19.95, 1.4, TERRACE, 1.15); agave(m, -19.45, 2.5, TERRACE, 0.8);
  if (near) for (let i = 0; i < 5; i++) cobble(m, F, -19.05 + i * 0.3, 0.1, FLOOR, [0.3, 0.24, 0.2], 0.2 * i, i * 3, ROCKS[i % 5]); // stones round the bed by the wall
}

const garden = (m, name, far) => { const rows = OWN.gardens[name]; if (m.level > 0) plant(m.mesh, m.level > 1 ? rows : rows.filter(([kind, , , , size], i) => far.test(kind) && size > 0.5 && (m.level > 0.5 || i % 3 === 0)), m.level); };
const by = (build) => (mesh, level) => build(new Maker(mesh, level));
export const EVERGREEN = {
  992434311: by((m) => { evergreen(m); evergreenGarden(m); garden(m, 'evergreen', /daisies|gloss|agap/); }), 992434312: by((m) => { pelistry(m); pelistryGarden(m); garden(m, 'pelistry', /ice|gloss|rugosa|tussock|daisies/); }),
};
