// Un mono pulsa botones al azar en varias partidas y mira si algo se rompe.  node pruebas/mono.js [segundos]
const pup = require('puppeteer-core'), p = require('path'), S = +process.argv[2] || 30;
(async () => {
  const b = await pup.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'] }), fallos = new Set();
  await Promise.all([0, 1, 2, 3].map(async n => {
    const c = await b.createBrowserContext(), g = await c.newPage(); g.on('pageerror', e => fallos.add(e.stack.split('\n').slice(0, 3).join(' ')));
    await g.setViewport(n === 3 ? { width: 390, height: 800 } : { width: 1500, height: 850 }); await g.goto('file://' + p.join(__dirname, '../index.html')); await new Promise(r => setTimeout(r, 500));
    await g.evaluate((n, S) => new Promise(fin => {
      const m = MOTOR, t0 = performance.now(), az = l => l[Math.floor(Math.random() * l.length)]; window.__c = {}; if (n > 1) { m.E.st.pivotes = 3; m.E.st.tapas = n - 1; m.E.slop = m.E.slopT = 4e3; m.E.chis = m.E.chisT = 60; m.E.st.juegos = 30; m.E.din = new Decimal(1e28); m.recalcular(); }
      const iv = setInterval(() => { if (performance.now() - t0 > S * 1000) { clearInterval(iv); return fin(); }
        for (let k = 0; k < 40; k++) m.tic(0.25); if (Math.random() < 0.3) m.E.din = m.E.din.add(m.E.gan.add(100).mul(n * 9)); if (Math.random() < 0.1) m.E.gan = m.E.gan.add(m.E.din); if (Math.random() < 0.05) m.E.id += 50 * Math.pow(4, n + m.E.st.pivotes % 6);
        for (let k = 0; k < 5; k++) { const l = [...document.querySelectorAll('[data-a]:not(:disabled)')].filter(e => !/borrar|cargar|copiar/.test(e.dataset.a) && e.offsetParent); const e = az(l); if (e) { __c[e.dataset.a] = (__c[e.dataset.a] || 0) + 1; e.click(); } }
        if (Math.random() < 0.3) document.dispatchEvent(new KeyboardEvent('keydown', { key: az(['1', '2', '3', '4', '5', '6', '7', '8', 'n', 'p', 'o', 'm', 'a', 'Escape', 'ArrowUp']), bubbles: true }));
        const E = m.E; for (const k of ['fans', 'id', 'hype', 'sos', 'slop', 'chis', 'media', 'valor']) if (!isFinite(E[k]) || E[k] < 0) throw new Error('valor malo ' + k + ' ' + E[k]); if (isNaN(E.din.m) || E.din.lt(0)) throw new Error('dinero malo ' + E.din);
        if (/NaN|undefined|Infinity|\[object/.test(document.body.innerText)) throw new Error('texto malo: ' + document.body.innerText.match(/.{0,50}(NaN|undefined|Infinity|\[object).{0,30}/)[0]);
        if (performance.now() - t0 > S * 1000) { clearInterval(iv); fin(); }
      }, 60);
    }), n, S);
    console.log('mono', n, await g.evaluate(() => { const E = MOTOR.E; MOTOR.cargar(MOTOR.serializar()); return `${(E.t / 3600).toFixed(1)} h, pivotes ${E.st.pivotes}, tapas ${E.st.tapas}, juegos ${E.st.juegos}, acciones distintas ${Object.keys(__c).length}`; }));
  }));
  await b.close(); console.log(fallos.size ? 'FALLOS:\n' + [...fallos].join('\n') : 'Mono: todo bien'); process.exit(fallos.size ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
