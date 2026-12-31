// Panel de la reunión con inversores
UIEXTRA.push(u => {
  const { num, dur, barra, SONIDO, no, brindis, carta, bot, flota } = u, m = MOTOR, S = SPR, R = RARO; let sel = [], tx = '', ver = 0;
  const naipe = (n, on) => { const c = R.cartaP(n), P = R.PALOS[c.p]; return `<button data-k="n${n}" data-a="naipe" data-v="${n}" class="naipe ${on ? 'si' : ''}" style="--c:${P[1]}" aria-label="${c.v} de ${P[0]}"><b>${c.v}</b><i></i><small>${P[0]}</small></button>`; };
  const ases = q => `<div class="ases">${Array.from({ length: 5 }, (_, i) => { const a = q.as[i] && R.AS[q.as[i]]; return a ? `<button data-k="${a.id}" data-a="echarP" data-v="${a.id}" ${q.fase === 'tienda' ? '' : 'disabled'} data-tip="${q.fase === 'tienda' ? 'Pulsa para despedirlo por ' + Math.floor(a.p / 2) + ' monedas' : a.d}"><b>${a.n}</b><small>${a.d}</small></button>` : '<span>Silla libre</span>'; }).join('')}</div>`;
  function reun(E) { const P = E.pok, q = P.r, w = R.esperaPok(); if (!q) sel = [];
    const cab = `Haz jugadas con diapositivas y llega a la cifra que piden. Mejor ronda: ${P.max}, ventas ×${num(R.multPok(), 2)}.`; let c;
    const tabla = `${bot('verM', ver ? 'Esconder las jugadas' : 'Ver las jugadas', true)}${ver ? `<div class="jugadas">${R.MANOS.map((M, i) => { const b = R.baseM(i); return `<b>${M[0]}</b><small>${M[5]}</small><em>${b[0]} × ${b[1]}</em>`; }).join('')}</div>` : ''}`;
    if (!q) c = `<p class="texto">${P.u ? `La reunión acabó en la ronda ${P.u.ro}, con ${num(P.u.pts)} de ${num(P.u.meta)}. Se han quedado con las croquetas.` : 'Juega hasta cinco cartas por mano. Entre rondas contratas asesores que cambian las cuentas.'}</p>${bot('abrirP', w > 0 ? 'Próxima reunión en ' + dur(w) : 'Entrar en la sala', w <= 0, null, null, 'prim')}${tabla}`;
    else if (q.fase === 'tienda') c = `<div class="fila"><b>Ronda ${q.ro} superada</b><small>Monedas: ${q.din}</small></div>${ases(q)}<div class="ofertas">${q.tie.map((o, i) => { if (!o) return '<span>Vendido</span>'; const a = o.k === 'as' ? R.AS[o.id] : null, M = !a && R.MANOS[o.id], p = R.precioP(o); return `<button data-k="o${i}" data-a="compraP" data-v="${i}" ${q.din >= p && (!a || q.as.length < 5) ? '' : 'disabled'}><small>${a ? 'Asesor' : 'Formación'}</small><b>${a ? a.n : M[0]}</b><small>${a ? a.d : `+${M[3]} fichas y +${M[4]} de multiplicador`}</small><em>${p} monedas</em></button>`; }).join('')}</div><div class="fila">${bot('seguirP', `Ronda ${q.ro + 1}: piden ${num(R.metaP(q.ro + 1))}`, true, null, null, 'prim')}${bot('otrosP', `Otros candidatos: ${q.reh}`, q.din >= q.reh)}</div>${tabla}`;
    else { sel = sel.filter(n => q.mano.includes(n)); const p = sel.length ? R.cuentaP(sel, true) : null, j = R.jefeP();
      c = `<div class="fila"><b>Ronda ${q.ro}</b><small>${num(q.pts)} de ${num(q.meta)}</small></div>${barra(q.pts / q.meta, 'slopb')}${j >= 0 ? `<p class="jefep"><b>${R.JEF[j][0]}.</b> ${R.JEF[j][1]}.</p>` : ''}${ases(q)}
        <div class="marcad"><b>${p ? R.MANOS[p.t][0] : 'Elige cartas'}</b><span class="fi">${p ? num(p.f) : 0}</span>×<span class="mu">${p ? num(p.x, 1) : 0}</span><em>${p ? num(p.tot) : ''}</em></div><div class="manop">${q.mano.map(n => naipe(n, sel.includes(n))).join('')}</div>
        <div class="fila">${bot('jugarP', `Presentar (${q.man})`, sel.length > 0, null, null, 'prim')}${bot('cambiarP', `Cambiar (${q.des})`, sel.length > 0 && q.des > 0)}<small>Quedan ${q.mazo.length} en el mazo</small></div><small>${tx}</small>${tabla}`; }
    return carta('reunion', S.img('diapo', 54), 'Reunión con inversores', cab, c); }
  return {
    lista: [{ id: 'reunion', n: 'Reunión', ic: 'diapo', hay: () => R.hayPok(), h: reun }],
    acciones: {
      verM() { ver = !ver; SONIDO.fx('tecla'); }, abrirP() { sel = []; tx = ''; R.abrirPok() ? SONIDO.fx('globo') : no(); }, naipe(v) { v = +v; if (sel.includes(v)) sel = sel.filter(n => n !== v); else if (sel.length < 5) sel.push(v); else return no(); SONIDO.fx('tecla'); },
      jugarP(v, e) { const o = R.jugarP(sel); if (!o) return no(); sel = []; tx = `${R.MANOS[o.c.t][0]}: ${num(o.c.f)} × ${num(o.c.x, 1)} = ${num(o.c.tot)}.`; SONIDO.fx(o.muere ? 'mal' : o.pasa ? o.rec ? 'trofeo' : 'logro' : 'compra'); if (e) flota(e.clientX, e.clientY - 24, '+' + num(o.c.tot), 'oro'); if (o.rec) brindis(`Ronda ${o.ro} superada, tu récord. +${num(o.g)} I+D`, 'diapo', 'largo'); },
      cambiarP() { R.cambiarP(sel) ? (sel = [], SONIDO.fx('baja')) : no(); }, compraP(v) { R.comprarP(+v) ? SONIDO.fx('compra') : no(); }, echarP(v) { R.echarP(v) ? SONIDO.fx('baja') : no(); }, otrosP() { R.otrosP() ? SONIDO.fx('globo') : no(); }, seguirP() { tx = ''; R.seguirP() ? SONIDO.fx('aviso') : no(); }
    }
  };
});
