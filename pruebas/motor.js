// Comprobaciones rápidas de las reglas.  node pruebas/motor.js
const assert = require('assert'), cargar = require('../herramientas/cargar');
const { MOTOR: m, DATOS: F } = cargar(7), paso = (s, f) => { for (let i = 0; i < s * 4; i++) { m.tic(0.25); f && f(); } };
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
// valores enormes
m.E.gan = new m.E.din.constructor('1e400'); assert(isFinite(m.slopGanado()));
console.log('Motor: todo bien');
