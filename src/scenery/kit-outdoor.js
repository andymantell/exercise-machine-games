// Furniture that stands before inns and cafes: an aluminium chair and table, and a board that leans on something with a notice on it (the Old Town Inn, P48).
import { block } from './kit.js';
import { lin } from './looks.js';
import { LAYER } from './textures.js';

export const ALUMINIUM = { layer: LAYER.boards, open: 8, door: 90, color: lin(0xc9ccce) };
const box = (m, f, a, b, p, q, y, z, look, c) => (m.level > 2 ? block(m, f, a, b, p, q, y, z, look, { back: true, c }) : m.box(f, a, b, p, q, y, z, look, { back: true, under: true }));
// A stacking armchair of aluminium, its back four slats, each arm one tube with the front leg. y: the ground. turn: the way its sitter looks, 0 along o, a quarter turn to -u.
export function slatChair(m, f, u, o, y0, turn = 0, look = ALUMINIUM) {
  if (m.level < 2) return; const near = m.level > 2, c = Math.cos(turn), s = Math.sin(turn), P = (a, b, y) => f.at(u + a * c - b * s, o + a * s + b * c, y0 + y), bar = (a, b, r = 0.0135) => m.mesh.bar(P(...a), P(...b), r, look, near ? 7 : 3), slat = (...p) => { const q = p.map((v) => P(...v)); m.mesh.poly(q, look); m.mesh.poly(q.reverse(), look); }; // a runs to the sitter's side, b ahead
  for (const x of [-0.25, 0.25]) { bar([x * 0.84, -0.2, 0.44], [x * 0.84, -0.3, 0.8]); bar([x, 0.22, 0], [x * 1.08, 0.18, 0.61]); bar([x * 1.08, 0.18, 0.61], [x * 1.08, -0.22, 0.65]); bar([x, -0.3, 0], [x * 0.84, -0.2, 0.44]); if (near) { bar([x * 1.08, -0.22, 0.65], [x * 0.84, -0.25, 0.64]); bar([x * 0.84, -0.2, 0.43], [x * 0.9, 0.2, 0.43]); } }
  bar([-0.21, -0.3, 0.8], [0.21, -0.3, 0.8]); if (!near) { slat([-0.21, -0.22, 0.48], [0.21, -0.22, 0.48], [0.21, -0.28, 0.77], [-0.21, -0.28, 0.77]); slat([-0.22, -0.17, 0.445], [0.22, -0.17, 0.445], [0.22, 0.21, 0.445], [-0.22, 0.21, 0.445]); return; }
  for (const y of [0.5, 0.58, 0.66, 0.74]) { const b = -0.2 - ((y - 0.44) * 0.1) / 0.36; slat([-0.21, b, y - 0.025], [0.21, b, y - 0.025], [0.21, b - 0.014, y + 0.025], [-0.21, b - 0.014, y + 0.025]); } for (let i = 0; i < 6; i++) { const b = -0.17 + i * 0.066; slat([-0.22, b, 0.445], [0.22, b, 0.445], [0.22, b + 0.05, 0.445], [-0.22, b + 0.05, 0.445]); }
}
// A square or long table of the same, l along u and w along o; round: on one foot, l across.
export function cafeTable(m, f, u, o, y, { l = 0.75, w = 0.75, high = 0.735, round = false, look = ALUMINIUM } = {}) {
  if (m.level < 2) return; const near = m.level > 2;
  if (round) { const [x, , z] = f.at(u, o, 0), r = l / 2; m.mesh.lathe({ x, z, sides: near ? 24 : 8, rings: [[0.2, y], [0.2, y + 0.02], [0.03, y + 0.04], [0.03, y + high - 0.035], [r, y + high - 0.035], [r + 0.01, y + high - 0.017], [r, y + high], [0.001, y + high]], ...look }); return; }
  box(m, f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y + high - 0.035, y + high, look, 0.008); for (const a of [-1, 1]) for (const b of [-1, 1]) m.mesh.bar(f.at(u + a * (l / 2 - 0.05), o + b * (w / 2 - 0.05), y), f.at(u + a * (l / 2 - 0.05), o + b * (w / 2 - 0.05), y + high - 0.035), 0.018, look, near ? 8 : 3);
}
// A board that leans back, its foot at o and y0; lean: how far back for each metre up. write(g) letters it: g is a frame bent to its face, o outward from it.
export function leaningBoard(m, f, { u0, u1, o, y0, y1, lean = 0.14, look, thick = 0.03 }, write = null) {
  const g = Object.create(f); g.at = (u, out, y) => f.at(u, o + out - (y - y0) * lean, y); if (m.level > 1) m.box(g, u0, u1, -thick, 0, y0, y1, look, { back: true, under: true }); if (m.level > 2) write?.(g);
}
