// IA-SLOP · reglas y economía. No toca la pantalla: se puede simular entero desde Node.
var MOTOR = (function () {
  const D = x => new Decimal(x), F = DATOS;
  const porId = l => Object.fromEntries(l.map(o => [o.id, o]));
  const IA = porId(F.ias), MEJ = porId(F.mejoras), INV = porId(F.id), SL = porId(F.slop), CAMP = porId(F.campanas.concat(F.disimulos)), GEN = porId(F.generos), TEM = porId(F.temas), SUC = porId(F.sucesos);
  const CREC = 1.15, VERSION = 1;
  let E, az = Math.random, oyentes = [];
  const avisar = (t, d) => { for (const f of oyentes) f(t, d); };
  const elige = l => l[Math.floor(az() * l.length)];

  function empresa() { // lo que se pierde al pivotar
    return { din: D(0), gan: D(0), fans: 0, hype: 0, sos: 0, verdad: 0, negado: 0, ia: {}, mej: {}, inv: {}, id: 0, amb: 0, ambSel: 0, ambN: [0],
      lineas: [], ventas: [], ultimas: [], exp: {}, buffs: [], rec: {}, notaExtra: 0, total: D(0), juegos: 0, t0: 0 };
  }
  function nueva() {
    return Object.assign(empresa(), { v: VERSION, t: 0, slop: 0, slopT: 0, sl: {}, combos: {}, logros: {}, moda: null, suceso: null, proxSuceso: 150, proxGlobo: 100,
      aut: { crear: 1, publicar: 1, listo: 1, comprar: 1, marketing: 1, ambicion: 1 }, hist: [], media: 0, mediaId: 0, ganT: D(0), mejor: null,
      st: { clics: 0, aplastados: 0, globos: 0, juegos: 0, pivotes: 0, verdad: 0, negado: 0, modas: 0, sucesos: 0, notaMax: 0, notaMin: 100, fansMax: 0, hypeMax: 0, iaMax: {} }, guardado: Date.now() });
  }

  // ---------- multiplicadores ----------
  let M = {};
  function recalcular() {
    M = { clic: 1, clicpct: 0, venta: 1, fans: 1, nota: 0, prod: 1, qa: 0, bugs: 1, hype: 1, moda: 1, linea: 1, precio: 1, idmul: 1, globo: 1, ia: {}, auto: {}, quinientos: 0, noche: 0, memoria: 0, generos: 2, temas: 3, guarda: {}, inicio: 0 };
    const ap = ef => {
      if (!ef) return; const [k, a, b] = ef;
      if (k === 'ia') M.ia[a] = (M.ia[a] || 1) * b;
      else if (k === 'auto') M.auto[a] = 1;
      else if (k === 'guarda') M.guarda[a] = 1;
      else if (['nota', 'qa', 'linea', 'clicpct', 'generos', 'temas', 'inicio', 'noche', 'memoria', 'quinientos'].includes(k)) M[k] += a;
      else M[k] *= a;
    };
    for (const m of F.mejoras) if (E.mej[m.id]) { ap(m.ef); ap(m.ef2); }
    for (const n of F.id) if (E.inv[n.id]) ap(n.ef);
    for (const n of F.slop) if (E.sl[n.id]) ap(n.ef);
    if (E.verdad) M.ia.propia = (M.ia.propia || 1) * 4;
    if (M.quinientos) M.ia.propia = (M.ia.propia || 1) * M.quinientos;
    M.logros = 1 + Object.keys(E.logros).length * 0.01;
    M.slop = 1 + 0.08 * Math.pow(E.slopT, 0.7);
    while (E.lineas.length < M.linea) E.lineas.push(null);
    return M;
  }
  const buff = k => E.buffs.reduce((a, b) => b.k === k ? a * b.x : a, 1);
  const saltos = n => { let s = 0; while (s < F.saltos.length && n >= F.saltos[s]) s++; return s; };
  const proxSalto = n => F.saltos.find(s => s > n) || null;
  function cpsIA(id, n) { // código/s de un tipo, sin multiplicadores globales
    const i = IA[id]; n = n == null ? (E.ia[id] || 0) : n; if (!n) return D(0);
    let x = D(i.p).mul(n).mul(Decimal.pow(2, saltos(n))).mul(M.ia[id] || 1);
    if (M.quinientos && id !== 'propia') x = x.mul(1 + 0.01 * (E.ia.propia || 0));
    return x;
  }
  const multGlobal = () => M.prod * M.logros * M.slop * buff('prod');
  function cps() { let s = D(0); for (const i of F.ias) s = s.add(cpsIA(i.id)); return s.mul(multGlobal()); }
  const clic = () => D(M.clic).add(cps().mul(M.clicpct));

  // ---------- compras ----------
  function precioIA(id, k) { // precio de k unidades más (serie geométrica)
    const n = E.ia[id] || 0;
    return D(IA[id].c).mul(M.precio).mul(Decimal.pow(CREC, n)).mul(Decimal.pow(CREC, k).sub(1)).div(CREC - 1).ceil();
  }
  function maxIA(id) {
    const a = D(IA[id].c).mul(M.precio).mul(Decimal.pow(CREC, E.ia[id] || 0));
    if (E.din.lt(a.ceil())) return 0;
    let k = Math.floor(E.din.mul(CREC - 1).div(a).add(1).log(10) / Math.log10(CREC));
    while (k > 0 && precioIA(id, k).gt(E.din)) k--;
    return k;
  }
  function visibleIA(id) { const k = F.ias.findIndex(i => i.id === id); return k === 0 || (E.ia[id] || 0) > 0 || (E.ia[F.ias[k - 1].id] || 0) > 0; }
  function comprarIA(id, k) {
    k = k === 'max' ? maxIA(id) : k; if (!(k > 0) || !visibleIA(id)) return false;
    const c = precioIA(id, k); if (E.din.lt(c)) return false;
    const antes = E.ia[id] || 0;
    E.din = E.din.sub(c); E.ia[id] = antes + k;
    E.st.iaMax[id] = Math.max(E.st.iaMax[id] || 0, E.ia[id]);
    avisar('ia', { id, n: E.ia[id], salto: saltos(E.ia[id]) > saltos(antes), primera: !antes });
    return true;
  }
  function cumple(v) {
    if (!v) return true; const [k, a, b] = v;
    switch (k) {
      case 'ia': return (E.ia[a] || 0) >= b; case 'total': return E.total.gte(a); case 'juegos': return E.juegos >= a; case 'fans': return E.fans >= a;
    }
  }
  const mejVisible = m => !E.mej[m.id] && cumple(m.v);
  function comprarMejora(id) { const m = MEJ[id]; if (!mejVisible(m) || E.din.lt(m.c)) return false; E.din = E.din.sub(m.c); E.mej[id] = 1; recalcular(); avisar('mejora', m); return true; }
  const invDisp = n => !E.inv[n.id] && (n.req || []).every(r => E.inv[r]);
  function investigar(id) { const n = INV[id]; if (!invDisp(n) || E.id < n.c) return false; E.id -= n.c; E.inv[id] = 1; recalcular(); avisar('id', n); return true; }
  const slDisp = n => !E.sl[n.id] && (n.req || []).every(r => E.sl[r]);
  function comprarSlop(id) { const n = SL[id]; if (!slDisp(n) || E.slop < n.c) return false; E.slop -= n.c; E.sl[id] = 1; recalcular(); if (id === 's_semilla') E.din = E.din.add(M.inicio); avisar('slop', n); return true; }

  // ---------- juegos ----------
  const generos = () => F.generos.slice(0, M.generos), temas = () => F.temas.slice(0, M.temas);
  const afin = (g, t) => { const a = GEN[g].r.split(' '), b = TEM[t].r.split(' '); return a.filter(x => b.includes(x)).length; };
  const PUNTOS = [-6, 7, 17, 27];
  const reqAmb = a => Decimal.pow(5, a).mul(30);
  const valorAmb = a => Math.pow(1.1, a);
  const nomAmb = a => F.ambiciones[a] || 'Multiverso +' + (a - F.ambiciones.length + 1);
  const ventana = () => Math.min(8, Math.floor(M.generos * M.temas / 3)); // con pocas ideas disponibles, repetirse pesa menos
  const repes = (g, t) => E.ultimas.filter(u => u === g + '_' + t).length;
  function titular(g, t) {
    const T = TEM[t]; let n = elige(F.nombres[g]).replace(/\{s\}/g, T.s).replace(/\{pl\}/g, T.pl) + elige(F.coletillas);
    return n;
  }
  function crear(k, g, t, a) {
    if (k >= E.lineas.length || E.lineas[k]) return false;
    if (!generos().some(x => x.id === g) || !temas().some(x => x.id === t)) return false;
    a = Math.max(0, Math.min(E.amb, a == null ? E.ambSel : a));
    E.lineas[k] = { g, t, a, nom: titular(g, t), req: reqAmb(a), hecho: D(0), bugs: 0, sal: 0, tot: Math.round((5 + 2.2 * a) * (0.7 + az() * 0.6)), listo: 0, esp: 0, sem: Math.floor(az() * 1e9) };
    avisar('crear', { k, p: E.lineas[k] }); return true;
  }
  function avanzar(p, c) { // mete código en un proyecto; devuelve si acaba de terminar
    if (!p || p.listo) return false;
    p.hecho = p.hecho.add(c);
    const f = Math.min(1, p.hecho.div(p.req).toNumber()), debe = Math.floor(f * p.tot * M.bugs);
    if (debe > p.sal) { p.bugs += debe - p.sal; p.sal = debe; }
    if (f >= 1) { p.hecho = p.req; p.listo = 1; avisar('listo', p); return true; }
  }
  function teclear() {
    E.st.clics++;
    const p = E.lineas.find(p => p && !p.listo), c = clic();
    if (p) { E.total = E.total.add(c); avanzar(p, c); return { c }; }
    const q = E.lineas.find(p => p && p.bugs >= 1); if (q) { aplastar(E.lineas.indexOf(q)); return { bug: 1 }; }
    return null;
  }
  function aplastar(k) { const p = E.lineas[k]; if (!p || p.bugs < 1) return false; p.bugs--; E.st.aplastados++; avisar('bug', p); return true; }
  function prevista(p) { // nota esperada, sin el azar
    const e = E.exp[p.g] || 0;
    return 43 + PUNTOS[afin(p.g, p.t)] + M.nota + E.notaExtra + Math.min(12, 3 * Math.log2(1 + e / 3)) - Math.min(30, Math.floor(p.bugs) * 1.5) - Math.min(18, 6 * repes(p.g, p.t));
  }
  const multNota = n => 0.2 + Math.pow(n / 65, 2.6);
  const multFans = () => Math.pow(1 + E.fans / 200, 0.12);
  const enModa = (g, t) => E.moda ? (E.moda.g === g ? 1 + 0.8 * M.moda : 1) * (E.moda.t === t ? 1 + 0.4 * M.moda : 1) : 1;
  const secreto = () => !E.verdad && (E.ia.propia || 0) > 0;
  const multVenta = () => M.venta * multFans() * (1 + E.hype / 50) * (secreto() ? 1.3 : 1) * buff('venta');
  function publicar(k) {
    const p = E.lineas[k]; if (!p || !p.listo) return false;
    const nota = Math.max(1, Math.min(100, Math.round(prevista(p) + (az() + az() - 1) * 8))), moda = enModa(p.g, p.t);
    const R = p.req.mul(valorAmb(p.a)).mul(multNota(nota)).mul(multVenta()).mul(moda), combo = p.g + '_' + p.t;
    const copias = R.div(10 * Math.pow(1.5, p.a)).toNumber();
    const fans = Math.ceil(0.5 * Math.pow(copias, 0.72) * Math.pow(nota / 60, 2) * M.fans);
    const id = Math.pow(1 + p.a, 1.4) * Math.pow(nota / 50, 1.5) * M.idmul;
    const nuevo = !(combo in E.combos), j = { nom: p.nom, g: p.g, t: p.t, a: p.a, nota, tot: R, resto: R, bugs: Math.floor(p.bugs), moda: moda > 1, sem: p.sem, fans, id, n: E.st.juegos + 1, nuevo };
    E.combos[combo] = Math.max(E.combos[combo] || 0, nota);
    E.fans += fans; E.id += id; E.notaExtra = 0; E.hype *= 0.8;
    E.exp[p.g] = (E.exp[p.g] || 0) + 1;
    E.ultimas.push(combo); while (E.ultimas.length > ventana()) E.ultimas.shift();
    E.juegos++; E.st.juegos++; if (moda > 1 && E.moda.g === p.g) E.st.modas++;
    E.st.notaMax = Math.max(E.st.notaMax, nota); E.st.notaMin = Math.min(E.st.notaMin, nota);
    if (!E.mejor || nota > E.mejor.nota) E.mejor = { nom: p.nom, g: p.g, t: p.t, nota, sem: p.sem, a: p.a };
    const nivel = nota < 30 ? 'horror' : nota < 55 ? 'flojo' : nota < 80 ? 'bien' : 'genial', qui = F.criticos.slice().sort(() => az() - 0.5);
    { const l = F.criticas[nivel], i = Math.floor(az() * l.length); j.crit = [[qui[0], l[i]], [qui[1], l[(i + 1 + Math.floor(az() * (l.length - 1))) % l.length]]]; }
    E.ventas.unshift(j); E.hist.unshift({ nom: j.nom, g: j.g, t: j.t, a: j.a, nota, tot: R, sem: j.sem, n: j.n }); if (E.hist.length > 60) E.hist.pop();
    if (nota >= 40) { E.ambN[p.a] = (E.ambN[p.a] || 0) + 1; if (p.a === E.amb && E.ambN[p.a] >= 5) { E.amb++; E.ambN[E.amb] = 0; avisar('ambicion', E.amb); } }
    E.lineas[k] = null;
    avisar('publicar', j); if (nuevo) avisar('combo', j);
    return j;
  }
  function combosBuenas() { // la mejor opción que un estudio "listo" conoce
    let mejor = null, mv = -1e9;
    for (const g of generos()) for (const t of temas()) {
      const c = g.id + '_' + t.id, sabe = E.combos[c];
      let v = (sabe != null ? sabe : 48) - 14 * repes(g.id, t.id) - 14 * E.lineas.filter(p => p && p.g === g.id && p.t === t.id).length;
      v += (enModa(g.id, t.id) - 1) * 25 + az() * 6;
      if (v > mv) { mv = v; mejor = [g.id, t.id]; }
    }
    return mejor;
  }
  function ambIdeal() { // el juego más grande que se termina en un tiempo razonable
    const c = cps().add(1); let a = 0;
    while (a < E.amb && reqAmb(a + 1).div(c).toNumber() < 25) a++;
    return a;
  }
  function autoCrear(k) {
    let g, t, n = 0;
    if (M.auto.listo && E.aut.listo) [g, t] = combosBuenas(); else do { g = elige(generos()).id; t = elige(temas()).id; } while (repes(g, t) && ++n < 12);
    crear(k, g, t, M.auto.ambicion && E.aut.ambicion ? ambIdeal() : E.ambSel);
  }

  // ---------- marketing, sucesos, globo ----------
  function campana(id) {
    const c = CAMP[id]; if ((E.rec[id] || 0) > E.t || !cumple(c.v)) return false;
    if (c.sos < 0 && !secreto()) return false;
    E.rec[id] = E.t + c.seg;
    if (c.hype) E.hype = Math.min(100, E.hype + c.hype);
    if (c.fans) E.fans *= 1 + c.fans;
    if (c.venta) E.buffs.push({ k: 'venta', x: c.venta, fin: E.t + c.dura, n: c.n });
    if (secreto()) E.sos = Math.max(0, Math.min(100, E.sos + c.sos));
    avisar('campana', c); return true;
  }
  function efectos(e, n) {
    const r = [];
    if (e.bugs) for (const p of E.lineas) if (p) p.bugs = Math.max(0, p.bugs + e.bugs);
    if (e.hype) E.hype = Math.min(100, E.hype + e.hype);
    if (e.sos && secreto()) E.sos = Math.max(0, Math.min(100, E.sos + e.sos));
    if (e.fans) E.fans = Math.max(0, E.fans * (1 + e.fans) + (e.fans > 0 ? 10 : 0));
    if (e.dinero > 0) ingresar(Decimal.max(E.din.mul(e.dinero), D(E.media).mul(60)));
    if (e.dinero < 0) E.din = E.din.mul(1 + e.dinero);
    if (e.id) E.id += Math.max(2, Math.pow(1 + E.amb, 1.4) * 6 * e.id) * M.idmul;
    if (e.nota) E.notaExtra += e.nota;
    if (e.prod) E.buffs.push({ k: 'prod', x: e.prod[0], fin: E.t + e.prod[1], n });
    if (e.venta) E.buffs.push({ k: 'venta', x: e.venta[0], fin: E.t + e.venta[1], n });
    return r;
  }
  function decidir(i) {
    const s = E.suceso; if (!s) return null;
    E.suceso = null; E.st.sucesos++;
    if (s.id === 'escandalo') {
      const o = F.escandalo.op[i];
      if (o[1] === 'verdad') { E.verdad = 1; E.sos = 0; E.st.verdad++; E.fans *= 1.25; } else { E.negado++; E.st.negado++; E.fans *= 0.6; E.hype = 100; E.sos = 0; }
      recalcular(); avisar('escandalo', o[1]); return o[2];
    }
    const o = SUC[s.id].op[i]; efectos(o[1], SUC[s.id].t); return o[2];
  }
  const sucesoActual = () => E.suceso && (E.suceso.id === 'escandalo' ? F.escandalo : SUC[E.suceso.id]);
  function globo() {
    E.st.globos++; const r = az(), g = M.globo;
    if (r < 0.45) { const c = Decimal.max(D(E.media).mul(90 * g), D(50)); ingresar(c); return { tipo: 'dinero', c }; }
    if (r < 0.75) { E.buffs.push({ k: 'prod', x: 4, fin: E.t + 25 * g, n: 'Ronda de financiación' }); return { tipo: 'prod' }; }
    if (r < 0.9) { E.hype = Math.min(100, E.hype + 40 * g); return { tipo: 'hype' }; }
    const c = Math.max(3, Math.pow(1 + E.amb, 1.4) * 4) * g * M.idmul; E.id += c; return { tipo: 'id', c };
  }

  // ---------- pivotar ----------
  const UMBRAL = 1e10;
  const slopGanado = () => E.gan.lt(UMBRAL) ? 0 : Math.floor(3 * Math.pow(10, 0.18 * (E.gan.log(10) - 10)));
  const ganPara = n => Decimal.pow(10, Math.log10(n / 3) / 0.18 + 10);
  function pivotar() {
    const s = slopGanado(); if (s < 1) return false;
    const inv = {}; for (const n of F.id) if (E.inv[n.id] && M.guarda[n.x]) inv[n.id] = 1;
    const combos = M.memoria ? E.combos : {};
    Object.assign(E, empresa(), { inv, combos, suceso: null, t0: E.t, proxSuceso: E.t + 150, media: 0, mediaId: 0 });
    E.slop += s; E.slopT += s; E.st.pivotes++;
    recalcular(); E.lineas = Array(M.linea).fill(null);
    E.din = D(M.inicio); if (E.sl.s_fans) E.fans = 2000;
    avisar('pivotar', s); return s;
  }

  // ---------- reloj ----------
  function ingresar(c) { E.din = E.din.add(c); E.gan = E.gan.add(c); E.ganT = E.ganT.add(c); }
  function nuevaModa() {
    const g = generos(), t = temas(), sig = () => ({ g: elige(g).id, t: elige(t).id });
    const v = E.moda; E.moda = Object.assign(v && v.sig ? v.sig : sig(), { fin: E.t + 150 }); E.moda.sig = sig();
    if (v) avisar('moda', E.moda);
  }
  function logro(v) {
    const [k, a, b] = v, s = E.st;
    switch (k) {
      case 'juegos': return s.juegos >= a; case 'ia': return (s.iaMax[a] || 0) >= b; case 'ganado': return E.ganT.gte(a); case 'nota': return s.notaMax >= a; case 'mala': return s.notaMin < a;
      case 'fans': return s.fansMax >= a; case 'hype': return s.hypeMax >= a; case 'combos': return Object.keys(E.combos).length >= a; default: return (s[k] || 0) >= a;
    }
  }
  let reloj1 = 0, reloj2 = 0, idAntes = 0, ganAntes = null;
  function tic(dt) {
    E.t += dt;
    if (E.buffs.length) E.buffs = E.buffs.filter(b => b.fin > E.t);
    const c = cps().mul(dt);
    for (let k = 0; k < E.lineas.length; k++) {
      const p = E.lineas[k];
      if (!p) { if (M.auto.crear && E.aut.crear) autoCrear(k); continue; }
      if (!p.listo) { const x = Decimal.min(c, p.req.mul(dt / 2.5)); E.total = E.total.add(x); avanzar(p, x); }
      if (p.bugs > 0 && M.qa) p.bugs = Math.max(0, p.bugs - M.qa * dt * (p.listo ? 2 : 1));
      if (p.listo) { p.esp += dt; if (M.auto.publicar && E.aut.publicar && (p.bugs < 1 || p.esp > 12)) publicar(k); }
    }
    if (E.ventas.length) {
      const q = 1 - Math.exp(-dt / 14); let s = D(0), fin = false;
      for (const v of E.ventas) { let x = v.resto.mul(q); if (v.resto.lt(v.tot.mul(0.004))) { x = v.resto; v.fin = fin = true; } v.resto = v.resto.sub(x); s = s.add(x); }
      ingresar(s); if (fin) E.ventas = E.ventas.filter(v => !v.fin);
    }
    E.hype = Math.max(0, E.hype - E.hype * dt / (50 * M.hype) - 0.05 * dt);
    if (secreto()) { E.sos += 0.018 * Math.min(5, Math.sqrt(E.ia.propia)) * dt; if (E.sos >= 100 && (!E.suceso || E.suceso.id !== 'escandalo')) { E.sos = 100; E.suceso = { id: 'escandalo', fin: Infinity }; avisar('suceso', E.suceso); } }
    if (!E.moda || E.t > E.moda.fin) nuevaModa();
    if (E.suceso && E.t > E.suceso.fin) E.suceso = null;
    if (E.t > E.proxSuceso) { E.proxSuceso = E.t + 140 + az() * 120; if (!E.suceso && E.juegos > 2) { let s; do s = elige(F.sucesos).id; while (s === E.ultSuc); E.ultSuc = s; E.suceso = { id: s, fin: E.t + 75 }; avisar('suceso', E.suceso); } }
    if (E.t > E.proxGlobo) { E.proxGlobo = E.t + (90 + az() * 110) / M.globo; if (E.juegos > 1) avisar('globo'); }
    reloj1 += dt; if (reloj1 >= 1) {
      if (ganAntes == null || ganAntes.gt(E.gan)) ganAntes = E.gan;
      const r = E.gan.sub(ganAntes).div(reloj1).toNumber(); E.media += (r - E.media) * Math.min(1, reloj1 / 20); ganAntes = E.gan;
      const ri = Math.max(0, E.id - idAntes) / reloj1; E.mediaId += (ri - E.mediaId) * Math.min(1, reloj1 / 60); idAntes = E.id;
      E.st.fansMax = Math.max(E.st.fansMax, E.fans); E.st.hypeMax = Math.max(E.st.hypeMax, E.hype);
      F.logros.forEach((l, i) => { if (!E.logros[i] && logro(l[2])) { E.logros[i] = 1; recalcular(); avisar('logro', l); } });
      reloj1 = 0;
      if (M.auto.comprar && E.aut.comprar) autoComprar();
      if (M.auto.marketing && E.aut.marketing) for (const c of F.campanas) if (!secreto() || E.sos + c.sos < 90) campana(c.id);
    }
  }
  function mejorCompra() { // la IA que antes se amortiza
    let mejor = null, mv = Infinity;
    for (const i of F.ias) if (visibleIA(i.id)) {
      const n = E.ia[i.id] || 0, c = precioIA(i.id, 1), s = proxSalto(n);
      let v = c.div(cpsIA(i.id, n + 1).sub(cpsIA(i.id, n))).toNumber();
      if (s && s - n <= 10) v = Math.min(v, precioIA(i.id, s - n).div(cpsIA(i.id, s).sub(cpsIA(i.id, n))).toNumber());
      if (v < mv) { mv = v; mejor = i.id; }
    }
    return mejor;
  }
  function autoComprar() { for (let k = 0; k < 25; k++) { const id = mejorCompra(); if (!id || precioIA(id, 1).gt(E.din.mul(0.5)) || !comprarIA(id, 1)) break; } }

  function ausencia(seg) { // progreso con el juego cerrado
    const tope = M.noche ? 86400 : 28800, f = M.noche ? 1 : 0.5, s = Math.min(seg, tope);
    if (s < 60 || !E.media) return null;
    const din = D(E.media).mul(s * f), id = E.mediaId * s * f * (M.auto.publicar ? 1 : 0.2);
    ingresar(din); E.id += id; E.sos = Math.min(E.sos, 85);
    return { seg: s, din, id };
  }

  // ---------- guardar ----------
  const DEC = ['din', 'gan', 'ganT', 'total'];
  function serializar() { E.guardado = Date.now(); return JSON.stringify(E, (k, v) => v === Infinity ? 'INF' : v); }
  function cargar(txt) {
    const o = JSON.parse(txt), b = nueva();
    if (!o || typeof o !== 'object' || !o.st) throw new Error('partida no válida');
    const e = Object.assign(b, o); e.st = Object.assign(nueva().st, o.st); e.aut = Object.assign(nueva().aut, o.aut);
    for (const k of DEC) e[k] = D(e[k]);
    for (const p of e.lineas) if (p) { p.req = D(p.req); p.hecho = D(p.hecho); }
    for (const v of e.ventas) { v.tot = D(v.tot); v.resto = D(v.resto); }
    for (const v of e.hist) v.tot = D(v.tot);
    if (e.suceso && e.suceso.fin === 'INF') e.suceso.fin = Infinity;
    E = e; ganAntes = null; idAntes = E.id; recalcular();
  }
  function empezar() { E = nueva(); ganAntes = null; idAntes = 0; recalcular(); }
  empezar();

  return { get E() { return E; }, get M() { return M; }, IA, MEJ, INV, SL, CAMP, GEN, TEM, SUC, PUNTOS, UMBRAL,
    empezar, cargar, serializar, recalcular, tic, cps, clic, cpsIA, multGlobal, precioIA, maxIA, visibleIA, comprarIA, saltos, proxSalto, mejVisible, comprarMejora, invDisp, investigar, slDisp, comprarSlop,
    generos, temas, afin, crear, publicar, teclear, aplastar, prevista, reqAmb, nomAmb, ambIdeal, enModa, multVenta, multFans, campana, cumple, secreto, sucesoActual, decidir, globo, slopGanado, ganPara, pivotar, ausencia, mejorCompra, combosBuenas,
    azar: f => { az = f; }, oir: f => oyentes.push(f) };
})();
