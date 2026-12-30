// IA-SLOP · dibujos de 12×12 escritos a mano, cada letra es un color de PAL.
var PAL = { k: '#1b1526', w: '#fff8ec', g: '#a9b4bd', d: '#4d5866', r: '#f2545b', o: '#ff9a3d', y: '#ffdf6b', n: '#56c46a', t: '#22a39f', b: '#3f7fe0', s: '#a5e8ff', p: '#8656d1', l: '#cfb3ff', i: '#ff9cc7', m: '#94593a', c: '#f0b48a', e: '#5e3527', v: '#2f7d4a', x: '#b98363' };
var SPR = (function () {
  const T = {
    // temáticas
    gatos: '............/.o........o./.oo......oo./.oooooooooo./.oooooooooo./.ookoooookoo/.ookoooookoo/.oooooooooo./.owwwiiwwwo./.owwwwwwwwo./..oowwwwoo../............',
    zombis: '............/...eeeeee.../..eennnnnee./..nnnnnnnn../..nwwnnwwn../..nwknnkwn../..nnnnnnnn../..nnrrrrnn../..nnkwkwnn../...nnnnnn.../..bb.nn.bb../..bbbbbbbb..',
    espacio: '............/.....w....../....wsw...../...wwsww..../...wwwww..../...wrwrw..../...wwwww..../..rwwwwwr.../..rwwwwwr.../..r.ooo.r.../.....y....../............',
    oficina: '............/....dddd..../....d..d..../.mmmmmmmmmm./.mmmmmmmmmm./.mmmmyymmmm./.eeeeyyeeee./.mmmmyymmmm./.mmmmmmmmmm./.mmmmmmmmmm./.mmmmmmmmmm./............',
    medieval: '............/.g.g....g.g./.ggg....ggg./.ggg.gg.ggg./.gggggggggg./.gggdggdggg./.gggggggggg./.gggggggggg./.ggggmmgggg./.gggmmmmggg./.gggmmmmggg./............',
    cocina: '............/............/....oooo..../..ooyoooyo../.oyooooooooo/.oooooyoooox/.oooyooooyox/.xoooooooox./..xxoooxxx../.wwwwwwwwwww/..wwwwwwwww./............',
    piratas: '............/...kkkkkk.../..kkwkkwkk../.kkkkwwkkkk./.kkkwkkwkkk./..cccccccc../..ckkccwkc../..ckkcccc.../..ccccxccc../...ckkkkc.../...eeeeee.../....eeee....',
    robots: '.....r....../.....d....../..gggggggg../..gssggssg../..gsbggbsg../..gggggggg../..gkgkgkgg../..gggggggg../....dddd..../.gggggggggg./.g.gyrng.g../.g.gggggg.g.',
    instituto: '............/.....kk...../...kkkkkk.../.kkkkkkkkkk./...kkkkkk..y/...dkkkkd..y/...dddddd..y/............/.rrrrrrrrrr./.rwwwwwwwww./.rrrrrrrrrr./............',
    dinosaurios: '......nnnnn./......nknnnn/......nnnnnn/......nnnn../n....nnnnww./n...nnnnn.../nn.nnnnnnn../nnnnnnnn.n../.nnnnnnn..../..nnnnnn..../...nn.nn..../...nn.nn....',
    magia: '......pp..../.....ppp..../....pppp..../....ppyp..../...pppppp.../...pyyypp.../..pppppppp../pppppppppppp/..ccccccc.../..ckcccck.../...ccrcc..../....ccc.....',
    jubilados: '............/...gggggg.../..gggggggg../.dddddddddd./...cccccc.../..cwkcckwc../..cccxxccc../..cwwwwwwc../...cwrrwc.../....cccc..../..ttttttttt./..ttttttttt.',
    setas: '............/....rrrr..../..rrwwrrrr../.rrrwwrrwwr./.rrrrrrrwwr./rrwwrrrrrrrr/rrwwrrrwwrrr/..wwwwwwww../...wkwwkw.../...wwwwww.../...wwiiww.../....wwww....',
    burocracia: '............/..wwwwwww.../..wdddwww.../..wwwwwwww../..wddddddw../..wwwwwwww../..wdddddw.../..wwwwwrrr../..wddwrrrrr./..wwwwrrrrr./..wwwwwrrr../............',
    palomas: '............/...ggg....../..ggogg...../.yggggg...../...gtg....../...ptpgg..../...ggggggg../...ggdgggggg/....gggggdd./.....ggg..../.....o.o..../....oo.oo...',
    apocalipsis: '............/....oooo..../..ooyyyyoo../.ooyywwyyoo./.oyyyyyyyyo./..oooyyooo../....oyyo..../....oyyo..../...ooyyoo.../..rroyyorr../.rrooooooorr/............',
    // géneros
    plataformas: '............/......rrr.../.....rrrrr../.....cckc.../.....cccc.../....bbbb..../...c.bb.c.../....bbbb..../...e....e.../nnnnnn..yy../mmmmmm..yy../mmmmmm......',
    puzle: '............/....bb....../....bb....../..bbbb.rr.../..bbbb.rrr../..bb...rrr../.......rr.../.yyyy.nnnn../.yyyyynnnn../.yyyyynnnn../.yyyy.nnnn../............',
    shooter: '............/.....r....../...rrrrr..../..r..r..r.../..r..r..r.../.rrrrrrrrr../..r..r..r.../..r..r..r.../...rrrrr..../.....r....../............/............',
    gestion: '............/.........n../........nnn./.......n.n.n/.........n../.w.....bb.../.w..rr.bb.../.w..rr.bb.../.w.yrr.bb.../.wyyrr.bb.../.wwwwwwwww../............',
    rpg: '..........w./.........ww./........wg../.......wg.../......wg..../..y..wg...../...ywg....../...yy......./..m.yy....../.m....y...../m.........../............',
    carreras: '............/............/............/....rrrrr.../...rssrssr../..rrssrssrr./.rrrrrrrrrrr/.yrrrrrrrrrr/..kkrrrrkk../..kgkrrkgk../...k....k.../............',
    terror: '............/....wwww..../...wwwwww.../..wwwwwwww../..wkkwwkkw../..wkkwwkkw../..wwwwwwww../..wwwkkwww../..wwwkkwww../..wwwwwwww../..w.ww.ww.../............',
    granja: '............/.....n.n..../....nnnnn.../......n...../.....ooo..../....ooooo.../....oxooo.../.....ooo..../.....oxo..../......o...../......o...../............',
    lucha: '............/...rrrrrr.../..rrrrrrrr../..rrrrrrrrr./..rrrrrrrrr./.rrirrrrrrr./.rrrrrrrrrr./..rrrrrrrr../...rrrrrr.../...wwwwww.../...wwwwww.../............',
    citas: '............/..rr....rr../.rrrr..rrrr./.rirrrrrrrr./.rirrrrrrrr./.rrrrrrrrrr./..rrrrrrrr../...rrrrrr.../....rrrr..../.....rr...../............/............',
    roguelike: '............/...wwwwww.../..wwwwwwww../..wkkwwkkw../..wkrwwrkw../..wwwkkwww../...wwwwww.../...wkwkww.../............/.w........w./..wwwwwwww../.w........w.',
    incremental: '............/.....yyyyy../....yyoooyy./....yoyyyoy./..yyyyyyyoy./.yyoooyyyoy./.yoyyyoyyoy./.yoyyyoyyyy./.yoyyyoyyy../.yyoooyy..../..yyyyy...../............',
    // IAs
    propia: '............/....kkkk..../...kkkkkk.../...kmmmmk.../...mkmmkm.../.kkkmmmmkkk./kkkkkxxkkkkk/kmmkttttkmmk/mkmmttttmmkm/mmmmyyrrmmmm/ooyyyyrrrrbb/ooyyyyrrrrbb',
    teclado: '...kkkkkk.../..kssssssk../..kswwwwsk../..kssssssk../..ksnnnnsk../..kssssssk../..kwgwgwgk../..kgwgwgwk../..kwgwgwgk../..kgwwwwgk../..kkkggkkk../...kkkkkk...',
    chatbot: '............/.wwwwwwwwww./wwwwwwwwwwww/wwkwwwwwwkww/wwkwwwwwwkww/wwwwwwwwwwww/wwwkwwwwkwww/wwwwkkkkwwww/.wwwwwwwwww./...www....../..ww......../............',
    manos: '..c..c.c..../..c.cc.c.c../..c.cc.c.c../.cc.cccc.c.c/.cc.cccc.c.c/.cccccccccc./cccccccccccc/ccccccccccc./.cccccccccc./..cccccccc../...cccccc.../...bbbbbb...',
    agentes: '............/..k......k../..kkkkkkkk../.kkkkkkkkkk./...ccccc..../..kkkckkk.../...ccccc..../....crc...../..kkwrwkk.../.kkkwrwkkk../.kkkkrkkkk../............',
    granja_ia: '.dddddddddd./.dkkkkkkkkd./.dknkrknkkd./.dddddddddd./.dkkkkkkkkd./.dkbknknkkd./.dddddddddd./.dkkkkkkkkd./.dknknkrkkd./.dddddddddd./.dkkkkkkkkd./.dddddddddd.',
    razonador: '..wwwww...../.wwwwwwww.../.wwwwwwww.../..wwwww...../....w......./............/...iiii...../..iiliilii../..iliiiili../..iiiliiii../...iiliii.../.....ii.....',
    iaia: '...gggg...../..gggggg..../...gggg...../..cccccc..../.kkkcckkk.../.kskkksk..../..cccccc..../..ccrrcc..../..pppppp..../.pppiippp.../.ppiiiipp.../.pppppppp...',
    lunar: '............/....ssss..../..sswwssss../.sswsssssss./.sswsssssss./.sssssdssss./.sssdddssss./gggggdgggggg/gdggggggddgg/gggggdggddgg/.gggggggggg./...gggggg...',
    cerebro: '............/....iiiii.../..iiriiirii./.iiriiririii/.irriirriiri/.iiirriiirri/.iriiirriiii/..irriiirri./...iiiriii../....bb..bb../..bbbbbbbbbb/.bbbbbbbbbb.',
    universos: '............/...pppppp.../..pplllppp../.pplwwwllpp./.plww..wwlp./.plw.ww.wlp./.plw.ww.wlp./.plww..wwlp./.ppllwwwlpp./..ppplllpp../...pppppp.../............',
    singular: '....oooo..../..ookkkkoo../.ookkkkkkoo./.okkkkkkkko./okkkkwwkkkko/yyykkwwkkyyy/.yyyyyyyyyy./okkkkkkkkkko/.okkkkkkkko./.ookkkkkkoo./..ookkkkoo../....oooo....',
    // interfaz
    dinero: '............/...yyyyyy.../..yyoooooy../.yyoyyyyyoy./.yoooooyyoy./.yyoyyyyyoy./.yoooooyyoy./.yyoyyyyyoy./.yyyoooooyy./..yyyyyyyy../...oooooo.../............',
    codigo: '............/............/...n....n.../..n......n../.n...n....n./n...nn.....n/.n..n.....n./..n......n../...n....n.../............/............/............',
    fans: '............/..rrr..rrr../.rrrrrrrrrr./.rrwrrrrrrr./.rrrrrrrrrr./..rrrrrrrr../...rrrrrr.../....rrrr..../.....rr...../............/............/............',
    id: '....gggg..../....w..w..../....w..w..../....w..w..../...w....w.../...wttttw.../..wttttttw../..wtttsttw../.wttsttttttw/.wtttttsttw./..wwwwwwww../............',
    hype: '............/.......o..../......oo..../.....ooo..../....oooo.o../...oooooooo./..oooyyoooo./..ooyyyyooo./..oyywwyyoo./..oyywwyyo../...oywwyo.../....oooo....',
    ojo: '............/............/....wwww..../..wwwbbwww../.wwwbbbbwww./wwwwbkkbwwww/wwwwbkkbwwww/.wwwbbbbwww./..wwwbbwww../....wwww..../............/............',
    bug: '............/..k......k../...k.nn.k.../....nnnn..../.k.nkkkkn.k./..knnnnnnk../...nnnnnn.../.kknnnnnnkk./...nnnnnn.../..k.nnnn.k../.k...nn...k./............',
    mejora: '............/.....nn...../....nnnn..../...nnnnnn.../..nnnnnnnn../.nnnnnnnnnn./....nnnn..../....nnnn..../....nnnn..../....nnnn..../....vvvv..../............',
    megafono: '............/.........rr./.......rrrr./.wwwwrrrrrr./.wwwwrrrrrr./.wwwwrrrrrr./.wwwwrrrrrr./..mm...rrrr./..mm.....rr./..mm......../..mm......../............',
    catalogo: '............/.rrr.bb.yyy./.rrr.bb.yyy./.rwr.bb.yky./.rwr.bw.yky./.rwr.bw.yky./.rrr.bb.yyy./.rrr.bb.yyy./mmmmmmmmmmmm/eeeeeeeeeeee/............/............',
    trofeo: '............/..yyyyyyyy../.y.yyyywy.y./.y.yyyywy.y./..yyyyyyyy../....yyyy..../.....yy...../.....oo...../....oooo..../...mmmmmm.../...mmmmmm.../............',
    carta: '............/............/.wwwwwwwwww./.wdwwwwwwdw./.wwdwwwwdww./.wwwdwwdwww./.wwwwddwwww./.wwwwrrwwww./.wwwwrrwwww./.wwwwwwwwww./............/............',
    slop: '............/.....l....../....llp...../....lpp...../...lpppp..../...lppppp.../..lpwkpwkp../..lpppppppp./.lppppppppp./.lpppkkkppp./pppppppppppp/............',
    ajustes: '............/.....gg...../..gg.gg.gg../..gggggggg../...gg..gg.../.ggg....ggg./.ggg....ggg./...gg..gg.../..gggggggg../..gg.gg.gg../.....gg...../............',
    reloj: '............/...wwwwww.../..wggkgggw../.wgggkggggw./.wgggkggggw./.wgggkkkggw./.wggggggggw./.wggggggggw./..wggggggw../...wwwwww.../............/............',
    estrella: '............/.....yy...../.....yy...../....yyyy..../.yyyyyyyyyy./..yyyyyyyy../...yyyyyy.../...yyyyyy.../..yyy..yyy../..yy....yy../............/............',
    gente: '............/...kk..mm.../..kkkkmmmm../..kcckmccm../..cccccccc../...cc..cc.../..bbbbrrrr../.bbbbbbrrrr./.bbbbbbrrrr./.bbbbbbrrrr./.bb.bbrr.rr./............',
    chispa: '............/.....yy...../.....yy...../..y..yy..y../...y.yy.y.../....wwww..../.yyywwwwyyy./.yyywwwwyyy./....wwww..../...y.yy.y.../..y..yy..y../.....yy.....',
    diana: '............/...rrrrrr.../..rwwwwwwr../.rwwrrrrwwr./.rwrwwwwrwr./.rwrwrrwrwr./.rwrwrrwrwr./.rwrwwwwrwr./.rwwrrrrwwr./..rwwwwwwr../...rrrrrr.../............',
    candado: '............/....gggg..../...g....g.../...g....g.../..oooooooo../..oooooooo../..oookkooo../..oookkooo../..oooooooo../..oooooooo../............/............',
    globo: '....rrrr..../..rrrwrrrr../..rrwrrrrr../..yyyyyyyy../..rrrrrrrr../..rrrrrrrr../...rrrrrr.../...d.rr.d.../....d..d..../....mmmm..../....mmmm..../............'
  };
  
  // caras de 12×12 a partir de piel, pelo, ropa, peinado y extra
  function cara([piel, pelo, ropa, peinado, extra]) {
    const g = Array.from({ length: 12 }, () => Array(12).fill('.')), r = (c, x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (g[j]) g[j][i] = c; };
    const som = { c: 'x', x: 'm', m: 'e' }[piel] || 'e';
    if (peinado === 'largo') r(pelo, 2, 2, 8, 8); if (peinado === 'trenza') { r(pelo, 2, 2, 8, 5); r(pelo, 9, 6, 2, 5); }
    r(piel, 3, 2, 6, 7); r(som, 3, 8, 6, 1); r(piel, 4, 8, 4, 1); r(som, 5, 9, 2, 1); r(ropa, 2, 10, 8, 2); r(piel, 5, 10, 2, 1);
    r(pelo, 3, 1, 6, 2); r(pelo, 2, 2, 1, 3); r(pelo, 9, 2, 1, 3); r(pelo, 3, 3, peinado === 'corto' ? 3 : 2, 1);
    if (peinado === 'mono') { r(pelo, 4, 0, 4, 2); } if (peinado === 'largo') { r(pelo, 2, 2, 1, 8); r(pelo, 9, 2, 1, 8); } if (peinado === 'gorra') { r(ropa, 2, 1, 8, 2); r(ropa, 1, 3, 6, 1); r('w', 5, 1, 2, 1); }
    r('k', 4, 5, 1, 2); r('k', 7, 5, 1, 2); r(som, 5, 7, 2, 1);
    if (extra === 'gafas') { r('w', 3, 5, 2, 2); r('w', 7, 5, 2, 2); r('k', 4, 5, 1, 1); r('k', 7, 5, 1, 1); r('k', 5, 5, 2, 1); } if (extra === 'barba') { r(pelo, 3, 7, 6, 2); r('w', 5, 7, 2, 1); } if (extra === 'acne') { r('r', 3, 7, 1, 1); r('r', 8, 6, 1, 1); }
    return g.map(l => l.join('')).join('/');
  }
  for (const p of DATOS.gente) if (p.cara) T['cara_' + p.id] = cara(p.cara);
  const persona = p => p.sprite || 'cara_' + p.id;
  const cache = {};
  // lienzo de 14×14: el dibujo más un borde oscuro automático
  function lienzo(id, borde) {
    const k = id + (borde || ''); if (cache[k]) return cache[k];
    const c = document.createElement('canvas'); c.width = c.height = 14; const x = c.getContext('2d'), f = (T[id] || T.bug).split('/');
    const p = (i, j) => { const ch = f[j] && f[j][i]; return ch && ch !== '.' ? ch : null; };
    if (borde !== '') for (let j = -1; j < 13; j++) for (let i = -1; i < 13; i++) if (!p(i, j) && (p(i - 1, j) || p(i + 1, j) || p(i, j - 1) || p(i, j + 1))) { x.fillStyle = borde || PAL.k; x.fillRect(i + 1, j + 1, 1, 1); }
    for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const ch = p(i, j); if (ch) { x.fillStyle = PAL[ch]; x.fillRect(i + 1, j + 1, 1, 1); } }
    return cache[k] = c;
  }
  const urls = {};
  const url = id => urls[id] || (urls[id] = lienzo(id).toDataURL());
  const img = (id, t, cl) => `<i class="px ${cl || ''}" style="width:${t || 28}px;height:${t || 28}px;background-image:url(${url(id)})"></i>`;
  // Los géneros 'granja' y la IA 'granja' comparten id: la IA usa granja_ia
  const ia = id => id === 'granja' ? 'granja_ia' : id;
  return { T, lienzo, url, img, ia, persona };
})();

