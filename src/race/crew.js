// The people in the gigs, and the oars they pull. GigRig finds a model's moving parts (docs/conventions.md) and swings
// them to the stroke; Crews draws every rower and cox in the race, a body part at a time, each part one instanced
// mesh, so a dozen crews cost a dozen draw calls.
//
// The stroke is a pilot gig club's own (Torridge, "Best Practice Rowing Procedures", 2023: docs/races.md has what it
// says). The seat is fixed. Legs first, then the back, then the arms; hands away before the body on the way forward; the
// blade just covered and level all through the drive, whatever the boat is doing, out square, then feathered. The
// angles that source leaves out are estimated from how gigs are rowed, and so are body sizes.
import * as THREE from 'three';
import { seeded } from './field.js';
import { BODY, figureParts } from '../scenery/figure.js';
import { figureMaterial } from '../scenery/figure-look.js';

const CATCH = 0.56, FINISH = -0.36; // radians the oar sweeps: blade to the bow at the catch, to the stern at the finish
const LEAN = [0.56, -0.55]; // the back: forward to the stern at the catch, laid back at the finish
const SLIDE = [-0.05, 0.05]; // m: perched on the front edge of the thwart at the catch, pushed back by the legs
const FEATHER = 0.65; // radians, 37 degrees: the source has 30 to 45
const HOOD = 0.17; // the blade's top edge 10 degrees towards the stern at the catch, and to the bow at the finish
const COVER = 0.1; // m from the surface to the middle of a blade 0.18 m deep: just covered
const CLEAR = 0.27; // m the blade is carried over the water, coming forward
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
        this.oars[n] = { node: oar, side, handle: inn, tip: out, at: place(oar), tilt: null };
      }
      if (seat) this.seats[n] = place(seat);
      const bar = model.getObjectByName(`stretcher_${n}`);
      if (bar) this.feet[n] = place(bar);
    }
    const cox = model.getObjectByName('cox');
    this.cox = cox ? place(cox) : null;
    this.rudder = model.getObjectByName('rudder');
    this.lean = 0; this.slide = 0; this.driving = false;
    this.p = new THREE.Vector3();
  }

  // phase 0..0.4 is the drive, the rest the recovery (Machine.phase).
  // surface(x, z): the height of the sea there, so each rower can set their blade to it; without it the sea is flat.
  // The model must stand where the boat is.
  pose({ phase, rowing }, rudder = 0, surface = null, dt = 0) {
    const drive = rowing && phase < 0.4;
    const p = !rowing ? 0.45 : drive ? smooth(phase / 0.4) : 1 - smooth((phase - 0.4) / 0.6); // 0 catch .. 1 finish
    const sweep = CATCH + (FINISH - CATCH) * p;
    // The arms stay straight while the legs and back move the handle, and do the last third alone. The same path taken
    // backwards sends the hands away first.
    const legs = Math.min(1, p / 0.3), back = smooth(Math.min(1, p / 0.68));
    this.slide = SLIDE[0] + (SLIDE[1] - SLIDE[0]) * legs;
    this.lean = LEAN[0] + (LEAN[1] - LEAN[0]) * back;
    // In the water on the drive; clear of it, and feathered, coming forward.
    const home = rowing && !drive ? (phase - 0.4) / 0.6 : 0;
    const out = !rowing ? 0.35 : drive ? 0 : Math.min(1, home * 7, (1 - home) * 7);
    this.driving = drive;
    for (const o of this.oars) {
      if (!o) continue;
      const roll = !rowing ? 0 : drive ? HOOD * (2 * p - 1) : FEATHER * out + HOOD * (1 - out) * (home < 0.5 ? 1 : -1);
      const mid = o.tip - 0.25, over = CLEAR * out - COVER * (1 - out); // where the blade's middle should be
      const set = (tilt) => o.node.rotation.set(roll, -o.side * sweep, o.side * tilt, 'YZX');
      let tilt = Math.asin(Math.max(-0.5, Math.min(0.5, (over - o.at.y) / mid)));
      if (surface) {
        const again = o.want !== undefined; if (again) tilt = o.want; // where it was a frame ago is so near that one look at the water does
        for (let k = again ? 1 : 0; k < 2; k++) {
          set(tilt);
          const w = this.p.set(o.side * mid, 0, 0).applyEuler(o.node.rotation).add(o.at).applyMatrix4(this.model.matrixWorld);
          tilt += (surface(w.x, w.z) + over - w.y) / mid;
        }
        o.want = tilt = Math.max(-0.42, Math.min(0.2, tilt)); // as far as the hands can go
        // Hands follow the water in about a tenth of a second.
        if (o.tilt !== null && dt) tilt = o.tilt + (tilt - o.tilt) * (1 - Math.exp(-dt / 0.05));
      } else o.want = undefined;
      o.tilt = tilt;
      set(tilt);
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

const PER = { torso: 1, neck: 1, head: 1, hairShort: 1, hairLong: 1, upperArm: 2, sleeve: 2, foreArm: 2, hand: 2, thigh: 2, shorts: 2, shin: 2, foot: 2 };

const ROOM = 14, FAR = 2500; // m: round a gig, her crew and their shadow; and beyond this nobody can be made out
const UP = new THREE.Vector3(0, 1, 0), ABOUT = new THREE.Quaternion(0, 1, 0, 0); // facing the other way
const v = () => new THREE.Vector3();

export class Crews {
  // gigs: [{ rig, kit }]
  constructor(gigs) {
    this.gigs = gigs;
    this.group = new THREE.Group();
    const n = gigs.length * 7;
    this.mesh = {}; this.shown = ''; this.frustum = new THREE.Frustum(); this.ball = new THREE.Sphere(new THREE.Vector3(), ROOM);
    const skins = { cloth: figureMaterial('cloth'), limbCloth: figureMaterial('limbCloth'), hair: figureMaterial('hair'), skin: figureMaterial('skin') };
    for (const [k, geo] of Object.entries(figureParts())) {
      const mesh = new THREE.InstancedMesh(geo, skins[k === 'torso' ? 'cloth' : /sleeve|shorts/.test(k) ? 'limbCloth' : /hair/.test(k) ? 'hair' : 'skin'], n * PER[k]);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false; mesh.castShadow = true;
      this.mesh[k] = mesh;
      this.group.add(mesh);
    }
    this.people = [];
    const c = new THREE.Color();
    gigs.forEach(({ kit }, g) => {
      const rnd = seeded(g * 101 + 7), pick = (a) => a[Math.floor(rnd() * a.length)];
      for (let i = 0; i < 7; i++) {
        const at = g * 7 + i, cox = i === 0, skin = pick(SKIN), shirt = cox ? kit.cox : kit.shirts[(i - 1) % kit.shirts.length], shorts = pick(kit.shorts);
        const set = (k, hex) => { for (let j = 0; j < PER[k]; j++) this.mesh[k].setColorAt(at * PER[k] + j, c.set(hex)); };
        for (const k of ['torso', 'sleeve']) set(k, shirt);
        for (const k of ['head', 'neck', 'hand', 'upperArm']) set(k, skin);
        set('foreArm', cox ? shirt : skin); set('shin', cox ? shorts : skin); set('thigh', cox ? shorts : skin); set('shorts', shorts);
        set('foot', pick(['#2a2c30', '#e8e6df', '#3d4f66']));
        const hair = pick(HAIR);
        set('hairShort', hair); set('hairLong', hair);
        // Every head a little different, in width, length and depth.
        this.people.push({ long: rnd() < 0.3, size: new THREE.Vector3(0.95 + 0.1 * rnd(), 0.95 + 0.1 * rnd(), 0.97 + 0.06 * rnd()), build: 0.94 + 0.13 * rnd() });
      }
    });
    this.worn = Object.fromEntries(Object.entries(this.mesh).map(([k, m]) => [k, m.instanceColor.array.slice()])); // by gig: what each wears
    this.fx = v(); this.wrist = v(); this.fy = v(); this.fz = v(); this.a = v(); this.b = v(); this.c = v(); this.d = v(); this.e = v(); this.hip = v(); this.sh = v(); this.q = new THREE.Quaternion(); this.q2 = new THREE.Quaternion();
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
    // Sleeve or shorts over the top of it.
    const over = kA === 'upperArm' ? 'sleeve' : 'shorts';
    this.mesh[kA].getMatrixAt(i, this.m); this.mesh[over].setMatrixAt(i, this.m);
    this.stick(kB, i, mid, this.y.copy(from).addScaledVector(d, len), world);
  }
  stick(k, i, a, b, world) {
    this.x.subVectors(b, a);
    const l = this.x.length();
    this.q.setFromUnitVectors(UP, this.x.divideScalar(l));
    this.put(k, i, a, this.q, this.one.set(1, l, 1), world);
  }

  // Which gigs' crews to draw: those the camera may see. They are drawn from the front of the list, so their colours are put there too.
  choose(camera) {
    const all = this.gigs.map((_, g) => g);
    if (!camera) return all;
    camera.updateMatrixWorld(); this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    return all.filter((g) => { this.ball.center.setFromMatrixPosition(this.gigs[g].rig.model.matrixWorld); return this.ball.center.distanceTo(camera.position) < FAR && this.frustum.intersectsSphere(this.ball); });
  }

  // camera: whose view the crews are for; without it all are drawn.
  // hide: { gig, who } the person whose eyes the camera is in (who: 0 the cox, 1 to 6 a rower), or null.
  update(hide = null, camera = null) {
    const { hip, sh, h1, h2, a, b, one } = this, list = this.choose(camera), key = list.join();
    if (key !== this.shown) {
      this.shown = key;
      for (const k in this.mesh) { const m = this.mesh[k], w = 7 * PER[k] * 3; list.forEach((g, i) => m.instanceColor.array.set(this.worn[k].subarray(g * w, (g + 1) * w), i * w)); m.instanceColor.needsUpdate = true; m.count = list.length * 7 * PER[k]; m.visible = m.count > 0; }
    }
    list.forEach((g, slot) => {
      const { rig } = this.gigs[g], world = rig.model.matrixWorld;
      for (let i = 0; i < 7; i++) {
        const at = slot * 7 + i, who = this.people[g * 7 + i], cox = i === 0, seat = cox ? rig.cox : rig.seats[i];
        const gone = !seat || (hide && hide.gig === g && hide.who === i);
        if (!seat) { for (const k in PER) for (let j = 0; j < PER[k]; j++) this.put(k, at * PER[k] + j, a.set(0, 0, 0), this.q.identity(), one.setScalar(0), world); continue; }
        // Rowers face the stern, the cox the bow. f: the way they face along z.
        const f = cox ? 1 : -1, lean = cox ? 0.06 - 0.05 * rig.lean : rig.lean * (1 + 0.05 * Math.sin(i * 2.3));
        hip.copy(seat); hip.y += 0.09; if (!cox) hip.z += rig.slide;
        // The torso leans about the hips; its front is +z of its own axes.
        this.q2.setFromAxisAngle(this.x.set(1, 0, 0), f * lean);
        if (!cox) this.q2.multiply(this.q.setFromAxisAngle(UP, Math.PI));
        this.put('torso', at, hip, this.q2, one.set(who.build, 1, who.build), world);
        const tilt = this.a.set(0, BODY.back, 0).applyAxisAngle(this.x.set(1, 0, 0), f * lean);
        sh.copy(hip).add(tilt);
        // Head up, looking level.
        const nod = f * lean * 0.45;
        this.q.setFromAxisAngle(this.x.set(1, 0, 0), nod);
        if (!cox) this.q.multiply(ABOUT);
        b.copy(sh); b.y += 0.02;
        this.put('neck', at, b, this.q, one.set(1, 1, 1), world);
        b.y += 0.055; b.z += f * 0.012;
        const none = this.x.setScalar(0), size = gone ? none : who.size;
        this.put('head', at, b, this.q, size, world);
        this.put('hairShort', at, b, this.q, who.long ? none : size, world);
        this.put('hairLong', at, b, this.q, who.long ? size : none, world);
        // Hands: on the oar, or the yoke lines.
        const oar = rig.oars[i];
        if (!cox && oar) { rig.along(i, -(oar.handle - 0.06), h1); rig.along(i, -(oar.handle - 0.32), h2); }
        else { h1.set(seat.x - 0.17, seat.y + 0.2, seat.z + 0.26); h2.set(seat.x + 0.17, seat.y + 0.2, seat.z + 0.26); }
        if (h1.x > h2.x) { a.copy(h1); h1.copy(h2); h2.copy(a); }
        for (let j = 0; j < 2; j++) {
          const s = j ? 1 : -1, hand = j ? h2 : h1;
          a.copy(sh); a.x += s * BODY.shoulder * who.build; a.y -= 0.055;
          this.wrist.copy(hand).addScaledVector(this.fz.subVectors(a, hand).normalize(), 0.045);
          this.bend('upperArm', 'foreArm', at * 2 + j, a, this.wrist, BODY.upperArm, BODY.foreArm, this.z.set(s * 0.5, -1, -f * 0.35), world);
          // The fist closes round the bar with its wrist in line with the forearm.
          this.fx.subVectors(h2, h1).normalize(); if (j) this.fx.negate();
          this.fy.subVectors(this.y, this.c); this.fy.addScaledVector(this.fx, -this.fy.dot(this.fx)).normalize();
          this.fz.crossVectors(this.fx, this.fy);
          this.q.setFromRotationMatrix(this.m.makeBasis(this.fx, this.fy, this.fz));
          this.put('hand', at * 2 + j, hand, this.q, one.set(1, 1, 1), world);
          // Feet braced on the stretcher.
          a.copy(hip); a.x += s * 0.085; a.y -= 0.02;
          const bar = rig.feet[i];
          if (bar) b.set(bar.x + s * 0.11, bar.y + 0.06, bar.z - f * 0.1);
          else b.set(seat.x + s * 0.11, seat.y - 0.2, seat.z + f * 0.7);
          this.bend('thigh', 'shin', at * 2 + j, a, b, BODY.thigh, BODY.shin, this.z.set(s * 0.15, 1, 0), world);
          this.q.setFromAxisAngle(this.x.set(1, 0, 0), f > 0 ? -0.6 : 0.6);
          if (f < 0) this.q.multiply(ABOUT);
          this.put('foot', at * 2 + j, b, this.q, one.set(1, 1, 1), world);
        }
      }
    });
    for (const k in this.mesh) this.mesh[k].instanceMatrix.needsUpdate = true;
  }
}
