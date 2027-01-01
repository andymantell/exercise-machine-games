// The campsites' tents, whoever is there on the day (camping.js). The light models are drawn many at once, each in its own two colours: those within NEAR of the eye, and beyond it ones of a few
// hundred triangles (tools/close/camp.mjs). Right beside the eye each changes to its middle or full model, as the other modelled things do (close.js).
//
// createTents(ctx, close) gives { group, stands, update(camera, date), settle(camera) }. stands: the ground of every pitch, for the bracken to keep off. No date, as on the photo map: no tents.
import * as THREE from 'three';
import { KINDS, SITES, campOn, groundKey } from './camping.js';
import { DYE, mirror } from './close.js';
import GROUND from './made/camps.gen.js';

const SEEN = 2500, SMALL = 350, NEAR = 260, REACH = 90, MIDDLE = 60, BY = 28, FINE = 1.3, LEAST = 0.7, PALE = 0.3; // m, as in close.js. NEAR: how far off the far shape takes over, at detail 1
const DYED = new Set(['tentframe', 'tenttunnel', 'tentdome', 'tentridge']), MOST = 200; // whose models have their paint in green and magenta; and the most of one kind drawn at once
const STEP = 4; // m: how far the eye goes before it is worked out again which is drawn how

// How one lies: on the slope of the ground beneath it.
export function pitchOn({ x, z, turn, size }, [y, gx, gz]) {
  const c = Math.cos(turn), s = Math.sin(turn), u = new THREE.Vector3(c, gx * c + gz * s, s).normalize(), v = new THREE.Vector3(-s, gz * c - gx * s, c), up = new THREE.Vector3().crossVectors(v, u).normalize(); v.crossVectors(u, up);
  return new THREE.Matrix4().makeBasis(u, up, v).setPosition(x, y, z).scale(new THREE.Vector3(size, size, size));
}

// Each in its own hull and trim, two colours that come with its place.
function manyDyed(m, env) {
  const d = mirror(m.clone(), env, PALE), old = d.onBeforeCompile, was = d.customProgramCacheKey();
  d.customProgramCacheKey = () => `tents ${was}`;
  d.onBeforeCompile = (s, r) => {
    old.call(d, s, r);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aHull, aTrim; varying vec3 vHull, vTrim;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHull = aHull; vTrim = aTrim;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vHull, vTrim;\n${DYE}`).replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = dyed( diffuseColor.rgb, vHull, vTrim );');
  };
  return d;
}

export function createTents(ctx, close) {
  const group = new THREE.Group(), many = new Map(), at = new THREE.Vector3(Infinity), hue = new THREE.Color(), lie = new THREE.Matrix4(); group.name = 'tents';
  let here = [], day = null, year = null, finer = 0;
  // One kind, in its light or its far shape: fetched when one of it first comes into sight.
  const kind = (name, far) => {
    const key = `${name}${far ? '-far' : '-lite'}`; if (many.has(key)) return many.get(key);
    const k = { mesh: null, fit: null, list: [], asked: null }; many.set(key, k);
    k.asked = close.load(key).then((scene) => {
      let one; scene.traverse((o) => { if (o.isMesh) one = o; }); scene.updateMatrixWorld(true); k.fit = one.matrixWorld.clone();
      const g = one.geometry.clone(), mesh = new THREE.InstancedMesh(g, DYED.has(name) ? manyDyed(one.material, ctx.env) : mirror(one.material.clone(), ctx.env, PALE), MOST); mesh.name = key;
      if (DYED.has(name)) for (const a of ['aHull', 'aTrim']) g.setAttribute(a, new THREE.InstancedBufferAttribute(new Float32Array(MOST * 3), 3));
      mesh.castShadow = mesh.receiveShadow = true; mesh.count = 0; mesh.visible = false; mesh.matrixAutoUpdate = false; group.add(mesh); k.mesh = mesh; at.x = Infinity;
    }, (e) => console.warn(`${key}: no model, so these tents are left out`, e));
    return k;
  };
  const fill = (k) => {
    const { mesh, list } = k; if (!mesh) return; const g = mesh.geometry; mesh.count = Math.min(MOST, list.length); mesh.visible = mesh.count > 0; if (!mesh.count) return;
    for (let i = 0; i < mesh.count; i++) { const t = list[i]; mesh.setMatrixAt(i, lie.multiplyMatrices(t.matrix, k.fit)); if (g.attributes.aHull) { hue.set(t.dye).toArray(g.attributes.aHull.array, i * 3); hue.set(t.trim).toArray(g.attributes.aTrim.array, i * 3); } }
    for (const a of [mesh.instanceMatrix, g.attributes.aHull, g.attributes.aTrim]) if (a) a.needsUpdate = true;
    mesh.computeBoundingSphere(); mesh.boundingBox = null;
  };
  const gone = (t) => { for (const k of ['mid', 'full']) if (t[k]) { t[k].removeFromParent(); t[k] = null; } t.over = true; };
  const update = (camera, date) => {
    const now = ctx.detail?.finer ?? 1, y = ctx.year ?? null, p = camera.position, waits = [], today = date ?? null;
    if (today !== day || y !== year) {
      day = today; year = y; at.x = Infinity; here.forEach(gone);
      here = day ? SITES.flatMap((site) => campOn(site, day)).map((t) => ({ ...t, matrix: pitchOn(t, GROUND[groundKey(t)]), mid: null, full: null, asked: {} })) : [];
      ctx.env.shade?.again?.();
    }
    if (now === finer && at.distanceTo(p) < STEP) return waits; finer = now; at.copy(p);
    for (const k of many.values()) k.list.length = 0;
    for (const t of here) {
      const tent = t.dye !== undefined, d = Math.hypot(p.x - t.x, p.y - t.matrix.elements[13], p.z - t.z); if (d > (tent ? SEEN : SMALL)) continue;
      const want = now < LEAST ? null : now >= FINE ? (d < REACH * now ? 'full' : null) : d < (tent ? MIDDLE : BY) * now ? 'mid' : null;
      if (want && !t[want]) waits.push(t.asked[want] ??= close.load(want === 'full' ? t.name : `${t.name}-mid`).then((s) => { if (t.over) return; t[want] = close.place(s, t.matrix, { pale: PALE, ...(DYED.has(t.name) && { dye: t.dye, trim: t.trim }) }); t[want].visible = false; at.x = Infinity; }, (e) => console.warn(`${t.name}: the ${want} model did not load`, e)));
      const show = want && t[want] ? want : null; for (const k of ['mid', 'full']) if (t[k]) t[k].visible = k === show;
      if (!show) { const k = kind(t.name, d > NEAR * now); k.list.push(t); if (!k.mesh) waits.push(k.asked); }
    }
    for (const k of many.values()) fill(k);
    return waits;
  };
  const stands = SITES.flatMap((s) => s.pitches.map((p) => ({ x: p.x, z: p.z, u: [Math.cos(p.turn), Math.sin(p.turn)], a: 2.7, b: 2 })));
  return { group, stands, update, settle: async (camera) => { for (let i = 0; i < 3; i++) await Promise.all(update(camera, day)); } };
}
