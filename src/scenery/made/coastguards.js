// The old Coastguard Cottages on the top of St Agnes and the lookout at their end (OpenStreetMap 883613926, ..927, ..925, west to east): one long white row of three, under one slate roof with four stacks.
// Six photographs solved together with the row, within about 2 pixels in 1,000: the garden front from P477 and P47 (both 2019), P1634 and P716 (from across the valley), the north side and the slate-hung west end from P250, the east end from P251.
// Not in any of them, so judged: the lower north windows behind the porches (made like those beside them), the white wing's sides, the low wall round the tank, the rooms.
// u runs from the west end along the garden front, o out to the garden (south); heights are above mean sea level.
import { PAINTS, POTS, block, chance, glazing, gutter, pipe } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { gardenSide, laneSide } from './coastguardgarden.js';

const F = new Frame(-2109.1, 1912.6, 23.1, -9.0), W0 = -0.29, E0 = 25.68, S = -0.59, N = -6.54, MID = -3.56, RIDGE = 32.22, EAVE = 29.38, FOOT = 23.9, FLOOR = 24.35, FALL = (RIDGE - EAVE) / (S - MID);
const T0 = 25.25, T1 = 28.06, TB = -3.45, SILL = 32.1; // the lookout
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WALL = of('render', 0xf2f1ec), WHITE = gloss(0xf3f3ef), BLACK = gloss(0x1b1c1e, 'black', 90), TAR = of('render', 0x23252a), SLATE = of('slate', 0x5b5954), THIN = of('slate', 0x4a4d52), LICHEN = of('concrete', 0x6b6351), STACK = of('concrete', 0x5f5744), DARKSTACK = of('render', 0x34363a), LIME = of('concrete', 0xd6d3c8), LEAD = of('concrete', 0x8794a0), SHELF = of('concrete', 0x6a6862), STEEL = gloss(0x7f8f8a, 'grey', 120), GREY = gloss(0xb9bcbc, 'grey', 120), CREAM = of('concrete', 0xc9b48c), REDCLAY = of('concrete', 0x5e302a), TANK = gloss(0x15161a, 'black', 110), BRICK = of('concrete', 0x8f5a45);
const COVER = SLATE, AGED = [0x6b6863, 0x66635f, 0x74706a, 0x625f5b].map((h) => of('slate', h)), CRUST = [0x544f42, 0x5c5545, 0x4b473d, 0x62563c, 0x6a5b3b, 0x524d44].map(lin);
const sash = (u0, u1, y0, y1, grid, more) => ({ u0, u1, y0, y1, style: { split: [], grid }, make: 'sash', paint: WHITE, frame: 0.075, deep: 0.17, ajar: false, sill: false, seed: 12, ...more });

const HOMES = [ // where each house's share of the row begins and ends, and what is its own
  { id: 883613926, a: W0, b: 8.56, south: [[3.77, 4.6], [6.59, 7.42]], north: [[1.25, 2.37], [5.93, 7.02]], porch: 4.45 },
  { id: 883613927, a: 8.56, b: 17.32, south: [[9.43, 10.27], [12.31, 13.13], [15.16, 16.0]], north: [[9.7, 10.8], [14.54, 15.64]], porch: 12.93 },
  { id: 883613925, a: 17.32, b: E0, south: [[18.09, 18.94], [20.97, 21.84], [23.85, 24.72]], north: [[18.2, 19.27], [23.17, 24.24]], porch: 21.6 },
];

