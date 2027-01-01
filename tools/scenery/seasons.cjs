// Stills of one place through the year, in headless Chromium, with `npm run dev` running. Eye and target in game metres; dates, or "drawn" for the islands as modelled:
//   node tools/scenery/seasons.cjs OUTPREFIX 'drawn 2026-01-15 2026-05-15' 'ex,ey,ez,tx,ty,tz,fov' ...      QUERY, W, H, SCALE as look.cjs has them. ey and ty count from the ground with a + before them
const { chromium } = require('playwright');
(async () => {
  const [out, dates, ...views] = process.argv.slice(2), b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +(process.env.W || 960), height: +(process.env.H || 540) }, deviceScaleFactor: +(process.env.SCALE || 1) });
  p.on('pageerror', (e) => { console.log('pageerror:', e.message); process.exit(1); }); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|INVALID_OP/.test(m.text())) console.log(m.text().slice(0, 1500)); });
  await p.goto(`${process.env.URL || 'http://localhost:5173/'}explore.html?go&shot&dpr=${process.env.SCALE || 1}&${process.env.QUERY || ''}`); await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 300000 });
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; }); await p.addStyleTag({ content: 'body > *:not(#view) { display: none !important }' });
  let first = true;
  for (const [i, v] of views.entries()) for (const d of dates.split(' ')) for (const k of first ? [0, 1] : [1]) { first = false;
    const info = await p.evaluate(async ([v, d]) => {
      const g = window.__game, c = g.ctx.camera, q = v.split(','), n = q.map(Number), [ex, , ez, tx, , tz, fov] = n, lift = (k, x, z) => (q[k][0] === '+' ? g.geography.heightAt(x, z) : 0) + n[k]; c.fov = fov; c.position.set(ex, 50, ez); await g.geography.settle(c.position);
      c.position.y = lift(1, ex, ez); c.updateProjectionMatrix(); c.lookAt(tx, lift(4, tx, tz), tz); c.updateMatrixWorld(); g.ctx.season = d; g.scenery.update(c, 0.03, g.sea, g.time); await g.scenery.settle(c); g.scenery.update(c, 0.03, g.sea, g.time); g.sea.update(0.03, g.time, c);
      const r = g.ctx.renderer.info; r.autoReset = false; r.reset(); g.sea.render(g.ctx.scene, c); r.autoReset = true; return { calls: r.render.calls, triangles: r.render.triangles };
    }, [v, d]); if (k) { console.log(i, d, JSON.stringify(info)); await p.screenshot({ timeout: 120000, path: `${out}${i}-${d}.png` }); }
  }
  await b.close();
})();
