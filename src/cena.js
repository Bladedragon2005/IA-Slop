// La cena de empresa: ocho personas, una mesa y muchas manías
(() => {
  const m = MOTOR, { az } = m.kit, R = RARO, E = () => m.E, C = () => E().cena;
  const ini = { inigo: 'Íñigo', chaleco: 'Borja', gato: 'el gato', abuela: 'tu abuela', chat7: 'el n.º 7', yaya: 'la yaya' }; R.nomC = id => ini[id] || DATOS.gente.find(g => g.id === id).n; R.hayCena = () => E().st.juegos >= 330 && Object.keys(E().gente).length >= 5;
  // sitios 0-3 arriba y 4-7 abajo. La cocina está a la derecha y la puerta a la izquierda
  R.ladoC = (a, b) => (a >> 2) === (b >> 2) && Math.abs(a - b) === 1; R.frenteC = (a, b) => (a ^ b) === 4; R.lejosC = (a, b) => Math.abs((a & 3) - (b & 3)) >= 2;
  const T = { lado: ['Al lado de #', (a, b) => R.ladoC(a, b)], nolado: ['Ni al lado ni enfrente de #', (a, b) => !R.ladoC(a, b) && !R.frenteC(a, b)], frente: ['Enfrente de #', (a, b) => R.frenteC(a, b)], lejos: ['Lejos de #', (a, b) => R.lejosC(a, b)], esq: ['En una esquina', a => (a & 3) === 0 || (a & 3) === 3], centro: ['En el centro de la mesa', a => (a & 3) === 1 || (a & 3) === 2], puerta: ['Junto a la puerta, por si acaso', a => (a & 3) === 0], cocina: ['Junto a la cocina', a => (a & 3) === 3], arriba: ['En el lado de arriba de la mesa', a => a < 4] };
  R.textoC = w => T[w[1]][0].replace('#', w[2] ? R.nomC(w[2]) : '').replace(' de el ', ' del '); R.okC = (w, s) => T[w[1]][1](s.indexOf(w[0]), w[2] ? s.indexOf(w[2]) : 0);
  R.contentos = () => { const s = C().m.s; return s.filter(id => C().m.w.every(w => w[0] !== id || R.okC(w, s))).length; };
  const mez = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(az() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  R.esperaCena = () => Math.max(0, C().sig - E().t);
  R.poneMesa = () => { if (C().m || R.esperaCena() > 0) return false; const l = mez(DATOS.gente.map(g => g.id)).slice(0, 8), sol = l, w = [], extra = Math.min(6, C().p >> 1), quien = l.concat(mez(l).slice(0, extra));
    quien.forEach((id, i) => { const a = sol.indexOf(id), op = []; for (const o of l) if (o !== id) for (const k of ['lado', 'frente', 'nolado', 'lejos']) if (T[k][1](a, sol.indexOf(o)) && !w.some(q => q[0] === id && (q[2] === o || q[1] === k) || q[0] === o && q[2] === id && q[1] === k)) op.push([id, k, o]); if (i < 8) for (const k of ['esq', 'centro', 'puerta', 'cocina', 'arriba']) if (T[k][1](a)) op.push([id, k]); const du = op.filter(q => q[1] === 'lado' || q[1] === 'frente'), v = du.length && az() < 0.5 ? du : op; if (v.length) w.push(v[Math.floor(az() * v.length)]); });
    let s; do s = mez(l); while (s.filter(id => w.every(q => q[0] !== id || R.okC(q, s))).length > 5); C().m = { s, w, c: 0 }; return true; };
  R.cambiaC = (a, b) => { const M = C().m; if (!M || a === b || !(M.s[a] && M.s[b])) return false; [M.s[a], M.s[b]] = [M.s[b], M.s[a]]; M.c++; return true; };
  R.multCena = () => Math.pow(1.05, Math.min(40, C().p));
  R.sirveC = () => { const M = C().m; if (!M) return null; const n = R.contentos(), o = { n, per: n === 8, ex: 1 + n * n / 32 }; C().m = null; C().n++; if (o.per) C().p++; C().sig = E().t + 150; C().ex = o.ex; C().fin = E().t + 600; m.recalcular(); return o; };
  m.extra({ nueva: () => ({ cena: { n: 0, p: 0, m: null, sig: 0, ex: 1, fin: 0 } }), efectos(ap) { const c = C(); if (c.p) ap(['prod', R.multCena()]); if (c.fin > E().t) ap(['venta', c.ex]); }, tic() { const c = C(); if (c.fin && c.fin <= E().t) { c.fin = 0; m.recalcular(); } } });
  R.resuelveC = () => { const M = C().m; if (!M) return 0; let v = R.contentos(); for (let k = 0; k < 400 && v < 8; k++) { const a = Math.floor(az() * 8), b = Math.floor(az() * 8); if (a === b) continue; const s = M.s; [s[a], s[b]] = [s[b], s[a]]; const n = R.contentos(); if (n >= v || az() < 0.03) v = n; else [s[a], s[b]] = [s[b], s[a]]; } return v; };
  const d = { id: 'cena', n: 'Que coloque la mesa la abuela, que conoce a todos', de: 'cenas perfectas', uso: e => e.cena.p, meta: 8, haz: () => { if (!C().m) return void R.poneMesa(); if (R.resuelveC() >= 7) R.sirveC(); } }; R.DELEGA.push(d); R.DEL.cena = d;
})();
