// What the houses round the old quay at Old Grimsby, Tresco, are made with: a body under two slopes of any size with its walls, a wing of the same on either side of another house, and their stacks. Used by justhome.js, themoorings.js, oceanview.js and seabreeze.js.
// A frame's u runs along a house's front from its left end as seen from outside, o out from it. Metres over mean sea.
import { PAINTS, timber } from '../kit.js';
import { Frame } from '../parts.js';
import { gloss, of } from './seagarden.js';
// The body, its wings, stacks, openings and dish moved into the kit on 2027-01-01; still to be had here.
export { gabled, wing } from '../kit/bodies.js';
export { stack } from '../kit/chimneys.js';
export { dish } from '../kit/fittings.js';
export { halfDoor as leaf, hungSash as sash, lightPane as pane, pairDoors as doors } from '../kit/windows.js';

export const SILL = of('slate', 0x50555b), LINE = of('render', 0x8d8578), SHADE = of('boards', 0x4b443c), LEAD = of('render', 0x8f9599), WHITE = PAINTS.white;
// Flagstones inside u0..u1, o0..o1, their tops at y: a bed, and close to each stone by itself.
export function flags(m, f, u0, u1, o0, o1, y, looks, { size = 0.6, deep = 0.5, seed = 1 } = {}) {
  m.box(f, u0, u1, o0, o1, y - deep, y - (m.level > 2 ? 0.012 : 0), m.level > 2 ? of('concrete', 0x5b554b) : looks[0], { back: true }); if (m.level < 3) return;
  const rows = Math.max(1, Math.round((o1 - o0) / size)), d = (o1 - o0) / rows, r = (i, j) => { const v = Math.sin(i * 12.99 + j * 78.23 + seed) * 43758.5; return v - Math.floor(v); };
  for (let j = 0; j < rows; j++) for (let u = u0, i = 0; u < u1 - 0.01; i++) { const w = size * (0.75 + 0.7 * r(i, j)), e = u1 - u - w < 0.25 ? u1 : u + w; m.flat(f, [[u + 0.006, o0 + j * d + 0.006, y], [e - 0.006, o0 + j * d + 0.006, y], [e - 0.006, o0 + (j + 1) * d - 0.006, y], [u + 0.006, o0 + (j + 1) * d - 0.006, y]], [0, 0, 1], looks[Math.floor(r(j, i + 9) * looks.length)]); u = e; }
}

export { gloss };

// Teak furniture gone grey: a table from u0 to u1, and an armchair of upright slats whose sitter looks the way `turn` says (0 out of the wall). slats: false for a cane back.
const turnedAt = (f, u, o, turn) => { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn); return new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s); };
export function teakTable(m, f, u0, u1, o0, o1, y, hex = 0xa59a88) {
  const W = timber(f, hex, 'u', u0), b = (...a) => m.box(f, ...a, W, { back: true, under: true }), n = m.level > 2 ? Math.round((o1 - o0) / 0.1) : 1, d = (o1 - o0) / n; for (let i = 0; i < n; i++) b(u0, u1, o0 + i * d, o0 + (i + 1) * d - (n > 1 ? 0.008 : 0), y + 0.7, y + 0.735);
  for (const u of [u0 + 0.05, u1 - 0.13]) for (const o of [o0 + 0.05, o1 - 0.13]) b(u, u + 0.08, o, o + 0.08, y, y + 0.7); b(u0 + 0.08, u1 - 0.08, o0 + 0.07, o0 + 0.1, y + 0.61, y + 0.7); b(u0 + 0.08, u1 - 0.08, o1 - 0.1, o1 - 0.07, y + 0.61, y + 0.7);
}
export function teakChair(m, f, u, o, y, turn, hex = 0xa59a88) {
  const g = turnedAt(f, u, o, turn), W = timber(g, hex, 'y', u), b = (...a) => m.box(g, ...a, W, { back: true, under: true }); b(-0.25, 0.25, -0.22, 0.25, y + 0.4, y + 0.44); b(-0.27, 0.27, -0.25, -0.21, y + 0.84, y + 0.93);
  if (m.level < 3) { b(-0.25, 0.25, -0.25, -0.22, y, y + 0.9); return; } for (const p of [-0.28, 0.23]) { b(p, p + 0.05, -0.25, -0.2, y, y + 0.9); b(p, p + 0.05, 0.2, 0.25, y, y + 0.64); b(p - 0.01, p + 0.06, -0.24, 0.28, y + 0.64, y + 0.67); } for (let i = 0; i < 7; i++) b(-0.2 + i * 0.061, -0.165 + i * 0.061, -0.24, -0.215, y + 0.46, y + 0.85); b(-0.23, 0.23, -0.245, -0.21, y + 0.44, y + 0.49);
}
// A whole set: the table, its chairs along both sides and one at either end if `ends`.
export function teakSet(m, f, u0, u1, o0, o1, y, { side: n = 2, ends = true, hex } = {}) {
  teakTable(m, f, u0, u1, o0, o1, y, hex); for (let i = 0; i < n; i++) { const u = u0 + ((u1 - u0) * (i + 0.5)) / n; teakChair(m, f, u, o0 - 0.3, y, 0, hex); teakChair(m, f, u, o1 + 0.3, y, Math.PI, hex); } if (ends) { teakChair(m, f, u0 - 0.32, (o0 + o1) / 2, y, -Math.PI / 2, hex); teakChair(m, f, u1 + 0.32, (o0 + o1) / 2, y, Math.PI / 2, hex); }
}
// A parasol tied up (`shut`) or open, r its half width.
export function parasolAt(m, f, u, o, y, { top = 2.35, r = 1.3, shut = false, look = of('render', 0xded5c0) } = {}) {
  const [x, , z] = f.at(u, o, 0), h = y + top; m.mesh.bar([x, y, z], [x, h + 0.05, z], 0.022, of('boards', 0x8a6f52), 6); m.mesh.lathe({ x, z, sides: 8, rings: [[0.24, y], [0.24, y + 0.05], [0.04, y + 0.08]], ...of('concrete', 0x5d5a55) });
  if (shut) { m.mesh.lathe({ x, z, sides: m.level > 2 ? 10 : 6, rings: [[0.16, h - 1.45], [0.17, h - 1.2], [0.11, h - 0.75], [0.12, h - 0.55], [0.05, h - 0.06], [0.01, h]], ...look }); return; }
  const n = 8, rim = Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * 6.2832) * r, h - 0.45, z + Math.sin((i / n) * 6.2832) * r]), tip = [x, h, z], dark = { ...look, color: look.color.map((v) => v * 0.7) }; for (let i = 0; i < n; i++) { const a = rim[i], b = rim[(i + 1) % n], d = (p) => [p[0], p[1] - 0.12, p[2]]; m.mesh.poly([a, tip, b], look); m.mesh.poly([a, b, tip], dark); m.mesh.poly([a, b, d(b), d(a)], look); m.mesh.poly([a, d(a), d(b), b], look); }
}
