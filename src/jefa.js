// Que viene la jefa: hay que tener delante la hoja de cálculo cuando pase
(() => {
  const m = MOTOR, { az } = m.kit, R = RARO, E = () => m.E, J = () => E().jef; let v = null;
  R.VISJ = 11; R.MARJ = 6; R.hayJef = () => E().st.juegos >= 55; R.multJef = () => Math.pow(1.04, Math.min(25, J().n)); R.enJef = () => v; R.tocaJef = () => R.hayJef() && !v && E().t >= J().prox;
  R.vieneJ = () => { if (v || !R.hayJef()) return false; v = { t: 0, f: 'pasos', bien: 1 }; return true; };
  // on: si la hoja está puesta. Devuelve 'entra', 'pilla' o 'cuela' cuando ocurre
  R.pasoJ = (dt, on) => { if (on) { E().sos = Math.max(0, E().sos - dt * 0.5); J().s += dt; } if (!v) return null; v.t += dt; if (v.f === 'pasos') { if (v.t < R.MARJ) return null; if (!on) return fin(0); v.f = 'mira'; return 'entra'; } if (!on) return fin(0); return v.t >= R.VISJ ? fin(1) : null; };
  function fin(b) { v = null; J().prox = E().t + 320 + az() * 260; if (b) { J().n++; J().ra++; J().mr = Math.max(J().mr, J().ra); E().id += Math.max(5, E().mediaId * 45); m.recalcular(); return 'cuela'; } J().ra = 0; J().p++; E().hype = Math.min(100, E().hype + 12); return 'pilla'; }
  m.extra({ nueva: () => (v = null, { jef: { n: 0, p: 0, ra: 0, mr: 0, prox: 0, s: 0 } }), efectos(ap) { if (J().n) ap(['prod', R.multJef()]); } });
})();
