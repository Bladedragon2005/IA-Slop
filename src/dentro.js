// Entrar en tus propios juegos: una pantalla aparte, un estudio dentro de otro. Cada nivel se dibuja peor que el anterior
const DENTRO = (() => {
  const m = MOTOR, F = DATOS, W = 208, H = 116; let cv, x, en = 0, abierto = false, t = 0, chis = [], entra = 0, texto = null;
  const R = (c, X, Y, w, h) => { x.fillStyle = c; x.fillRect(X | 0, Y | 0, w | 0, h | 0); }, az = i => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };
  const T = (s, X, Y, c) => LETRA.poner(x, s, X | 0, Y | 0, c);
  const cuantos = (n, max) => Math.min(max, n <= 6 ? n : 6 + Math.floor(Math.log2(n / 6) * 3));
  function muneco(X, Y, c, k, b) { R(c, X + 1, Y, 4, 4); R(k, X + 2 + (b & 1), Y + 1, 1, 1); R(c, X, Y + 4, 6, 4); R(c, X + 1, Y + 8 - (b & 1), 1, 2); R(c, X + 4, Y + 7 + (b & 1), 1, 2); }
  const ESC = [
    q => { // cuatro verdes
      const [a, b, c, d] = ['#c4d86a', '#88a83a', '#3f6a3a', '#12301f']; R(a, 0, 0, W, H); for (let i = 0; i < 9; i++) { const h = 24 + az(i) * 40, X = (i * 27 - t * 3 % 27 + 27) % 243 - 27; R(b, X, H - 20 - h, 22, h); for (let j = 4; j < h - 4; j += 7) for (let k = 3; k < 19; k += 6) R(a, X + k, H - 20 - h + j, 3, 3); }
      const pl = 1 + Math.min(3, Math.floor(q.n[2] / 5) + (q.n[2] ? 1 : 0)); for (let p = 0; p < pl; p++) { const y = H - 20 - (p + 1) * 24; R(d, 38, y, 132, 24); R(a, 40, y + 2, 128, 20); R(c, 40, y + 19, 128, 3); for (let k = 0; k < 5; k++) { R(c, 46 + k * 25, y + 11, 13, 8); R(d, 48 + k * 25, y + 5, 9, 6); R((Math.floor(t * 4 + k + p)) & 1 ? a : b, 49 + k * 25, y + 6, 7, 4); } }
      R(d, 36, H - 23 - pl * 24, 136, 3); R(d, 60, H - 36 - pl * 24, 88, 12); T('MINI SLOP', 104 - (LETRA.ancho('MINI SLOP') >> 1), H - 33 - pl * 24, a); R(c, 0, H - 20, W, 20); R(d, 0, H - 20, W, 2); for (let i = 0; i < 14; i++) R(d, (i * 17 - t * 12 % 17 + 17) % 238 - 10, H - 9, 8, 2);
      for (let i = 0; i < cuantos(q.n[0], 18); i++) { const X = (az(i) * 230 + t * (8 + az(i + 9) * 14)) % 226 - 10; muneco(X, H - 29 + (i % 3) * 4, d, a, Math.floor(t * 6 + i)); } for (let i = 0; i < cuantos(q.n[1], 9); i++) { const X = 44 + i * 14, Y = H - 34 - Math.abs(Math.sin(t * 3 + i)) * 9; R(d, X, Y, 9, 10); R(b, X + 2, Y + 2, 5, 4); }
    },
    q => { // cian y magenta
      const c = '#55ffff', g = '#ff55ff', w = '#ffffff'; R('#000', 0, 0, W, H); for (let i = 0; i < 40; i++) R(i % 3 ? w : c, az(i) * W, az(i + 50) * 50, 1, 1); for (let r = 0; r < 22; r++) R(r % 4 < 3 ? g : '#000', W / 2 - Math.sqrt(484 - r * r) | 0, 58 - r, Math.sqrt(484 - r * r) * 2, 1);
      for (let i = -9; i < 10; i++) for (let j = 0; j < 58; j += 1) R(g, W / 2 + i * (4 + j * 0.75), 58 + j, 1, 1); for (let k = 0; k < 9; k++) { const f = ((k + t * 0.8) % 9) / 9; R(c, 0, 58 + f * f * 58, W, 1); }
      for (let i = 0; i < cuantos(q.n[1], 12); i++) { const X = 8 + (i % 6) * 34, Y = 8 + Math.floor(i / 6) * 18 + Math.sin(t * 2 + i) * 3; R(i & 1 ? c : g, X, Y, 13, 13); R('#000', X + 3, Y + 1, 7, 4); R(w, X + 2, Y + 7, 9, 5); } for (let i = 0; i < cuantos(q.n[2], 5); i++) { const X = 14 + i * 38, Y = 72; R('#000', X, Y, 30, 20); R(c, X, Y, 30, 1); R(c, X, Y, 1, 20); R(c, X + 29, Y, 1, 20); for (let k = 0; k < 4; k++) R(k & 1 ? g : w, X + 3, Y + 4 + k * 4, 24, 2); }
      for (let i = 0; i < cuantos(q.n[0], 16); i++) { const X = 6 + i * 12.4, b = Math.floor(t * 5 + i) & 1; muneco(X, H - 14 - b, i & 1 ? w : c, '#000', b); R(g, X, H - 15 - b, 6, 2); }
    },
    q => { // letras
      R('#050805', 0, 0, W, H); x.font = '9px "Jer", monospace'; x.textBaseline = 'top'; const P = (s, i, j, c) => { x.fillStyle = c; x.fillText(s, i * 6 + 2, j * 9 + 1); }, v = '#5aff7a', o = '#2a8a3a';
      for (let j = 0; j < 12; j++) for (let i = 0; i < 34; i++) { const mur = j === 0 || j === 11 || i === 0 || i === 33 || (i === 12 && j !== 4) || (i === 23 && j !== 8); if (mur) P('#', i, j, o); else if ((i * 7 + j * 3) % 5 === 0) P('.', i, j, '#174a20'); }
      P('+', 12, 4, '#ffdf6b'); P('+', 23, 8, '#ffdf6b'); for (let k = 0; k < cuantos(q.n[0], 26); k++) P('@', 2 + Math.floor(az(k + Math.floor(t * 1.5 + az(k) * 3)) * 9.5) + (k % 3) * 11, 1 + Math.floor(az(k + 40 + Math.floor(t * 1.5)) * 9.9), v); for (let k = 0; k < cuantos(q.n[1], 14); k++) P('$%&*'[k % 4], 2 + (k * 5) % 30, 2 + (k * 3) % 9, '#ffb03d'); for (let k = 0; k < cuantos(q.n[2], 6); k++) P('D', 14 + k * 3 % 17, 2 + Math.floor((Math.sin(t + k) + 1) * 4), '#ff5a5f');
    },
    q => { // cristal líquido
      R('#a8b49a', 0, 0, W, H); const on = '#1f2a20', off = '#9ba88e', S = ['abcefg', 'cf', 'acdeg', 'acdfg', 'bcdf', 'abdfg', 'abdefg', 'acf', 'abcdefg', 'abcdfg']; let s = q.r.gte(1e8) ? String(Math.floor(q.r.m * 1e4)) + String(q.r.e).padStart(3, '0') : String(Math.floor(q.r.toNumber())); s = s.slice(-9).padStart(9, ' ');
      for (let i = 0; i < 9; i++) { const X = 9 + i * 22, Y = 10, z = S[s[i]] || ''; for (const [k, a, b, w, h] of [['a', 3, 0, 11, 3], ['b', 0, 3, 3, 13], ['c', 14, 3, 3, 13], ['d', 3, 16, 11, 3], ['e', 0, 19, 3, 13], ['f', 14, 19, 3, 13], ['g', 3, 32, 11, 3]]) R(z.includes(k) ? on : off, X + a, Y + b, w, h); }
      R(on, 0, 54, W, 1); const fr = Math.floor(t * 3); for (let p = 0; p < 4; p++) { const X = 30 + p * 42, act = p < Math.max(1, cuantos(q.n[0], 4)), c = act ? on : off; for (const u of [0, 1]) { const k = act && (fr + p) % 2 === u ? on : off; R(k, X - 10 + u * 16, 78 - u * 4, 4, 9); } R(c, X - 3, 70, 7, 7); R(c, X - 4, 78, 9, 13); R(c, X - 5, 92, 4, 12); R(c, X + 2, 92, 4, 12); for (let b = 0; b < 5; b++) R(act && (fr + p) % 5 === b ? on : off, X - 14 + b * 7, 66 - [0, 6, 8, 6, 0][b], 4, 4); } for (let i = 0; i < 12; i++) R(i < cuantos(q.n[1], 12) ? on : off, 6 + i * 17, 109, 12, 4);
    },
    q => { const n = q.n[0] + q.n[1] + q.n[2], l = 16 + Math.min(26, Math.log2(1 + n) * 4), b = Math.max(0.35, 0.72 + 0.28 * Math.sin(t * (2 + n * 0.02))), k = Math.round(255 * b); R('#000', 0, 0, W, H); R(`rgb(${k},${k},${k})`, (W - l) / 2, (H - l) / 2, l, l); }
  ];
  function dibujar(dt) {
    if (!abierto || !cv || !m.E.den) return; t += dt; const q = m.E.den.niv[en]; if (!q) return; x.setTransform(3, 0, 0, 3, 0, 0); x.imageSmoothingEnabled = false; ESC[en](q);
    for (const c of chis) { c.t -= dt; c.y -= dt * 22; T(c.s, c.x, c.y, ['#12301f', '#ffffff', '#ffdf6b', '#1f2a20', '#8a8a8a'][en]); } chis = chis.filter(c => c.t > 0);
    if (entra > 0) { entra -= dt * 1.4; const n = 13; for (let j = 0; j < H / n; j++) for (let i = 0; i < W / n; i++) if (az(i * 31 + j * 17) < entra) R('#000', i * n, j * n, n, n); }
  }
  // ---------- la pantalla ----------
  function html(num, dur) {
    const E = m.E, d = E.den, q = d.niv[en], f = F.dentro[en], p = m.puertaD(en), hay = en + 1 < F.dentro.length && d.niv[en + 1].ab, emp = m.empujeD(en), c = m.prodD(en);
    return `<div class="dmarco"><div class="fila dcab"><div class="migas">${['Tu estudio'].concat(F.dentro.map((z, i) => d.niv[i].ab ? z.n : null).filter(Boolean)).map((n, i) => `<button data-a="dnivel" data-v="${i - 1}" class="${i - 1 === en ? 'si' : ''}">${i ? n : '↑ ' + n}</button>`).join('<i>›</i>')}</div></div>
      <div class="dcuerpo"><div class="dizq"><h2>${q.nom.replace(/[<>&]/g, '')}</h2><small>${f.n}. ${f.d}</small><canvas id="dcv" width="${W * 3}" height="${H * 3}"></canvas><small>Pulsa la pantalla: +${num(m.clicD(en))} ${f.u}</small></div>
      <div class="dder"><div class="dnum"><b>${num(q.r.lt(10) ? q.r.mul(10).floor().div(10) : q.r.floor())}</b> ${f.u}<small>${num(c)} por segundo</small></div>
      ${f.hace.map((n, j) => { const k = m.costeD(en, j), v = [0.6, 9, 190][j]; return `<button class="dcosa" data-a="dcompra" data-v="${j}" ${q.r.gte(k) ? '' : 'disabled'}><span>${n} <b>${q.n[j]}</b></span><small>${num(k)} ${f.u}. Se dobla cada 10.</small></button>`; }).join('')}
      ${hay ? `<button class="dcosa puerta" data-a="dnivel" data-v="${en + 1}"><span>Bajar a ${F.dentro[en + 1].n}</span><small>Empuja este nivel ×${num(m.empujeD(en + 1), 1)}</small></button>` : `<button class="dcosa puerta" data-a="dbajar" ${q.r.gte(p) ? '' : 'disabled'}><span>${en + 1 < F.dentro.length ? 'Abrir la puerta' : 'Mirar dentro del píxel'}</span><small>${f.puerta} ${num(p)} ${f.u}.</small></button>`}
      <p>${en ? `Este nivel empuja a <b>${F.dentro[en - 1].n}</b> ×${num(emp, 2)}.` : `Todo lo que ganáis aquí multiplica el código de verdad: <b>×${num(m.multD(), 2)}</b>.`}</p>${d.v ? `<p>Vueltas: ${d.v}. Muñecas: ${d.mu}. Cada una da un 60 % más de código arriba y más prisa aquí.</p>` : ''}</div></div></div>`;
  }
  function pon(sec, morph, num, dur) { sec.className = 'd-' + F.dentro[en].id; morph(sec, html(num, dur)); const c = document.querySelector('#dcv'); if (c !== cv) { cv = c; x = cv.getContext('2d'); dibujar(0); } }
  return {
    get abierto() { return abierto; }, get en() { return en; }, dibujar, pon,
    entrar(i) { if (!m.E.den || !m.E.den.niv[i] || !m.E.den.niv[i].ab) return false; en = i; abierto = true; entra = 1.1; chis = []; return true; }, salir() { abierto = false; },
    tocar(e, s) { const r = cv.getBoundingClientRect(); chis.push({ s: '+' + s, x: (e.clientX - r.left) / r.width * W - 6, y: (e.clientY - r.top) / r.height * H - 8, t: 0.8 }); if (chis.length > 12) chis.shift(); }, get cv() { return cv; }
  };
})();
