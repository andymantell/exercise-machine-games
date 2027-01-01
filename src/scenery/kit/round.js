// Things built round: the walls of towers and windmills stone by stone, what hangs on them, and the roofs and seats that run round their feet (walls.js has `bentRound`, for thin work in courses).
import { block, chance } from '../kit.js';
import { Frame } from '../parts.js';
import { LAYER } from '../textures.js';
import { LICHENS, blunt, hewn, laid, noise, oldwall, sheet, swayed } from '../hewn.js';
import { gloss, mix, of } from './basics.js';

const RAD = Math.PI / 180;
// A wall's frame bent round a place: u runs round it at radius r, from the angle `from` (degrees, 0 east, 90 south) towards smaller angles, o straight out from it, y up. Give it to `hewn`, `sheet` or `m.flat` in place of a Frame; it has no `across`.
export class RoundFrame {
  constructor(x, z, r, from = 0) { this.x = x; this.z = z; this.r = r; this.from = from * RAD; this.t = [0, 0]; this.n = [0, 0]; this.at(0, 0, 0); }
  at(u, o, y) { const a = this.from - u / this.r, c = Math.cos(a), s = Math.sin(a); this.t[0] = s; this.t[1] = -c; this.n[0] = c; this.n[1] = s; return [this.x + (this.r + o) * c, y, this.z + (this.r + o) * s]; } // t and n turn with it, so what is laid on it is lit as round
  u(deg) { return (this.from - deg * RAD) * this.r; }
}
// The flat frame that looks out from a round thing's middle at an angle, r from it: for windows, doors, signs, and piers that stand against it.
export const roundFace = (x, z, r, deg) => { const c = Math.cos(deg * RAD), s = Math.sin(deg * RAD); return new Frame(x + r * c, z + r * s, s, -c); };

// The bare skin of a round wall with its holes left open: holes { a, half, y0, y1 }, a in degrees, half in metres. out: y => its radius; cut: whether the holes are cut at this level; dye: (degrees, y) => its colour there; inward: seen from inside.
export function roundSkin(m, { x, z, r, out = () => r, y0, y1, holes = [], look, step, cut = m.level > 1, dye = null, inward = false }) {
  const near = cut ? holes.filter((h) => h.y1 > y0 && h.y0 < y1) : [], turn = step ?? (m.level > 2 ? 5 : m.level > 1 ? 9 : m.level > 0.5 ? 15 : 24), E = near.map((h) => [h.a - h.half / r / RAD, h.a + h.half / r / RAD, Math.max(y0, h.y0), Math.min(y1, h.y1)]), edges = E.flatMap((e) => [e[0], e[1]]).map((e) => (e + 360) % 360), ds = [...edges];
  for (let d = 0; d < 360; d += turn) if (!edges.some((e) => Math.abs(e - d) < 1)) ds.push(d); ds.sort((a, b) => a - b); ds.push(ds[0] + 360); const ys = [...new Set([y0, y1, ...E.flatMap((e) => [e[2], e[3]]), ...(dye && m.level > 1 ? Array.from({ length: Math.floor((y1 - y0) / 1.5) }, (_, i) => y0 + (i + 1) * 1.5 - 0.4).filter((v) => v < y1) : [])])].sort((a, b) => a - b);
  const P = [], N = [], C = [], U = [], T = [], w = ds.length; for (const y of ys) for (const d of ds) { const c = Math.cos(d * RAD), s = Math.sin(d * RAD); P.push([x + out(y) * c, y, z + out(y) * s]); N.push(inward ? [-c, 0, -s] : [c, 0, s]); C.push(dye ? dye(((d % 360) + 360) % 360, y) : look.color); U.push([-d * RAD * r, y - y0]); }
  const open = (d, y) => E.some((e) => y > e[2] && y < e[3] && Math.abs(((d - (e[0] + e[1]) / 2 + 540) % 360) - 180) < (e[1] - e[0]) / 2);
  for (let j = 1; j < ys.length; j++) for (let i = 1; i < w; i++) { if (open((ds[i - 1] + ds[i]) / 2, (ys[j - 1] + ys[j]) / 2)) continue; const a = (j - 1) * w + i - 1, b = a + 1, c = j * w + i - 1, e = c + 1; if (inward) T.push(a, b, c, b, e, c); else T.push(a, c, b, b, c, e); } m.mesh.patch(P, N, C, U, T, look.layer);
}

