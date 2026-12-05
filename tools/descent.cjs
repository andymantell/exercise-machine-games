// Run the raft down the river hands-off (auto-row, guide steering) and log where it is: node tools/descent.cjs "query" frames
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [query = '', frames = '600'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 200 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto('http://localhost:5173/?go&shot&auto&dpr=1&warm=3&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  for (let f = 0; f < +frames; f += 30) {
    const r = await p.evaluate(() => {
      const g = window.__game;
      for (let i = 0; i < 30; i++) g.frame();
      const r = g.raft, pr = g.course.project(r.x, r.z, 4);
      return { s: pr && +pr.s.toFixed(1), n: pr && +pr.n.toFixed(1), line: pr && +g.course.lineAt(pr.s).toFixed(1), hw: pr && +g.course.halfWidthAt(pr.s).toFixed(1), v: +Math.hypot(r.vx, r.vz).toFixed(2), h: r.water && +r.water.h.toFixed(2), air: +r.airborne.toFixed(2), hit: +r.lastHit.toFixed(2) };
    });
    console.log(f + 30, JSON.stringify(r));
  }
  await b.close();
})();
