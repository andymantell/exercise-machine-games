// A person sitting in a kayak and paddling it: the gig crews' body parts (race/figure.js) with a buoyancy aid, a hat, a spraydeck and a paddle, all one skinned mesh,
// so each paddler costs three draws. Nobody in particular: sizes, dress and the stroke are judged (docs/kayakers.md).
//
// The kayak's axes: x from her stern to her bow, y up from her keel, z to starboard.  new Paddler(look, seat).pose(turn, effort) with turn the stroke's phase in radians.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BODY, ball, figureParts, rings, tint } from '../race/figure.js';
import { figureMaterial } from '../race/figure-look.js';

const SHAFT = 1.02, GRIP = 0.33, SWEEP = 0.72; // m from the middle of the paddle to a tip, and to a hand; radians it swings each way
const UP = new THREE.Vector3(0, 1, 0), SIDE = new THREE.Vector3(1, 0, 0), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

function sheet(rows) { // rows of points, both sides seen
  const n = rows[0].length, pos = rows.flat(2), idx = [];
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = a + 1, c = a + n, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return tint(g, 1);
}
const twoSided = (g) => { const b = g.clone(), at = b.attributes.position.array, i = b.index.array, n = b.attributes.normal.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]]; for (let k = 0; k < n.length; k++) { n[k] = -n[k]; at[k] += n[k] * 0.004; } return mergeGeometries([g, b]); };
const strap = (points, wide, thick = 0.012) => { // a flat band along points, its width across x
  const at = new THREE.CatmullRomCurve3(points.map((p) => V(...p))), rows = [], t = V(), n = V();
  for (let i = 0; i <= 12; i++) { const p = at.getPointAt(i / 12); at.getTangentAt(i / 12, t); n.crossVectors(SIDE, t).normalize(); rows.push([[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([a, b]) => [p.x + (a * wide) / 2, p.y + n.y * b * thick / 2, p.z + n.z * b * thick / 2])); }
  return twoSided(sheet(rows));
};
const block = (w, h, d, x, y, z) => tint(new THREE.SphereGeometry(1, 14, 10).scale(1, 1, 1), 1).applyMatrix4(new THREE.Matrix4().makeScale(w / 2, h / 2, d / 2)).translate(x, y, z);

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
function vest() { // about the torso, whose hips are at 0 and shoulders at 0.49
  const foam = [rings([[0.15, 0.11, 0.1], [0.186, 0.146, 0.105], [0.194, 0.156, 0.15], [0.19, 0.152, 0.225], [0.196, 0.158, 0.27], [0.192, 0.152, 0.35, 0.004], [0.158, 0.134, 0.405, 0.004], [0.12, 0.1, 0.42]], 28, 3)];
  foam.push(block(0.13, 0.1, 0.05, -0.08, 0.31, 0.15), block(0.13, 0.1, 0.05, 0.08, 0.31, 0.15));
  const web = [rings([[0.19, 0.15, 0.222], [0.2, 0.162, 0.226], [0.2, 0.162, 0.252], [0.19, 0.15, 0.256]], 28, 3), strap([[0, 0.12, 0.16], [0, 0.26, 0.17], [0, 0.4, 0.145]], 0.014)];
  for (const s of [-1, 1]) web.push(strap([[s * 0.095, 0.36, 0.145], [s * 0.1, 0.47, 0.112], [s * 0.105, 0.535, 0.02], [s * 0.1, 0.48, -0.1], [s * 0.095, 0.36, -0.145]], 0.055));
  return { foam: mergeGeometries(foam), web: mergeGeometries(web) };
}
// Hats sit on the skull, whose middle is 0.115 over the neck.
function brimmed(droop, wide) {
  const rows = [], n = 36;
  for (const [r, y] of [[0.001, 0.142], [0.055, 0.138], [0.085, 0.112], [0.097, 0.07], [0.1, 0.045]]) rows.push([r, y, 0]);
  for (const k of [0.35, 0.7, 1]) rows.push([0.1 + wide * k, 0.045 - droop * k * k, k]);
  return twoSided(sheet(rows.map(([r, y, k]) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2, wave = k * k * (0.014 * Math.sin(3 * a + 1) + 0.008 * Math.sin(5 * a)); return [Math.sin(a) * r, y + wave + 0.115, Math.cos(a) * r * 1.16 - 0.006]; }))));
}
function cap() {
  const dome = [[0.001, 0.136], [0.05, 0.13], [0.08, 0.108], [0.094, 0.07], [0.096, 0.036]].map(([r, y]) => Array.from({ length: 29 }, (_, i) => { const a = (i / 28) * Math.PI * 2; return [Math.sin(a) * r, y + 0.115, Math.cos(a) * r * 1.17 - 0.006]; }));
  const peak = [0, 0.5, 1].map((k) => Array.from({ length: 13 }, (_, i) => { const a = (i / 12 - 0.5) * 2.1; return [Math.sin(a) * 0.09, 0.158 - 0.018 * k - 0.02 * Math.sin(a) ** 2, Math.cos(a) * 0.1 + 0.075 * k * Math.cos(a) ** 0.6]; }));
  return mergeGeometries([twoSided(sheet(dome)), twoSided(sheet(peak))]);
}
const shades = () => mergeGeometries([-1, 1].flatMap((s) => [tint(ball(0.024, 0.018, 0.009, s * 0.031, 0.13, 0.094), 1), tint(new THREE.BoxGeometry(0.004, 0.007, 0.1).translate(s * 0.079, 0.136, 0.045), 1)]));

