// Carved and painted wood off old ships: figureheads joined out of smooth bodies, their heads and arms, scrolled trailboards and fiddleheads (Valhalla on Tresco, P35).
import { chance } from '../kit.js';
import { gloss } from './basics.js';

const sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const spline = (P, sub2) => { const out = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < sub2; k++) { const t = k / sub2; out.push(b.map((v, n) => 0.5 * (2 * v + (c[n] - a[n]) * t + (2 * a[n] - 5 * v + 4 * c[n] - d[n]) * t * t + (3 * v - a[n] - 3 * c[n] + d[n]) * t ** 3))); } } out.push(P.at(-1)); return out.map((r) => r.map((v, n) => (n > 2 ? Math.max(0.0015, v) : v))); };

// A place of its own for a carved thing, which may lean: [u, o, y] of `f`, turned by `turn` (towards more u), leaning forward by `lean` and to its right by `roll`, `size` times as big. In it u is the figure's left and right, o before it, y up; it has `at` alone, and may be given to another `posed`.
export function posed(f, [u, o, y], { turn = 0, lean = 0, roll = 0, size = 1 } = {}) {
  const [cT, sT, cL, sL, cR, sR] = [turn, lean, roll].flatMap((a) => [Math.cos(a), Math.sin(a)]);
  return { at: (a, b, c) => { [a, b, c] = [a * size, b * size, c * size]; const p = a * cR + c * sR, q = c * cR - a * sR, d = b * cL + q * sL, e = q * cL - b * sL; return f.at(u + p * cT + d * sT, o - p * sT + d * cT, y + e); } };
}

// A smooth body of painted wood through rings [u, o, y, half its width, half its depth], each square to the way the body runs there and joined in a flowing line. n: how many sides; fine: steps from one ring to the next;
// folds: { many, deep, from, to, twist }, pleats of cloth between two shares of its length; hue: (angle, share) => a colour (hex), where it is painted in parts, the angle 0 at its left and a quarter turn at its front; ref: the direction its width is measured along, where that is not u.
export function carved(m, f, rings, look, { n = 18, fine = 3, folds = null, hue = null, ref = null } = {}) {
  const near = m.level > 2; if (!near) { n = m.level > 1 ? Math.min(6, n) : 4; fine = 1; } const R = spline(rings, fine), J = R.length, way = sub(rings.at(-1).slice(0, 3), rings[0].slice(0, 3)); ref ??= Math.abs(way[0]) > 0.8 * Math.hypot(...way) ? [0, 1, 0] : [1, 0, 0];
  const P = [], shade = [], M = m.mesh; const N = folds ? (near ? folds.many * 6 : n) : n;
  for (let j = 0; j < J; j++) {
    const c = R[j], T = unit(sub(R[Math.min(J - 1, j + 1)].slice(0, 3), R[Math.max(0, j - 1)].slice(0, 3))), k = dot(ref, T), S = unit(ref.map((v, i) => v - k * T[i])), F = cross(T, S), t = j / (J - 1);
    const q = folds && near ? Math.max(0, Math.min(1, (t - folds.from) / 0.12, (folds.to - t) / 0.12)) : 0;
    for (let i = 0; i < N; i++) { const a = (i / N) * 6.28318, w = q ? q * folds.deep * (Math.sin(a * folds.many + (folds.twist ?? 0) * t * 6 + Math.sin(a * 3) * 0.8) + 0.4 * Math.sin(a * folds.many * 0.5 + 1.3)) : 0, x = Math.cos(a) * (c[3] + w), z = Math.sin(a) * (c[4] + w); P.push(f.at(...[0, 1, 2].map((d) => c[d] + S[d] * x + F[d] * z))); shade.push(1 + (w ? Math.max(-0.35, Math.min(0.12, w / folds.deep * 0.24)) : 0)); }
  }
  const mid = (j) => f.at(...R[j].slice(0, 3)), id = (j, i) => j * N + ((i + N) % N), test = Math.floor(J / 2), d = cross(sub(P[id(test, 1)], P[id(test, 0)]), sub(P[id(Math.min(J - 1, test + 1), 0)], P[id(Math.max(0, test - 1), 0)])), flip = dot(d, sub(P[id(test, 0)], mid(test))) < 0 ? -1 : 1, at = M.vertices;
  const put = (p, v, c) => { M.position.push(...p); M.normal.push(...v); M.color.push(...c); M.uv.push(p[0] + p[2], p[1]); M.face.push(0, 0); M.kind.push(look.layer, look.open ?? 0, 0, look.door ?? 0); };
  for (let j = 0; j < J; j++) for (let i = 0; i < N; i++) { const a = sub(P[id(j, i + 1)], P[id(j, i - 1)]), b = sub(P[id(Math.min(J - 1, j + 1), i)], P[id(Math.max(0, j - 1), i)]), paint = hue ? gloss(hue((i / N) * 6.28318, j / (J - 1))).color : look.color, s = shade[id(j, i)]; put(P[id(j, i)], unit(cross(a, b)).map((v) => v * flip), paint.map((v) => Math.min(255, v * s))); }
  for (let j = 1; j < J; j++) for (let i = 0; i < N; i++) { const [a, b, c, e] = [id(j - 1, i), id(j - 1, i + 1), id(j, i + 1), id(j, i)].map((v) => v + at); M.index.push(...(flip > 0 ? [a, b, c, a, c, e] : [a, c, b, a, e, c])); }
  for (const [j, s] of [[0, -1], [J - 1, 1]]) { const c = mid(j), nrm = unit(sub(c, mid(j ? j - 1 : 1))), first = M.vertices, paint = hue ? gloss(hue(1.57, j ? 1 : 0)).color : look.color; for (let i = 0; i < N; i++) put(P[id(j, i)], nrm, paint); put(c, nrm, paint); for (let i = 0; i < N; i++) { const a = first + i, b = first + ((i + 1) % N); M.index.push(...(s * flip > 0 ? [a, b, first + N] : [b, a, first + N])); } }
}

