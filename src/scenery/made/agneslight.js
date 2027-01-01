// St Agnes Lighthouse, built in 1680 and dark since 1911: the white tower, its lantern, the round lobby at its foot and the passage to the keepers' house.
// Read from P1086, P1090 and P631, with P88 and P1193 from further off, all solved together with the laser survey. Heights are metres over mean sea level.
// K is the keepers' house's frame (keepershouse.js): u along its south-west side from the north-west, o out of it. Angles go round the tower's axis from east through south.
// The lantern has been empty since the light moved to Peninnis: from below the sky shows through its glass, and its dark ceiling. So it is made here, bars and no lamp; clear panes are left out.
// Judged: the lobby's landing before the door and everything on the passage's north-west side, which no photograph shows; the windows on the north side are where P1193 and P495 have them.
import { PAINTS, block, chance, pipe, ridge } from '../kit.js';
import { Frame, Maker } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { OLD, gloss, grow, of } from './garrisongate.js';

export const K = new Frame(-1978.04, 1784.07, 0.8075, 0.5899);
export const LIME = of('render', 0xf8f9f8), LIGHTSLATE = { slate: [0x6b6765, 0x75706d, 0x625e5d, 0x7d7773, 0x706964], growth: [0x7b7768, 0x6f6b5c, 0x858073], grown: lichen({ ridge: 0.35, all: 0.12, seed: 5 }) };
export const CAPSTONE = of('concrete', 0x8f887b), MOSSY = of('concrete', 0x7d755c);
const T = [-1979.94, 1798.13], RAD = Math.PI / 180, AT = (r, d, y) => [T[0] + r * Math.cos(d * RAD), y, T[1] + r * Math.sin(d * RAD)];
const WHITE = gloss(0xf6f7f5), GREEN = gloss(0x0f6e4a), GILT = gloss(0xb29a4e), AFAR = of('render', 0x7f8c96), DARK = gloss(0x23252a, 'black'), IRON = gloss(0x8f9496);
// Out from the axis: the ground, the low band, the band half way, the neck under the gallery. The wall leans in all the way, most below.
const WALL = [[4.32, 27], [4.18, 29.5], [4.0, 33.3], [3.79, 37.6], [3.53, 39.6], [3.42, 42.05]], out = (y) => { for (let i = 1; i < WALL.length; i++) if (y <= WALL[i][1]) { const [a, b] = [WALL[i - 1], WALL[i]]; return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]); } return WALL.at(-1)[0]; };
// Each opening: the two sides in degrees, foot, head, how deep the window stands, and the window's own part of it [from, to] across, with its panes.
const HOLES = [[45, 55, 39.48, 40.38, 0.34, [0.16, 1], [2, 2]], [27, 37, 36.33, 37.38, 0.3, [0, 0.9], [2, 2]], [8.5, 25, 33.2, 33.96, 0.62, [0.2, 1], 2], [43, 49.5, 32.35, 32.86, 0.2, [0, 1], 'one'],
  [142, 151, 39.48, 40.33, 0.34, [0, 1], [2, 2]], [136, 145, 36.33, 37.28, 0.3, [0, 1], [2, 2]], [147, 165, 33.2, 33.96, 0.62, [0.1, 0.9], 2], [221, 236, 33.2, 33.96, 0.62, [0.1, 0.9], 2]];

// A round piece with its own smooth light: rings of [radius, y], each stretch of `rings` as one curve.
function turned(m, rings, look, sides) { m.mesh.lathe({ x: T[0], z: T[1], sides, rings, ...look }); }
const face = (d) => { const a = d * RAD, c = Math.cos(a), s = Math.sin(a); return (r) => new Frame(T[0] + r * c, T[1] + r * s, s, -c); }; // the flat frame that looks out from the tower at an angle

