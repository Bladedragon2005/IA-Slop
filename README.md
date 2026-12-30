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

`npm run simular` juega solo durante horas y dice cuándo llega a cada cosa: sirve para ajustar la economía. `npm run probar` hace las pruebas.

## Librerías

- [break_infinity.js](https://github.com/Patashu/break_infinity.js) (MIT): números enormes, hechos para incrementales.
- [lz-string](https://github.com/pieroxy/lz-string) (MIT): comprime la partida guardada.
- Tipografías Jersey 10 y Jersey 15 (OFL).