// A round lump, its middle and its half sizes along u, o and y: a knob, an eye, a curl.
export const knob = (m, f, [u, o, y], [a, b, c], look, n = 10) => { const k = m.level > 2 ? [-1, -0.92, -0.7, -0.38, 0, 0.38, 0.7, 0.92, 1] : [-1, -0.6, 0.6, 1]; carved(m, f, k.map((v) => { const r = Math.sqrt(Math.max(0.0004, 1 - v * v)); return [u, o, y + c * v, a * r, b * r]; }), look, { n, fine: 1 }); };
// An arm, a leg, a rope or a rod with rounded ends through [u, o, y, r] points.
export const limb = (m, f, points, look, n = 10) => { const end = ([a, b]) => { const d = unit(sub(a.slice(0, 3), b.slice(0, 3))), r = a[3], out = (k, q) => [...[0, 1, 2].map((i) => a[i] + d[i] * r * k), r * q, r * q]; return [out(0.85, 0.12), out(0.62, 0.66)]; }; carved(m, f, [...(m.level > 2 ? end(points) : []), ...points.map(([u, o, y, r]) => [u, o, y, r, r]), ...(m.level > 2 ? end([points.at(-1), points.at(-2)]).reverse() : [])], look, { n }); };
// A band or hoop of round beading laid through [u, o, y] places that come round to the first again, r thick, lying level more or less: a belt, a fillet, a hem.
export const hoopBand = (m, f, points, r, look, n = 7) => m.level > 2 && carved(m, f, [...points, points[0], points[1]].map((p) => [...p, r, r]), look, { n, fine: 1, ref: [0, 0, 1] });
const round = (k, at) => Array.from({ length: k }, (_, i) => at((i / k) * 6.28318));
// A flat spiral of beading, as carvers end everything in: its middle [u, y] at o, from r inwards, `turns` round it, beginning at the angle `from`; way: 1 or -1, which way round; thick: of the bead.
export function spiral(m, f, [u, y], o, r, look, { turns = 1.6, from = 0, way = 1, thick = 0.012 } = {}) { if (m.level < 3) return; const k = Math.round(turns * 11), at = (i) => { const a = from + (way * 6.28318 * turns * i) / k, q = r * (1 - (0.86 * i) / k); return f.at(u + q * Math.cos(a), o, y + q * Math.sin(a)); }; for (let i = 0; i < k; i++) m.mesh.bar(at(i), at(i + 1), thick * (1 - (0.35 * i) / k), look, 5); m.mesh.bar(at(k), f.at(u, o + thick * 0.4, y), thick * 1.5, look, 6); }

