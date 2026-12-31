// The Sea Garden cottages at Old Grimsby, Tresco: Crab and Clam, then Scallop, Shrimp and Spindrift, two blocks of one design clad in boards gone silver under red pantiles, a balcony upstairs between granite piers.
// Cowrie, Cockle, Gimble and Compass, the row behind, are the same make (`cottage`); they and the rendered houses under slate are in seagardenslate.js.
// Read from P1018 (the backs, from the air), P1559, P1558 and P709 (the balconies), solved together with the laser survey (photo-tools/house).
// u runs along the front from its south-west end, o out from it to the sea, metres over mean sea.
// Judged: the rooms, the inner side of each back porch, what the hedges hide. The sheets of clear glass before the balconies can't be drawn, only their edges.
import { PAINTS, block, chance, gutter, pipe, ridge, rolltiles, shiplap, timber } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { lettering } from './lettering.js';
import { POINTING, granite } from '../recipes.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) }), hexes = (l) => l.map(lin);
const RED = [-723.74, -5861.06, 0.808, -0.5892];
const SILVER = [0x918b83, 0x857f77, 0x9b958c, 0x7b756d, 0x8b8479], WARM = [0x7a6350, 0x6c5746, 0x86705c, 0x655243], BOARDS = of('boards', 0x857f76), BROWN = of('boards', 0x74604f), GAP = of('render', 0x2c2824), DIM = of('boards', 0x4d463e);
const OAK = gloss(0x8a6440, 'brown'), AGED = gloss(0x786552, 'brown'), GREY = gloss(0x6b655d, 'brown'), BLUE = gloss(0x8fb2c4), BLACK = gloss(0x24262a, 'black'), STEEL = of('render', 0xc3c7ca), EDGE = gloss(0x9fbab8), CANVAS = of('render', 0xd9cfb6), WICKER = of('boards', 0x66564a), CUSHION = of('render', 0xb9b4a6);
const TONES = [0x764535, 0x6d3d2e, 0x7f4d3b, 0x64382b, 0x855743, 0x5b3d32, 0x734030, 0x79493a], FAR = of('pantile', 0x74463a), CREST = of('concrete', 0x8a5544), GOLDEN = [0x7f5c38, 0x7a5034];
const STONES = { tones: hexes([0xa1968a, 0x93887b, 0xaca093, 0x857a6d, 0x9b8c78, 0xb3a99b, 0x8d8272]), look: of('rubble', 0x9b8f80), mortar: POINTING.tan, high: [0.14, 0.32], long: [0.18, 0.6], split: 0.45 }, LOOSE = [0xa1968a, 0x93887b, 0xaca093, 0x857a6d, 0x9b8c78].map((h) => of('concrete', h));

// The section of the five: every height and place across them.
const R = { o: -3.5, y: 15.8 }, E = { o: 0.6, y: 12.86 }, B = { o: -7.66, y: 12.94 }, FRONT = 0.42, INNER = -0.88, WALL = -7.31, PORCH = -9.36, LEAN = { o: -9.61, y: 10.74 }, HEAD = 11.62, DECK = 10.83, RAIL = 11.9;
const under = (o) => (o > R.o ? R.y - ((R.y - E.y) * (o - R.o)) / (E.o - R.o) : R.y - ((R.y - B.y) * (R.o - o)) / (R.o - B.o)) - 0.05, lean = (o, low = LEAN.y) => HEAD - ((HEAD - low) * (WALL - o)) / (WALL - LEAN.o) - 0.04;
const side = (f, u, way) => { const g = f.across(u, 0, way), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]); return { g, s }; };
const roofLine = (top) => (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0] + 1e-6) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return top.at(-1)[1]; };

