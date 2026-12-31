# IA-SLOP

Un juego incremental en pixel art sobre un estudio que crea videojuegos con IA. La primera es una "IA Propia™": 500 ingenieros indios que contestan rapidísimo. A partir de ahí, la cosa se descontrola hasta el espacio.

## Cómo jugar

Abre `index.html` en el navegador. No hace falta instalar nada ni tener internet.

1. Escribe código (botón o barra espaciadora) y elige género y temática.
2. Aplasta los bugs, publica el juego y cobra.
3. Contrata IAs. Cada una es una planta nueva de la torre y rinde el doble en cada salto (10, 25, 50...).
4. Gasta la I+D en más géneros, más equipos y automatizaciones.
5. Vigila la sospecha: alguien puede contar las sillas de Bangalore.
6. Pivota: cierras la empresa y te llevas el slop, que mejora todas las siguientes.

Más adelante: gente que sube de nivel, encargos con condiciones, reformas de planta, una torre con patas que se muda a sitios absurdos, sagas, galas contra la competencia, la Bolsa de Humo, inversores que cambian cada empresa, palabras de moda que la complican y lo que hay bajo la tapa de La Singularidad™. Si alguien de los 500 levanta la mano, escúchale.

En el sótano hay una vitrina con 16 objetos raros por encontrar, y cada cierto rato se abre una game jam de escribir a contrarreloj.

Las pestañas Raro y Sótano se van abriendo de una en una, con más de cien rarezas y juegos dentro del juego: un huerto de prompts, juicios contra gatos, una radio donde compones la música, una IA de verdad que aprende de lo que le escribes, pesca en el wifi, un ascensor sin fondo... La lista entera está en `IDEAS.md`, con destripes.

La partida se guarda sola en el navegador. En Ajustes se puede copiar y cargar en otro sitio.

## Código

| Archivo | Qué hay |
| --- | --- |
| `src/datos.js` | Todo el contenido: IAs, géneros, mejoras, sucesos, logros |
| `src/motor.js` | Reglas y economía, sin pantalla |
| `src/sprites.js` | Dibujos de 12×12, letra de carteles y portadas generadas |
| `src/escena.js` | La torre |
| `src/sonido.js` | Música y efectos sintetizados |
| `src/ui.js` | Interfaz, teclas y guardado |
| `src/raro*.js`, `sotano*.js`, `oficina.js`, `taller.js`, `sucesos.js`, `ocio.js`, `quinta.js`, `guerra.js`, `sexta.js`, `septima.js`, `prompt.js`, `reves.js`, `octava.js`, `novena.js`, `decima.js`, `cena.js`, `liga.js`, `arma.js`, `robo.js`, `sillas.js`, `tele.js`, `arena.js`, `jefa.js`, `quien.js`, `consola.js`, `pinball.js`, `trastero.js`, `tubos.js`, `palmares.js`, `cielo.js`, `golf.js`, `lentes.js`, `pila.js`, `escala.js`, `uvas.js`, `impresora.js`, `calidad.js`, `reactor.js`, `novela.js`, `becario.js`, `horda.js`, `fotos.js`, `hotel.js`, `fachada.js`, `dibujo.js`, `inversion.js`, `alquimia.js`, `porteria.js`, `bucle.js`, `evacua.js`, `oficio2.js`, `ajedrez.js`, `concurso.js`, `motin.js`, `comic.js`, `llamada.js`, `taper.js`, `conga.js`, `hoyo.js`, `poker.js`, `tactica.js`, `cascara.js`, `portal.js`, `cabalgata.js`, `bola.js`, `normas.js`, `paquete.js`, `vecinas.js`, `kaijus.js`, `viajes.js`, `pasillo.js`, `pais.js`, `diario.js` | Las rarezas. Cada una se enchufa al motor con `MOTOR.extra` |
| `src/ui-*.js` | Sus paneles |
| `src/apertura.js` | En qué orden se abren |

`npm run simular` juega solo durante horas y dice cuándo llega a cada cosa: sirve para ajustar la economía. `npm run probar` hace las pruebas, incluido un "mono" que pulsa botones al azar.

## Librerías

- [break_infinity.js](https://github.com/Patashu/break_infinity.js) (MIT): números enormes, hechos para incrementales.
- [lz-string](https://github.com/pieroxy/lz-string) (MIT): comprime la partida guardada.
- Tipografías Jersey 10 y Jersey 15 (OFL).

## Aspecto

El aspecto por defecto es «Cuaderno» y se genera con `npm run estilo` (`herramientas/estilos/cuaderno.js` escribe `cuaderno.css`, con los marcos dibujados píxel a píxel). `herramientas/estilos/contraste.js partida.json` busca textos que se lean mal. Los aspectos oscuros siguen en Ajustes. La letra Pixelify Sans tiene licencia OFL.

## Minijuegos y mejoras de oficina

Por defecto se juegan 18 rarezas (`JUEGAN` en `src/pasivas.js`, más las mudanzas y la puerta) y las otras 89 son mejoras de un solo pago que funcionan solas. En Ajustes, «Todos los minijuegos» las vuelve a abrir. Para cambiar una de sitio, muévela entre `JUEGAN` y `PASIVAS`.
