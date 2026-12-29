// The lifeboats in St Mary's Pool. 17-11 The Whiteheads lies on the RNLI's mooring all year and is launched from there. Fast Afloat Boat 3, the yellow prototype of her class,
// turns up now and then where a photograph shows her. From 1981 to 1997 the station's boat was the Arun class 52-18 Robert Edgar, and at times her sister 52-25 stood in for her.
// The boats before those lived in the boathouse at Carn Thomas. Here each lies in the Pool in her own years, to be seen, in rows ahead of where the Arun lay later: Cunard, 1930 to 1953,
// and Elsie, 1919 to 1930. The menu brings all of them out at once unless told not to (ctx.lifeboats = 'all'); ctx.year, today's in the game, chooses otherwise.
// What is known, from where, and what is judged: docs/lifeboat.md. Models: tools/close/lifeboat.py, fab3.py, arun.py, guyclare.py, cunard.py, elsie.py and dundas.py.
//
// Now and then the station's boat goes out on a shout (shout.js), with her crew at the upper wheel, her blue light flashing and the water flying off her.
//
// createLifeboat(ctx, heightAt) resolves to { group, update(camera, sea, time, year), settle(camera) }.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mirror } from './close.js';
import { board } from '../boats/ferries/passengers.js';
import { BOATS, Shout } from './shout.js';
import { fling } from '../boats/spray.js';
import { BUOY, CLEAR as OFF_AMBULANCE } from '../boats/ambulance/calls.js';
import { Risers } from './risers.js';

