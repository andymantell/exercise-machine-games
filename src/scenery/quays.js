// The quays and slips: decks traced off the LiDAR (tools/scenery/quays.py) on walls of granite or concrete that go
// down past the seabed, weeded as far up as the tide wets them, with their parapets, rails and fender piles.
import { Earcut } from 'three/src/extras/Earcut.js';
import { lin } from './buildings.js';
import { LAYER } from './textures.js';

const FOOT = -5.5, HIGH = 2.5; // m: below any seabed beside a quay; high water of a spring tide
const DARK = { layer: LAYER.boards, color: lin(0x3a332b) }, IRON = { layer: LAYER.render, color: lin(0x17181a) }, WHITE = { layer: LAYER.render, color: lin(0xe9e7df) };
const WALL = { granite: { layer: LAYER.squared, color: lin(0xb3a78f) }, concrete: { layer: LAYER.concrete, color: lin(0xb5ab92) } };
const DECK = { granite: { layer: LAYER.concrete, color: lin(0xb0a899) }, concrete: { layer: LAYER.concrete, color: lin(0xb9b4a7) } };
const WEED = lin(0x3d3823), STAIN = lin(0x615b4d);

// A number from 0 to 1 for a place, the same for every piece of wall that meets there.
const patch = (x, z) => { const s = Math.sin(Math.round(x * 2) * 12.9898 + Math.round(z * 2) * 78.233) * 43758.5453; return s - Math.floor(s); };
const RUST = lin(0x9a7446);
// Stone by its height above the tide: weed, then a dark stain, then clean, each reaching higher in some places than others, with a little rust.
// clear: how many metres lower the tide's marks lie, on a slip kept clean by wheels and feet.
const tidal = (dry, runs = 0, clear = 0) => ([x, h, z]) => {
  const p = patch(x, z), q = patch(z + 40, x), y = h + clear + (p - 0.5) * 0.9 * runs;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.min(1, Math.max(0, t)));
  return y < 1.3 ? mix(WEED, STAIN, (y - 0.7) / 0.6) : mix(STAIN, mix(dry, RUST, runs * (q > 0.8 ? 0.5 : 0.12 * p)).map((v) => v * (1 - 0.3 * runs * q)), (y - 1.3) / (HIGH - 1.3));
};
const BANDS = [FOOT, 0.7, 1.3, HIGH];
const GROOVE = { wide: 0.036, deep: 0.011, color: lin(0xab8f68) }; // sand and rust lie in them

export const quaysOf = (file, year) => file.quays.filter((q) => year >= (q.since ?? 0) && year < (q.to ?? 9999));

// The part of a flat shape where f, which changes evenly over it, is not below 0.
function cut(shape, f) {
  const out = [];
  shape.forEach((a, i) => {
    const b = shape[(i + 1) % shape.length], u = f(a), v = f(b);
    if (u >= 0) out.push(a);
    if (u >= 0 !== v >= 0) out.push(a.map((w, k) => w + ((b[k] - w) * u) / (u - v)));
  });
  return out;
}

// One triangle of a deck with grooves cast across it for grip, slanting one way as far as `turn` along it and the other way after.
function ribbed(m, tri, { ribs, ring }, top, low) {
  const [x0, z0, x1, z1] = ribs.along, L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L, { apart, turn } = ribs, s = (p) => (p[0] - x0) * dx + (p[2] - z0) * dz, t = (p) => (p[2] - z0) * dx - (p[0] - x0) * dz;
  const rim = (p) => ring.some(([ax, az], i) => { const [bx, bz] = ring[(i + 1) % ring.length], l = Math.hypot(bx - ax, bz - az); return Math.abs(((p[0] - ax) * (bz - az) - (p[2] - az) * (bx - ax)) / l) < 0.004; });
  ribs.slant.forEach((deg, half) => {
    const k = Math.tan((deg * Math.PI) / 180), w = (p) => s(p) - k * t(p), part = cut(tri, (p) => (half ? s(p) - turn : turn - s(p))); if (part.length < 3) return;
    const all = part.map(w), from = Math.floor(Math.min(...all) / apart), to = Math.ceil(Math.max(...all) / apart);
    for (let i = from; i < to; i++) {
      const lo = i * apart, mid = lo + apart - GROOVE.wide, hi = lo + apart, slab = (a, b) => cut(cut(part, (p) => w(p) - a), (p) => b - w(p)), rib = slab(lo, mid), dip = slab(mid, hi);
      if (rib.length > 2) m.poly(rib, top);
      if (dip.length < 3) continue;
      const sunk = dip.map(([x, y, z]) => [x, y - GROOVE.deep, z]); m.poly(sunk, low);
      dip.forEach((a, j) => { const n = (j + 1) % dip.length, b = dip[n], at = [mid, hi].find((v) => Math.abs(w(a) - v) < 1e-3 && Math.abs(w(b) - v) < 1e-3); if (at !== undefined || (rim(a) && rim(b))) m.poly([a, b, sunk[n], sunk[j]], low); }); // its sides, facing in
    }
  });
}

