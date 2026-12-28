// Granite boulders modelled finely enough to look at from a few metres: rounded blocks split by level joints, as the
// tors here are. Made up, from the way granite weathers; no particular stone is copied.
import * as THREE from 'three/webgpu';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';

export const rand = (n) => { const s = Math.sin(n * 78.233) * 43758.5453; return s - Math.floor(s); };
const noise = new ImprovedNoise();
const fbm = (x, y, z, f, octaves) => { let s = 0, a = 1; for (let i = 0; i < octaves; i++, a *= 0.5, f *= 2.03) s += a * noise.noise(x * f, y * f, z * f); return s; };

// detail: how many times each edge of an icosahedron is cut. The top is at y = 1, as rocks.js in the game has it.
export function boulder(seed, detail) {
  const g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('uv'); g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-5), p = m.attributes.position, v = new THREE.Vector3(), o = seed * 17.3;
  const cuts = Array.from({ length: 4 }, (_, i) => new THREE.Vector4(rand(seed + i) - 0.5, (rand(seed + i + 9) - 0.3) * 0.8, rand(seed + i + 18) - 0.5, 0).normalize().setW(0.78 + 0.16 * rand(seed + i + 27)));
  const joints = [-0.35 + 0.3 * rand(seed + 40), 0.25 + 0.3 * rand(seed + 41)], fine = Math.min(7, Math.max(2, Math.round(Math.log2(detail + 1)) + 1));
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    v.multiplyScalar(0.86 / (Math.abs(v.x) ** 4 + Math.abs(v.y) ** 4 + Math.abs(v.z) ** 4) ** 0.25);
    for (const c of cuts) { const over = v.x * c.x + v.y * c.y + v.z * c.z - c.w * 0.9; if (over > 0) v.addScaledVector(c, -0.85 * over); }
    const wave = 0.06 * noise.noise(v.x * 1.7 + o, v.z * 1.7, o);
    let k = 1 + 0.13 * fbm(v.x + o, v.y, v.z, 1.3, fine);
    for (const y of joints) k -= 0.09 * Math.exp(-(((v.y - y - wave) / 0.035) ** 2)) + 0.025 * Math.exp(-(((v.y - y - wave) / 0.12) ** 2));
    v.x *= k; v.z *= k; v.y *= 1 + 0.4 * (k - 1);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  m.computeVertexNormals(); m.computeBoundingBox(); m.translate(0, 1 - m.boundingBox.max.y, 0);
  return m;
}
