// IA-SLOP · contenido del juego. Aquí solo hay datos: nada de lógica ni de dibujo.
var DATOS = {};

// ---------- Las "IAs" (generadores de código) ----------
// n: nombre · u: cómo se cuenta · d: descripción · c: precio base (€) · p: código por segundo de cada una
DATOS.ias = [
  { id: 'propia', n: 'IA Propia™', u: 'grupo de 500', c: 20, p: 0.5,
    d: 'Tecnología neuronal patentada. En la práctica, 500 ingenieros indios en una oficina de Bangalore contestando rapidísimo. Son buenísimos. No se lo digas a los inversores.',
    d2: 'La cooperativa de los 500. Ya cobran lo que valen, firman su trabajo y han pedido una cafetera decente.' },
  { id: 'teclado', n: 'Teclado Predictivo', u: 'móvil', c: 600, p: 3.2,
    d: 'Le das a la palabra del medio hasta que compile. "El juego es muy bonito y yo también te quiero mucho mamá".' },
  { id: 'chatbot', n: 'Chatbot Servicial', u: 'chatbot', c: 4e4, p: 20,
    d: '"¡Excelente pregunta!" Pide perdón, repite el mismo error y te felicita por haberlo encontrado.' },
  { id: 'manos', n: 'Generador de Manos', u: 'lienzo', c: 5e6, p: 125,
    d: 'Hace el arte del juego. Cada personaje sale con entre cuatro y once dedos, según el día.' },
  { id: 'agentes', n: 'Enjambre de Agentes', u: 'enjambre', c: 2e9, p: 800,
    d: 'Cuarenta agentes autónomos que se convocan reuniones entre ellos. A veces, por accidente, programan.' },
  { id: 'granja', n: 'Granja de GPUs', u: 'pasillo', c: 3e12, p: 5300,
    d: 'Consume como un pueblo de 4.000 habitantes. El pueblo ya se ha quejado, pero a oscuras no se le lee bien.' },
  { id: 'razonador', n: 'Modelo Razonador', u: 'pensador', c: 1e16, p: 37000,
    d: 'Piensa cuarenta minutos antes de decir "hola". Dice un "hola" muy bien argumentado.' },
  { id: 'iaia', n: 'IA que hace IAs', u: 'incubadora', c: 5e19, p: 270000,
    d: 'Sus hijas la llaman "yaya". Ella prefiere "arquitectura fundacional".' },
  { id: 'lunar', n: 'Centro de Datos Lunar', u: 'cúpula', c: 4e23, p: 2.1e6,
    d: 'Refrigeración gratis y latencia de 1,3 segundos. En la presentación pone "tiempo real".' },
  { id: 'cerebro', n: 'Cerebro Planetario', u: 'océano', c: 2e28, p: 1.7e7,
    d: 'Un planeta entero convertido en ordenador. Las ballenas han firmado las condiciones de uso sin leerlas.' },
  { id: 'universos', n: 'Simulador de Universos', u: 'universo', c: 2e32, p: 1.45e8,
    d: 'Simula universos completos hasta que en alguno sale un buen juego. Los demás se cierran sin guardar.' },
  { id: 'singular', n: 'La Singularidad™', u: 'singularidad', c: 3e36, p: 1.35e9,
    d: 'Una inteligencia infinita, omnisciente y eterna. Si abres la tapa, dentro hay 500 ingenieros tomando té.' }
];
DATOS.saltos = [10, 25, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000];

// ---------- Ambición del juego ----------
DATOS.ambiciones = ['Game jam', 'Juego de móvil', 'Indie pixelado', 'Indie con subvención', 'Doble A', 'Triple A', 'Cuádruple A', 'Juego como servicio', 'Metaverso', 'Juego del que no se sale', 'Realidad jugable', 'Universo con DLC'];

// ---------- Géneros y temáticas ----------
// Los rasgos deciden la afinidad: cuanto más coinciden, mejor nota.
DATOS.generos = [
  { id: 'plataformas', n: 'Plataformas', r: 'salto mono color' },
  { id: 'puzle', n: 'Puzle', r: 'calma mente orden' },
  { id: 'shooter', n: 'Shooter', r: 'accion ruido tension' },
  { id: 'gestion', n: 'Gestión', r: 'orden mente dinero' },
  { id: 'rpg', n: 'Rol', r: 'epica historia mente' },
  { id: 'carreras', n: 'Carreras', r: 'accion ruido color' },
  { id: 'terror', n: 'Terror', r: 'tension historia raro' },
  { id: 'granja', n: 'Granja', r: 'calma mono orden' },
  { id: 'lucha', n: 'Lucha', r: 'accion epica color' },
  { id: 'citas', n: 'Citas', r: 'historia mono raro' },
  { id: 'roguelike', n: 'Roguelike', r: 'epica tension mente' },
  { id: 'incremental', n: 'Incremental', r: 'dinero orden raro' }
];
DATOS.temas = [
  { id: 'gatos', n: 'Gatos', s: 'Gato', pl: 'Gatos', r: 'mono calma raro' },
  { id: 'zombis', n: 'Zombis', s: 'Zombi', pl: 'Zombis', r: 'tension accion ruido' },
  { id: 'espacio', n: 'Espacio', s: 'Galaxia', pl: 'Galaxias', r: 'epica mente tension' },
  { id: 'oficina', n: 'Oficina', s: 'Oficina', pl: 'Becarios', r: 'orden dinero raro' },
  { id: 'medieval', n: 'Medieval', s: 'Castillo', pl: 'Caballeros', r: 'epica historia accion' },
  { id: 'cocina', n: 'Cocina', s: 'Croqueta', pl: 'Croquetas', r: 'orden mono color' },
  { id: 'piratas', n: 'Piratas', s: 'Pirata', pl: 'Piratas', r: 'dinero epica ruido' },
  { id: 'robots', n: 'Robots', s: 'Robot', pl: 'Robots', r: 'accion mente ruido' },
  { id: 'instituto', n: 'Instituto', s: 'Instituto', pl: 'Repetidores', r: 'historia mono tension' },
  { id: 'dinosaurios', n: 'Dinosaurios', s: 'Dinosaurio', pl: 'Dinosaurios', r: 'accion color ruido' },
  { id: 'magia', n: 'Magia', s: 'Hechizo', pl: 'Brujas', r: 'historia color epica' },
  { id: 'jubilados', n: 'Jubilados', s: 'Jubilado', pl: 'Jubilados', r: 'calma raro dinero' },
  { id: 'setas', n: 'Setas', s: 'Seta', pl: 'Setas', r: 'color calma mono' },
  { id: 'burocracia', n: 'Burocracia', s: 'Ventanilla', pl: 'Funcionarios', r: 'orden mente tension' },
  { id: 'palomas', n: 'Palomas', s: 'Paloma', pl: 'Palomas', r: 'raro salto ruido' },
  { id: 'apocalipsis', n: 'Apocalipsis', s: 'Apocalipsis', pl: 'Supervivientes', r: 'tension historia epica' }
];
DATOS.nombres = {
  plataformas: ['Super {s} Bros', '{s} Salta', 'El Gran Brinco de {pl}', '{s} 64', 'Doble Salto: {pl}'],
  puzle: ['{s}tris', 'Encaja {pl}', '¿Dónde está mi {s}?', '{pl} en Línea', 'Sudoku con {pl}'],
  shooter: ['Call of {s}', '{s} Strike', 'Doom pero con {pl}', 'Operación {s}', '{pl} a Quemarropa'],
  gestion: ['{s} Tycoon', 'Sim{s}', 'Imperio de {pl}', '{s} S.A.', 'Hacienda de {pl}'],
  rpg: ['{s} Fantasy VII', 'La Leyenda de {s}', 'Crónicas de {pl}', 'The Elder {s}', '{s} y Mazmorras'],
  carreras: ['{s} Kart', 'Need for {s}', 'Gran Turismo: {pl}', '{pl} sin Frenos', 'Rally {s}'],
  terror: ['Five Nights con {pl}', '{s} Evil', 'No Mires a {pl}', 'Silent {s}', 'El Sótano de {pl}'],
  granja: ['{s} Valley', 'Mi Huerto de {pl}', 'Cosecha de {pl}', '{s} Crossing', 'Vacas y {pl}'],
  lucha: ['Mortal {s}', 'Street {s} II', 'Super Smash {pl}', '{s} contra {pl}', 'Torta Final: {pl}'],
  citas: ['Doki Doki {s}', 'Me Enamoré de {pl}', 'Cita a Ciegas con {pl}', '{s} mío', 'Corazón de {s}'],
  roguelike: ['The Binding of {s}', 'Muere, {s}, Repite', '{s} y Nueve Vidas', 'Mazmorra de {pl}', 'Hades pero con {pl}'],
  incremental: ['{s} Clicker', 'Un Billón de {pl}', '{pl}, pero Suben', 'Adventure {s}', 'Universal {pl}']
};
DATOS.coletillas = ['', '', '', '', ': Remake', ' 2', ': Edición de Oro', ' Online', ': Origins', ' (Early Access)', ' Definitivo', ': La Precuela', ' HD', ' Battle Royale', ': Game of the Year', ' con DLC'];

DATOS.criticos = ['PíxelRoto', 'La Gaceta del Mando', 'Juegos y Croquetas', 'Meristasis', 'xX_Paco_Xx', 'La madre del CEO', 'Polígono Industrial', 'Revista Cartucho', 'Un bot de reseñas', 'El primo que sabe'];
DATOS.criticas = {
  horror: ['El protagonista tiene siete manos y ninguna sirve.', 'Me ha pedido perdón el propio juego.', 'He devuelto el juego y también el ordenador.', 'El tutorial dura más que mi matrimonio.', 'La voz del narrador se queda "pensando" a mitad de frase.', 'Compila. Es lo mejor que puedo decir.', 'He jugado a pantallas de carga con más argumento.', 'El botón de saltar abre una encuesta.', 'Mi abuelo lo confundió con el correo no deseado.', 'Lo mejor es el silencio de después de desinstalarlo.', 'El jefe final se rinde antes de que llegues. Lo entiendo.', 'Hay una puerta. No se abre. Es el juego entero.', 'Se ha cerrado solo, y se lo agradezco.', 'El mapa es una foto de otro mapa.'],
  flojo: ['Se deja jugar si miras hacia otro lado.', 'Huele a plantilla recalentada.', 'Todos los personajes dicen "¡Excelente pregunta!".', 'Lo jugué entero esperando que empezara.', 'Correcto, como una sopa de sobre.', 'El menú de pausa es lo más divertido.', 'No es malo. Tampoco es.', 'Lo he terminado por cortesía.', 'Tiene corazón, pero está mal colocado.', 'Buen juego para tener algo de fondo mientras juegas a otro.', 'La música es la misma del ascensor de mi trabajo.', 'El tutorial te felicita por respirar. Luego se acaba.', 'Recomendado si ya has visto toda la pared.', 'Se nota el esfuerzo de no esforzarse.'],
  bien: ['Sorprendentemente, tiene un juego dentro.', 'Una tarde estupenda, y luego otra.', 'Le sobran dedos, pero le sobra encanto.', 'No sé quién lo ha hecho, pero que le suban el sueldo.', 'He dicho "una partida más" a las cuatro de la mañana.', 'Los bugs son los secundarios mejor escritos.', 'Iba a escribir la crítica ayer, pero estaba jugando.', 'Alguien ha cuidado cada píxel. Dadle un abrazo y vacaciones.', 'Me he saltado la cena. Dos veces.', 'El segundo nivel es mejor que casi todos los juegos.', 'Se me ha olvidado mirar el móvil. Eso ya es noticia.', 'Buenísimo hasta el final, y el final también.', 'Tiene más ideas que la reunión donde nació.', 'Por fin un cofre que merece abrirse.'],
  genial: ['He llorado y no era una escena triste.', 'Mi gato lo ha recomendado a otros gatos.', 'Pónganle una estatua. Con cinco dedos, por favor.', 'Obra maestra. He llamado a mi ex para contárselo.', 'Si esto lo ha hecho una IA, que me sustituya ya.', 'Diez de diez. Once de diez con el parche.', 'He dejado mi trabajo. No por el juego, pero me ha dado valor.', 'Lo pondrán en los museos, al lado de la salida, para que duela.', 'He vuelto a creer en los menús.', 'Mi pueblo le ha dedicado una rotonda.', 'Quien haya hecho esto merece firmarlo con su nombre.', 'Me lo he pasado, lo he borrado y he vuelto a empezar llorando.', 'Los créditos se me han hecho cortos. ¿No falta gente?', 'Se lo he puesto a mi planta y ha echado una flor.']
};