// A round wall of big worn blocks in true courses, every stone laid by itself in pale pointing (Buzza Tower, P1610). courses: from the top down, { y: [foot, head], joints: [degrees] }: joints as read off a photograph, going down from the first; what they leave of the circle is laid by luck, `long` from and to. holes as for roundSkin.
// tones: linear colours; special: [{ a, y, color }] stones of a colour of their own; tint: (degrees, y) => { pale, moss, orange }; r is the face of the pointing.
export function ringWall(m, { x, z, r, courses, holes = [], tones, mortar, long = [0.42, 0.78], joint = 0.014, pale = 0.2, moss = 0, special = [], tint = null, cell = 0.11, out = [0.006, 0.016], wear = 0.7, pits = 0.35, look = of('coursed', 0x8f8a7b), seed = 1 }) {
  const ys = courses.flatMap((c) => c.y), low = Math.min(...ys), high = Math.max(...ys); roundSkin(m, { x, z, r: r + (m.level > 1 ? 0 : 0.014), y0: low, y1: high, holes, look: m.level > 1 ? mortar : look }); if (m.level < 2) return;
  const f = new RoundFrame(x, z, r, 360), deg = (u) => 360 - u / r / RAD, H = holes.map((h) => ({ u0: f.u(h.a) - h.half - 0.008, u1: f.u(h.a) + h.half + 0.008, y0: h.y0 - 0.008, y1: h.y1 + 0.008 })), whole = 2 * Math.PI * r;
  courses.forEach(({ y: [y0, y1], joints = [] }, k) => {
    const cuts = joints.map((d) => f.u(d)), first = cuts[0] ?? whole * chance(seed + k * 7.7), end = first + whole; if (!cuts.length) cuts.push(first); let u = cuts.at(-1);
    for (let i = 0; end - u > long[1]; i++) { u += Math.min(long[0] + (long[1] - long[0]) * chance(seed + k * 13.1 + i * 3.7), end - u - long[0] * 0.8); cuts.push(u); } if (end - cuts.at(-1) > long[1] * 1.1) cuts.push((cuts.at(-1) + end) / 2); cuts.push(end);
    for (let i = 1; i < cuts.length; i++) {
      let all = [[cuts[i - 1], cuts[i], y0, y1]]; for (const h0 of H) for (const turn of [0, whole, -whole]) { const h = { ...h0, u0: h0.u0 + turn, u1: h0.u1 + turn }; all = all.flatMap(([a, b, c, d]) => { if (b <= h.u0 || a >= h.u1 || d <= h.y0 || c >= h.y1) return [[a, b, c, d]]; const p = Math.max(a, h.u0), q = Math.min(b, h.u1); return [[a, p, c, d], [q, b, c, d], [p, q, c, Math.min(d, h.y0)], [p, q, Math.max(c, h.y1), d]].filter((e) => e[1] - e[0] > 0.05 && e[3] - e[2] > 0.05); }); }
      all.forEach(([a, b, c, d], j) => { const s = seed + k * 31.7 + i * 2.3 + j * 0.7, mid = (a + b) / 2, q = (n) => chance(s * 1.3 + n * 4.9), own = special.find((e) => e.y > c && e.y < d && Math.abs(f.u(e.a) - ((((mid % whole) + whole) % whole))) < (b - a) / 2), base = own?.color ?? tones[Math.floor(q(1) * tones.length)];
        hewn(m, f, blunt(a + joint / 2, b - joint / 2, c + joint / 2 + 0.006 * q(2), d - joint / 2 - 0.006 * q(3), s, wear), { color: base.map((v) => v * (0.9 + 0.2 * q(4))) }, { seed: s, out: out[0] + (out[1] - out[0]) * q(5), pale: own ? pale * 0.4 : pale * (0.4 + 1.2 * q(6)), moss, cell, pits, tint: tint && ((u, y) => tint(((deg(u) % 360) + 360) % 360, y)) }); });
    }
  });
}

