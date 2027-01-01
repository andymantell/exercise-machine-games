// A growing triangle mesh with the attributes the scenery material reads (material.js). No three.js, so it runs in Node.
//   position, normal, color (linear light, bytes; or a function of the point)
//   uv      metres across and up the face
//   face    length of the wall and height of its eaves (m), 0 0 when the face has no openings
//   kind    [texture layer, openings (0 none, 1 house, 2 shed, 3 shop or hall, 4 church, 5 dormer), seed, door bay + 1, or 200 for a back wall] bytes
export class Mesh {
  // least: metres; faces (not leaves) narrower than this are left out, for what is drawn where that is under a pixel.
  constructor(least = 0) { this.least = least; this.position = []; this.normal = []; this.color = []; this.uv = []; this.face = []; this.kind = []; this.index = []; }

  get vertices() { return this.position.length / 3; }

  // whole: it is a slice of a wall or roof, or glass in one, so without it there would be a gap; kept however narrow.
  // A flat polygon (convex, anticlockwise seen from outside). uv is a function of the point, or found from the slope.
  poly(points, { color, layer, uv, face = [0, 0], open = 0, seed = 0, door = 0, whole = false }) {
    if (this.least && !whole) { const [w, size] = narrow(points); if (w < this.least && !(w > SLIM && size > LARGE)) return; }
    const [a, b] = points;
    let n = null;
    for (let i = 2; i < points.length && !n; i++) n = normal(a, points[i - 1], points[i]) ?? normal(b, points[i - 1], points[i]);
    if (!n) return;
    const at = this.vertices, f = uv ?? slopeUv(n);
    for (const p of points) {
      this.position.push(p[0], p[1], p[2]); this.normal.push(n[0], n[1], n[2]); const c = typeof color === 'function' ? color(p) : color; this.color.push(c[0], c[1], c[2]);
      const t = f(p); this.uv.push(t[0], t[1]); this.face.push(face[0], face[1]); this.kind.push(layer, open, seed & 255, door);
    }
    for (let i = 2; i < points.length; i++) this.index.push(at, at + i - 1, at + i);
  }

