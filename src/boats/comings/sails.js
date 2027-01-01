// A yacht's boom and sails, made here and not in her model because they move: the boom swings out as the wind comes aft, the mainsail goes up and comes down on it, and the headsail rolls out from its stay.
// The shapes are worked from her own mast and boom (rigs.js). How full the sails are, how they twist and how they are trimmed is by general practice and by eye.
import * as THREE from 'three';
import { mirror } from '../../scenery/close.js';
import { RIGS } from './rigs.js';

const { clamp, lerp } = THREE.MathUtils, D = Math.PI / 180;
const put = (src, at, more) => { if (!src.includes(at)) throw new Error(`three.js has changed: no ${at} (src/boats/comings/sails.js)`); return src.replace(at, more); };

// Sailcloth: the sun shines through it, and its panels are sewn across. uv is in metres.
function cloth(env) {
  const m = mirror(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.74, 0.74, 0.7), roughness: 0.75, side: THREE.DoubleSide }), env), old = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    old.call(m, s, r);
    s.vertexShader = put(put(s.vertexShader, '#include <common>', '#include <common>\nattribute vec3 aSew; varying vec3 vSew;'), '#include <begin_vertex>', '#include <begin_vertex>\nvSew = aSew;');
    s.fragmentShader = put(put(put(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec3 vSew;'), '#include <color_fragment>', `#include <color_fragment>
  { float w = fwidth( vSew.y ) + 0.012, p = abs( fract( vSew.y / 0.92 + 0.5 ) - 0.5 ) * 0.92, seam = ( 1.0 - smoothstep( 0.012, 0.012 + w, p ) ) * min( 1.0, 0.03 / w ), hem = 1.0 - smoothstep( 0.05, 0.06 + fwidth( vSew.z ), vSew.z );
    diffuseColor.rgb *= 1.0 - 0.13 * seam - 0.09 * hem; }`), '#include <lights_fragment_end>', `#if NUM_DIR_LIGHTS > 0
  reflectedLight.directDiffuse += BRDF_Lambert( material.diffuseColor ) * vec3( 0.95, 0.93, 0.84 ) * 0.5 * max( 0.0, dot( - normal, directionalLights[ 0 ].direction ) ) * directionalLights[ 0 ].color;
#endif
#include <lights_fragment_end>`);
  };
  m.customProgramCacheKey = () => 'sailcloth'; return m;
}

// A sheet of n by k squares whose corners are set by at(u, v, out) every time it changes. size: [foot, luff], m, for its seams.
class Sheet {
  constructor(n, k, material) {
    const g = new THREE.BufferGeometry(), c = (n + 1) * (k + 1), idx = []; Object.assign(this, { n, k });
    for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setIndex(idx); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(c * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(c * 3), 3)); g.setAttribute('aSew', new THREE.BufferAttribute(new Float32Array(c * 3), 3));
    this.mesh = new THREE.Mesh(g, material); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
  }
  set(at) { const { position: p, aSew: w } = this.mesh.geometry.attributes, o = { x: 0, y: 0, z: 0, along: 0, up: 0, hem: 0 }; for (let j = 0, i = 0; j <= this.k; j++) for (let a = 0; a <= this.n; a++, i++) { at(a / this.n, j / this.k, o); p.setXYZ(i, o.x, o.y, o.z); w.setXYZ(i, o.along, o.up, o.hem); } p.needsUpdate = w.needsUpdate = true; this.mesh.geometry.computeVertexNormals(); }
}

// How the sails are set for a wind `angle` off her bow (radians, + to port) at `speed`: { boom, jib }, radians out from her middle line, + to port.
export function trim(angle) { const a = Math.abs(angle) / D, side = angle > 0 ? -1 : 1; return { boom: side * clamp((a - 32) * 0.62 + 4, 4, 78) * D, jib: side * clamp((a - 30) * 0.5 + 11, 11, 62) * D }; }
// The wind she feels: what blows, `off` her bow (radians, + to port) at w m/s, and her own way v.
export function felt(off, w, v) { const x = Math.sin(off) * w, z = Math.cos(off) * w + v; return { angle: Math.atan2(x, z), speed: Math.hypot(x, z) }; }

