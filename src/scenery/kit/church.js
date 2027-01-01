// What churches are built with: mouldings over pointed openings, weathered set-offs on piers, corbel tables, louvres of a belfry, stained glass, a tower's clock, crosses on gables.
import { block, chance } from '../kit.js';
import { lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { gloss, of, tint } from './basics.js';

const shade = (look, v) => ({ ...look, color: look.color.map((c) => Math.min(255, c * v)) });
const MOULD = of('concrete', 0x9a9282);
// The stone moulding that throws the rain off a pointed or round opening p (`pointedArch`, `roundArch`), with a short level stop at each foot (P394). gap: how far outside the opening it begins; wide: how broad; out: how far it stands out; stops: how long its level foot is at the left and the right, 0 for none; within: [u0, u1] it is cut off at, where two of them meet.
export function hoodMould(m, f, p, { gap = 0.16, wide = 0.1, out = 0.1, stops = [0.26, 0.26], within = [-Infinity, Infinity], look = MOULD }) {
  const n = m.level > 2 ? 9 : m.level > 1 ? 4 : 2, A = p.arc(n, gap), B = p.arc(n, gap + wide), at = ([u, y], o) => [u, o, y], [lo, hi] = within; if (m.level < 1) return;
  for (let i = 1; i < A.length; i++) {
    const mid = (A[i][0] + A[i - 1][0]) / 2; if (mid < lo || mid > hi) continue; const k = (q) => [Math.min(hi, Math.max(lo, q[0])), q[1]], [a, b, c, d] = [A[i - 1], A[i], B[i], B[i - 1]].map(k), way = [mid - p.c, 0, Math.max(0.2, (a[1] + b[1]) / 2 - p.spring)];
    m.flat(f, [at(a, out), at(b, out), at(c, out * 0.72), at(d, out * 0.72)], [0, 1, 0], look); if (m.level > 1) { m.flat(f, [at(d, 0), at(c, 0), at(c, out * 0.72), at(d, out * 0.72)], way, look); m.flat(f, [at(a, 0), at(b, 0), at(b, out), at(a, out)], way.map((v) => -v), shade(look, 0.38)); }
  }
  stops.forEach((l, i) => { if (!l) return; const s = i ? 1 : -1, a = p.c + s * (p.r + gap), b = a + s * (wide + l); m.box(f, Math.min(a, b), Math.max(a, b), 0, out, p.spring - wide * 1.15, p.spring + 0.01, look, { under: true }); });
}

// The weathering where a pier or a wall grows thinner: a lip over the thicker part below, then a slope back to the thinner one above (P394, P1143). low, high: how far out the faces under and over it stand; y: the lip's foot; rise: lip and slope together; u0, u1: its ends, or [at the lip, at the head] where it is mitred to the next side; growth: a colour of lichen on its slope.
export function setOff(m, f, { u0, u1, low, high, y, rise = 0.34, lip = 0.05, thick = 0.085, look = MOULD, growth = null, seed = 1 }) {
  const [a, A = a] = [].concat(u0), [b, D = b] = [].concat(u1), o = low + lip, t = y + thick, h = y + rise, n = m.level > 2 ? Math.max(1, Math.round((b - a) / 0.62)) : 1, slope = growth ?? look;
  for (let i = 0; i < n; i++) { const p = i / n, q = (i + 1) / n, l = n > 1 ? tint(look, seed + i * 3.1, 0.2) : look, s = n > 1 ? tint(slope, seed + i * 5.3, 0.25) : slope, U = (k) => a + (b - a) * k, V = (k) => A + (D - A) * k; m.flat(f, [[U(p), o, y], [U(q), o, y], [U(q), o, t], [U(p), o, t]], [0, 1, 0], l); m.flat(f, [[U(p), o, t], [U(q), o, t], [V(q), high, h], [V(p), high, h]], [0, 1, 0.6], s); }
  m.flat(f, [[a, o, y], [b, o, y], [D, high - 0.02, y], [A, high - 0.02, y]], [0, 0, -1], shade(look, 0.38)); if (m.level > 0) for (const [p, q, s] of [[a, A, -1], [b, D, 1]]) m.flat(f, [[p, o, y], [p, o, t], [q, high, h], [q, high, y]], [s, 0, 0], look);
}

// A row of square stones under a wall's head, dark between them (P394, P206): n of them from u0 to u1, each w wide, y0 to y1, standing from o0 out to o1. gap: what lies in the shade between them.
export function corbelRow(m, f, { u0, u1, n, w = 0.2, y0, y1, o0 = 0, o1 = 0.16, look = MOULD, gap = of('concrete', 0x3d3a35), seed = 1 }) {
  if (m.level < 1) return; m.flat(f, [[u0, o0 + 0.03, y0 + 0.03], [u1, o0 + 0.03, y0 + 0.03], [u1, o0 + 0.03, y1], [u0, o0 + 0.03, y1]], [0, 1, 0], gap); for (let i = 0; i < n; i++) { const c = u0 + w / 2 + ((u1 - u0 - w) * i) / Math.max(1, n - 1), k = tint(look, seed + i * 2.3, 0.22); if (m.level > 2) block(m, f, c - w / 2, c + w / 2, o0, o1, y0, y1, k, { c: 0.012 }); else if (m.level > 1) m.box(f, c - w / 2, c + w / 2, o0, o1, y0, y1, k, { under: true }); else m.flat(f, [[c - w / 2, o1, y0], [c + w / 2, o1, y0], [c + w / 2, o1, y1], [c - w / 2, o1, y1]], [0, 1, 0], k); }
}

const PIT = of('render', 0x0d0e0f), SLAT = of('concrete', 0x9c9a92);
// The sloping boards of a belfry light in a pointed opening p (`pointedArch`), their front edges at o, dark between, a pointed board at the head under the arch's shade (P394). n: how many; deep: how far back each rises.
export function belfryLouvres(m, f, p, o, { n = 6, deep = 0.22, look = SLAT, seed = 1 } = {}) {
  const k = m.level > 2 ? 8 : 3, back = o - deep - 0.02; m.flat(f, [[p.c - p.r, back, p.foot], [p.c + p.r, back, p.foot], ...p.arc(k).map(([u, y]) => [u, back, y])], [0, 1, 0], PIT); const step = (p.spring - p.foot) / n;
  for (let i = 0; i < n; i++) { const y = p.foot + step * (i + 0.12), l = tint(look, seed + i * 3.3, 0.16), a = p.c - p.r, b = p.c + p.r, t = step * 0.42; m.flat(f, [[a, o, y], [b, o, y], [b, o - 0.02, y + t], [a, o - 0.02, y + t]], [0, 1, 0.2], l); if (m.level > 1) { m.flat(f, [[a, o - 0.02, y + t], [b, o - 0.02, y + t], [b, back, y + t + step * 0.5], [a, back, y + t + step * 0.5]], [0, 0.4, 1], l); m.flat(f, [[a, o, y], [b, o, y], [b, back, y + step * 0.45], [a, back, y + step * 0.45]], [0, -0.3, -1], PIT); } }
  const h = (p.top - p.spring) * 0.62; m.flat(f, [[p.c - p.r, o, p.spring + 0.02], [p.c + p.r, o, p.spring + 0.02], [p.c, o - 0.06, p.spring + h]], [0, 1, 0.2], look);
}

const LEADS = of('render', 0x1d2430);
// Stained glass seen from outside by day in a pointed or round opening p, at o: small panes of `glass` colours, dull and dark, in a net of lead, an iron bar across every `bar` metres (P394). pane: [across, up].
export function stainedGlass(m, f, p, o, { glass = [0x2c415a, 0x344b65, 0x25394d, 0x3d556c, 0x4e657a, 0x2f4455, 0x223243], pane = [0.11, 0.13], bar = 0.62, lead = LEADS, seed = 1 } = {}) {
  const near = m.level > 2, fine = m.level > 1, outline = (n) => [[p.c - p.r, o, p.foot], [p.c + p.r, o, p.foot], ...p.arc(n).map(([u, y]) => [u, o, y])], mean = gloss(glass[0], 'black'); if (!near) { m.flat(f, outline(fine ? 5 : 2), [0, 1, 0], mean); return; }
  m.flat(f, outline(9), [0, 1, 0], lead); const nx = Math.max(2, Math.round((2 * p.r) / pane[0])), ny = Math.round((p.top - p.foot) / pane[1]), W = (2 * p.r) / nx, H = (p.top - p.foot) / ny, e = 0.007, looks = glass.map((h) => gloss(h, 'black'));
  for (let j = 0; j < ny; j++) { const y0 = p.foot + H * j + e, y1 = y0 + H - 2 * e, w0 = p.wide(y0) - e, w1 = p.wide(y1) - e, shift = (chance(seed + j * 3.7) - 0.5) * W * 0.5; for (let i = -1; i <= nx; i++) { const a = p.c - p.r + W * i + shift + e, b = a + W - 2 * e, cut = (u, w) => Math.min(p.c + w, Math.max(p.c - w, u)), q = [[cut(a, w0), o + 0.006, y0], [cut(b, w0), o + 0.006, y0], [cut(b, w1), o + 0.006, y1], [cut(a, w1), o + 0.006, y1]]; if (q[1][0] - q[0][0] < 0.015) continue; m.flat(f, q[2][0] - q[3][0] < 0.004 ? q.slice(0, 3) : q, [0, 1, 0], looks[Math.floor(chance(seed + i * 5.9 + j * 17.3) * looks.length)]); } }
  for (let y = p.foot + bar; y < p.spring + 0.1; y += bar) m.box(f, p.c - p.wide(y), p.c + p.wide(y), o + 0.01, o + 0.03, y - 0.011, y + 0.011, lead);
}

const SKY = gloss(0x4f93c9), RIM = gloss(0xe4e6e2), GOLD = gloss(0xe0d49a, 'yellow'), PALE = gloss(0xe9ead9), ROMAN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
// A tower's clock: an eight-sided painted board with a raised rim, Roman figures read from the middle and two gilt hands (P394). half: from its middle to a flat side; time: [hours, minutes]; figures: their look.
export function towerClock(m, f, { c, y, half = 0.95, o = 0.05, time = [4, 31], face = SKY, rim = RIM, hands = GOLD, figures = PALE }) {
  if (m.level < 1) o += 0.15; const near = m.level > 2, R = half / Math.cos(Math.PI / 8), at = (r, t, z = o) => [c + r * Math.sin(t), z, y + r * Math.cos(t)], ring = (r, z = o) => Array.from({ length: 8 }, (_, i) => at(r, ((i + 0.5) * Math.PI) / 4, z)), A = ring(R), B = ring(R - 0.075), C = ring(R - 0.075, o - 0.012), Z = ring(R, 0);
  m.flat(f, C, [0, 1, 0], face); if (m.level < 1) return; for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, t = ((i + 1) * Math.PI) / 4; m.flat(f, [A[i], A[j], B[j], B[i]], [0, 1, 0], rim); if (m.level > 1) m.flat(f, [A[i], A[j], Z[j], Z[i]], [Math.sin(t), 0, Math.cos(t)], rim); }
  const stroke = ([a, b], [p, q], w, z, l, w2 = w) => { const d = Math.hypot(p - a, q - b), nx = (q - b) / d, ny = (a - p) / d; m.flat(f, [[c + a - nx * w, z, y + b - ny * w], [c + a + nx * w, z, y + b + ny * w], [c + p + nx * w2, z, y + q + ny * w2], [c + p - nx * w2, z, y + q - ny * w2]], [0, 1, 0], l); }, z = o + 0.004;
  ROMAN.forEach((word, i) => { const t = (i * Math.PI) / 6, S = half / 0.95, r0 = 0.58 * S, r1 = 0.8 * S, P = (x, v) => [v * Math.sin(t) + x * Math.cos(t), v * Math.cos(t) - x * Math.sin(t)]; if (!near) { const g = (0.03 + 0.018 * word.length) * S; if (m.level > 1) stroke(P(0, r0), P(0, r1), g, z, figures); return; }
    const wide = { I: 0.045 * S, V: 0.1 * S, X: 0.1 * S }; let x = -[...word].reduce((s, l) => s + wide[l], 0) / 2; for (const l of word) { const w = wide[l], b = 0.012 * S; if (l === 'I') stroke(P(x + w / 2, r0), P(x + w / 2, r1), b, z, figures); else if (l === 'V') { stroke(P(x + w / 2, r0), P(x + 0.01, r1), b, z, figures); stroke(P(x + w / 2, r0), P(x + w - 0.01, r1), b * 0.7, z, figures); } else { stroke(P(x + 0.01, r0), P(x + w - 0.01, r1), b, z, figures); stroke(P(x + w - 0.01, r0), P(x + 0.01, r1), b * 0.7, z, figures); } x += w; } });
  if (near) for (let i = 0; i < 60; i++) { const t = (i * Math.PI) / 30, r = half * 0.9, e = i % 5 ? 0.008 : 0.016; stroke([r * Math.sin(t), r * Math.cos(t)], [(r + 0.035) * Math.sin(t), (r + 0.035) * Math.cos(t)], e, z, figures); }
  if (m.level < 2) return; const [h, n] = time, hand = (t, long, w, z2) => { const d = [Math.sin(t), Math.cos(t)]; stroke([-d[0] * long * 0.22, -d[1] * long * 0.22], [d[0] * long * 0.62, d[1] * long * 0.62], w * 0.6, z2, hands, w); stroke([d[0] * long * 0.62, d[1] * long * 0.62], [d[0] * long, d[1] * long], w, z2, hands, 0.006); }; hand(((h + n / 60) * Math.PI) / 6, half * 0.52, 0.045, o + 0.02); hand((n * Math.PI) / 30, half * 0.88, 0.026, o + 0.035); m.flat(f, Array.from({ length: 8 }, (_, i) => at(0.06, (i * Math.PI) / 4, o + 0.042)), [0, 1, 0], hands);
}

