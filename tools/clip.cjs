// A short run of stills for a GIF: node tools/clip.cjs OUTDIR "query" warmFrames count every [w] [h] [lookS side up back]
// With lookS, the camera stands off the line at s=lookS (side m to the left, up m high, back m upstream) looking at it.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [dir, query = '', warm = '120', count = '12', every = '4', w = '960', h = '540', lookS, side = '6', up = '4', back = '4'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto('http://localhost:5173/?go&shot&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  await p.evaluate((n) => { for (let i = 0; i < n; i++) window.__game.frame(); }, +warm);
  for (let i = 0; i < +count; i++) {
    await p.evaluate(([n, ls, sd, upm, bk]) => {
      const g = window.__game;
      for (let i = 0; i < n; i++) g.frame();
      if (ls == null) return;
      const c = g.course, s = +ls, at = c.worldAt(s, c.lineAt(s)); at.y = c.levelAt(s);
      const from = c.worldAt(s - bk, c.lineAt(s) + sd);
      g.camera.position.set(from.x, at.y + upm, from.z);
      g.camera.lookAt(at.x, at.y, at.z);
      g.renderer.render(g.scene, g.camera);
    }, [+every, lookS, +side, +up, +back]);
    await p.screenshot({ path: `${dir}/f${String(i).padStart(3, '0')}.png` });
  }
  await b.close();
})();