// Upright boards on a wall from u0 to u1, cut to the line `top` ([u, y], left to right) and round `holes`, each board of its own shade; one flat wall from further off.
function boards(m, f, { u0, u1, o = 0, y0, top, holes = [], tones = SILVER, look = BOARDS, wide = 0.11, seed = 1 }) {
  m.wall(f, { u0, u1, o, y0, top, look: m.level > 2 ? { ...GAP } : look, holes }); if (m.level < 3) return;
  const n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n, y = roofLine(top), T = 0.014;
  for (let i = 0; i < n; i++) {
    const a = u0 + i * w + 0.003, b = a + w - 0.006, c = (a + b) / 2, t = timber(f, tones[Math.floor(chance(seed + i * 3.7) * tones.length)], 'y', i * 0.41 + seed), k = 0.86 + 0.26 * chance(seed + i * 5.1), P = o + T + 0.005 * chance(seed + i), skin = { ...t, color: t.color.map((v) => v * k) };
    let from = y0; for (const h of [...holes.filter((h) => h.u0 < c && h.u1 > c).sort((p, q) => p.y0 - q.y0), null]) { const to = h ? h.y0 : null; if (to === null || to > from + 0.02) { m.flat(f, [[a, P, from], [b, P, from], [b, P, to ?? y(b)], [a, P, to ?? y(a)]], [0, 1, 0], skin); m.flat(f, [[b, P, from], [b, o, from], [b, o, to ?? y(b)], [b, P, to ?? y(b)]], [1, 0, 0], { ...skin, color: skin.color.map((v) => v * 0.6) }); } from = h ? h.y1 : 0; }
  }
}
const post = (m, f, u0, u1, o0, o1, y0, y1, hex = 0x8a847a, way = 'y') => m.box(f, u0, u1, o0, o1, y0, y1, timber(f, hex, way, u0), { under: true, back: true });

// A rough granite pier: its front, its two sides and loose stones on its head.
function pier(m, f, u0, u1, o0, o1, y0, y1, seed) {
  if (m.level < 2) { m.box(f, u0, u1, o0, o1, y0, y1, STONES.look); return; }
  const lay = (g, a, b, o, k) => granite(m, g, { u0: a, u1: b, o, y0, top: [[a, y1], [b, y1]] }, 'coursed', { ...STONES, seed: seed + k }); lay(f, u0, u1, o1, 0);
  for (const [u, way] of [[u0, -1], [u1, 1]]) { const { g, s } = side(f, u, way); lay(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), 0, way + 3); }
  m.box(f, u0 + 0.03, u1 - 0.03, o0, o1 - 0.03, y1 - 0.12, y1, LOOSE[1]); if (m.level > 2) for (let i = 0, n = Math.round((o1 - o0) / 0.24); i < n; i++) for (const u of [u0 + 0.1, u1 - 0.1]) { const [x, , z] = f.at(u, o0 + 0.12 + i * 0.24, 0), r = 0.1 + 0.05 * chance(seed + i + u); m.mesh.lathe({ x, z, sides: 7, rings: [[r * 0.8, y1 - 0.03], [r, y1 + r * 0.5], [r * 0.7, y1 + r * 1.05], [0.01, y1 + r * 1.2]], ...LOOSE[Math.floor(chance(i + u) * 5)] }); }
}

// The timber fin that stands on each pier: upright boards under a sloping cap.
function fin(m, f, u, foot) {
  const a = u - 0.11, b = u + 0.11, o0 = FRONT, o1 = FRONT + 0.56, y1 = 12.16, y2 = 11.2, L = timber(f, SILVER[2], 'y', u);
  for (const [q, k] of [[a, -1], [b, 1]]) m.flat(f, [[q, o0, foot], [q, o1, foot], [q, o1, y2], [q, o0, y1]], [k, 0, 0], L);
  m.flat(f, [[a, o1, foot], [b, o1, foot], [b, o1, y2], [a, o1, y2]], [0, 1, 0], L); m.flat(f, [[a - 0.02, o0, y1 + 0.02], [b + 0.02, o0, y1 + 0.02], [b + 0.02, o1 + 0.03, y2 + 0.01], [a - 0.02, o1 + 0.03, y2 + 0.01]], [0, 1, 0.6], timber(f, 0xa09a90, 'y', u + 3));
}

