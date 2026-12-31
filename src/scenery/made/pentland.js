// Hugh Street behind the Mermaid, seen from the street (P1371): Pentland House with its two bays, and the plainer house beside it under the same long parapet. Sizes come from
// the photograph, laid on the wall's line in OpenStreetMap, with the pavement and the wall's head from the laser survey. u runs from the Mermaid's side (0) to the third house (17).
// Judged: the rooms, the passage behind the open doorway, and all beyond u = 15.6, where the photograph ends. Heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, ashlar, tub } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';

const paint = (hex, layer = LAYER.render) => ({ layer, color: lin(hex) });
export const STREET = [[152.4, -697.4], [162.7, -683.9]]; // the two houses' front, from left to right
const FAR = paint(0xa3967f, LAYER.squared), MORTAR = paint(0x857a66, LAYER.concrete), SMOOTH = [0xaa9b80, 0xaf9f80, 0xa09276, 0xb5a689, 0xab967a, 0x9b8f77, 0xb19e80].map(lin), ROUGH = [0xa4957a, 0xae9e80, 0x9a8c71, 0xb3a285, 0xa48e71, 0x97896f].map(lin), PALE = [0xa39985, 0xa99f8a, 0x9c927d, 0xa49b86].map(lin);
const COPE = paint(0xa39a86, LAYER.concrete), STEP = paint(0x8f8671, LAYER.concrete), HUNG = paint(0x4b5058, LAYER.render), LEAD = paint(0x9aa1a2), BLACK = { ...PAINTS.black, color: lin(0x1c1e22) }, CREAM = PAINTS.white, BLUE = { ...PAINTS.blue, color: lin(0x1642b4) }, PLATE = { ...PAINTS.navy, color: lin(0x2b3168) }, GOLD = { ...PAINTS.cream, color: lin(0xd9c79a) }, BRICK = paint(0x7a4a36), CLAY = paint(0x80402e), RED = paint(0xa8483a);
const PAVING = paint(0xa89b84, LAYER.concrete), KERB = [0x9b9282, 0xa59b89, 0x91887a].map((c) => paint(c, LAYER.concrete)), YELLOW = paint(0xc9a14a);
const FACE = { joint: 0.004, rag: 0.028, vary: 0.2, skin: LAYER.concrete };
const PAIR = { split: [], grid: [2, 2] }, LACE = { ...PAIR, net: true };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: PAIR, make: 'sash', ajar: false, deep: 0.09, sill: false, ...more });
const RISE = [[-1, 4.76], [1, 4.87], [2, 4.94], [3, 5.03], [5, 5.09], [8, 5.17], [10, 5.19], [12, 5.25], [14, 5.28], [17.1, 5.42]]; // the pavement's height along the wall
const walk = (u) => { let i = 1; while (i < RISE.length - 1 && u > RISE[i][0]) i++; const [a, p] = RISE[i - 1], [b, q] = RISE[i]; return p + ((q - p) * (u - a)) / (b - a); };

