// Run the raft down the river hands-off (add auto to the query to row; the guide steers) and log where it is: node tools/descent.cjs "query" frames
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [query = '', frames = '600'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 200 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto('http://localhost:5173/?go&shot&dpr=1&warm=3&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const every = +(process.argv[4] ?? 30);
  for (let f = 0; f < +frames; f += every) {
    const r = await p.evaluate((n) => {
      const g = window.__game;
      for (let i = 0; i < n; i++) g.frame();
      const r = g.raft, pr = g.course.project(r.x, r.z, 4);
      return { s: pr && +pr.s.toFixed(1), n: pr && +pr.n.toFixed(1), line: pr && +g.course.lineAt(pr.s).toFixed(1), hw: pr && +g.course.halfWidthAt(pr.s).toFixed(1), v: +Math.hypot(r.vx, r.vz).toFixed(2), h: r.water && +r.water.h.toFixed(2), air: +r.airborne.toFixed(2), hit: +r.lastHit.toFixed(2), roller: r.water && +(r.water.roller ?? 0).toFixed(2) };
    }, every);
    console.log(f + every, JSON.stringify(r));
  }
  await b.close();
})();