const WHITE = gloss(0xe9e8e2), GOLD = gloss(0xa8772a, 'cream'), DARK = gloss(0x17161a, 'black'), LIP = gloss(0xa04a42), EYE = gloss(0x3f6f93);
// A carved head on its neck, the neck's foot at [0, 0, 0] of its own `posed` place, looking along o: about 0.35 m from there to its crown. skin, hair: looks; style: 'bun', 'curls' (to the shoulders), 'short' or 'cap' (a white skullcap over short hair); band: a look for a fillet or crown round it; plain: no colour on lips and eyes, as on one painted all white.
export function carvedHead(m, f, { skin = gloss(0xc79f83), hair = DARK, style = 'short', band = null, plain = false } = {}) {
  carved(m, f, [[0, -0.01, -0.05, 0.075, 0.07], [0, 0, 0.02, 0.056, 0.058], [0, 0.006, 0.085, 0.052, 0.056], [0, 0.03, 0.115, 0.05, 0.066], [0, 0.036, 0.15, 0.063, 0.08], [0, 0.03, 0.2, 0.074, 0.093], [0, 0.022, 0.255, 0.077, 0.098], [0, 0.008, 0.31, 0.068, 0.088], [0, 0, 0.345, 0.035, 0.045], [0, 0, 0.352, 0.004, 0.004]], skin, { n: 20 }); if (m.level < 2) return;
  const S = { bun: [[0.062, 0.05, 0.13], [0.082, 0.085, 0.19], [0.089, 0.108, 0.27], [0.084, 0.113, 0.305], [0.066, 0.088, 0.345], [0.03, 0.04, 0.37]], curls: [[0.06, 0.045, 0.0], [0.09, 0.07, 0.08], [0.1, 0.085, 0.18], [0.098, 0.116, 0.27], [0.09, 0.125, 0.305], [0.07, 0.092, 0.35], [0.03, 0.04, 0.378]], short: [[0.058, 0.05, 0.14], [0.081, 0.083, 0.2], [0.088, 0.106, 0.275], [0.084, 0.114, 0.31], [0.066, 0.09, 0.35], [0.03, 0.04, 0.375]] }[style === 'cap' ? 'short' : style];
  const back = { bun: -0.028, curls: -0.048, short: -0.022, cap: -0.022 }[style], rows = S.map(([a, b, y]) => [0, back + Math.max(0, Math.min(0.045, y - 0.26)) * 0.62, y, a, b]); carved(m, f, [[...rows[0].slice(0, 3), 0.01, 0.01], ...rows], hair, { n: 20, folds: { many: style === 'curls' ? 9 : 11, deep: 0.006, from: 0, to: 1, twist: 1.5 } });
  if (style === 'bun') { knob(m, f, [0, -0.15, 0.315], [0.055, 0.05, 0.055], hair, 14); for (const s of [-1, 1]) limb(m, f, [[s * 0.072, 0.02, 0.27, 0.018], [s * 0.086, 0.0, 0.22, 0.024], [s * 0.08, -0.02, 0.15, 0.022], [s * 0.066, -0.035, 0.09, 0.014]], hair, 8); }
  if (style === 'cap') knob(m, f, [0, -0.035, 0.31], [0.083, 0.092, 0.075], WHITE, 18);
  if (band) hoopBand(m, f, round(m.level > 2 ? 26 : 10, (a) => [0.088 * Math.cos(a), -0.002 + 0.117 * Math.sin(a), 0.308 + 0.016 * Math.sin(a)]), 0.013, band);
  if (m.level < 3) return; limb(m, f, [[0, 0.113, 0.245, 0.008], [0, 0.129, 0.212, 0.011], [0, 0.138, 0.19, 0.015], [0, 0.121, 0.18, 0.009]], skin, 8); for (const s of [-1, 1]) { knob(m, f, [s * 0.03, 0.109, 0.226], [0.014, 0.01, 0.008], plain ? skin : WHITE, 8); if (!plain) { knob(m, f, [s * 0.029, 0.117, 0.226], [0.0058, 0.004, 0.0058], EYE, 8); m.mesh.bar(f.at(s * 0.014, 0.119, 0.247), f.at(s * 0.046, 0.108, 0.25), 0.0035, hair, 4); } else m.mesh.bar(f.at(s * 0.014, 0.117, 0.241), f.at(s * 0.046, 0.106, 0.243), 0.005, skin, 4); }
  for (const [y, r] of [[0.1595, 0.0062], [0.1505, 0.0072]]) carved(m, f, [[-0.022, 0.104, y, 0.002, 0.002], [0, 0.1155, y, r, r], [0.022, 0.104, y, 0.002, 0.002]], plain ? skin : LIP, { n: 8 }); knob(m, f, [0, 0.096, 0.126], [0.022, 0.02, 0.017], skin, 10);
}