// Lower Town Quay's cast walls have stains too fine for a colour at each corner, so a painted skin (tools/scenery/quay_wall.py) lies a few millimetres off them on both sides.
// Returns the triangles of it: { position, normal, uv }, or nothing for a quay without one.
export function skin(q) {
  if (!q.irons) return null;
  const n = q.ring.length, way = Math.sign(q.ring.reduce((s, p, i) => { const r = q.ring[(i + 1) % n]; return s + p[0] * r[1] - r[0] * p[1]; }, 0)), [x0, z0, x1, z1] = q.ribs.along, l = Math.hypot(x1 - x0, z1 - z0), out = { position: [], normal: [], uv: [] };
  const along = (x, z) => ((x - x0) * (x1 - x0) + (z - z0) * (z1 - z0)) / l, side = (i) => { const a = q.ring[i], b = q.ring[i + 1], k = Math.hypot(b[0] - a[0], b[1] - a[1]); return [((b[1] - a[1]) / k) * way, (-(b[0] - a[0]) / k) * way]; };
  for (const [from, to] of [[0, 7], [n - 8, n - 1]]) for (let i = from; i < to; i++) {
    const a = q.ring[i], b = q.ring[i + 1], [ox, oz] = side(i), us = [0, 1]; const sa = along(a[0], a[1]), sb = along(b[0], b[1]);
    if (from === 0) for (const s of q.irons) for (const g of [-NOTCH.half, NOTCH.half]) { const u = (s + g - sa) / (sb - sa); if (u > 0 && u < 1) us.push(u); }
    us.sort((p, r) => p - r);
    for (let k = 1; k < us.length; k++) {
      const mid = sa + ((sb - sa) * (us[k] + us[k - 1])) / 2, bite = from === 0 && q.irons.some((s) => Math.abs(s - mid) < NOTCH.half) ? NOTCH.deep : 0;
      const at = (u, d) => { const k2 = d * 0.03 + 0.008; return [[a[0] + (b[0] - a[0]) * u + ox * k2, a[2] + (b[2] - a[2]) * u - d, a[1] + (b[1] - a[1]) * u + oz * k2], [(sa + (sb - sa) * u) / 76, 1 - d / 3.6]]; }, c = [at(us[k - 1], 3.6), at(us[k], 3.6), at(us[k], bite), at(us[k - 1], bite)];
      for (const j of way > 0 ? [2, 1, 0, 3, 2, 0] : [0, 1, 2, 0, 2, 3]) { out.position.push(...c[j][0]); out.normal.push(ox, 0.03, oz); out.uv.push(...c[j][1]); }
    }
  }
  return out;
}

// The irons there: bent bars let into little cutouts in the quay's edge, open to the side, red with rust (P859, and Andy).
const NOTCH = { deep: 0.15, half: 0.24, plan: [[-0.24, -0.05], [-0.23, 0.13], [-0.1, 0.24], [0.09, 0.27], [0.21, 0.18], [0.24, -0.05]] }; // m along the edge, and in from it

// What is left of a flat shape outside another that has no hollows, seen from above.
function without(shape, hole) {
  const left = []; let rest = shape;
  hole.forEach(([ax, az], i) => { if (rest.length < 3) return; const [bx, bz] = hole[(i + 1) % hole.length], f = (p) => (p[0] - ax) * (bz - az) - (p[2] - az) * (bx - ax), off = cut(rest, f); if (off.length > 2) left.push(off); rest = cut(rest, (p) => -f(p)); });
  return left;
}