export function pentland(m) {
  const [p, q] = STREET, f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]), L = Math.hypot(q[0] - p[0], q[1] - p[1]), party = 9.2, string = 11.02, head = 11.97, fine = m.level > 1;
  const stones = (u0, u1, y0, y1, holes, more, o = 0) => ashlar(m, f, { u0, u1, o, y0, top: [[u0, y1], [u1, y1]], holes }, { look: FAR, mortar: MORTAR, ...more });
  // Pentland House: great squared blocks; the next house of rougher ones, darker at the foot; the band under the coping standing out a little over both
  stones(0, party, 4.5, string, [sash(1.4, 2.45, 8.62, 10.24), sash(3.8, 4.92, 8.62, 10.28), { u0: 3.8, u1: 4.52, y0: 5.26, y1: 7.96, style: null, deep: 0.5, sill: false }], { tones: SMOOTH, high: [0.3, 0.46], long: [0.45, 1.15], seed: 4, ...FACE });
  const doorway = { u0: 12.68, u1: 13.62, y0: 5.36, y1: 7.7, style: null, deep: 0.5, sill: false };
  stones(party, L, 4.5, string, [sash(10.32, 11.22, 8.9, 10.31), sash(12.55, 13.4, 8.9, 10.31), sash(14.65, 15.57, 8.9, 10.31), sash(10.41, 11.28, 6.33, 7.72), sash(14.7, 15.55, 6.33, 7.72), doorway], { tones: ROUGH, high: [0.2, 0.36], long: [0.25, 0.75], seed: 9, low: 5.5, ...FACE, rag: 0.05, vary: 0.3, skin: LAYER.limewash });
  stones(0, L, string, head, [], { tones: PALE, high: [0.3, 0.34], long: [0.5, 1.0], seed: 6, ...FACE, rag: 0.012 }, 0.045); if (fine) m.flat(f, [[0, 0, string], [L, 0, string], [L, 0.057, string], [0, 0.057, string]], [0, 0, -1], MORTAR);
  m.box(f, 0, L, -0.36, 0.1, head, head + 0.13, COPE, { under: true, back: true }); m.flat(f, [[0, -0.32, 11.2], [L, -0.32, 11.2], [L, -0.32, head], [0, -0.32, head]], [0, -1, 0], FAR);

  // the windows' own sills, of painted timber, and the wider frames of Pentland's
  if (fine) {
    for (const [a, b, y] of [[1.4, 2.45, 8.62], [3.8, 4.92, 8.62]]) { m.box(f, a - 0.04, b + 0.05, -0.02, 0.075, y - 0.07, y + 0.02, CREAM, { under: true }); m.box(f, a - 0.02, a + 0.07, -0.05, 0.035, y, y + 1.62, CREAM); m.box(f, b - 0.07, b + 0.02, -0.05, 0.035, y, y + 1.62, CREAM); m.box(f, a - 0.02, b + 0.02, -0.05, 0.035, y + 1.58, y + 1.68, CREAM); }
    for (const [a, b, y] of [[10.32, 11.22, 8.9], [12.55, 13.4, 8.9], [14.65, 15.57, 8.9], [10.41, 11.28, 6.33], [14.7, 15.55, 6.33]]) m.box(f, a - 0.04, b + 0.04, -0.02, 0.05, y - 0.05, y + 0.015, CREAM, { under: true });
  }

  // the bays: one of a single storey, one of two with slates hung between
  const bay = { look: CREAM, lead: LEAD, post: 0.12 };
  m.sashBay(f, 0, { ...bay, u0: 0.88, u1: 2.94, deep: 0.62, splay: 0.47, y0: 5.9, y1: 7.9, rail: 0.09, style: LACE, ends: { split: [], grid: [1, 2], net: true }, foot: { y: 4.6, look: paint(0x8a7f6b, LAYER.squared) } });
  const two = { ...bay, u0: 5.22, u1: 7.94, deep: 0.88, splay: 0.67, style: LACE, ends: LACE };
  m.sashBay(f, 0, { ...two, y0: 5.7, y1: 7.9, foot: { y: 4.6, look: paint(0x6f6655, LAYER.squared) }, top: false }); m.sashBay(f, 0, { ...two, y0: 8.42, y1: 10.5, rail: 0.05, foot: { y: 7.9, look: HUNG, in: 0.05 } });
  if (fine) slates(m, f, two, 7.92, 8.42);
  if (fine) for (const [u, y] of [[0.8, 7.9], [3.0, 7.9], [5.1, 10.5]]) m.box(f, u - 0.1, u + 0.1, 0, 0.05, y - 0.02, y + 0.16, LEAD, { under: true }); // lead dressed on to the wall

  // the door, its steps, and what hangs beside it
  m.streetDoor(f, 0, { u0: 3.8, u1: 4.52, y0: 5.55, y1: 7.5, foot: 5.25, top: 8.14, look: CREAM, paint: BLUE });
  m.box(f, 3.12, 5.0, -0.02, 0.62, 4.8, 5.26, STEP); m.box(f, 3.8, 4.52, -0.25, 0.14, 5.2, 5.54, STEP);
  if (fine) {
    const y = 7.07, a = 3.01, b = 3.38, c = (a + b) / 2, face = (g, o, look) => { const w = (b - a) / 2 + g; m.flat(f, [[c - w, o, y - g], [c + w, o, y - g], [c + w, o, y + 0.13 + g * 0.6], ...Array.from({ length: 9 }, (_, i) => { const t = (Math.PI * i) / 8; return [c + w * 0.62 * Math.cos(t), o, y + 0.13 + g + 0.075 * Math.sin(t)]; }), [c - w, o, y + 0.13 + g * 0.6]], [0, 1, 0], look); };
    m.box(f, a, b, 0, 0.022, y, y + 0.13, PLATE); face(0.012, 0.024, GOLD); face(0, 0.031, PLATE); lettering(m, f, 'pentland', { mid: c, o: 0.037, y: y + 0.083, high: 0.042, wide: 0.3, look: GOLD }); lettering(m, f, 'house', { mid: c, o: 0.037, y: y + 0.024, high: 0.042, wide: 0.19, look: GOLD });
    m.box(f, 8.98, 9.3, 0.02, 0.24, 11.2, 11.44, BLACK, { under: true, back: true }); for (const u of [5.75, 11.22, 14.46]) m.box(f, u - 0.08, u + 0.08, 0.03, 0.066, 11.0, 11.19, BRICK, { under: true });
    const wire = [[0, 8.04], [0.8, 8.0], null, [2.99, 8.02], [3.12, 8.05], [3.17, 8.16], [3.1, 8.36], [3.2, 8.42], [3.7, 8.4], [5.12, 8.45], null, [7.98, 8.44], [11.6, 8.44], [15.6, 8.38], [L, 8.37]]; // the cable from house to house
    for (let i = 1; i < wire.length; i++) if (wire[i] && wire[i - 1]) m.mesh.bar(f.at(wire[i - 1][0], 0.03, wire[i - 1][1]), f.at(wire[i][0], 0.03, wire[i][1]), 0.011, BLACK, 5);
  }
  m.pipe(f, 9.28, 0.02, 5.1, 11.22, BLACK);

  // the open doorway next door: a painted surround on small blocks, and a white passage going in
  const { u0, u1, y0, y1 } = doorway, back = -1.5;
  for (const [u, s] of [[u0, 1], [u1, -1]]) { m.flat(f, [[u, -0.5, y0], [u, back, y0], [u, back, y1], [u, -0.5, y1]], [s, 0, 0], CREAM); m.flat(f, [[u + s * 0.004, 0.02, y0], [u + s * 0.004, -0.5, y0], [u + s * 0.004, -0.5, y1], [u + s * 0.004, 0.02, y1]], [s, 0, 0], CREAM); }
  m.flat(f, [[u0, 0, y1 - 0.004], [u1, 0, y1 - 0.004], [u1, back, y1 - 0.004], [u0, back, y1 - 0.004]], [0, 0, -1], CREAM); m.flat(f, [[u0, -0.5, y0], [u1, -0.5, y0], [u1, back, y0], [u0, back, y0]], [0, 0, 1], STEP);
  m.door(f, back, { u0, u1, y0, y1, kind: 'panel', look: CREAM, step: false });
  if (fine) { for (const [a, b] of [[u0 - 0.13, u0], [u1, u1 + 0.13]]) { m.box(f, a, b, -0.02, 0.035, 5.5, y1, CREAM); m.box(f, a - 0.02, b + 0.02, -0.02, 0.06, 5.26, 5.5, CREAM); } m.box(f, u0 - 0.13, u1 + 0.13, -0.02, 0.035, y1, y1 + 0.13, CREAM, { under: true }); }
  m.box(f, u0 - 0.2, u1 + 0.2, -0.02, 0.32, 5.0, y0 - 0.01, STEP);

  // two stacks at the party walls: one with a red pot under a sheet of lead, one with a slab on short piers
  const S = paint(0x8e8471, LAYER.squared); m.box(f, 8.68, 9.14, -1.35, -0.72, 11.3, 13.2, S, { back: true }); m.box(f, 8.62, 9.2, -1.41, -0.66, 13.2, 13.3, LEAD, { back: true, under: true });
  if (fine) { m.mesh.bar(f.at(8.9, -1.03, 13.28), f.at(8.9, -1.03, 13.85), 0.13, RED, 12); m.mesh.bar(f.at(8.9, -1.03, 13.75), f.at(8.9, -1.03, 13.86), 0.16, RED, 12); }
  m.box(f, 17.4, 18.5, -1.05, -0.4, 11.3, 13.2, S, { back: true }); m.box(f, 17.34, 18.56, -1.11, -0.34, 13.42, 13.54, COPE, { back: true, under: true }); for (const u of [17.4, 17.77, 18.14, 18.4]) m.box(f, u, u + 0.12, -1.02, -0.42, 13.2, 13.42, S, { back: true });

  // the pavement and its kerb, the yellow line, two tubs by the bay and one by the bed, which is thick with lily turf
  if (m.level === 0) return;
  const flat = new Frame(0, 0, 1, 0), P = (u, o, y) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }, edge = (u) => 2.25 - 0.14 * (Math.max(3, u) - 4.1) * (u < 11.3 ? 1 : 0.45) - (u < 11.3 ? 0 : 0.55), N = fine ? 17 : 1;
  for (let i = 0; i < N; i++) {
    const a = (L * i) / N, b = (L * (i + 1)) / N, [c, d] = [walk(a), walk(b)], [g, h] = [edge(a), edge(b)], k = KERB[i % 3];
    m.flat(flat, [P(a, -0.1, c + 0.03), P(b, -0.1, d + 0.03), P(b, h - 0.14, d - 0.02), P(a, g - 0.14, c - 0.02)], [0, 0, 1], PAVING); m.flat(flat, [P(a, g - 0.14, c - 0.018), P(b, h - 0.14, d - 0.018), P(b, h, d - 0.025), P(a, g, c - 0.025)], [0, 0, 1], k);
    m.flat(f, [[a, g, c - 0.35], [b, h, d - 0.35], [b, h, d - 0.025], [a, g, c - 0.025]], [0, 1, 0], k);
  }
  if (!fine) return;
  for (const [u, o, s, kind, size] of [[3.05, 0.32, 0.36, 'bush', 0.4], [5.25, 0.95, 0.44, 'flax', 0.3], [8.35, 0.5, 0.42, 'agapanthus', 0.6]]) { const [x, , z] = f.at(u, o, 0), y = walk(u); tub(m, f, u, o, y, s, CLAY); plant(m.mesh, [[kind, x, z, y + s * 0.74, size, 0]], m.level); }
  for (let i = 0; i < 26; i++) { // the bed before the lower bay
    const r = Math.sin(i * 12.9) * 0.5 + 0.5, u = 0.1 + ((i * 0.618) % 1) * 2.75, o = (u > 0.75 ? 0.75 : 0.15) + r * (1.95 - (u > 0.75 ? 0.6 : 0)), [x, , z] = f.at(u, o, 0); if (u > 2.5 && o > 1.4) continue;
    plant(m.mesh, [['tuft', x, z, walk(u) - 0.03, 1.05 + 0.4 * r, 0]], m.level);
  }
}