function tower(m) {
  const near = m.level > 2, fine = m.level > 1, holes = m.level > 1 ? HOLES : [], step = near ? 5 : fine ? 9 : 18, ds = [], ys = [...new Set([...WALL.map((w) => w[1]), ...holes.flatMap((h) => [h[2], h[3]])])].sort((a, b) => a - b);
  const edges = holes.flatMap((h) => [h[0], h[1]]); for (let d = 0; d < 360; d += step) if (!edges.some((e) => Math.abs(e - d) < 1.2)) ds.push(d); ds.push(...edges.filter((e, i) => edges.indexOf(e) === i)); ds.sort((a, b) => a - b); ds.push(ds[0] + 360);
  const P = [], N = [], C = [], U = [], tris = [], w = ds.length; // one skin with the holes left open
  for (const y of ys) for (const d of ds) { const r = out(y), lean = 0.06, c = Math.cos(d * RAD), s = Math.sin(d * RAD), damp = 0.97 + 0.03 * Math.min(1, (y - 27) / 3); P.push(AT(r, d, y)); N.push([c, lean, s]); C.push(LIME.color.map((v) => v * damp)); U.push([-d * RAD * 4, y - 27]); }
  for (let j = 1; j < ys.length; j++) for (let i = 1; i < w; i++) { const d = (ds[i - 1] + ds[i]) / 2, y = (ys[j - 1] + ys[j]) / 2; if (holes.some((h) => d > h[0] && d < h[1] && y > h[2] && y < h[3])) continue; const a = (j - 1) * w + i - 1, b = a + 1, c = j * w + i - 1, e = c + 1; tris.push(a, c, b, b, c, e); }
  m.mesh.patch(P, N, C, U, tris, LIME.layer);
  for (const [a, b, y0, y1, deep, [p, q], panes] of HOLES) {
    const mid = (a + b) / 2, r = out((y0 + y1) / 2), f = face(mid)(r), half = r * Math.sin(((b - a) / 2) * RAD), L = 2 * half, sash = { u0: half - q * L, u1: half - p * L, y0: y0 + (deep > 0.5 ? 0.1 : 0.03), y1: y1 - (deep > 0.5 ? 0.12 : 0.02), style: Array.isArray(panes) ? { split: [], grid: panes } : panes, make: Array.isArray(panes) ? 'sash' : 'casement', paint: WHITE, frame: 0.055, ajar: false };
    if (!fine) { m.window(f, 0.03, { ...sash, u0: -half, u1: half, y0, y1 }); continue; }
    // the wall's own thickness: sides, head and a sill that falls a little outward, all white, back to where the window stands
    const back = -deep, I = (u, y) => f.at(u, back, y), O = (d, y) => AT(out(y), d, y), q4 = (list, n) => { const e = (i, j) => [0, 1, 2].map((k) => list[j][k] - list[i][k]), x = e(0, 1), y = e(0, 2), c = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], w = [f.t[0] * n[0] + f.n[0] * n[1], n[2], f.t[1] * n[0] + f.n[1] * n[1]]; m.mesh.poly(c[0] * w[0] + c[1] * w[1] + c[2] * w[2] < 0 ? list.reverse() : list, LIME); };
    q4([O(b, y0), I(-half, y0), I(-half, y1), O(b, y1)], [1, 0, 0]); q4([O(a, y0), I(half, y0), I(half, y1), O(a, y1)], [-1, 0, 0]); q4([O(a, y1), O(b, y1), I(-half, y1), I(half, y1)], [0, 0, -1]); q4([O(a, y0), O(b, y0), I(-half, y0 + 0.02), I(half, y0 + 0.02)], [0, 0, 1]);
    m.wall(f, { u0: -half, u1: half, o: back, y0, top: [[-half, y1], [half, y1]], look: LIME, holes: [{ ...sash, deep: 0.05, sill: false }] });
    if (deep < 0.5) block(m, f, -half - 0.05, half + 0.05, -0.08, 0.05, y0 - 0.07, y0 + 0.01, LIME, { back: true, c: 0.012 });
  }
  // two bands: a round one low down, a flatter one half way with a drip under it
  const side = near ? 72 : fine ? 40 : 16, roll = (r, y, h, o) => (near ? Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * Math.PI; return [r + o * Math.sin(t) ** 0.8, y - (h / 2) * Math.cos(t)]; }) : [[r, y - h / 2], [r + o, y - h * 0.2], [r + o, y + h * 0.2], [r - 0.01, y + h / 2]]);
  turned(m, roll(out(33.06), 33.06, 0.34, 0.11).map(([r, y]) => [r - 0.02, y]), LIME, side); turned(m, roll(3.8, 37.6, 0.27, 0.1).map(([r, y]) => [r - 0.02, y]), LIME, side);
  // the gallery: a small round moulding on the neck, a hollow, then the overhang with its rounded edge, and the deck
  turned(m, near ? [[3.42, 41.94], [3.49, 41.95], [3.53, 42.0], [3.53, 42.06], [3.49, 42.11], [3.47, 42.12], [3.47, 42.17], [3.51, 42.27], [3.6, 42.37], [3.72, 42.44], [3.79, 42.47], [3.84, 42.53], [3.85, 42.61], [3.82, 42.69], [3.74, 42.74], [2, 42.77]] : [[3.42, 41.94], [3.53, 42.03], [3.47, 42.14], [3.6, 42.37], [3.8, 42.47], [3.85, 42.61], [3.76, 42.74], [2, 42.77]], LIME, side);
}

