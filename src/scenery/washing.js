// The washing: which lines have any on them on a day, and the cloth of it (clothes.js), which the one wind moves. It is hung out by day when the weather is dry and it does not blow too hard, more on a
// Monday and a Saturday; how often (OUT) is judged. Where a photograph shows a line or an airer the house has it (LINES in made/flues.gen.js, by tools/scenery/flues.mjs). The others here (GARDENS) are
// made up: level ground behind a house, clear of walls, hedges and paths, as most gardens are in no photograph.
//
// createWashing(ctx, geometry, material) gives { group, update(camera, sea) }. No day, as on the photo map: what photographs show, and nothing else.
import * as THREE from 'three';
import { Mesh } from './mesh.js';
import { hangOut, onLine } from './clothes.js';
import { lin } from './parts.js';
import { LAYER } from './textures.js';
import { LINES } from './made/flues.gen.js';

// The posts of each: x, z and the ground there, twice.
export const GARDENS = [
  [1605.7, -2514.7, 29.79, 1608.3, -2508, 29.89], [684.1, -695, 11.08, 689.1, -689.9, 10.95], [-105.9, -552.3, 37.37, -106.1, -545.1, 37.6], [-38.5, -770.7, 6.92, -33.5, -765.5, 7.1], [1458.2, -352, 8.87, 1451.4, -349.6, 9.34], [1571.2, -684.2, 5.25, 1564.4, -681.8, 4.93], [848, -335.1, 25.72, 854.7, -332.3, 25.67], [830.8, -423.6, 21.7, 830.6, -416.4, 21.85], [714.2, -506, 12.09, 719.2, -500.8, 12.59], [617, -340.9, 22.17, 624.2, -340.9, 21.85], [607.9, -517.4, 6.41, 604.9, -510.9, 6.37], // St Mary's
  [-2098.9, -5011.2, 19.77, -2096.3, -5004.5, 19.48], [-2041.8, -4412.2, 9.63, -2036.8, -4407, 9.72], [-1881.6, -5371.5, 5.79, -1879, -5364.8, 5.9], // Bryher
  [-333.2, -4588.3, 5.16, -326.6, -4585.5, 5.29], // Tresco
  [2841.5, -5745.7, 30.29, 2838.5, -5739.2, 30.31], [2891.8, -5532.5, 32.31, 2899, -5532.5, 32.05], [3342.6, -5470.4, 4.49, 3349.8, -5470.4, 4.43], [3504.1, -5600.4, 7.44, 3497.3, -5598, 7.07], [3072.3, -5421.3, 4.46, 3074.9, -5414.6, 4.03], [2860.6, -5380, 21.94, 2853.8, -5377.6, 22.1], [2797.9, -5215.1, 7.79, 2792.5, -5210.2, 7.79], // St Martin's
  [-2431.5, 1944.2, 13.99, -2424.3, 1944.2, 13.85], [-2337.4, 1966.5, 16.17, -2344.1, 1969, 16.27], [-1927, 1734.4, 13.94, -1932.3, 1739.3, 14.13], [-1994.1, 1885.1, 21.7, -1987.5, 1887.9, 21.39], [-2133.2, 1839.5, 19.34, -2126, 1839.5, 19.6], [-1809.7, 1896.2, 20.06, -1802.5, 1896.2, 19.93], // St Agnes
];
const SEEN = 380, HIGH = 1.95, OUT = [0.42, 0.62, 0.45, 0.45, 0.4, 0.4, 0.62], STRONG = 11; // m; m; the share of lines in use from Sunday on, on a good drying day; m/s: the wind in which nobody would
const WASHES = [[0xf0f0ee, 0xe9ecef, 0, 0x46506a, 0x86a9cc, 0xeceeee], [0xe9e4d6, 0x7f93a8, 0xc9ccd0, 0x3c4658, 0xb5493f, 0xf0f0ee, 0x9fb9d2], [0x9cc4e0, 0xdfe5ea, 0xf0f0ee, 0xe3c6cf, 0, 0x56606e], [0xd8b04a, 0xf0f0ee, 0x3f6f78, 0x3f6f78, 0xe9ecef, 0x2e3440, 0xcfd6dc], [0xf0f0ee, 0xf0f0ee, 0xe6e9ee, 0, 0x8a9c74, 0x6d4a58], [0x2f4a78, 0x2f4a78, 0xc9ccd0, 0xe7d9c0, 0xa8483c, 0xf0f0ee, 0xe9ecef, 0x50606a]];

