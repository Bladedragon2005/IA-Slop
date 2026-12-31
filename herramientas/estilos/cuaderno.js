// Genera cuaderno.css: marcos de nueve trozos dibujados píxel a píxel. Uso: npm run estilo
const { L } = require('./pixel.js'), fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..', '..'), base = fs.readFileSync(path.join(raiz, 'estilo.css'), 'utf8');
// --fo es el color del papel: lo usa herramientas/estilos/contraste.js para medir si se lee
const M = (l, s, k, b = 3) => { const i = (l.h >> 1) * l.w + (l.w >> 1) << 2, h = [...l.d.subarray(i, i + 3)].map(x => x.toString(16).padStart(2, '0')).join(''); return `--fo:#${h};background:none;box-shadow:none;border:${b}px solid transparent;border-image:${l.url()} ${s} fill / ${s * k}px / 0 stretch;image-rendering:pixelated`; };
const bg = (l, k) => `background-image:${l.url()};background-size:${l.w * k}px ${l.h * k}px;image-rendering:pixelated`;
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PAN='.caja,.ia,.item,.per,.detalle,.cifras>div,.combos,.cat,.logro'.split(',');
let SALE = '';
function hoja(id, vars, o) { const c = 'body.' + id, sel = a => a.map(x => c + ' ' + x).join(','); let t = `${c}{${vars}}\n`; const put = (a, v) => { t += sel([].concat(a)) + '{' + v + '}\n'; }; o(put, c, s => t += s + '\n'); SALE += t; }

