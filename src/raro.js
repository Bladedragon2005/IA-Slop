// Las rarezas. Cada una se enchufa al motor con MOTOR.extra: lo que guarda, lo que multiplica y lo que hace cada tic
var RARO = (() => {
  const m = MOTOR, { D, az, avisar, ingresar, elige } = m.kit, R = {};
  const E = () => m.E;

  // ---------- el slop despierta ---------- los tentáculos se comen parte de las ventas y, al reventarlos, lo devuelven con intereses
  R.FASES = ['Dormido', 'Murmura', 'Ha abierto un ojo', 'Tiene hambre', 'Es el director'];
  R.VUELVE = 1.7; const COME = 0.05;
  R.haySlop = () => E().slopT >= 50 || E().st.tapas > 0; R.maxTent = () => E().fase ? 2 + 2 * E().fase : 0; R.comen = () => Math.min(0.6, COME * E().tent.length);
  R.reventar = i => { const v = E().tent[i]; if (!v) return null; if (--v.v > 0) return { v: v.v }; E().tent.splice(i, 1); const c = v.c.mul(R.VUELVE); ingresar(c); E().st.tent = (E().st.tent || 0) + 1; return { c }; };
  R.cebar = () => { const c = E().id * 0.1; if (!R.haySlop() || E().fase >= 4 || E().id < 20) return false; E().id -= c; E().hambre += 45; return true; };
  R.costeCalma = () => Math.ceil(E().slop * 0.15); R.calmar = () => { if (!E().fase || E().slop < 1) return false; E().slop -= R.costeCalma(); let s = D(0); while (E().tent.length) { E().tent[0].v = 1; s = s.add(R.reventar(0).c); } E().fase = 0; E().hambre = -100; m.recalcular(); avisar('calma', s); return true; };
  m.extra({ nueva: () => ({ fase: 0, hambre: 0, proxTent: 0, proxMor: 0 }), empresa: () => ({ tent: [] }), revive: e => { for (const v of e.tent) v.c = D(v.c); }, efectos: ap => ap(['prod', 1 + 0.3 * E().fase]),
    ventas(s) { const e = E(); if (!e.tent.length) return s; const c = s.mul(COME); let q = s; for (const v of e.tent) { if (q.lt(c)) break; v.c = v.c.add(c); q = q.sub(c); } return q; },
    tic(dt) { const e = E(); if (!R.haySlop()) return; if (e.fase < 4) { e.hambre += dt * 0.035 * Math.log10(10 + e.slopT); if (e.hambre >= 100) { e.fase++; e.hambre = 0; m.recalcular(); avisar('despierta', e.fase); } }
      if (e.t > e.proxTent) { e.proxTent = e.t + 14 + az() * 14; if (e.tent.length < R.maxTent()) e.tent.push({ l: az() < 0.5 ? 0 : 1, h: 0.12 + az() * 0.8, c: D(0), v: 3, s: Math.floor(az() * 1e6) }); }
      if (e.fase === 4 && e.t > e.proxMor) { if (e.proxMor) { const k = e.lineas.findIndex(p => p && !p.listo); if (k >= 0 && e.tent.length) { const nom = e.lineas[k].nom; e.lineas[k] = null; e.tent[0].c = e.tent[0].c.add(D(e.media).mul(25)); avisar('bocado', nom); } } e.proxMor = e.t + 150; } } });

  // ---------- el botón que no hay que pulsar ----------
  R.MALES = ['La pantalla se ha torcido un poco.', 'Las noticias van hacia atrás.', 'Los paneles se han cambiado de sitio.', 'Todo tiembla. Poquito.', 'Palomas. Muchas.', 'Se han invertido los colores del cielo de la boca.', 'Ha anochecido. Son las doce de la mañana.', 'El puntero es una paloma.', 'La cabecera se ha caído al suelo.', 'Las letras se han resfriado.', 'El botón ha empezado a tutearte.', 'El botón sabe dónde vives. Vive ahí.'];
  R.hayBoton = () => E().st.pivotes >= 1 || E().st.tapas > 0; R.riesgo = () => Math.min(0.6, Math.max(0, (E().bot.n - 2) * 0.035)); R.multBoton = n => Math.pow(1.15, n);
  R.pulsar = () => { const e = E(), b = e.bot; if (!R.hayBoton() || e.t < b.prox) return null; const p = R.riesgo(); e.st.boton = (e.st.boton || 0) + 1;
    if (az() < p) { const n = b.n; b.n = 0; b.prox = e.t + 180; e.din = e.din.mul(0.4); e.st.explota = (e.st.explota || 0) + 1; m.recalcular(); avisar('explota', n); return { pum: n }; }
    b.n++; b.prox = e.t + 25; e.st.botMax = Math.max(e.st.botMax || 0, b.n); m.recalcular(); return { n: b.n, mal: b.n <= R.MALES.length ? R.MALES[b.n - 1] : 'Ya no queda nada por estropear. Y aun así.' }; };
  m.extra({ empresa: () => ({ bot: { n: 0, prox: 0 } }), efectos: ap => ap(['prod', R.multBoton(E().bot.n)]) });

  // ---------- préstamos del futuro ----------
  R.multPara = () => 1 + 0.06 * Math.pow(E().para, 0.8);
  R.pedir = () => { const p = E().pres; if (!p || p.debe) return false; const c = D(E().media).mul(600); p.debe = c.mul(1.5); p.fin = E().t + 420; ingresar(c); avisar('presta', c); return true; };
  R.pagar = () => { const e = E(), p = e.pres; if (!p || !p.debe || e.din.lt(p.debe)) return false; e.din = e.din.sub(p.debe); e.pres = null; e.proxPres = e.t + 300; e.st.pagados = (e.st.pagados || 0) + 1; avisar('pagado'); return true; };
  R.pasar = () => { if (E().pres && !E().pres.debe) { E().pres = null; E().proxPres = E().t + 240; } };
  m.extra({ nueva: () => ({ pres: null, proxPres: 0, para: 0 }), revive: e => { if (e.pres && e.pres.debe) e.pres.debe = D(e.pres.debe); }, efectos: ap => ap(['prod', R.multPara()]),
    tic() { const e = E(); if (e.st.juegos < 120 || !e.media) return; if (!e.proxPres) e.proxPres = e.t + 30; if (!e.pres && e.t > e.proxPres) { e.pres = { fin: e.t + 240 }; avisar('oferta'); } else if (e.pres && e.t > e.pres.fin) { if (e.pres.debe) { e.para++; e.pres = null; e.proxPres = e.t + 420; e.buffs.push({ k: 'prod', x: 0.5, fin: e.t + 100, n: 'Paradoja temporal' }); m.recalcular(); avisar('paradoja', e.para); } else R.pasar(); } } });
  return R;
})();
