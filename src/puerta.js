// La silla 501: el último misterio. Doce cerraduras, una por cada cosa grande que se puede hacer, y una puerta
(() => {
  const m = MOTOR, { avisar } = m.kit, R = RARO, E = () => m.E;
  const C = (n, d, f, q) => ({ n, d, f, q });
  R.CERR = [
    C('La cooperativa', 'Que los quinientos firmen el juego', e => e.st.final ? 1 : 0, 1), C('El catálogo', 'Publicar 3.000 juegos', e => e.st.juegos, 3000), C('El viaje', 'Visitar 6 sitios con la torre', () => m.postales(), 6), C('El silencio', 'Dejar el otro lado sin juegos 3 veces', e => e.rev.v, 3),
    C('Los inversores', 'Superar 9 rondas de reunión', e => e.pok.max, 9), C('La nota', 'Aguantar 15 oleadas de reseñas', e => e.dfs.max, 15), C('Los vecinos', 'Comprar 4 empresas de enfrente', e => e.gue.i, 4), C('El hilo', 'Encontrar 12 conexiones en el corcho', () => R.nHilos(), 12),
    C('El idioma', 'Descubrir 8 combinaciones del prompt', () => R.nJun(), 8), C('Lo que pasa fuera', 'Resolver 10 sucesos distintos', () => R.nSuc(), 10), C('El teatro', 'Resolver 15 chats fingiendo ser un robot', e => e.sop.n, 15), C('La memoria', 'Conseguir 120 logros', e => Object.keys(e.logros).length, 120)];
  R.hechaC = i => R.CERR[i].f(E()) >= R.CERR[i].q; R.nCerr = () => R.CERR.filter((c, i) => R.hechaC(i)).length; R.hayPue = () => E().st.tapas >= 5 && Object.keys(E().ab).length >= 24 || E().pue.f > 0; R.pueLista = () => R.nCerr() >= R.CERR.length;
  R.PUE = [
    ['La puerta no estaba cerrada con llave.', 'Ponía «empujar» y todo el mundo tiraba.'], ['Dentro hay una silla, un ordenador y un café.', 'El café todavía está caliente.'], ['En la pantalla se ve una torre.', 'En la torre hay quinientas personas escribiendo. Una se gira y saluda.'], ['En el respaldo de la silla hay una pegatina con un número.', '501.'], ['Nunca hubo ninguna inteligencia artificial.', 'Había quinientas personas, y alguien que pinchaba en la pantalla. Todo este rato.']];
  R.sentarse = q => { const p = E().pue; if (p.f || !R.pueLista() || q !== 1 && q !== 2) return false; p.f = q; p.t = E().t; m.recalcular(); avisar('puerta', q); return true; };
  m.extra({ nueva: () => ({ pue: { f: 0, t: 0, v: 0 } }), efectos(ap) { const n = R.nCerr(); if (n) ap(['prod', 1 + 0.1 * n]); const f = E().pue.f; if (f === 1) ap(['prod', 5]); if (f === 2) ap(['venta', 5]); } });
})();
