const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text().slice(0, 500)); });
  await p.goto('http://localhost:5173/?go&shot&' + process.argv[2]);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const r = await p.evaluate(() => { const g = window.__game; for (let i = 0; i < 10; i++) g.frame(); const i = g.renderer.info.render; return { tris: i.triangles, calls: i.calls, pineTris: g.pines && g.pines.tris }; });
  console.log(JSON.stringify(r));
  await p.screenshot({ path: process.argv[3] });
  await b.close();
})();