function home(m, { a, b, south, north, porch }) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, back = f.back(0, 0), first = a === W0, last = b === E0;
  const shelf = (g, u0, u1, y, o) => some && block(m, g, u0 - 0.07, u1 + 0.07, o - 0.1, o + 0.075, y - 0.065, y + 0.005, SHELF, { c: 0.008 });
  // the garden front, and the north side with taller windows on both floors
  m.wall(f, { u0: a, u1: b, o: S, y0: FOOT, top: [[a, EAVE], [b, EAVE]], look: WALL, holes: [...south.map(([p, q]) => sash(p, q, 27.81, 29.2, [3, 4], fine && p > 15 ? { style: { split: [], grid: [3, 4], ...(p < 23 && { net: 'full' }) } } : {})), ...(last ? [sash(23.95, 24.8, 25.39, 26.8, [3, 4])] : [])] });
  m.wall(back, { u0: -b, u1: -a, o: -N, y0: FOOT, top: [[-b, EAVE], [-a, EAVE]], look: WALL, holes: north.flatMap(([p, q]) => [sash(-q, -p, 27.86, 29.29, [4, 4]), sash(-q, -p, 25.38, 26.8, [4, 4])]) });
  for (const [p, q] of south) shelf(f, p, q, 27.81, S); for (const [p, q] of north) { shelf(back, -q, -p, 27.86, -N); shelf(back, -q, -p, 25.38, -N); } if (last) shelf(f, 23.95, 24.8, 25.39, S);
  m.roof(f, { u0: first ? a - 0.05 : a, u1: last ? b + 0.04 : b, mid: MID, ridge: RIDGE, front: [S, EAVE], back: [N, EAVE], cover: COVER, eaves: 0.13, spout: BLACK, tiles: LICHEN });
  if (fine) for (const [e, w] of [[S + 0.13, 1], [N - 0.13, -1]]) { // slates gone pale here and there among the rest, more of them on the garden side (P716)
    const long = Math.abs(e - MID), rows = Math.floor(long / 0.17), T = near ? 0.056 : 0.096; for (let r = 1; r < rows; r++) for (let u = a + (r % 2) * 0.16, i = 0; u < b - 0.36; u += 0.32, i++) { const t = chance(i * 7.3 + r * 13.7 + a), drift = 0.5 + 0.5 * Math.sin(u * 1.3 + r * 0.9) * Math.sin(u * 0.45 - r * 0.35); if (t > (w > 0 ? 0.17 : 0.08) * drift + 0.02) continue; const o0 = MID + w * r * 0.17, o1 = MID + w * (r + 1) * 0.17, y = (o) => RIDGE - Math.abs(o - MID) * FALL + T; m.flat(f, [[u, o0, y(o0)], [u + 0.31, o0, y(o0)], [u + 0.31, o1, y(o1)], [u, o1, y(o1)]], [0, w * FALL, 1], AGED[Math.floor(chance(i * 3.1 + r) * 4)]); }
    for (let u = a, i = 0; u < b - 0.3; u += 0.3, i++) if (chance(i * 5.7 + a * 3) < 0.45) m.flat(f, [[u, MID + w * 0.03, RIDGE + 0.137], [u + 0.29, MID + w * 0.03, RIDGE + 0.137], [u + 0.27, MID + w * 0.12, RIDGE + 0.075], [u + 0.03, MID + w * 0.13, RIDGE + 0.07]], [0, w, 1], of('concrete', chance(i) < 0.5 ? 0x8f6f38 : 0x7a6840));
  }
  // the porch: steep, black-edged, its door in the gable
  const D = -N + 1.17, top = 27.94, half = 1.1, y1 = 26.62, k = (top - y1) / half, door = porch - 0.02, g = { u0: -porch - half + 0.07, u1: -porch + half - 0.07 };
  m.wall(back, { ...g, o: D, y0: FOOT, top: [[g.u0, y1], [-porch, top - 0.06], [g.u1, y1]], look: WALL, holes: [{ u0: -door - 0.36, u1: -door + 0.36, y0: FLOOR + 0.05, y1: 26.47, style: 'door', leaf: 'panel', paint: BLACK, frame: BLACK, deep: 0.1, sill: false, step: false }] });
  for (const [u, s] of [[porch + half - 0.07, 1], [porch - half + 0.07, -1]]) { m.wall(f.across(u, 0, s), { u0: s > 0 ? -N : -D, u1: s > 0 ? D : N, y0: FOOT, top: s > 0 ? [[-N, y1], [D, y1]] : [[-D, y1], [N, y1]], look: WALL }); }
  m.roof(f.across(porch, N, 1), { u0: 0, u1: D + N + 0.1, ridge: top, front: [half - 0.07, y1 + 0.03], back: [-half + 0.07, y1 + 0.03], cover: SLATE, eaves: 0.13, gutter: near, spout: BLACK, tiles: LICHEN });
  if (some) for (const s of [-1, 1]) m.flat(back, [[-porch, D + 0.105, top + 0.05], [-porch + s * (half + 0.08), D + 0.105, y1 + 0.03 - 0.13 * k + 0.05], [-porch + s * (half + 0.08), D + 0.105, y1 - 0.13 * k - 0.07], [-porch, D + 0.105, top - 0.08]], [0, 1, 0], BLACK);
  if (fine) { pipe(m, back, -porch - half + 0.16, D, FLOOR, y1 - 0.05, BLACK); block(m, back, -door - 0.5, -door + 0.5, D, D + 0.35, FOOT, FLOOR + 0.06, SHELF, { c: 0.015 }); }
}

