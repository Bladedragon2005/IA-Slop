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
  function musica() {
    if (!ac || vM <= 0 || ac.state !== 'running') { if (ac) prox = ac.currentTime + 0.1; return; }
    if (prox < ac.currentTime - 0.5) prox = ac.currentTime + 0.1;
    while (prox < ac.currentTime + 0.5) {
      const b = Math.floor(paso / 16) % 4, s = paso % 16, [r, q] = PROG[prog][b], ac3 = q === 'M' ? [0, 4, 7, 12] : [0, 3, 7, 12], t = prox + (s & 1 ? 0.02 : 0);
      const z = clima.noche > 0.5, alto = clima.alto, col = q === 'M' ? [0, 2, 4, 7, 9, 12] : [0, 3, 5, 7, 10, 12]; if (paso % 64 === 0) motivo = Array.from({ length: 16 }, (_, i) => az() < (i % 4 === 0 ? 0.75 : i & 1 ? 0.22 : 0.45) ? Math.floor(az() * 6) : -1);
      if (s % 8 === 0 || s === 6 || (s === 11 && !z)) nota(gM, 'triangle', r - 12 + (s === 11 ? 7 : 0), t, 0.32, 0.32);
      if (s === 0) for (const a of [ac3[1], ac3[2]]) nota(gM, 'triangle', r + 12 + a, t, 2.2, alto ? 0.09 : 0.05);
      if (s % 2 === 0 && !(z && s % 4)) nota(gM, alto ? 'triangle' : 'square', r + 12 + ac3[(s / 2 + (b & 1)) % 4], t, z ? 0.3 : 0.13, alto ? 0.12 : 0.04);
      const me = motivo[(s + (b === 3 ? 8 : 0)) % 16]; if (me >= 0 && !(b === 2 && s > 11)) { const n = r + 24 + col[me], d = z || alto ? 0.5 : 0.24; nota(gM, z ? 'triangle' : 'square', n, t, d, z ? 0.13 : 0.045); if (z || alto) nota(gM, 'triangle', n, t + 0.31, d, 0.04); }
      if (!z) { if (s % 8 === 4) ruido(gM, t, 0.09, 0.12, 1800); if (s % 2 === 0) ruido(gM, t, 0.03, 0.035, 7000); if (s % 8 === 0) nota(gM, 'sine', 48, t, 0.12, 0.35, 30); } else if (s % 8 === 4) ruido(gM, t, 0.06, 0.05, 3200);
      paso++; prox += clima.noche > 0.5 ? 0.18 : 0.155; if (paso % 128 === 0) prog = Math.floor(az() * 4);
    }
  }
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
      case 'no': nota(gE, 'square', 45, t, 0.09, 0.07); break;
      case 'pivotar': for (let i = 0; i < 14; i++) nota(gE, 'square', 84 - i * 3, t + i * 0.05, 0.12, 0.07); N('triangle', [36, 48, 60, 72], 0.8, 0.25, 0.7 / 4); break;
    }
  }
  function vol(a, b) { vM = a; vE = b; if (gM) { gM.gain.value = a * a * 1.2; gE.gain.value = b * b * 1.4; } }
  setInterval(musica, 120);
  return { clima(n, a) { clima.noche = n; clima.alto = a; }, abrir, fx, vol, dormir(b) { if (ac) b ? ac.suspend() : ac.resume(); } };
})();
