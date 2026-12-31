// Carga el motor en Node, sin navegador, para simular y probar.
const vm = require('vm'), fs = require('fs'), p = require('path');
module.exports = function (semilla) {
  const ctx = { console, Decimal: require('break_infinity.js'), Date, Math, module: undefined }; ctx.Decimal = ctx.Decimal.default || ctx.Decimal;
  vm.createContext(ctx);
  for (const f of ['datos.js', 'habilidades.js', 'motor.js', 'raro.js', 'raro2.js', 'raro3.js', 'raro4.js', 'sotano.js', 'sotano2.js', 'oficina.js', 'sucesos.js', 'taller.js', 'ocio.js', 'quinta.js', 'guerra.js', 'sexta.js', 'septima.js', 'prompt.js', 'reves.js', 'octava.js', 'puerta.js', 'novena.js', 'decima.js', 'viajes.js', 'cena.js', 'pasillo.js', 'pais.js', 'liga.js', 'arma.js', 'robo.js', 'sillas.js', 'tele.js', 'arena.js', 'jefa.js', 'quien.js', 'consola.js', 'pinball.js', 'trastero.js', 'tubos.js', 'palmares.js', 'cielo.js', 'golf.js', 'lentes.js', 'pila.js', 'escala.js', 'uvas.js', 'impresora.js', 'calidad.js', 'reactor.js', 'novela.js', 'becario.js', 'horda.js', 'fotos.js', 'hotel.js', 'fachada.js', 'dibujo.js', 'inversion.js', 'alquimia.js', 'porteria.js', 'bucle.js', 'evacua.js', 'oficio2.js', 'ajedrez.js', 'concurso.js', 'motin.js', 'comic.js', 'llamada.js', 'taper.js', 'conga.js', 'hoyo.js', 'poker.js', 'tactica.js', 'cascara.js', 'portal.js', 'cabalgata.js', 'bola.js', 'normas.js', 'paquete.js', 'vecinas.js', 'diario.js', 'pasivas.js', 'apertura.js']) vm.runInContext(fs.readFileSync(p.join(__dirname, '../src', f), 'utf8'), ctx, { filename: f });
  let s = semilla || 1; ctx.MOTOR.azar(() => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; });
  return ctx;
};
