// Solo en la versión de escritorio: copia de seguridad de la partida en disco, F11 y cierre con guardado.
var PUENTE = (function () {
  const CL = 'iaslop'; let ult = '';
  async function antes() { // si el navegador integrado perdió la partida, se recupera del disco
    try { Neutralino.init(); if (!localStorage.getItem(CL)) { const t = await Neutralino.storage.getData(CL); if (t) localStorage.setItem(CL, LZString.compressToUTF16(LZString.decompressFromBase64(t))); } } catch (e) { }
  }
  async function copia() { try { const t = localStorage.getItem(CL); if (t && t !== ult) { ult = t; await Neutralino.storage.setData(CL, LZString.compressToBase64(LZString.decompressFromUTF16(t))); } } catch (e) { } }
  function despues() {
    setInterval(copia, 30000);
    try { Neutralino.events.on('windowClose', async () => { UI.guardar(); await copia(); Neutralino.app.exit(); }); } catch (e) { }
    addEventListener('keydown', async e => { if (e.key !== 'F11') return; e.preventDefault(); const f = await Neutralino.window.isFullScreen(); f ? Neutralino.window.exitFullScreen() : Neutralino.window.setFullScreen(); });
    addEventListener('contextmenu', e => { if (e.target.tagName !== 'TEXTAREA') e.preventDefault(); });
  }
  return { antes, despues };
})();
