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
const tidal = (dry, runs = 0) => ([x, h, z]) => {
  const p = patch(x, z), q = patch(z + 40, x), y = h + (p - 0.5) * 0.9 * runs;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.min(1, Math.max(0, t)));
  return y < 1.3 ? mix(WEED, STAIN, (y - 0.7) / 0.6) : mix(STAIN, mix(dry, RUST, runs * (q > 0.8 ? 0.5 : 0.12 * p)).map((v) => v * (1 - 0.3 * runs * q)), (y - 1.3) / (HIGH - 1.3));
};
const BANDS = [FOOT, 0.7, 1.3, HIGH];

export const quaysOf = (file, year) => file.quays.filter((q) => year >= (q.since ?? 0) && year < (q.to ?? 9999));

function addQuay(m, q) {
  const n = q.ring.length, wall = WALL[q.walls], deck = q.deck ? { ...DECK[q.walls], color: lin(q.deck) } : DECK[q.walls], tint = tidal(wall.color, 1), iron = q.galvanised ? GALVANISED : IRON;
  const area = q.ring.reduce((s, p, i) => { const r = q.ring[(i + 1) % n]; return s + p[0] * r[1] - r[0] * p[1]; }, 0), way = Math.sign(area);
  const flat = q.ring.flatMap(([x, z]) => [x, z]), top = tidal(deck.color);
  const P = (i) => { const [x, z, y] = q.ring[i]; return [x, y, z]; };
  for (let t = Earcut.triangulate(flat), i = 0; i < t.length; i += 3) {
    const [a, b, c] = [P(t[i]), P(t[i + 1]), P(t[i + 2])], up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0;
    m.poly(up ? [a, b, c] : [a, c, b], { ...deck, color: top, uv: (p) => [p[0], p[2]] });
  }
  for (let i = 0; i < n; i++) {
    const a = P(i), b = P((i + 1) % n), L = Math.hypot(b[0] - a[0], b[2] - a[2]), dx = (b[0] - a[0]) / L, dz = (b[2] - a[2]) / L, ox = dz * way, oz = -dx * way; // outwards
    const slope = (j) => (q.batter?.includes((j + n) % n) ? 0.3 : 0.03), lean = slope(i);
    const out = (j) => { const p = P((j + n) % n), r = P((j + 1) % n), l = Math.hypot(r[0] - p[0], r[2] - p[2]); return [((r[2] - p[2]) / l) * way, (-(r[0] - p[0]) / l) * way]; };
    const mitre = (j) => { const o = out(j), k = 1 + o[0] * ox + o[1] * oz; return slope(j) !== lean || k < 0.4 ? [ox, oz] : [(ox + o[0]) / k, (oz + o[1]) / k]; }, m0 = mitre(i - 1), m1 = mitre(i + 1); // faces that lean out as they go down still meet at a corner
    const at = (p, y) => { const k = (p[1] - y) * lean, t = ((p[0] - a[0]) * dx + (p[2] - a[2]) * dz) / L; return [p[0] + (m0[0] + (m1[0] - m0[0]) * t) * k, y, p[2] + (m0[1] + (m1[1] - m0[1]) * t) * k]; };
    const face = (p0, p1, y0a, y1a, y0b, y1b) => { const q4 = [at(p0, y0a), at(p1, y0b), at(p1, y1b), at(p0, y1a)]; m.poly(way > 0 ? q4.reverse() : q4, { ...wall, color: tint, uv: (p) => [(p[0] - a[0]) * dx + (p[2] - a[2]) * dz, p[1]] }); };
    for (let k = 0; k < BANDS.length; k++) {
      const lo = BANDS[k], hi = BANDS[k + 1] ?? 99;
      if (lo >= Math.max(a[1], b[1])) continue;
      const cuts = k ? Math.max(1, Math.round(L / 1.6)) : 1, on = (u) => a.map((v, c) => v + (b[c] - v) * u); // short pieces, so that the stains vary along it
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
}

// What stands on St Mary's Quay: lamps, bollards, and the freight on its head. Their number and places are by eye.
function stMarysFittings(m, year) {
  const y = 4.1, ux = 0.6, uz = -0.8, at = (u, v) => [228.6 + ux * u - 0.8 * v, -904.2 + uz * u - 0.6 * v]; // u along the harbour face, v in from it
  const end = year < 2015 ? 74 : 98;
  for (let u = 6; u < end; u += 14) { const [x, z] = at(u, 1); m.lathe({ x, z, sides: 10, rings: [[0.26, y - 0.3], [0.22, y + 0.45], [0.32, y + 0.55], [0.3, y + 0.7]], ...WHITE }); }
  for (let u = 14; u < end; u += 32) { const [x, z] = at(u, 8.5); m.bar([x, y - 0.5, z], [x, y + 7, z], 0.07, IRON, 6); m.bar([x, y + 7, z], [x + 0.9, y + 7.1, z + 0.5], 0.05, IRON, 4); }
  if (year < 1980) return; // steel containers, from about when they came into use: a guess
  const paint = [0x24508c, 0x2a5f9e, 0x24508c, 0x7d2f28, 0x8f9698].map(lin);
  paint.forEach((color, i) => { const [x, z] = at(46 + i * 6.6, 9.2); m.box({ x, z, a: Math.atan2(uz, ux), l: 6.06, w: 2.44, y0: y - 0.3, y1: y + 2.5, layer: LAYER.sheet, color }); });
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

// The lifeboat's slip at Carn Thomas: a ramp on legs from the head of its pier down below low water.
function lifeboatSlip(m) {
  const a = [574.4, 4, -786.8], b = [554.5, -2.4, -806.4], L = Math.hypot(b[0] - a[0], b[2] - a[2]), dx = (b[0] - a[0]) / L, dz = (b[2] - a[2]) / L, w = 2;
  const P = (t, s, y) => [a[0] + dx * t * L - dz * s, a[1] + (b[1] - a[1]) * t + y, a[2] + dz * t * L + dx * s], look = { ...WALL.concrete, color: tidal(WALL.concrete.color) };
  m.poly([P(0, w, 0), P(1, w, 0), P(1, -w, 0), P(0, -w, 0)].reverse(), look);
  m.poly([P(0, w, -0.45), P(1, w, -0.45), P(1, -w, -0.45), P(0, -w, -0.45)], look);
  for (const s of [w, -w]) { const f = [P(0, s, -0.45), P(1, s, -0.45), P(1, s, 0), P(0, s, 0)]; m.poly(s > 0 ? f : f.reverse(), look); m.poly((s > 0 ? f : f).slice().reverse(), look); }
  for (let k = 0; k < 6; k++) for (const s of [-1.6, 1.6]) { const p = P(k / 6 + 0.05, s, -0.3); m.bar([p[0], FOOT, p[2]], p, 0.16, DARK, 6); if (s > 0) m.bar(P(k / 6 + 0.05, -1.6, -1.6), P(k / 6 + 0.05, 1.6, -0.5), 0.08, DARK, 4); }
}

export function addQuays(cells, quays, year) {
  for (const q of quays) addQuay(cells.at(q.ring[0][0], q.ring[0][1]), q);
  if (quays.some((q) => q.name === "St Mary's Quay")) stMarysFittings(cells.at(225, -903), year);
  if (year >= 1980) newGrimsbyFittings(cells.at(-1280, -5255));
  if (year >= 1899) lifeboatSlip(cells.at(585, -773));
}

// The land's own shape of a quay is a ridge of points 2 m apart, so under the real one it is drawn at the height of the beach
// beside it instead: the sand then runs on to the wall with no gap, and never comes through the deck. Returns
// carve(x, z, y, cell): the height to draw the land at.
// A building at the back of a beach asks for the like, with the `floor` its land is to be sunk to: the survey runs the ground up over its foot.
export function carver(quays, heightAt) {
  const near = new Map(), key = (x, z) => (Math.round(x / 2) + 8192) * 16384 + Math.round(z / 2) + 8192;
  for (const { ring, floor } of quays) {
    const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]), R = 7, deck = floor === undefined && deckOf(ring);
    for (let x = Math.floor((Math.min(...xs) - R) / 2) * 2; x <= Math.max(...xs) + R; x += 2) for (let z = Math.floor((Math.min(...zs) - R) / 2) * 2; z <= Math.max(...zs) + R; z += 2) {
      let inside = false, d = 1e9, away;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [ax, az] = ring[j], [bx, bz] = ring[i];
        if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside;
        const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)));
        const ex = x - ax - t * (bx - ax), ez = z - az - t * (bz - az), e = Math.hypot(ex, ez);
        if (e < d) { d = e; away = [ex / (e || 1), ez / (e || 1)]; }
      }
      const n = { d: inside ? 0 : d, away, floor };
      if (inside && deck) { n.beside = [x - away[0] * (d + 4), z - away[1] * (d + 4)]; n.deck = deck(x, z); } // the nearest open ground, past the wall
      if (n.d <= R && !(near.get(key(x, z))?.d < n.d)) near.set(key(x, z), n);
    }
  }
  return (x, z, y, cell) => {
    const n = near.get(key(x, z));
    if (!n) return y;
    if (n.floor !== undefined) {
      if (y < n.floor) return y;
      if (n.d <= (cell > 4 ? cell * 0.75 : 0.3)) return n.floor; // coarse land beside it is sunk too, or it would poke out
    }
    if (n.beside) { // under the deck; where the ground beside is higher than the deck, as far under as that is over, so that it meets the edge
      const under = n.deck - UNDER, g = heightAt(...n.beside);
      return Math.min(y, g <= under ? g : Math.max(under - (g - under), -3));
    }
    return n.d < (cell > 4 ? 7 : 3.9) ? Math.min(y, heightAt(x + n.away[0] * 4, z + n.away[1] * 4)) : y; // the survey's smear at the wall's foot
  };
}

const UNDER = 0.3; // m the land keeps below a deck
// The height of a deck at a place on it.
function deckOf(ring) {
  const t = Earcut.triangulate(ring.flatMap(([x, z]) => [x, z]));
  return (x, z) => {
    for (let i = 0; i < t.length; i += 3) {
      const [a, b, c] = [ring[t[i]], ring[t[i + 1]], ring[t[i + 2]]], D = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
      const u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (z - c[1])) / D, v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (z - c[1])) / D;
      if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) return a[2] * u + b[2] * v + c[2] * (1 - u - v);
    }
    return Math.min(...ring.map((p) => p[2]));
  };
}
