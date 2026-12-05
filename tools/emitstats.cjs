// Spray emission potentials over the solver window (CPU copy of spray.js's gates): node tools/emitstats.cjs "query" [frames]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [query = '', frames = '60'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 180 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto('http://localhost:5173/?go&shot&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const r = await p.evaluate((n) => {
    const g = window.__game, sim = g.sim;
    for (let i = 0; i < n; i++) g.frame();
    const N = sim.n, DX = 0.25, SDT = 0.25 * DX / (9 + Math.sqrt(9.81 * 4));
    sim.step();
    const now = sim.readAll();
    const prev = new Float32Array(N * N * 4);
    g.renderer.readRenderTargetPixels(sim.state[2], 0, 0, N, N, prev);
    const Phi = (I, a, b) => (Math.min(I, b) - Math.min(I, a)) / (b - a);
    const at = (i, k) => 4 * (Math.min(N - 1, Math.max(0, k)) * N + Math.min(N - 1, Math.max(0, i)));
    const vel = (o) => { const h = now[o] - now[o + 3]; return h > 0.03 ? [now[o + 1] / h, now[o + 2] / h] : [0, 0]; };
    const q = { wet: 0, ta: 0, wc: 0, wf: 0, k: 0, n: 0, steep: 0, rise: 0, conv: 0, maxn: 0 };
    for (let k = 3; k < N - 3; k++) for (let i = 3; i < N - 3; i++) {
      const o = at(i, k), h = now[o] - now[o + 3];
      if (h < 0.08) continue;
      q.wet++;
      const u = vel(o), E = at(i + 1, k), W = at(i - 1, k), S = at(i, k + 1), Nn = at(i, k - 1);
      const conv = -((vel(E)[0] - vel(W)[0]) + (vel(S)[1] - vel(Nn)[1])) / (2 * DX);
      const Ita = Phi(conv, 2, 10);
      const gr = Math.hypot(now[E] - now[W], now[S] - now[Nn]) / (2 * DX);
      const lap = (now[E] + now[W] + now[S] + now[Nn] - 4 * now[o]) / (DX * DX);
      const rise = (now[o] - prev[o]) / SDT;
      const Iwc = Phi(gr, 0.2, 0.8) * Phi(rise, 0.03, 0.5) * Phi(-lap, 0.5, 5);
      const sp = Math.hypot(u[0], u[1]);
      const d = sp > 0.3 ? [u[0] / sp, u[1] / sp] : [0, 0];
      const A = at(i + Math.round(d[0] * 3), k + Math.round(d[1] * 3));
      const Iwf = Phi((now[o + 3] - now[A + 3]) / (3 * DX), 0.5, 1.5) * Phi(sp, 1, 3);
      const Ik = Phi(0.5 * sp * sp, 1.5, 12);
      const nn = Ik * (Ita + 1.5 * Iwc) + 1.2 * Iwf;
      q.ta += Ik * Ita > 0.05; q.wc += Ik * Iwc > 0.05; q.wf += Iwf > 0.05; q.k += Ik > 0.05; q.n += nn; q.maxn = Math.max(q.maxn, nn);
      q.steep += gr > 0.2; q.rise += rise > 0.03; q.conv += conv > 2;
    }
    return q;
  }, +frames);
  console.log(JSON.stringify(r));
  await b.close();
})();
