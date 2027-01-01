// The long granite row beside Endeavour at the Flying Boat slip, New Grimsby, Tresco: three cottages under one roof, from the north Puffin, Tern and Kittiwake, with their gardens, the walls
// between them, the decks and steps up to their doors, and the bank below with its three flights of steps to the beach.
// Read from P1255 and P1239 (from the water), P1563 (from the air, the front), P1555 (from the air, the north end) and P1240 (from the air, the back). Nine cameras, this row and the three
// houses behind it were solved together with the laser survey: mostly within 2 pixels, and 0.05 m of the survey. OpenStreetMap's outlines lie some 3 m off both and are not used.
// Judged: doors and windows under the back eave (hedges hide them), the south end wall, all rooms, how far the paving before the doors reaches, each plant's own place, the landing's posts.
// s runs south along the front from its north end, o out to the sea from the edge of the front eave; heights are above mean sea level.
import { clippedHedge, plant } from '../garden.js';
import { ashlar, chance, cobble, tub } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { turn } from './slipterrace.js';
import { crag } from '../kit/yardwalls.js';
import { gabledWing as wing, tonedBoards as boarded } from '../kit/walls.js';
import { gloss, of } from '../kit/basics.js';
import { mat } from '../kit/planting.js';
import { thinRails as rails, timberSteps as flight } from '../kit/metal.js';

export const ROW = new Frame(-1082.849, -4916.105, -0.40397, 0.91477);
const STONE = of('rubble', 0xbfb4a2), MORTAR = of('concrete', 0xc2b8a7), TONES = [0xcdbfae, 0xb5a798, 0xdacdbc, 0xa39384, 0xcfb9a2, 0xbfb3a6, 0xe0d5c4, 0xb29c88, 0xa79f95, 0x94877a, 0xd2bdaa].map(lin);
const ROUGH = [0x8c7f6c, 0x776b5a, 0xa19379, 0x6b6051, 0x94866f, 0x837763].map(lin), ROUGHCAST = of('render', 0x9b9488), CEMENT = of('render', 0xa79f91), CAP = of('render', 0x989184), LEAD = of('render', 0xb9b6ae);
const WHITE = gloss(0xf1f0ea), BLUE = gloss(0xa3bfd2), GUTTER = gloss(0x2c3b33), BLACK = gloss(0x232427), TIMBER = of('boards', 0x9c8b6c), GREYED = of('boards', 0x8f8674), DARKWOOD = of('boards', 0x54483a), CABINET = gloss(0x2f5a40), RIDGE = of('coping', 0x8f7a56);

// Slates gone dark, pale rounds of lichen along the front eave, a wash of orange below each chimney where the rain runs off it, and a little everywhere (P1255, P1563).
const STACKS = [6.87, 15.24, 26.09], SLATE = lin(0x47474b), ORANGE = lin(0x9a7638), PALE = lin(0xa9a294), RUST = lin(0x6b5a42), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.min(1, Math.max(0, t)));
const stain = ([x, , z]) => {
  const dx = x - ROW.x, dz = z - ROW.z, s = dx * ROW.t[0] + dz * ROW.t[1], d = -(dx * ROW.n[0] + dz * ROW.n[1]), n = Math.max(0, Math.sin(s * 2.3 + d * 1.1) * Math.sin(d * 2.9 - s * 0.8));
  let c = mix(SLATE, RUST, 0.35 * n + 0.12); for (const k of STACKS) { const t = Math.abs(d - 2.99); if (t < 2.6) c = mix(c, ORANGE, 0.85 * Math.exp(-(((s - k - 0.25 * t) / (0.35 + 0.16 * t)) ** 2)) * (1 - t / 2.9)); }
  return mix(c, PALE, d < 1.2 ? 0.75 * Math.max(0, Math.sin(s * 5.1) * Math.sin(s * 1.7 + 1)) * (1 - d / 1.3) : 0);
};
const SLATES = { layer: LAYER.slate, color: SLATE, stain };
const R = 12.24, MID = 2.99, K = 0.645, y = (d) => R - K * Math.abs(d - MID), W0 = 0.2, W1 = 8.9, FOOT = 5.0, NORTH = 0.1, SOUTH = 33.14;

