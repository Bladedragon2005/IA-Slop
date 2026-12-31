// Las rarezas se abren de una en una: cumplir la condición la pone en cola y entre una y otra pasan unos minutos
(() => {
  const m = MOTOR, { avisar } = m.kit, R = RARO, E = () => m.E, ESPERA = 210;
  // id del panel, función que dice si está abierta
  R.COLA = [['boton', 'hayBoton'], ['futuro', 'hayFuturo'], ['exped', 'hayExp'], ['huerto', 'hayHuerto'], ['cromos', 'hayCro'], ['grimorio', 'hayGrim'], ['conceptos', 'hayConceptos'], ['juicio', 'hayJuicio'], ['mascotas', 'hayMas'], ['paloma', 'hayPaloma'], ['oscuro', 'hayOsc'], ['dioses', 'hayDioses'], ['slop', 'haySlop'], ['fabrica', 'hayFab'], ['oficios', 'hayOfi'], ['giros', 'hayGiro'], ['cadena', 'hayCad'], ['retos', 'hayRetos'], ['chip', 'hayChip'], ['heroe', 'hayHeroe'], ['lunes', 'hayLunes'], ['desvan', 'hayGatos'], ['universo', 'hayUni'], ['vaca', 'hayVaca'], ['ialoca', 'hayMk'], ['radio', 'hayRad'], ['pesca', 'hayPes'], ['ascensor', 'hayAsc'], ['caza', 'hayCaz'], ['corcho', 'hayCor'], ['tobogan', 'hayTob']];
  const cond = {}; R.sinCola = false;
  for (const [id, f] of R.COLA) { const c = R[f]; cond[id] = c; R[f] = () => R.sinCola ? !!c() : !!E().ab[id]; }
  const sot = ['grimorio', 'cadena', 'oscuro', 'oficios', 'chip', 'heroe', 'lunes', 'vaca', 'desvan', 'universo', 'pesca', 'ascensor', 'caza', 'tobogan']; R.haySotano = () => R.COLA.some(([id, f]) => sot.includes(id) && R[f]());
  const abre = (id, callado) => { E().ab[id] = 1; m.recalcular(); if (!callado) avisar('abre', id); };
  m.extra({ nueva: () => ({ ab: {}, abT: 0, abOk: 0 }), tic() { const e = E(); if (R.sinCola || e.abT > e.t) return; e.abT = e.t + 2;
    if (!e.abOk) { e.abOk = 1; if (e.st.juegos > 200) { for (const [id] of R.COLA) if (cond[id]()) abre(id, true); return; } } // partidas de antes: no se les quita nada
    const n = R.COLA.find(([id]) => !e.ab[id] && cond[id]()); if (n) { abre(n[0]); e.abT = e.t + ESPERA; } } });

  // lo que miran los logros nuevos
  m.medir({ hilos: () => R.nHilos(), caza: e => e.caz.max, bolas: e => e.tob.s, sucesos: () => R.nSuc(), palabras: e => e.mk.n || e.mk.b ? R.palabras() : 0, estilos: e => Object.keys(e.rad.v).length, peces: () => R.nPez(), ascens: e => e.asc.rec, deleg: e => Object.values(e.dele).filter(Boolean).length, expedH: e => e.st.exped || 0, reliq: e => Object.keys(e.expe.rel).length, gatosv: e => e.jui.g, semillas: e => Object.keys(e.huerto.sem).length, frase: e => e.huerto.oro, palo: e => e.paloma.n, recu: e => e.recu, dios: e => e.altar.s.filter(Boolean).length, fab: e => Math.round(e.fab.r), retosn: e => Object.values(e.retos).reduce((a, b) => a + b, 0), giros: e => e.st.giros || 0, peleas: e => e.mas.k, masc: e => Object.keys(e.mas.l).length, cromos: e => Object.keys(e.cro.l).length, sombras: e => Object.keys(e.som).length, atajos: e => e.grim.n, rees: e => e.cad.r, ofi: () => R.totOf(), osc: e => e.osc.max, heroe: e => e.her.n, lunes: e => e.lun.s, desvan: e => e.gat.n, nave: e => e.gat.ed.nave || 0, uni: e => e.uni.tot, vaca: e => e.vac.n, chips: e => Object.values(e.chp.l).reduce((a, b) => a + b, 0), abiertas: e => R.COLA.filter(([id]) => e.ab[id]).length });
})();