// A hand, closed or held flat, at the end of an arm: at [u, o, y].
export const carvedHand = (m, f, at, look) => { if (m.level < 3) return; knob(m, f, at, [0.037, 0.042, 0.042], look, 10); };

// A trailboard: a long black board with a gold edge, carved with a running vine of gold leaves and spirals, from u0 to u1, its face at o, y0 to y1 at its broad end; taper: how much of its height it has at the other (u1). ground, gold: looks; bow: how far its middle stands higher.
export function trailboard(m, f, { u0, u1, o, y0, y1, taper = 0.55, bow = 0, ground = DARK, gold = GOLD, seed = 1 }) {
  if (m.level < 1) return; const n = m.level > 2 ? 24 : 5, H = y1 - y0, L = u1 - u0, mid = (t) => (y0 + y1) / 2 + bow * Math.sin(Math.PI * t), half = (t) => (H / 2) * (1 + (taper - 1) * t) * Math.min(1, 0.55 + Math.sqrt(Math.max(0, Math.min(t, 1 - t)) * 12)), P = (t, s, d = 0) => [u0 + L * t, o + d, mid(t) + s * half(t)];
  for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; for (const [d, w] of [[0, 1], [-0.05, -1]]) m.flat(f, [P(a, -1, d), P(b, -1, d), P(b, 1, d), P(a, 1, d)], [0, w, 0], { ...ground, whole: true }); for (const s of [-1, 1]) { m.flat(f, [P(a, s, -0.05), P(b, s, -0.05), P(b, s), P(a, s)], [0, 0, s], gold); if (m.level > 1) m.mesh.bar(f.at(...P(a, s * 0.97, 0.006)), f.at(...P(b, s * 0.97, 0.006)), 0.014, gold, 5); } }
  for (const t of [0, 1]) { m.flat(f, [P(t, -1, -0.05), P(t, 1, -0.05), P(t, 1), P(t, -1)], [t ? 1 : -1, 0, 0], gold); if (m.level > 1) m.mesh.bar(f.at(...P(t, -0.97, 0.006)), f.at(...P(t, 0.97, 0.006)), 0.014, gold, 5); } if (m.level < 3) return;
  const k = Math.max(2, Math.round(L / (H * 1.05))), Y = (t) => 0.42 * Math.sin(t * k * Math.PI), N = k * 10; for (let i = Math.round(N * 0.02); i < N * 0.97; i++) m.mesh.bar(f.at(...P(i / N, Y(i / N), 0.007)), f.at(...P((i + 1) / N, Y((i + 1) / N), 0.007)), 0.011, gold, 5);
  for (let i = 0; i < k; i++) { const t = (i + 0.5) / k, s = Math.sin(t * k * Math.PI) > 0 ? -1 : 1, h = half(t), c = P(t, s * 0.3); spiral(m, f, [c[0], c[2]], o + 0.008, h * 0.5, gold, { from: s * 1.57 + 3.14, way: -s, thick: 0.011, turns: 1.7 });
    for (let j = 0; j < 5; j++) { const q = t + ((j - 2) * 0.17) / k + 0.5 / k, r = Math.min(0.96, Math.max(0.03, q)), b = P(r, Y(r), 0.004), a = (j - 2) * 0.55 + (s > 0 ? -1.2 : 1.2) + 0.3 * chance(seed + i * 5 + j), l = half(r) * 0.55, e = [b[0] + Math.cos(a) * l, b[1], b[2] + Math.sin(a) * l], w = l * 0.17, x = [-Math.sin(a) * w, Math.cos(a) * w], g = [(b[0] + e[0]) / 2, (b[2] + e[2]) / 2]; m.flat(f, [[b[0], b[1], b[2]], [g[0] - x[0], b[1] + 0.012, g[1] - x[1]], [e[0], b[1] + 0.003, e[2]], [g[0] + x[0], b[1] + 0.012, g[1] + x[1]]], [0, 1, 0], gold); } }
}

