// Three houses between The Bank and the Garrison, St Mary's: the tall granite house built on to Anchor Cottage (OpenStreetMap 992434148), the white house up the slope behind the cottages' gardens (391471469) and the little slated hut before it (992434147).
// Read from P1359 (the granite house's front from below, its east half, close to), P197 and P1160 (its stack; the white house's garden front past the palms) and P444 (the white house from the harbour, small); cameras solved together with the laser survey.
// Not in any photograph, so judged: the granite house's west half below the eaves, its west and south sides and the flat-roofed part behind; the white house's back, the door of its south wing; of the hut all but its roof and the wall towards the street.
// A: u runs west along the granite house's front from the corner at Anchor Cottage, o out to the north. B: u runs north along the white house's garden front, o out to the east. Heights are metres over mean sea level.
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { between, built, gloss, hexes, of, xz } from '../kit/basics.js';
import { laidStack, plainPot } from '../kit/chimneys.js';
import { wire } from '../kit/fittings.js';
import { forkedPalm, leafMound } from '../kit/planting.js';
import { edgedFelt } from '../kit/roofs.js';
import { gabledBlock, gabledCross, hungSlates, laidFlank, laidWall } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const WHITE = gloss(0xf0f1ef), BLACK = gloss(0x242526, 'black'), SILL = of('concrete', 0x5d5b55), FELT = of('concrete', 0x6f7275);
const A = new Frame(160.9, -638.41, -0.9925, 0.1226), AL = 9.55, RIDGE = [-2.64, 14.0], GROUND = 6.9;
// Squared granite, brown and buff, flush in its pointing, with pale lichen; the sides no photograph shows are laid in larger stones
const STONE = { worn: { tones: hexes([0x7c756c, 0x837a6e, 0x746d65, 0x7c7366, 0x878074, 0x706a63, 0x857260, 0x7f7970]), mortar: of('concrete', 0x807564), far: of('coursed', 0x7e776c), high: [0.22, 0.38], long: [0.9, 2.0], slips: 0.35, joint: 0.01, out: 0.006, grow: 0.006, moss: 0, pale: 0.13, cell: 0.08, fit: true } }, UNSEEN = { worn: { ...STONE.worn, high: [0.28, 0.44], cell: 0.45 } };
const CEMENT = { look: of('render', 0x9a9080), stain: {} }, CAP = of('concrete', 0x8d8472);
const light = (u0, u1, y0, y1, seed) => casement(u0, u1, y0, y1, { split: [], grid: [1, 2] }, { seed, frame: 0.055, deep: 0.16 });