export const MOORING = { x: 408.1, z: -1045.1 }; // OpenStreetMap node "RNLI", an orange buoy, placed from the air
export const LONG = 17.3, LEAD = 2.5, CLEAR = 42; // m: the boat; from her stem to the middle of the buoy; what others keep from the buoy
const FROM = 1998, SEEN = 4000, REACH = 130, FINE = 1.3, AFAR = 180; // she came in December 1997; m the light one is drawn to, and the full one at detail 1; the least detail that gets it; AFAR: m beyond which she is drawn from lifeboats-afar.glb, at detail 1
// Boats that lie where a photograph shows them: x, z is the stem, turn the way she pointed (from +x towards +z), from and to her years, chance how often she is there, drawn once a
// visit, sunk how much deeper her stern sat than the model, instead the boat whose place she takes
const POOL = { long: 15.85, x: 484.6, z: -914.6, turn: (164 * Math.PI) / 180, clear: 28 };
// A berth in those rows, all lying as the Arun did: n boats up from her, in the first row or the second, a boat's length astern of it. Ours, not history.
const row = (n, second = 0) => ({ ...POOL, x: POOL.x - 7.44 * n + 30.8 * second, z: POOL.z - 25.95 * n - 8.8 * second });
export const VISITORS = [
  { name: 'fab3', title: 'Fast Afloat Boat 3', from: 1991, to: Infinity, long: 17, x: 421.6, z: -1005.6, turn: (177 * Math.PI) / 180, chance: 0.2, clear: 30, sunk: 0.2 },
  { name: 'arun', title: 'Robert Edgar', from: 1981, to: 1997, ...POOL, chance: 1 },
  { name: 'arun25', title: 'A.J.R. & L.G. Uridge', from: 1983, to: 1994, ...POOL, chance: 0.2, instead: 'arun' },
  { name: 'guyclare', title: 'Guy and Clare Hunter', from: 1955, to: 1980, ...row(1), long: 14.35, chance: 1 },
  { name: 'cunard', title: 'Cunard', from: 1930, to: 1953, ...row(2), long: 13.9, chance: 1 },
  { name: 'elsie', title: 'Elsie', from: 1919, to: 1929, ...row(3), long: 13.9, chance: 1 },
  // four boats of one name, under oars and sail: no shouts for these, as nobody is modelled rowing them
  { name: 'dundas99', title: 'Henry Dundas', from: 1899, to: 1918, ...row(1, 1), long: 11.6, chance: 1 },
  { name: 'dundas91', title: 'Henry Dundas', from: 1891, to: 1898, ...row(2, 1), long: 11.6, chance: 1 },
  { name: 'dundas90', title: 'Henry Dundas', from: 1890, to: 1890, ...row(3, 1), long: 12.8, chance: 1 },
  { name: 'dundas74', title: 'Henry Dundas', from: 1874, to: 1889, ...row(4, 1), long: 11.3, chance: 1 },
];
// Who lies in the harbour in a year, of those that turned up this visit. all: whatever the year (?lifeboats=all)
export function present(boats, year, all = false) {
  const here = boats.filter((b) => all || (year >= b.from && year <= (b.to ?? Infinity))), out = all ? here.filter((b) => b.instead).map((b) => b.name) : here.map((b) => b.instead);
  return here.filter((b) => !out.includes(b.name));
}
export const visiting = (b, query, luck = Math.random) => (query?.has(b.name) ? query.get(b.name) !== '0' : luck() < b.chance); // ?fab3=1 always, ?fab3=0 never
const PROBES = [[2, 0], [8.6, 0], [15.2, 0], [8.6, 2.6], [8.6, -2.6]]; // where the water is felt, along from her stern and out to starboard
// Aboard, x forward from her stern, y up, z to starboard, off the models: her blue light, and the seats at the upper wheel
const ABOARD = { lifeboat: { light: [7.84, 7.68, 0], seats: [[8.42, 4.98, -0.42], [8.42, 4.98, 0.42]] }, arun: { light: [6.87, 7.14, 0], seats: [[7.92, 4.48, -0.4], [7.92, 4.48, 0.4]] } }; ABOARD.arun25 = ABOARD.arun;
const DRESS = { coat: '#e8c21c', legs: '#e8c21c', hair: '#e9e9e6' }, OLD = { coat: '#2b2a29', legs: '#23211f', hair: '#1b1c20' }; // yellow waterproofs and white helmets
// The older boats had no blue light. Their crews stood about the deck in dark oilskins and caps, as a photograph of Cunard at sea shows; up: on their feet
ABOARD.cunard = { up: true, seats: [[2.95, 0.42, 0.12], [2.5, 0.42, 0.55], [3.95, 0.42, -0.5], [5.9, 1.08, 1.32], [7.45, 1.02, 1.35], [8.9, 1.15, -1.2], [10.75, 0.62, 0.35], [10.8, 0.62, -0.4]] };
ABOARD.guyclare = { up: true, wear: DRESS, seats: [[4.75, 1.0, 0.1], [4.4, 1.0, -0.55], [1.05, 0.63, 0.25], [1.0, 0.63, -0.3], [9.75, 1.24, 1.0], [11.4, 1.42, -0.75]] };
ABOARD.elsie = { up: true, seats: [[2.75, 0.42, 0.1], [2.6, 0.42, 0.7], [4.5, 0.42, -0.85], [4.45, 0.42, 0.8], [7.9, 0.42, -0.6], [7.75, 0.42, 0.7], [9.5, 0.42, 0.35], [10.5, 0.42, -0.3]] };
const base = import.meta.env?.BASE_URL ?? './';

// Which way she points, as an angle from +x towards +z: up into the wind, sheering slowly from side to side.
export const heading = (windFrom, t) => (windFrom * Math.PI) / 180 - Math.PI / 2 + 0.09 * Math.sin(t * 0.067) + 0.04 * Math.sin(t * 0.171 + 1);
export const sternAt = (turn) => ({ x: MOORING.x - Math.cos(turn) * (LONG + LEAD), z: MOORING.z - Math.sin(turn) * (LONG + LEAD) });

// Where a boat bound for x, z should go to keep outside her swing.
export function aroundLifeboat(x, z, year, all = false) {
  const rings = [{ ...MOORING, clear: CLEAR, from: FROM }, { ...BUOY, clear: OFF_AMBULANCE, from: 2003 }, ...VISITORS.map((b) => ({ ...b, x: b.x - (Math.cos(b.turn) * b.long) / 2, z: b.z - (Math.sin(b.turn) * b.long) / 2 }))];
  for (let i = 0; i < 8; i++) for (const c of rings) { // the rings overlap, so out of one can be into another
    const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz) || 1e-6; if ((all || (year >= c.from && year <= (c.to ?? Infinity))) && d < c.clear) { x = c.x + (dx * c.clear) / d; z = c.z + (dz * c.clear) / d; }
  }
  return { x, z };
}

