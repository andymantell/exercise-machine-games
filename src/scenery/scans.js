// Scanned surfaces for the shaders: packed by tools/scenery/scans.py, unpacked in a worker into two array textures, one layer a surface, so that
// any number of them cost a material two texture units.
//   uScanColour   rgb: the colour over the scan's own mean, half scale (times 2, times the look's own colour); a: height, 0 to 1
//   uScanShape    the normal's x and y (0.5 is none), roughness, how open to the sky (AO)
//   uScanSize     for each layer: metres across and up that one tile covers, and how deep its relief is, m; all 0 where there is no scan
// loadScans(names) resolves to those three as uniforms, in the order of the names. A null name leaves its layer empty.
import * as THREE from 'three';

const base = `${import.meta.env?.BASE_URL ?? '/'}scenery/scans/`;
export const SIDE = 1024; // pixels a tile, as in scans.py

const picture = (data, layers, colorSpace) => Object.assign(new THREE.DataArrayTexture(data, SIDE, SIDE, layers), {
  colorSpace, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 16, needsUpdate: true });

const work = (message) => new Promise((ok, no) => {
  const w = new Worker(new URL('./scans-worker.js', import.meta.url), { type: 'module' });
  w.onmessage = ({ data }) => { w.terminate(); if (data.error) no(new Error(data.error)); else ok(data); };
  w.onerror = (e) => { w.terminate(); no(new Error(e.message || 'the scans did not load')); };
  w.postMessage(message);
});
const facts = () => fetch(`${base}scans.json`).then((r) => { if (!r.ok) throw new Error(`scans.json: ${r.status}`); return r.json(); });

// The light material's own pictures (textures.js) with the scans brought down into them: the same size and the same one read a pixel, so a phone pays nothing
// more a frame. Resolves to the metres each layer's tile covers. What is not here stays as drawn: concrete, as its noise weathers all the others, and glasshouses.
export const LIGHT = ['rubble', 'ashlar', 'limewash', 'render', 'slate', 'pantile', 'sheet', 'boards', 'coursed', 'squared', 'dry']; // as in tools/scenery/light.py
export async function lighten(textures, LAYER) {
  const { width, depth } = textures.image, [sizes, { data }] = await Promise.all([facts(), work({ light: { url: new URL(`${base}light.webp`, location.href).href, size: width, rows: LIGHT.map((n) => LAYER[n]), data: textures.image.data } })]);
  textures.image.data = data; textures.needsUpdate = true;
  return Array.from({ length: depth }, (_, i) => { const n = LIGHT.find((k) => LAYER[k] === i); return n ? new THREE.Vector2(...sizes[n].size) : new THREE.Vector2(4, 4); });
}

export async function loadScans(names) {
  const [known, { colour, shape }] = await Promise.all([facts(), work({ names, base: new URL(base, location.href).href, side: SIDE })]);
  return {
    uScanColour: { value: picture(colour, names.length, THREE.SRGBColorSpace) }, uScanShape: { value: picture(shape, names.length, THREE.NoColorSpace) },
    uScanSize: { value: names.map((n) => (n ? new THREE.Vector3(...known[n].size, known[n].deep) : new THREE.Vector3())) },
  };
}
