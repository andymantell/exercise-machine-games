// The views. Each gives where the eye is and what it looks at, in the boat's own axes (metres; +z to the bow, +x to
// port) and how much of the boat's pitch and roll it feels. who: the person whose eyes these are (0 the cox, 1 to 6 a rower).
import * as THREE from 'three';

export const VIEWS = [
  { name: 'Chase', eye: [0, 3.6, -11], look: [0, 0.4, 9], tilt: 0, ease: 3 },
  { name: 'Cox', seat: 'cox', who: 0, eye: [-0.3, 0.98, -0.1], look: [-0.1, 0.45, 12], tilt: 0.8, ease: 30 },
  // Rowers face the stern, so this looks back over the wake at the crews behind.
  { name: 'Rower', seat: 'seat_3', who: 3, eye: [0, 0.76, -0.05], look: [0, 0.45, -12], tilt: 0.8, ease: 30 },
  { name: 'Gull', eye: [14, 22, -26], look: [0, 0, 12], tilt: 0, ease: 2 },
];

export class Cameras {
  constructor(camera) {
    this.camera = camera;
    this.eye = new THREE.Vector3(); this.look = new THREE.Vector3(); this.q = new THREE.Quaternion();
    this.level = new THREE.Quaternion(); this.a = new THREE.Vector3(); this.b = new THREE.Vector3(); this.seat = new THREE.Vector3();
    this.last = null;
  }

  // heightAt(x, z): the water or land the eye must stay above.
  update(dt, index, hull, model, heightAt) {
    const v = VIEWS[index % VIEWS.length], { a, b, seat } = this;
    this.level.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, hull.heading);
    this.q.copy(this.level).slerp(hull.quaternion, v.tilt);
    seat.set(0, 0, 0);
    const s = v.seat && model.getObjectByName(v.seat);
    if (s) seat.copy(s.position);
    a.fromArray(v.eye).add(seat).applyQuaternion(this.q).add(hull.position);
    b.fromArray(v.look).add(seat).applyQuaternion(this.q).add(hull.position);
    const snap = this.last !== v;
    this.last = v;
    // Ease in the boat's moving frame, so the view does not fall behind as she speeds up.
    if (snap) { this.eye.copy(a).sub(hull.position); this.look.copy(b).sub(hull.position); }
    const k = snap ? 1 : 1 - Math.exp(-v.ease * dt);
    this.eye.lerp(a.sub(hull.position), k); this.look.lerp(b.sub(hull.position), k);
    this.camera.position.copy(hull.position).add(this.eye);
    if (!v.seat) this.camera.position.y = Math.max(this.camera.position.y, heightAt(this.camera.position.x, this.camera.position.z) + 1);
    this.camera.lookAt(b.copy(hull.position).add(this.look));
  }
}
