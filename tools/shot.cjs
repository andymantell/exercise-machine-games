// Stills from the game in headless Chrome (software WebGL, slow): node tools/shot.cjs OUT.png "query" [frames] [w] [h]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [out, query = '', frames = '1', w = '1280', h = '720'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
  await p.goto('http://localhost:5173/?go&shot&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const err = await p.evaluate(() => window.__error);
  if (err) { console.log('error', err); process.exit(1); }
  const info = await p.evaluate((n) => { for (let i = 0; i < n; i++) window.__game.frame(); const r = window.__game.raft; return { x: r.x, y: r.y, z: r.z, vx: r.vx, vz: r.vz, heading: r.heading }; }, +frames);
  console.log(JSON.stringify(info));
  await p.screenshot({ path: out });
  await b.close();
})();