  // A leaf: a thin flat piece seen from both sides, lit as if it faced `n`. shade[i] darkens each corner. once: it has one side, seen anticlockwise.
  blade(points, n, { color, layer }, shade, once = false) {
    const at = this.vertices, far = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / far, n[1] / far, n[2] / far]; // kept as bytes later on: one longer than 1 would come out turned about, and the leaf black
    points.forEach((p, i) => {
      const k = shade?.[i] ?? 1;
      this.position.push(p[0], p[1], p[2]); this.normal.push(n[0], n[1], n[2]); this.color.push(color[0] * k, color[1] * k, color[2] * k); this.uv.push(p[0], p[2]); this.face.push(0, 0); this.kind.push(layer, 0, 0, 0);
    });
    for (let i = 2; i < points.length; i++) { this.index.push(at, at + i - 1, at + i); if (!once) this.index.push(at, at + i, at + i - 1); }
  }

  // A curved patch with a normal, a colour and a place on the texture of its own at every corner; tris: threes of corners, anticlockwise seen from outside.
  patch(points, normals, colors, uvs, tris, layer) {
    const at = this.vertices;
    points.forEach((p, i) => { this.position.push(p[0], p[1], p[2]); this.normal.push(...normals[i]); this.color.push(...colors[i]); this.uv.push(...uvs[i]); this.face.push(0, 0); this.kind.push(layer, 0, 0, 0); });
    for (const i of tris) this.index.push(at + i);
  }

  // A box on its own axes: centre x, z, size l (along angle a) by w, from y0 to y1.
  box({ x, z, a = 0, l, w, y0, y1, taper = 0, ...look }) {
    const c = Math.cos(a), s = Math.sin(a), P = (u, v, y, k) => [x + u * k * c - v * k * s, y, z + u * k * s + v * k * c];
    const q = [[-l / 2, -w / 2], [-l / 2, w / 2], [l / 2, w / 2], [l / 2, -w / 2]], k = 1 - taper;
    for (let i = 0; i < 4; i++) {
      const [u0, v0] = q[i], [u1, v1] = q[(i + 1) % 4], len = Math.hypot(u1 - u0, v1 - v0);
      this.quadWall(P(u0, v0, y0, 1), P(u1, v1, y0, 1), P(u1, v1, y1, k), P(u0, v0, y1, k), len, y0, look);
    }
    this.poly(q.map(([u, v]) => P(u, v, y1, k)), look);
  }

  quadWall(a, b, c, d, len, y0, look) {
    const dx = (b[0] - a[0]) / len, dz = (b[2] - a[2]) / len;
    this.poly([a, b, c, d], { ...look, uv: (p) => [(p[0] - a[0]) * dx + (p[2] - a[2]) * dz, p[1] - y0] });
  }

  // A round tower: rings of [radius, y]; closed on top when the last radius is above 0.
  lathe({ x, z, rings, sides = 24, ...look }) {
    for (let r = 1; r < rings.length; r++) {
      const [r0, y0] = rings[r - 1], [r1, y1] = rings[r], l = look.looks?.[r - 1] ?? look;
      const k = Math.hypot(r1 - r0, y1 - y0) || 1, ny = (r0 - r1) / k, nr = (y1 - y0) / k, at = this.vertices, m = Math.max(r0, r1);
      for (let i = 0; i <= sides; i++) {
        const t = (i / sides) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
        for (const [q, y] of [[r0, y0], [r1, y1]]) {
          this.position.push(x + q * c, y, z + q * s); this.normal.push(c * nr, ny, s * nr); this.color.push(...l.color);
          this.uv.push(-t * m, y - rings[0][1]); this.face.push(0, 0); this.kind.push(l.layer, 0, 0, 0);
        }
        if (i) { const e = at + i * 2; this.index.push(e - 2, e - 1, e, e, e - 1, e + 1); }
      }
    }
    const [r1, y1] = rings[rings.length - 1];
    if (r1 > 0.02) this.poly(Array.from({ length: sides }, (_, i) => {
      const t = (-i / sides) * Math.PI * 2; return [x + r1 * Math.cos(t), y1, z + r1 * Math.sin(t)];
    }), look.looks?.[rings.length - 2] ?? look);
  }

  // A round or square bar from p to q.
  bar(p, q, r, look, sides = 5) {
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], L = Math.hypot(...d);
    if (L < 1e-4) return;
    const w = d.map((v) => v / L), h = Math.abs(w[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = unit(cross(h, w)), v = cross(w, u);
    const ring = (c, i) => { const t = (i / sides) * Math.PI * 2, a = Math.cos(t) * r, b = Math.sin(t) * r; return [0, 1, 2].map((k) => c[k] + u[k] * a + v[k] * b); };
    for (let i = 0; i < sides; i++) this.poly([ring(p, i), ring(p, i + 1), ring(q, i + 1), ring(q, i)], look);
  }

  arrays() {
    return {
      position: new Float32Array(this.position), normal: new Float32Array(this.normal), color: new Uint8Array(this.color),
      uv: new Float32Array(this.uv), face: new Float32Array(this.face), kind: new Uint8Array(this.kind), index: new Uint32Array(this.index),
    };
  }
}

// A long strip shows however slim: the edge of a roof is 10 cm high and 7 m long, and without it there is a slot under the slates.
const SLIM = 0.08, LARGE = 0.24; // m and m2

// How wide a flat face is across its narrowest, which is its area over its greatest length; and its area.
function narrow(p) {
  let x = 0, y = 0, z = 0, long = 0;
  for (let i = 0; i < p.length; i++) {
    for (let j = 0; j < i; j++) long = Math.max(long, Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1], p[i][2] - p[j][2]));
    if (i < 2) continue;
    const n = cross(p[i - 1].map((v, k) => v - p[0][k]), p[i].map((v, k) => v - p[0][k])); x += n[0]; y += n[1]; z += n[2];
  }
  const area = Math.hypot(x, y, z) / 2; return [long ? area / long : 0, area];
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
export function normal(a, b, c) {
  const n = cross(b.map((v, i) => v - a[i]), c.map((v, i) => v - a[i])), l = Math.hypot(...n);
  return l < 1e-7 ? null : n.map((v) => v / l);
}
// u level across the slope, v up it.
function slopeUv(n) {
  const h = Math.hypot(n[0], n[2]);
  if (h < 0.02) return (p) => [p[0], p[2]];
  const ux = n[2] / h, uz = -n[0] / h;
  const v = cross(n, [ux, 0, uz]);
  return (p) => [p[0] * ux + p[2] * uz, p[0] * v[0] + p[1] * v[1] + p[2] * v[2]];
}
