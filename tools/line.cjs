// How well the raft keeps the line down a stretch at a given power: node tools/line.cjs WATTS S0 S1 ["query"]
// Runs the fixed run (Just row) from S0 with the water settled, the guide steering, and reports how far off the
// line it went, how often it hit rock, and how long it took to reach S1.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [watts = '180', s0 = '150', s1 = '420', query = ''] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 200, height: 120 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto(`http://localhost:5173/?go&shot&session=just-row&auto&watts=${watts}&pines=0&dt=0.0333333&${query}`);
  for (let i = 0; i < 600 && !(await p.evaluate(() => window.__ready || window.__error)); i++) await p.waitForTimeout(1000);
  await p.evaluate(async (s0) => { const g = window.__game; g.place(s0); await g.settle(); }, +s0);
  let res = null;
  for (let k = 0; k < 40 && !res; k++) {
    res = await p.evaluate(([s1, k]) => {
      const g = window.__game, c = g.course, st = (window.__lineStats ??= { t: 0, off: 0, n: 0, max: 0, hits: 0, last: 0 });
      for (let f = 0; f < 60; f++) {
        g.frame(); st.t += 1 / 30;
        const pr = c.project(g.raft.x, g.raft.z, 4);
        if (!pr) continue;
        const off = Math.abs(pr.n - c.lineAt(pr.s));
        st.off += off; st.n++; st.bite = (st.bite ?? 0) + g.raft.bite; st.max = Math.max(st.max, off);
        if (g.raft.lastHit > 0.5 && st.t - st.last > 0.5) { st.hits++; st.last = st.t; }
        if (pr.s > s1) return { secs: +st.t.toFixed(1), meanOff: +(st.off / st.n).toFixed(2), maxOff: +st.max.toFixed(1), hits: st.hits, bite: +(st.bite / st.n).toFixed(2) };
      }
      return null;
    }, [+s1, k]);
    if (!res) console.log("k", k, await p.evaluate(() => { const g = window.__game, pr = g.course.project(g.raft.x, g.raft.z, 4); return [window.__lineStats.t.toFixed(0), pr && pr.s.toFixed(0), window.__lineStats.hits]; }));
  }
  console.log(watts, 'W', query, JSON.stringify(res ?? 'did not arrive'));
  await b.close();
})();
