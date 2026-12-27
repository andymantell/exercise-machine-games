// The people in the gigs, and the oars they pull. GigRig finds a model's moving parts (docs/conventions.md) and swings
// them to the stroke; Crews draws every rower and cox in the race, a body part at a time, each part one instanced
// mesh, so a dozen crews cost a dozen draw calls.
//
// Fixed-seat rowing: the thwart does not slide, so the reach comes from the back and arms. Angles and body sizes are
// estimated from how gigs are rowed, not measured.
import * as THREE from 'three';
import { seeded } from './field.js';

const CATCH = 0.56, FINISH = -0.36; // radians the oar sweeps: blade to the bow at the catch, to the stern at the finish
const LEAN = [0.56, -0.3]; // the back: forward to the stern at the catch, laid back at the finish
const smooth = (t) => t * t * (3 - 2 * t);

export class GigRig {
  constructor(model) {
    this.model = model;
    model.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(model.matrixWorld).invert(), box = new THREE.Box3(), m = new THREE.Matrix4();
    const place = (o) => m.multiplyMatrices(inv, o.matrixWorld) && new THREE.Vector3().setFromMatrixPosition(m);
    this.oars = []; this.seats = []; this.feet = [];
    for (let n = 1; n <= 6; n++) {
      const oar = model.getObjectByName(`oar_${n}`), seat = model.getObjectByName(`seat_${n}`);
      if (oar) {
        // How far the oar runs each way from the pins, from its own shape: the short end is the handle.
        box.makeEmpty();
        oar.traverse((o) => {
          if (!o.isMesh) return;
          if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
          m.copy(oar.matrixWorld).invert().multiply(o.matrixWorld);
          box.union(o.geometry.boundingBox.clone().applyMatrix4(m));
        });
        const side = Math.sign(place(oar).x) || 1;
        const out = side > 0 ? box.max.x : -box.min.x, inn = side > 0 ? -box.min.x : box.max.x;
        this.oars[n] = { node: oar, side, handle: inn, tip: out, at: place(oar) };
      }
      if (seat) this.seats[n] = place(seat);
      const bar = model.getObjectByName(`stretcher_${n}`);
      if (bar) this.feet[n] = place(bar);
    }
    const cox = model.getObjectByName('cox');
    this.cox = cox ? place(cox) : null;
    this.rudder = model.getObjectByName('rudder');
    this.lean = 0; this.reach = 0; this.driving = false;
  }

  // phase 0..0.4 is the drive, the rest the recovery (Machine.phase).
  pose({ phase, rowing }, rudder = 0) {
    const drive = rowing && phase < 0.4;
    const p = !rowing ? 0.45 : drive ? smooth(phase / 0.4) : 1 - smooth((phase - 0.4) / 0.6); // 0 catch .. 1 finish
    const sweep = CATCH + (FINISH - CATCH) * p;
    this.lean = LEAN[0] + (LEAN[1] - LEAN[0]) * p;
    this.pull = p;
    // In the water on the drive; clear of it, and feathered, coming forward.
    const back = rowing && !drive ? (phase - 0.4) / 0.6 : 0;
    const out = !rowing ? 0.35 : drive ? 0 : Math.min(1, back * 7, (1 - back) * 7);
    this.driving = drive;
    for (const o of this.oars) {
      if (!o) continue;
      const wet = -Math.asin(Math.min(0.5, (o.at.y + 0.1) / o.tip)); // the blade just covered in flat water
      o.node.rotation.set(out * 1.2 * (rowing ? 1 : 0), -o.side * sweep, o.side * (wet + 0.17 * out), 'YZX');
    }
    if (this.rudder) this.rudder.rotation.y = rudder;
  }

  // A point along oar n in the boat's axes: r metres outboard of the pins (negative: inboard).
  along(n, r, out) {
    const o = this.oars[n];
    return out.set(o.side * r, 0, 0).applyEuler(o.node.rotation).add(o.at);
  }
}

// What crews wear. Sourced: Dolphin's men in navy T-shirts in 1994, a crew in plain white T-shirts and a cox in
// yellow oilskins in 1983 (photographs, by way of the gigs thread; docs/races.md). The rest is estimated: plain light
// shirts before club kit, then shirts in the gig's own colour.
export function kitFor(boat, year, hull = '#36566e') {
  if (year < 1990) return { shirts: ['#eeece6', '#eeece6', '#d9dde0', '#e9e2cf', '#eeece6', '#c9d3da'], shorts: ['#2c3440', '#4d5562', '#39414c'], cox: '#e3b92f' };
  if (boat.id === 'dolphin') return { shirts: ['#1b2744'], shorts: ['#15181d'], cox: '#1b2744' };
  const c = new THREE.Color(hull), l = {};
  c.getHSL(l);
  return { shirts: [l.l > 0.75 || l.l < 0.06 ? '#36566e' : hull], shorts: ['#15181d', '#1d2230'], cox: '#d8472b' };
}
const SKIN = ['#e2b08f', '#d9a07c', '#eac0a2', '#c98f6b', '#8d5a3c', '#e6b596'];
const HAIR = ['#3a2a1e', '#1f1a17', '#6b4a2c', '#a5803f', '#8a8178', '#4b3424'];

