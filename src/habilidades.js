// El cerebro del fundador: más de cien nodos en cinco ramas. Cada rama se abre en dos brazos y solo se puede llegar al final de uno
(() => {
  const RAMAS = [
    { id: 'humo', n: 'Humo', c: '#ff9ecf', ic: 'megafono', ef: [['venta', 1.08], ['hype', 1.12], ['fans', 1.12]],
      nom: ['Prometer', 'Prometer más', 'Tráiler sin juego', 'Logo antes que producto', 'Hilo de 40 tuits', 'Demo guiada', 'Sala de prensa hinchable', 'Fecha provisional', 'Fecha provisional 2', 'Mundo abierto (cerrado)', 'Captura retocada', 'Entrevista a ti mismo', 'Hoja de ruta circular', 'Edición de coleccionista', 'Caja vacía premium', 'Aplausos grabados'],
      not: [['Reserva anticipada de la secuela', 'Aún no hay primera parte.', ['venta', 1.45]], ['Fábrica de rumores', 'Todos los rumores los empieza Paqui, de contabilidad.', ['hype', 2]]],
      cla: [['Vender humo', 'Cobras al empezar cada juego, antes de hacerlo. Luego vende un 15 % menos.', 'humo'], ['Todo es un tráiler', 'El hype nunca baja de 40. A cambio, 8 menos de nota.', 'trailer', ['nota', -8]]] },
    { id: 'arte', n: 'Artesanía', c: '#ffe27a', ic: 'estrella', ef: [['nota', 1], ['venta', 1.07], ['idmul', 1.1]],
      nom: ['Mirar el píxel', 'Mover el píxel', 'Devolver el píxel', 'Paleta de un solo color', 'Música hecha con la boca', 'Botón que da gusto', 'Hierba que se mueve', 'Final alternativo', 'Perro acariciable', 'Pescar porque sí', 'Dos perros acariciables', 'Libro de arte', 'Banda sonora en vinilo', 'Créditos con chistes', 'Nivel del agua que no da rabia', 'Silencio dramático'],
      not: [['Doce años de desarrollo', 'Once han sido el menú.', ['nota', 6]], ['Premio en un festival', 'Lo ha visto un señor. Ha llorado.', ['idmul', 1.6]]],
      cla: [['Un juego cada vez', 'Te quedas con un solo equipo, pero cada juego vende ×6.', 'uno'], ['Perfeccionista', 'Con 80 de nota o más, los juegos venden ×2,5. Con menos, venden la quinta parte.', 'perfecto']] },
    { id: 'bugs', n: 'Bugs', c: '#9cf07a', ic: 'bug', ef: [['prod', 1.07], ['clic', 1.6], ['prod', 1.07]],
      nom: ['Funciona en mi máquina', 'Apagar y encender', 'Comentar el error', 'Borrar el aviso', 'Variable llamada x2', 'Variable llamada x2_final', 'Bucle infinito pequeño', 'Punto y coma de más', 'Memoria con agujeros', 'Paréntesis suelto', 'Parche del parche', 'Suelo que se atraviesa', 'Caballo en el tejado', 'Personaje sin cara', 'Pantalla azul celeste', 'Error 404: error'],
      not: [['Los bugs se organizan', 'Tienen delegada. Es razonable.', ['prod', 1.4]], ['Depurar con linterna', 'A veces hay que mirar debajo del código.', ['bugs', 0.5]]],
      cla: [['Es una característica', 'Los bugs ya no quitan nota: cada uno suma un 6 % de ventas. Salen el doble.', 'carac', ['bugs', 2]], ['Criadero', 'Cada bug que aplastas suelta 4 segundos de ingresos.', 'criadero']] },
    { id: 'gente', n: 'Los 500', c: '#ffb35a', ic: 'propia', ef: [['ia', 'propia', 1.3], ['prod', 1.06], ['precio', 0.98]],
      nom: ['Aprenderse 500 nombres', 'Una ventana', 'Otra ventana', 'Sillas con respaldo', 'Comedor', 'Turno de siesta', 'Autobús propio', 'Karaoke de los viernes', 'Biblioteca de manuales', 'Guardería', 'Té de las cinco', 'Té de las cinco y diez', 'Foto de grupo', 'Foto de grupo sin ojos cerrados', 'Taquillas', 'Fiesta de los 500'],
      not: [['La nómina llega el día uno', 'Rinden muchísimo. Nadie se explica cómo.', ['prod', 1.4]], ['Descuento de grupo', 'Al ser 500, en todas partes les hacen precio.', ['precio', 0.82]]],
      cla: [['Sindicato', 'La IA Propia™ rinde un 5 % más por cada unidad de cualquier IA que tengas.', 'sindicato'], ['Liga de críquet', 'Cada 90 segundos hay partido: el código va ×3 durante 20. Nadie ajeno entiende el marcador.', 'criquet']] },
    { id: 'caos', n: 'Caos', c: '#c9a0ff', ic: 'slop', ef: null,
      nom: ['¿?', 'Quizá', 'No', 'Sí, pero', 'Martes', 'Una llave sin puerta', 'Ruido detrás del armario', 'Siete', 'Palabra que no recuerdas', 'Un señor', 'El mismo señor', 'Botón pintado', 'Agua seca', 'Sombra que llega antes', 'Medio plan', 'La otra mitad del plan'],
      not: [['Preguntarle al suelo', 'Ha contestado que sí.', ['venta', 1.5]], ['Decidir con dados', 'Los dados son tuyos y están trucados.', ['prod', 1.45]]],
      cla: [['Ruleta', 'Cada minuto, el código se multiplica por algo entre ×0,5 y ×6. No se sabe por qué.', 'ruleta'], ['No mires', 'Todas las IAs cuestan un 45 % menos, pero no te dicen el precio.', 'ciego', ['precio', 0.55]]] }
  ];
  const N = [{ id: 'centro', r: null, t: 'centro', n: 'La idea', d: 'Hacer juegos con IA. Ya está. Esa era la idea.', ef: ['prod', 1.1], x: 0, y: 0, v: [] }], K = {}; K.centro = N[0];
  const pon = (id, r, t, n, d, ef, ang, rad, v, ex) => { const q = Object.assign({ id, r, t, n, d, ef, x: Math.round(Math.cos(ang) * rad), y: Math.round(Math.sin(ang) * rad), v: [] }, ex); N.push(q); K[id] = q; for (const a of v) une(id, a); return q; };
  const une = (a, b) => { K[a].v.push(b); K[b].v.push(a); };
  const CAOS = [['venta', 1.12], ['prod', 1.1], ['nota', 2], ['fans', 1.4], ['venta', 0.96], ['prod', 1.18], ['idmul', 1.25], ['hype', 1.3], ['precio', 0.94], ['prod', 0.97], ['venta', 1.2], ['clic', 3], ['bugs', 0.8], ['fans', 0.9], ['idmul', 1.3], ['prod', 1.2]];
  RAMAS.forEach((r, k) => {
    const A = -Math.PI / 2 + k * Math.PI * 2 / 5, ef = i => r.ef ? r.ef[i % 3] : CAOS[i], id = i => r.id + i; let i = 0; const s = (ang, rad, v) => { const q = pon(id(i), r.id, 'peq', r.nom[i], '', ef(i), ang, rad, v); i++; return q.id; };
    let u = 'centro'; for (let j = 0; j < 4; j++) u = s(A + (j % 2 ? 0.07 : -0.07) * (j > 0), 84 + j * 62, [u]); const tronco = u;
    [-1, 1].forEach((l, b) => { let p = tronco; for (let j = 0; j < 3; j++) p = s(A + l * (0.15 + j * 0.1), 330 + j * 52, [p]); pon(r.id + 'N' + b, r.id, 'not', r.not[b][0], r.not[b][1], r.not[b][2], A + l * 0.38, 512, [p]); p = r.id + 'N' + b; for (let j = 0; j < 3; j++) p = s(A + l * (0.33 - j * 0.07), 570 + j * 48, [p]); const c = r.cla[b]; pon(r.id + 'C' + b, r.id, 'cla', c[0], c[1], c[3] || null, A + l * 0.17, 735, [p], { k: c[2], otro: r.id + 'C' + (1 - b) }); });
  });
  // puentes entre ramas vecinas
  const PU = [['Vender arte', ['venta', 1.12]], ['Marco dorado', ['fans', 1.2]], ['Píxel fuera de sitio', ['nota', 2]], ['Lupa', ['idmul', 1.15]], ['Bug con contrato', ['prod', 1.1]], ['Mesa coja', ['prod', 1.1]], ['Cumpleaños de alguien', ['ia', 'propia', 1.6]], ['Tarta de origen incierto', ['prod', 1.12]], ['Rumor verdadero', ['venta', 1.12]], ['Profecía con erratas', ['hype', 1.4]]];
  RAMAS.forEach((r, k) => { const s = RAMAS[(k + 1) % 5], A = -Math.PI / 2 + (k + 0.5) * Math.PI * 2 / 5; for (let j = 0; j < 2; j++) pon('p' + (k * 2 + j), null, 'peq', PU[k * 2 + j][0], '', PU[k * 2 + j][1], A + (j ? 0.11 : -0.11), 470, []); une('p' + k * 2, 'p' + (k * 2 + 1)); une('p' + k * 2, r.id + 'N1'); une('p' + (k * 2 + 1), s.id + 'N0'); });
  DATOS.habRamas = RAMAS; DATOS.habilidades = N;
})();
