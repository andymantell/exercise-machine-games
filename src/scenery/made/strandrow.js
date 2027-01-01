// The Strand, Hugh Town: the long granite row east of Lower Strand, five houses under old slates (OpenStreetMap 992434280, ..281, ..282, ..273, ..274, from Rose Cottage westwards to the corner of Wellcross Lane).
// P1377, P1419, P206, P80, P131, P1147 and P1165, all solved together with the laser survey's roof edges. Rose Cottage is 992434280.
// Not seen, so judged: the backs (their wings and heights are the survey's, their walls and windows by rule), the lower part of the windows that the shelter and parked cars hide, and most of 281's and 282's ground floor.
// u runs along the front from its left end as seen from the green, o out from it; heights are above mean sea level.
import { block, chance, gutter, pipe, ridge } from '../kit.js';
import { hewn, blunt, oldwall, stump } from '../hewn.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { behind, WHITE } from './parade.js';
import { boxSash as sash } from '../kit/windows.js';
import { chimneyPot as pot } from '../kit/chimneys.js';
import { gloss, of } from '../kit/basics.js';

export const F = new Frame(539.12, -612.66, -0.859, 0.512);
const FOOT = 3.6, MID = -2.75, EDGE = 0.14, GROUND = 4.85;
const MAROON = gloss(0x3a201f, 'brown'), OXBLOOD = gloss(0x3b1a1f, 'red'), PLUM = gloss(0x55303a, 'red'), BLACK = gloss(0x1b1c1e, 'black'), IVORY = gloss(0xeeeeea), PALE = gloss(0xd9dad6), BRASS = gloss(0xb98c3a, 'varnish');
const SLAB = of('concrete', 0x6c6a63), MARGIN = of('render', 0xe4e4df), REVEAL = of('concrete', 0x99927f), MORTAR = of('concrete', 0x8f826f), CEMENT = of('concrete', 0x8f897d), VERGE = of('concrete', 0xb5b0a4), RIDGE = of('slate', 0x6e6757), CLAY = of('concrete', 0x8a4835), BACKWASH = of('render', 0xc9c3b4), AWARDS = [0x27408a, 0x8fb4c0, 0xb5442c].map((c) => gloss(c, 'navy')), FRAMED = gloss(0x7a2a24, 'red');
const BROWN = [0x94836f, 0x9c8c79, 0x8a7a67, 0xa0917d, 0x84745f, 0xa59680, 0x977f64, 0x8d7d6a, 0x9d8568, 0x928170].map(lin), GREYED = (list, k = 0.78) => list.map((c) => { const g = (c[0] + c[1] + c[2]) / 3; return c.map((v) => (v * 0.6 + g * 0.4) * k); }), GABLE = [0xa3947f, 0x94846f, 0xb0a28e, 0xbdaf9b, 0x877660, 0x9d8b72, 0xa99a87].map(lin);
const SLATES = { slate: [0x605f5c, 0x6b6a66, 0x565654, 0x726f68], growth: [0x84744a, 0x8f7f52, 0x796b46, 0x9b8449] };

