// The small boats moored off Town Beach, Hugh Town, and in Par Beach, St Martin's, where photographs have them, all lying to the wind as they did. They float on the tide and the waves.
import * as THREE from 'three';
import { boat } from './dinghies.js';
import { Mesh } from './mesh.js';

// x, z, hull, kind, long
const TOWN = [
  [390.4, -626.9, 'red', 'launch', 5.6], [374.6, -619.6, 'blue', 'launch', 5.2], [357.6, -639.8, 'red', 'launch', 5], [355.6, -632.6, 'white', 'launch', 4.8], [351.5, -621.1, 'red', 'launch', 4.6],
  [347.6, -631, 'blue', 'dinghy', 4.2], [334.5, -627.2, 'cream', 'launch', 5.2], [327.8, -602.1, 'blue', 'dinghy', 3.6], [323.5, -603.8, 'cream', 'launch', 4.4], [327, -612.7, 'white', 'dinghy', 3.4],
  [324.5, -643.3, 'blue', 'launch', 5.6], [315, -636, 'white', 'launch', 5.4], [309.7, -616.3, 'pale', 'dinghy', 3.3], [306.3, -614.1, 'white', 'dinghy', 2.9], [302.8, -615.3, 'white', 'dinghy', 3],
  [296.9, -609.7, 'red', 'launch', 4.4], [291, -605, 'blue', 'dinghy', 3.4], [277.6, -604.8, 'pale', 'dinghy', 3.3], [278.8, -611, 'dark', 'dinghy', 3.8], [283.6, -617.3, 'white', 'dinghy', 3.8],
  [287.7, -624.3, 'blue', 'launch', 5.4], [271, -611, 'white', 'launch', 5], [279.4, -627.7, 'pale', 'launch', 4.8], [336.1, -598.8, 'white', 'dinghy', 3.2], [355, -594.6, 'white', 'dinghy', 3.8],
];
const PAR = [ // off the hill behind (P226), good to about 5 m: the tide was out and half of them sat on the sand
  [3266, -5256, 'dark', 'launch', 5], [3260, -5238.3, 'white', 'workboat', 7], [3330, -5266.5, 'white', 'launch', 5.4], [3402, -5212, 'white', 'launch', 5.2], [3370, -5188, 'pale', 'dinghy', 4.2],
  [3344, -5190, 'white', 'launch', 5.6], [3278.5, -5192, 'blue', 'launch', 5.6], [3261, -5198, 'white', 'launch', 5.2], [3298, -5133.5, 'yellow', 'workboat', 6.5], [3171, -5155.7, 'white', 'dinghy', 4],
  [3108, -5195.7, 'white', 'dinghy', 4], [3103, -5180.3, 'dark', 'dinghy', 4.2], [3079, -5174.5, 'white', 'dinghy', 3.2], [3108, -5208, 'red', 'dinghy', 2.8], [3352.7, -5293.6, 'white', 'dinghy', 3.8],
];
const PLACES = [{ lie: TOWN, head: 1.62, x: 325, z: -615 }, { lie: PAR, head: -1.6, x: 3260, z: -5200 }]; // head: the way the bows point, from +x towards +z, by the photographs
const UP = new THREE.Vector3(0, 1, 0), SEEN = 900; // m they are drawn to

export function createMoored(material, geometryOf, heightAt) {
  const group = new THREE.Group(), made = new Map(), s = {}, lean = new THREE.Quaternion(), turn = new THREE.Quaternion(), normal = new THREE.Vector3(); group.name = 'moored boats';
  const harbours = PLACES.map(({ lie, head, x: cx, z: cz }) => { const own = new THREE.Group(); group.add(own); return { own, cx, cz, boats: lie.map(([x, z, hull, kind, long], i) => {
    const key = `${hull} ${kind} ${long}`, draft = kind === 'dinghy' ? 0.14 : 0.24;
    if (!made.has(key)) { const m = new Mesh(); boat(m, { kind, long, hull, y: -draft, engine: true }); made.set(key, geometryOf(m.arrays())); }
    const mesh = new THREE.Mesh(made.get(key), material); mesh.castShadow = mesh.receiveShadow = true; mesh.position.set(x, 0, z); own.add(mesh);
    const down = new THREE.Vector3(heightAt(x - 1.2, z) - heightAt(x + 1.2, z), 2.4, heightAt(x, z - 1.2) - heightAt(x, z + 1.2)).normalize(), heel = (i % 2 ? 1 : -1) * (0.16 + 0.1 * ((i * 0.37) % 1)); down.x += heel; down.normalize();
    return { mesh, draft, down, bed: heightAt(x, z) - 0.05, head: -(head + ((i * 0.618) % 1 - 0.5) * 0.5), swing: i * 1.7 };
  }) }; });
  return {
    group,
    update(camera, sea, t = 0, year = 2026) {
      for (const { own, cx, cz, boats } of harbours) {
        own.visible = Math.hypot(camera.position.x - cx, camera.position.z - cz) < SEEN && year >= 1970; // their outboards say so
        if (own.visible) for (const b of boats) {
          const p = b.mesh.position, w = sea?.sample ? sea.sample(p.x, p.z, t, s) : null;
          p.y = Math.max((w ? w.y : 0), b.bed + b.draft); // at low water they sit on the sand, along its slope and heeled over on the turn of the bilge
          lean.setFromUnitVectors(UP, w && p.y === w.y ? normal.set(w.nx, 1, w.nz).normalize() : b.down);
          b.mesh.quaternion.copy(lean).multiply(turn.setFromAxisAngle(UP, b.head + Math.sin(t * 0.11 + b.swing) * 0.12));
        }
      }
    },
  };
}
