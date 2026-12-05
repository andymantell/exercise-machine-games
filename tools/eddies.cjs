// How much of the solved water flows back upstream (eddies): node tools/eddies.cjs "s=150"
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 200 } });
  await p.goto('http://localhost:5173/?go&shot&dpr=1&warm=10&' + (process.argv[2] || ''));
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  console.log(await p.evaluate(() => {
    const g = window.__game, sim = g.sim, s = sim.readAll(), n = sim.n, DX = 0.25;
    let wet = 0, back = 0, strong = 0, maxBack = 0;
    for (let k = 0; k < n; k += 2) for (let i = 0; i < n; i += 2) {
      const o = (k * n + i) * 4, h = s[o] - s[o + 3];
      if (h < 0.15) continue;
      const x = sim.cornerX + (i + 0.5) * DX, z = sim.cornerZ + (k + 0.5) * DX;
      const pr = g.course.project(x, z, 3); if (!pr) continue;
      const c = g.course.centreAt(pr.s);
      const along = (s[o + 1] * c.tx + s[o + 2] * c.tz) / h;
      wet++;
      if (along < -0.2) back++;
      if (along < -0.8) strong++;
      maxBack = Math.max(maxBack, -along);
    }
    return JSON.stringify({ wet, backShare: +(back / wet).toFixed(3), strongShare: +(strong / wet).toFixed(3), maxBack: +maxBack.toFixed(2) });
  }));
  await b.close();
})();