// A stack: its shaft, a cap of mortar drawn in to the pots, and lead or mortar where it meets the slates. pots: [across, along, kind, look]
function stack(m, a, b, p, q, top, look, pots, { east = look, foot = RIDGE - 1.1 } = {}) {
  const f = F, fine = m.level > 1, near = m.level > 2, u = (a + b) / 2, o = (p + q) / 2, h = 0.17;
  m.box(f, a, b, p, q, foot, top, look, { back: true }); if (east !== look) m.flat(f, [[b + 0.004, p, foot], [b + 0.004, q, foot], [b + 0.004, q, top], [b + 0.004, p, top]], [1, 0, 0], east);
  if (fine && look === STACK) for (const [g, l, n, d] of [[f, a, b, q], [f.back(0, 0), -b, -a, -p], [f.across(b, 0, 1), -q, -p, 0], [f.across(a, 0, -1), p, q, 0]]) { // old cement under lichen, grey, brown and ochre
    const U = Math.ceil((n - l) / 0.16), V = Math.ceil((top - foot) / 0.16), at = (i, j) => [l + ((n - l) * i) / U, d + 0.005, foot + ((top - foot) * j) / V], tone = (v) => CRUST[Math.floor(chance(Math.round(v[0] * 6.3) * 3.7 + Math.round(v[2] * 6.3) * 9.1 + Math.round(v[1] * 6.3) * 5.3) * 6)];
    for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) m.flat(g, [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], [0, 1, 0], { ...STACK, color: tone });
  }
  if (m.level < 1) return;
  const A = [[a - 0.04, p - 0.04], [b + 0.04, p - 0.04], [b + 0.04, q + 0.04], [a - 0.04, q + 0.04]], B = A.map(([x, y]) => [u + (x - u) * 0.6, o + (y - o) * 0.62]);
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, out = [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]][i]; m.flat(f, [[...A[i], top], [...A[j], top], [...B[j], top + h], [...B[i], top + h]], out, LIME); if (fine) m.flat(f, [[...A[i], top - 0.05], [...A[j], top - 0.05], [...A[j], top], [...A[i], top]], [out[0], out[1], 0], LIME); }
  m.flat(f, B.map((v) => [...v, top + h]), [0, 0, 1], LIME); if (!fine) return;
  for (const [du, dO, kind, clay, s = 1] of pots) { const [x, , z] = f.at(u + du, o + dO, 0), y = top + h - 0.05; m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [...POT[kind].map(([r, v]) => [r * s, y + v * s]), [0.001, y + POT[kind].at(-1)[1] * s - 0.004]], ...clay }); }
  for (const s of [-1, 1]) { const e = s > 0 ? q : p, y = RIDGE - Math.abs(e - MID) * FALL + 0.09; block(m, f, a - 0.05, b + 0.05, s > 0 ? e : e - 0.05, s > 0 ? e + 0.05 : e, y - 0.05, y + 0.1, LIME, { c: 0.012, back: true }); }
}
const LOUVRE = Array.from({ length: 5 }, (_, i) => [[0.125, 0.12 + i * 0.13], [0.155, 0.15 + i * 0.13], [0.105, 0.21 + i * 0.13], [0.115, 0.24 + i * 0.13]]).flat(), POT = { ...POTS, louvre: [[0.15, 0], [0.13, 0.1], ...LOUVRE, [0.1, 0.8], [0.06, 0.86]], cowl: [[0.12, 0], [0.1, 0.3], [0.13, 0.32], [0.13, 0.4], [0.08, 0.46]] };