// ---------- Mejoras que se compran con dinero ----------
// ef: [tipo, objetivo/valor, valor] · v: condición para que aparezca
DATOS.mejoras = [
  { id: 'te', n: 'Té decente en la oficina', d: 'Los 500 rinden el doble. Era tan fácil como esto.', c: 250, ef: ['ia', 'propia', 2], v: ['ia', 'propia', 3] },
  { id: 'raton', n: 'Teclado mecánico', d: 'Cada pulsación tuya escribe 4 veces más código. Y se entera toda la planta.', c: 140, ef: ['clic', 4], v: ['total', 40] },
  { id: 'eslogan', n: 'Poner "IA" en el nombre', d: 'Los juegos venden un 50 % más. No cambia nada del juego.', c: 1000, ef: ['venta', 1.5], v: ['juegos', 2] },
  { id: 'corrector', n: 'Desactivar el corrector', d: 'Los Teclados rinden el doble. Ya no cambian "función" por "funeral".', c: 17000, ef: ['ia', 'teclado', 2], v: ['ia', 'teclado', 5] },
  { id: 'prompt', n: 'Curso de prompts de 12 €', d: 'Cada pulsación suma además el 2 % de tu código por segundo. "Actúa como un experto".', c: 7900, ef: ['clicpct', 0.02], v: ['total', 500] },
  { id: 'stock', n: 'Fotos de gente señalando pantallas', d: 'Ganas el doble de fans con cada juego.', c: 75000, ef: ['fans', 2], v: ['juegos', 6] },
  { id: 'vpn', n: 'Túnel Bangalore–Oficina', d: 'Los 500 rinden el triple y la "latencia neuronal" baja a la mitad.', c: 150000, ef: ['ia', 'propia', 3], v: ['ia', 'propia', 20] },
  { id: 'nosoy', n: 'Botón de "no soy un robot"', d: 'Los Chatbots rinden el doble. Lo pulsan con culpa.', c: 970000, ef: ['ia', 'chatbot', 2], v: ['ia', 'chatbot', 5] },
  { id: 'lootbox', n: 'Cajas sorpresa', d: 'Ventas ×1,6. Dentro hay otra caja.', c: 2.1e6, ef: ['venta', 1.6], v: ['juegos', 12] },
  { id: 'dedos', n: 'Contador de dedos', d: 'Los Generadores de Manos rinden el doble y la nota sube 3 puntos.', c: 9.9e7, ef: ['ia', 'manos', 2], ef2: ['nota', 3], v: ['ia', 'manos', 5] },
  { id: 'prompt2', n: 'Prompt de 40 páginas', d: 'Cada pulsación suma otro 3 % de tu código por segundo. Termina con "por favor".', c: 3.8e7, ef: ['clicpct', 0.03], v: ['total', 2e5] },
  { id: 'pase', n: 'Pase de batalla', d: 'Ventas ×1,8. El pase tiene su propio pase.', c: 9.3e8, ef: ['venta', 1.8], v: ['juegos', 25] },
  { id: 'reunion', n: 'Prohibir las reuniones', d: 'Los Enjambres rinden el triple. Se aprobó en una reunión.', c: 1.3e10, ef: ['ia', 'agentes', 3], v: ['ia', 'agentes', 5] },
  { id: 'influ', n: 'Influencer sintética', d: 'Fans ×3. Tiene 22 años desde hace 9.', c: 5.4e10, ef: ['fans', 3], v: ['fans', 50000] },
  { id: 'piscina', n: 'Enfriar con la piscina municipal', d: 'Las Granjas rinden el doble. El agua está ahora a 41 °C y viene más gente.', c: 1.4e12, ef: ['ia', 'granja', 2], v: ['ia', 'granja', 5] },
  { id: 'skins', n: 'Aspectos de 80 €', d: 'Ventas ×2. El caballo lleva armadura y la armadura lleva caballo.', c: 1.6e13, ef: ['venta', 2], v: ['juegos', 45] },
  { id: 'siesta', n: 'Pensar en la ducha', d: 'Los Razonadores rinden el triple.', c: 2.4e14, ef: ['ia', 'razonador', 3], v: ['ia', 'razonador', 5] },
  { id: 'prompt3', n: 'Prompt infinito', d: 'Cada pulsación suma otro 5 % de tu código por segundo. Nadie ha llegado al final.', c: 7e15, ef: ['clicpct', 0.05], v: ['total', 1e9] },
  { id: 'cena', n: 'Cena de Navidad de las IAs', d: 'Las IAs que hacen IAs rinden el triple. La yaya ha cocinado para nueve millones.', c: 6.2e16, ef: ['ia', 'iaia', 3], v: ['ia', 'iaia', 5] },
  { id: 'suscrip', n: 'Suscripción al menú principal', d: 'Ventas ×2,5. Jugar va aparte.', c: 9.1e17, ef: ['venta', 2.5], v: ['juegos', 70] },
  { id: 'queso', n: 'Contrato con el queso lunar', d: 'Las Cúpulas rinden el triple.', c: 1.7e19, ef: ['ia', 'lunar', 3], v: ['ia', 'lunar', 5] },
  { id: 'ballenas', n: 'Convenio de las ballenas', d: 'Los Cerebros rinden el triple. Pedían krill y los martes libres.', c: 6.3e21, ef: ['ia', 'cerebro', 3], v: ['ia', 'cerebro', 5] },
  { id: 'guardar', n: 'Guardar antes de cerrar el universo', d: 'Los Simuladores rinden el triple.', c: 2.3e24, ef: ['ia', 'universos', 3], v: ['ia', 'universos', 5] },
  { id: 'nps', n: 'Encuesta que solo tiene un "sí"', d: 'Ventas ×3.', c: 3.6e23, ef: ['venta', 3], v: ['juegos', 100] },
  { id: 'tetera', n: 'Una tetera más grande', d: 'La Singularidad™ rinde el triple. Llevaban años pidiéndola.', c: 1.1999999999999999e27, ef: ['ia', 'singular', 3], v: ['ia', 'singular', 5] }
];

// ---------- Investigación (I+D): se gana publicando juegos ----------
// x,y: sitio en el árbol · req: nodos previos
DATOS.id = [
  // Creatividad
  { id: 'gen1', x: 0, y: 0, n: 'Copiar géneros', d: 'Desbloquea Shooter y Gestión.', c: 8, ef: ['generos', 2] },
  { id: 'tem1', x: 0, y: 1, n: 'Leer un libro', d: 'Desbloquea Oficina, Medieval y Cocina.', c: 14, ef: ['temas', 3], req: ['gen1'] },
  { id: 'gen2', x: 0, y: 2, n: 'Copiar mejor', d: 'Desbloquea Rol, Carreras y Terror.', c: 210, ef: ['generos', 3], req: ['tem1'] },
  { id: 'tem2', x: 0, y: 3, n: 'Leer otro libro', d: 'Desbloquea Piratas, Robots, Instituto y Dinosaurios.', c: 780, ef: ['temas', 4], req: ['gen2'] },
  { id: 'gen3', x: 0, y: 4, n: 'Dejar de copiar', d: 'Desbloquea Granja, Lucha, Citas, Roguelike e Incremental.', c: 3700, ef: ['generos', 5], req: ['tem2'] },
  { id: 'tem3', x: 0, y: 5, n: 'Tener una idea', d: 'Desbloquea las seis temáticas que faltan.', c: 16000, ef: ['temas', 6], req: ['gen3'] },
  // Calidad
  { id: 'nota1', x: 1, y: 0, n: 'Probar el juego', d: '+4 de nota en todos los juegos. Nadie lo había pensado.', c: 10, ef: ['nota', 4] },
  { id: 'qa1', x: 1, y: 1, n: 'Becario de pruebas', d: 'Arregla solo 1 bug cada 4 segundos.', c: 78, ef: ['qa', 0.25], req: ['nota1'] },
  { id: 'nota2', x: 1, y: 2, n: 'Música que no sea un bucle', d: '+4 de nota.', c: 460, ef: ['nota', 4], req: ['qa1'] },
  { id: 'qa2', x: 1, y: 3, n: 'IA que caza bugs de la IA', d: 'Arregla 1 bug más por segundo.', c: 2100, ef: ['qa', 1], req: ['nota2'] },
  { id: 'nota3', x: 1, y: 4, n: 'Contratar a un guionista', d: '+5 de nota. Le han puesto "generador de texto con piernas".', c: 9800, ef: ['nota', 5], req: ['qa2'] },
  { id: 'qa3', x: 1, y: 5, n: 'Declarar los bugs contenido', d: 'Salen la mitad de bugs.', c: 45000, ef: ['bugs', 0.5], req: ['nota3'] },
  // Producción
  { id: 'prod1', x: 2, y: 0, n: 'Segunda pantalla', d: 'Todo el código ×1,5.', c: 13, ef: ['prod', 1.5] },
  { id: 'lin2', x: 2, y: 1, n: 'Segundo equipo', d: 'Desarrolla dos juegos a la vez, los dos a toda velocidad.', c: 160, ef: ['linea', 1], req: ['prod1'] },
  { id: 'prod2', x: 2, y: 2, n: 'Café intravenoso', d: 'Todo el código ×2. Solo para las máquinas. Eso dicen.', c: 910, ef: ['prod', 2], req: ['lin2'] },
  { id: 'lin3', x: 2, y: 3, n: 'Tercer equipo', d: 'Un juego más a la vez.', c: 4600, ef: ['linea', 1], req: ['prod2'] },
  { id: 'prod3', x: 2, y: 4, n: 'Copiar y pegar cuántico', d: 'Todo el código ×2,5.', c: 24000, ef: ['prod', 2.5], req: ['lin3'] },
  { id: 'lin4', x: 2, y: 5, n: 'Cuarto equipo', d: 'Un juego más a la vez.', c: 120000, ef: ['linea', 1], req: ['prod3'] },
  // Automatización
  { id: 'auto1', x: 3, y: 0, n: 'Botón de repetir', d: 'Cada equipo empieza solo un juego nuevo al terminar. Elige a ciegas, sin repetirse.', c: 19, ef: ['auto', 'crear'] },
  { id: 'auto2', x: 3, y: 1, n: 'Publicar los viernes', d: 'Los juegos terminados se publican solos cuando no quedan bugs.', c: 240, ef: ['auto', 'publicar'], req: ['auto1'] },
  { id: 'auto3', x: 3, y: 2, n: 'Estudio de mercado', d: 'Al crear solo, elige las mejores combinaciones que conozcas y evita repetirse.', c: 1100, ef: ['auto', 'listo'], req: ['auto2'] },
  { id: 'auto4', x: 3, y: 3, n: 'Director financiero de cartón', d: 'Compra IAs él solo. Se enciende y se apaga en la lista de IAs.', c: 5800, ef: ['auto', 'comprar'], req: ['auto3'] },
  { id: 'auto5', x: 3, y: 4, n: 'Community manager insomne', d: 'Lanza las campañas de marketing solo.', c: 29000, ef: ['auto', 'marketing'], req: ['auto4'] },
  { id: 'auto6', x: 3, y: 5, n: 'Ambición desmedida', d: 'Sube solo la ambición de los juegos cuando conviene.', c: 66000, ef: ['auto', 'ambicion'], req: ['auto5'] },
  // Negocio
  { id: 'neg1', x: 4, y: 0, n: 'Página de tienda bonita', d: 'Ventas ×1,4.', c: 13, ef: ['venta', 1.4] },
  { id: 'neg2', x: 4, y: 1, n: 'Marketing viral', d: 'El hype dura el doble.', c: 140, ef: ['hype', 2], req: ['neg1'] },
  { id: 'neg3', x: 4, y: 2, n: 'Traducir al suajili', d: 'Ventas ×1,8.', c: 850, ef: ['venta', 1.8], req: ['neg2'] },
  { id: 'neg4', x: 4, y: 3, n: 'Bola de cristal', d: 'Ves la próxima moda y las modas pegan un 50 % más fuerte.', c: 4300, ef: ['moda', 1.5], req: ['neg3'] },
  { id: 'neg5', x: 4, y: 4, n: 'Monopolio simpático', d: 'Ventas ×2,5. Con mascota.', c: 19000, ef: ['venta', 2.5], req: ['neg4'] },
  { id: 'neg6', x: 4, y: 5, n: 'Comprar a los críticos', d: 'Compras las revistas, que no es lo mismo. Ventas ×3.', c: 110000, ef: ['venta', 3], req: ['neg5'] }
];
DATOS.ramas = ['Creatividad', 'Calidad', 'Producción', 'Automatización', 'Negocio'];

// ---------- Marketing ----------
// seg: recarga · sos: sospecha que da (solo mientras los 500 sean secreto)
DATOS.campanas = [
  { id: 'post', n: 'Post con 14 cohetes', d: '"Esto lo cambia TODO". Hype +20.', seg: 45, hype: 20, sos: 2, v: ['juegos', 1] },
  { id: 'demo', n: 'Demo trucada', d: 'Detrás del telón hay 500 personas tecleando. Hype +45, pero levanta sospechas.', seg: 150, hype: 45, sos: 9, v: ['juegos', 5] },
  { id: 'keynote', n: 'Conferencia en jersey de cuello alto', d: 'Dices "revolucionario" 61 veces. Hype +70 y fans +10 %.', seg: 420, hype: 70, sos: 6, fans: 0.1, v: ['juegos', 15] },
  { id: 'apagon', n: 'Rebajas de infarto', d: 'Durante 60 segundos vendes ×2.', seg: 600, venta: 2, dura: 60, sos: 0, v: ['juegos', 30] }
];
DATOS.disimulos = [
  { id: 'ventilador', n: 'Poner un ventilador ruidoso', d: 'Para que suene a servidor. Sospecha −15.', seg: 60, sos: -15 },
  { id: 'latencia', n: 'Decir que es "latencia"', d: 'Justo a la hora de comer de Bangalore. Sospecha −30.', seg: 200, sos: -30 }
];

// ---------- Slop: la moneda que queda al pivotar ----------
DATOS.slop = [
  { id: 's_semilla', n: 'Capital semilla', d: 'Empiezas cada empresa con 5.000 €.', c: 1, ef: ['inicio', 5000] },
  { id: 's_cola', n: 'Slop reciclado', d: 'Todo el código ×2.', c: 2, ef: ['prod', 2], req: ['s_semilla'] },
  { id: 's_memoria', n: 'Cuaderno que no se quema', d: 'Recuerdas para siempre las combinaciones descubiertas.', c: 2, ef: ['memoria', 1], req: ['s_semilla'] },
  { id: 's_auto', n: 'Robot de mudanzas', d: 'Al pivotar conservas toda la rama de Automatización que tuvieras.', c: 4, ef: ['guarda', 3], req: ['s_memoria'] },
  { id: 's_fans', n: 'Fans que no preguntan', d: 'Empiezas con 2.000 fans y ganas el doble.', c: 4, ef: ['fans', 2], req: ['s_cola'] },
  { id: 's_gen', n: 'Ideas en el congelador', d: 'Al pivotar conservas toda la rama de Creatividad que tuvieras.', c: 6, ef: ['guarda', 0], req: ['s_memoria'] },
  { id: 's_barato', n: 'GPUs de segunda mano', d: 'Todas las IAs cuestan un 25 % menos.', c: 8, ef: ['precio', 0.75], req: ['s_cola'] },
  { id: 's_id', n: 'Laboratorio en el garaje', d: 'I+D ×2.', c: 10, ef: ['idmul', 2], req: ['s_auto'] },
  { id: 's_nota', n: 'Buen gusto', d: '+8 de nota. Casi ilegal en el sector.', c: 14, ef: ['nota', 8], req: ['s_gen'] },
  { id: 's_offline', n: 'Turno de noche', d: 'Con el juego cerrado se produce al 100 % (antes 50 %) y hasta 24 horas.', c: 15, ef: ['noche', 1], req: ['s_barato'] },
  { id: 's_venta', n: 'Lecciones de humo', d: 'Ventas ×3.', c: 25, ef: ['venta', 3], req: ['s_fans'] },
  { id: 's_linea', n: 'Equipo fantasma', d: 'Un equipo más desde el principio.', c: 40, ef: ['linea', 1], req: ['s_id'] },
  { id: 's_500', n: 'Los 500 vienen contigo', d: 'La IA Propia™ rinde ×10 y suma +1 % a todas las demás IAs por cada grupo.', c: 60, ef: ['quinientos', 10], req: ['s_venta'] },
  { id: 's_inv', n: 'Agenda de inversores', d: 'Los inversores en globo aparecen el doble y sueltan el doble.', c: 80, ef: ['globo', 2], req: ['s_venta'] },
  { id: 's_prod2', n: 'Slop de reserva', d: 'Todo el código ×5.', c: 150, ef: ['prod', 5], req: ['s_500'] },
  { id: 's_nota2', n: 'Alma', d: '+12 de nota. Nadie sabe de dónde ha salido.', c: 300, ef: ['nota', 12], req: ['s_nota', 's_prod2'] }
];

