// El huevo: vive suelto por encima de la interfaz y se incuba según dónde se apoye. De cada sitio sale una cosa
(() => {
  const m = MOTOR, { avisar, az, D } = m.kit, R = RARO, E = () => m.E, Q = () => E().egg;
  // sitio: nombre, lo normal, lo raro
  R.NIDEG = { codigo: ['el botón de escribir', 'tecla', 'coma'], juego: ['un juego a medias', 'cajita', 'bugi'], ias: ['las IAs', 'roboti', 'manita'], raro: ['lo raro', 'ojete', 'pulpo'], papeles: ['los papeles', 'grapi', 'tique'], noticias: ['las noticias', 'titular', 'rumor'], suelo: ['el suelo', 'frito', 'frito'] };
  R.BICEG = { tecla: ['Tecla suelta', 'Solo sabe decir una letra, pero la dice con ganas.', 'prod'], coma: ['Punto y coma', 'Nadie sabe cuándo usarlo. Él tampoco.', 'prod'], cajita: ['Cajita de juego', 'Viene sin juego dentro. Lo pone detrás, en pequeño.', 'venta'], bugi: ['Bug de buena familia', 'Rompe las cosas con mucha educación.', 'venta'], roboti: ['Robotito de cáscara', 'Cree que el huevo era él.', 'prod'], manita: ['Manita', 'Saluda con un dedo de más.', 'fans'], ojete: ['Ojo con patas', 'Parpadea por turnos. Solo hay un turno.', 'fans'], pulpo: ['Pulpo de oficina', 'Teclea ocho correos a la vez y todos dicen «adjunto».', 'prod'], grapi: ['Grapadora cría', 'Muerde flojo. De momento.', 'venta'], tique: ['Tique de compra', 'Quiere que lo devuelvas.', 'venta'], titular: ['Periódico andante', 'Se lee a sí mismo y se indigna.', 'fans'], rumor: ['Rumor', 'Crece si se lo cuentas a alguien.', 'fans'], frito: ['Huevo frito', 'Lo dejaste en el suelo. Está encantado.', 'fans'], tortilla: ['Tortilla con patas', 'De tanto golpe. Con cebolla, y no se discute.', 'venta'] };
  R.LISEG = Object.keys(R.BICEG); R.TOPEG = 4; R.GOLEG = 30; R.CANEG = 40;
  R.hayEg = () => E().st.juegos >= 240; R.metaEg = () => Math.min(600, 150 + Q().n * 25); R.tiposEg = () => Object.keys(Q().b).length;
  R.sacaEg = () => { const q = Q(); if (!R.hayEg() || q.a) return false; q.a = { c: 0, d: {}, g: 0, u: null, s: 0, id: Math.floor(az() * 5) }; return true; };
  // un mismo sitio calienta bien un rato y luego se queda frío: hay que moverlo
  R.ritmoEg = z => { const a = Q().a; return !a || !z ? 0 : z === 'suelo' ? 0.4 : a.u === z && a.s > R.CANEG ? 0.25 : 1; };
  R.nidoEg = (z, dt) => { const q = Q(), a = q.a; if (!a || !R.NIDEG[z] || q.o) return null; if (a.u !== z) { a.u = z; a.s = 0; } const k = R.ritmoEg(z) * dt; a.s += dt; a.c += k; a.d[z] = (a.d[z] || 0) + k; return a.c >= R.metaEg() ? nace() : null; };
  R.mimoEg = () => { const a = Q().a; if (!a) return false; a.c += 0.6; return true; };
  R.golpeEg = () => { const a = Q().a; if (!a) return 0; return ++a.g; };
  function nace() { const q = Q(), a = q.a, z = Object.keys(a.d).sort((x, y) => a.d[y] - a.d[x])[0], N = R.NIDEG[z], id = a.g >= R.GOLEG ? 'tortilla' : az() < (q.b[N[1]] ? 0.45 : 0.2) ? N[2] : N[1], nu = !q.b[id]; q.b[id] = (q.b[id] || 0) + 1; q.n++; q.a = null; if (nu && q.f.length < R.TOPEG) q.f.push(id); m.recalcular(); avisar('huevo', { id, nu }); return id; }
  R.sueltaEg = id => { const q = Q(), i = q.f.indexOf(id); if (i >= 0) q.f.splice(i, 1); else if (!q.b[id] || q.f.length >= R.TOPEG) return false; else q.f.push(id); m.recalcular(); return true; };
  R.fuerzaEg = id => 1.05 + 0.02 * Math.min(10, (Q().b[id] || 1) - 1);
  // un bicho suelto deja caer algo de vez en cuando
  R.dejaEg = () => { const v = D(E().media).mul(8); m.kit.ingresar(v); return v; };
  m.extra({ nueva: () => ({ egg: { a: null, b: {}, n: 0, f: [], o: false } }), efectos(ap) { const q = Q(); if (!q) return; const t = R.tiposEg(); if (t) ap(['prod', 1.03 ** t]); for (const id of q.f) ap([R.BICEG[id][2], R.fuerzaEg(id)]); } });
})();