// Each house: a, b its ends; ridge; eave (its slates' edge at the front); rear: the back slope's foot [o, y]; the windows up and down; door [u0, u1, y0, y1]; its paint; its stacks.
const HOUSES = {
  992434280: { a: -0.47, b: 8.65, ridge: 10.4, eave: 8.68, rear: [-5.4, 8.02], paint: MAROON, seed: 3, grown: { ridge: 0.45, all: 0.05 }, up: [[1.52, 2.2, 7.13, 8.16], [4.03, 4.75, 7.13, 8.16], [6.51, 7.23, 7.13, 8.16]], low: [[1.47, 2.28, 5.48, 6.58], [6.5, 7.22, 5.48, 6.58]],
    door: { u0: 4.06, u1: 4.8, y0: 4.88, y1: 6.31, paint: OXBLOOD, metal: BRASS, lock: 'right', plate: [0.72, 0.83] }, flats: [[0, 8.2, -8, 6.95], [0, 5.5, -11, 6.9]] },
  992434281: { a: 8.65, b: 13.6, ridge: 10.45, eave: 8.68, rear: [-5.2, 8.4], paint: MAROON, seed: 5, grown: { ridge: 0.5, all: 0.06 }, up: [[11.33, 12.21, 7.17, 8.3]], low: [[11.34, 12.24, 5.5, 6.62]], door: { u0: 9.06, u1: 9.87, y0: 4.92, y1: 6.65, paint: OXBLOOD, metal: BRASS }, wing: [8.9, 13.4, -8.6, 9.75, 8.1], flats: [[8.9, 13.4, -13, 7.3, -8.6]] },
  992434282: { a: 13.6, b: 20.08, ridge: 10.45, eave: 8.66, rear: [-5.2, 8.4], paint: WHITE, seed: 7, grown: { ridge: 0.5, all: 0.06 }, up: [[14.15, 14.95, 7.36, 8.44], [16.74, 17.55, 7.25, 8.35]], low: [[14.18, 15.06, 5.5, 6.64], [16.79, 17.57, 5.46, 6.62]], wing: [14.1, 19.9, -15.6, 9.45, 7.7] },
  992434273: { a: 20.08, b: 29.58, ridge: 10.12, eave: 8.52, rear: [-5.2, 8.2], paint: WHITE, margin: true, seed: 11, grown: { ridge: 0.6, all: 0.08 }, up: [[21.75, 22.5, 7.22, 8.37], [24.13, 24.8, 7.3, 8.4], [26.47, 27.22, 7.22, 8.35]], low: [[21.75, 22.56, 5.42, 6.6], [26.44, 27.25, 5.38, 6.63]],
    door: { u0: 24.12, u1: 24.9, y0: 4.94, y1: 6.64, paint: gloss(0x2c2a2c, 'black') }, wing: [22.7, 28, -9.6, 9.25, 7.6] },
  992434274: { a: 29.58, b: 39.61, ridge: 10.3, eave: 8.56, rear: [-4.75, 8.85], paint: MAROON, seed: 13, grown: { ridge: 0.8, all: 0.16, right: 0.3 }, up: [[31.41, 32.28, 7.42, 8.34], [34.28, 35.06, 7.37, 8.4], [36.94, 37.7, 7.4, 8.32]], low: [[31.52, 32.28, 5.62, 6.6], [36.9, 37.64, 5.62, 6.72]], door: { u0: 34.3, u1: 35.08, y0: 4.9, y1: 6.68, paint: OXBLOOD, metal: BRASS }, wing: [30.5, 36.2, -9.5, 9.5, 7.7] },
};
// The stacks on the ridge: u, how wide along it, how deep, top, pots (their o and height), look.
const STACKS = {
  992434280: [[-0.14, 0.62, 0.95, 11.3, [[-0.24, 0.52], [0.24, 0.5]]], [8.34, 0.5, 0.7, 11.05, [[0, 0.3]]]], 992434281: [[13.29, 0.6, 0.95, 11.4, [[-0.24, 0.5], [0.24, 0.55]]]], 992434282: [[19.76, 0.6, 0.95, 11.4, [[0.12, 0.5]]]],
  992434273: [[28.95, 1.2, 0.95, 11.2, [[-0.22, 0.55], [0.24, 0.45]], true]], 992434274: [[39.24, 0.72, 0.72, 11.0, []]],
};

