// Comprobaciones rápidas de las reglas.  node pruebas/motor.js
const assert = require('assert'), cargar = require('../herramientas/cargar');
const { MOTOR: m, DATOS: F, RARO } = cargar(7), paso = (s, f) => { for (let i = 0; i < s * 4; i++) { m.tic(0.25); f && f(); } };
// contenido coherente
for (const l of [F.ias, F.mejoras, F.id, F.slop, F.generos, F.temas, F.sucesos]) assert.equal(new Set(l.map(x => x.id)).size, l.length, 'ids repetidos');
for (const n of F.id) for (const r of n.req || []) assert(m.INV[r], r); for (const n of F.slop) for (const r of n.req || []) assert(m.SL[r], r);
for (const u of F.mejoras) if (u.ef[0] === 'ia') assert(m.IA[u.ef[1]], u.id); for (const g of F.generos) assert(F.nombres[g.id], g.id);
// primer juego a mano
assert(m.crear(0, 'plataformas', 'gatos')); assert(!m.crear(0, 'puzle', 'gatos')); assert(!m.crear(1, 'puzle', 'gatos'));
for (let i = 0; i < 40; i++) m.teclear(); assert(m.E.lineas[0].listo); const j = m.publicar(0); assert(j.nota > 0 && j.nota <= 100); paso(120); assert(m.E.din.gte(j.tot.mul(0.99)), 'se cobra entero');
// compras: precio en bloque = suma de uno en uno; el máximo es el máximo
m.E.din = new m.E.din.constructor(1e6); let s = 0; const b10 = m.precioIA('propia', 10).toNumber(); const n0 = m.E.ia.propia || 0; for (let i = 0; i < 10; i++) { s += m.precioIA('propia', 1).toNumber(); m.E.ia.propia = n0 + i + 1; } assert(Math.abs(s - b10) <= 12, s + ' ' + b10); m.E.ia.propia = n0;
const k = m.maxIA('propia'); assert(m.precioIA('propia', k).lte(m.E.din) && m.precioIA('propia', k + 1).gt(m.E.din)); assert(m.comprarIA('propia', 'max')); assert(m.E.din.gte(0)); assert(!m.comprarIA('universos', 1));
// guardar y cargar
paso(30); const txt = m.serializar(), c0 = m.cps().toString(); m.empezar(); m.cargar(txt); assert.equal(m.cps().toString(), c0); assert.throws(() => m.cargar('{}'));
// escándalo guardado y resuelto
m.E.suceso = { id: 'escandalo', fin: Infinity }; m.cargar(m.serializar()); assert.equal(m.E.suceso.fin, Infinity); assert(m.decidir(0)); assert(m.E.verdad && !m.secreto());
// pivotar
assert(!m.pivotar()); m.E.gan = new m.E.din.constructor(1e14); const sl = m.slopGanado(); assert(sl > 0); m.pivotar(); assert.equal(m.E.slop, sl); assert.equal(m.E.st.pivotes, 1); assert(m.E.din.eq(0)); assert(m.cps().eq(0));
// inversores: tres ofertas fijas hasta pivotar, y solo duran una empresa
{ const o = m.ofertaSocios(); assert.equal(new Set(o.map(s => s.id)).size, 3); assert.deepEqual(o, m.ofertaSocios()); m.E.gan = new m.E.din.constructor(1e14); m.pivotar(null, o[0].id); assert.equal(m.socio(), o[0]); m.cargar(m.serializar()); assert.equal(m.E.socio, o[0].id); assert(!m.ofertaSocios().some(s => s.id === o[0].id)); m.E.gan = new m.E.din.constructor(1e14); m.pivotar(); assert.equal(m.socio(), null); }
// reformas, encargos y bolsa
m.E.ia.propia = 50; const p0 = m.cps(); assert(m.reformar('propia', 0) && !m.reformar('propia', 1)); assert(m.cps().div(p0).toNumber() > 3.9); for (const i of F.ias) { assert.equal(F.reformas[i.id].length, 2); }
m.E.st.juegos = 30; m.E.media = 100; paso(200); assert(m.E.enc.length && m.E.bolsa.length === F.valores.length); const en = m.E.enc[0], n1 = m.E.st.encargos; Object.assign(en, { nota: 1, limpio: 0 }); m.E.lineas = [null]; assert(m.crear(0, en.g || 'puzle', en.t || 'gatos')); for (let i = 0; i < 200 && !m.E.lineas[0].listo; i++) m.tic(0.25); m.publicar(0); assert(m.E.st.encargos > n1, 'encargo cobrado');
m.E.din = new m.E.din.constructor(1e9); assert.equal(m.comprarValor('nft', 99), m.TOPEACC); m.valorDe('nft').p *= 3; assert(m.venderValor('nft').g > 2); m.cargar(m.serializar()); assert.equal(m.E.bolsa.length, F.valores.length);
// cola: con todos ocupados, el encargo espera y lo coge el primero que se libra
m.E.lineas.forEach((p, k) => { if (!p) m.crear(k, 'puzle', 'gatos'); }); m.E.proxEnc = 0; paso(2); { const e = m.E.enc[0]; assert.equal(m.encolar({ enc: e.n }), 'cola'); m.E.lineas[0] = null; m.tic(0.25); assert(m.encaja(e, m.E.lineas[0])); assert.equal(m.E.cola.length, 0); }
// la competencia
m.E.ano = { fin: m.E.t + 300, n: 3, mejor: 0, nom: '', riv: { g: 'puzle', t: 'gatos', nom: 'x', nota: 0 } }; { const r0 = m.rival(); m.E.lineas[0] = null; m.crear(0, 'puzle', 'gatos'); m.E.lineas[0].listo = 1; m.publicar(0); assert(m.E.ano.riv.ya && m.rival() === r0 - 8); }
// avance: nunca pasa de la meta, y llegar a ella equivale a conseguirlo
for (const v of F.logros.map(l => l[2]).concat(F.objetivos.map(o => o[1]))) { const a = m.avance(v); if (a) assert.equal(+a[0] >= +a[1], m.logro(v), v.join()); }
// mudanzas: patas con 10 generadores, viaje, regla de cada sitio, postal permanente
{ m.empezar(); const D = m.E.din.constructor; assert(!m.mudar('vaca')); m.E.ia.propia = 5; m.E.ia.manos = 10; m.tic(0.25); assert(m.E.st.patas); assert(!m.mudar('palomo')); assert(m.mudar('vaca')); assert(!m.mudar('reves')); m.cargar(m.serializar()); paso(13); assert.equal(m.E.lugar, 'vaca'); assert(m.E.panza.eq(0));
  m.E.ventas = [{ nom: 'x', nota: 50, tot: new D(1e6), resto: new D(1e6), n: 1 }]; const d0 = m.E.din; paso(10); assert(m.E.din.eq(d0) && m.E.panza.gt(0)); paso(32); assert(m.E.din.gt(d0)); assert.equal(m.postal('vaca').p, 1);
  m.E.postal.vaca = { n: 0, p: 5 }; const v0 = m.M.venta; m.E.proxMuu = 0; m.tic(0.25); assert.equal(m.postales(), 1); assert(m.M.venta > v0);
  m.E.lugar = 'reves'; assert.equal(m.notaVenta(1), 100); m.E.lugar = 'excel'; assert.equal(m.notaVenta(97), 80); m.E.lugar = 'grieta'; m.recalcular(); assert(m.rematar(1).c.gt(0) && m.rematar(0).mal); m.E.lugar = 'lunes'; m.E.reu = 38; m.recalcular(); paso(1); assert(m.enReunion());
  m.E.gan = new D(1e15); m.pivotar(); assert.equal(m.postales(), 1); assert.equal(m.E.lugar, 'lunes'); m.E.lugar = null; m.recalcular(); }