// The plane that fits the water under her: its height at her middle, its rise per metre forward and to starboard.
export function floated(height, at, turn) {
  const c = Math.cos(turn), s = Math.sin(turn), [a, m, f, r, l] = PROBES.map(([u, v]) => height(at.x + c * u - s * v, at.z + s * u + c * v));
  return { y: (a + m + f + r + l) / 5, pitch: (f - a) / (PROBES[2][0] - PROBES[0][0]), roll: (r - l) / (PROBES[3][1] * 2) };
}

// The shadow maps of what stands still (app/shade.js) are drawn now and then, and she has moved since. Each point of her is therefore looked up where it was when each map
// was drawn, or she would throw stripes of shadow on herself. was[i] takes a place in the world now to where it was then.
export function steady(m, was, key = 'lifeboat') {
  const old = m.onBeforeCompile, line = 'shadowWorldPosition = worldPosition +';
  m.onBeforeCompile = (s, r) => {
    old.call(m, s, r); s.uniforms.uWas = { value: was };
    const part = THREE.ShaderChunk.shadowmap_vertex; if (!part.includes(line)) throw new Error('three.js has changed how it looks up shadows: see src/scenery/lifeboat.js');
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uWas[ 3 ];').replace('#include <shadowmap_vertex>', part.replace(line, 'shadowWorldPosition = ( UNROLLED_LOOP_INDEX < 3 ? uWas[ i ] * worldPosition : worldPosition ) +'));
  };
  m.customProgramCacheKey = () => key;
}