// Slates hung in three rows round a bay, a strip of lead at each corner.
function slates(m, f, { u0, u1, deep, splay }, y0, y1) {
  const g = 0.045, P = [[u0 + g, 0], [u0 + splay + g * 0.4, deep - g], [u1 - splay - g * 0.4, deep - g], [u1 - g, 0]];
  for (let k = 1; k < 4; k++) {
    const [a, p] = P[k - 1], [b, q] = P[k], l = Math.hypot(b - a, q - p), t = [(b - a) / l, (q - p) / l], n = [-t[1], t[0]], at = (s, o, y) => [a + t[0] * s + n[0] * o, p + t[1] * s + n[1] * o, y], N = Math.round(l / 0.24), rows = 3, h = (y1 - y0) / rows;
    for (let r = 0; r < rows; r++) for (let i = r % 2 ? -0.5 : 0; i < N; i++) {
      const s0 = Math.max(0, (l * i) / N) + 0.003, s1 = Math.min(l, (l * (i + 1)) / N) - 0.003, y = y0 + r * h, v = Math.sin(i * 7.3 + r * 3.1 + k * 5) * 0.5 + 0.5; if (s1 - s0 < 0.03) continue;
      const look = { ...HUNG, color: HUNG.color.map((c) => c * (0.8 + 0.45 * v)) }, low = y - 0.012 * v; m.flat(f, [at(s0, 0.024, low), at(s1, 0.024, low), at(s1, 0.006, y + h), at(s0, 0.006, y + h)], [...n, 0.05], look); m.flat(f, [at(s0, 0, low), at(s1, 0, low), at(s1, 0.024, low), at(s0, 0.024, low)], [0, 0, -1], look);
    }
    if (k > 1) { const [x, , z] = f.at(a, p + 0.01, 0); m.mesh.bar([x, y0, z], [x, y1, z], 0.032, LEAD, 6); }
  }
}