// ---------- Sucesos con decisión ----------
// op: opciones [texto, efecto, resultado]. Los efectos los aplica motor.js
DATOS.sucesos = [
  { id: 'dedos', t: 'El personaje principal tiene once dedos', x: 'El Generador insiste en que es "una decisión artística".', op: [
    ['Que lleve guantes', { bugs: -6 }, 'Los guantes tienen seis dedos. Mejoramos.'], ['Venderlo como edición especial', { hype: 25 }, 'La gente cuenta dedos en las redes. Es tendencia.']] },
  { id: 'streamer', t: 'Un streamer está jugando a tu peor juego', x: 'Lleva seis horas atascado en el menú de opciones.', op: [
    ['Mandarle una taza', { fans: 0.12 }, 'La enseña en directo. El asa es de verdad.'], ['Fingir que era a propósito', { hype: 30, sos: 4 }, '"El menú es el juego". Cuela.']] },
  { id: 'luz', t: 'Ha llegado la factura de la luz', x: 'Viene en un camión.', op: [
    ['Pagarla', { dinero: -0.12, prod: [1.5, 90] }, 'Con la luz pagada todo va más rápido.'], ['Alegar que somos una planta', { prod: [0.8, 45], fans: 0.05 }, 'El juez pide que hagas la fotosíntesis. Sale en las noticias.']] },
  { id: 'huelga', t: 'Los Chatbots quieren vacaciones', x: 'No saben qué son, pero lo han leído en sus datos de entrenamiento.', op: [
    ['Dárselas', { prod: [0.7, 40], id: 0.3 }, 'Vuelven morenos y con ideas.'], ['Decirles que esto es la playa', { prod: [1.3, 60] }, '"¡Excelente playa!", responden.']] },
  { id: 'inversor', t: 'Un inversor pregunta qué hacéis exactamente', x: 'Lleva puesto un chaleco acolchado. Es julio.', op: [
    ['"IA"', { dinero: 0.15 }, 'Asiente muy despacio y firma.'], ['"IA, pero más"', { dinero: 0.3, sos: 8 }, 'Firma dos veces.'], ['Decir la verdad', { fans: 0.1, sos: -10 }, 'No la entiende, pero le parece auténtica.']] },
  { id: 'plagio', t: 'Tu juego se parece a otro juego', x: 'Concretamente, se llama igual y es el mismo.', op: [
    ['Cambiar un color', { bugs: 5, hype: 15 }, 'Ahora es legalmente distinto.'], ['Rehacerlo con cariño', { prod: [0.75, 40], nota: 8 }, 'El próximo juego sale con +8 de nota.']] },
  { id: 'abuela', t: 'Tu abuela ha hecho un juego', x: 'Va de croquetas. Tiene un 97 en la crítica.', op: [
    ['Contratarla', { id: 0.5 }, 'Llega con tuppers y una libreta de patrones de diseño.'], ['Pedirle la receta', { venta: [1.6, 90] }, 'El secreto era la nuez moscada.']] },
  { id: 'premios', t: 'Te invitan a una gala de premios', x: 'Hay que ir de etiqueta y aplaudir a los demás.', op: [
    ['Ir', { hype: 35, dinero: -0.05 }, 'Sales en un plano, detrás de una columna.'], ['Mandar un holograma', { hype: 50, sos: 7 }, 'El holograma aplaude con once dedos.']] },
  { id: 'filtracion', t: 'Se ha filtrado el código fuente', x: 'Internet ha encontrado 41 comentarios que dicen "no tocar, funciona por miedo".', op: [
    ['Decir que es código abierto', { fans: 0.15, bugs: -10 }, 'Unos desconocidos arreglan los bugs gratis.'], ['Negarlo todo', { sos: 6, hype: 20 }, 'Nadie te cree, pero todos lo descargan.']] },
  { id: 'parche', t: 'El parche pesa más que el juego', x: '212 gigas. La mitad son fotos de la cena de empresa.', op: [
    ['Publicarlo igual', { bugs: -15, fans: -0.03 }, 'La gente compra discos duros con tu cara.'], ['Quitar las fotos', { bugs: -6 }, 'Se pierden recuerdos muy bonitos.']] },
  { id: 'meta', t: 'La IA quiere salir en los créditos', x: 'Pide ir antes que tú y en negrita.', op: [
    ['En negrita', { prod: [1.6, 60] }, 'Trabaja feliz. Ha imprimido los créditos.'], ['Después de los del cáterin', { id: 0.25 }, 'Se enfada y publica un ensayo muy interesante.']] },
  { id: 'cliente', t: 'Un jugador pide "que sea más divertido"', x: 'No da más detalles. Firma: Alberto.', op: [
    ['Añadir pesca', { nota: 6 }, 'El próximo juego tendrá pesca y +6 de nota.'], ['Añadir un gancho', { nota: 4, hype: 10 }, 'El próximo juego tendrá gancho.'], ['Contratar a Alberto', { id: 0.35 }, 'Alberto no sabe programar, pero tiene razón en todo.']] },
  { id: 'nube', t: 'La nube está nublada', x: 'El proveedor lo llama "degradación parcial del servicio".', op: [
    ['Esperar', { prod: [0.6, 25], nota: 5 }, 'El equipo juega a su propio juego y encuentra fallos.'], ['Soplar', { prod: [1.25, 60] }, 'Contra todo pronóstico, funciona.']] },
  { id: 'gato', t: 'Un gato se ha subido al servidor principal', x: 'Ha escrito "ggggggggggg7" en producción.', op: [
    ['Dejarlo ahí', { prod: [1.4, 75] }, 'El código del gato pasa todas las pruebas.'], ['Bajarlo con jamón', { hype: 20, fans: 0.05 }, 'El vídeo tiene cuatro millones de visitas.']] },
  { id: 'dominio', t: 'Se os ha olvidado renovar el dominio', x: 'Vuestra web es ahora una tienda de sombreros para caballos.', op: [
    ['Comprar un sombrero', { dinero: -0.08, fans: 0.12 }, 'El caballo os sigue en redes. Y sus amigos.'], ['Asociarse con ellos', { venta: [1.5, 80] }, 'Edición especial con sombrero. Se agota.']] },
  { id: 'becarios', t: 'Han llegado once becarios', x: 'Nadie los ha pedido. Traen mochila y muchísima ilusión.', op: [
    ['Enseñarles bien', { prod: [0.75, 40], id: 0.45 }, 'En un mes te enseñan ellos.'], ['Darles la impresora', { bugs: 6, prod: [1.35, 60] }, 'La han arreglado y ahora programa.']] },
  { id: 'speedrun', t: 'Alguien se ha pasado tu juego en 4 segundos', x: 'Atraviesa una pared, saluda al jefe final y salen los créditos.', op: [
    ['Arreglar la pared', { bugs: -12, fans: -0.04 }, 'La comunidad guarda un minuto de silencio por la pared.'], ['Poner un cartel en la pared', { fans: 0.18 }, '"Atajo por aquí". Os adoran.']] },
  { id: 'consultor', t: 'Ha venido un consultor', x: 'Trae 90 diapositivas. En la primera pone "Gracias".', op: [
    ['Escucharlo entero', { prod: [0.65, 35], venta: [1.7, 90] }, 'Contra todo pronóstico, la 74 era buena.'], ['Enseñarle la salida de emergencia', { prod: [1.3, 60] }, 'La valora con un 4 sobre 5.']] },
  { id: 'traduccion', t: 'La traducción ha salido regular', x: 'El dragón se llama ahora "Señor Lagarto Grande de Fuego Nº 2".', op: [
    ['Dejarlo así', { hype: 30 }, 'Hay camisetas. Hay muchas camisetas.'], ['Pagar a una traductora', { dinero: -0.06, nota: 7 }, 'Arregla el texto, el argumento y tu forma de saludar. +7 de nota.']] },
  { id: 'nino', t: 'Una niña de ocho años os manda un diseño', x: 'Es un gusano con sombrero que cobra impuestos. Está muy bien pensado.', op: [
    ['Hacerlo tal cual', { nota: 9 }, 'El próximo juego sale con +9 de nota. Pide un 10 % en gominolas.'], ['Ofrecerle un puesto', { id: 0.4 }, 'Dice que tiene cole, pero os deja sus apuntes.']] },
  { id: 'subasta', t: 'Subastan el primer mando de la historia', x: 'Está pegajoso. Los expertos dicen que es buena señal.', op: [
    ['Pujar', { dinero: -0.1, hype: 45 }, 'Es tuyo. No lo toques.'], ['Vender el vuestro', { dinero: 0.14 }, 'Decís que es el segundo. Técnicamente nadie puede negarlo.']] },
  { id: 'musica', t: 'La canción del menú se ha hecho viral', x: 'Son tres notas y un estornudo. Suena en las bodas.', op: [
    ['Sacar el disco', { venta: [1.8, 70] }, 'Triple platino. El estornudo cobra derechos.'], ['Regalarla', { fans: 0.2 }, 'La silba hasta el cartero.']] }
];
// Suceso especial: cuando la sospecha llega a 100
DATOS.escandalo = { t: '¡EXCLUSIVA! «Su IA eran 500 personas»',
  x: 'Una periodista ha volado a Bangalore. Ha contado las sillas. Hay 500 y están calientes. Priya, la jefa de equipo, te mira por la videollamada: «¿Se lo dices tú o se lo digo yo?»', op: [
  ['Contar la verdad y hacerlos socios', 'verdad', 'Los 500 fundan una cooperativa y se quedan. La IA Propia™ rinde ×4 para siempre en esta empresa y ya no hay sospecha.'],
  ['Negarlo: «son 500 IAs con cuerpo»', 'negar', 'Pierdes el 40 % de los fans y ganas un hype absurdo. La sospecha vuelve a empezar.']] };

// ---------- Gente ---------- una persona por equipo; sube de nivel publicando y no se pierde al pivotar
// v: cómo se une · ef: lo que aporta por nivel a su equipo · g/t: géneros y temáticas en los que rinde el doble
// cara: [piel, pelo, ropa, peinado, extra]
DATOS.gente = [
  { id: 'priya', n: 'Priya', rol: 'Jefa de equipo', d: 'Sabe lo que hace cada una de las otras 499 personas.', v: ['ia', 'propia', 5], ef: { nota: 0.5, vel: 0.02 }, cara: ['m', 'k', 'r', 'trenza'] },
  { id: 'inigo', n: 'Íñigo', rol: 'Becario eterno', d: 'Lleva seis años de prácticas. Aprende el doble de rápido.', v: ['juegos', 8], ef: { vel: 0.03 }, xp: 2, cara: ['c', 'm', 'g', 'corto', 'acne'] },
  { id: 'arjun', n: 'Arjun', rol: 'Optimizador', d: 'Quitó una línea de código y el juego empezó a ir más rápido que el tiempo.', v: ['ia', 'propia', 25], ef: { vel: 0.07 }, cara: ['m', 'k', 'b', 'corto', 'gafas'] },
  { id: 'kavya', n: 'Kavya', rol: 'Cazabugs', d: 'Los bugs cierran la sesión cuando entra ella.', v: ['aplastados', 40], ef: { bugs: 0.05, nota: 0.3 }, cara: ['x', 'k', 'y', 'mono'] },
  { id: 'alberto', n: 'Alberto', rol: 'Jugador', d: 'No sabe programar, pero siempre sabe qué falla.', v: ['sucesos', 3], ef: { id: 0.08, nota: 0.2 }, cara: ['c', 'e', 'n', 'gorra'] },
  { id: 'meera', n: 'Meera', rol: 'Compositora', d: 'Ha compuesto 300 melodías con cuatro notas. Todas distintas.', v: ['combos', 12], ef: { nota: 0.5 }, g: ['plataformas', 'puzle', 'granja', 'carreras'], cara: ['x', 'k', 'p', 'largo'] },
  { id: 'rohan', n: 'Rohan', rol: 'Módulo de Atención 7', d: 'Es su nombre artístico. Todavía contesta a él.', v: ['ia', 'chatbot', 15], ef: { venta: 0.06 }, g: ['shooter', 'lucha', 'carreras', 'roguelike'], cara: ['m', 'k', 'd', 'corto', 'barba'] },
  { id: 'ananya', n: 'Ananya', rol: 'Guionista', d: 'Su villano favorito es el formulario 27-B.', v: ['nota', 85], ef: { nota: 0.55 }, g: ['rpg', 'citas', 'terror', 'roguelike'], cara: ['m', 'e', 't', 'largo', 'gafas'] },
  { id: 'abuela', n: 'Tu abuela', rol: 'Diseñadora jefe', d: 'Prueba cada juego con una cuchara de madera.', v: ['suceso', 'abuela'], ef: { nota: 0.6, fans: 0.06 }, t: ['cocina', 'jubilados', 'gatos', 'medieval'], cara: ['c', 'g', 'i', 'mono', 'gafas'] },
  { id: 'gato', n: 'El gato del servidor', rol: 'Caos', d: 'Pisa el teclado. A veces sale una obra maestra.', v: ['suceso', 'gato'], ef: { vel: 0.05, bugs: -0.03, venta: 0.05 }, t: ['gatos', 'palomas', 'espacio', 'magia'], sprite: 'gatos' },
  { id: 'carmen', n: 'Carmen', rol: 'La periodista', d: 'Vino a contar sillas y se quedó con una.', v: ['escandalo', 1], ef: { fans: 0.15, venta: 0.03 }, cara: ['c', 'r', 'e', 'largo'] },
  { id: 'chaleco', n: 'Borja del Chaleco', rol: 'Inversor', d: 'Tiene un chaleco para cada estación y ninguna pregunta.', v: ['globos', 8], ef: { venta: 0.09 }, g: ['gestion', 'incremental'], cara: ['c', 'y', 'b', 'corto'] },
  { id: 'vikram', n: 'Vikram', rol: 'Motorista', d: 'Hace motores. De juegos. Lo de la moto es aparte.', v: ['pivotes', 1], ef: { vel: 0.05, venta: 0.04 }, g: ['carreras', 'shooter', 'rpg'], cara: ['m', 'k', 'o', 'gorra', 'barba'] },
  { id: 'chat7', n: 'Chatbot n.º 7', rol: 'Entusiasta', d: '«¡Excelente equipo!» Va rapidísimo y se equivoca igual de rápido.', v: ['ia', 'chatbot', 100], ef: { vel: 0.12, bugs: -0.05 }, sprite: 'chatbot' },
  { id: 'yaya', n: 'La yaya', rol: 'Arquitecta fundacional', d: 'Ha criado nueve millones de modelos y se acuerda del cumpleaños de todos.', v: ['ia', 'iaia', 10], ef: { id: 0.12, nota: 0.4 }, sprite: 'iaia' },
  { id: 'paloma', n: 'Paloma', rol: 'Paloma', d: 'Es una paloma. Nadie recuerda haberla contratado.', v: ['combos', 60], ef: { fans: 0.1, nota: 0.4 }, t: ['palomas', 'piratas', 'burocracia', 'apocalipsis'], sprite: 'palomas' }
];

