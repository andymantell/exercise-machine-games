// The land and the seabed of Scilly, from open survey data. Owned by the map thread. Sources, accuracy and how to
// rebuild: docs/scilly-map.md.
//
// createGeography(ctx) resolves to:
//   group                 what is drawn (added to the scene by the app)
//   heightAt(x, z)        ground height in metres, y = 0 at mean sea level: positive on land, negative seabed.
//                         A plain lookup: 2 m cells within about 1.5 km of the camera, 8 m elsewhere.
//   depthTexture          { texture, minx, minz, size, cell } the 8 m heights for the sea's shaders: R32F metres, one
//                         texel a point, the first at (minx, minz)
//   places                { id: { name, x, z } } the sea marks standing in ctx.year: buoys, beacons, lights (marks-data.js)
//   update(camera, dt, sea, time)  once a frame (streaming, level of detail, buoys and lights)
//   setMaterial(material) the scenery's ground material, in place of the plain one here
//   setCarve(fn)          the scenery's say in where the land is not drawn, under its quays (mesh.js)
//   heights               the maps themselves (heights.js)
import * as THREE from 'three';
import { CloseLand, workers } from './close.js';
import { Heights } from './heights.js';
import { LandMesh } from './mesh.js';
import { plainGround } from './ground.js';
import { createMarks } from './marks.js';

const FINE_REACH = 1500; // m

export async function createGeography(ctx) {
  const { camera } = ctx;
  const dir = `${import.meta.env.BASE_URL}scilly/`;
  const [heights, list] = await Promise.all([Heights.load((name) => fetch(dir + name)), fetch(`${dir}close.json`).then((r) => r.json())]);
  const land = new LandMesh(heights, plainGround()), canvas = ctx.renderer?.domElement, finer = () => ctx.detail?.finer ?? 1; // app/detail.js
  land.setClose(new CloseLand({ list, dir: new URL(dir, document.baseURI).href, tall: () => (ctx.still?.height ?? (canvas?.height || 1080)) * finer(), finer, group: land.group, ...(ctx.query?.has('shot') && { maker: workers(Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1))) }) }));
  const n = heights.nBase, metres = Float32Array.from(heights.baseMap, (h) => h * heights.step);
  const texture = new THREE.DataTexture(metres, n, n, THREE.RedFormat, THREE.FloatType);
  texture.needsUpdate = true;
  const group = new THREE.Group(), places = {};
  let marks, marked;
  const mark = () => { // the photo map changes the year
    if (marks) { group.remove(marks.group); marks.dispose(); }
    marks = createMarks(ctx); marked = ctx.year;
    group.add(marks.group);
    for (const id in places) delete places[id];
    Object.assign(places, marks.places);
  };
  mark();
  group.add(land.group);
  const eye = new THREE.Vector3(Infinity);
  let first = true;
  return {
    group, heights, land: land.group,
    setStones: (stones) => { land.close.stones = stones; }, // scenery/stones.js
    heightAt: (x, z) => heights.at(x, z),
    depthTexture: { texture, minx: heights.x0, minz: heights.z0, size: heights.size, cell: heights.base },
    places,
    setMaterial: (m) => land.setMaterial(m),
    setCarve: (f) => land.setCarve(f),
    update(_, dt, sea, time) {
      const p = camera.position;
      if (eye.distanceToSquared(p) > 900 || heights.pending.size) { eye.copy(p); heights.want(p.x, p.z, FINE_REACH); }
      land.update(p, first ? Infinity : 3, camera.fov, finer());
      first = false;
      if (ctx.year !== marked) mark();
      marks.update(camera, sea, time);
    },
    // For tools: everything near a point at full detail before a still is taken.
    async settle(p = camera.position, fov = camera.fov) {
      for (let i = 0; i < 12; i++) { await heights.want(p.x, p.z, FINE_REACH); await Promise.all(heights.pending.values()); } // those asked for from where the eye was before are waited for too, or they hold up these
      while (land.update(p, Infinity, fov, finer()) + land.close.wanted.length) await new Promise((r) => { setTimeout(r, 10); });
    },
  };
}
