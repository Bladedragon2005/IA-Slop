// Paneles de la tercera tanda: fábrica, retos y giros de género
var UIEXTRA = window.UIEXTRA || [];
UIEXTRA.push(u => {
  const { num, eur, dur, barra, esct, SONIDO, no, brindis, pintar, morph, $, carta, bot, efe } = u, m = MOTOR, S = SPR, R = RARO; let pieza = 'c', abG = false, bandera = false, visto = false, avisado = -1;
  const TR = i => `<i class="trozo${i.h ? ' hot' : ''}">${[1, 2, 4].map(b => i.x & b ? `<u class="z${b}"></u>` : '').join('')}</i>`;
  function fabrica(E) {
    const f = E.fab, p = f.ped, P = R.PIEZAS.find(q => q.id === pieza);
    return carta('fabrica', S.img('engranaje', 54), 'Fábrica de trozos', `Junta arte, música y bugs y llévalos a la salida. Código ×${num(R.multFab(), 2)} por ${num(f.r)} de valor al minuto.`,
      `<div class="fabrica">${f.g.map((c, i) => { const b = R.BOCAS[i]; if (b) return `<span class="boca" data-tip="Aquí nace ${{ 1: 'arte', 2: 'música', 4: 'un bug' }[b]} cada segundo">${TR({ x: b })}</span>`; if (i === R.SALIDA) return `<span class="salida" data-tip="La salida. Un trozo suelto vale 1; dos juntos, 5; los tres, 25. El horno dobla.">${S.img('dinero', 26)}</span>`; return `<button data-k="f${i}" class="${c ? 'pz' + c.k : ''}" data-a="fabrica" data-v="${i}" aria-label="Casilla ${i + 1}">${c ? `<b class="fl" style="transform:rotate(${c.d * 90}deg)"></b>${c.k !== 'c' && !c.i ? `<em>${c.k.toUpperCase()}</em>` : ''}${c.i ? TR(c.i) : ''}` : ''}</button>`; }).join('')}</div>
      <div class="piezas">${R.PIEZAS.map(q => `<button class="${pieza === q.id ? 'si' : ''}" data-a="pieza" data-v="${q.id}">${q.n}</button>`).join('')}</div><small>${P.d}${P.p ? ' ' + eur(R.costePieza(pieza)) + ' cada una.' : ''}</small>
      ${p ? `<div class="caja sobre"><b>Pedido: ${p.n} de «${R.TROZO[p.x]}»${p.h ? ' al horno' : ''}</b>${barra(p.v / p.n)}<small>${p.v} de ${p.n}. Paga ${eur(E.media * (160 + 60 * f.nped))}</small></div>` : '<small>Buscando a alguien que quiera comprar esto.</small>'}`);
  }
  function retos(E) {
    return carta('retos', S.img('diana', 54), 'Retos absurdos', E.reto ? `En marcha: <b>${R.RET[E.reto].n}</b>` : 'Empiezas otra empresa con una regla ridícula. Si llegas a la meta, el premio es para siempre.',
      (E.reto ? `${barra(Math.max(0, Math.min(1, E.gan.add(1).log(10) / R.metaReto(E.reto).log(10))))}<small>Has ganado ${eur(E.gan)} de ${eur(R.metaReto(E.reto))}</small><div class="fila">${bot('dejarReto', 'Rendirse', true, null, 'La empresa sigue, pero sin premio.')}</div>` : '') +
      `<div class="dioses">${R.RETOS.map(r => { const n = R.nivReto(r.id); return `<div class="concepto ${n >= 3 ? 'ido' : ''}" data-k="${r.id}">${S.img(r.ic, 32)}<div><b>${r.n}</b><small>${r.d}</small><small>Meta: ganar ${eur(R.metaReto(r.id))}. <span class="efec">${efe([r.pr[0], r.pr[1] - 1])}</span></small></div>${n >= 3 ? S.img('trofeo', 34) : bot('reto', `Nivel ${n + 1}`, !E.reto, r.id, 'Pivotas ahora, cobrando el slop que te toque.')}</div>`; }).join('')}</div>`);
  }
  function giros(E) {
    const G = E.giro, e = R.esperaGiro(), g = G.j ? G.j.g : ['rpg', 'citas', 'minas'][G.n % 3];
    return carta('giros', S.img('citas', 54), 'Giros de género', 'De vez en cuando este juego deja de ser un incremental.', `<small>Giros superados: ${E.st.giros || 0}. Ventas ×${num(R.multGiro(), 2)}.</small><div class="fila">${bot('giro', G.j ? 'Volver al ' + R.GEN[g] : e > 0 ? 'La realidad se estabiliza: ' + dur(e) : 'Convertirlo en ' + R.GEN[g], G.j || e <= 0, null, 'Si ganas: mucho dinero, código ×3 durante un minuto y ventas para siempre.', 'prim')}</div>`);
  }
  const vida = (n, x, cl) => `<div class="vida ${cl || ''}"><span style="width:${Math.max(0, n / x * 100)}%"></span><b>${Math.max(0, n)} de ${x}</b></div>`;
  function giroH() {
    const G = m.E.giro, j = G.j, f = G.fin;
    if (!j) return f ? `<div class="gfin"><h1>${f.gana ? 'Final bueno' : 'Final malo'}</h1><p>${f.gana ? 'La realidad vuelve a su sitio. Te ha dejado ' + eur(f.c) + ' en la mesilla.' : 'No pasa nada. Aquí nadie muere, solo se reorganiza.'}</p>${bot('giro', 'Volver a ser un incremental', true, null, null, 'prim')}</div>` : '';
    const sal = `<button class="boton rend" data-a="rendirse">Abandonar</button>`;
    if (j.g === 'rpg') { const J = R.JEFES[j.jefe]; return `<div class="grpg"><div class="campo"><div class="malo">${S.img(J[1], 192)}</div><div class="ficharpg f1"><b>${J[0]}</b>${vida(j.el, j.max, 'roja')}<small>${J[0]} ${R.INTENTO[j.int]}${j.triple ? ', y con todas sus fuerzas' : ''}.</small></div><div class="bueno">${S.img('becario', 144)}</div><div class="ficharpg f2"><b>Tú</b>${vida(j.yo, 60)}</div></div><div class="caja textorpg"><div>${j.log.map(l => `<p>${l}</p>`).join('')}</div><div class="menurpg">${bot('turno', 'Código', true, 'codigo', 'Daño fiable. Contra un escudo hace muy poco.')}${bot('turno', 'Humo', true, 'humo', 'Te cubre: recibes una quinta parte.')}${bot('turno', 'Becario', true, 'becario', 'Entre 0 y 33 de daño. Atraviesa escudos.')}${bot('turno', `Café (${j.cafe})`, j.cafe > 0, 'cafe', 'Recupera 28.')}</div></div>${sal}</div>`; }
    if (j.g === 'citas') { const c = R.CITAS[j.c], q = c.q[j.i]; return `<div class="gcita"><div class="escena">${S.img(c.ic, 288)}<div class="corazones">${[0, 1, 2, 3].map(i => S.img('fans', 32, i < j.p ? '' : 'vacio')).join('')}</div></div><div class="caja textocita"><b class="nomcita">${c.n}</b><p>${j.log ? `<small>${j.log}</small>` : `<small>${c.d}</small>`}</p><h2>«${q[0]}»</h2><div class="ops">${[1, 2, 3].map(k => bot('responder', q[k], true, k - 1)).join('')}</div></div>${sal}</div>`; }
    return `<div class="gminas"><h2>Buscabugs</h2><p>Hay ${j.m} bugs debajo. El número dice cuántos tocan esa casilla.</p><div class="minas">${j.ab.map((a, i) => { const n = a === 1 ? R.alrededor(i).filter(q => j.b.includes(q)).length : 0; return `<button data-k="m${i}" class="${a === 1 ? 'ab n' + n : ''}" data-a="cavar" data-v="${i}" aria-label="Casilla ${i + 1}">${a === 2 ? S.img('bug', 30) : n || ''}</button>`; }).join('')}</div><div class="fila">${bot('bandera', bandera ? 'Marcando bugs' : 'Destapando casillas', true, null, 'También puedes marcar con el botón derecho.')}${sal}</div></div>`;
  }
  // ---------- las reglas de los retos que se ven ----------
  const ROM = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']], rom = n => { n = Math.floor(n); if (n <= 0) return 'nihil'; let s = ''; for (const [v, c] of ROM) while (n >= v) { s += c; n -= v; } return s; };
  const romano = v => v.lt(4000) ? rom(v.toNumber()) : `${rom(v.m)} e ${rom(v.e)}`;
  let quieto = null, ult = null; addEventListener('pointermove', e => { document.body.style.setProperty('--mx', e.clientX + 'px'); document.body.style.setProperty('--my', e.clientY + 'px'); if (!R.enReto('raton')) return; const b = e.target.closest && e.target.closest('[data-a],[data-m]'); if (b && ult && b.dataset.a === ult.a && b.dataset.v === ult.v) return; clearTimeout(quieto); document.querySelectorAll('.dentrod').forEach(q => q.classList.remove('dentrod')); ult = b ? { a: b.dataset.a, v: b.dataset.v } : null; if (!b) return; const pulsa = () => { if (!R.enReto('raton') || !ult) return; const q = document.elementFromPoint(e.clientX, e.clientY), t = q && q.closest('[data-a],[data-m]'); if (t && !t.disabled && t.dataset.a === ult.a) { quienPulsa = true; t.click(); quienPulsa = false; } quieto = setTimeout(pulsa, 550); }; quieto = setTimeout(pulsa, 650); });
  let quienPulsa = false; addEventListener('click', e => { if (R.enReto('raton') && !quienPulsa && e.isTrusted && e.detail > 0) { e.stopPropagation(); e.preventDefault(); no(); } }, true); addEventListener('pointerdown', e => { if (R.enReto('raton') && e.isTrusted && e.target.closest('[data-a]')) { e.stopPropagation(); } }, true);
  addEventListener('contextmenu', e => { const b = e.target.closest && e.target.closest('[data-a=cavar],[data-a=fabrica]'); if (!b) return; e.preventDefault(); if (b.dataset.a === 'cavar') R.cavar(+b.dataset.v, true); else R.poner(+b.dataset.v, 'x'); pintar(); });
  return {
    lista: [{ id: 'fabrica', n: 'Fábrica', ic: 'engranaje', hay: () => R.hayFab(), h: fabrica }, { id: 'retos', n: 'Retos', ic: 'diana', hay: () => R.hayRetos(), h: retos }, { id: 'giros', n: 'Giros', ic: 'citas', hay: () => R.hayGiro(), av: E => E.giro.j || R.esperaGiro() <= 0, h: giros }],
    acciones: {
      pieza(v) { pieza = v; SONIDO.fx('tecla'); }, fabrica(v) { R.poner(+v, pieza) ? SONIDO.fx('compra') : no(); }, reto(v) { u.ola(() => { R.empezarReto(v); }); }, dejarReto() { R.dejarReto(); },
      giro() { const G = m.E.giro; if (abG && !G.j) { abG = false; G.fin = null; return SONIDO.fx('sube'); } if (!G.j && !R.girar()) return no(); abG = true; SONIDO.fx('ola'); }, turno(v) { R.turno(v) ? SONIDO.fx(v === 'cafe' ? 'compra' : 'bug') : no(); }, responder(v) { R.responder(+v); SONIDO.fx('tecla'); }, cavar(v) { R.cavar(+v, bandera) ? SONIDO.fx('tecla') : no(); }, bandera() { bandera = !bandera; }, rendirse() { R.rendirse(); }
    },
    evento(t, d) {
      if (t === 'pedido') { SONIDO.fx('moneda'); brindis('Pedido entregado: ' + eur(d), 'engranaje'); } if (t === 'reto') { if (d.ini) brindis('Reto: ' + R.RET[d.id].n, 'diana', 'largo'); else if (d.fin) { SONIDO.fx('trofeo'); brindis('Reto superado: ' + R.RET[d.id].n, 'trofeo', 'largo'); } }
      if (t === 'girofin') { SONIDO.fx(d.gana ? 'trofeo' : 'mal'); abG = true; }
    },
    pinta() {
      const E = m.E, c = document.body.classList; for (const r of ['raton', 'luz', 'vocales']) c.toggle('reto-' + r, E.reto === r); u.romanos(E.reto === 'romano' ? romano : null);
      // el primer giro entra sin llamar
      if (!E.giro.n && !visto && R.hayGiro() && $('#ventana').hidden && !E.reto) { visto = true; R.girar(); abG = true; SONIDO.fx('ola'); }
      const d = $('#giro'), si = abG && (E.giro.j || E.giro.fin); if (!si) abG = false; d.hidden = !si; if (si) { d.dataset.g = E.giro.j ? E.giro.j.g : 'fin'; morph(d, giroH()); }
    },
    tecla(e) { if (!abG) return false; const n = +e.key, G = m.E.giro, j = G.j; if (e.key === 'Escape') { if (!j) G.fin = null; abG = false; } else if (j && n && j.g === 'rpg') R.turno(['codigo', 'humo', 'becario', 'cafe'][n - 1]); else if (j && n && n < 4 && j.g === 'citas') R.responder(n - 1); else if (!j && e.key === 'Enter') { G.fin = null; abG = false; } pintar(); return true; }
  };
});
