// What the game would sound like from a place, written to a file without playing it, with `npm run dev` running:
//   node tools/sound/listen.cjs OUT.wav "fly=470,3,-930,0,0&sea=fresh" [seconds] [x,z of a boat's engine going by, its kind]
// Works the game at 20 steps a second and draws nothing. Prints the loudness of every second and what was playing. ffmpeg -i OUT.wav OUT.mp3 makes it small.
const { chromium } = require('playwright');
const { writeFileSync } = require('fs');
(async () => {
  const [out, query = '', seconds = '12', by = ''] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 200 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  p.on('console', (m) => { if (m.type() === 'error' || /sound/.test(m.text())) console.log('console:', m.text()); });
  await p.goto(`${process.env.URL || 'http://localhost:5173/explore.html'}?go&shot&dt=0.05&panel=0&${query}`);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 600000 });
  const r = await p.evaluate(async ({ long, by }) => {
    if (window.__error) return { error: window.__error };
    const g = window.__game, { Sound } = await import('/src/sound/index.js'), { SHOTS, LOOPS } = await import('/src/sound/made.gen.js'), s = new Sound(g.ctx.env), rate = 32000, c = new OfflineAudioContext(2, rate * long, rate);
    s.on = true; s.use(c, true); for (const n of [...Object.keys(SHOTS), ...Object.keys(LOOPS)]) { s.mixer.file(n); await s.mixer.kept.get(n).coming; }
    g.sea.render = () => {}; for (let i = 0; i < 20; i++) g.frame(); await g.geography.settle(); for (let i = 0; i < 40; i++) g.frame();
    s.begin({ sea: g.sea, geography: g.geography, scenery: g.scenery, hulls: () => [] }); await new Promise((ok) => setTimeout(ok, 200));
    for (const k of ['call', 'engine']) g.ctx.sound[k] = (...a) => s[k](...a);
    const played = {}, shot = s.mixer.shot, loops = {}; s.mixer.shot = function (n, ...a) { const o = shot.call(this, n, ...a); if (o) (played[n] ??= []).push(+o.loud.toFixed(2)); return o; };
    const [bx, bz, kind] = by.split(','), step = () => { g.frame(); if (kind) s.engine('by', kind, +bx + (c.currentTime - long / 2) * 7, g.sea.conditions.tide.level + 1, +bz, 0.7); s.update(0.05, g.ctx.camera, g.time); for (const [k, l] of s.mixer.loops) loops[k] = Math.max(loops[k] ?? 0, l.heard); };
    step(); for (let t = 0.05; t < long - 0.03; t += 0.05) c.suspend(t).then(() => { step(); c.resume(); });
    const a = await c.startRendering(), L = a.getChannelData(0), Q = a.getChannelData(1), db = []; let top = 0;
    for (let i = 0; i < long; i++) { let e = 0; for (let k = i * rate; k < (i + 1) * rate; k++) { e += L[k] ** 2 + Q[k] ** 2; top = Math.max(top, Math.abs(L[k]), Math.abs(Q[k])); } db.push(Math.round(10 * Math.log10(e / 2 / rate + 1e-9))); }
    const pcm = new Int16Array(L.length * 2); for (let i = 0; i < L.length; i++) { pcm[i * 2] = Math.max(-1, Math.min(1, L[i])) * 32767; pcm[i * 2 + 1] = Math.max(-1, Math.min(1, Q[i])) * 32767; }
    const u = new Uint8Array(pcm.buffer); let t = ''; for (let i = 0; i < u.length; i += 32768) t += String.fromCharCode(...u.subarray(i, i + 32768));
    for (const k in played) played[k] = `${played[k].length}, up to ${Math.max(...played[k])}`; for (const k in loops) loops[k] = +loops[k].toFixed(2); const shore = s.found.filter(Boolean).sort((m, n) => m.d - n.d)[0];
    return { db, top: +top.toFixed(2), loops, played, shore: shore && { d: +shore.d.toFixed(1), hs: +shore.hs.toFixed(2), kind: shore.kind, voice: shore.voice, steep: +shore.steep.toFixed(2) }, waves: s.waves.length, pcm: btoa(t) };
  }, { long: +seconds, by });
  if (r.error) { console.log('error:', r.error); process.exit(1); }
  const d = Buffer.from(r.pcm, 'base64'), h = Buffer.alloc(44); delete r.pcm;
  h.write('RIFF', 0); h.writeUInt32LE(36 + d.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(32000, 24); h.writeUInt32LE(128000, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(d.length, 40);
  writeFileSync(out, Buffer.concat([h, d])); console.log(JSON.stringify(r)); await b.close();
})();
