// Builds a gig from her lines, her fittings and her paint. Bow towards +Z, port +X, y = 0 the waterline with her crew
// aboard; node names as docs/conventions.md asks. Everything but the sides, the transom's lettering, the rudder and
// the oars is one mesh coloured by vertex, so a gig is ten draws.
//
// What stands on what, for the parts no source gives a figure for: docs/gigs.md "The model".
import * as THREE from 'three';
import { gigLines, stations, STRAKES, KEEL } from './lines.js';
import { sideTexture, transomTexture, TRANSOM } from './paint.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const OAR = 3.96, INBOARD = 1.05; // m: 13 ft, as clubs give for a racing oar; the inboard share is judged
const FAR = 45; // m, beyond which the ribs, knees and laps are left out

// Triangles with normals and colours, gathered into one geometry.
class Mesher {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.col = new THREE.Color(); }
  paint(hex, shade = 1) { this.col.set(hex).multiplyScalar(shade); return this; }
  vert(p, n, shade = 1) { this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); const c = this.col; this.c.push(c.r * shade, c.g * shade, c.b * shade); return this.p.length / 3 - 1; }
  // A flat four-sided face, its corners anticlockwise from outside.
  quad(a, b, c, d) {
    const n = b.clone().sub(a).cross(d.clone().sub(a));
    if (n.lengthSq() < 1e-14) n.copy(c).sub(b).cross(a.clone().sub(b));
    n.normalize();
    const k = this.vert(a, n); this.vert(b, n); this.vert(c, n); this.vert(d, n);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  // A bar through points, of a width (along `across`) and a depth (along `up`), each a value or a function of 0..1.
  bar(points, across, up, width, depth, { caps = true } = {}) {
    const f = (v, u) => (typeof v === 'function' ? v(u) : v), rings = points.map((p, i) => {
      const u = i / (points.length - 1), a = (Array.isArray(across) ? across[i] : across).clone().multiplyScalar(f(width, u) / 2), b = (Array.isArray(up) ? up[i] : up).clone().multiplyScalar(f(depth, u) / 2);
      return [p.clone().sub(a).sub(b), p.clone().add(a).sub(b), p.clone().add(a).add(b), p.clone().sub(a).add(b)];
    });
    const flip = rings[0][1].clone().sub(rings[0][0]).cross(rings[0][3].clone().sub(rings[0][0])).dot(points[1].clone().sub(points[0])) < 0;
    const q = (a, b, c, d) => (flip ? this.quad(d, c, b, a) : this.quad(a, b, c, d));
    for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < 4; j++) { const k = (j + 1) % 4; q(rings[i][j], rings[i][k], rings[i + 1][k], rings[i + 1][j]); }
    if (caps) { const a = rings[0], b = rings.at(-1); q(a[3], a[2], a[1], a[0]); q(b[0], b[1], b[2], b[3]); }
  }
  box(x, y, z, w, h, d) { this.bar([V(x, y, z - d / 2), V(x, y, z + d / 2)], V(1, 0, 0), V(0, 1, 0), w, h); }
  // A round bar, radius a value or a function of 0..1.
  rod(points, radius, sides = 8) {
    const f = (u) => (typeof radius === 'function' ? radius(u) : radius), base = this.p.length / 3, d = V(0, 0, 0), a = V(0, 0, 0), b = V(0, 0, 0);
    points.forEach((p, i) => {
      d.copy(points[Math.min(i + 1, points.length - 1)]).sub(points[Math.max(i - 1, 0)]).normalize();
      a.set(0, 1, 0); if (Math.abs(d.y) > 0.9) a.set(1, 0, 0);
      a.cross(d).normalize(); b.copy(d).cross(a);
      for (let j = 0; j < sides; j++) {
        const t = (j / sides) * 2 * Math.PI, n = a.clone().multiplyScalar(Math.cos(t)).addScaledVector(b, Math.sin(t));
        this.vert(p.clone().addScaledVector(n, f(i / (points.length - 1))), n);
      }
    });
    for (let i = 0; i + 1 < points.length; i++) for (let j = 0; j < sides; j++) {
      const k = (j + 1) % sides, u = base + i * sides;
      this.i.push(u + j, u + k, u + sides + k, u + j, u + sides + k, u + sides + j);
    }
    for (const [i, s] of [[0, -1], [points.length - 1, 1]]) {
      const c = this.vert(points[i], d.clone().multiplyScalar(s)), u = base + i * sides;
      for (let j = 0; j < sides; j++) this.i.push(c, u + (s > 0 ? j : (j + 1) % sides), u + (s > 0 ? (j + 1) % sides : j));
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    return g;
  }
}

