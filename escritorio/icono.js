// Dibuja el icono de la aplicación con los propios sprites del juego.
const pup = require('puppeteer-core'), p = require('path'), fs = require('fs');
(async () => {
  const b = await pup.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] }), g = await b.newPage();
  await g.setContent('<canvas width=512 height=512></canvas>'); await g.addScriptTag({ path: p.join(__dirname, '../src/sprites.js') });
  const u = await g.evaluate(() => { const c = document.querySelector('canvas'), x = c.getContext('2d'); x.imageSmoothingEnabled = false; const e = 32, R = (k, a, b, w, h) => { x.fillStyle = k; x.fillRect(a * e, b * e, w * e, h * e); }; R('#1b1526', 1, 0, 14, 16); R('#1b1526', 0, 1, 16, 14); R('#ff6b57', 1, 1, 14, 14); R('#ffb085', 1, 1, 14, 5); R('#ffe27a', 9, 2, 4, 4); R('#c63d38', 1, 13, 14, 2); x.drawImage(SPR.lienzo('slop'), 1 * e, 2 * e, 14 * e, 14 * e); return c.toDataURL('image/png'); });
  fs.writeFileSync(p.join(__dirname, 'icono.png'), Buffer.from(u.split(',')[1], 'base64')); await b.close();
})();