// A great round wall of rough stones of every size in broad pale pointing (Cromwell's Castle, P1098, P155). lean: how much wider it grows for each metre down from y1, where its radius is r; holes: { a, half, y0, y1, rise }, rise: how much lower an arched head is at its sides; skip: [from, to, foot, head] in degrees, places the stones leave bare, for dressed ones to be laid in;
// tone: (degrees, y, luck 0 to 1) => a stone's linear colour; mortar: (degrees, y) => that of its pointing; tint: (degrees, y) => { pale, moss, orange }; stones: as `laid` in hewn.js takes them; sway: how far its courses wander, as `swayed` has it; inward: the face a parapet turns to its roof; seam: the angle where the courses begin and end.
export function rubbleDrum(m, { x, z, r, lean = 0, y0, y1, holes = [], skip = [], tone, mortar, tint = null, stones = {}, look = of('coursed', 0x8f8a7b), cell = 0.2, out = [0.012, 0.035], pale = 0.12, moss = 0, pits = 0.4, sway = 0.1, inward = false, seam = 0, seed = 1 }) {
  const near = m.level > 1, cut = m.level > 0.5, width = (y) => r + lean * (y1 - y), flat = near ? of('concrete', 0) : look; roundSkin(m, { x, z, r, out: width, y0, y1, holes, look: flat, cut, inward, step: m.level > 2 ? 4 : m.level > 1 ? 6 : undefined, dye: near ? mortar : null });
  const f = new RoundFrame(x, z, r, 360 + seam), deg = (u) => (((360 + seam - u / r / RAD) % 360) + 360) % 360, whole = 2 * Math.PI * r, s = inward ? -1 : 1, g = { t: [0, 0], n: [0, 0], at: (u, o, y) => { const p = f.at(u, s * o + lean * (y1 - y), y); g.t[0] = f.t[0]; g.t[1] = f.t[1]; g.n[0] = s * f.n[0]; g.n[1] = s * f.n[1]; return p; } }; g.at(0, 0, 0);
  const span = (a) => f.u(a) - Math.floor(f.u(a) / whole) * whole;
  for (const h of holes) if (h.rise && cut) for (const e of [-1, 1]) { // the corners over an arched head, filled in
    const c = span(h.a), pts = ARCH.filter((k) => k * e > 0); for (let i = 1; i < pts.length; i++) { const [p, q] = [pts[i - 1], pts[i]], low = (k) => h.y1 - h.rise * k * k, u = (k) => c + k * h.half, P = [[u(p), 0, low(p)], [u(q), 0, low(q)], [u(q), 0, h.y1 + 0.01], [u(p), 0, h.y1 + 0.01]], n = g.at(u((p + q) / 2), 0, h.y1) && [...g.n]; m.mesh.poly(facing3(P.map((v) => g.at(...v)), [n[0], 0, n[1]]), { ...flat, color: near ? mortar(h.a, h.y1) : look.color, whole: true });
      if (near && h.rise * q * q > 0.07 && h.rise * p * p > 0.02) hewn(m, g, [[u(p) + 0.012, low(p) + 0.01], [u(q) - 0.012, low(q) + 0.01], [u(q) - 0.012, h.y1 - 0.005], [u(p) + 0.012, h.y1 - 0.005]], { color: tone(h.a, h.y1, chance(seed + h.a + i)) }, { seed: seed + h.a + i, out: 0.03, cell, pits }); } }
  if (!near) return; const bare = [...holes.map((h) => ({ u0: span(h.a) - h.half - 0.01, u1: span(h.a) + h.half + 0.01, y0: h.y0, y1: h.y1 })), ...skip.map(([a, b, c, d]) => { const u = span(a), v = span(b); return { u0: Math.min(u, v), u1: Math.max(u, v), y0: c, y1: d }; })];
  swayed(laid({ u0: 0, u1: whole, y0, top: () => y1, holes: bare }, { fit: true, seed, ...stones }), { by: sway, keep: bare, ends: [0, whole], seed }).forEach((p, i) => { const q = (k) => chance(seed + i * 2.71 + k * 5.3), u = p.reduce((t, v) => t + v[0], 0) / p.length, y = p.reduce((t, v) => t + v[1], 0) / p.length;
    hewn(m, g, p, { color: tone(deg(u), y, q(1)).map((v) => v * (0.86 + 0.28 * q(2))) }, { seed: seed + i * 1.13, out: out[0] + (out[1] - out[0]) * q(3), pale: pale * 2 * q(4), moss, cell, pits, rough: 1.6, cap: () => y1 - 0.01, tint: tint && ((a, b) => tint(deg(a), b)) }); });
}
const ARCH = [-1, -0.62, -0.26, 0.26, 0.62, 1], facing3 = (p, n) => { const a = p[1].map((v, i) => v - p[0][i]), b = p[2].map((v, i) => v - p[0][i]), c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; return c[0] * n[0] + c[1] * n[1] + c[2] * n[2] < 0 ? [...p].reverse() : p; };