// The scroll a figurehead's gown or perch ends in: a round black boss with gold spirals on both its sides and a gold band over it, its middle at [0, o, y] of the figure's place, r across from its middle, `wide` thick.
export function scrollFoot(m, f, [o, y], r, { wide = 0.16, ground = DARK, gold = GOLD } = {}) {
  if (m.level < 3) return; const side = { at: (u, d, h) => f.at(d, o + u, h) }, back = { at: (u, d, h) => f.at(-d, o + u, h) }, n = m.level > 2 ? 18 : 7, ring = (i, q = r) => { const a = (i / n) * 6.28318; return [q * Math.cos(a), q * Math.sin(a)]; };
  carved(m, f, [[-wide / 2, o, y, r, r], [0, o, y, r * 1.02, r * 1.02], [wide / 2, o, y, r, r]], ground, { n }); const rim = Array.from({ length: n }, (_, i) => ring(i, r * 1.01)); for (const u of [-1, 1]) carved(m, f, [...rim, rim[0], rim[1]].map(([a, b]) => [(u * wide) / 2, o + a, y + b, 0.014, 0.014]), gold, { n: 6, fine: 1, ref: [1, 0, 0] });
  for (const g of [side, back]) spiral(m, g, [0, y], wide / 2 + 0.008, r * 0.8, gold, { turns: 2, thick: 0.014 });
}

