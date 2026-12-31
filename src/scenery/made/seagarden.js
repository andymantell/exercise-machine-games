// The Sea Garden cottages at Old Grimsby, Tresco: Crab and Clam, then Scallop, Shrimp and Spindrift, two blocks of one design clad in boards gone silver under red pantiles, a balcony upstairs between granite piers;
// and Seapink, the cream end of the slate terrace beside them, with its balcony, its garden room and its gate.
// Read from P1018 (the backs, from the air), P1559, P1558 and P709 (the balconies), P1303 and P1290 (Seapink), solved together with the laser survey (photo-tools/house).
// Two frames: u along the front from its south-west end, o out from it to the sea, metres over mean sea. RED holds the five, PINK the end house.
// Judged: the rooms, the inner side of each back porch, what the hedges hide, the garden rooms' far sides. The sheets of clear glass before the balconies can't be drawn, only their edges.
import { PAINTS, block, chance, gutter, pipe, ridge, rolltiles, shiplap, timber } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { lettering } from './lettering.js';
import { POINTING, granite } from '../recipes.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) }), hexes = (l) => l.map(lin);
const RED = [-723.74, -5861.06, 0.808, -0.5892], PINK = [-706.09, -5863.88, 0.8078, -0.5894];
const SILVER = [0x918b83, 0x857f77, 0x9b958c, 0x7b756d, 0x8b8479], WARM = [0x7a6350, 0x6c5746, 0x86705c, 0x655243], BOARDS = of('boards', 0x857f76), BROWN = of('boards', 0x74604f), GAP = of('render', 0x2c2824), DIM = of('boards', 0x4d463e);
const OAK = gloss(0x8a6440, 'brown'), AGED = gloss(0x786552, 'brown'), GREY = gloss(0x6b655d, 'brown'), BLUE = gloss(0x8fb2c4), BLACK = gloss(0x24262a, 'black'), STEEL = of('render', 0xc3c7ca), EDGE = gloss(0x9fbab8), CANVAS = of('render', 0xd9cfb6), WICKER = of('boards', 0x66564a), CUSHION = of('render', 0xb9b4a6);
const TONES = [0x764535, 0x6d3d2e, 0x7f4d3b, 0x64382b, 0x855743, 0x5b3d32, 0x734030, 0x79493a], FAR = of('pantile', 0x74463a), CREST = of('concrete', 0x8a5544), GOLDEN = [0x7f5c38, 0x7a5034];
const STONES = { tones: hexes([0xa1968a, 0x93887b, 0xaca093, 0x857a6d, 0x9b8c78, 0xb3a99b, 0x8d8272]), look: of('rubble', 0x9b8f80), mortar: POINTING.tan, high: [0.14, 0.32], long: [0.18, 0.6], split: 0.45 }, LOOSE = [0xa1968a, 0x93887b, 0xaca093, 0x857a6d, 0x9b8c78].map((h) => of('concrete', h));

// The section of the five: every height and place across them.
const R = { o: -3.5, y: 15.8 }, E = { o: 0.6, y: 12.86 }, B = { o: -7.66, y: 12.94 }, FRONT = 0.42, INNER = -0.88, WALL = -7.31, PORCH = -9.36, LEAN = { o: -9.61, y: 10.74 }, HEAD = 11.62, DECK = 10.83, RAIL = 11.9;
const under = (o) => (o > R.o ? R.y - ((R.y - E.y) * (o - R.o)) / (E.o - R.o) : R.y - ((R.y - B.y) * (R.o - o)) / (R.o - B.o)) - 0.05, lean = (o) => HEAD - ((HEAD - LEAN.y) * (WALL - o)) / (WALL - LEAN.o) - 0.04;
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