// The front's openings: a tall white frame in each, small panes, with a row of its own along the top.
const sash = (u0, u1, y0, y1, grid, more) => ({ u0, u1, y0, y1, style: { split: [], grid }, make: 'casement', paint: WHITE, deep: 0.12, sill: false, ajar: false, ...more });
const french = (a, b, y0, bar, top, rows) => [{ ...sash(a, b, y0, bar, [2, rows]), style: { split: [0.5], grid: [2, rows] } }, { ...sash(a, b, bar, top, [2, 1]), style: { split: [0.5], grid: [2, 1] } }];
const tall = (a, b, ...at) => at.slice(1).map((h, i) => sash(a, b, at[i], h, [2, at.length > 3 && i === 1 ? 2 : i === at.length - 2 ? 1 : at.length > 3 ? 1 : 2], { sill: i === 0 }));
const COTTAGE = {
  493954851: { name: 'Puffin', s: [NORTH, 10.85], front: [...french(2.28, 3.9, 7.85, 9.62, 10.2, 4), ...tall(7.1, 7.85, 8.45, 9.65, 10.25), sash(7.12, 7.8, 6.95, 7.95, [2, 2], { sill: true })], back: [{ u0: 4.9, u1: 5.8, y0: 5.5, y1: 7.5, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false, deep: 0.1 }, sash(2.4, 3.3, 6.35, 7.4, [2, 2], { sill: true })], light: [2.3, 3.0, 7.35, 8.5], pipes: [0.5, 4.05] },
  493954852: { name: 'Tern', s: [10.85, 21.9], front: [...tall(11.1, 11.85, 8.45, 9.65, 10.25), sash(11.15, 11.85, 6.95, 7.97, [2, 2], { sill: true }), ...french(15.25, 16.95, 7.95, 9.65, 10.2, 4), ...tall(20.3, 21.15, 8.0, 8.62, 9.75, 10.25)], back: [{ u0: 17.0, u1: 17.9, y0: 5.5, y1: 7.5, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false, deep: 0.1 }, sash(19.3, 20.2, 6.35, 7.4, [2, 2], { sill: true })], pipes: [14.95, 17.05] },
  493954853: { name: 'Kittiwake', s: [21.9, SOUTH], front: [...tall(24.5, 25.35, 8.4, 9.65, 10.25), sash(24.55, 25.4, 6.7, 7.9, [2, 2], { sill: true }), ...french(28.75, 30.55, 7.55, 9.45, 10.15, 5)], back: [{ u0: 29.4, u1: 30.3, y0: 5.5, y1: 7.5, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false, deep: 0.1 }, sash(27.4, 28.4, 6.35, 7.4, [2, 2], { sill: true })], pipes: [32.7] },
};
const stones = (m, f, wall, seed, more) => (m.level > 1 ? ashlar(m, f, wall, { look: STONE, mortar: MORTAR, tones: TONES, high: m.level > 2 ? [0.14, 0.31] : [0.2, 0.36], long: m.level > 2 ? [0.18, 0.74] : [0.3, 0.9], split: m.level > 2 ? 0.3 : 0, seed, joint: 0.012, vary: 0.26, rag: m.level > 2 ? 0.045 : 0, ...more }) : m.wall(f, { ...wall, look: STONE }));

function house(m, id) {
  const H = COTTAGE[id], f = ROW, [s0, s1] = H.s, fine = m.level > 1, first = s0 === NORTH, last = s1 === SOUTH, g = f.back(0, -W1), c = STACKS[Object.keys(COTTAGE).indexOf(String(id))];
  // from afar the strip over the upper windows is too narrow to be drawn, so they reach the eave
  const front = m.level < 2 ? H.front.map((h) => (h.y1 > 10.1 ? { ...h, y1: y(W0) } : h)) : H.front;
  stones(m, f, { u0: s0, u1: s1, o: -W0, y0: FOOT, top: [[s0, y(W0)], [s1, y(W0)]], holes: front }, 11 + s0);
  m.wall(g, { u0: -s1, u1: -s0, y0: FOOT, top: [[-s1, y(W1)], [-s0, y(W1)]], look: ROUGHCAST, holes: H.back.map((h) => turn(h)) });
  if (first) stones(m, f.across(NORTH, 0, -1), { u0: -W1, u1: -W0, y0: FOOT, top: [[-W1, y(W1)], [-MID, R - 0.03], [-W0, y(W0)]], holes: [sash(-3.4, -2.2, 8.0, 10.1, [3, 4], { sill: true }), sash(-3.4, -2.2, 10.1, 10.56, [3, 1])] }, 5);
  if (last) stones(m, f.across(SOUTH, 0, 1), { u0: W0, u1: W1, y0: FOOT, top: [[W0, y(W0)], [MID, R - 0.03], [W1, y(W1)]] }, 7);
  m.roof(f, { u0: first ? 0 : s0, u1: last ? 33.24 : s1, mid: -MID, ridge: R, front: [-W0, y(W0)], back: [-W1, y(W1)], cover: SLATES, eaves: 0.2, tiles: RIDGE, spout: GUTTER });
  stack(m, f, c);
  if (H.light) { const [a, b, p, q] = H.light; if (fine) m.skylight(f, { u0: a, u1: b, mid: -MID, ridge: R, o: -W1, y: y(W1), from: (p - MID) / (W1 - MID), to: (q - MID) / (W1 - MID) }); }
  if (fine) for (const s of H.pipes) m.pipe(f, s, -W0, 5.95, y(W0) - 0.15, GUTTER);
}

// A stack of cement on the ridge under a cap that spreads like a table (P1255).
function stack(m, f, s) {
  const o = -MID, w = 0.37, l = 0.33, top = R + 1.12, ring = (g, h) => [[s - w - g, o - l - g, h], [s + w + g, o - l - g, h], [s + w + g, o + l + g, h], [s - w - g, o + l + g, h]], out = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  m.box(f, s - w, s + w, o - l, o + l, R - 0.35, top - 0.27, CEMENT, { back: true }); if (m.level < 1) { m.box(f, s - w - 0.2, s + w + 0.2, o - l - 0.2, o + l + 0.2, top - 0.3, top, CAP, { under: true, back: true }); return; }
  const a = ring(0, top - 0.27), b = ring(0.15, top - 0.09); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.flat(f, [a[i], a[j], b[j], b[i]], [...out[i], -1], CAP); }
  m.box(f, s - w - 0.18, s + w + 0.18, o - l - 0.18, o + l + 0.18, top - 0.09, top, CAP, { under: true, back: true });
  if (m.level > 1) for (const d of [1, -1]) m.box(f, s - w - 0.03, s + w + 0.03, d > 0 ? o + l : o - l - 0.03, d > 0 ? o + l + 0.03 : o - l, R - 0.3, R + 0.12, LEAD, { back: true });
}