let shared = null;
const stuff = (env) => (shared ??= { sail: cloth(env), alloy: mirror(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.64, 0.645, 0.65), roughness: 0.4, metalness: 0.55 }), env), cover: new THREE.MeshStandardMaterial({ color: new THREE.Color(0.02, 0.09, 0.32), roughness: 0.9 }), line: new THREE.MeshStandardMaterial({ color: new THREE.Color(0.05, 0.11, 0.3), roughness: 0.9 }) });
const rod = new THREE.CylinderGeometry(1, 1, 1, 7, 1).translate(0, 0.5, 0).rotateX(Math.PI / 2); // along +z, 1 m

export class Sails {
  // kind: 'sloop' or 'ketch'. Everything is in her model's own axes, unscaled.
  constructor(kind, env) {
    const rig = RIGS[kind], s = stuff(env), P = ([x, y, z]) => new THREE.Vector3(y, z, x - rig.long / 2); this.group = new THREE.Group(); this.now = ''; this.out = { boom: 0, jib: 0 };
    this.line = () => { const m = new THREE.Mesh(rod, s.line); m.castShadow = false; this.group.add(m); return m; };
    this.mains = rig.masts.map((r) => {
      const e = P(r.boom), f = P(r.end), foot = P(r.foot), top = P(r.top), long = e.z - f.z, pivot = new THREE.Group(), { k } = r; pivot.position.copy(e); this.group.add(pivot);
      const boom = new THREE.Mesh(rod, s.alloy); boom.scale.set(0.05 * k, 0.05 * k, long); boom.rotation.y = Math.PI; boom.castShadow = true; pivot.add(boom);
      // The sail stowed along the boom: in its cover, or bare as it is being hoisted
      const heap = (material) => { const h = new Sheet(20, 33, material); h.set((u, v, o) => { const a = u * 2 * Math.PI, t = v * 0.96, end = v === 0 || v === 1 ? 0.02 : 1; o.x = 0.15 * k * (1 - 0.45 * t) * Math.cos(a) * end; o.y = 0.06 * k + (0.2 * k * (1 - 0.5 * t) + 0.3 * k * Math.max(0, 1 - t * 7) ** 2) * (0.62 + Math.sin(a) * end) + 0.012 * Math.sin(a * 5 + t * 31) * end; o.z = -long * t; o.hem = 1; o.up = 0.4; }); pivot.add(h.mesh); return h.mesh; };
      const sheet = this.line(), sail = new Sheet(10, 14, s.sail); this.group.add(sail.mesh);
      return { r, k, e, foot, top, long, pivot, cover: heap(s.cover), heap: heap(s.sail), sail, sheet, deck: new THREE.Vector3(0, r.sheet, Math.max(e.z - long * 0.82, 0.12 - rig.long / 2)) };
    });
    const stay = rig.masts.find((r) => r.stay); this.a = P(stay.stay[0]); this.b = P(stay.stay[1]); this.mast = P(stay.foot); this.k = stay.k;
    this.jib = new Sheet(10, 14, s.sail); this.roll = new Sheet(10, 16, s.sail); this.group.add(this.jib.mesh, this.roll.mesh); this.sheets = [this.line(), this.line()]; this.set({ main: 0, jib: 0, cover: 1, boom: 0, clew: 0 });
  }
  // main: how much of the mainsail is up, 0 to 1. jib: how much of the headsail is rolled out. cover: whether the boom's cover is on. boom, clew: radians out, + to port. shake: 0 drawing, 1 flapping.
  set({ main, jib, cover, boom, clew, shake = 0, t = 0 }) {
    const key = [main, jib, cover, boom, clew].map((v) => Math.round(v * 300)).join() + (shake > 0.03 ? t : ''); if (key === this.now) return; this.now = key; const v3 = new THREE.Vector3(), lay = (m, a, b, r) => { m.position.copy(a); m.lookAt(b); m.scale.set(r, r, a.distanceTo(b)); };
    for (const m of this.mains) {
      m.pivot.rotation.y = -boom; m.cover.visible = !!cover; m.heap.visible = !cover && main < 0.97; m.heap.scale.set(0.35 + 0.6 * (1 - main), 0.3 + 0.62 * (1 - main), 1); m.sail.mesh.visible = main > 0.02;
      const H = m.top.y - m.e.y - 0.25 * m.k, C = m.long * 0.96, y0 = m.e.y + 0.1 * m.k, lean = (m.top.z - m.foot.z) / (m.top.y - m.foot.y), side = Math.sign(boom) || 1;
      if (m.sail.mesh.visible) m.sail.set((u, v, o) => { // a smaller sail of the same shape as it goes up, and when it is reefed
        const c = C * main * ((1 - v) * (1 + 0.24 * v) + 0.035), h = v * H * main, y = y0 + h, twist = boom + side * (4 + 12 * v) * D * v, flap = shake * 0.16 * Math.sin(t * 17 - u * 7 + v * 5) * u, s = c * u, deep = side * c * (0.1 * (1 - shake)) * 6.75 * u * (1 - u) ** 2 * Math.min(1, v * 5 + 0.35) + flap * c;
        o.x = Math.sin(twist) * s + Math.cos(twist) * deep; o.y = y; o.z = m.e.z + lean * (y - m.e.y) - 0.05 * m.k - Math.cos(twist) * s + Math.sin(twist) * deep; o.along = s; o.up = h + 0.3; o.hem = Math.min(s, c - s + 0.03); });
      v3.set(0, -0.05, -m.long * 0.82).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -boom).add(m.e); lay(m.sheet, m.deck, v3, 0.012);
    }
    // The headsail: its corner comes aft along the deck as it unrolls, a little past the mast
    const { a, b } = this, foot = (a.z - this.mast.z) * 1.22, L = a.distanceTo(b) * 0.95, way = b.clone().sub(a).normalize(), side = Math.sign(clew) || 1, j = this.jib.mesh; j.visible = jib > 0.02; const corner = new THREE.Vector3();
    const at = (u, v, o) => { const c = foot * jib * (1 - v) * (1 - 0.1 * v) + 0.03, s = c * u, out = clew + side * 9 * D * v, h = L * (0.035 + 0.965 * v), flap = shake * 0.2 * Math.sin(t * 15 - u * 6 + v * 4) * u, deep = side * c * 0.13 * (1 - shake) * 6.75 * u * (1 - u) ** 2 + flap * c, rise = (foot * 0.1 * jib) * u * (1 - v);
      o.x = a.x + way.x * h + Math.sin(out) * s + Math.cos(out) * deep; o.y = a.y + way.y * h + rise; o.z = a.z + way.z * h - Math.cos(out) * s + Math.sin(out) * deep; o.along = s; o.up = h; o.hem = Math.min(s + 0.03, c - s + 0.03); };
    if (j.visible) { this.jib.set(at); const o = {}; at(1, 0, o); corner.set(o.x, o.y, o.z); }
    const wide = [[0, 0.05], [0.04, 0.03], [0.1, 0.058 * this.k], [0.75, 0.034 * this.k], [0.96, 0.018], [1, 0.006]], thick = (v) => { const i = Math.max(1, wide.findIndex(([q]) => q >= v)), [p, r] = wide[i - 1], [q, w] = wide[i]; return lerp(r, w, (v - p) / (q - p)); };
    this.roll.set((u, v, o) => { const r = thick(v) * (1 - 0.72 * jib), q = u * 6.2832, h = a.distanceTo(b) * v; o.x = a.x + Math.cos(q) * r; o.y = a.y + way.y * h; o.z = a.z + way.z * h + Math.sin(q) * r; o.hem = 1; o.up = 0.4; });
    this.sheets.forEach((m, i) => { const q = i ? 1 : -1; m.visible = jib > 0.25; if (m.visible) lay(m, corner, v3.set(q * 1.25 * this.k, this.a.y - 0.25 * this.k, this.mast.z - 1.6 * this.k), 0.008); }); // one to each side; the lazy one is slack in life
  }
  shade(on) { this.group.traverse((o) => { if (o.isMesh && o.geometry !== rod) o.castShadow = on; }); }
}
