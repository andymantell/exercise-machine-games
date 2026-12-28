// What photographs' files say of where and how they were taken: what the photo map stores of each, and whether it is enough to place it.
// usage: node tools/photomap/read.mjs PHOTO.jpg ...
import { readFileSync } from 'node:fs';
import { holds, readCamera, tideWords } from './page/camera.js';

for (const f of process.argv.slice(2)) { const b = readFileSync(f), { taken, time, shot } = readCamera(b.buffer.slice(b.byteOffset, b.byteOffset + Math.min(b.length, 262144))); console.log(JSON.stringify({ file: f, bytes: b.length, taken, time, shot }), holds({ shot, link: true }), tideWords({ taken, time })); }
