// Pines grown by EZ-Tree (@dgreenheck/ez-tree 1.1.0, MIT, https://github.com/dgreenheck/ez-tree): a few
// variants are grown once at load, then drawn instanced where the trees stand. Two levels of detail keep it
// within a phone's budget: full trees near the raft, sparser ones (fewer branches and needles) further off, and
// past that the old low cones. Which tree uses which is redone a few times a second as the raft moves.
import * as THREE from 'three';
import { Tree } from '@dgreenheck/ez-tree';

const NEAR = 40, MID = 170; // m from the raft

// Grow one pine and return its two geometries scaled to 1 m tall, base at the origin, with plain materials
// (EZ-Tree's own leaf material moves vertices without the instance matrix, so it cannot be instanced).
function grow(preset, seed, lite) {
  const t = new Tree();
  t.loadPreset(preset);
  t.options.seed = seed;
  // Full trees: a little sparser than the preset, for the phone (about 10k triangles each).
  t.options.branch.children[0] = Math.round(t.options.branch.children[0] * 0.7);
  t.options.leaves.count = Math.round(t.options.leaves.count * 0.65);
  t.options.leaves.size *= 1.2;
  if (lite) {
    t.options.branch.children[0] = Math.round(t.options.branch.children[0] * 0.6);
    t.options.branch.sections[0] = 6; t.options.branch.sections[1] = 4;
    t.options.branch.segments[0] = 5; t.options.branch.segments[1] = 3;
    t.options.leaves.count = Math.round(t.options.leaves.count * 0.6);
    t.options.leaves.size *= 1.4;
    t.options.leaves.billboard = 'single';
  }
  t.generate();
  const bg = t.branchesMesh.geometry, lg = t.leavesMesh.geometry;
  bg.computeBoundingBox();
  const box = bg.boundingBox.clone().union(lg.boundingBox ?? (lg.computeBoundingBox(), lg.boundingBox));
  const s = 1 / (box.max.y - box.min.y);
  for (const g of [bg, lg]) { g.translate(0, -box.min.y, 0); g.scale(s, s, s); g.computeBoundingSphere(); }
  const bark = new THREE.MeshLambertMaterial({ map: t.branchesMesh.material.map, color: 0x8a7a6a });
  const needles = new THREE.MeshLambertMaterial({
    map: t.leavesMesh.material.map, alphaTest: 0.4, side: THREE.DoubleSide, color: 0xffffff, emissive: 0x0e1a0c,
  });
  return { bg, lg, bark, needles, tris: (bg.index.count + lg.index.count) / 3 };
}

// Up to `capacity` trees; update() is given the spots standing now ({ x, y, z, h, rot, colour }, river/valley.js).
export function makePines(capacity, { variants = 3 } = {}) {
  const group = new THREE.Group();
  const kinds = [];
  for (let v = 0; v < variants; v++) {
    const preset = ['Pine Medium', 'Pine Large', 'Pine Small'][v % 3];
    for (const lite of [false, true]) {
      const k = grow(preset, 1000 + v * 77, lite);
      k.lite = lite; k.variant = v;
      k.mb = new THREE.InstancedMesh(k.bg, k.bark, capacity);
      k.ml = new THREE.InstancedMesh(k.lg, k.needles, capacity);
      for (const m of [k.mb, k.ml]) { m.count = 0; m.frustumCulled = false; m.castShadow = !lite; m.receiveShadow = false; group.add(m); }
      k.ml.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 3), 3);
      kinds.push(k);
    }
  }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const far = []; // the spots past MID, for the cones
  let last = null;
  return {
    group,
    tris: kinds.map((k) => Math.round(k.tris)),
    // Re-sort the trees round (x, z); returns the spots now drawn as cones.
    update(x, z, spots, force = false) {
      if (!force && last && Math.hypot(x - last.x, z - last.z) < 4) return null;
      last = { x, z };
      for (const k of kinds) k.mb.count = k.ml.count = 0;
      far.length = 0;
      let k0count = 0;
      spots.forEach((s, i) => {
        const d = Math.hypot(s.x - x, s.z - z);
        if (d > MID) { far.push(s); return; }
        if (k0count >= capacity) return;
        k0count++;
        const k = kinds[(i % variants) * 2 + (d > NEAR ? 1 : 0)];
        q.setFromAxisAngle(up, s.rot);
        m.compose(p.set(s.x, s.y, s.z), q, sc.set(s.h, s.h, s.h));
        const j = k.mb.count++;
        k.ml.count++;
        k.mb.setMatrixAt(j, m); k.ml.setMatrixAt(j, m);
        k.ml.setColorAt(j, s.colour);
      });
      for (const k of kinds) { k.mb.instanceMatrix.needsUpdate = k.ml.instanceMatrix.needsUpdate = true; k.ml.instanceColor.needsUpdate = true; }
      return far;
    },
  };
}
