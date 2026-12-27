// Everything standing on the islands: buildings, walls, quays, trees, daymarks. How it is made and what is known,
// measured or guessed: docs/scenery.md.
//
// createScenery(ctx, geography) resolves to:
//   group                 what is drawn
//   groundMaterial        what the land's mesh is drawn with (ground.js), already handed to the geography
//   update(camera, dt)    once a frame
// ctx.year is the year being raced in: what was not built yet, or has gone, is left out.
import * as THREE from 'three';
import { addBuildings, meshCells } from './buildings.js';
import { groundMaterial } from './ground.js';
import { addLandmarks } from './landmarks.js';
import { sceneryMaterial, toGeometry } from './material.js';
import { createPlants } from './plants.js';
import { addQuays, carver, quaysOf } from './quays.js';
import { makeTextures } from './textures.js';

const file = (name) => fetch(`${import.meta.env?.BASE_URL ?? '/'}scenery/${name}`).then((r) => { if (!r.ok) throw new Error(`${name}: ${r.status}`); return r; });

export async function createScenery(ctx, geography) {
  const group = new THREE.Group();
  const [buildings, quayFile, plants, ground] = await Promise.all([file('buildings.json').then((r) => r.json()), file('quays.json').then((r) => r.json()), createPlants(ctx, file), groundMaterial(ctx.env)]);
  const built = sceneryMaterial(ctx.env, makeTextures());
  const cells = meshCells();
  addBuildings(cells, buildings, ctx.year);
  addLandmarks(cells, ctx.year);
  addQuays(cells, quaysOf(quayFile, ctx.year), ctx.year);
  for (const mesh of cells.all()) group.add(new THREE.Mesh(toGeometry(mesh), built));
  group.add(plants.group);
  geography.setMaterial?.(ground);
  geography.setCarve?.(carver(quayFile.quays, geography.heightAt));
  return { group, groundMaterial: ground, update: (camera) => plants.update(camera) };
}