// A gun's opening through such a wall, wide outside and narrowing to a slot (Cromwell's Castle, P1098): the cheeks laid in stones, a flat sill of slabs, long stones for its ceiling. hole: as `rubbleDrum` has it; slot: { half, y0, y1 } where it comes out at the radius `inner`; r: y => the wall's outer radius; tones: linear colours. From afar a dark shape.
export function gunPort(m, { x, z, r, inner, hole: h, slot, tones, mortar, dark = of('concrete', 0x2c2924), seed = 1 }) {
  const f = roundFace(x, z, 0, h.a), rim = (u, y) => [u, Math.sqrt(r(y) ** 2 - u * u), y], back = (u, y) => [u, Math.sqrt(inner ** 2 - u * u), y], q = (k) => chance(seed + k * 3.7), low = (k) => h.y1 - h.rise * k * k, stone = (k) => ({ layer: LAYER.ashlar, color: tones[Math.floor(q(k) * tones.length)].map((v) => v * (0.82 + 0.2 * q(k + 9))) });
  if (m.level <= 0.5) { m.flat(f, ARCH.filter((_, i) => i !== 2 && i !== 3).map((k) => { const p = rim(k * h.half, low(k)); return [p[0], r(h.y0) + 0.15, p[2]]; }).concat([[h.half, r(h.y0) + 0.15, h.y0], [-h.half, r(h.y0) + 0.15, h.y0]]), [0, 1, 0], { ...dark, whole: true }); return; }
  for (let i = 1; i < ARCH.length; i++) { const [a, b] = [ARCH[i - 1], ARCH[i]], over = (v) => ({ ...v, color: v.color.map((w) => w * 0.5), whole: true }); m.flat(f, [rim(a * h.half, low(a)), rim(b * h.half, low(b)), back(b * slot.half, slot.y1), back(a * slot.half, slot.y1)], [0, 0.3, -1], over(stone(i))); m.flat(f, [rim(a * h.half, h.y0), rim(b * h.half, h.y0), back(b * slot.half, slot.y0), back(a * slot.half, slot.y0)], [0, 0, 1], { ...stone(i + 20), whole: true }); }
  for (const s of [-1, 1]) { const A = rim(s * h.half, h.y0), B = back(s * slot.half, slot.y0), P = [A, B, back(s * slot.half, slot.y1), rim(s * h.half, low(1))]; if (m.level < 2) { m.flat(f, P, [-s, 0, 0], { ...stone(40 + s), whole: true }); continue; }
    const [p, v] = s > 0 ? [B, A] : [A, B], [ax, , az] = f.at(...p), [bx, , bz] = f.at(...v); let g = new Frame(ax, az, bx - ax, bz - az), long = Math.hypot(bx - ax, bz - az), head = [s > 0 ? slot.y1 : low(1), s > 0 ? low(1) : slot.y1]; if (g.n[0] * f.t[0] * -s + g.n[1] * f.t[1] * -s < 0) { g = new Frame(bx, bz, ax - bx, az - bz); head = head.reverse(); }
    oldwall(m, g, { u0: 0, u1: long, y0: Math.min(h.y0, slot.y0), top: [[0, head[0]], [long, head[1]]] }, { tones, mortar: { ...mortar, whole: true }, seed: seed + s, high: [0.2, 0.42], long: [1, 2], cell: 0.2, joint: 0.022, pale: 0.06, out: 0.012 }); }
}

// Round spots of white lichen on a stone wall: those a photograph shows, [[along, y, radius], ...], and `many` small ones by luck over `area` [from, to, foot, head]. On a RoundFrame `along` is in degrees, on a flat frame in metres. o: how far out the stones stand.
export function lichenSpots(m, f, { spots = [], area = null, many = 130, o = 0.021, tones = [0xc3c3b8, 0xb4b5a9, 0xa9aa9d], seed = 1 }) {
  if (m.level < 3) return; const q = (i, k) => chance(seed + i * 5.3 + k * 9.1), all = [...spots]; if (area) for (let i = 0; i < many; i++) all.push([area[0] + (area[1] - area[0]) * q(i, 1), area[2] + (area[3] - area[2]) * q(i, 2), 0.012 + 0.035 * q(i, 3) ** 2]);
  all.forEach(([d, y, r], i) => { const u0 = f.u ? f.u(d) : d, look = of('concrete', tones[i % tones.length]), n = r > 0.04 ? 14 : 8; m.flat(f, Array.from({ length: n }, (_, k) => { const t = (k / n) * 2 * Math.PI, e = r * (0.78 + 0.35 * q(i, k + 5)); return [u0 + e * Math.cos(t), o + i * 2e-5, y + e * Math.sin(t) * 0.9]; }), [0, 1, 0], look); });
}