const TINTA='--f:#f6efd9;--p:#fffaf0;--p2:#fff3b0;--p3:#b9cfe8;--b:#2b3a67;--t:#243056;--t2:#555f82;--coral:#ff8f87;--coral2:#d8433f;--menta:#1b7040;--limon:#b8332a;--lila:#7a3fa8;--rojo:#c02a26;';
const NOCHE='--f:#0c2a30;--p:#123a41;--p2:#1a4d55;--p3:#256069;--b:#071b20;--t:#f3fbf4;--t2:#b4d4d0;--coral:#ff6b57;--coral2:#c63d38;--menta:#83f2bd;--limon:#ffe27a;--lila:#d3b4ff;--rojo:#ff9a9a;color:#f3fbf4;';
hoja('ecu',TINTA+'color-scheme:light;font-family:Pixe,Pix;font-size:17px;background:#f6efd9',(P,c,R)=>{
 R("@font-face{font-family:Pixe;src:url(fuentes/pixelify.woff2);unicode-range:U+20-24,U+26-2F,U+3A-FF}");
 const T='#2b3a67',boli=(m,s='#2b3a6733')=>{const n=22,l=new L(n,n);l.r(3,3,n-3,n-3,s).r(1,1,n-3,n-3,m);const g=rnd(7);
  for(let i=1;i<n-2;i++){const w=()=>i>3&&i<n-5&&g()<.18?1:0;l.p(i,1-w(),T).p(i,n-3+w(),T).p(1-w(),i,T).p(n-3+w(),i,T)}l.p(1,1,null).p(n-3,1,null).p(1,n-3,null);return l};
 const nota=(m,o)=>{const l=new L(18,18);l.r(2,2,16,16,'#2b3a6733').r(0,0,16,16,m).r(0,0,16,2,o);for(let i=0;i<6;i++)for(let j=0;j<6;j++){const q=i+j;l.p(10+i,10+j,q>5?(q>7?null:'#2b3a6733'):q==5?'#2b3a67':o)}for(let i=0;i<6;i++)l.p(10+i,16,null).p(10+i,17,null).p(16,10+i,null).p(17,10+i,null);return l};
 const hoj=new L(12,12).r(0,0,12,12,'#f9f3e0').r(0,0,12,1,'#c9dcec').r(0,0,1,12,'#c9dcec');
 P(['#izq','#der','#cab','#ventana .marco'],'background-color:#f9f3e0;'+bg(hoj,2)+';border-color:#2b3a67;box-shadow:none');
 P(['#izq'],`border-left:0;box-shadow:inset 4px 0 0 #e88`);
 P(PAN,M(boli('#fffdf6'),6,2));P(['.ia.ok','.item.ok'],M(boli('#fff0a0'),6,2));P(['.objetivo.ok'],M(nota('#ffd84d','#e8b52a'),8,2));
 P(['.boton'],M(nota('#bfe0ff','#93c2ec'),8,2));P(['.boton.prim'],M(nota('#ff9fb0','#e87a90'),8,2)+';color:#3a1020');P('.boton.mini.si',M(nota('#ffe25e','#e8c02e'),8,2));P('.boton.malo',M(nota('#ff9a8a','#e0705f'),8,2));P('.teclear.boton',M(nota('#c9f0b0','#9fd383'),8,2)+';padding:12px 16px');P('.teclear small','color:#3d6130');
 P('.barra',M(boli('#ffffff','#00000000'),4,1,3)+';height:14px;background:none');const ray=(a,b)=>{const l=new L(4,4).r(0,0,4,4,b);for(let i=0;i<4;i++)l.p(i,3-i,a).p((i+1)%4,3-i,a);return l};
 P('.barra b',bg(ray('#2f8f57','#9fdcb4'),2));P('.barra.hype b',bg(ray('#e07a1e','#ffc98f'),2));P('.barra.sos b',bg(ray('#c8302c','#ffaaa5'),2));P('.barra.din b',bg(ray('#b98a10','#ffe08a'),2));P('.barra.cod b',bg(ray('#2f6fbf','#a9cdf5'),2));P('.barra.salto b',bg(ray('#b98a10','#ffe08a'),2));
 const pes=(m)=>{const l=new L(14,14);l.r(0,2,14,12,T).r(1,1,12,13,T).r(2,0,10,1,T).r(1,2,12,12,m).r(2,1,10,1,m);return l};
 P('.pest',M(pes('#f3e3b4'),4,2)+';border-bottom:0');[['#ffc2c9',1],['#ffe08a',2],['#c9f0b0',3],['#bfe0ff',4],['#e0c9ff',0]].forEach(([m,i])=>P(`.pest:nth-child(5n+${i})`,M(pes(m),4,2)+';border-bottom:0'));P('.pest.si',M(pes('#fffdf6'),4,2)+';border-bottom:0;margin-top:-5px');
 P('#panel','border-top:3px solid #2b3a67');P('.pest em','background:#d8433f;color:#fff');
 // celo
 const celo=new L(24,8).r(1,0,22,8,'#f3dc8acc');for(let i=0;i<8;i+=2)celo.p(0,i,'#f3dc8acc').p(23,i,'#f3dc8acc').p(1,i+1,null);
 R(`${c} .mesa,${c} .ventas,${c} .detalle{position:relative;overflow:visible}${c} .mesa::before,${c} .ventas::before,${c} .detalle::before{content:'';position:absolute;top:-8px;left:calc(50% - 30px);width:60px;height:20px;${bg(celo,2.5)}}`);
 P(['h3'],'font-family:Pixe,Jer;color:#c0392b;background:linear-gradient(#ffe25e99,#ffe25e99) 0 85%/100% 40% no-repeat;width:max-content;max-width:100%;padding:0 6px');P(['h2','.marca','.teclear b','.cant','.cifras b','.gorda'],'font-family:Pixe,Jer');P('.marca','color:#243056;text-shadow:3px 3px 0 #ffb3bd;font-size:38px');P('small','font-size:15px');
 P('.ficha',M(boli('#ffffff','#00000000'),6,1.5,2)+';font-size:14px');P('.ficha.si',M(nota('#ffe25e','#e8c02e'),8,2,2));P('.pest','font-size:13px;letter-spacing:-.6px');P('.info small','font-size:14px;letter-spacing:-.4px');
 P('#noticias','background:#fffdf6;border-top:3px solid #2b3a67');P('#noticias b','background:#d8433f;color:#fff');P('.brindis',M(nota('#ffe25e','#e8c02e'),8,2));P('.buff',M(nota('#c9f0b0','#9fd383'),8,1,2));P('.buff.malo',M(nota('#ff9a8a','#e0705f'),8,1,2));P('.buff small','color:#243056');P('.escandalo',M(boli('#ffd0c9'),6,2));P('.inter.si i','background:#c9f0b0');P('.nota.flojo','color:#a24d00!important');P('.pega','color:#a24d00!important');
 P('.reforma',M(nota('#ffe25e','#e8c02e'),8,2));P('.reforma.hecha',M(boli('#eef4ff'),6,2));P('.reforma small','color:#243056');P('.espera div:not(.fila)>button',M(boli('#ffe9a0','#00000000'),6,1.5,2));P('.inter i','background:#fff;border-color:#2b3a67');
 // ---- valores de la cabecera: un billete y cuatro fichas con cinta de color
 const bil=new L(26,26);bil.r(3,3,23,23,'#2b3a6733').r(0,0,24,24,'#1b5a38').r(1,1,22,22,'#d3f0c0').r(3,3,18,18,'#8fcf8c').r(4,4,16,16,'#e2f7d2');for(const[x,y]of[[3,3],[17,3],[3,17],[17,17]])bil.r(x,y,4,4,'#8fcf8c').r(x+1,y+1,2,2,'#e2f7d2');for(const[x,y]of[[0,0],[23,0],[0,23],[23,23]])bil.p(x,y,null);
 P('.val.din',M(bil,9,2,4)+';padding:7px 16px 9px 12px');P('.din b','color:#14603a;font-family:Jer');P('.din small','color:#2c6a48');P('.din em','color:#14603a;border-left:3px dotted #6fb87a');
 const fic=m=>{const l=new L(20,28);l.r(2,3,18,25,'#2b3a6733').r(0,0,18,26,T).r(1,1,16,24,'#fffdf6').r(1,1,16,9,m).r(1,10,16,1,T);l.p(0,0,null).p(17,0,null).p(0,25,null).p(17,25,null);return l};
 const ficha=(q,m)=>P(`.vals .v-${q}`,`background:none;border:3px solid transparent;border-image:${fic(m).url()} 11 4 4 4 fill / 22px 8px 8px 8px / 0 stretch;image-rendering:pixelated;--fo:#fffdf6`);
 ficha('cod','#bfe0ff');ficha('fan','#ffc2c9');ficha('inv','#c9f0b0');ficha('chi','#ffe25e');ficha('slo','#e0c9ff');
 P('.vals .val>small','background:none;color:#243056;height:19px;padding:3px 9px 0 6px;font-size:14px');P('.vals span','padding:5px 10px 7px 4px');P('.vals b','font-family:Jer;color:#243056');
 P('.medidores small','color:#243056;font-size:14px');P('.medidores .barra','height:13px');
 R(`@media(max-width:900px){${c} .val.din{padding:4px 12px 6px 8px}${c} .vals .val>small{padding:3px 6px 0 2px;font-size:13px;height:18px;letter-spacing:-.4px}${c} .vals span{padding:4px 5px 5px 0}${c} .din small{font-size:13px}}`);
 // ---- cajitas de color fijo del juego, pasadas a papel
 const pap=(m)=>M(boli(m),6,2);
 P(['.nodo','.tarj','.encargo','.valor','.sitio','.lugar'],M(boli('#fffdf6','#00000000'),6,1.5));P(['.nodo.ok','.chisp.hecho'],M(boli('#c9f0b0','#00000000'),6,1.5));P('.nodo.hecho',M(boli('#bfe0ff','#00000000'),6,1.5));
 P(['.reto','.slopi.hecho'],pap('#eadcff'));P('.tapa',pap('#ffe9a0'));P('.chapa.casa','background:#c9f0b0;border-color:#1b7040');P(['.rarezas .av','.pags .llena','.grupos i'],'background:#ffe25e;color:#243056');P('.mejoras6 .llena','background:#c9f0b0');P('.grupos .si','background:#fff0a0;color:#243056');P('.grupos button:hover','color:#243056');P(['.junto','.nexo.bi'],'background:#c9f0b0');P('.junto.mal','background:#ffd0c9');P(['.cbg .si','.tfs .on','.tft .ten','.ajt .e','.ajk .e','.hrs .e','.archi .es'],'background:#ffe98a;color:#243056');P(['.cola .si','.remed .si','.certi .si','.piez .si','.ivo .si','.aql .si','.evo .si'],'background:#bfeaa8;color:#243056');P('.aqp','background:#dff3cf');P(['.mini2:hover','.reglas select'],'color:#243056');P(['.nota.genial'],'color:#1b7040!important');P('.nota.bien','color:#2f63b0!important');P('.nota.horror','color:#c02a26!important');P('.flota','text-shadow:2px 2px 0 #fff,-2px 0 0 #fff,0 -2px 0 #fff');P('textarea','background:#fff;color:#243056');P(['.ia:not(.ok) .precio b','.item:not(.ok):not(.hecho) .precio'],'color:#a24d3a');P('.marco h1','font-family:Pixe,Jer;text-shadow:4px 4px 0 #ffb3bd');P('.pie','background:none');P('#navm button','font-family:Pixe,Pix');P('#ventana','background:#2b3a67b0');P('#tip',M(boli('#fff6c4'),6,2,5)+';color:#243056');
 // ---- escenas con fondo oscuro propio: se quedan de noche, y el papel que lleven dentro vuelve a tinta
 const lum=h=>{if(h.length==3)h=[...h].map(x=>x+x).join('');const q=k=>parseInt(h.substr(k,2),16);return .3*q(0)+.59*q(2)+.11*q(4)};
 const PAPEL='.teclear .escandalo .nodo.ok .slopi.hecho .objetivo.ok .reto .tapa .chisp.hecho .reforma .reforma.hecha .buff .chapa.casa .inter.si|i .rarezas|.av .pags|.llena .grupos|i .mejoras6|.llena .junto .junto.mal .nexo.bi .cbg|.si .tfs|.on .tft|.ten .ajt|.e .ajk|.e .hrs|.e .archi|.es .cola|.si .remed|.si .certi|.si .piez|.si .ivo|.si .aql|.si .evo|.si .aqp .ficha.si.moda::before'.split(' ').map(x=>x.replace(/\|/g,' '));
 const osc=[];for(const m of base.replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/([^{}]+)\{([^{}]*)\}/g)){const f=m[2].match(/background(?:-color)?:\s*#([0-9a-f]{3}(?:[0-9a-f]{3})?)\b/);if(!f||lum(f[1])>=120)continue;for(const q of m[1].split(',')){const z=q.trim();if(!z||z[0]=='@'||/^\d|^from|^to$|:hover|:after|:before/.test(z)||PAPEL.includes(z))continue;osc.push(z)}}
 R(`${osc.map(x=>c+' '+x).join(',')}{${NOCHE}}`);R(`${osc.map(x=>`${c} ${x} :is(.boton,.caja,.item,.ia,.per,.detalle,.cat,.combos,.nodo)`).join(',')}{${TINTA}color:#243056}`);

 // ---- retoques
 const lisa=(m,o)=>new L(12,12).r(1,1,11,11,'#2b3a6733').r(0,0,11,11,m).r(0,0,11,1,'#ffffff').r(0,9,11,2,o);
 P(['.boton.mini','.boton.icono'],M(lisa('#cfe8ff','#93c2ec'),4,2));P('.boton.mini.si',M(lisa('#ffe97a','#e8c02e'),4,2));P('.boton.mini.prim',M(lisa('#ffb3c0','#e87a90'),4,2));P('.boton.mini.malo',M(lisa('#ffb3a6','#e0705f'),4,2));
 P('.espera div:not(.fila)>button',M(lisa('#fff3c0','#e8c66a'),4,1.5,3));P('.espera div:not(.fila)>button:hover',M(lisa('#fffbe6','#e8c02e'),4,1.5,3));P('.teclear b','font-size:26px;letter-spacing:-.5px;white-space:nowrap');P('.teclear.boton','gap:9px;padding:12px 12px');
 P('.pisovz','background:#fffdf6;color:#243056;'+TINTA.replace(/color:[^;]*;$/,''));P('.nexo.bi small','color:#243056');P('.atajos em','color:#2f63b0');P('.aqp em','color:#1b7040');P('.certi small','color:#555f82');P('.certi .si small','color:#243056');

 P('.boton:disabled','opacity:.62;filter:saturate(.55)');P('.pest','font-size:12.5px;gap:2px');P('.pest .px','width:17px!important;height:17px!important');P('.certi>div:not(.si)','background:#e6e9f2');P('.excava em.ya','color:#8f88a8');
 R('@keyframes latec{to{background-color:#fffbe6}}');P(['.rarezas .nuevo','.espera .nuevo'],'animation-name:latec');
});

fs.writeFileSync(path.join(raiz, 'cuaderno.css'), SALE);
