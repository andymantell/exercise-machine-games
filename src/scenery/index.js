// Everything standing on the islands: buildings, walls, quays, trees, daymarks. Owned by the scenery thread.
// PLACEHOLDER: nothing yet.
//
// createScenery(ctx, geography) resolves to:
//   group                 what is drawn
//   update(camera, dt)    once a frame
// ctx.year is the year being raced in: leave out what was not built yet.
import * as THREE from 'three';

export async function createScenery() {
  return { group: new THREE.Group(), update() {} };
}
