// Bare concrete cast in one piece between boards, as the gun platforms and lookouts of two wars are made: walls and masses of any plan with a worn rounded edge, slopes, notches, cracks.
import { chance } from '../kit.js';
import { Frame } from '../parts.js';
import { of } from './basics.js';

const CAST = of('concrete', 0x8a867d), DARK = of('concrete', 0x1c1b1a), CRACK = of('concrete', 0x35322e);
const BROWNED = of('concrete', 0x5b4a2f).color, SLIMED = of('concrete', 0x3c5212).color;
const noise = (s) => { const r = (i, j) => { const v = Math.sin(i * 12.9898 + j * 78.233 + s * 37.7) * 43758.5453; return v - Math.floor(v); }; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b); return (r(i, j) * (1 - p) + r(i + 1, j) * p) * (1 - q) + (r(i, j + 1) * (1 - p) + r(i + 1, j + 1) * p) * q; }; };

// The colour of old concrete by its place: [x, y, z] => colour. Broad stains, narrow streaks run down from above, pale bloom of lichen here and there. much: how strong, 0 to 1; grown: a colour that has taken hold low down, under the height `low`, in patches (red stain and moss on the gun platform's slope, P1687). tide: [a, b] on a pier the sea comes to: green slime up to about a, brown from there to about b, dark runs above (the Customs slip, P1128); slime, brown: other colours for those two.
export function castStain(look, { much = 0.6, grown = null, low = -1e9, over = 0.5, tide = null, slime = null, brown = null, seed = 1 } = {}) {
  const SLIME = slime ? of('concrete', slime).color : SLIMED, BROWN = brown ? of('concrete', brown).color : BROWNED, broad = noise(seed), fine = noise(seed + 3.1), thin = noise(seed + 7.7), red = grown && of('concrete', grown).color;
  return ([x, y, z]) => { const s = x * 0.83 + z * 0.57, t = z * 0.83 - x * 0.57, k = 1 + much * (0.42 * (broad(s * 0.5 + y * 0.2, t * 0.5 + y * 0.35) - 0.5) + 0.34 * (thin(s * 3.3 + 40, t * 3.3 + y * 0.25) - 0.5) + 0.2 * (fine(s * 2.3 + y, t * 2.3 - y * 1.7) - 0.5)), g = red ? Math.max(0, Math.min(1, ((low + over * fine(s * 1.9, t * 1.9) - y) / over) * 2.4)) * (fine(s * 4.1 + 9, t * 4.1 + y * 5) > 0.45 ? 0.7 : 0.12) : 0; const c = look.color.map((v, i) => Math.max(0, Math.min(255, v * k * (1 - g) + (red ? red[i] * g : 0)))); if (!tide) return c; const w = y - 0.5 * (broad(s * 1.7 + 5, t * 1.7 + y * 0.6) - 0.5), part = (a, b) => Math.max(0, Math.min(1, (b - w) / (b - a))), br = 0.8 * part(tide[0], tide[1]) * (0.6 + 0.6 * thin(s * 5, t * 5 + y * 0.5)), gr = part(tide[0] - 0.35, tide[0] + 0.1) * (fine(s * 3 + 9, t * 3 + y * 3) > 0.3 ? 0.9 : 0.55), run = 0.35 * Math.max(0, thin(s * 7 + 3, t * 7 + y * 0.2) - 0.45); return c.map((v, i) => { const e = v * (1 - run), d = e + (BROWN[i] - e) * Math.min(1, br); return d + (SLIME[i] - d) * gr; }); };
}