function granite(m) {
  const fine = m.level > 1, up = [[1.72, 2.58, 10.65, 11.42], [3.83, 4.68, 10.65, 11.42], [5.95, 6.8, 10.65, 11.42], [8.05, 8.9, 10.65, 11.42]], low = [[1.75, 2.6, 8.85, 9.68], [5.95, 6.8, 8.85, 9.68]];
  gabledBlock(m, A, { u0: 0, u1: AL, ridge: RIDGE, front: { o: 0, eave: [0.13, 11.73] }, back: { o: -5.25, eave: [-5.38, 11.85] }, foot: GROUND, over: [0.04, 0.08], cover: of('slate', 0x625c50), fascia: null, spout: of('concrete', 0x8f8b76), crest: of('concrete', 0x6f6857), seed: 5,
    slates: { slate: [0x716c62, 0x7c766a, 0x656158, 0x857e70], growth: [0x968c5c, 0x9f966f, 0x8a8258, 0xaaa48c], grown: lichen({ ridge: 0.15, all: 0.16, seed: 6 }), wide: 0.27, gauge: 0.18, vary: 0.24 },
    walls: { front: { ...STONE, holes: [...up, ...low].map((h, i) => light(...h, 7 + i)) }, left: STONE, right: { ...UNSEEN, holes: [light(-3.1, -2.2, 10.6, 11.5, 15)] }, back: { ...UNSEEN } } });
  m.box(A, -0.02, AL + 0.02, 0, 0.1, 11.47, 11.64, WHITE, { under: true }); m.box(A, 0, AL, RIDGE[0] - 0.07, RIDGE[0] + 0.07, RIDGE[1] - 0.12, RIDGE[1] + 0.03, of('concrete', 0x6f6857), { back: true }); // the deep white board under the gutter; a bed under the ridge tiles
  if (fine) for (const [a, b, y0, y1] of [...up, ...low]) { m.flat(A, [[b - 0.004, -0.15, y0], [b - 0.004, 0.03, y0], [b - 0.004, 0.03, y1], [b - 0.004, -0.15, y1]], [-1, 0, 0], WHITE); m.flat(A, [[a, -0.15, y1 - 0.004], [b, -0.15, y1 - 0.004], [b, 0.03, y1 - 0.004], [a, 0.03, y1 - 0.004]], [0, 0, -1], WHITE); m.box(A, b, b + 0.13, 0, 0.04, y0, y1 + 0.1, WHITE, { under: true }); m.box(A, a - 0.05, b + 0.13, 0, 0.04, y1, y1 + 0.11, WHITE, { under: true }); m.box(A, a - 0.06, b + 0.24, -0.02, 0.06, y0 - 0.06, y0, SILL, { under: true }); }
  // lead up the verge at Anchor Cottage, and the stack of two shafts in old cement that stands on that gable, a dark cowl on one pot
  if (fine) for (const [o, y] of [[0.1, 11.72]]) m.flat(A, [[-0.06, -2.0, 13.47], [-0.06, o, y], [-0.06, o, y - 0.13], [-0.06, -2.0, 13.34]], [-1, 0, 0], of('concrete', 0x7f93a3));
  const hood = { look: CAP, high: 0.16, hip: 0.1, over: 0.015 }; laidStack(m, A, { u0: -0.03, u1: 0.68, o0: -3.15, o1: -2.55, y0: 12.6, y1: 14.42 }, CEMENT, hood, [], CAP, 21); laidStack(m, A, { u0: 0.5, u1: 1.0, o0: -2.72, o1: -2.1, y0: 12.9, y1: 14.22 }, CEMENT, hood, [], CAP, 22); m.box(A, 0.4, 0.95, -3.75, -2.9, 12.6, 13.62, CEMENT.look, { back: true });
  plainPot(m, A, 0.33, -2.86, 14.56, { high: 0.3, look: of('concrete', 0x8c6a50), cowl: BLACK }); plainPot(m, A, 0.75, -2.4, 14.36, { high: 0.46, look: of('concrete', 0xa08a6c) });
  laidStack(m, A, { u0: 8.1, u1: 8.9, o0: -3.1, o1: -2.2, y0: 13.0, y1: 14.9 }, CEMENT, hood, [], CAP, 24); for (const o of [-2.9, -2.42]) plainPot(m, A, 8.5, o, 15.03, { high: 0.42, look: of('concrete', 0x94694e) });
  // the flat-roofed part behind
  const B2 = A.back(0, 0); laidWall(m, B2, { u0: -AL, u1: 0, o: 8.5, y0: GROUND, top: [[-AL, 10.35], [0, 10.35]] }, { look: of('render', 0xcfcabb), holes: [light(-8.3, -7.2, 8.9, 9.8, 31), light(-2.4, -1.3, 8.9, 9.8, 32), { u0: -5.3, u1: -4.4, y0: 7.9, y1: 9.9, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.08, sill: false, step: false }] }, 1, 33); for (const [u, w] of [[0, -1], [AL, 1]]) laidFlank(m, A, u, w, { o0: -8.5, o1: -5.2, y0: GROUND, top: 10.35 }, { look: of('render', 0xcfcabb) }, 35 + w); if (fine) edgedFelt(m, A, { u0: 0, u1: AL, o0: -8.5, o1: -5.25, y: 10.45, look: FELT, sides: [false, true, true, true] }); else m.box(A, 0, AL, -8.54, -5.2, 10.2, 10.45, FELT, { back: true });
  // two black cables down the front and a small lamp's box
  if (m.level > 2) { for (const line of [[[0.2, 0.02, 11.5], [0.21, 0.02, 10.4], [0.24, 0.02, 9.2]], [[0.05, 0.03, 11.35], [0.5, 0.03, 11.44], [1.5, 0.03, 11.47], [2.9, 0.03, 11.36], [3.55, 0.02, 11.2], [3.62, 0.02, 10.7], [3.82, 0.02, 10.3], [3.84, 0.02, 9.6]]]) wire(m, A, line, BLACK, 0.011); m.box(A, 0.36, 0.52, 0, 0.1, 11.14, 11.31, BLACK, { under: true }); wire(m, A, [[0.44, 0.05, 11.3], [0.38, 0.03, 11.45]], BLACK, 0.008); }
}