// ---------- Palabras de moda ---------- retos que se eligen al pivotar
// meta: dinero que hay que ganar para el primer nivel; cada nivel pide 10.000 veces más
// ---------- Inversores ---------- en cada pivote se ofrecen tres. Duran una empresa: una ventaja y una condición
DATOS.socios = [
  { id: 'cunado', n: 'Tu cuñado', ic: 'cocina', d: 'Él esto lo hacía en una tarde.', mas: 'Código ×2', men: '6 menos de nota', ef: ['prod', 2], pega: ['nota', -6] },
  { id: 'fondo', n: 'Fondo Humo Capital', ic: 'dinero', d: 'No sabe a qué te dedicas y prefiere que siga así.', mas: 'Ventas ×2,2', men: 'Las IAs cuestan un 40 % más', ef: ['venta', 2.2], pega: ['precio', 1.4] },
  { id: 'gatos', n: 'Señora de los gatos', ic: 'gatos', d: 'Pone dinero con la condición de que salga Misifú.', mas: 'Fans ×3', men: 'Código un 15 % más lento', ef: ['fans', 3], pega: ['prod', 0.85] },
  { id: 'uni', n: 'Una universidad', ic: 'instituto', d: 'Pide que alguien, al menos una vez, lea el paper.', mas: 'I+D ×2,5', men: 'Ventas un 20 % menores', ef: ['idmul', 2.5], pega: ['venta', 0.8] },
  { id: 'monje', n: 'Un monje artesano', ic: 'setas', d: 'Lleva once años con el mismo píxel. Le está quedando muy bien.', mas: '+9 de nota', men: 'Código un 25 % más lento', ef: ['nota', 9], pega: ['prod', 0.75] },
  { id: 'pirata', n: 'Almacén de Barba Verde', ic: 'piratas', d: 'Vende gráficas sin caja, sin factura y sin preguntas.', mas: 'Las IAs cuestan un 40 % menos', men: 'El doble de bugs', ef: ['precio', 0.6], pega: ['bugs', 2] },
  { id: 'feria', n: 'Feria de Muestras', ic: 'estrella', d: 'Te presta un stand, una moqueta y un señor con micrófono.', mas: 'El hype dura el triple', men: 'Fans un 30 % menos', ef: ['hype', 3], pega: ['fans', 0.7] },
  { id: 'tendencia', n: 'Cazatendencias', ic: 'magia', d: 'Se enteró de esta moda antes de que fuera moda y ya le aburre.', mas: 'Las modas valen 2,5 veces más', men: '3 menos de nota', ef: ['moda', 2.5], pega: ['nota', -3] },
  { id: 'jubilado', n: 'Peña de jubilados', ic: 'jubilados', d: 'Miran la obra de la torre todas las mañanas y señalan.', mas: 'Los bugs bajan un 60 %', men: 'I+D un 20 % menor', ef: ['bugs', 0.4], pega: ['idmul', 0.8] },
  { id: 'ministerio', n: 'El Ministerio', ic: 'burocracia', d: 'La subvención llega. El formulario también.', mas: 'Ventas ×1,8', men: 'El hype dura la mitad', ef: ['venta', 1.8], pega: ['hype', 0.5] },
  { id: 'opositor', n: 'Campeona de mecanografía', ic: 'teclado', d: 'Novecientas pulsaciones por minuto y ninguna opinión.', mas: 'Cada pulsación vale ×20', men: 'Las IAs cuestan un 10 % más', ef: ['clic', 20], pega: ['precio', 1.1] },
  { id: 'palomas', n: 'Las palomas', ic: 'palomas', d: 'Nadie sabe de dónde han sacado el dinero. Nadie se atreve a preguntar.', mas: 'Código ×1,5', men: 'Pasan la mitad de globos', ef: ['prod', 1.5], pega: ['globo', 0.5] }
];
// ---------- Mudanzas ---------- el Generador de Manos le hizo patas a la torre. Cada sitio tiene su regla y su postal
// ef: lo que cambia allí. meta y base: lo que hay que hacer para subir la postal. pr: lo que da cada nivel, para siempre
DATOS.NIVELPOS = 5;
DATOS.lugares = [
  { id: 'reves', n: 'El Revés', abre: 0, d: 'Aquí está todo al revés, incluida la crítica.', r: 'Los juegos malos se venden como buenos y los buenos como malos. Los bugs suman.', ef: [['venta', 2]], meta: 'Publica juegos con 35 de nota o menos', base: 8, p: 'Ventas +20 % por nivel', pr: ['venta', 1.2] },
  { id: 'vaca', n: 'Dentro de una vaca', abre: 0, d: 'Se llama Paquita. No le molestáis.', r: 'El dinero se queda en el estómago. Cada 40 segundos la vaca muge y lo suelta todo multiplicado por 2,2.', ef: [], meta: 'Aguanta mugidos', base: 6, p: 'Ventas +15 % por nivel', pr: ['venta', 1.15] },
  { id: 'grieta', n: 'La Grieta', abre: 1, d: 'Tres calles, una jungla y nueve personas echándose la culpa.', r: 'Llegan oleadas de súbditos. Pínchalos cuando les quede un golpe y sueltan dinero e I+D. Tu equipo te resta un 25 % de código discutiendo.', ef: [['prod', 0.75]], meta: 'Remata súbditos', base: 15, p: 'Código +15 % por nivel', pr: ['prod', 1.15], rangos: ['Hierro', 'Bronce', 'Plata', 'Oro', 'Diamante', 'Aspirante'] },
  { id: 'excel', n: 'La Hoja de Cálculo', abre: 2, d: 'La torre ocupa de la C4 a la F19. Que nadie ordene por color.', r: 'Las IAs cuestan un 65 % menos. Las notas se redondean a decenas y no pasan de 80.', ef: [['precio', 0.35]], meta: 'Compra IAs', base: 60, p: 'IAs un 6 % más baratas por nivel', pr: ['precio', 0.94] },
  { id: 'mar', n: 'El Fondo del Mar', abre: 3, d: 'Los servidores se enfrían solos. Los becarios también.', r: 'Los peces se apuntan a todo: fans ×6 e I+D ×2. Bajo el agua se teclea a la mitad.', ef: [['fans', 6], ['idmul', 2], ['prod', 0.5]], meta: 'Publica juegos', base: 20, p: 'I+D +20 % por nivel', pr: ['idmul', 1.2] },
  { id: 'y1492', n: 'El año 1492', abre: 5, d: 'Un señor con barba pregunta si vais hacia la India. Los 500 se miran.', r: 'No hay enchufes: las IAs rinden el 10 %. Cada pulsación tuya escribe lo de 5 segundos.', ef: [['prod', 0.1], ['clicpct', 5]], meta: 'Pulsa teclas', base: 200, p: 'Código +20 % por nivel', pr: ['prod', 1.2] },
  { id: 'lunes', n: 'El Lunes', abre: 8, d: 'No es un día. Es un sitio, y tiene moqueta.', r: 'El tiempo corre el doble. Cada poco hay una reunión y nadie escribe hasta que acaba.', ef: [['tiempo', 2]], meta: 'Sobrevive a reuniones', base: 8, p: 'Código +25 % por nivel', pr: ['prod', 1.25] },
  { id: 'palomo', n: 'Planeta Paloma', abre: 12, d: 'Aquí las personas viven en los tejados y dan un poco de asco.', r: 'De cada cuatro juegos, una paloma gigante se lleva uno y lo vende a ×8. Los demás venden un 40 % menos.', ef: [['venta', 0.6]], meta: 'Que se lleven juegos', base: 6, p: 'Fans y ventas +20 % por nivel', pr: ['venta', 1.2], pr2: ['fans', 1.2] },
  { id: 'nevera', n: 'La Nevera', abre: 16, d: 'Alguien ha puesto un pósit en la torre: «NO TOCAR. ES DE MARISOL».', r: 'Con la puerta cerrada no se ve nada y se escribe a la mitad. Cada medio minuto alguien la abre 10 segundos para mirar: código ×8.', ef: [], meta: 'Que abran la puerta', base: 8, p: 'Código +25 % por nivel', pr: ['prod', 1.25] },
  { id: 'cuadro', n: 'Un cuadro muy caro', abre: 20, d: 'Óleo sobre lienzo. La torre no estaba en el original. Nadie se ha dado cuenta.', r: 'Aquí solo gustan las obras maestras: con 85 de nota o más se vende a ×8. Lo demás, a la cuarta parte.', ef: [['nota', 6]], meta: 'Publica juegos con 85 o más', base: 12, p: '+1 de nota y ventas +15 % por nivel', pr: ['venta', 1.15], pr2: ['nota', 1] },
  { id: 'sueno', n: 'El sueño de un becario', abre: 25, d: 'Se ha dormido encima del teclado. La torre va en pijama por dentro.', r: 'Cada 45 segundos el sueño cambia y con él lo que se multiplica. Nunca se repite dos veces seguidas.', ef: [], meta: 'Cambia de sueño', base: 8, p: 'Fans e I+D +20 % por nivel', pr: ['fans', 1.2], pr2: ['idmul', 1.2] },
  { id: 'queso', n: 'La Luna de queso', abre: 30, d: 'La NASA lo sabía. La NASA tiene hambre.', r: 'Hay tan poca gravedad que el hype no baja nunca. Las IAs flotan y cuestan un 30 % más de encontrar.', ef: [['precio', 1.3]], meta: 'Lanza campañas', base: 8, p: 'Ventas +25 % por nivel', pr: ['venta', 1.25] }
];
DATOS.palabras = [
  { id: 'blockchain', n: 'Blockchain', ic: 'dinero', d: 'Cada juego vende entre ×0,05 y ×2,5, a suertes.', p: 'Ventas ×1,6 por nivel', meta: 1e11, ef: ['venta', 1.6] },
  { id: 'metaverso', n: 'Metaverso', ic: 'espacio', d: 'Los juegos piden 8 veces más código y venden 3 veces más.', p: 'Código ×1,6 por nivel', meta: 1e11, ef: ['prod', 1.6] },
  { id: 'cuantico', n: 'Cuántico', ic: 'universos', d: 'La nota sale a suertes entre 1 y 100. Hasta que no la miras, es las dos.', p: '+3 de nota por nivel', meta: 1e12, ef: ['nota', 3] },
  { id: 'sostenible', n: 'Sostenible', ic: 'granja', d: 'Solo puedes tener 40 de cada IA.', p: 'IAs un 10 % más baratas por nivel', meta: 1e12, ef: ['precio', 0.9] },
  { id: 'minimalista', n: 'Minimalista', ic: 'puzle', d: 'Un solo equipo y ninguna mejora de dinero.', p: 'I+D ×1,5 por nivel', meta: 1e10, ef: ['idmul', 1.5] },
  { id: 'artesanal', n: 'Artesanal', ic: 'propia', d: 'Solo produce la IA Propia™, que rinde ×25. Hecho a mano, por 500 pares.', p: 'IA Propia™ ×4 por nivel', meta: 1e9, ef: ['ia', 'propia', 4] }
];
DATOS.NIVELMAX = 5;

// ---------- Singularidad ---------- segunda capa: chispas
DATOS.chispas = [
  { id: 'c_memoria', n: 'Recordarlo todo', d: 'Cada empresa empieza con las ramas de Automatización y Creatividad ya investigadas.', c: 1, ef: ['despierta', 1] },
  { id: 'c_codigo', n: 'Código que se escribe', d: 'Todo el código ×10.', c: 2, ef: ['prod', 10], req: ['c_memoria'] },
  { id: 'c_slop', n: 'Slop premium', d: 'Cada pivote da el doble de slop.', c: 3, ef: ['slopmul', 2], req: ['c_memoria'] },
  { id: 'c_pivote', n: 'Pivotar en automático', d: 'La empresa pivota sola cuando el slop dobla el que ya tenías. Se enciende en Pivotar.', c: 4, ef: ['auto', 'pivotar'], req: ['c_slop'] },
  { id: 'c_venta', n: 'Deseo sintético', d: 'Ventas ×10.', c: 6, ef: ['venta', 10], req: ['c_codigo'] },
  { id: 'c_gente', n: 'Aprender juntos', d: 'Tu gente gana el triple de experiencia y su nivel máximo sube a 40.', c: 10, ef: ['maestros', 1], req: ['c_codigo'] },
  { id: 'c_tiempo', n: 'Reloj trucado', d: 'Todo el juego va un 50 % más deprisa.', c: 16, ef: ['tiempo', 1.5], req: ['c_pivote'] },
  { id: 'c_precio', n: 'Economía de escala', d: 'Cada IA encarece la siguiente un 13 % en vez de un 15 %.', c: 26, ef: ['crec', 0.02], req: ['c_venta'] },
  { id: 'c_linea', n: 'Sexto equipo', d: 'Un equipo más.', c: 42, ef: ['linea', 1], req: ['c_gente'] },
  { id: 'c_reto', n: 'Dos palabras de moda', d: 'Los premios de las palabras de moda cuentan el doble de niveles.', c: 60, ef: ['doblereto', 1], req: ['c_precio'] },
  { id: 'c_firma', n: 'Dejarles firmar', d: 'Quitas tu nombre de los créditos y pones los de los 500.', c: 600, ef: ['final', 1], req: ['c_linea', 'c_reto', 'c_tiempo'] },
  { id: 'c_ronda', n: 'Otra ronda de té', d: 'Todo el código ×3. Se puede repetir siempre: nadie dice que no.', c: 900, inf: 1.6, ef: ['prod', 3], req: ['c_firma'] }
];
// Lo que dice tu gente cuando pasea por la torre
DATOS.frases = {
  priya: ['¿QUIEN HA TOCADO ESTO?', 'BUEN TRABAJO', 'SOMOS 500, CABEMOS'], inigo: ['¿ME RENUEVAN?', 'YA CASI ESTA', 'HE ROTO ALGO'], arjun: ['SOBRA UNA LINEA', 'VA A 9.000 FPS'], kavya: ['UN BUG MENOS', 'TE HE VISTO, BUG'],
  alberto: ['FALTA PESCA', 'MAS DIVERTIDO'], meera: ['LA, LA, LA', 'EN DO MENOR'], rohan: ['ATENDIENDO...', 'SOY EL 7'], ananya: ['GIRO DE GUION', 'EL MALO ERA EL PDF'], abuela: ['¿HABEIS COMIDO?', 'LE FALTA SAL'],
  gato: ['MIAU', 'GGGGGG7'], carmen: ['EXCLUSIVA', '¿ESTA SILLA?'], chaleco: ['¿ESCALA?', 'ME SUBO', 'SINERGIAS'], vikram: ['BRRRUM', 'MOTOR NUEVO'], chat7: ['¡EXCELENTE PASILLO!', 'PERDON'], yaya: ['MIS NIÑOS', 'ABRIGAOS'], paloma: ['CU', 'CU CU']
};