// The west end, hung with slates from ridge to ground: most gone pale, dark ones up the north corner, round the windows and in the peak (P250). Laid one by one close to.
function westEnd(m) {
  const g = F.across(W0, 0, -1), some = m.level > 0.5, band = 29.3, wins = [[-5.33, -4.68, 27.85, 29.17], [-2.32, -1.72, 27.8, 29.24]], roof = (o) => RIDGE - Math.abs(o - MID) * FALL, PALE = of('slate', 0xa5a398);
  m.wall(g, { u0: N, u1: S, y0: FOOT, top: [[N, EAVE], [MID, RIDGE], [S, EAVE]], look: m.level > 1 ? of('slate', 0x5d5e60) : PALE, holes: some ? wins.map(([p, q, y, z]) => sash(p, q, y, z, [2, 4], { deep: 0.2 })) : [] });
  if (m.level < 2) return;
  const tones = [0xb0aea2, 0xa39f92, 0xbab8ad, 0x9a978b].map((h) => of('slate', h)), darks = [0x4b4d51, 0x55565a, 0x42454a].map((h) => of('slate', h)), step = m.level > 2 ? 0.2 : 0.4, wide = m.level > 2 ? 0.31 : 0.62;
  for (let r = 0, y = 24.2; y < RIDGE; r++, y += step) {
    const h = Math.min(step, RIDGE - y), out = y > band ? 0.05 : 0.0, lo = y > EAVE ? MID - (RIDGE - y) / FALL : N, hi = y > EAVE ? MID + (RIDGE - y) / FALL : S;
    for (let i = 0, u = lo - (r % 2) * wide * 0.5; u < hi; i++, u += wide) {
      const c = (Math.max(u, lo) + Math.min(u + wide, hi)) / 2, v = y + h / 2, t = chance(i * 3.7 + r * 11.3), edge = c - N < 0.36, by = wins.some(([p, q, s, e]) => c > p - 0.42 && c < q + 0.36 && v > s - 0.25 && v < e + 0.15), up = (y - band) / (RIDGE - band);
      const dark = v > band ? t < 0.08 + 1.05 * up + (c > MID ? 0.32 : 0) - (c < MID - 1.2 ? 0.2 : 0) : edge ? t < 0.72 : by ? t < 0.6 : t < 0.035, look = (dark ? darks : tones)[Math.floor(chance(i * 5.1 + r * 2.9) * (dark ? 3 : 4))];
      for (let [p, q] of split(Math.max(u + 0.004, lo), Math.min(u + wide - 0.004, hi), wins.filter(([, , s, e]) => v > s && v < e))) { // cut round the windows, and by the slope of the roof
        const e0 = Math.min(y + h, roof(p)), e1 = Math.min(y + h, roof(q)); if (q - p < 0.02 || Math.max(e0, e1) < y + 0.02) continue; const o = out + 0.006, k = 0.016;
        m.flat(g, [[p, o + k, y], [q, o + k, y], [q, o, Math.max(y, e1)], [p, o, Math.max(y, e0)]], [0, 1, 0], look); if (m.level > 2) m.flat(g, [[p, o - 0.005, y], [q, o - 0.005, y], [q, o + k, y], [p, o + k, y]], [0, 0.3, -1], TAR);
      }
    }
  }
  block(m, g, N - 0.06, S + 0.06, 0, 0.1, band - 0.03, band + 0.03, TAR, { c: 0.01 });
  for (const [p, q, y] of wins) block(m, g, p - 0.05, q + 0.05, -0.1, 0.09, y - 0.06, y + 0.005, TAR, { c: 0.008 });
  for (const s of [-1, 1]) m.flat(g, [[MID, 0.06, RIDGE + 0.07], [MID + s * 3.1, 0.06, RIDGE - 3.1 * FALL + 0.07], [MID + s * 3.1, 0.06, RIDGE - 3.1 * FALL - 0.03], [MID, 0.06, RIDGE - 0.03]], [0, 1, 0], LICHEN);
}
const split = (p, q, cuts) => { let l = [[p, q]]; for (const [a, b] of cuts) l = l.flatMap(([x, y]) => (y <= a || x >= b ? [[x, y]] : [[x, Math.max(x, a)], [Math.min(y, b), y]])); return l; };

// The white wing at the west house's garden side, its gable to the south with a brown dish on it (P716).
function wing(m) {
  const f = F, u = 8.2, w = 1.75, o = 2.32, top = 28.02, y = 26.95, fine = m.level > 1;
  m.wall(f, { u0: u - w, u1: u + w, o, y0: 23.6, top: [[u - w, y], [u, top - 0.04], [u + w, y]], look: WALL }); for (const s of [-1, 1]) m.wall(f.across(u + s * w, 0, s), { u0: s > 0 ? -o : S, u1: s > 0 ? -S : o, y0: 23.6, top: s > 0 ? [[-o, y], [-S, y]] : [[S, y], [o, y]], look: WALL, holes: m.level > 0.5 ? [s > 0 ? sash(-1.5, -0.5, 25.3, 26.4, [2, 2]) : { u0: 0.5, u1: 1.35, y0: 24.3, y1: 26.3, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false, step: false }] : [] });
  m.roof(f.across(u, S, -1), { u0: 0, u1: o - S + 0.08, ridge: top, front: [w, y], back: [-w, y], cover: SLATE, eaves: 0.1, gutter: fine, spout: BLACK, tiles: LICHEN }); if (!fine) return;
  dish(m, 8.57, o, 27.28, 0.44, gloss(0x6b4a3a, 'brown', 170), 0.32);
}
function dish(m, u, o, y, r, look, out) { // a shallow bowl on an arm, its horn before it
  const n = m.level > 2 ? 18 : 10, c = [u, o + out, y], at = (i, k) => { const a = (i / n) * 6.2832; return [u + Math.cos(a) * r * k, o + out - 0.1 * (1 - k * k) + Math.sin(a) * r * k * -0.25, y + Math.sin(a) * r * k]; };
  for (let i = 0; i < n; i++) for (const s of [1, -1]) { m.flat(F, [at(i, 1), at(i + 1, 1), at(i + 1, 0.5), at(i, 0.5)], [0, s, 0], look); m.flat(F, [at(i, 0.5), at(i + 1, 0.5), at(0, 0)], [0, s, 0], look); }
  const B = (p, q, t) => m.mesh.bar(F.at(...p), F.at(...q), t, GREY, 5); B([u, o, y - 0.1], [u, c[1] - 0.1, y - 0.05], 0.022); B([u, c[1] - 0.03, y - r * 0.9], [u, c[1] + 0.34, y - 0.12], 0.012); block(m, F, u - 0.035, u + 0.035, c[1] + 0.3, c[1] + 0.4, y - 0.16, y - 0.06, GREY);
}

