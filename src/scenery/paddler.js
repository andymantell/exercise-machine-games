// A person sitting in a kayak and paddling it: the gig crews' body parts (race/figure.js) with a buoyancy aid, a spraydeck and a paddle, all one skinned mesh, and a head with its
// hair and hat, which is a model (tools/close/heads.py) for kayakers.js to load into `head`. Nobody in particular: sizes, dress and the stroke are judged (docs/kayakers.md).
//
// The kayak's axes: x from her stern to her bow, y up from her keel, z to starboard.  new Paddler(look, seat).pose(turn, effort) with turn the stroke's phase in radians.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BODY, figureParts, tint } from '../race/figure.js';
import { figureMaterial } from '../race/figure-look.js';

const SHAFT = 1.02, GRIP = 0.33, SWEEP = 0.72; // m from the middle of the paddle to a tip, and to a hand; radians it swings each way
const UP = new THREE.Vector3(0, 1, 0), SIDE = new THREE.Vector3(1, 0, 0), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

function sheet(rows) { // rows of points, both sides seen
  const n = rows[0].length, pos = rows.flat(2), idx = [];
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = a + 1, c = a + n, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return tint(g, 1);
}
const twoSided = (g) => { const b = g.clone(), at = b.attributes.position.array, i = b.index.array, n = b.attributes.normal.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]]; for (let k = 0; k < n.length; k++) { n[k] = -n[k]; at[k] += n[k] * 0.004; } return mergeGeometries([g, b]); };
// One blade, its middle line along +x from `from` to the tip, dished, its face to -z. `cut` slants the tip, as on a touring paddle.
function blade(from, wide, cut) {
  const long = SHAFT - from, rows = [];
  for (let i = 0; i <= 14; i++) {
    const u = i / 14, half = (wide / 2) * Math.min(1, 0.16 + 1.25 * u ** 0.8) * Math.sqrt(Math.max(0.0004, 1 - Math.max(0, (u - 0.72) / 0.28) ** 2.4)), row = [];
    for (let j = 0; j <= 8; j++) { const v = j / 4 - 1; row.push([from + long * (u - cut * 0.13 * u * v), v * half, 0.03 * (v * v - 0.6) * u - 0.045 * u * u + (Math.abs(v) < 0.2 ? 0.004 : 0)]); }
    rows.push(row);
  }
  return twoSided(sheet(rows));
}
// kind: { blade, shaft, middle (its bare middle, if of another colour), feather: radians between the blades, mark: a white S on them }
function paddle({ feather, mark }) {
  const rod = (a, b, r) => tint(new THREE.CylinderGeometry(r, r, b - a, 12, 1).rotateZ(Math.PI / 2).translate((a + b) / 2, 0, 0), 1), turn = (g) => g.rotateY(Math.PI).rotateX(feather);
  const both = (make) => mergeGeometries([make(1), turn(make(-1))]);
  const S = (s) => { const c = [[0.75, 0.6], [0.2, 0.95], [-0.55, 0.7], [-0.45, 0.15], [0.45, -0.15], [0.55, -0.7], [-0.2, -0.95], [-0.75, -0.6]].map(([x, y]) => V(SHAFT - 0.23 + y * 0.075, x * 0.045, -0.035));
    return tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 24, 0.008, 5), 1).scale(1, s, 1); };
  return { blade: both((s) => blade(SHAFT - 0.46, 0.2, s)), shaft: rod(-SHAFT + 0.42, SHAFT - 0.42, 0.0145), middle: rod(-0.17, 0.17, 0.0152), ...(mark ? { mark: both(S) } : {}) };
}
// The spraydeck: from the rim it snaps under, up to a tube round the waist.
function skirt(rim, seat) {
  const loop = [...rim, rim[0]], c = V(seat.x, 0, 0), top = Math.max(...rim.map((p) => p[2])), rows = [[1.0, -0.03, 0.028], [1.0, 0.004, 0.03], [1.0, 0.014, 0.006], [0.72, 0.022, 0], [0.42, 0.034, 0], [0.16, 0.048, 0], [0, 0.075, 0], [0, 0.13, 0]].map(([k, up, out]) => loop.map(([x, y, z]) => {
    const a = Math.atan2(-y, x - c.x), l = Math.hypot(x - c.x, y) || 1, wx = c.x + Math.cos(a) * 0.105, wz = Math.sin(a) * 0.14;
    return [wx + (x + ((x - c.x) / l) * out - wx) * k, (k ? z * k + top * (1 - k) : top) + up, wz + (-y - (y / l) * out - wz) * k];
  }));
  return twoSided(sheet(rows));
}