// The backs: a wing with its own ridge running out behind, its slates cut to the slope they meet.
function wing(m, h, [a, b, far, top, low]) {
  const c = (a + b) / 2, half = (b - a) / 2, B = F.back(0, 0), fall = (top - low) / half, back = (y) => h.rear[0] + ((y - h.rear[1]) * (MID - h.rear[0])) / (h.ridge - h.rear[1]), start = h.rear[0] + 0.4, e = 0.1, run = Math.hypot(half + e, (half + e) * fall), yAt = (v) => top - (v / run) * (half + e) * fall, end = (v) => Math.min(MID, back(yAt(v))) + 0.02;
  m.wall(B, { u0: -b, u1: -a, o: -far, y0: FOOT, top: [[-b, low], [-c, top], [-a, low]], look: BACKWASH, holes: [[-c - 0.45, 5.6, 6.75], [-c - 0.45, 7.35, 8.5]].map(([u, p, q]) => ({ u0: u, u1: u + 0.9, y0: p, y1: q, make: 'sash', style: 'one', look: { ...WHITE } })) });
  m.wall(F.across(a, 0, -1), { u0: far, u1: start, y0: FOOT, top: [[far, low], [start, low]], look: BACKWASH }); m.wall(F.across(b, 0, 1), { u0: -start, u1: -far, y0: FOOT, top: [[-start, low], [-far, low]], look: BACKWASH });
  const foot = [e, low - e * fall], more = { ...SLATES, gauge: 0.24, wide: 0.34 };
  slated(m, F.across(a, 0, -1), { left: () => far - 0.08, right: end, top: [-half, top], foot, ...more, seed: h.seed + 21 }); slated(m, F.across(b, 0, 1), { left: (v) => -end(v), right: () => -far + 0.08, top: [-half, top], foot, ...more, seed: h.seed + 23 });
  if (m.level > 1) { const G = F.across(c, 0, -1); ridge(m, G, far, back(top), 0, top + 0.1, fall, RIDGE); for (const [s, u] of [[-1, a], [1, b]]) m.box(F, Math.min(u, u + s * 0.1), Math.max(u, u + s * 0.1), far, start, low - e * fall - 0.09, low - e * fall - 0.02, BLACK, { under: true }); }
}

// A stack of stone rendered over: rough sides, a course standing out, rounded mortar round the pots.
function stack(m, h, [u, w, l, top, pots, round]) {
  const foot = h.ridge - 0.55, B = (g, y0, y1, look, c) => block(m, F, u - w / 2 - g, u + w / 2 + g, MID - l / 2 - g, MID + l / 2 + g, y0, y1, look, { c, back: true });
  if (h.b > 39 && m.level > 1) { stump(m, F, { u0: u - w / 2, u1: u + w / 2, o0: MID - l / 2, o1: MID + l / 2, y0: foot, y1: top }, { courses: [0.3, 0.62, 0.95, 1.22], tones: GABLE, moss: 0.35, pale: 0.25, ragged: 0.015, seed: 6 }); B(0.05, top - 0.3, top - 0.18, { ...CEMENT, color: GABLE[1] }, 0.03); return; } // bare granite over the lane
  if (m.level < 2) m.box(F, u - w / 2, u + w / 2, MID - l / 2, MID + l / 2, foot, top, h.b > 39 ? { ...CEMENT, color: GABLE[1] } : CEMENT, { back: true }); else { B(0, foot, top - 0.16, CEMENT, 0.03); B(0.045, top - 0.17, top - 0.09, CEMENT, 0.015); B(round ? -0.06 : -0.01, top - 0.09, top, CEMENT, 0.045); B(0.035, h.ridge - 0.36, h.ridge - 0.02, of('concrete', 0x77746c), 0.02); }
  for (const [o, high] of pots) pot(m, F, u, MID + o, top, high, CLAY, 0.105);
}