// One of the five, from its party wall at `a` to the next at `b`; its balcony runs from s to s + 3.75. up: how much higher this block stands; floor: its ground floor. mirror: which way its porch lies behind.
function cottage(m, f, { a, b, s, up, floor, left, right, mirror, vents, seed, gold }) {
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
  const twin = hole(1.72, 2.82, floor + 0.08, y(10.42) - 0.1, { style: 'door', leaf: 'twin', leaves: 2, frame: BLUE, deep: 0.06 }), small = hole(0.62, 1.02, floor + 1.55, y(10.28) - 0.05, { style: { split: [] } }), [p0, p1] = turn(3.12, span), low = lean(PORCH) + up, [w0, w1] = turn(0, 3.12);
  boards(m, W, { u0: w0, u1: w1, o: -PORCH, y0: floor - 0.3, top: flatTop(low, w0, w1), tones: WARM, look: BROWN, seed: seed + 9, holes: [twin, small].sort((p, q) => p.u0 - q.u0) });
  boards(m, W, { u0: p0, u1: p1, o: -PORCH - 1.5, y0: floor - 0.3, top: flatTop(lean(PORCH + 1.5) + up, p0, p1), tones: WARM, look: BROWN, seed: seed + 11, holes: [{ u0: mirror ? p0 + 0.15 : p1 - 1.0, u1: mirror ? p0 + 1.0 : p1 - 0.15, y0: floor + 0.05, y1: floor + 2.05, style: 'door', leaf: 'boards', straps: false, paint: BLUE, sill: false, deep: 0.05 }] });
  { m.flat(W, [[mirror ? w1 : w0, -PORCH, floor - 0.3], [mirror ? w1 : w0, -PORCH - 1.5, floor - 0.3], [mirror ? w1 : w0, -PORCH - 1.5, low + 0.5], [mirror ? w1 : w0, -PORCH, low]], [mirror ? 1 : -1, 0, 0], BROWN); if (m.level > 0.6) { const c = mirror ? p1 : p0; post(m, W, c - (mirror ? 0.09 : 0), c + (mirror ? 0 : 0.09), -PORCH - 0.18, -PORCH, floor - 0.2, low, 0x9a8b76); post(m, W, Math.min(p0, p1), Math.max(p0, p1), -PORCH - 0.14, -PORCH - 0.02, low - 0.2, low, 0x6f5d4b, 'u'); } }
  if (fine) m.box(W, -b, -a, -WALL, -WALL + 0.05, y(HEAD), y(HEAD) + 0.12, of('render', 0x9aa6ad));

  // the ends: boards on a foot of granite
  for (const [u, way, on] of [[a, -1, left], [b, 1, right]]) {
    if (!on) continue; const { g, s: h } = side(f, u, way), L = [[WALL, under(WALL) + up], [R.o, under(R.o) + up], [FRONT, under(FRONT) + up]].map(([o, t]) => [h * o, t]).sort((p, q) => p[0] - q[0]), P = [[PORCH, lean(PORCH) + up], [WALL, lean(WALL) + up]].map(([o, t]) => [h * o, t]).sort((p, q) => p[0] - q[0]);
    boards(m, g, { u0: L[0][0], u1: L[2][0], y0: floor - 0.4, top: L, seed: seed + 21 }); boards(m, g, { u0: P[0][0], u1: P[1][0], y0: floor - 0.4, top: P, seed: seed + 23 });
    if (on === 'stone' && m.level < 2) m.box(g, Math.min(h * -6.6, h * FRONT), Math.max(h * -6.6, h * FRONT), 0, 0.38, floor - 0.4, y(10.58), STONES.look); else if (on === 'stone') { const c0 = Math.min(h * -6.6, h * FRONT), c1 = Math.max(h * -6.6, h * FRONT); granite(m, g, { u0: c0, u1: c1, o: 0.38, y0: floor - 0.4, top: [[c0, y(h > 0 ? 10.5 : 10.65)], [c1, y(h > 0 ? 10.65 : 10.5)]] }, 'coursed', { ...STONES, seed: seed + 25 }); m.flat(g, [[c0, 0, y(h > 0 ? 10.5 : 10.65)], [c1, 0, y(h > 0 ? 10.65 : 10.5)], [c1, 0.38, y(h > 0 ? 10.65 : 10.5)], [c0, 0.38, y(h > 0 ? 10.5 : 10.65)]], [0, 0, 1], LOOSE[2]);
      if (near) for (let i = 0; i < 17; i++) { const o = FRONT - 0.2 - i * 0.4, t = y(10.65) - ((FRONT - o) * 0.15) / 7, [x, , z] = g.at(h * o, 0.2, 0), r = 0.13 + 0.07 * chance(i * 3.3 + seed), tallS = 0.16 + 0.26 * chance(i * 7.1 + seed); m.mesh.lathe({ x, z, sides: 7, rings: [[r * 0.85, t - 0.04], [r, t + tallS * 0.4], [r * 0.75, t + tallS * 0.85], [0.02, t + tallS]], ...LOOSE[i % 5] }); } }
    for (const [o, t, v] of [[E.o, E.y, 1], [B.o, B.y, -1]]) { const c = [[R.o, 0.05, R.y + up - 0.02], [o, 0.05, t + up - 0.02], [o, 0.05, t + up - 0.24], [R.o, 0.05, R.y + up - 0.26]].map(([p, q, r]) => [h * p, q, r]); m.flat(g, c, [0, 1, 0], timber(g, 0x8c867c, 'u', v)); if (fine) m.flat(g, [[h * R.o, 0, R.y + up - 0.26], [h * o, 0, t + up - 0.24], [h * o, 0.09, t + up - 0.24], [h * R.o, 0.09, R.y + up - 0.26]], [0, 0, -1], DIM); }
  }
  if (fine && left === 'stone') { const { g, s: h } = side(f, a, -1), [x, y1, z] = g.at(h * -3.95, 0.42, y(14.72)), dir = [g.n[0] * 0.55 + f.n[0] * 0.8, 0.3, g.n[1] * 0.55 + f.n[1] * 0.8], sd = [-dir[2], 0, dir[0]], k = Math.hypot(sd[0], sd[2]), n = near ? 20 : 9, rim = Array.from({ length: n }, (_, i) => { const t = (i / n) * 6.2832, c = (Math.cos(t) * 0.33) / k, q = Math.sin(t) * 0.36; return [x + sd[0] * c - dir[0] * q * 0.3, y1 + q, z + sd[2] * c - dir[2] * q * 0.3]; }); m.mesh.poly(rim, of('render', 0xd9d9d4)); m.mesh.poly([...rim].reverse(), of('render', 0xb9b9b4)); for (const v of [14.5, 14.95]) m.mesh.bar(g.at(h * -3.6, 0.02, y(v)), g.at(h * -3.95, 0.36, y(14.72)), 0.018, GREY, 5); } // the dish on the end wall (P709)
  // the roofs
  const tones = hexes([...TONES, ...(gold ? GOLDEN : [])]), lay = (o, t, p) => rolltiles(m, f, { u0: a - over, u1: b + over2, mid: p ? p.o : R.o, ridge: (p ? p.y : R.y) + up, o, y: t + up, wide: 0.236, rolls: 1, high: 0.045, tones, far: FAR, seed: seed + o });
  lay(E.o, E.y); lay(B.o, B.y); lay(LEAN.o, LEAN.y, { o: WALL, y: HEAD });
  if (near) ridge(m, f, a - over, b + over2, R.o, R.y + up + 0.13, 0.72, CREST, { r: 0.13, long: 0.42 }); else if (fine) m.box(f, a - over, b + over2, R.o - 0.12, R.o + 0.12, R.y + up + 0.02, R.y + up + 0.12, CREST);
  if (!fine) return;
  m.flat(f, [[a - over, FRONT, under(FRONT) + up - 0.02], [b + over2, FRONT, under(FRONT) + up - 0.02], [b + over2, E.o, E.y + up - 0.05], [a - over, E.o, E.y + up - 0.05]], [0, 0, -1], DIM);
  const gut = (o, t, way) => (near ? gutter(m, f, a - over, b + over2, o, t, BLACK, way) : m.box(f, a - over, b + over2, Math.min(o, o + way * 0.11), Math.max(o, o + way * 0.11), t - 0.07, t + 0.03, BLACK, { under: true, back: true })); gut(E.o - 0.03, y(E.y) - 0.03, 1); gut(B.o + 0.03, y(B.y) - 0.03, -1); gut(LEAN.o + 0.03, y(LEAN.y) - 0.03, -1);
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

// --- Seapink
const CREAM = of('render', 0xd6cfbd), BEIGE = of('render', 0xc2ab92), WHITE = gloss(0xe6e7e4), SLATE = of('slate', 0x7c8884), PALEBLUE = gloss(0x9cb8cc), LINE = of('render', 0xb0a792), SILL = of('slate', 0x55595c), POT = of('render', 0xb98f66), CAP = of('slate', 0x5c6163), FRAME = gloss(0x9a7046, 'brown');
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: PALEBLUE, frame: 0.075, deep: 0.17, sill: false, ajar: false, ...more });
function seapink(m) {
  const f = new Frame(...PINK), fine = m.level > 1, near = m.level > 2, L = 6.72, FOOT = 7.0, TOP = -3.39, Y = 14.88, EAVE = [0.16, 12.4], REAR = -6.75, BACKEAVE = [-6.92, 12.4], at = (o) => (o > TOP ? Y - ((Y - EAVE[1]) * (o - TOP)) / (EAVE[0] - TOP) : Y - ((Y - BACKEAVE[1]) * (TOP - o)) / (TOP - BACKEAVE[0])) - 0.04, W = f.back(0, 0);
  const front = [{ u0: 0.6, u1: 1.42, y0: 10.12, y1: 12.05, style: { split: [], grid: [1, 1] }, make: 'casement', paint: FRAME, frame: 0.09, deep: 0.16, sill: false, ajar: false }, sash(2.3, 3.08, 11.0, 12.03, { style: { split: [0.5] }, make: 'casement' }), sash(5.6, 6.15, 11.15, 12.05), { u0: 0.3, u1: 2.55, y0: 7.35, y1: 9.42, style: { split: [0.28, 0.72] }, make: 'casement', paint: FRAME, frame: 0.09, deep: 0.14, sill: false, ajar: false }];
  m.wall(f, { u0: 0, u1: L, y0: FOOT, top: [[0, at(0)], [L, at(0)]], look: CREAM, holes: front });
  const { g: S, s } = side(f, 0, -1), hole = (a, b, y0, y1, more) => sash(Math.min(s * a, s * b), Math.max(s * a, s * b), y0, y1, more), line = [[REAR, at(REAR)], [TOP, at(TOP)], [0, at(0)]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]);
  m.wall(S, { u0: line[0][0], u1: line[2][0], y0: FOOT, top: line, look: CREAM, holes: [hole(-5.45, -4.62, 10.7, 12.03), hole(-2.05, -1.2, 10.7, 12.03), hole(-2.0, -1.35, 8.75, 9.43)] });
  m.wall(W, { u0: -L, u1: 0, o: -REAR, y0: FOOT, top: [[-L, at(REAR)], [0, at(REAR)]], look: CREAM, holes: [{ u0: -2.3, u1: -1.4, y0: 7.35, y1: 9.35, style: 'door', leaf: 'glazed', paint: BLUE, frame: BLUE, sill: false, deep: 0.1 }, sash(-1.4, -0.55, 10.75, 11.95)] });
  m.roof(f, { u0: -0.12, u1: L, mid: TOP, ridge: Y, front: [0, at(0) + 0.04], back: [REAR, at(REAR) + 0.04], cover: SLATE, eaves: 0.16, spout: BLACK, tiles: null });
  for (const [o, y] of [EAVE, BACKEAVE]) m.flat(S, [[s * TOP, 0.12, Y], [s * o, 0.12, y], [s * o, 0.12, y - 0.2], [s * TOP, 0.12, Y - 0.24]], [0, 1, 0], PALEBLUE);
  m.box(f, 0, L, 0, 0.1, at(0) - 0.17, at(0) + 0.0, PALEBLUE, { under: true });
  if (near) ridge(m, f, -0.12, L, TOP, Y + 0.11, 0.7, CREST, { r: 0.12, long: 0.42 }); else if (fine) m.box(f, -0.12, L, TOP - 0.11, TOP + 0.11, Y + 0.01, Y + 0.1, CREST);
  // the stack, its slate cap and ringed pot
  m.box(f, 3.86, 4.62, TOP - 0.38, TOP + 0.38, Y - 0.6, 15.84, CREAM, { back: true }); if (m.level > 0.6) { m.box(f, 3.78, 4.7, TOP - 0.46, TOP + 0.46, 15.84, 15.9, CAP, { back: true, under: true }); const [x, , z] = f.at(4.24, TOP, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: near ? [[0.12, 15.9], [0.11, 16.15], [0.13, 16.16], [0.13, 16.2], [0.11, 16.21], [0.11, 16.27], [0.13, 16.28], [0.13, 16.32], [0.11, 16.33], [0.11, 16.39], [0.14, 16.4], [0.14, 16.45], [0.08, 16.55], [0.01, 16.56]] : [[0.12, 15.9], [0.12, 16.5], [0.01, 16.55]], ...POT }); }

  // the wing behind: white boards over render, slate over it, dark posts each side of its windows
  const P = 3.3, Q = L, C = 5.0, END = -12.6, WE = 11.88, WT = 13.4, wy = (u) => WT - ((WT - WE) * Math.abs(u - C)) / (C - P + 0.12) - 0.04, SPLIT = 9.38, E2 = W;
  const gable = [sash(-5.45, -4.55, 8.2, 9.42, { paint: BLUE, deep: 0.08 }), sash(-5.45, -4.55, 10.7, 12.1, { paint: BLUE, deep: 0.08 })], gtop = [[-Q, wy(Q)], [-C, wy(C)], [-P, wy(P)]];
  m.wall(E2, { u0: -Q, u1: -P, o: -END, y0: FOOT, top: [[-Q, SPLIT], [-P, SPLIT]], look: BEIGE, holes: [{ ...gable[0], y1: SPLIT - 0.03 }] }); m.wall(E2, { u0: -Q, u1: -P, o: -END, y0: SPLIT, top: gtop, look: WHITE, holes: [gable[1]] });
  if (near) shiplap(m, E2, { o: -END, y0: SPLIT, y1: WT - 0.05, span: (y) => { const k = Math.min(1, (WT - 0.04 - y) / (WT - WE)), h = (C - P + 0.12) * k; return [Math.max(-Q, -C - h), Math.min(-P, -C + h)]; }, holes: [gable[1], { u0: -5.62, u1: -5.45, y0: SPLIT, y1: 13 }, { u0: -4.55, u1: -4.38, y0: SPLIT, y1: 13 }] }, WHITE, { high: 0.16, thick: 0.018 });
  const { g: V, s: v } = side(f, P, -1), vh = (a, b, y0, y1) => sash(Math.min(v * a, v * b), Math.max(v * a, v * b), y0, y1, { paint: BLUE, deep: 0.08 }), v0 = Math.min(v * END, v * REAR), v1 = Math.max(v * END, v * REAR), sideUp = [vh(-11.15, -10.05, 10.4, 11.55), vh(-7.65, -6.95, 10.4, 11.55)];
  m.wall(V, { u0: v0, u1: v1, y0: FOOT, top: [[v0, SPLIT], [v1, SPLIT]], look: BEIGE, holes: [vh(-9.4, -8.35, 7.7, 9.05)] }); m.wall(V, { u0: v0, u1: v1, y0: SPLIT, top: [[v0, wy(P)], [v1, wy(P)]], look: WHITE, holes: sideUp });
  if (near) shiplap(m, V, { o: 0, y0: SPLIT, y1: wy(P), span: () => [v0, v1], holes: [...sideUp, ...sideUp.flatMap((h) => [{ u0: h.u0 - 0.12, u1: h.u0, y0: SPLIT, y1: 12 }, { u0: h.u1, u1: h.u1 + 0.12, y0: SPLIT, y1: 12 }])] }, WHITE, { high: 0.16, thick: 0.018 });
  { const { g, s: k } = side(f, Q, 1), a = Math.min(k * END, k * REAR), b = Math.max(k * END, k * REAR); m.wall(g, { u0: a, u1: b, y0: FOOT, top: [[a, wy(Q)], [b, wy(Q)]], look: WHITE }); }
  { const w = new Frame(f.at(C, 0, 0)[0], f.at(C, 0, 0)[2], -f.n[0], -f.n[1]), half = C - P + 0.12, into = 4.4; m.roof(w, { u0: into, u1: -END + 0.1, mid: 0, ridge: WT, front: [half - 0.12, WE + 0.1], back: [-half + 0.12, WE + 0.1], cover: of('slate', 0x8b9698), eaves: 0.12, spout: BLACK, tiles: null }); if (fine) m.box(w, into, -END + 0.1, -0.1, 0.1, WT + 0.01, WT + 0.09, CREST, { back: true }); }
  if (fine) { const T = 0x6a5648; for (const u of [-5.62, -4.55]) post(m, E2, u, u + 0.17, -END, -END + 0.035, SPLIT - 0.1, 12.95, T); for (const h of sideUp) for (const u of [h.u0 - 0.12, h.u1]) post(m, V, u, u + 0.12, 0, 0.035, SPLIT - 0.1, wy(P), T); m.pipe(V, v * -11.85, 0, 7.2, wy(P), BLACK); m.pipe(E2, -Q + 0.06, -END, 7.2, WE, BLACK); for (const h of [...sideUp, gable[1], gable[0]]) m.box(h === gable[1] || h === gable[0] ? E2 : V, h.u0 - 0.04, h.u1 + 0.04, (h === gable[1] || h === gable[0] ? -END : 0) - 0.06, (h === gable[1] || h === gable[0] ? -END : 0) + 0.06, h.y0 - 0.06, h.y0, BLUE, { under: true }); }
  // the slated hood over the back door, from the wing to the corner
  m.flat(f, [[0.1, REAR, 10.35], [P, REAR, 10.35], [P, -8.0, 9.68], [0.1, -8.0, 9.68]], [0, -1, 1.6], SLATE); if (m.level > 0.6) { m.box(f, 0.1, P, -8.02, -7.94, 9.52, 9.68, PALEBLUE, { under: true, back: true }); m.flat(f, [[0.1, REAR, 10.3], [P, REAR, 10.3], [P, -8.0, 9.6], [0.1, -8.0, 9.6]], [0, 0, -1], DIM); for (const u of [0.2]) post(m, f, u - 0.05, u + 0.05, -7.95, -7.85, 7.2, 9.55, 0x8a7a66); }

  // the garden room: timber posts and glass in front and to the left, stone at the right, red tiles
  const A = 2.7, Z = 6.56, MID = 4.63, GF = 5.4, GO = 5.58, GR = 11.24, GE = 9.62, half = 2.17, gy = (u) => GR - ((GR - GE) * Math.abs(u - MID)) / half - 0.05, F0 = 7.35, HEADG = 9.5, NOSE = f.at(0, GF, 0), N = new Frame(NOSE[0], NOSE[2], ...f.t), glass = (u0, u1, y0, more) => ({ u0, u1, y0, y1: HEADG, style: { split: [] }, make: 'casement', paint: FRAME, frame: 0.07, deep: 0.05, sill: false, ajar: false, ...more });
  m.wall(N, { u0: A, u1: 5.78, y0: FOOT, top: [[A, HEADG], [5.78, HEADG]], look: BOARDS, holes: [glass(2.98, 3.88, F0 + 0.05), glass(4.1, 4.98, F0 + 0.05), glass(5.24, 5.66, 8.6)] }); if (m.level < 2) m.wall(N, { u0: 5.78, u1: Z, y0: FOOT, top: [[5.78, HEADG], [Z, HEADG]], look: STONES.look }); else granite(m, N, { u0: 5.78, u1: Z, y0: FOOT, top: [[5.78, HEADG], [Z, HEADG]] }, 'coursed', { ...STONES, seed: 71 });
  m.wall(N, { u0: A, u1: Z, y0: HEADG, top: [[A, gy(A)], [MID, gy(MID)], [Z, gy(Z)]], look: of('boards', 0x5f5d5b) });
  if (near) for (let i = 0, y = HEADG + 0.16; y < GR - 0.2; i++, y += 0.15) { const k = Math.min(1, (gy(MID) - y - 0.12) / (gy(MID) - gy(A))), h = (MID - A) * k; if (h > 0.05) m.box(N, MID - h, MID + h, 0, 0.02 + 0.004 * chance(i), y, y + 0.142, { ...timber(N, [0x64625f, 0x5a5856, 0x6e6b67][i % 3], 'u', i) }, { under: true }); }
  { const { g, s: k } = side(f, A, -1), H = (a, b, y0, more) => ({ ...glass(Math.min(k * a, k * b), Math.max(k * a, k * b), y0, more) }), a = Math.min(k * 1.86, k * GF), b = Math.max(k * 1.86, k * GF); m.wall(g, { u0: a, u1: b, y0: FOOT, top: [[a, HEADG + 0.05], [b, HEADG + 0.05]], look: BOARDS, holes: [H(1.93, 2.68, F0 + 0.05), H(3.0, 3.85, F0 + 0.03, { style: 'door', leaf: 'glazed', plain: true, frame: FRAME }), H(4.12, 4.95, F0 + 0.05)].sort((p, q) => p.u0 - q.u0) });
    const c = [0, 1.86].map((o) => k * o).sort((p, q) => p - q), w = { u0: c[0], u1: c[1], y0: FOOT, top: c.map((q) => [q, HEADG + 0.05]) }; if (m.level < 2) m.wall(g, { ...w, look: STONES.look }); else granite(m, g, w, 'coursed', { ...STONES, high: [0.2, 0.42], seed: 73 });
    if (fine) for (const [p, q] of [[2.7, 2.96], [3.88, 4.1], [4.98, GF + 0.02]]) post(m, g, Math.min(k * p, k * q), Math.max(k * p, k * q), 0, 0.09, 7.2, HEADG, 0x928b80); }
  { const { g, s: k } = side(f, Z, 1), c = [0, GF].map((o) => k * o).sort((p, q) => p - q), w = { u0: c[0], u1: c[1], y0: FOOT, top: c.map((q) => [q, HEADG + 0.05]) }; if (m.level < 2) m.wall(g, { ...w, look: STONES.look }); else granite(m, g, w, 'coursed', { ...STONES, seed: 79 }); }
  { const w = new Frame(f.at(MID, 0, 0)[0], f.at(MID, 0, 0)[2], -f.n[0], -f.n[1]); for (const o of [half, -half]) rolltiles(m, w, { u0: -GO, u1: 0, mid: 0, ridge: GR, o, y: GE, wide: 0.236, rolls: 1, high: 0.045, tones: hexes([...TONES, 0x6f4a38]), far: FAR, seed: 81 + o }); if (near) ridge(m, w, -GO, 0, 0, GR + 0.12, 0.75, CREST, { r: 0.12, long: 0.42 }); else if (fine) m.box(w, -GO, 0, -0.1, 0.1, GR, GR + 0.1, CREST);
    if (fine) { for (const k of [1, -1]) { if (near) gutter(m, w, -GO, -0.05, k * (half - 0.03), GE - 0.03, BLACK, k); m.box(w, -GO, 0, Math.min(k * (half - 0.12), k * (half - 0.02)), Math.max(k * (half - 0.12), k * (half - 0.02)), GE - 0.2, GE - 0.03, PALEBLUE, { under: true, back: true }); } } }
  for (const k of [1, -1]) { m.flat(N, [[MID, 0.2, GR - 0.01], [MID + k * half, 0.2, GE - 0.01], [MID + k * half, 0.2, GE - 0.24], [MID, 0.2, GR - 0.25]], [0, 1, 0], PALEBLUE); if (fine) m.flat(N, [[MID, 0, GR - 0.2], [MID + k * half, 0, GE - 0.18], [MID + k * half, 0.2, GE - 0.18], [MID, 0.2, GR - 0.2]], [0, 0, -1], PALEBLUE); }
  if (!fine) return;
  for (const [p, q] of [[A - 0.02, 2.96], [3.9, 4.08], [5.0, 5.22], [5.66, 5.8]]) post(m, N, p, q, 0, 0.09, 7.2, HEADG, 0x928b80); post(m, N, A, 5.8, 0, 0.1, HEADG - 0.04, HEADG + 0.15, 0x89837a, 'u'); m.box(N, A - 0.1, Z, 0, 0.35, 7.15, F0, of('slate', 0x5c6468));
  // the balcony: a big beam, joists, a boarded side, rails and posts, on a post and a pier of granite
  const b0 = -0.08, b1 = 2.28, D = 1.36, DK = 10.05; post(m, f, b0, b1, 0, D, DK - 0.06, DK, 0x847d72, 'u'); post(m, f, b0 - 0.3, b1, D - 0.18, D - 0.02, 9.66, 9.96, 0x9a9279, 'u'); for (let i = 0; i < 5; i++) { const u = b0 + 0.12 + (i * (b1 - b0 - 0.24)) / 4; post(m, f, u - 0.05, u + 0.05, 0, D + 0.18, 9.93, DK - 0.04, 0x8c8468, 'o'); }
  for (const u of [b0 + 0.06, (b0 + b1) / 2, b1 - 0.06]) post(m, f, u - 0.045, u + 0.045, D - 0.06, D + 0.04, 9.75, 11.1); post(m, f, b0, b1, D - 0.07, D + 0.05, 11.09, 11.15, 0x8f887e, 'u'); for (const u of [b0 + 0.04, b1 - 0.04]) post(m, f, u - 0.05, u + 0.05, 0, D, 11.09, 11.15, 0x8f887e, 'o');
  { const { g, s: k } = side(f, b0, -1); for (let i = 0; i < 7; i++) m.box(g, Math.min(0, k * D), Math.max(0, k * D), -0.03, 0, DK + 0.02 + i * 0.148, DK + 0.02 + i * 0.148 + 0.14, timber(g, [0x5f5e60, 0x57565a, 0x68666a][i % 3], 'u', i), { back: true }); }
  if (near) for (const [p, q] of [[b0 + 0.12, 1.04], [1.16, b1 - 0.12]]) { for (const y of [DK + 0.03, 10.98]) m.box(f, p, q, D - 0.01, D + 0.002, y, y + 0.01, EDGE, { back: true, under: true }); for (const u of [p, q]) m.box(f, u - 0.005, u + 0.005, D - 0.01, D + 0.002, DK + 0.03, 10.99, EDGE, { back: true }); }
  tubChair(m, f, 0.75, 0.55, DK, 0.5); tubChair(m, f, 1.75, 0.6, DK, -0.5); post(m, f, 1.8, 1.96, D - 0.18, D - 0.02, 7.2, 9.68, 0x928b80); pier(m, f, -0.42, 0.14, 0.2, 1.5, FOOT, 9.6, 83);
  for (const [u, y] of [[1.85, 11.98], [1.3, 9.56]]) { const [x, , z] = f.at(u, 0.05, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.02, y - 0.09], [0.13, y - 0.06], [0.15, y], [0.13, y + 0.06], [0.02, y + 0.09]], ...BLACK }); }
  // lines in the render, slate sills, pipes, gutters
  for (const y of [9.96, 12.3]) m.box(S, Math.min(0, s * REAR), Math.max(0, s * REAR), 0, 0.012, y, y + 0.03, LINE, { under: true }); for (const [a, b, y] of [[-5.5, -4.57, 10.7], [-2.1, -1.15, 10.7]]) m.box(S, Math.min(s * a, s * b), Math.max(s * a, s * b), -0.1, 0.05, y - 0.04, y, SILL, { under: true }); m.box(f, 5.55, 6.2, -0.1, 0.05, 11.11, 11.15, SILL, { under: true });
  if (near) pipe(m, f, L - 0.12, 0, 7.3, at(0) - 0.1, BLACK, 0.18); else m.pipe(f, L - 0.12, 0, 7.3, at(0), BLACK);
}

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