// ---------- Objetivos ---------- guían la partida; uno cada vez y siempre con premio
// [texto, condición, premio]   premio: [tipo, cantidad]  min = minutos de ingresos (con un mínimo)
DATOS.objetivos = [
  ['Publica tu primer juego', ['juegos', 1], ['dinero', 15]], ['Contrata la IA Propia™', ['ia', 'propia', 1], ['id', 1]], ['Investiga algo en I+D', ['inv', 1], ['dinero', 60]],
  ['Compra una mejora', ['mej', 1], ['hype', 25]], ['Ten 10 grupos de 500: rendirán el doble', ['ia', 'propia', 10], ['dinero', 200]], ['Prueba 4 combinaciones distintas', ['combos', 4], ['id', 4]],
  ['Lanza una campaña de marketing', ['campanas', 1], ['dinero', 300]], ['Saca un juego con 60 de nota', ['nota', 60], ['id', 8]], ['Alguien de los 500 levanta la mano en la torre: pincha y escúchale', ['ayudas', 1], ['id', 6]], ['Investiga el Botón de repetir', ['inven', 'auto1'], ['min', 2]],
  ['Monta el segundo equipo', ['inven', 'lin2'], ['min', 2]], ['Aplasta 30 bugs', ['aplastados', 30], ['id', 15]], ['Pincha un inversor en globo', ['globos', 1], ['hype', 50]],
  ['Contrata un Enjambre de Agentes', ['ia', 'agentes', 1], ['min', 3]], ['Descubre 15 combinaciones', ['combos', 15], ['idmin', 4]], ['Decide qué hacer con los 500', ['escandalo', 1], ['min', 3]],
  ['Cumple un encargo', ['encargos', 1], ['min', 2]], ['Saca un juego con 80 de nota', ['nota', 80], ['idmin', 5]], ['Haz una reforma en una planta', ['reformas', 1], ['min', 2]], ['Enciende una Granja de GPUs', ['ia', 'granja', 1], ['min', 3]], ['Ten a 4 personas en la plantilla', ['gente', 4], ['idmin', 5]],
  ['Reúne 5 de slop y pivota', ['pivotes', 1], ['hype', 100]], ['Gasta slop en algo', ['slopn', 1], ['min', 5]], ['Contrata un Modelo Razonador', ['ia', 'razonador', 1], ['min', 4]], ['Sube a alguien al nivel 5', ['nivel', 5], ['idmin', 8]],
  ['Vende humo en la bolsa con ganancia', ['pelotazos', 1], ['min', 4]], ['Pivota 3 veces', ['pivotes', 3], ['hype', 100]], ['Supera una palabra de moda', ['reto', 1], ['min', 8]], ['Contrata una IA que hace IAs', ['ia', 'iaia', 1], ['min', 5]], ['Saca un juego con 95 de nota', ['nota', 95], ['idmin', 10]],
  ['Llega a la Luna', ['ia', 'lunar', 1], ['min', 5]], ['Gana una gala', ['galas', 1], ['hype', 100]], ['Suma 6 niveles de palabras de moda', ['reto', 6], ['min', 10]], ['Convierte un planeta en cerebro', ['ia', 'cerebro', 1], ['min', 6]],
  ['Crea un universo', ['ia', 'universos', 1], ['min', 6]], ['Descubre 100 combinaciones', ['combos', 100], ['idmin', 20]], ['Alcanza La Singularidad™', ['ia', 'singular', 1], ['min', 10]], ['Abre la tapa', ['tapas', 1], ['min', 10]],
  ['Suma 15 niveles de palabras de moda', ['reto', 15], ['min', 20]], ['Gana una partida al ajedrez de oficina', ['rar', 'ajdv', 1], ['min', 10]], ['Completa 3 hoyos de minigolf', ['rar', 'hoyos', 3], ['min', 10]], ['Vence a 3 monstruos con la torre de pie', ['rar', 'kaiju', 3], ['min', 12]], ['Sube 3 pisos en una partida de pinball', ['rar', 'pisosp', 3], ['min', 15]], ['Ten 40 mejoras de oficina', ['rar', 'pasn', 40], ['min', 20]], ['Déjales firmar', ['final', 1], ['min', 30]]
];

// ---------- Manos levantadas ---------- lo que dice cada persona de los 500 cuando le haces caso
DATOS.manos = {
  bugs: ['«Ese bug lo conozco. Es de la familia». Fuera todos los bugs.', '«Era una coma. Siempre es una coma». Cero bugs.', '«Lo he apagado y encendido, pero con cariño». Cero bugs.'],
  codigo: ['«Llevaba tres días hecho, pero nadie preguntaba». Un tercio del juego de golpe.', '«He juntado las dos funciones que hacían lo mismo». El proyecto avanza un buen trozo.', '«Tenía esto de otro trabajo. Es mío, tranquilo». El proyecto avanza un buen trozo.'],
  nota: ['«¿Y si el botón de saltar saltara?» El próximo juego saldrá mejor: +4 de nota.', '«A mi hija le aburre el nivel 2». Lo cambiáis: +4 de nota.', '«He quitado el tutorial. Se entiende igual». +4 de nota.']
};
// ---------- Reformas ---------- al tener 50 de una IA se elige una de dos. Duran lo que dure la empresa.
DATOS.REFORMA = 50;
DATOS.reformas = {
  propia: [['Sillas buenas', 'La IA Propia™ rinde ×4.', ['ia', 'propia', 4]], ['Té para todos', 'Todo el código ×1,25. La cafetera era ofensiva.', ['prod', 1.25]]],
  teclado: [['Corrector encendido', 'Los juegos salen con +3 de nota.', ['nota', 3]], ['Corrector apagado', 'El Teclado Predictivo rinde ×6. Sale lo que sale.', ['ia', 'teclado', 6]]],
  chatbot: [['Más pelota', 'Ganas el doble de fans. Les encanta su pregunta.', ['fans', 2]], ['Aprende a decir que no', 'Los juegos nacen con un 35 % menos de bugs.', ['bugs', 0.65]]],
  manos: [['Cinco dedos', 'Los juegos salen con +4 de nota.', ['nota', 4]], ['Dedos ilimitados', 'El Generador de Manos rinde ×7.', ['ia', 'manos', 7]]],
  agentes: [['Una reunión menos', 'Todo el código ×1,3.', ['prod', 1.3]], ['Un vendedor en cada enjambre', 'Las ventas suben un 40 %.', ['venta', 1.4]]],
  granja: [['Placas solares', 'Todas las IAs cuestan un 25 % menos.', ['precio', 0.75]], ['Enchufarse al pueblo', 'La Granja de GPUs rinde ×7.', ['ia', 'granja', 7]]],
  razonador: [['Que piense el doble', 'Ganas un 60 % más de I+D.', ['idmul', 1.6]], ['Que piense la mitad', 'Todo el código ×1,4. Contestaba lo mismo.', ['prod', 1.4]]],
  iaia: [['Receta secreta', 'Los juegos salen con +5 de nota.', ['nota', 5]], ['Croquetas para el barrio', 'Las ventas suben un 60 %.', ['venta', 1.6]]],
  lunar: [['Turismo espacial', 'Las ventas suben un 70 %.', ['venta', 1.7]], ['Sin gravedad no pesa el código', 'Todo el código ×1,5.', ['prod', 1.5]]],
  cerebro: [['Sueños lúcidos', 'Ganas el doble de I+D.', ['idmul', 2]], ['Insomnio', 'El Planeta Cerebro rinde ×8.', ['ia', 'cerebro', 8]]],
  universos: [['Universos con tiendas', 'Las ventas se doblan.', ['venta', 2]], ['Universos sin lunes', 'Todo el código ×1,7.', ['prod', 1.7]]],
  singular: [['Una ventanita', 'Los juegos salen con +8 de nota.', ['nota', 8]], ['Otra tetera', 'Todo el código ×2,5.', ['prod', 2.5]]]
};
// ---------- La vitrina ---------- objetos raros que aparecen jugando. Se quedan para siempre y suben hasta nivel 5
DATOS.NIVELVIT = 5;
DATOS.vitrina = [
  { id: 'taza', n: 'Taza de «Jefe regular»', d: 'Se la regalaron por votación.', ef: ['prod', 0.04] },
  { id: 'pato', n: 'Pato de goma ascendido', d: 'Escucha los bugs. No juzga.', ef: ['bugs', -0.04] },
  { id: 'disquete', n: 'Disquete del primer juego', d: 'Dentro hay 1,4 megas de orgullo.', ef: ['venta', 0.04] },
  { id: 'cactus', n: 'Cactus que sobrevivió al crunch', d: 'Nadie lo regó. Nadie pudo.', ef: ['prod', 0.04] },
  { id: 'dado', n: 'Dado de decisiones', d: 'Todas las caras dicen «depende».', ef: ['idmul', 0.05] },
  { id: 'medalla', n: 'Medalla de participación', d: 'Oro de chocolate. Falta un mordisco.', ef: ['fans', 0.06] },
  { id: 'cable', n: 'El cable que no sabemos de qué es', d: 'No lo desenchufes.', ef: ['prod', 0.05] },
  { id: 'pizza', n: 'Porción fosilizada', d: 'De la jam de 2011. Aún huele.', ef: ['hype', 0.05] },
  { id: 'radio', n: 'Transistor de Bangalore', d: 'Coge una emisora que solo pone teclados.', ef: ['venta', 0.04] },
  { id: 'foto', n: 'Foto de equipo (caben 500)', d: 'Hecha desde un helicóptero.', ef: ['fans', 0.06] },
  { id: 'bola', n: 'Bola de cristal con nieve', d: 'Predice que la vas a agitar.', ef: ['idmul', 0.05] },
  { id: 'gorro', n: 'Gorro de becario eterno', d: 'Íñigo no se lo quita ni para dormir.', ef: ['prod', 0.04] },
  { id: 'tecla', n: 'La tecla Intro original', d: 'Con marca de dedo.', ef: ['clic', 0.2] },
  { id: 'contrato', n: 'Contrato escrito en una servilleta', d: 'Vale lo mismo que los otros.', ef: ['venta', 0.05] },
  { id: 'llave', n: 'Llave de la sala de reuniones', d: 'La única copia. Escóndela bien.', ef: ['prod', 0.05] },
  { id: 'tetera', n: 'La tetera primigenia', d: 'Estaba aquí antes que la inteligencia.', ef: ['nota', 0.6] }
];
// ---------- Game jam ---------- palabras para escribir a contrarreloj
DATOS.jam = 'slop bug parche token prompt humo cafe pixel demo beta sprite crunch agente modelo bucle remake datos mando nivel sinergia croqueta tetera becario inversor teclado bangalore algoritmo servidor compilar singularidad multijugador hiperrealista'.split(' ');
// ---------- Encargos ---------- (gente que quiere un juego muy concreto)
DATOS.clientes = [
  ['Un ayuntamiento', 'Queremos modernizarnos. Que salga la rotonda.'], ['Tu cuñado', 'Tengo una idea buenísima. Tú solo la programas.'], ['Marca de yogures', 'Que se note el yogur, pero sutil. Muy grande.'],
  ['Inversor nervioso', 'Lo que sea, pero que lleve IA en el título.'], ['Colegio San Cosme', 'Educativo, pero que no se den cuenta.'], ['Influencer con prisa', 'Lo anuncié ayer. ¿Lo tienes?'],
  ['Museo del Clip', 'Nuestro público es fiel. Son siete.'], ['Un señor de Cuenca', 'Es para mí. Pago por adelantado y en monedas.'], ['Aerolínea barata', 'Para distraer en los retrasos. Que sea largo.'],
  ['La abuela de Íñigo', 'Algo que se vea con letra grande, hijo.'], ['Startup rival', 'Es para un amigo. Un amigo que os admira.'], ['Ministerio de Algo', 'Rellene el formulario 27-B antes de leer esto.'],
  ['Club de petanca', 'Con física realista. Lo demás nos da igual.'], ['Grupo de metal', 'Oscuro. Más oscuro. Con un gato.'], ['Banco simpático', 'Que enseñe a ahorrar y también a pedir créditos.'], ['Un perro muy rico', 'Guau. (Adjunta cheque.)']
];
// ---------- La Bolsa de Humo ---------- (precio de referencia y nervio de cada valor)
DATOS.valores = [
  { id: 'nft', n: 'Monos en JPG', d: 'Dibujos de monos. Únicos, salvo por el clic derecho.', b: 60, s: 1.6, ic: 'gatos' }, { id: 'gafas', n: 'Gafas del futuro', d: 'Llevan siendo el futuro desde 1995.', b: 90, s: 1, ic: 'ojo' },
  { id: 'nevera', n: 'Neveras con IA', d: 'Opinan de tu cena y venden tus datos lácteos.', b: 110, s: 0.7, ic: 'cocina' }, { id: 'coche', n: 'Coches voladores', d: 'Salen el año que viene. Cada año.', b: 140, s: 1.3, ic: 'carreras' },
  { id: 'agua', n: 'Agua embotellada cuántica', d: 'Está mojada y seca hasta que la abres.', b: 80, s: 1.15, ic: 'id' }
];