// Turns, for the bones of a person: as tools/close/pose.py has them.
const frameOf = (a, b) => { const x = a.clone().normalize(), y = b.clone().addScaledVector(x, -b.dot(x)).normalize(); return new THREE.Matrix4().makeBasis(x, y, V().crossVectors(x, y)); };
const turned = (a, b, c, d) => new THREE.Quaternion().setFromRotationMatrix(frameOf(c, d).multiply(frameOf(a, b).transpose())); // takes direction a to c, and b as near as may be to d
const swing = (a, b) => new THREE.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
const twist = (q, axis) => 2 * Math.atan2(axis.x * q.x + axis.y * q.y + axis.z * q.z, q.w) , wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

let parts = null;
// look: { size, legs, deck, paddle }
// seat: { x, y: the hips; water: how high the water stands on her, as y; rim: the cockpit's, or null for a boat one sits on; feet: { x, y, z } }
export class Paddler {
  constructor(look, seat) {
    parts ??= figureParts(); this.look = look; this.seat = seat; this.bones = []; this.at = {}; this.last = [0, 0];
    const kinds = { cloth: [], skin: [] }, c = new THREE.Color();
    const add = (bone, geo, colour, kind = 'cloth') => {
      this.at[bone] ??= this.bones.push(new THREE.Bone()) - 1; const g = geo.clone(), n = g.attributes.position.count, k = g.attributes.color, i = this.at[bone]; c.set(colour);
      for (let j = 0; j < n; j++) k.setXYZ(j, k.getX(j) * c.r, k.getY(j) * c.g, k.getZ(j) * c.b);
      g.deleteAttribute('uv'); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Uint16Array(n * 4).map((_, j) => (j % 4 ? 0 : i)), 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(new Float32Array(n * 4).map((_, j) => (j % 4 ? 0 : 1)), 4)); kinds[kind].push(g);
    };
    if (!seat.rim) for (const s of ['L', 'R']) { add(`thigh${s}`, parts.thigh, look.legs); add(`shin${s}`, parts.shin, look.legs); add(`foot${s}`, parts.foot, look.feet ?? '#1c1d20'); }
    if (seat.rim) add('boat', skirt(seat.rim, seat), look.deck);
    const p = look.paddle, wood = paddle(p); add('paddle', wood.blade, p.blade, 'skin'); add('paddle', wood.shaft, p.shaft, 'skin'); if (p.middle) add('paddle', wood.middle, p.middle, 'skin'); if (wood.mark) add('paddle', wood.mark, '#e8ecef', 'skin');
    const used = Object.keys(kinds).filter((k) => kinds[k].length), whole = mergeGeometries(used.map((k) => mergeGeometries(kinds[k])), true);
    this.mesh = new THREE.SkinnedMesh(whole, used.map((k) => figureMaterial(k))); this.mesh.name = 'a kayaker'; this.bind(this.mesh, new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4())), new THREE.Matrix4());
    this.person = new THREE.Group(); this.person.name = 'a kayaker'; this.fit = null; // who sits there: see wear()
    this.frame = new THREE.Matrix4().makeRotationY(Math.PI / 2).scale(V(look.size, look.size, look.size)).setPosition(seat.x, seat.y, 0); // a person faces +z, with their left at +x
    this.tilt = Math.asin(Math.min(0.85, ((seat.y - seat.water + 0.1) / look.size + 0.37) / (SHAFT - 0.2))); // how far it rocks, so that the blade is covered: the higher the seat, the steeper
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.q2 = new THREE.Quaternion(); this.tips = [V(), V()]; this.pose(0, 0);
  }
  bind(mesh, skeleton, at) { mesh.bindMode = THREE.DetachedBindMode; mesh.bind(skeleton, at); mesh.castShadow = mesh.receiveShadow = true; mesh.boundingSphere = new THREE.Sphere(V(this.seat.x + 0.2, this.seat.y + 0.3, 0), 1.6); mesh.boundingBox = new THREE.Box3(V(-9, -9, -9), V(9, 9, 9)); }
  // Puts a loaded person (tools/close/people.py) on the seat, in a group of their own; one skeleton does for every version of them.
  wear(scene, dress = () => {}) {
    const out = new THREE.Group(); scene.updateMatrixWorld(true); scene.traverse((o) => { if (o.userData.bones) this.fit ??= this.read(o.userData); });
    scene.traverse((o) => { if (!o.isMesh) return; const m = new THREE.SkinnedMesh(o.geometry, o.material); m.name = 'a kayaker'; m.matrix.copy(o.matrixWorld); m.matrixAutoUpdate = false; /* packed points: three takes the bind matrix off again after the bones */ this.bind(m, this.body, o.matrixWorld.clone()); dress(o.material); out.add(m); }); this.person.add(out); this.pose(...this.last); return out;
  }
  read({ bones, at, grip, little }) {
    const v = (o) => Object.fromEntries(Object.entries(o).map(([k, p]) => [k, V(...p)])), f = { at: v(at), grip: v(grip), little: v(little), of: {} }; this.limbs = bones.map(() => new THREE.Bone()); bones.forEach((n, i) => { f.of[n] = this.limbs[i]; });
    this.body = new THREE.Skeleton(this.limbs, bones.map(() => new THREE.Matrix4())); return f;
  }
  // A person's bone: turned by q about its joint, which is now at `at`.
  move(bone, q, at) { const { x, y, z } = this.fit.at[bone]; this.fit.of[bone].matrixWorld.compose(at, q, V(1, 1, 1)).multiply(this.m.makeTranslation(-x, -y, -z)).premultiply(this.frame); }
  put(bone, at, q, size = V(1, 1, 1)) { this.bones[this.at[bone]].matrixWorld.compose(at, q, size).premultiply(this.frame); }
  stick(bone, a, b) { const d = b.clone().sub(a), l = d.length(); this.put(bone, a, this.q2.setFromUnitVectors(UP, d.divideScalar(l)), V(1, l, 1)); }
  bend(from, to, la, lb, hint) { // the joint in the middle of a limb of two bones
    const d = to.clone().sub(from), l = Math.min(d.length(), (la + lb) * 0.996); d.normalize(); const x = (l * l + la * la - lb * lb) / (2 * l), side = hint.clone().addScaledVector(d, -hint.dot(d)).normalize();
    return from.clone().addScaledVector(d, x).addScaledVector(side, Math.sqrt(Math.max(0, la * la - x * x)));
  }
  // turn: the stroke. From 0 to pi the left blade is in the water, drawn from by the feet back to the hip; then the right. effort: 1 paddling, 0 at rest with the paddle across the lap.
  pose(turn, effort) {
    this.last = [turn, effort]; const { look, seat, fit } = this, s = Math.sin(turn), c = Math.cos(turn), e = effort, dip = Math.sign(s) * Math.abs(s) ** 0.75;
    const wound = -0.42 * c * e, lean = 0.09 + 0.05 * e, body = new THREE.Quaternion().setFromEuler(new THREE.Euler(lean, wound, -0.05 * s * e, 'YXZ'));
    // The paddle: rocked down to the side it pulls on, and swung back through the water. At rest it lies level over the lap.
    const mid = V(0.13 * s * e, 0.33 + 0.09 * e - 0.05 * Math.abs(s) * e, 0.36), sweep = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -SWEEP * c * e, -this.tilt * dip * e, 'YZX')), along = SIDE.clone().applyQuaternion(sweep);
    const cock = (-look.paddle.feather * (1 - THREE.MathUtils.clamp(s * 1.6, -1, 1))) / 2, held = sweep.clone().multiply(new THREE.Quaternion().setFromAxisAngle(SIDE, (cock + 0.1) * e + (1 - e) * 0.9)); // the right wrist turns each blade square to its stroke
    this.put('paddle', mid, held); this.tips[0].copy(along).multiplyScalar(SHAFT - 0.2).add(mid).applyMatrix4(this.frame); this.tips[1].copy(along).multiplyScalar(-SHAFT + 0.2).add(mid).applyMatrix4(this.frame);
    if (seat.rim) this.bones[this.at.boat].matrixWorld.identity();
    else ['L', 'R'].forEach((n, i) => {
      const side = i ? -1 : 1, k = look.size, foot = V((side * seat.feet.z) / k, (seat.feet.y - seat.y) / k, (seat.feet.x - seat.x) / k), hip = V(side * 0.09, 0, 0.02), knee = this.bend(hip, foot, BODY.thigh, BODY.shin, V(side * 0.12, 1, 0)); this.stick(`thigh${n}`, hip, knee); this.stick(`shin${n}`, knee, foot); this.put(`foot${n}`, foot, this.q.setFromAxisAngle(SIDE, -0.95));
    });
    if (!fit) return;
    const { at, grip, little } = fit, go = (p) => p.clone().applyQuaternion(body), face = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.03, wound * 0.25, 0, 'YXZ')), nape = body.clone().slerp(face, 0.5), neck = go(at.neck), inBody = body.clone().invert();
    this.move('torso', body, go(at.torso)); this.move('neck', nape, neck); this.move('head', face, at.head.clone().sub(at.neck).applyQuaternion(nape).add(neck));
    ['L', 'R'].forEach((n, i) => {
      const side = i ? -1 : 1, a = at[`upper${n}`], b = at[`fore${n}`], w0 = at[`hand${n}`], one = b.clone().sub(a), two = w0.clone().sub(b), la = one.length(), lb = two.length(), sh = go(a), x = along.clone().multiplyScalar(side), hand = mid.clone().addScaledVector(x, GRIP), palm = w0.clone().sub(grip[n]);
      let back = sh.clone().sub(hand).add(V(0, 0.1, 0)), elbow, wrist, hq; // the wrist in line with the forearm, as near as the shaft allows
      for (let k = 0; k < 4; k++) { hq = turned(little[n], palm, x, back); wrist = palm.clone().applyQuaternion(hq).add(hand); elbow = this.bend(sh, wrist, la, lb, V(side * 0.6, -1, -0.25)); back = elbow.clone().sub(wrist); }
      const up = elbow.clone().sub(sh), fore = wrist.clone().sub(elbow), h0 = V().crossVectors(one, two), h1 = V().crossVectors(up, fore), arm = turned(one, h0, up, h1), low = turned(two, h0, fore, h1), hang = body.clone().multiply(swing(one, up.clone().applyQuaternion(inBody))), axis = fore.clone().normalize();
      const turnBy = wrap(twist(hq.clone().multiply(low.clone().invert()), axis)), half = new THREE.Quaternion().setFromAxisAngle(axis, turnBy / 2).multiply(low);
      this.move(`sho${n}`, body.clone().slerp(hang, 0.5), sh); this.move(`upper${n}`, hang, sh); this.move(`arm${n}`, arm, sh); this.move(`fore${n}`, low, elbow); this.move(`turn${n}`, half, elbow); this.move(`hand${n}`, hq, wrist);
    });
  }
}
export const paddleMesh = (kind) => { // a paddle on its own, laid along x with its blades flat
  const p = paddle(kind), c = new THREE.Color(), g = mergeGeometries([[p.blade, kind.blade], [p.shaft, kind.shaft], ...(kind.middle ? [[p.middle, kind.middle]] : []), ...(p.mark ? [[p.mark, '#e8ecef']] : [])].map(([q, hex]) => { const k = q.attributes.color; c.set(hex); for (let i = 0; i < k.count; i++) k.setXYZ(i, c.r, c.g, c.b); q.deleteAttribute('uv'); return q; }));
  return new THREE.Mesh(g.rotateX(Math.PI / 2), figureMaterial('skin'));
};
