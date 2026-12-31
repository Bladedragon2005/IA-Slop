// Un jugador simulado: mide cuánto se tarda en llegar a cada cosa.  node herramientas/simular.js [horas] [semilla] [pivotes]
const { MOTOR: m, DATOS: F, RARO } = require('./cargar')(+process.argv[3] || 1);
const horas = +process.argv[2] || 3, maxPiv = process.argv[4] == null ? 99 : +process.argv[4];
const h = s => { s = Math.round(s); return (s / 3600 | 0) + ':' + String((s / 60 | 0) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const hito = (t, x) => console.log(h(t).padStart(8), x);
let globos = 0, ultCompra = 0, hueco = 0; m.empezar();
m.oir((t, d) => { if (t === 'ia' && d.primera) hito(m.E.t, '  IA: ' + m.IA[d.id].n); if (t === 'ambicion') hito(m.E.t, '      ambición ' + m.nomAmb(d)); if (t === 'id') hito(m.E.t, '    I+D ' + d.n); if (t === 'mejora') hito(m.E.t, '    mejora ' + d.n); if (t === 'escandalo') hito(m.E.t, '*** escándalo: ' + d); if (t === 'tapa' || t === 'palabra' || t === 'final') hito(m.E.t, '#### ' + t + ' ' + (d && d.n || d)); if (t === 'postal') hito(m.E.t, '  ## postal ' + d.l.n + ' ' + d.n); if (t === 'globo') globos++; if ((t === 'ia') || t === 'mejora' || t === 'id') { hueco = Math.max(hueco, m.E.t - ultCompra); ultCompra = m.E.t; } });
const dt = 0.25; let sig = 0, ultSlop = 0, tSlop = 0;
while (m.E.t < horas * 3600) {
  const E = m.E, edad = E.t - E.t0;
  m.tic(dt);
  const cl = edad < 600 ? 5 : 1.5; if (Math.random() < cl * dt) m.teclear(); if (edad < 600 && Math.random() < 0.25) m.teclear();
  if (E.t < sig) continue; sig = E.t + 1;
  E.lineas.forEach((p, k) => { if (p) { if (p.bugs >= 1 && Math.random() < .8) { m.aplastar(k); m.aplastar(k); } if (p.listo && p.bugs < 2) m.publicar(k); } else { const [g, t] = m.combosBuenas(); m.crear(k, g, t, m.ambIdeal()); } });
  E.ambSel = m.ambIdeal();
  if (E.st.patas && !E.viaje && (!E.lugar || m.postal(E.lugar).n >= 5 || E.t > (globalThis.tMud || 0))) { const l = F.lugares.filter(l => m.abierto(l) && m.postal(l.id).n < 5 && l.id !== E.lugar).sort((a, b) => m.postal(a.id).n - m.postal(b.id).n)[0]; if (l) { m.mudar(l.id); globalThis.tMud = E.t + 600; } else if (E.lugar && m.postal(E.lugar).n >= 5) m.mudar(null); }
  if (E.lugar === 'grieta' && Math.random() < 0.25) m.rematar(1);
  if (E.den && (E.t | 0) % 4 === 0) for (let i = 0; i < F.dentro.length; i++) if (E.den.niv[i].ab) { m.tocarD(i); for (const j of [2, 1, 0]) while (m.comprarD(i, j)); const r = i + 1 < F.dentro.length && E.den.niv[i + 1].ab ? 0 : m.bajarD(i); if (r) hito(E.t, '  >> dentro ' + r + ' ' + i + ' x' + m.multD().toFixed(1)); }
  if (m.habPuntos() > 0) { const l = F.habilidades.filter(m.habDisp).filter(n => !['uno', 'ciego'].includes(n.k)); if (l.length) m.aprender(l[Math.floor(Math.random() * l.length)].id); }
  if (Math.random() < 0.1) while (E.tent.length) RARO.reventar(0); if (RARO.riesgo() < 0.05) RARO.pulsar(); if (E.pres && !E.pres.debe) RARO.pedir(); else if (E.pres && Math.random() < 0.05) RARO.pagar();
  if (RARO.hayHuerto() && (E.t | 0) % 20 === 0) E.huerto.c.forEach((c, i) => { if (RARO.madura(c) && Math.random() < 0.3) RARO.cosechar(i); else if (!c && Math.random() < 0.3) RARO.plantar(i, Object.keys(E.huerto.sem)[Math.floor(Math.random() * Object.keys(E.huerto.sem).length)]); });
  if (RARO.hayDioses() && E.altar.s.includes(null)) { RARO.sentar('algo', 0); RARO.sentar('wifi', 1); RARO.sentar('pestana', 2); } if (RARO.hayPaloma() && !E.paloma.on) RARO.ascender();
  if (RARO.hayConceptos()) for (const c of RARO.CONCEPTOS) if (!RARO.vendido(c.id)) RARO.vender(c.id); else if (E.t - E.vend[c.id].t > 600) RARO.recomprar(c.id);
  if (RARO.denunciar()) { while (E.jui.j.r < 5) RARO.presentar(E.jui.j.mano.slice().sort((a, b) => RARO.valor(b) - RARO.valorGato(b) - RARO.valor(a) + RARO.valorGato(a))[0]); if (RARO.veredicto()) RARO.guardarCarta(E.jui.premio[0]); }
  if (RARO.hayExp()) { if (E.expe.bec.length < 3) RARO.fichar(); if (E.expe.v && E.expe.v.ev) RARO.atajo(1); const l = E.expe.bec.filter(RARO.libre); if (!E.expe.v && l.length) { let d = 0; for (let i = 0; i < 6; i++) if (RARO.destAb(i) && RARO.exito(i, l) > 0.55) d = i; RARO.partir(d, l.slice(0, 3).map(b => b.nom)); } }
  if (RARO.hayFab() && !globalThis.fabOk && E.media && E.din.gt(RARO.costePieza('h') * 6)) { globalThis.fabOk = 1; for (const [i, k, d] of [[1, 'c', 1], [9, 'c', 1], [17, 'm', 0], [18, 'c', 0], [33, 'c', 0], [34, 'c', 0], [35, 'c', 3], [27, 'c', 3], [19, 'm', 0], [21, 'h', 0]]) { if (E.fab.g[i]) RARO.poner(i, 'x'); RARO.poner(i, k, d); } }
  if (RARO.hayGiro() && RARO.esperaGiro() <= 0) { RARO.girar('rpg'); for (let i = 0; i < 80 && E.giro.j; i++) { const j = E.giro.j; RARO.turno(j.triple ? 'humo' : j.yo < 25 && j.cafe ? 'cafe' : j.int === 'escudo' ? 'becario' : 'codigo'); } }
  if (E.mas.fav) { RARO.mimar(E.mas.fav); if ((E.t | 0) % 30 === 0) RARO.comer(E.mas.fav); if ((E.t | 0) % 60 === 0) RARO.pelear(E.mas.fav); } while (E.cro.s) RARO.abrirSobre(); if ((E.t | 0) % 300 === 0) RARO.comprarSobre();
  if (RARO.haySotano()) { if (E.grim.m > 58) RARO.lanzar(RARO.ATAJOS[Math.floor(Math.random() * 6)].id); for (let k = 7; k >= 0; k--) RARO.subir(k); RARO.reestructurar(); if (E.ofi.a.length < RARO.cupo()) RARO.entrenar(RARO.OFICIOS[Math.floor(Math.random() * 8)].id); RARO.pulsarVaca();
    if (RARO.hayUni()) { if (RARO.ascenderU()) RARO.confiar(E.uni.a[0] <= E.uni.a[1] ? 0 : 1, 1); RARO.otroUni(); } if (RARO.hayGatos()) { const G = E.gat; for (const e of ['sol', 'rasca', 'casa', 'desp']) RARO.construir(e); G.of = {}; while (RARO.asigG() < G.n) RARO.mandar(G.rat < RARO.capR() * 0.5 && RARO.netoR() < 1 || RARO.netoR() < -0.4 ? 'caza' : (G.of.caja || 0) <= (G.of.lana || 0) * 2 ? 'caja' : 'lana', 1); } }
  // las rarezas más nuevas, a ritmo de persona
  RARO.verSuc = true; if (E.suc.a && !RARO.SU[E.suc.a.id].quieto && Math.random() < 0.3) RARO.tocaSuc();
  if (RARO.hayCor() && Math.random() < 1 / 240) { const l = RARO.HILOS.filter((h, i) => !E.cor.h[i] && h.every(q => E.ab[q] || ['mudanza', 'dentro', 'chat', 'sombras', 'sucesos'].includes(q))); if (l.length) RARO.unir(l[0][0], l[0][1]); }
  if (RARO.hayMk() && Math.random() < 1 / 60) { RARO.ensenar('la palabra ' + (E.t | 0) + ' es nueva'); RARO.dime(); RARO.votar(1); }
  if (RARO.hayRad() && Math.random() < 1 / 600) { const v = RARO.ESTILOS.find(q => !E.rad.v[q[0]]); if (v) { E.rad.v[v[0]] = 60; m.recalcular(); } }
  if (RARO.hayPes() && Math.random() < 1 / 50) { let a = 3; while (!RARO.aguaAb(a)) a--; const p = RARO.pica(a); RARO.pescado(p.id, Math.random() < 0.7); RARO.subirCana(); }
  if (RARO.hayAsc() && RARO.esperaAsc() <= 0 && Math.random() < 1 / 200) { RARO.bajar(); for (let i = 0; i < 40 && E.asc.v; i++) { RARO.puertaA(i % 3); if (E.asc.v && E.asc.v.vi < 2) RARO.subirA(); else RARO.bajar(); } if (E.asc.v) RARO.subirA(); }
  if (RARO.hayCaz() && Math.random() < 1 / 200) { const d = RARO.datosCz(E.caz.o); const k = Math.round(d.meta * (0.5 + Math.random() * 0.8)); RARO.finCz(E.caz.o, k, k * d.pata); for (const c of RARO.CAZA) RARO.mejorarCz(c[0]); }
  if (RARO.hayTob() && Math.random() < 1 / 25 && RARO.soltarT()) RARO.caeT(Math.floor((Math.random() + Math.random() + Math.random()) / 3 * 7), 8);
  if (RARO.hayExc()) { RARO.iniExc(); if (E.exc.p > 5 && Math.random() < 0.2) { const l = E.exc.t.map((t, i) => t > 0 ? i : -1).filter(i => i >= 0), b = l.filter(i => E.exc.v[i] >= 0); RARO.picar(Math.random() < 0.55 && b.length ? b[0] : l[Math.floor(Math.random() * l.length)]); } RARO.bajarCapa(); if (E.exc.p > 20) RARO.afilar(); }
  if (E.asa.s && Math.random() < 0.15) RARO.arengar(Math.floor(Math.random() * 500), 0);
  if (RARO.hayCri() && Math.random() < 1 / 30) { const l = E.cri.l.slice().sort((a, b) => RARO.sumaG(b) - RARO.sumaG(a)), c = l.find(RARO.cumpleC); if (l.length < 3) RARO.adoptar(); else if (c && l.length > 2) RARO.entregarC(c.k); else if (l.length >= RARO.sitios()) RARO.soltarC(l[l.length - 1].k); if (l.length > 1) RARO.cruzar(l[0].k, l[1].k); }
  if (RARO.haySop() && Math.random() < 0.15) RARO.DEL.soporte.haz(E);
  if (RARO.haySub() && Math.random() < 0.25) RARO.DEL.subasta.haz(E);
  if (RARO.hayPok() && Math.random() < 0.3) RARO.DEL.reunion.haz(E);
  if (RARO.hayPrm() && Math.random() < 0.02) { const l = [], a = RARO.TROZOS.slice(0, RARO.nTrozos()).sort(() => Math.random() - 0.5); for (const t of a) if (RARO.costePrm(l) + t.c <= RARO.tokens()) l.push(t.id); RARO.mandarPrm(l); }
  if (RARO.hayRev() && Math.random() < 0.3) RARO.DEL.reves.haz(E);
  if (RARO.hayFus() && Math.random() < 0.2) RARO.DEL.fusion.haz(E); if (RARO.hayKar() && Math.random() < 0.002) { const i = RARO.CANC.findIndex((c, i) => RARO.estK(i) < 2 && RARO.abK(i)); if (i >= 0) RARO.finK(i, 50 + Math.random() * 45); }
  if (RARO.hayMat() && Math.random() < 0.15) RARO.DEL.matri.haz(E); if (RARO.hayCap() && Math.random() < 0.1) RARO.DEL.captcha.haz(E);
  if (RARO.hayArma() && Math.random() < 0.002 && E.arma.n < 20 && Math.random() < 6 / (6 + E.arma.n)) { E.arma.n++; m.recalcular(); }
  if (RARO.haySil() && Math.random() < 0.0015) { E.sil.n++; if (Math.random() < 5 / (5 + E.sil.max)) E.sil.max++; m.recalcular(); }
  if (RARO.hayTel()) { if (!E.tel.on || Math.random() < 0.002) RARO.zapa(Math.floor(Math.random() * 9)); if (Math.random() < 0.02) RARO.pillaT(); }
  if (RARO.hayAre() && Math.random() < 0.002) { const k = 7 + Math.floor(Math.random() * 9); if (Math.random() < 0.6) E.are.d[k] = 1; E.are.r = Math.min(150, E.are.r + 8); m.recalcular(); }
  if (E.ab.lentes && Math.random() < 0.004) RARO.DEL.lentes.haz();
  if (E.ab.pila && Math.random() < 0.002) RARO.DEL.pila.haz();
  if (E.ab.escala && Math.random() < 0.02) RARO.DEL.escala.haz();
  if (E.ab.uvas && Math.random() < 0.01) RARO.DEL.uvas.haz();
  if (E.ab.impresora && Math.random() < 0.05) RARO.DEL.impresora.haz();
  if (E.ab.calidad && Math.random() < 0.003) RARO.DEL.calidad.haz();
  if (E.ab.reactor && Math.random() < 0.05) RARO.DEL.reactor.haz();
  if (E.ab.novela && Math.random() < 0.02) RARO.DEL.novela.haz();
  if (E.ab.becario && Math.random() < 0.004) RARO.anotaBp(E.bec.n, RARO.nivBp(E.bec.n).so, Math.random() < 0.5);
  if (E.ab.horda && Math.random() < 0.0025) RARO.DEL.horda.haz();
  if (E.ab.fotos && Math.random() < 0.004) RARO.DEL.fotos.haz();
  if (E.ab.hotel && Math.random() < 0.05) RARO.DEL.hotel.haz();
  if (E.ab.fachada && Math.random() < 0.004) RARO.DEL.fachada.haz();
  if (E.ab.dibujo && Math.random() < 0.004) RARO.DEL.dibujo.haz();
  if (E.ab.inver && Math.random() < 0.005) RARO.DEL.inver.haz();
  if (E.ab.pizarra && Math.random() < 0.3) RARO.DEL.pizarra.haz();
  if (E.ab.porteria && Math.random() < 0.15) RARO.DEL.porteria.haz();
  if (E.ab.dia32 && Math.random() < 0.05) { const Q = E.d32; if (Q.fin) RARO.otraDt(); const l = RARO.ACCDT.filter(a => (RARO.porqDt(a) || {}).si), f = l.find(a => a.F && !Q.f.includes(a.F)); RARO.hazDt((f || l[Math.floor(Math.random() * l.length)]).id); }
  if (E.ab.evacua && Math.random() < 0.004 && E.eva.n < 12) { E.eva.e[E.eva.n] = 2; E.eva.n++; m.recalcular(); }
  if (E.ab.contra && Math.random() < 0.02) { RARO.DEL.contra.haz(); }
  if (E.ab.organi && Math.random() < 0.3) { if (!E.org.c.length || E.org.f || !RARO.botOg()) RARO.nuevoOg(); }
  if (E.ab.concurso && Math.random() < 0.2) RARO.DEL.concurso.haz();
  if (E.ab.ajedrez && Math.random() < 0.003 && E.ajd.v < 8) { E.ajd.v++; m.recalcular(); }
  if (E.ab.motin && Math.random() < 0.004 && E.mtn.v < 9) { E.mtn.v++; m.recalcular(); }
  if (E.ab.comic && E.vin.c && !E.vin.g && Math.random() < 0.05) { E.vin.c--; E.vin.n++; if (Math.random() < 0.6) { E.vin.b++; m.recalcular(); } }
  if (E.ab.llamada && Math.random() < 0.004) { const k = Math.min(E.vdc.v, 8); E.vdc.w++; E.vdc.e[k] = 2; if (E.vdc.v < 9) E.vdc.v++; m.recalcular(); }
  if (E.ab.taper && Math.random() < 0.01) { RARO.azarTa(); if (RARO.cierraTa()) { while (RARO.diaTa()); RARO.dejaTa(); } for (const k of ['p', 'z', 'm']) RARO.compraTa(k); }
  if (E.ab.conga && Math.random() < 0.003) { const k = Math.min(E.cga.v, 7); E.cga.w++; E.cga.e[k] = 2; if (E.cga.v < 8) E.cga.v++; m.recalcular(); }
  if (E.ab.hoyo && Math.random() < 0.06 && E.hyo.mx < 199) { E.hyo.mx++; if (E.hyo.mx % 10 === 0) m.recalcular(); }
  if (E.ab.poker && Math.random() < 0.004 && E.pkr.x < 14) { E.pkr.x++; m.recalcular(); }
  if (E.ab.tactica && Math.random() < 0.004 && E.tft.x < 12) { E.tft.x++; m.recalcular(); }
  if (E.ab.cascara) { if (!E.egg.a) RARO.sacaEg(); else RARO.nidoEg(['juego', 'ias', 'raro', 'papeles'][Math.floor(E.t / 35) % 4], 0.25); }
  if (E.ab.cabalgata && RARO.esperaCb() <= 0 && Math.random() < 0.01) RARO.desfilaCb(['El huevo', 'La tele', 'Pinball', 'El armatoste', 'La jefa'].map((n, i) => ({ id: 'z' + i, n, ic: 'huevo', c: i })));
  if (E.ab.bola && Math.random() < 0.003 && E.bln.v < 14) { E.bln.n++; E.bln.e[E.bln.v++] = 1; m.recalcular(); }
  if (E.ab.normas && Math.random() < 0.002 && E.nrm.v < 14) { E.nrm.n++; E.nrm.e[E.nrm.v++] = 9; m.recalcular(); }
  if (E.ab.paquete && Math.random() < 0.002) { E.pqt.n++; E.pqt.w++; m.recalcular(); }
  if (E.ab.vecinas && Math.random() < 0.02) { const a = RARO.multVz(), l = RARO.pisosVz(), id = l[1 + Math.floor(Math.random() * 10)]; if (RARO.subeVz(id, 1) && RARO.multVz() < a) RARO.subeVz(id, -1); }
  if (E.ab.golf && Math.random() < 0.004) for (let i = 0; i < 8; i++) RARO.DEL.golf.haz();
  if (E.ab.cielo && Math.random() < 0.05) RARO.DEL.cielo.haz();
  if (E.ab.tubos && Math.random() < 0.0015) { RARO.dejaTu(); RARO.abreTu(); for (let i = 0; i < 3000 && !RARO.enTu().fin; i++) { if (i % 10 === 0 && Math.random() < 0.93) RARO.guiaTu(); RARO.pasoTu(0.05); } }
  if (E.ab.trastero && Math.random() < 0.05) RARO.DEL.trastero.haz();
  if (E.ab.pinball && Math.random() < 0.0008) { RARO.dejaPb(); RARO.abrePb(); for (let i = 0; i < 2400 && !RARO.enPb().fin; i++) RARO.pasoPb(1 / 30, ...(Math.random() < 0.7 ? RARO.pilotoPb() : [0, 0])); for (let i = 0; i < 4; i++) RARO.subePb(i); }
  if (E.ab.consola && RARO.nDisW() < 10 && Math.random() < 0.01) { RARO.abreW(); const G = ['CD CARTAS', 'LEE AGENDA', 'CD JUEGOS', 'BIT', 'POEMA', 'amor', 'CD RED', 'MODEM', '512 1024 2048', 'MODEM', '84024201215', 'CD IA', 'SI.EXE', '¡Gracias!', 'ADIÓS', 'CD TRABAJO', 'CAJA', '137', 'CD ..', 'DIR TODO', 'CD PAPELERA', 'LEE IDEA', 'BICHO', 'Sí', 'HORA 1987', 'CD CARTAS', 'LEE HOY', 'SIMSALABÍN'], k = E.con.n % G.length; for (const t of G.slice(0, 4 + Math.floor(E.con.n / 3))) RARO.enviaW(t); RARO.cierraW(); }
  if (E.ab.quien && Math.random() < 0.08) RARO.DEL.quien.haz();
  if (E.ab.jefa && RARO.tocaJef()) { RARO.vieneJ(); const b = Math.random() < 0.7; while (RARO.enJef()) RARO.pasoJ(0.5, b); }
  if (RARO.hayRobo() && Math.random() < 0.12) RARO.DEL.robo.haz(E);
  if (RARO.hayLiga() && Math.random() < 0.25) RARO.DEL.liga.haz(E);
  if (RARO.hayCena() && Math.random() < 0.02) RARO.DEL.cena.haz(E);
  if (RARO.hayPasi() && Math.random() < 0.0015) { const p = E.pasi; p.n++; p.car += 5; if (Math.random() < 1 / (1 + p.max)) p.max++; m.recalcular(); }
  if (RARO.hayPais()) { RARO.fundar(); if (Math.random() < 0.3) RARO.DEL.pais.haz(E); if (Math.random() < 0.01) RARO.votaP(Math.floor(Math.random() * 8)); }
  if (RARO.hayDfs() && Math.random() < 0.3) RARO.DEL.defensa.haz(E);
  if (RARO.hayGue() && Math.random() < 0.12) RARO.DEL.guerra.haz(E);
  for (const o of RARO.ofertas()) RARO.comprarPas(o.id);
  if (m.hayJam()) m.terminarJam(6 + Math.floor(Math.random() * 6));
  if (E.ia.propia && Math.random() < 1 / 100) m.ayudar();
  while (m.cobrarObjetivo()); if (E.suceso) m.decidir(0);
  E.lineas.forEach((p, k) => { if (p && Math.random() < .2) { let b = null, v = -1; for (const g of F.gente) if (E.gente[g.id]) { const casa = (g.g && g.g.includes(p.g)) || (g.t && g.t.includes(p.t)), x = m.nivel(g.id) * (casa ? 2 : 1) + (E.asig[k] === g.id ? 1 : 0); if (x > v && (!E.asig.includes(g.id) || E.asig[k] === g.id)) { v = x; b = g.id; } } if (b && E.asig[k] !== b) m.asignar(b, k); } }); if (globos && Math.random() < .3) { m.globo(); globos = 0; }
  for (const c of F.campanas) m.campana(c.id);
  for (const i of F.ias) if (m.reformable(i.id)) m.reformar(i.id, Math.random() < 0.5 ? 0 : 1); if (E.bolsa && E.t % 5 < 1) E.bolsa.forEach((v, q) => { const f = F.valores[q]; if (!v.n && v.p < f.b * 0.75 && v.r >= 0) m.comprarValor(v.id, 10); else if (v.n && v.p > v.c * 1.4 && v.r <= 0) m.venderValor(v.id); });
  for (const u of F.mejoras) if (m.mejVisible(u)) m.comprarMejora(u.id);
  for (const n of F.id.slice().sort((a, b) => a.c - b.c)) if (m.invDisp(n) && !m.investigar(n.id)) break;
  for (let k = 0; k < 30; k++) { const id = m.mejorCompra(); if (!id || !m.comprarIA(id, 1)) break; }
  if (E.t % 600 < 1) hito(E.t, `--- din ${E.din.toExponential(1)} gan ${E.gan.toExponential(1)} €/s ${E.media.toExponential(1)} cps ${m.cps().toExponential(1)} fans ${E.fans.toExponential(1)} juegos ${E.juegos} nota ${E.hist[0] && E.hist[0].nota} slop+${m.slopGanado()} venta×${m.multVenta().toFixed(1)} hueco ${hueco | 0}s`), hueco = 0;
  if (m.chispasGanadas() >= Math.max(1, E.chisT * 0.6)) { const c = m.abrirTapa(); for (let k = 0; k < 3; k++) for (const n of F.chispas) if (m.comprarChispa(n.id)) console.log('            chispa:', n.n); ultSlop = 0; tSlop = m.E.t; continue; }
  const s = m.slopGanado(); // pivota cuando el ritmo de slop deja de mejorar
  if (s > 0 && E.st.pivotes < maxPiv) { const r = s / (edad + 60); if (r > ultSlop) { ultSlop = r; tSlop = E.t; } else if (E.t - tSlop > 90 && s >= Math.max(5, E.slopT * (edad > 1500 ? 0.12 : 0.6))) { hito(E.t, `====== PIVOTE ${E.st.pivotes + 1}: +${s} slop tras ${h(edad)}, gan ${E.gan.toExponential(1)}`); const pw = E.st.pivotes >= 1 && E.st.pivotes % 2 ? F.palabras.slice().sort((a, b) => m.nivelPal(a.id) - m.nivelPal(b.id))[0].id : null; const so = m.ofertaSocios()[Math.floor(Math.random() * 3)]; m.pivotar(pw, so.id); console.log('            socio:', so.n); if (pw) console.log('            palabra', pw); for (let k = 0; k < 3; k++) for (const n of F.slop.slice().sort((a, b) => a.c - b.c)) if (m.comprarSlop(n.id)) console.log('            slop:', n.n); ultSlop = 0; tSlop = m.E.t; ultCompra = m.E.t; } }
}
console.log('retos', m.sumaPal(), 'gente', F.gente.filter(g => m.E.gente[g.id]).map(g => g.n + ' ' + m.nivel(g.id)).join(', '), 'encargos', m.E.st.encargos, 'humo', m.E.st.pelotazos, 'vitrina', Object.values(m.E.vit).reduce((a, b) => a + b, 0), 'trofeos', m.E.trofeos, 'obj', m.E.obj);
console.log('cerraduras', RARO.CERR.map(c => c.n + ' ' + Math.round(Math.min(c.q, c.f(m.E))) + '/' + c.q).join(', '));
console.log('logros', Object.keys(m.E.logros).length, 'combos', Object.keys(m.E.combos).length, 'slop', m.E.slopT);
