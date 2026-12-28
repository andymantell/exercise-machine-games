// Stills of the islands in the game, in headless Chromium, with `npm run dev` running. Eye and target in game metres:
//   node tools/scenery/look.cjs OUTPREFIX 'ex,ey,ez,tx,ty,tz,fov' ...      QUERY=year=1971 for the game's switches
// The picture is the middle half of the view (W x H, twice as wide as H), which is where the land is from a boat.
const { chromium } = require('playwright');
(async () => {
  const [out, ...views] = process.argv.slice(2), W = +(process.env.W || 1400), H = +(process.env.H || 440);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: W, height: H } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|INVALID_OP/.test(m.text())) console.log(m.text().slice(0, 1200)); });
  await p.goto(`${process.env.URL || 'http://localhost:5173/'}?go&shot&dpr=1&${process.env.QUERY || ''}`);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 100000 });
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; }); // the game's own loop would move the camera back
  await p.addStyleTag({ content: 'body > *:not(#view) { display: none !important }' });
  for (const [i, v] of [[0, views[0]], ...views.entries()]) { // the first is drawn twice: a page's first still comes out without its boulders
    const info = await p.evaluate(async ([ex, ey, ez, tx, ty, tz, fov]) => {
      const g = window.__game, c = g.ctx.camera;
      c.position.set(ex, ey, ez); c.fov = fov; c.updateProjectionMatrix(); c.lookAt(tx, ty, tz); c.updateMatrixWorld();
      await g.geography.settle(c.position); await g.scenery.settle(c); g.scenery.update(c, 0.03, g.sea, g.time); g.sea.update(0.03, g.time, c);
      const r = g.ctx.renderer.info; r.autoReset = false; r.reset(); g.sea.render(g.ctx.scene, c); r.autoReset = true;
      return { calls: r.render.calls, triangles: r.render.triangles };
    }, v.split(',').map(Number));
    console.log(i, JSON.stringify(info));
    await p.screenshot({ path: `${out}${i}.png` });
  }
  await b.close();
})();
