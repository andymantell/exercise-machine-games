// The land and the seabed of Scilly, from open survey data. Owned by the map thread. Sources, accuracy and how to
// rebuild: docs/scilly-map.md.
//
// createGeography(ctx) resolves to:
//   group                 what is drawn (added to the scene by the app)
//   heightAt(x, z)        ground height in metres, y = 0 at mean sea level: positive on land, negative seabed.
//                         A plain lookup: 2 m cells within about 1.5 km of the camera, 8 m elsewhere.
//   depthTexture          { texture, minx, minz, size, cell } the 8 m heights for the sea's shaders: R32F metres, one
//                         texel a point, the first at (minx, minz)
//   places                { id: { name, x, z } } named points (quays, rocks, beaches) that races and scenery use
//   update(camera, dt)    once a frame (streaming, level of detail)
//   setMaterial(material) the scenery's ground material, in place of the plain one here
//   setCarve(fn)          the scenery's say in where the land is not drawn, under its quays (mesh.js)
//   heights               the maps themselves (heights.js)
import * as THREE from 'three';
import { Heights } from './heights.js';
import { LandMesh } from './mesh.js';
import { plainGround } from './ground.js';

const FINE_REACH = 1500; // m

export async function createGeography({ camera }) {
  const dir = `${import.meta.env.BASE_URL}scilly/`;
  const heights = await Heights.load((name) => fetch(dir + name));
  const land = new LandMesh(heights, plainGround());
  const n = heights.nBase, metres = Float32Array.from(heights.baseMap, (h) => h * heights.step);
  const texture = new THREE.DataTexture(metres, n, n, THREE.RedFormat, THREE.FloatType);
  texture.needsUpdate = true;
  const eye = new THREE.Vector3(Infinity);
  let first = true;
  return {
    group: land.group, heights,
    heightAt: (x, z) => heights.at(x, z),
    depthTexture: { texture, minx: heights.x0, minz: heights.z0, size: heights.size, cell: heights.base },
    places: {},
    setMaterial: (m) => land.setMaterial(m),
    setCarve: (f) => land.setCarve(f),
    update() {
      const p = camera.position;
      if (eye.distanceToSquared(p) > 900 || heights.pending.size) { eye.copy(p); heights.want(p.x, p.z, FINE_REACH); }
      land.update(p, first ? Infinity : 3);
      first = false;
    },
    // For tools: everything near a point at full detail before a still is taken.
    async settle(p = camera.position) {
      for (let i = 0; i < 12; i++) await heights.want(p.x, p.z, FINE_REACH);
      land.update(p, Infinity);
    },
  };
}