const chance = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
// Every line: { a, b: its ends, [x, y, z]; seed; own: the colours a photograph has there; posts: whether they are for this module to draw; from, to }.
const ALL = [...LINES.map(([id, from, to, ax, ay, az, bx, by, bz, seed, own]) => ({ a: [ax, ay, az], b: [bx, by, bz], seed: seed + (id % 997), own, from, to })), ...GARDENS.map(([ax, az, ag, bx, bz, bg], i) => ({ a: [ax, ag + HIGH, az], b: [bx, bg + HIGH, bz], seed: i * 7 + 3, own: null, posts: true, from: 0, to: 0 }))];

// The lines with washing on them, each with its colours: conditions as the sea has them (../sea/conditions.js).
export function hung(now, year = 9999) {
  const here = ALL.filter((l) => year >= l.from && (!l.to || year < l.to)); if (!now?.date) return here.filter((l) => l.own).map((l) => ({ ...l, wash: l.own }));
  const hour = +(now.time ?? '12:00').slice(0, 2), at = new Date(`${now.date}T00:00Z`), day = Math.round(+at / 864e5), month = at.getUTCMonth(), much = OUT[at.getUTCDay()] * (month > 2 && month < 10 ? 1 : 0.55);
  if (hour < 9 || hour >= (month > 2 && month < 9 ? 19 : 16) || (now.rain ?? 0) > 0.05 || (now.wind?.speed ?? 5) > STRONG) return [];
  return here.filter((l) => chance(l.seed * 3.7 + (day % 4001) * 1.9) < much).map((l) => { const k = Math.floor(chance(l.seed + (day % 977)) * (WASHES.length + (l.own ? 2 : 0))), L = Math.hypot(l.b[0] - l.a[0], l.b[2] - l.a[2]), w = WASHES[k] ?? l.own; return { ...l, wash: L < 3 ? w.filter(Boolean).slice(0, Math.max(2, Math.round(L * 1.8))) : w, seed: l.seed + (day % 89) }; });
}

export function createWashing(ctx, geometry, material) {
  const group = new THREE.Group(), made = new Map(), at = new THREE.Vector3(Infinity); group.name = 'washing'; let key = null, out = [];
  const put = (m, l) => { const g = geometry(m.arrays()); g.computeBoundingSphere(); g.boundingSphere.radius += 1.2; const o = new THREE.Mesh(g, material()); o.castShadow = o.receiveShadow = true; o.name = 'washing'; group.add(o); made.set(l, o); return o; };
  const POST = { layer: LAYER.render, color: lin(0x8f9598) }, CORD = { layer: LAYER.render, color: lin(0xd8d8d2) };
  const posts = (l) => { const m = new Mesh(); for (const p of [l.a, l.b]) m.bar([p[0], p[1] - HIGH - 0.3, p[2]], [p[0], p[1] + 0.06, p[2]], 0.035, POST, 6); for (let i = 0; i < 10; i++) m.bar(onLine(l.a, l.b, i / 10), onLine(l.a, l.b, (i + 1) / 10), 0.006, CORD, 3); return m; };
  const standing = ALL.filter((l) => l.posts);
  return { group, get out() { return out; }, update(camera, sea) {
    const now = sea?.conditions, k = now?.date ? [now.date, now.time?.slice(0, 2), (now.rain ?? 0) > 0.05, (now.wind?.speed ?? 5) > STRONG, ctx.year].join() : `none ${ctx.year}`;
    if (k !== key) { key = k; for (const l of out) { const o = made.get(l); if (o) { o.removeFromParent(); o.geometry.dispose(); made.delete(l); } } out = hung(now, ctx.year ?? 9999); at.x = Infinity; }
    if (at.distanceTo(camera.position) < 8) return; at.copy(camera.position);
    for (const l of [...out, ...(now?.date ? standing : [])]) {
      const near = Math.hypot(l.a[0] - at.x, l.a[1] - at.y, l.a[2] - at.z) < SEEN; let o = made.get(l); if (!near && !o) continue;
      if (!o) { if (l.wash) { const m = new Mesh(); hangOut(m, l.a, l.b, l.wash, l.seed); o = put(m, l); } else o = put(posts(l), l); }
      o.visible = near;
    }
  } };
}
