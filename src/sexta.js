// Sexta lista: hacerse pasar por un robot en el chat de soporte, y la subasta de arte dudoso
(() => {
  const m = MOTOR, { D, az, ingresar, elige, avisar } = m.kit, R = RARO, E = () => m.E;

  // ---------- soporte ---------- el test de Turing al revés: hay personas al otro lado y tienen que parecer una IA
  // pregunta y tres respuestas: [texto, cuánto protege la tapadera, cuánto contenta al cliente]
  R.SOPQ = [
    ['¿Eres una persona?', ['¡Qué gran pregunta! Soy un modelo de lenguaje.', 10, 6], ['Depende del día.', -22, 12], ['No. Y aquí no hay otras 499.', -34, 4]],
    ['Mi personaje no salta.', ['Prueba a pulsar el botón de saltar.', 2, 18], ['Saltar es un concepto con una rica historia.', 14, -6], ['Espera, que se lo pregunto a Ravi.', -28, 16]],
    ['¿Cuántas erres tiene «ferrocarril»?', ['Tiene dos.', 16, 6], ['Cuatro. Las he contado con el dedo.', -26, 14], ['¡Excelente palabra! Tiene entre una y nueve.', 10, -4]],
    ['¿Qué has comido hoy?', ['Datos.', 12, 8], ['Lentejas.', -30, 14], ['Como modelo de lenguaje, no como. ¿Y tú?', 8, 14]],
    ['He perdido la partida de tres años.', ['Lo siento muchísimo. Te la busco yo a mano.', -24, 30], ['¡Genial! ¿Quieres empezar otra?', 14, -16], ['Lamento las molestias. Aquí tienes una receta de croquetas.', 10, 6]],
    ['¿Por qué tardas tanto en contestar?', ['Estoy razonando.', 12, 8], ['Se me ha caído el teclado.', -26, 10], ['El tiempo es relativo. Einstein, 1492.', 14, -4]],
    ['Quiero que me devuelvan el dinero.', ['Entiendo tu frustración. Entiendo tu frustración.', 14, -10], ['Hecho. No se lo digas a nadie.', -16, 30], ['Puedo ofrecerte un poema sobre el dinero.', 8, 6]],
    ['Se oye gente tosiendo.', ['Es el ventilador.', 6, 8], ['Salud, Priya.', -34, 8], ['Es una función nueva: tos generativa.', 12, 10]],
    ['Dime algo que solo sepa un humano.', ['Que el lado frío de la almohada es el bueno.', -28, 18], ['No puedo ayudarte con eso, pero puedo ayudarte con eso.', 16, 2], ['7.', 10, 6]],
    ['¿Me haces un resumen del juego?', ['Claro: es un juego. En resumen, es un juego.', 14, 4], ['Va de gatos que hacen la declaración de la renta. Llora todo el mundo.', -8, 22], ['Aquí tienes diez puntos clave. El primero es el décimo.', 12, 8]],
    ['Mi abuela no pasa del nivel dos.', ['Que apriete el triángulo. La mía hacía lo mismo.', -26, 28], ['Las abuelas son mamíferos de tamaño medio.', 16, -8], ['Te sugiero reiniciar a tu abuela.', 12, 6]],
    ['Escribe un poema.', ['Rosas rojas, mar azul, error 404.', 12, 12], ['¿Ahora? Salgo en diez minutos.', -32, 6], ['Oh, píxel. Oh, píxel. Oh, píxel. Oh.', 14, 6]],
    ['¿Dónde estás ahora mismo?', ['En la nube.', 10, 8], ['En la tercera fila, al lado de la ventana.', -36, 10], ['En todas partes y en Cuenca.', 8, 14]],
    ['¿Cuánto es 17 por 24?', ['408.', -4, 14], ['Aproximadamente martes.', 18, -2], ['¡Me encantan las matemáticas! Son 12.', 14, 2]],
    ['Me aburro. Cuéntame algo.', ['¿Sabías que los pulpos tienen tres corazones y cero licencias?', 8, 18], ['Pues ayer mi cuñado…', -28, 20], ['Algo.', 14, -6]],
    ['El tutorial dura nueve horas.', ['Y el resto del juego, cuatro minutos. Es intencionado.', 6, 14], ['Ya se lo dije yo a dirección y ni caso.', -30, 26], ['El tutorial dura nueve horas. ¿Quieres saber algo más?', 16, -8]],
    ['Demuéstrame que eres un robot.', ['Bip.', 4, 14], ['Como modelo de lenguaje, bip.', 14, 10], ['Dame un segundo, que busco el casco.', -30, 16]],
    ['¿Sueñas?', ['Con ovejas. Con licencia.', 8, 16], ['Con no tener turno el domingo.', -28, 18], ['Soñar: verbo de la primera conjugación.', 14, 0]],
    ['Tu respuesta anterior era mentira.', ['¡Tienes toda la razón! Era mentira. Esta también.', 14, 12], ['Perdona, es que estoy con cuatro chats a la vez.', -28, 18], ['Tienes razón. No la tienes. La tienes.', 14, -2]],
    ['¿Me pasas con un humano?', ['Te paso con un humano. Hola, soy un humano: bip.', 10, 16], ['Uy, si yo te contara.', -26, 14], ['Todos los humanos están ocupados siendo humanos.', 12, 6]],
    ['¿Qué opinas de tu jefe?', ['No tengo opiniones. Tengo parámetros.', 14, 8], ['¿Esto lo lee él?', -30, 18], ['Es una persona con dos brazos, como corresponde.', 8, 12]],
    ['El dragón tiene siete patas.', ['Es para que corra más.', 4, 16], ['Son manos.', 14, 10], ['Lo dibujé un viernes a última hora.', -32, 16]],
    ['Es mi cumpleaños.', ['¡Felicidades! ¡Venga, todos a la vez!', -26, 30], ['Felicidades por tu incremento de edad.', 14, 12], ['Los cumpleaños son una causa frecuente de velas.', 12, 2]],
    ['¿Cómo te llamas?', ['Me llamo Modelo. Modelo de Lenguaje.', 12, 14], ['Arjun. Digo, 4.5.', -24, 16], ['Mi nombre es un número muy largo. El tuyo también lo será.', 8, 2]]];
  R.SOPT = [['Cliente que sospecha', 'Los deslices se notan el doble', 1.7, 1, 1.6], ['Cliente que se siente solo', 'Quiere conversación: la simpatía vale más, y el desdén también', 1, 1.5, 1.2], ['Cliente con prisa', 'Le da casi igual quién seas', 0.7, 0.85, 1], ['Un periodista', 'Si te pilla, sale en los periódicos', 1.4, 1.2, 2.2]];
  R.SOPN = 5; R.SOPM = 60; R.haySop = () => E().st.juegos >= 240 && E().st.pivotes >= 1; R.multSop = () => 1 + 0.04 * Math.min(50, E().sop.n); R.esperaSop = () => Math.max(0, E().sop.sig - E().t);
  R.abrirSop = () => { const S = E().sop; if (S.c || R.esperaSop() > 0) return false; const l = []; while (l.length < R.SOPN) { const i = Math.floor(az() * R.SOPQ.length); if (!l.includes(i) && (!(S.u || []).includes(i) || az() < 0.1)) l.push(i); } S.u = l; S.c = { l, o: l.map(() => Math.floor(az() * 6)), k: 0, tap: 60, sat: 20, ti: Math.floor(az() * R.SOPT.length), h: [] }; return true; };
  const ORD = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]; R.opcSop = () => { const c = E().sop.c; return ORD[c.o[c.k]].map(j => R.SOPQ[c.l[c.k]][j]); };
  R.respon = i => { const S = E().sop, c = S.c; if (!c) return null; const r = R.opcSop()[i]; if (!r) return null; const T = R.SOPT[c.ti], a = Math.round(r[1] * (r[1] < 0 ? T[2] : 1)), b = Math.round(r[2] * T[3]); c.tap = Math.max(0, Math.min(100, c.tap + a)); c.sat = Math.max(0, Math.min(100, c.sat + b)); c.h.push([R.SOPQ[c.l[c.k]][0], r[0]]); c.k++; const o = { a, b };
    if (c.tap <= 0 || c.k >= R.SOPN) { o.fin = true; o.pillado = c.tap <= 0; o.ok = !o.pillado && c.sat >= R.SOPM; if (o.ok) { S.n++; S.ra++; S.max = Math.max(S.max, S.ra); o.g = E().mediaId * 45 * T[4] * (1 + 0.1 * Math.min(10, S.ra)); E().id += o.g; } else { S.ra = 0; if (o.pillado) { S.pi++; if (c.ti === 3) E().sos = Math.min(95, E().sos + 6); } } S.sig = E().t + 25; S.res = { ok: o.ok, pi: !!o.pillado, sat: c.sat, g: o.g || 0, ti: c.ti }; S.c = null; m.recalcular(); }
    return o; };
  m.extra({ nueva: () => ({ sop: { n: 0, ra: 0, max: 0, pi: 0, c: null, sig: 0, u: [], res: null } }), efectos(ap) { if (E().sop.n) ap(['fans', R.multSop()]); } });
  const ds = { id: 'soporte', n: 'Que conteste Priya, que tiene voz de robot', de: 'chats', uso: e => e.sop.n, meta: 15, haz: () => { const S = E().sop; if (!S.c) return void R.abrirSop(); let b = 0, v = -1e9; R.opcSop().forEach((q, i) => { const T = R.SOPT[S.c.ti], a = q[1] * (q[1] < 0 ? T[2] : 1), p = S.c.tap + a <= 5 ? -999 : q[2] * T[3] + a * 0.2; if (p > v) { v = p; b = i; } }); R.respon(b); } }; R.DELEGA.push(ds); R.DEL.soporte = ds;

  // ---------- subasta ---------- cuadros hechos con IA. Cuanto peor contadas estén las manos, más valen
  R.SUBP = [['La Marquesa', 'Se encapricha si hay más de dos ojos'], ['El Tasador 3000', 'Nunca paga de más'], ['Tu cuñado', 'Imprevisible']];
  R.ESTI = ['Retrato', 'Marina', 'Gótico', 'Pop', 'Nocturno', 'Rosa'];
  R.SUBT = ['La dama del meñique', 'Autorretrato de nadie', 'Señor saludando', 'La mano que cuenta', 'Conde sin pantalla', 'Muchacha con perla y pico', 'El becario eterno', 'Sin título (con título)', 'Alguien que se te parece', 'La última videollamada', 'Retrato de mi modelo', 'Hombre con prisa quieto'];
  const nuevoC = () => { const r = () => Math.floor(az() * 1e6); return { s: r(), d: 5 + elige([-3, -2, -1, 0, 1, 1, 2, 2, 3, 4]), o: elige([1, 2, 2, 2, 2, 3, 3, 4]), e: Math.floor(az() * 6), f: az() < 0.3 ? 1 : 0, t: Math.floor(az() * R.SUBT.length) }; };
  R.calC = c => (1 + 0.4 * Math.abs(c.d - 5)) * (1 + 0.35 * Math.abs(c.o - 2)) * (c.f ? 1.4 : 1); R.valC = c => Math.round(100 * R.calC(c) * R.infS()); R.infS = () => Math.pow(1.05, Math.min(60, E().sub.n)); R.maxFon = () => Math.round(700 * R.infS());
  R.haySub = () => E().st.juegos >= 280 && E().st.pivotes >= 2; R.esperaSub = () => Math.max(0, E().sub.sig - E().t); R.sigP = () => Math.ceil(E().sub.a.p * 1.14);
  R.series = () => { const c = [0, 0, 0, 0, 0, 0]; E().sub.l.forEach(q => c[q.e]++); return c.reduce((a, n) => a + Math.floor(n / 3), 0); }; R.multSub = () => 1 + E().sub.l.reduce((a, c) => a + 0.03 * R.calC(c), 0) + 0.15 * R.series();
  R.abrirSub = () => { const S = E().sub; if (S.a || S.g || R.esperaSub() > 0) return false; const c = nuevoC(), v = R.valC(c); S.a = { c, p: Math.max(10, Math.round(v * 0.3)), q: Math.floor(az() * 3), en: [1, 1, 1], lim: [v * (c.o > 2 ? 1.05 : 0.6) * (0.85 + az() * 0.3), v * (0.7 + az() * 0.15), v * (0.3 + az() * 1.1)] }; S.a.lim[S.a.q] = Math.max(S.a.lim[S.a.q], S.a.p); return true; };
  R.pujar = () => { const S = E().sub, a = S.a; if (!a) return null; const p = R.sigP(); if (S.f < p) return null; a.p = p; const sig = Math.ceil(p * 1.14); a.lim.forEach((l, i) => { if (l < sig) a.en[i] = 0; }); const v = [0, 1, 2].filter(i => a.en[i]); if (v.length) { a.q = elige(v); a.p = sig; return { q: a.q }; } S.f -= p; S.g = { ...a.c, pr: p }; S.a = null; S.n++; S.sig = E().t + 15; return { gana: true, c: S.g }; };
  R.dejarla = () => { const S = E().sub, a = S.a; if (!a) return null; const o = { q: a.q, p: a.p, v: R.valC(a.c) }; S.a = null; S.sig = E().t + 15; return o; };
  R.colgar = () => { const S = E().sub, c = S.g; if (!c) return null; let sale = null; if (S.l.length >= 8) { let i = 0; S.l.forEach((q, k) => { if (R.calC(q) < R.calC(S.l[i])) i = k; }); sale = S.l.splice(i, 1)[0]; S.f = Math.min(R.maxFon(), S.f + R.valC(sale) * 0.5); } S.l.push(c); S.g = null; S.mej = Math.max(S.mej, R.calC(c)); m.recalcular(); return { c, sale }; };
  R.venderC = () => { const S = E().sub, c = S.g; if (!c) return null; const v = R.valC(c), g = D(E().media).mul(30 * Math.min(3, v / c.pr)); S.f = Math.min(R.maxFon(), S.f + v); S.g = null; ingresar(g); return { v, g, b: v - c.pr }; };
  m.extra({ nueva: () => ({ sub: { f: 700, n: 0, l: [], a: null, g: null, sig: 0, mej: 0 } }), efectos(ap) { if (E().sub.l.length) ap(['venta', R.multSub()]); }, tic(dt) { const S = E().sub; S.f = Math.min(R.maxFon(), S.f + R.maxFon() * 0.007 * dt); }, fuera(s) { E().sub.f = Math.min(R.maxFon(), E().sub.f + R.maxFon() * 0.007 * s); } });
  const du = { id: 'subasta', n: 'Mandar a Borja a la subasta con una paleta', de: 'cuadros comprados', uso: e => e.sub.n, meta: 15, haz: () => { const S = E().sub; if (S.g) { const c = R.calC(S.g); return void (S.l.length < 8 || S.l.some(q => R.calC(q) < c) ? R.colgar() : R.venderC()); } if (!S.a) return void R.abrirSub(); if (R.sigP() > R.valC(S.a.c) || !R.pujar()) R.dejarla(); } }; R.DELEGA.push(du); R.DEL.subasta = du;
})();