// A low tub chair of woven cane with a pale seat, its middle at u, o, looking the way `turn` says.
function tubChair(m, f, u, o, y, turn, back = 0.42) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), B2 = (...a) => m.box(g, ...a, WICKER, { back: true });
  B2(-0.32, 0.32, -0.3, 0.3, y + 0.08, y + 0.36); m.box(g, -0.24, 0.24, -0.22, 0.31, y + 0.36, y + 0.44, CUSHION); B2(-0.36, -0.25, -0.32, 0.3, y + 0.05, y + 0.6); B2(0.25, 0.36, -0.32, 0.3, y + 0.05, y + 0.6); B2(-0.34, 0.34, -0.36, -0.25, y + 0.05, y + 0.4 + back);
}
// A cream parasol, tied up.
function parasol(m, f, u, o, y, top) { const [x, , z] = f.at(u, o, 0), k = top - y; m.mesh.lathe({ x, z, sides: m.level > 2 ? 10 : 6, rings: [[0.21, y + k * 0.42], [0.17, y + k * 0.62], [0.12, y + k * 0.8], [0.06, y + k * 0.93], [0.01, y + k * 0.97]], ...CANVAS }); m.mesh.bar([x, y, z], [x, top, z], 0.02, timber(f, 0x8a6f52, 'y'), 6); }

const pane = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, make: 'casement', paint: GREY, frame: 0.07, deep: 0.05, sill: false, ajar: false, ...more });