const area = (r) => r.reduce((s, [a, b], i) => { const [c, d] = r[(i + 1) % r.length]; return s + a * d - c * b; }, 0) / 2;
// A ring of [u, o] drawn in by `by` on every side, corner for corner.
const drawnIn = (ring, by) => ring.map((p, i) => { const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length], n = ([x, y], [z, w]) => { const l = Math.hypot(z - x, w - y) || 1; return [-(w - y) / l, (z - x) / l]; }, [p0, q0] = n(a, p), [p1, q1] = n(p, b), k = Math.max(0.35, 1 + p0 * p1 + q0 * q1); return [p[0] + ((p0 + p1) * by) / k, p[1] + ((q0 + q1) * by) / k]; });
// Any ring without holes as triangles of corner numbers; the ring runs anticlockwise.
function triangles(ring) {
  const left = ring.map((_, i) => i), out = [], turn = (a, b, c) => (ring[b][0] - ring[a][0]) * (ring[c][1] - ring[a][1]) - (ring[b][1] - ring[a][1]) * (ring[c][0] - ring[a][0]);
  for (let guard = 0; left.length > 3 && guard < 999; guard++) { const n = left.length; let k = left.findIndex((b, i) => { const a = left[(i + n - 1) % n], c = left[(i + 1) % n]; return turn(a, b, c) > 1e-9 && !left.some((p) => p !== a && p !== b && p !== c && turn(a, b, p) >= 0 && turn(b, c, p) >= 0 && turn(c, a, p) >= 0); }); if (k < 0) k = 0; out.push([left[(k + n - 1) % n], left[k], left[(k + 1) % n]]); left.splice(k, 1); }
  return [...out, left];
}
// The ring with the corners named in `soft` ({ corner: radius }) turned into curves of `n` pieces.
export function softCorners(ring, soft, n = 5) {
  return ring.flatMap((p, i) => { const r = soft[i]; if (!r) return [p]; const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length], to = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(r, l * 0.49) / l; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; }, s = to(a), e = to(b); return Array.from({ length: n + 1 }, (_, k) => { const t = k / n; return [0, 1].map((j) => s[j] * (1 - t) ** 2 + 2 * p[j] * t * (1 - t) + e[j] * t * t); }); });
}
// A strip of a ring: a wall's plan from a line of [u, o] places, `wide` thick to the left of the way it runs (to the right where wide is less than nothing).
export function wallRing(line, wide) {
  const n = line.map((_, i) => { const [a, b] = line[Math.max(0, i - 1)], [c, d] = line[Math.min(line.length - 1, i + 1)], at = line[i], u = [[at[0] - a, at[1] - b], [c - at[0], d - at[1]]].map(([x, y]) => { const l = Math.hypot(x, y); return l ? [-y / l, x / l] : null; }), [p, q] = [u[0] ?? u[1], u[1] ?? u[0]], k = Math.max(0.4, 1 + p[0] * q[0] + p[1] * q[1]); return [(p[0] + q[0]) / k, (p[1] + q[1]) / k]; });
  return [...line, ...line.map(([u, o], i) => [u + n[i][0] * wide, o + n[i][1] * wide]).reverse()];
}

