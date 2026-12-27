// Stills of the gigs in headless Chromium, with `npm run dev` running:
//   node tools/gigs/shot.cjs OUT_FOLDER name "gig=dolphin&year=1983&eye=11,3,7" [name query]...    SIZE=1280x640 SCALE=1
const { chromium } = require('playwright');
(async () => {
  const [dir, ...a] = process.argv.slice(2), [width, height] = (process.env.SIZE || '1280x640').split('x').map(Number);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  await Promise.all(Array.from({ length: a.length / 2 }, async (_, i) => {
    const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: +(process.env.SCALE || 1) });
    p.on('pageerror', (e) => console.log(a[2 * i], 'pageerror:', e.message));
    p.on('console', (m) => console.log(a[2 * i], m.text().slice(0, 300)));
    await p.goto(`${process.env.URL || 'http://localhost:5173'}/tools/gigs/view.html?still&${a[2 * i + 1]}`);
    await p.waitForFunction(() => window.__ready, null, { timeout: 100000 });
    await p.screenshot({ path: `${dir}/${a[2 * i]}.png` });
  }));
  await b.close();
})();
