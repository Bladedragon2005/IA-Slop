// IA-SLOP · contenido del juego. Aquí solo hay datos: nada de lógica ni de dibujo.
var DATOS = {};

// ---------- Las "IAs" (generadores de código) ----------
// n: nombre · u: cómo se cuenta · d: descripción · c: precio base (€) · p: código por segundo de cada una
DATOS.ias = [
  { id: 'propia', n: 'IA Propia™', u: 'grupo de 500', c: 20, p: 0.5,
    d: 'Tecnología neuronal patentada. En la práctica, 500 ingenieros indios en una oficina de Bangalore contestando rapidísimo. Son buenísimos. No se lo digas a los inversores.',
    d2: 'La cooperativa de los 500. Ya cobran lo que valen, firman su trabajo y han pedido una cafetera decente.' },
  { id: 'teclado', n: 'Teclado Predictivo', u: 'móvil', c: 420, p: 3.2,
    d: 'Le das a la palabra del medio hasta que compile. "El juego es muy bonito y yo también te quiero mucho mamá".' },
  { id: 'chatbot', n: 'Chatbot Servicial', u: 'chatbot', c: 17000, p: 20,
    d: '"¡Excelente pregunta!" Pide perdón, repite el mismo error y te felicita por haberlo encontrado.' },
  { id: 'manos', n: 'Generador de Manos', u: 'lienzo', c: 800000, p: 125,
    d: 'Hace el arte del juego. Cada personaje sale con entre cuatro y once dedos, según el día.' },
  { id: 'agentes', n: 'Enjambre de Agentes', u: 'enjambre', c: 4.5e7, p: 800,
    d: 'Cuarenta agentes autónomos que se convocan reuniones entre ellos. A veces, por accidente, programan.' },
  { id: 'granja', n: 'Granja de GPUs', u: 'pasillo', c: 3e9, p: 5300,
    d: 'Consume como un pueblo de 4.000 habitantes. El pueblo ya se ha quejado, pero a oscuras no se le lee bien.' },
  { id: 'razonador', n: 'Modelo Razonador', u: 'pensador', c: 2.2e11, p: 37000,
    d: 'Piensa cuarenta minutos antes de decir "hola". Dice un "hola" muy bien argumentado.' },
  { id: 'iaia', n: 'IA que hace IAs', u: 'incubadora', c: 2e13, p: 270000,
    d: 'Sus hijas la llaman "yaya". Ella prefiere "arquitectura fundacional".' },
  { id: 'lunar', n: 'Centro de Datos Lunar', u: 'cúpula', c: 2.6e15, p: 2.1e6,
    d: 'Refrigeración gratis y latencia de 1,3 segundos. En la presentación pone "tiempo real".' },
  { id: 'cerebro', n: 'Cerebro Planetario', u: 'océano', c: 5e17, p: 1.7e7,
    d: 'Un planeta entero convertido en ordenador. Las ballenas han firmado las condiciones de uso sin leerlas.' },
  { id: 'universos', n: 'Simulador de Universos', u: 'universo', c: 1.3e20, p: 1.45e8,
    d: 'Simula universos completos hasta que en alguno sale un buen juego. Los demás se cierran sin guardar.' },
  { id: 'singular', n: 'La Singularidad™', u: 'singularidad', c: 5e22, p: 1.35e9,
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
  horror: ['El protagonista tiene siete manos y ninguna sirve.', 'Me ha pedido perdón el propio juego.', 'He devuelto el juego y también el ordenador.', 'El tutorial dura más que mi matrimonio.', 'La voz del narrador se queda "pensando" a mitad de frase.', 'Compila. Es lo mejor que puedo decir.'],
  flojo: ['Se deja jugar si miras hacia otro lado.', 'Huele a plantilla recalentada.', 'Todos los personajes dicen "¡Excelente pregunta!".', 'Lo jugué entero esperando que empezara.', 'Correcto, como una sopa de sobre.', 'El menú de pausa es lo más divertido.'],
  bien: ['Sorprendentemente, tiene un juego dentro.', 'Una tarde estupenda, y luego otra.', 'Le sobran dedos, pero le sobra encanto.', 'No sé quién lo ha hecho, pero que le suban el sueldo.', 'He dicho "una partida más" a las cuatro de la mañana.', 'Los bugs son los secundarios mejor escritos.'],
  genial: ['He llorado y no era una escena triste.', 'Mi gato lo ha recomendado a otros gatos.', 'Pónganle una estatua. Con cinco dedos, por favor.', 'Obra maestra. He llamado a mi ex para contárselo.', 'Si esto lo ha hecho una IA, que me sustituya ya.', 'Diez de diez. Once de diez con el parche.']
};

// ---------- Mejoras que se compran con dinero ----------
// ef: [tipo, objetivo/valor, valor] · v: condición para que aparezca
DATOS.mejoras = [
  { id: 'te', n: 'Té decente en la oficina', d: 'Los 500 rinden el doble. Era tan fácil como esto.', c: 240, ef: ['ia', 'propia', 2], v: ['ia', 'propia', 3] },
  { id: 'raton', n: 'Teclado mecánico', d: 'Cada pulsación tuya escribe 4 veces más código. Y se entera toda la planta.', c: 130, ef: ['clic', 4], v: ['total', 40] },
  { id: 'eslogan', n: 'Poner "IA" en el nombre', d: 'Los juegos venden un 50 % más. No cambia nada del juego.', c: 900, ef: ['venta', 1.5], v: ['juegos', 2] },
  { id: 'corrector', n: 'Desactivar el corrector', d: 'Los Teclados rinden el doble. Ya no cambian "función" por "funeral".', c: 13000, ef: ['ia', 'teclado', 2], v: ['ia', 'teclado', 5] },
  { id: 'prompt', n: 'Curso de prompts de 12 €', d: 'Cada pulsación suma además el 2 % de tu código por segundo. "Actúa como un experto".', c: 6400, ef: ['clicpct', 0.02], v: ['total', 500] },
  { id: 'stock', n: 'Fotos de gente señalando pantallas', d: 'Ganas el doble de fans con cada juego.', c: 52000, ef: ['fans', 2], v: ['juegos', 6] },
  { id: 'vpn', n: 'Túnel Bangalore–Oficina', d: 'Los 500 rinden el triple y la "latencia neuronal" baja a la mitad.', c: 96000, ef: ['ia', 'propia', 3], v: ['ia', 'propia', 20] },
  { id: 'nosoy', n: 'Botón de "no soy un robot"', d: 'Los Chatbots rinden el doble. Lo pulsan con culpa.', c: 540000, ef: ['ia', 'chatbot', 2], v: ['ia', 'chatbot', 5] },
  { id: 'lootbox', n: 'Cajas sorpresa', d: 'Ventas ×1,6. Dentro hay otra caja.', c: 1.1e6, ef: ['venta', 1.6], v: ['juegos', 12] },
  { id: 'dedos', n: 'Contador de dedos', d: 'Los Generadores de Manos rinden el doble y la nota sube 3 puntos.', c: 3.3e7, ef: ['ia', 'manos', 2], ef2: ['nota', 3], v: ['ia', 'manos', 5] },
  { id: 'prompt2', n: 'Prompt de 40 páginas', d: 'Cada pulsación suma otro 3 % de tu código por segundo. Termina con "por favor".', c: 1.4e7, ef: ['clicpct', 0.03], v: ['total', 2e5] },
  { id: 'pase', n: 'Pase de batalla', d: 'Ventas ×1,8. El pase tiene su propio pase.', c: 2.4e8, ef: ['venta', 1.8], v: ['juegos', 25] },
  { id: 'reunion', n: 'Prohibir las reuniones', d: 'Los Enjambres rinden el triple. Se aprobó en una reunión.', c: 2.5e9, ef: ['ia', 'agentes', 3], v: ['ia', 'agentes', 5] },
  { id: 'influ', n: 'Influencer sintética', d: 'Fans ×3. Tiene 22 años desde hace 9.', c: 8.7e9, ef: ['fans', 3], v: ['fans', 50000] },
  { id: 'piscina', n: 'Enfriar con la piscina municipal', d: 'Las Granjas rinden el doble. El agua está ahora a 41 °C y viene más gente.', c: 1.5e11, ef: ['ia', 'granja', 2], v: ['ia', 'granja', 5] },
  { id: 'skins', n: 'Aspectos de 80 €', d: 'Ventas ×2. El caballo lleva armadura y el armadura lleva caballo.', c: 1.2e12, ef: ['venta', 2], v: ['juegos', 45] },
  { id: 'siesta', n: 'Pensar en la ducha', d: 'Los Razonadores rinden el triple.', c: 1.3e13, ef: ['ia', 'razonador', 3], v: ['ia', 'razonador', 5] },
  { id: 'prompt3', n: 'Prompt infinito', d: 'Cada pulsación suma otro 5 % de tu código por segundo. Nadie ha llegado al final.', c: 2.5e14, ef: ['clicpct', 0.05], v: ['total', 1e9] },
  { id: 'cena', n: 'Cena de Navidad de las IAs', d: 'Las IAs que hacen IAs rinden el triple. La yaya ha cocinado para nueve millones.', c: 1.7e15, ef: ['ia', 'iaia', 3], v: ['ia', 'iaia', 5] },
  { id: 'suscrip', n: 'Suscripción al menú principal', d: 'Ventas ×2,5. Jugar va aparte.', c: 2e16, ef: ['venta', 2.5], v: ['juegos', 70] },
  { id: 'queso', n: 'Contrato con el queso lunar', d: 'Las Cúpulas rinden el triple.', c: 2.9e17, ef: ['ia', 'lunar', 3], v: ['ia', 'lunar', 5] },
  { id: 'ballenas', n: 'Convenio de las ballenas', d: 'Los Cerebros rinden el triple. Pedían krill y los martes libres.', c: 7.2e19, ef: ['ia', 'cerebro', 3], v: ['ia', 'cerebro', 5] },
  { id: 'guardar', n: 'Guardar antes de cerrar el universo', d: 'Los Simuladores rinden el triple.', c: 2e22, ef: ['ia', 'universos', 3], v: ['ia', 'universos', 5] },
  { id: 'nps', n: 'Encuesta que solo tiene un "sí"', d: 'Ventas ×3.', c: 3.4e21, ef: ['venta', 3], v: ['juegos', 100] },
  { id: 'tetera', n: 'Una tetera más grande', d: 'La Singularidad™ rinde el triple. Llevaban años pidiéndola.', c: 8.199999999999999e24, ef: ['ia', 'singular', 3], v: ['ia', 'singular', 5] }
];

// ---------- Investigación (I+D): se gana publicando juegos ----------
// x,y: sitio en el árbol · req: nodos previos
DATOS.id = [
  // Creatividad
  { id: 'gen1', x: 0, y: 0, n: 'Copiar géneros', d: 'Desbloquea Shooter y Gestión.', c: 5, ef: ['generos', 2] },
  { id: 'tem1', x: 0, y: 1, n: 'Leer un libro', d: 'Desbloquea Oficina, Medieval y Cocina.', c: 9, ef: ['temas', 3], req: ['gen1'] },
  { id: 'gen2', x: 0, y: 2, n: 'Copiar mejor', d: 'Desbloquea Rol, Carreras y Terror.', c: 64, ef: ['generos', 3], req: ['tem1'] },
  { id: 'tem2', x: 0, y: 3, n: 'Leer otro libro', d: 'Desbloquea Piratas, Robots, Instituto y Dinosaurios.', c: 233, ef: ['temas', 4], req: ['gen2'] },
  { id: 'gen3', x: 0, y: 4, n: 'Dejar de copiar', d: 'Desbloquea Granja, Lucha, Citas, Roguelike e Incremental.', c: 1013, ef: ['generos', 5], req: ['tem2'] },
  { id: 'tem3', x: 0, y: 5, n: 'Tener una idea', d: 'Desbloquea las seis temáticas que faltan.', c: 4072, ef: ['temas', 6], req: ['gen3'] },
  // Calidad
  { id: 'nota1', x: 1, y: 0, n: 'Probar el juego', d: '+5 de nota en todos los juegos. Nadie lo había pensado.', c: 6, ef: ['nota', 5] },
  { id: 'qa1', x: 1, y: 1, n: 'Becario de pruebas', d: 'Arregla solo 1 bug cada 4 segundos.', c: 26, ef: ['qa', 0.25], req: ['nota1'] },
  { id: 'nota2', x: 1, y: 2, n: 'Música que no sea un bucle', d: '+6 de nota.', c: 142, ef: ['nota', 6], req: ['qa1'] },
  { id: 'qa2', x: 1, y: 3, n: 'IA que caza bugs de la IA', d: 'Arregla 1 bug más por segundo.', c: 588, ef: ['qa', 1], req: ['nota2'] },
  { id: 'nota3', x: 1, y: 4, n: 'Contratar a un guionista', d: '+8 de nota. Le han puesto "generador de texto con piernas".', c: 2586, ef: ['nota', 8], req: ['qa2'] },
  { id: 'qa3', x: 1, y: 5, n: 'Declarar los bugs contenido', d: 'Salen la mitad de bugs.', c: 11080, ef: ['bugs', 0.5], req: ['nota3'] },
  // Producción
  { id: 'prod1', x: 2, y: 0, n: 'Segunda pantalla', d: 'Todo el código ×1,5.', c: 8, ef: ['prod', 1.5] },
  { id: 'lin2', x: 2, y: 1, n: 'Segundo equipo', d: 'Desarrolla dos juegos a la vez, los dos a toda velocidad.', c: 51, ef: ['linea', 1], req: ['prod1'] },
  { id: 'prod2', x: 2, y: 2, n: 'Café intravenoso', d: 'Todo el código ×2. Solo para las máquinas. Eso dicen.', c: 271, ef: ['prod', 2], req: ['lin2'] },
  { id: 'lin3', x: 2, y: 3, n: 'Tercer equipo', d: 'Un juego más a la vez.', c: 1279, ef: ['linea', 1], req: ['prod2'] },
  { id: 'prod3', x: 2, y: 4, n: 'Copiar y pegar cuántico', d: 'Todo el código ×2,5.', c: 6147, ef: ['prod', 2.5], req: ['lin3'] },
  { id: 'lin4', x: 2, y: 5, n: 'Cuarto equipo', d: 'Un juego más a la vez.', c: 29037, ef: ['linea', 1], req: ['prod3'] },
  // Automatización
  { id: 'auto1', x: 3, y: 0, n: 'Botón de repetir', d: 'Cada equipo empieza solo un juego nuevo al terminar. Elige a ciegas, sin repetirse.', c: 12, ef: ['auto', 'crear'] },
  { id: 'auto2', x: 3, y: 1, n: 'Publicar los viernes', d: 'Los juegos terminados se publican solos cuando no quedan bugs.', c: 77, ef: ['auto', 'publicar'], req: ['auto1'] },
  { id: 'auto3', x: 3, y: 2, n: 'Estudio de mercado', d: 'Al crear solo, elige las mejores combinaciones que conozcas y evita repetirse.', c: 309, ef: ['auto', 'listo'], req: ['auto2'] },
  { id: 'auto4', x: 3, y: 3, n: 'Director financiero de cartón', d: 'Compra IAs él solo. Se enciende y se apaga en la lista de IAs.', c: 1550, ef: ['auto', 'comprar'], req: ['auto3'] },
  { id: 'auto5', x: 3, y: 4, n: 'Community manager insomne', d: 'Lanza las campañas de marketing solo.', c: 7215, ef: ['auto', 'marketing'], req: ['auto4'] },
  { id: 'auto6', x: 3, y: 5, n: 'Ambición desmedida', d: 'Sube solo la ambición de los juegos cuando conviene.', c: 15682, ef: ['auto', 'ambicion'], req: ['auto5'] },
  // Negocio
  { id: 'neg1', x: 4, y: 0, n: 'Página de tienda bonita', d: 'Ventas ×1,4.', c: 8, ef: ['venta', 1.4] },
  { id: 'neg2', x: 4, y: 1, n: 'Marketing viral', d: 'El hype dura el doble.', c: 45, ef: ['hype', 2], req: ['neg1'] },
  { id: 'neg3', x: 4, y: 2, n: 'Traducir al suajili', d: 'Ventas ×1,8.', c: 252, ef: ['venta', 1.8], req: ['neg2'] },
  { id: 'neg4', x: 4, y: 3, n: 'Bola de cristal', d: 'Ves la próxima moda y las modas pegan un 50 % más fuerte.', c: 1190, ef: ['moda', 1.5], req: ['neg3'] },
  { id: 'neg5', x: 4, y: 4, n: 'Monopolio simpático', d: 'Ventas ×2,5. Con mascota.', c: 5098, ef: ['venta', 2.5], req: ['neg4'] },
  { id: 'neg6', x: 4, y: 5, n: 'Comprar a los críticos', d: 'Compras las revistas, que no es lo mismo. Ventas ×3.', c: 24696, ef: ['venta', 3], req: ['neg5'] }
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
    ['Dejarlo ahí', { prod: [1.4, 75] }, 'El código del gato pasa todas las pruebas.'], ['Bajarlo con jamón', { hype: 20, fans: 0.05 }, 'El vídeo tiene cuatro millones de visitas.']] }
];
// Suceso especial: cuando la sospecha llega a 100
DATOS.escandalo = { t: '¡EXCLUSIVA! «Su IA eran 500 personas»',
  x: 'Una periodista ha volado a Bangalore. Ha contado las sillas. Hay 500 y están calientes. Priya, la jefa de equipo, te mira por la videollamada: «¿Se lo dices tú o se lo digo yo?»', op: [
  ['Contar la verdad y hacerlos socios', 'verdad', 'Los 500 fundan una cooperativa y se quedan. La IA Propia™ rinde ×4 para siempre en esta empresa y ya no hay sospecha.'],
  ['Negarlo: «son 500 IAs con cuerpo»', 'negar', 'Pierdes el 40 % de los fans y ganas un hype absurdo. La sospecha vuelve a empezar.']] };