// dentro de tus juegos: niveles encadenados, puerta, vuelta entera y guardado
{ m.empezar(); const D = m.E.din.constructor; m.E.st.juegos = 60; m.E.st.notaMax = 85; m.tic(0.25); assert(m.E.den); const c0 = m.multD(); for (let i = 0; i < 12; i++) m.tocarD(0); assert(m.comprarD(0, 0)); m.tic(1); assert(m.multD() > c0); assert.equal(m.tocarD(1), null);
  for (let i = 0; i < F.dentro.length; i++) { assert(!m.bajarD(i)); m.E.den.niv[i].r = new D(1e9); assert.equal(m.bajarD(i), i < 4 ? 'baja' : 'vuelta'); if (i === 0) { m.cargar(m.serializar()); m.E.den.niv[1].n[0] = 5; assert(m.empujeD(1) >= 1); m.tic(1); assert(m.empujeD(1) > 1); } } assert.equal(m.E.den.mu, 1); assert(!m.E.den.niv[1].ab); assert(m.multD() >= 1.6); m.E.gan = new D(1e15); m.pivotar(); assert.equal(m.E.den.mu, 1); }
// habilidades: caminos, brazos que se cierran, reglas nuevas y olvidar
{ m.empezar(); const H = F.habilidades; assert(H.length > 100); const vis = new Set(['centro']); for (const q of vis) for (const v of m.HAB[q].v) vis.add(v); assert.equal(vis.size, H.length); assert(!m.aprender('humo0')); m.E.habX = 1e6; assert(!m.aprender('humo5')); for (const n of ['humo0', 'humo1', 'humo2', 'humo3', 'humo4', 'humo5', 'humo6', 'humoN0', 'humo7', 'humo8', 'humo9', 'humoC0']) assert(m.aprender(n), n); assert(m.M.cla.humo && m.habCerrada(m.HAB.humoC1));
  for (const n of H) { m.E.hab[n.id] = 1; } m.recalcular(); m.E.ia.propia = 30; paso(200, () => m.E.lineas.forEach((p, k) => { if (!p) m.crear(k, 'puzle', 'gatos'); else if (p.listo) m.publicar(k); })); assert(isFinite(m.E.media) && !isNaN(m.E.din.m)); assert(m.E.hype >= 39); assert(m.olvidar() && !m.olvidar()); assert.equal(Object.keys(m.E.hab).length, 1); }
