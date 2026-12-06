// How long a stopper holds the raft at a given power: node tools/stopper.cjs WATTS [ledge] [steady] [metres above]
// Runs the fixed run (Just row), puts the raft some way above the ledge (40 m) with the water settled, rows at WATTS and
// prints the seconds from the lip until the raft is 15 m below it (or "held" after 40 s).
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [watts = '180', li = '1', steady = '150', up = '40'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 200, height: 120 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto(`http://localhost:5173/?go&shot&session=just-row&auto&watts=${watts}&steady=${steady}&pines=0&dt=0.0333333${process.env.Q || ""}`);
  for (let i = 0; i < 600 && !(await p.evaluate(() => window.__ready || window.__error)); i++) await p.waitForTimeout(1000);
  const lip = await p.evaluate(async ([li, up]) => { const g = window.__game; const L = g.course.ledges[li]; g.place(L.s - up); await g.settle(); return L.s; }, [+li, +up]);
  const r = await p.evaluate((lip) => {
    const g = window.__game, c = g.course, dt = 1 / 30;
    let t = 0, tIn = null, maxBack = 0; const trace = [];
    for (let f = 0; f < 2400; f++) {
      g.frame(); t += dt;
      const s = c.project(g.raft.x, g.raft.z, 4)?.s ?? 0;
      if (f % 60 === 0) trace.push(Math.round(s - lip));
      if (tIn == null && s > lip) tIn = t;
      if (tIn != null) maxBack = Math.max(maxBack, t - tIn);
      if (s > lip + 15) return { out: +(t - tIn).toFixed(1), trace };
      if (tIn != null && t - tIn > 40) return { held: true, trace };
    }
    return { never: true, trace };
  }, lip);
  console.log(watts, 'W', JSON.stringify(r));
  await b.close();
})();
