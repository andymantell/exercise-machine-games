// Everything standing on the islands: buildings, walls, quays, trees, daymarks. How it is made and what is known,
// measured or guessed: docs/scenery.md.
//
// createScenery(ctx, geography) resolves to:
//   group                 what is drawn
//   groundMaterial        what the land's mesh is drawn with (ground.js), already handed to the geography
//   birds                 the birds (birds.js): likewise; birds.near(x, z, reach) says which are where
//   kayakers              off the campsite beach (kayakers.js): its group is for the caller to add to the scene
//   animals               cows, horses and seals (animals.js): the same
//   buildings             the rows of buildings.json, for asking which one is where (src/debug/pick.js)
//   update(camera, dt, sea, time)    once a frame: floats the moored boats (harbour.js) and the lifeboat (lifeboat.js); also what brings in the built things near the camera (stream.js), and a new ctx.year
//   plainer(camera)       for the photo button: fewer triangles in the rocks until the next update
//   settle(camera)        for stills: resolves when all the built things that camera wants are there; the next frame draws their shadows afresh
// ctx.season: 'drawn' for the islands as modelled, in June and July, or a date (season.js); without it the plants go by the sea's own day.
// ctx.year is the year the islands are shown as, today's in the game: what was not built yet, or has gone, is left out. ctx.raceYear, where there is one, is the race menu's, for the launches at their moorings.
import * as THREE from 'three';
import { Lamps } from '../app/lamps.js';
import { createAnimals } from './animals.js';
import { createBracken } from './bracken.js';
import { createClose } from './close.js';
import { createFlowers } from './flowers.js';
import { setSeason } from './flowerland.js';
import { createSmoke } from './smoke.js';
import { createTents } from './tents.js';
import { createWashing } from './washing.js';
import { createGrass } from './grass.js';
import { GROUND_SCANS, groundMaterial } from './ground.js';
import { createHarbour } from './harbour.js';
import { createKayakers } from './kayakers.js';
import { createBirds } from './birds.js';
import { sceneryMaterial } from './material.js';
import { createLifeboat } from './lifeboat.js';
import { Mesh } from './mesh.js';
import { createPlants } from './plants.js';
import { seaWallCoat } from './made/quayseawall.js';
import { quaysOf, skin } from './quays.js';
import { carver } from '../scilly/carve.js';
import { FEET } from './made/feet.js';
import { createRocks } from './rocks.js';
import { lighten, loadScans } from './scans.js';
import { dateFor, gardenState } from './season.js';
import { createSlabs } from './slabs.js';
import { createStones } from './stones.js';
import { BuiltStream } from './stream.js';
import { LAYER, makeTextures } from './textures.js';

const SCANNED = 1.3; // the detail setting from which built things and the ground get their scanned surfaces; from 1 where the graphics card is measured to have time left (app/detail.js, spare)
const file = (name) => fetch(`${import.meta.env?.BASE_URL ?? '/'}scenery/${name}`).then((r) => { if (!r.ok) throw new Error(`${name}: ${r.status}`); return r; });

function geometry(a) { // of a Mesh's arrays()
  const g = new THREE.BufferGeometry();
  for (const [n, size, whole] of [['position', 3], ['normal', 3], ['color', 3, true], ['uv', 2], ['face', 2], ['kind', 4]]) g.setAttribute(n, new THREE.BufferAttribute(a[n], size, whole));
  return g.setIndex(new THREE.BufferAttribute(a.index, 1));
}