// A woman as ships carried them, in a long pleated gown, standing straight up in her own `posed` place, her gown's hem at 0 and her crown at about 1.75; lean: how far that place leans, so that her head may look level. gown, bodice, trim, skin: looks; head: settings of `carvedHead`;
// arms: for her left and right, points [u, o, y, r] from the shoulder, or null for an arm cut off below its sleeve; sleeve: a look for short puffed sleeves; sash: a look for a cloth over her right shoulder and round her hips; belt: a band at the waist; hem: a gold edge to the gown; up: how far her face is lifted, face: how far it is turned.
export function carvedLady(m, f, { gown = WHITE, bodice = gown, trim = GOLD, skin = gloss(0xc79f83), head = {}, arms = [null, null], sleeve = null, sash = null, belt = trim, hem = trim, lean = 0, up = 0.1, face = 0, scroll = true, seed = 1 } = {}) {
  const fine = m.level > 1, near = m.level > 2;
  carved(m, f, [[0, -0.1, 0.02, 0.25, 0.22], [0, -0.09, 0.14, 0.27, 0.245], [0, -0.06, 0.42, 0.262, 0.24], [0, -0.02, 0.74, 0.232, 0.21], [0, 0, 0.95, 0.19, 0.165], [0, 0.01, 1.07, 0.14, 0.118]], gown, { n: 24, fine: 4, folds: { many: 11, deep: 0.02, from: -0.2, to: 0.97, twist: 0.5 + 0.4 * chance(seed) } });
  carved(m, f, [[0, 0.01, 1.05, 0.138, 0.116], [0, 0.014, 1.12, 0.136, 0.116], [0, 0.03, 1.21, 0.156, 0.14], [0, 0.038, 1.28, 0.168, 0.152], [0, 0.022, 1.345, 0.166, 0.122]], bodice, { n: 22 });
  carved(m, f, [[0, 0.022, 1.335, 0.163, 0.12], [0, 0.008, 1.385, 0.165, 0.1], [0, -0.004, 1.43, 0.12, 0.08], [0, -0.006, 1.46, 0.07, 0.066], [0, -0.004, 1.5, 0.056, 0.058]], skin, { n: 20 });
  if (!fine) { knob(m, f, [0, 0.01, 1.66], [0.09, 0.1, 0.13], head.hair ?? skin); return; }
  const ring = (y, o, a, b, r, look, tilt = 0) => hoopBand(m, f, round(near ? 28 : 9, (t) => [a * Math.cos(t), o + b * Math.sin(t), y + tilt * Math.sin(t)]), r, look);
  if (belt) ring(1.085, 0.012, 0.14, 0.121, 0.016, belt, -0.03); ring(1.342, 0.022, 0.17, 0.13, 0.012, trim); if (hem) hoopBand(m, f, round(near ? 54 : 10, (t) => [0.268 * Math.cos(t), -0.095 + 0.243 * Math.sin(t), 0.075 + 0.018 * Math.sin(t * 9)]), 0.022, hem);
  carvedHead(m, posed(f, [0, 0.0, 1.445], { lean: -lean - up + 0.0, turn: face }), { skin, style: 'bun', ...head });
  arms.forEach((A, i) => { const s = i ? 1 : -1, S = [s * 0.17, -0.004, 1.39]; if (sleeve) { carved(m, f, [[S[0] - s * 0.03, S[1], S[2] + 0.035, 0.05, 0.05], [S[0] + s * 0.02, 0, S[2] - 0.02, 0.078, 0.078], [S[0] + s * 0.05, 0.01, S[2] - 0.1, 0.082, 0.08], [S[0] + s * 0.065, 0.02, S[2] - 0.16, 0.062, 0.062]], sleeve, { folds: { many: 7, deep: 0.006, from: -0.2, to: 1.2 } }); ring2(m, f, [S[0] + s * 0.062, 0.018, S[2] - 0.155], 0.064, trim); }
    const pts = A ? [[S[0], S[1], S[2], 0.052], ...A] : [[S[0], S[1], S[2], 0.05], [S[0] + s * 0.06, 0.015, S[2] - 0.15, 0.046], [S[0] + s * 0.08, 0.025, S[2] - 0.22, 0.042]]; limb(m, f, pts, skin, 12); if (A) { const e = A.at(-1); carvedHand(m, f, e.slice(0, 3), skin); ring2(m, f, A.at(-2).slice(0, 3), A.at(-2)[3] + 0.006, trim); } });
  if (sash) { limb(m, f, [[0.15, -0.05, 1.4, 0.03], [0.15, 0.07, 1.36, 0.04], [0.11, 0.135, 1.22, 0.045], [0.02, 0.14, 1.08, 0.05], [-0.12, 0.1, 1.0, 0.055], [-0.19, 0, 0.97, 0.05], [-0.1, -0.13, 1.02, 0.05]], sash, 12); carved(m, f, [[0.17, 0.06, 1.0, 0.03, 0.03], [0.14, 0.16, 0.95, 0.06, 0.045], [0.0, 0.21, 0.9, 0.06, 0.05], [-0.14, 0.17, 0.9, 0.05, 0.05], [-0.2, 0.06, 0.95, 0.03, 0.03]], sash, { folds: { many: 5, deep: 0.01, from: 0, to: 1 } }); carved(m, f, [[0.03, 0.2, 0.9, 0.05, 0.03], [0.05, 0.215, 0.7, 0.06, 0.03], [0.06, 0.21, 0.45, 0.08, 0.03], [0.06, 0.2, 0.34, 0.085, 0.03]], sash, { folds: { many: 5, deep: 0.01, from: -0.2, to: 1.2 } }); }
  if (scroll) scrollFoot(m, f, [0.06, -0.02], 0.15, { gold: trim });
}
const ring2 = (m, f, [u, o, y], r, look) => m.level > 2 && carved(m, f, [[u, o, y + 0.014, r, r], [u, o, y, r * 1.06, r * 1.06], [u, o, y - 0.014, r, r]], look, { n: 14, fine: 1 });
