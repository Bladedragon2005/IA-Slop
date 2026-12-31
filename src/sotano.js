// El Sótano: máquinas que homenajean a otros incrementales. Primera mitad: atajos, cadena de mando, oficios, chip y vaca
(() => {
  const m = MOTOR, F = DATOS, { D, az, avisar, ingresar, elige } = m.kit, R = RARO, E = () => m.E, medio = n => D(E().media).mul(n);
  const bien = n => E().st.pivotes >= n || E().st.tapas > 0; R.haySotano = R.hayGrim = () => bien(2); R.hayCad = () => bien(3); R.hayOfi = () => bien(4);

  // ---------- grimorio de atajos ---------- hechizos con maná. Cada uno seguido hace más fácil que salga mal el siguiente
  const buff = (k, x, s, n) => E().buffs.push({ k, x, fin: E().t + s, n });
  R.ATAJOS = [
    { id: 'f5', n: 'F5', c: 12, d: 'Refresca el laboratorio.', mal: 'Se ha recargado el hype. A cero.', si: () => { E().id += Math.max(20, E().mediaId * 90); }, no: () => { E().hype = 0; } },
    { id: 'z', n: 'Ctrl+Z', c: 18, d: 'Deshace una mala inversión y te devuelven el dinero.', mal: 'Has deshecho una venta.', si: () => ingresar(medio(100)), no: () => { const c = medio(50); E().din = E().din.lt(c) ? D(0) : E().din.sub(c); } },
    { id: 'c', n: 'Ctrl+C', c: 26, d: 'Copia tu último juego y lo vende otra vez.', mal: 'Has copiado los bugs.', si: () => { const v = E().hist[0]; ingresar(v ? D(v.tot).mul(0.8).min(medio(400)) : medio(60)); }, no: () => { E().lineas.forEach(p => { if (p) p.bugs += 8; }); } },
    { id: 'f4', n: 'Alt+F4', c: 38, d: 'Cierra a la competencia. Ventas ×4 durante 25 s.', mal: 'Te has cerrado tú.', si: () => buff('venta', 4, 25, 'Competencia cerrada'), no: () => buff('prod', 0.4, 25, 'No responde') },
    { id: 'supr', n: 'Ctrl+Alt+Supr', c: 55, d: 'Termina todos los proyectos ahora mismo.', mal: 'Has terminado las ganas de todos.', si: () => { E().lineas.forEach(p => { if (p) { p.hecho = p.req; p.listo = 1; } }); }, no: () => buff('prod', 0.5, 40, 'Sin ganas') },
    { id: 'l', n: 'Bloq Mayús', c: 45, d: 'TODO SE HACE GRITANDO. Código ×6 durante 20 s.', mal: 'Nadie te escucha ya.', si: () => buff('prod', 6, 20, 'BLOQ MAYÚS'), no: () => { E().fans *= 0.95; } }];
  R.manaMax = () => 60 + 4 * Math.floor(Math.sqrt(E().grim.n)); R.fallo = () => Math.min(0.85, 0.08 + 0.17 * E().grim.r);
  R.lanzar = id => { const G = E().grim, a = R.ATAJOS.find(q => q.id === id); if (!R.hayGrim() || !a || G.m < a.c) return null; const mal = az() < R.fallo(); G.m -= a.c; G.r += 1; G.n++; (mal ? a.no : a.si)(); G.ult = [a.n, mal ? a.mal : 'Ha funcionado.', mal ? 0 : 1]; avisar('atajo', { a, mal }); return !mal; };
  m.extra({ nueva: () => ({ grim: { m: 30, n: 0, r: 0, ult: null } }), tic(dt) { const G = E().grim; if (G.m < R.manaMax()) G.m = Math.min(R.manaMax(), G.m + dt * 0.12); if (G.r > 0) G.r = Math.max(0, G.r - dt / 50); }, fuera(s) { E().grim.m = Math.min(R.manaMax(), E().grim.m + s * 0.12); E().grim.r = 0; } });

  // ---------- cadena de mando ---------- cada nivel contrata al de abajo
  R.JEFATURA = ['Reunión', 'Coordinador de reuniones', 'Jefe de coordinadores', 'Director de jefes', 'Vicepresidente de directores', 'Comité de vicepresidentes', 'Consejo de comités', 'Alguien que asiente'];
  R.costeJ = i => D(10).pow((i + 1) * (1 + i * 0.35)).mul(D(4 + i * 3).pow(Math.floor(E().cad.b[i] / 1))); R.multJ = i => D(1.6).pow(Math.floor(E().cad.b[i] / 5)).mul(D(2).pow(E().cad.r)); R.multCad = () => 1 + 0.03 * D(E().cad.a).add(1).log(10) * (1 + 0.15 * E().cad.r);
  R.nivCad = () => Math.min(8, 4 + E().cad.r); R.subir = i => { const C = E().cad, c = R.costeJ(i); if (!R.hayCad() || i >= R.nivCad() || i && !C.b[i - 1] || D(C.a).lt(c)) return false; C.a = D(C.a).sub(c); C.b[i]++; C.n[i] = D(C.n[i]).add(1); return true; };
  R.costeRees = () => 5 + 5 * E().cad.r; R.reestructurar = () => { const C = E().cad, k = R.nivCad() - 1; if (C.b[k] < R.costeRees()) return false; const r = C.r + 1; E().cad = { a: D(12), n: Array(8).fill(0).map(() => D(0)), b: Array(8).fill(0), r }; m.recalcular(); avisar('rees', r); return true; };
  const paso = dt => { const C = E().cad; for (let i = 7; i >= 0; i--) { if (!C.b[i]) continue; const p = D(C.n[i]).mul(R.multJ(i)).mul(dt * (i ? 0.25 : 1)); if (i) C.n[i - 1] = D(C.n[i - 1]).add(p); else C.a = D(C.a).add(p); } };
  let cr = 0; m.extra({ nueva: () => ({ cad: { a: D(12), n: Array(8).fill(0).map(() => D(0)), b: Array(8).fill(0), r: 0 } }), revive: e => { e.cad.a = D(e.cad.a); e.cad.n = e.cad.n.map(D); }, efectos: ap => ap(['prod', R.multCad()]), tic(dt) { if (!R.hayCad()) return; paso(dt); cr += dt; if (cr > 5) { cr = 0; m.recalcular(); } }, fuera(s) { if (R.hayCad()) for (let i = 0; i < 60; i++) paso(s / 60); } });

  // ---------- oficios ---------- se entrena uno (dos desde el nivel 60 en total); suben también con el juego cerrado
  R.OFICIOS = [{ id: 'cafe', n: 'Hacer café', ic: 'mtaza', ef: ['prod', 0.012] }, { id: 'finge', n: 'Fingir que trabajas', ic: 'teclado', ef: ['venta', 0.01] }, { id: 'ventana', n: 'Mirar por la ventana', ic: 'ojo', ef: ['idmul', 0.015] }, { id: 'queja', n: 'Quejarse', ic: 'megafono', ef: ['fans', 0.02] }, { id: 'siesta', n: 'Dormir la siesta', ic: 'reloj', ef: ['tiempo', 0.002] }, { id: 'cola', n: 'Hacer cola', ic: 'gente', ef: ['precio', -0.004] }, { id: 'grapar', n: 'Grapar', ic: 'mgrapa', ef: ['bugs', -0.006] }, { id: 'opinar', n: 'Opinar en reuniones', ic: 'chatbot', ef: ['nota', 0.06] }];
  R.nivOf = x => Math.min(99, Math.floor(Math.log(1 + x * 0.11 / 60) / Math.log(1.11))); R.xpOf = n => 60 * (Math.pow(1.11, n) - 1) / 0.11; R.maest = n => 1 + 0.5 * Math.floor(n / 25); R.totOf = () => R.OFICIOS.reduce((a, o) => a + R.nivOf(E().ofi.x[o.id] || 0), 0); R.cupo = () => R.totOf() >= 60 ? 2 : 1; R.velOf = () => 1 + R.totOf() * 0.01;
  R.entrenar = id => { const O = E().ofi, i = O.a.indexOf(id); if (!R.hayOfi()) return false; if (i >= 0) O.a.splice(i, 1); else { O.a.push(id); while (O.a.length > R.cupo()) O.a.shift(); } return true; };
  const entrena = dt => { const O = E().ofi; for (const id of O.a) { const a = R.nivOf(O.x[id] || 0); O.x[id] = (O.x[id] || 0) + dt * R.velOf() * R.maest(a); const b = R.nivOf(O.x[id]); if (b > a) { m.recalcular(); if (Math.floor(b / 25) > Math.floor(a / 25) || a === 0) avisar('oficio', { id, n: b }); } } };
  m.extra({ nueva: () => ({ ofi: { x: {}, a: [] } }), efectos(ap) { for (const o of R.OFICIOS) { const n = R.nivOf(E().ofi.x[o.id] || 0) * 1; if (n) ap([o.ef[0], o.ef[0] === 'nota' ? o.ef[1] * n : 1 + o.ef[1] * n]); } }, tic: entrena, fuera: entrena });

  // ---------- el chip que madura ---------- reloj de verdad: 8 horas. Antes, puede salir vacío
  const MAD = 8 * 3600e3; R.madurez = () => (Date.now() - E().chp.t0) / MAD; R.hayChip = () => bien(4);
  R.cogerChip = () => { const C = E().chp, f = R.madurez(); if (!R.hayChip() || !C.t0 || f < 0.75) return null; const s = f >= 1 || az() < 0.5; C.t0 = Date.now(); if (s) C.n += 1 + (az() < 0.1 ? 1 : 0); avisar('chip', s); return s; };
  R.costeSold = id => 1 + (E().chp.l[id] || 0); R.soldar = id => { const C = E().chp; if (C.n < R.costeSold(id) || !m.IA[id]) return false; C.n -= R.costeSold(id); C.l[id] = (C.l[id] || 0) + 1; m.recalcular(); return true; };
  m.extra({ nueva: () => ({ chp: { t0: 0, n: 0, l: {} } }), efectos(ap) { for (const id in E().chp.l) ap(['ia', id, 1 + 0.25 * E().chp.l[id]]); }, tic() { const C = E().chp; if (!C.t0 && R.hayChip()) { C.t0 = Date.now(); C.n = 1; } } });

  // ---------- la vaca de las seis horas ----------
  const SEIS = 6 * 3600e3; R.hayVaca = () => bien(5); R.esperaVaca = () => Math.max(0, (E().vac.t + SEIS - Date.now()) / 1000);
  R.pulsarVaca = () => { const V = E().vac; if (!R.hayVaca() || R.esperaVaca() > 0) return null; V.racha = V.t && Date.now() - V.t < 4 * SEIS ? V.racha + 1 : 1; V.t = Date.now(); V.n++; const c = medio(1200 + 120 * Math.min(20, V.racha)); ingresar(c); m.recalcular(); avisar('vaca', c); return c; };
  m.extra({ nueva: () => ({ vac: { t: 0, n: 0, racha: 0 } }), efectos: ap => ap(['venta', 1 + 0.04 * Math.min(50, E().vac.n)]) });
  R.bienPiv = bien;
})();