// The glazed garden room before the east house: painted casements over a low white wall, a slate lean-to with two roof windows (P47, P477, P1634).
function gardenRoom(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, a = 17.4, b = 24.0, o = 2.6, head = 26.1, eave = 26.44, hang = 27.58, g = f.across(b, 0, 1), k = (hang - eave) / (o - S), pane = (u0, u1, y0 = 24.93) => ({ u0, u1, y0, y1: head, style: 'one', make: 'casement', paint: WHITE, frame: 0.03, deep: 0.05, ajar: false, sill: false, seed: 12 });
  m.wall(f, { u0: a, u1: b, o, y0: 23.8, top: [[a, eave], [b, eave]], look: WHITE, holes: [pane(17.48, 18.06), ...(some ? [pane(18.26, 18.84, 24.85), pane(19.02, 19.6, 24.85), pane(18.26, 18.84, 24.36), pane(19.02, 19.6, 24.36)].map((h) => (h.y0 < 24.5 ? { ...h, y1: 24.74 } : h)) : [pane(18.24, 19.62, 24.36)]), ...(some ? [[19.82, 20.3], [20.35, 20.83], [20.88, 21.36], [21.41, 21.87], [21.93, 22.41], [22.46, 22.95], [23.0, 23.47], [23.52, 23.96]] : [[19.86, 23.93]]).map(([p, q]) => pane(p, q))] });
  const roof = (u) => eave + (o + u) * k; m.wall(g, { u0: -o, u1: -S, y0: 23.8, top: [[-o, eave], [-S, hang]], look: WHITE, holes: [...(some ? [[-2.55, -2.17], [-2.12, -1.68], [-1.63, -1.17], [-1.12, -0.67]] : [[-2.52, -0.7]]).map(([p, q]) => pane(p, q, 25.12)), { u0: -0.57, u1: 0.33, y0: FLOOR + 0.03, y1: 26.24, style: 'door', leaf: 'twin', paint: WHITE, frame: WHITE, deep: 0.05, sill: false, step: false }] });
  m.wall(f.across(a, 0, -1), { u0: S, u1: o, y0: 23.8, top: [[S, hang], [o, eave]], look: WHITE, holes: some ? [pane(1.5, 2.5, 25.05), pane(0.4, 1.4, 25.05)] : [] });
  if (some) { block(m, f, 19.75, b + 0.05, o, o + 0.07, 24.8, 24.88, WHITE, { c: 0.01 }); block(m, g, -o - 0.05, -0.62, 0, 0.07, 25.0, 25.08, WHITE, { c: 0.01 }); block(m, g, -o, -S, 0, 0.035, 26.42, 26.5, WHITE, { c: 0.008 });
    for (const [p, q, n] of [[-1.88, -0.7, -1.28], [-0.56, 0.36, -0.06]]) glazing(m, g, 0.05, { u0: p, u1: q, y0: 26.54, top: [[p, roof(p) - 0.13], [q, roof(q) - 0.13]], at: [n], look: WHITE, w: 0.06 }); }
  m.roof(f, { u0: a - 0.1, u1: b + 0.07, mid: S, ridge: hang, front: [o, eave], back: null, cover: THIN, eaves: 0.16, spout: BLACK, tiles: null }); if (!some) return;
  for (const u of [18.48, 22.0]) m.skylight(f, { u0: u, u1: u + 0.68, mid: S, ridge: hang + 0.03, o, y: eave + 0.03, from: 0.33, to: 0.58 });
  if (!fine) return; for (let i = 0; i < 33; i++) { const u = a + i * 0.2, d = 0.02 * chance(i); m.flat(f, [[u, S + 0.012, hang + 0.05], [u + 0.2, S + 0.012, hang + 0.05], [u + 0.2, S + 0.012, hang + 0.2 - d], [u, S + 0.012, hang + 0.2 - d]], [0, 1, 0], LEAD); m.flat(f, [[u, S + 0.02, hang + 0.09], [u + 0.2, S + 0.02, hang + 0.09], [u + 0.19, S + 0.2, hang + 0.03 - d], [u + 0.01, S + 0.2, hang + 0.03 - d]], [0, 0.4, 1], LEAD); }
}

