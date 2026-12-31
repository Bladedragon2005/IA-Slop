// IA-SLOP · interfaz. Cada panel es una función que devuelve HTML; morph() actualiza solo lo que cambia.
var UI = (function () {
  const m = MOTOR, F = DATOS, S = SPR, $ = s => document.querySelector(s);
  const CLAVE = 'iaslop', AJ = 'iaslop-ajustes';
  let subN = 'enc', jam = null, aj = { mus: 35, fx: 60, cien: 0, quieto: 0 }, tab = 'ias', lote = 1, form = { g: null, t: null }, idSel = null, resena = null, resenaT = 0, abiertos = {}, movil = 'estudio', visto = {}, palSel = null, socSel = null;
  const esct = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- números ----------
  const SUF = ['', ' mil', ' M', ' mil M', ' B', ' mil B', ' T', ' mil T', ' C', ' mil C', ' Q', ' mil Q'];
  let romF = null;
  function num(v, dec) {
    v = v instanceof Decimal ? v : new Decimal(v); if (romF) return romF(v); if (v.lt(0)) return '−' + num(v.neg());
    if (v.lt(1000)) { const n = v.toNumber(); return n.toLocaleString('es-ES', { maximumFractionDigits: dec != null ? dec : n < 10 ? 1 : 0 }); }
    const e = Math.floor(v.e / 3); if (aj.cien || e >= SUF.length) return v.m.toFixed(2).replace('.', ',') + 'e' + v.e;
    if (v.lt(100000)) return Math.floor(v.toNumber()).toLocaleString('es-ES', { useGrouping: true });
    const n = v.m * Math.pow(10, v.e % 3); return (Math.floor(n * (n < 10 ? 100 : n < 100 ? 10 : 1) + 1e-9) / (n < 10 ? 100 : n < 100 ? 10 : 1)).toLocaleString('es-ES', { minimumFractionDigits: n < 100 ? 1 : 0, maximumFractionDigits: n < 10 ? 2 : n < 100 ? 1 : 0 }) + SUF[e];
  }
  const pct = f => f > 0 && f < 0.01 ? '&lt;1 %' : Math.round(f * 100) + ' %';
  const eur = v => num(v) + ' €';
  function dur(s) { s = Math.max(0, Math.ceil(s)); if (!isFinite(s) || s > 8.64e6) return 'una eternidad'; if (s < 60) return s + ' s'; if (s < 3600) return Math.floor(s / 60) + ' min' + (s % 60 ? ' ' + s % 60 + ' s' : ''); return Math.floor(s / 3600) + ' h ' + Math.floor(s % 3600 / 60) + ' min'; }
  const tarda = c => { const f = m.E.din.gte(c) ? 0 : new Decimal(c).sub(m.E.din).div(Math.max(1e-9, m.E.media)).toNumber(); return f ? 'Lo tendrás en ' + dur(f) : ''; };

  // ---------- morph ----------
  let filtroT = null; const filtrado = h => { const p = document.body.classList; return filtroT && (p.contains('sin-e') || p.contains('sin-siete') || p.contains('reto-vocales') || p.contains('uni-txt')) ? h.replace(/(^|>)([^<>]+)/g, (a, b, c) => b + filtroT(c)) : h; };
  function morph(el, html) {
    html = filtrado(html); if (el._h === html) return; el._h = html; html = html.replace(/(\d) %/g, '$1\u00a0%').replace(/([\wñáéíóú+]) ×(?=\d)/g, '$1\u00a0×'); /* que el número no se quede solo en otra línea */ html = html.replace(/™(?=[^<>]*<)/g, '<sup>TM</sup>'); const t = document.createElement('template'); t.innerHTML = html; sinc(el, t.content);
  }
  function sinc(a, b) {
    const A = a.childNodes, B = b.childNodes; while (A.length > B.length) a.removeChild(a.lastChild);
    for (let i = 0; i < B.length; i++) {
      const x = A[i], y = B[i]; if (!x) { a.appendChild(y.cloneNode(true)); continue; }
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName || (x.dataset && x.dataset.k !== y.dataset.k)) { a.replaceChild(y.cloneNode(true), x); continue; }
      if (x.nodeType === 3) { if (x.data !== y.data) x.data = y.data; continue; }
      if (x.isEqualNode(y)) continue;
      for (const t of [...x.attributes]) if (!y.hasAttribute(t.name)) x.removeAttribute(t.name);
      for (const t of y.attributes) if (x.getAttribute(t.name) !== t.value) x.setAttribute(t.name, t.value);
      sinc(x, y);
    }
  }
  const barra = (f, cl) => `<span class="barra ${cl || ''}"><b style="width:${Math.round(Math.max(0, Math.min(1, f)) * 1000) / 10}%"></b></span>`;

  // ---------- cabecera ----------
  const val = (c, i, n, v, t) => `<div class="val v-${c}" data-k="v${c}" data-tip="${t}"><small>${n}</small><span>${S.img(i, 24)}<b>${v}</b></span></div>`;
  function cabecera() {
    const E = m.E, sec = m.secreto();
    const desglose = k => { const l = m.cuentas()[k].filter(([, x]) => new Decimal(x).sub(1).abs().gt(0.005)); return l.length ? (k === 'ventas' ? ' Tus ventas: ' : ' Tu código: ') + l.map(([n, x]) => n + ' ×' + num(x, 2)).join(', ') + '.' : ''; };
    const buffs = E.buffs.map(b => `<span class="buff ${b.x < 1 ? 'malo' : ''}" data-tip="${esct(b.n)}">${b.k === 'prod' ? 'Código' : 'Ventas'} ×${num(b.x, 2)} <small>${Math.ceil(b.fin - E.t)} s</small></span>`).join('');
    return `<div class="marca">IA<i>-</i>SLOP</div>
    <div class="val din" data-tip="Dinero. Entra según se venden tus juegos.${desglose('ventas')}">${S.img('dinero', 36)}<div><small>Dinero</small><b>${eur(E.din)}</b></div><em>+${eur(E.media)}<small>por segundo</small></em></div>
    <div class="vals">
    ${val('cod', 'codigo', 'Código/s', num(m.cps()), 'Código por segundo que escriben tus IAs. Cada equipo lo recibe entero.' + desglose('codigo'))}
    ${val('fan', 'fans', 'Fans', num(Math.floor(E.fans)), 'Fans. Multiplican tus ventas ×' + num(m.multFans(), 2) + '.')}
    ${val('inv', 'id', 'I+D', num(Math.floor(E.id)), 'Investigación. La ganas al publicar juegos: más cuanto mejores y más ambiciosos.')}
    ${E.chisT ? val('chi', 'chispa', 'Chispas', num(E.chis), 'Chispas. Tu código va ×' + num(m.M.chispa, 2) + ' por las que has reunido.') : ''}
    ${E.slopT || E.slop ? val('slo', 'slop', 'Slop', num(E.slop), 'Slop total: ' + num(E.slopT) + '. Tu código va ×' + num(m.M.slop, 2) + '.') : ''}
    </div>
    <div class="medidores">
      <div data-tip="Hype. Sube con el marketing y multiplica las ventas de lo que publiques. Cada lanzamiento gasta una parte.">${S.img('hype', 22)}<span><small>Hype</small><small>ventas ×${num(1 + E.hype / 50, 2)}</small></span>${barra(E.hype / 100, 'hype')}</div>
      ${sec ? `<div data-tip="Sospecha. Si llega a 100, alguien contará las sillas de Bangalore. Mientras nadie lo sepa, vendes un 30 % más." class="${E.sos > 75 ? 'alarma' : ''}">${S.img('ojo', 22)}<span><small>Sospecha</small><small>${Math.floor(E.sos)} %</small></span>${barra(E.sos / 100, 'sos')}</div>` : ''}
    </div>
    <div class="buffs">${buffs}</div>
    ${E.habX > 12 ? `<button class="boton icono cere" data-a="cerebro" aria-label="El cerebro del fundador" data-tip="El cerebro del fundador (tecla C)">${S.img('cerebro_i', 28)}${m.habPuntos() > 0 ? `<em>${m.habPuntos()}</em>` : ''}</button>` : ''}
    <button class="boton icono" data-a="ajustes" aria-label="Ajustes" data-tip="Ajustes, sonido y partida guardada">${S.img('ajustes', 28)}</button>`;
  }

  // ---------- estudio (columna izquierda) ----------
  const colNota = n => n >= 80 ? 'genial' : n >= 55 ? 'bien' : n >= 30 ? 'flojo' : 'horror';
  function chipG(g) { const mo = m.E.moda && m.E.moda.g === g.id; return `<button class="ficha ${form.g === g.id ? 'si' : ''} ${mo ? 'moda' : ''}" data-a="fg" data-v="${g.id}" data-tip="${g.n}${mo ? ' (de moda)' : ''}. ${m.E.exp[g.id] || 0} publicados.">${S.img(g.id, 34)}<span class="${g.n.length > 8 ? 'ap' : ''}">${g.n}</span></button>`; }
  function chipT(t) {
    const mo = m.E.moda && m.E.moda.t === t.id, c = form.g && m.E.combos[form.g + '_' + t.id], sabe = form.g && c != null, a = sabe ? m.afin(form.g, t.id) : -1;
    return `<button class="ficha ${form.t === t.id ? 'si' : ''} ${mo ? 'moda' : ''}" data-a="ft" data-v="${t.id}" data-tip="${t.n}${mo ? ' (de moda)' : ''}. ${sabe ? ['Combina fatal', 'Combina regular', 'Combina bien', 'Combina de maravilla'][a] + ' con ' + m.GEN[form.g].n + '. Mejor nota: ' + c : form.g ? 'Combinación sin probar.' : ''}">${S.img(t.id, 34)}<span class="${t.n.length > 8 ? 'ap' : ''}">${t.n}</span>${sabe ? `<em class="af a${a}"></em>` : ''}</button>`;
  }
  function selAmb() {
    const E = m.E, a = E.ambSel, c = m.cps(), seg = m.reqAmb(a).div(Decimal.max(c, 1)).toNumber();
    return `<div class="amb"><button class="boton mini" data-a="amb" data-v="-1" ${a ? '' : 'disabled'} aria-label="Menos ambición">−</button><div><b>${m.nomAmb(a)}</b><small>${num(m.reqAmb(a))} de código${c.gt(0) ? ' · ' + dur(Math.max(2.5, seg)) : ''}</small></div><button class="boton mini" data-a="amb" data-v="1" ${a < E.amb ? '' : 'disabled'} aria-label="Más ambición">+</button></div>
    ${a === E.amb ? `<small class="pista">Publica ${5 - (E.ambN[a] || 0)} más con 40 de nota para desbloquear: ${m.nomAmb(a + 1)}</small>` : ''}`;
  }
  function mesa(k) {
    return `<div class="caja mesa" data-k="mesa"><h3>Equipo ${k + 1}: ¿qué hacemos?</h3>
      <div class="fichas" role="group" aria-label="Género">${m.generos().map(chipG).join('')}</div><div class="fichas" role="group" aria-label="Temática">${m.temas().map(chipT).join('')}</div>
      ${selAmb()}
      <div class="fila"><button class="boton prim" data-a="crear" data-v="${k}" ${form.g && form.t ? '' : 'disabled'}>Crear juego</button><button class="boton" data-a="sorpresa" data-v="${k}" data-tip="Elige por ti (tecla N)">Sorpréndeme</button></div></div>`;
  }
  function chapa(k, p) { const id = m.E.asig[k], g = m.GENTE[id]; if (!Object.keys(m.E.gente).length) return ''; const casa = g && p && m.aporta(k, p).casa; return `<button class="chapa ${casa ? 'casa' : ''}" data-a="tab" data-v="gente" data-tip="${g ? g.n + ', nivel ' + m.nivel(id) + (casa ? '. Este juego es su especialidad: rinde el doble.' : '. Pincha para cambiar el equipo.') : 'Equipo sin nadie asignado'}">${g ? S.img(S.persona(g), 26) : '+'}</button>`; }
  function proyecto(p, k) {
    const f = p.hecho.div(p.req).toNumber(), n = Math.round(m.prevista(p)), b = Math.floor(p.bugs), c = m.cps(), falta = p.req.sub(p.hecho).div(Decimal.max(c, 0.01)).toNumber() / m.aporta(k, p).vel / m.M.tiempo;
    const bichos = Array.from({ length: Math.min(b, 8) }, (_, i) => `<i class="px s-bug bicho" style="width:22px;height:22px;left:${(i * 37 + (p.sem & 31)) % 72}%;top:${(i * 53 + (p.sem >> 5 & 31)) % 70}%"></i>`).join('');
    return `<div class="caja proy ${p.listo ? 'listo' : ''}" data-k="p${p.sem}"><button class="port" data-a="bug" data-v="${k}" data-tip="${b ? b + (b === 1 ? ' bug' : ' bugs') + '. Cada uno quita 1,5 de nota. Pincha para aplastarlos.' : 'Sin bugs. Qué raro.'}">${PORTADA.img(p, 88)}${bichos}</button>
      <div class="info"><div class="fila"><b class="tit ${m.E.lineas.length < 4 ? 'dos' : ''}">${esct(p.nom)}</b>${chapa(k, p)}</div><small>${m.GEN[p.g].n} · ${m.TEM[p.t].n} · ${m.nomAmb(p.a)}</small>${barra(f, p.listo ? 'ok' : 'cod')}
      <div class="fila"><small>${p.listo ? 'Listo' : c.gt(0) ? dur(Math.max(falta, (1 - f) * 2.5)) : `${num(p.hecho)} de ${num(p.req)}`}</small><small class="nota ${colNota(n)}" data-tip="Nota prevista, con un margen de 8 puntos.">nota ${Math.max(1, Math.min(100, n))}</small><small class="${b ? 'conbugs' : ''}">${b} ${b === 1 ? 'bug' : 'bugs'}</small></div>
      ${p.listo ? `<button class="boton prim" data-a="publicar" data-v="${k}">Publicar</button>` : ''}</div></div>`;
  }
  // ---------- el cerebro del fundador ----------
  let arbolA = false, habSel = 'centro', arbolT = 'todo'; const CEN = 790;
  const efTxt = ([k, a, b]) => { const p = (v, q) => (v >= 1 ? '+' : '−') + num(Math.abs(v - 1) * 100) + ' % ' + q; switch (k) { case 'prod': return p(a, 'de código'); case 'venta': return p(a, 'de ventas'); case 'fans': return p(a, 'de fans'); case 'idmul': return p(a, 'de I+D'); case 'hype': return p(a, 'de duración del hype'); case 'clic': return 'Pulsaciones ×' + num(a); case 'bugs': return p(a, 'de bugs'); case 'precio': return p(a, 'en el precio de las IAs'); case 'nota': return (a > 0 ? '+' : '−') + Math.abs(a) + ' de nota'; case 'ia': return m.IA[a].n + ': ' + p(b, 'de código'); } return ''; };
  const oculto = n => n.r === 'caos' && n.t === 'peq' && !m.E.hab[n.id];
  function arbolH() {
    const E = m.E, pt = m.habPuntos(), l = m.habNivel(), a = m.habXp(l), b = m.habXp(l + 1), q = m.HAB[habSel], col = n => n.r ? F.habRamas.find(z => z.id === n.r).c : '#a9d0cb', disp = m.habDisp(q), otro = q.otro && m.HAB[q.otro];
    const lin = F.habilidades.map(n => n.v.filter(v => v > n.id).map(v => { const w = m.HAB[v], si = E.hab[n.id] && E.hab[v]; return `<line x1="${n.x + CEN}" y1="${n.y + CEN}" x2="${w.x + CEN}" y2="${w.y + CEN}" class="${si ? 'si' : ''}"/>`; }).join('')).join('');
    return `<div class="acab"><div><h2>El cerebro del fundador</h2><small>Cada juego publicado te da experiencia. Lo aprendido no se pierde al pivotar.</small></div><div class="apts"><b>${pt}</b> ${pt === 1 ? 'idea libre' : 'ideas libres'}${barra((E.habX - a) / (b - a), 'salto')}</div><button class="boton" data-a="olvidar" ${E.olvido || Object.keys(E.hab).length < 2 ? 'disabled' : ''} data-tip="Una vez por empresa. Recuperas todas las ideas.">Olvidarlo todo</button><button class="boton prim" data-a="cerebro">Volver</button></div>
      <div class="alienzo"><div class="amapa" style="width:${CEN * 2}px;height:${CEN * 2}px"><svg width="${CEN * 2}" height="${CEN * 2}" shape-rendering="crispEdges">${lin}</svg>${F.habRamas.map((r, i) => { const g = -Math.PI / 2 + i * Math.PI * 2 / 5; return `<span class="aram" style="left:${Math.round(CEN + Math.cos(g) * 610)}px;top:${Math.round(CEN + Math.sin(g) * 610)}px;color:${r.c}">${r.n}</span>`; }).join('')}${F.habilidades.map(n => `<button class="hab ${n.t} ${E.hab[n.id] ? 'mia' : m.habCerrada(n) ? 'cerr' : m.habDisp(n) ? pt > 0 ? 'ok' : 'cerca' : ''} ${habSel === n.id ? 'sel' : ''}" style="left:${n.x + CEN}px;top:${n.y + CEN}px;--c:${col(n)}" data-a="hab" data-v="${n.id}" aria-label="${esct(n.n)}">${n.t === 'peq' ? '' : S.img(n.t === 'centro' ? 'cerebro_i' : F.habRamas.find(z => z.id === n.r).ic, n.t === 'not' ? 30 : 38)}</button>`).join('')}</div></div>
      <div class="caja adet" style="--c:${col(q)}"><b>${q.n}</b>${q.t === 'cla' ? '<small class="pega">Cambia las reglas</small>' : ''}${q.d ? `<p>${q.d}</p>` : ''}${oculto(q) ? '<p>No sabrás qué hace hasta que la aprendas.</p>' : q.ef && q.t !== 'cla' ? `<p class="efec">${efTxt(q.ef)}</p>` : ''}${otro ? `<small>${E.hab[otro.id] ? `Cerrada: ya elegiste «${otro.n}».` : `Si la aprendes, se cierra «${otro.n}».`}</small>` : ''}${E.hab[q.id] ? '<small class="efec">Aprendida</small>' : `<button class="boton prim ancho" data-a="aprender" ${disp && pt > 0 ? '' : 'disabled'}>${m.habCerrada(q) ? 'Cerrada' : !disp ? 'Aprende antes la de al lado' : pt > 0 ? 'Aprender' : 'Te faltan ideas'}</button>`}</div>`;
  }
  function centraArbol(id) { const d = $('.alienzo'), n = m.HAB[id || 'centro']; if (d) { d.scrollLeft = n.x + CEN - d.clientWidth / 2; d.scrollTop = n.y + CEN - d.clientHeight / 2; } }
  // ---------- lo raro ----------
  function presH() {
    const p = m.E.pres, s = dur((p.fin - m.E.t) / m.M.tiempo); return p.debe ? `<div class="caja pres" data-k="pres"><small>Le debes a tu yo del futuro. Quedan ${s}</small><b>${eur(p.debe)}</b><button class="boton prim" data-a="pagar" ${m.E.din.gte(p.debe) ? '' : 'disabled'}>Devolvérselo</button></div>`
      : `<div class="caja pres" data-k="pres"><small>Carta de tu yo de dentro de un rato (${s})</small><b>«Toma ${eur(m.E.media * 600)}. En 7 minutos me devuelves la mitad más. Sé dónde vives»</b><div class="fila"><button class="boton prim" data-a="pedir">Aceptar</button><button class="boton" data-a="pasar">No me fío de mí</button></div></div>`;
  }
  const U = UIRARO({ pestana: () => tab, irTab: v => { movilTab('ias'); A.tab(v); }, filtro: f => filtroT = f, romanos: f => romF = f, ola: f => { cerrar(); SONIDO.fx('ola'); ESCENA.ola(false, () => { f(); pintar(); }); }, num, eur, dur, barra, pct, esct, presH, lugarH: () => lugarH(), morph, SONIDO, no: () => no(), flota: (...a) => flota(...a), brindis: (...a) => brindis(...a), ventana: (...a) => ventana(...a), cerrar: () => cerrar(), estropear: () => estropear(), pintar: () => pintar(), aj, $ });
  // ---------- mudanzas ----------
  const rango = (l, n) => l.rangos ? l.rangos[n] : n ? '■'.repeat(n) + '□'.repeat(F.NIVELPOS - n) : '';
  function lugarH() {
    const E = m.E, l = m.lugar(), v = E.viaje; if (v) return `<div class="caja lugar" data-k="lugar"><img src="${ESCENA.postal(v.a || 'casa')}" alt=""><div><small>La torre va andando a</small><b>${v.a ? F.lugares.find(q => q.id === v.a).n : 'casa'}</b>${barra(1 - (v.fin - E.t) / (m.VIAJE * m.M.tiempo), 'salto')}</div></div>`;
    if (!l) return `<button class="caja lugar" data-k="lugar" data-a="mapa" data-tip="La torre tiene patas. Puede ir a sitios (tecla U)."><img src="${ESCENA.postal('casa')}" alt=""><div><small>La torre está en casa</small><b>Mudarse</b></div></button>`;
    const q = m.postal(l.id), me = m.metaPostal(l), extra = l.id === 'vaca' ? `En el estómago: ${eur(E.panza)}. Muge en ${Math.max(0, Math.ceil(E.proxMuu - E.t))} s` : l.id === 'lunes' ? (m.enReunion() ? 'En una reunión' : `Reunión en ${Math.max(0, Math.ceil(38 - E.reu))} s`) : RARO.infoLugar(l.id);
    return `<button class="caja lugar" data-k="lugar" data-a="mapa" data-tip="${esct(l.r)} Pulsa para mudarte (tecla U)."><img src="${ESCENA.postal(l.id)}" alt=""><div><small>La torre está en</small><b>${l.n} <span class="estr">${rango(l, q.n)}</span></b>${extra ? `<small class="efec">${extra}</small>` : ''}${q.n < F.NIVELPOS ? `${barra(q.p / me, 'salto')}<small>${l.meta}: ${num(q.p)} de ${num(me)}</small>` : '<small>Postal completa</small>'}</div></button>`;
  }
  function estudio() {
    const E = m.E, libre = E.lineas.findIndex(p => !p), auto = m.M.auto.crear && E.aut.crear;
    let h = '';
    const ob = m.objetivo(); if (ob) { const ok = m.logro(ob[1]), av = !ok && m.avance(ob[1]); h += `<button class="caja objetivo ${ok ? 'ok' : ''}" data-k="obj" data-a="objetivo" ${ok ? '' : 'disabled'}>${S.img('diana', 32)}<span><small>${ok ? '¡Conseguido! Pulsa para cobrar' : 'Objetivo'}</small><b>${ob[0]}${av ? ` <small>${num(av[0])} de ${num(av[1])}</small>` : ''}</b><small class="prem">Premio: ${premioT(ob[2])}</small></span></button>`; }
    h += (RARO.cajaPu ? RARO.cajaPu() : '') + U.espera();
    E.lineas.forEach((p, k) => { if (p) h += proyecto(p, k); else if (k === libre && !auto) h += mesa(k); else h += `<div class="caja vacio" data-k="v${k}">Equipo ${k + 1}: libre</div>`; });
    { const t = m.E.tent.length; if (t && E.tent.reduce((a, v) => a.add(v.c), new Decimal(0)).gt(E.media * 90)) h += `<button class="caja lugar" data-k="tent" data-a="tab" data-v="raro">${S.img('slop', 40)}<div><small>El slop está comiendo</small><b>Revienta sus tentáculos</b></div></button>`; }
    if (E.pres) h += presH();
    if (E.lugar || E.viaje) h += lugarH();
    { const q = m.socio(); if (q) h += `<div class="caja modas" data-k="socio" data-tip="${esct(q.d)} Se queda hasta el próximo pivote.">${S.img(q.ic, 26)}<div><small>Invierte: ${q.n}</small><div><small class="efec">${q.mas}</small> <small class="pega">${q.men}</small></div></div></div>`; }
    if (E.moda && E.juegos) h += `<div class="caja modas" data-k="moda" data-tip="Los juegos de moda venden más. Si coinciden género y temática, se multiplican.">${S.img('estrella', 26)}<div><small>De moda durante ${dur(E.moda.fin - E.t)}</small><div class="fila">${S.img(E.moda.g, 26)}<b>${m.GEN[E.moda.g].n}</b> ${S.img(E.moda.t, 26)}<b>${m.TEM[E.moda.t].n}</b></div>${m.M.moda > 1 ? `<small>Después: ${m.GEN[E.moda.sig.g].n} y ${m.TEM[E.moda.sig.t].n}</small>` : ''}</div></div>`;
    if (E.st.juegos > 4 && E.ano.fin) { const rv = m.rival(), g = E.ano.mejor; h += `<div class="caja modas" data-k="gala" data-tip="Al acabar el año, tu mejor juego compite con el de la competencia. Cada trofeo da un 3 % más de ventas para siempre. Tienes ${E.trofeos}.">${S.img('trofeo', 26)}<div><small>Gala del año ${E.ano.n} en ${dur((E.ano.fin - E.t) / m.M.tiempo)}</small><div class="fila"><span>Tu mejor nota: <b class="nota ${g > rv ? 'genial' : 'flojo'}">${g || '–'}</b></span><span>Rival: <b>${rv}</b></span></div>${E.ano.riv ? `<small>${E.ano.riv.ya ? 'Le has pisado el estreno a ' + RARO.nomRiv() + ': −8 a su nota.' : `${RARO.nomRiv()} prepara ${m.GEN[E.ano.riv.g].n} de ${m.TEM[E.ano.riv.t].n}. Saca tú uno con más de ${E.ano.riv.nota} y se lo pisas.`}</small>` : ''}</div></div>`; }
    if (m.hayJam() && !jam) h += `<button class="caja objetivo ok" data-k="jam" data-a="jam">${S.img('teclado', 32)}<span><small>Game jam exprés</small><b>Escribe palabras durante 40 s</b><small class="prem">Premio: dinero, I+D, hype y quizá un objeto raro</small></span></button>`;
    if (E.ventas.length) h += `<div class="caja ventas" data-k="ventas"><h3>En las tiendas</h3>${E.ventas.slice(0, 7).map(v => `<div class="venta" data-k="${v.n}"><span>${esct(v.nom)}</span><small class="nota ${colNota(v.nota)}">${v.nota}</small>${barra(v.resto.div(v.tot).toNumber(), 'din')}</div>`).join('')}</div>`;
    return h;
  }
  const escribir = () => `<button class="boton teclear" data-a="teclear" data-tip="También con la barra espaciadora">${S.img('codigo', 40)}<span><b>Escribir código</b><small>+${num(m.clic())} por pulsación</small></span></button>`;

  // ---------- pestañas ----------
  const TABS = [['ias', 'IAs', 'chatbot'], ['mejoras', 'Mejoras', 'mejora'], ['id', 'I+D', 'id'], ['gente', 'Gente', 'gente'], ['marketing', 'Negocio', 'megafono'], ['catalogo', 'Catálogo', 'catalogo'], ['logros', 'Logros', 'trofeo'], ['pivotar', 'Pivotar', 'slop'], ['raro', 'Raro', 'cerebro_i'], ['sotano', 'Sótano', 'arcade']];
  function avisoTab(t) {
    const E = m.E; switch (t) {
      case 'mejoras': return F.mejoras.filter(u => m.mejVisible(u) && E.din.gte(u.c)).length + RARO.ofertas().filter(o => E.din.gte(o.c)).length;
      case 'id': return F.id.filter(n => m.invDisp(n) && E.id >= n.c).length;
      case 'ias': return F.ias.filter(a => m.reformable(a.id)).length;
      case 'marketing': return m.M.auto.marketing && E.aut.marketing ? 0 : F.campanas.filter(c => m.cumple(c.v) && (E.rec[c.id] || 0) <= E.t).length;
      case 'pivotar': return (m.slopGanado() > 0 && m.slopGanado() >= E.slopT * 0.5 ? 1 : 0) + F.slop.filter(n => m.slDisp(n) && E.slop >= n.c).length + F.chispas.filter(n => m.chDisp(n) && E.chis >= m.costeChi(n)).length;
      case 'sotano': { const n = U.abiertas('sotano').length; return U.avisos('sotano') + Math.max(0, n - (visto.sotano || 0)); }
      case 'raro': return U.avisos() + (rarezas() - (visto.raro || 0) > 0 ? rarezas() - (visto.raro || 0) : 0);
      case 'gente': return Object.keys(E.gente).length - (visto.gente || 0);
      case 'logros': return Object.keys(E.logros).length - (visto.logros || 0);
    } return 0;
  }
  const rarezas = () => U.abiertas().length;
  const visibleTab = t => t === 'raro' ? rarezas() > 0 : t === 'sotano' ? RARO.haySotano() : t === 'pivotar' ? m.E.st.pivotes || m.E.gan.gte(1e8) : t === 'gente' ? Object.keys(m.E.gente).length : t === 'mejoras' || t === 'ias' ? true : m.E.st.juegos > 0;
  const pests = () => TABS.filter(t => t[0] !== 'sotano' || RARO.haySotano());
  const pestanas = () => pests().map(([id, n, ic], i) => { const v = visibleTab(id), a = v ? avisoTab(id) : 0; return `<button class="pest ${tab === id ? 'si' : ''}" data-a="tab" data-v="${id}" ${v ? '' : 'disabled'} data-tip="${v ? n + ' (tecla ' + (i + 1) + ')' : 'Todavía no'}">${S.img(v ? ic : 'candado', 30)}<span>${v ? n : '???'}</span>${a > 0 ? `<em>${a > 99 ? '99' : a}</em>` : ''}</button>`; }).join('');
  // encargos fijos que se ganan a base de repetir: se avisa cuando ya queda poco
  const fijo = id => { const d = RARO.DEL && RARO.DEL[id]; if (!d) return ''; const n = d.uso(m.E); return n >= d.meta ? `<button class="inter ${m.E.dele[id] ? 'si' : ''}" data-a="delegar" data-v="${id}" aria-pressed="${!!m.E.dele[id]}"><i></i>${d.n}</button>` : n >= d.meta / 2 ? `<small>Se podrá delegar: ${n} de ${d.meta} ${d.de}.</small>` : ''; }, fijos = id => { const h = fijo(id); return h ? `<div class="lote">${h}</div>` : ''; };
  const inter = (k, n) => m.M.auto[k] ? `<button class="inter ${m.E.aut[k] ? 'si' : ''}" data-a="auto" data-v="${k}" aria-pressed="${!!m.E.aut[k]}"><i></i>${n}</button>` : '';
  const cuantos = id => { const n = m.E.ia[id] || 0; return lote === 'max' ? Math.max(1, m.maxIA(id)) : lote === 'salto' ? (m.proxSalto(n) || n + 100) - n : lote; };
  const premioT = ([k, n]) => k === 'min' ? num(n, 1) + ' min de ingresos' : k === 'idmin' ? 'I+D de ' + num(n, 1) + ' min' : k === 'dinero' ? eur(n) : k === 'hype' ? '+' + n + ' de hype' : n + ' I+D';
  const P = {
    raro: () => U.panel('raro'), sotano: () => U.panel('sotano'),
    ias() {
      const E = m.E, tot = m.cps(), g = m.multGlobal(); let h = `<div class="lote"><span>Comprar</span>${[[1, '×1'], [10, '×10'], ['salto', 'Salto'], ['max', 'Máx']].map(([v, n]) => `<button class="boton mini ${lote === v ? 'si' : ''}" data-a="lote" data-v="${v}" ${v === 'salto' ? 'data-tip="Hasta el próximo salto, que duplica esa IA"' : ''}>${n}</button>`).join('')}${inter('comprar', 'Comprar solo')}</div>` + fijos('reformas');
      let enigma = 0;
      for (const a of F.ias) {
        const n = E.ia[a.id] || 0; if (!m.visibleIA(a.id)) { if (!enigma++) h += `<div class="ia oculta" data-k="${a.id}">${S.img('candado', 44)}<div><b>???</b><small>Compra la anterior para descubrirla</small></div></div>`; continue; }
        const k = cuantos(a.id), c = m.precioIA(a.id, k), ok = E.din.gte(c), s = m.proxSalto(n), ant = n ? F.saltos.filter(q => q <= n).pop() || 0 : 0, da = m.cpsIA(a.id).mul(g), una = n ? da.div(n) : m.cpsIA(a.id, 1).mul(g);
        h += `<button class="ia ${ok ? 'ok' : ''}" data-k="${a.id}" data-a="ia" data-v="${a.id}" data-tip="${esct(a.id === 'propia' && E.verdad ? a.d2 : a.d)}${ok ? '' : ' ' + tarda(c)}">${S.img(S.ia(a.id), 52)}<div class="cuerpo"><div class="fila"><b>${a.n}</b><b class="cant">${num(n)}</b></div>
          <small>${n ? `${num(da)} código/s · ${pct(da.div(Decimal.max(tot, 1e-9)).toNumber())} del total` : `Cada ${a.u} da ${num(una)} código/s`}</small>${s ? `<div class="fila sal">${barra((n - ant) / (s - ant), 'salto')}<small>×2 en ${s}</small></div>` : ''}</div>
          <div class="precio"><b>${m.M.cla.ciego ? '¿? €' : eur(c)}</b><small>+${num(k)}</small></div></button>` + (m.reformable(a.id) ? `<div class="reforma" data-k="r${a.id}"><small>Reforma de la planta: elige una para esta empresa</small><div class="fila">${F.reformas[a.id].map((r, i) => `<button class="boton" data-a="reforma" data-v="${a.id}:${i}"><b>${r[0]}</b><small>${r[1]}</small></button>`).join('')}</div></div>` : E.ref[a.id] ? `<div class="reforma hecha" data-k="r${a.id}" data-tip="${esct(F.reformas[a.id][E.ref[a.id] - 1][1])}"><small>Reforma: ${F.reformas[a.id][E.ref[a.id] - 1][0]}</small></div>` : '');
      } return h;
    },
    mejoras() {
      const E = m.E, of = RARO.ofertas(), nP = RARO.nPas(), pasH = of.length || nP ? `<h3>Cosas de la oficina: ${nP} de ${RARO.PASIVAS.length}</h3><p class="texto">Se pagan una vez, funcionan solas y no se pierden al pivotar.</p>${of.map(o => `<button class="item ${E.din.gte(o.c) ? 'ok' : ''}" data-k="p${o.id}" data-a="pasiva" data-v="${o.id}" ${E.din.gte(o.c) ? '' : `data-tip="${tarda(o.c)}"`}>${S.img(RARO.fichaDe(o.id).ic, 40)}<div><b>${RARO.fichaDe(o.id).n}</b><small>${o.p[1]}</small><small class="efec">${RARO.efPas(o.p)}</small></div><b class="precio">${eur(o.c)}</b></button>`).join('')}${nP ? `<div class="hechas">${Object.keys(E.pas).filter(id => RARO.PAS[id]).map(id => `<span data-tip="${esct(RARO.fichaDe(id).n + '. ' + RARO.PAS[id][1] + ' ' + (E.pas[id] === 2 ? 'Conserva lo que ya habías ganado jugando.' : RARO.efPas(RARO.PAS[id]) + '.'))}">${S.img(RARO.fichaDe(id).ic, 30)}</span>`).join('')}</div>` : ''}` : '', v = F.mejoras.filter(m.mejVisible).sort((a, b) => a.c - b.c), hechas = F.mejoras.filter(u => E.mej[u.id]);
      return (v.length + of.length > 1 ? `<div class="lote"><button class="boton" data-a="mejtodas" ${v.concat(of).some(u => E.din.gte(u.c)) ? '' : 'disabled'}>Comprar todas las que pueda</button></div>` : '') + fijos('mejoras') + (v.length ? v.map(u => `<button class="item ${E.din.gte(u.c) ? 'ok' : ''}" data-k="${u.id}" data-a="mejora" data-v="${u.id}" ${E.din.gte(u.c) ? '' : `data-tip="${tarda(u.c)}"`}>${S.img(u.ef[0] === 'ia' ? S.ia(u.ef[1]) : { venta: 'dinero', fans: 'fans', clic: 'codigo', clicpct: 'codigo' }[u.ef[0]] || 'mejora', 40)}<div><b>${u.n}</b><small>${u.d}</small></div><b class="precio">${eur(u.c)}</b></button>`).join('') : '<p class="nada">Nada nuevo de momento. Compra más IAs y publica más juegos.</p>') + pasH + (hechas.length ? `<h3>Compradas: ${hechas.length} de ${F.mejoras.length}</h3><div class="hechas">${hechas.map(u => `<span data-tip="${esct(u.n + '. ' + u.d)}">${S.img(u.ef[0] === 'ia' ? S.ia(u.ef[1]) : { venta: 'dinero', fans: 'fans', clic: 'codigo', clicpct: 'codigo' }[u.ef[0]] || 'mejora', 30)}</span>`).join('')}</div>` : '');
    },
    id() {
      const E = m.E, s = m.INV[idSel], ficha = n => { const d = m.invDisp(n), falta = (n.req || []).filter(r => !E.inv[r]).map(r => m.INV[r].n); return `<div class="detalle" data-k="ficha"><b>${n.n}</b><p>${n.d}</p>${E.inv[n.id] ? '<span class="hecho">Investigado</span>' : `<button class="boton prim" data-a="inv" data-v="${n.id}" ${d && E.id >= n.c ? '' : 'disabled'}>${!d ? 'Antes: ' + falta.join(' y ') : E.id >= n.c ? `Investigar por ${num(n.c)} I+D` : `Cuesta ${num(n.c)} I+D. Te faltan ${num(Math.ceil(n.c - E.id))}`}</button>`}</div>`; };
      return `<p class="texto">Tienes <b>${num(Math.floor(E.id))}</b> de I+D. Toca una mejora para leer qué hace; no se gasta nada hasta que pulses Investigar.</p>` + fijos('inventos') +
        F.ramas.map((r, x) => `<div class="rama"><h3>${r}${x === 3 ? '' : ''}</h3><div class="nodos">${F.id.filter(n => n.x === x).map(n => { const d = m.invDisp(n); return `<button class="nodo ${E.inv[n.id] ? 'hecho' : d ? E.id >= n.c ? 'ok' : 'disp' : 'no'} ${s && s.id === n.id ? 'si' : ''}" data-a="nodo" data-v="${n.id}" data-tip="${esct(n.n + '. ' + n.d)}">${S.img(E.inv[n.id] || d ? { generos: 'lucha', temas: 'magia', nota: 'estrella', qa: 'bug', bugs: 'bug', prod: 'codigo', linea: 'agentes', auto: 'robots', venta: 'dinero', hype: 'hype', moda: 'estrella' }[n.ef[0]] : 'candado', 30)}<small>${E.inv[n.id] ? 'Hecho' : num(n.c)}</small></button>`; }).join('')}</div>${s && s.x === x ? ficha(s) : ''}${x === 3 ? `<div class="inters">${inter('crear', 'Crear solo')}${inter('publicar', 'Publicar solo')}${inter('listo', 'Elegir bien')}${inter('comprar', 'Comprar IAs')}${inter('marketing', 'Campañas')}${inter('ambicion', 'Ambición')}</div>` : ''}</div>`).join('');
    },
    marketing() {
      const subs = [['enc', 'Encargos', m.hayEncargos()], ['camp', 'Campañas', true], ['bolsa', 'Bolsa', m.hayBolsa()]].filter(s => s[2]), ver = subs.some(s => s[0] === subN) ? subN : 'camp';
      return (subs.length > 1 ? `<div class="subs">${subs.map(([v, n]) => `<button class="boton mini ${ver === v ? 'si' : ''}" data-a="sub" data-v="${v}">${n}</button>`).join('')}</div>` : '') + P[ver]();
    },
    enc() {
      const E = m.E;
      return `<p class="texto">Publica un juego que cumpla lo que piden y cobras el encargo. Con ${num(E.st.encargos)} cumplidos, tu fama da ventas ×${num(m.M.fama, 2)} para siempre.</p>` + (E.enc.length ? E.enc.map(e => { const c = F.clientes[e.c], hay = E.lineas.some(p => p && m.encaja(e, p)); return `<div class="encargo ${hay ? 'marcha' : ''}" data-k="${e.n}"><div class="fila"><b>${c[0]}</b><small>${dur(e.fin - E.t)}</small></div><small>«${c[1]}»</small><div class="pide">${e.g ? `<span>${S.img(e.g, 28)}${m.GEN[e.g].n}</span>` : ''}${e.t ? `<span>${S.img(e.t, 28)}${m.TEM[e.t].n}</span>` : ''}<span>${S.img('estrella', 24)}${e.nota} o más</span>${e.limpio ? `<span>${S.img('bug', 24)}Sin bugs</span>` : ''}</div><div class="fila"><small class="prem">Paga ${premioT(e.pr)}</small>${hay ? '<small class="hecho">En marcha</small>' : `<span class="fila"><button class="boton mini" data-a="rechazar" data-v="${e.n}">Pasar</button><button class="boton mini" data-a="atender" data-v="${e.n}" data-tip="Lo hará el primer equipo que quede libre">${m.enCola({ enc: e.n }) >= 0 ? 'En cola' : 'Hacerlo'}</button></span>`}</div></div>`; }).join('') : `<p class="nada">No hay encargos. El siguiente llega en ${dur(Math.max(1, E.proxEnc - E.t))}.</p>`);
    },
    bolsa() {
      const E = m.E; if (!E.bolsa) return '<p class="nada">Abriendo la bolsa…</p>'; let tot = new Decimal(0); for (const v of E.bolsa) tot = tot.add(m.accion(v).mul(v.n));
      return `<p class="texto">Compra humo barato y véndelo caro. Los precios crecen con tus ingresos. Comisión del 3 %, hasta ${m.TOPEACC} de cada. Los rumores suelen acertar. Tienes ${eur(tot)} en humo.</p>` + E.bolsa.map((v, i) => { const f = F.valores[i], mx = Math.max(...v.h, f.b * 1.5), mn = Math.min(...v.h, f.b * 0.5), y = q => (40 - (q - mn) / (mx - mn) * 36).toFixed(1), a = v.h[v.h.length - 6] || v.p, sube = v.p >= a, c = m.accion(v), g = v.n ? v.p * (1 - m.COMISION) / (v.c * (1 + m.COMISION)) - 1 : 0;
        return `<div class="valor" data-k="${v.id}"><div class="fila"><span class="fila">${S.img(f.ic, 28)}<b data-tip="${esct(f.d)}">${f.n}</b></span><b class="${sube ? 'nota genial' : 'nota horror'}">${Math.round(v.p)} ${sube ? '▲' : '▼'}</b></div><svg viewBox="0 0 188 44" preserveAspectRatio="none"><line x1="0" x2="188" y1="${y(f.b)}" y2="${y(f.b)}"></line><polyline class="${sube ? 's' : 'b'}" points="${v.h.map((q, k) => k * 4 + ',' + y(q)).join(' ')}"></polyline></svg><small>Rumor: ${v.r > 0 ? 'va a subir' : v.r < 0 ? 'va a caer' : 'nadie sabe nada'}</small><div class="fila"><small>${v.n ? `Tienes ${v.n} · <span class="nota ${g >= 0 ? 'genial' : 'horror'}">${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g * 100))} %</span>` : eur(c) + ' cada una'}</small><span class="fila"><button class="boton mini" data-a="comprav" data-v="${v.id}:1" ${v.n < m.TOPEACC && E.din.gte(c.mul(1 + m.COMISION)) ? '' : 'disabled'}>+1</button><button class="boton mini" data-a="comprav" data-v="${v.id}:10" ${v.n < m.TOPEACC && E.din.gte(c.mul(1 + m.COMISION)) ? '' : 'disabled'}>Máx</button><button class="boton mini ${v.n && g > 0 ? 'si' : ''}" data-a="vendev" data-v="${v.id}" ${v.n ? '' : 'disabled'}>Vender</button></span></div></div>`; }).join('');
    },
    camp() {
      const E = m.E, fila = (c, ic) => { const r = (E.rec[c.id] || 0) - E.t, l = !m.cumple(c.v); return `<button class="item ${r <= 0 && !l ? 'ok' : ''}" data-k="${c.id}" data-a="campana" data-v="${c.id}" ${l ? 'disabled' : ''}>${S.img(l ? 'candado' : ic, 40)}<div><b>${l ? '???' : c.n}</b><small>${l ? 'Publica ' + c.v[1] + ' juegos en esta empresa' : c.d}</small>${r > 0 ? barra(1 - r / c.seg, 'rec') : ''}</div><b class="precio">${r > 0 ? dur(r) : l ? '' : 'Listo'}</b></button>`; };
      return `<div class="lote">${inter('marketing', 'Lanzar campañas solo')}</div>` + F.campanas.map(c => fila(c, c.venta ? 'dinero' : 'megafono')).join('') + (m.secreto() ? `<h3>Disimular</h3><p class="texto">Nadie sabe que tu IA son 500 personas. Mientras dure el secreto vendes un 30 % más.</p>` + F.disimulos.map(c => fila(c, 'ojo')).join('') : E.verdad ? `<h3>Sin secretos</h3><p class="texto">Los 500 son socios de la empresa. Rinden ×4 y duermen mejor. Tú también.</p>` : '');
    },
    catalogo() {
      const E = m.E, n = Object.keys(E.combos).length;
      return `<div class="cifras"><div><b>${num(E.st.juegos)}</b><small>juegos publicados</small></div><div><b>${E.st.notaMax || '–'}</b><small>mejor nota</small></div><div><b>${n} de 192</b><small>combinaciones</small></div></div>
      <details class="combos" ${abiertos.combos ? 'open' : ''}><summary data-a="combos">Libro de combinaciones</summary><div class="tabla" style="--n:${F.temas.length}"><i></i>${F.temas.map(t => `<span data-tip="${t.n}">${S.img(t.id, 20)}</span>`).join('')}${F.generos.map(g => `<span data-tip="${g.n}">${S.img(g.id, 20)}</span>` + F.temas.map(t => { const c = E.combos[g.id + '_' + t.id]; return `<u class="${c == null ? '' : 'a' + m.afin(g.id, t.id)}" data-tip="${g.n} + ${t.n}: ${c == null ? 'sin probar' : 'mejor nota ' + c}"></u>`; }).join('')).join('')}</div><small>Verde combina de maravilla o bien, amarillo regular, rojo fatal.</small></details>
      ${Object.keys(E.sagas).length ? `<h3>Sagas</h3><p class="texto">Un juego con 75 o más de nota puede tener continuación. Cada entrega vende más, pero la nota baja 2 puntos. Con menos de 45, la saga se acaba.</p>${Object.entries(E.sagas).map(([id, v]) => { const hay = E.lineas.some(p => p && p.saga === id); return `<div class="cat" data-k="${id}">${PORTADA.img(v, 60)}<div><b class="tit">${esct(v.nom)} ${v.n > 1 ? m.romano(v.n) : ''}</b><small>Última nota: ${v.nota}. La siguiente vende ×${num(m.multSaga(v.n), 2)}</small></div><button class="boton mini" data-a="secuela" data-v="${id}" ${hay ? 'disabled' : ''} data-tip="La hará el primer equipo que quede libre">${hay ? 'En marcha' : m.enCola({ saga: id }) >= 0 ? 'En cola' : 'Secuela'}</button></div>`; }).join('')}<h3>Publicados</h3>` : ''}
      ${E.hist.length ? E.hist.slice(0, 30).map(v => `<div class="cat" data-k="${v.n}">${PORTADA.img(v, 60)}<div><b class="tit">${esct(v.nom)}</b><small>${m.GEN[v.g].n} · ${m.TEM[v.t].n} · ${m.nomAmb(v.a)}</small><small>${eur(v.tot)}</small></div><b class="nota ${colNota(v.nota)}">${v.nota}</b></div>`).join('') : '<p class="nada">Aún no has publicado nada.</p>'}`;
    },
    logros() {
      const parte = i => { const v = m.avance(F.logros[i][2]); return v ? new Decimal(v[0]).div(v[1]).toNumber() : 0; }, faltan = F.logros.map((l, i) => i).filter(i => !m.E.logros[i] && RARO.logroVivo(F.logros[i])).sort((a, b) => parte(b) - parte(a) || a - b);
      const ficha = i => { const l = F.logros[i], si = m.E.logros[i], v = !si && m.avance(l[2]); return `<div class="logro ${si ? 'si' : ''}" data-k="l${i}">${S.img(si ? 'trofeo' : 'candado', 30)}<div><b>${l[0]}</b><small>${l[1]}</small>${v ? barra(parte(i), 'salto') + `<small>${num(v[0])} de ${num(v[1])}</small>` : ''}</div></div>`; };
      const E = m.E, n = Object.keys(E.logros).length, NV = { prod: 'de código', venta: 'de ventas', fans: 'de fans', idmul: 'de I+D', hype: 'de duración del hype', bugs: 'de bugs', clic: 'por pulsación', nota: 'de nota' }; return `<h3>Vitrina del sótano: ${Object.keys(E.vit).length} de ${F.vitrina.length}</h3><p class="texto">Los objetos aparecen con encargos, galas, juegos de más de 85, globos, manos levantadas y jams. No se pierden nunca. Repetidos, suben de nivel.</p><div class="vitrina">${F.vitrina.map(v => { const l = E.vit[v.id]; return `<span class="${l ? 'si' : ''}" data-tip="${l ? esct(v.n + '. ' + v.d) + ' ' + (v.ef[1] < 0 ? '−' : '+') + num(Math.abs(v.ef[1]) * l * (v.ef[0] === 'nota' ? 1 : 100), 1) + (v.ef[0] === 'nota' ? ' ' : ' % ') + NV[v.ef[0]] + '. Nivel ' + l + ' de ' + F.NIVELVIT : 'Aún no lo has encontrado'}">${l ? S.img('v_' + v.id, 48) : S.img('candado', 30)}${l ? `<small>${l}</small>` : ''}</span>`; }).join('')}</div>` + `<div class="cifras"><div><b>${n} de ${n + faltan.length}</b><small>logros</small></div><div><b>+${n} %</b><small>de código</small></div></div>${faltan.length ? `<h3>A punto de caer</h3><div class="logros">${faltan.slice(0, 6).map(ficha).join('')}</div>` : ''}${n ? `<h3>Conseguidos</h3><div class="logros">${F.logros.map((l, i) => i).filter(i => E.logros[i]).reverse().map(ficha).join('')}</div>` : ''}${faltan.length > 6 ? `<h3>Por conseguir</h3><div class="logros">${faltan.slice(6).map(ficha).join('')}</div>` : ''}`;
    },
    gente() {
      const E = m.E, EF = { vel: ['velocidad', 100], nota: ['nota', 1], venta: ['ventas', 100], fans: ['fans', 100], id: ['I+D', 100], bugs: ['menos bugs', 100] };
      const txt = (g, l) => Object.entries(g.ef).map(([k, v]) => k === 'bugs' && v < 0 ? num(-v * l * 100) + ' % más bugs' : '+' + num(v * l * EF[k][1], 1) + (EF[k][1] === 100 ? ' % ' : ' de ') + EF[k][0]).join(', ');
      const tengo = F.gente.filter(g => E.gente[g.id]).sort((a, b) => m.nivel(b.id) - m.nivel(a.id)), faltan = F.gente.filter(g => !E.gente[g.id]);
      const PISTA = { ia: v => `Ten ${v[2]} de ${m.IA[v[1]].n}`, juegos: v => `Publica ${v[1]} juegos`, aplastados: v => `Aplasta ${v[1]} bugs`, sucesos: v => `Resuelve ${v[1]} sucesos`, combos: v => `Descubre ${v[1]} combinaciones`, nota: v => `Saca un ${v[1]} de nota`, suceso: () => 'Llegará con un suceso', escandalo: () => 'Llegará cuando se sepa la verdad', globos: v => `Pincha ${v[1]} inversores en globo`, pivotes: () => 'Pivota una vez' };
      return `<div class="lote"><button class="inter ${E.aut.asignar ? 'si' : ''}" data-a="auto" data-v="asignar" aria-pressed="${!!E.aut.asignar}"><i></i>Rellenar equipos vacíos</button></div><p class="texto">Una persona por equipo. Sube de nivel con cada juego y se queda contigo al pivotar. Todos juntos dan +${num((m.M.gente - 1) * 100)} % de código.</p>
      ${tengo.map(g => { const l = m.nivel(g.id), xp = E.gente[g.id].xp, a = l > 1 ? m.xpNivel(l - 1) : 0, b = m.xpNivel(l), tope = l >= m.nivelMax(); return `<div class="per" data-k="${g.id}">${S.img(S.persona(g), 60)}<div class="cuerpo"><div class="fila"><b>${g.n}</b><b class="cant">Nv ${l}</b></div><small>${g.rol}. ${g.d}</small><small class="efec">${txt(g, l)}</small>${g.g || g.t ? `<small class="esp">El doble con ${(g.g || []).map(x => m.GEN[x].n).concat((g.t || []).map(x => m.TEM[x].n)).join(', ')}</small>` : ''}${tope ? '<small>Nivel máximo</small>' : barra((xp - a) / (b - a), 'salto')}<div class="eqs"><small>Equipo</small>${E.lineas.map((_, k) => `<button class="boton mini ${E.asig[k] === g.id ? 'si' : ''}" data-a="asignar" data-v="${g.id}:${k}">${k + 1}</button>`).join('')}</div></div></div>`; }).join('')}
      ${faltan.length ? `<h3>Por llegar: ${faltan.length}</h3><div class="logros">${faltan.map(g => `<div class="logro">${S.img('candado', 30)}<div><b>???</b><small>${PISTA[g.v[0]](g.v)}</small></div></div>`).join('')}</div>` : ''}`;
    },
    pivotar() {
      const E = m.E, s = m.slopGanado(), tras = m.multSlop(E.slopT + s), ch = m.chispasGanadas(), pal = E.palabra && m.PAL[E.palabra];
      return `<div class="detalle pivote">${S.img('slop', 72)}<div><b>Pivotar</b><p>Cierras la empresa, abres otra igual con otro nombre y te llevas el slop. Pierdes dinero, IAs, mejoras, fans e I+D.</p>
        <p>${s ? `Ahora te llevas <b class="slopn">${num(s)} de slop</b>. Tu código pasaría de ×${num(m.M.slop, 2)} a ×${num(tras, 2)} para siempre.` : `Necesitas ganar ${eur(m.UMBRAL)} en esta empresa. Llevas ${eur(E.gan)}.`}</p>${s ? `<small>El siguiente slop, al ganar ${eur(m.ganPara(s + 1))}</small>` : barra(E.gan.add(1).log(10) / 13, 'slopb')}
        <button class="boton prim" data-a="pivotar" ${s ? '' : 'disabled'}>Pivotar</button></div></div>
        ${m.M.auto.pivotar ? `<div class="lote">${inter('pivotar', 'Pivotar solo al doblar el slop')}</div>` : ''}${fijos('arbolslop')}
        ${pal ? `<div class="detalle reto">${S.img(pal.ic, 40)} <b>${pal.n}</b><p>${pal.d}</p>${m.nivelPal(pal.id) < F.NIVELMAX ? `<small>Nivel ${m.nivelPal(pal.id) + 1}: gana ${eur(m.metaPal(pal.id))}. Llevas ${eur(E.gan)}.</small>${barra(E.gan.add(1).log(10) / m.metaPal(pal.id).log(10), 'slopb')}` : '<small>Dominada del todo.</small>'}</div>` : ''}
        ${E.ia.singular || E.st.tapas ? `<div class="detalle pivote tapa">${S.img('chispa', 72)}<div><b>Abrir la tapa</b><p>Miras dentro de La Singularidad™. Pierdes la empresa y todo el slop, y te llevas chispas. Conservas gente, trofeos, palabras de moda y logros.</p><p>${ch ? `Ahora te llevas <b class="slopn">${num(ch)} ${ch === 1 ? 'chispa' : 'chispas'}</b>.` : E.ia.singular ? 'Aún no hay bastante slop: te hacen falta 2.500 entre todas las empresas.' : 'Vuelve a construir La Singularidad™.'} Tienes ${num(E.chis)}. Por las ${num(E.chisT)} que has reunido, tu código va ×${num(m.M.chispa, 2)}.</p><button class="boton prim" data-a="tapa" ${ch ? '' : 'disabled'}>Abrir la tapa</button></div></div>
        ${E.st.tapas ? F.chispas.map(n => { const d = m.chDisp(n), h = !n.inf && E.ch[n.id]; return !h && !d && !n.req.some(r => E.ch[r] || m.chDisp(m.CHI[r])) ? '' : `<button class="item chisp ${h ? 'hecho' : d && E.chis >= m.costeChi(n) ? 'ok' : ''}" data-k="${n.id}" data-a="chispa" data-v="${n.id}" ${h ? 'disabled' : ''}>${S.img(h || d ? 'chispa' : 'candado', 36)}<div><b>${n.n}${n.inf && E.ch[n.id] ? ' ×' + E.ch[n.id] : ''}</b><small>${n.d}${!h && !d ? ' Antes: ' + n.req.filter(r => !E.ch[r]).map(r => m.CHI[r].n).join(' y ') + '.' : ''}</small></div><b class="precio">${h ? 'Tuyo' : num(m.costeChi(n))}</b></button>`; }).join('') : ''}` : ''}
        <h3>Lo que aprendiste (${num(E.slop)} de slop)</h3>${F.slop.map(n => { const d = m.slDisp(n), h = E.sl[n.id]; return !h && !d && !(n.req || []).some(r => E.sl[r] || m.slDisp(m.SL[r])) ? '' : `<button class="item slopi ${h ? 'hecho' : d && E.slop >= n.c ? 'ok' : ''}" data-k="${n.id}" data-a="slop" data-v="${n.id}" ${h ? 'disabled' : ''}>${S.img(h || d ? 'slop' : 'candado', 36)}<div><b>${n.n}</b><small>${n.d}${!h && !d ? ' Antes: ' + n.req.filter(r => !E.sl[r]).map(r => m.SL[r].n).join(' y ') + '.' : ''}</small></div><b class="precio">${h ? 'Tuyo' : num(n.c)}</b></button>`; }).join('')}`;
    }
  };

  // ---------- avisos sobre la torre ----------
  function jamH() {
    const s = (jam.fin - performance.now()) / 1000; if (s <= 0) { finJam(); return ''; }
    return `<div class="caja jam" data-k="jam"><div class="fila"><b>Game jam exprés</b><b class="cant">${jam.n} ${jam.n === 1 ? 'palabra' : 'palabras'}</b></div><button class="palabra" data-a="letra" aria-label="Siguiente letra">${[...jam.p].map((l, i) => `<i class="${i < jam.i ? 'h' : i === jam.i ? 'a' : ''}">${l}</i>`).join('')}</button>${barra(s / 40, s < 10 ? 'sos' : 'rec')}<small>Escribe con el teclado, o pulsa sobre la palabra en el móvil. Escape para dejarlo.</small></div>`;
  }
  function otraPalabra() { const l = F.jam.filter(p => p !== jam.p && p.length <= 5 + jam.n); jam.p = l[Math.floor(Math.random() * l.length)]; jam.i = 0; }
  function letra(l) { if (!jam) return; if (l && l !== jam.p[jam.i]) { SONIDO.fx('no'); return; } jam.i++; SONIDO.fx('tecla'); if (jam.i >= jam.p.length) { jam.n++; SONIDO.fx('compra'); ESCENA.soltar(null, 6); otraPalabra(); } }
  function finJam() { const n = jam.n; jam = null; const r = m.terminarJam(n); if (!r) return brindis('La jam ha terminado sin una sola palabra. Muy conceptual.', 'teclado'); SONIDO.fx('logro'); brindis(`Jam terminada, ${n} ${n === 1 ? 'palabra' : 'palabras'}: +${eur(r.din)}, +${num(r.id)} I+D y ${n * 3} de hype`, 'teclado', 'largo'); }
  function suceso() {
    if (jam) return jamH();
    const s = m.sucesoActual(); if (!s) return ''; const f = m.E.suceso.fin, esc = f === Infinity;
    return `<div class="caja suceso ${esc ? 'escandalo' : ''}" data-k="${s.t}"><h2>${s.t}</h2><p>${s.x}</p><div class="ops">${s.op.map((o, i) => `<button class="boton" data-a="decidir" data-v="${i}">${o[0]}</button>`).join('')}</div>${esc ? '' : barra((f - m.E.t) / 75, 'rec')}</div>`;
  }
  function resenaH() {
    if (!resena || m.E.suceso || performance.now() > resenaT) return ''; const j = resena;
    return `<div class="caja resena" data-k="${j.n}">${PORTADA.img(j, 88)}<div><div class="fila"><b class="tit">${esct(j.nom)}</b><b class="nota gorda ${colNota(j.nota)}">${j.nota}</b></div>${j.crit.map(([q, c]) => `<p>«${c}» <small>${q}</small></p>`).join('')}<small>${j.nuevo ? `Combinación nueva: ${['fatal', 'regular', 'buena', 'maravillosa'][m.afin(j.g, j.t)]}. ` : ''}${j.moda ? 'Va de moda. ' : ''}Venderá ${eur(j.tot)}, +${num(j.fans)} fans, +${num(j.id)} I+D</small></div></div>`;
  }
  function brindis(txt, ic, cl, ir) {
    const c = $('#brindis'), ult = c.lastElementChild;
    // varios logros seguidos comparten aviso en vez de tapar la torre
    if (ult && ic === 'trofeo' && ult.dataset.ic === 'trofeo' && txt.startsWith('Logro: ')) { const n = +(ult.dataset.n || 1) + 1; ult.dataset.n = n; ult.lastChild.textContent = n + ' logros, el último: ' + txt.slice(7); return; }
    const d = document.createElement('div'); d.dataset.ic = ic || 'estrella'; d.className = 'brindis ' + (cl || ''); d.innerHTML = S.img(ic || 'estrella', 28) + '<span></span>'; d.lastChild.textContent = txt; if (ir) { d.dataset.a = 'ir'; d.dataset.v = ir; d.setAttribute('role', 'button'); } c.appendChild(d); while (c.children.length > (innerWidth < 901 ? 2 : 3)) c.firstChild.remove(); setTimeout(() => d.remove(), cl === 'largo' ? 7000 : 4200);
  }
  let tick = null, tFin = 0; const ultN = [];
  function noticia() {
    if (performance.now() < tFin) return; let l = m.E.ia.propia && Math.random() < 0.4 ? F.noticias500 : F.noticias.concat(m.E.hist.length ? ['Crítica: «' + m.E.hist[0].nom + '» se lleva un ' + m.E.hist[0].nota + ' sobre 100.'] : []); if (Math.random() < 0.3) { const o = RARO.notiRaro(); if (o.length > 2) l = o; } let n; let vu = 0; do n = l[Math.floor(Math.random() * l.length)]; while (ultN.includes(n) && vu++ < 20); ultN.push(n); if (ultN.length > 6) ultN.shift();
    tick.textContent = n; tick.style.animation = 'none'; void tick.offsetWidth; tick.style.animation = ''; tFin = performance.now() + 13000;
  }
  function flota(x, y, t, cl) { if (aj.quieto) return; const d = document.createElement('span'); d.className = 'flota ' + (cl || ''); d.textContent = t; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 800); }

  // ---------- ventanas ----------
  let cerrarM = null;
  function ventana(html, alCerrar) { const d = $('#ventana'); d.innerHTML = `<div class="caja marco" role="dialog" aria-modal="true">${html}</div>`; d.hidden = false; cerrarM = alCerrar || null; const b = d.querySelector('button,input'); if (b) b.focus(); }
  function cerrar() { const d = $('#ventana'); if (d.hidden) return; d.hidden = true; d.innerHTML = ''; const f = cerrarM; cerrarM = null; if (f) f(); }
  function mostrarPuerta() {
    if (!$('#ventana').hidden || DENTRO.abierto) return setTimeout(mostrarPuerta, 1500);
    ventana(`<h2>Tu juego tiene una puerta</h2><div class="intro">${m.E.mejor ? PORTADA.img(m.E.mejor, 88) : S.img('oficina', 96)}<div><p>Nadie la programó. Está en <b>${esct(m.E.den.nom)}</b>, detrás de un arbusto que no da sombra.</p><p>Al otro lado hay un estudio pequeñito. También hace juegos con IA. También le ha dicho a un inversor que va todo bien.</p><p>Tú cabes, si te agachas.</p></div></div><div class="fila"><button class="boton prim" data-a="dentro">Entrar</button><button class="boton" data-a="cerrar">Hacer como que no la he visto</button></div>`);
  }
  function mostrarPatas() { // el gran momento: la IA de las manos se pasa de lista
    if (!$('#ventana').hidden) return setTimeout(mostrarPatas, 1500);
    ventana(`<h2>Ha pasado una cosa</h2><div class="intro">${S.img('manos', 96)}<div><p>El Generador de Manos tenía que dibujar manos. Le han salido <b>patas de gallina</b>. Se las ha puesto al edificio.</p><p>La torre se ha levantado, ha dado una vuelta a la manzana y ha vuelto contentísima.</p><p>Ahora podéis <b>mudaros a otros sitios</b>. Algunos existen.</p></div></div><div class="fila"><button class="boton prim" data-a="mapa">¿Adónde vamos?</button><button class="boton" data-a="cerrar">Luego</button></div>`);
  }
  function estropear() { // lo que ha roto el botón, en clases del cuerpo de la página
    const n = RARO.hayBoton() ? m.E.bot.n : 0; for (let i = 1; i <= 12; i++) document.body.classList.toggle('mal' + i, n >= i && !(aj.quieto && (i === 1 || i === 4))); ESCENA.males = n;
    if (n >= 8 && !estropear.p) { const c = document.createElement('canvas'), s = S.lienzo('palomas'); c.width = c.height = 32; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, 32, 32); estropear.p = 1; document.body.style.setProperty('--paloma', `url(${c.toDataURL()}) 4 4, auto`); }
  }
  let malN = -1;
  function intro() {
    ventana(`<h1>IA-SLOP</h1><div class="intro">${S.img('oficina', 96)}<div><p>Has fundado un estudio de videojuegos. No tienes juegos, ni estudio, pero le has dicho a un inversor que lo hace todo una IA.</p><p>El inversor quiere verla el lunes.</p><p>Escribe tu primer juego a mano, véndelo y contrata tu <b>IA Propia™</b>: 500 ingenieros indios que contestan muy rápido.</p></div></div><button class="boton prim ancho" data-a="cerrar">Empezar</button>`);
  }
  // aspectos del panel: se ganan jugando y se eligen en Ajustes. f p p2 p3 b t2
  const PIELES = [['cuaderno', 'Cuaderno', null, null, ['#fffdf6', '#fff0a0', '#c9f0b0', '#bfe0ff']], ['clasica', 'Oficina oscura', null, null, ['#0c2a30', '#123a41', '#1a4d55', '#256069', '#071b20', '#a9d0cb']], ['noche', 'Turno de noche', E => E.st.pivotes >= 1, 'Pivota una vez', ['#1a1430', '#241c42', '#33285c', '#463878', '#0f0a1e', '#c0b4dc']], ['portatil', 'Portátil de 1989', E => E.st.juegos >= 100, 'Publica 100 juegos', ['#16280f', '#22391a', '#345426', '#4a7334', '#0b1707', '#b4cf8e']], ['vino', 'Reunión larga', E => E.st.tapas >= 1, 'Abre la tapa', ['#2c0f1c', '#401828', '#5a2438', '#78334c', '#1a070f', '#e0b0bc']], ['terminal', 'Terminal', E => Object.keys(E.exc.l).length >= 4, 'Desentierra 4 fósiles', ['#020603', '#07120a', '#0f2415', '#1a3a22', '#000000', '#7ccf8f']], ['corcho', 'Corcho', E => Object.keys(E.cor.h).length >= 5, 'Une 5 cosas en el corcho', ['#2a1b10', '#3d2919', '#563b25', '#735035', '#180e07', '#dcc0a0']], ['mar', 'Fondo del mar', E => Object.keys(E.pes.l).length >= 8, 'Pesca 8 especies', ['#071a36', '#0d274e', '#17386c', '#244e90', '#040f22', '#a8c4ec']], ['oro', 'Los 500', E => E.st.final >= 1, 'Déjales firmar', ['#2b2208', '#40330e', '#5c4a18', '#7d6626', '#171203', '#ecd9a0']]];
  function vestir() { const q = PIELES.find(p => p[0] === aj.piel) || PIELES[0], cu = q[0] === 'cuaderno', c = !cu && q[4], s = document.documentElement.style; document.body.classList.toggle('ecu', cu); ['--f', '--p', '--p2', '--p3', '--b', '--t2'].forEach((v, i) => c ? s.setProperty(v, c[i]) : s.removeProperty(v)); }
  const pielesH = () => `<h3>Aspecto</h3><div class="pieles">${PIELES.map(p => { const si = !p[2] || p[2](m.E), c = p[4]; return `<button data-a="piel" data-v="${p[0]}" class="${(PIELES.some(q => q[0] === aj.piel) ? aj.piel : 'cuaderno') === p[0] ? 'si' : ''}" ${si ? '' : 'disabled'}><i style="background:linear-gradient(90deg,${c[0]} 25%,${c[1]} 25% 50%,${c[2]} 50% 75%,${c[3]} 75%)"></i><b>${si ? p[1] : '???'}</b>${si ? '' : `<small>${p[3]}</small>`}</button>`; }).join('')}</div>`;
  const expediente = () => { const E = m.E, s = E.st, l = [['Tiempo de juego', dur(E.t)], ['Juegos publicados', num(s.juegos)], ['Mejor nota', s.notaMax], ['Peor nota', s.juegos ? s.notaMin : 'Ninguna'], ['Dinero ganado', eur(E.ganT)], ['Pulsaciones', num(s.clics)], ['Bugs aplastados', num(s.aplastados)], ['Empresas cerradas', num(s.pivotes)], ['Tapas abiertas', num(s.tapas)], ['Manos atendidas', num(s.ayudas)], ['Galas ganadas', num(s.galas)], ['Encargos cumplidos', num(s.encargos)], ['Mudanzas', num(s.viajes)], ['Rarezas abiertas', RARO.fichas().length]]; return `<h3>El expediente</h3><div class="exped2">${l.map(q => `<span>${q[0]}</span><b>${q[1]}</b>`).join('')}</div>`; };
  function ajustes() {
    ventana(`<h2>Ajustes</h2>
      <label class="ctl">Música <input type="range" min="0" max="100" value="${aj.mus}" data-c="mus"></label><label class="ctl">Efectos <input type="range" min="0" max="100" value="${aj.fx}" data-c="fx"></label>
      <label class="ctl"><input type="checkbox" ${aj.cien ? 'checked' : ''} data-c="cien"> Números en notación científica</label><label class="ctl"><input type="checkbox" ${aj.quieto ? 'checked' : ''} data-c="quieto"> Menos movimiento</label>
      <label class="ctl"><input type="checkbox" ${m.E.todoR ? 'checked' : ''} data-c="todor"> Todos los minijuegos</label><p class="texto">Sin marcar, solo quedan los mejores para jugar y el resto son mejoras que funcionan solas.</p>
      <h3>Partida</h3><p class="texto">Se guarda sola en este dispositivo cada 10 segundos. Copia este texto para llevártela a otro sitio, o pega el tuyo y pulsa Cargar.</p><textarea id="partida" rows="3" spellcheck="false" aria-label="Texto de la partida">${LZString.compressToBase64(m.serializar())}</textarea>
      <div class="fila"><button class="boton" data-a="copiar">Copiar</button><button class="boton" data-a="cargar">Cargar</button><button class="boton malo" data-a="borrar">Borrar partida</button></div>
      ${pielesH()}
      <h3>El cartel de la azotea</h3><div class="fila"><input id="rotulo" maxlength="12" value="${esct(m.E.cartel.t)}" aria-label="Texto del cartel"><button class="boton" data-a="rotular">Poner</button></div><div class="neones">${RARO.NEON.map((c, i) => `<button style="background:${c}" data-a="neon" data-v="${i}" aria-label="Color ${i + 1}"></button>`).join('')}</div><div class="fila"><button class="boton" data-a="foto">Hacer una foto de la torre</button></div>
      <h3>Teclas</h3><p class="texto">Espacio: escribir código. 1 a 0: pestañas. C: cerebro. U: mapa. B: directorio. J: disimular. F: foto de la torre. D: la puerta. N: sorpréndeme. P: publicar. O: cobrar objetivo. M: comprar mejoras. Rueda o flechas sobre la torre: subir y bajar.</p>
      <button class="boton prim ancho" data-a="cerrar">Volver al juego</button>`);
  }

  function creditos() {
    ventana(`<h1>IA-SLOP</h1><p>Un juego de</p><div class="creditos"><div>${Array.from({ length: 500 }, (_, i) => `<span>${ESCENA.persona(i).n}</span>`).join('')}<b>y un gato</b></div></div><p>Ninguna inteligencia artificial fue tan lista como ellos.</p><button class="boton prim ancho" data-a="cerrar">Seguir jugando</button>`); SONIDO.fx('logro');
  }

  // ---------- guardar ----------
  let bloqueado = false;
  function guardar() { if (bloqueado) return; try { localStorage.setItem(CLAVE, LZString.compressToUTF16(m.serializar())); localStorage.setItem(AJ, JSON.stringify(aj)); } catch (e) { } }
  function abrirPartida() {
    try { Object.assign(aj, JSON.parse(localStorage.getItem(AJ) || '{}')); } catch (e) { }
    let t = null; try { t = localStorage.getItem(CLAVE); } catch (e) { } if (!t) return intro();
    try { m.cargar(LZString.decompressFromUTF16(t)); } catch (e) { try { localStorage.setItem(CLAVE + '-rota', t); } catch (_) { } return intro(); }
    const r = m.ausencia((Date.now() - m.E.guardado) / 1000);
    if (r) ventana(`<h2>Mientras no estabas</h2><div class="intro">${S.img('reloj', 72)}<div><p>Tus IAs han trabajado ${dur(r.seg)} sin supervisión.</p><p>Has ganado <b>${eur(r.din)}</b>${r.id >= 1 ? ` y <b>${num(r.id)} I+D</b>` : ''}.</p></div></div><button class="boton prim ancho" data-a="cerrar">A trabajar</button>`);
  }

  // ---------- acciones ----------
  const no = () => SONIDO.fx('no');
  const A = {
    ...U.acciones,
    teclear(v, e) { const r = m.teclear(); if (!r) return no(); SONIDO.fx(r.bug ? 'bug' : 'tecla'); const b = $('.teclear').getBoundingClientRect(); flota(e && e.clientX ? e.clientX + (Math.random() - 0.5) * 30 : b.left + b.width * Math.random(), e && e.clientY ? e.clientY - 16 : b.top, r.bug ? '−1 bug' : '+' + num(r.c)); },
    fg(v) { form.g = form.g === v ? null : v; }, ft(v) { form.t = form.t === v ? null : v; }, amb(v) { m.E.ambSel = Math.max(0, Math.min(m.E.amb, m.E.ambSel + +v)); },
    crear(v) { if (m.crear(+v, form.g, form.t)) { SONIDO.fx('compra'); form.g = form.t = null; } else no(); },
    sorpresa(v) { const k = v != null ? +v : m.E.lineas.findIndex(p => !p); if (k < 0) return; const [g, t] = m.combosBuenas(); if (m.crear(k, g, t)) SONIDO.fx('compra'); },
    publicar(v) { m.publicar(+v); }, bug(v, e) { if (m.aplastar(+v)) { SONIDO.fx('bug'); if (e) flota(e.clientX, e.clientY - 10, '¡chof!', 'rojo'); } },
    tab(v) { tab = v; $('#panel').scrollTop = 0; if (v === 'raro') visto.raro = rarezas(); if (v === 'sotano') ESCENA.maquinas(); if (v === 'sotano') visto.sotano = U.abiertas('sotano').length; if (v === 'gente') visto.gente = Object.keys(m.E.gente).length; if (v === 'logros' && Object.keys(m.E.vit).length) ESCENA.sotano(); if (v === 'logros') visto.logros = Object.keys(m.E.logros).length; if (document.body.dataset.movil) movil = v; }, lote(v) { lote = v === '1' || v === '10' ? +v : v; },
    ia(v) { if (!m.comprarIA(v, cuantos(v))) no(); }, mejora(v) { if (!m.comprarMejora(v)) no(); }, mejtodas() { let n = 0; for (const u of F.mejoras.filter(m.mejVisible).sort((a, b) => a.c - b.c)) if (m.comprarMejora(u.id)) n++; for (const o of RARO.ofertas()) if (RARO.comprarPas(o.id)) n++; if (!n) no(); }, pasiva(v) { if (!RARO.comprarPas(v)) no(); },
    nodo(v) { idSel = idSel === v ? null : v; SONIDO.fx('tecla'); setTimeout(() => { const d = document.querySelector('.rama .detalle'); if (d) d.scrollIntoView({ block: 'nearest' }); }, 60); }, inv(v) { if (!m.investigar(v)) no(); }, slop(v) { if (!m.comprarSlop(v)) no(); }, auto(v) { m.E.aut[v] = m.E.aut[v] ? 0 : 1; SONIDO.fx('tecla'); },
    campana(v) { if (!m.campana(v)) no(); }, combos() { abiertos.combos = !abiertos.combos; },
    decidir(v) { const r = m.decidir(+v); if (r) brindis(r, 'megafono', 'largo'); SONIDO.fx('aviso'); },
    objetivo() { const p = m.cobrarObjetivo(); if (p) { SONIDO.fx('salto'); brindis('Objetivo cumplido: ' + (p.k === 'dinero' ? '+' + eur(p.c) : p.k === 'hype' ? '+' + p.c + ' de hype' : '+' + num(p.c) + ' I+D'), 'diana'); ESCENA.soltar(null, 24); } },
    jam() { if (!m.hayJam() || jam) return; jam = { n: 0, i: 0, p: '', fin: performance.now() + 40000 }; otraPalabra(); }, letra() { letra(); },
    sub(v) { subN = v; $('#panel').scrollTop = 0; }, reforma(v) { const [a, i] = v.split(':'); if (!m.reformar(a, +i)) no(); }, rechazar(v) { m.rechazar(v); SONIDO.fx('tecla'); }, comprav(v) { const [a, k] = v.split(':'); if (!m.comprarValor(a, +k)) no(); },
    vendev(v) { const r = m.venderValor(v), f = F.valores.find(q => q.id === v); if (!r) return no(); SONIDO.fx(r.g > 1 ? 'moneda' : 'mal'); brindis(f.n + ': ' + (r.g > 1 ? 'ganas un ' + Math.round((r.g - 1) * 100) + ' %' : 'pierdes un ' + Math.round((1 - r.g) * 100) + ' %') + '. Cobras ' + eur(r.c), f.ic); if (r.g > 1) ESCENA.soltar(null, 18); },
    atender(v) { SONIDO.fx(m.encolar({ enc: +v }) === 'fuera' ? 'tecla' : 'compra'); },
    asignar(v) { const [g, k] = v.split(':'); m.asignar(g, +k); SONIDO.fx('tecla'); }, secuela(v) { SONIDO.fx(m.encolar({ saga: v }) === 'fuera' ? 'tecla' : 'salto'); }, chispa(v) { if (!m.comprarChispa(v)) no(); },
    tapa() { const c = m.chispasGanadas(); ventana(`<h2>¿Abrir la tapa?</h2><div class="intro">${S.img('singular', 96)}<div><p>Dentro se oye una tetera. Te llevas <b>${num(c)} ${c === 1 ? 'chispa' : 'chispas'}</b> y pierdes la empresa y <b>todo el slop</b>, incluido lo comprado con él.</p></div></div><div class="fila"><button class="boton prim" data-a="tapaya">Abrirla</button><button class="boton" data-a="cerrar">Todavía no</button></div>`); },
    tapaya() { cerrar(); SONIDO.fx('ola'); ESCENA.ola(true, () => { A.tapada(); pintar(); }); },
    tapada() { const c = m.abrirTapa(); if (c) { SONIDO.fx('pivotar'); ESCENA.irA('propia'); ventana(`<h2>Eran ellos</h2><div class="intro">${S.img('propia', 96)}<div><p>Quinientas personas tomando té te miran en silencio. Priya baja la taza.</p><p>«Hemos dejado la inteligencia infinita haciendo la compra. ¿Empezamos otra vez, pero bien?»</p><p>+${num(c)} ${c === 1 ? 'chispa' : 'chispas'}. Gástalas en Pivotar.</p></div></div><button class="boton prim ancho" data-a="cerrar">Empezar, pero bien</button>`); guardar(); } },
    cerebro() { arbolA = !arbolA; SONIDO.fx(arbolA ? 'baja' : 'sube'); if (arbolA) { pintar(); centraArbol(habSel); } },
    hab(v) { habSel = v; SONIDO.fx('tecla'); },
    aprender() { if (!m.aprender(habSel)) no(); }, olvidar() { if (m.olvidar()) { habSel = 'centro'; SONIDO.fx('ola'); centraArbol(); } },
    dentro() { if (!m.E.den) return; cerrar(); DENTRO.entrar(Math.max(0, m.E.den.niv.reduce((a, q, i) => q.ab ? i : a, 0) && DENTRO.en)); SONIDO.fx('baja'); },
    dnivel(v) { if (+v < 0) { DENTRO.salir(); SONIDO.fx('sube'); } else if (DENTRO.entrar(+v)) SONIDO.fx('baja'); },
    dcompra(v) { if (m.comprarD(DENTRO.en, +v)) SONIDO.fx('compra'); else no(); },
    dbajar() { const i = DENTRO.en, r = m.bajarD(i); if (!r) return no(); if (r === 'baja') { DENTRO.entrar(i + 1); SONIDO.fx('baja'); } else { DENTRO.salir(); SONIDO.fx('ola'); ventana(`<h2>Dentro del píxel</h2><div class="intro">${S.img('propia', 96)}<div><p>Hay una sala muy grande con 500 personas y 500 portátiles. Todas se giran.</p><p>«Ah, hola», dice Priya. «Estábamos programando el píxel. Tenía que ser blanco. Nos ha llevado un año».</p><p>Te acompaña a una puerta. La puerta da a tu despacho.</p><p class="efec">Has dado la vuelta entera. Te traes ${m.E.den.mu} ${m.E.den.mu === 1 ? 'muñeca rusa' : 'muñecas rusas'}.</p></div></div><button class="boton prim ancho" data-a="cerrar">Preferiría no haberlo visto</button>`); } },
    mapa() { if (!m.E.st.patas) return; const E = m.E; ventana(`<h2>¿Adónde va la torre?</h2><p class="texto">Cada sitio tiene su regla. Cumple lo que pide y su postal sube de nivel: ese premio es para siempre, también al pivotar.</p><div class="mapa"><button class="sitio ${!E.lugar ? 'ok' : ''}" data-a="mudar" data-v="" ${!E.lugar || E.viaje ? 'disabled' : ''}><img src="${ESCENA.postal('casa')}" alt=""><b>Casa</b><small>Sin reglas raras. Bueno, las de siempre.</small></button>${F.lugares.map(l => { const si = m.abierto(l), q = m.postal(l.id); return si ? `<button class="sitio ${E.lugar === l.id ? 'ok' : ''}" data-a="mudar" data-v="${l.id}" ${E.lugar === l.id || E.viaje ? 'disabled' : ''}><img src="${ESCENA.postal(l.id)}" alt=""><b>${l.n} <span class="estr">${rango(l, q.n)}</span></b><small>${l.d}</small><small class="regla">${l.r}</small><small class="efec">${l.p}</small></button>` : `<div class="sitio no"><div class="tapado">${S.img('candado', 36)}</div><b>???</b><small>Consigue ${l.abre} niveles de postal. Tienes ${m.postales()}.</small></div>`; }).join('')}</div><button class="boton" data-a="cerrar">Quedarse</button>`); $('#ventana .marco').classList.add('ancha'); },
    mudar(v) { cerrar(); if (m.mudar(v || null)) { SONIDO.fx('salto'); pintar(); } },
    socio(v) { socSel = socSel === v ? null : v; A.pivotar(); },
    palabra(v) { palSel = palSel === v ? null : v; A.pivotar(); },
    pivotar() { const s = m.slopGanado(), pals = m.E.st.pivotes >= 1; ventana(`<h2>¿Pivotar ahora?</h2><p>Te llevas <b>${num(s)} de slop</b> y empiezas otra empresa desde cero. Conservas logros, gente, slop y lo que hayas comprado con él.</p><h3>¿Quién pone el dinero?</h3><p class="texto">Un inversor acompaña a esta empresa hasta que pivotes otra vez.</p><div class="pals socios">${m.ofertaSocios().map(p => `<button class="item ${socSel === p.id ? 'ok' : ''}" data-a="socio" data-v="${p.id}" aria-pressed="${socSel === p.id}">${S.img(p.ic, 36)}<div><b>${p.n}</b><small>${p.d}</small><small class="efec">${p.mas}</small><small class="pega">${p.men}</small></div></button>`).join('')}</div>${pals ? `<h3>¿Con qué palabra de moda?</h3><p class="texto">Opcional. Complica la empresa a cambio de un premio permanente.</p><div class="pals">${F.palabras.map(p => { const l = m.nivelPal(p.id); return `<button class="item ${palSel === p.id ? 'ok' : ''}" data-a="palabra" data-v="${p.id}" aria-pressed="${palSel === p.id}">${S.img(p.ic, 36)}<div><b>${p.n} <span class="estr">${'■'.repeat(l)}${'□'.repeat(F.NIVELMAX - l)}</span></b><small>${p.d}</small><small class="efec">${p.p}. ${l < F.NIVELMAX ? 'Meta: ' + eur(m.metaPal(p.id)) : 'Completa'}</small></div></button>`; }).join('')}</div>` : ''}<div class="fila pie"><button class="boton prim" data-a="pivotarya">Pivotar${palSel ? ' con ' + m.PAL[palSel].n : ''}</button><button class="boton" data-a="cerrar">Mejor no</button></div>`); },
    pivotarya() { cerrar(); SONIDO.fx('ola'); ESCENA.ola(false, () => { A.pivotado(); pintar(); }); },
    pivotado() { const s = m.pivotar(palSel, socSel); palSel = socSel = null; if (s) { SONIDO.fx('pivotar'); form = { g: null, t: null }; ESCENA.irA('propia'); brindis('Nueva empresa. Mismo escritorio. +' + num(s) + ' de slop.', 'slop', 'largo'); guardar(); } },
    ajustes, cerrar, copiar() { const t = $('#partida'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => brindis('Partida copiada', 'codigo'), () => brindis('Selecciona el texto y cópialo con Ctrl+C', 'codigo')); },
    cargar() { try { m.cargar(LZString.decompressFromBase64($('#partida').value.trim())); cerrar(); guardar(); brindis('Partida cargada', 'codigo'); } catch (e) { brindis('Ese texto no es una partida válida', 'bug'); no(); } },
    borrar() { ventana('<h2>¿Borrar la partida?</h2><p>Se pierde todo, también el slop y los logros. No se puede deshacer.</p><div class="fila"><button class="boton malo" data-a="borrarya">Borrar todo</button><button class="boton prim" data-a="cerrar">No, volver</button></div>'); },
    piel(v) { aj.piel = v; vestir(); SONIDO.fx('compra'); guardar(); ajustes(); },
    rotular() { const t = RARO.rotular($('#rotulo').value, m.E.cartel.c); $('#rotulo').value = t; SONIDO.fx('compra'); }, neon(v) { RARO.rotular($('#rotulo').value, +v); SONIDO.fx('tecla'); },
    borrarya() { m.empezar(); visto = {}; guardar(); cerrar(); intro(); }
  };
  function movilTab(v) { movil = v; if (v !== 'estudio') { tab = v; } }

  // ---------- eventos del motor ----------
  m.oir((t, d) => {
    U.evento(t, d); switch (t) {
      case 'ia': SONIDO.fx(d.salto ? 'salto' : 'compra'); ESCENA.golpe(d.id); if (d.primera) { ESCENA.irA(d.id); brindis('Nueva planta: ' + m.IA[d.id].n, S.ia(d.id)); } if (d.salto) { ESCENA.soltar(d.id, 16); if (!d.primera && m.E.st.pivotes < 1) brindis(m.IA[d.id].n + ': ' + d.n + '. ¡Rinde el doble!', S.ia(d.id)); } break;
      case 'mejora': case 'id': case 'slop': if (!m.E.dele || !m.E.dele[{ mejora: 'mejoras', id: 'inventos', slop: 'arbolslop' }[t]]) SONIDO.fx('mejora'); break;
      case 'publicar': { SONIDO.fx('publicar', d.nota); ESCENA.lanzarJuego(d); const ya = performance.now(); const J = m.E.st.juegos; if (J <= 12 ? ya > resenaT - 2500 || d.nuevo : (d.nuevo && J < 80 || d.nota >= 95) && ya > resenaT + 9000) { resena = d; resenaT = ya + 6500; } break; }
      case 'ambicion': brindis('Ambición nueva: ' + m.nomAmb(d), 'estrella'); if (m.E.ambSel === d - 1 && !(m.M.auto.ambicion)) { } break;
      case 'pasiva': SONIDO.fx('compra'); break; case 'recogido': brindis(d + ' minijuegos trabajan solos desde ahora. Están en Mejoras.', 'mejora', 'largo'); break; case 'logro': SONIDO.fx('logro'); brindis('Logro: ' + d[0], 'trofeo', 'largo'); break; case 'suceso': SONIDO.fx(d.id === 'escandalo' ? 'mal' : 'aviso'); break;
      case 'persona': SONIDO.fx('logro'); brindis(d.n + ' se une al estudio', S.persona(d), 'largo'); break; case 'nivel': if (d.n % (m.E.st.pivotes ? 25 : 5)) break; brindis(m.GENTE[d.id].n + ' sube a nivel ' + d.n, S.persona(m.GENTE[d.id])); SONIDO.fx('mejora'); break;
      case 'palabra': SONIDO.fx('logro'); brindis(d.n + ' superada: ' + d.p.toLowerCase(), d.ic, 'largo'); break; case 'gala': SONIDO.fx(d.gana ? 'logro' : 'mal'); brindis(d.gana ? 'Gala del año ' + d.ano + ': gana «' + d.nom + '» con un ' + d.nota + '. +3 % de ventas' : 'Gala del año ' + d.ano + ': gana la competencia con un ' + d.rival + '. Tú, ' + (d.nota || 'nada'), 'trofeo', 'largo'); break;
      case 'final': creditos(); break; case 'hallazgo': SONIDO.fx('logro'); ESCENA.soltar(null, 20); brindis((d.n > 1 ? 'Nivel ' + d.n + ': ' : 'Para la vitrina: ') + d.v.n, 'v_' + d.v.id, 'largo'); break; case 'rival': brindis(RARO.nomRiv() + ' anuncia «' + d.nom + '»', 'ojo'); break; case 'pisado': SONIDO.fx('logro'); ESCENA.soltar(null, 24); brindis('¡Estreno pisado! ' + RARO.nomRiv() + ' retrasa «' + d.nom + '». +30 de hype', 'hype', 'largo'); break; case 'reforma': SONIDO.fx('salto'); ESCENA.irA(d.id); ESCENA.golpe(d.id); ESCENA.soltar(d.id, 30); brindis('Reforma hecha: ' + d.r[0], S.ia(d.id)); break;
      case 'encargo': SONIDO.fx('logro'); brindis(F.clientes[d.e.c][0] + ' paga: ' + (d.p.k === 'dinero' ? '+' + eur(d.p.c) : d.p.k === 'hype' ? '+' + d.p.c + ' de hype' : '+' + num(d.p.c) + ' I+D'), 'carta', 'largo'); break; case 'bolsa': if (d.n) SONIDO.fx('compra'); break;
      case 'habilidad': SONIDO.fx(d.t === 'peq' ? 'mejora' : 'logro'); break;
      case 'punto': if (m.habNivel() < 4 || m.habNivel() % 5 === 0) brindis('Tienes una idea nueva para el cerebro', 'cerebro_i'); break;
      case 'dentro': SONIDO.fx('ola'); mostrarPuerta(); break;
      case 'patas': SONIDO.fx('ola'); mostrarPatas(); break;
      case 'viaje': SONIDO.fx('pivotar'); break;
      case 'llegada': SONIDO.fx('logro'); brindis(d ? 'Hemos llegado: ' + d.n : 'De vuelta en casa. Alguien ha usado nuestro felpudo.', 'estrella', 'largo'); break;
      case 'muu': SONIDO.fx('muu'); ESCENA.muge(); if (d.gt(0)) brindis('Paquita suelta ' + eur(d), 'dinero'); break;
      case 'reunion': SONIDO.fx(d ? 'mal' : 'aviso'); break;
      case 'postal': SONIDO.fx('logro'); ESCENA.soltar(null, 20); brindis(d.l.n + (d.l.rangos ? ': subes a ' + d.l.rangos[d.n] : ': postal de nivel ' + d.n) + '. ' + d.l.p.replace(' por nivel', ''), 'estrella', 'largo'); break;
      case 'globo': ESCENA.lanzarGlobo(); break; case 'campana': SONIDO.fx('salto'); break; case 'moda': if (m.E.juegos && m.E.st.juegos < 20) brindis('Nueva moda: ' + m.GEN[d.g].n + ' y ' + m.TEM[d.t].n, 'estrella'); break;
    }
  });

  // ---------- arranque ----------
  const tumbas = () => { const t = m.E.tum; return t.length ? `<h3>Aquí yacen tus empresas (${m.E.tumN})</h3><div class="tumbas">${t.slice(0, 9).map(q => `<div class="tumba" data-k="t${q.n}" data-tip="${esct(q.m ? `Su mejor juego: ${q.m} (${q.no}). ` : '')}${esct(RARO.EPI[q.e])}"><b>${esct(RARO.nombreE(q.n))}</b><small>Vivió ${dur(q.d)}</small><small>${num(q.j)} juegos</small><small>${eur(q.g)}</small></div>`).join('')}</div>` : ''; };
  function pintar() {
    morph($('#cab'), cabecera()); morph($('#estudio'), estudio()); morph($('#escribir'), escribir()); morph($('#pests'), pestanas()); $('#panel').dataset.t = tab; morph($('#panel'), P[tab]() + (tab === 'pivotar' ? tumbas() : tab === 'logros' ? expediente() : '')); morph($('#suceso'), suceso()); morph($('#resena'), resenaH());
    if ((RARO.hayBoton() ? m.E.bot.n : 0) !== malN) { malN = RARO.hayBoton() ? m.E.bot.n : 0; estropear(); }
    { const d = $('#arbol'); d.hidden = !arbolA; if (arbolA) morph(d, arbolH()); }
    { const d = $('#dentro'), si = DENTRO.abierto && m.E.den; d.hidden = !si; if (si) DENTRO.pon(d, morph, num); }
    U.pinta(); document.body.dataset.vista = movil; tip();
  }
  let tipE = null, tipX = 0, tipY = 0;
  function tip() { const d = $('#tip'); if (!tipE || !tipE.isConnected || !tipE.dataset.tip) { if (!tipLibre) d.hidden = true; return; } mostrarTip(tipE.dataset.tip); }
  let tipLibre = false;
  function mostrarTip(t) { const d = $('#tip'); d.hidden = false; if (d.textContent !== t) d.textContent = t; const r = d.getBoundingClientRect(); d.style.left = Math.max(6, Math.min(innerWidth - r.width - 6, tipX + 16)) + 'px'; d.style.top = (tipY + 22 + r.height > innerHeight ? Math.max(4, tipY - r.height - 12) : tipY + 22) + 'px'; }
  function iniciar() {
    const css = document.createElement('style'); css.textContent = Object.keys(S.T).map(k => `.s-${k}{background-image:url(${S.url(k)})}`).join(''); document.head.appendChild(css);
    const enL = S.img; S.img = (id, t, cl) => id.startsWith('mio') ? enL(id, t, cl) : `<i class="px s-${id} ${cl || ''}" style="width:${t || 28}px;height:${t || 28}px"></i>`;
    tick = $('#noticia'); const cv = $('#torre'); ESCENA.iniciar(cv); abrirPartida(); vestir(); SONIDO.vol(aj.mus / 100, aj.fx / 100); ESCENA.quieto = !!aj.quieto; document.body.classList.toggle('quieto', !!aj.quieto); visto.logros = Object.keys(m.E.logros).length; visto.gente = Object.keys(m.E.gente).length;
    { let q = null; const d = $('#arbol'); d.addEventListener('pointerdown', e => { const l = e.target.closest('.alienzo'); if (l && e.pointerType === 'mouse' && !e.target.closest('.hab')) q = { l, x: e.clientX, y: e.clientY }; }); addEventListener('pointermove', e => { if (!q) return; q.l.scrollLeft -= e.clientX - q.x; q.l.scrollTop -= e.clientY - q.y; q.x = e.clientX; q.y = e.clientY; }); addEventListener('pointerup', () => q = null); }
    $('#dentro').addEventListener('pointerdown', e => { if (e.target.id !== 'dcv') return; SONIDO.abrir(); const c = m.tocarD(DENTRO.en); if (c) { DENTRO.tocar(e, num(c)); SONIDO.fx('tecla'); } });
    document.addEventListener('click', e => { SONIDO.abrir(); const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; if (b.tagName === 'SUMMARY') e.preventDefault(); const f = A[b.dataset.a]; if (f) { f(b.dataset.v, e); pintar(); } });
    document.addEventListener('input', e => { const c = e.target.dataset.c; if (!c) return; if (c === 'todor') { RARO.ponTodo(e.target.checked); guardar(); return; } aj[c] = e.target.type === 'checkbox' ? +e.target.checked : +e.target.value; SONIDO.vol(aj.mus / 100, aj.fx / 100); ESCENA.quieto = !!aj.quieto; document.body.classList.toggle('quieto', !!aj.quieto); if (c === 'fx') SONIDO.fx('compra'); guardar(); });
    document.addEventListener('pointermove', e => { tipX = e.clientX; tipY = e.clientY; tipE = e.pointerType === 'touch' ? null : e.target.closest && e.target.closest('[data-tip]'); if (e.target !== cv) { tipLibre = false; tip(); } });
    let rep = 0;
    document.addEventListener('keydown', e => {
      if (jam && $('#ventana').hidden && !e.ctrlKey && !e.metaKey && !e.altKey) { if (e.key === 'Escape') { finJam(); pintar(); return; } if (/^[a-zA-Zñ]$/.test(e.key)) { e.preventDefault(); if (!e.repeat) { letra(e.key.toLowerCase()); pintar(); } return; } if (e.key === 'Enter' || e.code === 'Space') { e.preventDefault(); return; } }
      if ($('#ventana').hidden && U.tecla(e)) return;
      if (arbolA && $('#ventana').hidden && (e.key === 'Escape' || e.key === 'c' || e.key === 'C')) { A.cerebro(); pintar(); return; } if (arbolA) return;
      if (DENTRO.abierto && $('#ventana').hidden && !e.ctrlKey && !e.metaKey && !e.altKey) { if (e.key === 'Escape' || e.key === 'd') A.dnivel(-1); else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat && m.tocarD(DENTRO.en)) SONIDO.fx('tecla'); } else if (/^[1-3]$/.test(e.key)) A.dcompra(e.key - 1); else return; pintar(); return; }
      if (e.key === 'Escape') return cerrar(); if (!$('#ventana').hidden || /INPUT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; SONIDO.abrir();
      if (e.code === 'Space') { e.preventDefault(); if (e.repeat && performance.now() - rep < 110) return; rep = performance.now(); A.teclear(); $('.teclear').classList.add('pulsado'); setTimeout(() => $('.teclear').classList.remove('pulsado'), 70); }
      else if (/^[0-9]$/.test(e.key)) { const t = (pests()[(+e.key + 9) % 10] || [])[0]; if (t && visibleTab(t)) A.tab(t); } else if (e.key === 'n' || e.key === 'N') A.sorpresa(); else if (e.key === 'p' || e.key === 'P') m.E.lineas.forEach((p, k) => p && p.listo && m.publicar(k)); else if (e.key === 'o' || e.key === 'O') A.objetivo(); else if (e.key === 'u' || e.key === 'U') A.mapa(); else if (e.key === 'd' || e.key === 'D') A.dentro(); else if ((e.key === 'c' || e.key === 'C') && m.E.habX > 12) A.cerebro(); else if (e.key === 'm' || e.key === 'M') A.mejtodas(); else if (e.key === 'ArrowUp') { e.preventDefault(); ESCENA.desplazar(40); } else if (e.key === 'ArrowDown') { e.preventDefault(); ESCENA.desplazar(-40); } else return; pintar();
    });
    document.addEventListener('keyup', e => { if (e.code === 'Space' && !/INPUT|TEXTAREA/.test(e.target.tagName) && $('#ventana').hidden) e.preventDefault(); });
    cv.addEventListener('wheel', e => { e.preventDefault(); ESCENA.desplazar(-e.deltaY / ESCENA.esc * 0.6); }, { passive: false });
    let arr = null, movido = 0;
    cv.addEventListener('pointerdown', e => { arr = e.clientY; movido = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) { } });
    cv.addEventListener('pointermove', e => { const r = ESCENA.mover(e); if (arr != null) { const d = e.clientY - arr; movido += Math.abs(d); arr = e.clientY; if (movido > 4) ESCENA.desplazar(d / ESCENA.esc); }
      let t = null; if (r.globo) t = 'Un inversor en globo. ¡Pínchalo!'; else if (r.mano) t = 'Alguien quiere decirte algo. Pincha para escuchar.'; else if (r.p500 != null) { const q = ESCENA.persona(r.p500); t = q.n + ' (' + (r.p500 + 1) + ' de 500) ' + (RARO.sabeQn(r.p500) ? RARO.vocQn(r.p500) : q.h) + '.'; } else if (r.maq) { const q = RARO.fichas().find(f => f.id === r.maq); t = q && q.n; } else if (r.vit) t = m.E.vit[r.vit.id] ? r.vit.n + '. ' + r.vit.d + ' Nivel ' + m.E.vit[r.vit.id] + '.' : 'Aquí falta algo.'; else if (r.i > 0) { const a = F.ias[r.i]; t = a.n + (m.E.ia[a.id] ? ': ' + num(m.E.ia[a.id]) : ': en obras'); } cv.style.cursor = r.globo || r.mano || r.maq ? 'pointer' : 'grab'; tipLibre = !!t; if (t && e.pointerType !== 'touch') { tipX = e.clientX; tipY = e.clientY; mostrarTip(t); } else $('#tip').hidden = true; });
    cv.addEventListener('pointerup', e => { arr = null; if (movido > 6) return; const r = ESCENA.mover(e); SONIDO.abrir(); { const q = ESCENA.oculto(), z = q && RARO.pillaLen(q.k); if (z) { ESCENA.chispas(q.x, q.y, '#ffdf6b', 24); SONIDO.fx('salto'); brindis(`${z.n}. +${num(z.id)} I+D${z.nu ? `. Otro par: ${z.nu[1]}` : z.en ? '. Par completo' : ''}`, 'lentes', 'largo'); pintar(); return; } } { const q = ESCENA.suceso(); if (q) { const z = RARO.tocaSuc(); if (z) { ESCENA.chispas(q.x, q.y, q.c, z.fin ? 26 : 9); SONIDO.fx(z.fin ? 'salto' : 'globo'); if (z.r && z.r.c) flota(e.clientX, e.clientY - 20, '+' + eur(z.r.c)); pintar(); } return; } if (r.suc) { SONIDO.fx('no'); return; } } if (r.maq) { SONIDO.fx('tecla'); A.ir(r.maq); pintar(); return; } { const i = ESCENA.tentaculo(); if (i >= 0) { A.reventar(i, e); pintar(); return; } } { const q = ESCENA.rematar(); if (q) { const c = m.rematar(q.ok); SONIDO.fx(q.ok ? 'moneda' : 'tecla'); flota(e.clientX, e.clientY - 20, c && c.c ? '+' + eur(c.c) : 'pronto', c && c.c ? '' : 'malo'); pintar(); return; } } if (r.globo) { ESCENA.cogerGlobo(); const g = m.globo(); SONIDO.fx('moneda'); ESCENA.soltar(null, 20); brindis({ dinero: 'El inversor suelta ' + (g.c ? eur(g.c) : ''), prod: 'Ronda de financiación: código ×4 un rato', hype: 'El inversor lo ha contado en su pódcast: hype', id: 'El inversor deja sus apuntes: +' + (g.c ? num(g.c) : '') + ' I+D' }[g.tipo], 'globo'); pintar(); } else if (r.mano) { ESCENA.cogerMano(); const k = m.ayudar(), l = F.manos[k]; SONIDO.fx('mano'); ESCENA.soltar('propia', 14); brindis(l[Math.floor(Math.random() * l.length)], 'propia', 'largo'); pintar(); } else if (r.i >= 0) { const id = F.ias[r.i].id; ESCENA.golpe(id); if (r.p500 != null && e.pointerType === 'touch') { const q = ESCENA.persona(r.p500); brindis(q.n + ' ' + q.h, 'propia'); } } });
    cv.addEventListener('pointerleave', () => { ESCENA.salir(); tipLibre = false; $('#tip').hidden = true; });
    $('#navm').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { if (b.dataset.m === 'estudio') movilTab('estudio'); else if (movil === 'estudio') movil = 'ias'; else { movilTab('ias'); $('#panel').scrollTop = 0; } pintar(); } });
    // el reloj va aparte del dibujo para que siga en segundo plano
    let ult = performance.now(), gT = 0;
    setInterval(() => { const ya = performance.now(); let dt = (ya - ult) / 1000; ult = ya; if (dt > 900) { m.ausencia(dt - 600); dt = 600; } while (dt > 0) { const p = Math.min(0.25, dt); m.tic(p); dt -= p; } gT += 1; if (gT % 100 === 0) guardar(); if (gT % 20 === 0) SONIDO.clima(ESCENA.noche, ESCENA.alto, m.E.viaje ? null : m.E.lugar); if (gT % 2 === 0 && !document.hidden) { pintar(); noticia(); } }, 100);
    let ua = performance.now(); const cuadro = ya => { const dt = Math.min(0.1, (ya - ua) / 1000); if (dt > 0.028) { ua = ya; if (DENTRO.abierto) DENTRO.dibujar(dt); else ESCENA.dibujar(dt); } requestAnimationFrame(cuadro); }; requestAnimationFrame(cuadro);
    addEventListener('pagehide', guardar); document.addEventListener('visibilitychange', () => { if (document.hidden) guardar(); }); pintar(); document.fonts && document.fonts.ready.then(pintar);
  }
  return { iniciar, pintar, num, guardar, bloquear(b) { bloqueado = b; }, get aj() { return aj; } };
})();
