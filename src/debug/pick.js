// What is at a place on the screen: the first solid thing there, or the water, by name where it has one.
import * as THREE from 'three';
import { unpack } from '../scenery/buildings.js';
import { gridRef } from './fly.js';

const FAR = 20000; // m
const round = (v, n = 1) => +v.toFixed(n);

// How far (x, z) is outside an outline of [x, z] points: 0 inside it.
export function outside(pts, x, z) {
  let inside = false, best = Infinity;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [ax, az] = pts[j], [bx, bz] = pts[i], dx = bx - ax, dz = bz - az;
    if ((az > z) !== (bz > z) && x < ax + ((z - az) / dz) * dx) inside = !inside;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    best = Math.min(best, Math.hypot(ax + dx * t - x, az + dz * t - z));
  }
  return inside ? 0 : best;
}

// The building within `reach` metres of a place, as 'building w232776301': w and its OpenStreetMap id, as in
// tools/scenery/facts.json. null if there is none.
export function buildingAt(rows, year, x, z, reach = 1.5) {
  let best = null, near = reach;
  for (const row of rows) {
    if ((row[1] && year < row[1]) || (row[2] && year >= row[2]) || Math.abs(row[3] / 10 - x) > 150 || Math.abs(row[4] / 10 - z) > 150) continue;
    const d = outside(unpack(row).outline, x, z);
    if (d < near) { near = d; best = row[0]; }
  }
  return best === null ? null : `building w${best}`;
}

// named: [[object, name], ...], the things that have names; the nearest one above what was hit is what it is called.
export class Picker {
  constructor({ camera, scene, sea, geography, scenery, year, named }) {
    Object.assign(this, { camera, scene, sea, geography, scenery, year, named });
    this.ray = new THREE.Raycaster(); this.ndc = new THREE.Vector2(); this.solid = null;
  }

  // Call when the box is started: which things are there to be hit.
  look() {
    this.solid = [];
    this.scene.traverseVisible((o) => { if (o.isMesh && o !== this.sea.sky.dome && !/^water_?mask/i.test(o.name)) this.solid.push(o); });
    this.names = new Map(this.named());
  }

  nameOf(o, p) {
    for (let q = o; q; q = q.parent) {
      const name = this.names.get(q);
      if (name === 'built') return buildingAt(this.scenery.buildings, this.year(), p.x, p.z) ?? 'a wall, quay or landmark';
      if (name === 'marks') return o.name || 'a sea mark';
      if (name) return name;
    }
    return o.name || 'something with no name';
  }

  // u, v: shares of the screen from its top left. null is the sky.
  at(u, v, t) {
    const { ray, sea } = this;
    ray.setFromCamera(this.ndc.set(u * 2 - 1, 1 - v * 2), this.camera); ray.near = 0.05; ray.far = FAR;
    const hit = ray.intersectObjects(this.solid, false)[0], { origin: o, direction: d } = ray.ray, p = new THREE.Vector3();
    // The water: down to the tide's level, then to the waves there.
    if (d.y < 0) {
      let k = (o.y - sea.conditions.tide.level) / -d.y;
      for (let i = 0; i < 4; i++) { ray.ray.at(k, p); k = (o.y - sea.sample(p.x, p.z, t, {}).y) / -d.y; }
      if (k > 0 && k < Math.min(hit?.distance ?? Infinity, FAR)) {
        ray.ray.at(k, p);
        return { on: 'the sea', at: p.toArray().map((q) => round(q)), grid: gridRef(p.x, p.z), away: round(k), depth: round(p.y - this.geography.heightAt(p.x, p.z)) };
      }
    }
    if (!hit) return null;
    return { on: this.nameOf(hit.object, hit.point), at: hit.point.toArray().map((q) => round(q)), grid: gridRef(hit.point.x, hit.point.z), away: round(hit.distance) };
  }
}
