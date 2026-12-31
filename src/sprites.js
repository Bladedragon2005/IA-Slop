// IA-SLOP · dibujos de 12×12 escritos a mano, cada letra es un color de PAL.
var PAL = { k: '#1b1526', w: '#fff8ec', g: '#a9b4bd', d: '#4d5866', r: '#f2545b', o: '#ff9a3d', y: '#ffdf6b', n: '#56c46a', t: '#22a39f', b: '#3f7fe0', s: '#a5e8ff', p: '#8656d1', l: '#cfb3ff', i: '#ff9cc7', m: '#94593a', c: '#f0b48a', e: '#5e3527', v: '#2f7d4a', x: '#b98363' };
var SPR = (function () {
  const T = {
    copa0: '............/.emmmmmmme../exmmmmmmmke./e.xmmmmmm.e./.exmmmmmme../..xmmmmm..../...xmmm...../....mm....../....mm....../..kkkkkk..../..keeeek..../............',
    copa1: '............/.dgggggggd../dwgggggggkd./d.wgggggg.d./.dwggggggd../..wggggg..../...wggg...../....gg....../....gg....../..kkkkkk..../..kddddk..../............',
    copa2: '............/.oyyyyyyyo../owyyyyyyyko./o.wyyyyyy.o./.owyyyyyyo../..wyyyyy..../...wyyy...../....yy....../....yy....../..kkkkkk..../..kooook..../............',
    copa3: '............/.mxxxxxxxm../mcxxxxxxxkm./m.cxxxxxx.m./.mcxxxxxxm../..cxxxxx..../...cxxx...../....xx....../....xx....../..kkkkkk..../..kmmmmk..../............',
    lentes: '............/............/kkk......kkk/k..........k/krrrr..tttts/krwrrkkttwtt/krrrrkkttttk/krrrr..ttttk/............/............/............/............',
    bicho0: '..k......k../...k....k.../..nnnnnnnn../.nnknnnnknn./nnnknnnnknnn/nnnnnnnnnnnn/n.nnnnnnnn.n/n.n......n.n/...nn..nn.../............/............/............',
    bicho1: '...yy.yy..../..ywwywwy.../.ywwwwwwwy../..ykwwkwy.../.rwrwrwrwr../.rwrwrwrwr../..rwrwrwr.../..rwrwrwr.../..rwrwrwr.../...rwrwr..../..kk...kk.../............',
    bicho2: '.....r....../....rr..r.../...rrr.rr.../..rroorrrr../.rrooyyorrr./.rooyyyyoor./.royykykyor./.royyyyyyor./.rooykkyoor./..rooyyoor../...rrrrrr.../............',
    bicho3: '...wwwwww.../..wwwwwwww../..wkkwwkkw../..wkkwwkkw../..wwwkkwww../...wwwwww.../...wkwkwk.../....wwww..../..w.wwww.w../...wwwwww.../....w..w..../...ww..ww...',
    bicho4: '............/....nnn...../....nknk..../....nnnn..../....nnn...../............/....nnn...../....nnnn..../.....nnn..../.....nn...../....nn....../...n........',
    bicho5: '.ss......ss./sssss..sssss/ssssskksssss/.sssskkssss./..rrkkkkrr../..rrkkkkrr../...kkkkkk.../..k.kkkk.k../.k..kkkk..k./...k.kk.k.../..k......k../............',
    bicho6: '..gggggggg../.gssssssswg./.gsskkkkswg./.gskccccksg./.gskckckksg./.gskccccksg./.gsskrrkssg./.gsskkkkssg./.gskbbbbksg./.gkbbbbbbkg./..gggggggg../....gggg....',
    bicho7: '...kkkkkk.../..kddddddk../..kwwwwwwk../..wkkwwkkw../..wrkwwkrw../..wwwwwwww../..wkwkwkwk../...wwwwww.../..kkkrrkkk../.kkkkrrkkkk./.kkkkrrkkkk./.kkkkkkkkkk.',
    pilas: '...ggggggg../...gdndydg../...ggggggg../..ggggggg.../..gdydndg.../..ggggggg.../...ggggggg../...gdndndg../...ggggggg../.kkkkkkkkkk./.mmmmmmmmmm./.mmmmmmmmmm.',
    avion: '............/............/w.........../ww........../www.....ww../wwwwwwwwwsw./rwwwwwwwwwww/.rrwwwwwwww./....ggg...../...ggg....../..ggg......./............',
    antena: '.ggggg....../..ggggg...r./...ggggg.g../....ggggg.../.....gggg.../......gggg../.....g..gg../.....gg...../.....gg...../....gggg..../...gg..gg.../..kkkkkkkk..',
    telesc: '..........yy/........yyyy/......mmyyy./....mmmmyy../..ddmmmm..../.ssdmm....../.sssd......./..sdkk....../....kkk...../...k.k.k..../..k..k..k.../.k...k...k..',
    uva1: '.....m....../....mmnn..../...nnnnnn.../..nnnnnnnn../.nnwnnnnnnn./.nwwnnnnnnnv/.nwnnnnnnnnv/.nnnnnnnnnvv/.nnnnnnnnnvv/..nnnnnnvvv./...nnnnvvv../.....vvv....',
    uva2: '.....m....../....mmnn..../...yyynnn.../..yyyyyyyy../.yywyyyyyyy./.ywwyyyyyyyo/.ywyyyyyyyyo/.yyyyyyyyyoo/.yyyyyyyyyoo/..yyyyyyooo./...yyyyooo../.....ooo....',
    uva3: '.....m....../....mmnn..../...pppnnn.../..pppppppp../.pplppppppp./.pllpppppppk/.plppppppppk/.pppppppppkk/.pppppppppkk/..ppppppkkk./...ppppkkk../.....kkk....',
    aceit: '............/....vvvv..../...vvvvvv.../..vvyyvvvv../.vvyvvvvvvv./.vvvvvvvvrr./.vvvvvvvrrr./.vvvvvvvvrr./.vvvvvvvvvv./..vvvvvvvv../...vvvvvv.../....vvvv....',
    canica: '............/....ssss..../...sswwss.../..sswbbsss../.sswbbtssss./.ssbbtyysss./.ssbtyyrsss./.sssyyrrwss./.ssssrrwsss./..ssssssss../...ssssss.../....ssss....',
    uvaia: '...m.m.m..../....mmm.nn../...nnnnnnn../.nnnwwnnnnn./.nnwknnnwwn./.nnnnnnnkwn./nnnnnnnnnnnn/.nnniiiinnn./.nnniiiinnv./.nnnnnnnnvv./..nnnnnnvv../....n..n....',
    ojouv: '............/....wwww..../..wwwwwwww../.wwwrwwwwww./.wwwwbbbwww./.wwwbbkbbww./.rwwbkkkbww./.wwwbbkbbww./.wwwwbbbwwr./..wwwwwwww../...gwwwwg.../....gggg....',
    impre: '...wwwwww.../...wggggw.../...wwwwww.../kkkkkkkkkkkk/kggggggggggk/kgddddddggnk/kggggggggrgk/kggggggggggk/kkkkkkkkkkkk/..wwwwwwww../..wbbbbwww../..wwwwwwww..',
    aguab: '....yyyy..../.....yy...../....ssss..../...ssssss.../..ssbyybss../..ssyyyyss../..ssbyybss../..ssbyybss../..ssbbbbss../..ssbbbbss../...ssssss.../............',
    mantai: '............/.rrrrrrrrrr./.ryrryrryrr./.rrrrrrrrrr./.rwwwwwwwwr./.rrrrrrrrrr./.ryrryrryrr./.rrrrrrrrrr./.rwwwwwwwwr./.rrrrrrrrrr./.y.y.y.y.y../............',
    croqu: '............/......mmmm../....mmccccm./...mccocccm./..mccccccom./.mcoccccccm./.mccccoccm../.mccccccm.../.mcocccm..../..mmmmm...../............/............',
    prueb: '............/kkkkkkkkkkkk/kttttttttttk/ktwwwwwwwwtk/ktwwwwwwnwtk/ktwwwwwnnwtk/ktwnwwnnwwtk/ktwnnnnwwwtk/ktwwnnwwwwtk/kttttttttttk/kkkkkkkkkkkk/...kkkkkk...',
    reacaf: '..w...w...../...w...w..../..w...w...../kkkkkkkkkkk./krrrrrrrrrkk/krryyyyyrrkk/krrykykyrrk./krryykyyrrkk/krrykykyrrkk/krryyyyyrrk./krrrrrrrrrk./kkkkkkkkkkk.',
    basura2: '....dddd..../..dddddddd../.kkkkkkkkkk./............/.gggggggggg./.gdggdggdgg./.gdggdggdgg./.gdggdggdgg./.gdggdggdgg./.gdggdggdgg./.gggggggggg./..gggggggg..',
    telen: 'rr........rr/.rr......rr./mmmmmmmmmmmm/mppppppppppm/mppwwppwwppm/mpwwwwwwwwpm/mpwrrwwrrwpm/mppwwwwwwppm/mpppwwwwpppm/mppppwwppppm/mmmmmmmmmmmm/.mm......mm.',
    becap: 'kkkkkkkkkkkk/kbbbbbbbbbbk/kbbbbwwbbbbk/kbbbwwwwbbbk/kbbwwwwwwbbk/kbbbbwwbbbbk/kbbbbwwbbbbk/kkkkkkkkkkkk/krrrrkkggggk/krwwrkkgwggk/krrrrkkgwwgk/kkkkkkkkkkkk',
    grapah: '............/............/..rrrrrrrr../.rrrrrrrrrr./.rwrrrrrrrr./..rrrrrrrdd./..gg.....dd./...gg....dd./....ggggddd./.dddddddddd./.kkkkkkkkkk./............',
    teclh: '............/............/kkkkkkkkkkkk/kggggggggggk/kwgwgwgwgwgk/kggggggggggk/kgwgwgwgwgwk/kggggggggggk/kwgwwwwwwgwk/kggggggggggk/kkkkkkkkkkkk/............',
    wifih: '............/..ssssssss../.ss......ss./ss..ssss..ss/...ss..ss.../..ss.ss.ss../....ssss..../....s..s..../.....rr...../.....rr...../............/.....rr.....',
    zapah: '............/............/.rrr......../.rrrr......./.rrrrw....../.rrrrrw...../.rrrrrrwr.../.rrrrrrrrrr./.rrrrrrrrrrr/wwwwwwwwwwww/.w.ww.ww.ww./............',
    imanh: '............/..rrr..rrr../.rrrr..rrrr./.rrr....rrr./.rrr....rrr./.rrr....rrr./.rrr....rrr./.rrrrrrrrrr./..rrrrrrrr../...rrrrrr.../............/............',
    hordai: 'wwwwww....../wggggwyyyyyy/wwggwwyooooy/wwwwwwykyyky/......yyyyyy/...kkk....../...kck.nnnn./...ttt.nknkn/...ttt.nnnnn/wwwk.k.n.n.n/wrrrrrr...../wwwwww......',
    fotor: 'wwwwwwwwww../wgggggggggw./wgwwwwwwwgww/wgwkkwwkwgww/wgwkkkkkwgww/wgwwkwkkwgww/wgwkkkwwwgww/wgwwkwkwwgww/wgwwwwwwwgww/wgggggggggww/.wwwwwwwwwww/..wwwwwwwwww',
    hotelb: '............/.kkkkkkkkkk./.krwrwrwrwk./.kkkkkkkkkk./.kpypypypyk./.kppppppppk./.kpypypypyk./.kppppppppk./.kpypmmpypk./.kpppmmpppk./.kpppmmpppk./kkkkkkkkkkkk',
    gemel: '............/.k...k....../..k.k..k..k./.vvvvv..kk../vwvwvv.nnnn./vkvkvvnwnwnn/vvvvvvnknknn/.vvvv.nnnnnn/.k..k..nnnn./k....k.k..k./......k....k/............',
    fachi: 'ss..yyyy..ss/ss.yyyyyy.ss/ss.ckckcc.ss/so.cccccc.os/s.o.oooo.o.s/s..oooooo..s/s..oooooo..s/gggg.kk.gggg/ggggkk..gggg/dddd....dddd/ss.ss..ss.ss/ss.ss..ss.ss',
    paletd: '.........oo./........omm./..xxxx.omm../.xxxxxxmm.../xxrrxxmmxx../xxrrxmmxxxx./xxxxwwxxbbx./xyyxwxxxbbx./xyyxxxxxxxx./.xxxnnxx..../..xxnnxx..../....xxx.....',
    firmai: '.wwwwwwwww../.wddddddww../.wwwwwwwww../.wdddddwww../.wwwwwwwwwo./.wddddwwoo../.wwwwwwoyy../.wbwbwoyy.../.wwbwbkwww../.wwwwwwwww../.wwwwrrwww../......rr....',
    ponen: '....eeee..../...eeeeee.../...xxxxxe.../...kxxkxe.../...xxxxx..../....xxxx..../..rrrrrrr.../xxrrwrrrrr../..rrrrrrrx../...rrrrr.x../...rrrrr..../...bb.bb....',
    iv_ahorra: '....eeee..../...eeeeee.../...eccccc.../...ckcckc.../...cccccc.../....crrc..../..ttttttt.../.ttttttttiii/.ttttttiiiki/.ctttttiiiii/..ttttt.i.i./..bb.bb.....',
    iv_angel: '...yyyyyy.../............/....oooo..../...oooooo.../...ckcckc.../ww..cccc..ww/www.crrc.www/wwwwwwwwwwww/.wwwwbwwwww./..wwwbwwww../..wwwwwwww../...wwwwww...',
    iv_influ: '...rrrrrr.../..rrrrrrrrr./...xccccx.../...ckcckc.../...cwwwwc.../....cccc..../..dddddddd../.dddyddddddd/.cddydddd.cg/.c.ddddd..gs/...ddddd..gs/...bb.bb....',
    iv_primo: '....mmmm..../...mmmmmm.../..mxxxxxxm../..mkkxkkxm../..mxxxxxxm../..m.xwwx.m../..oooyyooo../.ooyooyoooo./.xoooooyoox./.xoyooooo.x./..ooooooo.../..bb..bb....',
    iv_tibu: '.....dd...../....ddd...../..ddddddd.../.ddwddddddd./dddkddddddd./wwwwwwddddd./wkwkwwwdddd./.wwwwwwddd../..bbwrwbbb../.bbbbrbbbbb./.bbbbrbbbbb./.bbbbbbbbbb.',
    iv_buitre: '....pppp..../...pppppp.../..ppkppp..../.yyppppp..../yy.ppp....../...ppp....../..wwwwww..../.ddwwwwdd.../ddddrdddddd./dddddrdddddd/.ddddddddddd/..dd.dd.ddd.',
    iv_audit: '....eeee..../...eeeeee.../...ecccce.../...kwkkwk.../...cccccc.../....crcc..../..bbbwwbbb../.bbbbwwbbbb./.bbbbrbbwwww/.cbbbbbbwddw/..bbbbbbwddw/..dd.dd.wwww',
    iv_cunao: '....cccc..../...cccccc.../..mccccccm../..mckcckcm../...cccccc.../...mmmmmmyyy/....cccc..../..nnnnnnnn../.nnnnnnnnnn./.cnwnnwnnnc./..nnnnnnnn../..ee..ee....',
    iv_comite: 'mmmmyyyyeeee/mccmyxxyecce/kcckkxxkkcck/.cc..xx..cc./rrrrbbbbpppp/rwwrbwwbpwwp/rrrrbbbbpppp/rrrrbbbbpppp/mmmmmmmmmmmm/xxxxxxxxxxxx/mm........mm/mm........mm',
    iv_unicor: '.y........../.yy........./..yyww.ii.../..wwwwwiii../.wwkwwwwii../wwwwwwwwii../wpwwwwwwii../.www.wwwwi../....vvwwvv../...vvvrvvvv./..vvvvrvvvv./..vvvvvvvvv.',
    iv_cumpl: '...kkkkkk.../...dddddd.../..dggggggd../..dgrggrgd../..dggggggd../...dkkkkd.../..dddwwddd../.ddddrwdddd./.dddddrdddd./mmddddddd.g./rrr.dddd..../...dd.dd....',
    iv_capit: '..pppppppp../.pppppppppp./pppyyyyyyppp/...ggggggg../...gccccg.../...ckcckc.../...ccrrcc.../..wwwwwwww../.pppppppppp./.ppypppyppp./cppppppppppc/.pppppppppp.',
    iv_drago: '..y...y...../..yn.nn...../.nnnnnn...../nnknnnkn..../nnnnnnnn..../nrrrrrnnn.../.wnwnwnnn.o./..nnnnnnnoo./.yyyynnnnooo/yywyyynnn.oo/yyyyyynnnn../.yyyynnnnnn.',
    iv_madre: '...mmmmmm.../..mmmmmmmm../..mccccccm../..mkccckcm../..mccrrccm../....cccc..../..ttwwwwtt../.tttwwwwttt./.cttwiiwttc./..ttwwwwtt.b/..ttwwwwttbb/..ii....ii..',
    pizar: 'xxxxxxxxxxxx/xvvvvvvvvvvx/xvwvvvyyvvvx/xvwwvyvvyvvx/xvwvvyvvyvvx/xvvvvvyyvvvx/xviiivvwwwvx/xvivivvvvwvx/xviiivvwwwvx/xvvvvvvvvvvx/xxxxxxxxxxxx/.x..wwo...x.',
    gorrap: '............/....bbbb..../..bbbbbbbb../.bbbbyybbbb./.bbbyyyybbb./.bbbbyybbbb./..bbbbbbbb../..dddddddd../.kkkkkkkkkk./kkkkkkkkkkkk/..kkkkkkkk../............',
    hojad: '..g......g../.rrrrrrrrrr./.rrgrrrrgrr./.rrrrrrrrrr./.wwwwwwwwww./.wkkkwkkkww./.wwwkwwwkww./.wwkkwwkkww./.wwwkwkwwww./.wkkkwkkkww./.wwwwwwwggw./.wwwwwwwgg..',
    salida: 'vvvvvvvvvvvv/vnnnnnnnnnnv/vnwwnnnnnnnv/vnwwnnnwwwnv/vnnwwwnwnwnv/vnwnwwnwnwnv/vnnnwwnwnwnv/vnnwnnwwnwnv/vnwnnnnwnwnv/vnnnnnnwwwnv/vnnnnnnnnnnv/vvvvvvvvvvvv',
    candap: '....gggg..../...g....g.../...g....g.../.yyyyyyyyyy./.yyyyyyyyyy./.yykkkkkkyy./.yykwkwkkyy./.yykkkkkkyy./.yyyyyyyyyy./.oyyyyyyyyo./.oooooooooo./............',
    orgai: '....rrrr..../....rrrr..../.....kk...../..kkkkkkkk../..k..kk..k../.bbb.bb.nnn./.bbb.bb.nnn./..k..kk..k../..k..kk..k../.yy.yyyy.yy./.yy.yyyy.yy./............',
    microo: '......gggg../.....gdgdgg./.....dgdgdg./.....gdgdgg./.....dgdgdg./....rrgggg../...krr....../..kkk......./.kkk......../.kk........./............/............',
    caballx: '....w..w..../...wwwwww.../..wwkwwwww../.wwwwwwwwww./wwwwwwwwww../wkwwwwwwww../.www.wwwww../....wwwwww../...wwwwww.../..ggggggggg./..wwwwwwwww./.ggggggggggg',
    punterm: 'rr........../rwr........./rwwr......../rwwwr...y.../rwwwwr..yy../rwwwwwryyyy./rwwwwwwryy../rwwwrrrry.../rwrwwr....../rr.rwwr...../....rwwr..../.....rr.....',
    comicv: 'kkkkkkkkkkkk/kyyyyykbbbbk/kyddyykbwwbk/kyddyykbwwbk/kyyyyykbbbbk/kkkkkkkkkkkk/krrrkppppppk/krwrkpkppkpk/krrrkppppppk/krwrkpkkkkpk/krrrkppppppk/kkkkkkkkkkkk',
    camw: '..kkkkkkkk../.kggggggggk./kggkkkkkkggk/kgkbbbbbbkgk/kgkbwwbbbkgk/kgkbwwbkbkgk/kgkbbbbbbkgk/kggkkkkkkggk/.kggggggrgk./..kkkkkkkk../....kggk..../..kggggggk..',
    taperv: '............/.kkkkkkkkkk./kbbbbbbbbbbk/kwbbbbbbbbbk/.kkkkkkkkkk./.kwnnynnnwk./.kwnynnnnwk./.kwnnnnynwk./.kwwnnnnwwk./.kwwwwwwwwk./..kkkkkkkk../............',
    gorrox: '......ww..../......ww..../.....rry..../.....yrr..../....rrryr.../....ryrrr.../...rrrrryr../...yrrryrr../..rrryrrrrr./.wwwwwwwwwww/.wwwwwwwwwww/............',
    nubem: '............/............/....wwww..../..wwwwwwww../.wwiiwwwwww./wwwiiwwwwwww/wwwwwwwwwwww/iwwwwwwwwwwi/.iiiiiiiiii./............/............/............',
    cartav: '............/...kkkkkkkk./...kwwwwwwk./.kkkkkkkkwk./.kwwwwwwkwk./.kwrrwwwkwk./.kwrrwggkwk./.kwwwwwwkwk./.kwggggwkkk./.kwwwwwwk.../.kkkkkkkk.../............',
    eg_tecla: '............/..kkkkkkkk../.kwwwwwwwwk./.kwkwwwwkwk./.kwkwwwwkwk./.kwwwkkwwwk./.kwwwwwwwwk./.kddddddddk./..kkkkkkkk../...k....k.../...o....o.../..oo...oo...',
    eg_coma: '....kkkk..../...kyyyyk.../...kwyywk.../...kkyykk.../....kkkk..../............/....kkkk..../...kyyyyk.../...kyyyyk.../....kkyyk.../...o.kyk.o../..oo.kk.oo..',
    eg_cajita: '..kkkkkkkk../.kbbbbbbbbk./.kbwwwwwwbk./.kbwkwwkwbk./.kbwkwwkwbk./.kbwwwwwwbk./.kbwkkkkwbk./.krrrrrrrrk./.kbbyybbbbk./..kkkkkkkk../...o....o.../..oo...oo...',
    eg_bugi: '...kkkkkk.../...kkkkkk.../...krrrrk.../.kkkkkkkkkk./...kvvvvk.../..kvwkvwkvk./..kvwkvwkvk./k.kvvvvvvk.k/.kkvvvkkvkk./...kvvvvk.../...k....k.../..kk...kk...',
    eg_roboti: '.....rr...../.....kk...../..kkkkkkkk../..kddddddk../..kdikkidk../..kdiddidk../..kddkkddk../.kwkwwkwwwk./.kwwwwwwwwk./..kwwwwwwk../...kkkkkk.../...oo..oo...',
    eg_manita: '..k.kk.k..../.kskssksk.../.ksksskskk../.kskssksksk./.ksssssssskk/.ksksskssksk/.ksksskssssk/.ksssssssk../.kssskkssk../..kssssssk../...kkkkkk.../...oo..oo...',
    eg_ojete: '............/...kkkkkk.../..kwwwwwwk../.kwwwwwwwwk./.kwwwiiwwwk./.kwwikkiwwk./.kwwikkiwwk./.kwwwiiwwwk./..kwwwwrwk../...kkkkkk.../...o....o.../..oo...oo...',
    eg_pulpo: '...kkkkkk.../..kvvvvvvk../.kvvvvvvvvk./.kvwkvvwkvk./.kvwkvvwkvk./.kvvvvvvvvk./.kvvvkkvvvk./..kvvvvvvk../.kvkvkkvkvk./kvkkvkkvkkvk/kvkkvkkvkkvk/.k..k..k..k.',
    eg_grapi: '............/.kkkkkkkkk../krrrrrrrrrk./krwkrrwkrrrk/krwkrrwkrrrk/krrrrrrrrrrk/.kkkkkkkkrrk/.w.w.w.wkrrk/.kkkkkkkkrrk/kddddddddddk/.kkkkkkkkkk./..o.....o...',
    eg_tique: '..k.kk.kk.k./..wkwwkwwkw./..kwwwwwwwk./..kwkwwkwwk./..kwkwwkwwk./..kwwwwwwwk./..kwwkkwwwk./..kwkwwkwwk./..kddwddwdk./..krrwwwrrk./..kwkwwkwwk./...oo..oo...',
    eg_titular: '............/.kkkkkkkkkk./.kwwwwwwwwk./.kwkkkkkkwk./.kwwwwwwwwk./.kwkwkddddk./.kwkwkwwwwk./.kwwwwddddk./.kwkkkwwwwk./.kkkkkkkkkk./...o....o.../..oo...oo...',
    eg_rumor: '..kkkkkkkk../.kwwwwwwwwk./kwwwwwwwwwwk/kwwkwwwwkwwk/kwwkwwwwkwwk/kwwwwwwwwwwk/kwwwkkkkwwwk/.kwwwwwwwwk./..kkkwwkkk../....kwk...../...okk..o.../..oo...oo...',
    eg_frito: '............/............/...kkkkkk.../.kkwwwwwwkk./kwwwwyyywwwk/kwwwyyyyywwk/kwwwykykywwk/kwwwyyyyywwk/.kwwwyyywwk./..kkwwwwkk../...o....o.../..oo...oo...',
    eg_tortilla: '............/............/............/..kkkkkkkk../.kyyoyyyoyk./kyykyyyykyyk/kyykyyyykyyk/koyyykkyyyok/kyyoyyyyoyyk/.kkkkkkkkkk./...o....o.../..oo...oo...',
    portal: '...kkkkkk.../..kxxxxxxk../.kxeeeeeexk./.kxeiiiiexk./kxeiiwwiiexk/kxeiwwwwiexk/kxeiwwwwiexk/kxeiiwwiiexk/.kxeiiiiexk./.kxeeeeeexk./..kxxxxxxk../...kkkkkk...',
    carroza: '.....yy...../....yyyy..../.....yy...../...kkkkkk.../...kwrrwk.../..kkkkkkkk../.krrrrrrrrk./.kyryryryrk./krrrrrrrrrrk/kkkkkkkkkkkk/.kddk..kddk./..kk....kk..',
    bolon: '....kkkk..../..kkxvxvkk../.kvyyxvvrrk./.kxyyvxvrrk./kvxvvxvvxvvk/kxvwwxvvvggk/kvvwwvxvvggk/kvxvvvvxvxvk/.kvnnvxvvvk./.kxnnvvxvok./..kkvvxvkk../....kkkk....',
    planetab: '............/....kkkk..../...koooyk.../..kooyooyk.k/..krooooyokk/..koooyookyk/.kkrrooookyk/kykkrroykyk./kyyykkkyyk../.kkyyyykk.../...kkkk...../............',
    galaxb: '............/...eee....../..e...xx..../.e..xxwwx.../.e.xwwxxwx../..xww..yxw../..wx.yy.wwx./..xwxx.wwx.e/...xwwwxx.e./....xxx..ee./......eee.../............',
    paqtic: '............/..kkkkkkkk../.koooyyoook./kooooyyooook/kkkkkyykkkkk/kookkkkkkook/kookrkkrkook/kookkrrkkook/kookrkkrkook/kookkkkkkook/kooooyyooook/.kkkkkkkkkk.',
    pizarra: 'mmmmmmmmmmmm/mvvvvvvvvvvm/mvrrvvvvvwvm/mvrrvvvvwvvm/mvvvvwvwvvvm/mvvvvvwvvvvm/mvyyvwvwvbbm/mvyyvvvvvbbm/mvvvvvvvvvvm/mmmmmmmmmmmm/..m......m../..m......m..',
    golfi: '....krrr..../....krrrrr../....krrr..../....k......./....k......./....k......./....k..ww.../.nnnknwwwwn./nnnnnnwwwwnn/nnkkknnwwnnn/.nnkknnnnnn./..nnnnnnnn..',
    constel: 'pppppppppppp/pwppppppppwp/pplppppppypp/pppppplpyyyp/ppypllpplypp/pyyylpppplpp/ppyppppplppp/ppplpppplppp/pppplppypppp/ppppplyyyppp/ppwppppypppp/pppppppppppp',
    tubon: '....ssss..../...swwsss.../...swssss.../dddddddddddd/..gwyyyygd../..gwyyyygd../..gwywwygd../..gwywwygd../..gwyyyygd../dddddddddddd/...ssssss.../....ssss....',
    cajat: '............/..mmmmmmmm../.mccccccccm./mmmmwwwwmmmm/mcccwwwwcccm/mccccwwccccm/mccccccccccm/mckkccccwwcm/mckkccccwwcm/mccccccccccm/mmmmmmmmmmmm/............',
    gruat: 'yyyyyyyyyyy./y.y.y.y.yk../yyyyyyyyyk../..yy....k.../..yy....k.../..yy...kkk../..yy...rrr../..yy...rrr../..yy......../..yy......../.yyyy......./kkkkkk......',
    bolap: '............/....gggg..../..ggwwgggg../..gwwggggg../.gwwggggggd./.gwgggggggd./.ggggggggdd./.gggggggddd./..ggggdddd../..ggdddddd../....dddd..../............',
    maq87: '.gggggggggg./.gddddddddg./.gkkkkkkkkg./.gknnkkkkkg./.gkkkkkkkkg./.gknnnnkkkg./.gkkkkkkkkg./.gggggggrrg./...gggggg.../.gggggggggg./gwgwgwgwgwgg/gggggggggggg',
    disq: 'bbbbbbbbbbb./bbwwwwwwdwb./bbwwwwwwdwb./bbwwwwwwwwb./bbbbbbbbbbb./bbbbbbbbbbb./bwwwwwwwwwb./bwrrrrrrrwb./bwwwwwwwwwb./bwggggggwwb./bwwwwwwwwwb./............',
    lupaq: '...dddd...../..dssssd..../.dswsssssd../.dwsksskd.../.dsssssssd../.dsskkkssd../..dssssssd../...ddddddmm./........mmmm/.........mmm/..........mm/............',
    hojax: 'vvvvvvvvvvvv/vwwwvvvvvvvv/vvvvvvvvvvvv/gwwwgwwwgwww/gwnwgwwwgwow/gggggggggggg/gwwwgwnwgwww/gwwwgwnwgwww/gggggggggggg/gwowgwwwgwnw/gwwwgwwwgwnw/gggggggggggg',
    arenero: '....pp....../...pppp...../....yy....../....yy...oo./....yy...oo./mmmmmmmmmmmm/mbbbbybbbbbm/mbbbyyybbpbm/mbbyyyyyppbm/myyyyyyypppm/mmmmmmmmmmmm/mm........mm',
    tele: '..d......d../...d....d.../....d..d..../mmmmmmmmmmmm/msssssssmyym/mswwssssmmmm/mswsssssmoom/msssssssmmmm/mssssssbmddm/mmmmmmmmmmmm/..m......m../.mm......mm.',
    sillita: '....tttt..../...tttttt.../...tttttt.../...tttttt.../...tttttt.../....tttt..../.d...dd...d./.dttttttttd./...tttttt.../.....dd...../..dddddddd../.kk..kk..kk.',
    rueds: '............/....dddd..../...dggggd.../..dg....gd../.dg..yy..gd./.dg.yyyy.gd./.dg.yyyy.gd./.dg..yy..gd./..dg....gd../...dggggd.../....dddd..../............',
    zapat: '............/............/.rrrr......./.rwrrr....../.rrwrrr...../.rrrwrrrr.../.rrrrrrrrrr./.rrrrrrrrrrr/.wwwwwwwwwww/..www...www./............/............',
    extin: '...kkkk...../..kk..dd..../..k..dddd.../..k...dd..../..k..rrrr.../.kk.rrrrrr../....rrrrrr../....wwwwww../....wrrrrw../....rrrrrr../....rrrrrr../.....rrrr...',
    casco: '............/....yyyy..../..yyywwyyy../..yyywwyyy../.yyyywwyyyy./.yyyywwyyyy./.yyyywwyyyy./yyyyyyyyyyyy/oooooooooooo/..c......c../...cccccc.../............',
    cono: '.....oo...../.....oo...../....oooo..../....wwww..../....wwww..../...oooooo.../...oooooo.../..wwwwwwww../..wwwwwwww../..oooooooo../oooooooooooo/oooooooooooo',
    robo: '.....rr...../.....dd...../..gggggggg../..gbbggbbg../..gggggggg../r.gkkkkkkg.r/rrggyyyyggrr/r.gyygyyyg.r/..gyyygyyg../..gggggggg../..gg....gg../.ddd....ddd.',
    punok: '............/...oo.oo..../..oooooooo../.oooooooooo./.okookookoo./.oooooooooo./.oooooooooo./..oooooooo../..rrrrrrrr../..rwrrrrrr../..rrrrrrrr../............',
    persi: 'dddddddddddd/gggggggggggg/dwwwwwwwwwwd/gggggggggggg/dwwwwwwwwwwd/gggggggggggg/dwwwwwwwwwwd/gggggggggggg/..........d./..........d./..........rr/............',
    cohet: '.....rr...../....rrrr..../...wwwwww.../...wbbbbw.../...wbbbbw.../...wwwwww.../..rwwggwwr../.rrwwggwwrr./.rr.dddd.rr./....yyyy..../....oyyo..../.....oo.....',
    frego: '..........m./.........m../........m.../.......m..../......m...../.....m....../..rrrr....../..wwwwww..../.wwbwbwbw.../.wbwbwbwbw../wbwbwbwbwbw./.b..b..b..b.',
    arma: '.rr........./rrrr......../rrrrm......./.rr.mm....../......m...../......mm..../..gg.m....../.gddgmm...../gddddg...rr./.gddg..rrrrr/..gg...ddddd/dddddddddddd',
    ahams: '............/..o......o../.oooooooooo./.ooooooooow./.okoooookow./.oooopooooo./owwwwwwwwwwo/owwwwwwwwwwo/owwwwwwwwwwo/.oowwwwwwoo./..oooooooo../..p......p..',
    aventi: '...gggggg.../..gbbddbbg../.gbbbddbbbg./gbbbbddbbbbg/gbbbbddbbbbg/gddddyyddddg/gddddyyddddg/gbbbbddbbbbg/.gbbbddbbbg./..gbbddbbg../...gggggg.../....dddd....',
    liga: 'g..........g/gg........gg/.gg......gg./..gg.yy.gg../...ggyygg.../..yyyrryyy../..yrrrrrry../..yrrwwrry../..yrrwwrry../...yrrrry.../..m.yrry.m../.mm..yy..mm.',
    fotoc: '..wwwwww..../..wddddw..../.gggggggggg./.gkkkkkkkkg./gggggggggggg/ggyyggggyygg/ggkyggggkygg/gggggggggggg/gkwkwkwkwkwg/gwkwkwkwkwkg/gggggggggggg/.dd......dd.',
    bandera: 'y.........../ddd......rr./drrrrrrrrrr./drrrwwwrrrr./drrwwwwwrrr./drrwwywwrrr./drrwwwwwrrr./drrrwwwrrrr./drrrrrrrrrr./drr....rrr../d.........../d...........',
    linterna: '..........yy/.......yyyyy/......gyyyyy/.....ggyyyy./....dgggyy../...ddggg..../..dddgg...../.rrddd....../rrrrd......./rrrr......../.rr........./............',
    cena: '....yyyy..../...y....y.../..gggggggg../.gwwwwwwwwg./.gwwrrrrwwg./gwwrooorrwwg/gwwrrooorwwg/gwwwrrrrwwwg/.gwwwwwwwwg./.gggggggggg./...dddddd.../............',
    matri: 'gggggggggggg/gkkkkkkkkkkg/gkttttttttkg/gktkkkkkktkg/gktksssskkkg/gktksrrsktkg/gktkssssktkg/gktkkkkkktkg/gkttttttttkg/gkkkkkkkkkkg/gggggggggggg/...dddddd...',
    captcha: 'gggggggggggg/gwwwwwwwwwwg/gwddddwwwwwg/gwdwwdwwwnng/gwdwwdwwnnwg/gwdwwdwnnwwg/gwddddnnwwwg/gwnnwnnwwwwg/gwwnnnwwwwwg/gwwwnwwwbbwg/gwwwwwwwwwwg/gggggggggggg',
    fusion: '............/..yyyy....../.yyyyyy...../.ykyyky.bbb./.yyyyyybbbbb/.yykkyybkbkb/..yyyy.bbbbb/...rr..bkkkb/..rrrr..bbb./.rkrrkr...../.rrrrrr...../..rrrr......',
    micro: '.......ddd../......dgwgd./.....dgwgdgd/.....dwgdgwd/.....dgdgwgd/....kydgwgd./...kppkddd../..kppk....../.kppk......./kppk......../kpk........./.k..........',
    puerta: '..mmmmmmmm../..mooooooom./..mommommom./..mommommom./..mommommom./..mooooooom./..moooooyom./..mommommom./..mommommom./..mommommom./..mooooooom./..mmmmmmmm..',
    llave: '............/..yyyy....../.yy..yy...../.y....y...../.yy..yy...../..yyyy....../....yy....../.....yy...../......yy..../.......yyy../........yy.y/.........y..',
    espejo: '...yyyyyy.../..ybbbbbby../.ybbwbbbbby./.ybwbbbbbby./.ybbbbbbwby./.ybbbbbwbby./.ybbbbbbbby./.ybbbbbbbby./..ybbbbbby../...yyyyyy.../....oooo..../...oooooo...',
    diapo: 'gggggggggggg/gwwwwwwwwwwg/gwwwwwwwrwwg/gwwwwwwrwwwg/gwwbwwrwwwwg/gwwbwrwwpwwg/gwwbwwywpwwg/gwwbwwywpwwg/gwwwwwwwwwwg/gggggggggggg/.....dd...../...dd..dd...',
    cascos: '...dddddd.../..dggggggd../.dg......gd./.d........d./rrr......rrr/rrr......rrr/rrr......rrr/rrr......rrr/.d........../..dd......../....ddkk..../......kk....',
    retrato: 'oooooooooooo/oyyyyyyyyyyo/oybbbmmbbbyo/oybbmmmmbbyo/oybbwwwwbbyo/oybbwkwkbwyo/oybbwwwwwwyo/oybbbwwbwwyo/oybrrrrrrryo/oybrrrrrrbyo/oyyyyyyyyyyo/oooooooooooo',
    pico: '..gggggg..../gggddddgg.../gd....mmdg../.....mm.gdg./....mm...gd./...mm....gd./..mm......d./.mm........./mm........../m.........../............/............',
    corcho: 'mmmmmmmmmmmm/moooooooooom/mowwoooowwom/mowwrooowwom/moooorooooom/mooooorrooom/mooooooorwwm/mowwooorowwm/mowwrrroooom/moooooooooom/mmmmmmmmmmmm/............',
    bombilla: '...yyyyyy.../..yywwyyyy../.yywwyyyyyy./.yywyyyyyyy./.yyyyoyoyyy./.yyyyoyoyyy./..yyyooyyy../...yyooyy.../....gggg..../....dddd..../....gggg..../.....dd.....',
    pez: '............/......bbb.../....bbbbb.../n..bbbbbbbb./nn.bsbbbbkbb/nnnbbsbbbbbb/nnnbbbsbbbbr/nn.bbbbbbbb./n...bbbbbb../.....bb...../............/............',
    ascensor: 'dddddddddddd/d....rr....d/dggggggggggd/dgsssggsssgd/dgsssggsssgd/dgsssggsssgd/dgsssggsssgd/dgsssggsssgd/dgsssggsssgd/dgsssggsssgd/dggggggggggd/dddddddddddd',
    cafe: '............/...w..w...../..w..w....../...w..w...../............/.rrrrrrrr.../.rrrrrrrrrr./.rwrrrrrr.r./.rwrrrrrrrr./.rrrrrrrr.../..rrrrrr..../............',
    pato: '............/.....yyyy.../....yyyyyy../....yykyyoo./....yyyyyoo./.....yyyy.../yy..yyyyy.../yyyyyyyyyy../.yyyooyyyy../..yyyyyyy.../...o..o...../...oo.oo....',
    musica: '............/....pppppp../....pppppp../....p....p../....p....p../....p....p../....p....p../..ppp..ppp../.pppp.pppp../.ppp..ppp.../............/............',
    cuadro: '............/bbbbbbbbbbrr/bwbbbbbbbbrr/wwwwwwwwwwww/wgggggggwwww/wwwwwwwwwwww/wgggggwwwwww/wwwwwwwwwwww/wwttttwggggw/wwttttwggggw/wwwwwwwwwwww/............',
    luna: '............/....yyyy..../..yyyyy...../..yyyy....../.yyyy......./.yyyy......./.yyyy......./.yyyyy....../..yyyyy...y./..yyyyyyyyy./....yyyyy.../............',
    cohete: '......r...../.....rrr..../.....www..../....wwwww.../....wssww.../....wssww.../....wwwww.../...rwwwwwr../..rrwwwwwrr./..r..ooo..r./.....yyy..../......y.....',
    serpiente: '............/nnnnnn....../nknnnn....../nnnnnn....../r...nn....../....nn....../....nnnnnn../.........nn./.nnnnnnnnnn./.nn........./.nnnnnnnn.../............',
    edificio: '............/..pppppppp../..pyppyppp../..pppppppp../..pyppppyp../..pppppppp../..pppyppyp../..pppppppp../...c....c.../...c....c.../..rr...rr.../............',
    corazon: '............/..rr....rr../.rrrr..rrrr./.rwrrrrrrrr./.rwrrrrrrrr./.rrrrrrrrrr./..rrrrrrrr../...rrrrrr.../....rrrr..../.....rr...../............/............',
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
    v_taza: '............/............/..wwwwwww.../..wrwrwrwww./..wrrrrrw.w./..wwrrrww.w./..wwwrwwww../..wwwwwww.../..ggggggg.../............/............/............',
    v_pato: '............/....yyyy..../...yyyyyy.../...ykyyyoo../...yyyyyo.../y...yyyy..../yy.yyyyyyy../yyyyyyyyyyy./.yyyyoyyyyy./..yyyyyyyy../...yyyyyy.../............',
    v_disquete: '............/.bbbbbbbbb../.bbgggkgbbb./.bbgggkgbbb./.bbggggggbb./.bbbbbbbbbb./.bwwwwwwwwb./.bwddddddwb./.bwwwwwwwwb./.bwddddwwwb./.bbbbbbbbbb./............',
    v_cactus: '............/.....vv...../....nnnn..../.nn.nvnn.nn./.nn.nnnn.nn./.nnnnnvnnnn./..nnnnnnnn../....nvnn..../...oooooo.../...oeoooo.../....oooo..../............',
    v_dado: '............/.....ww...../...wwwwww.../..wwwrrwww../.gwwwwwwwwd./.ggwwwwwwdd./.grggwwddrd./.gggrggdddd./.grgggdddrd./..ggggdrdd../....ggdd..../............',
    v_medalla: '............/..rr....bb../..rrr..bbb../...rrrbbb.../....rrbb..../....yyyy..../...yyoooy.../..yyoyyoy.../..yyoyyoyy../...yyooyy.../....yyyy..../............',
    v_cable: '............/..yy.yy...../..ggggg...../..ggggg...../...ggg....../....o......./....ooooo.../........oo../..ooooooo.../.oo........./..ooooooooo./............',
    v_pizza: '............/.eeeeeeeeee./.mooooooooe./..yyrryyyy../..yrrrryyy../...yrryryy../...yyyrrry../....yyrry.../....yyyy..../.....yy...../.....yy...../............',
    v_radio: '..........g./.........g../........g.../.eeeeeeeeee./.emmmmyyyme./.emkkmyryme./.ekkkkyyyme./.ekkkkmmmme./.emkkmrmbme./.emmmmmmmme./.eeeeeeeeee./............',
    v_foto: '............/yyyyyyyyyyyy/yssssssssssy/ysssssswwssy/yssssssssssy/ymcxmcxmcxmy/ycmxcmxcmxcy/ymxcmxcmxcmy/yrbnyrbnyrby/ybnyrbnyrbny/yyyyyyyyyyyy/............',
    v_bola: '............/....ssss..../..ssswssss../..swsssswss./.ssssnnssss./.sswsnnsswss/.sssnnnnsss./.wwnnnnnnww./..wwwwwwww../..eeeeeeee../.eeyyyyyyee./............',
    v_gorro: '............/......r...../.....rrr..../...bbyybb.../..bbbyybbb../..yybbbbyy../..yybbbbyy../..bbbyybbb../.kkkkkkkkkk./..kkkkkkkk../............/............',
    v_tecla: '............/............/.wwwwwwwwww./.wwwwwwwwwg./.wwwwwwwkwg./.wwkwwwwkwg./.wkkkkkkkwg./.wwkwwwwwwg./.wwwwwwwwwg./.gggggggggg./............/............',
    v_contrato: '............/.wwwwwwwww../.wddddddww../.wwwwwwwww../.wdddddddw../.wwwwwwwww../.wddddwwww../.wwwwwwoow../.wbwbbwoow../.wwbwwwwww../.wwwwwwwww../............',
    v_llave: '............/...yyyy...../..yy..yy..../..y....y..../..yy..yy..../...yyyy...../....yo....../....yo....../....yooo..../....yo....../....yooo..../............',
    v_tetera: '............/.....y....../....tttt..../..tttttttt../t.tstttttt.t/tttsttttttt./.ttttttttt../..tttttttt../..vttttttv../...vvvvvv.../............/............',
    slop: '............/.....l....../....llp...../....lpp...../...lpppp..../...lppppp.../..lpwkpwkp../..lpppppppp./.lppppppppp./.lpppkkkppp./pppppppppppp/............',
    ajustes: '............/.....gg...../..gg.gg.gg../..gggggggg../...gg..gg.../.ggg....ggg./.ggg....ggg./...gg..gg.../..gggggggg../..gg.gg.gg../.....gg...../............',
    gatoabo: '............/.g........g./.gg......gg./.gggggggggg./.gynggggyng./.gykggggykg./.gggwiiwggg./..gwwwwwwg../..kkwrrwkk../.kkkwrrwkkk./.kkkkrrkkkk./.kkkkrrkkkk.',
    jueza: '...wwwwww.../..wgwwwwgw../.wwggggggww./.wgddddddgw./.wgdkddkdgw./.wgddddddgw./.wgdrrrrdgw./.wggggggggw./..kwwwwwwk../.kkkwwwwkkk./.kkkkwwkkkk./kkkkkkkkkkkk',
    becario: '...yyyyyy.../..yywyyyyy../..yyyyyyyy../..mcccccm.../..ckcckcc.../..ccccccc.../...crrcc..../..bbbbbbbo../.bbwwwwbboo./.cbwbbwbcoo./..bbbbbb.o../..dd..dd....',
    reliquia: '............/...yyyyyy.../..y......y../..y.ssss.y../...sswsss.../...swssss.../...ssssps.../....sspp..../....yyyy..../...yoooy..../..yyoooyyy../............',
    gota: '............/.....ss...../.....ss...../....sbbs..../....sbbb..../...sbbbbb.../..sbwbbbbb../..sbwbbbbb../..sbbwbbbb../..bbbbbbbb../...bbbbbb.../............',
    maletin: '............/....eeee..../...e....e.../.mmmmmmmmmm./.mxxxxxxxxm./.mxxxxxxxxm./.mmmmyymmmm./.mmmmyymmmm./.mxxxxxxxxm./.mxxxxxxxxm./.eeeeeeeeee./............',
    engranaje: '....dddd..../.dd.dggd.dd./.dgddggddgd./..dggggggd../dddggddggddd/dgggdkkdgggd/dgggdkkdgggd/dddggddggddd/..dggggggd../.dgddggddgd./.dd.dggd.dd./....dddd....',
    mgrapa: '............/............/.rrrrrrrrr../rrwwrrrrrrr./rrrrrwkrwkrr/rrrrrrrrrrrr/..gg..gggggg/..gg.wwwwwww/..gggggggggg/.dddddddddd./.dd......dd./............',
    mtaza: '...g..g...../....g..g..../...g..g...../............/.wwwwwwwww../.wmmmmmmmwww/.wwwwwwwww.w/.wwkwwwkww.w/.wwkwwwkwwww/.wwwwrwwww../..wwwwwww.../..dd...dd...',
    mdisco: '............/.bbbggggbbb./.bbbggkgbbb./.bbbggggbbb./.bbbbbbbbbb./.bwkwbbwkwb./.bwwwbbwwwb./.bbbbbbbbbb./.bbwrrrrwbb./.bbwwwwwwbb./...kk..kk.../............',
    mraton: '.....gg...../......gg..../.......g..../...ggggg..../..gggggggg../..wwwgdwww../.wwwwgdwwww./.wkwwwwwwkw./.wwwwwwwwww./.iwwwkkwwwi./..wwwwwwww../...ii..ii...',
    mnota: '...mmmmmm.../..mmmmmmmm../mmmmmmmmmmmm/.yyyyyyyyyy./.ykkyyyykky./.yykyyyykyy./.yyyyyyyyyy./.yyoooooyyy./.yyyyyyyyyy./.yyooooyyo../.yyyyyyyo.../..ee...ee...',
    mtosta: '...ccc.ccc../...cxc.cxc../..gggggggggg/.gwwgggggggg/.gwgnngnnggg/.gggnkgnkggk/.ggggggggggk/.gggyyyyyggg/.ggyyyyyyygg/.gggggggggg./..dd....dd../............',
    mrival: '...k....k.../....k..k..../..pppppppp../.pppppppppp./.pwwppppwwp./.pwrppppprw./.pppppppppp./.ppkwkwkwpp./.ppkkkkkkpp./..pppppppp../.pp.pp.pp.pp/............',
    huevo: '............/....wwww..../...wwwwww.../..wwiwwwww../..wwwwwtww../.wwwwwwwwww./.wtwwwiwwww./.wwwwwwwwtw./.wwwtwwwwww./..wwwwwiww../...wwwwww.../............',
    sobre: '............/.pppppppppp./.plplplplpp./.pppppppppp./.ppyyyyyypp./.ppykyykypp./.ppyyyyyypp./.ppykkkkypp./.ppyyyyyypp./.pppppppppp./.plplplplpp./............',
    fantasma: '............/....wwww..../..wwwwwwww../..wwwwwwww../.wwkkwwkkww./.wwkkwwkkww./.wwwwwwwwww./.wwwwkkwwww./.wwwwkkwwww./.wwwwwwwwww./.ww.wwww.ww./.w...ww...w.',
    grimorio: '............/.pppppppppp./.pllllllllp./.plyyyyyylp./.plykkkkylp./.plykyykylp./.plykyykylp./.plykkkkylp./.plyyyyyylp./.pllllllllp./.wwwwwwwwwp./.pppppppppp.',
    chipm: '.....nn...../....nn.nn.../.....nn...../.y.y.y.y.y../.dddddddddd./ydggggggggdy/.dgkkkkkkgd./ydgksssskgdy/.dgkkkkkkgd./ydggggggggdy/.dddddddddd./..y.y.y.y.y.',
    vacas: '............/.kk......kk./.kwwwwwwwwk./..wwkkwwww../.wwkkkwwwwk./.wkwkwwkwwk./.wwwwwwwwkk./.wiiiiiiiiw./.iikiiiikii./.iiiiiiiiii./..iiirriii../............',
    arcade: '..rrrrrrrr../..ryyyyyyr../..rrrrrrrr../..bkkkkkkb../..bknkkskb../..bkkyykkb../..bkkkkkkb../.bbbbbbbbbb./.bbrbbyybnb./..bbbbbbbb../..bbkkkkbb../..bbbbbbbb..',
    boton: '............/............/...rrrrrr.../..rwwrrrrr../..rwrrrrrr../..rrrrrrrr../..mrrrrrrm../.kmmmmmmmmk./.kggggggggk./.kddddddddk./.kkkkkkkkkk./............',
    brote: '............/............/............/............/...n....n.../...nn..nn.../....nnnn..../.....nn...../.....vv...../....evve..../...eeeeee.../............',
    tentaculo: '......pp..../....ppppp.../...pplllpp../...pwwlpp../...pkwllp.../....pllp..../...pllpp..../..plllp...../..pllpp...../.pplllpp..../.pllllllp.../pplllllllpp.',
    cerebro_i: '............/...iiiiii.../..iiriirii../.iriiiiiiri./.iiiriiriii./.iriirriiri./.iiiriiriii./.iiriiiirii./..iiirriii../....irii..../.....rr...../............',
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
  // versión fina de 28×28: dobla el dibujo suavizando diagonales (Scale2x) y le pone luz arriba a la izquierda y sombra abajo a la derecha
  const finos = {}, tono = (h, f) => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), o = f > 0 ? [255, 250, 225] : [24, 14, 52]; return '#' + v.map((q, i) => Math.round(q + (o[i] - q) * Math.abs(f)).toString(16).padStart(2, '0')).join(''); };
  function fino(id) {
    if (finos[id]) return finos[id]; const f = (T[id] || T.bug).split('/'), N = 14, a = (i, j) => { const ch = f[j - 1] && f[j - 1][i - 1]; return ch && ch !== '.' ? ch : null; };
    const p = (i, j) => a(i, j) || (a(i - 1, j) || a(i + 1, j) || a(i, j - 1) || a(i, j + 1) ? '#' : null), g = Array.from({ length: 28 }, () => Array(28).fill(null));
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const e = p(i, j), A = p(i, j - 1), B = p(i + 1, j), C = p(i - 1, j), D = p(i, j + 1), q = [e, e, e, e];
      if (C === A && C !== D && A !== B) q[0] = A; if (A === B && A !== C && B !== D) q[1] = B; if (D === C && D !== B && C !== A) q[2] = C; if (B === D && B !== A && D !== C) q[3] = D;
      g[j * 2][i * 2] = q[0]; g[j * 2][i * 2 + 1] = q[1]; g[j * 2 + 1][i * 2] = q[2]; g[j * 2 + 1][i * 2 + 1] = q[3];
    }
    const c = document.createElement('canvas'); c.width = c.height = 28; const x = c.getContext('2d'), G = (i, j) => g[j] ? g[j][i] || null : null;
    for (let j = 0; j < 28; j++) for (let i = 0; i < 28; i++) {
      const ch = G(i, j); if (!ch) continue; let k = ch === '#' ? PAL.k : PAL[ch];
      if (ch !== '#' && ch !== 'k') { const ig = (a, b) => G(i + a, j + b) === ch, fin = ig(1, 0) + ig(-1, 0) + ig(0, 1) + ig(0, -1); if (fin > 1) { if (!ig(0, -1) && ig(0, 1)) k = tono(k, 0.38); else if (!ig(-1, 0) && ig(1, 0)) k = tono(k, 0.2); else if (!ig(0, 1) && ig(0, -1)) k = tono(k, -0.3); else if (!ig(1, 0) && ig(-1, 0)) k = tono(k, -0.18); else if (!ig(1, 1) && ig(-1, -1)) k = tono(k, -0.1); } }
      x.fillStyle = k; x.fillRect(i, j, 1, 1);
    }
    return finos[id] = c;
  }
  const urls = {};
  const url = id => urls[id] || (urls[id] = fino(id).toDataURL());
  const img = (id, t, cl) => `<i class="px ${cl || ''}" style="width:${t || 28}px;height:${t || 28}px;background-image:url(${url(id)})"></i>`;
  // Los géneros 'granja' y la IA 'granja' comparten id: la IA usa granja_ia
  const ia = id => id === 'granja' ? 'granja_ia' : id;
  // dibujo nuevo o cambiado en marcha (los que pinta quien juega)
  const define = (id, g) => { if (T[id] === g) return; T[id] = g; delete finos[id]; delete urls[id]; for (const k in cache) if (k === id || k.startsWith(id + '#')) delete cache[k]; };
  return { T, cara, lienzo, fino, url, img, ia, persona, define };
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
  const mez = (a, b, f) => { const q = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = q(a), B = q(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * f)).join() + ')'; };
  const L = 88;
  function lienzo(j) { // 88×88: fondo tramado, escena, protagonista con sombra, el título de verdad y el sello de la nota
    const mio = typeof RARO === 'object' && RARO.estrellaDj ? RARO.estrellaDj(j) : null, k = [j.g, j.t, j.sem, j.nom, mio ? mio + RARO.versionDj() : ''].join(); if (cache[k]) return cache[k];
    const c = document.createElement('canvas'); c.width = c.height = L; const x = c.getContext('2d'), r = az((j.sem % 2147483646) + 1), [a, b] = FON[j.t], R = (q, X, Y, w, h) => { x.fillStyle = q; x.fillRect(X | 0, Y | 0, w | 0, h | 0); };
    x.imageSmoothingEnabled = false; const est = Math.floor(r() * 6), cx = 30 + r() * 28, cy = 26 + r() * 14, BA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], tonos = [0, 0.25, 0.5, 0.75, 1].map(f => mez(a, b, f));
    for (let y = 0; y < 66; y++) for (let i = 0; i < L; i++) {
      let v; if (est === 0) v = y / 66; else if (est === 1) v = (Math.floor(Math.atan2(y - cy, i - cx) / 0.2618) & 1 ? 0.7 : 0.15) + Math.hypot(i - cx, y - cy) / 260; else if (est === 2) v = Math.hypot(i - cx, y - cy) / 58; else if (est === 3) v = (((i + y) >> 4) & 1 ? 0.7 : 0.2) + y / 300; else if (est === 4) v = Math.floor(Math.hypot(i - 44, y - 62) / 9) % 2 * 0.45 + 0.2; else v = 0.15 + (Math.sin(i * 0.16 + Math.sin(y * 0.14) * 2) + 1) * 0.25 + y / 170;
      x.fillStyle = tonos[Math.max(0, Math.min(4, Math.floor(v * 4 + BA[(y & 3) * 4 + (i & 3)] / 16)))]; x.fillRect(i, y, 1, 1);
    }
    // horizonte según el género: montañas, bloques, cielo con destellos o suelo en perspectiva
    const osc = mez(b, '#150e28', 0.45), osc2 = mez(b, '#150e28', 0.62), hz = Math.floor(r() * 4);
    if (hz === 0) for (let i = 0; i < L; i++) { const h = 12 + Math.abs(((i + cx) % 34) - 17) * 0.8; R(osc, i, 66 - h, 1, h); const h2 = 5 + Math.abs(((i + cy) % 22) - 11) * 0.7; R(osc2, i, 66 - h2, 1, h2); }
    else if (hz === 1) for (let i = 0; i < L; i += 9) { const h = 8 + Math.floor(r() * 22); R(osc, i, 66 - h, 8, h); for (let q = 3; q < h - 2; q += 5) R(a, i + 2 + (q % 2) * 3, 66 - h + q, 2, 2); }
    else if (hz === 2) { for (let y = 52; y < 66; y += 1) R((y - 52) % 4 < 2 ? osc : osc2, 0, y, L, 1); for (let i = -4; i < 9; i++) for (let y = 52; y < 66; y++) R(a, 44 + (i - 2) * (4 + (y - 52) * 1.3), y, 1, 1); }
    else for (let i = 0; i < 16; i++) { const X = r() * L, Y = r() * 60, t = r() < 0.3; R('#fff8ec', X, Y, 1, 1); if (t) { R('#fff8ec', X - 2, Y, 5, 1); R('#fff8ec', X, Y - 2, 1, 5); } }
    const gira = r() < 0.5, S = 56, ox = 8 + r() * 14, oy = 4, he = SPR.fino(mio || j.t), som = document.createElement('canvas'); som.width = som.height = 28; const sx = som.getContext('2d'); sx.drawImage(he, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = 'rgba(16,8,34,.45)'; sx.fillRect(0, 0, 28, 28);
    x.save(); if (gira) { x.translate(L, 0); x.scale(-1, 1); } x.drawImage(som, ox + 4, oy + 5, S, S); x.drawImage(he, ox, oy, S, S); x.restore(); x.drawImage(som, gira ? 4 : L - 30, 40, 28, 28); x.drawImage(SPR.fino(j.g), gira ? 2 : L - 32, 37, 28, 28);
    // título
    const col = ['#ffdf6b', '#ff9cc7', '#a5e8ff', '#fff8ec', '#8df0a0'][Math.floor(r() * 5)]; R(PAL.k, 0, 65, L, 23); R(col, 0, 65, L, 1); const pal = String(j.nom || '').replace(/[«»()¿?¡!:]/g, '').split(' ').filter(Boolean), lin = ['']; for (const p of pal) { const q = lin[lin.length - 1]; if ((q + ' ' + p).trim().length <= 20) lin[lin.length - 1] = (q + ' ' + p).trim(); else if (lin.length < 2) lin.push(p); }
    const una = lin.length === 1, e = una && lin[0].length <= 10 ? 2 : 1; lin.forEach((l, i) => { l = l.slice(0, 21); const w = LETRA.ancho(l) * e; x.save(); x.translate((L - w) >> 1, una ? (e === 2 ? 71 : 74) : 69 + i * 9); x.scale(e, e); LETRA.poner(x, l, 0, 0, i ? '#fff8ec' : col); x.restore(); });
    R('rgba(255,255,255,.22)', 0, 0, 1, L); R('rgba(255,255,255,.22)', 0, 0, L, 1); R('rgba(16,8,34,.4)', L - 2, 0, 2, L);
    const ks = Object.keys(cache); if (ks.length > 120) delete cache[ks[0]];
    return cache[k] = c;
  }
  const url = j => { const c = lienzo(j); return c._u || (c._u = c.toDataURL()); };
  return { lienzo, url, img: (j, t) => `<i class="px portada" style="width:${t}px;height:${t}px;background:url(${url(j)}) ${t < 88 ? '-' + ((88 - t) >> 1) + 'px -2px' : '0 0'}/88px 88px"></i>` };
})();