function house(m, id) {
  const h = HOUSES[id], { a, b, seed } = h, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, B = F.back(0, 0), fall = (h.ridge - h.eave) / (EDGE - MID), deep = 0.09, wallTop = h.eave + 0.02;
  const win = ([u0, u1, y0, y1]) => sash(u0, u1, y0, y1, 2, { paint: h.paint, frame: 0.075, deep }), up = h.up.map(win), low = h.low.map(win), door = h.door && { step: false, sill: false, style: 'door', leaf: 'panel', frame: h.paint === WHITE ? WHITE : OXBLOOD, deep: 0.2, ...h.door }, over = id === '992434280' && { u0: 4.06, u1: 4.8, y0: 6.31, y1: 6.6, style: 'one', paint: OXBLOOD, frame: 0.045, deep: 0.2, sill: false, ajar: false }, holes = [...up, ...low, ...(door ? [door] : []), ...(over ? [over] : [])];
  // long stones over the ground floor's windows and doors, seen on Rose Cottage and at the corner
  const lintels = low.map((w, i) => ({ u0: w.u0 - 0.26 - 0.1 * chance(seed + i), u1: w.u1 + 0.24 + 0.12 * chance(seed + i + 4), y0: w.y1, y1: w.y1 + 0.27 })); if (door && !h.margin && !over) lintels.push({ u0: door.u0 - 0.2, u1: door.u1 + 0.24, y0: door.y1, y1: door.y1 + 0.26 });
  oldwall(m, F, { u0: a, u1: b, y0: near ? 4.55 : FOOT, top: [[a, wallTop], [b, wallTop]], holes }, { tones: near ? BROWN : GREYED(BROWN, 0.72), mortar: MORTAR, fit: true, pale: 0.05, seed, cell: near ? 0.08 : undefined, skip: lintels, high: near ? [0.14, 0.31] : [0.2, 0.36], long: near ? [0.9, 2.4] : [1.4, 2.9], slips: near ? 0.32 : 0.05, joint: 0.02 });
  if (fine) lintels.forEach((q, i) => hewn(m, F, blunt(q.u0, q.u1, q.y0, q.y1, seed + i), { color: BROWN[(i * 3 + seed) % BROWN.length] }, { seed: seed + i * 3.1, pale: 0.12, cell: 0.08 }));
  if (some) for (const w of [...up, ...low]) m.box(F, w.u0 - (h.margin ? 0.09 : 0.05), w.u1 + (h.margin ? 0.09 : 0.06), -0.1, 0.075, w.y0 - (h.margin ? 0.07 : 0.045), w.y0, h.margin ? MARGIN : SLAB, { under: true });
  // the openings' sides: cement, or painted white with a band on the wall's face
  if (fine) for (const w of [...up, ...low]) { const L = h.margin ? MARGIN : REVEAL; for (const [u, s] of [[w.u0 + 0.003, 1], [w.u1 - 0.003, -1]]) m.flat(F, [[u, 0.02, w.y0], [u, -deep, w.y0], [u, -deep, w.y1], [u, 0.02, w.y1]], [s, 0, 0], L); if (h.margin) { for (const [p, q] of [[w.u0 - 0.075, w.u0], [w.u1, w.u1 + 0.075]]) block(m, F, p, q, 0, 0.04, w.y0, w.y1, L); block(m, F, w.u0 - 0.075, w.u1 + 0.075, 0, 0.04, w.y1, w.y1 + 0.07, L); } }
  if (door && some) {
    const wide = h.margin ? 0.15 : over ? 0.13 : 0, T = over ? 6.6 : door.y1; if (wide) { for (const [p, q] of [[door.u0 - wide, door.u0], [door.u1, door.u1 + wide]]) { block(m, F, p, q, -0.12, 0.05, GROUND - 0.2, T, IVORY, { c: 0.006 }); for (const [u, s] of [[door.u0 + 0.002, 1], [door.u1 - 0.002, -1]]) m.flat(F, [[u, 0.04, GROUND], [u, -0.2, GROUND], [u, -0.2, T], [u, 0.04, T]], [s, 0, 0], IVORY); } block(m, F, door.u0 - wide, door.u1 + wide, -0.12, 0.05, T, T + wide, IVORY, { c: 0.006 }); }
    block(m, F, door.u0 - 0.04, door.u1 + 0.04, -0.22, 0.1, GROUND - 0.35, door.y0, of('concrete', 0x77736b), { c: 0.02 });
  }
  if (over && fine) { block(m, F, 4.2, 4.52, 0, 0.06, 6.735, 6.9, MARGIN, { c: 0.015 }); block(m, F, 4.97, 5.44, 0.01, 0.045, 5.92, 6.17, FRAMED); AWARDS.forEach((l, i) => { const u = 4.985 + i * 0.15; block(m, F, u, u + 0.14, 0.04, 0.052, 5.935, 6.15, l); block(m, F, u + 0.035, u + 0.105, 0.05, 0.055, 6.03, 6.1, PALE); });
    if (near) { const bar = (p, q, r) => m.mesh.bar(F.at(...p), F.at(...q), r, BRASS, 6), o = -0.13, c = 4.43, arc = []; bar([c, o, 6.13], [c, o, 6.24], 0.007); bar([c - 0.03, o, 6.215], [c + 0.03, o, 6.215], 0.006); for (let i = 0; i <= 8; i++) { const t = Math.PI * (1 + i / 8); arc.push([c + 0.05 * Math.cos(t), o, 6.18 + 0.05 * Math.sin(t)]); } for (let i = 1; i < arc.length; i++) bar(arc[i - 1], arc[i], 0.006); } } // the anchor on the door
  // the roof: two slopes of old slates, its ridge, a gutter in front
  const grown = lichen({ ...h.grown, long: b - a, seed }), out = [a - (id === '992434280' ? 0.05 : 0), b + (id === '992434274' ? 0.06 : 0)], flat = { left: () => out[0], right: () => out[1], ...SLATES, gauge: 0.19, wide: 0.3 };
  slated(m, F, { ...flat, top: [MID, h.ridge], foot: [EDGE, h.eave], grown, seed }); slated(m, F, { ...flat, top: [MID, h.ridge], foot: [h.rear[0] - 0.12, h.rear[1] - (0.12 * (h.ridge - h.rear[1])) / (MID - h.rear[0])], grown, seed: seed + 9, ...(near ? { gauge: 0.24, wide: 0.36 } : {}) }); ridge(m, F, out[0], out[1], MID, h.ridge + 0.1, fall, RIDGE);
  m.wall(B, { u0: -b, u1: -a, o: -h.rear[0], y0: FOOT, top: [[-b, h.rear[1] - 0.02], [-a, h.rear[1] - 0.02]], look: BACKWASH });
  const spout = id === '992434274' ? gloss(0x35292a, 'brown') : BLACK; if (near) gutter(m, F, a, b, 0.085, h.eave - 0.03, spout); else if (some) m.box(F, a, b, 0.08, 0.19, h.eave - 0.1, h.eave - 0.02, spout, { under: true });
  // the ends, each cut to its roof: seen where the next one is lower, and at the corner of the lane
  const gable = [[h.rear[0], h.rear[1] - 0.03], [MID, h.ridge - 0.03], [0, h.eave + fall * EDGE - 0.03]], end = (u, way) => m.wall(F.across(u, 0, way), way < 0 ? { u0: h.rear[0], u1: 0, y0: id === '992434280' ? FOOT : 7.6, top: gable, look: CEMENT } : { u0: 0, u1: -h.rear[0], y0: 7.6, top: gable.map(([o, y]) => [-o, y]).reverse(), look: CEMENT });
  end(a, -1); if (id !== '992434274') end(b, 1);
  const seam = (u, w = 0.1) => { if (fine) for (const [p, q] of [[[EDGE, h.eave], [MID, h.ridge]], [[MID, h.ridge], h.rear]]) { const v = [[u - w / 2, ...p], [u + w / 2, ...p], [u + w / 2, ...q], [u - w / 2, ...q]].map(([x, o, y]) => [x, o, y + 0.055]); m.flat(F, v, [0, q[0] < p[0] && p[0] > MID ? 0.5 : -0.5, 1], VERGE); } }; // the bed of cement where two roofs meet
  if (id === '992434280') seam(a); if (id === '992434282') seam(b - 0.03, 0.13); if (id === '992434273') seam(b - 0.05, 0.12); if (id === '992434274') { seam(a + 0.03, 0.12); corner(m, h, fine, near); }
  if (h.wing) wing(m, h, h.wing); for (const [p, q, far, y, from = h.rear[0]] of h.flats ?? []) behind(m, F, p, q, far, from, y, y + 0.1, BACKWASH, { holes: [{ u0: p + 1, u1: p + 1.9, y0: 5.6, y1: 6.5, style: 'one', look: WHITE }] });
  for (const s of STACKS[id]) stack(m, h, s);
  if (some) { // the pavement: grey concrete laid in long bays, darker along the wall where the rain runs, a granite kerb
    const p = a - (id === '992434280' ? 0.4 : 0), q = b + (id === '992434274' ? 0.15 : 0), n = Math.max(1, Math.round((q - p) / 2.4)); for (let i = 0; i < n; i++) { const u = p + ((q - p) * i) / n, v = p + ((q - p) * (i + 1)) / n - (near ? 0.012 : 0), tone = [0x66635c, 0x5f5c55, 0x6c6860][Math.floor(chance(i + seed) * 3)]; m.flat(F, [[u, 0.22, GROUND], [v, 0.22, GROUND], [v, 1.15, GROUND - 0.02], [u, 1.15, GROUND - 0.02]], [0, 0, 1], of('concrete', tone)); }
    m.flat(F, [[p, 0, GROUND + 0.01], [q, 0, GROUND + 0.01], [q, 0.22, GROUND], [p, 0.22, GROUND]], [0, 0, 1], of('concrete', 0x4a4841)); const k = fine ? Math.round((q - p) / 0.95) : 1; for (let i = 0; i < k; i++) block(m, F, p + ((q - p) * i) / k, p + ((q - p) * (i + 1)) / k - 0.01, 1.15, 1.29, GROUND - 0.5, GROUND - 0.015, of('concrete', [0x6e6962, 0x65605a, 0x767069][i % 3]), { c: 0.012 });
  }
  if (near) { const down = { 992434281: [[8.87, BLACK], [12.86, BLACK]], 992434280: [[8.45, BLACK]], 992434274: [[29.72, PALE]] }[id] ?? []; for (const [u, look] of down) pipe(m, F, u, 0.02, GROUND + 0.02, h.eave - 0.08, look, 0.14); if (id === '992434281') block(m, F, 12.69, 13.01, 0.02, 0.2, 8.19, 8.55, PALE, { c: 0.01 }); }
}

