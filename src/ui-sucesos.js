// Álbum de sucesos y sus avisos
UIEXTRA.push(u => {
  const { num, eur, SONIDO, brindis, carta, pintar } = u, m = MOTOR, S = SPR, R = RARO;
  const premio = r => !r ? '' : r.c ? ' +' + eur(r.c) : r.id ? ' +' + num(r.id) + ' I+D' : ' ' + r.t;
  const album = E => carta('sucesos', S.img('pato', 54), 'Cosas que han pasado', `Has visto ${R.nSuc()} de ${R.SUC.length}. Código ×${num(R.multSuc(), 2)}: cada una suma un 4 %, y verlas todas, un 50 % más.`,
    `<div class="sucs">${R.SUC.map(s => { const n = E.suc.v[s.id]; return `<div data-k="${s.id}" class="${n ? 'si' : ''}">${S.img(n ? s.ic : 'ojo', 40)}<div><b>${n ? s.n : '???'}</b>${n > 1 ? ` <small class="inl">${n} veces</small>` : ''}<small>${n ? s.d : s.pista}</small></div></div>`; }).join('')}</div>`);
  const mira = () => { const a = m.E.suc.a; if (a && R.SU[a.id].quieto && m.E.t - a.t0 > 1.8 && m.E.t - a.t0 < 10.5) { R.tocaSuc(); pintar(); } };
  addEventListener('pointerdown', mira, true); addEventListener('keydown', e => { if (!e.repeat) mira(); }, true);
  return { lista: [{ id: 'sucesos', n: 'Sucesos', ic: 'pato', hay: E => Object.keys(E.suc.x).length > 0, h: album }], acciones: {},
    evento(t, d) { if (t === 'suceso') { SONIDO.fx(d === 'gato' ? 'miau' : d === 'patos' ? 'cua' : d === 'ovni' ? 'ovni' : d === 'fantasma' ? 'uuu' : 'aviso'); } if (t === 'sucesofin' && d.t) { if (!d.ok && d.id === 'piano') SONIDO.fx('plonc'); else if (d.ok) SONIDO.fx(d.nuevo ? 'logro' : 'moneda'); else SONIDO.fx('baja'); brindis(d.t + premio(d.r), R.SU[d.id].ic, 'largo'); } } };
});
