// Panel «Raro»: una casilla por rareza y, debajo, la que esté elegida. Recibe de ui.js las herramientas que necesita
var UIRARO = u => {
  const { num, eur, dur, barra, pct, esct, presH, lugarH, SONIDO, no, flota, brindis, ventana, cerrar, estropear, pintar, $ } = u, m = MOTOR, F = DATOS, S = SPR;
  let sel = null, semilla = 'haz', trono = 0, panT = -1e9; const vistas = {};
  const carta = (k, ic, t, d, c) => `<div class="caja raro" data-k="${k}"><div class="fila rcab">${ic}<div><b>${t}</b><small>${d}</small></div></div>${c}</div>`;
  const bot = (a, t, si, v, tip, cl) => `<button class="boton ${cl || ''}" data-a="${a}" ${v != null ? `data-v="${v}"` : ''} ${si ? '' : 'disabled'} ${tip ? `data-tip="${esct(tip)}"` : ''}>${t}</button>`;
  const NOMEF = { prod: 'código', venta: 'ventas', fans: 'fans', idmul: 'I+D', hype: 'duración del hype', bugs: 'bugs', clic: 'por pulsación', nota: 'nota', precio: 'precio de las IAs', tiempo: 'velocidad del tiempo' };
  const efe = ([k, a], f) => { a *= f == null ? 1 : f; return (a > 0 ? '+' : '−') + (k === 'nota' ? num(Math.abs(a), 1) + ' de nota' : num(Math.abs(a) * 100, 1) + ' % ' + NOMEF[k]); };
  // hay: si está abierta. av: si pide atención. h: su panel
  const L = [
    { id: 'mudanza', n: 'Mudanzas', ic: 'manos', hay: E => E.st.patas, h: () => lugarH() },
    { id: 'dentro', n: 'La puerta', ic: 'candado', hay: E => E.den, h: E => { let h; h = `<button class="caja lugar den" data-k="den" data-a="dentro" data-tip="Uno de tus juegos tiene una puerta (tecla D). Lo que ganéis dentro multiplica tu código.">${PORTADA.img(E.mejor || { g: 'puzle', t: 'gatos', nota: 80, nom: E.den.nom, sem: 1 }, 48)}<div><small>${E.den.niv.filter(q => q.ab).length > 1 ? `Estudios uno dentro de otro: ${E.den.niv.filter(q => q.ab).length}` : 'Este juego tiene una puerta'}</small><b>Entrar</b><small class="efec">Código ×${num(m.multD(), 2)}</small></div></button>`; return h; } },
    { id: 'boton', n: 'El botón', ic: 'boton', hay: () => RARO.hayBoton(), h: E => { let h; { const b = E.bot, esp = Math.ceil(b.prox - E.t), r = RARO.riesgo(); h = carta('boton', '', 'El botón', b.n ? `Pulsado ${b.n} ${b.n === 1 ? 'vez' : 'veces'}. Tu código va ×${num(RARO.multBoton(b.n), 2)}.` : 'Alguien lo dejó aquí con una nota.',
      `<button class="granboton" data-a="granboton" ${esp > 0 ? 'disabled' : ''}>${b.n >= 11 ? 'Venga, púlsame' : 'NO PULSAR'}</button><small>${esp > 0 ? `Se está enfriando: ${dur(esp)}` : `Cada vez da un 15 % más de código y estropea algo hasta que pivotes.`}</small><small class="pega">${r ? `Probabilidad de que explote: ${Math.round(r * 100)} %. Perderías lo ganado con él y el 60 % del dinero.` : 'De momento no va a explotar.'}</small>`); } return h; } },
    { id: 'slop', n: 'El slop', ic: 'slop', hay: () => RARO.haySlop(), av: E => E.tent.length > 1, h: E => { let h; { const tot = E.tent.reduce((a, v) => a.add(v.c), new Decimal(0)); h = carta('slop', S.img('slop', 54), 'El slop: ' + RARO.FASES[E.fase].toLowerCase(), E.fase ? `Tu código va ×${num(1 + 0.3 * E.fase, 1)}. Sus tentáculos se comen el ${Math.round(RARO.comen() * 100)} % de las ventas.` : 'Se mueve cuando no miras. Cuanto más slop juntas, antes se despierta.',
      `${E.fase < 4 ? barra(Math.max(0, E.hambre) / 100, 'slopb') : ''}${E.tent.length ? `<small>Reviéntalos con tres toques, aquí o en la torre. Devuelven lo comido ×${num(RARO.VUELVE, 1)}. Llevan ${eur(tot)}.</small><div class="tents">${E.tent.map((v, i) => `<button class="tent v${v.v}" data-k="${v.s}" data-a="reventar" data-v="${i}">${S.img('tentaculo', 36)}<small>${num(v.c)}</small></button>`).join('')}</div>` : ''}
      <div class="fila"><button class="boton" data-a="cebar" ${E.fase < 4 && E.id >= 20 ? '' : 'disabled'} data-tip="Le das un 10 % de tu I+D y se despierta antes.">Darle de comer</button><button class="boton" data-a="calmar" ${E.fase && E.slop >= 1 ? '' : 'disabled'} data-tip="Se duerme un buen rato y suelta todo lo comido.">Calmarlo (${num(RARO.costeCalma())} de slop)</button></div>`); } return h; } },
    { id: 'futuro', n: 'El futuro', ic: 'reloj', hay: () => RARO.hayFuturo(), av: E => E.pres && !E.pres.debe, h: E => { let h; h = carta('para', S.img('reloj', 54), 'Préstamos del futuro', `Paradojas: ${E.para}. Código ×${num(RARO.multPara(), 2)} para siempre.`, E.pres ? '<small class="efec">Tienes una carta en el panel del estudio.</small>' : `<small>Tu yo del futuro te escribirá pronto. Si no le pagas, provocas una paradoja: 100 segundos fatales y un premio permanente.</small>`); return h; } },
    { id: 'huerto', n: 'Huerto', ic: 'setas', hay: () => RARO.hayHuerto(), av: E => E.huerto.c.filter(RARO.madura).length > 11, h: huerto },
    { id: 'dioses', n: 'Dioses', ic: 'ojo', hay: () => RARO.hayDioses(), av: E => E.altar.s.includes(null) && RARO.rezos() > 0, h: dioses },
    { id: 'paloma', n: 'La jefa', ic: 'palomas', hay: () => RARO.hayPaloma(), h: paloma }
  ];
  const X = (window.UIEXTRA || []).map(f => f({ ...u, carta, bot, efe }));
  X.forEach(x => L.push(...x.lista));
  function huerto(E) {
    const h = E.huerto, t = Math.max(0, Math.ceil((h.prox - E.t) / m.M.tiempo)), s = RARO.PL[semilla];
    return carta('huerto', S.img('setas', 54), 'Huerto de prompts', `Las palabras maduras dan su efecto. Si dos vecinas maduras se gustan, nace otra en un hueco. Crecen dentro de ${t} s.`,
      `<div class="huerto">${h.c.map((c, i) => { if (!c) return `<button data-k="h${i}" data-a="huerto" data-v="${i}" data-tip="Plantar «${esct(s.n)}» por ${eur(RARO.costeSem(semilla))}"></button>`; const p = RARO.PL[c.p], f = Math.min(1, c.e / p.t), ma = RARO.madura(c), sabe = h.sem[c.p] || p.mala; return `<button data-k="h${i}${c.p}" class="${ma ? 'mad' : ''} ${p.mala ? 'mala' : ''}" data-a="huerto" data-v="${i}" data-tip="${esct(`${sabe || ma ? '«' + p.n + '»' : 'Algo que no habías plantado'}. ${ma ? (p.ef ? efe(p.ef) + '. ' : '') + 'Pulsa para cosechar.' : 'Creciendo. Si la arrancas ahora, no da nada.'}`)}">${S.img(sabe || ma ? p.ic : 'brote', 14 + Math.round(f * 5) * 4)}</button>`; }).join('')}</div>
      <small>Semilla elegida: <b>«${esct(s.n)}»</b> ${s.ef ? efe(s.ef) : ''}. ${eur(RARO.costeSem(semilla))}</small><div class="semillas">${RARO.PLANTAS.filter(p => !p.mala).map(p => h.sem[p.id] ? `<button class="${semilla === p.id ? 'si' : ''}" data-a="semilla" data-v="${p.id}" data-tip="${esct('«' + p.n + '». ' + efe(p.ef) + ' cuando madura.' + (p.p ? ' Nace de «' + p.p.map(q => RARO.PL[q].n).join('» y «') + '».' : ''))}">${S.img(p.ic, 26)}</button>` : `<span>${S.img('candado', 20)}</span>`).join('')}</div>
      <div class="fila">${bot('cosecharT', 'Cosechar lo maduro', h.c.some(RARO.madura))}${bot('plantarT', 'Llenar los huecos', h.c.some(c => !c) && E.din.gte(RARO.costeSem(semilla)))}</div>${h.oro ? `<small class="efec">Frases perfectas: ${h.oro}. Código ×${num(1 + 0.25 * h.oro, 2)} para siempre.</small>` : ''}`);
  }
  function dioses(E) {
    const a = E.altar, r = RARO.rezos();
    return carta('dioses', S.img('ojo', 54), 'Consejo de dioses de internet', `Rezos: ${r} de 3.${r < 3 ? ` Otro en ${dur(RARO.proxRezo())}.` : ''} Cambiar a un dios de trono gasta uno.`,
      `<div class="tronos">${[0, 1, 2].map(k => { const d = RARO.DIOSES.find(q => q.id === a.s[k]); return `<button class="${trono === k ? 'si' : ''} tr${k}" data-a="trono" data-v="${k}">${d ? S.img(d.ic, 44) : '<i>?</i>'}<b>${d ? d.n : 'Trono libre'}</b><small>${['Manda del todo', 'Manda la mitad', 'Manda un cuarto'][k]}</small></button>`; }).join('')}</div>
      <small>¿Quién se sienta en el trono ${trono + 1}?</small><div class="dioses">${RARO.DIOSES.map(d => { const q = a.s.indexOf(d.id); return `<button data-k="${d.id}" class="${q >= 0 ? 'sen' : ''}" data-a="sentar" data-v="${d.id}" ${r < 1 || q === trono ? 'disabled' : ''}>${S.img(d.ic, 32)}<div><b>${d.n}</b><small>${d.d}</small><small><span class="efec">${efe(d.mas, RARO.FUERZA[trono])}</span> · <span class="pega">${efe(d.men, RARO.FUERZA[trono])}</span></small></div></button>`; }).join('')}</div>`);
  }
  function paloma(E) {
    const p = E.paloma, c = RARO.costePan();
    return carta('paloma', S.img('palomas', 54), p.on ? `La directora, nivel ${RARO.nivPal()}` : 'Una paloma con currículum', p.on ? `Decide algo cada 45 segundos. Mientras mande, código ×${num(RARO.multPal(), 2)}.` : 'Dice que ha dirigido tres plazas. Nadie se atreve a comprobarlo.',
      `${p.on ? `<small>Próxima decisión en ${Math.max(0, Math.ceil(p.prox - E.t))} s. ${p.pan ? `Lleva ${p.pan} ${p.pan === 1 ? 'miga' : 'migas'}: acertará.` : 'Sin pan, decide lo que le sale.'}</small>` : ''}<div class="fila">${bot('ascender', p.on ? 'Que se tome un descanso' : 'Hacerla directora', true, null, null, p.on ? '' : 'prim')}${p.on ? bot('pan', `Darle pan (${num(c)} I+D)`, p.pan < 3 && E.id >= c) : ''}</div>${p.log.length ? `<div class="actas">${p.log.map((l, i) => `<p class="${l[1] ? '' : 'pega'}">${i ? '' : '<b>'}${l[0]}${i ? '' : '</b>'}</p>`).join('')}</div>` : ''}`);
  }
  const delega = (E, id) => { const d = RARO.DEL[id]; if (!d) return ''; const n = Math.min(d.meta, d.uso(E)), si = n >= d.meta; return `<div class="caja dele">${si ? `<button class="inter ${E.dele[id] ? 'si' : ''}" data-a="delegar" data-v="${id}" aria-pressed="${!!E.dele[id]}"><i></i>${d.n}</button>` : `<small>Se podrá delegar. Llevas ${n} de ${d.meta} ${d.de}.</small>`}</div>`; };
  const sels = {}, zona = z => L.filter(r => (r.z || 'raro') === z), abiertas = (z = 'raro') => zona(z).filter(r => r.hay(m.E));
  RARO.fichas = () => L.filter(r => r.hay(m.E));
  function panel(z = 'raro') {
    const E = m.E, T = zona(z), l = abiertas(z); if (!l.length) return '<p class="texto">Aquí todavía no pasa nada raro.</p>'; if (!l.some(r => r.id === sels[z])) sels[z] = l[l.length - 1].id; sel = sels[z]; if (E.ab[sel] === 1) E.ab[sel] = 2;
    const mini = l.length > 10 && !u.aj.nombres; const gr = z === 'raro' && l.length > 10 && GRUPOS.map(([n, ids]) => l.filter(r => ids ? ids.includes(r.id) : !GRUPOS.some(q => q[1] && q[1].includes(r.id)))), suyo = gr ? gr.findIndex(q => q.some(r => r.id === sel)) : 0; if (grupoDe !== sel) { grupoDe = sel; grupo = suyo; } const g = gr && gr[grupo] && gr[grupo].length ? grupo : suyo; const ficha = r => `<button ${mini ? `data-tip="${r.n}" aria-label="${r.n}"` : ''} class="${sel === r.id ? 'si' : ''} ${r.av && r.av(E) ? 'av' : ''} ${E.ab[r.id] === 1 ? 'nuevo' : ''}" data-k="${r.id}" data-a="rareza" data-v="${r.id}">${S.img(r.ic, 30)}<span>${r.n}</span></button>`; return `${l.length > 10 ? `<div class="fila cabr"><small>${z === 'raro' ? 'Rarezas' : 'Máquinas'} abiertas: ${l.length}</small><button class="mini2" data-a="nombres">${mini ? 'Ver nombres' : 'Solo dibujos'}</button></div>` : ''}${gr ? `<div class="grupos">${GRUPOS.map(([n], k) => gr[k].length ? `<button data-k="g${k}" data-a="grupo" data-v="${k}" class="${k === g ? 'si' : ''}">${n}${gr[k].filter(r => r.av && r.av(E) || E.ab[r.id] === 1).length ? `<i>${gr[k].filter(r => r.av && r.av(E) || E.ab[r.id] === 1).length}</i>` : ''}</button>` : '').join('')}</div>` : ''}<div class="rarezas ${mini ? 'peques' : ''}">${gr ? gr[g].map(ficha).join('') : l.map(ficha).join('')}${l.length < T.length && (!gr || g === 2) ? `<span class="no" data-tip="Quedan ${T.length - l.length} por descubrir">${S.img('candado', 22)}<span>${T.length - l.length} más</span></span>` : ''}</div>` + l.find(r => r.id === sel).h(E) + delega(E, sel);
  }
  let grupo = 0, grupoDe = null; const GRUPOS = [['La oficina', ['palmares', 'reactor', 'hotel', 'novela', 'becario', 'fotos', 'pizarra', 'porteria', 'contra', 'organi', 'dibujo', 'boton', 'prompt', 'paloma', 'chat', 'asamblea', 'juicio', 'soporte', 'reunion', 'guerra', 'radio', 'reglas', 'menu', 'cena', 'tele', 'jefa', 'quien', 'consola', 'tubos', 'lentes', 'uvas', 'impresora']], ['Los juegos', ['inver', 'dia32', 'evacua', 'horda', 'fachada', 'calidad', 'escala', 'pila', 'dentro', 'fabrica', 'giros', 'ialoca', 'criadero', 'cromos', 'huerto', 'retos', 'defensa', 'fusion', 'karaoke', 'captcha', 'liga', 'arma', 'sillas', 'arena', 'pinball', 'trastero', 'cielo', 'golf']], ['Lo más raro', null]];
  const acciones = {
    ...Object.assign({}, ...X.map(x => x.acciones)),
    grupo(v) { grupo = +v; SONIDO.fx('tecla'); }, nombres() { u.aj.nombres ^= 1; SONIDO.fx('tecla'); },
    delegar(v) { if (RARO.delegar(v)) SONIDO.fx('tecla'); else no(); },
    ir(v) { const q = L.find(x => x.id === v); if (!q) return; sels[q.z || 'raro'] = v; u.irTab(q.z || 'raro'); },
    rareza(v) { sels[L.find(q => q.id === v).z || 'raro'] = sel = v; SONIDO.fx('tecla'); }, semilla(v) { semilla = v; SONIDO.fx('tecla'); }, trono(v) { trono = +v; SONIDO.fx('tecla'); },
    huerto(v, e) { const c = m.E.huerto.c[v]; if (!c) return RARO.plantar(+v, semilla) ? SONIDO.fx('compra') : no(); const r = RARO.cosechar(+v); SONIDO.fx(r.mad ? 'moneda' : 'bug'); if (r.c && e) flota(e.clientX, e.clientY - 14, '+' + eur(r.c)); if (r.nueva) { SONIDO.fx('logro'); brindis('Semilla nueva: «' + r.p.n + '»', r.p.ic, 'largo'); } if (r.oro) brindis('La frase perfecta. Código un 25 % mayor, para siempre.', 'trofeo', 'largo'); },
    cosecharT() { let s = new Decimal(0); m.E.huerto.c.forEach((c, i) => { if (RARO.madura(c)) { const r = RARO.cosechar(i); if (r.c) s = s.add(r.c); if (r.nueva) brindis('Semilla nueva: «' + r.p.n + '»', r.p.ic, 'largo'); } }); SONIDO.fx('moneda'); if (s.gt(0)) brindis('Cosecha: ' + eur(s), 'setas'); },
    plantarT() { let n = 0; m.E.huerto.c.forEach((c, i) => { if (!c && RARO.plantar(i, semilla)) n++; }); n ? SONIDO.fx('compra') : no(); },
    sentar(v) { if (!RARO.sentar(v, trono)) no(); }, ascender() { if (m.E.paloma.on && performance.now() - panT < 8000) RARO.sombra('paloma'); if (RARO.ascender()) SONIDO.fx('salto'); }, pan() { if (RARO.pan()) { panT = performance.now(); SONIDO.fx('compra'); } else no(); },
    reventar(v, e) { const r = RARO.reventar(+v); if (!r) return; SONIDO.fx(r.c ? 'moneda' : 'bug'); if (e) flota(e.clientX, e.clientY - 14, r.c ? '+' + eur(r.c) : '¡chof!', r.c ? '' : 'rojo'); },
    cebar() { if (RARO.cebar()) SONIDO.fx('compra'); else no(); }, calmar() { if (!RARO.calmar()) no(); },
    granboton() { const r = RARO.pulsar(); if (!r) return no(); if (r.pum != null) return; SONIDO.fx('mal'); brindis(r.mal, 'bug', 'largo'); estropear(); },
    pedir() { RARO.pedir(); }, pagar() { if (!RARO.pagar()) no(); }, pasar() { RARO.pasar(); },
  };
  RARO.irA = acciones.ir;
  // lo que pide atención y lo que se ha dejado a mano, para la columna izquierda
  const casilla = (r, av) => `<button data-k="${r.id}" data-a="ir" data-v="${r.id}" class="${m.E.ab[r.id] === 1 ? 'nuevo' : ''} ${av ? '' : 'mano9'}" data-tip="${r.n}" aria-label="${r.n}">${S.img(r.ic, 28)}</button>`;
  const espera = () => {
    const l = L.filter(r => r.hay(m.E)), F9 = (u.aj.fav || []).map(id => l.find(r => r.id === id)).filter(Boolean), q = r => r.av && r.av(m.E) || m.E.ab[r.id] === 1, av = l.filter(r => q(r) && !F9.includes(r)); if (!av.length && l.length < 6) return '';
    return `<div class="caja espera" data-k="espera"><div class="fila"><small>${F9.length ? 'A mano' : av.length ? 'Te esperan' : 'Todo atendido'}</small>${l.length > 5 ? `<button class="mini2 direb" data-a="directorio" data-tip="Las ${l.length} rarezas en una lista (tecla B)">Directorio</button>` : ''}</div>${F9.length ? `<div data-k="fijas">${F9.map(r => casilla(r, q(r))).join('')}</div>${av.length ? '<small>Te esperan</small>' : ''}` : ''}${av.length ? `<div data-k="av">${av.slice(0, F9.length ? 5 : 10).map(r => casilla(r, true)).join('')}</div>` : ''}</div>`; };
  function evento(t, d) {
    for (const x of X) x.evento && x.evento(t, d);
    switch (t) {
      case 'abre': { const q = L.find(x => x.id === d); if (q) { SONIDO.fx('trofeo'); brindis('Nuevo en ' + (q.z ? 'el Sótano' : 'Raro') + ': ' + q.n, q.ic, 'largo nuevo', d); } break; }
      case 'rezo': SONIDO.fx('logro'); brindis(d.n + ' ha escuchado tu petición. Más o menos.', d.ic, 'largo'); break;
      case 'paloma': SONIDO.fx(d[1] ? 'mano' : 'aviso'); if (sel !== 'paloma') brindis(d[0], 'palomas'); break;
      case 'despierta': SONIDO.fx('ola'); brindis('El slop: ' + RARO.FASES[d].toLowerCase(), 'slop', 'largo'); break;
      case 'bocado': SONIDO.fx('mal'); brindis('El slop se ha comido «' + d + '» a medio hacer', 'slop', 'largo'); break;
      case 'calma': SONIDO.fx('logro'); brindis('El slop se duerme y suelta ' + eur(d), 'slop', 'largo'); break;
      case 'explota': SONIDO.fx('ola'); estropear(); ESCENA.ola(true, () => { }); brindis('El botón ha explotado. Ponía que no.', 'bug', 'largo'); break;
      case 'oferta': SONIDO.fx('aviso'); break; case 'presta': SONIDO.fx('moneda'); break; case 'pagado': SONIDO.fx('logro'); brindis('Deuda pagada. Tu yo del futuro sonríe raro.', 'reloj'); break;
      case 'paradoja': SONIDO.fx('pivotar'); brindis('No le has pagado, así que nunca te lo prestó. Paradoja número ' + d + '.', 'reloj', 'largo'); break;
    }
  }
  return { panel, espera, abiertas, acciones, evento, pinta: () => X.forEach(x => x.pinta && x.pinta()), tecla: e => X.some(x => x.tecla && x.tecla(e)), avisos: z => abiertas(z).filter(r => r.av && r.av(m.E)).length };
};