// The end wall on Wellcross Lane (P1165): big blocks in courses, a boarded door under the lean-to at the back.
function corner(m, h, fine, near) {
  const u = h.b, g = F.across(u, 0, 1), bend = -h.rear[0], lean = [-5.95, 8.1], door = { u0: 5.05, u1: 5.83, y0: 4.93, y1: 6.95, style: 'door', leaf: 'boards', plain: true, paint: PLUM, frame: PLUM, deep: 0.1, step: false, sill: false }, fall = (h.ridge - h.eave) / (EDGE - MID), cap = { u0: 4.8, u1: 5.93, y0: 6.95, y1: 7.22 };
  oldwall(m, g, { u0: 0, u1: -lean[0], y0: near ? 4.5 : FOOT, top: [[0, h.eave + fall * EDGE - 0.03], [-MID, h.ridge - 0.03], [bend, h.rear[1] - 0.03], [-lean[0], lean[1]]], holes: [door] }, { tones: near ? GABLE : GREYED(GABLE, 0.8), fit: true, mortar: of('concrete', 0xa3947d), pale: 0.18, seed: 31, cell: near ? 0.08 : undefined, skip: [cap], high: near ? [0.17, 0.36] : [0.3, 0.46], long: near ? [0.9, 2.4] : [1.5, 2.6], slips: near ? 0.4 : 0, joint: 0.016 });
  if (fine) { hewn(m, g, blunt(cap.u0, cap.u1, cap.y0, cap.y1, 3), { color: GABLE[2] }, { seed: 5, cell: 0.08 }); block(m, g, 5.0, 5.9, -0.12, 0.1, 4.5, 4.93, CEMENT, { c: 0.02 }); block(m, g, 0.6, 0.7, 0, 0.022, 5.2, 8.7, of('concrete', 0x9c907c), { c: 0.01 }); // where an old pipe stood
    for (const [p, q] of [[[0.05, h.eave + 0.06], [-MID, h.ridge]], [[-MID, h.ridge], [bend, h.rear[1]]], [[bend, h.rear[1]], [6.0, lean[1]]]]) m.mesh.bar(g.at(p[0], 0.045, p[1] + 0.01), g.at(q[0], 0.045, q[1] + 0.01), 0.035, VERGE, near ? 6 : 4); }
  // the lean-to: low slates from the main roof's foot
  slated(m, F, { left: () => h.a + 6.62, right: () => u + 0.05, top: [h.rear[0], h.rear[1] + 0.01], foot: [lean[0] - 0.1, lean[1] - 0.05], ...SLATES, grown: lichen({ ridge: 0, all: 0.1 }), seed: 41 });
  m.wall(F.back(0, 0), { u0: -u, u1: -h.a - 6.62, o: -lean[0], y0: FOOT, top: [[-u, lean[1] - 0.05], [-h.a - 6.62, lean[1] - 0.05]], look: BACKWASH });
}

export const STRAND_ROW = Object.fromEntries(Object.keys(HOUSES).map((id) => [id, (mesh, level, b, Maker) => house(new Maker(mesh, level), id)]));