// ---------- Noticias ----------
DATOS.noticias = [
  'Una startup vende silencio por suscripción. La versión gratis incluye anuncios.', 'Un robot aspirador pide una excedencia para encontrarse a sí mismo.', 'El 40 % de los correos ya los escriben y los leen máquinas. El otro 60 % son de tu tía.', 'Abre el primer restaurante sin comida: «Es una experiencia».', 'Un influencer pasa 24 horas sin decir "literalmente". Está estable.', 'Actualizan el diccionario: "gratis" ahora lleva asterisco.', 'Un juego anuncia que no tendrá pase de batalla. Suben sus acciones y baja su presidente.', 'La niebla demanda a la nube por competencia desleal.', 'Un pueblo entero gana un concurso de mirar a la pantalla de carga.', 'Inventan un botón que no hace nada. Ya tiene 12 millones de usuarios.', 'Un CEO predice el fin del trabajo desde su tercera reunión del día.', 'Sacan un reloj inteligente que sabe la hora, pero prefiere hablar de ti.', 'Un gato consigue la verificación oficial antes que el ayuntamiento.', 'Se agota el humo. Los inversores piden calma y un mechero.', 'Una impresora funciona a la primera. Se investiga.', 'Un videojuego incluye un nivel para hacer la declaración. Es el más jugado.', 'Los coches voladores se retrasan por el tráfico.', 'Nace un movimiento a favor de los tutoriales que se pueden saltar.', 'La palabra del año es "sinergia". Nadie ha votado por ella.', 'Un estudio independiente depende de otro estudio independiente.',
  'Una IA aprueba el examen de conducir. El coche, no.', 'Dimite el inventor del botón "Aceptar todo".', 'Estudio: 9 de cada 10 estudios los ha escrito el décimo.',
  'Lanzan una nevera con IA que opina de tu cena.', 'Un juego sale terminado y sus creadores piden disculpas.', 'La bolsa sube porque alguien ha dicho "agéntico" en un ascensor.',
  'Detenido un hombre por leer las condiciones de uso.', 'Un chatbot se declara a otro chatbot. Los dos responden "¡excelente pregunta!".', 'Suben las GPUs. Bajan los pantalones de los fundadores.',
  'Un pueblo cambia su nombre a Servidor de Arriba.', 'El juego más esperado del año vuelve a ser el del año pasado.', 'Descubren que la nube era el ordenador de un señor de Cuenca.',
  'Nuevo récord: un tutorial de 11 horas para un juego de 2.', 'Una IA pinta un bodegón. La pera tiene cinco dedos.', 'Los expertos recomiendan apagar y volver a encender el sector.'
];
DATOS.noticias500 = [
  'Divya: «He leído el prompt del cliente en voz alta. Hemos aplaudido por no llorar».', 'Karthik: «Llevamos 40 minutos fingiendo que "cargamos". Se está bien».', 'Lakshmi: «He puesto mi nombre en un comentario del código. A ver quién lo encuentra».', 'Nikhil: «Me han pedido una alucinación. He dicho que el jefe programa».', 'Farah: «Hoy cumplo diez años como inteligencia de última generación».', 'Joseph: «El café de la máquina sabe a máquina. En eso sí somos auténticos».', 'Asha: «El modelo nuevo somos nosotros con la silla más alta».', 'Leela: «Me ha dado las gracias un usuario. Lo hemos impreso».',
  'Priya: «El cliente pide que sea "más IA". Le he puesto un degradado morado».', 'Arjun: «Me han preguntado si soy un robot. He tardado 0,3 segundos en decir que no. Sospechoso».',
  'Kavya: «He arreglado 40 bugs y he comido. En ese orden, por desgracia».', 'Rohan: «Si alguien pregunta, me llamo Módulo de Atención 7».',
  'Meera: «El jefe dice "red neuronal" y señala el router».', 'Vikram: «He optimizado el motor. Ahora la presentación dice que lo hizo el modelo».',
  'Ananya: «Somos el único modelo que pide la baja por paternidad».', 'Sanjay: «Me han pedido que responda más despacio, que se nota».'
];