const smooth = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const LAP = 0.009; // m a plank stands off the one below: 1/4 in planks, drawn a little proud

// The planking outside, both sides, clinker: each strake's lower edge stands off the strake under it. Far off, smooth.
function planking(lines, detail) {
  const y0 = -lines.draught, stem = detail ? 44 : 18, pos = [], nor = [], uv = [], idx = [], p = [], n = [];
  for (const side of [1, -1]) {
    const put = (t, s, off, down) => {
      lines.P(t, s, p); lines.N(t, s, n);
      pos.push(side * (p[0] + n[0] * off), p[1] + y0 + n[1] * off, p[2] + n[2] * off);
      if (down) nor.push(0, -1, 0); else nor.push(side * n[0], n[1], n[2]);
      uv.push(t, (side > 0 ? 0 : 0.5) + s / 2);
      return pos.length / 3 - 1;
    };
    const face = (a, b, c, d) => (side > 0 ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d)); // a, b along the stern-to-bow lower edge
    const rows = detail ? STRAKES : 6;
    for (let k = 0; k < rows; k++) {
      let last = null;
      for (let i = 0; i <= stem; i++) {
        const t = i / stem, lap = detail && k ? LAP * smooth(0, 0.05, t) * smooth(1, 0.95, t) : 0;
        const s0 = k / rows, s1 = (k + 1) / rows, now = [];
        if (detail && k) now.push(put(t, s0, 0, true), put(t, s0, lap, true)); // the plank's lower edge
        now.push(put(t, s0, lap), put(t, (s0 + s1) / 2, lap / 2), put(t, s1, 0));
        if (last) {
          const o = now.length - 3;
          face(last[o + 1], last[o], now[o], now[o + 1]); face(last[o + 2], last[o + 1], now[o + 1], now[o + 2]);
          if (o) face(last[1], last[0], now[0], now[1]);
        }
        last = now;
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// Everything fixed but the sides: inside planking, ribs, keel, stem, gunwales, thwarts, knees, pins, stretchers.
function fittings(lines, at, col, look, detail) {
  const m = new Mesher(), y0 = -lines.draught, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), p = [], n = [];
  const skin = (t, s, inset) => { lines.P(t, s, p); lines.N(t, s, n); return V(p[0] - n[0] * inset, p[1] + y0 - n[1] * inset, p[2] - n[2] * inset); };
  const gun = (t) => { lines.P(t, 1, p); return V(p[0], p[1] + y0, p[2]); };
  const mirror = (v) => V(-v.x, v.y, v.z), sideOf = (v, side) => (side > 0 ? v : mirror(v));

  // Inside of the planking. It is darker towards the bottom boards, where the sky does not reach.
  const nt = detail ? 40 : 14, ns = detail ? 10 : 5;
  m.paint(col.inside);
  for (const side of [1, -1]) {
    const base = m.p.length / 3;
    for (let i = 0; i <= nt; i++) for (let j = 0; j <= ns; j++) {
      const t = 0.003 + 0.991 * (i / nt), s = j / ns, q = skin(t, s, 0.008);
      q.x = Math.max(0.004, q.x); lines.N(t, s, n);
      m.vert(sideOf(q, side), V(-side * n[0], -n[1], -n[2]), 0.5 + 0.5 * s ** 0.8);
    }
    for (let i = 0; i < nt; i++) for (let j = 0; j < ns; j++) {
      const a = base + i * (ns + 1) + j, b = a + ns + 1;
      if (side > 0) m.i.push(a, b + 1, a + 1, a, b, b + 1); else m.i.push(a, a + 1, b + 1, a, b + 1, b);
    }
  }
  // Inside of the transom.
  for (let j = 0; j < 8; j++) {
    const a = skin(0.003, j / 8, 0.006), b = skin(0.003, (j + 1) / 8, 0.006);
    m.quad(mirror(a), a, b, mirror(b));
  }
  // Steamed ribs, close together as in Bonnet (CPGA_GKING_239), about every 8 in.
  if (detail) for (let z = -lines.L / 2 + 0.45; z < lines.L / 2 - 0.5; z += 0.205) for (const side of [1, -1]) {
    const pts = [], nn = [];
    for (let j = 0; j <= 9; j++) { const s = 0.04 + (0.95 * j) / 9, t = lines.tAt(z, 0.5); pts.push(sideOf(skin(t, s, 0.019 + 0.014 * smooth(0.6, 0.95, t)), side)); lines.N(t, s, n); nn.push(V(side * n[0], n[1], n[2])); }
    m.paint(col.inside, 0.86).bar(pts, Z, nn, 0.02, 0.013, { caps: false });
  }

  // Keel, stem and sternpost: one bar round the outline, 1 1/2 in thick.
  const outline = [], out = [];
  const add = (y, z, ny, nz) => { outline.push(V(0, y + y0, z)); out.push(V(0, ny, nz)); };
  const T = 0.07, split = lines.draught + (look.boot ?? 0.05) + 0.07; // where the bottom paint ends, as on the sides (paint.js)
  const heights = (list) => [...list, split].sort((a, b) => a - b);
  for (const y of heights([0, 1, 2, 3, 4, 5, 6].map((i) => 0.06 + (0.94 * i) / 6)).reverse()) { add(y, lines.zStern(y) + T / 2 - 0.02, 0, -1); }
  for (let i = 1; i <= 10; i++) add(KEEL - T / 2 + 0.02, THREE.MathUtils.lerp(lines.zStern(0) + 0.05, lines.zStem(KEEL) - 0.02, i / 10), -1, 0);
  for (const y of heights(Array.from({ length: 12 }, (_, i) => KEEL + (1.03 - KEEL) * ((i + 1) / 12) ** 1.35).concat(lines.sheer(1) + 0.004))) {
    const dz = (lines.zStem(y + 0.01) - lines.zStem(y - 0.01)) / 0.02, l = Math.hypot(1, dz);
    add(y - (dz / l) * 0.012, lines.zStem(y) + 0.012 / l, -dz / l, 1 / l);
  }
  // The bottom paint covers its lower part, the side's colour the rest. Inside, an apron and keelson hide its back.
  const low = outline.map((q) => q.y <= split + y0 + 1e-6), first = low.indexOf(true), last = low.lastIndexOf(true);
  const head = outline.length - 1 - [...outline].reverse().findIndex((q) => q.y <= lines.sheer(1) + 0.005 + y0); // above it the stem stands clear of the rail
  for (const [from, to, hex] of [[0, first, col.hull], [first, last, col.bottom], [last, head, col.hull], [head, outline.length - 1, col.head ?? col.hull]]) m.paint(hex).bar(outline.slice(from, to + 1), X, out.slice(from, to + 1), 0.036, T);
  const inner = outline.map((q, i) => q.clone().addScaledVector(out[i], -0.048));
  m.paint(col.inside, 0.85).bar(inner.slice(0, -2), X, out.slice(0, -2), 0.024, 0.03);

  // Gunwale: a cap over the top plank with the inwale under it; the rubbing strake below the top plank.
  const ng = detail ? 36 : 14;
  for (const side of [1, -1]) {
    const cap = [], rub = [], acr = [], rn = [];
    for (let i = 0; i <= ng; i++) {
      const t = 0.002 + (0.994 * i) / ng, q = gun(t);
      cap.push(sideOf(V(Math.max(0.012, q.x - 0.014), q.y + 0.004, q.z), side)); acr.push(V(1, 0, 0));
      const s = 1 - 1 / STRAKES; lines.P(t, s, p); lines.N(t, s, n);
      rub.push(sideOf(V(p[0] + n[0] * 0.01, p[1] + y0, p[2] + n[2] * 0.01), side)); rn.push(V(side * n[0], n[1], n[2]));
    }
    m.paint(col.rail).bar(cap, acr, Y, 0.052, 0.026);
    m.paint(col.strake).bar(rub, Y, rn, 0.022, 0.024);
  }

  // Bow: a small deck and breasthook over the stem, as on Alfie Jenkins (CPGA_GAGE_159); the stern sheets' shelf.
  const deck = (t0, t1, drop, hex) => {
    const a = gun(t0), b = gun(t1); a.x -= 0.03; b.x = Math.max(0.004, b.x - 0.02); a.y -= drop; b.y -= drop;
    m.paint(hex).quad(mirror(a), a, b, mirror(b));
  };
  deck(0.93, 0.995, 0.012, col.rail); deck(0.004, 0.035, 0.03, col.inside);

  // Thwarts, 3/4 in, sprung up a little in the middle on a pillar, on risers, with knees up to the gunwale.
  const DROP = 0.15, thick = 0.02;
  const thwart = (z, wide, { low = DROP, knees = 2, pillar = true } = {}) => {
    const t = lines.tAt(z), y = lines.sheer(t) - low, half = Math.min(lines.halfAt(z - wide / 2, y), lines.halfAt(z + wide / 2, y)) - 0.014, pts = [];
    for (let i = 0; i <= 8; i++) { const u = i / 4 - 1; pts.push(V(u * half, y + y0 + 0.012 * (1 - u * u), z)); }
    m.paint(col.thwart).bar(pts, Z, Y, wide, thick);
    if (!detail) return y + y0 + 0.012;
    if (pillar) m.paint(col.inside, 0.8).bar([V(0, KEEL + y0, z), V(0, y + y0, z)], X, Z, 0.03, 0.03);
    for (const side of [1, -1]) for (let k = 0; k < knees; k++) {
      const zz = z + (k - (knees - 1) / 2) * (wide - 0.035), kn = [], nn = [];
      const g1 = Math.min(lines.halfAt(zz - 0.02, lines.sheer(t) - 0.03), lines.halfAt(zz + 0.02, lines.sheer(t) - 0.03)) - 0.026;
      for (let i = 0; i <= 6; i++) {
        const u = i / 6, a = u * Math.PI / 2; // a grown knee: along the thwart, then up the side
        kn.push(V(side * (half - 0.2 * (1 - Math.sin(a)) - 0.012 + (g1 - half) * u), y + y0 + 0.02 + (low - 0.035) * (1 - Math.cos(a)), zz));
        nn.push(V(-side * Math.sin(a), Math.cos(a), 0).normalize());
      }
      m.paint(col.inside).bar(kn, Z, nn, 0.03, (u) => 0.022 + 0.035 * Math.sin(Math.PI * u));
    }
    return y + y0 + 0.012;
  };
  const seatY = at.seats.map((z) => thwart(z, 0.2));
  thwart(at.bowThwart, 0.2);
  const coxY = thwart(at.cox, 0.34, { low: 0.24, knees: 1, pillar: false });
  if (detail) {
    // The risers the thwarts lie on, bottom boards, and a stretcher for each rower's feet.
    for (const side of [1, -1]) {
      const pts = [], nn = [];
      for (let i = 0; i <= 24; i++) { const z = THREE.MathUtils.lerp(at.cox - 0.2, at.bowThwart + 0.2, i / 24), t = lines.tAt(z), y = lines.sheer(t) - DROP - 0.03; pts.push(V(side * (lines.halfAt(z, y) - 0.02), y + y0, z)); nn.push(V(1, 0, 0)); }
      m.paint(col.inside, 0.92).bar(pts, Y, nn, 0.05, 0.016);
    }
    for (const x of [-0.3, -0.15, 0, 0.15, 0.3]) {
      const pts = []; for (let i = 0; i <= 10; i++) { const z = THREE.MathUtils.lerp(at.cox + 0.1, at.seats[0] + 0.1, i / 10); const y = KEEL + 0.075 + Math.abs(x) * 0.06, w = Math.max(0, lines.halfAt(z, y - 0.01) - 0.07); pts.push(V(Math.sign(x) * Math.min(w, Math.abs(x) * smooth(-3.6, -2, z) * (1 - 0.45 * smooth(1, 2.8, z))), y0 + y, z)); }
      m.paint('#8c6a45', 0.75).bar(pts, X, Y, 0.1, 0.012);
    }
    at.seats.forEach((z, i) => m.paint('#8c6a45').bar([V(-0.42, seatY[i] - 0.23, z - 0.62), V(0.42, seatY[i] - 0.23, z - 0.62)], Y, Z, 0.06, 0.025));
  }
  // Thole pins: a hard and a soft pin either side of each oar, standing on the gunwale.
  const pinAt = at.pins.map((z, i) => {
    const side = at.side(i + 1), t = lines.tAt(z), q = gun(t), x = side * (q.x - 0.015);
    for (const [dz, hex] of [[0.055, '#6b4526'], [-0.055, '#d8bd8c']]) m.paint(hex).rod([V(x, q.y + 0.01, z + dz), V(x, q.y + 0.15, z + dz)], 0.012, 6);
    if (detail) m.paint(col.rail, 0.9).box(x, q.y + 0.02, z, 0.05, 0.022, 0.24);
    return V(x, q.y + 0.055, z);
  });
  // Racing gigs have carried a fender on the bow since about 1990. The usual one is a fat bulb ahead of the stem with a horn back along each side,
  // its thin end lashed at the rubbing strake (Andy's photographs of Dolphin and Galatea).
  if (look.horned) {
    const y = lines.sheer(1) - 0.2, z0 = lines.L / 2 - 0.32, t = lines.tAt(z0), y1 = lines.sheer(t) - 0.09, x0 = lines.halfAt(z0, y1) + 0.022, z1 = lines.zStem(y) + 0.09;
    const k = detail ? 36 : 12, pts = [], at = (u) => Math.sin(Math.PI * u);
    for (let i = 0; i <= k; i++) { const s = at(i / k); pts.push(V(x0 * Math.cos((Math.PI * i) / k) * (1 + 0.5 * s), y0 + y1 + (y - y1) * smooth(0, 0.8, s), z0 + (z1 - z0) * s ** 0.85)); }
    m.paint(look.horned).rod(pts, (u) => 0.013 + 0.1 * smooth(0, 1, at(u) ** 0.9), detail ? 18 : 8);
    for (const side of [1, -1]) m.paint('#c9b7a2').rod([V(side * x0, y0 + y1 - 0.025, z0 - 0.012), V(side * x0, y0 + y1 + 0.03, z0 - 0.002)], 0.017, 6);
  } else if (look.fender) m.paint('#f3f2ec').rod([V(0, y0 + 0.9, lines.L / 2 - 0.01), V(0, y0 + 0.905, lines.L / 2 + 0.03), V(0, y0 + 0.91, lines.L / 2 + 0.075), V(0, y0 + 0.912, lines.L / 2 + 0.1)], (u) => 0.02 + 0.045 * Math.sin(Math.PI * Math.min(1, 0.18 + u * 0.75)), 10);
  return { geometry: m.geometry(), seatY, coxY, pinAt };
}

// A lid over the open boat that writes depth and no colour. The bottom boards are below the waterline, so without it
// the sea would be drawn inside her: the boat and crew draw first, then this (renderOrder 1), then the sea (2 or more).
function lid(lines) {
  const pos = [], idx = [], n = 24, p = [];
  for (let i = 0; i <= n; i++) {
    lines.P(0.004 + (0.985 * i) / n, 1, p);
    pos.push(-p[0] + 0.02, p[1] - lines.draught - 0.012, p[2], p[0] - 0.02, p[1] - lines.draught - 0.012, p[2]);
    if (i) { const a = 2 * i - 2; idx.push(a, a + 3, a + 1, a, a + 2, a + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }));
  m.name = 'watermask'; m.renderOrder = 1;
  return m;
}

// The heart-shaped transom board, with its own texture for the lettering. Faces aft; its edge laps the planks' ends.
function transom(lines) {
  const pos = [], nor = [], uv = [], idx = [], n = 20, y0 = -lines.draught, p = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n; lines.P(0, s, p);
    for (const x of [-p[0], p[0]]) { pos.push(x, p[1] + y0, p[2] - 0.004); nor.push(0, 0, -1); uv.push(0.5 - x / TRANSOM, 1 - (lines.sheer(0) - p[1]) / TRANSOM); }
    if (i) { const a = 2 * i - 2; idx.push(a, a + 3, a + 1, a, a + 2, a + 3); }
  }
  const edge = pos.length / 3;
  for (let i = 0; i <= n; i++) {
    const s = i / n, q = lines.N(0, s); lines.P(0, s, p);
    for (const side of [1, -1]) for (const dz of [-0.004, 0.012]) {
      pos.push(side * (p[0] + (dz > 0 ? 0.001 : 0)), p[1] + y0, p[2] + dz); nor.push(side * q[0], q[1], q[2]); uv.push(0.5 - (side * p[0]) / TRANSOM, 1 - (lines.sheer(0) - p[1]) / TRANSOM);
    }
    if (i) { const a = edge + 4 * i - 4, b = a + 4; idx.push(a, b, b + 1, a, b + 1, a + 1, a + 2, b + 3, b + 2, a + 2, a + 3, b + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// Rudder with its yoke, about the sternpost: a narrow head above the transom, the blade below (CPGA_PUDDI_278,
// GIBS94_065). Its origin is on the pintles at the waterline.
function rudder(lines, col, z) {
  const m = new Mesher(), y0 = -lines.draught, X = V(1, 0, 0), h = lines.sheer(0) + y0;
  const pts = [], w = [], up = [];
  for (const [y, chord] of [[y0 + 0.03, 0.3], [y0 + 0.2, 0.31], [0.02, 0.26], [0.2, 0.17], [h - 0.2, 0.12], [h + 0.1, 0.1], [h + 0.16, 0.09]]) {
    const post = lines.zStern(y - y0) - 0.03 - z; // follows the rake of the sternpost
    pts.push(V(0, y, post - chord / 2)); w.push(chord); up.push(V(0, 0, 1));
  }
  m.paint(col.rudder).bar(pts, X, up, 0.026, (u) => w[Math.round(u * (w.length - 1))]);
  if (col.rudderEdge) m.paint(col.rudderEdge).bar(pts.slice(0, -1).map((q, i) => V(0, q.y, q.z - w[i] / 2)), X, up.slice(0, -1), 0.03, 0.025);
  m.paint(col.rudder);
  const ty = h + 0.14, tz = pts.at(-1).z;
  m.bar([V(-0.26, ty, tz), V(-0.1, ty + 0.012, tz), V(0.1, ty + 0.012, tz), V(0.26, ty, tz)], V(0, 0, 1), V(0, 1, 0), 0.06, 0.022);
  return { geometry: m.geometry(), yoke: V(0.24, ty, tz + z) };
}

// A racing oar ("paddle"), 13 ft, square loom at the hand, leathered at the pins, a spoon blade. Lies out to port (+x).
function oarGeometry(col, inboard, length) {
  const m = new Mesher(), x0 = -inboard, x1 = length - inboard, blade = 0.72, r = (x) => 0.02 + 0.011 * smooth(x0 + 0.1, x0 + 0.5, x) * (1 - 0.35 * smooth(0.6, x1 - blade, x));
  const rod = (a, b, hex, extra = 0, n = 5) => { const q = []; for (let i = 0; i <= n; i++) q.push(V(a + ((b - a) * i) / n, 0, 0)); m.paint(hex).rod(q, (u) => r(a + (b - a) * u) + extra, 8); };
  rod(x0, x0 + 0.34, '#d9c39a', -0.002, 2);
  rod(x0 + 0.34, x1 - blade, '#c08a4e');
  rod(-0.22, 0.2, '#1b1815', 0.005, 2); // the leather
  // The blade: narrow at the neck, widest near the tip, curved towards the stern so that it cups the water.
  const nx = 10, rows = [], sp = (u) => 0.055 * u * u, half = (u) => 0.018 + 0.072 * smooth(0, 0.75, u) - 0.012 * smooth(0.85, 1, u);
  for (let i = 0; i <= nx; i++) { const u = i / nx, x = x1 - blade + blade * u; rows.push([V(x, -half(u), -sp(u)), V(x, half(u), -sp(u))]); }
  for (const f of [1, -1]) for (let i = 0; i < nx; i++) {
    m.paint(col.tip && i < 3 ? '#c08a4e' : col.tip && i === nx - 1 ? col.tip : col.blade); // a blade with a painted tip is varnished at its neck
    const off = V(0, 0, f * 0.006), [a, b] = rows[i].map((v) => v.clone().add(off)), [d, c] = rows[i + 1].map((v) => v.clone().add(off));
    if (f > 0) m.quad(a, d, c, b); else m.quad(b, c, d, a);
  }
  // The loom runs on into the blade as a spine, dying away towards the tip.
  const spine = []; for (let i = 0; i <= 8; i++) { const u = (0.75 * i) / 8; spine.push(V(x1 - blade + blade * u, 0, -sp(u))); }
  m.paint('#c08a4e').rod(spine, (u) => r(x1 - blade) * (1 - u) + 0.004, 8);
  return m.geometry();
}

function mirrorX(g) {
  for (const k of ['position', 'normal']) { const a = g.attributes[k]; for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i)); }
  const i = g.index.array; for (let k = 0; k < i.length; k += 3) { const t = i[k]; i[k] = i[k + 1]; i[k + 1] = t; }
}

// spec: { dims, look, liveries }; { year, livery } as loadBoat gives them.
export function buildGig(spec, { year, livery, fine }) {
  const lines = gigLines(spec.dims), at = stations(spec.dims.length), col = livery.colours;
  const look = { fender: year >= 1990, horned: livery.fender, boot: livery.boot, ...spec.look };
  const paint = (name, o = {}) => Object.assign(new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0, ...o }), { name });
  const sides = paint('gig-sides', typeof document === 'undefined' ? { color: col.hull } : { map: sideTexture(lines, livery, fine ? 2 : 1) });
  const stern = paint('gig-transom', typeof document === 'undefined' ? { color: col.hull } : { map: transomTexture(lines, livery) });
  const fitted = paint('gig-fittings', { vertexColors: true, roughness: 0.5 }), wood = paint('gig-oars', { vertexColors: true, roughness: 0.38 });
  const g = new THREE.Group();
  const mesh = (geometry, material, parent = g) => { const m = new THREE.Mesh(geometry, material); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };

  const near = new THREE.Group(), far = new THREE.Group(), lod = new THREE.LOD();
  const fit = fittings(lines, at, col, look, true);
  mesh(planking(lines, true), sides, near); mesh(fit.geometry, fitted, near);
  mesh(planking(lines, false), sides, far); mesh(fittings(lines, at, col, look, false).geometry, fitted, far);
  lod.addLevel(near, 0); lod.addLevel(far, FAR);
  lod.name = 'hull';
  g.add(lod);
  mesh(transom(lines), stern);
  g.add(lid(lines));

  const node = (name, x, y, z) => { const o = new THREE.Group(); o.name = name; o.position.set(x, y, z); g.add(o); return o; };
  const oars = new Map();
  g.userData.oar = { inboard: INBOARD, outboard: OAR - INBOARD }; // m from the pins to the handle's end and the blade's tip
  for (let n = 1; n <= 6; n++) {
    const side = at.side(n), pin = fit.pinAt[n - 1], oar = node(`oar_${n}`, pin.x, pin.y, pin.z);
    if (!oars.has(side)) {
      const o = oarGeometry(col, INBOARD, OAR);
      if (side < 0) mirrorX(o); // the spoon still faces aft
      oars.set(side, o);
    }
    mesh(oars.get(side), wood, oar);
    // Each rower sits across the boat from their pins, to have the length of the loom inboard.
    node(`seat_${n}`, -side * 0.24, fit.seatY[n - 1] + 0.01, at.seats[n - 1]);
    node(`stretcher_${n}`, -side * 0.24, fit.seatY[n - 1] - 0.23, at.seats[n - 1] - 0.62 + 0.013);
  }
  node('cox', 0, fit.coxY + 0.01, at.cox);
  const zPintle = lines.zStern(lines.draught) - 0.03, rud = rudder(lines, col, zPintle), r = node('rudder', 0, 0, zPintle);
  mesh(rud.geometry, fitted, r);
  return g;
}
