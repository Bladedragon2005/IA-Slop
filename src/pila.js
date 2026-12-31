// La pila de servidores: se sueltan uno encima de otro y lo que sobresale se cae a la calle
(() => {
  const m = MOTOR, { az } = m.kit, R = RARO, E = () => m.E, P = () => E().pil; let g = null;
  R.ZONPI = [[0, 'El tejado'], [10, 'Por encima de las antenas'], [20, 'Las nubes. La de verdad, no la de alquiler'], [35, 'Pasillo aéreo'], [50, 'El espacio'], [70, 'La Luna, vista por detrás'], [90, 'El límite del presupuesto'], [110, 'Fuera del mapa']];
  // tipo: 0 servidor, 1 caja con gato (se para a pensar), 2 nevera (lenta), 3 pizzas (rápidas), 4 sofá de la abuela (suma ancho si cae clavado)
  const tipo = n => n % 12 === 11 ? 4 : n % 7 === 6 ? 1 : n % 9 === 8 ? 2 : n % 11 === 10 ? 3 : 0, VT = [1, 1, 0.62, 1.4, 0.85];
  const saca = () => { const a = g.b[g.b.length - 1], n = g.b.length, d = n & 1 ? 1 : -1; g.c = { x: a.x + (d > 0 ? -5.5 : 5.5), w: a.w, d, k: tipo(n), t: 0 }; };
  R.hayPi = () => E().st.juegos >= 240; R.enPi = () => g; R.zonaPi = n => { let z = 0; while (R.ZONPI[z + 1] && n >= R.ZONPI[z + 1][0]) z++; return z; };
  R.multPi = () => 1 + 0.015 * Math.min(120, P().rec); R.abrePi = () => { g = { b: [{ x: 5, w: 4.2, k: 0 }], n: 0, com: 0, me: 0, fin: 0 }; saca(); return true; }; R.dejaPi = () => { if (g && !g.fin) acaba(); };
  R.pasoPi = dt => { if (!g || g.fin) return; const c = g.c; c.t += dt; const v = (3.4 + Math.min(5.5, g.n * 0.065)) * VT[c.k] * (c.k === 1 && c.t % 1.4 < 0.45 ? 0 : 1); c.x += c.d * v * dt; const o = g.b[g.b.length - 1].x; if (c.x > o + 5.5) { c.x = 2 * o + 11 - c.x; c.d = -1; } else if (c.x < o - 5.5) { c.x = 2 * o - 11 - c.x; c.d = 1; } };
  function acaba() { g.fin = 1; P().n++; g.nu = g.n > P().rec; g.antes = P().rec; P().rec = Math.max(P().rec, g.n); P().cla = Math.max(P().cla, g.me); g.id = E().mediaId * (10 + g.n * 5); E().id += g.id; m.recalcular(); }
  R.sueltaPi = () => { if (!g || g.fin) return null; const c = g.c, a = g.b[g.b.length - 1], l = Math.max(c.x - c.w / 2, a.x - a.w / 2), r = Math.min(c.x + c.w / 2, a.x + a.w / 2), cl = Math.abs(c.x - a.x) < 0.16; if (cl) { let w = a.w; g.com++; g.me = Math.max(g.me, g.com); if (g.com % 5 === 0 || c.k === 4) w = Math.min(4.6, w + (c.k === 4 ? 0.7 : 0.4)); g.b.push({ x: a.x, w, k: c.k }); g.n++; saca(); return { cl: g.com, mas: w > a.w, z: R.ZONPI.find(z => z[0] === g.n) }; }
    g.com = 0; if (r - l < 0.12) { const q = { cae: { x: c.x, w: c.w, k: c.k } }; acaba(); return { fin: 1, ...q }; } const cae = c.x > a.x ? { x: (a.x + a.w / 2 + c.x + c.w / 2) / 2, w: c.x + c.w / 2 - a.x - a.w / 2 } : { x: (c.x - c.w / 2 + a.x - a.w / 2) / 2, w: a.x - a.w / 2 - c.x + c.w / 2 }; g.b.push({ x: (l + r) / 2, w: r - l, k: c.k }); g.n++; saca(); return { cae: { ...cae, k: c.k }, z: R.ZONPI.find(z => z[0] === g.n) }; };
  const juega = () => { R.abrePi(); const fa = 0.1 + az() * 0.35; let n = 0; while (!g.fin && n++ < 150) { const a = g.b[g.b.length - 1]; g.c.x = a.x + (az() - 0.5) * 2 * fa; R.sueltaPi(); } if (!g.fin) acaba(); };
  const d = { id: 'pila', n: 'Que apile Mudanzas', de: 'pilas', uso: e => e.pil.n, meta: 10, haz: juega }; R.DELEGA.push(d); R.DEL[d.id] = d;
  m.extra({ nueva: () => (g = null, { pil: { n: 0, rec: 0, cla: 0 } }), efectos(ap) { if (P().rec) { ap(['prod', R.multPi()]); const z = R.zonaPi(P().rec); if (z) ap(['venta', Math.pow(1.1, z)]); } } });
})();
