// Pictures of the animals alone: node tools/animals/view.cjs OUT.jpg '[{"kind":"cow","does":"graze","eye":[90,8,6,0.8]}, ...]' [across] [width] [height], with `npx vite` running. What each can say is in view.html.
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs');
(async () => {
  const [out, list, across = '3', w = '640', h = '420'] = process.argv.slice(2), b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log(m.text().slice(0, 900)); });
  await p.goto('http://localhost:5173/tools/animals/view.html'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 }); const all = JSON.parse(list), shots = [];
  for (const one of all) { console.log(JSON.stringify(await p.evaluate((o) => window.shoot(o), one))); shots.push((await p.screenshot({ type: 'jpeg', quality: 92 })).toString('base64')); }
  await p.setViewportSize({ width: +w * +across, height: +h * Math.ceil(shots.length / +across) }); await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(${across},${w}px)}img{display:block}</style>${shots.map((s) => `<img src="data:image/jpeg;base64,${s}">`).join('')}`); await p.screenshot({ path: out, type: 'jpeg', quality: 90 }); await b.close();
})();
