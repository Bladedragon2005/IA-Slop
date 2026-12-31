// Los sitios a los que se muda la torre. Cada uno pinta fondo(o), suelo(y, o) y delante(y, o); o es lo andado, en píxeles
const LUGARES = (() => {
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - 0.47), cache = {};
  let x, W, H, cam, t, az, txt, anc, noche, quieto; const BASE = 40;
  const R = (c, X, Y, w, h) => { x.fillStyle = c; x.fillRect(X | 0, Y | 0, w | 0, h | 0); };
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  function bola(cx, cy, a, b, c) { x.fillStyle = c; for (let j = -b | 0; j <= b; j++) { const w = Math.floor(a * Math.sqrt(Math.max(0, 1 - j * j / (b * b + 0.1)))); x.fillRect((cx | 0) - w, (cy | 0) + j, w * 2 + 1, 1); } }
  function cielo(k, cs) { // degradado tramado, guardado por tamaño
    const q = W + 'x' + H; if (!cache[k] || cache[k].q !== q) {
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), im = g.createImageData(W, H), d = new Uint32Array(im.data.buffer), C = cs.map(hex), P = 11;
      for (let y = 0; y < H; y++) { const f = y / H * (C.length - 1), i = Math.min(C.length - 2, f | 0), u = f - i; for (let X = 0; X < W; X++) { const o = BAY[(y & 3) * 4 + (X & 3)] * P, z = n => Math.max(0, Math.min(255, Math.round((C[i][n] + (C[i + 1][n] - C[i][n]) * u + o) / P) * P)); d[y * W + X] = (255 << 24) | (z(2) << 16) | (z(1) << 8) | z(0); } }
      g.putImageData(im, 0, 0); cache[k] = { q, c };
    } x.drawImage(cache[k].c, 0, 0);
  }
  const mod = (a, b) => ((a % b) + b) % b;
  // reparte n cosas por el fondo con paralaje: p es cuánto se mueven al andar y v cuánto solas
  const fila = (n, s, m, p, v, o, f) => { const L = W + m * 2; for (let i = 0; i < n; i++) f(mod(az(i * 7 + s) * L - o * p + t * v * (0.6 + az(i + s) * 0.8), L) - m, i, az(i * 13 + s + 1)); };
  const L = {};

  // ---------- dentro de una vaca ----------
  L.vaca = {
    fondo(o) {
      cielo('vaca', ['#5a1230', '#8f2744', '#c4485c', '#e0707a']); const p = Math.sin(t * 1.6) * 2;
      for (let k = -1; k < W / 58 + 2; k++) { const X = k * 58 - mod(o * 0.4, 58); for (let y = 0; y < H; y += 2) { const c = Math.sin((y + cam * 0.4) * 0.018 + k) * 12 + p; R('#f0b6ac', X + c, y, 9, 2); R('#ffd9cc', X + c + 1, y, 3, 2); R('#a83850', X + c + 9, y, 3, 2); } }
      for (let j = 0; j < 9; j++) { const y = mod(j * 70 + cam * 0.6, H + 80) - 40; for (let a = 0; a < W; a += 2) R('#b03a54', a, y + Math.sin((a + o * 0.6) * 0.04 + j) * 7, 2, 3); }
      fila(9, 31, 20, 0.6, 0, o, (X, i, r) => { const y = r * H, q = 4 + Math.sin(t * 2 + i) * 1.5; bola(X, y, q + 2, q + 2, '#8f2744'); bola(X, y, q, q, '#e88a8a'); bola(X - 1, y - 1, 1, 1, '#ffd9cc'); });
      if (!quieto) for (let i = 0; i < 16; i++) { const f = mod(t * 0.35 + az(i), 1); R('#d6f07a', az(i + 40) * W, f * H, 2, 4); }
    },
    suelo(y, o) {
      R('#7f9a2e', 0, y, W, 300); for (let a = 0; a < W; a++) { const h = Math.sin((a + o) * 0.06 + t * 1.4) * 2 + Math.sin((a + o) * 0.15 - t) * 1.5; R('#a9c840', a, y + 1 - h, 1, 9 + h); R('#e2f58a', a, y + 1 - h, 1, 1); }
      fila(14, 90, 10, 1, 0, o, (X, i, r) => { const f = mod(t * 0.7 + r, 1); bola(X, y + 14 + (i % 4) * 5, 1 + f * 3, 1 + f * 3, f > 0.9 ? '#f3ffc0' : '#c3dc5a'); });
    },
    delante(y, o) { // cosas que se ha comido
      fila(6, 55, 40, 1, 3, o, (X, i) => { const b = Math.sin(t * 1.2 + i) * 2, Y = y + 12 + (i % 3) * 5 + b; if (i % 3 === 0) { R('#8a6a1e', X, Y - 13, 24, 13); R('#e2bd4a', X + 1, Y - 12, 22, 11); for (let k = 0; k < 5; k++) R('#b8902c', X + 3 + k * 4, Y - 11, 1, 10); R('#c0404a', X + 7, Y - 13, 2, 13); R('#c0404a', X + 16, Y - 13, 2, 13); } else if (i % 3 === 1) { R('#1b1526', X, Y - 14, 9, 14); R('#1b1526', X, Y - 5, 16, 5); R('#5a3a24', X + 1, Y - 13, 7, 12); R('#5a3a24', X + 1, Y - 4, 14, 3); R('#e8dcc4', X + 1, Y - 1, 14, 1); } else { bola(X + 8, Y - 5, 9, 7, '#1b1526'); bola(X + 8, Y - 5, 8, 6, '#6ab04a'); for (const [a, c] of [[2, '#fff'], [8, '#ffdf6b'], [13, '#fff']]) R(c, X + a, Y - 8, 2, 2); } });
    }
  };

  // ---------- la Grieta ----------
  const arbol = (X, Y, e, c) => { R('#3a2a30', X - 2 * e, Y - 12 * e, 4 * e, 12 * e); for (const [a, b, r] of [[0, -24, 11], [-8, -17, 8], [8, -16, 8]]) { bola(X + a * e, Y + b * e, r * e + 1, r * e, '#10302c'); bola(X + a * e, Y + b * e - 1, r * e - 1, r * e - 2, c); bola(X + a * e - 2, Y + b * e - 4, r * e * 0.4, r * e * 0.3, '#7cd8a0'); } };
  L.grieta = {
    fondo(o) {
      cielo('grieta', ['#173a5a', '#2a6a7a', '#5aa890', '#a8d8a0']);
      fila(9, 12, 40, 0.3, 0, o, (X, i, r) => { const h = 90 + r * 120, Y = H - BASE + cam * 0.5; for (let j = 0; j < h; j += 2) R(j > h - 12 ? '#c8e8d8' : '#2a5a6a', X - (h - j) * 0.45, Y - j, (h - j) * 0.9, 2); });
      fila(12, 33, 40, 0.55, 0, o, (X, i, r) => arbol(X, H - BASE + cam * 0.7, 2, i % 3 ? '#2a7a5a' : '#3a8a6a'));
      // torretas de cristal: una azul a cada lado
      fila(3, 71, 60, 0.75, 0, o, (X, i) => { const Y = H - BASE + 4 + cam * 0.85, c = i & 1 ? '#e8434d' : '#4ab8ff'; for (let j = 0; j < 86; j += 2) R(j % 10 ? '#8a94a8' : '#6a748a', X - 13 + j * 0.08, Y - j, 26 - j * 0.16, 2); R('#b4bccf', X - 13, Y - 10, 5, 10); R('#5a6478', X - 17, Y - 90, 34, 8); R('#b4bccf', X - 17, Y - 90, 34, 2); for (const k of [-17, -5, 7]) R('#5a6478', X + k, Y - 97, 9, 8); const b = Math.sin(t * 2 + i) * 3; for (let j = -11; j <= 11; j++) R(j < 0 ? '#ffffff' : c, X - (11 - Math.abs(j)) * 0.6, Y - 112 + j + b, (11 - Math.abs(j)) * 1.2 + 1, 1); if (Math.floor(t * 0.7 + i) % 4 === 0 && !quieto) { const f = (t * 0.7 + i) % 1; bola(X + 90 * f * (i & 1 ? -1 : 1), Y - 112 + 104 * f, 4, 4, c); bola(X + 90 * f * (i & 1 ? -1 : 1), Y - 112 + 104 * f, 2, 2, '#fff'); } });
      fila(12, 92, 30, 0.85, 0, o, (X, i, r) => arbol(X, H - BASE + 5 + cam * 0.92, 1, i % 3 ? '#3a9a6a' : '#5ab07a'));
    },
    suelo(y, o) { R('#3a7a4a', 0, y, W, 300); R('#7cd87a', 0, y, W, 2); R('#a8906a', 0, y + 9, W, 28); R('#c8b088', 0, y + 9, W, 2); R('#86704e', 0, y + 35, W, 2); fila(26, 64, 6, 1, 0, o, (X, i, r) => R(i & 1 ? '#c8b088' : '#8a7452', X, y + 13 + r * 19, 5, 2)); },
    delante() {}
  };

  // ---------- la hoja de cálculo ----------
  L.excel = {
    fondo(o) {
      R('#ffffff', 0, 0, W, H); const cw = 44, ch = 12, dx = mod(o * 0.7, cw), dy = mod(cam * 0.7, ch), c0 = Math.floor(o * 0.7 / cw), f0 = Math.floor(cam * 0.7 / ch);
      for (let j = -1; j < H / ch + 1; j++) for (let i = 0; i < W / cw + 2; i++) { const X = i * cw - dx + 18, Y = j * ch + dy, c = i + c0, f = f0 - j + 400, r = az(c * 57 + f * 131); if (r < 0.1) R('#d8f2e0', X, Y, cw, ch); else if (r < 0.14) R('#ffe3e0', X, Y, cw, ch); if (r < 0.5) { const s = r < 0.03 ? '#REF!' : r < 0.05 ? '#N/D' : r < 0.14 ? 'SUMA' : String(Math.floor(az(c + f * 9 + (r > 0.44 ? Math.floor(t * 2) : 0)) * 99999)); txt(s, X + cw - anc(s) - 3, Y + 4, r < 0.05 ? '#d8434d' : '#6b7a78'); } }
      for (let j = -1; j < H / ch + 1; j++) R('#d5dedb', 0, j * ch + dy, W, 1); for (let i = 0; i < W / cw + 2; i++) R('#d5dedb', i * cw - dx + 18, 0, 1, H);
      // gráfico de barras que hace de ciudad
      fila(16, 12, 24, 1, 0, o, (X, i, r) => { const h = 20 + r * 90 + Math.sin(t + i) * 4, Y = H - BASE + cam * 0.85 - h; R(['#2f9d5a', '#e2a53a', '#3d7fd0', '#d8434d'][i % 4], X, Y, 17, h + 10); R('rgba(255,255,255,.35)', X, Y, 4, h + 10); });
      R('#e8efec', 0, 0, 18, H); for (let j = -1; j < H / ch + 1; j++) { const s = String(f0 - j + 400); R('#c9d4d0', 0, j * ch + dy, 18, 1); txt(s, 16 - anc(s), j * ch + dy + 4, '#5b6b68'); }
      R('#1f7a45', 0, 0, W, 13); for (let i = 0; i < W / cw + 2; i++) { const n = mod(i + c0, 26); txt(String.fromCharCode(65 + n), i * cw - dx + 18 + 19, 4, '#ffffff'); R('#2f9d5a', i * cw - dx + 18, 0, 1, 13); }
    },
    suelo(y, o) { R('#eef4f1', 0, y, W, 300); R('#1f7a45', 0, y, W, 2); const s = ['HOJA1', 'HOJA2', 'HOJA2 (COPIA)', 'FINAL', 'FINAL BUENA', 'NO TOCAR']; let X = 10 - mod(o, 420); for (let k = 0; X < W; k++) { const q = s[k % 6], w = anc(q) + 14; R(k % 6 === 3 ? '#ffffff' : '#d5dedb', X, y + 2, w, 13); R(k % 6 === 3 ? '#1f7a45' : '#b8c6c1', X, y + 14, w, 2); txt(q, X + 7, y + 6, '#3a4a47'); X += w + 4; } },
    delante(y, o) { // el cursor, que trabaja solo
      const X = W * (0.5 + Math.sin(t * 0.5) * 0.42), Y = y - 60 + Math.sin(t * 0.83) * 46; for (let j = 0; j < 13; j++) { R('#1b1526', X, Y + j, j < 9 ? j + 2 : 4, 1); if (j && j < 11) R('#fff', X + 1, Y + j, j < 8 ? j : 2, 1); }
      const c = Math.floor(t / 7) % 3; if (t % 7 < 3) { const s = ['¿QUERIAS DECIR FECHA?', 'CIRCULAR. SUERTE.', 'HE CAMBIADO 3-4 A MARZO'][c], w = anc(s) + 10; R('#1b1526', X + 14, Y + 4, w, 13); R('#fff8d8', X + 15, Y + 5, w - 2, 11); txt(s, X + 19, Y + 8, '#3a4a47'); }
    }
  };

  // ---------- el fondo del mar ----------
  function pez(X, Y, l, c, c2, d) { const q = Math.sin(t * 8 + Y) > 0 ? 1 : 0; bola(X, Y, l, l * 0.55, '#0a2a4a'); bola(X, Y, l - 1, l * 0.55 - 1, c); for (let k = 0; k < l * 0.7; k++) R(c, X - d * (l + k) - (d > 0 ? 0 : -1), Y - k * 0.8 + q, 1, k * 1.6 + 1); R(c2, X - 1, Y - l * 0.4, 2, l * 0.8); R('#fff', X + d * l * 0.5, Y - 2, 2, 2); R('#0a1a30', X + d * l * 0.5 + (d > 0 ? 1 : 0), Y - 2, 1, 2); }
  L.mar = {
    fondo(o) {
      cielo('mar', ['#4fd0d8', '#1f8fc0', '#14609c', '#0c3a70', '#0a2550']);
      for (let i = 0; i < 6; i++) { x.fillStyle = `rgba(200,255,250,${0.07 + 0.03 * Math.sin(t + i)})`; const a = mod(i * 97 - o * 0.1, W + 160) - 80; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + 26, 0); x.lineTo(a - 40, H); x.lineTo(a - 100, H); x.fill(); }
      { const X = mod(t * 6 - o * 0.2, W + 320) - 160, Y = H * 0.3 + cam * 0.2 + Math.sin(t * 0.4) * 10; bola(X, Y, 62, 21, '#1d5488'); bola(X + 8, Y + 9, 48, 10, '#6fa8cc'); for (let k = 0; k < 16; k++) { R('#1d5488', X - 60 - k, Y - k * 0.9 - 3, 2, 7); R('#1d5488', X - 60 - k, Y + k * 0.5 - 3, 2, 6); } R('#eaffff', X + 42, Y - 3, 3, 3); R('#0a1a30', X + 43, Y - 2, 2, 2); }
      fila(9, 20, 40, 0.55, 0, o, (X, i, r) => { const h = 24 + r * 60, Y = H - BASE + cam * 0.7; for (let j = 0; j < h; j++) R('#0e4478', X - (h - j) * 0.4, Y - j, (h - j) * 0.8 + 10, 1); });
      fila(20, 5, 20, 0.8, 0, o, (X, i, r) => { const h = 22 + r * 50, Y = H - BASE + cam * 0.88; for (let j = 0; j < h; j += 2) R(i % 3 ? '#1f9a78' : '#e0608a', X + Math.sin(j * 0.15 + t * 1.4 + i) * (2 + j * 0.06), Y - j, 3, 2); });
      for (let g = 0; g < 4; g++) { const d = g & 1 ? 1 : -1, C = [['#ff9a3c', '#fff'], ['#ffdf4a', '#2a2a5a'], ['#ff6b8a', '#ffd0dc'], ['#7cf0d8', '#1f8fc0']][g]; fila(4, 60 + g * 9, 20, 0.7, d * (12 + g * 4), o, (X, i, r) => pez(X, mod(r * 700 + cam * 0.7 + Math.sin(t + i) * 5, H + 40) - 20, 5 + g % 3 * 2, C[0], C[1], d)); }
      if (!quieto) for (let i = 0; i < 26; i++) { const f = mod(t * (0.08 + az(i) * 0.1) + az(i + 9), 1), X = az(i + 70) * W + Math.sin(t * 2 + i) * 4, Y = H - f * H; R('rgba(220,255,255,.55)', X, Y, 3, 1); R('rgba(220,255,255,.55)', X, Y + 2, 3, 1); R('rgba(220,255,255,.55)', X - 1, Y + 1, 1, 1); R('#fff', X + 3, Y + 1, 1, 1); }
    },
    suelo(y, o) { R('#d8b878', 0, y, W, 300); R('#f3dca0', 0, y, W, 2); for (let a = 0; a < W; a += 2) R('#c8a464', a, y + 9 + Math.sin((a + o) * 0.1) * 2, 2, 2), R('#c8a464', a, y + 24 + Math.sin((a + o) * 0.07) * 3, 2, 2); fila(12, 77, 10, 1, 0, o, (X, i) => { if (i % 2) { R('#ff7f6b', X, y + 14, 7, 3); R('#ff7f6b', X + 2, y + 12, 3, 7); } else { bola(X, y + 30, 4, 3, '#ffe9d0'); R('#d0a890', X, y + 28, 1, 5); } }); },
    delante(y, o) { fila(3, 88, 40, 1, 9, o, (X, i) => { const Y = y + 14 + i * 7, b = Math.floor(t * 8 + i) & 1; bola(X, Y - 5, 8, 5, '#1b1526'); bola(X, Y - 5, 7, 4, '#e8434d'); for (let k = 0; k < 3; k++) { R('#e8434d', X - 6 + k * 5, Y - 1 + (b ^ k & 1), 2, 3); } R('#e8434d', X - 13, Y - 10 - b, 5, 4); R('#e8434d', X + 9, Y - 10 - (1 - b), 5, 4); R('#fff', X - 3, Y - 12, 2, 3); R('#fff', X + 2, Y - 12, 2, 3); R('#1b1526', X - 2, Y - 11, 1, 1); R('#1b1526', X + 3, Y - 11, 1, 1); }); }
  };

  // ---------- 1492 ----------
  L.y1492 = {
    fondo(o) {
      cielo('y1492', ['#5fa8c8', '#a8d0c0', '#f3dca0', '#f0b878']); bola(W * 0.76, H * 0.22 + cam * 0.1, 22, 22, '#ffe9a8'); bola(W * 0.76, H * 0.22 + cam * 0.1, 17, 17, '#fff7d6');
      fila(7, 14, 50, 0.1, 3, o, (X, i, r) => { const Y = mod(r * 500 + cam * 0.3, H) - 10; for (const [a, b, q] of [[0, 0, 9], [12, -3, 11], [25, 1, 8]]) bola(X + a, Y + b, q + 4, q * 0.6, '#fff3dc'); });
      const Y0 = H - BASE - 46 + cam * 0.7; for (let j = 0; j < 110; j++) { const c = j < 14 ? '#7fc0b8' : j < 34 ? '#4a98a8' : '#2f7890'; R(c, 0, Y0 + j, W, 1); } for (let i = 0; i < 60; i++) R('#d8f2e0', mod(az(i) * W - o * 0.5 + Math.sin(t + i) * 5, W), Y0 + 3 + az(i + 60) * 50, 7, 1);
      fila(3, 41, 90, 0.5, 5, o, (X, i) => { const Y = Y0 + 16 + i * 11 + Math.sin(t * 1.3 + i) * 2, s = '#fff3dc'; for (let j = 0; j < 14; j++) R(j < 2 ? '#c98a4a' : '#7a4a2c', X - 34 + j * 0.9, Y + j, 72 - j * 2, 1); R('#7a4a2c', X - 38, Y - 9, 16, 10); R('#c98a4a', X - 38, Y - 9, 16, 1); for (const [a, h, w] of [[-20, 40, 18], [4, 54, 26], [24, 36, 16]]) { R('#5a3420', X + a, Y - h, 2, h); for (let j = 0; j < h * 0.6; j++) { const q = w * (0.75 + 0.25 * Math.sin(j / (h * 0.6) * 3.1)); R(j < 2 ? '#d8c8a0' : s, X + a - q / 2 + 2, Y - h + 5 + j, q, 1); } R('#d8434d', X + a - 1, Y - h * 0.72, 4, 13); R('#d8434d', X + a - 5, Y - h * 0.72 + 5, 12, 3); const f = Math.sin(t * 6 + a) > 0 ? 1 : 0; R('#ffdf6b', X + a + 2, Y - h - 3 + f, 9, 3); } });
      if (!quieto) fila(5, 66, 20, 0.3, 16, o, (X, i, r) => { const Y = 20 + r * H * 0.4 + cam * 0.2, b = Math.sin(t * 6 + i) > 0 ? 2 : 0; R('#fff', X, Y, 4, 2); R('#fff', X - 5, Y - b, 5, 1); R('#fff', X + 4, Y - b, 5, 1); });
    },
    suelo(y, o) { R('#8a5a34', 0, y, W, 300); for (let j = 0; j < 5; j++) { R('#a8743f', 0, y + j * 9, W, 7); R('#c98f54', 0, y + j * 9, W, 1); for (let k = 0; k < W / 60 + 2; k++) R('#5e3a20', k * 60 - mod(o + j * 23, 60), y + j * 9, 1, 7); } },
    delante(y, o) {
      fila(5, 18, 20, 1, 0, o, (X, i) => { const Y = y + 14 + (i & 1) * 8; if (i % 2) { R('#1b1526', X, Y - 18, 15, 18); R('#a8743f', X + 1, Y - 17, 13, 16); for (const k of [-14, -5]) R('#4a4a58', X, Y + k, 15, 2); } else { R('#1b1526', X, Y - 13, 17, 13); R('#c98f54', X + 1, Y - 12, 15, 11); for (let k = 0; k < 4; k++) bola(X + 3 + k * 4, Y - 13, 2, 2, ['#e2a53a', '#d8434d', '#6ab04a', '#e2a53a'][k]); } });
      { const X = mod(W * 0.2 + t * 7 - o, W + 40) - 20, Y = y + 9, b = Math.floor(t * 5) & 1; R('#1b1526', X - 6, Y - 22 - b, 13, 20); R('#8a2a3a', X - 5, Y - 21 - b, 11, 15); R('#ffdf6b', X - 5, Y - 14 - b, 11, 1); R('#e8b890', X - 3, Y - 29 - b, 8, 8); R('#6b6b78', X - 3, Y - 24 - b, 8, 5); R('#241a35', X - 7, Y - 32 - b, 16, 4); R('#241a35', X - 4, Y - 35 - b, 9, 3); R('#1b1526', X + 2, Y - 27 - b, 1, 2); R('#241a35', X - 4, Y - 6 - b, 3, 6); R('#241a35', X + 2, Y - 6, 3, 6); if (t % 12 < 4) { const s = t % 24 < 12 ? '¿ESTO ES LA INDIA?' : 'JURO QUE ERA RECTO', w = anc(s) + 8; R('#1b1526', X + 8, Y - 48, w + 2, 13); R('#fff8ec', X + 9, Y - 47, w, 11); txt(s, X + 13, Y - 44, '#3a2140'); } }
    }
  };

  // ---------- el lunes ----------
  L.lunes = {
    fondo(o) {
      cielo('lunes', ['#5c6470', '#7c848c', '#9ca2a4', '#b0b2ae']); const X0 = W * 0.2 - o * 0.05, Y0 = 62 + cam * 0.15; bola(X0, Y0, 44, 44, '#3a424c'); bola(X0, Y0, 40, 40, '#e4e4da'); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; R('#3a424c', X0 + Math.cos(a) * 34 - 1, Y0 + Math.sin(a) * 34 - 1, 3, 3); }
      const m = (Math.floor(t * 2) % 8 === 0 ? 1 : 0) * 0.06; for (let k = 0; k < 28; k++) { const a = -Math.PI / 2 + 59 / 60 * 6.283 + m; R('#3a424c', X0 + Math.cos(a) * k, Y0 + Math.sin(a) * k, 2, 2); } for (let k = 0; k < 19; k++) { const a = -Math.PI / 2 + 8.98 / 12 * 6.283; R('#3a424c', X0 + Math.cos(a) * k, Y0 + Math.sin(a) * k, 3, 3); } bola(X0, Y0, 3, 3, '#d8434d');
      for (let c = 0; c < 2; c++) fila(12, 70 + c * 40, 40, 0.3 + c * 0.35, 0, o, (X, i, r) => { const h = 90 + r * 130 - c * 40, Y = H - BASE + cam * (0.55 + c * 0.28) - h; R(c ? '#6a727a' : '#858c90', X, Y, 40, h + 60); for (let j = 6; j < h; j += 9) for (let k = 4; k < 36; k += 7) R(az(i * 31 + j + k) < 0.12 ? '#d8dcc0' : c ? '#59616a' : '#777e84', X + k, Y + j, 4, 5); });
      if (!quieto) for (let i = 0; i < 90; i++) { const Y = mod(az(i) * H + t * 260, H + 20) - 10; R('rgba(210,220,230,.5)', mod(az(i + 100) * W - Y * 0.2, W), Y, 1, 7); }
    },
    suelo(y, o) { R('#5a6068', 0, y, W, 300); for (let j = 0; j < 6; j++) for (let i = -1; i < W / 16 + 1; i++) if ((i + j) & 1) R('#646b74', i * 16 - mod(o, 32), y + j * 9, 16, 9); R('#a0a6aa', 0, y, W, 1); },
    delante(y, o) { // la cola de la máquina de café
      const mx = mod(W * 0.86 - o, W + 200) - 60; R('#1b1526', mx, y - 32, 20, 42); R('#8a3a3a', mx + 1, y - 31, 18, 40); R('#1b1526', mx - 4, y - 47, 28, 12); R('#e4e4da', mx - 3, y - 46, 26, 10); txt('NO VA', mx + 10 - (anc('NO VA') >> 1), y - 43, '#d8434d'); R('#241a1a', mx + 4, y - 27, 12, 8); R('#241a1a', mx + 5, y - 12, 10, 9);
      for (let i = 0; i < 7; i++) { const X = mx - 16 - i * 15, Y = y + 9, b = Math.sin(t * 1.1 + i * 2) > 0.9 ? 1 : 0, g = ['#4a5058', '#5a5a68', '#6a6460'][i % 3]; R('#1b1526', X - 5, Y - 21 + b, 11, 21 - b); R(g, X - 4, Y - 20 + b, 9, 14); R('#d8dcc0', X - 1, Y - 20 + b, 3, 5); R('#3a424c', X, Y - 19 + b, 1, 8); R('#1b1526', X - 5, Y - 30 + b, 10, 10); R(['#c8a890', '#8a6a58', '#b89078'][i % 3], X - 4, Y - 29 + b, 8, 8); R('#4a3a34', X - 4, Y - 30 + b, 8, 3); R('#1b1526', X + 1, Y - 25 + b, 3, 1); R('#fff', X + 5, Y - 14 + b, 4, 4); }
    }
  };

  // ---------- Planeta Paloma ----------
  function paloma(X, Y, e, d, i) { const s = SPR.lienzo('palomas'), b = Math.sin(t * 2.2 + i * 2) > 0.5 ? e : 0; x.save(); x.translate(X | 0, (Y + b) | 0); x.scale(d * e, e); x.drawImage(s, -s.width / 2, -s.height); x.restore(); }
  L.palomo = {
    fondo(o) {
      cielo('palomo', ['#7a5ac8', '#d888c8', '#ffc0a8', '#ffe8b8']); bola(W * 0.18, H * 0.2 + cam * 0.1, 26, 26, '#fff3dc'); bola(W * 0.18 + 6, H * 0.2 + cam * 0.1 - 3, 7, 5, '#e8d0b0'); bola(W * 0.18 - 9, H * 0.2 + cam * 0.1 + 8, 5, 4, '#e8d0b0');
      fila(5, 8, 130, 0.35, 0, o, (X, i, r) => { const Y = H - BASE + cam * 0.6, h = 60 + r * 80; R('#a878a8', X - 34, Y - h, 68, h + 90); for (let j = 0; j < 26; j++) R('#c07888', X - 40 + j * 1.6, Y - h - j, 80 - j * 3.2, 1); bola(X, Y - h + 24, 11, 11, '#5a3a68'); });
      fila(4, 23, 110, 0.75, 2, o, (X, i) => paloma(X, H - BASE + 8 + cam * 0.85, 7 + i % 3 * 2, i & 1 ? 1 : -1, i));
      if (!quieto) for (let i = 0; i < 12; i++) { const f = mod(t * 0.05 + az(i), 1); const X = az(i + 5) * W + Math.sin(t * 1.5 + i) * 16, Y = f * (H + 20) - 10, g = Math.sin(t * 1.5 + i) > 0; R('#fff', X, Y, 7, 2); R('#d8d0e8', X + (g ? 5 : 0), Y + 2, 4, 1); }
    },
    suelo(y, o) { R('#b89a88', 0, y, W, 300); R('#e8d0b8', 0, y, W, 2); for (let j = 0; j < 4; j++) for (let i = -1; i < W / 34 + 1; i++) R('#a88878', i * 34 - mod(o + (j & 1) * 17, 34), y + 3 + j * 12, 1, 12), R('#a88878', 0, y + 2 + j * 12, W, 1); fila(10, 35, 16, 1, 0, o, (X, i, r) => { bola(X, y + 12 + r * 16, 6 + r * 5, 4 + r * 3, '#a8702c'); bola(X - 1, y + 11 + r * 16, 5 + r * 4, 3 + r * 2, '#f0c878'); }); },
    delante(y, o) { const X = mod(t * 13 - o, W + 200) - 100; paloma(X, y + 30, 5, 1, 9); fila(3, 50, 30, 1, -8, o, (a, i) => { const b = Math.floor(t * 6 + i) & 1; R('#1b1526', a, y + 13 - b, 5, 9); R(['#e8434d', '#3d7fd0', '#6ab04a'][i], a + 1, y + 15 - b, 3, 5); R('#e8b890', a + 1, y + 13 - b, 3, 2); if (i === 0 && t % 9 < 3) txt('¡COO!', a - 6, y + 4, '#3a2140'); }); }
  };
  // ---------- la Nevera ----------
  L.nevera = {
    fondo(o) { const ab = RARO.neveraAb(); cielo(ab ? 'nev1' : 'nev0', ab ? ['#f4fbff', '#dcecf4', '#c4dce8', '#a8c8d8'] : ['#0c1a2a', '#10253a', '#152d44', '#1a3650']);
      const c = ab ? { p: '#b8d0dc', l: '#ffffff', s: '#8fb0c0' } : { p: '#1c3c54', l: '#2a526e', s: '#0c1a2a' }; for (let i = -1; i < W / 40 + 1; i++) R(c.p, i * 40 - mod(o * 0.2, 40), 0, 2, H);
      if (ab) { bola(W * 0.5, 4, 40, 10, '#fff8d8'); bola(W * 0.5, 2, 24, 6, '#ffffff'); }
      for (let j = -1; j < 6; j++) { const y = j * 96 + mod(cam * 0.5, 96); R(c.s, 0, y + 6, W, 4); R(c.l, 0, y, W, 6); fila(6, 60 + j * 9, 40, 0.5, 0, o, (X, i, r) => { const q = (i * 5 + j * 3 + 20) % 6, k = (a, b) => ab ? a : b; if (q === 0) { R(k('#e8f4ff', '#26465c'), X, y - 44, 24, 44); R(k('#3f7fe0', '#1c3a5c'), X, y - 30, 24, 14); for (let e = 0; e < 8; e++) R(k('#ffffff', '#30546c'), X + e, y - 52 + e, 24 - e * 2, 1); if (ab) txt('LECHE', X + 2, y - 25, '#fff'); } else if (q === 1) { R(k('#ff9cc7', '#3c3050'), X, y - 18, 22, 18); R(k('#ffd8e8', '#4c4060'), X - 1, y - 21, 24, 4); } else if (q === 2) for (let e = 0; e < 3; e++) bola(X + 6 + e * 13, y - 8, 6, 8, k('#f0d8b8', '#304458')); else if (q === 3) { bola(X + 14, y - 15, 17, 15, k('#4a9a4a', '#1c4040')); bola(X + 11, y - 18, 11, 9, k('#7cc860', '#25504c')); } else if (q === 4) { R(k('#d8a020', '#30404a'), X, y - 20, 34, 20); R(k('#ffdf6b', '#3c505a'), X, y - 20, 34, 5); for (const [a, b] of [[7, 9], [20, 6], [26, 12]]) bola(X + a, y - b, 3, 3, k('#c08010', '#243440')); } else { R(k('#8656d1', '#28284c'), X, y - 15, 30, 15); R(k('#cfb3ff', '#383864'), X - 1, y - 18, 32, 4); if (ab) R('#ffdf6b', X + 9, y - 12, 12, 8); } }); }
      if (!quieto) for (let i = 0; i < 14; i++) { const f = mod(t * 0.06 + az(i), 1); R(ab ? '#ffffff' : '#5a86a0', az(i + 9) * W + Math.sin(t + i) * 8, f * H, 2, 2); } },
    suelo(y, o) { const ab = RARO.neveraAb(); R(ab ? '#d8eaf2' : '#1c3c54', 0, y, W, 300); R(ab ? '#ffffff' : '#30587a', 0, y, W, 2); for (let i = -1; i < W / 12 + 1; i++) R(ab ? '#b0ccd8' : '#12283c', i * 12 - mod(o, 12), y + 5, 7, 26); },
    delante(y, o) { const ab = RARO.neveraAb(); fila(4, 66, 40, 1, 0, o, (X, i) => { if (i & 1) { bola(X, y + 14, 10, 7, '#1b1526'); bola(X, y + 13, 9, 6, ab ? '#b8d860' : '#3c5a48'); R('#1b1526', X - 3, y + 11, 1, 2); R('#1b1526', X + 3, y + 11, 1, 2); } else { R('#1b1526', X, y - 2, 40, 17); R(ab ? '#ffe88a' : '#5a5a4a', X + 1, y - 1, 38, 15); txt('MARISOL', X + 3, y + 4, '#1b1526'); } }); }
  };

  // ---------- el cuadro ----------
  L.cuadro = {
    fondo(o) { cielo('cuadro', ['#1a2a6a', '#24489a', '#3f78b8', '#e0b860']); const tr = (c, X, Y, a, l) => { const p = Math.cos(a), q = Math.sin(a); for (let k = 0; k < l; k++) R(c, X + p * k, Y + q * k, 2, 2); };
      for (let i = 0; i < 230; i++) { const X = mod(az(i) * W - o * 0.15, W), Y = az(i + 400) * H * 0.8; tr(['#5a8ad0', '#2c5cb0', '#8fc0e8', '#16306e', '#c8d890'][i % 5], X, Y, Math.sin(X * 0.02 + Y * 0.03) * 1.2 + Math.sin(t * 0.3 + i) * 0.1, 6); }
      for (const [fx, fy, r] of [[0.16, 0.2, 22], [0.5, 0.12, 14], [0.84, 0.16, 28], [0.7, 0.42, 13], [0.08, 0.5, 12]]) { const X = mod(fx * W - o * 0.2, W + 80) - 20, Y = fy * H + cam * 0.15; for (let k = r + 14; k > r * 0.4; k -= 5) for (let a = 0; a < 6.28; a += 5 / k) { const b = a + t * (0.25 + 4 / k); if (Math.floor(a * k / 5) % 3) tr(k > r ? '#a8c880' : k > r * 0.7 ? '#f0d060' : '#fff0a0', X + Math.cos(b) * k, Y + Math.sin(b) * k, b + 1.57, 4); } bola(X, Y, r * 0.4, r * 0.4, '#fff8d0'); }
      for (let c = 0; c < 3; c++) for (let X = 0; X < W; X += 3) { const Y = H - BASE - 46 + c * 18 + cam * 0.7 + Math.sin((X + o * 0.4) * 0.02 + c * 2) * 16; R(['#2a4a8a', '#20607a', '#1c5048'][c], X, Y, 3, H); if (X % 9 === 0) R(['#5a80c0', '#48a0a0', '#50905a'][c], X, Y + 3 + X % 7, 5, 2); }
      fila(8, 21, 30, 0.7, 0, o, (X, i) => { const Y = H - BASE + 2 + cam * 0.8; R('#1b1c3a', X, Y - 18, 22, 22); for (let e = 0; e < 8; e++) R('#6a4a3a', X - 2 + e * 1.6, Y - 18 - e, 26 - e * 3.2, 1); R('#ffd860', X + 5, Y - 12, 4, 5); if (i % 2) R('#ffd860', X + 13, Y - 12, 4, 5); });
      fila(3, 77, 60, 0.85, 0, o, (X, i) => { const Y = H - BASE + 8 + cam * 0.9, h = 120 + i * 24; for (let j = 0; j < h; j += 3) { const w = Math.sin(j / h * 3.1) * 15 + 3, q = Math.sin(j * 0.08 + t * 0.8 + i) * 3; R('#10241c', X - w + q, Y - j, w * 2, 3); R('#2c5a34', X - w * 0.4 + q + (j % 9), Y - j, 2, 5); } }); },
    suelo(y, o) { R('#8a6a30', 0, y, W, 300); for (let i = 0; i < 150; i++) R(['#c89a40', '#6a4a24', '#e0c060', '#a87830'][i % 4], mod(az(i) * W - o, W), y + az(i + 90) * 34, 7, 2); R('#f0d880', 0, y, W, 1); },
    delante(y, o) { const X = mod(120 - o, W + 120) - 60; R('#1b1526', X, y - 6, 50, 13); R('#fff8ec', X + 1, y - 5, 48, 11); txt('NO TOCAR', X + 5, y - 2, '#c0302a'); R('#1b1526', X + 23, y + 7, 4, 14); fila(5, 91, 30, 1, 0, o, (a, i) => { for (let k = 0; k < 5; k++) { const b = Math.sin(t + i + k) * 1.5; R('#3a6a2a', a + k * 4, y + 6, 2, 12); bola(a + k * 4 + 1 + b, y + 4, 3, 3, ['#f0b020', '#e87820'][k & 1]); R('#5a3010', a + k * 4 + b, y + 3, 2, 2); } }); }
  };

  // ---------- el sueño ----------
  const SUE = [['#2a1a5a', '#6a4ab0', '#c890e0', '#ffd8e8'], ['#0c3a5a', '#2a80a0', '#80d8c0', '#f8ffd0'], ['#5a1a4a', '#c04a80', '#ff9a90', '#ffe8a0'], ['#1a4a2a', '#4a9a5a', '#b0e080', '#fffcd0'], ['#5a3a10', '#c08030', '#ffd070', '#fff8e0']];
  L.sueno = {
    fondo(o) { const s = RARO.suenoI(); cielo('sue' + s, SUE[s]); fila(8, 14, 60, 0.2, 5, o, (X, i, r) => { const Y = r * H * 0.8 + cam * 0.2; for (const [a, b, c] of [[0, 0, 14], [-14, 4, 10], [15, 3, 11], [5, -7, 10]]) bola(X + a, Y + b, c, c * 0.6, SUE[s][3]); });
      fila(5, 37, 60, 0.4, -4, o, (X, i, r) => { const Y = 40 + r * H * 0.65 + Math.sin(t * 0.8 + i) * 8, q = Math.sin(t * 0.5 + i) * 6; bola(X, Y, 17, 17, '#1b1526'); bola(X, Y, 15, 15, '#fff8ec'); for (let k = 0; k < 9; k++) { R('#1b1526', X + Math.sin(t * -1.5 + i) * k, Y + Math.cos(t * -1.5 + i) * k, 2, 2); if (k < 6) R('#f2545b', X + Math.sin(t * -0.4 + i) * k, Y + Math.cos(t * -0.4 + i) * k, 2, 2); } for (let k = 0; k < 5; k++) R('#fff8ec', X - 8 + k * 4 + q * 0.2, Y + 14, 3, 6 + (k * 3 + i) % 8); });
      // escaleras que no llevan a ninguna parte
      fila(4, 52, 80, 0.55, 0, o, (X, i, r) => { const Y = H * 0.35 + r * H * 0.4 + cam * 0.4; for (let k = 0; k < 9; k++) { const v = i & 1 ? -1 : 1; R('#1b1526', X + k * 8 * v, Y - k * 7, 10, 5); R(SUE[(s + i) % 5][2], X + k * 8 * v + 1, Y - k * 7 + 1, 8, 3); } R('#1b1526', X + (i & 1 ? -72 : 72), Y - 92, 18, 30); R(SUE[(s + 2) % 5][1], X + (i & 1 ? -71 : 73), Y - 91, 16, 28); R('#ffdf6b', X + (i & 1 ? -59 : 85), Y - 78, 2, 2); });
      fila(6, 83, 40, 0.8, 12, o, (X, i, r) => { const f = mod(t * 0.5 + r, 1), Y = H - BASE - 10 - Math.sin(f * 3.14) * 46 + cam * 0.8; for (const [a, b] of [[-6, 6], [5, 6]]) R('#1b1526', X + a, Y + b, 2, 7); bola(X, Y, 11, 8, '#1b1526'); bola(X, Y, 10, 7, '#ffffff'); bola(X + 11, Y - 3, 5, 5, '#1b1526'); R('#fff', X + 12, Y - 5, 1, 2); }); },
    suelo(y, o) { const s = RARO.suenoI(); R('#e8e0ff', 0, y, W, 300); for (let a = 0; a < W; a++) { const h = Math.sin((a + o) * 0.05 + t * 0.6) * 3; R('#ffffff', a, y + h, 1, 4); } for (let i = -1; i < W / 30 + 1; i++) for (let j = 0; j < 2; j++) bola(i * 30 - mod(o + j * 15, 30), y + 13 + j * 13, 3, 3, SUE[s][2]); },
    delante(y, o) { fila(4, 95, 30, 1, 0, o, (X, i) => { const b = Math.sin(t * 1.2 + i) * 2; R('#1b1526', X - 13, y + 7 + b, 27, 14); R(SUE[(RARO.suenoI() + 1 + i) % 5][2], X - 12, y + 8 + b, 25, 12); R('#fff', X - 12, y + 8 + b, 25, 2); if (i === 0) txt('ZZZ', X - 4, y - 4 + Math.sin(t) * 3, '#fff'); }); }
  };

  // ---------- la Luna de queso ----------
  L.queso = {
    fondo(o) { cielo('queso', ['#04040f', '#0a0a22', '#16163a', '#2a2450']); for (let i = 0; i < 90; i++) { const b = Math.sin(t * 1.5 + i * 3); R(b > 0.8 ? '#ffffff' : i % 4 ? '#8a8ac0' : '#ffe8a0', mod(az(i) * W - o * 0.05, W), az(i + 200) * H, b > 0.9 ? 2 : 1, b > 0.9 ? 2 : 1); }
      { const X = W * 0.2, Y = H * 0.24 + cam * 0.1; bola(X, Y, 31, 31, '#0a2a6a'); bola(X, Y, 29, 29, '#3f7fe0'); bola(X - 9, Y - 8, 12, 9, '#56c46a'); bola(X + 10, Y + 9, 9, 12, '#56c46a'); bola(X - 4, Y + 17, 7, 4, '#56c46a'); R('#ffffff', X - 22, Y - 15, 20, 2); R('#ffffff', X + 2, Y + 1, 22, 2); R('#ffffff', X - 12, Y + 24, 16, 2); }
      const q = (c, X, Y, w, h, a) => { for (let j = 0; j < h; j++) R(c, X - w * Math.sqrt(1 - Math.pow(1 - j / h, 2)), Y + j, 2 * w * Math.sqrt(1 - Math.pow(1 - j / h, 2)), 1); }; fila(6, 11, 120, 0.4, 0, o, (X, i, r) => { const h = 50 + r * 60, Y = H - BASE - h + cam * 0.6 + 10; q('#8a6410', X, Y - 1, 70 + r * 30, h + 60); q('#c89a28', X, Y + 1, 68 + r * 30, h + 60); bola(X - 22, Y + 34, 10, 8, '#8a6410'); bola(X + 18, Y + 26, 7, 5, '#8a6410'); bola(X + 6, Y + 48, 12, 8, '#8a6410'); });
      fila(3, 64, 60, 0.7, 0, o, (X, i) => { const Y = H - BASE + 4 + cam * 0.85; R('#e8e8f0', X, Y - 52, 2, 52); R('#1b1526', X + 2, Y - 52, 28, 18); R(['#f2545b', '#3f7fe0', '#56c46a'][i], X + 3, Y - 51, 26, 16); x.drawImage(SPR.lienzo(['propia', 'palomas', 'gatos'][i]), X + 9, Y - 49, 13, 13); }); },
    suelo(y, o) { R('#e8b830', 0, y, W, 300); R('#fff0a0', 0, y, W, 2); fila(16, 44, 20, 1, 0, o, (X, i, r) => { const a = 5 + r * 9; bola(X, y + 14 + (i % 3) * 7, a, a * 0.5, '#a87a18'); bola(X, y + 15 + (i % 3) * 7, a - 2, a * 0.5 - 1, '#c89820'); }); },
    delante(y, o) { fila(5, 28, 40, 1, 7, o, (X, i, r) => { const f = mod(t * 0.28 + r, 1), Y = y + 16 - Math.sin(f * 3.14) * 34; R('#1b1526', X - 6, Y - 6, 13, 10); R('#9a9ab0', X - 5, Y - 5, 11, 8); bola(X + 8, Y - 6, 7, 7, '#1b1526'); bola(X + 8, Y - 6, 6, 6, '#a5e8ff'); bola(X + 8, Y - 5, 4, 3, '#9a9ab0'); R('#1b1526', X + 10, Y - 6, 1, 2); R('#ff9cc7', X + 12, Y - 4, 1, 1); R('#ff9cc7', X - 12, Y - 2 + Math.sin(t * 3 + i) * 2, 7, 1); R('#1b1526', X - 4, Y + 4, 2, 2); R('#1b1526', X + 3, Y + 4, 2, 2); }); }
  };
  return { L, prepara(a) { ({ x, W, H, cam, t, az, txt, anc, noche, quieto } = a); } };
})();