// The two wings behind, of rough render: the wide one astride the wall between Puffin and Tern, with a small gabled porch before it, and Kittiwake's.
function wings(m, id) {
  const f = ROW, look = { cover: SLATES, foot: FOOT, spout: BLACK, tiles: RIDGE, from: W1 };
  if (id === 493954852) {
    const k = 0.573, w = 4.16, E = 12.2 - k * w; wing(m, f, { ...look, a: 11.27, w: [w, w], R: 12.2, E, d0: MID + 0.06, d1: 12.0, walls: [ROUGHCAST, ROUGHCAST], holes: [sash(9.45, 10.2, 8.9, 10.25, [2, 2], { sill: true }), sash(12.2, 13.05, 8.7, 9.7, [2, 2], { sill: true })] });
    wing(m, f, { ...look, a: 10.4, w: [2.1, 2.1], R: 8.5, E: 7.3, d0: 12.0, d1: 13.45, from: 12.0, walls: [ROUGHCAST, ROUGHCAST], holes: [{ u0: 9.95, u1: 10.85, y0: 5.55, y1: 7.55, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false, deep: 0.1 }], right: [sash(12.35, 13.05, 6.2, 7.1, [2, 2])] });
    if (m.level > 1) m.skylight(f.across(11.27, 0, 1), { u0: 5.7, u1: 6.5, mid: 0, ridge: 12.2, o: w, y: E, from: 0.95 / w, to: 1.85 / w });
  }
  if (id === 493954853) wing(m, f, { ...look, a: 23.97, w: [2.3, 2.3], R: 11.83, E: 10.43, d0: MID + 0.7, d1: 12.05, walls: [ROUGHCAST, ROUGHCAST], holes: [sash(23.6, 24.5, 8.85, 10.15, [2, 2], { sill: true })], right: [sash(10.2, 11.0, 6.45, 7.5, [2, 2], { sill: true })] });
}

// The survey's height of the ground, dm, every 2 m along from s = -4 and every metre out from o = 0.
const LAND = [[55,56,60,64,68,68,66,64,60,55,50,44,37,31,28,27],[56,58,62,66,67,67,67,64,60,55,51,44,36,31,28,27],[57,58,59,60,65,67,66,66,63,58,52,45,37,31,29,27],[57,58,59,59,61,62,62,61,59,54,48,41,34,30,29,27],[56,58,59,59,59,58,56,54,51,47,42,36,32,30,29,27],[57,58,59,61,62,62,60,58,54,48,42,37,33,31,29,28],[59,60,60,61,62,63,62,60,57,49,42,37,33,31,29,28],[61,61,60,60,61,62,62,60,57,50,42,37,33,31,29,28],[61,61,60,61,62,63,65,65,61,53,44,37,33,31,29,28],[61,61,61,61,62,63,65,66,63,55,45,37,33,31,30,28],[60,60,60,60,61,62,62,61,57,52,45,39,34,32,30,28],[58,59,60,60,59,58,57,56,53,48,41,37,34,32,30,29],[57,58,60,61,61,61,61,60,57,50,42,36,34,32,31,29],[57,58,60,62,64,64,63,62,58,50,42,37,34,32,31,29],[56,58,60,62,64,64,64,63,61,54,46,38,34,33,31,30],[56,58,60,62,64,64,64,62,59,54,47,39,35,33,31,30],[56,58,60,61,63,62,61,59,55,51,45,39,35,33,31,30],[58,59,60,61,61,59,57,54,52,49,44,40,36,33,32,30],[60,61,61,61,60,58,55,52,49,46,43,40,37,34,32,31],[62,62,63,62,61,58,56,53,51,48,46,43,40,37,33,31],[61,61,61,61,60,58,56,54,51,49,47,44,42,38,34,32],[62,61,61,60,60,59,57,55,52,50,48,45,42,39,35,32],[65,65,65,63,61,59,58,56,54,52,49,45,42,39,35,33],[66,66,66,65,64,62,62,60,57,53,49,45,42,39,35,33]];
const land = (s, o) => { const i = Math.min(LAND.length - 1.001, Math.max(0, (s + 4) / 2)), j = Math.min(14.999, Math.max(0, o)), a = Math.floor(i), b = Math.floor(j), p = i - a, q = j - b; return ((LAND[a][b] * (1 - p) + LAND[a + 1][b] * p) * (1 - q) + (LAND[a][b + 1] * (1 - p) + LAND[a + 1][b + 1] * p) * q) / 10; };

