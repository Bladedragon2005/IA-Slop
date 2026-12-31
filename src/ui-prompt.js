// Panel del prompt maestro
UIEXTRA.push(u => {
  const { dur, SONIDO, no, brindis, carta, bot } = u, m = MOTOR, S = SPR, R = RARO; let bo = null, ds = null;
  function panel(E) { const P = E.prm; if (!bo || ds !== E) { bo = P.l.slice(); ds = E; } const l = bo, c = R.costePrm(l), T = R.tokens(), w = R.esperaPrm(), ig = l.length === P.l.length && l.every(q => P.l.includes(q)), ju = R.juntos(l).filter(i => P.v[i]), n = R.nTrozos();
    return carta('prompt', S.img('teclado', 54), 'El prompt maestro', `Es lo que leen los quinientos antes de cada juego. Algunas frases juntas hacen algo más: llevas ${R.nJun()} de ${R.JUNTOS.length} descubiertas.`,
      `<p class="frase">${R.frase(l)}<i></i></p><div class="fila"><small>Gastas ${c} de ${T} tokens</small><small>${ig ? P.l.length ? 'Es el que están usando' : 'Sin prompt todavía' : 'Sin enviar'}</small></div><div class="toks">${Array.from({ length: T }, (_, i) => `<i class="${i < c ? 'si' : ''}"></i>`).join('')}</div>${ju.map(i => `<p class="junto ${R.JUNTOS[i].mal ? 'mal' : ''}"><b>${R.JUNTOS[i].n}</b> ${R.JUNTOS[i].d}</p>`).join('')}
      ${bot('mandaPr', w > 0 ? 'Lo están leyendo: ' + dur(w) : 'Enviar', !ig && w <= 0 && c <= T, null, null, 'prim')}<div class="fila tres">${[0, 1, 2].map(i => bot('memoPr', P.g[i] ? 'Usar ' + 'ABC'[i] : 'Guardar ' + 'ABC'[i], true, i, P.g[i] ? R.frase(P.g[i]) + ' Con Mayús lo cambias por el actual.' : 'Guarda esta frase')).join('')}</div>
      <div class="trozos">${R.TROZOS.slice(0, n).map(t => { const on = l.includes(t.id); return `<button data-k="${t.id}" data-a="trozo" data-v="${t.id}" class="${on ? 'si' : ''}" ${on || c + t.c <= T ? '' : 'disabled'}><b>${t.n}</b><em>${t.c}</em><small>${t.d}</small></button>`; }).join('')}</div>${n < R.TROZOS.length ? `<small>La siguiente frase, al publicar ${(n - 7) * 45} juegos.</small>` : ''}
      ${R.nJun() ? `<h3>Combinaciones</h3><div class="actas">${R.JUNTOS.map((q, i) => P.v[i] ? `<p><b>${q.n}</b> (${q.l.map(id => R.TZ[id].n).join(' + ')}): ${q.d}. ${q.x}</p>` : '').join('')}</div>` : ''}`); }
  return {
    lista: [{ id: 'prompt', n: 'Prompt', ic: 'teclado', hay: () => R.hayPrm(), av: E => !E.prm.l.length, h: panel }],
    acciones: { trozo(v) { const i = bo.indexOf(v); if (i >= 0) bo.splice(i, 1); else if (R.costePrm(bo) + R.TZ[v].c <= R.tokens()) bo.push(v); else return no(); SONIDO.fx('tecla'); }, mandaPr() { R.mandarPrm(bo) ? SONIDO.fx('mejora') : no(); }, memoPr(v, e) { const g = m.E.prm.g; if (g[v] && !(e && e.shiftKey)) { bo = g[v].slice(); SONIDO.fx('tecla'); } else { R.guardaPrm(+v, bo); SONIDO.fx('compra'); } } },
    evento(t, d) { if (t === 'prompt') d.nu.forEach(i => { const q = R.JUNTOS[i]; brindis(`${q.mal ? 'Contradicción' : 'Combinación'}: ${q.n}. ${q.x}`, 'teclado', 'largo'); }); }
  };
});
