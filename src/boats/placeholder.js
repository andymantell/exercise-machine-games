// A plain hull of a given length, beam and draught, standing in for a boat whose model is not in yet. An open gig
// gets six thwarts, oars and a rudder with the node names real gig models use (docs/conventions.md).
import * as THREE from 'three';

// Stations along the hull from stern (t = 0) to bow (t = 1).
function hullGeometry(L, B, D, H, sheer) {
  const N = 28, M = 12, pos = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, z = (t - 0.5) * L;
    // Fullness of the plan: fine at the bow, a narrow stern.
    const w = Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + t * 0.92)), 0.62) * (B / 2);
    const top = H + sheer * Math.pow(Math.abs(t - 0.5) * 2, 2);
    const keel = -D * (1 - Math.pow(Math.abs(t - 0.5) * 2, 6) * 0.6);
    for (let j = 0; j <= M; j++) {
      const a = (j / M - 0.5) * 2, s = Math.abs(a); // -1 one gunwale, 0 keel, +1 the other
      pos.push(Math.sign(a) * w * Math.pow(s, 0.55), keel + (top - keel) * Math.pow(s, 2.2), z);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = i * (M + 1) + j, b = a + M + 1;
    idx.push(a, a + 1, b, a + 1, b + 1, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function placeholderHull(b) {
  const { length: L, beam: B, draught: D } = b.dims;
  const g = new THREE.Group();
  const gig = b.kind === 'gig';
  const mat = (name, color) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.6, side: THREE.DoubleSide }); m.name = name; return m; };
  const hull = new THREE.Mesh(hullGeometry(L, B, D, gig ? 0.36 : 0.09 * L, gig ? 0.28 : 0.03 * L), mat('hull', 0xe9e4d6));
  hull.castShadow = true;
  g.add(hull);
  if (!gig) {
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(B * 0.6, 0.08 * L, L * 0.3), mat('cabin', 0xffffff));
    cabin.position.set(0, 0.12 * L, L * 0.12);
    g.add(cabin);
    return g;
  }
  const inside = mat('inside', 0xb58a55);
  // Seat 1 is bow, seat 6 is stroke. Which side each rows on: docs/conventions.md.
  for (let n = 1; n <= 6; n++) {
    const z = L * 0.3 - (n - 1) * 0.98, side = n % 2 ? 1 : -1; // odd oars to port (+X), even, stroke included, to starboard (-X)
    const half = (B / 2) * 0.93;
    const thwart = new THREE.Mesh(new THREE.BoxGeometry(half * 1.8, 0.03, 0.2), inside);
    thwart.position.set(0, 0.16, z);
    const seat = new THREE.Object3D();
    seat.name = `seat_${n}`;
    seat.position.set(-side * half * 0.45, 0.18, z);
    const oar = new THREE.Group();
    oar.name = `oar_${n}`;
    oar.position.set(side * half, 0.45, z - 0.35); // the thole pins, aft of the rower's seat
    const loom = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 3.9, 8).rotateZ(Math.PI / 2), inside);
    loom.position.x = side * 0.95;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.16, 0.015), mat('blade', 0xf2efe6));
    blade.position.x = side * 2.6;
    oar.add(loom, blade);
    g.add(thwart, seat, oar);
  }
  const cox = new THREE.Object3D();
  cox.name = 'cox';
  cox.position.set(0, 0.25, -L * 0.36);
  const rudder = new THREE.Group();
  rudder.name = 'rudder';
  rudder.position.set(0, 0, -L / 2);
  const r = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.7, 0.35), inside);
  r.position.set(0, 0, -0.17);
  rudder.add(r);
  g.add(cox, rudder);
  return g;
}
