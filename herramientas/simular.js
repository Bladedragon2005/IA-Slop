// Un jugador simulado: mide cuánto se tarda en llegar a cada cosa.  node herramientas/simular.js [horas] [semilla] [pivotes]
const { MOTOR: m, DATOS: F } = require('./cargar')(+process.argv[3] || 1);
const horas = +process.argv[2] || 3, maxPiv = process.argv[4] == null ? 99 : +process.argv[4];
const h = s => { s = Math.round(s); return (s / 3600 | 0) + ':' + String((s / 60 | 0) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const hito = (t, x) => console.log(h(t).padStart(8), x);
let globos = 0, ultCompra = 0, hueco = 0; m.empezar();
m.oir((t, d) => { if (t === 'ia' && d.primera) hito(m.E.t, '  IA: ' + m.IA[d.id].n); if (t === 'ambicion') hito(m.E.t, '      ambición ' + m.nomAmb(d)); if (t === 'id') hito(m.E.t, '    I+D ' + d.n); if (t === 'mejora') hito(m.E.t, '    mejora ' + d.n); if (t === 'escandalo') hito(m.E.t, '*** escándalo: ' + d); if (t === 'globo') globos++; if ((t === 'ia') || t === 'mejora' || t === 'id') { hueco = Math.max(hueco, m.E.t - ultCompra); ultCompra = m.E.t; } });
const dt = 0.25; let sig = 0, ultSlop = 0, tSlop = 0;
while (m.E.t < horas * 3600) {
  const E = m.E, edad = E.t - E.t0;
  m.tic(dt);
  const cl = edad < 600 ? 5 : 1.5; if (Math.random() < cl * dt) m.teclear(); if (edad < 600 && Math.random() < 0.25) m.teclear();
  if (E.t < sig) continue; sig = E.t + 1;
  E.lineas.forEach((p, k) => { if (p) { if (p.bugs >= 1 && Math.random() < .8) { m.aplastar(k); m.aplastar(k); } if (p.listo && p.bugs < 2) m.publicar(k); } else { const [g, t] = m.combosBuenas(); m.crear(k, g, t, m.ambIdeal()); } });
  E.ambSel = m.ambIdeal();
  if (E.suceso) m.decidir(0); if (globos && Math.random() < .3) { m.globo(); globos = 0; }
  for (const c of F.campanas) m.campana(c.id);
  for (const u of F.mejoras) if (m.mejVisible(u)) m.comprarMejora(u.id);
  for (const n of F.id.slice().sort((a, b) => a.c - b.c)) if (m.invDisp(n) && !m.investigar(n.id)) break;
  for (let k = 0; k < 30; k++) { const id = m.mejorCompra(); if (!m.comprarIA(id, 1)) break; }
  if (E.t % 600 < 1) hito(E.t, `--- din ${E.din.toExponential(1)} gan ${E.gan.toExponential(1)} €/s ${E.media.toExponential(1)} cps ${m.cps().toExponential(1)} fans ${E.fans.toExponential(1)} juegos ${E.juegos} nota ${E.hist[0] && E.hist[0].nota} slop+${m.slopGanado()} venta×${m.multVenta().toFixed(1)} hueco ${hueco | 0}s`), hueco = 0;
  const s = m.slopGanado(); // pivota cuando el ritmo de slop deja de mejorar
  if (s > 0 && E.st.pivotes < maxPiv) { const r = s / (edad + 60); if (r > ultSlop) { ultSlop = r; tSlop = E.t; } else if (E.t - tSlop > 90 && s >= Math.max(5, E.slopT * 0.6)) { hito(E.t, `====== PIVOTE ${E.st.pivotes + 1}: +${s} slop tras ${h(edad)}, gan ${E.gan.toExponential(1)}`); m.pivotar(); for (let k = 0; k < 3; k++) for (const n of F.slop.slice().sort((a, b) => a.c - b.c)) if (m.comprarSlop(n.id)) console.log('            slop:', n.n); ultSlop = 0; tSlop = m.E.t; ultCompra = m.E.t; } }
}
console.log('logros', Object.keys(m.E.logros).length, 'combos', Object.keys(m.E.combos).length, 'slop', m.E.slopT);