function addQuay(m, q) {
  const n = q.ring.length, paint = (look, c) => (c ? { ...look, color: lin(c) } : look), wall = paint(WALL[q.walls], q.colour), deck = paint(DECK[q.walls], q.deck ?? q.colour), clear = q.clear ?? 0, tint = tidal(wall.color, 1, clear * 0.6), bands = BANDS.map((b, i) => (i ? b - clear * 0.6 : b)), iron = q.galvanised ? GALVANISED : IRON;
  const area = q.ring.reduce((s, p, i) => { const r = q.ring[(i + 1) % n]; return s + p[0] * r[1] - r[0] * p[1]; }, 0), way = Math.sign(area);
  const inner = q.inner ?? [], flat = [...q.ring, ...inner].flatMap(([x, z]) => [x, z]), top = tidal(deck.color, clear ? 0.35 : 0, clear), low = tidal(GROOVE.color, 0, clear + 1);
  const P = (i) => { const [x, z, y] = q.ring[i] ?? inner[i - n]; return [x, y, z]; };
  const along = q.ribs && ((x, z) => { const [x0, z0, x1, z1] = q.ribs.along, l = Math.hypot(x1 - x0, z1 - z0); return ((x - x0) * (x1 - x0) + (z - z0) * (z1 - z0)) / l; }), edge = q.irons && q.ring.slice(0, n / 2).map(([x, z, y]) => [along(x, z), y]);
  const topAt = (s) => { let i = 1; while (i < edge.length - 1 && edge[i][0] < s) i++; const [a, b] = [edge[i - 1], edge[i]]; return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]); };
  const notches = (q.irons ?? []).map((s) => {
    const i = Math.max(1, edge.findIndex((e) => e[0] > s)) - 1, [ax, az] = q.ring[i], [bx, bz] = q.ring[i + 1], l = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / l, dz = (bz - az) / l, u = ((s - edge[i][0]) / (edge[i + 1][0] - edge[i][0])) * l, at = (g, w) => [ax + dx * (u + g) - dz * way * w, az + dz * (u + g) + dx * way * w];
    return { i, u, at, y: topAt(s), hole: NOTCH.plan.map(([g, w]) => at(g, w)) };
  });
  // A slip is flat from side to side, so its two edges are joined point by point; ears cut anyhow would crease it, by up to 9 cm on the Flying Boat slip.
  const across = (q.ribs || q.across) && Array.from({ length: n / 2 - 1 }, (_, i) => [i, i + 1, n - 2 - i, i, n - 2 - i, n - 1 - i]).flat();
  for (let t = across ?? Earcut.triangulate(flat, inner.map((_, i) => n + i)), i = 0; i < t.length; i += 3) {
    const [a, b, c] = [P(t[i]), P(t[i + 1]), P(t[i + 2])], up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0;
    const flatTop = up ? [a, b, c] : [a, c, b], look = { ...deck, color: top, uv: (p) => [p[0], p[2]] };
    if (!q.ribs) { m.poly(flatTop, look); continue; }
    let parts = [flatTop]; for (const { hole } of notches) parts = parts.flatMap((p) => (hole.some(([x, z]) => x > Math.min(...p.map((c) => c[0])) - 0.5 && x < Math.max(...p.map((c) => c[0])) + 0.5) ? without(p, hole) : [p]));
    for (const p of parts) ribbed(m, p, q, look, { ...look, color: low });
  }
  for (let i = 0; i < n; i++) {
    if (q.drawn?.includes(i)) continue; // its wall has a shape of its own, in a file of its own (made/quayseawall.js)
    const a = P(i), b = P((i + 1) % n), L = Math.hypot(b[0] - a[0], b[2] - a[2]), dx = (b[0] - a[0]) / L, dz = (b[2] - a[2]) / L, ox = dz * way, oz = -dx * way; // outwards
    const upright = q.upright?.includes(i); // its stones stand on end, as the old quay's do (P1161)
    const slope = (j) => (q.batter?.includes((j + n) % n) ? 0.3 : 0.03), lean = slope(i);
    const out = (j) => { const p = P((j + n) % n), r = P((j + 1) % n), l = Math.hypot(r[0] - p[0], r[2] - p[2]); return [((r[2] - p[2]) / l) * way, (-(r[0] - p[0]) / l) * way]; };
    const mitre = (j) => { const o = out(j), k = 1 + o[0] * ox + o[1] * oz; return slope(j) !== lean || k < 0.4 ? [ox, oz] : [(ox + o[0]) / k, (oz + o[1]) / k]; }, m0 = mitre(i - 1), m1 = mitre(i + 1); // faces that lean out as they go down still meet at a corner
    const at = (p, y) => { const k = (p[1] - y) * lean, t = ((p[0] - a[0]) * dx + (p[2] - a[2]) * dz) / L; return [p[0] + (m0[0] + (m1[0] - m0[0]) * t) * k, y, p[2] + (m0[1] + (m1[1] - m0[1]) * t) * k]; };
    const face = (p0, p1, y0a, y1a, y0b, y1b, color = tint) => { const q4 = [at(p0, y0a), at(p1, y0b), at(p1, y1b), at(p0, y1a)]; m.poly(way > 0 ? q4.reverse() : q4, { ...wall, color, uv: upright ? (p) => [p[1], (p[0] - a[0]) * dx + (p[2] - a[2]) * dz] : (p) => [(p[0] - a[0]) * dx + (p[2] - a[2]) * dz, p[1]] }); };
    const mine = notches.filter((k) => k.i === i);
    if (mine.length) { // under the skin: plain, but for the cutouts
      const us = [0, L, ...mine.flatMap(({ u }) => [u - NOTCH.half, u + NOTCH.half])].filter((u) => u >= 0 && u <= L).sort((p, r) => p - r), on = (u) => a.map((v, c) => v + ((b[c] - v) * u) / L);
      for (let c = 1; c < us.length; c++) { if (us[c] - us[c - 1] < 0.004) continue; const p = on(us[c - 1]), r = on(us[c]), bite = mine.some(({ u }) => Math.abs((us[c] + us[c - 1]) / 2 - u) < NOTCH.half) ? NOTCH.deep : 0; face(p, r, FOOT, p[1] - bite, FOOT, r[1] - bite); }
    } else for (let k = 0; k < bands.length; k++) {
      const lo = bands[k], hi = bands[k + 1] ?? 99;
      if (lo >= Math.max(a[1], b[1])) continue;
      const cuts = Math.max(1, Math.round(L / 1.6)), on = (u) => a.map((v, c) => v + (b[c] - v) * u); // short pieces, so that the stains vary along it; the same ones at every height, or a slip that runs down through a band parts from its wall
      for (let c = 0; c < cuts; c++) { const p = on(c / cuts), r = on((c + 1) / cuts); face(p, r, Math.min(lo, p[1]), Math.min(hi, p[1]), Math.min(lo, r[1]), Math.min(hi, r[1])); }
    }
    const mid = (u, off, y) => [a[0] + dx * u - ox * off, a[1] + (b[1] - a[1]) * (u / L) + y, a[2] + dz * u - oz * off];
    if (q.parapet?.includes(i)) for (let s = 0, k = Math.max(1, Math.round(L / 6)); s < k; s++) {
      const c = mid(((s + 0.5) * L) / k, 0.35, 0);
      m.box({ x: c[0], z: c[2], a: Math.atan2(dz, dx), l: L / k + 0.05, w: 0.7, y0: c[1] - 0.4, y1: c[1] + 1.15, ...wall });
    }
    if (q.rail?.includes(i)) for (let s = 0, k = Math.max(1, Math.round(L / 2.4)); s < k; s++) {
      const u = (s * L) / k, w = ((s + 1) * L) / k;
      m.bar(mid(u, 0.25, 0), mid(u, 0.25, 1.05), 0.04, iron, 6);
      for (const h of [0.55, 1.05]) m.bar(mid(u, 0.25, h), mid(w, 0.25, h), 0.03, iron, 5);
    }
    if (q.piles?.includes(i)) for (let u = 1.5; u < L; u += 3.2) {
      const c = mid(u, -0.2, 0);
      m.box({ x: c[0], z: c[2], a: Math.atan2(dz, dx), l: 0.36, w: 0.34, y0: FOOT, y1: c[1] + 0.25, ...DARK });
    }
  }
  for (const { at, y, hole } of notches) {
    const rust = { ...wall, uv: (p) => [p[0] + p[1], p[2]] }, floor = NOTCH.plan.map(([g, w]) => at(g, Math.max(0.002, w))).map(([x, z]) => [x, y - NOTCH.deep, z]), up = (f) => { const [a, b, c] = f; return (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0 ? f : [...f].reverse(); }, mid = at(0, 0.1);
    m.poly(up(floor), { ...rust, color: lin(0x6b4430) });
    for (let k = 0; k + 1 < hole.length; k++) { const [a, b] = [hole[k], hole[k + 1]], f = [[a[0], y - NOTCH.deep, a[1]], [b[0], y - NOTCH.deep, b[1]], [b[0], y + 0.03, b[1]], [a[0], y + 0.03, a[1]]], turned = (b[0] - a[0]) * (mid[1] - a[1]) - (b[1] - a[1]) * (mid[0] - a[0]); m.poly((turned > 0 ? f : f.reverse()).map(([x, h, z]) => [x, Math.min(h, topAt(along(x, z))), z]), { ...rust, color: lin(0x8c6547) }); }
    const bar = (k) => { const u = (k / 12) * Math.PI, [x, z] = at(0.075 * Math.cos(u), 0.09 + 0.02 * Math.sin(u)); return [x, y - NOTCH.deep + (k === 0 || k === 12 ? 0 : 0.13 + 0.085 * Math.sin(u)), z]; }; for (let k = 0; k < 12; k++) m.bar(bar(k), bar(k + 1), 0.019, { ...IRON, color: lin(0x3b2a22) }, 6);
  }
}

