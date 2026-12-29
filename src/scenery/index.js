// Everything standing on the islands: buildings, walls, quays, trees, daymarks. How it is made and what is known,
// measured or guessed: docs/scenery.md.
//
// createScenery(ctx, geography) resolves to:
//   group                 what is drawn
//   groundMaterial        what the land's mesh is drawn with (ground.js), already handed to the geography
//   buildings             the rows of buildings.json, for asking which one is where (src/debug/pick.js)
//   update(camera, dt, sea, time)    once a frame: floats the moored boats (harbour.js) and the lifeboat (lifeboat.js); also what brings in the built things near the camera (stream.js), and a new ctx.year
//   settle(camera)        for stills: resolves when all the built things that camera wants are there
// ctx.year is the year being raced in: what was not built yet, or has gone, is left out.
import * as THREE from 'three';
import { createBracken } from './bracken.js';
import { createClose } from './close.js';
import { createGrass } from './grass.js';
import { groundMaterial } from './ground.js';
import { createHarbour } from './harbour.js';
import { sceneryMaterial } from './material.js';
import { createLifeboat } from './lifeboat.js';
import { createPlants } from './plants.js';
import { carver } from './quays.js';
import { FEET } from './made/feet.js';
import { createRocks } from './rocks.js';
import { createSlabs } from './slabs.js';
import { BuiltStream } from './stream.js';
import { makeTextures } from './textures.js';

const file = (name) => fetch(`${import.meta.env?.BASE_URL ?? '/'}scenery/${name}`).then((r) => { if (!r.ok) throw new Error(`${name}: ${r.status}`); return r; });

function geometry(a) { // of a Mesh's arrays()
  const g = new THREE.BufferGeometry();
  for (const [n, size, whole] of [['position', 3], ['normal', 3], ['color', 3, true], ['uv', 2], ['face', 2], ['kind', 4]]) g.setAttribute(n, new THREE.BufferAttribute(a[n], size, whole));
  return g.setIndex(new THREE.BufferAttribute(a.index, 1));
}

export async function createScenery(ctx, geography) {
  const group = new THREE.Group();
  const [buildings, quayFile, walls, plants, ground, stone, slabs] = await Promise.all([file('buildings.json').then((r) => r.json()), file('quays.json').then((r) => r.json()), file('walls.json').then((r) => r.json()), createPlants(ctx, file), groundMaterial(ctx.env), groundMaterial(ctx.env, true), file('slabs.json').then((r) => r.json())]);
  const rocks = await createRocks(file, stone), stuff = sceneryMaterial(ctx.env, makeTextures());
  const canvas = ctx.renderer?.domElement;
  const built = new BuiltStream({ files: { buildings, quays: quayFile, walls }, material: stuff, group, tall: () => (canvas?.height || 1080) * (ctx.detail?.finer ?? 1) });
  await built.begin(ctx.year);
  plants.group.name = 'plants'; rocks.group.name = 'rocks';
  group.add(plants.group, rocks.group, createSlabs(slabs, stone));
  for (const g of [plants.group, rocks.group]) g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  plants.close.traverse((o) => { o.castShadow = false; });
  geography.setMaterial?.(ground);
  geography.setCarve?.(carver([...quayFile.quays, ...FEET], geography.heightAt));
  const close = await createClose(ctx, geography.heightAt); group.add(close.group);
  const grass = geography.land && ctx.renderer ? await createGrass(ctx, geography, close.stands) : null; if (grass) group.add(grass.group);
  const bracken = grass && await createBracken(ctx, geography.heightAt, close.stands); if (bracken) group.add(bracken.group);
  const moored = await createHarbour(ctx, geography.heightAt); group.add(moored.group);
  const lifeboat = await createLifeboat(ctx); group.add(lifeboat.group);
  for (const g of [plants.group, rocks.group]) g.updateMatrixWorld = () => {}; // thousands of blocks that never move and stand where they are made
  return { group, groundMaterial: ground, buildings: buildings.buildings, settle: (camera) => Promise.all([built.settle(camera), close.settle(camera), lifeboat.settle(camera), moored.settle(camera), bracken?.settle(camera)]), update: (camera, dt, sea, time) => {
    moored.update(camera, sea, time, ctx.year);
    lifeboat.update(camera, sea, time, ctx.year);
    plants.update(camera); rocks.update(camera);
    built.begin(ctx.year); built.update(camera); // the race menu can change the year
    grass?.update(camera); bracken?.update(camera); close.update(camera);
    ctx.env.shade.update(ctx.renderer, camera, [group, geography.group]);
  } };
}
