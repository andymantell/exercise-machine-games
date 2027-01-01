// Old granite masonry, stone by stone, for walls looked at from a stride away: blunt worn blocks with flat faces, all of one fine grain, pale lichen in patches as big as a hand, pointing nearly flush.
// First made for The Forge, Bryher (P1082), after the stones of its first version read as cobbles. No three.js. All sizes are metres, in a Frame: u along the wall, o out of it, y up.
//   hewn(m, f, outline, look, how)   one stone by its outline [[u, y], ...]
//   blunt(u0, u1, y0, y1, seed)      an outline for a stone known only by its box: corners knocked off, sides never quite straight
//   lump(u0, u1, y0, y1, seed)       the same for one worn rounder: no straight side, no two corners alike
//   stump(m, f, box, how)           a chimney or pier of the same stone worn to one lump, its joints hardly seen
//   sheet(m, f, rows, cols, at, color, how)   a curved skin through a net of points, lit smoothly: for mortar, posts, boulders
//   grained(seed, across, high, ...)  the look of granite for such a skin: { layer, uv }
//   laid(wall, how)                  outlines for a whole wall: rough courses that wander, stones of every length, slips packed where one falls short
import { chance } from './kit.js';
import { lin } from './looks.js';
import { LAYER } from './textures.js';

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), smooth = (t) => t * t * (3 - 2 * t), clamp = (t) => Math.min(1, Math.max(0, t));
export const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), a = smooth(x - i), b = smooth(y - j), h = (p, q) => chance((p % 512) * 1.37 + (q % 512) * 7.91 + s * 3.3); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
export const LICHENS = { pale: lin(0xb9beb9), orange: lin(0x94682c), moss: lin(0x596330), dark: lin(0x3f3e39) };

// Single blocks of the scanned granite wall `ashlar` (1100 dots to 3.2 m, down the picture), as [from, foot, to, head], and whole scans to go along and up to where the shader's second copy lies lowest (material.js, two), so that no scanned joint shows.
const SCAN = 3.2 / 1100, FACES = [[142, 508, 384, 603, 11, 1], [396, 508, 700, 600, 14, 1], [520, 215, 755, 305, 15, 16], [724, 322, 953, 400, 11, 21], [112, 914, 372, 1000, 4, 0], [472, 1012, 722, 1096, 14, 11], [402, 613, 642, 690, 14, 1], [177, 412, 430, 495, 15, 8], [198, 6, 384, 96, 23, 6]]
  .map(([a, b, c, d, along, up]) => ({ u: (a + 6) * SCAN + along * 3.2, v: (b + 6) * SCAN + up * 3.2, w: (c - a - 12) * SCAN, h: (d - b - 12) * SCAN }));
const fold = (t, w) => { const k = ((t % (2 * w)) + 2 * w) % (2 * w); return k > w ? 2 * w - k : k; }; // to and fro over a stone larger than the scanned block: the grain keeps its scale however big the stone

// The grain of one scanned block over a stone of any shape, for sheet(): along and up say how a point [u, o, y] lies on it, across and high how far those run from nothing. A stone larger than the block has it drawn larger.
export const grained = (seed, across, high, along = ([u]) => u, up = ([, , y]) => y) => { const fit = ([f]) => Math.max(1, across / f.w, high / f.h), face = FACES.map((f) => [f]).sort((a, b) => fit(a) - fit(b))[Math.floor(chance(seed * 3.1) * 3)], k = 1 / fit(face), u0 = face[0].u + (face[0].w - across * k) * chance(seed * 1.7), v0 = face[0].v + (face[0].h - high * k) * chance(seed * 2.9); return { layer: LAYER.ashlar, uv: (p, n) => [u0 + along(p, n) * k, v0 + up(p, n) * k] }; };
const LEAST = 0.005; // no part of a stone's face lies nearer the pointing than this: the pointing would show through it
const grain = (w, h, seed) => { // a scanned block the stone fits on, turned on its side if need be, so that its grain is not folded back where the eye would see it; for one larger than all of them, the largest
  const all = FACES.flatMap((f) => [[f, false], [f, true]]), over = ([f, t]) => Math.max(0, w - (t ? f.h : f.w)) + Math.max(0, h - (t ? f.w : f.h)), least = Math.min(...all.map(over)), fit = all.filter((a) => over(a) <= least + 0.02);
  return fit[Math.floor(chance(seed * 3.1) * fit.length)];
};