// The lookout: a square white tower, the glazed watch room set back on its sill, and the thick flat slab over it.
function lookout(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, east = f.across(T1, 0, 1), west = f.across(T0, 0, -1), back = f.back(0, 0), slab = 33.6, cap = 33.88;
  m.wall(f, { u0: E0, u1: T1, o: S, y0: FOOT, top: [[E0, SILL], [T1, SILL]], look: WALL, holes: [{ u0: 25.78, u1: 26.62, y0: 24.36, y1: 26.31, style: 'door', leaf: 'twin', paint: BLACK, frame: BLACK, deep: 0.27, sill: false, step: false }, sash(26.33, 27.02, 29.87, 31.0, [2, 3], { make: 'casement', deep: 0.2 }), sash(26.35, 26.99, 27.62, 28.48, [2, 2], { make: 'casement', deep: 0.2 })] });
  m.wall(f, { u0: T0, u1: E0, o: S, y0: EAVE - 0.1, top: [[T0, SILL], [E0, SILL]], look: WALL });
  m.wall(east, { u0: -S, u1: -TB, y0: FOOT, top: [[-S, SILL], [-TB, SILL]], look: WALL, holes: some ? [sash(1.72, 2.4, 29.86, 30.99, [2, 3], { make: 'casement', deep: 0.2 }), sash(1.72, 2.4, 25.3, 26.25, [2, 2], { make: 'casement' })] : [] });
  m.wall(back, { u0: -T1, u1: -E0, o: -TB, y0: FOOT, top: [[-T1, SILL], [-E0, SILL]], look: WALL, holes: some ? [sash(-27.0, -26.36, 27.5, 28.52, [1, 2], { make: 'casement', deep: 0.2 })] : [] });
  m.wall(back, { u0: -E0, u1: -T0, o: -TB, y0: EAVE, top: [[-E0, SILL], [-T0, SILL]], look: WALL }); m.wall(west, { u0: TB, u1: S, y0: EAVE - 0.1, top: [[TB, SILL], [S, SILL]], look: WALL });
  if (some) for (const [p, q, y] of [[26.33, 27.02, 29.87], [26.35, 26.99, 27.62]]) block(m, f, p - 0.09, q + 0.09, S - 0.1, S + 0.07, y - 0.06, y + 0.005, SHELF, { c: 0.008 }); if (some) block(m, east, 1.63, 2.49, -0.1, 0.07, 29.8, 29.865, SHELF, { c: 0.008 });
  m.box(f, T0 - 0.05, T1 + 0.06, TB - 0.05, S + 0.06, SILL - 0.02, SILL + 0.1, WHITE, { under: true, back: true });
  // the watch room: three steel lights a side between posts
  const a = 25.45, b = 27.81, p = -0.79, q = -3.27, y0 = SILL + 0.1, y1 = slab + 0.02, post = 0.12;
  for (const [g, l, n, o] of [[f, a, b, p], [back, -b, -a, -q], [f.across(b, 0, 1), -p, -q, 0], [f.across(a, 0, -1), q, p, 0]]) {
    const w = (n - l - post * 4) / 3; if (!some) { m.window(g, o, { u0: l, u1: n, y0, y1, style: 3, look: WHITE }); continue; }
    for (let i = 0; i < 4; i++) { const u = l + i * (w + post); block(m, g, u, u + post, o - 0.12, o, y0, y1, WHITE, { c: 0.01, back: true }); }
    for (let i = 0; i < 3; i++) { const u = l + post + i * (w + post), B = (c, d, y, z, t = 0.012) => block(m, g, c, d, o - 0.07, o - 0.07 + t + 0.02, y, z, STEEL, { c: 0.003 }), H = y1 - y0; m.flat(g, [[u, o - 0.065, y0], [u + w, o - 0.065, y0], [u + w, o - 0.065, y1], [u, o - 0.065, y1]], [0, 1, 0], { layer: LAYER.render, color: lin(0xffffff), open: 7, seed: 12, face: [w, H], uv: (v) => [(v[0] - g.x) * g.t[0] + (v[2] - g.z) * g.t[1] - u, v[1] - y0] });
      if (fine) { B(u, u + 0.035, y0, y1, 0.02); B(u + w - 0.035, u + w, y0, y1, 0.02); B(u, u + w, y0, y0 + 0.035, 0.02); B(u, u + w, y1 - 0.035, y1, 0.02); B(u + w / 2 - 0.011, u + w / 2 + 0.011, y0, y1); for (const v of [1 / 3, 2 / 3]) B(u, u + w, y0 + H * v - 0.011, y0 + H * v + 0.011); if (i !== 1 && near) { const c = i ? u + 0.04 : u + w / 2 + 0.02, d = c + w / 2 - 0.07; for (const [s, t, y, z] of [[c, d, y0 + 0.05, y0 + 0.08], [c, d, y0 + H / 3 - 0.05, y0 + H / 3 - 0.02], [c, c + 0.03, y0 + 0.05, y0 + H / 3 - 0.02], [d - 0.03, d, y0 + 0.05, y0 + H / 3 - 0.02]]) B(s, t, y, z, 0.035); } } } // a small light that opens at the foot of the outer ones
  }
  m.box(f, T0 - 0.05, T1 + 0.05, TB - 0.05, S + 0.05, slab, cap, WHITE, { under: true, back: true }); if (some) m.box(f, T0 - 0.075, T1 + 0.075, TB - 0.075, S + 0.075, slab + 0.05, cap + 0.02, LEAD, { back: true });
  if (!some) return;
  // black paint along the foot, the rain pipe that wanders across the tower, the round lamp, a meter in its box, air bricks
  for (const [c, d] of [[24.03, 25.78], [26.62, T1 + 0.01]]) block(m, f, c, d, S - 0.05, S + 0.012, FOOT, 24.47, TAR, { c: 0.004 }); if (!fine) return;
  const B = (c, d, r, look) => m.mesh.bar(f.at(...c), f.at(...d), r, look, near ? 8 : 5), o = S + 0.07, run = [[25.2, o, 29.2], [25.7, o, 29.13], [25.75, o, 27.55], [28.12, o, 26.77]]; for (let i = 1; i < run.length; i++) B(run[i - 1], run[i], 0.036, BLACK); B([T1 + 0.05, o, 26.79], [T1 + 0.9, -1.4, 26.62], 0.036, BLACK);
  { const [u, y] = [27.57, 26.66]; for (const [r, d, look] of [[0.17, 0.05, WHITE], [0.155, 0.11, gloss(0xe6dcae, 'cream', 70)]]) { const n = near ? 20 : 10, at = (i, g, e) => { const t = (i / n) * 6.2832; return [u + Math.cos(t) * g, S + e, y + Math.sin(t) * g]; }; for (let i = 0; i < n; i++) { m.flat(f, [at(i, r, 0), at(i + 1, r, 0), at(i + 1, r, d * 0.6), at(i, r, d * 0.6)], [Math.cos(((i + 0.5) / n) * 6.2832), 0, Math.sin(((i + 0.5) / n) * 6.2832)], look); m.flat(f, [at(i, r, d * 0.6), at(i + 1, r, d * 0.6), at(0, 0, d)], [0, 1, 0], look); } } }
  block(m, f, 26.96, 27.46, S, S + 0.2, 25.2, 25.7, GREY, { c: 0.012 }); block(m, f, 27.0, 27.42, S + 0.2, S + 0.21, 25.24, 25.66, WHITE, { c: 0.003 }); B([27.46, S + 0.02, 25.74], [T1, S + 0.02, 25.74], 0.012, GREY);
  for (const [u, y] of [[27.3, 26.38], [22.9, 29.02], [17.3, 29.04]]) for (let i = 0; i < 4; i++) block(m, f, u - 0.11, u + 0.11, S, S + 0.018, y + i * 0.035, y + 0.022 + i * 0.035, WHITE, { c: 0.004 });
  { const g = f.across(T1, 0, 1), P = (c, d, r = 0.05) => m.mesh.bar(g.at(...c), g.at(...d), r, GREY, near ? 8 : 5); P([1.15, 0.08, 24.4], [1.15, 0.08, 29.85]); for (const y of [25.6, 27.1, 28.7]) P([1.15, 0.08, y], [1.15, 0.08, y + 0.09], 0.062); }
}