// One of the row, from its party wall at `a` to the next at `b`; its balcony runs from s to s + 3.75. up: how much higher this block stands; floor: its ground floor. mirror: which way its porch lies behind; low: its porch's eave, if not LEAN's.
function cottage(m, f, { a, b, s, up, floor, left, right, mirror, vents, seed, gold, low: eave = LEAN.y }) {
  const fine = m.level > 1, near = m.level > 2, e = s + 3.75, flatTop = (y, p = a, q = b) => [[p, y], [q, y]], W = f.back(0, 0), over = (left ? 0.1 : 0), over2 = (right ? 0.1 : 0);
  // in front: the inner wall, its glass upstairs and down, the ends of the walls between
  const y = (v) => v + up, tall = under(INNER) + up, U = pane(s + 0.5, s + 3.1, y(10.92), y(12.62), { style: { split: [0.25, 0.5, 0.75], net: true } }), G = pane(s + 0.15, s + 3.1, floor + 0.05, y(10.12), { style: { split: [0.3, 0.65] }, paint: AGED });
  boards(m, f, { u0: a, u1: b, o: INNER, y0: floor - 0.3, top: flatTop(tall), holes: [G, U], seed });
  for (const [p, q, end] of [[a, s, left], [e, b, right]]) {
    m.flat(f, [[q, INNER, floor - 0.3], [q, FRONT, floor - 0.3], [q, FRONT, under(FRONT) + up], [q, INNER, tall]], [1, 0, 0], BOARDS); m.flat(f, [[p, INNER, floor - 0.3], [p, FRONT, floor - 0.3], [p, FRONT, under(FRONT) + up], [p, INNER, tall]], [-1, 0, 0], BOARDS);
    boards(m, f, { u0: p, u1: q, o: FRONT, y0: floor - 0.3, top: flatTop(under(FRONT) + up, p, q), seed: seed + q });
  }
  if (fine) for (const [u, k] of [[s, 1], [e, -1]]) { const { g, s: h } = side(f, u, k), lo = Math.min(h * INNER, h * FRONT), hi = Math.max(h * INNER, h * FRONT), t = [[lo, 0], [hi, 0]].map(([v]) => [v, under(v * h) + up]); boards(m, g, { u0: lo, u1: hi, o: 0.002, y0: floor - 0.3, top: t, seed: seed + u }); }
  m.box(f, s, e, INNER, FRONT + 0.06, y(10.76), y(DECK), timber(f, 0x7d776e, 'u'), { under: true }); m.box(f, s - 0.05, e + 0.05, FRONT - 0.14, FRONT - 0.04, y(10.42), y(10.7), timber(f, 0x6f685f, 'u'), { under: true, back: true });
  m.box(f, a, b, FRONT - 0.12, FRONT + 0.02, y(12.62), y(12.78), timber(f, 0x7a746a, 'u', 2), { under: true });
  if (fine) {
    m.flat(f, [[s, INNER, tall - 0.02], [e, INNER, tall - 0.02], [e, FRONT, under(FRONT) + up - 0.02], [s, FRONT, under(FRONT) + up - 0.02]], [0, 0, -1], DIM);
    for (let i = 0; i < 7; i++) { const u = s + 0.12 + (i * 3.51) / 6; post(m, f, u - 0.04, u + 0.04, FRONT - 0.3, FRONT + 0.27, y(10.62), y(10.76), 0x857d70, 'o'); }
    for (const u of [s + 1.33, s + 2.6]) post(m, f, u - 0.05, u + 0.05, FRONT - 0.03, FRONT + 0.08, y(10.42), y(12.66)); for (const u of [s + 0.06, e - 0.06]) post(m, f, u - 0.05, u + 0.05, FRONT - 0.03, FRONT + 0.08, y(10.5), y(RAIL));
    post(m, f, s, e, FRONT - 0.03, FRONT + 0.09, y(RAIL) - 0.03, y(RAIL) + 0.03, 0x968f85, 'u');
    if (near) for (const [p, q] of [[s + 0.12, s + 1.27], [s + 1.39, s + 2.54], [s + 2.66, e - 0.12]]) { for (const v of [y(DECK) + 0.02, y(RAIL) - 0.13]) m.box(f, p, q, FRONT + 0.02, FRONT + 0.032, v, v + 0.01, EDGE, { back: true, under: true }); for (const u of [p, q]) m.box(f, u - 0.005, u + 0.005, FRONT + 0.02, FRONT + 0.032, y(DECK) + 0.02, y(RAIL) - 0.12, EDGE, { back: true }); }
    for (let u = a + 0.3, i = 0; u < b; u += 0.62, i++) post(m, f, u - 0.03, u + 0.03, FRONT, E.o - 0.06, y(12.76), y(12.86), 0x8d8578, 'o');
    tubChair(m, f, s + 0.75, FRONT - 0.6, y(DECK), 0.35); tubChair(m, f, s + 2.35 + 0.5 * chance(seed), FRONT - 0.6, y(DECK), -0.4); m.box(f, s + 1.4, s + 1.8, FRONT - 0.75, FRONT - 0.35, y(DECK) + 0.38, y(DECK) + 0.42, WICKER, { back: true, under: true }); m.box(f, s + 1.57, s + 1.63, FRONT - 0.58, FRONT - 0.52, y(DECK), y(DECK) + 0.38, WICKER, { back: true });
  }
  // the piers and their fins: every cottage has the one at its left, the last of a block the one at its right too
  const piers = [[left ? s - 0.22 : (a + s) / 2 - 0.17, left ? 0.3 : 0.21], ...(right ? [[e + 0.22, 0.3]] : [])];
  for (const [u, w] of piers) { pier(m, f, u - w, u + w, FRONT, FRONT + 1.14, floor - 0.4, y(10.93), seed + u); fin(m, f, u, y(10.9)); }

  // behind: boards and a window under the eave, the long porch roof, and the wall under it with its glazed doors, a small window and the open porch it shares with its neighbour
  const turn = (p, q) => (mirror ? [-(b - p), -(b - q)] : [-(a + q), -(a + p)]).sort((i, j) => i - j), hole = (p, q, y0, y1, more) => { const [u0, u1] = turn(p, q); return { ...pane(u0, u1, y0, y1, { paint: BLUE, frame: 0.09, deep: 0.04 }), ...more }; };
  const span = b - a, top = under(WALL) + up; boards(m, W, { u0: -b, u1: -a, o: -WALL, y0: y(HEAD) - 0.3, top: flatTop(top, -b, -a), tones: WARM, look: BROWN, seed: seed + 7, holes: [hole(1.42, 2.7, y(12.0), y(12.82), { style: { split: [0.5] } })] });
  const twin = hole(1.72, 2.82, floor + 0.08, y(10.42) - 0.1, { style: 'door', leaf: 'twin', leaves: 2, frame: BLUE, deep: 0.06 }), small = hole(0.62, 1.02, floor + 1.55, y(10.28) - 0.05, { style: { split: [] } }), [p0, p1] = turn(3.12, span), low = lean(PORCH, eave) + up, [w0, w1] = turn(0, 3.12);
  boards(m, W, { u0: w0, u1: w1, o: -PORCH, y0: floor - 0.3, top: flatTop(low, w0, w1), tones: WARM, look: BROWN, seed: seed + 9, holes: [twin, small].sort((p, q) => p.u0 - q.u0) });
  boards(m, W, { u0: p0, u1: p1, o: -PORCH - 1.5, y0: floor - 0.3, top: flatTop(lean(PORCH + 1.5, eave) + up, p0, p1), tones: WARM, look: BROWN, seed: seed + 11, holes: [{ u0: mirror ? p0 + 0.15 : p1 - 1.0, u1: mirror ? p0 + 1.0 : p1 - 0.15, y0: floor + 0.05, y1: floor + 2.05, style: 'door', leaf: 'boards', straps: false, paint: BLUE, sill: false, deep: 0.05 }] });
  { m.flat(W, [[mirror ? w1 : w0, -PORCH, floor - 0.3], [mirror ? w1 : w0, -PORCH - 1.5, floor - 0.3], [mirror ? w1 : w0, -PORCH - 1.5, low + 0.5], [mirror ? w1 : w0, -PORCH, low]], [mirror ? 1 : -1, 0, 0], BROWN); if (m.level > 0.6) { const c = mirror ? p1 : p0; post(m, W, c - (mirror ? 0.09 : 0), c + (mirror ? 0 : 0.09), -PORCH - 0.18, -PORCH, floor - 0.2, low, 0x9a8b76); post(m, W, Math.min(p0, p1), Math.max(p0, p1), -PORCH - 0.14, -PORCH - 0.02, low - 0.2, low, 0x6f5d4b, 'u'); } }
  if (fine) m.box(W, -b, -a, -WALL, -WALL + 0.05, y(HEAD), y(HEAD) + 0.12, of('render', 0x9aa6ad));

  // the ends: boards on a foot of granite
  for (const [u, way, on] of [[a, -1, left], [b, 1, right]]) {
    if (!on) continue; const { g, s: h } = side(f, u, way), L = [[WALL, under(WALL) + up], [R.o, under(R.o) + up], [FRONT, under(FRONT) + up]].map(([o, t]) => [h * o, t]).sort((p, q) => p[0] - q[0]), P = [[PORCH, lean(PORCH, eave) + up], [WALL, lean(WALL, eave) + up]].map(([o, t]) => [h * o, t]).sort((p, q) => p[0] - q[0]);
    boards(m, g, { u0: L[0][0], u1: L[2][0], y0: floor - 0.4, top: L, seed: seed + 21 }); boards(m, g, { u0: P[0][0], u1: P[1][0], y0: floor - 0.4, top: P, seed: seed + 23 });
    if (on === 'stone' && m.level < 2) m.box(g, Math.min(h * -6.6, h * FRONT), Math.max(h * -6.6, h * FRONT), 0, 0.38, floor - 0.4, y(10.58), STONES.look); else if (on === 'stone') { const c0 = Math.min(h * -6.6, h * FRONT), c1 = Math.max(h * -6.6, h * FRONT); granite(m, g, { u0: c0, u1: c1, o: 0.38, y0: floor - 0.4, top: [[c0, y(h > 0 ? 10.5 : 10.65)], [c1, y(h > 0 ? 10.65 : 10.5)]] }, 'coursed', { ...STONES, seed: seed + 25 }); m.flat(g, [[c0, 0, y(h > 0 ? 10.5 : 10.65)], [c1, 0, y(h > 0 ? 10.65 : 10.5)], [c1, 0.38, y(h > 0 ? 10.65 : 10.5)], [c0, 0.38, y(h > 0 ? 10.5 : 10.65)]], [0, 0, 1], LOOSE[2]);
      if (near) for (let i = 0; i < 17; i++) { const o = FRONT - 0.2 - i * 0.4, t = y(10.65) - ((FRONT - o) * 0.15) / 7, [x, , z] = g.at(h * o, 0.2, 0), r = 0.13 + 0.07 * chance(i * 3.3 + seed), tallS = 0.16 + 0.26 * chance(i * 7.1 + seed); m.mesh.lathe({ x, z, sides: 7, rings: [[r * 0.85, t - 0.04], [r, t + tallS * 0.4], [r * 0.75, t + tallS * 0.85], [0.02, t + tallS]], ...LOOSE[i % 5] }); } }
    for (const [o, t, v] of [[E.o, E.y, 1], [B.o, B.y, -1]]) { const c = [[R.o, 0.05, R.y + up - 0.02], [o, 0.05, t + up - 0.02], [o, 0.05, t + up - 0.24], [R.o, 0.05, R.y + up - 0.26]].map(([p, q, r]) => [h * p, q, r]); m.flat(g, c, [0, 1, 0], timber(g, 0x8c867c, 'u', v)); if (fine) m.flat(g, [[h * R.o, 0, R.y + up - 0.26], [h * o, 0, t + up - 0.24], [h * o, 0.09, t + up - 0.24], [h * R.o, 0.09, R.y + up - 0.26]], [0, 0, -1], DIM); }
  }
  if (fine && left === 'stone') { const { g, s: h } = side(f, a, -1), [x, y1, z] = g.at(h * -3.95, 0.42, y(14.72)), dir = [g.n[0] * 0.55 + f.n[0] * 0.8, 0.3, g.n[1] * 0.55 + f.n[1] * 0.8], sd = [-dir[2], 0, dir[0]], k = Math.hypot(sd[0], sd[2]), n = near ? 20 : 9, rim = Array.from({ length: n }, (_, i) => { const t = (i / n) * 6.2832, c = (Math.cos(t) * 0.33) / k, q = Math.sin(t) * 0.36; return [x + sd[0] * c - dir[0] * q * 0.3, y1 + q, z + sd[2] * c - dir[2] * q * 0.3]; }); m.mesh.poly(rim, of('render', 0xd9d9d4)); m.mesh.poly([...rim].reverse(), of('render', 0xb9b9b4)); for (const v of [14.5, 14.95]) m.mesh.bar(g.at(h * -3.6, 0.02, y(v)), g.at(h * -3.95, 0.36, y(14.72)), 0.018, GREY, 5); } // the dish on the end wall (P709)
  // the roofs
  const tones = hexes([...TONES, ...(gold ? GOLDEN : [])]), lay = (o, t, p) => rolltiles(m, f, { u0: a - over, u1: b + over2, mid: p ? p.o : R.o, ridge: (p ? p.y : R.y) + up, o, y: t + up, wide: 0.236, rolls: 1, high: 0.045, tones, far: FAR, seed: seed + o });
  lay(E.o, E.y); lay(B.o, B.y); lay(LEAN.o, eave, { o: WALL, y: HEAD });
  if (near) ridge(m, f, a - over, b + over2, R.o, R.y + up + 0.13, 0.72, CREST, { r: 0.13, long: 0.42 }); else if (fine) m.box(f, a - over, b + over2, R.o - 0.12, R.o + 0.12, R.y + up + 0.02, R.y + up + 0.12, CREST);
  if (!fine) return;
  m.flat(f, [[a - over, FRONT, under(FRONT) + up - 0.02], [b + over2, FRONT, under(FRONT) + up - 0.02], [b + over2, E.o, E.y + up - 0.05], [a - over, E.o, E.y + up - 0.05]], [0, 0, -1], DIM);
  const gut = (o, t, way) => (near ? gutter(m, f, a - over, b + over2, o, t, BLACK, way) : m.box(f, a - over, b + over2, Math.min(o, o + way * 0.11), Math.max(o, o + way * 0.11), t - 0.07, t + 0.03, BLACK, { under: true, back: true })); gut(E.o - 0.03, y(E.y) - 0.03, 1); gut(B.o + 0.03, y(B.y) - 0.03, -1); gut(LEAN.o + 0.03, y(eave) - 0.03, -1);
  if (!left) { const u = a + 0.02; m.pipe(f, u, FRONT, y(12.2), y(12.8), BLACK); m.pipe(W, -a - 0.02, -WALL, y(HEAD), y(12.9), BLACK); }
  for (const [u, up2] of vents) { const t = up2 / 5.1, o = B.o + (R.o - B.o) * t, v = y(B.y) + (R.y - B.y) * t, [x, , z] = f.at(u, o, 0); m.box(f, u - 0.17, u + 0.17, o - 0.16, o + 0.16, v - 0.05, v + 0.1, of('render', 0x9aa0a4)); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.075, v], [0.075, v + 0.42], [0.125, v + 0.43], [0.125, v + 0.5], [0.09, v + 0.56], [0.01, v + 0.58]], ...STEEL }); } // the steel flues of kitchens and baths
}

