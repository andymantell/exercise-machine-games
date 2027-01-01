// For places.py: the seals' rocks as the game draws them, boulders and all, which the survey alone does not give. With `npx vite` running: node tools/animals/surface.cjs DIR '[[name, x, z, r], ...]'
// -> DIR/NAME.f32, heights in metres every 12.5 cm over 2 r each way, north-west corner first. Several at a time can each do a part of the list.
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const [dir, list] = process.argv.slice(2), sites = JSON.parse(list).filter((s) => !fs.existsSync(`${dir}/${s[0]}.f32`)); fs.mkdirSync(dir, { recursive: true }); if (!sites.length) return;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 200 } }), [, x, z] = sites[0]; p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto(`${process.env.URL || 'http://localhost:5173/'}?go&shot&dt=0.0333333&sea=calm&tide=low&detail=1&animals=0&fly=${x},45,${z},0,-60`); await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 600000 });
  await p.evaluate(() => { const g = window.__game, { camera } = g.ctx, u = g.scenery.update, v = g.geography.update, put = () => { camera.position.set(...window.__eye); camera.lookAt(...window.__look); camera.updateMatrixWorld(); }; window.__eye = camera.position.toArray(); window.__look = [window.__eye[0], 0, window.__eye[2] - 1]; g.sea.render = () => {}; g.ctx.env.shade.update = () => {}; g.scenery.update = (...a) => { put(); u(...a); }; g.geography.update = (...a) => { put(); v(...a); }; });
  for (const [name, x, z, r] of sites) {
    const t = Date.now(), s = await p.evaluate(async ([x, z, r]) => { const { surface } = await import('/tools/animals/surface.js'), h = await surface(window.__game, x, z, r, r * 16), u = new Uint8Array(h.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); }, [x, z, r]);
    fs.writeFileSync(`${dir}/${name}.f32`, Buffer.from(s, 'base64')); console.log(name, ((Date.now() - t) / 1000).toFixed(1), 's');
  }
  await b.close();
})();
