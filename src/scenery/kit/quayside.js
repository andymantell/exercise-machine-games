// What lies and stands on a working quay or in a farmyard: pallets, lobster pots, tanks.
import { chance, timber } from '../kit.js';
import { of } from './basics.js';

const WOOD = [0xa58a62, 0x947a56, 0xb39a72], BLUE = [0x24508c, 0x1f4680, 0x2c5a98];
// Pallets stacked `high` deep, their long side along u: u, o the middle of the stack, y its foot. paints: hex colours, one picked for each
export function pallets(m, f, u, o, y, { high = 12, l = 1.2, w = 1.0, paints = [...BLUE, ...BLUE, 0x8c3428, ...WOOD], turn = 0, seed = 1 } = {}) {
  const T = 0.144, near = m.level > 2; if (m.level < 1) { m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y, y + high * T, of('boards', paints[0]), { back: true }); return; }
  if (m.level < 2) { for (let i = 0; i < high; i += 4) { const e = (chance(seed + i) - 0.5) * 0.08; m.box(f, u + e - l / 2, u + e + l / 2, o - w / 2, o + w / 2, y + i * T, y + Math.min(high, i + 4) * T, of('boards', paints[Math.floor(chance(seed + i * 4.1) * paints.length)]), { back: true }); } return; } // single pallets are too thin to be drawn from there
  for (let i = 0; i < high; i++) {
    const s = seed + i * 4.1, hex = paints[Math.floor(chance(s) * paints.length)], a = turn + (chance(s + 1) - 0.5) * 0.05, c = Math.cos(a), k = Math.sin(a), du = (chance(s + 2) - 0.5) * 0.06, dp = (chance(s + 3) - 0.5) * 0.06, way = ([p, q, h]) => [u + du + c * p - k * q, o + dp + k * p + c * q, y + i * T + h];
    const b = (p0, p1, q0, q1, h0, h1, j = 0) => { const look = timber(f, hex, 'u', s + j), tone = 0.8 + 0.35 * chance(s + j * 2.3), q = { ...look, color: look.color.map((v) => v * tone) }, P = (x, z, h) => way([x, z, h]); for (const [pts, n] of [[[P(p0, q1, h0), P(p1, q1, h0), P(p1, q1, h1), P(p0, q1, h1)], [-k, c, 0]], [[P(p0, q0, h0), P(p1, q0, h0), P(p1, q0, h1), P(p0, q0, h1)], [k, -c, 0]], [[P(p0, q0, h0), P(p0, q1, h0), P(p0, q1, h1), P(p0, q0, h1)], [-c, -k, 0]], [[P(p1, q0, h0), P(p1, q1, h0), P(p1, q1, h1), P(p1, q0, h1)], [c, k, 0]], [[P(p0, q0, h1), P(p1, q0, h1), P(p1, q1, h1), P(p0, q1, h1)], [0, 0, 1]]]) m.flat(f, pts, n, q); if (i) m.flat(f, [P(p0, q0, h0), P(p1, q0, h0), P(p1, q1, h0), P(p0, q1, h0)], [0, 0, -1], q); };
    if (!near) { b(-l / 2, l / 2, -w / 2, w / 2, 0.1, 0.144); for (const q of [-1, 0, 1]) b(-l / 2, l / 2, q * (w / 2 - 0.05) - 0.05, q * (w / 2 - 0.05) + 0.05, 0, 0.1, q); continue; }
    for (const q of [-1, 0, 1]) { const v = q * (w / 2 - 0.05); b(-l / 2, l / 2, v - 0.05, v + 0.05, 0, 0.022, q + 3); for (const p of [-1, 0, 1]) b(p * (l / 2 - 0.07) - 0.07, p * (l / 2 - 0.07) + 0.07, v - 0.05, v + 0.05, 0.022, 0.1, q * 3 + p + 8); }
    for (const p of [-1, 0, 1]) b(p * (l / 2 - 0.07) - 0.07, p * (l / 2 - 0.07) + 0.07, -w / 2, w / 2, 0.1, 0.122, p + 20); for (let j = 0; j < 7; j++) { const v = -w / 2 + 0.05 + ((w - 0.1) * j) / 6; b(-l / 2, l / 2, v - 0.045, v + 0.045, 0.122, 0.144, j + 30); }
  }
}