// A ring of stone worn round at its edge, as a coping or a string course: line [[radius, y], ...] from below to above and over; stones: how many it is made of. Lichen and moss lie thickest on what looks up.
export function roundCoping(m, { x, z, line, stones = 20, color, pale = 0.5, moss = 0.5, rough = 0.01, seed = 1 }) {
  const near = m.level > 2, pts = near ? line.flatMap((p, i) => { const q = line[i + 1]; if (!q) return [p]; const n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.07)); return Array.from({ length: n }, (_, k) => [p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n]); }) : line, cols = near ? 240 : m.level > 1 ? 48 : m.level > 0.5 ? 20 : 14, rows = pts.length - 1, r = Math.max(...line.map((p) => p[0])), lie = (t) => { const k = t * stones, i = Math.floor(k); return [i, Math.min(k - i, 1 - k + i)]; };
  const at = (i, j) => { const t = (j % cols) / cols, [n, e] = lie(t), a = t * 2 * Math.PI, w = near ? rough * (2 * noise(t * 60, i * 0.8, seed) - 1 + chance(n * 3.1 + seed)) - (e < 0.02 ? 0.012 : 0) : 0; return [(pts[i][0] + w) * Math.cos(a), (pts[i][0] + w) * Math.sin(a), pts[i][1] + w * 0.5]; };
  const dye = (i, j) => { if (!near) return mix3(mix3(color, LICHENS.moss, moss * 0.3), LICHENS.pale, pale * 0.3); const t = (j % cols) / cols, a = t * 2 * Math.PI * r, s = i * 0.07, [n, e] = lie(t), k = (w, q) => noise(a / w, s / w + 3, q) * 0.6 + noise(a / (w * 0.35), s / (w * 0.35) + 3, q + 1) * 0.4, up = i / rows; return mix3(mix3(color.map((v) => v * (0.86 + 0.28 * chance(n * 5.3 + seed)) * (e < 0.02 ? 0.72 : 1)), LICHENS.moss, clamp((k(0.3, 4) - 0.8 + 0.7 * moss * (0.5 + up)) * 5) * 0.75), LICHENS.pale, clamp((k(0.16, 9) - 0.82 + 0.6 * pale) * 7) * 0.6); };
  const f = new Frame(x, z, 1, 0); sheet(m, f, rows, cols, at, dye, { round: true, from: [0, 0, line[0][1] - 1], layer: LAYER.concrete, uv: (p, k) => [((k % cols) / cols) * 2 * Math.PI * r, Math.floor(k / cols) * 0.07] });
}
const mix3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), clamp = (t) => Math.min(1, Math.max(0, t));

// Stone rollers set in a round wall under what it carries: n of them, the first at the angle `from`, each r thick, standing out from `a` to `b` from the middle at height y.
export function corbelRing(m, { x, z, n, from = 0, a, b, y, r = 0.12, look, square = 0.4 }) {
  if (m.level < 1) return; const sides = m.level > 2 ? 14 : m.level > 1 ? 8 : 4;
  for (let i = 0; i < n; i++) { const f = roundFace(x, z, 0, from + (360 * i) / n), own = { ...look, color: look.color.map((v) => v * (0.85 + 0.3 * chance(i * 3.3))) }, p = (k, o, w = 1) => { const t = ((k + 0.5) / sides) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), e = 2 + 6 * square, l = (Math.abs(c) ** e + Math.abs(s) ** e) ** (-1 / e); return [c * l * r * 0.9 * w, o, y + s * l * r * w]; }, edge = Math.min(0.025, r * 0.2);
    for (let k = 0; k < sides; k++) { const t = ((k + 1) / sides) * 2 * Math.PI, out = [Math.cos(t), 0, Math.sin(t)]; m.flat(f, [p(k, a), p(k + 1, a), p(k + 1, b - edge), p(k, b - edge)], out, own); if (m.level > 2) m.flat(f, [p(k, b - edge), p(k + 1, b - edge), p(k + 1, b, 0.84), p(k, b, 0.84)], [out[0], 1, out[2]], own); } m.flat(f, Array.from({ length: sides }, (_, k) => p(k, m.level > 2 ? b : b - edge, m.level > 2 ? 0.84 : 1)), [0, 1, 0], own); }
}

