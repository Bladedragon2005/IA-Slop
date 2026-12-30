// IA-SLOP · la torre: un edificio en corte que crece con cada IA, del sótano al espacio.
var ESCENA = (function () {
  const m = MOTOR, F = DATOS;
  let cv, x, W = 300, H = 240, esc = 3, cam = 0, camV = 0, sig = null, t = 0, raton = null, sel = null, partic = [], globoS = null, golpe = {}, quieto = false;
  const BW = 236, HP = 58, H0 = 100, BASE = 26; // ancho de la torre, alto de planta, alto de la primera, suelo
  const R = (c, X, Y, w, h) => { x.fillStyle = c; x.fillRect(X | 0, Y | 0, w, h); };
  const az = i => { i = (i ^ 61) ^ (i >>> 16); i = i + (i << 3); i ^= i >>> 4; i = Math.imul(i, 0x27d4eb2d); return ((i ^ i >>> 15) >>> 0) / 4294967296; };
  const altoP = i => i ? HP : H0;
  const baseP = i => i ? H0 + (i - 1) * HP : 0;
  const plantas = () => { let n = 1; F.ias.forEach((a, i) => { if (m.visibleIA(a.id)) n = i + 1; }); return n; };
  const alturaTotal = () => baseP(plantas()) + 60;

  // ---------- nombres de los 500 ----------
  const NOM = 'Priya Arjun Kavya Rohan Meera Vikram Ananya Sanjay Lakshmi Karthik Divya Rahul Sneha Aditya Pooja Nikhil Ishita Varun Shreya Manoj Deepa Suresh Nandini Ashwin Ritu Gautam Tara Harish Leela Imran Farah Joseph Asha Dinesh Rekha Naveen Anjali Prakash Sunita Kiran'.split(' ');
  const APE = 'Rao Iyer Sharma Nair Reddy Gupta Menon Das Patel Hegde Bose Khan Shetty Pillai Joshi Kulkarni Banerjee Thomas Verma Gowda'.split(' ');
  const HACE = ['está arreglando un bug que hizo otra persona', 'escribe «Como modelo de lenguaje…» de memoria', 'ha optimizado el motor de físicas antes del té', 'finge un 3 % de alucinaciones para que cuele', 'dibuja manos. Con cinco dedos, por fin', 'contesta cuarenta chats a la vez', 'compila y estira la espalda', 'escribe la banda sonora con dos dedos', 'explica al cliente qué es un botón', 'ha encontrado un punto y coma que faltaba desde 2009', 'prepara su propio juego en la hora de comer', 'revisa el código del de al lado', 'traduce «hazlo más épico» a requisitos', 'tarda a propósito: iba demasiado rápido para ser una IA', 'le ha puesto nombre al servidor: Ramesh', 'está en tres reuniones y en ninguna'];
  const persona = i => ({ n: NOM[Math.floor(az(i * 7 + 1) * NOM.length)] + ' ' + APE[Math.floor(az(i * 13 + 5) * APE.length)], h: HACE[Math.floor((az(i * 3 + 2) + Math.floor(t / 9) * 0.137) % 1 * HACE.length)] });

  // ---------- cielo ----------
  const CIELOS = [[0, [255, 176, 133]], [120, [255, 140, 122]], [330, [111, 167, 190]], [560, [34, 92, 122]], [760, [16, 38, 66]], [1000, [10, 14, 34]], [9999, [6, 6, 18]]];
  function cielo(h) { let i = 0; while (CIELOS[i + 1][0] < h) i++; const [a, A] = CIELOS[i], [b, B] = CIELOS[i + 1], f = Math.max(0, (h - a) / (b - a)); return A.map((v, k) => v + (B[k] - v) * f); }
  function fondo() {
    const paso = 6;
    for (let y = 0; y < H; y += paso) { const h = cam + H - y - BASE, c = cielo(Math.max(0, h)).map(v => Math.round(v / 6) * 6); R('rgb(' + c + ')', 0, y, W, paso); }
    // estrellas
    for (let i = 0; i < 150; i++) { const h = 520 + az(i) * 900, y = H - BASE - (h - cam * 0.9 - 0.1 * 0), X = az(i + 900) * W; if (y > 0 && y < H) { const b = (Math.sin(t * 2 + i) > 0.6); R(b ? '#ffffff' : '#9fb4d8', X, y, 1, 1); if (i % 17 === 0) { R('#9fb4d8', X - 1, y, 3, 1); R('#9fb4d8', X, y - 1, 1, 3); } } }
    // sol
    const ys = H - BASE - 130 + cam * 0.75; if (ys < H + 40) { disco(W * 0.16, ys, 22, '#ffd98a'); disco(W * 0.16, ys, 17, '#fff0b8'); for (let k = 0; k < 4; k++) R('rgb(255,150,122)', W * 0.16 - 24, ys + 6 + k * 5, 48, 1 + (k > 1)); }
    // luna y Tierra lejana, arriba del todo
    const yl = H - BASE - 640 + cam * 0.72; if (yl > -40 && yl < H + 40) { disco(W * 0.86, yl, 20, '#d5dbe6'); disco(W * 0.86 - 6, yl - 5, 5, '#b3bccd'); disco(W * 0.86 + 7, yl + 4, 4, '#b3bccd'); disco(W * 0.86 - 2, yl + 11, 3, '#b3bccd'); }
    const yp = H - BASE - 800 + cam * 0.82; if (yp > -50 && yp < H + 50) { disco(W * 0.12, yp, 26, '#c96d5a'); disco(W * 0.12 - 5, yp - 6, 16, '#dd8a6b'); for (let i = -40; i <= 40; i++) R('#ffd9a0', W * 0.12 + i, yp + i * 0.22, 2, 1); }
    // nubes
    for (let i = 0; i < 16; i++) { const h = 100 + az(i + 50) * 420, y = H - BASE - h + cam * 0.85, w = 26 + az(i + 60) * 40, X = ((az(i + 70) * (W + 120) + t * (2 + az(i) * 3)) % (W + 120)) - 60; if (y > -14 && y < H + 10) { const c = i % 3 ? '#ffe3cf' : '#fff8ec'; R(c, X, y, w, 5); R(c, X + 6, y - 4, w * 0.5, 4); R(c, X + w * 0.45, y - 7, w * 0.32, 7); R('rgba(90,60,90,.18)', X, y + 4, w, 1); } }
    // ciudad en dos planos
    for (const [par, col, luz, alt, s] of [[0.35, '#c56a70', '#f7b27a', 78, 11], [0.6, '#7d4260', '#ffd36b', 58, 31]]) {
      const y0 = H - BASE + cam * par; if (y0 - alt > H) continue;
      for (let i = 0, X = -4; X < W; i++) { const w = 12 + Math.floor(az(i * s) * 16), h = 16 + Math.floor(az(i * s + 3) * (alt - 16)); R(col, X, y0 - h, w - 1, h + 70); if (az(i * s + 5) > 0.6) R(col, X + (w >> 1), y0 - h - 6, 1, 6); for (let yy = 4; yy < h; yy += 5) for (let xx = 2; xx < w - 3; xx += 4) if (az(i * 97 + yy * 13 + xx + (Math.floor(t / 7 + az(i + yy) * 9) & 7)) > 0.62) R(luz, X + xx, y0 - h + yy, 2, 2); X += w; }
    }
  }
  function disco(cx, cy, r, c) { x.fillStyle = c; for (let j = -r; j <= r; j++) { const a = Math.floor(Math.sqrt(r * r - j * j)); x.fillRect((cx - a) | 0, (cy + j) | 0, a * 2, 1); } }

  // ---------- los 500 ----------
  const PIEL = ['#8d5a3a', '#a86f47', '#c08a5c', '#7a4a30', '#b57b50'], PELO = ['#1b1526', '#2c1d1a', '#141020', '#3a2a28', '#8c8c94'], ROPA = ['#22a39f', '#f2545b', '#ffdf6b', '#3f7fe0', '#fff8ec', '#ff9a3d', '#8656d1', '#56c46a', '#ff9cc7'];
  let multitud = null;
  function pinta500() {
    const c = document.createElement('canvas'); c.width = 226; c.height = 82; const g = c.getContext('2d'), q = (k, X, Y, w, h) => { g.fillStyle = k; g.fillRect(X, Y, w, h); };
    for (let i = 0; i < 500; i++) { const cx = (i % 25) * 9, cy = Math.floor(i / 25) * 4; q(PELO[Math.floor(az(i) * 5)], cx + 2, cy, 3, az(i + 9) > 0.6 ? 2 : 1); q(PIEL[Math.floor(az(i + 77) * 5)], cx + 2, cy + 1, 3, 1); if (az(i + 9) > 0.6) q(PELO[Math.floor(az(i) * 5)], cx + 1, cy + 1, 1, 2), q(PELO[Math.floor(az(i) * 5)], cx + 5, cy + 1, 1, 2); q(ROPA[Math.floor(az(i + 33) * 9)], cx + 1, cy + 2, 5, 2); }
    return c;
  }
  const pos500 = (X, Y) => ({ X: X + 6, Y: Y + 13 });
  function sala500(X, Y, w, h, n) {
    const v = m.E.verdad; R(v ? '#f6d9a8' : '#2b3a4a', X, Y, w, h); R(v ? '#e9b978' : '#22303f', X, Y + h - 6, w, 6);
    if (!multitud) multitud = pinta500(); const p = pos500(X, Y);
    const cart = v ? 'COOPERATIVA DE LOS 500' : 'RED NEURONAL. NO ABRIR', a = LETRA.ancho(cart); R(v ? '#2f7d4a' : '#f2545b', X + (w - a >> 1) - 3, Y + 2, a + 6, 9); LETRA.poner(x, cart, X + (w - a >> 1), Y + 4, '#fff8ec');
    if (!n) { for (let i = 0; i < 25; i += 1) for (let j = 0; j < 20; j += 2) R('#34475a', p.X + i * 9 + 1, p.Y + j * 4 + 3, 6, 1); return; }
    x.drawImage(multitud, p.X, p.Y);
    const f = Math.floor(t * 9); for (let k = 0; k < 90; k++) { const i = Math.floor(az(k * 31 + Math.floor((f + k) / 6)) * 500), cx = p.X + (i % 25) * 9, cy = p.Y + Math.floor(i / 25) * 4; if (k % 3) R('#d8fff2', cx + 6, cy + 2, 2, 1); else R('#ffdf6b', cx + ((f + k) & 1 ? 1 : 5), cy + 3, 1, 1); }
    if (raton && raton.p500 != null) { const i = raton.p500, cx = p.X + (i % 25) * 9, cy = p.Y + Math.floor(i / 25) * 4; x.strokeStyle = '#fff8ec'; x.strokeRect(cx + 0.5, cy - 0.5, 7, 5); }
  }

  // ---------- resto de plantas ----------
  const muestra = (n, max) => n <= 0 ? 0 : Math.min(max, n < 6 ? n : 5 + Math.floor(Math.log2(n / 5) * 2.2));
  const SALAS = {
    teclado(X, Y, w, h, n) { R('#7fb8a8', X, Y, w, h); for (let i = 0; i < w; i += 12) R('#74ac9c', X + i, Y, 6, h); R('#4b7d72', X, Y + h - 8, w, 8);
      const k = muestra(n, 11); for (let i = 0; i < k; i++) { const px = X + 8 + i * 20, py = Y + 14 + (Math.sin(t * 3 + i) > 0.7 ? 1 : 0); R('#1b1526', px, py, 15, 34); R('#a5e8ff', px + 2, py + 3, 11, 26); const f = Math.floor(t * 4 + i * 3); for (let j = 0; j < 4; j++) R(j & 1 ? '#fff8ec' : '#56c46a', px + (j & 1 ? 3 : 5), py + 5 + j * 4, 3 + (az(j + (f >> 2) + i) * 5 | 0), 2); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) R((f % 6) === a + b * 3 ? '#ff9a3d' : '#4d5866', px + 3 + a * 3, py + 22 + b * 3, 2, 2); } },
    chatbot(X, Y, w, h, n) { R('#f4c6d4', X, Y, w, h); R('#e3a5ba', X, Y + h - 9, w, 9); const k = muestra(n, 10); for (let i = 0; i < k; i++) { const px = X + 6 + i * 22, sube = Math.floor((t * 6 + i * 11) % 40), py = Y + h - 25; R('#4d5866', px + 3, py + 13, 10, 4); R('#1b1526', px, py, 16, 13); R('#fff8ec', px + 1, py + 1, 14, 11); const ab = Math.sin(t * 5 + i * 2) > 0; R('#1b1526', px + 4, py + 4, 2, 2); R('#1b1526', px + 10, py + 4, 2, 2); R('#f2545b', px + 6, py + 8, 4, ab ? 2 : 1); if (sube < 26) { const by = py - 5 - sube * 0.5; R('#fff8ec', px + 2, by, 13, 7); LETRA.poner(x, ['¡!', 'OK', 'SI!', '100', 'UY'][(i + Math.floor(t / 6.6)) % 5], px + 3, by + 1, '#8656d1'); } } },
    manos(X, Y, w, h, n) { R('#fbe6c2', X, Y, w, h); R('#c99a63', X, Y + h - 7, w, 7); const k = muestra(n, 9); for (let i = 0; i < k; i++) { const px = X + 7 + i * 25; R('#94593a', px + 2, Y + 34, 2, 16); R('#94593a', px + 16, Y + 34, 2, 16); R('#5e3527', px, Y + 10, 20, 27); const c = ['#a5e8ff', '#ffdf6b', '#cfb3ff', '#ff9cc7'][i % 4]; R(c, px + 2, Y + 12, 16, 23); const f = Math.floor(t * 0.8 + i * 1.7), ded = 4 + (f % 8); R('#f0b48a', px + 4, Y + 25, 12, 8); for (let d = 0; d < ded; d++) R(d & 1 ? '#f0b48a' : '#e0a074', px + 4 + Math.floor(d * 12 / ded), Y + 17 + (d * 5 % 4), 1, 9); } },
    agentes(X, Y, w, h, n) { R('#3c4660', X, Y, w, h); for (let i = 0; i < 6; i++) { R('#26304a', X + 8 + i * 38, Y + 5, 28, 13); LETRA.poner(x, ['KPI', '+300%', 'SYNC', 'Q7', 'OKR', '???'][i], X + 11 + i * 38, Y + 9, ['#56c46a', '#ffdf6b', '#a5e8ff', '#ff9cc7', '#ff9a3d', '#fff8ec'][i]); } R('#2b3450', X, Y + h - 6, w, 6); R('#94593a', X + 14, Y + 40, w - 28, 6); R('#b87347', X + 14, Y + 38, w - 28, 3); const k = muestra(n, 13); for (let i = 0; i < k; i++) { const px = X + 18 + i * 16, py = Y + 25 + (Math.sin(t * 4 + i * 1.9) > 0.85 ? -2 : 0); R('#1b1526', px + 1, py, 8, 3); R('#1b1526', px - 1, py + 3, 12, 1); R('#f0b48a', px + 2, py + 4, 6, 5); R('#1b1526', px + 2, py + 5, 6, 2); R('#1b1526', px, py + 9, 10, 4); R('#f2545b', px + 4, py + 9, 2, 4); if ((Math.floor(t * 1.5) + i * 7) % 11 === 0) { R('#fff8ec', px + 6, py - 8, 9, 6); LETRA.poner(x, '?!', px + 7, py - 7, '#1b1526'); } } },
    granja(X, Y, w, h, n) { R('#16323a', X, Y, w, h); R('#0e242b', X, Y + h - 5, w, 5); const k = muestra(n, 14); for (let i = 0; i < k; i++) { const px = X + 5 + i * 16; R('#0a1418', px, Y + 7, 14, 46); for (let j = 0; j < 7; j++) { R('#24444d', px + 1, Y + 9 + j * 6, 12, 5); const f = az(i * 50 + j * 7 + Math.floor(t * 5 + i)); R(f > 0.6 ? '#56c46a' : f > 0.3 ? '#22a39f' : '#f2545b', px + 2, Y + 11 + j * 6, 1, 1); R(f > 0.5 ? '#ffdf6b' : '#24444d', px + 4, Y + 11 + j * 6, 1, 1); R('#0a1418', px + 7, Y + 10 + j * 6, 5, 3); if ((Math.floor(t * 12) + j) & 1) R('#4d7d88', px + 8, Y + 11 + j * 6, 3, 1); } } for (let i = 0; i < k * 2; i++) { const q = (t * 9 + az(i) * 40) % 46; R('rgba(255,154,61,' + (0.5 - q / 110) + ')', X + 6 + az(i + 5) * k * 16, Y + 50 - q, 2, 2); } },
    razonador(X, Y, w, h, n) { R('#e8e0f7', X, Y, w, h); for (let i = 0; i < 5; i++) { R('#cfc2ea', X + 12 + i * 46, Y, 8, h); R('#bcaee0', X + 18 + i * 46, Y, 2, h); } R('#a796cf', X, Y + h - 6, w, 6); const k = muestra(n, 9); for (let i = 0; i < k; i++) { const px = X + 8 + i * 25, py = Y + 24; R('#8f84a8', px, py + 20, 18, 8); R('#c9c4d6', px + 5, py + 6, 9, 10); R('#c9c4d6', px + 6, py, 7, 7); R('#a7a1ba', px + 3, py + 14, 13, 6); R('#a7a1ba', px + 11, py + 7, 3, 6); R('#6d6485', px + 7, py + 3, 1, 1); R('#6d6485', px + 10, py + 3, 1, 1); const f = Math.floor(t * 1.2 + i * 2.3) % 5; for (let d = 0; d < f; d++) R('#8656d1', px + 4 + d * 4, Y + 15, 2, 2); if (f === 4) LETRA.poner(x, ['HOLA', '42', 'HMM', '¿Y SI?'][i % 4], px + 1, Y + 7, '#5b2f7a'); } },
    iaia(X, Y, w, h, n) { R('#d98f6f', X, Y, w, h); for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) if ((i + j) & 1) R('#cf8262', X + i * 12, Y + j * 11, 12, 11); R('#8a4a38', X, Y + h - 6, w, 6); x.drawImage(SPR.lienzo('iaia'), X + 8, Y + 18, 28, 28); R('#8a4a38', X + 6, Y + 44, 32, 6); const k = muestra(n, 9); for (let i = 0; i < k; i++) { const px = X + 46 + i * 21, py = Y + 24 + Math.round(Math.sin(t * 2 + i)); R('#fff8ec', px, py, 15, 20); R('#a5e8ff', px + 1, py + 1, 13, 12); const c = ['#56c46a', '#ffdf6b', '#ff9cc7', '#cfb3ff'][i % 4]; R(c, px + 4, py + 4, 7, 7); R('#1b1526', px + 5, py + 6, 1, 2); R('#1b1526', px + 9, py + 6, 1, 2); R(Math.sin(t * 6 + i) > 0 ? '#f2545b' : '#5e3527', px + 6, py + 15, 3, 2); } },
    lunar(X, Y, w, h, n) { R('#0d1026', X, Y, w, h); for (let i = 0; i < 40; i++) R('#cfd8f0', X + az(i) * w, Y + az(i + 40) * 34, 1, 1); disco(X + 26, Y + 15, 9, '#3f7fe0'); R('#56c46a', X + 21, Y + 10, 7, 4); R('#56c46a', X + 27, Y + 16, 5, 4); R('#c9cfdb', X, Y + 40, w, h - 40); for (let i = 0; i < 9; i++) R('#a7aec0', X + 6 + az(i + 3) * (w - 20), Y + 43 + az(i + 8) * 9, 8, 2); const k = muestra(n, 8); for (let i = 0; i < k; i++) { const px = X + 46 + i * 23; R('#a5e8ff', px + 2, Y + 30, 14, 11); R('#a5e8ff', px + 4, Y + 27, 10, 3); R('#fff8ec', px + 5, Y + 29, 3, 3); R('#4d5866', px + 5, Y + 34, 8, 7); R(Math.floor(t * 3 + i) & 1 ? '#56c46a' : '#f2545b', px + 8, Y + 36, 2, 2); } const s = (t * 12) % (w + 30) - 15, sy = Y + 34 - Math.abs(Math.sin(t * 2)) * 9; if (s > 0 && s < w - 9) { R('#fff8ec', X + s, sy, 6, 6); R('#ff9a3d', X + s + 2, sy + 1, 3, 3); R('#fff8ec', X + s + 1, sy + 6, 4, 4); } },
    cerebro(X, Y, w, h, n) { R('#0f5f78', X, Y, w, h); for (let j = 0; j < h; j += 4) for (let i = 0; i < w; i += 16) R('#13708a', X + ((i + Math.sin(t + j) * 5 + w) % (w - 9)), Y + j, 9, 1); const k = muestra(n, 7); for (let i = 0; i < k; i++) { const px = X + 14 + i * 31, py = Y + 14 + Math.round(Math.sin(t * 1.5 + i * 1.3) * 3); x.drawImage(SPR.lienzo('cerebro'), px, py, 28, 28); if ((Math.floor(t * 6) + i * 3) % 7 === 0) { R('#ffdf6b', px + 20, py + 4, 2, 5); R('#ffdf6b', px + 18, py + 8, 3, 2); } } const b = (t * 14) % (w + 60) - 40; const lim = (a, l) => { const i = Math.max(X, a), f = Math.min(X + w, a + l); return [i, f - i]; }; for (const [dx, dy, l, a, c] of [[0, 4, 30, 9, '#8fb4d9'], [4, 0, 20, 5, '#8fb4d9'], [2, 10, 26, 3, '#e9f3ff'], [-9, 0, 9, 4, '#8fb4d9']]) { const [i, l2] = lim(X + b + dx, l); if (l2 > 0) R(c, i, Y + 42 + dy, l2, a); } },
    universos(X, Y, w, h, n) { R('#221437', X, Y, w, h); R('#150b26', X, Y + h - 7, w, 7); const k = muestra(n, 9); for (let i = 0; i < k; i++) { const px = X + 7 + i * 25, c = ['#ff9cc7', '#a5e8ff', '#ffdf6b', '#56c46a', '#cfb3ff'][i % 5]; R('#4a3568', px, Y + 45, 19, 5); R('#0b0618', px + 1, Y + 12, 17, 33); R('#6a5191', px + 1, Y + 12, 1, 33); R('#4a3568', px, Y + 10, 19, 3); for (let s = 0; s < 22; s++) { const a = s * 0.62 + t * (0.7 + (i % 3) * 0.3), r = s * 0.36; R(s < 5 ? '#fff8ec' : c, px + 9 + Math.cos(a) * r, Y + 28 + Math.sin(a) * r * 1.5, 1, 1); } if ((Math.floor(t * 2) + i * 5) % 23 === 0) R('#fff8ec', px + 2, Y + 13, 15, 31); } },
    singular(X, Y, w, h, n) { R('#080611', X, Y, w, h); const cx = X + w / 2, cy = Y + 28; for (let i = 0; i < 120; i++) { const a = i * 2.4 + t * 1.5, r = 26 + (i % 17) * 4 + Math.sin(t * 2 + i) * 2, px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.26; if (px > X && px < X + w - 2) R(i % 3 ? '#ff9a3d' : '#ffdf6b', px, py, 2, 1); } disco(cx, cy, 20, '#ff9a3d'); disco(cx, cy, 18, '#000'); if (n) { x.save(); x.beginPath(); x.rect(cx - 13, cy - 9, 26, 19); x.clip(); if (!multitud) multitud = pinta500(); x.drawImage(multitud, cx - 13 - Math.floor(t * 2) % 190, cy - 9); x.restore(); LETRA.poner(x, 'TÉ', cx - 3, cy + 12, '#ffdf6b'); } }
  };
  const MARCO = ['#6b4a5c', '#8a6074', '#4a3143'];
  function planta(i, X, Y) { // Y = parte de arriba
    const a = F.ias[i], h = altoP(i), n = m.E.ia[a.id] || 0, prox = !n;
    const g = golpe[a.id] || 0; if (g > 0) Y -= Math.round(Math.sin(g * 14) * g * 3);
    R(MARCO[2], X - 5, Y - 3, BW + 10, h + 3); R(MARCO[1], X - 5, Y - 3, BW + 10, 2); R(MARCO[0], X - 5, Y - 1, 4, h + 1); R(MARCO[0], X + BW + 1, Y - 1, 4, h + 1);
    x.save(); x.beginPath(); x.rect(X, Y, BW, h - 1); x.clip();
    if (i === 0) sala500(X, Y, BW, h - 1, n); else if (n) SALAS[a.id](X, Y, BW, h - 1, n);
    else { R('#33283b', X, Y, BW, h); for (let k = 0; k < 12; k++) R('#3d3146', X + k * 22, Y, 2, h); for (let k = 0; k < BW; k += 12) { R('#ffdf6b', X + k, Y + h - 9, 6, 4); R('#1b1526', X + k + 6, Y + h - 9, 6, 4); } const s = 'EN OBRAS', w = LETRA.ancho(s); LETRA.poner(x, s, X + (BW - w >> 1), Y + 22, '#cfb3ff'); }
    x.restore();
    if (n && i) { const s = String(n), w = LETRA.ancho(s) + 6; R('#1b1526', X + BW - w, Y, w, 9); LETRA.poner(x, s, X + BW - w + 3, Y + 2, '#ffdf6b'); }
    if (sel === a.id) { x.strokeStyle = '#ffdf6b'; x.lineWidth = 1; x.strokeRect(X - 0.5, Y - 0.5, BW + 1, h); }
  }
  function torre() {
    const X = (W - BW) >> 1, N = plantas(), suelo = H - BASE + cam;
    // suelo
    R('#5e3b4c', 0, suelo, W, BASE + 200); R('#7a4d5f', 0, suelo, W, 3); for (let i = 0; i < W; i += 14) R('#ffdf6b', i, suelo + 14, 7, 1); R('#4c2f3e', 0, suelo + 8, W, 1);
    slopSuelo(suelo);
    coches(suelo);
    for (let i = 0; i < N; i++) { const y = suelo - baseP(i) - altoP(i); if (y < H + 5 && y + altoP(i) > -8) planta(i, X, y); }
    // azotea y grúa
    const ya = suelo - baseP(N) - 4; if (ya > -70 && ya < H + 10) {
      R(MARCO[1], X - 8, ya, BW + 16, 4); R(MARCO[2], X - 8, ya + 3, BW + 16, 1);
      const s = 'IA-SLOP', w = 7 * 8; R('#1b1526', X + 14, ya - 19, w + 8, 14); R('#1b1526', X + 20, ya - 5, 2, 5); R('#1b1526', X + 14 + w, ya - 5, 2, 5); x.save(); x.translate(X + 18, ya - 17); x.scale(2, 2); LETRA.poner(x, s, 0, 0, Math.sin(t * 9) > -0.96 ? '#ff9cc7' : '#5b3a52'); x.restore();
      R('#ffb03d', X + BW - 34, ya - 48, 4, 48); for (let j = 0; j < 48; j += 6) R('#c97a1e', X + BW - 34 + (j / 6 & 1) * 2, ya - 48 + j, 2, 3); R('#ffb03d', X + BW - 92, ya - 48, 84, 3); R('#4d5866', X + BW - 14, ya - 45, 8, 7); const cx = X + BW - 84 + Math.round((Math.sin(t * 0.5) + 1) * 18); R('#1b1526', cx, ya - 45, 1, 16); R('#94593a', cx - 4, ya - 29, 9, 6); R('#b87347', cx - 4, ya - 29, 9, 2);
    }
  }
  function slopSuelo(y) { // el slop acumulado de otras vidas se va comiendo la calle
    const n = Math.min(26, Math.log2(1 + m.E.slopT) * 3); if (n < 1) return;
    for (let X = 0; X < W; X += 2) { const h = n * 0.45 + Math.sin(X * 0.09 + t * 0.8) * 1.8 + Math.sin(X * 0.23 - t) * 1.2; if (h > 0) { R('#a96be0', X, y - h, 2, h + 4); R('#e2c6ff', X, y - h, 2, 1); } }
  }
  function coches(y) { for (let i = 0; i < 4; i++) { const v = 14 + i * 7, d = i & 1 ? 1 : -1, L = W + 60, X = d > 0 ? (t * v + i * 131) % L - 30 : W + 30 - (t * v + i * 131) % L, Y = y + (d > 0 ? 15 : 5), c = ['#f2545b', '#22a39f', '#ffdf6b', '#fff8ec'][i]; R(c, X, Y, 15, 5); R(c, X + 3, Y - 3, 9, 3); R('#a5e8ff', X + 4, Y - 2, 7, 2); R('#1b1526', X + 2, Y + 4, 3, 2); R('#1b1526', X + 10, Y + 4, 3, 2); } }

  // ---------- globo del inversor y partículas ----------
  function lanzarGlobo() { if (!globoS) globoS = { x: -20, y: 40 + Math.random() * (H * 0.35), v: (W + 40) / 16, t: 0 }; }
  function dibGlobo(dt) { const g = globoS; if (!g) return; g.x += g.v * dt; g.t += dt; if (g.x > W + 20) { globoS = null; return; } const y = g.y + Math.sin(g.t * 2) * 5; x.drawImage(SPR.lienzo('globo'), g.x | 0, y | 0, 28, 28); if (Math.sin(g.t * 8) > 0) { R('#fff8ec', g.x + 28, y + 2, 9, 8); LETRA.poner(x, '€', g.x + 31, y + 4, '#2f7d4a'); } }
  function soltar(id, n) { // lluvia de iconos desde la planta de una IA o desde el centro
    if (quieto) return; const i = F.ias.findIndex(a => a.id === id), y = i < 0 ? H * 0.6 : H - BASE + cam - baseP(i) - altoP(i) / 2; for (let k = 0; k < (n || 8) && partic.length < 90; k++) partic.push({ x: W / 2 + (Math.random() - 0.5) * 160, y, vx: (Math.random() - 0.5) * 60, vy: -40 - Math.random() * 60, t: 1.1, c: ['#ffdf6b', '#ff9cc7', '#a5e8ff', '#56c46a'][k & 3] }); }
  function dibPart(dt) { for (const p of partic) { p.t -= dt; p.vy += 160 * dt; p.x += p.vx * dt; p.y += p.vy * dt; R(p.c, p.x, p.y, 2, 2); } partic = partic.filter(p => p.t > 0); }

  // ---------- bucle ----------
  function medir() { const r = cv.parentElement.getBoundingClientRect(); if (!r.width || !r.height) return; esc = r.width < 560 ? Math.max(1.5, Math.floor(r.width / 250 * 2) / 2) : Math.max(2, Math.min(5, Math.floor(r.width / 270))); W = Math.max(240, Math.ceil(r.width / esc)); H = Math.max(120, Math.ceil(r.height / esc)); cv.width = W; cv.height = H; cv.style.width = W * esc + 'px'; cv.style.height = H * esc + 'px'; x.imageSmoothingEnabled = false; }
  const limite = v => Math.max(0, Math.min(Math.max(0, alturaTotal() - H + BASE + 20), v));
  function dibujar(dt) {
    t += quieto ? dt * 0.15 : dt; for (const k in golpe) golpe[k] = Math.max(0, golpe[k] - dt * 1.6);
    if (sig != null) { cam += (sig - cam) * Math.min(1, dt * 5); if (Math.abs(sig - cam) < 0.5) { cam = sig; sig = null; } }
    cam = limite(cam); const c = cam; cam = Math.round(cam);
    fondo(); torre(); dibGlobo(dt); dibPart(dt); cam = c;
  }
  function plantaEn(X, Y) { const Xt = (W - BW) >> 1; if (X < Xt - 5 || X > Xt + BW + 5) return -1; const h = H - BASE + cam - Y; if (h < 0) return -1; for (let i = 0; i < plantas(); i++) if (h < baseP(i) + altoP(i)) return i; return -1; }
  function mover(e) {
    const r = cv.getBoundingClientRect(), X = (e.clientX - r.left) / esc, Y = (e.clientY - r.top) / esc; raton = { X, Y, i: plantaEn(X, Y) };
    if (raton.i === 0 && m.E.ia.propia) { const p = pos500((W - BW) >> 1, H - BASE + cam - H0), a = Math.floor((X - p.X) / 9), b = Math.floor((Y - p.Y) / 4); if (a >= 0 && a < 25 && b >= 0 && b < 20) raton.p500 = b * 25 + a; }
    raton.globo = !!globoS && X > globoS.x - 6 && X < globoS.x + 36 && Y > globoS.y - 10 && Y < globoS.y + 38; return raton;
  }
  return {
    iniciar(c) { cv = c; x = cv.getContext('2d'); medir(); new ResizeObserver(medir).observe(cv.parentElement); },
    dibujar, mover, salir() { raton = null; }, desplazar(d) { sig = null; cam = limite(cam + d); },
    irA(id) { const i = F.ias.findIndex(a => a.id === id); if (i >= 0) sig = limite(baseP(i) - (H - BASE - altoP(i)) / 2); }, elegir(id) { sel = id; },
    golpe(id) { golpe[id] = 0.6; }, soltar, lanzarGlobo, cogerGlobo() { const g = globoS; globoS = null; return g; }, persona, get esc() { return esc; }, set quieto(v) { quieto = v; }, get quieto() { return quieto; }
  };
})();
