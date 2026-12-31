// A still from the game in headless Chromium (software WebGL, slow), with `npm run dev` running:
//   node tools/shot.cjs OUT.png "query" [seconds] [width] [height] [scale]
// Steps the game at 30 frames a second without drawing until the last frame. Prints where the boat ended up.
const { chromium } = require('playwright');
(async () => {
  const [out, query = '', seconds = '1', w = '1280', h = '720', scale = '1'] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
  await p.goto(`${process.env.URL || 'http://localhost:5173/'}?${/(^|&)menu/.test(query) ? '' : 'go&'}shot&dt=0.0333333&${query}`);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const err = await p.evaluate(() => window.__error);
  if (err) { console.log('error:', err); process.exit(1); }
  await p.waitForFunction(() => window.__game.sea.ready !== false, null, { timeout: 60000 }); // the wakes' shapes come from a worker
  const info = await p.evaluate(async (n) => {
    const g = window.__game, draw = g.sea.render;
    g.sea.render = () => {};
    for (let i = 0; i < n; i++) g.frame();
    g.frame(); await g.geography.settle?.(); await g.scenery.settle?.(g.ctx.camera);
    g.sea.render = draw; g.frame();
    const { hull } = g; if (!hull) return { t: g.time }; // the explorer has no boat
    return { t: g.time, x: hull.position.x, y: hull.position.y, z: hull.position.z, knots: Math.hypot(hull.velocity.x, hull.velocity.z) * 1.94384, heading: hull.heading };
  }, Math.round(+seconds * 30));
  console.log(JSON.stringify(info));
  await p.screenshot({ path: out });
  await b.close();
})();