// What stands on St Mary's Quay: lamps, bollards, and the freight on its head. Their number and places are by eye.
function stMarysFittings(m, year) {
  const y = 4.1, ux = 0.6, uz = -0.8, at = (u, v) => [228.6 + ux * u - 0.8 * v, -904.2 + uz * u - 0.6 * v]; // u along the harbour face, v in from it
  const end = year < 2015 ? 74 : 98;
  for (let u = 6; u < end; u += 14) { const [x, z] = at(u, 1); m.lathe({ x, z, sides: 10, rings: [[0.26, y - 0.3], [0.22, y + 0.45], [0.32, y + 0.55], [0.3, y + 0.7]], ...WHITE }); }
  // lamps, where P1694 has them
  for (const [u, v] of [[20, 3.6], [47, 2.8], [65, 2.5]]) { const [x, z] = at(u, v); m.bar([x, y - 0.5, z], [x, y + 7, z], 0.07, IRON, 6); m.bar([x, y + 7, z], [x + 0.9, y + 7.1, z + 0.5], 0.05, IRON, 4); }
}

// New Grimsby Quay as a photograph from its deck shows it (P162): iron bollards, mooring rings on plates in yellow paint, tyres hung down its side, buoys laid up.
const GALVANISED = { layer: LAYER.render, color: lin(0x7f8a90) }, RUST_ = { layer: LAYER.concrete, color: lin(0x7a5038) }, YELLOW = { layer: LAYER.concrete, color: lin(0xc9a63a) }, RUBBER = { layer: LAYER.render, color: lin(0x1c1d1e) };
function newGrimsbyFittings(m) {
  for (const [x, z, y] of [[-1282.3, -5267.2, 3.37], [-1277.1, -5257.6, 3.35]]) m.lathe({ x, z, sides: 12, rings: [[0.34, y - 0.1], [0.34, y + 0.05], [0.17, y + 0.1], [0.15, y + 0.42], [0.27, y + 0.48], [0.25, y + 0.56], [0.01, y + 0.58]], ...RUST_ });
  for (const [x, z] of [[-1284.2, -5273.3], [-1282.7, -5268.9]]) {
    m.box({ x, z, a: 1.05, l: 0.62, w: 0.4, y0: 3.2, y1: 3.385, ...YELLOW }); m.box({ x, z, a: 1.05, l: 0.42, w: 0.26, y0: 3.2, y1: 3.41, ...GALVANISED });
    for (let i = 0; i < 10; i++) { const p = (k) => { const t = (k / 10) * 6.2832; return [x + 0.12 * Math.cos(t), 3.43, z + 0.12 * Math.sin(t)]; }; m.bar(p(i), p(i + 1), 0.018, GALVANISED, 4); }
  }
  for (const [x, z, r, color] of [[-1276.5, -5248.4, 0.42, 0xc4443a], [-1278, -5250.7, 0.45, 0xb8372f], [-1277.3, -5249.6, 0.32, 0xd9d6cc]]) m.lathe({ x, z, sides: 12, rings: [[0.1, 3.36], [r * 0.8, 3.36 + r * 0.4], [r, 3.36 + r], [r * 0.8, 3.36 + r * 1.6], [0.08, 3.36 + r * 2]], layer: LAYER.render, color: lin(color) });
  for (const [x, z] of [[-1281.6, -5266.3], [-1280.7, -5264.4], [-1277.3, -5257.7]]) for (const y of [2.7, 1.9]) m.lathe({ x: x + 0.25, z: z, sides: 9, rings: [[0.18, y - 0.32], [0.28, y - 0.2], [0.28, y + 0.2], [0.18, y + 0.32]], ...RUBBER });
  const rail = [[-1279.6, 3.35, -5262.2], [-1277.4, 3.35, -5257.9]], at = (t, h) => rail[0].map((v, k) => v + (rail[1][k] - v) * t + (k === 1 ? h : 0)); // at the head of the steps
  for (const t of [0, 0.5, 1]) m.bar(at(t, 0), at(t, 1.05), 0.04, GALVANISED, 6);
  for (const h of [0.55, 1.05]) m.bar(at(0, h), at(1, h), 0.03, GALVANISED, 5);
}