// rarezas: tentáculos, botón y préstamos
{ m.empezar(); const D = m.E.din.constructor, E = m.E; E.slopT = E.slop = 1e4; E.hambre = 99.99; E.ia.propia = 5; paso(1); assert.equal(m.E.fase, 1); m.E.tent = []; m.E.proxTent = 0; m.tic(0.25); assert.equal(m.E.tent.length, 1); m.E.ventas = [{ nom: 'x', nota: 50, tot: new D(1e6), resto: new D(1e6), n: 1 }]; paso(5); m.cargar(m.serializar()); const c = m.E.tent[0].c; assert(c.gt(0)); assert(RARO.reventar(0).v && RARO.reventar(0).v); assert(RARO.reventar(0).c.sub(c.mul(1.7)).abs().lt(1)); assert(RARO.calmar()); assert.equal(m.E.fase, 0);
  assert(!RARO.pulsar()); m.E.st.pivotes = 1; const p = m.M.prod; assert.equal(RARO.pulsar().n, 1); assert(m.M.prod > p); assert.equal(RARO.pulsar(), null); m.E.bot.n = 30; let pum = 0; for (let i = 0; i < 40 && !pum; i++) { m.E.bot.prox = 0; if (RARO.pulsar().pum) pum = 1; } assert(pum && m.E.bot.n === 0);
  m.E.st.juegos = 200; m.E.media = 10; m.E.pres = null; m.E.proxPres = 1; m.tic(0.25); assert(m.E.pres); assert(RARO.pedir()); m.cargar(m.serializar()); assert(m.E.pres.debe.gt(8000)); m.E.din = new D(1e6); assert(RARO.pagar()); m.E.proxPres = 1; m.E.media = 10; m.tic(0.25); RARO.pedir(); m.E.pres.fin = 0; m.tic(0.25); assert.equal(m.E.para, 1); }