// The three flights to the beach, [s0, s1], each from the end of a level way between rails.
export const DOWN = [[3.02, 3.98], [17.55, 18.45], [28.6, 29.5]];
const HEAD = [7.5, 6.2], TOE = [11.35, 3.45], PAVED = 6.07;
function down(m, [a, b], i) {
  const f = ROW, from = [4.2, 4.0, 3.4][i]; flight(m, f, [a, b], [TOE[0], TOE[1]], [HEAD[0], HEAD[1]], { tread: TIMBER, rail: TIMBER, side: GREYED }); if (m.level < 1) return;
  m.box(f, a, b, from, HEAD[0] + 0.02, HEAD[1] - 0.12, HEAD[1], GREYED, { back: true }); if (m.level < 2) return;
  for (const g of [a - 0.05, b + 0.05]) { for (const h of [0.55, 0.98]) m.box(f, g - 0.025, g + 0.025, from, HEAD[0], HEAD[1] + h - 0.09, HEAD[1] + h, TIMBER, { under: true, back: true }); for (const o of [from + 0.05, (from + HEAD[0]) / 2]) m.box(f, g - 0.045, g + 0.045, o - 0.045, o + 0.045, HEAD[1] - 0.3, HEAD[1] + 1.0, TIMBER, { back: true }); m.mesh.bar(f.at(g, TOE[0], TOE[1] + 0.55), f.at(g, HEAD[0], HEAD[1] + 0.55), 0.03, TIMBER, 5); }
}

// A garden wall of rough stone in lime gone dark, from [s, o] to [s, o], `wide` thick, its head uneven with stones set along it.
function wall(m, [a, p], [b, q], top0, top1, foot, wide, seed) {
  const f = ROW, L = Math.hypot(b - a, q - p), A = f.at(a, p, 0), B = f.at(b, q, 0), far = of('rubble', 0x8c7f6c), F = new Frame(A[0], A[2], (B[0] - A[0]) / L, (B[2] - A[2]) / L), w = wide / 2, line = [[0, top0], [L, top1]], back = F.back(L, 0), face = (g, u1, top, o, n) => (m.level > 1 ? ashlar(m, g, { u0: 0, u1, o, y0: foot, top }, { look: far, mortar: of('concrete', 0x5f5649), tones: ROUGH, high: [0.13, 0.27], long: [0.16, 0.52], seed: n, joint: 0.014, vary: 0.35, rag: m.level > 2 ? 0.06 : 0 }) : m.wall(g, { u0: 0, u1, o, y0: foot, top, look: far }));
  face(F, L, line, w, seed); face(back, L, [[0, top1], [L, top0]], w, seed + 1); face(F.across(L, w, 1), wide, [[0, top1], [wide, top1]], 0, seed + 2); face(F.across(0, -w, -1), wide, [[0, top0], [wide, top0]], 0, seed + 3);
  m.flat(F, [[0, -w, top0], [L, -w, top1], [L, w, top1], [0, w, top0]], [0, 0, 1], far);
  if (m.level > 1) for (let u = 0.12, i = 0; u < L - 0.05; i++) { const l = 0.2 + 0.22 * chance(seed + i * 3.1); cobble(m, F, u + l / 2 - 0.08, (chance(i + seed) - 0.5) * 0.08, top0 + ((top1 - top0) * u) / L + 0.04, [l * 1.05, wide * (0.75 + 0.3 * chance(i * 5 + seed)), 0.17 + 0.13 * chance(i * 7 + seed)], 0.2 * (chance(i) - 0.5), seed + i, { layer: LAYER.concrete, color: ROUGH[i % 6] }); u += l * (m.level > 2 ? 0.95 : 1.5); }
}
const planks = (m, f, u0, u1, o0, o1, h, look, n) => { if (m.level < 3) { m.box(f, u0, u1, o0, o1, h - 0.05, h, look, { under: true }); return; } for (let i = 0; i < n; i++) { const a = u0 + ((u1 - u0) * i) / n; m.box(f, a + 0.004, a + (u1 - u0) / n - 0.004, o0, o1, h - 0.035 + 0.004 * chance(i), h, look, { under: true }); } };
const slats = (m, f, u0, u1, o, y0, y1, look, n) => { if (m.level < 2) { m.box(f, u0, u1, o - 0.02, o + 0.02, y0, y1, look, { back: true, under: true }); return; } for (let i = 0; i < n; i++) { const a = y0 + ((y1 - y0) * i) / n; m.box(f, u0, u1, o - 0.012, o + 0.012, a, a + ((y1 - y0) / n) * 0.72, look, { back: true, under: true }); } };
const post = (m, u, o, y0, y1, look = TIMBER, r = 0.045) => m.box(ROW, u - r, u + r, o - r, o + r, y0, y1, look, { back: true });
const TEAK = [0xa89d8c, 0x9a8f7f, 0xb0a593].map((h) => of('boards', h));
function table(m, s, o, h) { // slatted, gone silver, its length along the house
  const f = ROW, w = 0.85, d = 0.45, top = h + 0.73, n = m.level > 2 ? 8 : 1; if (m.level < 2) return []; for (let k = 0; k < n; k++) m.box(f, s - w, s + w, o - d + (2 * d * k) / n + 0.005, o - d + (2 * d * (k + 1)) / n - 0.005, top - 0.03, top, TEAK[k % 3], { under: true, back: true });
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.box(f, s + a * (w - 0.1) - 0.035, s + a * (w - 0.1) + 0.035, o + b * (d - 0.08) - 0.035, o + b * (d - 0.08) + 0.035, h, top - 0.03, TEAK[1], { back: true }); m.box(f, s - w + 0.08, s + w - 0.08, o - d + 0.05, o + d - 0.05, top - 0.11, top - 0.03, TEAK[2], { back: true });
  return [[-0.42, -0.72, OUT], [0.45, -0.75, OUT], [-0.4, 0.74, OUT + Math.PI], [0.42, 0.78, OUT + Math.PI + 0.2], [1.25, 0.05, OUT + Math.PI / 2]].map(([a, b, q]) => set('seat', s + a, o + b, h, 0.58, q));
}
const set = (kind, s, o, h, size, turned = 0) => { const [x, , z] = ROW.at(s, o, 0); return [kind, x, z, h, size, turned]; }, SOUTHWARD = Math.atan2(ROW.t[1], ROW.t[0]), OUT = Math.atan2(ROW.n[1], ROW.n[0]);
// flags of stone before the doors
function flags(m, s0, s1, o0, o1, h) {
  if (m.level < 1) return; const base = of('concrete', 0x8b8172); m.flat(ROW, [[s0, o0, h - 0.012], [s1, o0, h - 0.012], [s1, o1, h - 0.012], [s0, o1, h - 0.012]], [0, 0, 1], base); m.box(ROW, s0, s1, o1 - 0.02, o1, h - 0.3, h - 0.012, base); if (m.level < 3) return;
  for (let o = o0, j = 0; o < o1 - 0.1; j++) { const D = Math.min(0.42 + 0.22 * chance(j * 3 + s0), o1 - o); for (let s = s0 - 0.4 * chance(j), i = 0; s < s1; i++) { const L = 0.45 + 0.5 * chance(i * 5 + j * 11 + s0), a = Math.max(s0, s) + 0.012, b = Math.min(s1, s + L) - 0.012, k = 0.8 + 0.35 * chance(i * 7 + j * 3); if (b - a > 0.05) m.flat(ROW, [[a, o + 0.012, h], [b, o + 0.012, h], [b, o + D - 0.012, h], [a, o + D - 0.012, h]], [0, 0, 1], { layer: LAYER.concrete, color: lin(0xa89c88).map((v) => v * k) }); s += L; } o += D; }
}
// a slender cabbage palm, bare to its one shaggy head
const palm = (m, s, o, foot, head, size, lean = [0, 0]) => { const a = ROW.at(s, o, foot - 0.2), b = ROW.at(s + lean[0], o + lean[1], head); m.mesh.bar(a, b, 0.075, of('rubble', 0x9a8b76), m.level > 2 ? 8 : 4); return ['saltcrown', b[0], b[2], head + 0.1, size, s]; };

