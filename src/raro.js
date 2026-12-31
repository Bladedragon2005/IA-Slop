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
  R.hayFuturo = () => E().st.juegos >= 120; R.multPara = () => 1 + 0.06 * Math.pow(E().para, 0.8);
  R.pedir = () => { const p = E().pres; if (!p || p.debe) return false; const c = D(E().media).mul(600); p.debe = c.mul(1.5); p.fin = E().t + 420; ingresar(c); avisar('presta', c); return true; };
  R.pagar = () => { const e = E(), p = e.pres; if (!p || !p.debe || e.din.lt(p.debe)) return false; e.din = e.din.sub(p.debe); e.pres = null; e.proxPres = e.t + 300; e.st.pagados = (e.st.pagados || 0) + 1; avisar('pagado'); return true; };
  R.pasar = () => { if (E().pres && !E().pres.debe) { E().pres = null; E().proxPres = E().t + 240; } };
  m.extra({ nueva: () => ({ pres: null, proxPres: 0, para: 0 }), revive: e => { if (e.pres && e.pres.debe) e.pres.debe = D(e.pres.debe); }, efectos: ap => ap(['prod', R.multPara()]),
    tic() { const e = E(); if (!R.hayFuturo() || !e.media) return; if (!e.proxPres) e.proxPres = e.t + 30; if (!e.pres && e.t > e.proxPres) { e.pres = { fin: e.t + 240 }; avisar('oferta'); } else if (e.pres && e.t > e.pres.fin) { if (e.pres.debe) { e.para++; e.pres = null; e.proxPres = e.t + 420; e.buffs.push({ k: 'prod', x: 0.5, fin: e.t + 100, n: 'Paradoja temporal' }); m.recalcular(); avisar('paradoja', e.para); } else R.pasar(); } } });
  // ---------- huerto de prompts ---------- las palabras maduras hacen efecto; dos vecinas maduras pueden cruzarse en un hueco
  R.PLANTAS = [
    { id: 'haz', n: 'Haz un juego', ic: 'codigo', t: 2, ef: ['prod', 0.02] }, { id: 'gato', n: 'con gatos', ic: 'gatos', t: 3, ef: ['fans', 0.05] },
    { id: 'bonito', n: 'bonito', ic: 'estrella', t: 4, ef: ['venta', 0.03], p: ['haz', 'haz'] }, { id: 'mano', n: 'con manos', ic: 'manos', t: 4, ef: ['prod', 0.04], p: ['haz', 'gato'] },
    { id: 'porfa', n: 'porfa', ic: 'fans', t: 5, ef: ['nota', 0.4], p: ['haz', 'bonito'] }, { id: 'epico', n: 'épico', ic: 'hype', t: 6, ef: ['hype', 0.08], p: ['bonito', 'bonito'] },
    { id: 'final', n: 'versión final', ic: 'catalogo', t: 7, ef: ['venta', 0.06], p: ['bonito', 'porfa'] }, { id: 'dedos', n: 'con siete dedos', ic: 'manos', t: 8, ef: ['prod', 0.09], p: ['mano', 'mano'] },
    { id: 'hierba', n: 'Como modelo de lenguaje', ic: 'setas', t: 2, ef: null, mala: 1 }, { id: 'lorem', n: 'lorem ipsum', ic: 'id', t: 6, ef: ['idmul', 0.08], p: ['hierba', 'haz'] },
    { id: 'favor', n: 'por favor te lo pido', ic: 'fans', t: 10, ef: ['nota', 1], p: ['porfa', 'porfa'] }, { id: 'gatoep', n: 'gato épico', ic: 'gatos', t: 10, ef: ['fans', 0.25], p: ['gato', 'epico'] },
    { id: 'final2', n: 'versión final 2 (buena)', ic: 'catalogo', t: 14, ef: ['venta', 0.16], p: ['final', 'final'] }, { id: 'nada', n: 'mejor no hagas nada', ic: 'candado', t: 14, ef: ['precio', -0.03], p: ['lorem', 'favor'] },
    { id: 'aullido', n: 'AAAAAAAAA', ic: 'slop', t: 12, ef: ['prod', 0.2], p: ['gatoep', 'hierba'] }, { id: 'oro', n: 'la frase perfecta', ic: 'trofeo', t: 30, ef: ['prod', 0.4], p: ['dedos', 'final2'], oro: 1 }];
  const PL = {}; R.PLANTAS.forEach((p, i) => { p.i = i; PL[p.id] = p; }); R.PL = PL; R.ANCHO = 6; const FILAS = 4, TIC = 25;
  R.hayHuerto = () => E().st.juegos >= 200; R.madura = c => c && c.e >= PL[c.p].t; R.costeSem = id => D(E().media).mul(20 + PL[id].i * 12).add(100);
  R.plantar = (i, id) => { const h = E().huerto; if (!R.hayHuerto() || h.c[i] || !h.sem[id]) return false; const c = R.costeSem(id); if (E().din.lt(c)) return false; E().din = E().din.sub(c); h.c[i] = { p: id, e: 0 }; return true; };
  R.cosechar = i => { const h = E().huerto, c = h.c[i]; if (!c) return null; const p = PL[c.p], mad = R.madura(c); h.c[i] = null; let r = { p, mad }; if (mad) { if (!h.sem[p.id] && !p.mala) { h.sem[p.id] = 1; r.nueva = 1; } if (p.mala) { r.id = Math.max(2, E().mediaId * 20); E().id += r.id; } else { r.c = D(E().media).mul(15 + p.i * 14); ingresar(r.c); } if (p.oro) { h.oro++; r.oro = 1; } E().st.cosechas = (E().st.cosechas || 0) + 1; } m.recalcular(); return r; };
  const vecinas = i => { const x = i % R.ANCHO, y = Math.floor(i / R.ANCHO), l = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && x + a >= 0 && x + a < R.ANCHO && y + b >= 0 && y + b < FILAS) l.push((y + b) * R.ANCHO + x + a); return l; };
  R.crecer = () => { const h = E().huerto, antes = h.c.map(c => R.madura(c) ? c.p : null); h.c.forEach((c, i) => { if (!c) return; c.e++; if (c.e > PL[c.p].t * 4 + 10) h.c[i] = null; });
    h.c.forEach((c, i) => { if (h.c[i]) return; const v = vecinas(i).map(j => antes[j]).filter(Boolean); if (!v.length) { if (az() < 0.012) h.c[i] = { p: 'hierba', e: 0 }; return; } const pos = R.PLANTAS.filter(p => p.p && (p.p[0] === p.p[1] ? v.filter(q => q === p.p[0]).length > 1 : v.includes(p.p[0]) && v.includes(p.p[1]))); if (pos.length && az() < 0.16) h.c[i] = { p: elige(pos).id, e: 0 }; else if (v.includes('hierba') && az() < 0.03) h.c[i] = { p: 'hierba', e: 0 }; }); m.recalcular(); };
  m.extra({ nueva: () => ({ huerto: { c: Array(R.ANCHO * FILAS).fill(null), sem: { haz: 1, gato: 1 }, prox: 0, oro: 0 } }), efectos(ap) { const h = E().huerto, s = {}; for (const c of h.c) if (R.madura(c) && PL[c.p].ef) { const [k, a] = PL[c.p].ef; s[k] = (s[k] || 0) + a; } for (const k in s) ap([k, k === 'nota' ? s[k] : Math.max(0.4, 1 + s[k])]); if (h.oro) ap(['prod', 1 + 0.25 * h.oro]); },
    tic() { const e = E(); if (R.hayHuerto() && e.t > e.huerto.prox) { e.huerto.prox = e.t + TIC; if (e.huerto.c.some(Boolean)) R.crecer(); } } });

  // ---------- consejo de dioses de internet ---------- tres tronos: el primero manda el doble que el segundo, y así
  R.DIOSES = [
    { id: 'algo', n: 'El Algoritmo', ic: 'ojo', d: 'Lo ve todo. Recomienda otra cosa.', mas: ['venta', 0.8], men: ['nota', -4] }, { id: 'wifi', n: 'El Wifi del Vecino', ic: 'universos', d: 'Llega cuando quiere. Se va cuando importa.', mas: ['prod', 0.8], men: ['idmul', -0.25] },
    { id: 'abuela', n: 'La Abuela que Comparte Todo', ic: 'iaia', d: 'Os ha mandado una rosa con purpurina y una noticia falsa.', mas: ['fans', 3], men: ['hype', -0.3] }, { id: 'galleta', n: 'Aceptar Todas las Galletas', ic: 'cocina', d: 'Nadie ha leído jamás sus escrituras.', mas: ['clic', 20], men: ['prod', -0.1] },
    { id: 'captcha', n: 'Santo Captcha', ic: 'chatbot', d: 'Señala todos los semáforos. Ese también cuenta.', mas: ['bugs', -0.6], men: ['clic', -0.5] }, { id: 'clave', n: 'La Contraseña Olvidada', ic: 'candado', d: 'Era la de siempre, pero con mayúscula.', mas: ['precio', -0.3], men: ['fans', -0.3] },
    { id: 'bateria', n: 'Batería al Uno por Ciento', ic: 'reloj', d: 'Todo se hace muchísimo más rápido.', mas: ['tiempo', 0.35], men: ['venta', -0.15] }, { id: 'mute', n: 'Estás en Silencio', ic: 'megafono', d: 'Lleva diez minutos dando un sermón precioso.', mas: ['nota', 9], men: ['hype', -0.5] },
    { id: 'pestana', n: 'Diosa de las 94 Pestañas', ic: 'catalogo', d: 'En una de ellas suena música.', mas: ['idmul', 1.4], men: ['prod', -0.12] }];
  R.FUERZA = [1, 0.5, 0.25]; R.hayDioses = () => E().trofeos >= 3; const ORA = 600, MAXORA = 3;
  R.rezos = () => Math.min(MAXORA, Math.floor((E().t - E().altar.t) / ORA)); R.proxRezo = () => R.rezos() >= MAXORA ? 0 : ORA - (E().t - E().altar.t) % ORA;
  R.sentar = (id, k) => { const a = E().altar, i = a.s.indexOf(id); if (!R.hayDioses() || i === k || !R.DIOSES.some(d => d.id === id) || R.rezos() < 1) return false; if (E().t - a.t > ORA * MAXORA) a.t = E().t - ORA * MAXORA; a.t += ORA; if (i >= 0) a.s[i] = a.s[k]; a.s[k] = id; m.recalcular(); avisar('rezo', R.DIOSES.find(d => d.id === id)); return true; };
  m.extra({ nueva: () => ({ altar: { s: [null, null, null], t: -1e4 } }), efectos(ap) { E().altar.s.forEach((id, k) => { const d = id && R.DIOSES.find(q => q.id === id); if (d) for (const [c, v] of [d.mas, d.men]) ap([c, c === 'nota' ? v * R.FUERZA[k] : 1 + v * R.FUERZA[k]]); }); } });

  // ---------- la paloma directora ---------- decide cada poco. Con pan, decide bien
  const media = n => D(E().media).mul(n), buff = (k, x, s, n) => E().buffs.push({ k, x, fin: E().t + s, n });
  R.DECIDE = [
    ['Ha picoteado el teclado. Era justo el código que faltaba.', 1, () => buff('prod', 3, 35, 'Código de paloma')], ['Ha volado a una reunión con inversores. Traen dinero y miedo.', 1, () => ingresar(media(120))],
    ['Ha contratado a su prima. Es otra paloma. Vende muchísimo.', 1, () => buff('venta', 2.5, 40, 'La prima vende')], ['Se ha posado en el botón de publicar. Tiene ojo para esto.', 1, () => { E().lineas.forEach((p, k) => { if (p) { p.hecho = p.req; p.listo = 1; p.bugs = 0; m.publicar(k); } }); }],
    ['Ha dado un discurso. «Cu». Tres personas han llorado.', 1, () => { E().hype = 100; }], ['Ha encontrado una idea en una papelera.', 1, () => { E().id += Math.max(20, E().mediaId * 150); }], ['Ha mirado fijamente a un periodista. Ya no pregunta por los 500.', 1, () => { E().sos = 0; }],
    ['Ha comprado una IA con dinero que no estaba en ninguna cuenta.', 1, () => { const id = m.mejorCompra(); if (id) { E().ia[id] = (E().ia[id] || 0) + 1; m.recalcular(); } }], ['Ha traído migas. Resulta que cotizan.', 1, () => ingresar(media(200))],
    ['Ha convocado una reunión en una cornisa. No ha ido nadie.', 0, () => buff('prod', 0.6, 30, 'Reunión en la cornisa')], ['Ha enterrado un 5 % del dinero. No recuerda dónde.', 0, () => { const c = E().din.mul(0.05); E().din = E().din.sub(c); E().paloma.hoyo = D(E().paloma.hoyo).add(c); }], ['Se ha asustado con una bolsa. Se cancela el trimestre.', 0, () => buff('venta', 0.6, 30, 'Pánico a la bolsa')], ['Ha despedido a una maceta. Era clave.', 0, () => { E().hype *= 0.5; }], ['Se ha quedado mirando su reflejo. Ha ganado el reflejo.', 0, () => { }]];
  R.hayPaloma = () => E().st.juegos >= 320; R.nivPal = () => 1 + Math.floor(E().paloma.n / 12); R.multPal = () => E().paloma.on ? 1 + 0.12 * R.nivPal() : 1;
  R.ascender = () => { if (!R.hayPaloma()) return false; const p = E().paloma; p.on = p.on ? 0 : 1; p.prox = E().t + 15; m.recalcular(); return true; };
  R.costePan = () => Math.max(10, E().id * 0.08); R.pan = () => { const p = E().paloma, c = R.costePan(); if (!p.on || p.pan >= 3 || E().id < c) return false; E().id -= c; p.pan++; return true; };
  m.extra({ nueva: () => ({ paloma: { on: 0, n: 0, prox: 0, pan: 0, log: [], hoyo: D(0) } }), revive: e => { e.paloma.hoyo = D(e.paloma.hoyo); }, efectos: ap => ap(['prod', R.multPal()]),
    tic() { const e = E(), p = e.paloma; if (!p.on || e.t < p.prox || !R.hayPaloma()) return; p.prox = e.t + 45; let r; if (D(p.hoyo).gt(0) && az() < 0.3) { const c = D(p.hoyo).mul(4); p.hoyo = D(0); ingresar(c); r = ['Ha encontrado lo que enterró. Ahora hay cuatro veces más.', 1]; } else { r = p.pan > 0 ? elige(R.DECIDE.filter(d => d[1])) : elige(R.DECIDE); if (p.pan > 0) p.pan--; r[2](); } p.n++; p.log.unshift([r[0], r[1]]); p.log.length = Math.min(4, p.log.length); if (p.n % 12 === 0) m.recalcular(); avisar('paloma', r); } });
  return R;
})();