// Slates laid in rings on a cone, more of them in each ring going down: line [[radius, y], ...] from its top to its eave (a little hollow, if it has a middle point); fleck: how many carry pale lichen.
export function slateRings(m, { x, z, line, gauge = 0.1, wide = 0.14, slate = [0x5b5a56, 0x66635f, 0x525255, 0x6d6a64], growth = [0xb0b0a5, 0x8b8a7d], fleck = 0.34, thick = 0.014, seed = 1 }) {
  const P = (r, a, y) => [x + r * Math.cos(a), y, z + r * Math.sin(a)], S = slate.map((h) => of('concrete', h).color), G = growth.map((h) => of('concrete', h).color), long = line.slice(1).map((p, i) => Math.hypot(p[0] - line[i][0], p[1] - line[i][1])), run = long.reduce((a, b) => a + b), on = (v) => { let i = 0; while (i < long.length - 1 && v > long[i]) v -= long[i++]; const t = v / long[i], a = line[i], b = line[i + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const near = m.level > 2, rows = near ? Math.round(run / gauge) : m.level > 1 ? 3 : 1, mean = mix3(S.reduce((t, c) => t.map((v, i) => v + c[i] / S.length), [0, 0, 0]), G[0], fleck * 0.35);
  for (let j = 0; j < rows; j++) {
    const [r0, y0] = on((run * j) / rows), [r1, y1] = on((run * (j + 1)) / rows), n = near ? Math.round((2 * Math.PI * r1) / wide) : m.level > 1 ? 28 : m.level > 0.5 ? 20 : 14, step = (2 * Math.PI) / n, turn = near ? step * 0.5 * (j % 2) + chance(j + seed) * step * 0.2 : 0;
    for (let i = 0; i < n; i++) { const q = (k) => chance(seed + j * 17.3 + i * 3.1 + k * 7.9), a = turn + step * i, b = a + step, e = near ? 0.002 / r1 : 0, h = near ? thick * (0.8 + 0.6 * q(1)) : 0, tone = near ? 0.82 + 0.34 * q(2) : 1, base = near ? S[Math.floor(q(3) * S.length)].map((v) => v * tone) : mean;
      const spot = near && q(4) < fleck, look = { layer: LAYER[near ? 'concrete' : 'slate'], color: spot ? mix3(base, G[Math.floor(q(5) * G.length)], 0.1 + 0.25 * q(6)) : base, whole: true }; m.mesh.poly([P(r0, a, y0 + 0.003), P(r0, b, y0 + 0.003), P(r1, b - e, y1 + h), P(r1, a + e, y1 + h)], look); if (near) m.mesh.poly([P(r1, a + e, y1 + h), P(r1, b - e, y1 + h), P(r1, b - e, y1 - 0.004), P(r1, a + e, y1 - 0.004)], { ...look, color: base.map((v) => v * 0.5) });
      if (near) for (let e2 = 0; e2 < 3; e2++) { const g = (k) => q(k + 20 + e2 * 9); if (g(1) > fleck * 1.6) continue; const c = a + step * (0.1 + 0.7 * g(2)), w = step * (0.06 + 0.16 * g(3)), t = 0.1 + 0.5 * g(4), k = (s) => [r0 + (r1 - r0) * s, y0 + (y1 - y0) * s + h * s + 0.004], [p, u] = k(t), [d, v] = k(t + 0.15 + 0.25 * g(5)); m.mesh.poly([P(p, c, u), P(p, c + w, u), P(d, c + w * 1.2, v), P(d, c - w * 0.2, v)], { ...look, color: G[e2 % G.length] }); } }
  }
}

// A pier of the same big stones standing out from a round wall like a fin, to carry a roof: half as wide as `half` twice, from the wall to `deep`, its top a slope from `top[0]` at the wall to `top[1]` at its face. joints: the heights of its courses, from above down. f: its roundFace at the wall.
export function stoneFin(m, f, { half, deep, foot, top, joints, tones, mortar, pale = 0.2, pits = 0.35, cell = 0.09, look = of('coursed', 0x8f8a7b), seed = 1 }) {
  const near = m.level > 1, e = near ? 0.012 : 0, skin = near ? mortar : look, at = (o) => top[0] + ((top[1] - top[0]) * o) / deep, R = f.across(half - e, 0, 1), L = f.across(-half + e, 0, -1), q = (k) => chance(seed + k * 3.7);
  m.flat(f, [[-half + e, deep - e, foot], [half - e, deep - e, foot], [half - e, deep - e, at(deep)], [-half + e, deep - e, at(deep)]], [0, 1, 0], { ...skin, whole: true }); for (const s of [-1, 1]) m.flat(f, [[s * (half - e), 0, foot], [s * (half - e), deep - e, foot], [s * (half - e), deep - e, at(deep)], [s * (half - e), 0, at(0)]], [s, 0, 0], { ...skin, whole: true }); if (!near) return;
  const ys = [Math.max(...top), ...joints, foot]; let n = seed; const lay = (g, a, b, c, d, cap) => { n += 1.37; if (b - a < 0.06) return; hewn(m, g, blunt(a + 0.008, b - 0.008, c + 0.006, d - 0.006, n, 0.7), { color: tones[Math.floor(chance(n * 2.1) * tones.length)].map((v) => v * (0.88 + 0.24 * chance(n * 3.3))) }, { seed: n, out: 0.012 + 0.008 * chance(n), pale: pale * 2 * chance(n * 1.9), cell, pits, cap }); };
  for (let k = 1; k < ys.length; k++) { const c = ys[k], d = ys[k - 1], split = q(k) < 0.45 ? (q(k + 20) - 0.5) * half : null, F = { at: (u, o, y) => f.at(u, deep - e + o, y), t: f.t, n: f.n }, cap = () => at(deep) - 0.01;
    if (c < at(deep) - 0.05) { if (split === null) lay(F, -half, half, c, d, cap); else { lay(F, -half, split, c, d, cap); lay(F, split, half, c, d, cap); } }
    for (const [g, s] of [[R, -1], [L, 1]]) { const len = k % 2 ? 0.34 + 0.2 * q(k + 30) : 0.55 + 0.2 * q(k + 40), cuts = [0, deep - len, deep]; if (cuts[1] > 0.5) cuts.splice(1, 0, cuts[1] * (0.4 + 0.2 * q(k + 50))); for (let i = 1; i < cuts.length; i++) lay(g, Math.min(s * cuts[i - 1], s * cuts[i]), Math.max(s * cuts[i - 1], s * cuts[i]), c, d, (u) => at(s * u) - 0.01); } }
}

// A piece of a ring, flat on top: a bench's seat, a step, a slab of paving. From r0 to r1 from the middle, between two angles (degrees), from y0 to y1.
export function ringSlab(m, { x, z, r0, r1, a0, a1, y0, y1, look, under = false, step = 8 }) {
  const n = Math.max(1, Math.ceil((a1 - a0) / (m.level > 1 ? step : step * 2.5))), P = (r, d, y) => [x + r * Math.cos(d * RAD), y, z + r * Math.sin(d * RAD)];
  for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n; m.mesh.poly([P(r0, a, y1), P(r0, b, y1), P(r1, b, y1), P(r1, a, y1)], { ...look, whole: true }); m.mesh.poly([P(r1, a, y1), P(r1, b, y1), P(r1, b, y0), P(r1, a, y0)], look); if (under) m.mesh.poly([P(r0, b, y0), P(r0, a, y0), P(r1, a, y0), P(r1, b, y0)], look); }
  for (const [d, s] of [[a0, 1], [a1, -1]]) { const q = [P(r0, d, y0), P(r0, d, y1), P(r1, d, y1), P(r1, d, y0)]; m.mesh.poly(s > 0 ? q : q.reverse(), look); }
}

// The white cabin of a camera obscura on a roof: a square box with a thin dark edge and a very low pointed lid, the lens's hood on top. f: its middle; wide: along each side; y0 its floor, y1 under its lid, peak the lid's point.
export function obscuraCabin(m, f, { wide, y0, y1, peak, wall = of('render', 0xe9e9e4), lid = gloss(0x3a3d40, 'black'), over = 0.12 }) {
  const h = wide / 2, e = h + over, t = y1 + 0.1; m.box(f, -h, h, -h, h, y0, y1, wall, { back: true }); m.box(f, -e, e, -e, e, y1, t, lid, { under: true, back: true });
  for (const [a, b, out] of [[[-e, e], [e, e], [0, 1, 2]], [[e, e], [e, -e], [1, 0, 2]], [[e, -e], [-e, -e], [0, -1, 2]], [[-e, -e], [-e, e], [-1, 0, 2]]]) m.flat(f, [[...a, t], [...b, t], [0, 0, peak]], out, lid);
  if (m.level > 1) { m.box(f, -0.12, 0.12, -0.12, 0.12, peak - 0.06, peak + 0.14, lid, { back: true }); for (const s of [-1, 1]) for (const g of [f, f.back()]) block(m, g, s * h - 0.03, s * h + 0.03, h - 0.03, h + 0.015, y0, y1, wall, { c: 0.005 }); }
}

const GRP = gloss(0xeeefec), GRP_SEAM = of('render', 0xb9bcbb), DOME_BAND = gloss(0x1d1f21, 'black', 190);
// A small white observatory of glass fibre (St Martin's, P1440): a drum with flat door panels, a black band, and a dome that turns on it with its shutter shut, a raised strip from the rim up over the top. r: the dome's radius; wall: how high the drum is; slit: the way the shutter looks, [dx, dz]; wide: the shutter's width;
// panels: the angles (degrees, 0 east, 90 south) at which its panels have their middle.
export function domedObservatory(m, x, z, y, { r = 1.13, wall = 1.3, slit = [0, 1], wide = 0.8, panels = [], look = GRP } = {}) {
  const near = m.level > 2, fine = m.level > 1, sides = near ? 48 : fine ? 20 : 9, D = r * 0.965, n = near ? 14 : fine ? 6 : 3, foot = y + wall, lip = 0.1;
  glossy(m, look, () => { m.mesh.lathe({ x, z, sides, rings: [[D, y - 0.2], [D, foot]], ...look }); m.mesh.lathe({ x, z, sides, rings: [[r, foot + 0.05], [r, foot + lip]], ...look }); });
  glossy(m, look, () => m.mesh.lathe({ x, z, sides, rings: Array.from({ length: n + 1 }, (_, i) => { const a = (1.5708 * i) / n; return [Math.max(0.004, r * Math.cos(a)), foot + lip + r * Math.sin(a)]; }), ...look }), [x, foot + lip, z]);
  if (!fine) return; m.mesh.lathe({ x, z, sides, rings: [[D, foot - 0.005], [r + 0.012, foot - 0.005], [r + 0.012, foot + 0.058], [r - 0.01, foot + 0.058]], ...DOME_BAND });
  const l = Math.hypot(...slit), d = slit.map((v) => v / l), h = wide / 2, up = 0.055, k = near ? 20 : 7, last = 1.5708 + 0.42, at = (i, s, out) => { const a = (last * i) / k, q = Math.sqrt(r * r - s * s) + out; return [x + d[0] * q * Math.cos(a) - d[1] * s, foot + lip + q * Math.sin(a), z + d[1] * q * Math.cos(a) + d[0] * s]; }, c = [x, foot + lip, z], across = near ? 5 : 2;
  for (let i = 0; i < k; i++) { for (let j = 0; j < across; j++) { const s = -h + (wide * j) / across, t = s + wide / across; patch(m, [at(i, s, up), at(i, t, up), at(i + 1, t, up), at(i + 1, s, up)], c, look); } for (const s of [-h, h]) side(m, [at(i, s, -0.03), at(i, s, up), at(i + 1, s, up), at(i + 1, s, -0.03)], [-d[1] * s, 0, d[0] * s], look); }
  for (const i of [0, k]) { const e = [at(i, -h, -0.03), at(i, h, -0.03), at(i, h, up), at(i, -h, up)]; side(m, e, i ? [-d[0], -0.4, -d[1]] : [0, -1, 0], look); }
  const face = new Frame(x, z, -d[1], d[0]), turn = face.n[0] * d[0] + face.n[1] * d[1] > 0 ? face : face.back(0, 0); for (const s of [-h, h]) m.box(turn, s - 0.012, s + 0.012, Math.sqrt(r * r - h * h) - 0.03, r + up, foot + 0.06, foot + lip + 0.02, look, { back: true });
  m.flat(turn, [[-h, r + up - 0.012, foot + 0.07], [h, r + up - 0.012, foot + 0.07], [h, r + up - 0.012, foot + lip + 0.3], [-h, r + up - 0.012, foot + lip + 0.3]], [0, 1, 0], look); if (!near) return;
  m.mesh.bar(turn.at(-h, r + up, foot + lip + 0.3), turn.at(h, r + up, foot + lip + 0.3), 0.006, GRP_SEAM, 4); m.mesh.lathe({ ...(([a, , b]) => ({ x: a, z: b }))(turn.at(0, r + up + 0.03, 0)), sides: 8, rings: [[0.004, foot + 0.42], [0.022, foot + 0.44], [0.022, foot + 0.47], [0.004, foot + 0.49]], ...DOME_BAND });
  const ring = (a, yy, o) => [x + (D + o) * Math.cos(a), yy, z + (D + o) * Math.sin(a)]; for (const deg of panels) { const a = deg * RAD, w = 0.3, o = 0.012; for (let i = 0; i < 6; i++) { const p = a - w + (2 * w * i) / 6, q = p + (2 * w) / 6; patch(m, [ring(p, y + 0.1, o), ring(q, y + 0.1, o), ring(q, foot - 0.06, o), ring(p, foot - 0.06, o)], [x, y + 0.6, z], look); for (const b of [y + 0.1, foot - 0.06]) m.mesh.bar(ring(p, b, o), ring(q, b, o), 0.009, look, 5); } for (const b of [a - w, a + w]) m.mesh.bar(ring(b, y + 0.1, o), ring(b, foot - 0.06, o), 0.009, look, 5); m.mesh.bar(ring(a + w + 0.45, y, 0.001), ring(a + w + 0.45, foot, 0.001), 0.006, GRP_SEAM, 4); }
}
// What `lathe` turns, with the gloss its paint has; about: the middle of a ball, whose skin is then lit as one smooth sheet.
const glossy = (m, look, draw, about) => { const M = m.mesh, k = M.kind.length, v = M.position.length; draw(); for (let i = k; i < M.kind.length; i += 4) { M.kind[i + 1] = look.open ?? 0; M.kind[i + 3] = look.door ?? 0; } if (about) for (let i = v; i < M.position.length; i += 3) { const d = about.map((c, j) => M.position[i + j] - c), l = Math.hypot(...d) || 1; d.forEach((q, j) => { M.normal[i + j] = q / l; }); } };
const side = (m, p, way, look) => m.flat(FLAT, p.map(([a, b, c]) => [a, c, b]), [way[0], way[2], way[1]], look);
const patch = (m, p, c, look) => { const g = p.reduce((t, v) => t.map((w, i) => w + v[i] / p.length), [0, 0, 0]); side(m, p, g.map((v, i) => v - c[i]), look); };
const FLAT = new Frame(0, 0, 1, 0);
