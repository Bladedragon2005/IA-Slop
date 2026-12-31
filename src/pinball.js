// El pinball de la torre: bola, muros, palancas y rebotes calculados a 240 pasos por segundo
(() => {
  const m = MOTOR, { az } = m.kit, R = RARO, E = () => m.E, P = () => E().pin; let g = null;
  const RB = 4, DT = 1 / 240, GR = 135; R.RBp = RB;
  // muros: x1, y1, x2, y2, rebote
  const M = []; const mu = (e, ...p) => { for (let i = 0; i + 3 < p.length; i += 2) M.push([p[i], p[i + 1], p[i + 2], p[i + 3], e]); };
  const arco = [6, 60]; for (let i = 1; i <= 14; i++) { const a = Math.PI - i * Math.PI / 14; arco.push(80 + Math.cos(a) * 74, 60 - Math.sin(a) * 54); } mu(0.42, 6, 262, ...arco); mu(0.42, 154, 60, 154, 262); mu(0.4, 141, 262, 141, 72); mu(0.35, 18, 176, 18, 206, 44, 226); mu(0.35, 129, 176, 129, 206, 103, 226); mu(0.4, 6, 96, 13, 106, 13, 150, 6, 160);
  // gomas que empujan, sobre las palancas
  const GO = [[31, 180, 45, 209], [116, 180, 102, 209]], GM = [[31, 180, 31, 201, 45, 209], [116, 180, 116, 201, 102, 209]]; for (const a of GM) mu(0.35, ...a);
  const PUERTA = [141, 72, 154, 58, 0.35];
  R.MUROP = M; R.GOMAP = GO; R.BOTAP = [[50, 78, 9.5], [94, 72, 9.5], [73, 108, 9.5]]; R.LETP = [0, 1, 2, 3].map(i => [15.5, 109 + i * 10, 15.5, 117 + i * 10]); R.CARP = [[52, 34], [76, 29], [100, 34]]; R.ASCP = [122, 126, 7]; R.PIVP = [[47, 228], [100, 228]]; const LP = 21.5, A0 = 0.5, A1 = -0.52; R.LPp = LP;
  R.MEJP = [{ id: 'bot', n: 'Setas más picantes', d: 'Los rebotes dan más puntos', ic: 'setas' }, { id: 'sal', n: 'Red de seguridad', d: 'La bola se salva más rato al salir', ic: 'casco' }, { id: 'asc', n: 'Ascensor rápido', d: 'Cada piso da más', ic: 'ascensor' }, { id: 'bol', n: 'Una bola más', d: 'Cada tres niveles', ic: 'bolap' }];
  const niv = i => P().m[i] || 0; R.nivPb = niv; R.costePb = i => Math.ceil(10 * Math.pow(1.36, niv(i))); R.subePb = i => { const c = R.costePb(i); if (!R.MEJP[i] || niv(i) >= 12 || P().f < c) return false; P().f -= c; P().m[i]++; return true; };
  R.hayPb = () => E().st.juegos >= 170; R.enPb = () => g; R.bolasPb = () => 3 + Math.floor(niv(3) / 3);
  R.ESCP = [2e3, 5e3, 1e4, 2e4, 4e4, 8e4, 15e4, 3e5, 6e5, 1e6, 2e6, 5e6]; R.escPb = () => R.ESCP.filter(v => P().rec >= v).length; R.multPb = () => 1 + 0.12 * R.escPb();
  const nueva = () => ({ x: 147.5, y: 240, vx: 0, vy: 0, car: 1, q: 0 });
  R.abrePb = () => { if (g && !g.fin || !R.hayPb()) return false; g = { b: [nueva()], pts: 0, mu: 1, bo: R.bolasPb(), pis: 0, let: [0, 0, 0, 0], ca: [0, 0, 0], pal: [{ a: A0, w: 0 }, { a: A0, w: 0 }], sal: 0, gol: {}, asc: null, falta: 0, emp: 3, pal2: { x: 73, d: 1, n: 0, on: 0 }, t: 0, multi: 0, com: 0, comT: 0, fin: 0, ev: [] }; return true; };
  R.dejaPb = () => { g = null; };
  R.lanzaPb = f => { if (!g || g.fin) return false; const b = g.b.find(o => o.car); if (!b || b.y < 225) return false; b.vy = -(215 + 125 * Math.max(0, Math.min(1, f))); g.sal = Math.max(g.sal, 9 + niv(1) * 1.5); return true; };
  R.empujaPb = d => { if (!g || g.fin || g.falta || g.b.every(b => b.car)) return false; if (g.emp < 1) { g.falta = 1; ev('falta'); return true; } g.emp--; for (const b of g.b) { b.vx += d * 45 + (az() - 0.5) * 20; b.vy -= 55; } ev('empujon'); return true; };
  const ev = (t, x, y, n) => g.ev.push({ t, x, y, n }), suma = (n, t, x, y) => { n = Math.round(n * g.mu * (g.b.length > 1 ? 2 : 1)); g.pts += n; ev(t, x, y, n); };
  function choca(b, x1, y1, x2, y2, e, r, vx, vy) { const dx = x2 - x1, dy = y2 - y1, k = Math.max(0, Math.min(1, ((b.x - x1) * dx + (b.y - y1) * dy) / (dx * dx + dy * dy))), cx = x1 + k * dx, cy = y1 + k * dy; let nx = b.x - cx, ny = b.y - cy, d = Math.hypot(nx, ny); if (d >= RB + r || d === 0) return 0; nx /= d; ny /= d; b.x = cx + nx * (RB + r); b.y = cy + ny * (RB + r); const ux = vx ? vx(cx, cy) : 0, uy = vy ? vy(cx, cy) : 0, vn = (b.vx - ux) * nx + (b.vy - uy) * ny; if (vn < 0) { const c = -vn * (1 + (vn < -14 ? e : 0)); b.vx += nx * c; b.vy += ny * c; return -vn; } return 0.001; }
  function paso(iz, de) { g.t += DT; g.pal.forEach((p, i) => { const s = i ? de : iz, on = s && !g.falta, a0 = p.a; p.a = on ? Math.max(A1, p.a - 17 * DT) : Math.min(A0, p.a + 9 * DT); p.w = (p.a - a0) / DT; if (on && !p.on) ev('pala'); p.on = on; }); g.sal = Math.max(0, g.sal - DT); if (g.comT > 0 && (g.comT -= DT) <= 0) g.com = 0;
    const pa = g.pal2; if (pa.on) { pa.x += pa.d * 16 * DT; if (pa.x < 40 || pa.x > 106) pa.d *= -1; if ((pa.on -= DT) <= 0) pa.on = 0; } else if (Math.floor(g.t / 25) > pa.n) { pa.n++; pa.on = 14; pa.x = 40; pa.d = 1; ev('paloma'); }
    if (g.asc) { g.asc.t -= DT; if (g.asc.t <= 0) { const b = g.asc.b; b.x = R.ASCP[0] - 9; b.y = R.ASCP[1] + 6; b.vx = -70 - az() * 40; b.vy = 40; g.b.push(b); b.im = 0.5; g.asc = null; ev('sale'); } }
    for (const b of g.b) { b.vy += GR * DT; b.im = Math.max(0, (b.im || 0) - DT); const v = Math.hypot(b.vx, b.vy); if (v > 380) { b.vx *= 380 / v; b.vy *= 380 / v; } b.x += b.vx * DT; b.y += b.vy * DT; if (b.car && b.y > 240) { b.y = 240; if (b.vy > 0) b.vy *= -0.25; } if (b.car && b.x < 137) { b.car = 0; ev('entra'); }
      for (const s of M) choca(b, s[0], s[1], s[2], s[3], s[4], 0); if (!b.car) choca(b, ...PUERTA, 0);
      GO.forEach((s, i) => { const f = choca(b, ...s, 0.4, 1.5); if (f > 25 && !g.falta) { const n = i ? [-0.9, -0.44] : [0.9, -0.44]; b.vx += n[0] * 130; b.vy += n[1] * 130; g.gol['g' + i] = g.t; suma(10, 'goma', b.x, b.y); } });
      R.BOTAP.forEach((q, i) => { const dx = b.x - q[0], dy = b.y - q[1], d = Math.hypot(dx, dy); if (d < q[2] + RB) { const nx = dx / d, ny = dy / d; b.x = q[0] + nx * (q[2] + RB); b.y = q[1] + ny * (q[2] + RB); const vn = b.vx * nx + b.vy * ny; b.vx += nx * (Math.max(0, -vn) * 1.3 + 105); b.vy += ny * (Math.max(0, -vn) * 1.3 + 105); g.gol['b' + i] = g.t; g.com++; g.comT = 2.5; suma(25 * (1 + 0.25 * niv(0)) * (1 + Math.min(20, g.com) * 0.1), 'seta', q[0], q[1]); } });
      R.LETP.forEach((q, i) => { if (!g.let[i] && choca(b, ...q, 0.5, 1) > 0) { g.let[i] = 1; suma(100, 'letra', q[0], q[1]); if (g.let.every(Boolean)) { g.let = [0, 0, 0, 0]; g.mu = Math.min(10, g.mu + 1); suma(1000, 'slop', 73, 140); } } });
      R.CARP.forEach((q, i) => { if (!g.ca[i] && Math.hypot(b.x - q[0], b.y - q[1]) < 7) { g.ca[i] = 1; suma(50, 'carril', q[0], q[1]); if (g.ca.every(Boolean)) { g.ca = [0, 0, 0]; suma(500, 'luces', 76, 30); g.sal = Math.max(g.sal, 6 + niv(1)); } } });
      if (pa.on && Math.hypot(b.x - pa.x, b.y - 150) < 9 && !b.im) { b.vy = -Math.abs(b.vy) * 0.6 - 60; b.vx += (b.x - pa.x) * 6; b.im = 0.3; suma(750, 'pio', pa.x, 150); pa.on = Math.min(pa.on, 1.2); }
      if (!g.asc && g.b.length < 2 && !b.im && !b.car && Math.hypot(b.x - R.ASCP[0], b.y - R.ASCP[1]) < R.ASCP[2]) { b.q = 2; }
      g.pal.forEach((p, i) => { const [px, py] = R.PIVP[i], s = i ? -1 : 1, X = px + s * Math.cos(p.a) * LP, Y = py + Math.sin(p.a) * LP, w = p.w * s; choca(b, px, py, X, Y, 0.35, 2.6, (cx, cy) => -(cy - py) * w, cx => (cx - px) * w); });
      if (Math.hypot(b.vx, b.vy) < 4 && !b.car) { b.par = (b.par || 0) + DT; if (b.par > 1.6 && b.y < 215) { b.vx += (az() - 0.5) * 90; b.vy -= 50; b.par = 0; } } else b.par = 0;
      if (!b.q && b.car && b.y > 239 && Math.abs(b.vy) < 6) b.vy = 0; if (b.y > 262) b.q = 1; }
    const c = g.b.find(b => b.q === 2); if (c) { c.q = 0; c.vx = c.vy = 0; g.b.splice(g.b.indexOf(c), 1); g.asc = { b: c, t: 0.9 }; g.pis++; P().mp = Math.max(P().mp, g.pis); suma(300 * (1 + 0.3 * niv(2)) * Math.min(12, g.pis), 'piso', R.ASCP[0], R.ASCP[1]); if (++g.multi >= 4 && !g.b.length) { g.multi = 0; for (let i = 0; i < 2; i++) g.b.push({ x: 60 + i * 26, y: 50, vx: i ? 40 : -40, vy: 0, car: 0, q: 0 }); P().mb++; g.sal = Math.max(g.sal, 8 + niv(1)); ev('multi'); } }
    for (const b of g.b.filter(o => o.q === 1)) { g.b.splice(g.b.indexOf(b), 1); if (g.sal > 0 && !g.falta) { g.b.push({ x: 147.5, y: 236, vx: 0, vy: -290 - az() * 40, car: 1, q: 0 }); ev('salva'); } else ev('cae'); }
    if (!g.b.length && !g.asc) { g.bo--; g.falta = 0; g.emp = 3; if (g.bo < 1) acaba(); else { g.b.push(nueva()); g.mu = Math.max(1, g.mu - 1); ev('otra'); } } }
  function acaba() { const S = P(), a = R.escPb(); g.fin = 1; S.n++; g.re = g.pts > S.rec; S.rec = Math.max(S.rec, g.pts); g.fi = Math.ceil(Math.sqrt(g.pts) / 4); S.f += g.fi; g.id = E().mediaId * Math.min(400, 12 + Math.sqrt(g.pts) * 0.8); E().id += g.id; g.mas = R.escPb() - a; ev('fin'); m.recalcular(); }
  // dt en segundos; devuelve lo que ha ocurrido
  R.pasoPb = (dt, iz, de) => { if (!g) return []; g.ac = Math.min(0.12, (g.ac || 0) + dt); while (g.ac >= DT && !g.fin) { g.ac -= DT; paso(iz, de); } const o = g.ev; g.ev = []; return o; };
  // quién juega solo: levanta la palanca cuando la bola la tiene cerca
  R.pilotoPb = () => { let a = 0, c = 0; for (const b of g.b) { if (b.car && b.y > 238 && !b.vy) R.lanzaPb(0.3 + az() * 0.6); if (b.vy > -20 && b.y > 214 && b.y < 238) { if (b.x > 52 && b.x < 74) a = 1; else if (b.x >= 74 && b.x < 95) c = 1; } } return [a, c]; };
  const d = { id: 'pinball', n: 'Que juegue el técnico del ascensor', de: 'partidas', uso: e => e.pin.n, meta: 8, haz: () => { if (!g || g.fin) { g = null; if (az() < 0.15) R.abrePb(); return; } for (let i = 0; i < 90 && !g.fin; i++) R.pasoPb(1 / 30, ...R.pilotoPb()); } }; R.DELEGA.push(d); R.DEL[d.id] = d;
  m.extra({ nueva: () => (g = null, { pin: { n: 0, rec: 0, f: 0, m: [0, 0, 0, 0], mp: 0, mb: 0 } }), efectos(ap) { const v = R.multPb(); if (v > 1) { ap(['clic', v]); ap(['idmul', v]); } } });
})();