// The old cabbage palm by the drive: a stout grey trunk, four arms and a dark head on each (P1558, P1303).
const HEADS = [[-0.8, -0.6, 10.9], [0.5, -0.3, 11.25], [0.95, 0.3, 10.35], [-0.1, -0.25, 9.65]], PALMBARK = of('rubble', 0x8d8377);
function oldPalm(m, f, u, o) {
  const at = (a, b, y) => { const [x, , z] = f.at(u + a, o + b, 0); return [x, y, z]; }, sides = m.level > 2 ? 12 : 6;
  m.mesh.bar(at(0, 0, 6.8), at(0.03, 0, 8.3), 0.17, PALMBARK, sides); m.mesh.bar(at(0.03, 0, 8.25), at(-0.05, -0.05, 9.3), 0.145, PALMBARK, sides);
  for (const [a, b, y] of HEADS) { m.mesh.bar(at(-0.05, -0.05, 9.2), at(a * 0.6, b * 0.6, 9.2 + (y - 9.2) * 0.55), 0.085, PALMBARK, sides); m.mesh.bar(at(a * 0.6, b * 0.6, 9.2 + (y - 9.2) * 0.53), at(a, b, y), 0.07, PALMBARK, sides); }
  plant(m.mesh, HEADS.map(([a, b, y], i) => { const [x, , z] = at(a, b, 0); return ['darkcrown', x, z, y, 1.5, i]; }), m.level);
}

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
function gardenPink(m) {
  const f = new Frame(...PINK); rowsOf(m, 'pink'); oldPalm(m, f, -1.2, 10.8); clippedHedge(m.mesh, on(f, [[-3.75, 5.9], [-1.3, 6.3]], 7.35), { high: 1.45, wide: 0.95, leaf: 0.8, coat: 2.4, tint: LEAF, under: 0x2c3620 }, m.level);
  { const l = [[-0.3, 1.4], [-2.6, 3.4], [-4.3, 5.8], [-5.05, 9.2], [-4.25, 9.25]]; for (let i = 1; i < l.length; i++) { const A = f.at(...l[i - 1], 0), B2 = f.at(...l[i], 0), g = new Frame(A[0], A[2], B2[0] - A[0], B2[2] - A[2]); m.box(g, 0, Math.hypot(B2[0] - A[0], B2[2] - A[2]), -0.17, 0.17, 6.7, 7.85, STONES.look, { back: true }); } }
  if (m.level < 2) return; paving(m, f, 0.2, 2.6, 0.02, 5.6, 7.3); boulderWall(m, f, [[-0.3, 1.4], [-2.6, 3.4], [-4.3, 5.8], [-5.05, 9.15]].map(([u, o], i) => [u, o, 6.8, [8.9, 8.1, 7.95, 7.95][i]]), { looks: LOOSE, side: 1, wide: 0.5, size: 0.42, seed: 5 }); boulderWall(m, f, [[-5.05, 9.2], [-4.25, 9.25]].map(([u, o]) => [u, o, 6.8, 7.95]), { looks: LOOSE, side: 1, wide: 0.45, size: 0.4, seed: 9 });
  { const A = f.at(-4.98, 9.52, 0), g = new Frame(A[0], A[2], f.t[0], f.t[1]); m.box(g, 0.2, 0.66, -0.02, 0.012, 7.82, 7.93, of('slate', 0x34383d), { back: true, under: true }); lettering(m, g, 'seapink', { mid: 0.43, o: 0.0145, y: 7.851, high: 0.048, wide: 0.35, look: of('render', 0xe6e6e1) }); }
  { const A = f.at(-4.13, 9.3, 0), B2 = f.at(-3.3, 10.05, 0), g = new Frame(A[0], A[2], B2[0] - A[0], B2[2] - A[2]); for (let i = 0; i < 7; i++) { const u = i * 0.105; m.box(g, u + 0.003, u + 0.102, -0.015, 0.012, 7.05, 8.12 + 0.07 * Math.sin(((i + 0.5) / 7) * Math.PI), timber(g, SILVER[i % 5], 'y', i), { back: true }); } for (const y of [7.35, 7.9]) for (const o of [[-0.05, -0.015]]) m.box(g, 0, 0.74, ...o, y, y + 0.09, timber(g, 0x7f786d, 'u'), { back: true, under: true }); m.box(g, 0.56, 0.78, 0.012, 0.03, 7.98, 8.02, STEEL); m.box(g, -0.1, 0, -0.06, 0.06, 6.9, 8.2, timber(g, 0x8a8378, 'y'), { back: true }); m.box(g, 0.75, 0.86, -0.06, 0.06, 6.9, 8.2, timber(g, 0x8a8378, 'y'), { back: true }); }
  tubChair(m, f, 1.75, 2.9, 7.3, 0.6, 0.62); tubChair(m, f, 2.25, 1.6, 7.3, 2.4, 0.62); { const [x, , z] = f.at(2.2, 5.9, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 7, rings: [[0.17, 7.3], [0.24, 7.62], [0.26, 7.63], [0.26, 7.7], [0.2, 7.69], [0.01, 7.66]], ...of('concrete', 0xa35f41) }); }
}

const by = (...draw) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); for (const d of draw) d(m); };
export const SEA_GARDEN = {
  493958947: by(five('crab'), gardenBack),
  493958946: by(five('clam')),
  493958944: by(five('scallop')),
  493958943: by(five('shrimp'), gardenRed),
  493958942: by(five('spindrift')),
  493958129: by(seapink, gardenPink),
};
