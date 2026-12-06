// The valley drawn round the raft, a stretch of river at a time: land, the drawn river beyond the solvers'
// windows, and the trees (EZ-Tree pines near, cones far). Stretches are made by the river's worker (baker.js)
// ahead of the raft and dropped behind it, so the river can grow for as long as a session lasts.
import * as THREE from 'three';
import { makeFarWaterMaterial, makeFarWaterMesh } from './water.js';
import { makePines } from './trees.js';
import { SETTLE } from '../river/course.js';

export const STRETCH = 100; // m of river a stretch
const BEHIND = 160, AHEAD = 640; // m kept behind and ahead of the raft
const CAPACITY = 4000; // trees drawn at most

function makeCones(capacity) {
  const trunk = new THREE.CylinderGeometry(0.12, 0.2, 1, 5);
  trunk.translate(0, 0.5, 0);
  const crown = new THREE.ConeGeometry(1, 1, 7);
  crown.translate(0, 0.5, 0);
  const mTrunk = new THREE.InstancedMesh(trunk, new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 1 }), capacity);
  const mCrown = new THREE.InstancedMesh(crown, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), capacity);
  mCrown.castShadow = true;
  for (const m of [mTrunk, mCrown]) { m.frustumCulled = false; m.count = 0; }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const group = new THREE.Group();
  group.add(mTrunk, mCrown);
  return {
    group,
    show(list) {
      let c = 0;
      for (const t of list) {
        if (c >= capacity) break;
        q.setFromAxisAngle(up, t.rot);
        m.compose(p.set(t.x, t.y, t.z), q, sc.set(1, t.h * 0.35, 1));
        mTrunk.setMatrixAt(c, m);
        m.compose(p.set(t.x, t.y + 0.2 + t.h * 0.2, t.z), q, sc.set(t.r, t.h * 0.85, t.r));
        mCrown.setMatrixAt(c, m);
        mCrown.setColorAt(c, t.cone);
        c++;
      }
      mTrunk.count = mCrown.count = c;
      mTrunk.instanceMatrix.needsUpdate = mCrown.instanceMatrix.needsUpdate = true;
      if (mCrown.instanceColor) mCrown.instanceColor.needsUpdate = true;
    },
  };
}

export class Valley {
  // pines: false for cones only.
  constructor(baker, course, env, noise, { pines = true } = {}) {
    this.baker = baker;
    this.course = course;
    this.group = new THREE.Group();
    this.land = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 });
    this.water = makeFarWaterMaterial(noise, env, { rect: 'uWindowC' });
    this.cones = makeCones(CAPACITY);
    this.group.add(this.cones.group);
    this.pines = pines ? makePines(CAPACITY) : null;
    if (this.pines) this.group.add(this.pines.group);
    this.stretches = new Map(); // index -> { meshes, spots } or 'pending'
    this.spots = [];
    this.busy = 0;
    this.dirty = true;
  }

  // The stretches the raft at s wants: from BEHIND behind it to AHEAD ahead, never past where the course can
  // still change (SETTLE from its growing end).
  wanted(s) {
    const end = this.course.closed ? this.course.length : this.course.length - SETTLE;
    const last = Math.ceil(end / STRETCH) - 1 - (this.course.closed ? 0 : 1);
    const a = Math.max(0, Math.floor((s - BEHIND) / STRETCH)), b = Math.min(last, Math.floor((s + AHEAD) / STRETCH));
    return { a, b };
  }

  // Ask for what is missing (nearest first, two at a time) and drop what is behind. Returns a promise that
  // settles when everything wanted now is made (for loading screens).
  update(s) {
    const { a, b } = this.wanted(s);
    for (const [k, v] of this.stretches)
      if ((k < a || k > b) && v !== 'pending') {
        for (const m of v.meshes) { this.group.remove(m); m.geometry.dispose(); }
        this.stretches.delete(k);
        this.dirty = true;
      }
    const jobs = [];
    for (let k = a; k <= b && this.busy < 2; k++) {
      if (this.stretches.has(k)) continue;
      this.stretches.set(k, 'pending');
      this.busy++;
      jobs.push(this.baker.chunk(k * STRETCH, Math.min((k + 1) * STRETCH, this.course.length)).then((r) => {
        this.busy--;
        const { a: a2, b: b2 } = this.wanted(this.lastS ?? s);
        if (k < a2 || k > b2) { this.stretches.delete(k); return; }
        const meshes = [this.landMesh(r.land), makeFarWaterMesh(r.water, this.water)];
        for (const m of meshes) this.group.add(m);
        const spots = r.spots.map((t) => ({ ...t, colour: new THREE.Color().setHSL(...t.colour), cone: new THREE.Color().setHSL(...t.cone) }));
        this.stretches.set(k, { meshes, spots });
        this.dirty = true;
      }, (e) => { this.busy--; this.stretches.delete(k); throw e; }));
    }
    this.lastS = s;
    return Promise.all(jobs);
  }

  // Everything wanted round s, made before returning (start, and a jump).
  async fill(s) {
    for (;;) {
      await this.update(s);
      const { a, b } = this.wanted(s);
      let done = true;
      for (let k = a; k <= b; k++) if (!(this.stretches.get(k)?.meshes)) done = false;
      if (done) return;
    }
  }

  landMesh(d) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(d.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(d.col, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(d.nrm, 3));
    geo.setIndex(new THREE.BufferAttribute(d.idx, 1));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, this.land);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    return mesh;
  }

  // Trees: which are pines and which cones, round the camera.
  trees(x, z) {
    if (this.dirty) {
      this.spots = [];
      for (const v of this.stretches.values()) if (v.spots) for (const t of v.spots) this.spots.push(t);
    }
    const force = this.dirty;
    this.dirty = false;
    if (!this.pines) { if (force) this.cones.show(this.spots); return; }
    const far = this.pines.update(x, z, this.spots, force);
    if (far) this.cones.show(far);
  }

  get tris() { return this.pines?.tris; }
}
