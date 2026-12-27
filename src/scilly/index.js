// The land and the seabed of Scilly. Owned by the map thread. PLACEHOLDER: open water 20 m deep and no land.
//
// createGeography(ctx) resolves to:
//   group                 what is drawn (added to the scene by the app)
//   heightAt(x, z)        ground height in metres, y = 0 at mean sea level: positive on land, negative seabed.
//                         Called many times a frame by the boats and the sea, so it must be a plain lookup.
//   depthTexture          { texture, minx, minz, size } the same heights for the sea's shaders, or null
//   places                { id: { name, x, z } } named points (quays, rocks, beaches) that races and scenery use
//   update(camera, dt)    once a frame (streaming, level of detail)
import * as THREE from 'three';

export async function createGeography() {
  return { group: new THREE.Group(), heightAt: () => -20, depthTexture: null, places: {}, update() {} };
}