export async function createLifeboat(ctx, heightAt = () => -20) {
  const group = new THREE.Group(), loader = new GLTFLoader(); group.name = 'lifeboat'; loader.setMeshoptDecoder(MeshoptDecoder);
  const lights = ctx.env.shade?.lights ?? []; // the first map, the boats' own, is drawn every frame
  const dress = (scene, { own, then, was }) => scene.traverse((o) => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = true; mirror(o.material, ctx.env); steady(o.material, was); o.onBeforeShadow = (r, q, c, eye) => { const i = lights.findIndex((l) => l.shadow.camera === eye); if (i < 0) return; (then[i + 1] ??= new THREE.Matrix4()).copy(own.matrixWorld); was[i + 1].identity(); }; for (const t of [o.material.map, o.material.normalMap, o.material.roughnessMap]) if (t) t.anisotropy = 8; });
  const load = async (name, b) => {
    const { own } = b, { scene } = await loader.loadAsync(`${base}models/close/${name}.glb`); dress(scene, b);
    // The ropes to her mooring hang ahead of her stem. They are put last, so that they can be left out when she is under way.
    if (ABOARD[name.replace('-lite', '')]) { scene.updateMatrixWorld(true); const p = new THREE.Vector3(), long = BOATS[name.replace('-lite', '')].long + 0.09; scene.traverse((o) => {
      const g = o.isMesh && o.geometry, at = g?.attributes.position; if (!g?.index) return; const on = [], rope = [], i = g.index.array;
      const ahead = (k) => { p.fromBufferAttribute(at, k).applyMatrix4(o.matrixWorld); return p.x > long && p.y < 1.7; };
      for (let k = 0; k < i.length; k += 3) (ahead(i[k]) || ahead(i[k + 1]) || ahead(i[k + 2]) ? rope : on).push(i[k], i[k + 1], i[k + 2]);
      if (rope.length) { i.set(on); i.set(rope, on.length); o.userData.loose = on.length; }
      for (const k of rope) { p.fromBufferAttribute(at, k).applyMatrix4(o.matrixWorld); if (p.y < (own.userData.end?.y ?? 0)) own.userData.end = p.clone(); } // where they go under, for the rest of the way down
    }); }
    return scene;
  };
  // What a boat on a shout has besides: crew, light, and what the sea needs to know to draw her wake.
  const rig = (b) => {
    const { light, seats, up, wear } = ABOARD[b.name], out = new THREE.Group(), n = 32, px = new Uint8Array(n * n * 4); out.visible = false;
    const crew = board({ seats: { seats: seats.map(([x, y, z]) => [x, y, z, Math.PI / 2, !!up]) } }, 2000, { full: 1, cheer: 0, wear: wear ?? (up ? OLD : DRESS) }); if (crew) out.add(crew);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const r = Math.hypot(i - 15.5, j - 15.5) / 15.5, a = Math.max(0, 1 - r) ** 3; px.set([90 * a, 140 * a, 255 * a, 255], (j * n + i) * 4); }
    const map = new THREE.DataTexture(px, n, n); map.colorSpace = THREE.SRGBColorSpace; map.magFilter = THREE.LinearFilter; map.needsUpdate = true;
    const lamp = new THREE.Group(), glow = new THREE.Sprite(new THREE.SpriteMaterial({ map, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); glow.scale.setScalar(1.6); glow.material.color.setScalar(3);
    lamp.add(glow, new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 1.6, 9), fog: false }))); if (light) { lamp.position.set(...light); out.add(lamp); }
    const { long, beam, draught } = BOATS[b.name]; b.own.add(out);
    return { out, lamp, hull: { position: new THREE.Vector3(), velocity: new THREE.Vector3(), heading: 0, speed: 0, yawRate: 0, pitch: 0, plunge: 0, length: long, beam, draught }, owed: 0 };
  };
  const berths = [{ name: 'lifeboat', title: "St Mary's lifeboat", from: FROM }, { name: 'mooring', title: 'lifeboat mooring', from: FROM }, ...VISITORS.filter((b) => visiting(b, ctx.query))];
  const things = berths.map((berth) => {
    const k = { ...berth, at: { x: berth.x ?? MOORING.x, z: berth.z ?? MOORING.z }, lie: { y: null, pitch: 0, roll: 0 }, wet: BOATS[berth.name]?.wet ?? 1, own: new THREE.Group(), afar: null, lite: null, full: null, asked: {}, then: [], was: [0, 1, 2].map(() => new THREE.Matrix4()) };
    k.own.name = berth.title; group.add(k.own); return k;
  }), everyone = () => ctx.lifeboats === 'all'; // the race menu's choice, or ?lifeboats=
  // Far off each is drawn with 3,000 to 4,500 triangles, all of them from one file (tools/harbours/afar.mjs)
  const far = (await loader.loadAsync(`${base}models/close/lifeboats-afar.glb`).catch(() => null))?.scene; for (const b of things) { const o = far?.getObjectByName(`${b.name}-lite`); if (o) { b.afar = o.clone(); b.afar.material = o.material.clone(); dress(b.afar, b); b.own.add(b.afar); } }
  const want = (b, kind) => (b.asked[kind] ??= load(kind === 'full' ? b.name : `${b.name}-lite`, b).then((s) => { b[kind] = s; b.own.add(s); }, (e) => { console.warn(`${b.name}: the ${kind} model did not load`, e); }));
  await Promise.all(present(things, ctx.year ?? 2026).map((b) => want(b, 'lite'))); // the others' are fetched when somebody comes near
  const u = new THREE.Vector3(), up = new THREE.Vector3(), v = new THREE.Vector3(), m = new THREE.Matrix4(); let last = 0;
  const pose = (own, turn, x, z, { y, pitch, roll }) => {
    const c = Math.cos(turn), s = Math.sin(turn); u.set(c, pitch, s).normalize(); v.set(-s, roll, c); up.crossVectors(v, u).normalize(); v.crossVectors(u, up);
    own.position.set(x, y, z); own.quaternion.setFromRotationMatrix(m.makeBasis(u, up, v));
  };
  const ground = (sea) => sea.ground ?? (() => -20), asked = ctx.query?.get('shout');
  // The race she may pass, from main.js: what is on the water, and where
  const traffic = () => { const f = ctx.traffic?.(); if (!f) return null; const far = (h, keep) => ({ x: h.position.x, z: h.position.z, vx: h.velocity.x, vz: h.velocity.z, keep });
    const gigs = f.race.boats.map((g) => Object.assign(far(g.hull, 55), { s: g.s, off: g.off, player: g.player, v: Math.max(1.5, Math.hypot(g.hull.velocity.x, g.hull.velocity.z)) }));
    return { race: { course: f.race.course, state: f.race.state, time: f.race.time, gigs }, others: [...gigs, ...f.launches.map((h) => far(h, 40)), ...(f.ship?.state && f.ship.state !== 'away' ? [far(f.ship, 85)] : [])] }; };
  // How a boat lies at t, from how she will lie at two moments, look(then), that far apart (s). Looking at the sea is dear, and in so short a time she goes evenly. No gap: look now.
  const soon = (b, t, gap, look) => {
    const o = (b.soon ??= { from: 0, to: -1, a: null, b: null });
    if (!gap || !o.b || t < o.from || t > o.to + 0.5) { o.a = o.b = look(t); o.from = o.to = t; return o.b; }
    if (t >= o.to) { o.a = o.b; o.from = o.to; o.to = t + gap * (0.8 + 0.4 * ((things.indexOf(b) * 0.37) % 1)); o.b = look(o.to); }
    const f = (t - o.from) / (o.to - o.from), mix = (k) => o.a[k] + (o.b[k] - o.a[k]) * f; return { y: mix('y'), pitch: mix('pitch'), roll: mix('roll') };
  };
  const risers = new Risers(8, heightAt, (o) => mirror(o, ctx.env)), low = new THREE.Vector3(); group.add(risers.group);
  const update = (camera, sea, t = 0, year = 2026) => {
    const blow = heading(sea?.conditions?.wind?.from ?? 240, 0), tide = sea?.conditions?.tide?.level ?? 0, down = (x, z, turn, r) => risers.add(low, x, z, Math.cos(turn), Math.sin(turn), tide, r); risers.begin(camera.position, ctx.detail?.finer ?? 1, t);
    const finer = ctx.detail?.finer ?? 1, waits = [], height = (x, z, then) => (sea?.height ? sea.height(x, z, then) : 0), wind = heading(sea?.conditions?.wind?.from ?? 240, t), dt = sea ? t - last : 0; if (sea) last = t;
    const here = present(things, year, everyone()), busy = sea ? traffic() : null;
    for (const b of things) {
      const { own, lie, then, was, wet, at: stem } = b;
      // a visitor lies as she was photographed, whatever the wind, and only sheers a little about her stem
      let turn = b.long ? b.turn + (heading(0, t) + Math.PI / 2) * 0.35 : wind, at = b.long ? { x: stem.x - Math.cos(turn) * b.long, z: stem.z - Math.sin(turn) * b.long } : sternAt(turn), q = 0;
      if (BOATS[b.name] && busy && asked !== '0' && year >= b.from && year <= (b.to ?? Infinity)) {
        const half = BOATS[b.name].long / 2; b.berth = { x: at.x + Math.cos(turn) * half, z: at.z + Math.sin(turn) * half, h: Math.PI / 2 - turn };
        b.shout ??= new Shout(BOATS[b.name], { heightAt: ground(sea), berth: () => b.berth, always: asked === '1' });
        b.shout.step(Math.min(dt, 1), here.includes(b) ? busy.race : null, busy.others, sea.conditions.tide.level);
        if (b.shout.out) { const s = b.shout; turn = Math.PI / 2 - s.h; at = { x: s.x - Math.cos(turn) * half, z: s.z - Math.sin(turn) * half }; q = THREE.MathUtils.smoothstep(s.speed / BOATS[b.name].top, 0.3, 0.9); }
      }
      const gone = b.shout?.state === 'away', out = !!b.shout?.out && !gone, d = Math.hypot(camera.position.x - at.x, camera.position.y, camera.position.z - at.z), near = finer >= FINE && d < REACH * finer, off = !!b.afar && !out && d > AFAR * finer;
      own.visible = here.includes(b) && d < SEEN && !gone;
      if (out && !b.rig) b.rig = rig(b);
      if (sea && b.rig && b.rig.on !== out) { b.rig.on = b.rig.out.visible = out; if (out) sea.addWake(b.rig.hull); else sea.removeWake(b.rig.hull); }
      for (const s of [b.lite, b.full]) if (s && s.userData.on !== out) { s.userData.on = out; s.traverse((o) => { if (o.userData.loose !== undefined) o.geometry.setDrawRange(0, out ? o.userData.loose : Infinity); }); }
      if (!own.visible) { lie.y = null; continue; }
      if (!b.lite && !off) waits.push(want(b, 'lite')); if (b.lite) b.lite.visible = !off && !(near && b.full); if (b.afar) b.afar.visible = off || !(b.lite || (near && b.full));
      if (near && !b.full) waits.push(want(b, 'full'));
      if (b.full) b.full.visible = near;
      if (b.name === 'mooring') {
        const c = Math.cos(wind), s = Math.sin(wind);
        pose(own, wind, stem.x, stem.z, soon(b, t, sea && 0.1, (then) => { const h = (x, z) => height(stem.x + x, stem.z + z, then); return { y: h(0, 0), pitch: (h(c, s) - h(-c, -s)) / 2, roll: (h(-s, c) - h(s, -c)) / 2 }; })); low.set(0, -1.1, 0).applyQuaternion(own.quaternion).add(own.position); down(stem.x, stem.z, blow, 0.045);
      } else {
        const now = soon(b, t, sea && !out && lie.y !== null && (d < 300 ? 0.15 : 0.4), (then) => floated((x, z) => height(x, z, then), at, turn));
        // 40 tonnes do not follow every ripple: she settles towards the water under her over about half a second (estimated)
        const k = lie.y === null || dt < 0 || dt > 1 ? 1 : 1 - Math.exp(-dt / 0.5); for (const q of ['y', 'pitch', 'roll']) lie[q] += (now[q] - lie[q]) * k;
        // At speed she lifts, bow up, and leans into her turns: by eye
        const trim = 0.07 * q * wet, lift = -0.12 * q * wet; b.bank = (b.bank ?? 0) + ((out ? (b.shout.speed * b.shout.yaw * 0.6) / 9.81 : 0) - (b.bank ?? 0)) * (1 - Math.exp(-Math.max(0, dt) / 0.8));
        pose(own, turn, at.x, at.z, { roll: lie.roll + b.bank, pitch: lie.pitch + trim + (b.sunk ?? 0) / LONG, y: lie.y + lift - lie.pitch * PROBES[1][0] - trim * 6 - (b.sunk ?? 0) }); // her origin is at the stern
        if (!out && b.long && own.userData.end) { low.copy(own.userData.end).applyQuaternion(own.quaternion).add(own.position); down(stem.x, stem.z, b.turn, 0.035); }
        if (out && sea) {
          const { hull, lamp } = b.rig, s = b.shout, v = s.speed; hull.velocity.set(Math.sin(s.h) * v, 0, Math.cos(s.h) * v); hull.position.set(s.x, lie.y, s.z); Object.assign(hull, { heading: s.h, speed: Math.max(0, v), yawRate: s.yaw });
          lamp.visible = (t % 1) < 0.09 || ((t % 1) > 0.18 && (t % 1) < 0.27); fling(b.rig, BOATS[b.name], q * wet, THREE.MathUtils.clamp(dt, 0, 0.1), sea, camera.position);
        }
      }
      own.updateMatrixWorld(true); m.copy(own.matrixWorld).invert(); then.forEach((w, i) => was[i].multiplyMatrices(w, m));
    }
    risers.end();
    return waits;
  };
  return { group, update, settle: async (camera) => { await Promise.all(update(camera, null, 0, ctx.year)); for (const b of things) b.lie.y = null; } };
}
