// A small self-bailing raft with an oar frame and a rower facing the stern. Local +z is the bow.
import * as THREE from 'three';
import { RAFT } from '../game/raft.js';

export function makeRaftModel() {
  const g = new THREE.Group();
  const L = RAFT.length, B = RAFT.beam, R = 0.24;
  const rubber = new THREE.MeshStandardMaterial({ color: 0xd8401c, roughness: 0.55 });
  const grey = new THREE.MeshStandardMaterial({ color: 0x2b2d30, roughness: 0.7 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xa8acb0, roughness: 0.35, metalness: 0.8 });
  const blade = new THREE.MeshStandardMaterial({ color: 0xf2c014, roughness: 0.5 });

  // Tube: a stadium outline, ends kicked up a little.
  const pts = [];
  const rEnd = B / 2 - R, straight = L / 2 - B / 2;
  for (let i = 0; i < 48; i++) {
    const t = (i / 48) * Math.PI * 2;
    let x = Math.cos(t) * rEnd, z = Math.sin(t) * rEnd;
    z += Math.sign(z) * straight;
    const kick = Math.pow(Math.max(0, Math.abs(z) - straight * 0.6) / (L / 2 - straight * 0.6), 2) * 0.22;
    pts.push(new THREE.Vector3(x, R + kick, z));
  }
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, R, 14, true), rubber);
  tube.castShadow = true;
  g.add(tube);
  // Floor
  const floorShape = new THREE.Shape();
  floorShape.absellipse(0, 0, rEnd, L / 2 - R, 0, Math.PI * 2);
  const floor = new THREE.Mesh(new THREE.ShapeGeometry(floorShape, 24), grey);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.06;
  g.add(floor);
  // A lid over the hull, drawn into depth only, after the solid things and before the water: the water (and
  // its particles) is not drawn inside the raft, where the solver's surface would show through the floor.
  const lid = new THREE.Mesh(new THREE.ShapeGeometry(floorShape, 24), new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true }));
  lid.rotation.x = -Math.PI / 2;
  lid.position.y = 2 * R;
  lid.renderOrder = 1;
  g.add(lid);
  // Thwarts
  for (const z of [-0.75, 0.75]) {
    const th = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, B - 2 * R, 12), rubber);
    th.rotation.z = Math.PI / 2;
    th.position.set(0, 0.2, z);
    g.add(th);
  }
  // Oar frame and seat
  const bar = (len, x, y, z, rotY) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, len, 8), metal);
    m.rotation.z = Math.PI / 2; m.rotation.y = rotY ?? 0;
    m.position.set(x, y, z);
    g.add(m);
  };
  bar(B, 0, 0.52, 0.45); bar(B, 0, 0.52, -0.45);
  for (const x of [-B / 2 + R, B / 2 - R]) {
    const side = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.9, 8), metal);
    side.rotation.x = Math.PI / 2;
    side.position.set(x, 0.52, 0);
    g.add(side);
  }
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.4), grey);
  seat.position.set(0, 0.58, 0.3);
  g.add(seat);

  // Rower: faces the stern (-z), sitting a little toward the bow.
  const rower = new THREE.Group();
  rower.position.set(0, 0.62, 0.3);
  g.add(rower);
  const jacket = new THREE.MeshStandardMaterial({ color: 0xf5d020, roughness: 0.7 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xc99a76, roughness: 0.8 });
  const helmetMat = new THREE.MeshStandardMaterial({ color: 0x1d6fd8, roughness: 0.4 });
  const torso = new THREE.Group();
  rower.add(torso);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.42, 4, 10), jacket);
  body.position.y = 0.38;
  body.castShadow = true;
  torso.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), skin);
  head.position.y = 0.8;
  torso.add(head);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), helmetMat);
  helmet.position.y = 0.82;
  torso.add(helmet);
  const legs = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.5, 4, 8), new THREE.MeshStandardMaterial({ color: 0x23272e }));
  legs.rotation.x = Math.PI / 2 - 0.3;
  legs.position.set(0, 0.05, -0.35);
  rower.add(legs);

  // Oars: pivot on the frame's sides.
  const oars = [];
  for (const side of [1, -1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * (B / 2 - R + 0.05), 0.6, 0.0);
    g.add(pivot);
    const shaftLen = 2.9, inboard = 0.85;
    const oar = new THREE.Group();
    pivot.add(oar);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, shaftLen, 8), grey);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = side * (shaftLen / 2 - inboard);
    oar.add(shaft);
    const bl = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.02, 0.17), blade);
    bl.position.x = side * (shaftLen - inboard - 0.2);
    oar.add(bl);
    oars.push({ pivot, oar, side, inboard });
  }
  // Arms: from the shoulders to the handles, redrawn each frame.
  const armMat = jacket;
  const arms = [0, 1].map(() => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), armMat);
    g.add(m);
    return m;
  });

  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  // phase: 0..1 through a stroke (drive in the first 40%); rowing: whether a stroke is going.
  function pose(phase, rowing, steer) {
    let sweep, dip, lean;
    if (!rowing) { sweep = 0.1; dip = 0.25; lean = 0; }
    else if (phase < 0.4) { const t = phase / 0.4; sweep = 0.7 - t * 1.25; dip = -0.18; lean = -0.35 + t * 0.7; }
    else { const t = (phase - 0.4) / 0.6; sweep = -0.55 + t * 1.25; dip = 0.22; lean = 0.35 - t * 0.7; }
    torso.rotation.x = -lean; // lean toward the stern at the catch
    for (const o of oars) {
      // Steering: one oar pushes while the other pulls.
      const s = steer ? steer * o.side * 0.5 : 0;
      o.oar.rotation.y = o.side * (sweep + s);
      o.oar.rotation.z = o.side * dip;
    }
    // Arms to the handles
    g.updateMatrixWorld(true);
    arms.forEach((arm, i) => {
      const o = oars[i];
      tmpA.set(o.side * 0.2, 0.62 + 0.62, 0.3 - Math.sin(lean) * 0.5);
      tmpB.set(-o.side * o.inboard, 0, 0);
      o.oar.localToWorld(tmpB);
      g.worldToLocal(tmpB);
      const mid = tmpA.clone().add(tmpB).multiplyScalar(0.5);
      const len = tmpA.distanceTo(tmpB);
      arm.position.copy(mid);
      arm.scale.set(1, len, 1);
      arm.quaternion.setFromUnitVectors(up, tmpB.clone().sub(tmpA).normalize());
    });
  }
  pose(0, false, 0);
  return { group: g, pose };
}
