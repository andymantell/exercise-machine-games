// What is lost of a building when it is drawn simply, from afar: level looks from twelve sides that the whole building stops and the simple one lets through.
// Each building passes or fails on its own in the test "from afar no wall is left with a gap" (test/scenery.test.js). A house you are making, before you merge:
//   node tools/scenery/gaps.mjs ID ...     its looks lost, and the lines of code that drew the faces it lost
//   node tools/scenery/gaps.mjs            every building, worst first
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { addBuilding, unpack } from '../../src/scenery/buildings.js';
import { MADE } from '../../src/scenery/made/index.js';
import { Mesh } from '../../src/scenery/mesh.js';
import { LEAST, LIGHT, PLAIN } from '../../src/scenery/squares.js';

export const EACH = [0.025, 0.035]; // of its own looks, that one building may lose at the plain and the light level: a good one loses 0.1 to 0.2%, the worst of 220 on 2026-12-31 2.1% and 2.7%
export const ALL = [0.003, 0.004]; // of the looks at all of STEADY together: a slice dropped from every wall is little in each and shows only in the sum
// Always the same buildings, so that a new house never moves their sum: made by hand, read off photographs, and by rule.
export const STEADY = [
  112445606, 232374989, 232603973, 232609970, 232609994, 232619159, 232632902, 232633139, 232633141, 232633143, 232699768, 2326999221,
  2326999223, 232709144, 232829216, 232911345, 232911348, 232913825, 232913852, 232961112, 233004421, 233006491, 233134936, 233166470,
  233411966, 233546431, 233563881, 233939244, 493872447, 494113256, 494113260, 992433980, 992434136, 992434183, 992434212, 992434316,
  992434318, 992434322, 992434324, 992434327, 992434329, 992434331, 992434333, 1311289934, 1329040164, 49991751, 232630669, 232762425,
  232830731, 232919295, 233004745, 233082340, 233169146, 233562812, 233563486, 233563885, 233939248, 234155613, 339433113, 493958947,
  883613961, 992433953, 992433958, 992433962, 992433967, 992433994, 992433998, 992434005, 992434026, 992434191, 992434236, 992434300,
  992434326, 993655869, 1307667932, 1329039999, 1329040059,
];
export const looked = (rows) => rows.filter((r, i) => MADE[r[0]] || r[15]?.length || i % 40 === 0); // the ones the test looks at

export const LEAST_LOOKS = 500; // fewer meet only posts and the like: the thing itself is a model (close.js)

const tree = (m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(m.position, 3)); g.setIndex(m.index); return new MeshBVH(g); };

// { n: looks that met the building, through: [at the plain level, at the light one] }. lost: is told of each look that goes through, (0 or 1, the hit, the mesh hit).
export function gaps(row, lost) {
  const b = unpack(row), xs = b.outline.map((p) => p[0]), zs = b.outline.map((p) => p[1]), [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], wide = (x1 - x0 + z1 - z0) * 0.8;
  const build = (level, least) => { const m = new Mesh(least); m.blade = () => {}; addBuilding(m, b, level); return m; };
  const lumps = new Mesh(LEAST[LIGHT]); lumps.poly = () => {}; addBuilding(lumps, b, LIGHT); const bushes = lumps.index.length ? tree(lumps) : null; // leaves are nothing solid, but from afar a garden's bushes are only that (garden.js `lumps`)
  const mesh = build(PLAIN, 0);
  const all = tree(mesh), less = [PLAIN, LIGHT].map((l) => tree(build(l, LEAST[l]))), through = [0, 0]; let n = 0;
  for (let a = 0.1; a < 6.3; a += Math.PI / 6) for (let i = 0; i < 40; i++) for (let j = 0; j < 8; j++) {
    const c = Math.cos(a), s = Math.sin(a), u = ((i + 0.5) / 40 - 0.5) * wide, ray = new THREE.Ray(new THREE.Vector3((x0 + x1) / 2 - c * 200 - s * u, b.base + 0.8 + j * 0.8, (z0 + z1) / 2 - s * 200 + c * u), new THREE.Vector3(c, 0, s));
    const far = (t, side = THREE.FrontSide) => t?.raycastFirst(ray, side)?.distance ?? Infinity, hit = all.raycastFirst(ray, THREE.FrontSide);
    if (!hit) continue;
    n++; less.forEach((t, k) => { if (far(t) > hit.distance + 1.5 && !(k && far(bushes, THREE.DoubleSide) <= hit.distance + 1.5)) { through[k]++; lost?.(k, hit, mesh); } });
  }
  return { n, through };
}

const percent = (n, of) => `${((n / of) * 100).toFixed(2)}%`;
export const verdict = (g) => g.through.map((t, k) => (t > g.n * EACH[k] ? `${percent(t, g.n)} of the looks at it go through at the ${k ? 'light' : 'plain'} level, ${(EACH[k] * 100).toFixed(1)}% may` : '')).filter(Boolean).join('; ');

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { buildings } = JSON.parse(readFileSync(new URL('../../public/scenery/buildings.json', import.meta.url))), ids = process.argv.slice(2).map(Number);
  if (ids.length) { // remember which line drew each face
    const poly = Mesh.prototype.poly; Error.stackTraceLimit = 14;
    Mesh.prototype.poly = function (points, o) {
      const from = this.vertices; poly.call(this, points, o); if (this.least || this.vertices === from) return;
      const by = new Error().stack.split('\n').slice(2).filter((l) => !/mesh\.js|parts\.js:4\d/.test(l)).slice(0, 3).map((l) => (l.match(/(\w+\.js:\d+)/) ?? [])[1]).filter(Boolean).join(' < ');
      this.by ??= []; for (let i = from; i < this.vertices; i++) this.by[i] = by;
    };
  }
  const out = (ids.length ? buildings.filter((r) => ids.includes(r[0])) : looked(buildings)).map((r) => {
    const lines = new Map(), g = gaps(r, (k, hit, mesh) => { const l = mesh.by?.[hit.face.a] ?? 'leaves or a turned part'; const n = lines.get(l) ?? [0, 0]; n[k]++; lines.set(l, n); });
    return { id: r[0], lines, ...g };
  }).filter((g) => ids.length || g.n >= LEAST_LOOKS).sort((a, b) => b.through[1] / b.n - a.through[1] / a.n);
  console.log('id            looks   plain   light');
  for (const g of ids.length ? out : out.slice(0, 25)) {
    console.log(String(g.id).padEnd(12), String(g.n).padStart(6), percent(g.through[0], g.n).padStart(7), percent(g.through[1], g.n).padStart(7), MADE[g.id] ? '' : ' by rule', verdict(g) ? ` TOO MANY: ${verdict(g)}` : '');
    if (ids.length) for (const [l, n] of [...g.lines].sort((a, b) => b[1][1] - a[1][1]).slice(0, 12)) console.log(`      ${String(n[0]).padStart(4)} plain ${String(n[1]).padStart(4)} light  ${l}`);
  }
  if (!ids.length) { const steady = out.filter((g) => STEADY.includes(g.id)), n = steady.reduce((s, g) => s + g.n, 0); console.log(`the ${steady.length} steady ones together: ${[0, 1].map((k) => `${percent(steady.reduce((s, g) => s + g.through[k], 0), n)} of ${(ALL[k] * 100).toFixed(1)}%`).join(', ')}`); }
}