const ARM = 0.3, FORE = 0.29, THIGH = 0.44, SHIN = 0.44, BACK = 0.5;
const lathe = (pts, n = 12) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n);
// Limbs run from the origin along +Y, one unit long, and are stretched to fit.
const limb = (a, b, n = 8) => lathe([[0.001, -0.02], [a * 0.8, 0], [a, 0.1], [(a + b) / 2, 0.6], [b, 0.96], [b * 0.7, 1.02], [0.001, 1.03]], n);
function parts() {
  const torso = lathe([[0.001, -0.06], [0.15, -0.05], [0.16, 0.03], [0.145, 0.18], [0.17, 0.36], [0.185, 0.46], [0.13, 0.54], [0.06, 0.57], [0.001, 0.575]], 14).scale(1.12, 1, 0.68);
  const head = new THREE.SphereGeometry(0.1, 14, 10).scale(0.86, 1.18, 1).translate(0, 0.12, 0);
  const neck = new THREE.CylinderGeometry(0.05, 0.058, 0.12, 8);
  // Hair: a cap over the skull, its edge pulled down at the back and up off the face, a little uneven.
  const hair = new THREE.SphereGeometry(0.104, 16, 9, 0, Math.PI * 2, 0, Math.PI * 0.5), hp = hair.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    const x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i), low = 1 - y / 0.104, back = 0.5 - z / 0.208;
    hp.setXYZ(i, x * 0.88, y * 1.14 - low * (0.085 * back - 0.03) + 0.004 * Math.sin(x * 160) * low, z * 1.02 - 0.004);
  }
  hair.translate(0, 0.128, 0);
  hair.computeVertexNormals();
  return {
    torso, head, neck, hair,
    upperArm: limb(0.052, 0.04), foreArm: limb(0.041, 0.03), thigh: limb(0.082, 0.058, 9), shin: limb(0.055, 0.036),
    hand: new THREE.SphereGeometry(0.045, 8, 6).scale(1, 0.75, 1.1), foot: new THREE.BoxGeometry(0.09, 0.07, 0.25).translate(0, 0, 0.07),
  };
}
const PER = { torso: 1, head: 1, neck: 1, hair: 1, upperArm: 2, foreArm: 2, thigh: 2, shin: 2, hand: 2, foot: 2 };

const UP = new THREE.Vector3(0, 1, 0), ABOUT = new THREE.Quaternion(0, 1, 0, 0); // facing the other way
const v = () => new THREE.Vector3();

