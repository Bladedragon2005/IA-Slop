// El telescopio al revés: quince tamaños, del quark a la partida de otra persona, que empieza en un quark
(() => {
  const m = MOTOR, { az, avisar } = m.kit, R = RARO, E = () => m.E, Z = () => E().zoo, N = 15, TOPE = 12;
  // nombre, medida, lo que mejora y dos cosas que se descubren mirando (nivel 1 y nivel 3)
  R.ESCZ = [
    ['Un quark', '0,000000000000000001 m', 'prod', 'Es encantador. Es su nombre técnico, no un cumplido.', 'Lleva una tarjeta de visita más pequeña que él.'],
    ['Un átomo de silicio', '0,0000000002 m', 'idmul', 'Está casi vacío. Como la hoja de ruta.', 'Uno de los electrones está de baja.'],
    ['Un transistor', '0,000000005 m', 'prod', 'Dice que sí o que no. Nunca «depende».', 'Alguien ha grabado «Asha estuvo aquí».'],
    ['Un píxel', '0,0002 m', 'venta', 'Rojo, verde y azul. El resto es confianza.', 'El azul gana más que los otros dos.'],
    ['El cursor', '0,005 m', 'fans', 'Lleva veinte años señalando y nadie le ha dado las gracias.', 'Cuando no miras, apunta a otra ventana.'],
    ['Tu taza', '0,1 m', 'prod', 'Pone «Mejor CEO del mundo». La compraste tú.', 'Dentro hay café de tres pivotes atrás.'],
    ['La mesa', '1 m', 'idmul', 'Hay una hoja de cálculo abierta por si pasa la jefa.', 'Debajo hay un chicle con contrato fijo.'],
    ['La planta 0', '20 m', 'prod', 'Quinientas personas haciendo de una.', 'Desde aquí arriba, sus mesas dibujan un «hola».'],
    ['La torre', '100 m', 'venta', 'Vista de lejos parece un gráfico que sube.', 'La sombra de la torre no coincide con la torre.'],
    ['La ciudad', '10 km', 'fans', 'Todas las calles llevan a una oficina de Humo.ai cerrada.', 'El parque es el único sitio sin suscripción.'],
    ['El planeta', '12.700 km', 'venta', 'Se ve la torre desde aquí. Y la factura de la luz.', 'Hay un continente con forma de botón de «Aceptar».'],
    ['El sistema solar', '9.000 millones de km', 'idmul', 'Un planeta ha pedido que lo saquen de la lista de correo.', 'El Sol también es un modelo entrenado con hidrógeno.'],
    ['La galaxia', '100.000 años luz', 'fans', 'Gira despacio, como la rueda de carga.', 'En un brazo pone «versión 0.9 beta».'],
    ['El universo', '93.000 millones de años luz', 'idmul', 'Está hecho de hilos. Nadie los ha unido en el corcho.', 'El borde es de plástico y tiene rebaba.'],
    ['La partida de otra persona', '30 cm', null, 'El universo cabe en su monitor. También juega a esto y te lleva ventaja.', 'En su mesa hay un quark. Es encantador.']];
  R.hayZo = () => E().st.juegos >= 260 && E().st.pivotes >= 2; R.nivZo = i => Z().n[i] || 0; R.topeZo = () => { let i = 0; while (i < N - 1 && R.nivZo(i)) i++; return i; }; R.TOPZ = TOPE;
  R.durZo = i => 9 * Math.pow(1.5, R.nivZo(i)) * (1 + i * 0.05); R.ritZo = () => Math.pow(1.4, Z().vu); R.fracZo = i => Math.min(1, (Z().t[i] || 0) / R.durZo(i));
  R.vaZo = i => { i = Math.max(0, Math.min(R.topeZo(), Math.round(i))); if (!Number.isFinite(i) || i === Z().i) return false; Z().i = i; return true; };
  R.sumaZo = k => R.ESCZ.reduce((a, z, i) => a + (z[2] === k || !z[2] ? R.nivZo(i) : 0), 0); R.multZo = k => (1 + 0.05 * R.sumaZo(k)) * Math.pow(1.2, Z().vu);
  const sube = (i, s) => { if (R.nivZo(i) >= TOPE) return; Z().t[i] = (Z().t[i] || 0) + s; let n = 0; while (Z().t[i] >= R.durZo(i) && R.nivZo(i) < TOPE && n++ < 9) { Z().t[i] -= R.durZo(i); Z().n[i] = R.nivZo(i) + 1; m.recalcular(); if (n < 2) avisar('escala', i); } if (R.nivZo(i) >= TOPE) Z().t[i] = 0; };
  const mira = dt => { const s = dt * R.ritZo(), to = R.topeZo(); for (let i = 0; i <= to; i++) sube(i, i === Z().i ? s : s * 0.08); };
  // dar la vuelta: la última escala contiene la primera
  R.puedeZo = () => Array.from({ length: N }, (_, i) => R.nivZo(i)).every(n => n >= 3); R.vueltaZo = () => { if (!R.puedeZo()) return false; Z().n = {}; Z().t = {}; Z().i = 0; Z().vu++; m.recalcular(); return true; };
  const d = { id: 'escala', n: 'Que mire quien lleva gafas de culo de vaso', de: 'niveles', uso: () => R.sumaZo('x') + Object.values(Z().n).reduce((a, b) => a + b, 0) + Z().vu * 45, meta: 30, haz: () => { if (R.vueltaZo()) return; let b = 0; for (let i = 0; i <= R.topeZo(); i++) if (R.nivZo(i) < R.nivZo(b)) b = i; Z().i = b; } }; R.DELEGA.push(d); R.DEL[d.id] = d;
  m.extra({ nueva: () => ({ zoo: { n: {}, t: {}, i: 0, vu: 0 } }), tic(dt) { if (E().ab.escala || R.sinCola && R.hayZo()) mira(dt); }, fuera(s) { if (E().ab.escala) mira(Math.min(s, 28800) * 0.5); }, efectos(ap) { if (!Z().vu && !R.nivZo(0)) return; for (const k of ['prod', 'venta', 'fans', 'idmul']) ap([k, R.multZo(k)]); } });
})();