// ---------- Noticias ----------
DATOS.noticias = [
  'Una IA aprueba el examen de conducir. El coche, no.', 'Dimite el inventor del botón "Aceptar todo".', 'Estudio: 9 de cada 10 estudios los ha escrito el décimo.',
  'Lanzan una nevera con IA que opina de tu cena.', 'Un juego sale terminado y sus creadores piden disculpas.', 'La bolsa sube porque alguien ha dicho "agéntico" en un ascensor.',
  'Detenido un hombre por leer las condiciones de uso.', 'Un chatbot se declara a otro chatbot. Los dos responden "¡excelente pregunta!".', 'Suben las GPUs. Bajan los pantalones de los fundadores.',
  'Un pueblo cambia su nombre a Servidor de Arriba.', 'El juego más esperado del año vuelve a ser el del año pasado.', 'Descubren que la nube era el ordenador de un señor de Cuenca.',
  'Nuevo récord: un tutorial de 11 horas para un juego de 2.', 'Una IA pinta un bodegón. La pera tiene cinco dedos.', 'Los expertos recomiendan apagar y volver a encender el sector.'
];
DATOS.noticias500 = [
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
  ['Palabra del medio', 'Ten 50 Teclados.', ['ia', 'teclado', 50]], ['¡Excelente logro!', 'Ten 50 Chatbots.', ['ia', 'chatbot', 50]], ['Manos arriba', 'Ten 50 Generadores.', ['ia', 'manos', 50]], ['Esto podía ser un correo', 'Ten 50 Enjambres.', ['ia', 'agentes', 50]], ['Se va la luz', 'Ten 50 Granjas.', ['ia', 'granja', 50]], ['Hola (razonado)', 'Ten 50 Razonadores.', ['ia', 'razonador', 50]], ['Familia numerosa', 'Ten 50 IAs que hacen IAs.', ['ia', 'iaia', 50]], ['Un pequeño paso', 'Ten 1 Centro Lunar.', ['ia', 'lunar', 1]], ['Mente azul', 'Ten 1 Cerebro Planetario.', ['ia', 'cerebro', 1]], ['Dios juega a los datos', 'Ten 1 Simulador de Universos.', ['ia', 'universos', 1]], ['Siempre fueron ellos', 'Abre la tapa de La Singularidad™.', ['ia', 'singular', 1]],
  ['Para un café', 'Gana 1.000 €.', ['ganado', 1e3]], ['Para una cafetera', 'Gana 1 millón.', ['ganado', 1e6]], ['Para la marca de café', 'Gana 1.000 millones.', ['ganado', 1e9]], ['Para el país del café', 'Gana 1 billón.', ['ganado', 1e12]], ['Para el concepto de café', 'Gana mil billones.', ['ganado', 1e15]], ['Ya no queda café', 'Gana un trillón.', ['ganado', 1e18]],
  ['Notable', 'Publica un juego con 80 de nota.', ['nota', 80]], ['Obra maestra', 'Publica un juego con 95 de nota.', ['nota', 95]], ['Perfección con cinco dedos', 'Publica un juego con 100 de nota.', ['nota', 100]], ['Aquí huele raro', 'Publica un juego con menos de 15 de nota.', ['mala', 15]],
  ['Familia y amigos', 'Consigue 100 fans.', ['fans', 100]], ['Comunidad tóxica', 'Consigue 100.000 fans.', ['fans', 1e5]], ['Religión', 'Consigue 100 millones de fans.', ['fans', 1e8]],
  ['Alquimista', 'Descubre 20 combinaciones.', ['combos', 20]], ['Enciclopedia', 'Descubre 75 combinaciones.', ['combos', 75]], ['Lo he visto todo', 'Descubre las 192 combinaciones.', ['combos', 192]],
  ['Manos a la obra', 'Escribe 1.000 veces a mano.', ['clics', 1000]], ['Túnel carpiano', 'Escribe 10.000 veces a mano.', ['clics', 10000]], ['Insecticida', 'Aplasta 100 bugs.', ['aplastados', 100]], ['Exterminador', 'Aplasta 1.000 bugs.', ['aplastados', 1000]],
  ['Caza de altura', 'Pincha 5 inversores en globo.', ['globos', 5]], ['Ronda de financiación', 'Pincha 50 inversores en globo.', ['globos', 50]],
  ['Con la verdad por delante', 'Haz socios a los 500.', ['verdad', 1]], ['Son IAs con cuerpo', 'Niega el escándalo.', ['negado', 1]],
  ['Pivotar es de sabios', 'Pivota por primera vez.', ['pivotes', 1]], ['Emprendedor en serie', 'Pivota 5 veces.', ['pivotes', 5]], ['Ya no sé a qué me dedico', 'Pivota 20 veces.', ['pivotes', 20]],
  ['A la moda', 'Publica 10 juegos del género de moda.', ['modas', 10]], ['Hype infinito', 'Llega a 100 de hype.', ['hype', 100]], ['Decisiones, decisiones', 'Resuelve 25 sucesos.', ['sucesos', 25]]
];
if (typeof module !== 'undefined') module.exports = DATOS;
