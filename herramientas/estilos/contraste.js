// Recorre todas las pestañas y rarezas y apunta los textos que se leen mal. Uso: node herramientas/estilos/contraste.js partida.json [ancho]
const pu = require('puppeteer-core'), fs = require('fs'), path = require('path');
const espera = t => new Promise(r => setTimeout(r, t));
(async () => {
  const b = await pu.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] }), g = await b.newPage();
  g.on('pageerror', e => console.log('ERROR', e.message));
  await g.setViewport({ width: +(process.argv[3] || 1440), height: 900 });
  await g.goto('file://' + path.join(__dirname, '..', '..', 'index.html'));
  await g.evaluate(j => { MOTOR.cargar(j); const E = MOTOR.E; E.vend = {}; E.suc.prox = 1e12; RARO.sinCola = true; MOTOR.tic(.25); for (const f of RARO.fichas()) E.ab[f.id] = 1; UI.pintar(); }, fs.readFileSync(process.argv[2], 'utf8'));
  await g.evaluate(() => {
    const rgb = c => { const m = c.match(/[\d.]+/g).map(Number); return m; }, L = c => { const f = c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
    window.malos = {};
    window.mide = donde => { for (const e of document.querySelectorAll('body *')) {
      if (!e.offsetWidth || ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) continue;
      let q = e, f = null; while (q && !f) { const s = getComputedStyle(q); if (s.borderImageSource !== 'none') { const h = s.getPropertyValue('--fo').trim(); f = [1, 3, 5].map(k => parseInt(h.substr(k, 2), 16)); break; } const c = rgb(s.backgroundColor); if (c[3] === undefined || c[3] > .5) f = c; else if (/canvas/i.test(q.tagName)) break; q = q.parentElement; }
      if (!f || f.some(isNaN)) continue; const t = rgb(getComputedStyle(e).color); if (t[3] === 0) continue; const a = L(t), z = L(f), r = (Math.max(a, z) + .05) / (Math.min(a, z) + .05);
      if (r < 3.2) { let n = e, k = []; for (let i = 0; i < 4 && n && n !== document.body; i++, n = n.parentElement) k.unshift(n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + (typeof n.className === 'string' && n.className ? '.' + n.className.trim().split(/\s+/).join('.') : '')); const cl = k.join('>'); (malos[cl] = malos[cl] || [r.toFixed(1), donde, e.textContent.trim().slice(0, 24), 0])[3]++; }
    } };
  });
  const tapa = () => { for (const q of ['ventana', 'giro', 'sala', 'charla', 'arbol', 'dentro']) document.getElementById(q).hidden = true; };
  for (const t of await g.evaluate(() => [...document.querySelectorAll('#pests [data-v]')].map(x => x.dataset.v))) { await g.evaluate((t, f) => { eval('(' + f + ')()'); document.querySelector(`#pests [data-v=${t}]`).click(); UI.pintar(); mide(t); }, t, tapa.toString()); }
  for (const id of await g.evaluate(() => RARO.fichas().map(f => f.id))) { await g.evaluate((id, f) => { try { eval('(' + f + ')()'); RARO.irA(id); UI.pintar(); mide(id); } catch (e) { console.log(id, e.message); } }, id, tapa.toString()); }
  for (const a of ['ajustes', 'cerebro']) { await g.evaluate((a, f) => { eval('(' + f + ')()'); const q = document.querySelector(`#cab [data-a=${a}]`); if (q) q.click(); mide(a); }, a, tapa.toString()); await espera(200); }
  const m = await g.evaluate(() => malos), l = Object.entries(m); console.log(l.length, 'sitios con poco contraste'); for (const [k, v] of l) console.log(v.join(' | '), '|', k);
  await b.close();
})();