// A mass of concrete standing on any plan (P1687, P235): ring, its corners [u, o], either way round; y0: its foot; top: its height, or (u, o) => height where it slopes. nose: how far its top edge is worn round; lid: false where something else covers it; open: numbers of the sides (from corner i to i + 1) that nobody sees;
// under: true where it is seen from below, as a roof slab is; look: its colour; stain: settings of `castStain`; boards: how high each lift of the boards it was cast between is, whose joints show as faint lines (0 for none).
export function castMass(m, f, { ring, y0, top, nose = 0.05, lid = true, open = [], under = false, look = CAST, stain = {}, boards = 0 }) {
  const near = m.level > 2, fine = m.level > 1, turned = area(ring) < 0, R = turned ? [...ring].reverse() : ring, N = R.length, hidden = new Set(open.map((i) => (turned ? (2 * N - 2 - i) % N : i))), y = typeof top === 'function' ? top : () => top, r = fine ? nose : 0;
  const skin = { ...look, whole: true, color: fine ? castStain(look, stain) : look.color }, steps = r ? (near ? [0, 0.38, 0.72, 1] : [0, 1]) : [0], rim = steps.map((t) => { const a = (t * Math.PI) / 2; return [drawnIn(R, r * (1 - Math.cos(a))), r * (1 - Math.sin(a))]; });
  for (let i = 0; i < N; i++) {
    if (hidden.has(i)) continue; const j = (i + 1) % N, [a, b] = R[i], [c, d] = R[j], l = Math.hypot(c - a, d - b); if (l < 1e-4) continue; const out = [d - b, a - c, 0], n = near ? Math.max(1, Math.min(60, Math.round(l / 0.35))) : 1, ya = y(a, b) - r, yb = y(c, d) - r, rows = near ? Math.max(1, Math.min(8, Math.round((Math.max(ya, yb) - y0) / 0.45))) : 1, P = (s, t) => { const yt = ya + (yb - ya) * s; return [a + (c - a) * s, b + (d - b) * s, y0 + (yt - y0) * t]; };
    for (let k = 0; k < n; k++) for (let q = 0; q < rows; q++) m.flat(f, [P(k / n, q / rows), P((k + 1) / n, q / rows), P((k + 1) / n, (q + 1) / rows), P(k / n, (q + 1) / rows)], out, skin);
    if (boards && near) for (let h = y0 + boards; h < Math.min(ya, yb) - 0.08; h += boards) { const e = 0.003 / l, g = [out[0] * e, out[1] * e]; m.flat(f, [[a + g[0], b + g[1], h], [c + g[0], d + g[1], h], [c + g[0], d + g[1], h + 0.008], [a + g[0], b + g[1], h + 0.008]], out, { ...look, color: look.color.map((v) => v * 0.72) }); }
    for (let k = 1; k < rim.length; k++) { const [A, da] = rim[k - 1], [B, db] = rim[k], ta = y(a, b), tb = y(c, d); m.flat(f, [[...A[i], ta - da], [...A[j], tb - da], [...B[j], tb - db], [...B[i], ta - db]], [out[0], out[1], l], skin); }
  }
  const L = rim.at(-1)[0]; if (lid) for (const t of triangles(L)) m.flat(f, t.map((i) => [...L[i], y(...R[i])]), [0, 0, 1], skin); if (under) for (const t of triangles(R)) m.flat(f, t.map((i) => [...R[i], y0]), [0, 0, -1], skin);
}

// A slope of concrete from a level floor down to the ground, its two ends slanting in (the edge of a gun platform, P1687): head: [[u, o], [u, o]] its upper edge from left to right as one looks at it, at y1; foot: the same at y0; notches: [u0, u1] along the upper edge, where its edge is cut back by `deep` and `down`.
export function castSlope(m, f, { head: [h0, h1], foot: [g0, g1], y0, y1, notches = [], deep = 0.3, down = 0.2, look = CAST, stain = {} }) {
  const near = m.level > 2, fine = m.level > 1, skin = { ...look, whole: true, color: fine ? castStain(look, stain) : look.color }, P = (s, t) => [0, 1].map((k) => (h0[k] + (h1[k] - h0[k]) * s) * (1 - t) + (g0[k] + (g1[k] - g0[k]) * s) * t).concat(y1 + (y0 - y1) * t), out = [g0[0] - h0[0] + g1[0] - h1[0], g0[1] - h0[1] + g1[1] - h1[1], 1.2], wide = h1[0] - h0[0];
  const cuts = fine ? notches.map(([a, b]) => [(a - h0[0]) / wide, (b - h0[0]) / wide]) : [], tn = Math.min(0.5, down / (y1 - y0)), us = [...new Set([...Array.from({ length: (near ? Math.round(Math.abs(wide) / 0.16) : 1) + 1 }, (_, i, l) => i / (near ? Math.round(Math.abs(wide) / 0.16) : 1)), ...cuts.flat()])].sort((a, b) => a - b), ts = near ? [0, tn, ...Array.from({ length: 9 }, (_, i) => tn + ((1 - tn) * (i + 1)) / 9)] : fine ? [0, tn, 1] : [0, 1];
  for (let i = 1; i < us.length; i++) { if (us[i] - us[i - 1] < 1e-5) continue; const mid = (us[i] + us[i - 1]) / 2; for (let k = 1; k < ts.length; k++) if (!(k === 1 && cuts.some(([a, b]) => mid > Math.min(a, b) && mid < Math.max(a, b)))) m.flat(f, [P(us[i - 1], ts[k - 1]), P(us[i], ts[k - 1]), P(us[i], ts[k]), P(us[i - 1], ts[k])], out, skin); }
  for (const [a, b] of cuts) { const [A, B, C, D] = [P(a, 0), P(b, 0), P(b, tn), P(a, tn)], y = C[2], back = (p) => [p[0], p[1] - deep * 0.15]; m.flat(f, [[...back(A), y], [...back(B), y], C, D], [0, 0, 1], look); m.flat(f, [[...back(A), y], [...back(B), y], [...back(B), y1], [...back(A), y1]], [0, 1, 0], DARK); for (const [p, q, s] of [[A, D, 1], [B, C, -1]]) m.flat(f, [[...back(p), y], q, p, [...back(p), y1]], [s * Math.sign(b - a), 0, 0], look); m.flat(f, [[...back(A), y1 - 0.004], [...back(B), y1 - 0.004], [B[0], B[1], y1 - 0.004], [A[0], A[1], y1 - 0.004]], [0, 0, -1], look); }
}