const UNIT = {
  crab: { a: -8.8, b: -4.26, s: -8.28, up: 0.2, floor: 8.42, left: 'stone', mirror: false, vents: [[-4.6, 2.55]], seed: 11 },
  clam: { a: -4.26, b: 0.02, s: -3.98, up: 0.2, floor: 8.42, right: 'plain', mirror: true, vents: [[-3.95, 2.55], [-0.12, 0.6]], seed: 23 },
  scallop: { a: -0.1, b: 4.35, s: 0.32, up: 0, floor: 8.2, left: 'plain', mirror: false, vents: [[4.15, 2.6]], seed: 37 },
  shrimp: { a: 4.35, b: 8.65, s: 4.62, up: 0, floor: 8.2, mirror: true, vents: [[8.4, 2.6]], seed: 41 },
  spindrift: { a: 8.65, b: 13.08, s: 8.92, up: 0, floor: 8.05, right: 'stone', mirror: false, vents: [[9.05, 2.6], [12.9, 0.6]], seed: 53, gold: true },
};
const BACK = -3.98; // how far Crab and Clam stand behind the other three
const five = (name) => { const h = UNIT[name], set = name === 'crab' || name === 'clam'; return (m) => { const f = new Frame(...RED), q = f.at(0, set ? BACK : 0, 0); cottage(m, set ? new Frame(q[0], q[2], ...f.t) : f, h); }; };

