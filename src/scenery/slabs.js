// Bare granite lying in the turf, traced off photographs (tools/scenery/slabs.py), in the same stone as the boulders.
import * as THREE from 'three';

export function createSlabs({ at, xyz, index }, material) {
  const flat = new Float32Array(index.length * 3); // every triangle has its own corners, for a broken face
  index.forEach((v, i) => { for (let k = 0; k < 3; k++) flat[i * 3 + k] = xyz[v * 3 + k] / 100; });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(flat, 3)); g.computeVertexNormals();
  const mesh = new THREE.InstancedMesh(g, material, 1); // the stones' material wants an instance
  mesh.setMatrixAt(0, new THREE.Matrix4().makeTranslation(...at)); mesh.setColorAt(0, new THREE.Color(1.38, 1.45, 1.54)); mesh.computeBoundingSphere(); // paler and greyer than the shore's: dry, and grown over with lichen
  return Object.assign(mesh, { name: 'rocks' });
}
