// IA-SLOP · reglas y economía. No toca la pantalla: se puede simular entero desde Node.
var MOTOR = (function () {
  const D = x => new Decimal(x), F = DATOS;
  const porId = l => Object.fromEntries(l.map(o => [o.id, o]));
  const IA = porId(F.ias), MEJ = porId(F.mejoras), INV = porId(F.id), SL = porId(F.slop), CAMP = porId(F.campanas.concat(F.disimulos)), GEN = porId(F.generos), TEM = porId(F.temas), SUC = porId(F.sucesos), GENTE = porId(F.gente), PAL = porId(F.palabras), CHI = porId(F.chispas);
  const VERSION = 2, crec = () => 1.15 - M.crec;
  let E, az = Math.random, oyentes = [];
  const avisar = (t, d) => { for (const f of oyentes) f(t, d); };
  const elige = l => l[Math.floor(az() * l.length)];

  const EXT = []; // las rarezas de raro.js se enchufan aquí
  const MIDE = {}, medir = o => Object.assign(MIDE, o);
  const vetado = (t, v) => EXT.some(o => o.impide && o.impide(t, v)); // los retos cierran cosas
  function extra(o) { EXT.push(o); for (const k of ['nueva', 'empresa']) if (o[k]) { const v = o[k](); for (const q in v) if (!(q in E)) E[q] = v[q]; } recalcular(); }
  const deExtras = k => Object.assign({}, ...EXT.map(o => o[k] ? o[k]() : {}));
  function empresa() { // lo que se pierde al pivotar
    return Object.assign(deExtras('empresa'), { din: D(0), gan: D(0), fans: 0, hype: 0, sos: 0, verdad: 0, negado: 0, ia: {}, mej: {}, inv: {}, id: 0, amb: 0, ambSel: 0, ambN: [0],
      lineas: [], ventas: [], ultimas: [], exp: {}, buffs: [], rec: {}, notaExtra: 0, total: D(0), juegos: 0, t0: 0, palabra: null, socio: null, sagas: {}, ano: { fin: 0, n: 1, mejor: 0, nom: '' }, ref: {}, enc: [], proxEnc: 0, bolsa: null, valor: 0, cola: [], panza: D(0), olvido: 0 });
  }
  function nueva() {
    return Object.assign(deExtras('nueva'), empresa(), { v: VERSION, t: 0, slop: 0, slopT: 0, sl: {}, combos: {}, logros: {}, moda: null, suceso: null, proxSuceso: 150, proxGlobo: 100,
      aut: { crear: 1, publicar: 1, listo: 1, comprar: 1, marketing: 1, ambicion: 1, pivotar: 0, asignar: 1 }, hist: [], gente: {}, asig: [], pal: {}, chis: 0, chisT: 0, ch: {}, trofeos: 0, obj: 0, encN: 0, vit: {}, vitT: 0, proxJam: 420, lugar: null, viaje: null, postal: {}, proxMuu: 0, reu: 0, den: null, hab: { centro: 1 }, habX: 0, habR: 1, proxRul: 0, proxPar: 0, media: 0, mediaId: 0, ganT: D(0), mejor: null,
      st: { clics: 0, aplastados: 0, globos: 0, juegos: 0, pivotes: 0, verdad: 0, negado: 0, modas: 0, sucesos: 0, notaMax: 0, notaMin: 100, fansMax: 0, hypeMax: 0, iaMax: {}, campanas: 0, escandalo: 0, vistos: {}, saga: 0, galas: 0, encargos: 0, reformas: 0, pelotazos: 0, dobles: 0, ayudas: 0, pisados: 0, jams: 0, jamMax: 0, tapas: 0, final: 0, patas: 0, viajes: 0, postales: 0 }, guardado: Date.now() });
  }

  // ---------- multiplicadores ----------
  let M = {};
  // ---------- mudanzas ----------
  const LUG = {}; for (const l of F.lugares) LUG[l.id] = l;
  const lugar = () => LUG[E.lugar] || null, postal = id => E.postal[id] || { n: 0, p: 0 }, postales = () => F.lugares.reduce((a, l) => a + postal(l.id).n, 0);
  const abierto = l => E.st.patas && postales() >= l.abre, metaPostal = l => l.base * (1 + postal(l.id).n), VIAJE = 11;
  function mudar(id) { // null: volver a casa
    if (!E.st.patas || E.viaje || (id || null) === E.lugar || (id && (!LUG[id] || !abierto(LUG[id])))) return false;
    E.viaje = { a: id || null, fin: E.t + VIAJE * M.tiempo }; avisar('viaje', E.viaje); return true;
  }
  function llegar() { const a = E.viaje.a; E.viaje = null; soltarPanza(1); E.lugar = a; E.st.viajes++; E.proxMuu = E.t + 40; E.reu = 0; recalcular(); E.proxMuu = E.t + 40; avisar('llegada', lugar()); }
  function soltarPanza(x) { const c = E.panza.mul(x); E.panza = D(0); if (c.gt(0)) ingresar(c); return c; }
  function sella(id, n) { // avanza la postal del sitio en el que estás
    if (E.lugar !== id || E.viaje) return; const q = E.postal[id] = postal(id); if (q.n >= F.NIVELPOS) return;
    q.p += n; if (q.p >= metaPostal(LUG[id])) { q.p = 0; q.n++; E.st.postales++; recalcular(); avisar('postal', { l: LUG[id], n: q.n }); }
  }
  function rematar(bien) { // un súbdito de la Grieta: con el último golpe paga entero
    if (E.lugar !== 'grieta' || E.viaje) return null; if (!bien) return { mal: 1 };
    const c = Decimal.max(D(E.media).mul(3.5), 20), i = Math.max(1, E.mediaId * 2); ingresar(c); E.id += i; E.st.subditos = (E.st.subditos || 0) + 1; sella('grieta', 1); return { c, id: i };
  }
  // ---------- dentro de tus juegos ---------- cada nivel empuja al de arriba, y el primero empuja al estudio de verdad
  const nivelD = nom => ({ nom, r: D(0), tot: D(0), n: [0, 0, 0], ab: 0 }), dentroHay = () => !!E.den;
  function abrirDentro() { E.den = { nom: E.mejor ? E.mejor.nom : 'Tu juego', v: 0, mu: 0, niv: F.dentro.map((_, i) => nivelD(i ? titular(elige(F.generos).id, elige(F.temas).id) : E.mejor ? E.mejor.nom : 'Tu juego')) }; E.den.niv[0].ab = 1; avisar('dentro', E.den); }
  const empujeD = i => i < F.dentro.length && E.den.niv[i].ab ? Math.pow(1 + E.den.niv[i].tot.toNumber(), i ? 0.22 : 0.075) : 1; // lo que da el nivel i al de encima
  const multD = () => E.den ? empujeD(0) * (1 + 0.6 * E.den.mu) : 1;
  const costeD = (i, j) => D([10, 220, 9000][j]).mul(Decimal.pow([1.14, 1.16, 1.19][j], E.den.niv[i].n[j])).floor();
  const prodD = i => { const q = E.den.niv[i]; let s = 0; for (let j = 0; j < 3; j++) s += [0.6, 9, 190][j] * q.n[j] * Math.pow(2, Math.floor(q.n[j] / 10)); return D(s).mul(empujeD(i + 1)).mul((1 + i * 0.5) * (1 + E.den.mu)); };
  const clicD = i => D(1).add(prodD(i).mul(0.15)), puertaD = i => D(10).pow(4 + i * 0.5 + E.den.v);
  function ganarD(i, c) { const q = E.den.niv[i]; q.r = q.r.add(c); q.tot = q.tot.add(c); }
  function tocarD(i) { if (!E.den || !E.den.niv[i].ab) return null; const c = clicD(i); ganarD(i, c); return c; }
  function comprarD(i, j) { const q = E.den.niv[i], c = costeD(i, j); if (!q.ab || q.r.lt(c)) return false; q.r = q.r.sub(c); q.n[j]++; return true; }
  function bajarD(i) { // abre la puerta del nivel i; la última da la vuelta a todo
    const q = E.den.niv[i], c = puertaD(i); if (!q.ab || q.r.lt(c)) return false; q.r = q.r.sub(c);
    if (i + 1 < F.dentro.length) { if (E.den.niv[i + 1].ab) return false; E.den.niv[i + 1].ab = 1; return 'baja'; }
    E.den.v++; const g = 1 + Math.floor(E.den.niv[0].tot.log(10) / 12); E.den.mu += g; E.st.vueltas = (E.st.vueltas || 0) + 1; E.den.niv = F.dentro.map((_, k) => nivelD(k ? titular(elige(F.generos).id, elige(F.temas).id) : E.den.nom)); E.den.niv[0].ab = 1; recalcular(); avisar('vuelta', g); return 'vuelta';
  }
  function ticD(dt) { for (let i = 0; i < F.dentro.length; i++) if (E.den.niv[i].ab) ganarD(i, prodD(i).mul(dt)); }
  // ---------- habilidades del fundador ---------- se ganan publicando y no se pierden nunca
  const HAB = {}; for (const n of F.habilidades) HAB[n.id] = n;
  const habNivel = () => Math.floor(Math.pow(E.habX / 12, 1 / 2.1)), habXp = n => 12 * Math.pow(n, 2.1), habPuntos = () => habNivel() - Object.keys(E.hab).length + 1;
  const habCerrada = n => !!(n.otro && E.hab[n.otro]), habDisp = n => !E.hab[n.id] && !habCerrada(n) && n.v.some(a => E.hab[a]);
  function aprender(id) { const n = HAB[id]; if (!n || !habDisp(n) || habPuntos() < 1) return false; E.hab[id] = 1; recalcular(); avisar('habilidad', n); return true; }
  function olvidar() { if (E.olvido || Object.keys(E.hab).length < 2) return false; E.olvido = 1; E.hab = { centro: 1 }; recalcular(); return true; }
  const enReunion = () => E.lugar === 'lunes' && !E.viaje && E.reu > 38;
  const socio = () => F.socios.find(s => s.id === E.socio) || null;
  function ofertaSocios() { // tres, siempre los mismos hasta que se pivota
    let n = (E.st.pivotes + 1) * 7919 + E.st.tapas * 104729; const l = F.socios.filter(s => s.id !== E.socio), r = [];
    while (r.length < 3) { n = (n * 48271 + 11) % 2147483647; r.push(l.splice(n % l.length, 1)[0]); } return r;
  }
  function recalcular() {
    M = { clic: 1, clicpct: 0, venta: 1, fans: 1, nota: 0, prod: 1, qa: 0, bugs: 1, hype: 1, moda: 1, linea: 1, precio: 1, idmul: 1, globo: 1, ia: {}, auto: {}, quinientos: 0, noche: 0, memoria: 0, generos: 2, temas: 3, guarda: {}, inicio: 0, slopmul: 1, tiempo: 1, crec: 0, maestros: 0, doblereto: 0, final: 0, despierta: 0, cla: {} };
    const ap = ef => {
      if (!ef) return; const [k, a, b] = ef;
      if (k === 'ia') M.ia[a] = (M.ia[a] || 1) * b;
      else if (k === 'auto') M.auto[a] = 1;
      else if (k === 'guarda') M.guarda[a] = 1;
      else if (['nota', 'qa', 'linea', 'clicpct', 'generos', 'temas', 'inicio', 'noche', 'memoria', 'quinientos', 'crec', 'maestros', 'doblereto', 'final', 'despierta'].includes(k)) M[k] += a;
      else M[k] *= a;
    };
    for (const n of F.chispas) for (let i = 0, l = n.inf ? E.ch[n.id] || 0 : E.ch[n.id] ? 1 : 0; i < l; i++) ap(n.ef);
    for (const p of F.palabras) for (let i = 0, l = nivelPal(p.id) * (M.doblereto ? 2 : 1); i < l; i++) ap(p.ef);
    for (const n of F.habilidades) if (E.hab[n.id]) { ap(n.ef); if (n.k) M.cla[n.k] = 1; }
    for (const o of EXT) if (o.efectos && (o.uni || !E.mvs || !E.mvs.v)) o.efectos(ap); // en otro universo solo valen sus leyes
    { const l = lugar(); if (l) l.ef.forEach(ap); for (const q of F.lugares) for (let i = 0; i < postal(q.id).n; i++) { ap(q.pr); ap(q.pr2); } }
    { const s = socio(); if (s) { ap(s.ef); ap(s.pega); } }
    if (E.palabra === 'artesanal') M.ia.propia = (M.ia.propia || 1) * 25;
    for (const m of F.mejoras) if (E.mej[m.id]) { ap(m.ef); ap(m.ef2); }
    for (const n of F.id) if (E.inv[n.id]) ap(n.ef);
    for (const n of F.slop) if (E.sl[n.id]) ap(n.ef);
    for (const id in E.ref) { const r = F.reformas[id][E.ref[id] - 1]; if (r) ap(r[2]); } for (const v of F.vitrina) { const l = E.vit[v.id]; if (l) { const [k, a] = v.ef; if (k === 'nota') M.nota += a * l; else M[k] *= 1 + a * l; } } M.fama = Math.pow(1 + E.st.encargos / 4, 0.2);
    if (E.verdad) M.ia.propia = (M.ia.propia || 1) * 4;
    if (M.quinientos) M.ia.propia = (M.ia.propia || 1) * M.quinientos;
    M.logros = 1 + Object.keys(E.logros).length * 0.01;
    M.slop = multSlop(E.slopT); M.chispa = Math.pow(1 + E.chisT, 1.1); M.gente = 1 + 0.01 * F.gente.reduce((a, g) => a + (E.gente[g.id] ? nivel(g.id) : 0), 0);
    M.trofeo = 1 + 0.03 * E.trofeos; if (E.palabra === 'minimalista' || M.cla.uno) M.linea = 1; if (M.cla.sindicato) { let n = 0; for (const i of F.ias) n += E.ia[i.id] || 0; M.ia.propia = (M.ia.propia || 1) * (1 + 0.05 * n); }
    while (E.lineas.length < M.linea) E.lineas.push(null);
    return M;
  }
  const multSlop = n => 1 + 0.08 * Math.pow(n, 0.7);
  const nivelPal = id => E.pal[id] || 0;
  // ---------- gente ----------
  const xpNivel = l => Math.round(4 * Math.pow(l, 1.7)); // experiencia total para llegar al nivel l+1
  const nivelMax = () => M.maestros ? 40 : 20;
  function nivel(id) { const x = E.gente[id] ? E.gente[id].xp : 0; let l = 1; while (l < nivelMax() && x >= xpNivel(l)) l++; return l; }
  function aporta(k, p) { // lo que suma la persona del equipo k al proyecto p
    const r = { vel: 1, nota: 0, venta: 1, fans: 1, id: 1, bugs: 1, casa: false }, id = E.asig[k], g = GENTE[id]; if (!g || !E.gente[id]) return r;
    r.casa = !!(p && ((g.g && g.g.includes(p.g)) || (g.t && g.t.includes(p.t)))); const l = nivel(id) * (r.casa ? 2 : 1), e = g.ef;
    r.vel += (e.vel || 0) * l; r.nota += (e.nota || 0) * l; r.venta += (e.venta || 0) * l; r.fans += (e.fans || 0) * l; r.id += (e.id || 0) * l; r.bugs = Math.max(0.1, 1 - (e.bugs || 0) * l); return r;
  }
  function asignar(id, k) { if (!E.gente[id]) return false; const antes = E.asig.indexOf(id); if (antes === k) { E.asig[k] = null; return true; } if (antes >= 0) E.asig[antes] = E.asig[k] || null; E.asig[k] = id; return true; }
  function asignarSolo() { for (let k = 0; k < E.lineas.length; k++) if (!E.asig[k]) { const l = F.gente.filter(g => E.gente[g.id] && !E.asig.includes(g.id)).sort((a, b) => nivel(b.id) - nivel(a.id)); if (l[0]) E.asig[k] = l[0].id; } }
  const buff = k => E.buffs.reduce((a, b) => b.k === k ? a * b.x : a, 1);
  const saltos = n => { let s = 0; while (s < F.saltos.length && n >= F.saltos[s]) s++; return s; };
  const proxSalto = n => F.saltos.find(s => s > n) || null;
  function cpsIA(id, n) { // código/s de un tipo, sin multiplicadores globales
    const i = IA[id]; n = n == null ? (E.ia[id] || 0) : n; if (!n) return D(0);
    if (E.palabra === 'artesanal' && id !== 'propia') return D(0);
    let x = D(i.p).mul(n).mul(Decimal.pow(2, saltos(n))).mul(M.ia[id] || 1);
    if (M.quinientos && id !== 'propia') x = x.mul(1 + 0.01 * (E.ia.propia || 0));
    return x;
  }
  const multGlobal = () => D(M.prod).mul(M.logros * M.slop * M.gente * buff('prod') * multD()).mul(M.chispa);
  function cps() { let s = D(0); for (const i of F.ias) s = s.add(cpsIA(i.id)); return s.mul(multGlobal()); }
  const clic = () => D(M.clic).add(cps().mul(M.clicpct));

  // ---------- compras ----------
  function precioIA(id, k) { // precio de k unidades más (serie geométrica)
    const n = E.ia[id] || 0;
    return D(IA[id].c).mul(M.precio).mul(Decimal.pow(crec(), n)).mul(Decimal.pow(crec(), k).sub(1)).div(crec() - 1).ceil();
  }
  function maxIA(id) {
    const a = D(IA[id].c).mul(M.precio).mul(Decimal.pow(crec(), E.ia[id] || 0));
    if (E.din.lt(a.ceil())) return 0;
    let k = Math.floor(E.din.mul(crec() - 1).div(a).add(1).log(10) / Math.log10(crec()));
    while (k > 0 && precioIA(id, k).gt(E.din)) k--;
    return Math.min(k, tope(id));
  }
  const tope = id => E.palabra === 'sostenible' ? Math.max(0, 40 - (E.ia[id] || 0)) : 1e9;
  function visibleIA(id) { if (vetado('ia', id)) return false; const k = F.ias.findIndex(i => i.id === id); return k === 0 || (E.ia[id] || 0) > 0 || (E.ia[F.ias[k - 1].id] || 0) > 0; }
  function comprarIA(id, k) {
    k = k === 'max' ? maxIA(id) : k; k = Math.min(k, tope(id)); if (!(k > 0) || !visibleIA(id)) return false;
    const c = precioIA(id, k); if (E.din.lt(c)) return false;
    const antes = E.ia[id] || 0;
    E.din = E.din.sub(c); E.ia[id] = antes + k;
    sella('excel', k);
    E.st.iaMax[id] = Math.max(E.st.iaMax[id] || 0, E.ia[id]);
    if (M.cla.sindicato) recalcular();
    avisar('ia', { id, n: E.ia[id], salto: saltos(E.ia[id]) > saltos(antes), primera: !antes });
    return true;
  }
  function cumple(v) {
    if (!v) return true; const [k, a, b] = v;
    switch (k) {
      case 'ia': return (E.ia[a] || 0) >= b; case 'total': return E.total.gte(a); case 'juegos': return E.juegos >= a; case 'fans': return E.fans >= a;
    }
  }
  const mejVisible = m => E.palabra !== 'minimalista' && !E.mej[m.id] && cumple(m.v);
  function comprarMejora(id) { const m = MEJ[id]; if (!mejVisible(m) || E.din.lt(m.c)) return false; E.din = E.din.sub(m.c); E.mej[id] = 1; E.st.nmej = (E.st.nmej || 0) + 1; recalcular(); avisar('mejora', m); return true; }
  const invDisp = n => !E.inv[n.id] && (n.req || []).every(r => E.inv[r]);
  function investigar(id) { const n = INV[id]; if (!invDisp(n) || E.id < n.c) return false; E.id -= n.c; E.inv[id] = 1; E.st.ninv = (E.st.ninv || 0) + 1; recalcular(); avisar('id', n); return true; }
  const slDisp = n => !E.sl[n.id] && (n.req || []).every(r => E.sl[r]);
  function comprarSlop(id) { const n = SL[id]; if (!slDisp(n) || E.slop < n.c) return false; E.slop -= n.c; E.sl[id] = 1; E.st.nslo = (E.st.nslo || 0) + 1; recalcular(); if (id === 's_semilla') E.din = E.din.add(M.inicio); avisar('slop', n); return true; }

  const costeChi = n => n.inf ? Math.round(n.c * Math.pow(n.inf, E.ch[n.id] || 0)) : n.c, chDisp = n => (n.inf || !E.ch[n.id]) && (n.req || []).every(r => E.ch[r]);
  function comprarChispa(id) { const n = CHI[id]; if (!chDisp(n) || E.chis < costeChi(n)) return false; E.chis -= costeChi(n); E.ch[id] = (E.ch[id] || 0) + 1; recalcular(); if (id === 'c_memoria') despertar(); if (id === 'c_firma') { E.st.final = 1; avisar('final'); } avisar('slop', n); return true; }
  function despertar() { for (const n of F.id) if (n.x === 0 || n.x === 3) E.inv[n.id] = 1; recalcular(); }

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
  const romano = n => { let s = ''; for (const [v, r] of [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; } return s; };
  // sagas: un juego con 75 o más puede tener segundas partes; venden más, pero cansan
  const multSaga = n => 1 + 0.35 * Math.min(n, 12);
  function secuela(id) { const s = E.sagas[id], k = E.lineas.findIndex(p => !p); if (!s || k < 0 || E.lineas.some(p => p && p.saga === id)) return false; return crear(k, s.g, s.t, null, Object.assign({ id }, s)); }
  function crear(k, g, t, a, saga) {
    if (k >= E.lineas.length || E.lineas[k]) return false;
    if (!generos().some(x => x.id === g) || !temas().some(x => x.id === t)) return false;
    if (vetado('tema', t) || vetado('linea', k)) return false;
    a = Math.max(0, Math.min(E.amb, a == null ? E.ambSel : a));
    E.lineas[k] = { g, t, a, nom: saga ? saga.nom + ' ' + romano(saga.n + 1) : EXT.reduce((n, o) => o.nombra ? o.nombra(n, g, t) : n, titular(g, t)), saga: saga ? saga.id : null, req: reqAmb(a).mul(E.palabra === 'metaverso' ? 8 : 1), hecho: D(0), bugs: 0, sal: 0, tot: Math.round((5 + 2.2 * a) * (0.7 + az() * 0.6)), listo: 0, esp: 0, sem: Math.floor(az() * 1e9) };
    if (M.cla.humo) ingresar(D(E.media).mul(5)); avisar('crear', { k, p: E.lineas[k] }); return true;
  }
  function avanzar(p, c) { // mete código en un proyecto; devuelve si acaba de terminar
    if (!p || p.listo) return false;
    p.hecho = p.hecho.add(c);
    const f = Math.min(1, p.hecho.div(p.req).toNumber()), debe = Math.floor(f * p.tot * M.bugs * aporta(E.lineas.indexOf(p), p).bugs);
    if (debe > p.sal) { p.bugs += debe - p.sal; p.sal = debe; }
    if (f >= 1) { p.hecho = p.req; p.listo = 1; avisar('listo', p); return true; }
  }
  function teclear() {
    E.st.clics++; sella('y1492', 1);
    const p = E.lineas.find(p => p && !p.listo), c = clic();
    if (p) { E.total = E.total.add(c); avanzar(p, c); return { c }; }
    const q = E.lineas.find(p => p && p.bugs >= 1); if (q) { aplastar(E.lineas.indexOf(q)); return { bug: 1 }; }
    return null;
  }
  function aplastar(k) { const p = E.lineas[k]; if (!p || p.bugs < 1) return false; p.bugs--; E.st.aplastados++; if (M.cla.criadero) ingresar(D(E.media).mul(4)); avisar('bug', p); return true; }
  function prevista(p) { // nota esperada, sin el azar
    if (p.saga && !E.sagas[p.saga]) p.saga = null; // la saga se cerró con esta entrega a medias
    const e = E.exp[p.g] || 0;
    return 43 + PUNTOS[afin(p.g, p.t)] + M.nota + E.notaExtra + Math.min(12, 3 * Math.log2(1 + e / 3)) - (M.cla.carac ? 0 : Math.min(30, Math.floor(p.bugs) * 1.5)) - Math.min(18, 6 * repes(p.g, p.t)) + aporta(E.lineas.indexOf(p), p).nota - (p.saga ? Math.min(20, 2 * E.sagas[p.saga].n) : 0);
  }
  const multNota = n => 0.2 + Math.pow(n / 65, 2.6);
  const multFans = () => Math.pow(1 + E.fans / 200, 0.12);
  const enModa = (g, t) => E.moda ? (E.moda.g === g ? 1 + 0.8 * M.moda : 1) * (E.moda.t === t ? 1 + 0.4 * M.moda : 1) : 1;
  const secreto = () => !E.verdad && (E.ia.propia || 0) > 0;
  // de dónde sale cada cosa, para explicarlo en la cabecera
  const cuentas = () => ({
    codigo: [['mejoras e I+D', M.prod], ['logros', M.logros], ['slop', M.slop], ['equipo', M.gente], ['chispas', M.chispa], ['tus juegos por dentro', multD()], ['efectos', buff('prod')]],
    ventas: [['mejoras e I+D', M.venta], ['fans', multFans()], ['fama', M.fama], ['trofeos', M.trofeo], ['hype', 1 + E.hype / 50], ['secreto a salvo', secreto() ? 1.3 : 1], ['efectos', buff('venta')]] });
  const multVenta = () => M.venta * M.fama * M.trofeo * multFans() * (1 + E.hype / 50) * (secreto() ? 1.3 : 1) * buff('venta');
  const notaVenta = n => E.lugar === 'reves' ? 101 - n : E.lugar === 'excel' ? Math.min(80, Math.max(10, Math.round(n / 10) * 10)) : n; // lo que opina cada sitio
  function publicar(k) {
    const p = E.lineas[k]; if (!p || !p.listo) return false; if (p.saga && !E.sagas[p.saga]) p.saga = null;
    const ap = aporta(k, p), nota = E.palabra === 'cuantico' ? 1 + Math.floor(az() * 100) : Math.max(1, Math.min(100, Math.round(prevista(p) + (az() + az() - 1) * 8))), nv = notaVenta(nota), roba = E.lugar === 'palomo' && az() < 0.25, moda = enModa(p.g, p.t);
    const nS = p.saga ? E.sagas[p.saga].n : 0;
    const R = p.req.mul(valorAmb(p.a)).mul(multNota(nv)).mul((roba ? 8 : 1) * (M.cla.humo ? 0.85 : 1) * (M.cla.uno ? 6 : 1) * (M.cla.perfecto ? nota >= 80 ? 2.5 : 0.2 : 1) * (M.cla.carac ? 1 + 0.06 * Math.floor(p.bugs) : 1)).mul(multVenta()).mul(moda * ap.venta * multSaga(nS)).mul(E.palabra === 'blockchain' ? 0.05 + az() * 2.45 : E.palabra === 'metaverso' ? 3 / 8 * 1.5 : 1), combo = p.g + '_' + p.t;
    const copias = R.div(10 * Math.pow(1.5, p.a)).toNumber();
    const fans = Math.ceil(0.5 * Math.pow(copias, 0.72) * Math.pow(nv / 60, 2) * M.fans * ap.fans);
    const id = Math.pow(1 + p.a, 1.4) * Math.pow(nv / 50, 1.5) * M.idmul * ap.id;
    const nuevo = !(combo in E.combos), j = { nom: p.nom, g: p.g, t: p.t, a: p.a, nota, tot: R, resto: R, bugs: Math.floor(p.bugs), moda: moda > 1, sem: p.sem, fans, id, n: E.st.juegos + 1, nuevo, roba };
    E.combos[combo] = Math.max(E.combos[combo] || 0, nota);
    E.fans += fans; E.id += id; idJuegos += id; E.notaExtra = 0; E.hype *= 0.8;
    E.exp[p.g] = (E.exp[p.g] || 0) + 1;
    E.ultimas.push(combo); while (E.ultimas.length > ventana()) E.ultimas.shift();
    if (p.saga) { const s = E.sagas[p.saga]; s.n++; s.nota = nota; E.st.saga = Math.max(E.st.saga, s.n); if (nota < 45) { delete E.sagas[p.saga]; j.finSaga = 1; } }
    else if (nota >= 75) { const id2 = 's' + E.st.juegos; E.sagas[id2] = { nom: p.nom.replace(/( 2|: .*| \(.*| HD| Online| Definitivo| Battle Royale| con DLC)$/, ''), g: p.g, t: p.t, n: 1, nota, sem: p.sem }; const v = Object.keys(E.sagas); const q = v.length > 8 && v.find(s => !E.lineas.some(l => l && l.saga === s)); if (q) delete E.sagas[q]; }
    if (nota > E.ano.mejor) { E.ano.mejor = nota; E.ano.nom = p.nom; }
    { const id = E.asig[k]; if (id && E.gente[id]) { const a = nivel(id); E.gente[id].xp += (1 + 0.25 * p.a) * (GENTE[id].xp || 1) * (M.maestros ? 3 : 1) * (nota >= 80 ? 1.5 : 1); E.gente[id].j = (E.gente[id].j || 0) + 1; if (nivel(id) > a) { recalcular(); avisar('nivel', { id, n: nivel(id) }); } } }
    { const l = habNivel(); E.habX += nota / 50 * (1 + 0.25 * p.a); if (habNivel() > l) avisar('punto', habPuntos()); }
    E.juegos++; E.st.juegos++; if (moda > 1 && E.moda.g === p.g) E.st.modas++;
    E.st.notaMax = Math.max(E.st.notaMax, nota); E.st.notaMin = Math.min(E.st.notaMin, nota);
    if (!E.mejor || nota > E.mejor.nota) E.mejor = { nom: p.nom, g: p.g, t: p.t, nota, sem: p.sem, a: p.a };
    const tramo = nota < 30 ? 'horror' : nota < 55 ? 'flojo' : nota < 80 ? 'bien' : 'genial', qui = F.criticos.slice().sort(() => az() - 0.5);
    { const l = F.criticas[tramo], i = Math.floor(az() * l.length); j.crit = [[qui[0], l[i]], [qui[1], l[(i + 1 + Math.floor(az() * (l.length - 1))) % l.length]]]; }
    E.ventas.unshift(j); E.hist.unshift({ nom: j.nom, g: j.g, t: j.t, a: j.a, nota, tot: R, sem: j.sem, n: j.n }); if (E.hist.length > 60) E.hist.pop();
    if (nota >= 40) { E.ambN[p.a] = (E.ambN[p.a] || 0) + 1; if (p.a === E.amb && E.ambN[p.a] >= 5) { E.amb++; E.ambN[E.amb] = 0; avisar('ambicion', E.amb); } }
    E.lineas[k] = null;
    if (nota >= 85) hallar(0.05); pisar(j); entregar(j); if (nota <= 35) sella('reves', 1); sella('mar', 1); if (roba) sella('palomo', 1); for (const o of EXT) if (o.publicar) o.publicar(j, p, k); avisar('publicar', j); if (nuevo) avisar('combo', j);
    return j;
  }
  function combosBuenas() { // la mejor opción que un estudio "listo" conoce
    let mejor = null, mv = -1e9;
    for (const g of generos()) for (const t of temas()) {
      const c = g.id + '_' + t.id, sabe = E.combos[c];
      let v = (sabe != null ? sabe : 48) - 14 * repes(g.id, t.id) - 14 * E.lineas.filter(p => p && p.g === g.id && p.t === t.id).length;
      v += (enModa(g.id, t.id) - 1) * 25 + (E.enc.some(e => encaja(e, { g: g.id, t: t.id })) ? 12 : 0) + (E.ano.riv && !E.ano.riv.ya && E.ano.riv.g === g.id && E.ano.riv.t === t.id ? 12 : 0) + az() * 6;
      if (E.lugar === 'reves') v = -(sabe != null ? sabe : 48) + 14 * repes(g.id, t.id) + az() * 6; // al revés, cuanto peor, mejor
      if (v > mv) { mv = v; mejor = [g.id, t.id]; }
    }
    return mejor;
  }
  function ambIdeal() { // el juego más grande que se termina en un tiempo razonable
    const c = cps().add(1); let a = 0;
    while (a < E.amb && reqAmb(a + 1).div(c).toNumber() < 25) a++;
    return a;
  }
  // lo que has pedido hacer en cuanto quede un equipo libre: { enc: número } o { saga: id }
  const enCola = c => E.cola.findIndex(q => q.enc === c.enc && q.saga === c.saga);
  function encolar(c) { const i = enCola(c); if (i >= 0) { E.cola.splice(i, 1); return 'fuera'; } E.cola.push(c); const antes = E.cola.length; despachar(); return E.cola.length < antes ? 'ya' : 'cola'; }
  function paraEncargo(e) { let mejor = null, mv = -1; for (const g of generos()) for (const t of temas()) if (encaja(e, { g: g.id, t: t.id })) { const s = E.combos[g.id + '_' + t.id], x = (s == null ? 50 : s) + az() * 5 - 14 * repes(g.id, t.id); if (x > mv) { mv = x; mejor = [g.id, t.id]; } } return mejor; }
  function despachar() {
    while (E.cola.length && E.lineas.some(p => !p)) {
      const c = E.cola.shift(); if (c.saga) { secuela(c.saga); continue; }
      const e = E.enc.find(q => q.n === c.enc), b = e && paraEncargo(e); if (b) crear(E.lineas.findIndex(p => !p), b[0], b[1], M.auto.ambicion && E.aut.ambicion ? ambIdeal() : E.ambSel);
    }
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
    E.rec[id] = E.t + c.seg; E.st.campanas++;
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
    E.suceso = null; E.st.sucesos++; E.st.vistos[s.id] = 1;
    if (s.id === 'escandalo') {
      const o = F.escandalo.op[i]; E.st.escandalo++;
      if (o[1] === 'verdad') { E.verdad = 1; E.sos = 0; E.st.verdad++; E.fans *= 1.25; } else { E.negado++; E.st.negado++; E.fans *= 0.6; E.hype = 100; E.sos = 0; }
      recalcular(); avisar('escandalo', o[1]); return o[2];
    }
    const o = SUC[s.id].op[i]; efectos(o[1], SUC[s.id].t); return o[2];
  }
  const sucesoActual = () => E.suceso && (E.suceso.id === 'escandalo' ? F.escandalo : SUC[E.suceso.id]);
  function globo() {
    E.st.globos++; hallar(0.1); const r = az(), g = M.globo;
    if (r < 0.45) { const c = Decimal.max(D(E.media).mul(90 * g), D(50)); ingresar(c); return { tipo: 'dinero', c }; }
    if (r < 0.75) { E.buffs.push({ k: 'prod', x: 4, fin: E.t + 25 * g, n: 'Ronda de financiación' }); return { tipo: 'prod' }; }
    if (r < 0.9) { E.hype = Math.min(100, E.hype + 40 * g); return { tipo: 'hype' }; }
    const c = Math.max(3, Math.pow(1 + E.amb, 1.4) * 4) * g * M.idmul; E.id += c; return { tipo: 'id', c };
  }

  // ---------- vitrina y game jam ----------
  function hallar(prob) {
    if (E.st.juegos < 12 || E.t < E.vitT || az() > prob) return null; const l = F.vitrina.filter(v => (E.vit[v.id] || 0) < F.NIVELVIT); if (!l.length) return null;
    const n = l.filter(v => !E.vit[v.id]), v = elige(n.length && az() < 0.6 ? n : l); E.vit[v.id] = (E.vit[v.id] || 0) + 1; E.vitT = E.t + 240; recalcular(); avisar('hallazgo', { v, n: E.vit[v.id] }); return v;
  }
  const hayJam = () => E.st.juegos >= 6 && E.t >= E.proxJam;
  function terminarJam(n) { // n: palabras escritas
    E.proxJam = E.t + 540; E.st.jams++; E.st.jamMax = Math.max(E.st.jamMax, n); if (n < 1) return null;
    const r = { n, din: premio(['min', Math.min(4, n * 0.3)]).c, id: premio(['idmin', Math.min(6, n * 0.4)]).c }; E.hype = Math.min(100, E.hype + n * 3); if (n >= 8) { E.vitT = 0; hallar(n >= 12 ? 1 : 0.5); } return r;
  }

  // ---------- alguien de los 500 levanta la mano ----------
  function ayudar() {
    E.st.ayudas++; hallar(0.12); const p = E.lineas.find(p => p && !p.listo), q = E.lineas.find(p => p && p.bugs >= 3), r = az();
    if (q && r < 0.4) { q.bugs = 0; return 'bugs'; }
    if (p && r < 0.8) { avanzar(p, Decimal.max(p.req.mul(0.35), clic().mul(5))); return 'codigo'; }
    E.notaExtra = Math.min(12, E.notaExtra + 4); return 'nota';
  }

  // ---------- pivotar ----------
  const UMBRAL = 3e12;
  const slopGanado = () => E.gan.lt(UMBRAL) ? 0 : Math.floor(3 * Math.pow(10, 0.18 * (E.gan.log(10) - 12.5)) * M.slopmul);
  const ganPara = n => Decimal.pow(10, Math.log10(n / M.slopmul / 3) / 0.18 + 12.5);
  function pivotar(palabra, soc) {
    const s = slopGanado(); if (s < 1) return false;
    const of = ofertaSocios().find(q => q.id === soc); reiniciar(palabra); E.socio = of ? of.id : null; E.slop += s; E.slopT += s; E.st.pivotes++; recalcular();
    avisar('pivotar', s); return s;
  }
  function reiniciar(palabra) {
    for (const o of EXT) if (o.cierra) o.cierra();
    const inv = {}; for (const n of F.id) if (E.inv[n.id] && M.guarda[n.x]) inv[n.id] = 1;
    const combos = M.memoria ? E.combos : {};
    Object.assign(E, empresa(), { inv, combos, suceso: null, t0: E.t, proxSuceso: E.t + 150, media: 0, mediaId: 0 });
    E.palabra = PAL[palabra] && E.st.pivotes ? palabra : null; E.ano.fin = E.t + ANO; recalcular(); if (M.despierta) despertar();
    E.lineas = Array(M.linea).fill(null); E.asig.length = Math.min(E.asig.length, M.linea);
    E.din = D(M.inicio); if (E.sl.s_fans) E.fans = 2000;
  }
  // ---------- abrir la tapa ----------
  const chispasGanadas = () => (E.ia.singular || 0) < 1 ? 0 : Math.floor(Math.pow((E.slopT + slopGanado()) / 6e4, 0.4));
  function abrirTapa() {
    const c = chispasGanadas(); if (c < 1) return false;
    E.slop = 0; E.slopT = 0; E.sl = {}; E.chis += c; E.chisT += c; E.st.tapas++; reiniciar(null); avisar('tapa', c); return c;
  }
  // ---------- palabras de moda y gala ----------
  const metaPal = id => D(PAL[id].meta).mul(Decimal.pow(1e4, nivelPal(id)));
  const ANO = 480;
  const rival = () => Math.min(97, 52 + E.ano.n * 4 + Math.min(12, E.st.pivotes * 2)) - (E.ano.pisado || 0);
  // la competencia anuncia un juego cada año: si sacas antes el mismo y con mejor nota, llega desinflada a la gala
  function anunciar() { const g = elige(generos()).id, t = elige(temas()).id; E.ano.riv = { g, t, nom: titular(g, t), nota: Math.min(92, Math.round(46 + M.nota * 0.8 + az() * 10)) }; avisar('rival', E.ano.riv); }
  function pisar(j) { const v = E.ano.riv; if (!v || v.ya || v.g !== j.g || v.t !== j.t || j.nota <= v.nota) return; v.ya = 1; E.ano.pisado = 8; E.st.pisados++; E.hype = Math.min(100, E.hype + 30); avisar('pisado', v); }
  function gala() {
    const r = rival(), g = E.ano.mejor > r, d = { gana: g, nota: E.ano.mejor, nom: E.ano.nom, rival: r, ano: E.ano.n };
    if (g) { E.trofeos++; E.st.galas++; E.vitT = 0; hallar(1); E.hype = Math.min(100, E.hype + 40); } E.ano = { fin: E.t + ANO, n: E.ano.n + 1, mejor: 0, nom: '' }; recalcular(); avisar('gala', d);
  }

  // ---------- reformas ----------
  const reformable = id => !E.ref[id] && (E.ia[id] || 0) >= F.REFORMA;
  function reformar(id, i) { if (!reformable(id) || !F.reformas[id][i]) return false; E.ref[id] = i + 1; if (E.refU) E.refU[id] = i + 1; E.st.reformas++; recalcular(); avisar('reforma', { id, r: F.reformas[id][i] }); return true; }
  // ---------- encargos ----------
  const hayEncargos = () => E.st.juegos >= 10;
  const encaja = (e, j) => (!e.g || e.g === j.g) && (!e.t || e.t === j.t);
  function nuevoEncargo() {
    let c, n = 0; do c = Math.floor(az() * F.clientes.length); while (E.enc.some(e => e.c === c) && ++n < 20);
    const q = az(), dos = q > 0.75, e = { c, n: ++E.encN, g: q < 0.45 || dos ? elige(generos()).id : null, t: q >= 0.45 ? elige(temas()).id : null, nota: Math.max(35, Math.min(95, Math.round((48 + M.nota * 0.9 + az() * 16 - (dos ? 8 : 0)) / 5) * 5)), limpio: az() < 0.25 ? 1 : 0, fin: E.t + 420 };
    const dif = 1 + (dos ? 0.6 : 0) + (e.limpio ? 0.3 : 0), k = az(); e.pr = k < 0.55 ? ['min', Math.round(dif * 10) / 10] : k < 0.85 ? ['idmin', Math.round(dif * 25) / 10] : ['hype', Math.round(35 * dif)];
    E.enc.push(e);
  }
  function entregar(j) { // un juego publicado puede cumplir varios encargos a la vez
    for (const e of E.enc.slice()) if (encaja(e, j) && j.nota >= e.nota && (!e.limpio || !j.bugs)) { E.enc.splice(E.enc.indexOf(e), 1); E.st.encargos++; hallar(0.12); E.proxEnc = E.t + 60; recalcular(); avisar('encargo', { e, p: premio(e.pr), j }); }
  }
  function rechazar(n) { const i = E.enc.findIndex(e => e.n === +n); if (i < 0) return false; E.enc.splice(i, 1); E.proxEnc = Math.max(E.proxEnc, E.t + 45); return true; }
  // ---------- la Bolsa de Humo ---------- el precio sigue a tus ingresos, así que siempre importa
  const hayBolsa = () => E.st.juegos >= 25, TOPEACC = 10, COMISION = 0.03;
  const accion = v => D(Math.max(E.valor, 1)).mul(10 * v.p / 100);
  function abrirBolsa() { E.bolsa = F.valores.map(v => ({ id: v.id, p: v.b * (0.6 + az() * 0.8), m: 0, fin: 0, h: [], n: 0, c: 0, r: 0 })); for (let i = 0; i < 40; i++) moverBolsa(); }
  function moverBolsa() {
    E.bolsa.forEach((v, i) => {
      const f = F.valores[i]; if (v.fin-- <= 0) { const q = az(), sesgo = v.p > f.b * 1.5 ? 0.3 : v.p < f.b * 0.6 ? -0.3 : 0; v.m = q < 0.32 + sesgo ? -1 : q < 0.68 + sesgo ? 1 : q < 0.76 ? 3 : 0; v.fin = 6 + Math.floor(az() * 14); v.r = az() < 0.72 ? Math.sign(v.m) : [-1, 0, 1][Math.floor(az() * 3)]; }
      v.p *= 1 + (v.m * 0.018 + (az() - 0.5) * 0.06) * f.s + (f.b - v.p) / f.b * 0.008; if (v.m === 3 && az() < 0.12) { v.p *= 0.5; v.m = -1; v.fin = 6; }
      v.p = Math.max(5, Math.min(f.b * 6, v.p)); v.h.push(Math.round(v.p * 10) / 10); if (v.h.length > 48) v.h.shift();
    });
  }
  const valorDe = id => E.bolsa && E.bolsa.find(v => v.id === id);
  function comprarValor(id, k) { const v = valorDe(id); if (!v) return false; let n = 0; while (n < k && v.n < TOPEACC && E.din.gte(accion(v).mul(1 + COMISION))) { E.din = E.din.sub(accion(v).mul(1 + COMISION)); v.c = (v.c * v.n + v.p) / (v.n + 1); v.n++; n++; } if (n) avisar('bolsa', { id, n }); return n; }
  function venderValor(id) { const v = valorDe(id); if (!v || !v.n) return false; const c = accion(v).mul(v.n * (1 - COMISION)), g = v.p * (1 - COMISION) / (v.c * (1 + COMISION)); E.din = E.din.add(c); if (g > 1) { E.gan = E.gan.add(c.mul(1 - 1 / g)); E.st.pelotazos++; } if (g >= 2) E.st.dobles++; v.n = 0; v.c = 0; avisar('bolsa', { id, n: 0, c, g }); return { c, g }; }

  // ---------- reloj ----------
  function ingresar(c) { E.din = E.din.add(c); E.gan = E.gan.add(c); E.ganT = E.ganT.add(c); }
  function nuevaModa() {
    const g = generos(), t = temas(), sig = () => ({ g: elige(g).id, t: elige(t).id });
    const v = E.moda; E.moda = Object.assign(v && v.sig ? v.sig : sig(), { fin: E.t + 150 }); E.moda.sig = sig();
    if (v) avisar('moda', E.moda);
  }
  const sumaPal = () => F.palabras.reduce((a, p) => a + nivelPal(p.id), 0);
  function premio([k, n]) {
    if (k === 'dinero' || k === 'min') { const c = k === 'min' ? Decimal.max(D(E.media).mul(60 * n), 200) : D(n); ingresar(c); return { k: 'dinero', c }; }
    if (k === 'hype') { E.hype = Math.min(100, E.hype + n); return { k, c: n }; }
    const c = k === 'idmin' ? Math.max(10 * n, E.mediaId * 60 * n) : n; E.id += c; return { k: 'id', c };
  }
  const objetivo = () => F.objetivos[E.obj];
  function cobrarObjetivo() { const o = objetivo(); if (!o || !logro(o[1])) return false; E.obj++; const p = premio(o[2]); avisar('objetivo', { o, p }); return p; }
  function logro(v) {
    const [k, a, b] = v, s = E.st;
    if (k === 'rar') return !!MIDE[a] && MIDE[a](E) >= b;
    switch (k) {
      case 'juegos': return s.juegos >= a; case 'ia': return (s.iaMax[a] || 0) >= b; case 'ganado': return E.ganT.gte(a); case 'nota': return s.notaMax >= a; case 'mala': return s.notaMin < a;
      case 'fans': return s.fansMax >= a; case 'hype': return s.hypeMax >= a; case 'inv': return Object.keys(E.inv).length >= a; case 'mej': return Object.keys(E.mej).length >= a; case 'inven': return !!E.inv[a]; case 'gente': return Object.keys(E.gente).length >= a;
      case 'slopn': return Object.keys(E.sl).length + E.st.tapas >= a; case 'nivel': return F.gente.some(g => E.gente[g.id] && nivel(g.id) >= a); case 'suceso': return !!s.vistos[a]; case 'vitrina': return Object.keys(E.vit).length >= a; case 'reto': return sumaPal() >= a; case 'retos6': return F.palabras.every(p => nivelPal(p.id) > 0); case 'combos': return Object.keys(E.combos).length >= a; default: return (s[k] || 0) >= a;
    }
  }
  // cuánto llevas de un logro o un objetivo: [llevas, meta], o null si es de sí o no
  function avance(v) {
    const [k, a, b] = v, s = E.st;
    const r = { juegos: s.juegos, nota: s.notaMax, fans: s.fansMax, hype: s.hypeMax, combos: Object.keys(E.combos).length, gente: Object.keys(E.gente).length, vitrina: Object.keys(E.vit).length, reto: sumaPal(), inv: Object.keys(E.inv).length, mej: Object.keys(E.mej).length }[k];
    if (k === 'rar') return b > 1 && MIDE[a] ? [Math.min(b, MIDE[a](E)), b] : null;
    if (k === 'ia') return b > 1 ? [Math.min(b, s.iaMax[a] || 0), b] : null;
    if (k === 'ganado') return [E.ganT.gte(a) ? D(a) : E.ganT, D(a)];
    const n = r != null ? r : typeof s[k] === 'number' && k !== 'final' ? s[k] : null; return n == null || a <= 1 ? null : [Math.min(a, Math.floor(n)), a];
  }
  let pasoB = 0, reloj1 = 0, reloj2 = 0, idJuegos = 0, vendido = D(0); // la media solo cuenta lo que dan los juegos: si contara los premios, que se miden en segundos de media, se alimentaría a sí misma
  function tic(dt) {
    dt *= M.tiempo;
    E.t += dt;
    if (E.buffs.length) E.buffs = E.buffs.filter(b => b.fin > E.t);
    if (E.den) ticD(dt); else if (E.st.juegos >= 60 && E.st.notaMax >= 80 && !(E.mvs && E.mvs.v)) abrirDentro();
    if (E.viaje && E.t >= E.viaje.fin) llegar();
    if (E.lugar === 'lunes') { const r = enReunion(); E.reu += dt; if (E.reu > 54) { E.reu = 0; sella('lunes', 1); } if (enReunion() !== r) avisar('reunion', !r); }
    if (E.lugar === 'vaca' && E.t >= E.proxMuu) { E.proxMuu = E.t + 40; const c = soltarPanza(2.2); sella('vaca', 1); avisar('muu', c); }
    if (!E.st.patas && (E.ia.manos || 0) >= 10) { E.st.patas = 1; avisar('patas'); }
    const c = enReunion() ? D(0) : cps().mul(dt);
    if (E.cola.length) despachar();
    for (let k = 0; k < E.lineas.length; k++) {
      const p = E.lineas[k];
      if (!p) { if (M.auto.crear && E.aut.crear) autoCrear(k); continue; }
      if (!p.listo) { const x = Decimal.min(c.mul(aporta(k, p).vel), p.req.mul(dt / 2.5)); E.total = E.total.add(x); avanzar(p, x); }
      if (p.bugs > 0 && M.qa) p.bugs = Math.max(0, p.bugs - M.qa * dt * (p.listo ? 2 : 1));
      if (p.listo) { p.esp += dt; if (M.auto.publicar && E.aut.publicar && (p.bugs < 1 || p.esp > 12)) publicar(k); }
    }
    if (E.ventas.length) {
      const q = 1 - Math.exp(-dt / 14); let s = D(0), fin = false;
      for (const v of E.ventas) { let x = v.resto.mul(q); if (v.resto.lt(v.tot.mul(0.004))) { x = v.resto; v.fin = fin = true; } v.resto = v.resto.sub(x); s = s.add(x); }
      for (const o of EXT) if (o.ventas) s = o.ventas(s);
      vendido = vendido.add(s); if (E.lugar === 'vaca') E.panza = E.panza.add(s); else ingresar(s); if (fin) E.ventas = E.ventas.filter(v => !v.fin);
    }
    E.hype = Math.max(M.cla.trailer ? 40 : 0, E.hype - E.hype * dt / (50 * M.hype) - 0.05 * dt);
    if (M.cla.ruleta && E.t > E.proxRul) { E.proxRul = E.t + 60; const v = 0.5 * Math.pow(12, az()); E.buffs = E.buffs.filter(b => b.r !== 'rul'); E.buffs.push({ k: 'prod', x: Math.round(v * 10) / 10, fin: E.t + 60, n: 'La ruleta dice que sí', r: 'rul' }); }
    if (M.cla.criquet && E.t > E.proxPar) { E.proxPar = E.t + 90; E.buffs.push({ k: 'prod', x: 3, fin: E.t + 20, n: 'Partido de los 500' }); avisar('criquet'); }
    if (secreto()) { E.sos += 0.018 * Math.min(5, Math.sqrt(E.ia.propia)) * dt; if (E.sos >= 100 && (!E.suceso || E.suceso.id !== 'escandalo')) { E.sos = 100; E.suceso = { id: 'escandalo', fin: Infinity }; avisar('suceso', E.suceso); } }
    for (const o of EXT) if (o.tic) o.tic(dt);
    if (!E.moda || E.t > E.moda.fin) nuevaModa();
    if (E.suceso && E.t > E.suceso.fin) E.suceso = null;
    if (E.t > E.proxSuceso) { E.proxSuceso = E.t + 140 + az() * 120; if (!E.suceso && E.juegos > 2) { let s; do s = elige(F.sucesos).id; while (s === E.ultSuc); E.ultSuc = s; E.suceso = { id: s, fin: E.t + 75 }; avisar('suceso', E.suceso); } }
    if (E.t > E.proxGlobo) { E.proxGlobo = E.t + (90 + az() * 110) / M.globo; if (E.juegos > 1) avisar('globo'); }
    reloj1 += dt; if (reloj1 >= 1) {
      const r = Math.min(1e300, vendido.div(reloj1).toNumber()); E.media += (r - E.media) * Math.min(1, reloj1 / 20); vendido = D(0);
      const ri = idJuegos / reloj1; E.mediaId += (ri - E.mediaId) * Math.min(1, reloj1 / 60); idJuegos = 0;
      E.st.fansMax = Math.max(E.st.fansMax, E.fans); E.st.hypeMax = Math.max(E.st.hypeMax, E.hype);
      F.logros.forEach((l, i) => { if (!E.logros[i] && logro(l[2])) { E.logros[i] = 1; recalcular(); avisar('logro', l); } });
      reloj1 = 0;
      for (const g of F.gente) if (!E.gente[g.id] && logro(g.v)) { E.gente[g.id] = { xp: 0 }; recalcular(); avisar('persona', g); }
      E.valor += (E.media - E.valor) * (E.valor ? 0.01 : 1);
      if (hayEncargos()) { E.enc = E.enc.filter(e => e.fin > E.t); if (E.enc.length < 3 && E.t > E.proxEnc) { nuevoEncargo(); E.proxEnc = E.t + 60; avisar('nuevoencargo'); } }
      if (hayBolsa()) { if (!E.bolsa) abrirBolsa(); if (++pasoB % 4 === 0) moverBolsa(); }
      if (E.aut.asignar) asignarSolo();
      if (E.palabra && nivelPal(E.palabra) < F.NIVELMAX && E.gan.gte(metaPal(E.palabra))) { E.pal[E.palabra] = nivelPal(E.palabra) + 1; recalcular(); avisar('palabra', PAL[E.palabra]); }
      if (!E.ano.fin) E.ano.fin = E.t + ANO; else if (E.t > E.ano.fin && E.juegos > 4) gala(); if (!E.ano.riv && E.st.juegos >= 15 && E.ano.fin - E.t < ANO - 20) anunciar();
      if (M.auto.pivotar && E.aut.pivotar && slopGanado() >= Math.max(10, E.slopT) && E.t - E.t0 > 60) pivotar(null);
      if (M.auto.comprar && E.aut.comprar) autoComprar();
      if (M.auto.marketing && E.aut.marketing) for (const c of F.campanas) if (!secreto() || E.sos + c.sos < 90) campana(c.id);
    }
  }
  function mejorCompra() { // la IA que antes se amortiza
    let mejor = null, mv = Infinity;
    for (const i of F.ias) if (visibleIA(i.id) && tope(i.id) && (E.palabra !== 'artesanal' || i.id === 'propia')) {
      const n = E.ia[i.id] || 0, c = precioIA(i.id, 1), s = proxSalto(n);
      let v = c.div(cpsIA(i.id, n + 1).sub(cpsIA(i.id, n))).toNumber();
      if (s && s - n <= 10) v = Math.min(v, precioIA(i.id, s - n).div(cpsIA(i.id, s).sub(cpsIA(i.id, n))).toNumber());
      if (v < mv) { mv = v; mejor = i.id; }
    }
    return mejor;
  }
  function autoComprar() { for (let k = 0; k < 25; k++) { const id = mejorCompra(); if (!id || !tope(id) || precioIA(id, 1).gt(E.din.mul(0.5)) || !comprarIA(id, 1)) break; } }

  function ausencia(seg) { // progreso con el juego cerrado
    const tope = M.noche ? 86400 : 28800, f = M.noche ? 1 : 0.5, s = Math.min(seg, tope);
    if (s < 60 || !E.media) return null;
    const din = D(E.media).mul(s * f), id = E.mediaId * s * f * (M.auto.publicar ? 1 : 0.2);
    for (const o of EXT) if (o.fuera) o.fuera(s * f);
    ingresar(din); E.id += id; E.sos = Math.min(E.sos, 85);
    return { seg: s, din, id };
  }

  // ---------- guardar ----------
  const DEC = ['din', 'gan', 'ganT', 'total', 'panza'];
  function serializar() { E.guardado = Date.now(); return JSON.stringify(E, (k, v) => v === Infinity ? 'INF' : v); }
  function cargar(txt) {
    const o = JSON.parse(txt), b = nueva();
    if (!o || typeof o !== 'object' || !o.st) throw new Error('partida no válida');
    const e = Object.assign(b, o); if (!o.asig) e.asig = []; e.st = Object.assign(nueva().st, o.st); e.aut = Object.assign(nueva().aut, o.aut);
    for (const k of DEC) e[k] = D(e[k]);
    for (const p of e.lineas) if (p) { p.req = D(p.req); p.hecho = D(p.hecho); }
    for (const v of e.ventas) { v.tot = D(v.tot); v.resto = D(v.resto); }
    for (const v of e.hist) v.tot = D(v.tot);
    for (const o of EXT) if (o.revive) o.revive(e);
    if (e.den) for (const q of e.den.niv) { q.r = D(q.r); q.tot = D(q.tot); }
    if (e.suceso && e.suceso.fin === 'INF') e.suceso.fin = Infinity;
    E = e; vendido = D(0); idJuegos = 0; recalcular();
  }
  // guarda aparte todo lo de esta empresa (para irse a otro universo) y lo vuelve a poner tal como estaba
  const CASA = ['slop', 'slopT', 'sl', 'chis', 'chisT', 'ch', 'pal', 'hab', 'den', 'vit', 'postal', 'lugar', 'viaje', 'trofeos', 'suceso', 'proxSuceso', 'media', 'mediaId', 'combos', 'asig'];
  function aparta() { const o = {}; for (const k of [...Object.keys(empresa()), ...CASA]) o[k] = E[k]; return JSON.stringify(o, (k, v) => v === Infinity ? 'INF' : v); }
  function repone(txt, seg) { const c = JSON.parse(txt), o = Object.assign(JSON.parse(serializar()), c); if (o.ano) o.ano.fin += seg; o.t0 += seg; o.proxSuceso += seg; for (const b of o.buffs) if (b.fin !== 'INF') b.fin += seg; if (o.viaje) o.viaje.fin += seg; cargar(JSON.stringify(o)); }
  function empezar() { E = nueva(); vendido = D(0); idJuegos = 0; recalcular(); }
  empezar();

  return { extra, kit: { D, az: () => az(), avisar: (a, b) => avisar(a, b), ingresar, elige: l => elige(l), titular: (g, t) => titular(g, t) }, get E() { return E; }, get M() { return M; }, IA, MEJ, INV, SL, CAMP, GEN, TEM, SUC, PUNTOS, UMBRAL,
    vetado, medir, mide: k => MIDE[k] ? MIDE[k](E) || 0 : 0, reiniciar, empezar, cargar, serializar, aparta, repone, recalcular, tic, cps, clic, cpsIA, multGlobal, precioIA, maxIA, visibleIA, comprarIA, saltos, proxSalto, mejVisible, comprarMejora, invDisp, investigar, slDisp, comprarSlop,
    generos, temas, afin, crear, publicar, teclear, aplastar, prevista, reqAmb, nomAmb, ambIdeal, enModa, multVenta, cuentas, multFans, campana, cumple, secreto, sucesoActual, decidir, globo, slopGanado, ganPara, pivotar, lugar, sella, postal, postales, abierto, metaPostal, mudar, rematar, dentroHay, empujeD, multD, costeD, prodD, clicD, puertaD, HAB, habNivel, habXp, habPuntos, habCerrada, habDisp, aprender, olvidar, tocarD, comprarD, bajarD, enReunion, notaVenta, VIAJE, socio, ofertaSocios, multSlop, chispasGanadas, abrirTapa, chDisp, costeChi, comprarChispa, nivelPal, metaPal, sumaPal, rival, ANO, nivel, xpNivel, nivelMax, aporta, asignar, asignarSolo, secuela, multSaga, ayudar, hallar, hayJam, terminarJam, reformable, reformar, encolar, enCola, hayEncargos, encaja, rechazar, hayBolsa, accion, comprarValor, venderValor, TOPEACC, COMISION, valorDe, romano, objetivo, cobrarObjetivo, avance, logro, tope, GENTE, PAL, CHI, ausencia, mejorCompra, combosBuenas,
    azar: f => { az = f; }, oir: f => oyentes.push(f) };
})();