export class Crews {
  // gigs: [{ rig, kit }]
  constructor(gigs) {
    this.gigs = gigs;
    this.group = new THREE.Group();
    const n = gigs.length * 7;
    this.mesh = {};
    for (const [k, geo] of Object.entries(parts())) {
      const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.82 }), n * PER[k]);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false; mesh.castShadow = true;
      this.mesh[k] = mesh;
      this.group.add(mesh);
    }
    const c = new THREE.Color();
    gigs.forEach(({ kit }, g) => {
      const rnd = seeded(g * 101 + 7), pick = (a) => a[Math.floor(rnd() * a.length)];
      for (let i = 0; i < 7; i++) {
        const at = g * 7 + i, cox = i === 0, skin = pick(SKIN), shirt = cox ? kit.cox : kit.shirts[(i - 1) % kit.shirts.length], shorts = pick(kit.shorts);
        const set = (k, hex) => { for (let j = 0; j < PER[k]; j++) this.mesh[k].setColorAt(at * PER[k] + j, c.set(hex)); };
        set('torso', shirt); set('upperArm', cox || rnd() < 0.8 ? shirt : skin); set('foreArm', cox ? shirt : skin);
        for (const k of ['head', 'neck', 'hand']) set(k, skin);
        set('shin', cox ? shorts : skin); set('hair', pick(HAIR)); set('thigh', shorts); set('foot', '#2a2c30');
      }
    });
    this.a = v(); this.b = v(); this.c = v(); this.d = v(); this.e = v(); this.hip = v(); this.sh = v(); this.q = new THREE.Quaternion(); this.q2 = new THREE.Quaternion();
    this.m = new THREE.Matrix4(); this.one = v(); this.h1 = v(); this.h2 = v(); this.x = v(); this.y = v(); this.z = v();
  }

  put(k, i, pos, q, scale, world) {
    this.mesh[k].setMatrixAt(i, this.m.compose(pos, q, scale).premultiply(world));
  }

  // A two-bone limb from `from` to `to`, bending towards `hint`.
  bend(kA, kB, i, from, to, la, lb, hint, world) {
    const d = this.d.subVectors(to, from), len = Math.min(d.length(), (la + lb) * 0.998);
    d.normalize();
    const x = (len * len + la * la - lb * lb) / (2 * len), h = Math.sqrt(Math.max(0, la * la - x * x));
    const side = this.e.copy(hint).addScaledVector(d, -hint.dot(d)).normalize();
    const mid = this.c.copy(from).addScaledVector(d, x).addScaledVector(side, h);
    this.stick(kA, i, from, mid, world);
    this.stick(kB, i, mid, this.y.copy(from).addScaledVector(d, len), world);
  }
  stick(k, i, a, b, world) {
    this.x.subVectors(b, a);
    const l = this.x.length();
    this.q.setFromUnitVectors(UP, this.x.divideScalar(l));
    this.put(k, i, a, this.q, this.one.set(1, l, 1), world);
  }

  // hide: { gig, who } the person whose eyes the camera is in (who: 0 the cox, 1 to 6 a rower), or null.
  update(hide = null) {
    const { hip, sh, h1, h2, a, b, one } = this;
    this.gigs.forEach(({ rig }, g) => {
      const world = rig.model.matrixWorld;
      for (let i = 0; i < 7; i++) {
        const at = g * 7 + i, cox = i === 0, seat = cox ? rig.cox : rig.seats[i];
        const gone = !seat || (hide && hide.gig === g && hide.who === i);
        if (!seat) { for (const k in PER) for (let j = 0; j < PER[k]; j++) this.put(k, at * PER[k] + j, a.set(0, 0, 0), this.q.identity(), one.setScalar(0), world); continue; }
        // Rowers face the stern, the cox the bow. f: the way they face along z.
        const f = cox ? 1 : -1, lean = cox ? 0.06 - 0.05 * rig.lean : rig.lean * (1 + 0.05 * Math.sin(i * 2.3));
        hip.copy(seat); hip.y += 0.09;
        // The torso leans about the hips; its front is +z of its own axes.
        this.q2.setFromAxisAngle(this.x.set(1, 0, 0), f * lean);
        if (!cox) this.q2.multiply(this.q.setFromAxisAngle(UP, Math.PI));
        this.put('torso', at, hip, this.q2, one.set(1, 1, 1), world);
        const tilt = this.a.set(0, BACK, 0).applyAxisAngle(this.x.set(1, 0, 0), f * lean);
        sh.copy(hip).add(tilt);
        // Head up, looking level.
        const nod = f * lean * 0.45;
        this.q.setFromAxisAngle(this.x.set(1, 0, 0), nod);
        if (!cox) this.q.multiply(ABOUT);
        b.copy(sh); b.y += 0.075; b.z += f * lean * 0.05;
        this.put('neck', at, b, this.q, one.set(1, 1, 1), world);
        one.setScalar(gone ? 0 : 1);
        this.put('head', at, b.setY(b.y + 0.035), this.q, one, world);
        this.put('hair', at, b, this.q, one, world);
        // Hands: on the oar, or the yoke lines.
        const oar = rig.oars[i];
        if (!cox && oar) { rig.along(i, -(oar.handle - 0.06), h1); rig.along(i, -(oar.handle - 0.32), h2); }
        else { h1.set(seat.x - 0.17, seat.y + 0.2, seat.z + 0.26); h2.set(seat.x + 0.17, seat.y + 0.2, seat.z + 0.26); }
        if (h1.x > h2.x) { a.copy(h1); h1.copy(h2); h2.copy(a); }
        for (let j = 0; j < 2; j++) {
          const s = j ? 1 : -1, hand = j ? h2 : h1;
          a.copy(sh); a.x += s * 0.19; a.y -= 0.035;
          this.bend('upperArm', 'foreArm', at * 2 + j, a, hand, ARM, FORE, this.z.set(s * 0.5, -1, -f * 0.35), world);
          this.put('hand', at * 2 + j, this.y, this.q, one.set(1, 1, 1), world);
          // Feet braced on the stretcher.
          a.copy(hip); a.x += s * 0.085; a.y -= 0.02;
          const bar = rig.feet[i];
          if (bar) b.set(bar.x + s * 0.11, bar.y + 0.06, bar.z - f * 0.1);
          else b.set(seat.x + s * 0.11, seat.y - 0.2, seat.z + f * 0.7);
          this.bend('thigh', 'shin', at * 2 + j, a, b, THIGH, SHIN, this.z.set(s * 0.15, 1, 0), world);
          this.q.setFromAxisAngle(this.x.set(1, 0, 0), f > 0 ? -0.6 : 0.6);
          if (f < 0) this.q.multiply(ABOUT);
          this.put('foot', at * 2 + j, b, this.q, one.set(1, 1, 1), world);
        }
      }
    });
    for (const k in this.mesh) this.mesh[k].instanceMatrix.needsUpdate = true;
  }
}