// Letra diminuta de 3×5 para los carteles del edificio
var LETRA = (function () {

  const G = { A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247', 0: '75557', 1: '26227', 2: '61247', 3: '61216', 4: '55711', 5: '74616', 6: '34757', 7: '71122', 8: '75757', 9: '75716', '.': '00002', ':': '02020', '-': '00700', '!': '22202', '?': '61202', '+': '02720', '%': '51245', '™': '72000', '=': '07070', '¡': '20222', '¿': '20347', ',': '00024', 'Ñ': '70755', ' ': '00000', "'": '22000', '/': '11244', '€': '34643' };
  function poner(x, t, X, Y, col) {
    x.fillStyle = col; t = t.toUpperCase().normalize('NFD').replace(/[\u0300-\u0302\u0308]/g, '').normalize('NFC');
    for (const c of t) { const g = G[c]; if (g) for (let j = 0; j < 5; j++) { const b = +g[j]; if (b & 4) x.fillRect(X, Y + j, 1, 1); if (b & 2) x.fillRect(X + 1, Y + j, 1, 1); if (b & 1) x.fillRect(X + 2, Y + j, 1, 1); } X += 4; }
  }
  return { poner, ancho: t => t.length * 4 - 1 };
})();

// Portadas de los juegos: 40×40, siempre la misma para la misma semilla
var PORTADA = (function () {
  const FON = { gatos: ['#ffd9a0', '#f28f79'], zombis: ['#39513f', '#16271f'], espacio: ['#2a2158', '#0f0d2b'], oficina: ['#cfd8c9', '#8fa79a'], medieval: ['#9fd3ee', '#6fa55e'], cocina: ['#fff0b8', '#f7b955'], piratas: ['#7ad6e0', '#1d7f9c'], robots: ['#ffcf70', '#c4573a'], instituto: ['#bfe3a3', '#5f9c6a'], dinosaurios: ['#ffb36b', '#b8433f'], magia: ['#5b2f7a', '#27123f'], jubilados: ['#c9ecff', '#87c5a0'], setas: ['#d6f59a', '#47a05b'], burocracia: ['#d8d2c4', '#9a8f7f'], palomas: ['#bfe9f5', '#8ea9b8'], apocalipsis: ['#ff8e4f', '#5d1f2e'] };
  const cache = {};
  const az = s => () => { s = (s * 16807) % 2147483647; return (s & 0xfffffff) / 0x10000000; };
  function lienzo(j) {
    const k = j.g + j.t + j.sem; if (cache[k]) return cache[k];
    const c = document.createElement('canvas'); c.width = c.height = 40; const x = c.getContext('2d', { alpha: true }), r = az((j.sem % 2147483646) + 1), [a, b] = FON[j.t];
    x.imageSmoothingEnabled = false; x.fillStyle = a; x.fillRect(0, 0, 40, 40); x.fillStyle = b;
    const est = Math.floor(r() * 4);
    for (let y = 0; y < 40; y++) for (let i = 0; i < 40; i++) {
      let v; if (est === 0) v = y / 40; else if (est === 1) v = (Math.floor(Math.atan2(y - 20, i - 20) / 0.3927) & 1) ? 0.9 : 0.1; else if (est === 2) v = Math.hypot(i - 20, y - 20) / 26; else v = ((i + y) >> 3) & 1 ? 0.85 : 0.15;
      if (v > (((i & 1) * 2 + (y & 1) * 3) % 4 + 0.5) / 4) x.fillRect(i, y, 1, 1);
    }
    const esp = r() < 0.5; x.save(); if (esp) { x.translate(40, 0); x.scale(-1, 1); }
    x.drawImage(SPR.lienzo(j.t), 6, 2, 28, 28); x.restore();
    x.fillStyle = PAL.k; x.fillRect(0, 31, 40, 9); x.fillStyle = ['#ffdf6b', '#ff9cc7', '#a5e8ff', '#fff8ec', '#56c46a'][Math.floor(r() * 5)];
    const L = 3 + Math.floor(r() * 3); let X = 3; for (let i = 0; i < L && X < 24; i++) { const w = 2 + Math.floor(r() * 5); x.fillRect(X, 34, w, 3); X += w + 1; }
    x.drawImage(SPR.lienzo(j.g), 25, 25);
    const ks = Object.keys(cache); if (ks.length > 150) delete cache[ks[0]];
    return cache[k] = c;
  }
  const url = j => { const c = lienzo(j); return c._u || (c._u = c.toDataURL()); };
  return { lienzo, url, img: (j, t) => `<i class="px portada" style="width:${t}px;height:${t}px;background-image:url(${url(j)})"></i>` };
})();
