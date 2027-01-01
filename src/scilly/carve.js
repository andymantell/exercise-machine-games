import { Earcut } from 'three/src/extras/Earcut.js';

// The land's own shape of a quay is a ridge of points 2 m apart, so under the real one it is drawn at the height of the beach
// beside it instead: the sand then runs on to the wall with no gap, and never comes through the deck. Returns
// carve(x, z, y, cell): the height to draw the land at.
// A building at the back of a beach asks for the like, with the `floor` its land is to be sunk to: the survey runs the ground up over its foot.
export function carver(quays, heightAt) {
  const REACH = 7, key = (x, z) => (Math.round(x * 2) + 32768) * 65536 + Math.round(z * 2) + 32768, seen = new Map();
  const rings = quays.map(({ ring, floor, inner }) => { const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]); return { ring, floor, inner, x0: Math.min(...xs) - REACH, x1: Math.max(...xs) + REACH, z0: Math.min(...zs) - REACH, z1: Math.max(...zs) + REACH }; });
  // Those that may be in reach of a place, by squares of CELL metres, in the order given: every house with its land sunk under it is one, and every point of the land asks.
  const squares = new Map(), none = [], cell = (v) => Math.floor(v / CELL);
  for (const q of rings) for (let i = cell(q.x0); i <= cell(q.x1); i++) for (let j = cell(q.z0); j <= cell(q.z1); j++) { const k = i * 65536 + j; if (!squares.has(k)) squares.set(k, []); squares.get(k).push(q); }
  const about = (x, z) => squares.get(cell(x) * 65536 + cell(z)) ?? none;
  // The nearest quay to a place, if one is in reach: d m from it (0 on it), `wall` m from its edge, on it or off it.
  const nearest = (x, z) => {
    const some = about(x, z); if (!some.length) return null;
    let n = null;
    for (const q of some) {
      if (x < q.x0 || x > q.x1 || z < q.z0 || z > q.z1) continue;
      const { ring, floor } = q, k = key(x, z); if (seen.has(k)) return seen.get(k);
      let inside = false, d = 1e9, away;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [ax, az] = ring[j], [bx, bz] = ring[i];
        if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside;
        const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)));
        const ex = x - ax - t * (bx - ax), ez = z - az - t * (bz - az), e = Math.hypot(ex, ez);
        if (e < d) { d = e; away = [ex / (e || 1), ez / (e || 1)]; }
      }
      if (d > REACH && !inside) continue;
      if (n?.beside && inside && floor !== undefined) n.sunk = Math.min(n.sunk ?? floor, floor); // land sunk on purpose under a quay stays sunk
      if (n && n.d <= (inside ? 0 : d)) continue;
      n = { d: inside ? 0 : d, wall: floor === undefined ? d : Infinity, away, floor };
      if (inside && floor === undefined) { n.beside = [x - away[0] * (d + 4), z - away[1] * (d + 4)]; n.deck = (q.deck ??= deckOf(ring, q.inner))(x, z); } // the nearest open ground, past the wall
    }
    if (n || some.some((q) => x >= q.x0 && x <= q.x1 && z >= q.z0 && z <= q.z1)) seen.set(key(x, z), n);
    return n;
  };
  const carve = (x, z, y, cell) => {
    const n = nearest(x, z);
    if (!n) return y;
    if (n.floor !== undefined) {
      if (y < n.floor) return y;
      if (n.d <= (cell > 4 ? cell * 0.75 : 0.3)) return n.floor; // coarse land beside it is sunk too, or it would poke out
    }
    if (n.beside) { // under the deck; where the ground beside is higher than the deck, as far under as that is over, so that it meets the edge
      const under = n.deck - UNDER, g = heightAt(...n.beside);
      return Math.min(y, n.sunk ?? y, g <= under ? g : Math.max(under - (g - under), -3));
    }
    return n.d < (cell > 4 ? 7 : 3.9) ? Math.min(y, heightAt(x + n.away[0] * 4, z + n.away[1] * 4)) : y; // the survey's smear at the wall's foot
  };
  // Whether a square of the land's mesh has a quay's wall through it or beside it: there it is drawn finer (scilly/mesh.js), or the beach meets the wall in saw teeth.
  carve.fine = (x, z, cell) => (nearest(x + cell / 2, z + cell / 2)?.wall ?? Infinity) < cell * 0.71 + 0.8;
  carve.any = (x, z, size) => rings.some((q) => q.floor === undefined && x < q.x1 && x + size > q.x0 && z < q.z1 && z + size > q.z0);
  carve.over = (x, z, size) => rings.some((q) => x < q.x1 && x + size > q.x0 && z < q.z1 && z + size > q.z0); // the same for land sunk under a building too
  carve.rings = rings.map(({ ring, floor, inner }) => ({ ring, floor, inner })); // for the worker that makes the close squares
  return carve;
}

const CELL = 32;
const UNDER = 0.3; // m the land keeps below a deck
// The height of a deck at a place on it.
function deckOf(edge, inner = []) { // inner: places inside it with heights of their own
  const ring = [...edge, ...inner], t = Earcut.triangulate(ring.flatMap(([x, z]) => [x, z]), inner.map((_, i) => edge.length + i));
  return (x, z) => {
    for (let i = 0; i < t.length; i += 3) {
      const [a, b, c] = [ring[t[i]], ring[t[i + 1]], ring[t[i + 2]]], D = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
      const u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (z - c[1])) / D, v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (z - c[1])) / D;
      if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) return a[2] * u + b[2] * v + c[2] * (1 - u - v);
    }
    return Math.min(...ring.map((p) => p[2]));
  };
}
