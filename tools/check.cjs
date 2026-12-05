// Headless check of the river solver in Chrome: node tools/check.cjs [query]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage();
  p.on('console', (m) => console.log('console:', m.text()));
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto('http://localhost:5173/check.html?' + (process.argv[2] || ''));
  await p.waitForFunction(() => window.__done, null, { timeout: 600000 });
  console.log(await p.evaluate(() => window.__done));
  await b.close();
})();