const B = new Frame(147.2, -610.3, 0.156, -0.9877), BL = 9.6, LIME = of('render', 0xf2f2ee), DULL = of('render', 0x919391);
const BROWN = { slate: [0x77695f, 0x82746a, 0x6c6058, 0x8b7b6e], growth: [0x9a8d78, 0xa79a84, 0x8f8060], grown: lichen({ ridge: 0.2, all: 0.1, seed: 9 }), wide: 0.27, gauge: 0.18, vary: 0.26 };
const sash = (u0, u1, y0, y1, seed, more) => ({ u0, u1, y0, y1, style: { split: [0.5], grid: [1, 2] }, make: 'casement', paint: WHITE, frame: 0.05, deep: 0.1, ajar: false, sill: false, seed, ...more });
function white(m) {
  const fine = m.level > 1;
  gabledBlock(m, B, { u0: 0, u1: BL, ridge: [-2.5, 17.12], front: { o: 0, eave: [0.16, 15.52] }, back: { o: -5.5, eave: [-5.65, 15.3] }, foot: 10.4, over: [0.05, 0.14], cover: of('slate', 0x776b61), fascia: of('render', 0xb9bbb6), spout: gloss(0xb4b7b4), crest: of('concrete', 0x8a7c6e), barge: { look: of('render', 0xd9d8d0), high: 0.16 }, seed: 41, slates: BROWN,
    walls: { front: { look: LIME, holes: [sash(1.55, 2.4, 14.2, 15.2, 42), sash(3.85, 4.6, 14.3, 15.25, 43), sash(7.2, 8.0, 14.2, 15.2, 44), sash(1.5, 2.45, 12.2, 13.2, 45), { u0: 6.7, u1: 7.6, y0: 11.3, y1: 13.3, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.08, sill: false, step: false }] }, back: { look: LIME }, left: { look: LIME }, right: { look: DULL } } });
  if (fine) for (const [a, b, y] of [[1.55, 2.4, 14.2], [3.85, 4.6, 14.3], [7.2, 8.0, 14.2], [1.5, 2.45, 12.2]]) { m.box(B, a - 0.08, b + 0.1, 0, 0.07, y - 0.07, y, SILL, { under: true }); }
  // the flat roof laid over its back slope, and the white lower part that stands out at the north end
  m.box(B, 0.6, 8.1, -5.58, -2.75, 15.0, 16.86, LIME, { back: true }); if (fine) edgedFelt(m, B, { u0: 0.6, u1: 8.1, o0: -5.58, o1: -2.75, y: 16.95, look: FELT }); else m.box(B, 0.58, 8.12, -5.6, -2.7, 16.8, 16.95, FELT, { back: true });
  m.box(B, BL - 0.02, 10.95, -3.6, -0.01, 10.3, 13.85, LIME, { back: true }); m.box(B, BL, 11.03, -3.68, 0.06, 13.82, 13.95, FELT, { under: true, back: true });
  // the small bay with a flat lid of lead beside the door
const P = [[3.8, 0], [4.25, 0.8], [4.95, 0.8], [5.4, 0]]; P.slice(1).forEach(([u, o], k) => { const { f, long } = between(xz(B, ...P[k]), xz(B, u, o)), e = k === 1 ? 0.1 : 0.16; laidWall(m, f, { u0: 0, u1: long, y0: 10.9, top: [[0, 13.42], [long, 13.42]] }, { look: LIME, holes: [casement(e, long - e, 12.68, 13.28, { split: [], grid: null }, { seed: 46 + k, frame: 0.05 })] }, 1, 46 + k); });
  const lid = (g, y) => [[3.8 - g, 0, y], [4.25 - g * 0.5, 0.8 + g, y], [4.95 + g * 0.5, 0.8 + g, y], [5.4 + g, 0, y]], lead = { ...of('concrete', 0x8d9294), whole: true }, [T, F] = [lid(0.1, 13.5), lid(0.1, 13.4)]; m.flat(B, [[3.75, 0, 13.6], ...T.slice(1, 3).map(([u, o, y]) => [u, o, y]), [5.45, 0, 13.6]], [0, 0.1, 1], lead); for (let k = 0; k < 3; k++) m.flat(B, [F[k], F[k + 1], T[k + 1], T[k]], [k - 1, 1, 0], lead); m.flat(B, F, [0, 0, -1], lead);
  // the south wing under one slope that rises towards the back
  const w0 = -2.9, o1 = -2.1, o0 = -6.5, y = (o) => 14.9 + ((o1 - o) / (o1 - o0)) * 1.15; laidWall(m, B, { u0: w0, u1: 0.02, o: o1, y0: 10.9, top: [[w0, 14.85], [0.02, 14.85]] }, { look: LIME, holes: [{ u0: -2.1, u1: -1.15, y0: 12.2, y1: 14.15, style: 'door', leaf: 'plank', paint: gloss(0x6d3a3c, 'brown'), frame: WHITE, deep: 0.08, sill: false, step: false }] }, 1, 51);
  laidFlank(m, B, w0, -1, { o0, o1, y0: 10.9, top: [[o0, y(o0) - 0.05], [o1, y(o1) - 0.05]] }, { look: LIME, holes: [sash(-4.8, -3.8, 13.2, 14.3, 52)] }, 53); laidWall(m, B.back(0, 0), { u0: -0.7, u1: -w0, o: -o0, y0: 10.9, top: [[-0.7, y(o0) - 0.05], [-w0, y(o0) - 0.05]] }, { look: LIME }, 1, 54);
  laidFlank(m, B, 0.7, 1, { o0, o1: -5.5, y0: 10.9, top: y(-6) - 0.05 }, { look: LIME }, 55); m.flat(B, [[w0 - 0.1, o1 + 0.14, y(o1 + 0.14)], [0.02, o1 + 0.14, y(o1 + 0.14)], [0.02, o0 - 0.08, y(o0 - 0.08)], [w0 - 0.1, o0 - 0.08, y(o0 - 0.08)]], [0, 0.3, 1], { ...of('slate', 0x6f6a66), whole: true }); m.flat(B, [[0, -5.4, y(-5.4)], [0.75, -5.4, y(-5.4)], [0.75, o0 - 0.08, y(o0 - 0.08)], [0, o0 - 0.08, y(o0 - 0.08)]], [0, 0.3, 1], { ...of('slate', 0x6f6a66), whole: true });
  m.box(B, w0 - 0.1, 0, o1 + 0.02, o1 + 0.16, y(o1) - 0.17, y(o1) - 0.03, WHITE, { under: true, back: true });
}