// A stone cross for a gable's point, its head and arms ending in round knobs (P394, P206): its foot at y, high and wide over all, its face in f. tilt none; look: its stone.
export function knobCross(m, f, u, o, y, { high = 1.3, wide = 1.05, thick = 0.17, look = MOULD } = {}) {
  const t = thick / 2, k = thick * 0.95, a = y + high * 0.56, top = y + high - k, B = (...q) => (m.level > 2 ? block(m, f, ...q, look, { c: 0.02, back: true }) : m.box(f, ...q, look, { under: true, back: true })); B(u - t * 1.5, u + t * 1.5, o - t * 1.4, o + t * 1.4, y - 0.1, y + 0.12); B(u - t, u + t, o - t, o + t, y + 0.1, top); B(u - wide / 2 + k, u + wide / 2 - k, o - t * 0.98, o + t * 0.98, a - t, a + t); if (m.level < 1) return;
  const ball = (p, v, r) => { const [x, , z] = f.at(p, o, 0), n = m.level > 2 ? 6 : 3; m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: Array.from({ length: n + 1 }, (_, i) => { const q = -Math.PI / 2 + (Math.PI * i) / n; return [Math.max(0.001, r * Math.cos(q)), v + r * 0.86 * Math.sin(q)]; }), ...look }); }; ball(u, top, k * 1.05); for (const s of [-1, 1]) ball(u + s * (wide / 2 - k), a, k * 1.05);
}