// --- What stands round them. The plants are in tools/scenery/own/seagarden.json, placed off P1018's own view of the ground.
const LEAF = [0x6a7450, 0x7d8762, 0x566143, 0x8f9774];
const on = (f, line, y) => line.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; });
const rowsOf = (m, name) => { const rows = own.gardens[name] ?? [], tall = rows.filter((r) => ['roundbush', 'olearia', 'cabbage', 'pelargonium', 'daisybush', 'redfuchsia', 'flax'].includes(r[0]) && r[4] > 1.2); plant(m.mesh, m.level > 1 ? rows : tall, m.level); };
const PAVE = [0x9b8574, 0x8c7768, 0xa59080, 0x927a68].map((h) => of('concrete', h));
// Brick paving inside u0..u1, o0..o1: one bed, and close to each brick to itself.
function paving(m, f, u0, u1, o0, o1, y) {
  m.box(f, u0, u1, o0, o1, y - 0.35, y, m.level > 2 ? of('concrete', 0x6f6052) : PAVE[0], { back: true }); if (m.level < 3) return;
  for (let j = 0, o = o0; o < o1 - 0.05; o += 0.21, j++) for (let i = 0, u = u0 - (j % 2) * 0.1; u < u1; u += 0.21, i++) { const a = Math.max(u0, u) + 0.004, b = Math.min(u1, u + 0.21) - 0.004; if (b - a > 0.02) m.flat(f, [[a, o + 0.004, y + 0.005], [b, o + 0.004, y + 0.005], [b, Math.min(o1, o + 0.206), y + 0.005], [a, Math.min(o1, o + 0.206), y + 0.005]], [0, 0, 1], PAVE[Math.floor(chance(i * 3.3 + j * 7.7) * 4)]); }
}
// A white garden chair with arms and a table, seen from the air behind the houses.
function chair(m, f, u, o, y, turn) { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = of('render', 0xd6d3cc), b = (...a) => m.box(g, ...a, W, { back: true, under: true }); b(-0.25, 0.25, -0.24, 0.24, y + 0.4, y + 0.44); for (const p of [-0.25, 0.21]) for (const q of [-0.24, 0.2]) b(p, p + 0.04, q, q + 0.04, y, y + (q < 0 ? 0.95 : 0.64)); for (let i = 0; i < 5; i++) b(-0.19 + i * 0.09, -0.15 + i * 0.09, -0.24, -0.21, y + 0.46, y + 0.93); b(-0.25, 0.25, -0.25, -0.2, y + 0.9, y + 0.96); for (const p of [-0.27, 0.21]) b(p, p + 0.06, -0.24, 0.26, y + 0.63, y + 0.67); }
function table(m, f, u, o, y, w = 0.36) { const W = of('render', 0xdedbd4); m.box(f, u - w, u + w, o - w, o + w, y + 0.68, y + 0.72, W, { back: true, under: true }); for (const p of [-1, 1]) for (const q of [-1, 1]) m.box(f, u + p * (w - 0.06) - 0.025, u + p * (w - 0.06) + 0.025, o + q * (w - 0.06) - 0.025, o + q * (w - 0.06) + 0.025, y, y + 0.68, W, { back: true }); }