// The east gable beyond the lookout, its rain pipes crossing over the water tank, and the low wall about it (P251, P47).
function eastEnd(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, g = f.across(E0, 0, 1), near = m.level > 2;
  m.wall(g, { u0: -S, u1: -N, y0: FOOT, top: [[-S, EAVE], [-MID, RIDGE], [-N, EAVE]], look: WALL, holes: some ? [sash(4.71, 5.34, 27.68, 29.17, [2, 4])] : [] }); if (some) block(m, g, 4.6, 5.45, -0.1, 0.08, 27.61, 27.685, SHELF, { c: 0.008 });
  const y = 26.28, w = 30.6, z = -5.6; m.box(f, w - 0.22, w, z, -3.0, 23.9, y, WALL, { back: true }); m.box(f, w, w + 0.001, z, -3.0, 23.9, y, WALL); m.wall(f.back(0, 0).across(-w + 0.22, 0, 1), { u0: 3.0, u1: -z, y0: 23.9, top: [[3.0, y], [-z, y]], look: WALL }); if (some) block(m, f, w - 0.27, w + 0.05, z, -2.95, y, y + 0.07, SHELF, { c: 0.015, back: true });
  { const [x, , c] = f.at(29.5, -1.95, 0), R = 0.95, n = near ? 32 : fine ? 18 : 8, r = [[R, 24.62]]; if (fine) for (let i = 0; i < 7; i++) r.push([R, 24.66 + i * 0.26], [R + 0.025, 24.7 + i * 0.26], [R + 0.025, 24.78 + i * 0.26], [R, 24.82 + i * 0.26]); r.push([R, 26.5], [R - 0.06, 26.58], [0.3, 26.66], [0.28, 26.72], [0.001, 26.73]); m.mesh.lathe({ x, z: c, sides: n, rings: r, ...TANK }); }
  m.box(f, 28.4, 30.6, -3.0, -0.9, 23.9, 24.55, of('concrete', 0xa09a8e), { back: true }); m.box(f, 28.38, 30.6, -3.0, -0.88, 24.55, 24.62, BRICK, { back: true }); if (!fine) return;
  const B = (p, q) => m.mesh.bar(g.at(p[0], 0.06, p[1]), g.at(q[0], 0.06, q[1]), 0.036, BLACK, near ? 8 : 5); for (const l of [[[3.5, 27.46], [4.3, 27.45], [5.4, 26.45]], [[6.5, 29.3], [6.5, 27.83], [5.75, 27.54], [4.3, 26.46]]]) for (let i = 1; i < l.length; i++) B(l[i - 1], l[i]);
}