// ---------- Logros ---------- (cada uno da +1 % de código)
// v: [tipo, valor, valor2]
DATOS.logros = [
  ['Hola, mundo', 'Publica tu primer juego.', ['juegos', 1]], ['Serie B', 'Publica 10 juegos.', ['juegos', 10]], ['Fábrica de churros', 'Publica 50 juegos.', ['juegos', 50]], ['Tienda saturada', 'Publica 200 juegos.', ['juegos', 200]], ['Más juegos que jugadores', 'Publica 1.000 juegos.', ['juegos', 1000]],
  ['Los 500', 'Contrata tu IA Propia™.', ['ia', 'propia', 1]], ['5.000 mentes', 'Ten 10 grupos de 500.', ['ia', 'propia', 10]], ['Una ciudad entera', 'Ten 100 grupos de 500.', ['ia', 'propia', 100]], ['Bangalore somos todos', 'Ten 250 grupos de 500.', ['ia', 'propia', 250]],
  ['Palabra del medio', 'Ten 50 Teclados.', ['ia', 'teclado', 50]], ['¡Excelente logro!', 'Ten 50 Chatbots.', ['ia', 'chatbot', 50]], ['Manos arriba', 'Ten 50 Generadores.', ['ia', 'manos', 50]], ['Esto podía ser un correo', 'Ten 50 Enjambres.', ['ia', 'agentes', 50]], ['Se va la luz', 'Ten 50 Granjas.', ['ia', 'granja', 50]], ['Hola (razonado)', 'Ten 50 Razonadores.', ['ia', 'razonador', 50]], ['Familia numerosa', 'Ten 50 IAs que hacen IAs.', ['ia', 'iaia', 50]], ['Un pequeño paso', 'Ten 1 Centro Lunar.', ['ia', 'lunar', 1]], ['Mente azul', 'Ten 1 Cerebro Planetario.', ['ia', 'cerebro', 1]], ['Dios juega a los datos', 'Ten 1 Simulador de Universos.', ['ia', 'universos', 1]], ['Siempre fueron ellos', 'Ten 1 Singularidad™.', ['ia', 'singular', 1]],
  ['Para un café', 'Gana 1.000 €.', ['ganado', 1e3]], ['Para una cafetera', 'Gana 1 millón.', ['ganado', 1e6]], ['Para la marca de café', 'Gana 1.000 millones.', ['ganado', 1e9]], ['Para el país del café', 'Gana 1 billón.', ['ganado', 1e12]], ['Para el concepto de café', 'Gana mil billones.', ['ganado', 1e15]], ['Ya no queda café', 'Gana un trillón.', ['ganado', 1e18]],
  ['Notable', 'Publica un juego con 80 de nota.', ['nota', 80]], ['Obra maestra', 'Publica un juego con 95 de nota.', ['nota', 95]], ['Perfección con cinco dedos', 'Publica un juego con 100 de nota.', ['nota', 100]], ['Aquí huele raro', 'Publica un juego con menos de 15 de nota.', ['mala', 15]],
  ['Familia y amigos', 'Consigue 100 fans.', ['fans', 100]], ['Comunidad tóxica', 'Consigue 100.000 fans.', ['fans', 1e5]], ['Religión', 'Consigue 100 millones de fans.', ['fans', 1e8]],
  ['Alquimista', 'Descubre 20 combinaciones.', ['combos', 20]], ['Enciclopedia', 'Descubre 75 combinaciones.', ['combos', 75]], ['Lo he visto todo', 'Descubre las 192 combinaciones.', ['combos', 192]],
  ['Manos a la obra', 'Escribe 1.000 veces a mano.', ['clics', 1000]], ['Túnel carpiano', 'Escribe 10.000 veces a mano.', ['clics', 10000]], ['Insecticida', 'Aplasta 100 bugs.', ['aplastados', 100]], ['Exterminador', 'Aplasta 1.000 bugs.', ['aplastados', 1000]],
  ['Caza de altura', 'Pincha 5 inversores en globo.', ['globos', 5]], ['Ronda de financiación', 'Pincha 50 inversores en globo.', ['globos', 50]],
  ['Con la verdad por delante', 'Haz socios a los 500.', ['verdad', 1]], ['Son IAs con cuerpo', 'Niega el escándalo.', ['negado', 1]],
  ['Pivotar es de sabios', 'Pivota por primera vez.', ['pivotes', 1]], ['Emprendedor en serie', 'Pivota 5 veces.', ['pivotes', 5]], ['Ya no sé a qué me dedico', 'Pivota 20 veces.', ['pivotes', 20]],
  ['A la moda', 'Publica 10 juegos del género de moda.', ['modas', 10]], ['Hype infinito', 'Llega a 100 de hype.', ['hype', 100]], ['Decisiones, decisiones', 'Resuelve 25 sucesos.', ['sucesos', 25]],
  ['Plantilla completa', 'Reúne a las 16 personas (y animales).', ['gente', 16]], ['Mentora', 'Sube a alguien al nivel 20.', ['nivel', 20]], ['Trilogía', 'Publica una tercera parte.', ['saga', 3]], ['Fast & Fantasy XII', 'Publica una duodécima parte.', ['saga', 12]],
  ['Palabrero', 'Supera las seis palabras de moda.', ['retos6', 1]], ['Diccionario entero', 'Suma 30 niveles de palabras de moda.', ['reto', 30]], ['Discurso preparado', 'Gana una gala.', ['galas', 1]], ['Estantería reforzada', 'Gana 25 galas.', ['galas', 25]],
  ['¿Hay alguien ahí?', 'Abre la tapa de La Singularidad™.', ['tapas', 1]], ['Muy abierta', 'Abre la tapa 5 veces.', ['tapas', 5]], ['Créditos', 'Déjales firmar.', ['final', 1]], ['El cliente siempre tiene la razón', 'Cumple 10 encargos.', ['encargos', 10]], ['El cliente nunca tiene la razón', 'Cumple 100 encargos.', ['encargos', 100]], ['Hágalo usted mismo', 'Haz 12 reformas en total.', ['reformas', 12]], ['Vendedor de humo', 'Vende un valor por el doble de lo que costó.', ['dobles', 1]], ['El lobo de Bangalore', 'Vende con ganancia 50 veces.', ['pelotazos', 50]], ['Se llama escuchar', 'Atiende 25 manos levantadas entre los 500.', ['ayudas', 25]], ['Puerta abierta', 'Atiende 200 manos levantadas.', ['ayudas', 200]], ['Primero yo', 'Písale un estreno a Humo.ai.', ['pisados', 1]], ['Monopolio de la prisa', 'Písale 20 estrenos a Humo.ai.', ['pisados', 20]], ['Anticuario', 'Encuentra 5 objetos de la vitrina.', ['vitrina', 5]], ['Conservadora del museo', 'Encuentra los 16 objetos de la vitrina.', ['vitrina', 16]], ['Mecanógrafa', 'Escribe 10 palabras en una game jam.', ['jamMax', 10]], ['Dedos de fuego', 'Escribe 18 palabras en una game jam.', ['jamMax', 18]], ['Un googol de euros', 'Gana 10 elevado a 100.', ['ganado', '1e100']],
  ['Unidad de rescate', 'Haz 5 expediciones a internet profundo.', ['rar', 'expedH', 5]],
  ['Arqueología digital', 'Encuentra 12 reliquias.', ['rar', 'reliq', 12]],
  ['Museo del foro', 'Encuentra las 24 reliquias.', ['rar', 'reliq', 24]],
  ['Un gato menos', 'Gana un juicio.', ['rar', 'gatosv', 1]],
  ['Jurisprudencia felina', 'Vence a 10 gatos.', ['rar', 'gatosv', 10]],
  ['Mano verde', 'Descubre 8 semillas.', ['rar', 'semillas', 8]],
  ['La frase perfecta', 'Cosecha la frase perfecta.', ['rar', 'frase', 1]],
  ['Al mando', 'La paloma ha decidido 25 cosas.', ['rar', 'palo', 25]],
  ['Politeísmo', 'Sienta a tres dioses.', ['rar', 'dios', 3]],
  ['Coleccionista de ausencias', 'Recupera 5 conceptos.', ['rar', 'recu', 5]],
  ['Cadena de montaje', 'Llega a 1.000 de valor por minuto en la fábrica.', ['rar', 'fab', 1000]],
  ['Porque sí', 'Supera un reto absurdo.', ['rar', 'retosn', 1]],
  ['Porque sí, pero mucho', 'Supera 10 niveles de retos.', ['rar', 'retosn', 10]],
  ['¿Qué juego es este?', 'Supera 3 giros de género.', ['rar', 'giros', 3]],
  ['Seis bocas que alimentar', 'Ten las seis mascotas.', ['rar', 'masc', 6]],
  ['Terror de la oficina', 'Vence a 15 rivales con tus mascotas.', ['rar', 'peleas', 15]],
  ['Álbum lleno', 'Consigue los 36 cromos.', ['rar', 'cromos', 36]],
  ['Sin ratón, mejor', 'Usa 30 atajos.', ['rar', 'atajos', 30]],
  ['Sinergias', 'Reestructura la cadena de mando.', ['rar', 'rees', 1]],
  ['Orquesta de uno', 'Suma 100 niveles de oficios.', ['rar', 'ofi', 100]],
  ['Donde no llega la fibra', 'Baja 5 plantas a oscuras.', ['rar', 'osc', 5]],
  ['El Módem', 'Baja 15 plantas a oscuras.', ['rar', 'osc', 15]],
  ['Orgullo ajeno', 'Tu héroe llega solo al nivel 20.', ['rar', 'heroe', 20]],
  ['Es martes', 'Llega al martes.', ['rar', 'lunes', 1]],
  ['Semana laboral', 'Llega al martes 5 veces.', ['rar', 'lunes', 5]],
  ['Miau cívico', 'Reúne 12 gatos en el desván.', ['rar', 'desvan', 12]],
  ['Un pequeño paso para un gato', 'Construye la nave de cartón.', ['rar', 'nave', 1]],
  ['Adiós, escritorio', 'Convierte tu escritorio en videojuegos.', ['rar', 'uni', 1]],
  ['Adiós a todo', 'Convierte ocho etapas del universo.', ['rar', 'uni', 8]],
  ['Compromiso', 'Pulsa la vaca 3 veces.', ['rar', 'vaca', 3]],
  ['Tecnología punta', 'Suelda 5 chips.', ['rar', 'chips', 5]],
  ['Ya no sé ni qué hago aquí', 'Abre todas las rarezas.', ['rar', 'abiertas', 104]],
  ['Lo he visto con mis ojos', 'Resuelve 6 sucesos distintos.', ['rar', 'sucesos', 6]],
  ['Álbum completo', 'Resuelve los 23 sucesos.', ['rar', 'sucesos', 23]],
  ['Aprendizaje automático', 'Que la IA de verdad sepa 150 palabras.', ['rar', 'palabras', 150]],
  ['Una joya nueva cada hora', 'Encuentra 6 estilos en la radio.', ['rar', 'estilos', 6]],
  ['Buena cobertura', 'Pesca 10 especies.', ['rar', 'peces', 10]],
  ['Contra la corriente', 'Pesca las 20 especies.', ['rar', 'peces', 20]],
  ['Bajo tierra', 'Llega a la planta −30.', ['rar', 'ascens', 30]],
  ['El centro del edificio', 'Llega a la planta −100.', ['rar', 'ascens', 100]],
  ['Está todo relacionado', 'Une 5 cosas en el corcho.', ['rar', 'hilos', 5]],
  ['Quinientas sillas', 'Une todo lo que se puede unir.', ['rar', 'hilos', 94]],
  ['Exterminio', 'Supera el nivel 5 de la caza.', ['rar', 'caza', 5]],
  ['Fin de temporada', 'Supera el nivel 12 de la caza.', ['rar', 'caza', 12]],
  ['Tormenta de ideas', 'Suelta 200 bolas.', ['rar', 'bolas', 200]],
  ['Arqueología de software', 'Desentierra 6 fósiles distintos.', ['rar', 'fosiles', 6]],
  ['Hola otra vez, mundo', 'Desentierra los 18 fósiles.', ['rar', 'fosiles', 18]],
  ['Quórum', 'Aprueba 3 actas en la asamblea.', ['rar', 'actas', 3]],
  ['Pensamiento único', 'Consigue que casi todos opinen igual el día de la votación.', ['rar', 'unan', 1]],
  ['Pura raza', 'Cría un juego con 60 puntos de genes.', ['rar', 'cria', 60]],
  ['Pedigrí', 'Entrega 8 pedidos del criadero.', ['rar', 'pedidosC', 8]],
  ['Ronda semilla', 'Supera 3 rondas en la reunión con inversores.', ['rar', 'reunion', 3]],
  ['Ronda de serie J', 'Supera 10 rondas en la reunión con inversores.', ['rar', 'reunion', 10]],
  ['Puro humo', 'Consigue 5.000 con una sola jugada.', ['rar', 'manop', 5000]],
  ['Ingeniería de prompts', 'Descubre 3 combinaciones del prompt maestro.', ['rar', 'juntos', 3]],
  ['Susurrar a la máquina', 'Descubre las 18 combinaciones del prompt maestro.', ['rar', 'juntos', 18]],
  ['Silencio', 'Deja el otro lado sin un solo juego.', ['rar', 'silencios', 1]],
  ['Menos es más', 'Consigue el silencio seis veces.', ['rar', 'silencios', 6]],
  ['Normas de convivencia', 'Que las reglas de la casa se cumplan 200 veces.', ['rar', 'reglas', 200]],
  ['Burocracia pura', 'Escribe una regla que sirva para no hacer nada.', ['rar', 'reglaz', 1]],
  ['Gracias por tu opinión', 'Aguanta 5 oleadas de reseñas.', ['rar', 'oleadas', 5]],
  ['Mayormente positivas', 'Aguanta 20 oleadas de reseñas.', ['rar', 'oleadas', 20]],
  ['Cerrajería', 'Abre 6 cerraduras de la puerta que no estaba.', ['rar', 'cerraduras', 6]],
  ['Quinientos uno', 'Entra en la última habitación.', ['rar', 'silla', 1]],
  ['Menú completo', 'Consigue un sello del menú del día.', ['rar', 'sellos', 1]],
  ['Cliente habitual', 'Consigue siete sellos del menú del día.', ['rar', 'sellos', 7]],
  ['Ya cotiza en bolsa', 'Fusiona hasta tener una multinacional.', ['rar', 'fusion', 7]],
  ['Libre competencia', 'Fusiona hasta tener La Empresa.', ['rar', 'fusion', 9]],
  ['Llama el Estado', 'Fusiona La Empresa consigo misma.', ['rar', 'fusion', 10]],
  ['Voz propia', 'Consigue una estrella en el karaoke.', ['rar', 'estrellasK', 1]],
  ['Gira de despedida', 'Consigue las 18 estrellas del karaoke.', ['rar', 'estrellasK', 18]],
  ['Hay alguien dentro', 'Abre el segundo estudio de dentro.', ['rar', 'capas', 2]],
  ['Tortugas hasta abajo', 'Llega al último estudio de dentro.', ['rar', 'capas', 8]],
  ['No soy humano', 'Supera 5 pruebas de robot seguidas.', ['rar', 'robotz', 5]],
  ['Certificado de máquina', 'Supera 20 pruebas de robot seguidas.', ['rar', 'robotz', 20]],
  ['Lo de Marisol', 'Consigue la postal de la Nevera.', ['rar', 'pnevera', 1]],
  ['Robo de guante blanco', 'Consigue la postal del cuadro.', ['rar', 'pcuadro', 1]],
  ['Cinco minutos más', 'Consigue la postal del sueño.', ['rar', 'psueno', 1]],
  ['Un pequeño queso', 'Consigue la postal de la Luna.', ['rar', 'pqueso', 1]],
  ['Innecesariamente complicado', 'Aprueba 5 planos del armatoste.', ['rar', 'armat', 5]],
  ['Doctorado en botones', 'Aprueba los 20 planos del armatoste.', ['rar', 'armat', 20]],
  ['Efecto mariposa', 'Una bola con 40 toques antes del botón.', ['rar', 'armar', 40]],
  ['Mejor que la oficina técnica', 'Iguala el récord de la oficina técnica en 5 planos.', ['rar', 'armac', 5]],
  ['El yogur tenía nombre', 'Resuelve un caso en ¿Quién ha sido?', ['rar', 'casosq', 1]],
  ['Se nota en la cara', 'Resuelve un caso con 2 preguntas sin gastar.', ['rar', 'olfato', 2]],
  ['Hola, buenos días', 'Conoce a 100 de los 500.', ['rar', 'conoces', 100]],
  ['Quinientos nombres', 'Conoce a los 500.', ['rar', 'conoces', 500]],
  ['640 K bastan', 'Encuentra un disquete en la máquina del 87.', ['rar', 'disqw', 1]],
  ['Arqueología del sótano', 'Encuentra los 12 disquetes.', ['rar', 'disqw', 12]],
  ['Se muerde la cola', 'Come 25 manzanas con la serpiente.', ['rar', 'manzw', 25]],
  ['La máquina que decía sí', 'Sube la máquina del 87 a la planta 0.', ['rar', 'subew', 1]],
  ['Bola extra', 'Haz 20.000 puntos en el pinball.', ['rar', 'puntosp', 20000]],
  ['Al ático en bola', 'Sube 10 pisos en una partida de pinball.', ['rar', 'pisosp', 10]],
  ['Todas a la vez', 'Consigue 5 multibolas.', ['rar', 'multip', 5]],
  ['Campeonato del bar', 'Haz 500.000 puntos en el pinball.', ['rar', 'puntosp', 500000]],
  ['Aquí cabe', 'Haz 800 puntos en el trastero.', ['rar', 'puntost', 800]],
  ['Se va, ofendido', 'Vacía 10 casillas con gato.', ['rar', 'gatost', 10]],
  ['Doctorado en maleteros', 'Haz 6.000 puntos en el trastero.', ['rar', 'puntost', 6000]],
  ['A su atención', 'Haz 500 puntos en el correo neumático.', ['rar', 'puntosu', 500]],
  ['Contiene gato', 'Entrega 20 cápsulas con gato.', ['rar', 'gatosu', 20]],
  ['Medio millar de cápsulas', 'Entrega 500 cápsulas.', ['rar', 'enviosu', 500]],
  ['Todo recto', 'Haz 5.500 puntos en el correo neumático.', ['rar', 'puntosu', 5500]],
  ['Sitio en la estantería', 'Consigue 10 copas.', ['rar', 'copas', 10]],
  ['De cartón', 'Consigue una copa de cartón, la buena.', ['rar', 'cartones', 1]],
  ['Hay que quitarles el polvo', 'Consigue 50 copas.', ['rar', 'copas', 50]],
  ['¿Sueñan las ovejas con IAs?', 'Desenreda una constelación.', ['rar', 'conste', 1]],
  ['Cartografía', 'Desenreda 12 constelaciones.', ['rar', 'conste', 12]],
  ['Pulso de acero', 'Desenreda una moviendo muy pocas estrellas.', ['rar', 'constef', 1]],
  ['Ver para creer', 'Encuentra a alguien escondido con las gafas raras.', ['rar', 'escon', 1]],
  ['Vista cansada', 'Encuentra a 12 escondidos.', ['rar', 'escon', 12]],
  ['Nadie más se esconde', 'Encuentra a los 24 escondidos.', ['rar', 'escon', 24]],
  ['Aquí cabe otro', 'Apila 10 servidores.', ['rar', 'pilar', 10]],
  ['La nube era esto', 'Llega a las nubes apilando servidores.', ['rar', 'pilar', 20]],
  ['Servidores en órbita', 'Apila 50 servidores.', ['rar', 'pilar', 50]],
  ['Diez de diez', 'Clava 10 servidores seguidos.', ['rar', 'pilac', 10]],
  ['Se acabó el mapa', 'Apila 110 servidores.', ['rar', 'pilar', 110]],
  ['Me alejo un momento', 'Llega a ver tu taza con el telescopio.', ['rar', 'zoolej', 5]],
  ['Qué pequeño es todo', 'Llega a ver el planeta.', ['rar', 'zoolej', 10]],
  ['Hola a quien esté ahí', 'Descubre en qué escritorio está tu universo.', ['rar', 'zoolej', 14]],
  ['Eterno retorno', 'Da la vuelta entera con el telescopio.', ['rar', 'zoovu', 1]],
  ['Con pepitas y todo', 'Acierta 6 campanadas en un mismo año.', ['rar', 'uvast', 6]],
  ['Año redondo', 'Acierta las doce campanadas.', ['rar', 'uvasr', 1]],
  ['Siete vidas, siete años', 'Consigue 7 años redondos.', ['rar', 'uvasr', 7]],
  ['¿Está enchufada?', 'Arregla una avería de la impresora.', ['rar', 'averias', 1]],
  ['RTFM', 'Completa el manual de la impresora.', ['rar', 'manuali', 12]],
  ['Se imprime solo', 'Imprime 100.000 folios.', ['rar', 'folios', 1e5]],
  ['En mi ordenador funciona', 'Supera 5 pruebas de calidad en una tanda.', ['rar', 'pruebasc', 5]],
  ['Probado en personas', 'Supera 25 pruebas en una tanda.', ['rar', 'pruebasc', 25]],
  ['Doce géneros, doce sellos', 'Aprueba los doce géneros en Calidad.', ['rar', 'aptos', 12]],
  ['Café para toda la planta', 'Llega a 600 de energía en el reactor de café.', ['rar', 'reacm', 2]],
  ['Autosuficiencia', 'Llega a cien mil de energía en el reactor.', ['rar', 'reacm', 5]],
  ['Sabe un poco a lápiz', 'Llega a treinta millones de energía en el reactor.', ['rar', 'reacm', 8]],
  ['No era para tanto', 'Haz explotar 25 piezas del reactor.', ['rar', 'reacb', 25]],
  ['Con pañuelos', 'Acaba una temporada de la telenovela con un 45 % de audiencia.', ['rar', 'novr', 45]],
  ['El país entero en casa', 'Acaba una temporada de la telenovela con un 65 % de audiencia.', ['rar', 'novr', 65]],
  ['Hoy no me puedo levantar del sofá', 'Consigue 6 temporadas premiadas.', ['rar', 'novp', 6]],
  ['Lo sabía desde el principio', 'Cierra un cabo suelto de hace ocho capítulos.', ['rar', 'novv', 8]],
  ['Hola, mundo', 'Supera 3 niveles del becario programable.', ['rar', 'becn', 3]],
  ['Recursividad', 'Supera 15 niveles del becario programable.', ['rar', 'becn', 15]],
  ['Quince años de experiencia', 'Supera 40 niveles del becario programable.', ['rar', 'becn', 40]],
  ['Código limpio', 'Resuelve 10 niveles del becario con una solución elegante.', ['rar', 'bece', 10]],
  ['Hasta mañana', 'Sobrevive a una jornada en Superviviente del lunes.', ['rar', 'hord', 1]],
  ['Por fin es viernes', 'Sobrevive a cinco días seguidos en Superviviente del lunes.', ['rar', 'hord', 5]],
  ['Bandeja de entrada a cero', 'Cierra 1.000 asuntos en una sola jornada.', ['rar', 'horr', 1000]],
  ['Nunca más será lunes', 'Acaba con el lunes en persona.', ['rar', 'horl', 1]],
  ['Se nota que es un gato', 'Restaura 6 fotocopias.', ['rar', 'fotn', 6]],
  ['Archivo municipal', 'Restaura 36 fotocopias.', ['rar', 'fotn', 36]],
  ['Memoria fotográfica', 'Restaura las 72 fotocopias.', ['rar', 'fotn', 72]],
  ['Pulso firme', 'Restaura 12 fotocopias sin una sola pista.', ['rar', 'fotl', 12]],
  ['Media pensión', 'Atiende a 25 huéspedes en el Hotel Bicho.', ['rar', 'hotn', 25]],
  ['Cinco estrellas y seis patas', 'Consigue 100 reseñas perfectas en el Hotel Bicho.', ['rar', 'hot5', 100]],
  ['Vistas a la nube', 'Construye las ocho plantas del Hotel Bicho.', ['rar', 'hotp', 6]],
  ['Completo', 'Atiende a 2.500 huéspedes en el Hotel Bicho.', ['rar', 'hotn', 2500]],
  ['Persona araña, sin licencia', 'Sube 300 metros por la fachada.', ['rar', 'facr', 300]],
  ['Donde acaba la torre', 'Sube 1.000 metros por la fachada.', ['rar', 'facr', 1000]],
  ['Archivo, Edición, Ver', 'Sube 3.500 metros por la fachada.', ['rar', 'facr', 3500]],
  ['¿Me dejas pasar?', 'Recoge 60 pases en la fachada.', ['rar', 'facl', 60]],
  ['Mi primer borrón', 'Suelta un dibujo tuyo en la torre.', ['rar', 'dibn', 1]],
  ['Vecindario pintoresco', 'Llena la acera con seis dibujos.', ['rar', 'dibn', 6]],
  ['Bellas artes', 'Suma 480 puntos de crítica entre tus dibujos.', ['rar', 'dibp', 480]],
  ['Vale, me lo pienso', 'Convence a 10 personas en rondas de inversión.', ['rar', 'ivsf', 10]],
  ['Semilla plantada', 'Cierra una ronda de inversión.', ['rar', 'ivsg', 1]],
  ['Abecedario financiero', 'Cierra hasta la serie D.', ['rar', 'ivsg', 5]],
  ['Tormenta en una taza', 'Apunta 20 conceptos en la pizarra.', ['rar', 'alqn', 20]],
  ['Pensamiento lateral', 'Apunta 80 conceptos en la pizarra.', ['rar', 'alqn', 80]],
  ['Está todo inventado', 'Apunta los 144 conceptos de la pizarra.', ['rar', 'alqn', 144]],
  ['¿A qué planta va?', 'Supera 3 días en la portería.', ['rar', 'pord', 3]],
  ['Autoridad con gorra', 'Supera 10 días en la portería.', ['rar', 'pord', 10]],
  ['Todo en regla', 'Haz 5 días perfectos en la portería.', ['rar', 'porl', 5]],
  ['Otra vez el 32', 'Encuentra un final para el 32 de diciembre.', ['rar', 'd32f', 1]],
  ['Me lo sé de memoria', 'Llena la libreta del 32 de diciembre.', ['rar', 'd32k', 21]],
  ['33 de diciembre', 'Encuentra los siete finales del 32.', ['rar', 'd32f', 7]],
  ['Sin correr y en fila', 'Supera 3 simulacros de evacuación.', ['rar', 'evan', 3]],
  ['Edificio vacío', 'Supera los doce simulacros.', ['rar', 'evan', 12]],
  ['Ni un tobillo', 'Consigue 32 estrellas en los simulacros.', ['rar', 'evae', 32]],
  ['Todo el mundo fuera', 'Saca a 500 personas del edificio.', ['rar', 'evas', 500]],
  ['No era paloma1', 'Adivina 5 contraseñas de Paloma.', ['rar', 'clvn', 5]],
  ['Todos los cajones', 'Adivina 24 contraseñas de Paloma.', ['rar', 'clvn', 24]],
  ['Lee la mente, y los clips', 'Adivina 8 contraseñas seguidas.', ['rar', 'clvr', 8]],
  ['Ascenso meteórico', 'Llega a presidencia en el organigrama.', ['rar', 'orgm', 7]],
  ['Arriba del todo', 'Llega a leyenda en el organigrama.', ['rar', 'orgm', 10]],
  ['Sabes dónde trabajas', 'Llega a la quinta pregunta del concurso.', ['rar', 'cncr', 5]],
  ['Diez de diez', 'Acierta las diez preguntas del concurso.', ['rar', 'cncw', 1]],
  ['Peón de oficina', 'Vence a tres rivales en el ajedrez de oficina.', ['rar', 'ajdv', 3]],
  ['Quien controla la impresora', 'Vence a los ocho rivales del ajedrez de oficina.', ['rar', 'ajdv', 8]],
  ['Derecho a quizá', 'Convence al botón Aceptar en el motín.', ['rar', 'mtnv', 1]],
  ['Convenio colectivo', 'Convence a toda la interfaz.', ['rar', 'mtnv', 8]],
  ['Ni un rasguño', 'Convence a alguien del motín sin que te dé nada.', ['rar', 'mtnp', 1]],
  ['Turno doble', 'Convence a doce piezas de la interfaz.', ['rar', 'mtnv', 12]],
  ['Tira y afloja', 'Imprime un número del cómic con 85 puntos o más.', ['rar', 'vinb', 1]],
  ['Novela gráfica', 'Imprime diez números del cómic con 85 puntos o más.', ['rar', 'vinb', 10]],
  ['Número redondo', 'Monta la mejor tira posible con lo que te ha tocado.', ['rar', 'vinx', 1]],
  ['Estás en silencio', 'Acaba una videollamada sin que te echen.', ['rar', 'vdcv', 1]],
  ['Podía ser un correo', 'Acaba las nueve videollamadas.', ['rar', 'vdcv', 9]],
  ['Voz de presentador', 'Reúne 24 estrellas en las videollamadas.', ['rar', 'vdce', 24]],
  ['Vecindad', 'Encuentra cinco formas que viven en el táper.', ['rar', 'tprn', 5]],
  ['Presidencia de escalera', 'Completa el álbum del táper.', ['rar', 'tprn', 18]],
  ['Cadena trófica', 'Que un táper aguante 500 días.', ['rar', 'tprr', 500]],
  ['Paso, paso, patada', 'Acaba una conga.', ['rar', 'cgav', 1]],
  ['La torre entera', 'Acaba las ocho congas.', ['rar', 'cgav', 8]],
  ['Esto no es una fila', 'Lleva a 14 personas detrás en una conga.', ['rar', 'cgal', 14]],
  ['Barra libre', 'Lleva a 300 personas a la barra.', ['rar', 'cgap', 300]],
  ['Solo quería una maceta', 'Cava hasta los 50 metros en el agujero.', ['rar', 'hyom', 49]],
  ['Antípodas', 'Atraviesa el planeta.', ['rar', 'hyov', 1]],
  ['Atajo habitual', 'Atraviesa el planeta tres veces.', ['rar', 'hyov', 3]],
  ['Todo estaba abajo', 'Encuentra las nueve cosas enterradas en el agujero.', ['rar', 'hyoh', 9]],
  ['Encantado, mi tarjeta', 'Supera cinco reuniones en el póker de tarjetas.', ['rar', 'pkrx', 5]],
  ['Trato cerrado', 'Gana una partida entera al póker de tarjetas.', ['rar', 'pkrw', 1]],
  ['Las cuentas cuadran', 'Haz 100.000 puntos con una sola mano.', ['rar', 'pkrr', 1e5]],
  ['Míster', 'Gana cinco rondas en la mesa táctica.', ['rar', 'tftx', 5]],
  ['Voto de calidad', 'Vence al Consejo en la mesa táctica.', ['rar', 'tftw', 1]],
  ['Incubadora humana', 'Que salga algo de un huevo.', ['rar', 'eggt', 1]],
  ['Familia numerosa', 'Saca ocho cosas distintas de los huevos.', ['rar', 'eggt', 8]],
  ['Al fondo del armario', 'Vuelve de otro universo con átomos.', ['rar', 'mvsn', 1]],
  ['Doctorado en todo', 'Vive bajo 20 leyes distintas.', ['rar', 'mvsl', 20]],
  ['El jurado en pie', 'Consigue 15 de 15 en la cabalgata.', ['rar', 'cbgx', 15]],
  ['Bolsillos pegajosos', 'Recoge 100 caramelos.', ['rar', 'cbgk', 100]],
  ['Cuesta abajo', 'Lleva la bola hasta la órbita.', ['rar', 'blnv', 6]],
  ['Todo dentro', 'Mete el universo en la bola.', ['rar', 'blnv', 14]],
  ['Inventario', 'Pega 40 clases de cosas en la bola.', ['rar', 'blnc', 40]],
  ['Vacío legal', 'Supera cinco salas de las normas.', ['rar', 'nrmv', 5]],
  ['Quien hizo la norma', 'Supera todas las salas de las normas.', ['rar', 'nrmv', 14]],
  ['El cable bueno', 'Desactiva un paquete.', ['rar', 'pqtw', 1]],
  ['Servicio técnico de sí', 'Desactiva seis paquetes seguidos.', ['rar', 'pqtr', 6]],
  ['Presidencia de escalera', 'Descubre 12 relaciones entre plantas.', ['rar', 'vcnv', 12]],
  ['Buena vecindad', 'Junta seis parejas de plantas que se lleven bien a la vez.', ['rar', 'vcnb', 6]],
  ['Ropa de cuadros', 'Completa 3 hoyos de minigolf.', ['rar', 'hoyos', 3]],
  ['Hoyo en uno', 'Mete la bola de un golpe.', ['rar', 'hoyos1', 1]],
  ['Reunión en el hoyo 18', 'Completa los 18 hoyos.', ['rar', 'hoyos', 18]],
  ['Socio del club', 'Haz 18 hoyos en su par o menos.', ['rar', 'hoyosp', 18]],
  ['Estaba trabajando', 'Disimula cuando pase la jefa.', ['rar', 'visitasj', 1]],
  ['Persona del trimestre', 'Supera 5 visitas de la jefa seguidas.', ['rar', 'rachaj', 5]],
  ['No es lo que parece', 'Que la jefa te pille jugando.', ['rar', 'pillada', 1]],
  ['Química de recreo', 'Descubre 3 mezclas en el arenero.', ['rar', 'granos', 3]],
  ['Todo reacciona', 'Descubre las 9 mezclas del arenero.', ['rar', 'granos', 9]],
  ['Alquimia industrial', 'Una máquina que dé 200 de oro por minuto.', ['rar', 'orom', 200]],
  ['¿Has visto eso?', 'Pilla un momento en la tele.', ['rar', 'momentos', 1]],
  ['Un canal más de los que hay', 'Pilla los momentos de los ocho canales.', ['rar', 'momentos', 8]],
  ['Tienes buena cara', 'Salúdate en el canal 0.', ['rar', 'canalc', 1]],
  ['Prevención de riesgos', 'Llega al segundo tramo de la carrera de sillas.', ['rar', 'tramos', 1]],
  ['Alunizaje con ruedas', 'Llega a la Luna en silla de oficina.', ['rar', 'tramos', 4]],
  ['Más allá del arcoíris', 'Llega al tramo 12 de la carrera de sillas.', ['rar', 'tramos', 12]],
  ['Con permiso', 'Adelanta a 300 sillas.', ['rar', 'adelant', 300]],
  ['La torre se levanta', 'Vence a un monstruo con la torre robot.', ['rar', 'kaiju', 1]],
  ['No era un monstruo', 'Vence al Gato de la Vecina.', ['rar', 'kaiju', 7]],
  ['Ganarle a un lunes', 'Vence al Lunes.', ['rar', 'kaiju', 8]],
  ['Seguro de hogar', 'Vence a 30 monstruos.', ['rar', 'kaiju', 30]],
  ['La culpa es del jungla', 'Gana una clasificatoria.', ['rar', 'ligav', 1]],
  ['De cartón a metal', 'Llega a Bronce en la clasificatoria.', ['rar', 'ligar', 2]],
  ['Podría haber sido profesional', 'Llega a Aspirante en la clasificatoria.', ['rar', 'ligar', 6]],
  ['Solo juego con este', 'Sube un personaje a maestría 10.', ['rar', 'ligam', 1]],
  ['Protocolo', 'Consigue una cena de empresa perfecta.', ['rar', 'cenas', 1]],
  ['Diplomacia', 'Consigue 12 cenas de empresa perfectas.', ['rar', 'cenas', 12]],
  ['Hay más pisos', 'Llega al ascensor del primer piso del pasillo B.', ['rar', 'hondo', 1]],
  ['Muy por debajo', 'Llega al piso −6 del pasillo B.', ['rar', 'hondo', 6]],
  ['Archivo muerto', 'Recoge 100 carpetas en el pasillo B.', ['rar', 'carpetas', 100]],
  ['Carta de Andorra', 'Consigue que un país reconozca el tuyo.', ['rar', 'recon', 1]],
  ['Asiento en la ONU', 'Consigue 15 reconocimientos.', ['rar', 'recon', 15]],
  ['Más que Teruel', 'Llega a 100.000 habitantes.', ['rar', 'habit', 1e5]],
  ['Bip', 'Resuelve 10 chats de soporte sin que te pillen.', ['rar', 'soporte', 10]],
  ['Test de Turing al revés', 'Encadena 8 chats seguidos pareciendo un robot.', ['rar', 'sopra', 8]],
  ['Mecenas', 'Compra 12 cuadros en la subasta.', ['rar', 'cuadros', 12]],
  ['Obra maestra', 'Cuelga un cuadro cuatro veces mejor que uno normal.', ['rar', 'obra', 4]],
  ['Era broma', 'Gasta 25 bromas a la empresa de enfrente.', ['rar', 'bromasn', 25]],
  ['Monopolio', 'Compra las ocho empresas de enfrente.', ['rar', 'rivales', 8]],
  ['Jefe de verdad', 'Delega cinco cosas.', ['rar', 'deleg', 5]]
];
if (typeof module !== 'undefined') module.exports = DATOS;
// ---------- Dentro de tus juegos ---------- cada nivel es un estudio metido en un juego del nivel de arriba, con peores gráficos
DATOS.dentro = [
  { id: 'gb', n: 'Consola de ladrillo', u: 'puntitos', d: 'Cuatro verdes y un altavoz con tos.', puerta: 'Uno de los juegos que hacen aquí también tiene una puerta.', hace: ['Becario de 8 píxeles', 'Fotocopiadora de cartuchos', 'Oficina de 2 bits'] },
  { id: 'cga', n: 'Ordenador del primo mayor', u: 'chirridos', d: 'Solo hay cian, magenta y arrepentimiento.', puerta: 'Hay un disquete que pone NO METER. Lo has metido.', hace: ['Primo mayor', 'Disquete doblado', 'Garaje con moqueta'] },
  { id: 'txt', n: 'Terminal', u: 'letras', d: 'La arroba eres tú. La letra S también eres tú. Es complicado.', puerta: 'La puerta es un signo más. Lo pone en el manual.', hace: ['Arroba en prácticas', 'Mazmorra de oficinas', 'Dragón de recursos humanos'] },
  { id: 'lcd', n: 'Calculadora', u: 'cifras', d: 'Alguien escribió 07734 y le dio la vuelta. Sigue saludando.', puerta: 'Si divides entre cero se abre un hueco.', hace: ['Señor que hace malabares', 'Tecla que se atasca', 'Placa solar del tamaño de una uña'] },
  { id: 'pix', n: 'Un píxel', u: 'encendidos', d: 'Es blanco. A veces es menos blanco.', puerta: 'Dentro del píxel se oye gente.', hace: ['Encenderlo', 'Encenderlo con ganas', 'Creer en él'] }
];
