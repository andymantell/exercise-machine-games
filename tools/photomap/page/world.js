// The islands in 3D as the game has them now, to look for what is wrong. The land, the buildings, the sea and the light
// are the game's own code and data (src/), so whatever shows here shows in the race.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { makeEnv } from '../../../src/app/env.js';
import { BEACHES, ISLANDS } from './beaches.js';
import { paceOf } from './camera.js';
import { roads as ROADS } from './roads.json';
import { CONDITIONS, createSea } from '../../../src/sea/index.js';
import { createGeography } from '../../../src/scilly/index.js';
import { createScenery } from '../../../src/scenery/index.js';
import { unpack } from '../../../src/scenery/buildings.js';
import { onWhat } from '../../../src/debug/comment.js';
import { buildingAt, Picker } from '../../../src/debug/pick.js';

const LENS = 50; // degrees
const LOW = 0.3; // m the eye keeps above the land and the water
const SHADOWS = 90; // m each way of what is looked at
const KEYS = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
const COLOURS = { plain: 0xe0117f, guess: 0x8a5cf0, far: 0xffb000, near: 0x1f9d55, wrong: 0xff2a1f };

// host: what it fills. say(text): how the loading is going. onPick(id | null, [x, z]): what was clicked, 'w' and a building's
// number, and where.
// onPhoto(id): the thumbnail that was clicked. onFrame(): after each picture, for what is drawn over it.
export async function createWorld(host, { say, onPick, onPhoto, onFrame = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  host.append(renderer.domElement);
  const el = renderer.domElement, scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(LENS, 1, 0.3, 40000), env = makeEnv(scene);
  const ctx = { renderer, scene, camera, env, year: new Date().getFullYear(), season: 'drawn', query: new URLSearchParams('fab3=1&arun25=1') };
  Object.assign(env.sun.shadow.camera, { left: -SHADOWS, right: SHADOWS, top: SHADOWS, bottom: -SHADOWS, far: 400 });

  say('Loading the islands');
  const geography = await createGeography(ctx); scene.add(geography.group);
  say('Putting up the buildings');
  const scenery = await createScenery(ctx, geography); scene.add(scenery.group);
  say('Filling the sea');
  const sea = await createSea({ ...ctx, bathymetry: geography.heightAt, conditions: CONDITIONS.calm });

  const rows = new Map(scenery.buildings.map((r) => [`w${r[0]}`, r]));
  const shape = (id) => { const r = rows.get(id); if (!r) return null; const b = unpack(r), n = b.outline.length; return { ...b, x: b.outline.reduce((s, p) => s + p[0], 0) / n, z: b.outline.reduce((s, p) => s + p[1], 0) / n, top: b.base + Math.max(...b.blocks.map((k) => k.ridge)) }; };

  const orbit = new OrbitControls(camera, el);
  // maxPolarAngle: as much as 47 degrees above level. At 10, 26 photos taken looking up at a house jumped up into the air as they were opened (P1391, Andy, 2026-12-30)
  Object.assign(orbit, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 2.4, minDistance: 4, maxDistance: 6000, zoomSpeed: 1.4 });

  // What marks things: a pin over each graded building, and over the chosen one a larger pin with its walls lit.
  const pin = new THREE.ConeGeometry(0.8, 2.2, 4).rotateX(Math.PI).translate(0, 2.4, 0), plain = () => new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false });
  const pins = new THREE.InstancedMesh(pin, plain(), rows.size); pins.count = 0; pins.frustumCulled = false; scene.add(pins);
  const mark = new THREE.Mesh(pin, plain()), lit = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xffd400, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, fog: false }));
  mark.material.color.set(0xffd400); mark.scale.setScalar(1.5); mark.visible = lit.visible = false; scene.add(mark, lit);
  let chosen = null;
  function choose(id) {
    const b = id && shape(id); chosen = b ? id : null; mark.visible = lit.visible = !!b; if (!b) return;
    mark.position.set(b.x, b.top, b.z);
    const pos = [], n = b.outline.length; // a band round the foot of the walls, a hand's breadth clear of them
    const out = b.outline.map(([x, z]) => { const d = Math.hypot(x - b.x, z - b.z) || 1; return [x + (x - b.x) / d * 0.25, z + (z - b.z) / d * 0.25]; });
    for (let i = 0; i < n; i++) { const [p, q] = [out[i], out[(i + 1) % n]], lo = b.foot - 0.3, hi = b.base + 0.9; pos.push(p[0], lo, p[1], q[0], lo, q[1], q[0], hi, q[1], p[0], lo, p[1], q[0], hi, q[1], p[0], hi, p[1]); }
    lit.geometry.dispose(); lit.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  }
  // marks: [[id, 'plain' | 'guess' | 'far' | 'near' | 'wrong'], ...]
  function show(marks) {
    const m = new THREE.Matrix4(), c = new THREE.Color(); let n = 0;
    for (const [id, how] of marks) { const b = shape(id); if (!b) continue; const s = how === 'wrong' ? 1.5 : 1; pins.setMatrixAt(n, m.makeScale(s, s, s).setPosition(b.x, b.top, b.z)); pins.setColorAt(n++, c.setHex(COLOURS[how])); }
    pins.count = n; pins.instanceMatrix.needsUpdate = true; if (pins.instanceColor) pins.instanceColor.needsUpdate = true;
  }

  // Photographs hung in the air where they were taken: a thumbnail that always faces the viewer, and lines for what its camera saw.
  const hangs = new THREE.Group(), shots = new Map(), loader = new THREE.TextureLoader(); const aloft = new THREE.Scene(); aloft.add(hangs); // drawn after the sea, which would mirror them
  const rim = new THREE.SpriteMaterial({ color: 0xffffff, toneMapped: false, fog: false }), sight = new THREE.LineBasicMaterial({ color: 0xffd400, toneMapped: false, fog: false });
  function drop(id) { const s = shots.get(id); if (!s) return; hangs.remove(s.group); s.face.material.map?.dispose(); s.face.material.dispose(); s.lines.geometry.dispose(); shots.delete(id); }
  // list: [{ id, src, eye: [x, y, z, x, y, z], name, deg, shape: width over height }]
  function photos(list) {
    const keep = new Set(list.map((p) => p.id)); for (const id of [...shots.keys()]) if (!keep.has(id)) drop(id);
    for (const p of list) {
      const key = JSON.stringify([p.eye, p.deg, p.src, p.name]); if (shots.get(p.id)?.key === key) continue; drop(p.id);
      const map = loader.load(p.src); map.colorSpace = THREE.SRGBColorSpace;
      const group = new THREE.Group(), face = new THREE.Sprite(new THREE.SpriteMaterial({ map, toneMapped: false, fog: false })), back = new THREE.Sprite(rim), eye = new THREE.Vector3().fromArray(p.eye);
      const turn = new THREE.Matrix4().lookAt(eye, new THREE.Vector3().fromArray(p.eye, 3), camera.up), h = Math.tan(Math.min(100, p.deg) * Math.PI / 360), w = h * p.shape;
      const c = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([x, y]) => new THREE.Vector3(x, y, -1).applyMatrix4(turn)), o = new THREE.Vector3();
      const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(c.flatMap((q, i) => [o, q, q, c[(i + 1) % 4]])), sight);
      face.userData.photo = p.id; face.renderOrder = 2; back.renderOrder = 1; back.raycast = () => {}; lines.raycast = () => {};
      group.position.copy(eye); group.add(lines, back, face); hangs.add(group); shots.set(p.id, { group, face, back, lines, key, shape: p.shape, name: p.name });
    }
  }
  const TALL = 64; // pixels, and smaller from far off
  function sizePhotos() {
    if (!hangs.visible) return; const each = 2 * Math.tan(camera.fov * Math.PI / 360) / (el.clientHeight || 1); // metres a pixel, at one metre
    for (const s of shots.values()) {
      const far = s.group.position.distanceTo(camera.position), h = each * far * TALL * Math.min(1, Math.max(0.5, Math.sqrt(500 / far))), rimmed = each * far * 4;
      s.group.visible = far > 6; s.face.scale.set(h * s.shape, h, 1); s.back.scale.set(h * s.shape + rimmed, h + rimmed, 1); s.lines.scale.setScalar(h * 1.6);
    }
  }

  // The names of the islands (white) and beaches (yellow) over them, a fixed size on the screen. Those that would run into a nearer one are left out.
  const names = new THREE.Group(); aloft.add(names);
  for (const [name, x, z, size = 0] of [...ISLANDS, ...BEACHES]) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), font = '700 44px "Alegreya Sans", sans-serif'; g.font = font; c.width = Math.ceil(g.measureText(name).width) + 24; c.height = 64;
    g.font = font; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = 'rgba(8, 36, 56, 0.85)'; g.strokeText(name, 12, 33); g.fillStyle = size ? '#fff' : '#ffe9a8'; g.fillText(name, 12, 33);
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.generateMipmaps = false; map.minFilter = THREE.LinearFilter;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, toneMapped: false, fog: false, depthWrite: false })); s.center.set(0.5, 0); s.position.set(x, geography.heightAt(x, z), z); Object.assign(s.userData, { wide: c.width / c.height, size, y: s.position.y }); s.raycast = () => {}; names.add(s);
  }
  // The roads' names, on white plates like a street's: every 250 m or so along each, over the roofs when seen from above and lower down from the road.
  for (const [name, , ...r] of ROADS) {
    const at = [0]; for (let i = 2; i < r.length; i += 2) at.push(at.at(-1) + Math.hypot(r[i] - r[i - 2], r[i + 1] - r[i - 1])); const n = Math.max(1, Math.round(at.at(-1) / 250));
    const c = document.createElement('canvas'), g = c.getContext('2d'), font = '700 40px "Alegreya Sans", sans-serif'; g.font = font; c.width = Math.ceil(g.measureText(name).width) + 32; c.height = 60;
    g.fillStyle = '#16242e'; g.beginPath(); g.roundRect(0, 0, c.width, 60, 10); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(3, 3, c.width - 6, 54, 8); g.fill(); g.font = font; g.textBaseline = 'middle'; g.fillStyle = '#16242e'; g.fillText(name, 16, 32);
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.generateMipmaps = false; map.minFilter = THREE.LinearFilter; const plate = new THREE.SpriteMaterial({ map, toneMapped: false, fog: false, depthWrite: false });
    for (let k = 0; k < n; k++) {
      const d = at.at(-1) * (k + 0.5) / n; let i = 1; while (i < at.length - 1 && at[i] < d) i++; const t = (d - at[i - 1]) / (at[i] - at[i - 1] || 1), x = r[i * 2 - 2] + (r[i * 2] - r[i * 2 - 2]) * t, z = r[i * 2 - 1] + (r[i * 2 + 1] - r[i * 2 - 1]) * t;
      const s = new THREE.Sprite(plate); s.center.set(0.5, 0); s.position.set(x, geography.heightAt(x, z), z); Object.assign(s.userData, { wide: c.width / 60, size: 4, y: s.position.y }); s.raycast = () => {}; names.add(s);
    }
  }
  const spot = new THREE.Vector3(), taken = [], REACH = [2600, 1e5, 9000, 3500, 350], rank = (s) => s.position.distanceTo(camera.position) + (s.userData.size === 1 ? -1e6 : s.userData.size === 2 ? -1e5 : s.userData.size === 4 ? 1e5 : 0); // the big islands' names go first, the roads' last
  function sizeNames() {
    if (!names.visible) return; const H = el.clientHeight || 1, each = 2 * Math.tan(camera.fov * Math.PI / 360) / H, tide = sea.conditions.tide.level; taken.length = 0; camera.updateMatrixWorld();
    for (const s of names.children.toSorted((a, b) => rank(a) - rank(b))) {
      s.position.y = Math.max(s.userData.y, tide) + (s.userData.size === 4 ? 4 + Math.min(10, Math.max(0, camera.position.y - s.userData.y - 10) / 5) : s.userData.size ? 25 : 7); const far = s.position.distanceTo(camera.position), px = s.userData.size === 1 ? 38 : s.userData.size === 4 ? 20 : far < 1200 ? 26 : 21, h = each * far * px;
      s.scale.set(h * s.userData.wide, h, 1); spot.copy(s.position).project(camera); const x = spot.x * H * camera.aspect / 2, y = spot.y * H / 2, w = px * s.userData.wide / 2 + 6;
      s.visible = spot.z < 1 && far > 15 && far * Math.tan(camera.fov * Math.PI / 360) < REACH[s.userData.size] && !taken.some((t) => Math.abs(t[0] - x) < t[2] + w && Math.abs(t[1] - y) < 30); if (s.visible) taken.push([x, y, w]);
    }
  }
  const photoUnder = (e, solid) => { if (!hangs.visible) return null; const r = el.getBoundingClientRect(); ray.setFromCamera(ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera); ray.far = 20000; const h = ray.intersectObjects([...shots.values()].filter((s) => s.group.visible).map((s) => s.face), false)[0]; return h && !(solid && solid.distance < h.distance) ? h.object.userData.photo : null; };

  // Going to a place: the way the camera faces is kept, so the islands do not spin about.
  let trip = null; const v = new THREE.Vector3(), side = new THREE.Vector3();
  const ground = (x, z) => Math.max(geography.heightAt(x, z), sea.conditions.tide.level);
  function goto(x, z, reach, y = ground(x, z)) {
    release();
    if (flight) land(true);
    v.copy(camera.position).sub(orbit.target); v.y = 0; if (v.lengthSq() < 1) v.set(-0.5, 0, -0.85);
    v.normalize().multiplyScalar(reach * 0.88); v.y = reach * 0.47;
    trip = { t: 0, from: [camera.position.clone(), orbit.target.clone()], to: [new THREE.Vector3(x, y, z).add(v), new THREE.Vector3(x, y, z)] };
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || trip.from[1].distanceTo(trip.to[1]) > 4000) trip.t = 1;
  }
  function look(id, at) {
    const b = shape(id); choose(id);
    if (b) goto(b.x, b.z, Math.max(28, (b.top - b.base) * 3.2, Math.sqrt(b.outline.reduce((s, p) => Math.max(s, (p[0] - b.x) ** 2 + (p[1] - b.z) ** 2), 0)) * 3.4), (b.base + b.top) / 2);
    else if (at) goto(...at, 60);
  }

  // While a photo is being lined up, hedges and bushes near the camera are see-through (Andy, 2026-12-30): most of their dots are left out, all of them again from CLEAR[1] m on. A click goes through them too.
  // Their materials are the ones greenery() in src/app/air.js makes. They are only changed the first time, and the game itself never has this.
  const CLEAR = [12, 18], uClear = { value: 0 }, green = new Set();
  function thin() {
    scenery.group.traverse((o) => { for (const m of [o.material].flat()) if (m?.defines?.LIFT_MOST && !green.has(m)) {
      green.add(m); const old = m.onBeforeCompile, key = m.customProgramCacheKey.call(m);
      m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.uniforms.uClear = uClear; s.fragmentShader = s.fragmentShader.replace('void main() {', `uniform float uClear;\nvoid main() {
        if ( uClear > 0.5 && fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) > mix( 0.1, 1.0, smoothstep( ${CLEAR[0]}.0, ${CLEAR[1]}.0, length( vViewPosition ) ) ) ) discard;`); };
      m.customProgramCacheKey = () => `clear ${key}`; m.needsUpdate = true;
    } });
  }

  // A click picks, a drag does not.
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
  const solids = () => { const all = []; for (const o of [scenery.group, geography.group]) o.traverseVisible((m) => { if (m.isMesh) all.push(m); }); return all; };
  const hit = (e) => { const r = el.getBoundingClientRect(); ray.setFromCamera(ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera); ray.far = 20000; return ray.intersectObjects(solids(), false).find((h) => !(careful && h.distance < CLEAR[0] && green.has(h.object.material))); };
  el.addEventListener('pointerdown', (e) => { if (flight) land(true); trip = null; down = e.isPrimary ? [e.clientX, e.clientY] : null; });
  const under = (h) => { const on = h && h.object.name === 'built' ? buildingAt(scenery.buildings, ctx.year, h.point.x, h.point.z) : null; return [on && on.replace('building ', ''), h && [h.point.x, h.point.z], h && h.point.toArray()]; }; // the building at a hit, and where the hit is
  el.addEventListener('pointerup', (e) => {
    if (!down || e.button || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const h = hit(e), photo = photoUnder(e, h); if (photo) return onPhoto(photo);
    const got = under(h); choose(got[0]); onPick(...got);
  });
  el.addEventListener('pointermove', (e) => { if (!e.buttons && e.pointerType === 'mouse') { const id = photoUnder(e); el.style.cursor = id ? 'pointer' : ''; el.title = id ? shots.get(id).name : ''; } });
  el.addEventListener('dblclick', (e) => { const h = hit(e); if (h && !photoUnder(e, h)) goto(h.point.x, h.point.z, Math.max(25, h.distance * 0.45), h.point.y); });
  const keys = new Set(); let fast = false, pressed = 0, careful = false; // Shift, how long the keys have been held, and whether a photo is being lined up
  addEventListener('keydown', (e) => { fast = e.shiftKey; if (on && KEYS[e.code] && !/INPUT|TEXTAREA/.test(e.target.tagName) && !e.ctrlKey && !e.metaKey) { keys.add(e.code); trip = null; e.preventDefault(); } });
  addEventListener('keyup', (e) => { fast = e.shiftKey; keys.delete(e.code); }); addEventListener('blur', () => keys.clear());

  const fit = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  new ResizeObserver(fit).observe(host); fit();

  // What a comment needs: the picture as it is now with its box on it, and what is in the box, as in the game's own comments.
  const picker = new Picker({ camera, scene, sea, geography, scenery, year: () => ctx.year, named: () => [
    ...geography.group.children.map((o) => [o, o.name === 'land' ? 'the ground' : 'marks']),
    ...scenery.group.children.map((o) => [o, { plants: 'a tree or hedge', rocks: 'a rock' }[o.name] ?? o.name]),
  ] });
  const PLACES = [0.5, 0.1, 0.9].flatMap((y) => [0.5, 0.1, 0.9].map((x) => [x, y])); // of the box: its middle first
  function snap(box, plain) { // plain: without the box drawn on the picture
    let what = {};
    if (box) {
      const were = [pins, mark, lit, hangs].map((o) => [o, o.visible]); for (const [o] of were) o.visible = false; // the marks are not the islands
      picker.look();
      const holds = PLACES.map(([x, y]) => picker.at(box[0] + (box[2] - box[0]) * x, box[1] + (box[3] - box[1]) * y, time));
      for (const [o, was] of were) o.visible = was;
      const all = onWhat(holds), first = /building (w\d+)/.exec(holds[0]?.on ?? '') ?? /building (w\d+)/.exec(all);
      what = { thing: first?.[1] ?? null, box: { at: box.map((n) => +n.toFixed(4)), screen: [el.clientWidth, el.clientHeight], on: all, holds } };
    }
    step(0); // or the canvas has nothing to read
    const k = plain ? 1 : Math.min(1, 1600 / el.width), c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = Math.round(el.width * k); c.height = Math.round(el.height * k); g.drawImage(el, 0, 0, c.width, c.height);
    if (box && !plain) for (const [colour, w] of [['rgba(0,0,0,.6)', 7], ['#ff463c', 4]]) { g.strokeStyle = colour; g.lineWidth = (w * c.height) / 1080 + 1; g.strokeRect(box[0] * c.width, box[1] * c.height, (box[2] - box[0]) * c.width, (box[3] - box[1]) * c.height); }
    return { ...what, eye: where(), canvas: c };
  }
  // Where the camera is and the place it looks at. Straight down, one is right above the other and the turn would be lost (Andy, 2026-12-29: P1206 opened facing north), so the place is put a hair (0.1 degrees) out, the way the top of the picture points.
  const where = () => {
    const eye = camera.position.toArray().map((n) => +n.toFixed(2)), far = held ? 60 : camera.position.distanceTo(orbit.target); camera.updateMatrixWorld(); camera.getWorldDirection(v);
    if (Math.hypot(v.x, v.z) > 0.002) return [...eye, ...(held ? camera.position.clone().addScaledVector(v, far) : orbit.target).toArray().map((n) => +n.toFixed(2))];
    const m = camera.matrixWorld.elements, level = Math.hypot(m[0], m[2]) || 1; return [...eye, ...[eye[0] + m[2] / level * far * 0.002, eye[1] - far, eye[2] - m[0] / level * far * 0.002].map((n) => +n.toFixed(5))];
  };

  // A place held under one point of the picture, while the eye goes round it, nearer or further: { at: [x, y, z], see: () => [x, y] across and up the pane, -1 to 1 }.
  let held = null; const post = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 8).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: 0xffd400, toneMapped: false, fog: false, depthTest: false, transparent: true, opacity: 0.9 }));
  post.visible = false; post.raycast = () => {}; aloft.add(post);
  function aim() { // level, turned and tipped until the place is at that point
    const [sx, sy] = held.see(), k = Math.tan(camera.fov * Math.PI / 360), d = v.set(sx * k * camera.aspect, sy * k, -1).normalize(), w = side.fromArray(held.at).sub(camera.position).normalize(), r = Math.hypot(d.y, d.z);
    const tip = Math.asin(Math.max(-1, Math.min(1, w.y / r))) - Math.atan2(d.y, -d.z), ahead = d.y * Math.sin(tip) + d.z * Math.cos(tip);
    camera.rotation.set(tip, Math.atan2(-w.x, -w.z) - Math.atan2(-d.x, -ahead), 0, 'YXZ'); camera.updateMatrixWorld();
    const far = camera.position.distanceTo(orbit.target) * 2 * k / (el.clientHeight || 1); post.position.fromArray(held.at); post.scale.set(far * 5, far * 46, far * 5);
  }
  // The eye 9 m from `at`, on the side nearest to where it was (`way`) that no wall hides the place from; or above it, if there is none.
  function clearView(at, way) {
    const p = camera.position, NEAR = 9, end = side.fromArray(at);
    for (let i = 0; i < 24; i++) {
      const a = way + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 12; p.set(at[0] - Math.sin(a) * NEAR, 0, at[2] - Math.cos(a) * NEAR); p.y = ground(p.x, p.z) + 1.7;
      ray.set(p, end.clone().sub(p).normalize()); ray.far = NEAR + 1; const first = ray.intersectObjects(solids(), false)[0]; if (!first || first.distance > NEAR - 3) return; // the place may be a little way inside its wall
    }
    p.set(at[0] - Math.sin(way) * 12, at[1] + 22, at[2] - Math.cos(way) * 12);
  }
  function release() { if (!held) return; held = null; post.visible = false; orbit.enablePan = true; orbit.target.copy(camera.position).addScaledVector(camera.getWorldDirection(v), 60); orbit.update(); }

  let hung = null, faded = 0.5; const front = new THREE.Scene();
  let flight = null;
  function land(here) { // here: stopped where it has got to
    const f = flight; flight = null;
    if (here) orbit.target.copy(camera.position).addScaledVector(camera.getWorldDirection(v), 60); else { camera.position.copy(f.p); orbit.target.fromArray(f.eye, 3); camera.fov = f.deg; camera.updateProjectionMatrix(); }
    orbit.update(); f.then();
  }
  function flying(dt) {
    const f = flight; f.t = f.time ? Math.min(1, f.t + dt / f.time) : 1; if (f.t === 1) return land();
    const k = f.t * f.t * f.t * (f.t * (f.t * 6 - 15) + 10); camera.position.lerpVectors(f.from[0], f.p, k); camera.position.y += f.over * Math.sin(Math.PI * k);
    camera.quaternion.slerpQuaternions(f.from[1], f.q, k); camera.fov = f.from[2] * (f.deg / f.from[2]) ** k; camera.updateProjectionMatrix(); orbit.target.copy(camera.position).addScaledVector(camera.getWorldDirection(v), 60);
  }
  // Where a thing is in the picture, as fractions across and down it, past its edges too; null behind the viewer. At the point `on` ([x, y, z]), or else half way up a building, or on the ground at [x, z].
  const mids = new Map();
  function see(id, [x, z], on) {
    if (on) spot.fromArray(on); else { if (!mids.has(id)) { const b = shape(id); mids.set(id, b && [b.x, (b.base + b.top) / 2, b.z]); } const m = mids.get(id); if (m) spot.fromArray(m); else spot.set(x, ground(x, z) + 1, z); }
    camera.updateMatrixWorld(); spot.applyMatrix4(camera.matrixWorldInverse); if (spot.z > -camera.near) return null; spot.applyMatrix4(camera.projectionMatrix); return [(spot.x + 1) / 2, (1 - spot.y) / 2];
  }
  let on = false, time = 0, last = 0, now = JSON.stringify(CONDITIONS.calm);
  function step(dt) {
    time += dt; env.uniforms.uTime.value = time;
    if (flight && keys.size) land(true); if (flight) flying(dt);
    if (trip) { trip.t = Math.min(1, trip.t + dt / 0.9); const k = trip.t * trip.t * (3 - 2 * trip.t); camera.position.lerpVectors(trip.from[0], trip.to[0], k); orbit.target.lerpVectors(trip.from[1], trip.to[1], k); if (trip.t === 1) trip = null; }
    if (!keys.size) pressed = 0; else { // along the ground, faster from higher up, slower through a long lens, and gently at first: a tap is a small step (Andy, 2026-12-30)
      let f = 0, r = 0, go; for (const k of keys) { r += KEYS[k][0]; f += KEYS[k][1]; }
      camera.getWorldDirection(v); v.y = 0; v.normalize(); side.set(-v.z, 0, v.x);
      go = dt * paceOf({ far: camera.position.distanceTo(orbit.target), high: camera.position.y - ground(camera.position.x, camera.position.z), deg: camera.fov, pressed: pressed += dt, careful, fast }); v.multiplyScalar(f * go).addScaledVector(side, r * go);
      camera.position.add(v); if (!held) { orbit.target.add(v); if (!careful) orbit.target.y += (ground(orbit.target.x, orbit.target.z) + 2 - orbit.target.y) * Math.min(1, dt * 3); }
    }
    if (!flight) orbit.update();
    const p = camera.position, floor = ground(p.x, p.z) + LOW; if (p.y < floor) { p.y = floor; if (!flight) camera.lookAt(orbit.target); }
    if (held && !flight) aim();
    if (mark.visible) mark.rotation.y = time * 1.5;
    const pinSize = Math.max(1, p.distanceTo(orbit.target) / 160); if (mark.visible) mark.scale.setScalar(1.5 * pinSize);
    sizePhotos(); sizeNames(); env.follow(orbit.target);
    geography.update(camera, dt, sea, time); scenery.update(camera, dt, sea, time); sea.update(dt, time, camera); sea.render(scene, camera);
    renderer.autoClear = false; if (hangs.visible || names.visible || held) renderer.render(aloft, camera); if (hung) renderer.render(front, camera); renderer.autoClear = true;
  }
  function frame(t) { // t can be before `last` when the page has been busy, and time run backwards throws the view miles off
     if (!on) return; step(Math.min(0.066, Math.max(0, (t - last) / 1000 || 0))); last = t; onFrame(); requestAnimationFrame(frame); }

  return {
    names(yes) { names.visible = yes; }, // whether their names show
    careful(yes) { careful = yes; uClear.value = +yes; if (yes) thin(); }, // small steps by key, the view keeps its tip, and near hedges are see-through
    under: (e) => under(hit(e)), // what a click there would pick
    photos, hang(yes) { hangs.visible = yes; }, // the thumbnails, and whether they show
    has: (id) => rows.has(id), choose, look, goto, show, get chosen() { return chosen; },
    run(yes) { if (yes === on) return; on = yes; keys.clear(); last = performance.now(); if (on) { fit(); requestAnimationFrame(frame); } },
    // For stills: everything near the camera at its full detail, then one frame.
    async still() { on = false; if (trip) { trip.t = 1; } step(0.01); await geography.settle(camera.position); await scenery.settle(camera); step(0.03); },
    see, snap, where, settle() { if (flight) land(); if (trip) { trip.t = 1; step(0); } }, // no longer on the way somewhere
    // The angle the camera sees from top to bottom, in degrees: a long lens sees little.
    lens(deg = LENS) { if (flight) { flight.deg = deg; return; } camera.fov = deg; camera.updateProjectionMatrix(); },
    // Where a photo's file says it was taken: from a hand 1.7 m up, or a drone, which knows its height above where it took off, likely the highest ground near.
    start(shot) { this.stand(this.guess(shot)); },
    guess({ at: [x, z], up, face = 0, tip = 0 }) {
      let y = ground(x, z) + 1.7; if (up > 2) for (let i = -60; i <= 60; i += 20) for (let j = -60; j <= 60; j += 20) y = Math.max(y, ground(x + i, z + j) + up);
      const a = face * Math.PI / 180, t = tip * Math.PI / 180; return [x, y, z, x + 200 * Math.sin(a) * Math.cos(t), y + 200 * Math.sin(t), z - 200 * Math.cos(a) * Math.cos(t)];
    },
    // The sea and the sun as they were for a photo ({ date, time, tide }), or as they come.
    asAt(when) { const c = { ...CONDITIONS.calm, ...when }, key = JSON.stringify(c); if (key !== now) { now = key; return sea.setConditions(c); } },
    get tide() { return sea.conditions.tide.level; },
    // Which way the camera looks, degrees clockwise from the grid's north (-z). Read off its right-hand side, which stays level when it looks straight down.
    get heading() { const m = camera.matrixWorld.elements; return (Math.atan2(m[2], m[0]) * 180 / Math.PI + 360) % 360; },
    inYear(y = new Date().getFullYear()) { ctx.year = y; }, // what stands, and which boats lie in the harbour, as in that year
    // To a photo's own camera, `eye` and its lens `deg`: moving, turning and zooming all together, over the top of what lies between. then(): on arrival, or if stopped.
    fly(eye, deg, then) {
      release();      flight?.then(); trip = null; const p = new THREE.Vector3().fromArray(eye), way = camera.position.distanceTo(p), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(p, v.fromArray(eye, 3), camera.up)), turn = camera.quaternion.angleTo(q);
      const time = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : Math.min(3.2, 0.5 + 0.35 * Math.log1p(way / 8) + turn * 0.4);
      flight = { t: 0, time, eye, then, p, q, deg, from: [camera.position.clone(), camera.quaternion.clone(), camera.fov], over: Math.min(260, way * 0.12) };
    },
    // A panorama is not what one camera sees: each pixel is an angle. It is hung round the eye instead, as wide as it was.
    wrap(src, p) {
      if (hung) { front.remove(hung); hung.geometry.dispose(); hung.material.map?.dispose(); hung.material.dispose(); hung = null; }
      if (!src) return;
      const { face, tip, focal, stretch } = p.view.round, wide = p.w / focal, high = p.h / focal / stretch, g = new THREE.PlaneGeometry(1, 1, 96, 32), at = g.attributes.position, d = Math.PI / 180;
      for (let i = 0; i < at.count; i++) { const a = face * d + at.getX(i) * wide, b = tip * d + at.getY(i) * high; at.setXYZ(i, 50 * Math.sin(a) * Math.cos(b), 50 * Math.sin(b), -50 * Math.cos(a) * Math.cos(b)); }
      const map = new THREE.TextureLoader().load(src); map.colorSpace = THREE.SRGBColorSpace;
      hung = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, transparent: true, opacity: faded, depthTest: false, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide }));
      hung.frustumCulled = false; hung.position.fromArray(p.view.eye); hung.raycast = () => {}; front.add(hung);
    },
    fade(k) { faded = k; if (hung) hung.material.opacity = k; },
    // The view moved until the place at [x, z], `up` metres above the ground, is where see() says. From where the eye is, or if that is far off or right on it, from the nearest place that sees it.
    hold([x, z], up, see) {
      if (flight) land(); trip = null; if (held) { held.at[1] = ground(x, z) + up; orbit.target.y = held.at[1]; held.see = see; if (held.at[0] === x && held.at[2] === z) return; }
      const at = [x, ground(x, z) + up, z], p = camera.position, far = Math.hypot(p.x - x, p.z - z);
      if (far > 400 || far < 4) { camera.getWorldDirection(v); v.y = 0; if (v.lengthSq() < 0.01) v.set(0, 0, -1); clearView(at, Math.atan2(v.x, v.z)); }
      held = { at, see }; orbit.target.fromArray(at); orbit.enablePan = false; post.visible = true; step(0);
    },
    release, get held() { return !!held; },
    stand(eye) {
      release(); trip = flight = null; camera.position.fromArray(eye); orbit.target.fromArray(eye, 3); orbit.update();
    },
  };
}
