// IA-SLOP · la torre: un edificio en corte que crece con cada IA, de la calle al espacio, con día y noche.
var ESCENA = (function () {
  const m = MOTOR, F = DATOS;
  let cv, x, W = 400, H = 400, esc = 2, cam = 0, sig = null, t = 290, raton = null, partic = [], globoS = null, golpe = {}, quieto = false, BW = 360, noche = 0, cieloC = null, cieloK = '', cHoriz = [0, 0, 0];
  const HP = 88, H0 = 190, BASE = 40, ASC = 18, LOSA = 6; // alto de planta, de la primera, calle, hueco del ascensor, forjado
  const R = (c, X, Y, w, h) => { x.fillStyle = c; x.fillRect(X | 0, Y | 0, w | 0, h | 0); };
  const az = i => { i = (i ^ 61) ^ (i >>> 16); i = i + (i << 3); i ^= i >>> 4; i = Math.imul(i, 0x27d4eb2d); return ((i ^ i >>> 15) >>> 0) / 4294967296; };
  const mez = (a, b, f) => a.map((v, k) => v + (b[k] - v) * f), css = c => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`, hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const osc = (h, f) => css(mez(hex(h), [18, 12, 34], f)), cla = (h, f) => css(mez(hex(h), [255, 246, 224], f));
  const altoP = i => i ? HP : H0, baseP = i => i ? H0 + (i - 1) * HP : 0;
  const plantas = () => { let n = 1; F.ias.forEach((a, i) => { if (m.visibleIA(a.id)) n = i + 1; }); return n; };
  const alturaTotal = () => baseP(plantas()) + 90;
  const txt = (s, X, Y, c) => LETRA.poner(x, s, X | 0, Y | 0, c), anc = s => LETRA.ancho(s);
  function disco(cx, cy, r, c) { x.fillStyle = c; for (let j = -r; j <= r; j++) { const a = Math.floor(Math.sqrt(r * r - j * j + r * 0.6)); x.fillRect((cx - a) | 0, (cy + j) | 0, a * 2, 1); } }
  function elipse(cx, cy, a, b, c) { x.fillStyle = c; for (let j = -b; j <= b; j++) { const w = Math.floor(a * Math.sqrt(Math.max(0, 1 - j * j / (b * b + 0.5)))); x.fillRect((cx - w) | 0, (cy + j) | 0, w * 2, 1); } }
  const sombra = (cx, y, w) => elipse(cx, y, w, 2, 'rgba(18,12,34,.28)');
  function halo(cx, cy, r, c, a) { const g = x.createRadialGradient(cx, cy, 1, cx, cy, r), k = hex(c).join(','); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); }
  function caja(X, Y, w, h, c) { R(osc(c, 0.75), X, Y, w, h); R(c, X + 1, Y + 1, w - 2, h - 2); R(cla(c, 0.3), X + 1, Y + 1, w - 2, 1); R(osc(c, 0.25), X + 1, Y + h - 2, w - 2, 1); R(osc(c, 0.25), X + w - 2, Y + 2, 1, h - 3); }

  // ---------- nombres de los 500 ----------
  const NOM = 'Priya Arjun Kavya Rohan Meera Vikram Ananya Sanjay Lakshmi Karthik Divya Rahul Sneha Aditya Pooja Nikhil Ishita Varun Shreya Manoj Deepa Suresh Nandini Ashwin Ritu Gautam Tara Harish Leela Imran Farah Joseph Asha Dinesh Rekha Naveen Anjali Prakash Sunita Kiran'.split(' ');
  const APE = 'Rao Iyer Sharma Nair Reddy Gupta Menon Das Patel Hegde Bose Khan Shetty Pillai Joshi Kulkarni Banerjee Thomas Verma Gowda'.split(' ');
  const HACE = ['está arreglando un bug que hizo otra persona', 'escribe «Como modelo de lenguaje…» de memoria', 'ha optimizado el motor de físicas antes del té', 'finge un 3 % de alucinaciones para que cuele', 'dibuja manos. Con cinco dedos, por fin', 'contesta cuarenta chats a la vez', 'compila y estira la espalda', 'escribe la banda sonora con dos dedos', 'explica al cliente qué es un botón', 'ha encontrado un punto y coma que faltaba desde 2009', 'prepara su propio juego en la hora de comer', 'revisa el código del de al lado', 'traduce «hazlo más épico» a requisitos', 'tarda a propósito: iba demasiado rápido para ser una IA', 'le ha puesto nombre al servidor: Ramesh', 'está en tres reuniones y en ninguna'];
  const persona = i => ({ n: NOM[Math.floor(az(i * 7 + 1) * NOM.length)] + ' ' + APE[Math.floor(az(i * 13 + 5) * APE.length)], h: HACE[Math.floor((az(i * 3 + 2) + Math.floor(t / 9) * 0.137) % 1 * HACE.length)] });

  // ---------- cielo con día, tarde y noche ----------
  const ALT = [0, 170, 420, 720, 980, 1300];
  const CIELOS = { // a cada hora, un color por altura
    alba: ['#ffd2a6', '#ff9f93', '#b98bb8', '#4a5a92', '#1a2350', '#080a1c'], dia: ['#d8f3ea', '#9adfe6', '#5bb8dc', '#2f7fb8', '#173a72', '#080c22'],
    tarde: ['#ffc48a', '#ff8a70', '#c8607f', '#5b3f7e', '#201c4c', '#080818'], noche: ['#3d4a78', '#28335f', '#1b2248', '#111637', '#0a0d26', '#050614'] };
  for (const k in CIELOS) CIELOS[k] = CIELOS[k].map(hex);
  const HORAS = [['alba', 0], ['dia', 0.1], ['dia', 0.42], ['tarde', 0.52], ['tarde', 0.62], ['noche', 0.72], ['noche', 0.93], ['alba', 1]];
  let hora = 0.5; const DURDIA = 420;
  function paleta() { let i = 0; while (i < HORAS.length - 2 && HORAS[i + 1][1] <= hora) i++; const [a, A] = HORAS[i], [b, B] = HORAS[i + 1], f = Math.max(0, Math.min(1, (hora - A) / (B - A))); noche = (a === 'noche' ? 1 - f : 0) + (b === 'noche' ? f : 0); return CIELOS[a].map((c, k) => mez(c, CIELOS[b][k], f)); }
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - 0.47);
  function cielo() {
    const pal = paleta(), k = [cam | 0, W, H, Math.floor(hora * 260)].join(); cHoriz = pal[0]; if (k === cieloK) return x.drawImage(cieloC, 0, 0); cieloK = k;
    if (!cieloC || cieloC.width !== W || cieloC.height !== H) { cieloC = document.createElement('canvas'); cieloC.width = W; cieloC.height = H; }
    const g = cieloC.getContext('2d'), im = g.createImageData(W, H), d = new Uint32Array(im.data.buffer), P = 11;
    for (let y = 0; y < H; y++) {
      const h = Math.max(0, cam * 0.8 + H - y - BASE); let i = 0; while (i < ALT.length - 2 && ALT[i + 1] < h) i++; const c = mez(pal[i], pal[i + 1], Math.min(1, (h - ALT[i]) / (ALT[i + 1] - ALT[i])));
      const q = [0, 1, 2, 3].map(b => { const o = BAY[(y & 3) * 4 + b] * P, z = v => Math.max(0, Math.min(255, Math.round((v + o) / P) * P)); return (255 << 24) | (z(c[2]) << 16) | (z(c[1]) << 8) | z(c[0]); });
      for (let X = 0, o = y * W; X < W; X++) d[o + X] = q[X & 3];
    }
    g.putImageData(im, 0, 0); x.drawImage(cieloC, 0, 0);
  }
  function astros() {
    const op = Math.max(noche, 0);
    for (let i = 0; i < 190; i++) { const alt = az(i) * 1500 + 120, y = H - BASE - alt + cam * 0.8, X = az(i + 900) * W; if (y < 0 || y > H) continue; const a = Math.min(1, op * 0.9 + Math.max(0, (alt - 760) / 260)); if (a < 0.08) continue; x.globalAlpha = a * (Math.sin(t * 2 + i) > 0.7 ? 1 : 0.6); R('#ffffff', X, y, 1, 1); if (i % 19 === 0) { x.globalAlpha *= 0.5; R('#cfe0ff', X - 2, y, 5, 1); R('#cfe0ff', X, y - 2, 1, 5); } } x.globalAlpha = 1;
    // el sol sale, sube y se pone
    if (hora < 0.7) { const f = hora / 0.7, sx = W * (0.08 + f * 0.84), sy = H - BASE - 60 - Math.sin(f * Math.PI) * 210 + cam * 0.7; if (sy < H + 40 && sy > -50) { halo(sx, sy, 90, '#ffdf9a', 0.4); disco(sx, sy, 19, '#ffe9a8'); disco(sx - 2, sy - 2, 15, '#fff7d6'); } }
    if (noche > 0) { const f = ((hora + 0.32) % 1) / 0.5, lx = W * (0.1 + f * 0.8), ly = H - BASE - 90 - Math.sin(f * Math.PI) * 190 + cam * 0.7; x.globalAlpha = noche; if (ly < H + 30 && ly > -30) { halo(lx, ly, 60, '#b9c8ff', 0.3); disco(lx, ly, 13, '#eef1ff'); disco(lx + 5, ly - 4, 11, css(mez(cHoriz, [16, 20, 50], 0.8))); } x.globalAlpha = 1; }
    // luna y planeta de verdad, ya en el espacio
    const yl = H - BASE - 1010 + cam * 0.84; if (yl > -60 && yl < H + 60) { halo(W * 0.9, yl, 80, '#c8d4ff', 0.2); disco(W * 0.9, yl, 40, '#c9d0df'); disco(W * 0.9 - 5, yl - 5, 33, '#dfe4ef'); for (const [a, b, r] of [[-16, -14, 8], [8, 6, 6], [-8, 16, 5], [-24, 6, 4], [6, -22, 4]]) { disco(W * 0.9 + a, yl + b, r, '#b4bccf'); disco(W * 0.9 + a + 1, yl + b + 1, r - 1, '#c3cadb'); } }
    const yp = H - BASE - 1170 + cam * 0.9; if (yp > -70 && yp < H + 70) { const px = W * 0.07; disco(px, yp, 38, '#a8503f'); for (let j = -37; j < 38; j++) if ((j + 40) % 9 < 5) { const a = Math.floor(Math.sqrt(38 * 38 - j * j)); R(j % 2 ? '#c96d4f' : '#d98a62', px - a, yp + j, a * 2, 1); } for (let i = -70; i <= 70; i++) if (Math.abs(i) > 30 || i * 0.2 > 0) R(i & 1 ? '#ffe0b0' : '#d9a878', px + i, yp + i * 0.2, 2, 3); }
  }
  const NUBE = {}; function nube(i) { // cada nube, hecha de bolas y sombreada
    if (NUBE[i]) return NUBE[i]; const c = document.createElement('canvas'); c.width = 110; c.height = 44; const gx = x; x = c.getContext('2d'); const b = Array.from({ length: 7 }, (_, k) => [18 + k * 12 + az(i * 9 + k) * 6, 28 - Math.sin((k + 0.5) / 7 * Math.PI) * 11 + az(i * 7 + k) * 4, 7 + Math.sin((k + 0.5) / 7 * Math.PI) * 7 | 0]);
    for (const [a, y, r] of b) disco(a, y + 2, r, '#d9b9c9'); for (const [a, y, r] of b) disco(a, y, r, '#f7e6e6'); for (const [a, y, r] of b) disco(a - 1, y - 2, Math.max(2, r - 3), '#ffffff'); x.clearRect(0, 36, 110, 10); x = gx; return NUBE[i] = c; }
  function nubes(cerca) { for (let i = cerca ? 14 : 0; i < (cerca ? 18 : 14); i++) { const p = cerca ? 1.12 : 0.82, y = H - BASE - (170 + az(i + 50) * 640) + cam * p, v = 2 + az(i) * 4 + (cerca ? 6 : 0), X = (az(i + 70) * (W + 220) + t * v) % (W + 220) - 110; if (y < -46 || y > H) continue; x.globalAlpha = (cerca ? 0.55 : 0.92) * (1 - noche * 0.62); x.drawImage(nube(i), X | 0, y | 0); } x.globalAlpha = 1; }
  const CIUDAD = {}; function ciudad(capa) { // tres filas de edificios pintadas una vez por hora
    const k = capa + '|' + W + '|' + Math.floor(hora * 60); if (CIUDAD[capa] && CIUDAD[capa].k === k) return CIUDAD[capa].c;
    const c = document.createElement('canvas'); c.width = W; c.height = 190; const gx = x; x = c.getContext('2d'); const [prof, alt, s, an] = [[0.62, 176, 7, 20], [0.4, 128, 31, 26], [0.16, 84, 53, 32]][capa];
    const base = css(mez(mez([74, 52, 92], [22, 22, 54], noche), cHoriz, prof * (1 - noche * 0.45))), lat = css(mez(mez([54, 38, 74], [16, 16, 42], noche), cHoriz, prof * (1 - noche * 0.45)));
    for (let i = 0, X = -6; X < W; i++) {
      const w = an + Math.floor(az(i * s) * an), h = Math.floor(alt * (0.35 + az(i * s + 3) * 0.65)), Y = 190 - h, tipo = Math.floor(az(i * s + 9) * 5);
      R(base, X, Y, w - 1, h); R(lat, X + w - 6, Y, 5, h); if (tipo === 0) { R(base, X + 4, Y - 7, w - 12, 7); R(base, X + (w >> 1) - 1, Y - 19, 2, 12); } if (tipo === 1) for (let q = 0; q < 6; q++) R(base, X + q * 2, Y - q * 2, w - 1 - q * 4, 2); if (tipo === 2) { R(base, X + 3, Y - 9, 9, 9); R(lat, X + 2, Y - 10, 11, 2); } if (tipo === 3) R(base, X + 5, Y - 15, 1, 15);
      for (let yy = 6; yy < h - 4; yy += 7) for (let xx = 3; xx < w - 8; xx += 5) { const l = az(i * 97 + yy * 13 + xx + s); if (l < noche * 0.55 + 0.1) { R(l < 0.06 ? '#a5e8ff' : l < 0.2 ? '#ffd98a' : '#ffbe6b', X + xx, Y + yy, 3, 4); } else R(lat, X + xx, Y + yy, 3, 4); } X += w;
    }
    x = gx; CIUDAD[capa] = { k, c }; return c;
  }
  function fondo() {
    cielo(); astros(); nubes(false);
    for (let c = 0; c < 3; c++) { const y = H - BASE - 190 + 6 + cam * [0.45, 0.62, 0.82][c]; if (y < H) { x.drawImage(ciudad(c), 0, y | 0); } }
    if (cam < 320) { const y = H - BASE - 40 + cam * 0.82, g = x.createLinearGradient(0, y - 60, 0, y + 44), k = cHoriz.map(v => v | 0).join(','); g.addColorStop(0, `rgba(${k},0)`); g.addColorStop(1, `rgba(${k},.5)`); x.fillStyle = g; x.fillRect(0, y - 60, W, 104); }
  }

  // ---------- personas ----------
  const PIEL = ['#8d5a3a', '#a86f47', '#c08a5c', '#7a4a30', '#b57b50'], PELO = ['#1b1526', '#2c1d1a', '#231a30', '#3a2a28', '#77777f'], ROPA = ['#22a39f', '#f2545b', '#ffdf6b', '#3f7fe0', '#fff8ec', '#ff9a3d', '#8656d1', '#56c46a', '#ff9cc7'];
  // figura de cuerpo entero: X centro, Y pies. paso: 0 quieta, 1 andando, 2 tecleando
  function figura(X, Y, [piel, pelo, ropa, pein, ext], paso, fase, dir) {
    const p = PAL[piel] || piel, q = PAL[pelo] || pelo, r = PAL[ropa] || ropa, d = dir < 0 ? -1 : 1, b = paso === 1 ? (Math.floor(fase * 8) & 1) : 0, z = (c, a, y, w, h) => R(c, d > 0 ? X + a : X - a - w, Y + y, w, h), k = '#1b1526';
    if (paso !== 2) { const s = paso === 1 ? Math.round(Math.sin(fase * 12) * 2.4) : 0; z('#2b2b45', -3 + s, -7, 3, 6); z('#20203a', 0 - s, -7, 3, 6); z(k, -3 + s, -1, 4, 1); z(k, 0 - s, -1, 4, 1); }
    z(osc(r, 0.7), -5, -16 - b, 10, 10); z(r, -4, -15 - b, 8, 8); z(osc(r, 0.25), -4, -15 - b, 2, 8); z(cla(r, 0.25), 1, -15 - b, 2, 1);
    if (paso === 2) { const a = Math.floor(fase * 9) & 1; z(r, 2, -13, 4, 3); z(p, 6, -12 + a, 3, 2); } else { const s = paso === 1 ? Math.round(Math.sin(fase * 12) * 2) : 0; z(osc(r, 0.15), 0 - s, -14 - b, 3, 5); z(p, 0 - s, -9 - b, 3, 2); }
    z(k, -5, -26 - b, 10, 10); z(p, -4, -25 - b, 8, 8); z(osc(p, 0.18), -4, -25 - b, 2, 8); z(q, -4, -26 - b, 8, 3); z(q, -5, -25 - b, 3, pein === 'largo' ? 11 : pein === 'corto' || pein === 'gorra' ? 4 : 6); if (pein === 'mono') z(q, -4, -29 - b, 5, 4); if (pein === 'trenza') z(q, -6, -20 - b, 2, 9); if (pein === 'gorra') { z(r, -5, -27 - b, 9, 3); z(r, 3, -25 - b, 4, 1); }
    const pes = Math.sin(fase * 1.7 + X) > 0.97; z(k, 1, -21 - b, 1, pes ? 1 : 2); z(k, 3, -21 - b, 1, pes ? 1 : 2); if (ext === 'gafas') { z('#e9f6ff', 0, -22 - b, 5, 1); z('#e9f6ff', 2, -21 - b, 1, 1); } if (ext === 'barba') z(q, -1, -18 - b, 5, 2); else z(osc(p, 0.4), 1, -18 - b, 2, 1);
  }
  const alguien = s => [PIEL[Math.floor(az(s) * 5)], PELO[Math.floor(az(s + 1) * 5)], ROPA[Math.floor(az(s + 2) * 9)], ['corto', 'largo', 'mono', 'trenza', 'corto'][Math.floor(az(s + 3) * 5)], az(s + 4) > 0.75 ? 'gafas' : az(s + 4) < 0.15 ? 'barba' : ''];
  function paseo(s, X, w, Y, v, cara) { const L = w * 2, d = (t * v + az(s) * L) % L, ida = d < w, px = X + (ida ? d : L - d); figura(px, Y, cara || alguien(s), 1, t * v / 26 + s, ida ? 1 : -1); return px; }
  function dice(g, q, px, Y, X, w) { const k = Math.floor((t + q * 7) / 11), l = F.frases[g.id]; if (!l || (t + q * 7) % 11 > 2.6 || az(k * 13 + q) < 0.45) return; const s = l[Math.floor(az(k + q * 5) * l.length)], a = anc(s) + 6; globoTexto(Math.max(X + 2, Math.min(X + w - a - 2, px - a / 2)), Y, s); }

  // ---------- piezas de las salas ----------
  function pared(X, Y, w, h, c, dib) { // pared con luz arriba, zócalo y suelo
    R(c, X, Y, w, h); if (dib) dib(); R(osc(c, 0.45), X, Y, w, 2); R(osc(c, 0.25), X, Y + 2, w, 2); R(osc(c, 0.3), X, Y + h - 15, w, 2); }
  function suelo(X, Y, w, h, c, tabla) { const y = Y + h - 13; R(c, X, y, w, 13); R(cla(c, 0.18), X, y, w, 1); for (let i = 0; i < w; i += tabla || 22) for (let j = 0; j < 3; j++) R(osc(c, 0.22), X + i + j * 7 % (tabla || 22), y + 1 + j * 4, 1, 4); R(osc(c, 0.18), X, y + 4, w, 1); R(osc(c, 0.22), X, y + 8, w, 1); }
  function lampara(X, Y, c, a, an) { R('#1b1526', X, Y, 1, 6); R('#3a3350', X - 6, Y + 6, 13, 3); R(c, X - 5, Y + 9, 11, 1); x.fillStyle = `rgba(${hex(c).join(',')},${a})`; x.beginPath(); x.moveTo(X - 5, Y + 10); x.lineTo(X + 6, Y + 10); x.lineTo(X + (an || 26), Y + 72); x.lineTo(X - (an || 26), Y + 72); x.fill(); }
  function planta1(X, Y) { R('#8a4a38', X - 5, Y - 8, 10, 8); R('#a65f48', X - 5, Y - 8, 10, 2); for (const [a, b, l] of [[-1, -20, 12], [-6, -16, 8], [4, -17, 9], [-9, -11, 4], [7, -12, 5]]) { R('#2f7d4a', X + a, Y + b, 3, l); R('#56c46a', X + a, Y + b, 1, l - 1); } }
  function cuadro(X, Y, w, h, c, s) { R('#1b1526', X - 1, Y - 1, w + 2, h + 2); R('#c99a4a', X, Y, w, h); R(c, X + 2, Y + 2, w - 4, h - 4); if (s) x.drawImage(SPR.lienzo(s, ''), X + (w - 12 >> 1) - 1, Y + (h - 12 >> 1) - 1); }
  function vidriera(X, Y, w, h) { R('#1b1526', X, Y, w, h); R(css(mez(cHoriz, [255, 255, 255], 0.12)), X + 2, Y + 2, w - 4, h - 4); R('rgba(255,255,255,.35)', X + 4, Y + 2, 3, h - 4); R('rgba(255,255,255,.2)', X + 9, Y + 2, 1, h - 4); R('#1b1526', X + (w >> 1) - 1, Y, 2, h); R('#1b1526', X, Y + (h >> 1), w, 2); }
  const muestra = (n, max) => n <= 0 ? 0 : Math.min(max, n <= 5 ? n : 5 + Math.floor(Math.log2(n / 5) * 1.7));
  function neon(s, X, Y, c, e) { e = e || 1; const w = anc(s) * e; halo(X + w / 2, Y + 2 * e, w * 0.7, c, 0.28); x.save(); x.translate(X | 0, Y | 0); x.scale(e, e); LETRA.poner(x, s, 0, 0, Math.sin(t * 13 + X) > -0.985 ? cla(c, 0.45) : osc(c, 0.5)); x.restore(); }
  function globoTexto(X, Y, s, c) { const w = anc(s) + 6; R('#1b1526', X - 1, Y - 1, w + 2, 11); R('#fff8ec', X, Y, w, 9); R('#fff8ec', X + 4, Y + 9, 3, 2); txt(s, X + 3, Y + 2, c || '#1b1526'); }

  // ---------- los 500 ----------
  let mano = null, proxMano = 330, multitud = null, mulW = 0;
  const celda = w => Math.floor((w - 14) / 25);
  function persona500(g, i, cx, cy, cw) { // de frente, tras su portátil
    const q = (k, X, Y, w, h) => { g.fillStyle = k; g.fillRect(X, Y, w, h); }, o = (cw - 10) >> 1, X = cx + o, pi = PIEL[Math.floor(az(i + 77) * 5)], pe = PELO[Math.floor(az(i) * 5)], ro = ROPA[Math.floor(az(i + 33) * 9)], f = az(i + 9);
    q(osc(ro, 0.35), X, cy + 7, 10, 4); q(ro, X + 1, cy + 7, 8, 4); q('#1b1526', X + 1, cy, 8, 8); q(pi, X + 2, cy + 1, 6, 6); q(osc(pi, 0.2), X + 7, cy + 2, 1, 5);
    q(pe, X + 2, cy, 6, 2); q(pe, X + 1, cy + 1, 1, f > 0.55 ? 7 : 3); q(pe, X + 8, cy + 1, 1, f > 0.55 ? 7 : 3); if (f > 0.85) q(pe, X + 3, cy - 1, 4, 1); if (f < 0.12) q(pe, X + 3, cy + 5, 4, 2);
    q('#1b1526', X + 3, cy + 3, 1, 1); q('#1b1526', X + 6, cy + 3, 1, 1); if (az(i + 5) > 0.8) { q('#dff4ff', X + 2, cy + 3, 1, 1); q('#dff4ff', X + 5, cy + 3, 1, 1); }
  }
  function pinta500(w) { const cw = celda(w), c = document.createElement('canvas'); c.width = cw * 25; c.height = 168; const g = c.getContext('2d'); for (let i = 0; i < 500; i++) { const cx = (i % 25) * cw, cy = 1 + Math.floor(i / 25) * 8; persona500(g, i, cx + (Math.floor(i / 25) & 1 ? 1 : -1), cy, cw); } mulW = w; return c; }
  const pos500 = (X, Y, w) => ({ X: X + ((w - celda(w) * 25) >> 1), Y: Y + 17, cw: celda(w) });
  function sala500(X, Y, w, h, n) {
    const v = m.E.verdad, c = v ? '#f0c98c' : '#3a4a63'; pared(X, Y, w, h, c); for (let i = 0; i < w; i += 28) R(v ? '#e6b976' : '#33425a', X + i, Y + 4, 14, h - 18);
    if (!multitud || mulW !== w) multitud = pinta500(w); const p = pos500(X, Y, w);
    if (!n) { suelo(X, Y, w, h, '#2b3650'); for (let j = 0; j < 9; j++) for (let i = 0; i < 25; i += 2) { const px = p.X + i * p.cw, py = p.Y + 14 + j * 17; R('#24304a', px, py, p.cw * 2 - 4, 3); R('#1d2740', px + 2, py + 3, 1, 5); R('#1d2740', px + p.cw * 2 - 7, py + 3, 1, 5); R('#4b5c7a', px + 8, py - 6, 9, 6); R('#17203a', px + 9, py - 5, 7, 4); } }
    else {
      x.drawImage(multitud, p.X, p.Y); const f = Math.floor(t * 8);
      for (let k = 0; k < 130; k++) { const i = Math.floor(az(k * 31 + Math.floor((f + k) / 7)) * 500), fi = Math.floor(i / 25), cx = p.X + (i % 25) * p.cw + (fi & 1 ? 1 : -1) + ((p.cw - 10) >> 1), cy = p.Y + 1 + fi * 8; if (fi > 18 || k % 3) { R((f + k) & 1 ? '#d8fff2' : '#8ff0ff', cx + 2 + (k % 5), cy + 7, 3, 1); } else { R(PIEL[Math.floor(az(i + 77) * 5)], cx + 3, cy + 3, 4, 1); } }
      for (let i = 0; i < 25; i++) { const px = p.X + i * p.cw; R('#5a6f92', px, p.Y + 165, p.cw - 1, 2); }
    }
    if (n && mano) { const i = mano.i, fi = Math.floor(i / 25), cx = p.X + (i % 25) * p.cw + (fi & 1 ? 1 : -1) + ((p.cw - 10) >> 1), cy = p.Y + 1 + fi * 8 - 3, b = Math.floor(t * 5) & 1; halo(cx + 5, cy + 2, 26, '#ffe27a', 0.5); persona500(x, i, p.X + (i % 25) * p.cw + (fi & 1 ? 1 : -1), cy, p.cw); R('#1b1526', cx + 9, cy - 5 - b, 4, 13); R(PIEL[Math.floor(az(i + 77) * 5)], cx + 10, cy - 4 - b, 2, 11); caja(cx - 1, cy - 14 - b, 9, 11, '#ffe27a'); R('#1b1526', cx + 3, cy - 12 - b, 1, 4); R('#1b1526', cx + 3, cy - 7 - b, 1, 1); }
    for (let i = 0; i < 4; i++) lampara(X + w * (i + 0.5) / 4, Y, v ? '#fff0c0' : '#bfe6ff', 0.09, 46);
    const cart = v ? 'COOPERATIVA DE LOS 500' : 'RED NEURONAL. NO ABRIR', a = anc(cart), cx = X + (w - a >> 1); caja(cx - 7, Y + 3, a + 14, 13, v ? '#2f7d4a' : '#d8434d'); txt(cart, cx, Y + 7, '#fff8ec');
    if (raton && raton.p500 != null && n) { const i = raton.p500, fi = Math.floor(i / 25), cx = p.X + (i % 25) * p.cw + (fi & 1 ? 1 : -1) + ((p.cw - 10) >> 1), cy = p.Y + 1 + fi * 8; persona500(x, i, p.X + (i % 25) * p.cw + (fi & 1 ? 1 : -1), cy - 3, p.cw); x.strokeStyle = '#ffe27a'; x.lineWidth = 1; x.strokeRect(cx - 0.5, cy - 4.5, 11, 13); }
  }

  // ---------- las demás plantas ----------
  const SALAS = {
    teclado(X, Y, w, h, n) {
      const f = Y + h - 6; pared(X, Y, w, h, '#6fb3a2', () => { for (let i = 0; i < w; i += 16) R('#67aa99', X + i, Y, 8, h); }); suelo(X, Y, w, h, '#3f7568'); cuadro(X + w - 98, Y + 10, 62, 16, '#fff0c8'); txt('Y YO A TI MAMA', X + w - 95, Y + 15, '#b8434f');
      R('#3a5f63', X, f - 4, w, 2); const k = muestra(n, Math.floor((w - 90) / 27)); for (let i = 0; i < k; i++) {
        const px = X + 10 + i * 27, sal = Math.sin(t * 3 + i * 1.7) > 0.8 ? 1 : 0, py = Y + 20 - sal, fr = Math.floor(t * 1.3 + i * 0.7); sombra(px + 10, f, 12); R('#1b1526', px + 9, Y, 1, 20 - sal); caja(px, py, 21, 50, '#2b2540'); R('#bff3ff', px + 2, py + 5, 17, 32); R('#dffaff', px + 2, py + 5, 17, 3); R('#1b1526', px + 7, py + 2, 7, 1);
        for (let j = 0; j < 5; j++) { const l = 5 + Math.floor(az(fr + j * 7 + i * 13) * 7), der = (fr + j) & 1; R(der ? '#56c46a' : '#ffffff', px + (der ? 18 - l : 3), py + 9 + j * 5, l, 4); R(der ? '#9be8a8' : '#c8d8e0', px + (der ? 19 - l : 4), py + 10 + j * 5, l - 2, 1); }
        for (let a = 0; a < 3; a++) R(Math.floor(t * 4 + i) % 3 === a ? '#ffdf6b' : '#8a80a8', px + 2 + a * 6, py + 38, 5, 2); for (let a = 0; a < 5; a++) for (let b = 0; b < 2; b++) R((Math.floor(t * 9 + i * 3) % 10) === a + b * 5 ? '#ff9a3d' : '#5d5578', px + 3 + a * 3, py + 42 + b * 3, 2, 2);
        x.fillStyle = 'rgba(255,255,255,.22)'; x.beginPath(); x.moveTo(px + 3, py + 20); x.lineTo(px + 13, py + 5); x.lineTo(px + 18, py + 5); x.lineTo(px + 3, py + 28); x.fill(); }
      planta1(X + w - 14, f); },
    chatbot(X, Y, w, h, n) {
      const f = Y + h - 6; pared(X, Y, w, h, '#f3bccd', () => { for (let j = 0; j < 6; j++) for (let i = 0; i < w / 18; i++) R('#eeb0c4', X + i * 18 + (j & 1) * 9, Y + 6 + j * 12, 3, 3); }); suelo(X, Y, w, h, '#c98aa4', 30); { const q = anc('¡EXCELENTE PREGUNTA!'), a = X + (w - q >> 1); caja(a - 6, Y + 4, q + 12, 13, '#4a2348'); neon('¡EXCELENTE PREGUNTA!', a, Y + 8, '#ff7fb5'); };
      const FR = ['¡CLARO!', '¡GENIAL!', 'PERDON', '¡TIENES RAZON!', '¡OTRA VEZ!', '¡QUE LISTO!', 'LO SIENTO', '¡AQUI ESTA!'], k = muestra(n, Math.floor(w / 34)); for (let i = 0; i < k; i++) {
        const px = X + 8 + i * 34, py = Y + 38, ab = Math.sin(t * 6 + i * 2) > 0, sal = Math.sin(t * 2.5 + i) > 0.6 ? 1 : 0; sombra(px + 12, f + 1, 14); R('#8a5a78', px - 2, f - 13, 28, 3); R('#6e4462', px, f - 10, 3, 9); R('#6e4462', px + 21, f - 10, 3, 9); R('#4d5866', px + 8, f - 17, 8, 4);
        caja(px, py - sal, 24, 20, '#e8edf0'); R('#22304a', px + 3, py + 3 - sal, 18, 13); R('#2d4166', px + 3, py + 3 - sal, 18, 2); const oj = Math.sin(t * 1.1 + i * 3) > 0.96 ? 1 : 3; R('#8ff0ff', px + 7, py + 7 - sal, 2, oj); R('#8ff0ff', px + 15, py + 7 - sal, 2, oj); R('#ff9cc7', px + 9, py + 12 - sal, 6, ab ? 2 : 1); R('#ff9cc7', px + 5, py + 11 - sal, 2, 1); R('#ff9cc7', px + 17, py + 11 - sal, 2, 1); R('#d8434d', px + 11, py - 4 - sal, 2, 4); R('#ff7d7d', px + 10, py - 6 - sal, 4, 3);
        const c = (t * 0.5 + i * 0.37) % 1.6; if (c < 1 && i % 2 === Math.floor(t * 0.5) % 2) { const s = FR[(i + Math.floor(t * 0.31)) % FR.length], tw = anc(s) + 6; globoTexto(Math.max(X + 2, Math.min(X + w - tw - 2, px + 12 - tw / 2)), py - 19, s, '#8656d1'); } } },
    manos(X, Y, w, h, n) {
      const f = Y + h - 6; pared(X, Y, w, h, '#f6e2bd', () => { for (let i = 0; i < w; i += 40) R('#efd6a8', X + i, Y, 1, h); }); suelo(X, Y, w, h, '#b98a55', 26); for (let i = 0; i < 26; i++) R(['#f2545b', '#3f7fe0', '#ffdf6b', '#56c46a', '#8656d1'][i % 5], X + az(i + 3) * w, f - 5 + az(i + 40) * 10, 2 + az(i) * 4, 1 + (i & 1)); for (const a of [0.2, 0.62]) { vidriera(X + w * a, Y + 3, 40, 12); }
      const k = muestra(n, Math.floor((w - 26) / 38)); for (let i = 0; i < k; i++) { const px = X + 8 + i * 38, c = ['#a5e8ff', '#ffdf6b', '#cfb3ff', '#ff9cc7', '#b9f0b0'][i % 5]; sombra(px + 15, f, 17); R('#7a4a2c', px + 4, Y + 48, 2, 34); R('#7a4a2c', px + 24, Y + 48, 2, 34); R('#5e3527', px + 14, Y + 14, 2, 60); caja(px, Y + 20, 30, 38, '#a06a3e'); R(c, px + 3, Y + 23, 24, 32); R(osc(c, 0.15), px + 3, Y + 46, 24, 9);
        const fz = Math.floor(t * 0.5 + i * 1.7), ded = 5 + (fz * 3 + i) % 7; const an = ded < 7 ? 2 : 1, pa = ded * (an + 1) - 1, hx = px + 15 - (pa >> 1); R('#c98a62', hx - 1, Y + 41, pa + 2, 11); R('#f0b48a', hx, Y + 40, pa, 11); R('#e0a074', hx, Y + 47, pa, 4); R('#fbd0ab', hx, Y + 41, pa, 1); for (let d = 0; d < ded; d++) { const m1 = Math.abs(d - (ded - 1) / 2) / ded, l = Math.round(15 - m1 * 12) + (d * 5 + i) % 3, dx = hx + d * (an + 1); R('#f0b48a', dx, Y + 41 - l, an, l); R('#fbd0ab', dx, Y + 41 - l, an, 2); R('#c98a62', dx + an, Y + 41 - l + 3, 1, l - 3); } R('#f0b48a', hx + pa, Y + 42, 3, 3); R('#e0a074', hx + pa + 1, Y + 45, 2, 1); }
      const bx = X + 14 + ((Math.sin(t * 0.7) + 1) / 2) * Math.max(20, k * 38 - 40), by = Y + 34 + Math.sin(t * 5) * 6; R('#4d5866', X, Y + 5, w, 2); R('#a9b4bd', bx - 4, Y + 4, 9, 6); R('#a9b4bd', bx, Y + 10, 2, by - Y - 10); R('#4d5866', bx - 2, by - 2, 6, 4); R('#94593a', bx, by + 2, 2, 5); R('#f2545b', bx - 1, by + 7, 4, 3); },
    agentes(X, Y, w, h, n) {
      const f = Y + h - 6; pared(X, Y, w, h, '#46506e', () => { for (let i = 0; i < w; i += 34) { R('#3d4662', X + i, Y, 1, h); } }); suelo(X, Y, w, h, '#2e3450', 34); for (let i = 0; i < 5; i++) lampara(X + w * (i + 0.5) / 5, Y, '#ffe9b0', 0.06, 30);
      caja(X + 12, Y + 12, 76, 32, '#f4f1e6'); const g = Math.floor(t * 0.8); for (let i = 0; i < 9; i++) { const v = 5 + i * 1.6 + az(g + i) * 6; R(['#f2545b', '#3f7fe0', '#56c46a'][i % 3], X + 18 + i * 7, Y + 40 - v, 5, v); } for (let i = 0; i < 16; i++) R('#1b1526', X + 17 + i * 4, Y + 30 - i * 0.8 - az(g + i) * 3, 3, 1);
      caja(X + w - 82, Y + 12, 70, 30, '#2b3450'); for (let i = 0; i < 12; i++) { R(['#ffdf6b', '#ff9cc7', '#a5e8ff', '#b9f0b0'][i % 4], X + w - 78 + (i % 6) * 11, Y + 16 + Math.floor(i / 6) * 12, 9, 9); R('#00000030', X + w - 77 + (i % 6) * 11, Y + 19 + Math.floor(i / 6) * 12, 6, 1); R('#00000030', X + w - 77 + (i % 6) * 11, Y + 22 + Math.floor(i / 6) * 12, 4, 1); } neon('SINERGIA', X + (w - anc('SINERGIA') * 2 >> 1), Y + 16, '#5fd3e6', 2);
      const k = muestra(n, Math.floor((w - 50) / 24)), an = Math.max(60, k * 24 + 14), x0 = X + (w - an >> 1); for (let i = 0; i < k; i++) { const px = x0 + 18 + i * 24, py = f - 2 + (Math.sin(t * 5 + i * 2.1) > 0.9 ? -1 : 0); figura(px, py, ['c', 'k', 'k', 'corto'], 2, t + i, i % 2 ? -1 : 1); R('#0d0a16', px - 4, py - 22, 8, 2); R('#f2545b', px - 1, py - 15, 2, 5); R('#fff8ec', px - 2, py - 16, 4, 1); if ((Math.floor(t * 0.7) + i * 5) % 9 === 0) globoTexto(px - 8, py - 40, ['¿?', 'ACTA', 'OKR', 'SYNC', 'KPI'][i % 5]); }
      R('#1b1526', x0 - 1, f - 12, an + 2, 7); R('#8a4f30', x0, f - 11, an, 4); R('#b87347', x0, f - 11, an, 1); R('rgba(255,255,255,.18)', x0 + 8, f - 9, an - 16, 1); R('#5e3527', x0 + 8, f - 5, 5, 6); R('#5e3527', x0 + an - 13, f - 5, 5, 6); for (let i = 0; i < k; i += 2) { R('#fff8ec', x0 + 28 + i * 24, f - 15, 4, 4); R('rgba(255,255,255,.4)', x0 + 29 + i * 24 + (Math.floor(t * 3) & 1), f - 20, 1, 4); } },
    granja(X, Y, w, h, n) {
      const f = Y + h - 6; pared(X, Y, w, h, '#17353f', () => { for (let i = 0; i < w; i += 20) for (let j = 0; j < 5; j++) R('#13303a', X + i + (j & 1) * 10, Y + j * 16, 18, 1); }); suelo(X, Y, w, h, '#1f464c', 16); for (let i = 0; i < w; i += 3) R('#c9a24a', X + i, f + 3 + az(i) * 3, 2, 1);
      const k = muestra(n, Math.floor((w - 96) / 25)); for (let i = 0; i < k; i++) { const px = X + 5 + i * 25; caja(px, Y + 12, 23, 66, '#22333d'); for (let j = 0; j < 7; j++) { const py = Y + 16 + j * 8, s = az(i * 50 + j * 7 + Math.floor(t * 5 + i)); R('#0d1a20', px + 3, py, 17, 7); R(s > 0.55 ? '#56e07a' : s > 0.25 ? '#2ad0c8' : '#ff5a5f', px + 4, py + 1, 2, 1); R(s > 0.4 ? '#ffdf6b' : '#31454e', px + 4, py + 4, 2, 1); const cx = px + 14, cy = py + 3; R('#3d5a66', cx - 3, cy - 2, 7, 5); R('#0d1a20', cx - 2, cy - 1, 5, 3); const q = Math.floor(t * 14 + i + j) & 1; R('#8fb4c0', q ? cx - 2 : cx, q ? cy : cy - 1, q ? 5 : 1, q ? 1 : 3); } halo(px + 11, Y + 46, 22, '#2ad0c8', 0.08); }
      for (let i = 0; i < k * 3; i++) { const q = (t * 13 + az(i) * 60) % 62; x.globalAlpha = Math.max(0, 0.7 - q / 66); R(i % 3 ? '#ff9a3d' : '#ffdf6b', X + 6 + az(i + 5) * k * 25 + Math.sin(t * 2 + i) * 2, Y + 72 - q, 2, 2); } x.globalAlpha = 1;
      // el granjero y la vaca de datos
      const vx = X + w - 48, vy = f, c = Math.sin(t * 1.3) > 0.5 ? 1 : 0; sombra(vx + 10, vy + 1, 18); R('#1b1526', vx - 7, vy - 22, 32, 16); R('#fff8ec', vx - 6, vy - 21, 30, 14); R('#3a3350', vx, vy - 21, 8, 7); R('#3a3350', vx + 14, vy - 17, 7, 8); R('#3a3350', vx - 6, vy - 13, 4, 6); for (const a of [-4, 1, 15, 20]) { R('#fff8ec', vx + a, vy - 7, 3, 6); R('#1b1526', vx + a, vy - 1, 3, 2); } R('#1b1526', vx + 21, vy - 27 + c, 13, 12); R('#fff8ec', vx + 22, vy - 26 + c, 11, 10); R('#ffb6cf', vx + 27, vy - 20 + c, 7, 5); R('#1b1526', vx + 25, vy - 24 + c, 2, 2); R('#1b1526', vx + 29, vy - 18 + c, 1, 1); R('#1b1526', vx + 32, vy - 18 + c, 1, 1); R('#e8d8b0', vx + 22, vy - 29 + c, 2, 3); R('#e8d8b0', vx + 30, vy - 29 + c, 2, 3); R('#56e07a', vx + 6, vy - 13, 6, 3); if (Math.floor(t * 0.4) % 4 === 0) globoTexto(vx - 4, vy - 42, 'MU.EXE'); figura(X + w - 66, f, ['c', 'm', 'r', 'corto', 'barba'], 0, t, 1); R('#e0b34a', X + w - 74, f - 28, 16, 2); R('#e0b34a', X + w - 71, f - 31, 9, 4); R('#8a5a30', X + w - 58, f - 26, 2, 26); R('#a9b4bd', X + w - 61, f - 31, 1, 6); R('#a9b4bd', X + w - 58, f - 31, 2, 6); R('#a9b4bd', X + w - 54, f - 31, 1, 6); R('#a9b4bd', X + w - 61, f - 26, 8, 1); },
    razonador(X, Y, w, h, n) {
      const f = Y + h - 6; pared(X, Y, w, h, '#ddd2ef', () => { for (let i = 0; i < w; i += 46) { elipse(X + i + 23, Y + 34, 16, 24, '#c8b9e2'); R('#c8b9e2', X + i + 7, Y + 34, 32, 60); } }); suelo(X, Y, w, h, '#a897c8', 24); for (let i = 0; i <= w / 46; i++) { const px = X + i * 46 - 5; R('#f7f2ff', px, Y + 8, 10, h - 20); R('#cdbfe6', px + 7, Y + 8, 3, h - 20); R('#e6dcf6', px + 3, Y + 8, 1, h - 20); R('#f7f2ff', px - 3, Y + 4, 16, 5); R('#cdbfe6', px - 3, Y + 9, 16, 1); R('#f7f2ff', px - 3, Y + h - 16, 16, 5); }
      const k = muestra(n, Math.floor((w - 20) / 46)); for (let i = 0; i < k; i++) { const px = X + 13 + i * 46, py = Y + 28; sombra(px + 11, f, 16); caja(px - 1, f - 15, 26, 15, '#b9aacb'); txt('E=?', px + 6, f - 10, '#6d5a94'); // pensador de mármol
        R('#8f84a8', px + 4, py + 18, 16, 17); R('#efeaf7', px + 5, py + 19, 12, 9); R('#d3c9e4', px + 14, py + 19, 4, 14); R('#efeaf7', px + 3, py + 27, 15, 5); R('#efeaf7', px + 3, py + 27, 4, 8); R('#d3c9e4', px + 7, py + 20, 3, 8); R('#8f84a8', px + 6, py + 6, 12, 13); R('#efeaf7', px + 7, py + 7, 10, 11); R('#d3c9e4', px + 14, py + 8, 3, 10); R('#efeaf7', px + 6, py + 17, 3, 6); R('#6d5a94', px + 9, py + 11, 1, 2); R('#6d5a94', px + 12, py + 11, 1, 2); R('#6d5a94', px + 9, py + 10, 5, 1);
        const c = Math.sin(t * 2 + i * 1.4) * 0.5 + 0.5; halo(px + 12, py + 6, 16, '#ff7fc0', 0.15 + c * 0.25); R('#ff9cc7', px + 8, py + 3, 8, 4); R('#ffc4de', px + 9 + Math.floor(t * 4 + i) % 5, py + 4, 2, 2); const fr = Math.floor(t * 0.9 + i * 2.3) % 6; if (fr < 4) for (let d = 0; d <= fr; d++) disco(px + 16 + d * 4, py - 2 - d * 3, 1 + (d > 1), '#fff'); else globoTexto(Math.min(X + w - 34, px + 8), Y + 11, ['HOLA', '42', 'DEPENDE', '¿Y SI?', 'HMM', 'CREO QUE NO'][(i + Math.floor(t * 0.15)) % 6], '#6d3fa0'); } },
    iaia(X, Y, w, h, n) {
      const f = Y + h - 6; pared(X, Y, w, h, '#d98a6a', () => { for (let j = 0; j < 7; j++) for (let i = 0; i < w / 14; i++) { const a = X + i * 14 + (j & 1) * 7, b = Y + 6 + j * 11; R('#e8a684', a + 1, b, 2, 4); R('#e8a684', a, b + 1, 4, 2); } }); suelo(X, Y, w, h, '#8a4f3c', 28); elipse(X + 40, f, 40, 5, '#b8434f'); elipse(X + 40, f, 34, 3, '#e07a6a'); cuadro(X + 70, Y + 12, 20, 20, '#a5e8ff', 'chatbot'); cuadro(X + 94, Y + 16, 16, 16, '#ffdf6b', 'robots');
      // chimenea
      R('#6e3a34', X + 4, Y + 22, 40, 56); for (let j = 0; j < 9; j++) for (let i = 0; i < 4; i++) R('#8a4a40', X + 5 + i * 10 + (j & 1) * 3, Y + 24 + j * 6, 8, 4); R('#f0d8b0', X + 1, Y + 20, 46, 4); R('#1b1526', X + 12, Y + 48, 24, 27); for (let i = 0; i < 7; i++) { const l = 6 + az(i + Math.floor(t * 9)) * 13; R('#ff7a3d', X + 13 + i * 3, Y + 75 - l, 3, l); R('#ffdf6b', X + 14 + i * 3, Y + 75 - l * 0.5, 2, l * 0.5); } halo(X + 24, Y + 64, 52, '#ff9a3d', 0.22 + Math.sin(t * 9) * 0.03);
      // la yaya en su mecedora
      const b = Math.round(Math.sin(t * 1.6) * 1.5), yx = X + 66, yy = f; R('#5e3527', yx - 13, yy - 2, 28, 2); R('#5e3527', yx - 12 + b, yy - 30, 3, 26); R('#5e3527', yx - 12, yy - 10, 24, 3); R('#8656d1', yx - 9 + b, yy - 21, 15, 13); R('#a97be6', yx - 8 + b, yy - 20, 5, 11); R('#8656d1', yx + 2, yy - 11, 9, 8); R('#1b1526', yx - 7 + b, yy - 34, 13, 13); R('#f0b48a', yx - 6 + b, yy - 32, 11, 10); R('#d5dbe0', yx - 7 + b, yy - 35, 12, 5); disco(yx - 2 + b, yy - 38, 4, '#d5dbe0'); R('#e9f6ff', yx + b, yy - 28, 3, 3); R('#e9f6ff', yx + 4 + b, yy - 28, 2, 3); R('#1b1526', yx + 1 + b, yy - 27, 1, 1); R('#1b1526', yx + 4 + b, yy - 27, 1, 1); const ag = Math.floor(t * 6) & 1; R('#c9d0d6', yx + 6, yy - 18 + ag, 7, 1); R('#c9d0d6', yx + 7, yy - 16 - ag, 7, 1); R('#ff9cc7', yx + 9, yy - 15, 6, 8 + (Math.floor(t * 0.3) % 5)); disco(yx + 18, yy - 2, 3, '#ff9cc7');
      const k = muestra(n, Math.floor((w - 126) / 31)); for (let i = 0; i < k; i++) { const px = X + 118 + i * 31, me = Math.sin(t * 2 + i) * 1.4 | 0, c = ['#7fe0a0', '#ffdf6b', '#ff9cc7', '#cfb3ff', '#a5e8ff'][i % 5]; sombra(px + 12, f, 14); R('#1b1526', px + 11, Y, 1, 28); for (let q = -1; q < 2; q++) R(['#f2545b', '#ffdf6b', '#3f7fe0'][q + 1], px + 10 + q * 6 + me, Y + 28 + Math.abs(q) * 2, 4, 4); R('#8a4f30', px, f - 22, 2, 22); R('#8a4f30', px + 23, f - 22, 2, 22); caja(px + me * 0.5, f - 18, 25, 14, '#f6ead6'); R('#1b1526', px + 5, f - 30, 15, 13); R(c, px + 6, f - 29, 13, 12); R(cla(c, 0.5), px + 6, f - 29, 13, 2); const du = Math.sin(t * 0.8 + i * 2) > 0.3; R('#1b1526', px + 9, f - 25, 2, du ? 1 : 3); R('#1b1526', px + 14, f - 25, 2, du ? 1 : 3); R('#ffb6cf', px + 11, f - 20, 3, 2); if (du) txt('Z', px + 21, f - 36 - (t * 4 + i * 3) % 8, '#fff8ec'); for (let q = 0; q < 6; q++) R('#d9c8ae', px + 2 + q * 4, f - 17, 1, 12); } },
    lunar(X, Y, w, h, n) {
      const f = Y + h - 6; R('#0a0d22', X, Y, w, h); for (let i = 0; i < 90; i++) { x.globalAlpha = Math.sin(t * 2 + i) > 0.6 ? 1 : 0.5; R('#dfe8ff', X + az(i) * w, Y + az(i + 90) * 50, 1, 1); } x.globalAlpha = 1; const ex = X + 44, ey = Y + 24; halo(ex, ey, 34, '#6fb0ff', 0.35); disco(ex, ey, 17, '#2f6fd0'); disco(ex - 2, ey - 2, 14, '#4a8ff0'); for (const [a, b, c, d] of [[-10, -8, 11, 5], [-6, -3, 7, 6], [2, 4, 9, 5], [5, -9, 6, 4], [-12, 6, 5, 3]]) R('#56c46a', ex + a, ey + b, c, d); for (const [a, b, c] of [[-13, 0, 12], [0, -12, 9], [-4, 11, 13]]) R('rgba(255,255,255,.8)', ex + a, ey + b, c, 2);
      R('#8f97ac', X, f - 20, w, 30); for (let i = 0; i < w; i += 2) { const a = Math.sin(i * 0.05) * 4 + Math.sin(i * 0.13) * 2; R('#8f97ac', X + i, f - 24 - a, 2, 8); R('#c9cfdd', X + i, f - 24 - a, 2, 1); } R('#b4bbcb', X, f - 9, w, 18); R('#d5dae6', X, f - 9, w, 1); for (let i = 0; i < 11; i++) { const a = X + 8 + az(i + 3) * (w - 30), b = f - 5 + az(i + 8) * 8; elipse(a, b, 7, 2, '#9199ad'); elipse(a + 1, b + 1, 5, 1, '#a5adbf'); }
      const k = muestra(n, Math.floor((w - 90) / 38)); for (let i = 0; i < k; i++) { const px = X + 82 + i * 38, py = f - 8; x.save(); x.beginPath(); x.rect(px - 16, py - 22, 34, 22); x.clip(); disco(px, py, 16, '#1b2a4a'); x.globalAlpha = 0.45; disco(px, py, 15, '#9fe4ff'); x.globalAlpha = 1; x.restore(); for (let j = 0; j < 3; j++) { R('#2b3450', px - 9 + j * 7, py - 11, 5, 11); R(az(i * 9 + j + Math.floor(t * 4)) > 0.5 ? '#56e07a' : '#ff5a5f', px - 8 + j * 7, py - 9, 1, 1); R('#5fd3e6', px - 8 + j * 7, py - 6 + (Math.floor(t * 5 + j) % 4), 3, 1); } R('rgba(255,255,255,.7)', px - 8, py - 11, 2, 4); R('rgba(255,255,255,.7)', px - 6, py - 13, 3, 2); R('#6b7590', px - 17, py - 1, 35, 3); if (i % 3 === 1) { R('#c9cfdd', px + 15, py - 24, 1, 24); R('#f2545b', px + 16, py - 24 + (Math.floor(t * 3) & 1), 9, 5); } }
      const s = (t * 16) % (w + 60) - 30, sy = f - 2 - Math.abs(Math.sin(t * 1.8)) * 17; if (s > 4 && s < w - 14) { sombra(X + s, f + 1, 6); R('#1b1526', X + s - 6, sy - 21, 12, 12); R('#fff8ec', X + s - 5, sy - 20, 10, 10); R('#ff9a3d', X + s - 2, sy - 18, 7, 5); R('#ffd08a', X + s + 1, sy - 17, 2, 1); R('#fff8ec', X + s - 4, sy - 10, 8, 7); R('#c9cfdd', X + s - 7, sy - 11, 3, 8); R('#f2545b', X + s, sy - 8, 2, 2); R('#dfe4ee', X + s - 4, sy - 3, 3, 3); R('#dfe4ee', X + s + 1, sy - 3, 3, 3); } },
    cerebro(X, Y, w, h, n) {
      const f = Y + h - 6; for (let j = 0; j < h; j += 4) R(css(mez([26, 138, 168], [8, 44, 84], j / h)), X, Y + j, w, 4); x.globalAlpha = 0.1; x.fillStyle = '#c8fbff'; for (let i = 0; i < 6; i++) { const a = X + i * w / 5 - 20 + Math.sin(t * 0.4 + i) * 12; x.beginPath(); x.moveTo(a, Y); x.lineTo(a + 16, Y); x.lineTo(a + 46, Y + h); x.lineTo(a + 6, Y + h); x.fill(); } x.globalAlpha = 1;
      const b = (t * 15) % (w + 150) - 100, bl = X + b, by = Y + 44; R('#3a6fa0', bl + 6, by, 58, 20); elipse(bl + 34, by + 10, 38, 13, '#3a6fa0'); elipse(bl + 36, by + 7, 34, 8, '#4d86b8'); elipse(bl + 40, by + 17, 28, 5, '#cfe4f0'); R('#1b1526', bl + 58, by + 9, 2, 3); R('#3a6fa0', bl - 14, by + 2, 14, 5); const al = Math.sin(t * 4) * 4 | 0; R('#3a6fa0', bl - 20, by - 4 + al, 10, 5); R('#3a6fa0', bl - 20, by + 7 + al, 10, 4); R('#2f5f8c', bl + 30, by + 20, 10, 5);
      R('#c9a86a', X, f - 3, w, 10); R('#e0c48a', X, f - 3, w, 1); for (let i = 0; i < w / 14; i++) { const a = X + 5 + i * 14 + az(i) * 6, l = 10 + az(i + 4) * 18; for (let j = 0; j < l; j += 2) R(i % 3 ? '#2f8a5a' : '#e0668a', a + Math.sin(t * 1.5 + j * 0.3 + i) * 2, f - 2 - j, 2, 2); }
      const k = muestra(n, Math.floor(w / 48)); for (let i = 0; i < k; i++) { const px = X + 26 + i * 48, py = Y + 34 + Math.sin(t * 1.4 + i * 1.3) * 4, l = 0.5 + 0.5 * Math.sin(t * 3 + i * 2); halo(px, py, 26, '#ff9cc7', 0.18 + l * 0.2); R('#7a5f8a', px - 1, py + 10, 3, 60); x.globalAlpha = 0.9; elipse(px, py, 18, 13, '#8c3a62'); elipse(px, py - 1, 17, 12, '#f08ab4'); elipse(px - 4, py - 4, 10, 6, '#ffb3d0'); x.globalAlpha = 1; for (let q = 0; q < 7; q++) { const a = px - 13 + q * 4; for (let j = 0; j < 14; j += 2) R('#c2557f', a + Math.round(Math.sin(j * 0.9 + q)), py - 8 + j + (q % 3), 1, 2); } R('#8c3a62', px, py - 12, 1, 22); const c = Math.floor(t * 9 + i * 5) % 26; R('#ffef9a', px - 13 + c, py - 6 + Math.sin(c) * 5, 3, 2); }
      for (let i = 0; i < 26; i++) { const q = (t * (8 + az(i) * 12) + az(i + 9) * h) % h; R('rgba(220,250,255,.7)', X + az(i + 3) * w + Math.sin(t * 2 + i) * 2, Y + h - 10 - q, 1 + (i % 3 === 0), 1 + (i % 3 === 0)); } },
    universos(X, Y, w, h, n) {
      const f = Y + h - 6; pared(X, Y, w, h, '#2a1a45', () => { for (let i = 0; i < w; i += 30) { R('#241640', X + i, Y, 2, h); R('#35225a', X + i + 2, Y, 1, h); } }); suelo(X, Y, w, h, '#1a1030', 20); for (let i = 0; i < w; i += 6) R(Math.floor(t * 8 - i / 6) % 9 === 0 ? '#ff9cf0' : '#6a3f9a', X + i, Y + 6, 4, 1); const C = ['#ff8fc8', '#8fe4ff', '#ffdf6b', '#7fe0a0', '#cfa8ff'];
      const k = muestra(n, Math.floor((w - 20) / 44)); for (let i = 0; i < k; i++) { const px = X + 10 + i * 44, c = C[i % 5], bang = (t * 0.35 + i * 0.217) % 1; sombra(px + 16, f + 1, 19); halo(px + 16, Y + 42, 32, c, 0.22); R('#4a3568', px - 2, f - 10, 36, 11); R('#6a5191', px - 2, f - 10, 36, 2); for (let q = 0; q < 5; q++) R(az(q + i * 5 + Math.floor(t * 3)) > 0.5 ? c : '#2a1a45', px + 3 + q * 6, f - 5, 3, 2); R('#4a3568', px - 1, Y + 10, 34, 6); R('#6a5191', px - 1, Y + 10, 34, 1); R('#07040f', px + 1, Y + 16, 30, 57);
        x.save(); x.beginPath(); x.rect(px + 1, Y + 16, 30, 57); x.clip(); const cx = px + 16, cy = Y + 44, ex = Math.min(1, bang * 5); for (let s = 0; s < 14; s++) R('#8f86b8', px + 2 + az(s + i * 20) * 28, Y + 17 + az(s + i * 20 + 50) * 54, 1, 1); for (let s = 0; s < 46; s++) { const br = s & 1 ? Math.PI : 0, a = s * 0.16 + br + t * (0.5 + (i % 3) * 0.25), r = (2 + s * 0.3) * ex, py = Math.sin(a) * r * (0.55 + (i % 3) * 0.4); R(s < 8 ? '#ffffff' : s % 5 ? c : '#ffffff', cx + Math.cos(a) * r, cy + py, s < 8 ? 2 : 1, 1 + (s % 7 === 0)); } if (bang < 0.05) R('#ffffff', px + 1, Y + 16, 30, 57); x.restore(); R('rgba(255,255,255,.28)', px + 4, Y + 17, 2, 55); R('rgba(255,255,255,.12)', px + 8, Y + 17, 1, 55); R('#8f7ab8', px, Y + 16, 1, 57); R('#8f7ab8', px + 31, Y + 16, 1, 57); }
      if (k < Math.floor((w - 20) / 44)) figura(X + w - 16, f, ['m', 'g', 'w', 'mono', 'gafas'], 2, t, -1); },
    singular(X, Y, w, h, n) {
      const cx = X + w / 2, cy = Y + 40; R('#05030d', X, Y, w, h); for (let i = 0; i < 80; i++) { const a = az(i) * 6.28, d = (az(i + 9) * 170 - t * 5) % 170, r = d < 0 ? d + 170 : d; R(i % 4 ? '#8a7fc0' : '#ffffff', cx + Math.cos(a) * (r + 24) * 1.1, cy + Math.sin(a) * (r + 24) * 0.34, 1 + (r < 60), 1); } halo(cx, cy, 90, '#ff8a3d', 0.3);
      const anillo = (del) => { for (let i = 0; i < 900; i++) { const a = i * 0.618 * 6.283 + t * (1.1 - (i % 60) / 90), r = 34 + (i % 60) * 1.15, s = Math.sin(a); if ((s > 0) !== del) continue; const q = i % 60; R(q < 14 ? '#fff3c4' : q < 32 ? '#ffc45a' : q < 46 ? '#ff7a3d' : '#a8344f', cx + Math.cos(a) * r, cy + s * r * 0.24, 3, 1); } };
      anillo(false); disco(cx, cy, 29, '#fff0b8'); disco(cx, cy, 27, '#ff9a3d'); disco(cx, cy, 25, '#000000');
      if (n) { x.save(); x.beginPath(); x.arc(cx, cy, 23, 0, 7); x.clip(); R('#f0c98c', cx - 24, cy - 24, 48, 48); if (!multitud) multitud = pinta500(w); const d = multitud.width - 50; x.drawImage(multitud, cx - 24 - Math.floor((Math.sin(t * 0.12) + 1) / 2 * d), cy - 20); x.restore(); const v = 0.75 + Math.sin(t) * 0.12; x.globalAlpha = 0.35; disco(cx, cy, 25, '#000'); x.globalAlpha = 1; halo(cx, cy, 26, '#ffdf9a', 0.35 * v); }
      anillo(true); for (let i = 0; i < 5; i++) { const a = t * 0.5 + i * 1.257, px = cx + Math.cos(a) * w * 0.38, py = cy + Math.sin(a) * 20 + 6; R('#1b1526', px - 5, py - 4, 11, 8); R('#fff8ec', px - 4, py - 3, 8, 6); R('#f2545b', px - 4, py, 8, 1); R('#fff8ec', px + 4, py - 2, 2, 3); R('#8a4f30', px - 3, py - 3, 6, 1); R('rgba(255,255,255,.5)', px - 1 + (Math.floor(t * 4 + i) & 1), py - 8, 1, 4); } }
  };
  function obras(X, Y, w, h) {
    const f = Y + h - 6; pared(X, Y, w, h, '#584a5e', () => { for (let i = 0; i < w; i += 44) for (let j = 0; j < 3; j++) { R('#4f4255', X + i + (j & 1) * 22, Y + j * 28, 43, 1); R('#4f4255', X + i + (j & 1) * 22, Y + j * 28, 1, 28); } }); suelo(X, Y, w, h, '#463a4c');
    for (let i = 0; i < w; i += 52) { R('#d8a13a', X + i, Y + 6, 3, h - 8); R('#a87526', X + i + 2, Y + 6, 1, h - 8); } R('#d8a13a', X, Y + 38, w, 3); R('#8a5a30', X, Y + 35, w, 3); for (let i = 0; i < w; i += 52) for (let q = 0; q < 26; q++) R('#a87526', X + i + 3 + q * 1.9, Y + 41 + q * 1.4, 2, 2);
    const s = 'EN OBRAS', a = anc(s) * 2 + 16, cx = X + (w - a >> 1); caja(cx, Y + 14, a, 18, '#ffc83d'); x.save(); x.translate(cx + 8, Y + 18); x.scale(2, 2); LETRA.poner(x, s, 0, 0, '#1b1526'); x.restore();
    for (let k = 0; k < 2; k++) { figura(X + w * (0.24 + k * 0.5), Y + 35, [k ? 'm' : 'c', 'k', 'o', 'gorra'], 2, t + k, k ? -1 : 1); } figura(X + w * 0.5, f, ['x', 'k', 'y', 'gorra'], 0, t, 1); caja(X + 16, f - 12, 20, 12, '#94593a'); caja(X + 26, f - 22, 14, 11, '#a96a45'); if (Math.floor(t * 10) % 23 < 4) for (let i = 0; i < 6; i++) R('#ffdf6b', X + w * 0.76 - 12 + az(i + Math.floor(t * 20)) * 12, Y + 22 + az(i + 7 + Math.floor(t * 20)) * 10, 1, 1);
  }

  // la sede de Humo.ai, enfrente: crece cada año y echa humo de verdad
  function humoAi() {
    const X = (W + BW >> 1) + 9, w = W - X - 2, y = H - BASE + cam * 0.94 + 2; if (w < 26 || !m.E.ano.riv && !m.E.st.galas && m.E.ano.n < 2) return; const h = Math.min(330, 120 + m.E.ano.n * 14), Y = y - h; if (y - h > H || y < -40) return;
    const c = css(mez([92, 104, 122], [36, 42, 74], noche)), c2 = css(mez([70, 80, 98], [26, 30, 58], noche)); R('#1b1526', X - 1, Y - 1, w + 2, h + 1); R(c, X, Y, w, h); R(c2, X + w - 7, Y, 7, h); R(cla('#8a96a8', 0.2), X, Y, w, 2);
    for (let j = 46; j < h - 16; j += 9) for (let i = 3; i < w - 9; i += 8) R(az(i * 7 + j + Math.floor(t / 11 + i)) < 0.25 + noche * 0.4 ? '#ffd98a' : '#3b4a63', X + i, Y + j, 5, 5);
    R('#1b1526', X + 3, y - 14, 10, 14); R('#a5e8ff', X + 4, y - 13, 8, 13); caja(X + (w >> 1) - 6, Y + 4, 11, 36, '#241a35'); 'HUMO'.split('').forEach((l, i) => txt(l, X + (w >> 1) - 2, Y + 8 + i * 8, m.E.ano.riv && m.E.ano.riv.ya ? '#7a6a8a' : Math.sin(t * 11 + i) > -0.97 ? '#8ff0ff' : '#3d6f86'));
    R('#4d5866', X + 6, Y - 12, 8, 12); R('#a9b4bd', X + 5, Y - 13, 10, 2); for (let i = 0; i < 9; i++) { const q = (t * 9 + i * 8) % 72; x.globalAlpha = 0.55 * (1 - q / 72); disco(X + 10 + Math.sin(q * 0.09 + i) * 5, Y - 16 - q, 2 + q * 0.09 | 0, '#d9d3e4'); } x.globalAlpha = 1;
  }
  // ---------- el sótano, con la vitrina ----------
  const SOT = 146;
  function sotano(y) { // y: nivel de la calle
    const Y0 = y + 46; if (Y0 > H) return; const X = (W - BW) >> 1, h = 92, Y = Y0 + 14; R('#3b2a2e', 0, Y0, W, H - Y0 + 4); R('#2b1e24', 0, Y0, W, 2);
    for (let i = 0; i < 90; i++) { const a = az(i + 11) * W, b = Y0 + 5 + az(i + 300) * 130; R(i % 3 ? '#4d383a' : '#2e2126', a, b, 3 + az(i) * 6, 2 + (i & 1)); } for (const [a, b] of [[14, 40], [W - 30, 70], [22, 96]]) { R('#e8dcc4', a, b + Y0, 9, 2); R('#e8dcc4', a - 1, b + Y0 - 1, 2, 4); R('#e8dcc4', a + 8, b + Y0 - 1, 2, 4); } R('#7a8a98', 0, Y0 + 30, X, 5); R('#a9b4bd', 0, Y0 + 30, X, 1); R('#7a8a98', X + BW, Y0 + 58, W, 5); R('#a9b4bd', X + BW, Y0 + 58, W, 1);
    R('#1b1526', X - 7, Y - 5, BW + 14, h + 12); R('#6d4d63', X - 6, Y - 4, BW + 12, 4); x.save(); x.beginPath(); x.rect(X, Y, BW, h); x.clip(); pared(X, Y, BW, h, '#4a3040', () => { for (let j = 0; j < 9; j++) for (let i = 0; i < BW / 18 + 1; i++) R('#553849', X + i * 18 + (j & 1) * 9 - 9, Y + j * 9, 16, 7); }); suelo(X, Y, BW, h, '#6b4a34', 24); x.restore();
    const s = 'MUSEO DE LO QUE HICIMOS', a = anc(s); caja(X + (BW - a >> 1) - 6, Y + 4, a + 12, 12, '#c99a4a'); txt(s, X + (BW - a >> 1), Y + 7, '#3a2410');
    const n = F.vitrina.length / 2, cw = Math.floor((BW - 20) / n); F.vitrina.forEach((v, i) => { const px = X + 10 + (i % n) * cw + (cw >> 1), py = Y + (i < n ? 48 : 83), l = m.E.vit[v.id]; if (l) halo(px, py - 12, 20, '#ffdf9a', 0.35); R('#8a5a34', px - 14, py, 28, 3); R('#b8804c', px - 14, py, 28, 1); R('#5e3527', px - 12, py + 3, 2, 3); R('#5e3527', px + 10, py + 3, 2, 3); if (l) { x.drawImage(SPR.fino('v_' + v.id), px - 14, py - 26 + (Math.sin(t * 2 + i) > 0.9 ? -1 : 0)); if (l >= F.NIVELVIT) for (let q = 0; q < 3; q++) if (Math.sin(t * 4 + q * 2 + i) > 0.6) R('#fff', px - 12 + az(q + i) * 24, py - 24 + az(q + i * 3) * 20, 1, 1); } else { R('rgba(20,12,28,.5)', px - 7, py - 13, 14, 13); txt('?', px - 1, py - 9, '#8a6a7a'); } R('rgba(200,235,255,.13)', px - 14, py - 24, 28, 24); R('rgba(255,255,255,.25)', px - 12, py - 23, 1, 18); });
    paseo(777, X + 12, BW - 24, Y + h - 1, 9, ['c', 'g', 'v', 'gorra', 'barba']);
  }
  // ---------- la torre ----------
  function planta(i, X, Y) { // Y = parte de arriba, incluido el forjado
    const a = F.ias[i], h = altoP(i) - LOSA, n = m.E.ia[a.id] || 0, g = golpe[a.id] || 0, RX = X + ASC, RW = BW - ASC; if (g > 0) Y -= Math.round(Math.sin(g * 16) * g * 4);
    const lujo = n >= 400 ? ['#8fe4ff', '#d8f8ff', '#4a9fd0'] : n >= 200 ? ['#e9bd4a', '#fff0b0', '#a87526'] : n >= 100 ? ['#b4bccf', '#eef2fa', '#79839c'] : null; // las plantas grandes se vuelven de plata, oro y diamante
    // forjado y fachada
    R('#2e2138', X - 7, Y, BW + 14, altoP(i)); R('#8f6b80', X - 7, Y, BW + 14, 2); R('#6d4d63', X - 7, Y + 2, BW + 14, LOSA - 3); for (let k = 0; k < BW + 10; k += 9) R('#573a50', X - 5 + k, Y + 3, 4, 2);
    if (lujo) { R(lujo[0], X - 7, Y, BW + 14, 4); R(lujo[1], X - 7, Y, BW + 14, 1); R(lujo[2], X - 7, Y + 4, BW + 14, 1); const b = (t * 90 + i * 130) % (BW + 400); if (b < BW) { R('#ffffff', X + b, Y, 14, 3); R(lujo[1], X + b - 6, Y, 5, 3); } }
    for (const l of [X - 7, X + BW + 1]) { R('#7a566c', l, Y + LOSA, 6, h); R('#9a7489', l, Y + LOSA, 1, h); R('#573a50', l + 5, Y + LOSA, 1, h); for (let j = 4; j < h; j += 8) R('#6a4860', l + 1, Y + LOSA + j, 4, 1); if (lujo) { R(lujo[2], l, Y + LOSA, 6, h); R(lujo[0], l, Y + LOSA, 4, h); R(lujo[1], l + 1, Y + LOSA, 1, h); } }
    const y = Y + LOSA; x.save(); x.beginPath(); x.rect(RX, y, RW, h); x.clip();
    if (i === 0) sala500(RX, y, RW, h, n); else if (n) SALAS[a.id](RX, y, RW, h, n); else obras(RX, y, RW, h);
    if (n) habitantes(i, RX, y, RW, h); x.restore();
    // penumbra en las esquinas, para dar profundidad
    const s = x.createLinearGradient(RX, 0, RX + 26, 0); s.addColorStop(0, 'rgba(18,10,34,.38)'); s.addColorStop(1, 'rgba(18,10,34,0)'); x.fillStyle = s; x.fillRect(RX, y, 26, h); const s2 = x.createLinearGradient(RX + RW - 26, 0, RX + RW, 0); s2.addColorStop(0, 'rgba(18,10,34,0)'); s2.addColorStop(1, 'rgba(18,10,34,.38)'); x.fillStyle = s2; x.fillRect(RX + RW - 26, y, 26, h);
    // hueco del ascensor
    R('#1d1428', X, y, ASC, h); R('#3b2a48', X + ASC - 2, y, 2, h); R('#2a1d38', X + 3, y, 1, h); R('#2a1d38', X + ASC - 6, y, 1, h); R('#ffdf6b', X + ASC - 2, y + h - 40, 2, 1); R('#5a4468', X + ASC - 2, y + h - 34, 2, 34);
    if (n && m.E.ref[a.id]) { const q = F.reformas[a.id][m.E.ref[a.id] - 1][0].normalize('NFD').replace(/[\u0300-\u0302]/g, ''), aw = anc(q) + 10; caja(RX + 4, y + 3, aw, 11, '#c99a4a'); txt(q, RX + 9, y + 6, '#3a2410'); }
    if (n && i) { const q = UI_num(n), aw = anc(q) + 8; caja(RX + RW - aw - 3, y + 3, aw, 11, '#2b2140'); txt(q, RX + RW - aw + 1, y + 6, '#ffdf6b'); }
    if (g > 0) { x.globalAlpha = g * 0.5; R('#fff3c4', RX, y, RW, h); x.globalAlpha = 1; }
  }
  const UI_num = n => String(n);
  function habitantes(i, X, Y, w, h) { // tu gente pasea por las plantas
    if (!i || i === 9 || i === 11) return; let k = 0; F.gente.forEach((g, q) => { if (!m.E.gente[g.id]) return; const N = Math.max(1, plantasLlenas()), piso = 1 + (q + Math.floor((t + q * 17) / 90)) % N; if (piso !== i || k > 1) return; k++; const f = Y + h - 3; if (g.cara) dice(g, q, paseo(q * 3 + 1, X + 12, w - 24, f, 11 + q % 5, g.cara), f - 40, X, w); else { const L = (w - 30) * 2, d = (t * 14 + q * 60) % L, ida = d < L / 2, px = X + 12 + (ida ? d : L - d), sal = Math.abs(Math.sin(t * 7)) * 3; sombra(px, f, 6); x.save(); x.translate(px | 0, (f - 14 - sal) | 0); if (!ida) x.scale(-1, 1); x.drawImage(SPR.lienzo(g.sprite), -7, 0); x.restore(); dice(g, q, px, f - 28, X, w); } }); }
  const plantasLlenas = () => F.ias.reduce((a, b, i) => (m.E.ia[b.id] || 0) && i ? i : a, 0);
  let ascY = 0, ascD = 0, ascE = 0;
  function ascensor(X, sue, dt) { const N = Math.max(1, plantasLlenas() + 1); if (ascE > 0) ascE -= dt; else { const y1 = baseP(ascD), d = y1 - ascY; if (Math.abs(d) < 2) { ascY = y1; ascE = 1.5 + Math.random() * 2; ascD = Math.floor(Math.random() * N); } else ascY += Math.sign(d) * Math.min(Math.abs(d), dt * 85); } const y = sue - ascY; if (y > 0 && y - 40 < H) { const te = sue - baseP(plantas()); if (y - 37 > te) R('#0f0a18', X + 8, te, 1, y - 37 - te); caja(X + 1, y - 37, ASC - 4, 36, '#8a7a9c'); R('#ffe9b0', X + 3, y - 34, ASC - 8, 30); figura(X + 8, y - 3, alguien(Math.floor(ascD * 7 + 3)), 0, t, 1); } }
  function torre(dt) {
    const X = (W - BW) >> 1, N = plantas(), sue = H - BASE + cam; humoAi(); calle(sue);
    for (let i = 0; i < N; i++) { const y = sue - baseP(i) - altoP(i); if (y < H + 5 && y + altoP(i) > -8) planta(i, X, y); } ascensor(X, sue, dt); sotano(sue); delante(sue); azotea(X, sue - baseP(N));
  }
  function azotea(X, y) {
    if (y < -140 || y > H + 10) return; R('#2e2138', X - 11, y - 5, BW + 22, 6); R('#a27c90', X - 11, y - 5, BW + 22, 2); R('#6d4d63', X - 11, y - 3, BW + 22, 2); y -= 5;
    for (let i = 0; i < BW; i += 14) { R('#5b4058', X + i, y - 9, 1, 9); } R('#7a566c', X - 6, y - 10, BW + 12, 1);
    cuaja(X - 11, y, BW + 22, 1);
    // cartel de neón
    const e = 4, w = anc('IA-SLOP') * e; R('#3b2a48', X + 28, y - 14, 3, 14); R('#3b2a48', X + 12 + w, y - 14, 3, 14); caja(X + 14, y - 48, w + 20, 35, '#241a35'); neon('IA-SLOP', X + 24, y - 41, '#ff5f9e', e); for (let i = 0; i < (w + 14) / 6; i++) R((i + Math.floor(t * 5)) % 3 ? '#7a4a3a' : '#ffdf6b', X + 18 + i * 6, y - 16, 2, 2);
    // depósito, antena y palomas
    const d = X + 160; if (BW > 300) { R('#5e3527', d, y - 14, 2, 14); R('#5e3527', d + 22, y - 14, 2, 14); caja(d - 3, y - 36, 30, 23, '#a5683f'); for (let i = 0; i < 5; i++) R('#7a4a2c', d + i * 6, y - 35, 1, 21); for (let q = 0; q < 8; q++) R('#6b7a8c', d - 5 + q * 2, y - 37 - q, 34 - q * 4, 1); R('#a9b4bd', d + 48, y - 40, 2, 40); R('#a9b4bd', d + 43, y - 36, 12, 1); R('#a9b4bd', d + 45, y - 30, 8, 1); R(Math.floor(t * 1.5) & 1 ? '#ff5a5f' : '#7a2a35', d + 47, y - 43, 4, 3); }
    for (let i = 0; i < 3; i++) { const px = X + 214 + i * 13, s = Math.sin(t * 3 + i * 2) > 0.6 ? 1 : 0; if (px < X + BW - 60) x.drawImage(SPR.lienzo('palomas'), px, y - 20 + s); }
    // grúa
    const g = X + BW - 44; for (let j = 0; j < 96; j += 8) { R('#ffb03d', g, y - 8 - j, 1, 8); R('#c97a1e', g + 7, y - 8 - j, 1, 8); for (let q = 0; q < 8; q++) R('#e0922c', g + ((j / 8) & 1 ? q : 7 - q), y - 8 - j + q, 1, 1); } R('#ffb03d', g - 104, y - 98, 146, 1); R('#c97a1e', g - 104, y - 92, 146, 1); for (let i = 0; i < 24; i++) for (let q = 0; q < 6; q++) R('#e0922c', g - 104 + i * 6 + q, y - 98 + (i & 1 ? q : 5 - q), 1, 1); caja(g + 28, y - 92, 13, 12, '#6b7a8c'); caja(g - 3, y - 92, 14, 14, '#ffc83d'); R('#a5e8ff', g - 1, y - 89, 6, 6); const c = g - 90 + Math.round((Math.sin(t * 0.35) + 1) * 34), l = 30 + Math.round(Math.sin(t * 0.5) * 12); R('#1b1526', c, y - 92, 1, l); caja(c - 8, y - 92 + l, 17, 10, '#d8745a');
  }
  // ---------- la calle ----------
  function calle(y) {
    if (y > H + 5) return; R('#5b4a66', 0, y, W, BASE + 220); R('#8f7d98', 0, y, W, 1); R('#76647f', 0, y + 1, W, 9); for (let i = -((0) % 20); i < W; i += 20) R('#665570', i, y + 1, 1, 9); R('#3a2d46', 0, y + 10, W, 2); R('#443650', 0, y + 12, W, 200); for (let i = 0; i < 70; i++) R('#4d3e5a', az(i) * W, y + 13 + az(i + 80) * 26, 3, 1); for (let i = 0; i < W; i += 26) R('#ffdf6b', i, y + 25, 13, 2); if (noche > 0.05) { x.globalAlpha = noche * 0.45; R('#14122e', 0, y, W, BASE + 220); x.globalAlpha = 1; }
  }
  function delante(y) {
    if (y > H + 40) return; { const q = (W - BW) >> 1; cuaja(0, y + 1, q - 7, 3); cuaja(q + BW + 7, y + 1, q - 6, 5); } slopSuelo(y); const X = (W - BW) >> 1;
    for (const a of [X - 16, X + BW + 14]) if (a > 0 && a < W) { R('#2b2140', a, y - 46, 3, 48); R('#2b2140', a - 5, y - 48, 13, 3); R('#ffe9b0', a - 4, y - 45, 4, 2); if (noche > 0.1) halo(a, y - 40, 40, '#ffdf9a', 0.5 * noche); }
    for (let i = 0; i < 4; i++) paseo(400 + i * 9, -30, W + 60, y + 8 - (i & 1) * 2, 14 + i * 5);
    const COL = ['#f2545b', '#22a39f', '#ffdf6b', '#e8edf0', '#8656d1']; for (let i = 0; i < 5; i++) { const v = 26 + i * 9, d = i & 1 ? 1 : -1, L = W + 120, cx = d > 0 ? (t * v + i * 131) % L - 60 : W + 60 - (t * v + i * 131) % L, Y = y + (d > 0 ? 37 : 23), bus = i === 4, w = bus ? 46 : 30, c = COL[i], b = Math.floor(t * 8 + i) & 1; sombra(cx + w / 2, Y + 1, w / 2 + 2); const z = (k, a, yy, ww, hh) => R(k, d > 0 ? cx + a : cx + w - a - ww, Y + yy, ww, hh);
      if (bus) { z('#1b1526', 0, -20 - b, w, 18); z(c, 1, -19 - b, w - 2, 16); z(cla(c, 0.35), 1, -19 - b, w - 2, 2); for (let q = 0; q < 6; q++) z('#bfeeff', 4 + q * 7, -15 - b, 5, 6); } else { z('#1b1526', 0, -9 - b, w, 8); z('#1b1526', 6, -16 - b, 16, 8); z(c, 1, -8 - b, w - 2, 6); z(cla(c, 0.35), 1, -8 - b, w - 2, 1); z(c, 7, -15 - b, 14, 7); z('#bfeeff', 8, -14 - b, 5, 5); z('#bfeeff', 14, -14 - b, 6, 5); z(osc(c, 0.3), 1, -4 - b, w - 2, 2); }
      for (const a of [5, w - 10]) { z('#1b1526', a, -4, 6, 5); z('#a9b4bd', a + 2, -2, 2, 2); } z('#fff3c4', w - 2, -6 - b, 2, 2); z('#ff5a5f', 0, -6 - b, 1, 2); if (noche > 0.2) halo(d > 0 ? cx + w + 6 : cx - 6, Y - 4, 16, '#fff0b8', 0.5 * noche); }
  }
  function slopSuelo(y) { // el slop de otras empresas se va comiendo la calle
    const n = Math.min(60, Math.log2(1 + m.E.slopT) * 4.2); if (n < 1) return; const X = (W - BW) >> 1;
    for (let a = 0; a < W; a++) { const dentro = a > X - 8 && a < X + BW + 8, h = (dentro ? 0.25 : 0.62) * n + Math.sin(a * 0.05 + t * 0.7) * 2.2 + Math.sin(a * 0.13 - t) * 1.6; if (h > 0) { R('#7a45b8', a, y - h, 1, h + 6); R('#a96be0', a, y - h, 1, Math.min(h + 3, 6)); R('#e2c6ff', a, y - h, 1, 1); } }
    for (let i = 0; i < n / 5; i++) { const a = az(i + 5) * W, p = (t * 0.4 + az(i)) % 1; if (a > X - 8 && a < X + BW + 8) continue; if (p < 0.8) disco(a, y - n * 0.45, 1 + p * 4 | 0, '#c99bf0'); } if (n > 14) for (const a of [X - 22, X + BW + 20]) if (a > 4 && a < W - 8) { const o = y - n * 0.62 + 5; R('#fff', a, o, 4, 4); R('#fff', a + 7, o, 4, 4); R('#1b1526', a + 1 + (Math.sin(t) > 0 ? 1 : 0), o + 1, 2, 2); R('#1b1526', a + 8 + (Math.sin(t) > 0 ? 1 : 0), o + 1, 2, 2); }
  }

  // ---------- globo del inversor, partículas y lluvia ----------
  function lanzarGlobo() { if (!globoS) globoS = { x: -30, y: 50 + Math.random() * (H * 0.35), v: (W + 60) / 17, t: 0 }; }
  function dibGlobo(dt) {
    const g = globoS; if (!g) return; g.x += g.v * dt; g.t += dt; if (g.x > W + 30) { globoS = null; return; } const X = g.x + 14 | 0, Y = (g.y + Math.sin(g.t * 2) * 5) | 0; halo(X, Y + 14, 40, '#ffdf6b', 0.3 + Math.sin(g.t * 6) * 0.1);
    disco(X, Y + 8, 17, '#1b1526'); disco(X, Y + 8, 16, '#d8434d'); elipse(X, Y + 8, 10, 16, '#fff8ec'); elipse(X, Y + 8, 4, 16, '#f2545b'); disco(X - 6, Y + 1, 3, 'rgba(255,255,255,.5)'); R('#1b1526', X - 8, Y + 24, 1, 9); R('#1b1526', X + 7, Y + 24, 1, 9); figura(X, Y + 42, ['c', 'y', 'b', 'corto'], 0, g.t, 1); caja(X - 9, Y + 32, 18, 11, '#a5683f'); if (Math.sin(g.t * 7) > -0.3) { caja(X + 18, Y + 2, 13, 13, '#7fe0a0'); txt('€', X + 23, Y + 6, '#1b1526'); }
  }
  function soltar(id, n) { if (quieto) return; const i = F.ias.findIndex(a => a.id === id), y = i < 0 ? H * 0.6 : H - BASE + cam - baseP(i) - altoP(i) / 2; for (let k = 0; k < (n || 8) && partic.length < 120; k++) partic.push({ x: W / 2 + (Math.random() - 0.5) * BW * 0.8, y, vx: (Math.random() - 0.5) * 90, vy: -60 - Math.random() * 90, t: 1.2, c: ['#ffdf6b', '#ff9cc7', '#a5e8ff', '#7fe0a0'][k & 3], s: 2 + (k % 2) }); }
  function dibPart(dt) { for (const p of partic) { p.t -= dt; p.vy += 220 * dt; p.x += p.vx * dt; p.y += p.vy * dt; R(p.c, p.x, p.y, p.s, p.s); } partic = partic.filter(p => p.t > 0); }
  // estaciones: el año de la gala dura cuatro; en otoño caen hojas, en invierno nieva y cuaja, en primavera vuelan pétalos
  let nieve = 0; const estacion = () => { if (forzada != null) return forzada; const f = m.E.ano.fin ? 1 - (m.E.ano.fin - m.E.t) / m.ANO : 0.4; return Math.max(0, Math.min(3, Math.floor(f * 4))); }; let forzada = null; // 0 primavera, 1 verano, 2 otoño, 3 invierno
  function tiempo(dt) {
    const e = estacion(), X0 = (W - BW) >> 1, techo = baseP(plantas()); nieve += ((e === 3 ? 1 : 0) - nieve) * Math.min(1, dt * 0.12); if (quieto) return; const N = e === 3 ? 110 : e === 2 ? 26 : e === 0 ? 20 : 0;
    for (let i = 0; i < N; i++) { const v = e === 3 ? 22 + az(i) * 18 : 16 + az(i) * 14, px = ((az(i + 40) * (W + 40) + Math.sin(t * 1.2 + i) * 14 + t * (e === 3 ? 6 : 14)) % (W + 40)) - 20, py = (az(i + 500) * (H + 30) + t * v + cam) % (H + 30) - 15, alt = cam + H - py - BASE; if (alt > 800 || alt < 0 || (px > X0 - 8 && px < X0 + BW + 8 && alt < techo)) continue;
      if (e === 3) R('#ffffff', px, py, 1 + (i % 3 === 0), 1 + (i % 3 === 0)); else { const g = Math.sin(t * 5 + i) > 0; R(e === 2 ? ['#d8743a', '#e0a03a', '#a8483a'][i % 3] : ['#ffc4de', '#ff9cc7'][i & 1], px, py, g ? 3 : 2, g ? 1 : 2); } }
  }
  function cuaja(X, y, w, s) { if (nieve < 0.08) return; const g = nieve * 4; for (let i = 0; i < w; i++) { const h = Math.max(0, Math.round(g * (0.6 + 0.4 * Math.sin(i * 0.09 + s) + 0.15 * Math.sin(i * 0.31)))); if (h) { R('#ffffff', X + i, y - h, 1, h); R('#cfdcf2', X + i, y - 1, 1, 1); } } }
  // cada juego publicado sale volando en un dron con su portada
  let drones = []; function lanzarJuego(j) { if (quieto || document.hidden || drones.length > 2) return; const izq = Math.random() < 0.5; drones.push({ j, t: 0, izq, y: Math.max(40, Math.min(H * 0.55, H - BASE + cam - baseP(plantas()) - 26)) }); }
  function dibDrones(dt) { for (const d of drones) { d.t += dt; const s = d.izq ? -1 : 1, X = W / 2 + s * (BW * 0.2 + Math.pow(d.t, 1.8) * 13) | 0, Y = d.y - d.t * 9 + Math.sin(d.t * 5) * 3 | 0, k = Math.floor(t * 20) & 1; R('#1b1526', X - 15, Y - 3, 31, 3); R('#a9b4bd', X - 14, Y - 3, 29, 1); caja(X - 6, Y - 6, 13, 7, '#4d5866'); R(k ? '#ff5a5f' : '#56e07a', X - 1, Y - 4, 3, 2); for (const q of [-15, 15]) { R('#1b1526', X + q, Y - 7, 1, 4); R('rgba(230,240,255,.75)', X + q - (k ? 8 : 4), Y - 8, k ? 17 : 9, 1); } R('#1b1526', X - 9, Y, 1, 5); R('#1b1526', X + 9, Y, 1, 5); R('#1b1526', X - 15, Y + 4, 31, 31); x.drawImage(PORTADA.lienzo(d.j), 0, 0, 88, 88, X - 14, Y + 5, 29, 29); if (d.j.nota >= 80) for (let i = 0; i < 6; i++) R(['#ffdf6b', '#fff', '#ff9cc7'][i % 3], X - s * (12 + i * 5) + Math.sin(d.t * 9 + i * 2) * 5, Y + 12 + Math.sin(i * 5 + d.t * 6) * 12, 2, 2); } drones = drones.filter(d => d.t < 6); }
  let lluvia = 0; function llueve(dt) { const obj = estacion() !== 3 && az(Math.floor(t / 95) + 7) > 0.72 && !quieto ? 1 : 0; lluvia += (obj - lluvia) * Math.min(1, dt * 0.4); if (lluvia < 0.05) return; const X = (W - BW) >> 1; x.globalAlpha = lluvia * 0.55; for (let i = 0; i < 130; i++) { const a = (az(i) * (W + 60) - t * 40 * (1 + (i & 1) * 0.4)) % (W + 60), px = (a + W + 60) % (W + 60) - 10, py = (az(i + 200) * (H + 40) + t * 330) % (H + 40) - 20, alt = cam + H - py - BASE; if (alt > 760 || (px > X - 8 && px < X + BW + 8 && alt < baseP(plantas()))) continue; R('#bfe6ff', px, py, 1, 6); } x.globalAlpha = 1; }

  // ---------- la ola de slop que se lleva la empresa (o el fogonazo al abrir la tapa) ----------
  let olaS = null;
  function dibOla(dt) {
    const o = olaS; if (!o) return; o.t += dt; if (o.t > 0.95 && o.f) { const f = o.f; o.f = null; f(); sig = null; cam = 0; } if (o.t > 2.4) { olaS = null; return; }
    const q = o.t < 0.95 ? Math.pow(o.t / 0.95, 1.6) : 1 - Math.pow(Math.min(1, Math.max(0, o.t - 1.15) / 1.2), 1.5);
    if (o.luz) { x.globalAlpha = Math.min(1, q); R('#fffbe6', 0, 0, W, H); x.globalAlpha = 1; for (let i = 0; i < 26; i++) { const a = i * 0.2417 + t * 0.4, r = q * W; for (let k = 20; k < r; k += 9) R(i & 1 ? '#ffdf6b' : '#ffb35a', W / 2 + Math.cos(a) * k, H / 2 + Math.sin(a) * k, 4, 4); } return; }
    const al = q * (H + 40); for (let a = 0; a < W; a++) { const h = al + Math.sin(a * 0.045 + t * 5) * 9 + Math.sin(a * 0.12 - t * 7) * 4; if (h < 0) continue; const Y = H - h; R('#5a2f92', a, Y, 1, h); R('#7a45b8', a, Y, 1, Math.min(h, 60)); R('#a96be0', a, Y, 1, Math.min(h, 16)); R('#e2c6ff', a, Y, 1, 3); }
    for (let i = 0; i < 40; i++) { const Y = H - al * az(i + 4) + Math.sin(t * 3 + i) * 5; disco(az(i) * W, Y, 2 + az(i + 9) * 6 | 0, '#8f57cc'); } for (let i = 0; i < 12; i++) { const X = az(i + 60) * W, Y = H - al * (0.25 + az(i + 90) * 0.7); if (Y > H) continue; R('#fff', X, Y, 7, 7); R('#fff', X + 11, Y, 7, 7); R('#1b1526', X + 2, Y + 2, 3, 4); R('#1b1526', X + 13, Y + 2, 3, 4); } for (let i = 0; i < 9; i++) { const X = az(i + 30) * W, Y = H - al - 4 + Math.sin(t * 4 + i) * 6; x.drawImage(SPR.lienzo(['teclado', 'chatbot', 'manos', 'granja_ia', 'reloj', 'trofeo', 'bug', 'megafono', 'gatos'][i]), X | 0, Y | 0); }
  }

  // ---------- bucle ----------
  function medir() {
    const r = cv.parentElement.getBoundingClientRect(); if (!r.width || !r.height) return; const dpr = window.devicePixelRatio || 1; let px = Math.max(1, Math.floor(r.width * dpr / 372)); if (r.width * dpr / px > 620) px++; esc = px / dpr;
    W = Math.max(250, Math.ceil(r.width / esc)); H = Math.max(120, Math.ceil(r.height / esc)); BW = Math.max(236, Math.min(384, W < 330 ? W - 22 : W * 0.8)) & ~1; cv.width = W; cv.height = H; cv.style.width = W * esc + 'px'; cv.style.height = H * esc + 'px'; x.imageSmoothingEnabled = false; cieloK = ''; }
  const limite = v => Math.max(m.E.st.juegos >= 12 ? -SOT : 0, Math.min(Math.max(0, alturaTotal() - H + BASE + 24), v));
  function dibujar(dt) {
    t += quieto ? dt * 0.15 : dt; hora = (0.47 + t / DURDIA) % 1; for (const k in golpe) golpe[k] = Math.max(0, golpe[k] - dt * 1.6);
    if (sig != null) { cam += (sig - cam) * Math.min(1, dt * 5); if (Math.abs(sig - cam) < 0.5) { cam = sig; sig = null; } }
    cam = limite(cam); const c = cam; cam = Math.round(cam); if (m.E.ia.propia) { if (mano && t > mano.fin) { mano = null; proxMano = t + 25 + Math.random() * 40; } else if (!mano && t > proxMano) mano = { i: 25 + Math.floor(Math.random() * 475), fin: t + 40 }; } fondo(); nubes(true); torre(dt); llueve(dt); tiempo(dt); dibDrones(dt); dibGlobo(dt); dibPart(dt); dibOla(dt); if (!olaS || olaS.f || olaS.t < 0.9) cam = c;
  }
  function plantaEn(X, Y) { const Xt = (W - BW) >> 1; if (X < Xt - 7 || X > Xt + BW + 7) return -1; const h = H - BASE + cam - Y; if (h < 0) return -1; for (let i = 0; i < plantas(); i++) if (h < baseP(i) + altoP(i)) return i; return -1; }
  function mover(e) {
    const r = cv.getBoundingClientRect(), X = (e.clientX - r.left) / esc, Y = (e.clientY - r.top) / esc; raton = { X, Y, i: plantaEn(X, Y) };
    if (raton.i === 0 && m.E.ia.propia) { const p = pos500(((W - BW) >> 1) + ASC, H - BASE + cam - H0 + LOSA, BW - ASC), a = Math.floor((X - p.X) / p.cw), b = Math.floor((Y - p.Y - 1) / 8); if (a >= 0 && a < 25 && b >= 0 && b < 20) raton.p500 = b * 25 + a; if (mano) { const q = p.X + (mano.i % 25 + 0.5) * p.cw, z = p.Y + Math.floor(mano.i / 25) * 8; raton.mano = Math.abs(X - q) < 12 && Y > z - 20 && Y < z + 14; } }
    { const y0 = H - BASE + cam + 60, n = F.vitrina.length / 2, cw = Math.floor((BW - 20) / n), a = Math.floor((X - ((W - BW) >> 1) - 10) / cw), b = Y > y0 + 20 && Y < y0 + 50 ? 0 : Y > y0 + 54 && Y < y0 + 88 ? 1 : -1; if (b >= 0 && a >= 0 && a < n) raton.vit = F.vitrina[b * n + a]; }
    raton.globo = !!globoS && X > globoS.x - 10 && X < globoS.x + 40 && Y > globoS.y - 18 && Y < globoS.y + 52; return raton;
  }
  return {
    iniciar(c) { cv = c; x = cv.getContext('2d'); medir(); new ResizeObserver(medir).observe(cv.parentElement); },
    dibujar, mover, salir() { raton = null; }, desplazar(d) { sig = null; cam = limite(cam + d); },
    irA(id) { const i = F.ias.findIndex(a => a.id === id); if (i >= 0) sig = limite(baseP(i) - (H - BASE - altoP(i)) / 2); },
    sotano() { sig = -SOT; }, lanzarJuego, set estacion(v) { forzada = v; nieve = v === 3 ? 1 : 0; }, golpe(id) { golpe[id] = 0.6; }, soltar, lanzarGlobo, ola(luz, f) { if (olaS) return; olaS = { t: quieto ? 0.9 : 0, luz, f }; if (document.hidden) { olaS = null; f(); } }, cogerMano() { mano = null; proxMano = t + 45 + Math.random() * 60; }, levantar() { proxMano = 0; }, cogerGlobo() { const g = globoS; globoS = null; return g; }, persona, get noche() { return noche; }, get alto() { return cam > 760; }, get esc() { return esc; }, set hora(v) { t = ((v - 0.47 + 1) % 1) * DURDIA; }, set quieto(v) { quieto = v; }, get quieto() { return quieto; }
  };
})();