// A flight of steps in the open beside such a slope: from the floor at y1 down to y0, its edges the lines left and right, each [[u, o] at the head, [u, o] at the foot]; n: how many rise.
export function castSteps(m, f, { left: [a, b], right: [c, d], y0, y1, n = 5, look = CAST, tread = look }) {
  const at = ([p, q], t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], high = (y1 - y0) / n;
  for (let i = 0; i < n; i++) { const t = i / n, s = (i + 1) / n, y = y1 - high * (i + 1), L0 = at([a, b], t), L1 = at([a, b], s), R0 = at([c, d], t), R1 = at([c, d], s), out = [L1[0] - L0[0] + R1[0] - R0[0], L1[1] - L0[1] + R1[1] - R0[1], 0]; m.flat(f, [[...L0, y], [...R0, y], [...R0, y + high], [...L0, y + high]], out, { ...look, whole: true }); if (i < n - 1) m.flat(f, [[...L0, y], [...R0, y], [...R1, y], [...L1, y]], [0, 0, 1], { ...tread, whole: true }); }
}

// A crack in a concrete wall along [u, y] places, a crooked dark line widest in its middle. Only close to. o: the wall's face.
export function castCrack(m, f, line, { o = 0, w = 0.012, look = CRACK, seed = 1 } = {}) {
  if (m.level < 3) return; const pts = []; for (let i = 1; i < line.length; i++) { const [a, p] = line[i - 1], [b, q] = line[i], n = Math.max(1, Math.round(Math.hypot(b - a, q - p) / 0.12)); for (let k = i > 1 ? 1 : 0; k <= n; k++) { const j = k && k < n ? 0.035 * (chance(seed + i * 9 + k * 2.3) - 0.5) : 0; pts.push([a + ((b - a) * k) / n + j, p + ((q - p) * k) / n + j]); } }
  for (let i = 1; i < pts.length; i++) { const [a, p] = pts[i - 1], [b, q] = pts[i], l = Math.hypot(b - a, q - p) || 1, x = (-(q - p) / l) * w * 0.5, y = ((b - a) / l) * w * 0.5, k = (j) => 0.35 + 0.65 * Math.sin((Math.PI * j) / (pts.length - 1)), s = k(i - 1), t = k(i); m.flat(f, [[a - x * s, o + 0.003, p - y * s], [b - x * t, o + 0.003, q - y * t], [b + x * t, o + 0.003, q + y * t], [a + x * s, o + 0.003, p + y * s]], [0, 1, 0], look); }
}

