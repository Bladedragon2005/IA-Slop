// Abre el juego en Chrome, juega un rato y saca capturas.  node pruebas/navegador.js
const pup = require('puppeteer-core'), p = require('path'), fs = require('fs');
(async () => {
  const dir = p.join(__dirname, '../.capturas'); fs.mkdirSync(dir, { recursive: true });
  const b = await pup.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'] }), g = await b.newPage(), fallos = [];
  g.on('pageerror', e => fallos.push(e.message)); g.on('console', c => c.type() === 'error' && fallos.push(c.text()));
  const foto = n => g.screenshot({ path: p.join(dir, n + '.png') }), esp = s => new Promise(r => setTimeout(r, s));
  await g.setViewport({ width: 1600, height: 900 }); await g.goto('file://' + p.join(__dirname, '../index.html')); await esp(900); await foto('1-intro');
  await g.click('[data-a=cerrar]'); await g.click('[data-a=fg]'); await g.click('[data-a=ft]'); await esp(250); await foto('2-inicio'); await g.click('[data-a=crear]');
  for (let i = 0; i < 34; i++) { await g.keyboard.press('Space'); await esp(15); } await esp(300); await g.click('[data-a=publicar]'); await esp(1200); await foto('3-publicado');
  await g.evaluate(() => { for (let i = 0; i < 60; i++) MOTOR.tic(0.25); UI.pintar(); }); await g.click('.ia[data-v=propia]'); await esp(700); await foto('4-los500');
  const adelantar = (s, ia, extra) => g.evaluate((s, ia, extra) => { const m = MOTOR, F = DATOS; for (const k in ia) m.E.ia[k] = ia[k]; Object.assign(m.E, extra || {}); m.recalcular(); for (let i = 0; i < s * 4; i++) { m.tic(0.25); m.E.lineas.forEach((p, k) => { if (!p) { const [a, c] = m.combosBuenas(); m.crear(k, a, c, m.ambIdeal()); } else if (p.listo) { p.bugs = 0; m.publicar(k); } }); if (m.E.suceso) m.decidir(0); } }, s, ia, extra);
  await adelantar(200, { propia: 26, teclado: 14, chatbot: 6, manos: 2 }, { id: 60 }); await esp(500); await foto('5-medio');
  for (const t of ['mejoras', 'id', 'gente', 'marketing', 'catalogo', 'logros']) { await g.click(`[data-v=${t}]`); await esp(300); await foto('6-' + t); }
  await adelantar(400, { propia: 100, teclado: 60, chatbot: 50, manos: 40, agentes: 30, granja: 25, razonador: 20, iaia: 15, lunar: 12, cerebro: 8, universos: 5, singular: 2 }); await g.keyboard.press('1'); await g.evaluate(() => { document.querySelector('#brindis').innerHTML = ''; ESCENA.irA('agentes'); }); await esp(900); await foto('7-torre');
  await g.evaluate(() => { ESCENA.hora = 0.8; ESCENA.irA('iaia'); }); await esp(900); await foto('8-torre2'); await g.evaluate(() => { ESCENA.hora = 0.2; ESCENA.irA('singular'); }); await esp(900); await foto('9-torre3');
  await g.keyboard.press('8'); await g.evaluate(() => { MOTOR.E.suceso = { id: 'escandalo', fin: Infinity }; }); await esp(350); await foto('10-pivotar'); await g.evaluate(() => { const E = MOTOR.E; E.suceso = null; E.st.pivotes = 2; E.slopT = E.slop = 3000; E.st.tapas = 1; E.chis = 5; E.chisT = 5; MOTOR.recalcular(); UI.pintar(); }); await g.click('[data-a=pivotar]'); await esp(250); await foto('10b-palabras'); await g.keyboard.press('Escape'); await esp(250); await foto('10c-chispas'); await g.evaluate(() => { MOTOR.E.st.pivotes = 0; });
  await g.evaluate(() => { MOTOR.pivotar(); UI.guardar(); }); await g.reload(); await esp(600); const ok = await g.evaluate(() => MOTOR.E.st.pivotes === 1 && MOTOR.E.slopT > 0); if (!ok) fallos.push('la partida no se conserva al recargar');
  await g.setViewport({ width: 400, height: 800, isMobile: true, hasTouch: true }); await esp(500); await foto('11-movil');
  await b.close(); console.log(fallos.length ? 'FALLOS:\n' + [...new Set(fallos)].join('\n') : 'Navegador: todo bien'); process.exit(fallos.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
