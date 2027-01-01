// The modelled things (src/scenery/close.js) and the haze (src/app/air.js).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import * as THREE from 'three';
import { air, fit, glow } from '../src/app/air.js';
import { bend, lay, PLACES, spotOn } from '../src/scenery/close.js';
import { KINDS } from '../src/scenery/camping.js';
import { CAMPS, FILE, campText, camps, rests, text } from '../tools/close/rest.mjs';

const json = (f) => { const b = readFileSync(new URL(`../public/models/close/${f}.glb`, import.meta.url)); return JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString()); };
const triangles = (g) => g.meshes.flatMap((m) => m.primitives).reduce((n, p) => n + g.accessors[p.indices].count / 3, 0);

test('everything lies on the 1 m ground: after a change to PLACES or to the pitches, run node tools/close/rest.mjs', async () => {
  assert.equal(readFileSync(FILE, 'utf8'), text(await rests())); assert.equal(readFileSync(CAMPS, 'utf8'), campText(await camps()));
});

test('every modelled thing has its full version, and a light one a phone can carry', () => {
  for (const name of new Set([...PLACES.map((p) => p.name), ...KINDS])) {
    const full = json(name), lite = json(`${name}-lite`);
    assert.ok(triangles(lite) <= (/mule|zetor|ford|fergie|tealcart|redcart|bag|dexta|windtree|packshed|barn|toilets|glasshouse|slatehouse|lanestore|longbarn|oldstable|shelter|shed/.test(name) ? 16000 : 6000), `${name}: ${triangles(lite)} triangles`); assert.ok(triangles(full) > triangles(lite) * 1.5, name);
    const mid = json(`${name}-mid`); assert.ok(triangles(mid) <= triangles(full) && triangles(mid) <= 60000, `${name}: ${triangles(mid)} triangles in the middle one`); assert.equal(mid.images.length, 3, `${name}: run node tools/close/mid.mjs ${name}`);
    assert.equal(lite.images?.length ?? 0, /slatehouse|lanestore|longbarn|oldstable|barn|toilets|shelter|pavilion/.test(name) ? 1 : 0, `${name}: the light one has no pictures, or one from flat.mjs if it is all stones and slates`); assert.equal(full.images.length, 3);
  }
});

test('a thing lies on the ground beneath it and points where it is told', () => {
  const m = lay({ x: 10, z: 20, turn: 0.5, long: 6 }, (x) => 3 + x * 0.1), at = (u, h, v) => new THREE.Vector3(u, h, v).applyMatrix4(m);
  assert.ok(Math.abs(m.determinant() - 1) < 1e-9);
  for (const [u, v] of [[0.5, 0], [4, 0.9], [4, -0.9]]) { const p = at(u, 0, v); assert.ok(Math.abs(p.y - 3 - p.x * 0.1) < 0.01, `${p.y}`); }
  const bow = at(1, 0, 0).sub(at(0, 0, 0)); assert.ok(Math.abs(Math.atan2(bow.z, bow.x) - 0.5) < 0.01);
});

test('the haze is split into an even part and a glow about the sun', () => {
  const n = 64, sun = new THREE.Vector3(0.8, 0.1, -0.59).normalize(), row = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const az = ((i + 0.5) / n - 0.5) * 2 * Math.PI, g = glow(Math.sin(az) * sun.x - Math.cos(az) * sun.z); for (let k = 0; k < 3; k++) row[i * 3 + k] = [0.3, 0.4, 0.5][k] + [2, 1.5, 1][k] * g; }
  fit(row, n, sun).forEach((v, k) => assert.ok(Math.abs(v - [0.3, 0.4, 0.5][k]) < 1e-3));
  [2, 1.5, 1].forEach((v, k) => assert.ok(Math.abs(air.glow[k] - v) < 1e-2));
});

test('no material lets out a colour that is no number, endless or below nothing', () => {
  const c = THREE.ShaderChunk.opaque_fragment, at = (s) => { const i = c.indexOf(s); assert.ok(i >= 0, s); return i; };
  assert.ok(at('floatBitsToUint( outgoingLight )') < at('clamp( outgoingLight') && at('clamp( outgoingLight') < at('gl_FragColor ='));
});

test('a length of cliff bent along a line stands on it, its face to the sea, from foot to top', () => {
  const line = Array.from({ length: 21 }, (_, i) => [100 + i, 200, 3, 9]), g = new THREE.BoxGeometry(4, 3.9, 0.2).translate(0, 1.95, 0), scene = new THREE.Group(); scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial()));
  const box = bend(scene, { x: 110, y: 3, z: 200, bend: { line, from: 10, high: 3.9 } }).children[0].geometry.boundingBox;
  assert.ok(Math.abs(box.min.x + 2) < 1e-4 && Math.abs(box.max.x - 2) < 1e-4 && Math.abs(box.min.y) < 1e-4 && Math.abs(box.max.y - 6) < 1e-4);
  const one = new THREE.Group(); one.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, -3), new THREE.MeshBasicMaterial())); // -z is the model's sea side: to the right of the line, +z here
  assert.ok(bend(one, { x: 110, y: 3, z: 200, bend: { line, from: 10, high: 3.9 } }).children[0].geometry.boundingBox.min.z > 2);
});

test('a trailer or the Super Dexta may have moved since last time, and is in one place only', () => {
  const moving = PLACES.filter((p) => p.spot), days = Array.from({ length: 60 }, (_, i) => new Date(Date.UTC(2027, 3, 1 + i)).toISOString().slice(0, 10)); assert.ok(moving.length >= 15);
  for (const name of new Set(moving.map((p) => p.spot[0]))) { const n = moving.find((p) => p.spot[0] === name).spot[1]; assert.equal(new Set(days.map((d) => spotOn(name, n, d))).size, n, name); assert.equal(spotOn(name, n, undefined), 0); }
  for (const name of ['zetor', 'ford', 'bagtrailer', 'fergie', 'tealcart', 'redcart']) assert.ok(PLACES.filter((p) => p.name === name).length === 1 && !PLACES.find((p) => p.name === name).spot, `${name} stays where it is`);
  const d = moving.filter((p) => p.name === 'dexta'), c = moving.filter((p) => p.name === 'dextacart'); d.forEach((p, i) => assert.ok(Math.abs(Math.hypot(p.x - c[i].x, p.z - c[i].z) - 3.42) < 0.02, 'her trailer is hitched to her'));
});