// huerto, dioses y paloma
{ m.empezar(); const D = m.E.din.constructor; m.E.st.juegos = 400; m.E.din = new D(1e9);  m.E.media = 10; assert(RARO.plantar(0, 'haz') && !RARO.plantar(0, 'haz') && !RARO.plantar(1, 'oro')); assert(!RARO.cosechar(0).mad); RARO.plantar(0, 'haz'); RARO.plantar(1, 'haz'); RARO.crecer(); RARO.crecer(); assert(RARO.madura(m.E.huerto.c[0])); const d = m.E.din; assert(RARO.cosechar(0).mad); assert(m.E.din.gt(d));
  let nace = 0; for (let v = 0; v < 300 && !nace; v++) { m.E.huerto.c.fill(null); for (let i = 0; i < 24; i += 2) m.E.huerto.c[i] = { p: 'haz', e: 5 }; RARO.crecer(); nace = m.E.huerto.c.some(c => c && c.p === 'bonito'); } assert(nace); assert(RARO.PLANTAS.every(q => !q.p || q.p.every(x => RARO.PL[x])));
  assert(!RARO.sentar('algo', 0)); m.E.trofeos = 3; const v = m.M.venta; assert(RARO.sentar('algo', 0)); assert(m.M.venta > v); assert(RARO.sentar('algo', 2)); assert.equal(m.E.altar.s[0], null); assert(RARO.sentar('wifi', 0)); assert(!RARO.sentar('abuela', 1));
  assert(RARO.ascender()); m.E.id = 1e6; assert(RARO.pan()); for (const q of RARO.DECIDE) q[2](); for (let i = 0; i < 30; i++) { m.E.paloma.prox = 0; m.tic(0.25); } assert.equal(RARO.nivPal(), 3); m.cargar(m.serializar()); assert(m.E.paloma.hoyo.gte(0)); }
// conceptos, juicio y expediciones
{ m.empezar(); const D = m.E.din.constructor; m.E.st.juegos = 400; m.E.media = 100; m.E.mediaId = 5; m.E.id = 1e6; const v = m.M.venta; assert(RARO.vender('azul')); assert(m.M.venta > v); assert.equal(RARO.vender('azul'), null); m.E.t += 300; m.E.din = new D(1e9); assert(RARO.recomprar('azul')); assert.equal(m.E.recu, 1); assert(RARO.esperaCon('azul') > 0);
  let g = 0; for (let k = 0; k < 40; k++) { m.E.jui.prox = 0; assert(RARO.denunciar()); assert(!RARO.denunciar()); for (let i = 0; i < 5; i++) { const J = m.E.jui.j; assert(J.mano.length > 0); const b = J.mano.slice().sort((a, b) => (RARO.valor(b) - RARO.valorGato(b)) - (RARO.valor(a) - RARO.valorGato(a)))[0]; assert(RARO.presentar(b)); if (i === 2) m.cargar(m.serializar()); } if (RARO.veredicto()) { g++; assert(RARO.guardarCarta(m.E.jui.premio[0])); } } assert(g > 5 && g < 40, 'gatos ' + g); console.log('  gatos vencidos', g, 'de 40');
  assert(RARO.fichar() && RARO.fichar()); const q = m.E.expe.bec.map(b => b.nom); assert(!RARO.partir(3, q)); let rel = 0; for (let i = 0; i < 12; i++) { m.E.expe.bec.forEach(b => b.vuelve = 0); assert(RARO.partir(0, q)); for (let k = 0; k < 900 && m.E.expe.v; k++) { m.tic(0.25); if (m.E.expe.v && m.E.expe.v.ev) RARO.atajo(k % 2); } assert(!m.E.expe.v); } assert(Object.keys(m.E.expe.rel).length > 1); assert(m.E.expe.bec[0].n > 1); assert(RARO.destAb(1)); m.cargar(m.serializar()); assert(m.E.expe.ult.c.gte(0)); }
// vitrina y jam
assert.equal(new Set(F.vitrina.map(v => v.id)).size, 16); m.E.vitT = 0; m.E.st.juegos = 50; { const n = Object.values(m.E.vit).reduce((a, b) => a + b, 0); assert(m.hallar(1)); assert.equal(m.hallar(1), null); assert.equal(Object.values(m.E.vit).reduce((a, b) => a + b, 0), n + 1); m.E.proxJam = 0; assert(m.hayJam()); assert(m.terminarJam(9).id > 0); assert(!m.hayJam()); }
// la ronda de té se repite y cada vez cuesta más
{ const E = m.E; for (const n of F.chispas) if (!n.inf) E.ch[n.id] = 1; E.chis = 1e4; const c1 = m.costeChi(m.CHI.c_ronda); m.recalcular(); const p1 = m.M.prod; assert(m.comprarChispa('c_ronda') && m.comprarChispa('c_ronda')); assert(m.costeChi(m.CHI.c_ronda) > c1); assert(Math.abs(m.M.prod / p1 - 9) < 1e-6); }
// valores enormes
m.E.gan = new m.E.din.constructor('1e400'); assert(isFinite(m.slopGanado()));
console.log('Motor: todo bien');