// At the end of Lower Town Quay, a post with two black cones, point to point (P859, P779).
function lowerTownFittings(m) {
  const at = (s, t) => [1456 - 0.9196 * s + 0.3929 * t, -6181.8 - 0.3929 * s - 0.9196 * t];
  const [x, z] = at(71.2, 0.3), y = -1; m.bar([x, y - 0.5, z], [x, y + 6.2, z], 0.045, GALVANISED, 8);
  m.lathe({ x, z, sides: 12, rings: [[0.24, y + 5.35], [0.02, y + 5.8]], ...IRON }); m.lathe({ x, z, sides: 12, rings: [[0.02, y + 5.85], [0.24, y + 6.3], [0.01, y + 6.31]], ...IRON }); m.lathe({ x, z, sides: 12, rings: [[0.01, y + 5.34], [0.24, y + 5.35]], ...IRON });
}

// The lifeboat station's slip at Carn Thomas: how high its deck is, [metres down it from the doors, height] (the laser survey, P458, P459). Its solid part is two quays (quays.py); the rest, here, is a slab on piers to below low water.
// The station's own file (made/marylifeboat.js) adds rails, gangway and the stones close to. u runs down it backwards (0 at the doors), o out from the house's south-west side, as there.
export const SLIP_FRAME = [589.84, -767.93, 0.7039, 0.7103];
const SLIP = [[-0.3, 5.95], [6.5, 5.2], [19.4, 3.58], [31, 2.05], [48, -0.4]];
export const slipDeck = (u) => { let i = 1; while (i < SLIP.length - 1 && -u > SLIP[i][0]) i++; const [[a, p], [b, q]] = [SLIP[i - 1], SLIP[i]]; return p + ((q - p) * (-u - a)) / (b - a); };
function lifeboatSlip(m) {
  const [x, z, tx, tz] = SLIP_FRAME, P = (u, o, y) => [x + tx * u - tz * o, y, z + tz * u + tx * o], look = { ...WALL.concrete, color: tidal(WALL.concrete.color, 1) }, top = { ...DECK.concrete, color: tidal(DECK.concrete.color), uv: (p) => [p[0], p[2]] }, O0 = -5.9, O1 = -1.15, quad = (a, b, c, d, l = look) => m.poly([a, b, c, d], l);
  const deep = (u) => (u > -27.5 ? 0.8 : 0.5), n = 18, at = (i) => -19.4 - (28.6 * i) / n;
  for (let i = 0; i < n; i++) { const u = at(i), v = at(i + 1), a = slipDeck(u), b = slipDeck(v), c = a - deep((u + v) / 2), d = b - deep((u + v) / 2);
    quad(P(u, O0, a), P(u, O1, a), P(v, O1, b), P(v, O0, b), top); quad(P(u, O1, c), P(u, O0, c), P(v, O0, d), P(v, O1, d)); quad(P(u, O1, a), P(u, O1, c), P(v, O1, d), P(v, O1, b)); quad(P(u, O0, c), P(u, O0, a), P(v, O0, b), P(v, O0, d)); }
  quad(P(-48, O0, slipDeck(-48)), P(-48, O1, slipDeck(-48)), P(-48, O1, slipDeck(-48) - 0.5), P(-48, O0, slipDeck(-48) - 0.5));
  for (const u of [-27.2, -34, -40.5, -46.5]) { const p = P(u, (O0 + O1) / 2, 0); m.box({ x: p[0], z: p[2], a: Math.atan2(tz, tx), l: 1.3, w: 4.3, y0: FOOT, y1: slipDeck(u) - 0.45, ...look }); }
}

export function addQuays(cells, quays, year) {
  for (const q of quays) addQuay(cells.at(q.ring[0][0], q.ring[0][1]), q);
  if (quays.some((q) => q.name === "St Mary's Quay")) stMarysFittings(cells.at(225, -903), year);
  if (year >= 1980) newGrimsbyFittings(cells.at(-1280, -5255));
  if (quays.some((q) => q.ribs)) lowerTownFittings(cells.at(1420, -6197));
  if (year >= 1899) lifeboatSlip(cells.at(585, -773));
}