export async function createScenery(ctx, geography) {
  const group = new THREE.Group();
  const [buildings, quayFile, walls, plants, ground, stone, slabs] = await Promise.all([file('buildings.json').then((r) => r.json()), file('quays.json').then((r) => r.json()), file('walls.json').then((r) => r.json()), createPlants(ctx, file), groundMaterial(ctx.env), groundMaterial(ctx.env, true), file('slabs.json').then((r) => r.json())]);
  const rocks = await createRocks(file, stone), marks = makeTextures();
  const stuff = sceneryMaterial(ctx.env, marks, null, await lighten(marks, LAYER).catch((e) => { console.warn('scenery: walls and roofs stay as drawn', e); return null; }));
  const canvas = ctx.renderer?.domElement;
  const built = new BuiltStream({ files: { buildings, quays: quayFile, walls }, material: stuff, group, tall: () => (ctx.still?.height ?? (canvas?.height || 1080)) * (ctx.detail?.finer ?? 1) });
  let today = dateFor(ctx, ctx.query && { conditions: { date: ctx.query.get('date') ?? new Date().toISOString().slice(0, 10) } }), now = setSeason(today), gardens = gardenState(today), turned = 0; // the date the plants go by, and what it makes of them. The sea is not there yet, and will most likely have today's: what is built for another day is built again
  await built.begin(ctx.year, gardens);
  const ahead = ctx.still?.at && { position: new THREE.Vector3(...ctx.still.at), fov: ctx.still.fov }; if (ahead) built.settle(ahead); // a tool's picture: what stands there is made while the rest loads
  const lamps = new Lamps({ env: ctx.env, ask: (year) => built.ask({ windows: year }), phone: globalThis.matchMedia?.('(pointer: coarse)').matches });
  plants.group.name = 'plants'; rocks.group.name = 'rocks';
  group.add(plants.group, rocks.group, createSlabs(slabs, stone));
  for (const g of [plants.group, rocks.group]) g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  plants.close.traverse((o) => { o.castShadow = false; });
  const stones = geography.setStones && await createStones(ctx); if (stones) { stones.loose = rocks.loose; geography.setStones(stones); group.add(stones.group); }
  // walls with stains too fine for a colour at each corner wear a painted coat; `grain`: how far its lights and darks stand out of it
  const coat = async (s, picture, name, grain = 0) => {
    const g = new THREE.BufferGeometry(); for (const [k, v] of Object.entries(s)) g.setAttribute(k, new THREE.Float32BufferAttribute(v, k === 'uv' ? 2 : 3));
    const map = await new THREE.TextureLoader().loadAsync(new URL(`scenery/${picture}`, new URL(import.meta.env?.BASE_URL ?? '/', location.href)).href); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
    const wall = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map, ...(grain ? { bumpMap: map, bumpScale: grain } : {}), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); wall.receiveShadow = true; wall.name = name; group.add(wall); return wall;
  };
  for (const q of quaysOf(quayFile, ctx.year ?? 9999)) { const s = skin(q); if (s) await coat(s, 'quay-wall.webp', 'quay wall'); }
  const seaWalls = await Promise.all([false, true].map((since) => coat(seaWallCoat(since), 'quay-sea-wall.webp', "St Mary's Quay, sea wall", 1.5))), shown = () => seaWalls.forEach((w, i) => { w.visible = ((ctx.year ?? 9999) >= 2015) === !!i; }); shown();
  geography.setMaterial?.(ground);
  geography.setCarve?.(carver([...quayFile.quays, ...FEET], geography.heightAt));
  if (ahead) geography.settle?.(ahead.position, ahead.fov);
  const close = await createClose(ctx, geography.heightAt); group.add(close.group); lamps.more = close.lights;
  const tents = createTents(ctx, close); group.add(tents.group);
  const smoke = createSmoke(ctx), washing = createWashing(ctx, geometry, () => built.material); group.add(washing.group);
  // Fields behind the dunes that lie lower than a spring tide, where no sea gets in: a sheet just over the water there, which the sea is not drawn under (sea/index.js finds
  // it by its name). x and z from, x and z to: round the hollows, on ground above any tide, none of the sea in it.
  const dry = [[1790, -6130, 2046, -6008]].map(([x0, z0, x1, z1]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2)); m.name = 'water_mask fields'; m.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); m.layers.set(7); group.add(m); return m; }); // St Martin's campsite
  const grass = geography.land && ctx.renderer ? await createGrass(ctx, geography, close.stands.filter((s) => !s.grown)) : null; if (grass) group.add(grass.group);
  const bracken = grass && await createBracken(ctx, geography.heightAt, [...close.stands, ...tents.stands], stones, quayFile.quays); if (bracken) group.add(bracken.group);
  const flowers = grass && await createFlowers(ctx, geography.heightAt, [...close.stands, ...tents.stands], stones); if (flowers) group.add(flowers.group);
  const moored = await createHarbour(ctx, geography.heightAt); group.add(moored.group);
  const lifeboat = await createLifeboat(ctx, geography.heightAt); group.add(lifeboat.group);
  group.add(lamps.group);
  const kayakers = await createKayakers(ctx, geography.heightAt); // not in the group, as that is what the shadow maps of still things hold
  const animals = createAnimals(ctx, geography.heightAt); group.add(animals.stands);
  const birds = await createBirds(ctx, geography.heightAt); // likewise
  // The scanned surfaces come once this machine has shown it has power to spare, and go again if it turns out not to.
  let rich = null, richGround = null, asked = null; const hand = !ctx.query?.get('detail') && globalThis.matchMedia?.('(pointer: coarse)').matches; // phones keep the light one: these are 11 MB to fetch and 140 MB on the graphics card
  let land = ground;
  const dress = () => {
    const finer = ctx.detail?.finer ?? 1, want = (finer >= SCANNED || (finer >= 1 && !!ctx.detail?.spare)) && !hand;
    if (want && !asked) asked = loadScans(Object.keys(LAYER).map((n) => (n === 'glasshouse' ? null : n))).then(async (scans) => {
      const m = sceneryMaterial(ctx.env, marks, scans), probe = new THREE.Mesh(geometry(new Mesh().arrays()), m); probe.receiveShadow = true;
      await ctx.renderer?.compileAsync?.(probe, ctx.camera, ctx.scene); rich = m;
    }).then(async () => {
      const m = await groundMaterial(ctx.env, false, await loadScans(GROUND_SCANS)), probe = new THREE.Mesh(new THREE.PlaneGeometry(), m); probe.receiveShadow = true;
      await ctx.renderer?.compileAsync?.(probe, ctx.camera, ctx.scene); richGround = m;
    }).catch((e) => { console.warn('scenery: no scanned surfaces, so the light ones stay', e); });
    const now = rich && (want || (built.material === rich && finer >= 1)) ? rich : stuff;
    if (built.material !== now) { built.material = now; group.traverse((o) => { if (o.material === stuff || o.material === rich) o.material = now; }); }
    const earth = richGround && now === rich ? richGround : ground; if (land !== earth) { land = earth; geography.setMaterial?.(earth); }
    return want ? asked : null;
  };
  for (const g of [plants.group, rocks.group, stones?.group, bracken?.group, flowers?.group]) if (g) g.updateMatrixWorld = () => {}; // thousands of blocks that never move and stand where they are made
  return { group, kayakers, birds, animals, lamps, moored, plainer: (camera) => stones?.update(camera, 0.7), groundMaterial: ground, buildings: buildings.buildings, settle: (camera) => Promise.all([dress()?.then(dress), built.settle(camera), close.settle(camera), tents.settle(camera), lifeboat.settle(camera), kayakers.settle(camera), animals.settle(camera), moored.settle(camera), bracken?.settle(camera), flowers?.settle(camera, now), stones?.settle()]).then(() => { ctx.env.shade?.again(); }), update: (camera, dt, sea, time) => {
    const day = dateFor(ctx, sea); if (day !== today) { today = day; now = setSeason(day); turned = performance.now(); }
    dress(); lamps.update(ctx.renderer, camera, ctx.year, sea?.conditions?.time);
    moored.update(camera, sea, time, ctx.year, ctx.raceYear);
    lifeboat.update(camera, sea, time, ctx.year); kayakers.update(camera, dt, sea, time); birds.update(camera, dt, sea, time); animals.update(camera, dt, sea, time, today);
    for (const m of dry) m.position.y = (ctx.env.uniforms.uTide?.value ?? 0) + 0.45;
    plants.update(camera); rocks.update(camera, stones); stones?.update(camera);
    if (gardens !== gardenState(today) && (ctx.query.has('shot') || performance.now() - turned > 600)) gardens = gardenState(today); // once the day has rested, as the slider runs through a year
    built.begin(ctx.year, gardens); built.update(camera); shown(); // the photo map changes the year, and the date what flowers in the gardens
    grass?.update(camera); bracken?.update(camera); flowers?.update(camera, now); close.update(camera, today ?? sea?.conditions?.date); tents.update(camera, today ?? sea?.conditions?.date); smoke.update(camera, dt, sea); washing.update(camera, sea);
    ctx.env.shade.update(ctx.renderer, camera, [group, geography.group], ctx.query.has('shot'));
  } };
}