const OLD_LEAD = { layer: LAYER.concrete, color: lin(0x8d9193) };
// An old lead water cistern, long and low, with raised strips in panels on its front and ends and a rolled rim; planted or dry (P394, P1143). Its long side from u0 to u1, o0 back to o1 front.
export function leadCistern(m, f, { u0, u1, o0, o1, y0, y1, panels = 4, look = OLD_LEAD, soil = of('concrete', 0x4a4034), seed = 1 }) {
  if (m.level < 1) return; m.box(f, u0, u1, o0, o1, y0, y1 - 0.06, look, { back: true }); if (m.level < 2) return; const e = 0.03, rib = 0.022, w = 0.018; m.box(f, u0 - e, u1 + e, o0 - e, o1 + e, y1 - 0.07, y1, shade(look, 0.92), { under: true, back: true }); m.box(f, u0 + 0.05, u1 - 0.05, o0 + 0.05, o1 - 0.05, y1 - 0.01, y1 + 0.004, soil); m.box(f, u0 - 0.015, u1 + 0.015, o0, o1 + 0.015, y0, y0 + 0.06, shade(look, 0.9));
  if (m.level < 3) return; const a = y0 + 0.1, b = y1 - 0.12, W = (u1 - u0) / panels, R = (p, q, c, d, l = look) => m.box(f, p, q, o1, o1 + rib, c, d, l, { under: true }); R(u0 + 0.02, u1 - 0.02, a, a + w * 1.6); R(u0 + 0.02, u1 - 0.02, b - w * 1.6, b); for (let i = 0; i <= panels; i++) { const u = Math.min(u1 - 0.04, Math.max(u0 + 0.04, u0 + W * i)); R(u - w, u + w, a, b); }
  for (let i = 0; i < panels; i++) { const c = u0 + W * (i + 0.5), h = (a + b) / 2, r = Math.min(W, b - a) * 0.28; m.flat(f, [[c - r, o1 + rib * 0.8, h], [c, o1 + rib * 0.8, h - r], [c + r, o1 + rib * 0.8, h], [c, o1 + rib * 0.8, h + r]], [0, 1, 0], shade(look, 0.84 + 0.2 * chance(seed + i))); } // white bloom in patches
  for (let i = 0; i < (u1 - u0) * 26; i++) { const q = (k) => chance(seed * 7 + i * 1.9 + k * 13.7), u = u0 + 0.06 + (u1 - u0 - 0.12) * q(1), y = a + (b - a) * q(2), r = 0.012 + 0.045 * q(3) ** 3; m.flat(f, Array.from({ length: 6 }, (_, j) => [u + r * (0.7 + 0.5 * q(5 + j)) * Math.cos(j * 1.047), o1 + rib + 0.002, y + r * (0.7 + 0.5 * q(12 + j)) * Math.sin(j * 1.047)]), [0, 1, 0], shade(look, q(4) < 0.6 ? 1.22 : 0.74)); }
}
