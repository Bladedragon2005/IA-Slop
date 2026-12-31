// Las gafas raras: ocho pares que cambian cómo se ve la torre y dejan ver a quien se esconde en ella
(() => {
  const m = MOTOR, { az, avisar } = m.kit, R = RARO, E = () => m.E, G = () => E().len, NO = {};
  // id, nombre, qué se ve, efecto al llevarlas puestas, bicho (sprite) y sus tres escondites: abajo, en medio y arriba
  const L = R.LENTES = [
    ['bolsillo', 'Gafas de bolsillo', 'Cuatro tonos de verde y pilas aparte.', ['prod', 1.15, 'código'], 'bicho0', ['Pixelio, en paro desde 1991', 'Pixelia, que nunca llegó a color', 'Pixelón, el jefe final sin juego']],
    ['tres', 'Gafas de cartón 3D', 'Todo en relieve. Incluido el dolor de cabeza.', ['venta', 1.15, 'ventas'], 'bicho1', ['Una palomita de 2009', 'Un tiburón que solo sale en 3D', 'La butaca de quien se fue a mitad']],
    ['calor', 'Gafas de calor', 'Lo que quema se ve rojo. Los servidores, blancos.', ['bugs', 0.85, 'bugs'], 'bicho2', ['Café olvidado a 90 grados', 'Portátil encima de una manta', 'La polémica de la semana']],
    ['rayos', 'Gafas de rayos X', 'Las paredes no mienten: por dentro hay cartón.', ['idmul', 1.15, 'I+D'], 'bicho3', ['El esqueleto de la primera demo', 'El esqueleto del plan de negocio', 'El esqueleto del armario (es del armario)']],
    ['letras', 'Gafas de terminal', 'La torre, escrita. Así la ve tu IA.', ['prod', 1.2, 'código'], 'bicho4', ['Un punto y coma fugado', 'La llave que faltaba por cerrar', 'Un comentario que dice «no tocar»']],
    ['mosca', 'Gafas de mosca', 'Nueve torres. Nueve alquileres.', ['clic', 1.3, 'clics'], 'bicho5', ['Mosca con tarjeta de visita', 'Mosca que pide teletrabajo', 'Mosca que ya estaba en la sopa']],
    ['espejo', 'Gafas de espejo', 'La mitad izquierda, dos veces. Sale más barato.', ['fans', 1.2, 'fans'], 'bicho6', ['Tu reflejo, que ficha antes que tú', 'El reflejo que pide otro sueldo', 'El reflejo sin nadie delante']],
    ['verdad', 'Gafas de la verdad', 'En blanco y negro, con lo que quiere decir cada cartel.', ['venta', 1.25, 'ventas'], 'bicho7', ['Inversor sin disfraz', 'Gurú sin filtro', 'Presidente de Humo.ai, de cartón']]];
  const por = Object.fromEntries(L.map(l => [l[0], l])), n3 = i => [0, 1, 2].filter(n => G().s[i * 3 + n]).length;
  R.hayLen = () => E().st.juegos >= 130 && E().st.pivotes >= 1; R.nLen = () => Object.keys(G().s).length; R.enteraLen = i => n3(i) === 3; R.cuantosLen = n3;
  R.tieneLen = i => R.nLen() >= i * 2; R.puestas = () => R.hayLen() ? G().p : null; // la primera es gratis; cada dos hallazgos, otro par
  R.poneLen = id => { const i = L.findIndex(l => l[0] === id); if (id && (i < 0 || !R.tieneLen(i))) return false; G().p = id && G().p !== id ? id : null; m.recalcular(); return true; };
  R.giraLen = () => { const t = L.filter((l, i) => R.tieneLen(i)).map(l => l[0]), i = t.indexOf(G().p); G().p = i + 1 < t.length ? t[i + 1] : null; m.recalcular(); return G().p; };
  R.multLen = () => Math.pow(1.03, R.nLen()); const listas = () => L.filter((l, i) => R.enteraLen(i)).length; R.enterasLen = listas;
  // quién se esconde con las gafas puestas: planta (0 a 1 de la altura) y vaivén
  R.ocultos = t => { const i = L.findIndex(l => l[0] === R.puestas()); if (i < 0) return []; return [0, 1, 2].filter(n => !G().s[i * 3 + n]).map(n => ({ k: i * 3 + n, ic: L[i][4], f: [0, 0.5, 1][n], x: 0.5 + Math.sin(t * 0.35 + n * 2 + i) * 0.38, ve: (t + n * 2.3 + i) % 7 < 5 })); };
  R.pillaLen = k => { if (!(k >= 0 && k < L.length * 3) || G().s[k]) return null; G().s[k] = 1; const q = L[Math.floor(k / 3)], id = Math.max(5, E().mediaId * 90), n = R.nLen(), nu = n % 2 === 0 && n / 2 < L.length ? L[n / 2] : null; E().id += id; m.recalcular(); return { n: q[5][k % 3], id, nu, en: n3(Math.floor(k / 3)) === 3 }; };
  const d = { id: 'lentes', n: 'Que mire quien tiene buena vista', de: 'escondidos', uso: () => R.nLen(), meta: 8, haz: () => { const l = []; L.forEach((q, i) => { if (R.tieneLen(i)) for (let n = 0; n < 3; n++) if (!G().s[i * 3 + n]) l.push(i * 3 + n); }); if (l.length) R.pillaLen(l[Math.floor(az() * l.length)]); } }; R.DELEGA.push(d); R.DEL[d.id] = d;
  m.extra({ nueva: () => ({ len: { p: null, s: {} } }), efectos(ap) { if (!R.nLen() && !G().p) return; const x = R.multLen() * Math.pow(1.05, listas()); ap(['prod', x]); ap(['idmul', x]); const l = por[R.puestas()]; if (l) ap([l[3][0], l[3][1]]); } });
})();