// The garden before it: shrubs along the front, a dark one between the windows, a cabbage palm at the north end as P1160 and the survey have them
function garden(m) {
  const at = (u, o) => xz(B, u, o), green = [0x3f5230, 0x4b6038, 0x35462a, 0x5a6b42].map((h) => of('render', h)), russet = [0x5a4438, 0x6b4f3e, 0x4b5232, 0x43382e].map((h) => of('render', h)), mound = (u, o, y, r, h, looks, seed) => leafMound(m, [...at(u, o), y], r, h, { looks, many: m.level > 2 ? 700 : 260, seed });
  mound(4.9, 1.9, 11.1, 0.9, 1.5, russet, 61); mound(3.2, 2.9, 11.2, 0.8, 1.35, green, 62); mound(1.2, 2.0, 11.5, 0.9, 1.4, green, 63); mound(-0.6, 3.4, 11.1, 1.2, 1.7, green, 64); mound(8.9, 1.5, 10.9, 1.1, 1.9, green, 65);
  forkedPalm(m, B, { at: [7.0, 2.0], foot: 10.9, fork: [7.05, 1.95, 12.9], r: 0.13, heads: [[6.75, 1.8, 14.1, 2.5], [7.5, 2.1, 13.8, 2.3], [7.0, 2.4, 13.5, 2.0]], kind: 'darkcrown', afar: 0x5b6340 });
}

// A narrow gabled hut, its slated gable to the street; the rest of what the map draws is lower than the bushes before it
function hut(m) {
  const wall = { look: of('render', 0xdedfd9) }, foot = 8.9, grey = of('slate', 0x6f7273), slates = { slate: [0x6d6f70, 0x797b7b, 0x626465, 0x838482], growth: [0xa3a294, 0x94937f], grown: lichen({ ridge: 0.2, all: 0.12, seed: 4 }), wide: 0.24, gauge: 0.17 };
  gabledCross(m, B, { way: 1, mid: 3.66, half: 0.58, from: 4.3, to: 6.5, top: 12.62, eave: [0.7, 11.96], over: 0.08, foot, cover: grey, spout: null, crest: of('concrete', 0x85857f), barge: { look: of('boards', 0x55585a), high: 0.09 }, seed: 75, slates, walls: { low: wall, high: wall, end: wall } });
  const g = new Frame(...xz(B, 0, 6.5), ...B.t); m.flat(g, [[3.12, 0.02, 12.0], [4.2, 0.02, 12.0], [3.66, 0.02, 12.5]], [0, 1, 0], grey); if (m.level > 2) hungSlates(m, g, { u0: 3.12, u1: 4.2, y0: 12.0, y1: 12.5, holes: [], seed: 77, size: [0.2, 0.13], tones: hexes([0x6d7071, 0x787b7b, 0x646768]).map((c) => [c, 0.34]), hung: grey, under: [[3.12, 12.0], [3.66, 12.5], [4.2, 12.0]] });
  laidWall(m, B.back(0, 0), { u0: -4.24, u1: -3.08, o: -4.3, y0: foot, top: [[-4.24, 11.95], [-3.66, 12.5], [-3.08, 11.95]] }, { ...wall, holes: [{ u0: -4.05, u1: -3.3, y0: 9.9, y1: 11.7, style: 'door', leaf: 'plank', paint: gloss(0x6b7f86), frame: WHITE, deep: 0.05, sill: false, step: false }] }, 1, 78);
  m.box(B, 4.2, 6.65, 4.3, 6.5, foot, 11.1, wall.look, { back: true }); m.box(B, 4.2, 6.72, 4.22, 6.58, 11.05, 11.2, FELT, { under: true, back: true });
}
export const BANK_HOUSES = { 992434148: built(granite), 391471469: built(white, garden), 992434147: built(hut) };
