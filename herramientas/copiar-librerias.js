// Copia a lib/ y fuentes/ lo que el juego necesita, para que funcione sin internet ni compilación.
const fs = require('fs'), p = require('path'), r = p.join(__dirname, '..'), m = p.join(r, 'node_modules');
const c = (a, b) => { fs.copyFileSync(p.join(m, a), p.join(r, b)); console.log(b); };
c('break_infinity.js/dist/break_infinity.min.js', 'lib/break_infinity.min.js');
c('lz-string/libs/lz-string.min.js', 'lib/lz-string.min.js');
c('@fontsource/pixelify-sans/files/pixelify-sans-latin-400-normal.woff2', 'fuentes/pixelify-400.woff2');
c('@fontsource/pixelify-sans/files/pixelify-sans-latin-600-normal.woff2', 'fuentes/pixelify-600.woff2');
c('@fontsource/jersey-10/files/jersey-10-latin-400-normal.woff2', 'fuentes/jersey10.woff2');