const PANES = 16, TURN = 11.25; // the lantern's sides
function lantern(m) {
  const near = m.level > 2, fine = m.level > 1, R = 2.07, B = 43.25, G = 45.93, rows = [43.62, 44.2, 44.78, 45.35], P = (r, i, y) => AT(r, TURN + (i * 360) / PANES, y), some = m.level > 0.5;
  // the gallery's rail: a thin round top, a lower ring, many slim bars
  { const n = near ? 72 : fine ? 36 : 18, r = 3.68, y = 43.56; for (let i = 0; i < n; i++) { const a = (i * 360) / n, b = ((i + 1) * 360) / n; m.mesh.bar(AT(r, a, y), AT(r, b, y), 0.022, WHITE, near ? 6 : 3); if (fine) m.mesh.bar(AT(r, a, 42.86), AT(r, b, 42.86), 0.013, WHITE, near ? 5 : 3); if (fine || i % 2) m.mesh.bar(AT(r, a, 42.73), AT(r, a, y), i % 9 ? 0.009 : 0.016, WHITE, near ? 5 : 3); } }
  for (let i = 0; i < PANES; i++) { // low wall, uprights and bars; two sides of the glass open as the door to the gallery
    m.mesh.poly([P(R + 0.03, i + 1, 42.74), P(R + 0.03, i, 42.74), P(R + 0.03, i, B), P(R + 0.03, i + 1, B)], LIME); m.mesh.poly([P(R - 0.05, i, 42.74), P(R - 0.05, i + 1, 42.74), P(R - 0.05, i + 1, B), P(R - 0.05, i, B)], LIME); m.mesh.poly([P(R + 0.03, i + 1, B), P(R + 0.03, i, B), P(R - 0.05, i, B), P(R - 0.05, i + 1, B)], LIME);
    if (!fine) { m.mesh.poly([P(R, i + 1, B), P(R, i, B), P(R, i, G), P(R, i + 1, G)], AFAR); for (const e of [0.03]) m.mesh.poly([P(R + 0.03, i + e, B), P(R + 0.03, i - e, B), P(R + 0.03, i - e, G), P(R + 0.03, i + e, G)], { ...WHITE, whole: true }); continue; } // from far off one cannot see through it
    m.mesh.bar(P(R, i, B), P(R, i, G), i === 0 ? 0.045 : 0.026, WHITE, near ? 6 : 3); if (some) for (const y of [B + 0.02, ...rows, G]) m.mesh.bar(P(R, i, y), P(R, i + 1, y), y > 45.9 ? 0.04 : 0.019, WHITE, near ? 5 : 3);
  }
  m.mesh.poly(Array.from({ length: PANES }, (_, i) => P(R, i, G - 0.02)), DARK); // the ceiling, from below: anticlockwise there
  // the roof: sixteen sheets rounding over from a rolled eave to the vent, a rib on each seam
  const dome = near ? [[2.24, 45.9], [2.25, 45.96], [2.2, 46.02], [2.05, 46.22], [1.86, 46.45], [1.63, 46.68], [1.38, 46.87], [1.16, 47.0]] : [[2.24, 45.92], [2.2, 46.02], [1.8, 46.51], [1.16, 47.0]];
  for (let k = 1; k < dome.length; k++) for (let i = 0; i < PANES; i++) { const [a, y] = dome[k - 1], [b, z] = dome[k]; m.mesh.poly([P(a, i + 1, y), P(a, i, y), P(b, i, z), P(b, i + 1, z)], WHITE); if (near && k > 2) m.mesh.bar(P(a, i, y), P(b, i, z), 0.017, WHITE, 5); }
  for (let i = 0; i < PANES; i++) m.mesh.poly([P(2.24, i, 45.91), P(2.24, i + 1, 45.91), P(R - 0.03, i + 1, 45.91), P(R - 0.03, i, 45.91)], WHITE);
  const s = near ? 40 : fine ? 20 : 10; turned(m, [[1.16, 46.98], [1.17, 47.03], [1.08, 47.05]], IRON, s); turned(m, near ? [[1.08, 47.0], [1.09, 47.62], [1.14, 47.63], [1.15, 47.68], [1.12, 47.71], [1.04, 47.76], [0.86, 47.86], [0.6, 47.96], [0.3, 48.02], [0.01, 48.05]] : [[1.08, 47.0], [1.1, 47.66], [0.86, 47.86], [0.01, 48.05]], WHITE, s);
  // the pole and its gilded arrow
  m.mesh.bar(AT(0, 0, 48.0), AT(0, 0, 49.45), 0.022, IRON, near ? 6 : 3); const V = new Frame(...AT(0, 0, 0).filter((_, i) => i !== 1), 0.667, -0.745), h = 48.72; // as the wind had it in P1086
  m.mesh.bar(V.at(-0.75, 0, h), V.at(0.55, 0, h), 0.018, GILT, near ? 6 : 3); m.mesh.lathe({ x: T[0], z: T[1], sides: 8, rings: [[0.05, 48.05], [0.05, 48.16], [0.03, 48.2]], ...IRON });
  for (const o of [-0.008, 0.008]) { m.flat(V, [[-0.32, o, h], [-0.42, o, h + 0.15], [-0.96, o, h + 0.15], [-0.86, o, h], [-0.32, o, h]].slice(0, 4), [0, o, 0], GILT); m.flat(V, [[-0.32, o, h], [-0.42, o, h - 0.15], [-0.96, o, h - 0.15], [-0.86, o, h]], [0, o, 0], GILT); m.flat(V, [[0.76, o, h], [0.55, o, h + 0.07], [0.5, o, h], [0.55, o, h - 0.07]], [0, o, 0], GILT); }
  if (!fine) return;
  for (let i = 0; i < 24; i++) { const a = i * 15; m.mesh.bar(AT(1.24, a, 47.56), AT(1.24, a + 15, 47.56), 0.012, IRON, 4); if (i % 3 === 0) m.mesh.bar(AT(1.08, a, 47.52), AT(1.24, a, 47.56), 0.01, IRON, 4); } // the ring to hold on to round the vent
  for (let i = 0; i < 6; i++) { const a = TURN + i * 60, n = near ? 12 : 6; let p = AT(3.3, a, 42.74); for (let k = 0; k <= n; k++) { const t = (k / n) * (Math.PI / 2), q = AT(2.2 + 1.1 * Math.cos(t), a, 44.6 + 1.45 * Math.sin(t)); m.mesh.bar(p, q, 0.02, WHITE, near ? 6 : 3); p = q; } } // six hoops from the deck to the roof
}

