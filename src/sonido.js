// IA-SLOP · sonido: todo se sintetiza, no hay ni un archivo de audio.
var SONIDO = (function () {
  let ac, gM, gE, vM = 0.35, vE = 0.6, prox = 0, paso = 0, prog = 0, rnd = 7, motivo = [], clima = { noche: 0, alto: false };
  const az = () => (rnd = rnd * 16807 % 2147483647) / 2147483647;
  const f = n => 440 * Math.pow(2, (n - 69) / 12);
  function abrir() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); gM = ac.createGain(); gE = ac.createGain(); const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2300; gM.connect(lp); lp.connect(ac.destination); gE.connect(ac.destination); vol(vM, vE); prox = ac.currentTime + 0.2;
  }
  function nota(dest, tipo, n, t, d, g, fin) {
    const o = ac.createOscillator(), a = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f(n), t); if (fin != null) o.frequency.exponentialRampToValueAtTime(f(fin), t + d);
    a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(g, t + 0.008); a.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(a); a.connect(dest); o.start(t); o.stop(t + d + 0.02);
  }
  let ruidoB; function ruido(dest, t, d, g, hz) {
    if (!ruidoB) { ruidoB = ac.createBuffer(1, ac.sampleRate * 0.4, ac.sampleRate); const c = ruidoB.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), a = ac.createGain(), h = ac.createBiquadFilter(); h.type = 'bandpass'; h.frequency.value = hz; s.buffer = ruidoB; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(h); h.connect(a); a.connect(dest); s.start(t); s.stop(t + d);
  }
  const PROG = [[[48, 'M'], [45, 'm'], [53, 'M'], [55, 'M']], [[50, 'm'], [55, 'M'], [48, 'M'], [45, 'm']], [[53, 'M'], [52, 'm'], [50, 'm'], [55, 'M']], [[45, 'm'], [53, 'M'], [48, 'M'], [52, 'm']]];
  // cada sitio tiene su manera de tocar: v tempo, tr tono, mel timbre de la melodía, bat batería, min todo en menor, inv melodía boca abajo, fija siempre la misma nota
  const SITIO = { nevera: { v: 1.15, tr: 4, mel: 'triangle', bat: 0, corta: 1 }, cuadro: { v: 1.25, tr: 0, mel: 'triangle', bat: 0 }, sueno: { v: 1.45, tr: 7, mel: 'triangle', bat: 0, inv: 1 }, queso: { v: 1.35, tr: -5, mel: 'triangle', bat: 0, ola: 1 }, excel: { v: 1.12, tr: 0, mel: 'square', bat: 0, fija: 1 }, grieta: { v: 0.86, tr: -3, mel: 'sawtooth', bat: 1, min: 1 }, lunes: { v: 1.4, tr: -5, mel: 'triangle', bat: 0, min: 1 }, mar: { v: 1.2, tr: 2, mel: 'triangle', bat: 0, ola: 1 }, palomo: { v: 0.92, tr: 5, mel: 'square', bat: 1, corta: 1 }, reves: { v: 1, tr: -2, mel: 'square', bat: 1, inv: 1 }, vaca: { v: 1.3, tr: -7, mel: 'sawtooth', bat: 1 } }, NADA = { v: 1, tr: 0, bat: 1 };
  function musica() {
    if (!ac || vM <= 0 || ac.state !== 'running') { if (ac) prox = ac.currentTime + 0.1; return; }
    if (prox < ac.currentTime - 0.5) prox = ac.currentTime + 0.1;
    while (pat && prox < ac.currentTime + 0.25) { const s = paso % 16; suena(gM, prox, s, pat); cola.push([prox, s]); if (cola.length > 9) cola.shift(); paso++; prox += 0.14; }
    while (!pat && prox < ac.currentTime + 0.5) {
      const b = Math.floor(paso / 16) % 4, s = paso % 16, L = SITIO[clima.lug] || NADA, r = PROG[prog][b][0] + L.tr, q = L.min ? 'm' : PROG[prog][b][1], ac3 = q === 'M' ? [0, 4, 7, 12] : [0, 3, 7, 12], t = prox + (s & 1 ? 0.02 : 0);
      const z = clima.noche > 0.5, alto = clima.alto, col = q === 'M' ? [0, 2, 4, 7, 9, 12] : [0, 3, 5, 7, 10, 12]; if (paso % 64 === 0) motivo = Array.from({ length: 16 }, (_, i) => az() < (i % 4 === 0 ? 0.75 : i & 1 ? 0.22 : 0.45) ? Math.floor(az() * 6) : -1);
      if (s % 8 === 0 || s === 6 || (s === 11 && !z)) nota(gM, 'triangle', r - 12 + (s === 11 ? 7 : 0), t, 0.32, 0.32);
      if (s === 0) for (const a of [ac3[1], ac3[2]]) nota(gM, 'triangle', r + 12 + a, t, 2.2, alto ? 0.09 : 0.05);
      if (s % 2 === 0 && !(z && s % 4)) nota(gM, alto ? 'triangle' : 'square', r + 12 + ac3[(s / 2 + (b & 1)) % 4], t, z ? 0.3 : 0.13, alto ? 0.12 : 0.04);
      const me = motivo[(s + (b === 3 ? 8 : 0)) % 16]; if (me >= 0 && !(b === 2 && s > 11)) { const n = r + 24 + (L.fija ? 0 : L.inv ? 12 - col[me] : col[me]), d = L.corta ? 0.09 : z || alto ? 0.5 : 0.24, tm = L.mel || (z ? 'triangle' : 'square'); nota(gM, tm, n, t, d, tm === 'triangle' ? 0.13 : tm === 'sawtooth' ? 0.035 : 0.045); if (z || alto) nota(gM, 'triangle', n, t + 0.31, d, 0.04); }
      if (L.ola && s === 0) ruido(gM, t, 0.4, 0.16, 500);
      if (!L.bat) ; else if (!z) { if (s % 8 === 4) ruido(gM, t, 0.09, 0.12, 1800); if (s % 2 === 0) ruido(gM, t, 0.03, 0.035, 7000); if (s % 8 === 0) nota(gM, 'sine', 48, t, 0.12, 0.35, 30); } else if (s % 8 === 4) ruido(gM, t, 0.06, 0.05, 3200);
      paso++; prox += (z ? 0.18 : 0.155) * L.v; if (paso % 128 === 0) prog = Math.floor(az() * 4);
    }
  }
  // la radio: patrón de 6 pistas por 16 pasos
  let pat = null, cola = []; const BAJO = [36, 36, 43, 41], PIANO = [60, 64, 67, 71, 67, 64, 62, 65], PITO = [84, 83, 79, 76, 79, 81, 88, 86];
  function una(g, t, i, s) { if (i === 0) nota(g, 'sine', 50, t, 0.16, 0.6, 28); else if (i === 1) ruido(g, t, 0.12, 0.3, 1700); else if (i === 2) ruido(g, t, 0.04, 0.12, 7000); else if (i === 3) nota(g, 'triangle', BAJO[s >> 2], t, 0.24, 0.4); else if (i === 4) { const n = PIANO[s >> 1]; nota(g, 'triangle', n, t, 0.35, 0.16); nota(g, 'triangle', n + 7, t, 0.3, 0.08); } else nota(g, 'square', PITO[s >> 1], t, 0.15, 0.05); }
  function suena(g, t, s, p) { p.forEach((f, i) => { if (f[s]) una(g, t, i, s); }); }
  const ult = {};
  function fx(k, a) {
    if (!ac || vE <= 0 || ac.state !== 'running') return; const t = ac.currentTime, min = { tecla: 0.03, compra: 0.05, publicar: 0.6, bug: 0.03 }[k] || 0.08; if (t - (ult[k] || -9) < min) return; ult[k] = t;
    const N = (tp, l, d, g, e) => l.forEach((n, i) => nota(gE, tp, n, t + i * e, d, g));
    switch (k) {
      case 'tecla': ruido(gE, t, 0.035, 0.22, 2200 + Math.random() * 1600); break;
      case 'compra': N('square', [72, 79], 0.09, 0.09, 0.05); break;
      case 'mejora': N('square', [67, 72, 76, 84], 0.13, 0.09, 0.06); break;
      case 'salto': N('square', [60, 67, 72, 79, 84], 0.18, 0.1, 0.07); N('triangle', [48, 55], 0.4, 0.2, 0.1); break;
      case 'bug': nota(gE, 'sawtooth', 62, t, 0.08, 0.1, 45); ruido(gE, t, 0.05, 0.2, 900); break;
      case 'publicar': N('square', a >= 80 ? [72, 76, 79, 84, 88] : a >= 50 ? [67, 72, 76] : a >= 30 ? [64, 62] : [55, 53, 48], 0.2, 0.09, 0.09); break;
      case 'ola': ruido(gE, t, 0.4, 0.5, 260); for (let i = 0; i < 12; i++) nota(gE, 'sawtooth', 30 + i, t + i * 0.07, 0.2, 0.09, 40 + i * 2); break;
      case 'mano': N('triangle', [76, 81, 85], 0.22, 0.18, 0.07); break;
      case 'moneda': N('square', [83, 88], 0.16, 0.08, 0.07); break;
      case 'logro': N('triangle', [72, 76, 79, 84, 79, 84], 0.2, 0.2, 0.08); break;
      case 'aviso': N('square', [76, 71], 0.12, 0.07, 0.1); break;
      case 'mal': N('sawtooth', [50, 47, 43], 0.28, 0.1, 0.16); break;
      case 'baja': N('square', [84, 79, 72, 67, 60, 55], 0.14, 0.08, 0.06); break;
      case 'sube': N('square', [55, 60, 67, 72, 79, 84], 0.12, 0.08, 0.05); break;
      case 'muu': nota(gE, 'sawtooth', 43, t, 1.5, 0.22, 36); nota(gE, 'triangle', 31, t, 1.5, 0.35, 26); break;
      case 'miau': nota(gE, 'sawtooth', 64, t, 0.25, 0.1, 76); nota(gE, 'sawtooth', 76, t + 0.22, 0.6, 0.12, 60); break;
      case 'cua': for (const q of [0, 0.22, 0.38]) nota(gE, 'sawtooth', 62, t + q, 0.12, 0.13, 55); break;
      case 'ovni': for (let i = 0; i < 14; i++) nota(gE, 'sine', 74 + (i & 1) * 5 + i * 0.4, t + i * 0.08, 0.1, 0.14); break;
      case 'uuu': nota(gE, 'sine', 65, t, 0.7, 0.2, 72); nota(gE, 'sine', 72, t + 0.6, 1.1, 0.2, 58); break;
      case 'plonc': N('triangle', [36, 37, 43, 48, 49, 55, 61], 1.4, 0.16, 0.012); ruido(gE, t, 0.35, 0.5, 700); break;
      case 'no': nota(gE, 'square', 45, t, 0.09, 0.07); break;
      case 'pivotar': for (let i = 0; i < 14; i++) nota(gE, 'square', 84 - i * 3, t + i * 0.05, 0.12, 0.07); N('triangle', [36, 48, 60, 72], 0.8, 0.25, 0.7 / 4); break;
    }
  }
  function vol(a, b) { vM = a; vE = b; if (gM) { gM.gain.value = a * a * 1.2; gE.gain.value = b * b * 1.4; } }
  setInterval(musica, 120);
  return { nota(tp, n, d, g, fin) { if (ac && vE > 0 && ac.state === 'running') nota(gE, tp, n, ac.currentTime, d, g, fin); }, calla(b) { if (gM) gM.gain.value = b ? 0 : vM * vM * 1.2; }, clima(n, a, l) { clima.noche = n; clima.alto = a; clima.lug = l; }, abrir, fx, vol, patron(p) { if (!!p !== !!pat && ac) { prox = ac.currentTime + 0.1; paso = 0; cola = []; } pat = p; }, pasoR() { if (!ac || !pat) return -1; let q = -1; for (const [t, s] of cola) if (t <= ac.currentTime) q = s; return q; }, prueba(i, s, p) { if (ac && ac.state === 'running' && p[i][s] && !pat) una(gE, ac.currentTime, i, s); }, dormir(b) { if (ac) b ? ac.suspend() : ac.resume(); } };
})();
