// node tools/birds/look.cjs OUT.png "show=fly&from=top" ["more" OUT2 ...] with `npm run dev` running: stills of look.html, pairs of file and query.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), a = process.argv.slice(2), p = await b.newPage({ viewport: { width: 1500, height: 900 } });
  p.on('console', (m) => console.log(m.text().slice(0, 1500))); p.on('pageerror', (e) => console.log('pageerror:', e.message));
  for (let i = 0; i < a.length; i += 2) { await p.goto(`${process.env.URL || 'http://localhost:5173'}/tools/birds/look.html?${a[i + 1]}`); await p.waitForFunction(() => window.__ready, null, { timeout: 30000 }); await p.screenshot({ path: a[i] }); }
  await b.close();
})();
