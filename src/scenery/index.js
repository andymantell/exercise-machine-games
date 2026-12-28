// Everything standing on the islands: buildings, walls, quays, trees, daymarks. How it is made and what is known,
// measured or guessed: docs/scenery.md.
//
// createScenery(ctx, geography) resolves to:
//   group                 what is drawn
//   groundMaterial        what the land's mesh is drawn with (ground.js), already handed to the geography
//   buildings             the rows of buildings.json, for asking which one is where (src/debug/pick.js)
//   update(camera, dt)    once a frame
// ctx.year is the year being raced in: what was not built yet, or has gone, is left out.
import * as THREE from 'three';
import { addBuildings, meshCells } from './buildings.js';
import { groundMaterial } from './ground.js';
import { addLandmarks } from './landmarks.js';
import { sceneryMaterial, toGeometry } from './material.js';
import { createPlants } from './plants.js';
import { addQuays, carver, quaysOf } from './quays.js';
import { createRocks } from './rocks.js';
import { createSlabs } from './slabs.js';
import { makeTextures } from './textures.js';
import { addWalls } from './walls.js';

const WALLS_SEEN = 2200; // m: a field wall is less than a pixel high beyond this

const file = (name) => fetch(`${import.meta.env?.BASE_URL ?? '/'}scenery/${name}`).then((r) => { if (!r.ok) throw new Error(`${name}: ${r.status}`); return r; });

export async function createScenery(ctx, geography) {
  const group = new THREE.Group();
  const [buildings, quayFile, walls, plants, ground, stone, slabs] = await Promise.all([file('buildings.json').then((r) => r.json()), file('quays.json').then((r) => r.json()), file('walls.json').then((r) => r.json()), createPlants(ctx, file), groundMaterial(ctx.env), groundMaterial(ctx.env, true), file('slabs.json').then((r) => r.json())]);
  const rocks = await createRocks(file, stone);
  const built = sceneryMaterial(ctx.env, makeTextures());
  const cells = meshCells();
  addBuildings(cells, buildings, ctx.year);
  addLandmarks(cells, ctx.year);
  addQuays(cells, quaysOf(quayFile, ctx.year), ctx.year);
  addWalls(cells, walls, 1);
  for (const mesh of cells.all()) group.add(Object.assign(new THREE.Mesh(toGeometry(mesh), built), { name: 'built' }));
  const fields = meshCells(1000);
  addWalls(fields, walls, 0);
  const fieldWalls = [...fields.all()].map((mesh) => Object.assign(new THREE.Mesh(toGeometry(mesh), built), { name: 'field wall' }));
  for (const f of fieldWalls) { f.geometry.computeBoundingSphere(); group.add(f); }
  plants.group.name = 'plants'; rocks.group.name = 'rocks';
  group.add(plants.group, rocks.group, createSlabs(slabs, stone));
  geography.setMaterial?.(ground);
  geography.setCarve?.(carver(quayFile.quays, geography.heightAt));
  return { group, groundMaterial: ground, buildings: buildings.buildings, update: (camera) => {
    plants.update(camera); rocks.update(camera);
    for (const f of fieldWalls) { const b = f.geometry.boundingSphere; f.visible = b.center.distanceTo(camera.position) < b.radius + WALLS_SEEN; }
  } };
}