const area = (p) => p.reduce((t, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return t + x * b - a * y; }, 0) / 2;
const cut = (p, i, at, s) => { const out = []; p.forEach((a, k) => { const b = p[(k + 1) % p.length], x = (a[i] - at) * s, y = (b[i] - at) * s; if (x >= 0) out.push(a); if (x > 1e-9 !== y > 1e-9 && Math.abs(x - y) > 1e-12 && x * y < 0) { const t = x / (x - y); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return out; };

export function blunt(u0, u1, y0, y1, seed = 1, wear = 1) {
  const w = u1 - u0, h = y1 - y0, r = Math.min(w, h), q = (k) => chance(seed * 1.37 + k * 5.3), out = [], C = [[u0, y0, 1, 1], [u1, y0, -1, 1], [u1, y1, -1, -1], [u0, y1, 1, -1]];
  C.forEach(([x, y, a, b], k) => { // each corner cut by a few centimetres, more now and then; then one place along the side that follows, in or out a little
    const big = q(k) > 0.72 ? 0.3 : 0.15, cu = Math.min(0.07, r * big * (0.5 + q(k + 4))) * wear, cy = Math.min(0.07, r * big * (0.5 + q(k + 8))) * wear, j = (n) => Math.min(0.012, r * 0.07) * (q(k + n) - 0.3) * wear, p = [x + a * cu, y + b * j(12)], s = [x + a * j(16), y + b * cy], across = k % 2 === 0;
    if (across) out.push(s, p); else out.push(p, s);
    const [x2, y2] = C[(k + 1) % 4], t = 0.3 + 0.4 * q(k + 20), long = across ? w : h; if (long > 0.12) out.push(across ? [x + (x2 - x) * t, y + b * Math.min(0.016, r * 0.08) * (q(k + 24) - 0.35) * wear] : [x + a * Math.min(0.016, r * 0.08) * (q(k + 24) - 0.35) * wear, y + (y2 - y) * t]);
  });
  return out;
}

export function lump(u0, u1, y0, y1, seed = 1) {
  const q = (k) => chance(seed * 1.91 + k * 4.7), n = Math.min(14, Math.max(8, Math.round((u1 - u0 + y1 - y0) / 0.05))), a = (u1 - u0) / 2, b = (y1 - y0) / 2, e = [0, 1, 2, 3].map((k) => 3.2 + 5.5 * q(k) ** 1.3), lean = 0.1 * (q(5) - 0.5), out = []; // e: how square each corner still is
  for (let i = 0; i < n; i++) { const t = ((i + 0.5 + 0.5 * (q(i + 10) - 0.5)) / n) * 6.28318, c = Math.cos(t), s = Math.sin(t), p = e[Math.floor(t / 1.5708) % 4], r = (Math.abs(c) ** p + Math.abs(s) ** p) ** (-1 / p) * (1 - 0.05 * q(i + 30)), x = c * r, y = s * r; out.push([u0 + a + a * Math.max(-1, Math.min(1, x + lean * y)), y0 + b + b * y]); }
  return out;
}

// The colour of a stone at a place of its wall: lighter and darker by patches, dark pits, and on top of it moss, pale lichen and orange lichen that run on from stone to stone.
const toned = (color, { seed, pale, orange, moss, tint, pits }) => (u, y) => {
  const more = tint?.(u, y), N = (w, h, s, e) => noise(u / w, y / h, s) * 0.55 + noise(u / e, y / e, s + 1) * 0.45, much = Math.min(1, pale + (more?.pale ?? 0)), green = Math.min(1, moss + (more?.moss ?? 0));
  const P = clamp((N(0.1, 0.08, 4, 0.034) - 0.78 + 0.62 * much) * 9), G = clamp((N(0.12, 0.15, 21, 0.04) - 0.78 + 0.66 * green) * 6), rust = orange + (more?.orange ?? 0), O = rust > 0.02 ? clamp((N(0.05, 0.05, 31, 0.03) - 0.86 + rust) * 6) : 0, D = clamp((N(0.07, 0.05, 41, 0.026) - 0.56) * 5), S = 0.9 + 0.2 * noise(u / 0.16, y / 0.12, seed + 5);
  return mix(mix(mix(mix(color.map((v) => v * S), LICHENS.dark, D * 0.62 * pits * (1 - P)), LICHENS.moss, G * 0.6), LICHENS.pale, P * 0.5), LICHENS.orange, O * 0.55);
};

// look: { color }. how: out, how far its face stands off the pointing; pale, orange, moss: how much of it is under each, 0 to 1; rough: how uneven the face is; cell: between points of its mesh; grow: how far its outline is let out over the pointing; cap: u => y, a slope it may not pass; tint(u, y) => { pale, moss, orange } more of them in one place of the wall; pits: how dark its hollows are, 1 old and weathered, less for a cleaner wall.
export function hewn(m, f, outline, look, { seed = 1, out = 0.007 + 0.009 * chance(seed * 1.9), pale = 0.2, orange = 0, moss = 0, rough = 1, cell = 0.036, grow = 0.005, cap = null, tint = null, pits = 1 } = {}) {
  let p = outline; if (cap) p = p.map(([u, y]) => [u, Math.min(y, cap(u))]);
  p = p.filter(([u, y], i) => { const [a, b] = p[(i + 1) % p.length]; return Math.hypot(u - a, y - b) > 0.004; }); if (p.length < 3) return; const A = area(p); if (Math.abs(A) < 6e-4) return; if (A < 0) p = [...p].reverse(); if (grow) p = p.map((v, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [v[0] + ((b[1] - a[1]) / l) * grow, v[1] - ((b[0] - a[0]) / l) * grow]; });
  const us = p.map((v) => v[0]), ys = p.map((v) => v[1]), u0 = Math.min(...us), u1 = Math.max(...us), y0 = Math.min(...ys), y1 = Math.max(...ys), r = Math.min(u1 - u0, y1 - y0) / 2, n = p.length;
  const [face, turned] = grain(u1 - u0, y1 - y0, seed), fw = turned ? face.h : face.w, fh = turned ? face.w : face.h, tone = toned(look.color, { seed, pale, orange, moss, tint, pits });
  if (m.level < 3) { // from further off one flat face, in the same colours and grain: the scan as it lies would lay neat blocks of its own over the stone. A little darker, for the shade in its edges and hollows
    const back = f.t[0] * f.n[1] - f.t[1] * f.n[0] > 0, at = m.mesh.vertices, sw = Math.min(1, fw / (u1 - u0)), sh = Math.min(1, fh / (y1 - y0)); p.forEach(([u, y]) => { const c = tone(u + (((u0 + u1) / 2) - u) * 0.3, y + (((y0 + y1) / 2) - y) * 0.3), a = (u - u0) * sw, b = (y - y0) * sh; m.mesh.position.push(...f.at(u, out, y)); m.mesh.normal.push(f.n[0], 0, f.n[1]); m.mesh.color.push(...c.map((v) => v * 0.86)); m.mesh.uv.push(face.u + (turned ? b : a), face.v + (turned ? a : b)); m.mesh.face.push(0, 0); m.mesh.kind.push(LAYER.ashlar, 0, 0, 0); });
    for (let i = 2; i < n; i++) if (back) m.mesh.index.push(at, at + i - 1, at + i); else m.mesh.index.push(at, at + i, at + i - 1); return;
  }
  const bevel = Math.min(0.013, r * 0.3), edge = p.map((a, i) => { const b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }); // outward
  const lean = p.map((_, i) => { const a = edge[(i + n - 1) % n], b = edge[i], k = 1 / Math.max(0.45, 1 + a[0] * b[0] + a[1] * b[1]); return [(a[0] + b[0]) * k, (a[1] + b[1]) * k]; }), inner = p.map((v, i) => [v[0] - lean[i][0] * bevel, v[1] - lean[i][1] * bevel]);
  const gu = fw / Math.max(2, Math.round(fw / cell)), gy = fh / Math.max(2, Math.round(fh / cell)), begin = (z, long, w, k) => z - (long < w ? (w - long) * chance(seed + k) : w * chance(seed + k)), a0 = begin(u0, u1 - u0, fw, 2), b0 = begin(y0, y1 - y0, fh, 3); // the mesh's lines fall on the turns of the fold
  const M = m.mesh, at = new Map(), k1 = 0.006 * rough, k2 = 0.004 * rough, low = Math.min(LEAST, out), room = out - low, tip = 0.015 * ((u1 - u0) + (y1 - y0)) / 2, held = Math.min(1, (0.6 * room) / tip), tu = 0.03 * (chance(seed * 5) - 0.5) * held, ty = 0.03 * (chance(seed * 7) - 0.5) * held, cu = (u0 + u1) / 2, cy = (y0 + y1) / 2, high = (u, y) => { const d = tu * (u - cu) + ty * (y - cy) + k1 * (noise(u / 0.13, y / 0.1, seed) - 0.5) * 2 + k2 * (noise(u / 0.045, y / 0.045, seed + 9) - 0.5) * 2; return d >= 0 ? out + d : low + room * Math.exp(d / Math.max(1e-6, room)); }; // tipped and uneven, but its hollows flatten out before they reach the pointing
  const put = (u, y, o, nu, ny, dark) => {
    const l = Math.hypot(nu, 1, ny), c = tone(u, y);
    M.position.push(...f.at(u, o, y)); M.normal.push((f.t[0] * nu + f.n[0]) / l, ny / l, (f.t[1] * nu + f.n[1]) / l); M.color.push(c[0] * dark, c[1] * dark, c[2] * dark); { const a = fold(u - a0, fw), b = fold(y - b0, fh); M.uv.push(face.u + (turned ? b : a), face.v + (turned ? a : b)); } M.face.push(0, 0); M.kind.push(LAYER.ashlar, 0, 0, 0); return M.vertices - 1;
  };
  const rim = new Set(), key = ([u, y]) => `${Math.round(u * 5e3)},${Math.round(y * 5e3)}`, inside = (v) => { const k = key(v); if (at.has(k)) return at.get(k); const [u, y] = v, e = 0.012, h = high(u, y), g = rim.has(k) ? round.get(k) : [0, 0], i = put(u, y, h - (rim.has(k) ? 0.002 : 0), (h - high(u + e, y)) / e * 1.15 + g[0] * 0.42, (h - high(u, y + e)) / e * 1.15 + g[1] * 0.42, 1); at.set(k, i); return i; };
  const back = f.t[0] * f.n[1] - f.t[1] * f.n[0] > 0, tri = (a, b, c) => { if (a === b || b === c || a === c) return; if (back) M.index.push(a, b, c); else M.index.push(a, c, b); }, round = new Map(), strip = [];
  for (let i = 0; i < n; i++) { // where the mesh's lines cross the rim, so that face and edge share every corner
    const j = (i + 1) % n, a = inner[i], b = inner[j], ts = [0]; for (const [k, z, g] of [[0, a0, gu], [1, b0, gy]]) { const lo = Math.min(a[k], b[k]), hi = Math.max(a[k], b[k]); for (let q = Math.ceil((lo - z) / g); z + q * g < hi; q++) { const t = (z + q * g - a[k]) / (b[k] - a[k]); if (t > 1e-3 && t < 0.999) ts.push(t); } } ts.sort((x, y) => x - y);
    for (const t of ts) { const v = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], k = key(v), g = t ? edge[i] : lean[i]; rim.add(k); round.set(k, g); strip.push([v, [p[i][0] + (p[j][0] - p[i][0]) * t, p[i][1] + (p[j][1] - p[i][1]) * t], g]); }
  }
  for (let i = Math.floor((u0 - a0) / gu); a0 + i * gu < u1; i++) { const col = cut(cut(inner, 0, a0 + i * gu, 1), 0, a0 + (i + 1) * gu, -1); if (col.length < 3) continue; for (let j = Math.floor((y0 - b0) / gy); b0 + j * gy < y1; j++) { const c = cut(cut(col, 1, b0 + j * gy, 1), 1, b0 + (j + 1) * gy, -1); if (c.length < 3) continue; const id = c.map(inside); for (let k = 2; k < id.length; k++) tri(id[0], id[k - 1], id[k]); } }
  const foot = strip.map(([, q, g]) => put(q[0], q[1], -0.002, g[0] * 1.5, g[1] * 1.5, 0.72));
  strip.forEach(([v], k) => { const e = (k + 1) % strip.length, A = inside(v), B = inside(strip[e][0]); tri(foot[k], foot[e], B); tri(foot[k], B, A); });
}

// A skin through rows by cols points, at(i, j) => [u, o, y], color(i, j, point) => linear colour; round: the columns close on themselves; from: a point inside, so that it faces away from there, or out: the way it faces.
export function sheet(m, f, rows, cols, at, color, { round = false, from = null, out = [0, 1, 0], layer = LAYER.render, uv = null } = {}) {
  const P = [], N = [], C = [], U = [], T = [], n = round ? cols : cols + 1, id = (i, j) => i * n + (round ? (j + cols) % cols : j), sub = (a, b) => a.map((v, k) => v - b[k]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const raw = []; for (let i = 0; i <= rows; i++) for (let j = 0; j < n; j++) { const p = at(i, j); raw.push(p); P.push(f.at(...p)); C.push(color(i, j, p)); }
  const inside = from && f.at(...from), way = [f.t[0] * out[0] + f.n[0] * out[1], out[2], f.t[1] * out[0] + f.n[1] * out[1]]; let sign = 0;
  for (let i = 0; i <= rows; i++) for (let j = 0; j < n; j++) { const v = cross(sub(P[id(Math.min(rows, i + 1), j)], P[id(Math.max(0, i - 1), j)]), sub(P[id(i, round ? j + 1 : Math.min(cols, j + 1))], P[id(i, round ? j - 1 : Math.max(0, j - 1))])), l = Math.hypot(...v) || 1; N.push(v.map((x) => x / l)); sign += dot(N.at(-1), inside ? sub(P[id(i, j)], inside) : way); }
  const s = sign < 0 ? -1 : 1; N.forEach((v, k) => { N[k] = v.map((x) => x * s); const [u, o, y] = raw[k]; U.push(uv ? uv(raw[k], k) : [u + o, y + o * 0.3]); });
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const a = id(i, j), b = id(i + 1, j), c = id(i + 1, j + 1), d = id(i, j + 1); if (s > 0) T.push(a, b, c, a, c, d); else T.push(a, c, b, a, d, c); }
  m.mesh.patch(P, N, C, U, T, layer);
}

// A chimney of great blocks weathered to one lump: { u0, u1, o0, o1, y0, y1 }. courses: heights of its joints above y0; lean: how much higher its u1 side is; tones: linear colours.
export function stump(m, f, { u0, u1, o0, o1, y0, y1 }, { courses = [], tones, moss = 0.3, pale = 0.3, lean = 0, ragged = 0.03, seed = 1 }) {
  const near = m.level > 2, n = near ? 44 : 12, H = y1 - y0, side = near ? Math.round(H / 0.035) : 4, cu = (u0 + u1) / 2, co = (o0 + o1) / 2, a = (u1 - u0) / 2, b = (o1 - o0) / 2, caps = near ? 5 : 2, face = FACES[2], ring = (j) => { const t = (((j % n) + 0.5) / n) * 4, k = Math.floor(t), e = (t - k) * 2 - 1, [x, z] = [[1, e], [-e, 1], [-1, -e], [e, -1]][k], w = (Math.abs(x) ** 9 + Math.abs(z) ** 9) ** (1 / 9); return [x / w, z / w]; };
  const course = (y) => { let k = 0; for (const c of courses) if (y - y0 > c) k++; return k; }, split = (k, j) => { const t = (j / n + chance(seed + k * 3.3)) % 0.25; return Math.min(t, 0.25 - t) * n; }; // how many points it is to the upright joint
  const at = (i, j) => { const [x, z] = ring(j), over = Math.max(0, i - side) / caps, y = y0 + (H - 0.07) * Math.min(1, i / side), k = course(y), joint = Math.min(...courses.map((c) => Math.abs(y - y0 - c)), 9), dip = near ? 0.012 * Math.exp(-((joint / 0.018) ** 2)) + (split(k, j) < 0.6 ? 0.007 : 0) : 0, arc = Math.atan2(z * b, x * a), r = ragged * (noise(arc * 1.9 + 9, y / 0.3, seed) - 0.5) * 2 + ragged * 0.55 * (noise(arc * 4.5 + 30, y / 0.09, seed + 3) - 0.5) * 2 + 0.012 * (chance(seed + k * 7.1) - 0.5) * 2 - dip, w = over ? 1 - over ** 2.2 : 1;
    return [cu + (x * (a + r)) * w, co + (z * (b + r)) * w, y + (over ? 0.06 * Math.sin((over * Math.PI) / 2) + 0.035 * (noise(x * w * 2 + 5, z * w * 2 + 5, seed + 6) - 0.5) : 0) + lean * ((x * w + 1) / 2) * Math.min(1, i / side) ** 2]; };
  const color = (i, j, [u, o, y]) => { const k = course(Math.min(y, y1 - 0.1)), t = tones[Math.floor(chance(seed + k * 5.7 + Math.floor(((j / n + chance(seed + k * 3.3)) % 1) * 4) * 1.9) * tones.length)], e = u + o, N = noise(e / 0.08, y / 0.08, 4) * 0.5 + noise(e / 0.03, y / 0.03, 5) * 0.5, G = noise(e / 0.13, y / 0.16, 21) * 0.6 + noise(e / 0.04, y / 0.04, 22) * 0.4, joint = Math.min(...courses.map((c) => Math.abs(y - y0 - c)), 9) < 0.016 ? 0.78 : 1; return mix(mix(t.map((v) => v * joint * (0.8 + 0.4 * noise(e / 0.05, y / 0.05, 40))), LICHENS.moss, clamp((G - 0.75 + 0.62 * moss) * 6) * 0.7), LICHENS.pale, clamp((N - 0.78 + 0.62 * pale) * 9) * 0.55); };
  sheet(m, f, side + caps, n, at, color, { round: true, from: [cu, co, (y0 + y1) / 2], layer: LAYER.ashlar, uv: ([u, o, y]) => [face.u + fold(u + o, face.w), face.v + fold(y + (u - o) * 0.3, face.h)] });
}

// wall: { u0, u1, y0, top: u => y, holes: [{ u0, u1, y0, y1 }] }. high: courses from and to; long: how long a stone is for its height, from and to; slips: how often one falls short; joint: between them; widest: the longest a stone may be. fit: a stone that meets an opening keeps its largest part, so that big stones leave no bare mortar beside it.
export function laid({ u0, u1, y0, top, holes = [] }, { high = [0.13, 0.29], long = [0.9, 2.6], slips = 0.55, joint = 0.013, seed = 1, fit = false, widest = 0.75 } = {}) {
  let n = seed * 17.3; const q = () => chance((n += 1.618)), out = [], most = Math.max(top(u0), top(u1), top((u0 + u1) / 2), ...Array.from({ length: 9 }, (_, i) => top(u0 + ((u1 - u0) * i) / 8))), wander = (u, k) => (k ? 0.045 * (noise(u / 0.9, k * 3.7, seed) - 0.5) : 0);
  const add = (a, b, c, d) => { for (const h of holes) if (a < h.u1 && b > h.u0 && c < h.y1 && d > h.y0) { const by = [h.u1 - a, b - h.u0, h.y1 - c, d - h.y0], most = fit ? [(b - h.u1) * (d - c), (h.u0 - a) * (d - c), (b - a) * (d - h.y1), (b - a) * (h.y0 - c)] : by.map((v) => -v), k = most.indexOf(Math.max(...most)); if (k === 0) a = h.u1; else if (k === 1) b = h.u0; else if (k === 2) c = h.y1; else d = h.y0; } if (b - a > 0.05 && d - c > 0.03) out.push(blunt(a, b, c, d, n)); };
  for (let y = y0, k = 0; y < most; k++) {
    const H = high[0] + (high[1] - high[0]) * q() ** 1.3; let u = u0;
    while (u < u1 - 0.03) {
      let w = Math.min(widest, H * (long[0] + (long[1] - long[0]) * q() ** 1.4)); if (u1 - u - w < 0.12) w = u1 - u; const mid = u + w / 2, c = y + wander(mid, k) + joint / 2, d = y + H + wander(mid, k + 1) - joint / 2, a = u + joint / 2, b = u + w - joint / 2, h = d - c;
      if (q() < slips * 0.5) { const s = 0.04 + 0.03 * q(), t = q(); if (q() < 0.6) { add(a, b, c, d - s - joint); if (w > 0.3) { add(a, a + (b - a) * (0.3 + 0.4 * t) - joint, d - s, d); add(a + (b - a) * (0.3 + 0.4 * t), b, d - s, d); } else add(a, b, d - s, d); } else { add(a, b, c + s + joint, d); add(a, b, c, c + s); } } else if (h > 0.2 && q() < slips * 0.45) { const s = c + h * (0.35 + 0.3 * q()); add(a, b, c, s - joint / 2); add(a, b, s + joint / 2, d); } else add(a, b, c + 0.012 * q(), d - 0.02 * q());
      u += w;
    } y += H;
  }
  return out;
}
// The same wall with no courses at all: stones of every size, each fitted to the ones round it (P1710), and squared blocks up the corners named in quoins. size: a middling stone, long and high; big: how often one is half as large again; small: how often a mere chip.
export function fitted({ u0, u1, y0, top, holes = [] }, { size = [0.3, 0.2], big = 0.16, small = 0.3, joint = 0.03, quoins = [], seed = 1 } = {}) {
  let n = seed * 11.7; const q = () => chance((n += 1.618)), out = [], no = [...holes], sx = size[0] / size[1], most = Math.max(...Array.from({ length: 9 }, (_, i) => top(u0 + ((u1 - u0) * i) / 8)));
  for (const end of quoins) for (let y = y0, k = 0; ; k++) { const t = top(end === 'left' ? u0 + 0.2 : u1 - 0.2), h = Math.min(t - y, 0.24 + 0.16 * q()), w = k % 2 ? 0.28 + 0.08 * q() : 0.46 + 0.2 * q(); if (h < 0.1) break; const a = end === 'left' ? u0 : u1 - w, j = joint / 2; if (!holes.some((e) => a < e.u1 && a + w > e.u0 && y < e.y1 && y + h > e.y0)) { out.push(blunt(a + 0.004, a + w - 0.004, y + j, y + h - j, n, 1.3)); no.push({ u0: a, u1: a + w, y0: y, y1: y + h }); } y += h; }
  const P = [], R = size[1] / 2, free = (x, y) => !no.some((h) => x * sx > h.u0 && x * sx < h.u1 && y > h.y0 && y < h.y1), cell = R * 3.2, grid = new Map(), key = (i, j) => i * 4096 + j, near = (x, y, k) => { const g = [], a = Math.floor(x / cell), b = Math.floor(y / cell); for (let i = a - k; i <= a + k; i++) for (let j = b - k; j <= b + k; j++) g.push(...(grid.get(key(i, j)) ?? [])); return g; }; // all in a space where a middling stone is round
  const area0 = ((u1 - u0) / sx) * (most - y0), tries = Math.round((area0 / (R * R)) * 9); for (let i = 0; i < tries; i++) { const late = i / tries, t = q(), r = R * (late < 0.25 ? 1.25 + 0.5 * q() : late < 0.6 ? 0.85 + 0.3 * q() : 0.4 + 0.3 * q()) * (late < 0.25 && t > big * 4 ? 0.7 : 1), x = u0 / sx + ((u1 - u0) / sx) * q(), y = y0 + (most - y0) * q(); if (late > 0.6 && t > small * 2.4) continue; if (y > top(x * sx) || !free(x, y) || near(x, y, 1).some((p) => Math.hypot(p[0] - x, p[1] - y) < (p[2] + r) * 0.86)) continue; const p = [x, y, r], k = key(Math.floor(x / cell), Math.floor(y / cell)); P.push(p); grid.has(k) ? grid.get(k).push(p) : grid.set(k, [p]); }
  const clip = (p, a, b, d) => { const o = []; p.forEach((v, i) => { const w = p[(i + 1) % p.length], s = a * v[0] + b * v[1] - d, t = a * w[0] + b * w[1] - d; if (s <= 0) o.push(v); if (s < 0 !== t < 0 && s !== t) { const k = s / (s - t); o.push([v[0] + (w[0] - v[0]) * k, v[1] + (w[1] - v[1]) * k]); } }); return o; };
  for (const [x, y, r] of P) { const e = r * 1.9; let c = Array.from({ length: 10 }, (_, i) => [x + Math.cos(i * 0.62832 + 0.3) * e, y + Math.sin(i * 0.62832 + 0.3) * e]);
    for (const [a, b, s] of near(x, y, 2)) { const dx = a - x, dy = b - y, l = Math.hypot(dx, dy); if (!l || l > 4.2 * R * 2) continue; const g = (l * l + r * r - s * s) / (2 * l), w = Math.atan2(dy, dx), e4 = w - 0.22 * Math.sin(4 * w), nx = Math.cos(e4), ny = Math.sin(e4); c = clip(c, nx, ny, nx * (x + (dx / l) * g) + ny * (y + (dy / l) * g) - joint * 0.42); if (c.length < 3) break; } if (c.length < 3) continue;
    c = c.map(([a, b]) => [a * sx, b]); for (const h of [...no, { u0: -1e9, u1: u0, y0: -1e9, y1: 1e9 }, { u0: u1, u1: 1e9, y0: -1e9, y1: 1e9 }, { u0: -1e9, u1: 1e9, y0: -1e9, y1: y0 }]) { const X = x * sx, by = [h.u0 - X, X - h.u1, h.y0 - y, y - h.y1], k = by.indexOf(Math.max(...by)), j = h.u0 < -1e8 || h.u1 > 1e8 ? 0 : joint * 0.5; c = k === 0 ? clip(c, 1, 0, h.u0 - j) : k === 1 ? clip(c, -1, 0, -h.u1 - j) : k === 2 ? clip(c, 0, 1, h.y0 - j) : clip(c, 0, -1, -h.y1 - j); if (c.length < 3) break; } if (c.length < 3 || Math.abs(area(c)) < 0.0012) continue;
    out.push(c.flatMap((v, i) => { const a = c[(i + c.length - 1) % c.length], b = c[(i + 1) % c.length], g = (z) => Math.min(0.3, 0.024 / Math.max(0.02, Math.hypot(z[0] - v[0], z[1] - v[1]))) * (0.6 + 0.8 * chance(n + i * 3.1 + x)), s = g(a), t = g(b); return [[v[0] + (a[0] - v[0]) * s, v[1] + (a[1] - v[1]) * s], [v[0] + (b[0] - v[0]) * t, v[1] + (b[1] - v[1]) * t]]; })); }
  return out;
}
// Moves the outlines of `laid` or `fitted` a little, neighbours together, so that courses wander and stones are no longer square, as in rubble (Cromwell's Castle, P1098): by: how far, long: how far apart its waves are, keep: boxes { u0, u1, y0, y1 } whose edges it leaves straight (openings, dressed stones), ends: [u, u] where the wall ends.
export function swayed(outlines, { by = 0.09, long = 0.9, keep = [], ends = [-Infinity, Infinity], seed = 1 } = {}) {
  const hold = (u, y) => { let k = Math.min(1, (u - ends[0]) / 0.3, (ends[1] - u) / 0.3); for (const h of keep) k = Math.min(k, Math.hypot(Math.max(h.u0 - u, 0, u - h.u1), Math.max(h.y0 - y, 0, y - h.y1)) / 0.3); return Math.max(0, k); }, wave = (u, y, s) => by * ((noise(u / long, y / (long * 0.7), s) - 0.5) * 2 + 0.7 * (noise(u / 0.3, y / 0.26, s + 3) - 0.5));
  return outlines.map((p) => p.map(([u, y]) => { const k = hold(u, y); return [u + k * wave(u, y, seed + 11), y + k * wave(u, y, seed + 29)]; }));
}
export function oldwall(m, f, wall, { tones, mortar, pale = 0.25, moss = 0, seed = 1, tint = null, cell, skip = [], lay = laid, out, grow = 0.01, rough, sway = 0, ...how }) { // lay: laid, in rough courses, or fitted; out, grow, rough: as for `hewn`; sway: how far its courses wander, as `swayed` has it
  const { u0, u1, y0, holes = [] } = wall, line = wall.top, top = typeof line === 'function' ? line : (u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0] + 1e-6) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return line.at(-1)[1]; };
  m.wall(f, { ...wall, look: m.level > 1 ? mortar : { layer: LAYER.rubble, color: tones[0] } }); if (m.level < 2) return;
  const stones = lay({ u0, u1, y0, top, holes: [...holes, ...skip] }, { seed, ...how }); (sway ? swayed(stones, { by: sway, keep: [...holes, ...skip], ends: [u0, u1], seed }) : stones).forEach((p, i) => hewn(m, f, p, { color: tones[Math.floor(chance(seed + i * 2.7) * tones.length)] }, { seed: seed + i * 1.13, pale: pale * 2 * chance(i * 4.3 + seed), moss, tint, cell, grow, ...(out && { out }), ...(rough && { rough }), cap: (u) => top(u) - 0.02 }));
}