function gardenRed(m) { // before and behind Scallop, Shrimp and Spindrift
  const f = new Frame(...RED); rowsOf(m, 'reds');
  const hedge = (line, y, how) => clippedHedge(m.mesh, on(f, line, y), { leaf: 0.8, coat: 2.4, tint: LEAF, under: 0x2c3620, wide: 1.0, ...how }, m.level); hedge([[-0.6, 6.1], [3.2, 6.3]], 8.0, { high: 1.05 }); hedge([[4.3, 6.4], [6.9, 6.4]], 7.95, { high: 1.1 }); hedge([[8.2, 6.2], [9.8, 6.3]], 7.9, { high: 1.25, wide: 1.2 });
  if (m.level < 2) return; for (const [a, b, y] of [[0.4, 4.0, 8.18], [4.75, 8.3, 8.18], [9.0, 12.6, 8.05]]) paving(m, f, a, b, INNER, 3.1, y);
  for (const [u, y] of [[2.5, 8.18], [6.6, 8.18], [10.55, 8.05]]) parasol(m, f, u, 2.1, y, 10.36); for (const [u, y] of [[1.7, 8.18], [5.9, 8.18], [9.8, 8.05]]) { table(m, f, u, 1.75, y); chair(m, f, u - 0.75, 1.75, y, -1.5); chair(m, f, u + 0.75, 1.75, y, 1.5); }
  paving(m, f, 0.4, 12.6, -11.1, PORCH - 0.02, 8.1); for (const [u, t] of [[8.75, 1.4], [7.4, -1.4], [6.55, 1.4], [5.1, -1.4]]) chair(m, f, u, -10.35, 8.1, t); table(m, f, 8.05, -10.35, 8.1); table(m, f, 5.8, -10.35, 8.1);
}
function gardenBack(m) { // before and behind Crab and Clam
  const f = new Frame(...RED); rowsOf(m, 'crab'); clippedHedge(m.mesh, on(f, [[-7.6, 0.3], [-0.6, 0.5]], 8.35), { high: 1.4, wide: 1.0, leaf: 0.8, coat: 2.4, tint: [0x5c6d44, 0x6d7d52, 0x4c5b38, 0x7f8c62], under: 0x2a3520 }, m.level); clippedHedge(m.mesh, on(f, [[-12.4, 13.6], [-19.4, 7.2]], 8.05), { high: 1.2, wide: 1.2, leaf: 0.8, coat: 2.4, tint: LEAF, under: 0x2c3620 }, m.level);
  if (m.level < 2) return; for (const [a, b] of [[-8.2, -4.6], [-3.9, -0.3]]) { paving(m, f, a, b, BACK + INNER, -0.4, 8.42); const u = a + 1.75; parasol(m, f, u, BACK + 2.2, 8.42, 10.62); table(m, f, u - 0.6, BACK + 1.9, 8.42); chair(m, f, u - 1.3, BACK + 1.9, 8.42, -1.5); }
  paving(m, f, -8.4, -0.2, -15.0, BACK + PORCH - 0.02, 8.36); chair(m, f, -1.6, -14.3, 8.36, 2.8);
}
const by = (...draw) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); for (const d of draw) d(m); };
export const SEA_GARDEN = {
  493958947: by(five('crab'), gardenBack),
  493958946: by(five('clam')),
  493958944: by(five('scallop')),
  493958943: by(five('shrimp'), gardenRed),
  493958942: by(five('spindrift')),
};

// The rendered houses beside them are made of the same boards, stone, posts and furniture (seagardenslate.js).
export { AGED, BLACK, BLUE, BOARDS, CREST, DIM, EDGE, FAR, INNER, LEAF, LOOSE, SILVER, STEEL, STONES, TONES, boards, by, chair, cottage, gloss, hexes, of, on, parasol, paving, pier, post, rowsOf, side, table, tubChair };
