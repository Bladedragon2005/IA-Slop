// Panel de la cena de empresa
UIEXTRA.push(u => {
  const { num, dur, SONIDO, no, brindis, carta, bot } = u, m = MOTOR, S = SPR, R = RARO; let sel = -1, ulC = '';
  const gen = id => DATOS.gente.find(g => g.id === id), img = (id, px) => { const g = gen(id); return S.img(g.sprite || 'cara_' + id, px); }, may = s => s[0].toUpperCase() + s.slice(1);
  function cena(E) { const c = E.cena, M = c.m, esp = R.esperaCena(); let h;
    if (M) { const n = R.contentos(), si = i => { const id = M.s[i], ok = M.w.every(w => w[0] !== id || R.okC(w, M.s)); return `<button data-k="s${i}" data-a="cenS" data-v="${i}" class="${ok ? 'bien' : ''} ${sel === i ? 'si' : ''}">${img(id, 48)}<small>${may(R.nomC(id))}</small></button>`; };
      h = `<div class="comedor"><i class="pue">Puerta</i><i class="coc">Cocina</i><div class="sillas">${[0, 1, 2, 3].map(si).join('')}</div><div class="mantel">${[0, 1, 2, 3].map(i => S.img(['v_pizza', 'cocina', 'v_tetera', 'granja'][i], 24)).join('')}</div><div class="sillas">${[4, 5, 6, 7].map(si).join('')}</div></div>
      <p class="texto">${sel >= 0 ? `Toca a otra persona para cambiarla con ${R.nomC(M.s[sel])}.` : 'Toca a dos personas para cambiarlas de sitio.'}</p>
      <ul class="manias">${M.w.map((w, i) => `<li data-k="w${i}" class="${R.okC(w, M.s) ? 'bien' : ''} ${sel >= 0 && w[0] === M.s[sel] ? 'suya' : ''}">${img(w[0], 24)}<span><b>${may(R.nomC(w[0]))}:</b> ${(t => t[0].toLowerCase() + t.slice(1))(R.textoC(w))}</span></li>`).join('')}</ul>
      ${bot('cenV', n === 8 ? 'Servir. Están todos contentos' : `Servir con ${n} de 8 contentos`, n > 2, null, 'Ventas ×' + num(1 + n * n / 32, 2) + ' durante 10 minutos' + (n === 8 ? ' y código +5 % para siempre' : ''), n === 8 ? 'prim' : '')}`; }
    else h = `${ulC ? `<p class="texto">${ulC}</p>` : ''}${c.fin > E.t ? `<p class="texto">Sobremesa: ventas ×${num(c.ex, 2)} durante ${dur(c.fin - E.t)}.</p>` : ''}${bot('cenA', esp > 0 ? 'Fregando los platos: ' + dur(esp) : 'Convocar una cena', esp <= 0, null, null, 'prim')}`;
    return carta('cena', S.img('cena', 54), 'Cena de empresa', `Ocho personas, una mesa y muchas manías. Cenas perfectas: ${c.p}, código ×${num(R.multCena(), 2)}.`, h); }
  return { lista: [{ id: 'cena', n: 'Cena', ic: 'cena', hay: () => R.hayCena(), av: E => !E.cena.m && R.esperaCena() <= 0 && E.cena.n < 1, h: cena }],
    acciones: { cenA() { sel = -1; ulC = ''; R.poneMesa() ? SONIDO.fx('aviso') : no(); }, cenS(i) { i = +i; if (sel < 0) { sel = i; return SONIDO.fx('tecla'); } if (sel === i) { sel = -1; return SONIDO.fx('tecla'); } const a = R.contentos(); R.cambiaC(sel, i); sel = -1; SONIDO.fx(R.contentos() === 8 ? 'logro' : R.contentos() > a ? 'compra' : 'tecla'); },
      cenV() { const o = R.sirveC(); if (!o) return no(); sel = -1; SONIDO.fx(o.per ? 'trofeo' : 'moneda'); ulC = o.per ? 'Nadie ha mirado el móvil. Han pedido otra ronda de croquetas.' : o.n > 5 ? 'Ha ido bien. Alguien ha hablado de política, pero poco.' : 'Dos se han ido antes del postre.'; if (o.per) brindis('Cena perfecta: código +5 % para siempre', 'cena', 'largo'); } } };
});