// The spraydeck: from the rim it snaps under, up to a tube round the waist.
function skirt(rim, seat) {
  const loop = [...rim, rim[0]], c = V(seat.x, 0, 0), top = Math.max(...rim.map((p) => p[2])), rows = [[1.0, -0.03, 0.028], [1.0, 0.004, 0.03], [1.0, 0.014, 0.006], [0.72, 0.022, 0], [0.42, 0.034, 0], [0.16, 0.048, 0], [0, 0.075, 0], [0, 0.13, 0]].map(([k, up, out]) => loop.map(([x, y, z]) => {
    const a = Math.atan2(-y, x - c.x), l = Math.hypot(x - c.x, y) || 1, wx = c.x + Math.cos(a) * 0.142, wz = Math.sin(a) * 0.182;
    return [wx + (x + ((x - c.x) / l) * out - wx) * k, (k ? z * k + top * (1 - k) : top) + up, wz + (-y - (y / l) * out - wz) * k];
  }));
  return twoSided(sheet(rows));
}

let parts = null;
// look: { size, build, skin, hair, long, top, arms (long sleeves: 'top'), legs, vest, web, hat: 'cap' | 'brim' | 'floppy' | 'shades' | null, hatColour, shades, deck, paddle }
// seat: { x, y: the hips; water: how high the water stands on her, as y; rim: the cockpit's, or null for a boat one sits on; feet: { x, y, z } }
export class Paddler {
  constructor(look, seat) {
    parts ??= figureParts(); this.look = look; this.seat = seat; this.bones = []; this.at = {};
    const kinds = { cloth: [], hair: [], skin: [] }, c = new THREE.Color();
    const add = (bone, geo, colour, kind = 'cloth') => {
      this.at[bone] ??= this.bones.push(new THREE.Bone()) - 1; const g = geo.clone(), n = g.attributes.position.count, k = g.attributes.color, i = this.at[bone]; c.set(colour);
      for (let j = 0; j < n; j++) k.setXYZ(j, k.getX(j) * c.r, k.getY(j) * c.g, k.getZ(j) * c.b);
      g.deleteAttribute('uv'); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Uint16Array(n * 4).map((_, j) => (j % 4 ? 0 : i)), 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(new Float32Array(n * 4).map((_, j) => (j % 4 ? 0 : 1)), 4)); kinds[kind].push(g);
    };
    const { skin } = look; add('torso', parts.torso, look.top); add('neck', parts.neck, skin, 'skin'); add('head', parts.head, skin, 'skin'); add('head', look.long ? parts.hairLong : parts.hairShort, look.hair, 'hair');
    const v = vest(); add('torso', v.foam, look.vest); add('torso', v.web, look.web);
    const HAT = { cap, brim: () => brimmed(0.03, 0.062), floppy: () => brimmed(0.055, 0.085) }; if (look.hat) add('head', HAT[look.hat](), look.hatColour); if (look.shades) add('head', shades(), '#141416', 'skin');
    for (const s of ['L', 'R']) {
      add(`upper${s}`, parts.upperArm, skin, 'skin'); add(`upper${s}`, parts.sleeve, look.top); add(`fore${s}`, parts.foreArm, look.arms ?? skin, look.arms ? 'cloth' : 'skin'); add(`hand${s}`, parts.hand, skin, 'skin');
      if (!seat.rim) { add(`thigh${s}`, parts.thigh, look.legs); add(`shin${s}`, parts.shin, look.legs); add(`foot${s}`, parts.foot, look.feet ?? '#1c1d20'); }
    }
    if (seat.rim) add('boat', skirt(seat.rim, seat), look.deck);
    const p = look.paddle, wood = paddle(p); add('paddle', wood.blade, p.blade, 'skin'); add('paddle', wood.shaft, p.shaft, 'skin'); if (p.middle) add('paddle', wood.middle, p.middle, 'skin'); if (wood.mark) add('paddle', wood.mark, '#e8ecef', 'skin');
    const used = Object.keys(kinds).filter((k) => kinds[k].length), whole = mergeGeometries(used.map((k) => mergeGeometries(kinds[k])), true);
    this.mesh = new THREE.SkinnedMesh(whole, used.map((k) => figureMaterial(k))); this.mesh.name = 'a kayaker'; this.mesh.bindMode = THREE.DetachedBindMode;
    this.mesh.bind(new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4())), new THREE.Matrix4()); this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.boundingSphere = new THREE.Sphere(V(seat.x + 0.2, seat.y + 0.3, 0), 1.6);
    this.frame = new THREE.Matrix4().makeRotationY(Math.PI / 2).scale(V(look.size, look.size, look.size)).setPosition(seat.x, seat.y, 0); // a person faces +z, with their left at +x
    this.tilt = Math.asin(Math.min(0.85, ((seat.y - seat.water + 0.1) / look.size + 0.37) / (SHAFT - 0.2))); // how far it rocks, so that the blade is covered: the higher the seat, the steeper
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.q2 = new THREE.Quaternion(); this.tips = [V(), V()]; this.pose(0, 0);
  }
  put(bone, at, q, size = V(1, 1, 1)) { this.bones[this.at[bone]].matrixWorld.compose(at, q, size).premultiply(this.frame); }
  stick(bone, a, b) { const d = b.clone().sub(a), l = d.length(); this.put(bone, a, this.q2.setFromUnitVectors(UP, d.divideScalar(l)), V(1, l, 1)); }
  bend(one, two, from, to, la, lb, hint) { // a limb of two bones; returns its joint
    const d = to.clone().sub(from), l = Math.min(d.length(), (la + lb) * 0.998); d.normalize(); const x = (l * l + la * la - lb * lb) / (2 * l), side = hint.clone().addScaledVector(d, -hint.dot(d)).normalize();
    const mid = from.clone().addScaledVector(d, x).addScaledVector(side, Math.sqrt(Math.max(0, la * la - x * x))), end = from.clone().addScaledVector(d, l); this.stick(one, from, mid); this.stick(two, mid, end); return [mid, end];
  }
  // turn: the stroke. From 0 to pi the left blade is in the water, drawn from by the feet back to the hip; then the right. effort: 1 paddling, 0 at rest with the paddle across the lap.
  pose(turn, effort) {
    const { look, seat } = this, s = Math.sin(turn), c = Math.cos(turn), e = effort, dip = Math.sign(s) * Math.abs(s) ** 0.75, hips = V(0, 0, 0);
    const twist = -0.42 * c * e, lean = 0.09 + 0.05 * e, body = new THREE.Quaternion().setFromEuler(new THREE.Euler(lean, twist, -0.05 * s * e, 'YXZ'));
    this.put('torso', hips, body, V(look.build, 1, look.build)); const up = V(0, BODY.back, 0).applyQuaternion(body), face = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.04, twist * 0.25, 0, 'YXZ'));
    this.put('neck', up.clone().add(V(0, 0.02, 0)), face); this.put('head', up.clone().add(V(0, 0.075, 0.012)), face);
    // The paddle: rocked down to the side it pulls on, and swung back through the water. At rest it lies level over the lap.
    const mid = V(0.13 * s * e, 0.33 + 0.09 * e - 0.05 * Math.abs(s) * e, 0.36), swing = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -SWEEP * c * e, -this.tilt * dip * e, 'YZX')), along = SIDE.clone().applyQuaternion(swing);
    const cock = (-look.paddle.feather * (1 - THREE.MathUtils.clamp(s * 1.6, -1, 1))) / 2, held = swing.clone().multiply(new THREE.Quaternion().setFromAxisAngle(SIDE, (cock + 0.1) * e + (1 - e) * 0.9)); // the right wrist turns each blade square to its stroke
    this.put('paddle', mid, held); this.tips[0].copy(along).multiplyScalar(SHAFT - 0.2).add(mid).applyMatrix4(this.frame); this.tips[1].copy(along).multiplyScalar(-SHAFT + 0.2).add(mid).applyMatrix4(this.frame);
    if (seat.rim) this.bones[this.at.boat].matrixWorld.identity();
    ['L', 'R'].forEach((n, i) => {
      const side = i ? -1 : 1, hand = mid.clone().addScaledVector(along, side * GRIP), sh = V(side * BODY.shoulder * look.build, BODY.back - 0.055, 0).applyQuaternion(body), wrist = hand.clone().add(sh.clone().sub(hand).normalize().multiplyScalar(0.045));
      const [elbow, end] = this.bend(`upper${n}`, `fore${n}`, sh, wrist, BODY.upperArm, BODY.foreArm, V(side * 0.6, -1, -0.25)), x = along.clone().multiplyScalar(side), y = end.sub(elbow); y.addScaledVector(x, -y.dot(x)).normalize();
      this.put(`hand${n}`, hand, this.q.setFromRotationMatrix(this.m.makeBasis(x, y, V().crossVectors(x, y))));
      if (!seat.rim) { const k = look.size, foot = V(side * seat.feet.z / k, (seat.feet.y - seat.y) / k, (seat.feet.x - seat.x) / k); this.bend(`thigh${n}`, `shin${n}`, V(side * 0.09, 0, 0.02), foot, BODY.thigh, BODY.shin, V(side * 0.12, 1, 0)); this.put(`foot${n}`, foot, this.q.setFromAxisAngle(SIDE, -0.95)); }
    });
  }
}
export const paddleMesh = (kind) => { // a paddle on its own, laid along x with its blades flat
  const p = paddle(kind), c = new THREE.Color(), g = mergeGeometries([[p.blade, kind.blade], [p.shaft, kind.shaft], ...(kind.middle ? [[p.middle, kind.middle]] : []), ...(p.mark ? [[p.mark, '#e8ecef']] : [])].map(([q, hex]) => { const k = q.attributes.color; c.set(hex); for (let i = 0; i < k.count; i++) k.setXYZ(i, c.r, c.g, c.b); q.deleteAttribute('uv'); return q; }));
  return new THREE.Mesh(g.rotateX(Math.PI / 2), figureMaterial('skin'));
};
