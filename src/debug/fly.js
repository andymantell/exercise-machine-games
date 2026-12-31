// Flying, to look at things closely (F). Only the eye leaves the boat: the row, the sea and the other crews carry on.
import * as THREE from 'three';
import { bearingOf, toGrid } from '../app/grid.js';

export const SLOWEST = 1, FASTEST = 600; // m/s, set with the mouse wheel; Shift is four times as fast
const LOOK = 0.0035; // radians a pixel dragged
const CLEAR = 0.6; // m the eye keeps above the land and the water

const KEYS = { KeyW: [0, 0, -1], ArrowUp: [0, 0, -1], KeyS: [0, 0, 1], ArrowDown: [0, 0, 1], KeyA: [-1, 0, 0], ArrowLeft: [-1, 0, 0], KeyD: [1, 0, 0], ArrowRight: [1, 0, 0] };

// 'SV 90225 10903': to a metre.
export const gridRef = (x, z) => { const { e, n } = toGrid(x, z), five = (v) => String(Math.floor(v) % 100000).padStart(5, '0'); return `SV ${five(e)} ${five(n)}`; };

export class Fly {
  // el: what is dragged on to look round. free(): whether the keys are the flier's at the moment.
  constructor(camera, el, free = () => true) {
    this.camera = camera; this.on = false; this.speed = 25; this.yaw = this.pitch = 0;
    this.keys = new Set(); this.pad = { x: 0, y: 0, z: 0 }; this.brief = false; // pad: the controls on the screen (src/explore); brief: say only where it is
    this.v = new THREE.Vector3(); this.want = new THREE.Vector3();
    this.line = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'fly', hidden: true }));
    let drag = null;
    el.addEventListener('pointerdown', (e) => { if (!this.on || drag) return; drag = e; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      if (this.on && free()) this.turn((drag.clientX - e.clientX) * LOOK, (drag.clientY - e.clientY) * LOOK);
      drag = e;
    });
    for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, () => { drag = null; });
    el.addEventListener('wheel', (e) => { if (this.on) this.pace(this.speed * (e.deltaY < 0 ? 1.25 : 0.8)); }, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (!this.on || !free() || e.ctrlKey || e.metaKey) return;
      if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
  }

  pace(v) { this.speed = Math.min(FASTEST, Math.max(SLOWEST, v)); }

  // From wherever the camera is now; or put at `place`, [x, y, z, yaw, pitch], as `where` gives it.
  begin(place) {
    if (place) { this.camera.position.fromArray(place); [this.yaw, this.pitch] = place.slice(3); }
    else { const f = this.camera.getWorldDirection(this.want); this.yaw = Math.atan2(-f.x, -f.z); this.pitch = Math.asin(f.y); }
    this.on = true; this.v.set(0, 0, 0); this.keys.clear(); this.turn(0, 0);
    document.activeElement?.blur(); // or Space would press the button last clicked
    document.body.classList.add('flying'); this.line.hidden = false;
  }

  end() { this.on = false; document.body.classList.remove('flying'); this.line.hidden = true; }

  turn(yaw, pitch) {
    this.yaw += yaw; this.pitch = Math.min(1.55, Math.max(-1.55, this.pitch + pitch));
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }

  // heightAt(x, z): the top of the land or the water there.
  update(dt, heightAt) {
    const { keys, want, v, camera } = this, p = camera.position, has = (...k) => k.some((c) => keys.has(c));
    want.set(this.pad.x, 0, this.pad.z);
    for (const k of keys) if (KEYS[k]) { want.x += KEYS[k][0]; want.z += KEYS[k][2]; }
    want.applyQuaternion(camera.quaternion);
    want.y += (has('Space', 'KeyE') ? 1 : 0) - (has('KeyX', 'KeyQ') ? 1 : 0) + this.pad.y;
    want.clampLength(0, 1).multiplyScalar(this.speed * (has('ShiftLeft', 'ShiftRight') ? 4 : 1));
    v.lerp(want, 1 - Math.exp(-dt * 8));
    p.addScaledVector(v, dt);
    const floor = heightAt(p.x, p.z) + CLEAR;
    if (p.y < floor) p.y = floor;
    this.line.textContent = this.brief ? `${gridRef(p.x, p.z)} · ${p.y.toFixed(0)} m up · ${Math.round(this.speed)} m/s` : `Flying at ${Math.round(this.speed)} m/s · ${gridRef(p.x, p.z)}, ${p.y.toFixed(0)} m up, looking ${Math.round(bearingOf(this.yaw + Math.PI)) % 360}° · WASD to move, drag to look, Space up, X down, Shift faster, wheel sets the speed · C to comment · F to go back`;
  }
}

// Where a camera is and looks, as begin() takes it back.
export function where(camera) {
  const f = camera.getWorldDirection(new THREE.Vector3()), to = (v, n) => +v.toFixed(n);
  return [...camera.position.toArray().map((v) => to(v, 2)), to(Math.atan2(-f.x, -f.z), 4), to(Math.asin(f.y), 4)];
}