const FINE_LAWN = { rough: 0.16, thick: 60, tall: 0, leaf: 0.42, leaves: [0x587431, 0x678039, 0x4c662a], under: [0x4d682b, 0x587232, 0x435b26] }, GREEN = { leaves: [0x536628, 0x62752d, 0x445723, 0x707c38, 0x3a4c20], under: [0x43531f, 0x4f6026, 0x37471b], thick: 34, tall: 0.3, long: 0.42, blades: [0x68773a, 0x8a8a58, 0x55682e] };
const DRY = { rough: 0.9, thick: 40, tall: 0.72, long: 0.62, leaves: [0x6a7038, 0x55652e, 0x7b7646], under: [0x565a30, 0x676239, 0x474f29], blades: [0x968a60, 0x6f7640, 0xa89a70, 0x5f6b38, 0x857c52] };
const BOULDERS = [0xc9bda8, 0xb8ab97, 0xd6cbb8, 0xa89c8a, 0xc4b198].map(lin); // paler than those before the trunks (P1255)
function garden(m, id) {
  const f = ROW, fine = m.level > 1, near = m.level > 2, i = Object.keys(COTTAGE).indexOf(String(id)), rows = [], [s0, s1] = COTTAGE[id].s;
  if (m.level > 0) {
    // the bank, green under Puffin and Tern, dry pale grass under Kittiwake, parted by the steps; then the lawns behind its crest
    const crest = () => 5.3, toe = () => 11.1, ends = [[4.1, 11.0], [10.7, 17.43], [18.57, 28.48]][i]; mat(m, f, ends, crest, toe, land, i === 2 ? DRY : GREEN); if (i === 2) mat(m, f, [29.62, 41], (s) => (s > 34 ? 2.2 : 5.3), () => 12.4, land, { ...GREEN, tall: 0.5, long: 0.6 });
    if (i === 1) mat(m, f, [18.57, 21.9], () => 4.2, () => 5.4, land, GREEN);
    mat(m, f, [[4.1, 10.7], [10.98, 17.4], [22.1, 28.4]][i], () => 2.45, () => 5.4, land, FINE_LAWN);
  }
  down(m, DOWN[i], i);
  // stones heaped along the foot of the bank
  if (fine) for (let s = [4.4, 10.9, 18.9][i], n = i * 40; s < [10.9, 17.3, 28.3][i]; n++) { const r = 0.26 + 0.24 * chance(n * 3.7 + 1); crag(m, f.at(s, 11.35 + 0.25 * chance(n + 9), 0), r, 3.72 + 0.22 * chance(n + 5), n + 500, BOULDERS); if (near && n % 3) crag(m, f.at(s + 0.1, 10.95, 0), r * 0.85, 4.05 + 0.15 * chance(n + 3), n + 600, BOULDERS); s += r * (near ? 1.85 : 2.6); }
  if (i === 0) {
    // a deck at the door, boarded to the north, slatted to the sea, and pale blue steps down from it
    flags(m, 0.2, 10.6, -W0, 2.4, PAVED); if (m.level > 0) {
      planks(m, f, 0.95, 3.75, -W0, 1.1, 7.83, GREYED, 20); m.box(f, 0.95, 3.75, 1.0, 1.1, 7.6, 7.79, GREYED, { under: true, back: true }); boarded(m, f.across(0.93, 0, -1), { u0: -W0, u1: 1.08, y0: 6.2, top: 8.65, hex: 0x8d8373, seed: 41 }); boarded(m, f.across(0.96, 0, 1), { u0: -1.08, u1: W0, y0: 6.2, top: 8.65, hex: 0x8d8373, seed: 43 });
      slats(m, f, 0.96, 2.5, 1.09, 6.2, 7.72, DARKWOOD, 9); flight(m, f, [2.6, 3.6], [3.35, 6.45], [1.1, 7.83], { n: fine ? 7 : 3, tread: GREYED, side: BLUE, rail: BLUE }); m.box(f, 2.5, 3.7, 3.3, 3.75, PAVED - 0.1, 6.27, of('concrete', 0x9a8f7e));
      if (fine) { rails(m, f, [[0.98, 1.06], [2.52, 1.06]], 7.93, 8.72, GREYED, 0.12); for (const h of [8.2, 8.55]) for (const g of [2.55, 3.65]) m.mesh.bar(f.at(g, 3.35, h - 1.38), f.at(g, 1.1, h), 0.022, BLUE, 5); for (const g of [3.68]) { post(m, g, 0.0, 7.83, 8.9, BLUE); m.box(f, g - 0.03, g + 0.03, 0, 1.1, 8.78, 8.86, BLUE, { under: true, back: true }); m.box(f, g - 0.02, g + 0.02, 0, 1.1, 8.3, 8.36, BLUE, { under: true, back: true }); } for (const [g, o] of [[1.0, 1.05], [2.5, 1.05], [3.7, 1.05]]) post(m, g, o, PAVED, 7.8, GREYED, 0.05); }
    }
    if (m.level > 0) m.box(f, 5.0, 5.75, -W0, 0.35, PAVED, 7.15, CABINET); wall(m, [10.86, -W0], [10.86, 3.05], 8.1, 7.85, 5.7, 0.42, 21);
    wall(m, [-1.6, -2.4], [-1.6, 3.6], 7.0, 6.9, 5.3, 0.45, 25);
    rows.push(...table(m, 8.9, 1.5, PAVED), set('greenflax', 7.0, 0.35, PAVED, 0.9), set('greenflax', 0.0, 3.8, 6.5, 1.6), set('greenflax', 1.4, 4.6, 6.6, 1.2), set('heathery', -0.2, 5.2, 6.4, 1.6), set('heathery', 1.4, 5.6, 6.3, 1.5), set('laurel', 2.0, 7.0, 5.9, 1.5), set('roundbush', 9.6, 2.9, 6.0, 2.1), set('daisies', 4.7, 5.4, 6.3, 0.6), set('daisies', 7.6, 5.6, 6.4, 0.7));
    if (m.level > 0) rows.push(palm(m, 6.3, 3.6, 6.1, 9.95, 1.75, [0.15, 0.1]), palm(m, 8.5, 3.35, 6.1, 9.5, 1.6, [-0.1, 0.1]));
  }
  if (i === 1) {
    // a stand of granite before the door with steps at its end, along the wall
    const T = 7.93; flags(m, 11.1, 21.68, 0, 2.4, PAVED); const block = (u0, u1, o1, h, n) => { stones(m, f, { u0, u1, o: o1, y0: FOOT, top: [[u0, h], [u1, h]] }, n); m.flat(f, [[u0, -W0, h], [u1, -W0, h], [u1, o1, h], [u0, o1, h]], [0, 0, 1], CEMENT); for (const [u, w] of [[u0, -1], [u1, 1]]) { const g = f.across(u, 0, w), a = w > 0 ? [-o1, W0] : [-W0, o1]; if (m.level > 0) m.wall(g, { u0: a[0], u1: a[1], y0: FOOT, top: [[a[0], h], [a[1], h]], look: STONE }); } };
    block(15.0, 17.75, 1.05, T, 31); for (let k = 0; k < (fine ? 9 : 3); k++) { const n = fine ? 9 : 3, l = 2.3 / n, h = T - ((T - PAVED) * (k + 1)) / (n + 1); m.box(f, 17.75 + l * k, 17.75 + l * (k + 1), -W0, 0.85, FOOT, h, of('coping', 0xa79b88)); }
    wall(m, [21.9, -W0], [21.9, 2.8], 7.95, 7.6, 5.7, 0.42, 23);
    if (fine) { m.lamp(f, 17.35, -W0, 9.7); if (near) tub(m, f, 14.6, 1.9, PAVED, 0.5, of('concrete', 0xc9c5ba)); for (const [s, h] of [[17.75, T], [20.0, 6.1]]) post(m, s, 0.8, h, h + 1.0, DARKWOOD, 0.035); m.mesh.bar(f.at(17.75, 0.8, T + 1), f.at(20.0, 0.8, 7.1), 0.025, DARKWOOD, 5); }
    rows.push(set('seat', 12.4, 0.45, PAVED, 1, OUT), set('seat', 16.3, 1.6, PAVED, 1, OUT), set('seat', 12.0, 3.9, 6.12, 0.62, OUT + 0.5), set('seat', 13.2, 4.0, 6.12, 0.62, OUT + 0.2), set('greenflax', 11.5, 3.0, 6.05, 0.95), set('roundbush', 14.6, 4.0, 6.0, 1.8), set('leafy', 15.9, 5.2, 6.0, 1.9), set('laurel', 16.6, 4.6, 6.0, 1.2), set('euonymus', 13.6, 5.4, 6.2, 1.2), set('agapanthus', 13.6, 0.4, PAVED, 0.7), set('seat', 20.2, 3.6, 6.1, 0.62, OUT + 0.3), set('daisies', 13, 5.5, 6.4, 0.6));
    if (m.level > 0) rows.push(palm(m, 12.9, 2.75, 6.1, 9.35, 1.7, [0.1, -0.1]));
  }
  if (i === 2) {
    // a landing of dark timber at the door, steps down from it to the sea, a boarded screen at the corner
    const T = 7.5; flags(m, 22.15, 33.1, 0, 2.3, PAVED); if (m.level > 0) {
      planks(m, f, 28.45, 30.75, -W0, 1.15, T, DARKWOOD, 16); m.box(f, 28.45, 30.75, 1.05, 1.15, T - 0.25, T - 0.05, DARKWOOD, { under: true, back: true }); flight(m, f, [28.85, 30.1], [2.95, PAVED], [1.15, T], { n: fine ? 7 : 3, tread: DARKWOOD, side: DARKWOOD, rail: DARKWOOD });
      slats(m, f, 30.35, 33.2, -0.1, 6.4, 8.1, DARKWOOD, 9); boarded(m, f.across(33.4, 0, 1), { u0: -1.7, u1: 0.1, y0: 5.9, top: 7.95, hex: 0x8d8373, seed: 47 }); boarded(m, f.across(33.37, 0, -1), { u0: -0.1, u1: 1.7, y0: 5.9, top: 7.95, hex: 0x8d8373, seed: 49 });
      m.box(f, 30.5, 33.1, 0.35, 0.8, 6.46, 6.52, GREYED, { under: true, back: true }); for (const s of [30.7, 31.8, 32.9]) m.box(f, s - 0.04, s + 0.04, 0.4, 0.75, PAVED, 6.46, GREYED, { back: true });
    }
    if (fine) { rails(m, f, [[28.5, -0.1], [28.5, 1.1], [28.8, 1.1]], T + 0.12, T + 0.98, DARKWOOD, 0.13); rails(m, f, [[30.2, 1.1], [30.7, 1.1], [30.7, -0.1]], T + 0.12, T + 0.98, DARKWOOD, 0.13); for (const [s, o] of [[28.5, 1.08], [30.7, 1.08]]) post(m, s, o, PAVED, T + 1.05, DARKWOOD, 0.05); post(m, 33.35, 1.75, 5.9, 8.3, TIMBER, 0.05); m.lamp(f, 30.85, -W0, 9.65); dish(m, f.at(33.55, -0.1, 10.0)); m.box(f, 27.3, 28.0, 0.0, 0.5, PAVED, 6.75, GREYED); }
    wall(m, [33.6, 0.85], [38.2, 2.0], 7.95, 7.8, 5.6, 0.5, 27);
    rows.push(set('seat', 26.4, 0.4, PAVED, 1.05, OUT), set('seat', 34.8, 1.95, 6.1, 1.05, OUT), ...table(m, 25.4, 3.6, 6.3), set('laurel', 23.2, 1.1, 6.0, 2.5), set('laurel', 24.0, 0.6, 5.9, 1.6), set('leafy', 31.6, 7.4, 4.9, 2.6), set('laurel', 33.0, 9.2, 4.4, 2.6), set('heathery', 34.6, 10.4, 4.1, 2.4), set('laurel', 32.6, 6.3, 5.4, 2.0), set('leafy', 31.4, 3.6, 6.1, 0.7), set('tuft', 30.6, 5.6, 6.0, 0.8), set('tuft', 22.4, 5.9, 6.3, 0.8));
  }
  const big = new Set(['laurel', 'euonymus', 'roundbush', 'heathery', 'darkconifer', 'bush', 'leafy', 'saltcrown']), made = new Set(['seat', 'picnic', 'deckchair']);
  if (near) plant(m.mesh, rows, 3, true); else { plant(m.mesh, rows.filter((r) => !made.has(r[0]) && (fine ? r[4] > (i === 0 ? 1.45 : i === 2 ? 2.2 : 1.15) : big.has(r[0]) && r[4] > (i === 2 ? 2.55 : 1.7))), Math.min(1, m.level), true); if (fine) plant(m.mesh, rows.filter((r) => made.has(r[0]) && (i !== 2 || r[4] > 0.9)), 2, true); }
}
// Behind: clipped hedges of a pale-leaved shrub along the top of the bank by the lane, cabbage palms among them, a grey fence (P1240, P1338, P1337). The survey has their heights.
const PALEHEDGE = { tint: [0x8f9a62, 0xa8ad7c, 0x74854c, 0xbcbd95], under: 0x3c4a28 };
function behind(m, id) {
  const near = m.level > 2, fine = m.level > 1, f = ROW, i = Object.keys(COTTAGE).indexOf(String(id)), rows = [], at = (s, d, h) => { const [x, , z] = f.at(s, -d, 0); return [x, z, h]; }, hedge = (pts, high, wide, more) => clippedHedge(m.mesh, pts.map((p) => at(...p)), { high, wide, coat: m.level > 2 ? 0.4 : 0.06, ...PALEHEDGE, ...more }, m.level), low = (r) => (m.level > 1 ? r : []);
  if (i === 0) { hedge([[1.5, 14.6, 6.1], [6.6, 14.2, 6.2]], 1.1, 1.5); rows.push(['laurel', 0.6, 13.4, 5.7, 1.7], ...low([['agapanthus', 3.0, 12.6, 5.6, 0.8], ['agapanthus', 5.2, 12.5, 5.6, 0.8]])); }
  if (i === 1) { hedge([[15.6, 14.4, 6.1], [19.2, 14.2, 6.0]], 1.2, 1.6); rows.push(['laurel', 9.6, 14.9, 6.4, 2.1], ['leafy', 7.7, 14.6, 6.3, 1.6], ...low([['agapanthus', 16.4, 12.4, 5.5, 0.8], ['greenflax', 14.2, 14.0, 6.0, 1.1]])); rows.push(tree(m, 20.1, 15.4, 6.1, 9.6, 1.8), tree(m, 13.4, 15.0, 6.3, 8.6, 1.4)); }
  if (i === 2) { hedge([[21.6, 13.8, 5.9], [27.4, 13.7, 5.9]], 1.9, 2.1); hedge([[29.6, 13.8, 5.9], [33.6, 13.4, 5.9]], 1.7, 2.2); rows.push(['leafy', 35.6, 12.6, 6.1, 2.8], ['heathery', 37.4, 10.4, 6.2, 2.4], ['laurel', 36.2, 6.8, 6.1, 2.2], ['laurel', 36.8, 3.6, 6.1, 2.0], ...low([['greenflax', 28.5, 13.0, 5.6, 1.1], ['agapanthus', 24.6, 12.3, 5.5, 0.8]])); rows.push(tree(m, 28.8, 14.6, 6.1, 10.1, 1.9, [0.2, 0.1]), tree(m, 34.7, 9.4, 6.0, 9.0, 1.9), tree(m, 21.2, 12.9, 5.8, 7.6, 1.3)); }
  const [a, b] = COTTAGE[id].s; for (let s = a, k = 0; s < b - 0.05; s += m.level > 2 ? 0.16 : 12, k++) { const w = m.level > 2 ? 0.11 : 12, h = 6.55; m.box(f, s, Math.min(b, s + w), -17.3, -17.27, h, h + 1.25 + 0.02 * chance(k), of('boards', 0x7c8284), { back: true, under: true }); } if (m.level > 2) for (const h of [6.85, 7.5]) m.box(f, a, b, -17.27, -17.22, h, h + 0.08, of('boards', 0x6f7577), { under: true, back: true });
  const put = rows.map((r) => (typeof r[1] === 'number' && r.length === 5 ? set(r[0], r[1], -r[2], r[3], r[4]) : r)); plant(m.mesh, near ? put : fine ? put.filter((r) => r[4] > (i === 2 ? 2.3 : 1.6)) : put.filter((r) => r[0] === 'saltcrown' && r[4] > (i === 2 ? 1.95 : 1.75)), near ? 3 : 1, true);
}
const tree = (m, s, d, foot, head, size, lean) => palm(m, s, -d, foot, head, size, lean);
function dish(m, [x, h, z]) { const f = new Frame(x, z, ...ROW.t), n = 14, tilt = 0.35, P = (k, r, q) => { const a = (k / n) * 6.2832; return [r * Math.cos(a), q + r * Math.sin(a) * tilt * -0.6, h + r * Math.sin(a)]; }, grey = gloss(0x7f7f7b); for (let k = 0; k < n; k++) for (const s of [1, -1]) { m.flat(f, [P(k, 0.4, 0.42), P(k + 1, 0.4, 0.42), P(k + 1, 0.2, 0.33), P(k, 0.2, 0.33)], [0, s, 0.3 * s], grey); m.flat(f, [P(k, 0.2, 0.33), P(k + 1, 0.2, 0.33), [0, 0.3, h]], [0, s, 0.3 * s], grey); } m.mesh.bar(f.at(0, 0.3, h), f.at(-0.3, -0.1, h - 0.1), 0.025, grey, 5); m.mesh.bar(f.at(0, 0.36, h - 0.38), f.at(0, 0.75, h - 0.1), 0.012, grey, 4); }

export const GRANITE_ROW = Object.fromEntries(Object.keys(COTTAGE).map((k) => [k, (mesh, level, b, Maker) => { const m = new Maker(mesh, level), id = Number(k); house(m, id); wings(m, id); garden(m, id); behind(m, id); }]));
