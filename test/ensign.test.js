import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { rig } from '../src/boats/ensign.js';

globalThis.self ??= globalThis; const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const flags = async (file) => {
  const b = readFileSync(new URL(`../public/models/${file}.glb`, import.meta.url)), { scene } = await loader.parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), ''); rig(scene);
  const all = []; scene.traverse((o) => { const s = o.geometry?.attributes.staff, at = o.geometry?.attributes.position; if (s) for (let i = 0; i < s.count; i++) all.push({ u: s.getW(i), staff: new THREE.Vector3(s.getX(i), s.getY(i), s.getZ(i)).applyMatrix4(o.matrixWorld), p: new THREE.Vector3().fromBufferAttribute(at, i).applyMatrix4(o.matrixWorld) }); });
  return all;
};

// [model, how many flags, metres from hoist to fly, height of the hoist]
for (const [file, many, long, high] of [['ferries/black-swan', 1, 0.95, 0.52], ['scillonians/scillonian-iv', 1, 1.75, 0.85], ['scillonians/scillonian-i', 2, 1.6, 0.9]]) test(`the staff of ${file}'s flags is found in her model`, async () => {
  const all = await flags(file); assert.ok(all.length > 20);
  const staffs = []; for (const q of all) { const s = staffs.find((r) => Math.abs(r[0].staff.z - q.staff.z) < 2); if (s) s.push(q); else staffs.push([q]); }
  assert.equal(staffs.length, many);
  for (const s of staffs) {
    const ys = s.map((q) => q.staff.y), far = Math.max(...s.map((q) => q.u)); assert.ok(Math.abs(far - long) < 0.3 && Math.min(...s.map((q) => q.u)) < 0.01, `${far} m long`); assert.ok(Math.abs(Math.max(...ys) - Math.min(...ys) - high) < 0.2, `${Math.max(...ys) - Math.min(...ys)} m high`);
    for (const q of s) { assert.ok(Math.abs(q.staff.distanceTo(q.p) - q.u) < 0.12, 'as far from it as along the cloth'); if (q.u < 0.01) assert.ok(q.staff.distanceTo(q.p) < 0.02, 'on the staff itself'); }
  }
});