const west = (m) => { laneSide(m, F); home(m, HOMES[0]); westEnd(m); wing(m); stack(m, W0 - 0.02, 0.42, -4.06, -2.93, 33.06, STACK, [[0, 0.1, 'cowl', of('concrete', 0x3b302c)]]); stack(m, 7.79, 8.92, -4.24, -2.9, 33.06, STACK, [[-0.3, 0.26, 'short', CREAM, 1.2], [0.3, 0.26, 'short', CREAM, 1.2], [-0.12, -0.12, 'louvre', REDCLAY, 1.15], [0.22, -0.08, 'louvre', REDCLAY, 0.92], [0.1, -0.42, 'short', CREAM, 1.2]]); if (m.level > 1) { pipe(m, F, 3.24, S, FLOOR, EAVE - 0.1, BLACK); m.mesh.bar(F.at(0.17, S + 0.07, FLOOR), F.at(0.17, S + 0.07, 29.6), 0.05, GREY, 7); m.mesh.bar(F.at(-0.35, -4.2, 31.6), F.at(-0.35, -4.2, 35.3), 0.012, BLACK, 4); } };
const middle = (m) => { home(m, HOMES[1]); stack(m, 16.31, 17.36, -4.24, -2.9, 33.06, STACK, [[-0.25, 0.3, 'short', CREAM, 1.35], [0.25, 0.3, 'short', CREAM, 1.35], [-0.2, -0.3, 'short', CREAM, 1.35], [0.24, -0.3, 'short', CREAM, 1.35]]); if (m.level > 1) { pipe(m, F, 10.62, S, FLOOR, EAVE - 0.1, BLACK); m.mesh.bar(F.at(16.57, S + 0.07, FLOOR), F.at(16.57, S + 0.07, 29.06), 0.055, GREY, 7); dish(m, 16.95, S, 27.0, 0.27, gloss(0x55585c, 'grey', 160), 0.3); } };
const eastHouse = (m) => { gardenSide(m, F); home(m, HOMES[2]); gardenRoom(m); lookout(m); eastEnd(m); stack(m, 24.78, E0, -4.27, -2.81, 34.05, DARKSTACK, [[0, 0.36, 'roll', CREAM, 1.25], [0, -0.02, 'louvre', CREAM, 0.8], [0, -0.4, 'roll', CREAM, 1.25]], { east: WALL }); };

export const COASTGUARDS = Object.fromEntries([[883613926, west], [883613927, middle], [883613925, eastHouse]].map(([id, make]) => [id, (mesh, level, b, Maker) => make(new Maker(mesh, level))]));