// ---- The lobby, round about a third of the tower's foot, and the passage. In K, measured from the axis: angles from K's u.
const O = [6.76, 12.48], LOW = 26.6, IN = (r, d, y) => [O[0] + r * Math.cos(d * RAD), O[1] + r * Math.sin(d * RAD), y], END = -43.2, JOIN = -73, girth = (d) => 5.745 + (0.735 * (END - Math.max(d, JOIN))) / (END - JOIN), EAVE = 31.68, MEET = 32.94;
const kneeler = (m, f, u, s, y, o0, o1) => { if (m.level > 1) block(m, f, Math.min(u, u + s * 0.3), Math.max(u, u + s * 0.3), o0, o1, y - 0.42, y + 0.02, CAPSTONE, { back: true, c: 0.02 }); };
function lobby(m) {
  const f = K, near = m.level > 2, fine = m.level > 1, n = near ? 14 : fine ? 8 : 3, win = [-59.5, -53, 29.55, 31.1], ds = [...new Set([...Array.from({ length: n + 1 }, (_, i) => END + ((JOIN - END) * i) / n), ...(fine ? win.slice(0, 2) : [])])].sort((a, b) => b - a);
  const P = [], N = [], C = [], U = [], tris = [], ys = fine ? [LOW, win[2], win[3], EAVE] : [LOW, EAVE], w = ds.length;
  for (const y of ys) for (const d of ds) { const [u, o] = IN(1, d, 0), a = [u - O[0], o - O[1]]; P.push(f.at(...IN(girth(d), d, y))); N.push([f.t[0] * a[0] + f.n[0] * a[1], 0, f.t[1] * a[0] + f.n[1] * a[1]]); C.push(LIME.color.map((v) => v * (y < 27 ? 0.93 : 0.99))); U.push([-d * RAD * 6, y - LOW]); }
  for (let j = 1; j < ys.length; j++) for (let i = 1; i < w; i++) { const d = (ds[i - 1] + ds[i]) / 2; if (fine && j === 2 && d > win[0] && d < win[1]) continue; const a = (j - 1) * w + i - 1, b = a + 1, c = j * w + i - 1, e = c + 1; tris.push(a, b, c, b, e, c); }
  m.mesh.patch(P, N, C, U, tris, LIME.layer);
  { const mid = (win[0] + win[1]) / 2, r = girth(mid), [u, o] = IN(r, mid, 0), a = mid * RAD, dir = [Math.cos(a), Math.sin(a)], n2 = [f.t[0] * dir[0] + f.n[0] * dir[1], f.t[1] * dir[0] + f.n[1] * dir[1]], [x, , z] = f.at(u, o, 0), g = new Frame(x, z, n2[1], -n2[0]), h = 0.33, hole = { u0: -h, u1: h, y0: win[2], y1: win[3], style: 'tall', make: 'sash', paint: WHITE, frame: 0.05, ajar: false, deep: 0.26, sill: false };
    if (!fine) m.window(g, 0.02, hole); else { m.wall(g, { u0: -0.36, u1: 0.36, o: 0.002, y0: win[2] - 0.01, top: [[-0.36, win[3] + 0.01], [0.36, win[3] + 0.01]], look: LIME, holes: [hole] }); band(m, g, -h, h, win[2], win[3]); } }
  // the wall across its end, with the green door deep in it, and stone coping up its slope from a carved foot
  const a = END * RAD, dir = [Math.cos(a), Math.sin(a)], nn = [-dir[1], dir[0]], wn = [f.t[0] * nn[0] + f.n[0] * nn[1], f.t[1] * nn[0] + f.n[1] * nn[1]], [x, , z] = f.at(O[0], O[1], 0), g = new Frame(x, z, wn[1], -wn[0]), s = Math.sign(g.t[0] * (f.t[0] * dir[0] + f.n[0] * dir[1]) + g.t[1] * (f.t[1] * dir[0] + f.n[1] * dir[1])), r0 = 3.9, r1 = 5.745, S = (p, q) => [Math.min(s * p, s * q), Math.max(s * p, s * q)], line = [[s * r0, MEET + 0.2], [s * r1, EAVE + 0.02]].sort((p, q) => p[0] - q[0]);
  { const [u0, u1] = S(4.42, 5.3), door = { u0, u1, y0: 29.5, y1: 31.32, style: 'door', leaf: 'plain', paint: GREEN, frame: GREEN, deep: 0.3, sill: false, step: false }; m.wall(g, { u0: line[0][0], u1: line[1][0], y0: LOW, top: line, look: LIME, holes: [door] }); }
  const c = [[r0, MEET + 0.27], [r1 + 0.02, EAVE + 0.1]], fall = (c[0][1] - c[1][1]) / (c[1][0] - c[0][0]);
  block(m, g, r0, r1 + 0.03, -0.34, 0.05, -0.05, 0.1, MOSSY, { back: true, c: 0.015, way: ([p, q, h]) => [s * p, q, c[0][1] - fall * (p - r0) + h] }); { const [u0, u1] = S(r1 - 0.16, r1 + 0.13); m.box(g, u0, u1, -0.34, 0.05, EAVE - 0.38, EAVE + 0.16, CAPSTONE, { under: true, back: true }); }
  // slates laid round the bend, each row's a little wider than the one above
  if (near) for (let i = 0; i < 12; i++) { const D = [i, i + 1].map((k) => END - 1.4 + ((-90 - END) * k) / 12), q = (d, r, y) => IN(r, d, y); m.flat(f, [q(D[0], 3.95, MEET), q(D[1], 3.95, MEET), q(D[1], girth(D[1]) + 0.12, EAVE - 0.04), q(D[0], girth(D[0]) + 0.12, EAVE - 0.04)], [0, 0, 1], of('concrete', 0x4a4644)); } // what shows between them
  const rows = near ? 9 : fine ? 5 : 1, turns = near ? 15 : fine ? 7 : 3, far = -90;
  for (let j = 0; j < rows; j++) for (let i = -1; i < turns; i++) {
    const d0 = END - 1.5 + ((far - END) * Math.max(0, i + (j % 2) * 0.5)) / turns, d1 = END - 1.5 + ((far - END) * Math.min(turns, i + 1 + (j % 2) * 0.5)) / turns; if (d0 - d1 < 0.3) continue; const R = (d, t) => { const o = girth(d) + 0.14; return IN(3.95 + (o - 3.95) * t, d, MEET + (EAVE - 0.04 - MEET) * t); }, seed = i * 5.3 + j * 17.9, tone = near ? 0.84 + 0.3 * chance(seed) : 1, look = { ...of('concrete', LIGHTSLATE.slate[Math.floor(chance(seed + 1) * 5) * (near ? 1 : 0)]) }; look.color = look.color.map((v) => v * tone);
    const t0 = j / rows, t1 = (j + 1) / rows, up = (p, h) => [p[0], p[1], p[2] + h], e = near ? 0.05 : 0; m.flat(f, [up(R(d0 - e, t0), 0.03), up(R(d1 + e, t0), 0.03), up(R(d1 + e, t1), 0.055), up(R(d0 - e, t1), 0.055)], [0, 0, 1], look); if (near) m.flat(f, [up(R(d0 - e, t1), 0.055), up(R(d1 + e, t1), 0.055), up(R(d1 + e, t1), 0.0), up(R(d0 - e, t1), 0.0)], [Math.cos(d0 * RAD), Math.sin(d0 * RAD), 0], { ...look, color: look.color.map((v) => v * 0.55) });
  }
  for (let i = 0; i < (fine ? 12 : 3); i++) { const k = fine ? 12 : 3, d0 = END + ((JOIN - END) * i) / k, d1 = END + ((JOIN - END) * (i + 1)) / k, p = (d, r, y) => IN(girth(d) + r, d, y); m.flat(f, [p(d0, 0, EAVE - 0.02), p(d1, 0, EAVE - 0.02), p(d1, 0.14, EAVE - 0.05), p(d0, 0.14, EAVE - 0.05)], [0, 0, -1], LIME); if (fine) m.flat(f, [p(d0, 0.05, EAVE - 0.12), p(d1, 0.05, EAVE - 0.12), p(d1, 0.05, EAVE), p(d0, 0.05, EAVE)], [Math.cos(d0 * RAD), Math.sin(d0 * RAD), 0], LIME); }
  // the landing before the door: rough blocks under a flat coping
  const wall = { ...OLD, tones: [0x7d7873, 0x6b6662, 0x8a8580, 0x74695f, 0x5f5b58].map((c) => of('concrete', c).color), look: of('coursed', 0x6f6963), mortar: of('concrete', 0x9a958d), high: [0.2, 0.3], long: [0.3, 0.6], rag: 0.02, joint: 0.01, seed: 14 }, [p0, p1] = S(3.9, 5.66), D = 1.25, ends = new Frame(...g.at(s > 0 ? p1 : p0, 0, 0).filter((_, i) => i !== 1), ...g.across(0, 0, s > 0 ? 1 : -1).t);
  granite(m, g, { u0: p0, u1: p1, o: D, y0: LOW, top: [[p0, 29.36], [p1, 29.36]] }, 'coursed', wall); granite(m, ends, s > 0 ? { u0: -D, u1: 0, y0: LOW, top: [[-D, 29.36], [0, 29.36]] } : { u0: 0, u1: D, y0: LOW, top: [[0, 29.36], [D, 29.36]] }, 'coursed', { ...wall, seed: 15 }); m.box(g, p0 - 0.04, p1 + 0.04, 0, D + 0.05, 29.34, 29.46, of('concrete', 0x857d73), { under: true });
}
// The flat band of white round an old window here, its sill a little proud.
export function band(m, f, u0, u1, y0, y1, o = 0, w = 0.13) {
  if (m.level < 2) return; for (const q of [[u0 - w, u0, y0 - 0.16, y1 + w], [u1, u1 + w, y0 - 0.16, y1 + w], [u0, u1, y1, y1 + w], [u0, u1, y0 - 0.16, y0 - 0.02]]) m.box(f, q[0], q[1], o - 0.02, o + 0.012, q[2], q[3], LIME, { under: true }); m.box(f, u0 - 0.01, u1 + 0.01, o - 0.12, o + 0.035, y0 - 0.05, y0, WHITE, { under: true });
}
// Coping up a gable that looks along +o or -o of `g`: stones that stand over the slates, a small block at the top, one carved foot each side.
export function copings(m, g, { mid, half, eave, top, thick = 0.13, back = -0.32, front = 0.05, look = CAPSTONE }) {
  const fall = (top - eave) / half; for (const s of [-1, 1]) {
    const n = m.level > 2 ? Math.max(2, Math.round(half / 0.62)) : 1; for (let i = 0; i < n; i++) { const a = (half * i) / n + (i ? 0.004 : 0), b = (half * (i + 1)) / n - 0.004, tone = 0.9 + 0.18 * chance(mid + s * 3 + i * 7.7); block(m, g, a, b, back, front, 0, thick, { ...look, color: look.color.map((v) => v * tone) }, { back: true, c: 0.014, way: ([u, o, y]) => [mid + s * u, o, top - fall * u + y] }); }
    m.box(g, Math.min(mid + s * (half - 0.14), mid + s * (half + 0.14)), Math.max(mid + s * (half - 0.14), mid + s * (half + 0.14)), back, front, eave - 0.34, eave + thick * 0.8, look, { under: true, back: true });
  }
  m.box(g, mid - 0.15, mid + 0.15, back, front, top - 0.05, top + thick + 0.12, look, { back: true });
}
function passage(m) {
  const f = K, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, MID = 7.0, H = 1.7, SIDE = f.across(MID + H, 0, 1), OTHER = f.across(MID - H, 0, -1), n = -1; // across(…, 1): its u runs inward, so o becomes -u
  const run = (y0, y1, ridgeY, o0, o1, gauge) => { for (const [g, s] of [[SIDE, -1], [OTHER, 1]]) { const fall = (ridgeY - y1) / H, L = 0.12; slated(m, g, { left: () => Math.min(s * o0, s * o1), right: () => Math.max(s * o0, s * o1), top: [-H, ridgeY], foot: [L, y1 - fall * L], ...LIGHTSLATE, wide: 0.3, gauge, seed: o0 * 7 + s }); if (some) { m.flat(g, [[s * o0, L, y1 - fall * L - 0.05], [s * o1, L, y1 - fall * L - 0.05], [s * o1, 0, y1 - 0.05], [s * o0, 0, y1 - 0.05]], [0, 0, -1], LIME); m.box(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), 0.02, 0.1, y1 - 0.16, y1 - 0.06, CAPSTONE, { under: true }); } }
    if (fine) ridge(m, f.across(MID, 0, 1), -o1, -o0, 0, ridgeY + 0.07, (ridgeY - y1) / H, CAPSTONE, { r: 0.1, long: 0.42 }); };
  run(LOW, 31.65, 32.9, 3.7, 9.2, 0.19); run(LOW, 30.42, 31.4, -2.8, 3.5, 0.19);
  for (const [g, s] of [[SIDE, -1], [OTHER, 1]]) { // its two long walls: one plane, the eave steps down past the gable
    m.wall(g, { u0: Math.min(s * 3.5, s * 8.7), u1: Math.max(s * 3.5, s * 8.7), y0: LOW, top: [[Math.min(s * 3.5, s * 8.7), 31.66], [Math.max(s * 3.5, s * 8.7), 31.66]], look: LIME });
    const w = { u0: Math.min(s * 2.55, s * 2.98), u1: Math.max(s * 2.55, s * 2.98), y0: 28.45, y1: 29.65, style: 'tall', make: 'sash', paint: WHITE, frame: 0.05, ajar: false, deep: 0.14, sill: false }, holes = n === s ? [w] : []; m.wall(g, { u0: Math.min(s * -2.8, s * 3.5), u1: Math.max(s * -2.8, s * 3.5), y0: LOW - 0.8, top: [[Math.min(s * -2.8, s * 3.5), 30.43], [Math.max(s * -2.8, s * 3.5), 30.43]], look: LIME, holes }); if (holes.length) band(m, g, w.u0, w.u1, w.y0, w.y1);
  }
  // the gable the high roof ends in, looking to the house over the low one
  const G = f.back(MID, 3.5), small = { u0: -0.24, u1: 0.24, y0: 31.75, y1: 32.35, style: 'one', make: 'casement', paint: WHITE, frame: 0.05, ajar: false, deep: 0.12, sill: false };
  m.wall(G, { u0: -H, u1: H, y0: 30.2, top: [[-H, 31.66], [0, 32.88], [H, 31.66]], look: LIME, holes: fine ? [small] : [] }); copings(m, G, { mid: 0, half: H, eave: 31.68, top: 32.94 });
  if (near) pipe(m, SIDE, -3.72, 0.06, 30.35, 31.55, IRON); if (fine) m.box(SIDE, -8.6, -3.6, 0.1, 0.19, 31.5, 31.58, IRON, { under: true });
}
// By the tower's foot, seen through the gate in P1086: a green tank or chest, about a metre and a half of it. What it is cannot be told.
function chest(m) { if (m.level < 1) return; const g = face(42)(4.75), G = gloss(0x2c7a5c); m.box(g, -0.75, 0.75, -0.3, 0.35, 28.1, 29.42, G, { under: true, back: true }); if (m.level > 1) m.box(g, -0.78, 0.78, -0.33, 0.38, 29.42, 29.5, G, { under: true, back: true }); }
export function stAgnesLighthouse(mesh, level, _, Make = Maker) { const m = new Make(mesh, level); chest(m); tower(m); lantern(m); lobby(m); passage(m); }
export const AGNES_LIGHT = { 347556590: stAgnesLighthouse };
