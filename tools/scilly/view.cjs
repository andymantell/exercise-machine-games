// Stills of the islands from chosen spots, in headless Chromium, with `npm run dev` running:
//   node tools/scilly/view.cjs OUTDIR name,SVgridref,eye height m,bearing,pitch,fov ...
const { chromium } = require('playwright');
(async () => {
  const [dir, ...views] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1600, height: 640 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
  await p.goto(`${process.env.URL || 'http://localhost:5173/'}?go&shot&dpr=1&${process.env.QUERY || ''}`);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 90000 });
  await p.addStyleTag({ content: 'body > *:not(#view) { display: none !important }' });
  for (const v of views) {
    const [name, ref, h, brg, pitch = 0, fov = 40] = v.split(',');
    const info = await p.evaluate(async ([ref, h, brg, pitch, fov]) => {
      const g = window.__game, c = g.ctx.camera, { fromGridRef } = await import('/src/app/grid.js');
      const a = fromGridRef(ref), yaw = (-brg * Math.PI) / 180;
      c.position.set(a.x, h, a.z); c.rotation.set((pitch * Math.PI) / 180, yaw, 0, 'YXZ'); c.fov = fov; c.updateProjectionMatrix(); c.updateMatrixWorld();
      await g.geography.settle(c.position); await g.scenery.settle(c);
      g.sea.update(0.03, g.time, c);
      const i = g.ctx.renderer.info; i.autoReset = false; i.reset(); g.sea.render(g.ctx.scene, c); i.autoReset = true;
      return { ground: g.geography.heightAt(a.x, a.z), calls: i.render.calls, triangles: i.render.triangles, patches: g.geography.group.children.length };
    }, [ref, +h, +brg, +pitch, +fov]);
    console.log(name, JSON.stringify(info));
    await p.screenshot({ path: `${dir}/${name}.png` });
  }
  await b.close();
})();