// A flat-roofed hut of bare concrete on a rectangular plan (the fog signal house and the lookouts on Round Island, P1613, P56): walls from y0 up to `top`, and round them the `bands` that stand out, from below up, each [y0, y1, how far it stands out, its look or null for the walls'].
// u0, u1, o0, o1: its plan; roof: the height of its roof where that lies behind a parapet `rim` thick, or null for a slab as high as the walls; felt: the roof's look; open: sides nobody sees, 0 front, 1 back, 2 left, 3 right; look, stain, boards: as for `castMass`.
export function castHut(m, f, { u0, u1, o0, o1, y0, top, bands = [], roof = null, rim = 0.28, felt = of('concrete', 0x7f7a70), open = [], look = CAST, stain = {}, boards = 0 }) {
  const near = m.level > 2, ring = (d) => [[u0 - d, o1 + d], [u1 + d, o1 + d], [u1 + d, o0 - d], [u0 - d, o0 - d]], sides = { 0: 0, 1: 2, 2: 3, 3: 1 }, shut = open.map((i) => sides[i]); // corners run front left, front right, back right, back left
  castMass(m, f, { ring: ring(0), y0, top: roof === null ? top : top - 0.02, lid: roof === null, nose: roof === null ? 0.04 : 0, look, stain, boards, open: shut });
  for (const [a, b, d, skin] of bands) castMass(m, f, { ring: ring(d), y0: a, top: b, under: true, nose: near ? Math.min(0.03, (b - a) / 3) : 0, lid: roof === null || b < top - 0.05, look: skin ?? look, stain });
  if (roof === null) return; const d = bands.at(-1)?.[1] >= top - 0.05 ? bands.at(-1)[2] : 0, a = u0 - d, b = u1 + d, p = o0 - d, q = o1 + d, lip = { ...look, whole: true };
  m.flat(f, [[a, p, roof], [b, p, roof], [b, q, roof], [a, q, roof]], [0, 0, 1], { ...felt, whole: true });
  for (const [s, e, g, h] of [[a, b, q - rim, q], [a, b, p, p + rim], [a, a + rim, p + rim, q - rim], [b - rim, b, p + rim, q - rim]]) m.flat(f, [[s, g, top], [e, g, top], [e, h, top], [s, h, top]], [0, 0, 1], lip);
  if (m.level > 1) for (const [s, e, out] of [[[a + rim, q - rim], [b - rim, q - rim], [0, -1, 0]], [[a + rim, p + rim], [b - rim, p + rim], [0, 1, 0]], [[a + rim, p + rim], [a + rim, q - rim], [1, 0, 0]], [[b - rim, p + rim], [b - rim, q - rim], [-1, 0, 0]]]) m.flat(f, [[...s, roof], [...e, roof], [...e, top], [...s, top]], out, look);
}

const BAY_TONES = [0x9d9b92, 0xaba99f, 0x8e8c84, 0xb5b2a7].map((c) => of('concrete', c));
// The low wall a ruined glasshouse leaves standing: bays of cast concrete between slightly prouder ribs, their tops broken to different heights and a bay gone here and there (behind the barns below St Martin's vineyard, P1078).
// line: places [x, z, ground] from one end to the other; high: of a bay; bay: how long one is; gone: how many are broken off low, 0 to 1. From further off one plain wall to a stretch.
export function castBays(m, line, { high = 0.85, thick = 0.17, bay = 1.15, gone = 0.08, tones = BAY_TONES, seed = 1 } = {}) {
  for (let i = 1; i < line.length; i++) { const [a, b, p] = line[i - 1], [c, d, q] = line[i], L = Math.hypot(c - a, d - b), f = new Frame(a, b, (c - a) / L, (d - b) / L), y = (u) => p + ((q - p) * u) / L, n = m.level > 1 ? Math.max(1, Math.round(L / bay)) : Math.max(1, Math.round(L / 9));
    for (let k = 0; k < n; k++) { const u0 = (L * k) / n, u1 = (L * (k + 1)) / n, r = chance(seed * 7 + i * 31 + k * 3.7), low = m.level > 1 && r < gone, g = Math.min(y(u0), y(u1)) - 0.5, h = y((u0 + u1) / 2) + (low ? 0.25 : high * (m.level > 1 ? 0.88 + 0.16 * chance(seed + i * 13 + k * 5.3) : 0.95)), look = tones[Math.floor(chance(seed + i * 17 + k * 9.1) * tones.length)];
      m.box(f, u0, u1, -thick / 2, thick / 2, g, h, look, { back: true }); if (m.level > 1) m.box(f, u0 - 0.06, u0 + 0.06, -thick / 2 - 0.045, thick / 2 + 0.045, g, h + (low ? 0.3 : 0.03), look, { back: true }); } }
}