// Lobster pots stacked in rows: each a bowed cage on a flat base, its frame bound with blue-green rope and dark netting over it. n: [along u, across o, high]; the ends of the pots face along o
export function creels(m, f, u, o, y, { n = [4, 2, 3], wide = 0.5, long = 0.68, tall = 0.4, ropes = [0x2f8f8c, 0x3a9c98, 0x277a7c, 0x5fb0a8, 0xbfc4b4], seed = 1 } = {}) {
  const near = m.level > 2, NET = of('render', 0x1d2624), S = near ? 7 : 4; if (m.level < 1.5) { m.box(f, u - (n[0] * wide) / 2, u + (n[0] * wide) / 2, o - (n[1] * long) / 2, o + (n[1] * long) / 2, y, y + n[2] * tall * 0.94, of('render', 0x2c4442), { back: true }); return; }
  for (let h = 0; h < n[2]; h++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) {
    const s = seed + h * 31.7 + j * 11.3 + i * 5.9, c = u + (i - (n[0] - 1) / 2) * wide + (chance(s) - 0.5) * 0.06, q = o + (j - (n[1] - 1) / 2) * long + (chance(s + 1) - 0.5) * 0.06, b = y + h * tall * 0.94 + 0.02, rope = of('render', ropes[Math.floor(chance(s + 2) * ropes.length)]), W = wide * 0.46, lean = (chance(s + 3) - 0.5) * 0.05;
    const hoop = (k, v, g = 1) => { const t = (k / S) * Math.PI; return [c - Math.cos(t) * W * g + lean * Math.sin(t), q + v, b + Math.sin(t) ** 0.7 * tall * 0.9 * g]; }, L = long * 0.47;
    for (let k = 0; k < S; k++) { const a = hoop(k, 0, 0.94), e = hoop(k + 1, 0, 0.94), at = (p, v) => [p[0], q + v, p[2]]; m.flat(f, [at(a, -L), at(e, -L), at(e, L), at(a, L)], [(a[0] + e[0]) / 2 - c, 0, (a[2] + e[2]) / 2 - b], NET); } for (const v of [-L * 0.98, L * 0.98]) m.flat(f, Array.from({ length: S + 1 }, (_, k) => hoop(k, v, 0.94)), [0, Math.sign(v), 0], NET);
    if (!near) continue; for (const v of [-L, 0, L]) { for (let k = 0; k < S; k++) m.mesh.bar(f.at(...hoop(k, v)), f.at(...hoop(k + 1, v)), 0.012, rope, 4); m.mesh.bar(f.at(...hoop(0, v)), f.at(...hoop(S, v)), 0.012, rope, 4); } for (const k of [0, 3, S]) m.mesh.bar(f.at(...hoop(k, -L)), f.at(...hoop(k, L)), 0.011, rope, 4);
    for (const v of [-L, L]) for (let k = 1; k < S; k += 1) { const a = hoop(k, v, 0.99), e = hoop((k + 3) % S, v, 0.99); m.mesh.bar(f.at(...a), f.at(...e), 0.003, of('render', 0x6a9a94), 3); } // the mesh of its ends
  }
}

// A tank of galvanised steel, open on top, with a rolled rim: from u0 to u1, o0 to o1, y0 to its rim at y1
export function steelTank(m, f, u0, u1, o0, o1, y0, y1, look = of('render', 0xa3adb2)) {
  if (m.level < 1) return; const w = 0.02, inn = { back: true }; for (const r of [[u0, u1, o0, o0 + w], [u0, u1, o1 - w, o1], [u0, u0 + w, o0, o1], [u1 - w, u1, o0, o1]]) m.box(f, ...r, y0, y1, look, inn);
  for (const r of [[u0 - 0.02, u1 + 0.02, o0 - 0.03, o0 + 0.03], [u0 - 0.02, u1 + 0.02, o1 - 0.03, o1 + 0.03], [u0 - 0.03, u0 + 0.03, o0, o1], [u1 - 0.03, u1 + 0.03, o0, o1]]) m.box(f, ...r, y1 - 0.03, y1 + 0.01, look, { back: true, under: true }); m.box(f, u0, u1, o0, o1, y0, y0 + (y1 - y0) * 0.35, of('concrete', 0x59625c));
}
