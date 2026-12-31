// Las reglas de los cuatro sitios más lejanos: la nevera, el cuadro, el sueño y la Luna de queso
(() => {
  const m = MOTOR, { az } = m.kit, R = RARO, E = () => m.E, V = () => E().vj, en = id => E().lugar === id && !E().viaje;
  R.SUENOS = [['Sueña que vuela: código ×6', ['prod', 6]], ['Sueña que nada: fans ×15', ['fans', 15]], ['Sueña que le aplauden: ventas ×5', ['venta', 5]], ['Sueña que lo entiende todo: I+D ×6', ['idmul', 6]], ['Sueña con rebajas: las IAs, a mitad de precio', ['precio', 0.5]]];
  R.suenoI = () => V().s; R.neveraAb = () => !R.foto && en('nevera') ? V().t >= 30 : true;
  R.museo = j => { const f = j.nota >= 85 ? 8 : 0.25; j.tot = j.tot.mul(f); j.resto = j.resto.mul(f); if (f > 1) m.sella('cuadro', 1); };
  R.infoLugar = id => { const v = V(); return id === 'nevera' ? v.t >= 30 ? `¡Puerta abierta! ${Math.ceil(40 - v.t)} s` : `A oscuras. Abren en ${Math.ceil(30 - v.t)} s` : id === 'sueno' ? `${R.SUENOS[v.s][0]}. ${Math.max(0, Math.ceil(45 - v.t))} s` : id === 'queso' ? `Hype flotando: ${Math.round(E().hype)}` : ''; };
  m.extra({ nueva: () => ({ vj: { t: 0, s: 0, h: 0, c: 0, l: null } }),
    efectos(ap) { if (en('nevera')) ap(['prod', V().t >= 30 ? 8 : 0.5]); if (en('sueno')) ap(R.SUENOS[V().s][1]); },
    publicar(j) { if (en('cuadro')) { R.museo(j); if (E().hist[0]) E().hist[0].tot = j.tot; } },
    tic(dt) { const v = V(), e = E(), l = e.viaje ? null : e.lugar; if (v.l !== l) { v.l = l; v.t = 0; v.h = e.hype; v.c = e.st.campanas; m.recalcular(); }
      if (l === 'nevera') { const a = v.t >= 30; v.t += dt; if (!a && v.t >= 30) { m.recalcular(); m.kit.avisar('nevera', 1); } if (v.t >= 40) { v.t = 0; m.sella('nevera', 1); m.recalcular(); } }
      if (l === 'sueno' && (v.t += dt) >= 45) { v.t = 0; v.s = (v.s + 1 + Math.floor(az() * (R.SUENOS.length - 1))) % R.SUENOS.length; m.sella('sueno', 1); m.recalcular(); m.kit.avisar('sueno', v.s); }
      if (l === 'queso') { v.h = Math.max(v.h, e.hype); e.hype = v.h; if (e.st.campanas > v.c) { m.sella('queso', e.st.campanas - v.c); v.c = e.st.campanas; } } } });
})();
