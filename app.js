// Regalos Reyes — recomendador
// Para activar la afiliación: pon tu tag aquí, p. ej. "tutienda-21"
// y en Amazon Afiliados. Sin tag, los enlaces van a la búsqueda de Amazon.es.
const AFFILIATE_TAG = "atpgym-21";

function amazonLink(query) {
  const url = "https://www.amazon.es/s?k=" + encodeURIComponent(query);
  return AFFILIATE_TAG ? url + "&tag=" + encodeURIComponent(AFFILIATE_TAG) : url;
}
// Enlace al producto exacto si tiene ASIN; si no, a la búsqueda en Amazon.
function productLink(p) {
  return p.asin ? "https://www.amazon.es/dp/" + p.asin + "?tag=" + AFFILIATE_TAG : amazonLink(p.query);
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

// Slug de la página propia del producto: minúsculas, sin tildes ni espacios.
// Debe coincidir con el slugify de build-pages.py.
function slugify(name) {
  return name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Precio: 1 = menos de 25€, 2 = 25-50€, 3 = 50-100€, 4 = más de 100€
// Comisión orientativa Amazon.es: moda 6%, hogar/libros 5%, belleza/deporte 4%, resto 3%, videojuegos 1%
const PRODUCTS = [
  { name: "Echo Dot con Alexa", img: "images/01.jpg", badge: "★ Más vendido", cat: "tech", price: 2, priceLabel: "25-50 €", for: ["madre","padre","pareja","amigo","abuelos"], tags: ["tech","musica","hogar"], why: "El regalo tech más vendido: música, temporizadores y domótica por poco dinero.", query: "Echo Dot Alexa", asin: "B09B8RF4PY", points: ["Control por voz","Música y domótica","Tamaño compacto"] },
  { name: "Nintendo Switch 2", img: "images/02.jpg", badge: "★ Más vendido", cat: "juegos", price: 4, priceLabel: "Más de 100 €", for: ["nino","pareja","amigo"], tags: ["juegos","tech"], why: "El regalo estrella de estas Navidades para jugar en familia.", query: "Nintendo Switch 2", asin: "B0F3GWXLTS", points: ["Juego en familia","Portátil y sobremesa","Para jugar juntos"] },
  { name: "Kindle Paperwhite 16 GB", img: "images/03.jpg", badge: "★ Más vendido", cat: "tech", price: 3, priceLabel: "50-100 €", for: ["madre","padre","pareja","abuelos"], tags: ["lectura","tech"], why: "Para quien lee mucho: ligero, con luz y batería para semanas.", query: "Kindle Paperwhite", asin: "B0CFPWLGF2", points: ["Ligero y con luz","Batería para semanas","16 GB de libros"] },
  { name: "JBL Flip 7, altavoz Bluetooth", img: "images/04.jpg", badge: "★ Más vendido", cat: "tech", price: 3, priceLabel: "50-100 €", for: ["pareja","amigo","nino"], tags: ["musica","tech","deporte"], why: "Sonido grande en tamaño pequeño, resistente al agua.", query: "JBL Flip 7 altavoz bluetooth", asin: "B0DXKMXPXW", points: ["Resistente al agua","Sonido grande y potente","Tamaño portátil"] },
  { name: "Cascos Soundcore Q20i con cancelación de ruido", img: "images/05.jpg", cat: "tech", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","padre","madre"], tags: ["musica","tech"], why: "Buena relación calidad-precio para viajar y trabajar.", query: "Soundcore Q20i cascos cancelacion ruido", asin: "B0C3HCD34R", points: ["Cancelación de ruido","40 h de batería","Ideal para viajar"] },
  { name: "Fire TV Stick 4K Plus", img: "images/06.jpg", cat: "tech", price: 2, priceLabel: "25-50 €", for: ["padre","madre","abuelos","pareja"], tags: ["tech","hogar"], why: "Convierte cualquier tele en Smart TV en 2 minutos.", query: "Fire TV Stick 4K Plus", points: ["4K con Dolby Vision","Wi-Fi 6","Mando por voz Alexa"] },
  { name: "Freidora de aire Cosori 5,7 L", img: "images/07.jpg", badge: "★ Más vendido", cat: "hogar", price: 3, priceLabel: "50-100 €", for: ["madre","padre","pareja","abuelos"], tags: ["cocina","hogar"], why: "La más comprada en España: cocina rápido, con poco aceite.", query: "Cosori freidora de aire 5,7 L", asin: "B07N8N6C85", points: ["5,7 L de capacidad","Cocina con poco aceite","Rápida y versátil"] },
  { name: "Vaso térmico Stanley Quencher 1,18 L", img: "images/08.jpg", cat: "hogar", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","madre"], tags: ["deporte","hogar"], why: "El vaso que quieren todos: mantiene el frío horas.", query: "Stanley Quencher 1,18 L", asin: "B0D2ZBCYLL", points: ["Mantiene el frío horas","1,18 L de capacidad","Para llevar siempre"] },
  { name: "Cafetera De'Longhi Dedica Style", img: "images/09.jpg", cat: "hogar", price: 4, priceLabel: "Más de 100 €", for: ["padre","madre","pareja"], tags: ["cocina","hogar"], why: "Espresso de verdad en una cocina pequeña.", query: "De'Longhi Dedica Style cafetera espresso", asin: "B06X3ZWVZ7", points: ["Espresso de verdad","Diseño compacto","Para amantes del café"] },
  { name: "Manta eléctrica para el sofá", img: "images/10.jpg", cat: "hogar", price: 2, priceLabel: "25-50 €", for: ["madre","abuelos","pareja"], tags: ["hogar"], why: "Cocooning total: calor en el sofá durante todo el invierno.", query: "manta electrica sofa", points: ["Calor en el sofá","Para el invierno","Cocooning en casa"] },
  { name: "Catan, juego de mesa", img: "images/11.jpg", badge: "★ Más vendido", cat: "juegos", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","nino","padre"], tags: ["juegos"], why: "El juego de mesa familiar por excelencia.", query: "Catan juego de mesa Devir", asin: "B006CZ0LGA", points: ["Juego familiar clásico","Estrategia y negociación","De 3 a 4 jugadores"] },
  { name: "Exploding Kittens, juego de cartas", img: "images/12.jpg", badge: "Última hora", cat: "juegos", price: 1, priceLabel: "Menos de 25 €", for: ["amigo","pareja","nino"], tags: ["juegos"], why: "Detalle barato, divertido y perfecto para amigo invisible.", query: "Exploding Kittens juego cartas", asin: "B09ZLVN5HS", points: ["Partidas rápidas y divertidas","Ideal amigo invisible","Detalle para regalar"] },
  { name: "Liar's UNO, juego de cartas", img: "images/13.jpg", badge: "Última hora", cat: "juegos", price: 1, priceLabel: "Menos de 25 €", for: ["nino","amigo","pareja"], tags: ["juegos"], why: "Uno de los juguetes más deseados de Navidad 2026.", query: "Liar's UNO Mattel", asin: "B0FDH1CS2D", points: ["El UNO con faroles","Para toda la familia","Partidas muy divertidas"] },
  { name: "LEGO Botanicals, plantas de construcción", img: "images/14.jpg", badge: "★ Más vendido", cat: "juegos", price: 2, priceLabel: "25-50 €", for: ["madre","pareja","amigo"], tags: ["juegos","hogar"], why: "Plantas que no se mueren y quedan preciosas en casa.", query: "LEGO Botanicals plantas", points: ["Decoración para casa","Construcción relajante","Sin riego ni cuidados"] },
  { name: "Peluche interactivo Grogu (Star Wars)", img: "images/15.jpg", cat: "nino", price: 3, priceLabel: "50-100 €", for: ["nino"], tags: ["juegos"], why: "El peluche más pedido por los peques este año.", query: "peluche interactivo Grogu Star Wars", points: ["Peluche interactivo","De Star Wars","Favorito de los peques"] },
  { name: "Kit de robótica Betabot", img: "images/16.jpg", cat: "nino", price: 2, priceLabel: "25-50 €", for: ["nino"], tags: ["juegos","tech"], why: "Aprenden robótica jugando, uno de los favoritos de Amazon.", query: "kit robotica ninos Betabot", points: ["Robótica para niños","Aprender jugando","Para construir y experimentar"] },
  { name: "Coche Lamborghini Countach de Hot Wheels", img: "images/17.jpg", cat: "nino", price: 1, priceLabel: "Menos de 25 €", for: ["nino"], tags: ["juegos"], why: "Para fans de los coches: pequeño, de metal y para jugar o coleccionar.", query: "Hot Wheels Boulevard Lamborghini Countach", points: ["Para fans de los coches","Carrocería y base de metal","Para jugar o coleccionar"] },
  { name: "Lancôme La Vie Est Belle, eau de parfum", img: "images/18.jpg", cat: "belleza", price: 3, priceLabel: "50-100 €", for: ["madre","pareja"], tags: ["belleza"], why: "Un clásico que nunca falla como regalo de Reyes.", query: "Lancome La Vie Est Belle eau de parfum", asin: "B008SBKTLI", points: ["Perfume icónico","Eau de parfum","Clásico para regalar"] },
  { name: "Set de perfume / discovery set", img: "images/19.jpg", cat: "belleza", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","madre"], tags: ["belleza"], why: "Los sets de perfume fueron el tipo de estuche más buscado en 2026.", query: "set perfume regalo mujer", points: ["Para probar varios aromas","Ideal para descubrir","Estuche para regalar"] },
  { name: "Calendario de adviento de maquillaje", img: "images/20.jpg", cat: "belleza", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","madre"], tags: ["belleza"], why: "24 sorpresas de belleza en un solo regalo.", query: "calendario adviento maquillaje", points: ["Sorpresa cada día","24 días de belleza","Para amantes del maquillaje"] },
  { name: "Reloj Casio Collection clásico", img: "images/21.jpg", cat: "moda", price: 2, priceLabel: "25-50 €", for: ["padre","pareja","amigo"], tags: ["moda"], why: "El reloj digital clásico que nunca falla.", query: "Casio Collection reloj digital", asin: "B000LAKYW8", points: ["Reloj digital clásico","Diseño atemporal","Para el día a día"] },
  { name: "Pack de 3 bóxers Calvin Klein", img: "images/22.jpg", cat: "moda", price: 2, priceLabel: "25-50 €", for: ["pareja","padre","amigo"], tags: ["moda"], why: "El básico que siempre se agradece.", query: "Calvin Klein pack 3 boxers hombre", points: ["Pack de 3","Básico imprescindible","Comodidad diaria"] },
  { name: "Bufanda de cachemira", img: "images/23.jpg", cat: "moda", price: 3, priceLabel: "50-100 €", for: ["madre","pareja","abuelos"], tags: ["moda"], why: "La textura de la temporada: cachemira, suave y calentita.", query: "bufanda cachemira mujer regalo", points: ["Suave y calentita","Cachemira de calidad","Para el invierno"] },
  { name: "Zapatillas Skechers Uno Stand On Air", img: "images/24.jpg", cat: "moda", price: 3, priceLabel: "50-100 €", for: ["madre","padre","pareja"], tags: ["moda","deporte"], why: "Cómodas para todos los días, de las más regaladas.", query: "Skechers Uno Stand On Air", points: ["Comodidad todo el día","Para caminar a diario","De las más regaladas"] },
  { name: "Xiaomi Smart Band 11", img: "images/25.jpg", cat: "tech", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","padre","madre"], tags: ["deporte","tech"], why: "La pulsera de actividad más vendida en Amazon.", query: "Xiaomi Smart Band 11", asin: "B0H86XV213", points: ["Pulsera de actividad","Control de actividad diaria","La más vendida"] },
  { name: "Kit de matcha para preparar en casa", img: "images/26.jpg", badge: "Última hora", cat: "gourmet", price: 1, priceLabel: "Menos de 25 €", for: ["pareja","amigo","madre"], tags: ["cocina","gourmet"], why: "El ritual verde de 2026: matcha en casa, como en cafetería.", query: "kit matcha te ceremonia", points: ["Para amantes del matcha","Ritual verde en casa","Sabor de cafetería"] },
  { name: "Pack de 15 salsas picantes del mundo", img: "images/27.jpg", cat: "gourmet", price: 2, priceLabel: "25-50 €", for: ["amigo","pareja","padre"], tags: ["cocina","gourmet","juegos"], why: "El regalo que se juega en la mesa de Reyes.", query: "pack salsas picantes regalo", points: ["15 salsas del mundo","Para amantes del picante","Diversión en la mesa"] },
  { name: "Turrones El Almendro + bombones Lindor", img: "images/28.jpg", cat: "gourmet", price: 1, priceLabel: "Menos de 25 €", for: ["abuelos","madre","padre","amigo"], tags: ["gourmet"], why: "El detalle dulce que nunca sobra en Navidad.", query: "turron El Almendro bombones Lindor", points: ["Dulce navideño clásico","Turrón y bombones","Detalle para compartir"] },
  { name: "Vela aromática Marshmallow / de invierno", img: "images/29.jpg", badge: "Última hora", cat: "hogar", price: 1, priceLabel: "Menos de 25 €", for: ["madre","pareja","amigo"], tags: ["hogar"], why: "Las velas festivas subieron un 335% en búsquedas este año.", query: "vela aromatica invierno marshmallow", points: ["Aroma de invierno","Ambiente acogedor","Detalle festivo"] },
  { name: "Agenda Moleskine 2027", img: "images/30.jpg", badge: "Última hora", cat: "hogar", price: 1, priceLabel: "Menos de 25 €", for: ["pareja","amigo","madre","padre"], tags: ["lectura","hogar"], why: "Para empezar el año organizado, un clásico.", query: "Agenda Moleskine 2027", asin: "B0G414BSHZ", points: ["Para organizar 2027","Clásico Moleskine","Para el nuevo año"] },
  { name: "Libro 'La hora antes del alba', Isabel Allende", img: "images/31.jpg", cat: "hogar", price: 1, priceLabel: "Menos de 25 €", for: ["madre","abuelos","pareja"], tags: ["lectura"], why: "Ganadora del Premio Planeta 2026.", query: "La hora antes del alba Isabel Allende libro", asin: "8408328832", points: ["Premio Planeta 2026","Novela de Isabel Allende","Para amantes de la lectura"] },
  { name: "Mancuernas ajustables 2 en 1", img: "images/32.jpg", cat: "deporte", price: 3, priceLabel: "50-100 €", for: ["padre", "pareja", "amigo"], tags: ["deporte"], why: "Dos mancuernas en una: cambias el peso en segundos y entrenas en casa sin ocupar sitio.", query: "mancuernas ajustables", points: ["Peso ajustable en segundos","Dos en una","Entrena en casa"] },
  { name: "Esterilla de yoga antideslizante", img: "images/33.jpg", cat: "deporte", price: 1, priceLabel: "Menos de 25 €", for: ["madre", "pareja", "amigo"], tags: ["deporte"], why: "Grosor cómodo y agarre firme para yoga y estiramientos en casa.", query: "esterilla yoga antideslizante", points: ["Agarre antideslizante","Grosor cómodo","Para yoga en casa"] },
  { name: "Set de bandas elásticas de resistencia", img: "images/34.jpg", cat: "deporte", price: 1, priceLabel: "Menos de 25 €", for: ["pareja", "amigo", "padre"], tags: ["deporte"], why: "Cinco niveles de resistencia para entrenar fuerza en casa o de viaje.", query: "set bandas elasticas resistencia fitness", points: ["Cinco niveles de resistencia","Entrena fuerza en casa","Ligero y de viaje"] },
  { name: "Mochila de senderismo 30 L", img: "images/35.jpg", cat: "deporte", price: 2, priceLabel: "25-50 €", for: ["padre", "pareja", "amigo"], tags: ["deporte"], why: "Ligera, con espalda ventilada y hueco para la botella: para rutas de un día.", query: "mochila senderismo 30 litros", points: ["Espalda ventilada","Hueco para botella","Para rutas de un día"] },
  { name: "Cama ortopédica para perro", img: "images/36.jpg", cat: "mascotas", price: 2, priceLabel: "25-50 €", for: ["madre", "padre", "pareja"], tags: ["hogar"], why: "Espuma con memoria que cuida sus articulaciones y se lava fácil.", query: "cama ortopedica perro", points: ["Espuma con memoria","Cuida sus articulaciones","Funda lavable"] },
  { name: "Rascador torre para gatos", img: "images/37.jpg", cat: "mascotas", price: 3, priceLabel: "50-100 €", for: ["madre", "pareja"], tags: ["hogar"], why: "Torre con mirador, cuevas y rascadores: su rincón favorito en casa.", query: "rascador torre gatos", points: ["Mirador y cuevas","Para rascar y descansar","Su rincón en casa"] },
  { name: "Juguete interactivo dispensador de premios para perros", img: "images/38.jpg", cat: "mascotas", price: 1, priceLabel: "Menos de 25 €", for: ["amigo", "pareja"], tags: ["juegos"], why: "Suelta premios mientras juega: le entretiene y le estimula la mente.", query: "juguete interactivo perro dispensador premios", points: ["Dispensa premios al jugar","Estimula su mente","Le entretiene solo"] },
  { name: "Manta de actividades para bebés", img: "images/39.jpg", cat: "bebes", price: 2, priceLabel: "25-50 €", for: ["nino"], tags: ["juegos"], why: "Arco con juguetes colgantes y texturas para estimular al bebé desde los primeros meses.", query: "manta actividades bebe gimnasio", points: ["Arco con juguetes colgantes","Texturas variadas","Estimulación desde meses"] },
  { name: "Juguete de madera Montessori apilable", img: "images/40.jpg", cat: "bebes", price: 1, priceLabel: "Menos de 25 €", for: ["nino"], tags: ["juegos"], why: "Anillas de madera para apilar y ordenar: motricidad y concentración jugando.", query: "juguete madera montessori apilable", points: ["Madera natural","Apilar y ordenar","Motricidad y concentración"] },
  { name: "Cámara vigilabebés con wifi", img: "images/41.jpg", cat: "bebes", price: 3, priceLabel: "50-100 €", for: ["madre", "padre"], tags: ["tech"], why: "Vigila al bebé desde el móvil, con visión nocturna y avisos de sonido.", query: "camara vigilabebes wifi", points: ["Se ve desde el móvil","Visión nocturna","Avisos de sonido"] },
  { name: "Soporte portátil ajustable para portátil", img: "images/42.jpg", cat: "oficina", price: 1, priceLabel: "Menos de 25 €", for: ["padre", "pareja", "amigo"], tags: ["tech"], why: "Eleva el portátil a la altura de los ojos y mejora la postura al trabajar.", query: "soporte portatil ajustable aluminio", points: ["Eleva el portátil","Mejora la postura","Ajustable y portátil"] },
  { name: "Teclado mecánico inalámbrico", img: "images/43.jpg", cat: "oficina", price: 3, priceLabel: "50-100 €", for: ["padre", "pareja", "amigo"], tags: ["tech"], why: "Teclas mecánicas suaves y sin cables: para trabajar y jugar con comodidad.", query: "teclado mecanico inalambrico", points: ["Teclas mecánicas suaves","Sin cables","Para trabajar y jugar"] },
  { name: "Lámpara de escritorio LED con carga USB", img: "images/44.jpg", cat: "oficina", price: 2, priceLabel: "25-50 €", for: ["madre", "padre", "pareja"], tags: ["hogar"], why: "Luz regulable sin parpadeos y puerto USB para cargar el móvil mientras trabajas.", query: "lampara escritorio LED carga USB", points: ["Luz regulable sin parpadeos","Carga USB integrada","Para el escritorio"] },
  { name: "Micrófono USB para podcast y streaming", img: "images/45.jpg", cat: "musica", price: 3, priceLabel: "50-100 €", for: ["amigo", "pareja", "nino"], tags: ["tech", "musica"], why: "Sonido claro de estudio enchufando un solo cable: para podcast, vídeos y directos.", query: "microfono USB podcast streaming", points: ["Sonido claro de estudio","Un solo cable USB","Para podcast y directos"] },
  { name: "Tocadiscos de vinilo con altavoces", img: "images/46.jpg", cat: "musica", price: 4, priceLabel: "Más de 100 €", for: ["padre", "madre", "pareja"], tags: ["musica"], why: "El vinilo vuelve a sonar en casa: tocadiscos con altavoces integrados y diseño retro.", query: "tocadiscos vinilo altavoces", points: ["Altavoces integrados","Diseño retro","Vinilo en casa"] },
  { name: "Ukulele soprano para principiantes", img: "images/47.jpg", cat: "musica", price: 2, priceLabel: "25-50 €", for: ["nino", "amigo", "pareja"], tags: ["musica"], why: "Pequeño, ligero y fácil de aprender: el instrumento perfecto para empezar.", query: "ukulele soprano principiantes", points: ["Pequeño y ligero","Fácil de aprender","Ideal para empezar"] },
  { name: "Trípode flexible para móvil con mando", img: "images/48.jpg", cat: "fotografia", price: 1, priceLabel: "Menos de 25 €", for: ["pareja", "amigo", "nino"], tags: ["tech"], why: "Se engancha en cualquier sitio y dispara con mando: fotos y vídeos sin ayuda.", query: "tripode flexible movil mando", points: ["Se engancha en cualquier sitio","Mando a distancia","Fotos y vídeos solo"] },
  { name: "Marco de fotos digital wifi 10 pulgadas", img: "images/49.jpg", cat: "fotografia", price: 3, priceLabel: "50-100 €", for: ["abuelos", "madre", "padre"], tags: ["hogar"], why: "Recibe fotos desde el móvil de toda la familia: el marco que siempre está al día.", query: "marco fotos digital wifi 10 pulgadas", points: ["Recibe fotos por wifi","Pantalla de 10 pulgadas","Siempre al día"] },
  { name: "Mochila para cámara réflex", img: "images/50.jpg", cat: "fotografia", price: 2, priceLabel: "25-50 €", for: ["padre", "pareja", "amigo"], tags: ["tech"], why: "Protege la cámara y los objetivos con compartimentos acolchados y acceso rápido.", query: "mochila camara reflex", points: ["Compartimentos acolchados","Acceso rápido","Protege cámara y objetivos"] },
  { name: "Kit de cultivo de hierbas aromáticas", img: "images/51.jpg", cat: "jardin", price: 1, priceLabel: "Menos de 25 €", for: ["madre", "abuelos", "pareja"], tags: ["cocina", "hogar"], why: "Albahaca, perejil y menta frescos en la cocina todo el año, sin ser un experto.", query: "kit cultivo hierbas aromaticas interior", points: ["Albahaca, perejil y menta","Hierbas frescas en casa","Sin ser un experto"] },
  { name: "Set de herramientas de jardinería", img: "images/52.jpg", cat: "jardin", price: 2, priceLabel: "25-50 €", for: ["padre", "abuelos", "madre"], tags: ["hogar"], why: "Todo lo básico para el huerto y las plantas, en una bolsa que se lleva a todas partes.", query: "set herramientas jardineria", points: ["Todo lo básico del huerto","Bolsa para llevar","Para plantas y huerto"] },
  { name: "Luces solares LED para jardín (pack)", img: "images/53.jpg", cat: "jardin", price: 1, priceLabel: "Menos de 25 €", for: ["madre", "padre", "abuelos"], tags: ["hogar"], why: "Se cargan de día y encienden solas de noche: terraza y jardín con ambiente.", query: "luces solares LED jardin pack", points: ["Se cargan con el sol","Encienden solas de noche","Ambiente en terraza"] },
  { name: "Mando inalámbrico para PS5", img: "images/54.jpg", badge: "★ Más vendido", cat: "videojuegos", price: 3, priceLabel: "50-100 €", for: ["nino", "pareja", "amigo"], tags: ["juegos", "tech"], why: "El mando oficial para jugar en PS5, con vibración háptica y gatillos adaptativos.", query: "mando inalambrico PS5 DualSense", asin: "B08H99BPJN", points: ["Mando oficial PS5","Vibración háptica","Gatillos adaptativos"] },
  { name: "Auriculares gaming con micrófono", img: "images/55.jpg", cat: "videojuegos", price: 2, priceLabel: "25-50 €", for: ["nino", "amigo", "pareja"], tags: ["juegos", "musica"], why: "Sonido envolvente y micro claro para jugar en equipo sin molestar a nadie.", query: "auriculares gaming microfono", points: ["Sonido envolvente","Micro claro","Juega en equipo sin molestar"] },
  { name: "Teclado gaming RGB mecánico", img: "images/56.jpg", cat: "videojuegos", price: 3, priceLabel: "50-100 €", for: ["nino", "amigo"], tags: ["juegos", "tech"], why: "Teclas mecánicas y luces RGB: el teclado que quieren todos los gamers.", query: "teclado gaming RGB mecanico", points: ["Teclas mecánicas","Luces RGB","Para gamers"] },
  { name: "Libro 'Hábitos atómicos', James Clear", img: "images/57.jpg", badge: "★ Más vendido", cat: "libros", price: 1, priceLabel: "Menos de 25 €", for: ["madre", "padre", "pareja", "amigo"], tags: ["lectura"], why: "El libro de hábitos más vendido del mundo: pequeños cambios, grandes resultados.", query: "Habitos atomicos James Clear libro", asin: "8418118032", points: ["Pequeños cambios, grandes resultados","El más vendido del mundo","Para crear hábitos"] },
  { name: "Libro 'El principito', edición ilustrada", img: "images/58.jpg", cat: "libros", price: 1, priceLabel: "Menos de 25 €", for: ["nino", "madre", "abuelos"], tags: ["lectura"], why: "El clásico de Saint-Exupéry en edición ilustrada: un regalo para todas las edades.", query: "El principito edicion ilustrada libro", asin: "8498381495", points: ["Edición ilustrada","Clásico de Saint-Exupéry","Para todas las edades"] },
  { name: "Libro 'La sombra del viento', Carlos Ruiz Zafón", img: "images/59.jpg", cat: "libros", price: 1, priceLabel: "Menos de 25 €", for: ["madre", "padre", "pareja"], tags: ["lectura"], why: "La novela que enamoró a millones de lectores: misterio y Barcelona en estado puro.", query: "La sombra del viento Carlos Ruiz Zafon libro", asin: "8408163353", points: ["Misterio en Barcelona","Novela de Ruiz Zafón","Millones de lectores"] },
  { name: "Secador de pelo iónico", img: "images/60.jpg", cat: "belleza", price: 3, priceLabel: "50-100 €", for: ["madre", "pareja"], tags: ["belleza"], why: "Secado rápido sin encrespar: pelo suave y con brillo en menos tiempo.", query: "secador pelo ionico", points: ["Secado rápido","Sin encrespamiento","Pelo suave y con brillo"] },
  { name: "Pistola de masaje muscular", img: "images/61.jpg", cat: "belleza", price: 3, priceLabel: "50-100 €", for: ["padre", "madre", "pareja"], tags: ["deporte"], why: "Alivio muscular en casa después del deporte o de un día largo.", query: "pistola masaje muscular", points: ["Alivio muscular en casa","Después del deporte","Para días largos"] },
  { name: "Batidora de vaso potente", img: "images/62.jpg", cat: "hogar", price: 3, priceLabel: "50-100 €", for: ["madre", "padre", "pareja"], tags: ["cocina"], why: "Batidos, cremas y salsas en segundos con vaso grande y fácil de limpiar.", query: "batidora vaso potente", points: ["Batidos y cremas en segundos","Vaso grande","Fácil de limpiar"] },
  { name: "Set de cuchillos de cocina profesionales", img: "images/63.jpg", cat: "hogar", price: 3, priceLabel: "50-100 €", for: ["madre", "padre", "pareja"], tags: ["cocina"], why: "Acero afilado y mango cómodo: el set que convierte cocinar en un placer.", query: "set cuchillos cocina profesionales", points: ["Acero afilado","Mango cómodo","Cocinar con placer"] },
  { name: "Cámara instantánea Fujifilm Instax", img: "images/64.jpg", cat: "tech", price: 3, priceLabel: "50-100 €", for: ["pareja","amigo","nino"], tags: ["tech","juegos"], why: "Las búsquedas de cámaras instantáneas subieron un 190%.", query: "Fujifilm Instax camara instantanea", points: ["Fotos al instante","Imprime en el momento","Para llevar a todas partes"] },
];

const CAT_LABEL = { tech:"Tecnología", hogar:"Hogar y cocina", juegos:"Juegos", belleza:"Belleza", moda:"Moda", nino:"Niños", gourmet:"Gourmet", deporte:"Deporte", mascotas:"Mascotas", bebes:"Bebés", oficina:"Oficina", musica:"Música", fotografia:"Fotografía", jardin:"Jardín", videojuegos:"Videojuegos", libros:"Libros" };
const PERSON_LABEL = { madre:"Madre", padre:"Padre", pareja:"Pareja", amigo:"Amigo/a", nino:"Niño/a", abuelos:"Abuelos" };

let state = { person:"", budget:"", interest:"", cat:"", search:"", sort:"relevance", favOnly:false };
const FAV_KEY = "regalos-favoritos";

function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { return []; } }
function isFav(name) { return getFavs().indexOf(name) !== -1; }
function toggleMenu(btn) {
  const h = document.querySelector("header.topbar");
  const open = h.classList.toggle("menu-open");
  btn.setAttribute("aria-expanded", open);
  btn.textContent = open ? "✕" : "☰";
}
function closeMenu() {
  const h = document.querySelector("header.topbar");
  if (!h) return;
  h.classList.remove("menu-open");
  const b = document.getElementById("menuToggle") || document.querySelector(".burger");
  if (b) { b.setAttribute("aria-expanded", "false"); b.textContent = "☰"; }
}
function toggleSearch(btn) {
  const h = document.querySelector("header.topbar");
  const open = h.classList.toggle("search-open");
  btn.setAttribute("aria-expanded", open);
  const ts = document.getElementById("topSearch");
  if (open && ts) ts.focus();
}

function toggleFav(name, btn) {
  let favs = getFavs();
  const i = favs.indexOf(name);
  if (i === -1) { favs.push(name); } else { favs.splice(i, 1); }
  try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) {}
  if (btn) { btn.classList.toggle("active", i === -1); btn.setAttribute("aria-pressed", i === -1); }
  if (state.favOnly) applyFilters(false);
  showToast(i === -1 ? "Guardado en favoritos ♥" : "Quitado de favoritos");
}
let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
}

// Formatea un número con separador de miles español: 194623 -> "194.623"

let lastRendered = [];
let showAllResults = false;
function showMoreResults() {
  showAllResults = true;
  render(lastRendered, "results");
  // Sin salto: el usuario ya está al final de la lista y las nuevas
  // ideas aparecen justo encima de donde estaba mirando.
}
function render(list, elId) {
  const el = document.getElementById(elId);
  if (!list.length) { el.innerHTML = "<p class='empty'>No hay coincidencias exactas. Prueba con otro presupuesto o interés.</p>"; return; }
  if (elId === "results") lastRendered = list;
  const shown = (elId === "results" && !showAllResults && list.length > 12) ? list.slice(0, 12) : list;
  el.innerHTML = shown.map(p => `
    <article class="card">
      <div class="card-top"><span class="badge">${CAT_LABEL[p.cat] || p.cat}</span><span class="price">${p.priceLabel}</span></div>
      ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ""}
      <a class="card-img-link" href="producto/${slugify(p.name)}"><img src="${p.img}" alt="${p.name}" loading="lazy" class="card-img"></a>
      <h3><a href="producto/${slugify(p.name)}">${p.name}</a></h3>
      <p>${p.why}</p>
      ${p.for && p.for.length ? `<p class="card-for">Para: ${p.for.map(f => PERSON_LABEL[f] || f).join(" · ")}</p>` : ""}
      ${p.points && p.points.length ? `<ul class="card-points">${p.points.map(pt => `<li>${pt}</li>`).join("")}</ul>` : ""}
      <div class="card-actions">
        <a class="btn primary" href="${productLink(p)}" target="_blank" rel="nofollow sponsored noopener">Ver en Amazon →</a>
        <button class="btn ghost" onclick="shareProduct('${p.name.replace(/'/g,"")}')">Compartir</button>
        <button class="btn fav-btn${isFav(p.name) ? " active" : ""}" aria-label="Guardar en favoritos" aria-pressed="${isFav(p.name)}" onclick="toggleFav('${p.name.replace(/'/g,"")}', this)">♥</button>
      </div>
    </article>`).join("");
  if (elId === "results" && !showAllResults && list.length > 12) {
    el.innerHTML += `<div class="show-more"><button class="btn ghost big" id="showMoreBtn" type="button" onclick="showMoreResults()">Ver las ${list.length - 12} ideas restantes ↓</button></div>`;
  }
}

function shareProduct(name) {
  const text = "Idea de regalo para Reyes: " + name + " — " + location.href;
  const url = "https://wa.me/?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

function filterList(person, budget, interest) {
  let l = PRODUCTS.slice();
  if (person) l = l.filter(p => p.for.includes(person));
  if (budget) l = l.filter(p => String(p.price) === budget);
  if (interest) l = l.filter(p => p.tags.includes(interest));
  if (state.cat) l = l.filter(p => p.cat === state.cat);
  if (state.favOnly) { const favs = getFavs(); l = l.filter(p => favs.indexOf(p.name) !== -1); }
  if (state.search) { const q = state.search.toLowerCase(); l = l.filter(p => p.name.toLowerCase().indexOf(q) !== -1); }
  return l;
}
function applyFilters(scroll) {
  showAllResults = false;
  let list = filterList(state.person, state.budget, state.interest);
  // Si la combinación del quiz no tiene productos, aflojar filtros
  // (primero el interés, luego el presupuesto) antes que enseñar 0 ideas.
  let relaxed = false;
  if (!list.length && !state.search && !state.cat && !state.favOnly && (state.person || state.budget || state.interest)) {
    list = filterList(state.person, state.budget, "");
    if (!list.length) list = filterList(state.person, "", "");
    if (!list.length) list = filterList("", "", "");
    relaxed = true;
  }
  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  render(list, "results");
  document.getElementById("resultCount").textContent = relaxed
    ? "Sin coincidencias exactas · te enseñamos lo más cercano (" + list.length + " ideas)"
    : list.length + " ideas para ti";
  // Contador en vivo bajo el buscador del hero (feedback al escribir).
  const hsc = document.getElementById("heroSearchCount");
  if (hsc) {
    window._heroCount = list.length;
    if (state.search) {
      hsc.hidden = false;
      hsc.textContent = list.length
        ? list.length + (list.length === 1 ? " idea encontrada ↓" : " ideas encontradas ↓")
        : "Sin coincidencias · ver todas las ideas";
    } else hsc.hidden = true;
  }
  // Al buscar, el Top 10 se esconde para no confundir: solo se ven los resultados.
  const t10 = document.getElementById("top10Section");
  if (t10) t10.style.display = state.search ? "none" : "";
  if (scroll === false) return;
  const res = document.getElementById("resultsSection");
  if (res) res.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setFilter(key, value, btn) {
  // Solo anota la respuesta: no filtra ni baja la página.
  // Los resultados se aplican al pulsar "Ver mis regalos".
  state[key] = value;
  state.cat = "";
  const group = btn.parentElement;
  group.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  updateQuizButton();
}
function updateQuizButton() {
  const btn = document.getElementById("quizResultsBtn");
  if (!btn) return;
  const n = (state.person ? 1 : 0) + (state.budget ? 1 : 0) + (state.interest ? 1 : 0);
  btn.textContent = n > 0 ? "Ver mis regalos 🎁 (" + n + " de 3)" : "Ver mis regalos 🎁";
}

function clearQuizUI() {
  document.querySelectorAll("#quiz .chips button").forEach(b => b.classList.remove("active"));
  updateQuizButton();
}
function guideFilter(person) {
  state.person = person; state.budget = ""; state.interest = ""; state.cat = ""; state.favOnly = false;
  clearQuizUI();
  applyFilters();
}
function guideBudget(price) {
  state.budget = String(price); state.person = ""; state.interest = ""; state.cat = ""; state.favOnly = false;
  clearQuizUI();
  applyFilters();
}
function clearFilters() {
  state = { person:"", budget:"", interest:"", cat:"", search:"", sort:"relevance", favOnly:false };
  const si = document.getElementById("searchInput"); if (si) si.value = "";
  const ss = document.getElementById("sortSelect"); if (ss) ss.value = "relevance";
  const fc = document.getElementById("favChip"); if (fc) fc.classList.remove("active");
  showAll();
}
function toggleFavFilter(btn) {
  state.favOnly = !state.favOnly;
  if (btn) { btn.classList.toggle("active", state.favOnly); btn.setAttribute("aria-pressed", state.favOnly); }
  applyFilters(false);
}

function filterByCat(cat) {
  state.cat = cat; state.person = ""; state.budget = ""; state.interest = ""; state.favOnly = false;
  clearQuizUI();
  applyFilters();
  document.getElementById("resultCount").textContent = "Categoría: " + (CAT_LABEL[cat] || cat) + " · " + document.querySelectorAll("#results .card").length + " ideas";
}
function filterByBudget(price) {
  state.budget = String(price); state.cat = ""; state.person = ""; state.interest = ""; state.favOnly = false;
  clearQuizUI();
  applyFilters();
  document.getElementById("resultCount").textContent = "Presupuesto seleccionado · " + document.querySelectorAll("#results .card").length + " ideas";
}
function showAll() {
  state = { person:"", budget:"", interest:"", cat:"", search:"", sort:"relevance", favOnly:false };
  clearQuizUI();
  render(PRODUCTS, "results");
  document.getElementById("resultCount").textContent = PRODUCTS.length + " ideas para Reyes";
}

const CAT_COVER = {
  tech: "Echo Dot con Alexa",
  juegos: "Nintendo Switch 2",
  hogar: "Freidora de aire Cosori 5,7 L",
  nino: "Peluche interactivo Grogu (Star Wars)",
  belleza: "Lancôme La Vie Est Belle, eau de parfum",
  moda: "Reloj Casio Collection clásico",
  gourmet: "Turrones El Almendro + bombones Lindor",
  deporte: "Mancuernas ajustables 2 en 1",
  mascotas: "Cama ortopédica para perro",
  bebes: "Manta de actividades para bebés",
  oficina: "Teclado mecánico inalámbrico",
  musica: "Ukulele soprano para principiantes",
  fotografia: "Trípode flexible para móvil con mando",
  jardin: "Kit de cultivo de hierbas aromáticas",
  videojuegos: "Mando inalámbrico para PS5",
  libros: "Libro 'Hábitos atómicos', James Clear",
};

function renderCats() {
  const el = document.getElementById("catCards");
  if (!el) return;
  el.innerHTML = Object.keys(CAT_LABEL).map(cat => {
    const items = PRODUCTS.filter(p => p.cat === cat);
    if (!items.length) return "";
    const coverName = CAT_COVER[cat];
    const first = items.find(p => p.name === coverName) || items[0];
    const n = items.length;
    return `<button type="button" class="cat-card" onclick="filterByCat('${cat}')">`
      + `<img src="${first.img}" alt="${CAT_LABEL[cat]}" loading="lazy">`
      + `<span>${CAT_LABEL[cat]}</span><small>${n} ${n === 1 ? "idea" : "ideas"}</small></button>`;
  }).join("");
}

function syncSearchInputs(value) {
  ["searchInput", "heroSearch", "topSearch"].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value !== value) el.value = value;
  });
}
function onSearchInput(value) {
  state.search = value.trim();
  syncSearchInputs(value);
  applyFilters(false);
}
function heroSearchCountGo() {
  if (!state.search) return;
  if (!window._heroCount) { clearFilters(); }
  const res = document.getElementById("resultsSection");
  if (res) res.scrollIntoView({ behavior: "smooth", block: "start" });
}
function heroSearchGo() {
  const hs = document.getElementById("heroSearch");
  if (hs) onSearchInput(hs.value);
  const res = document.getElementById("resultsSection");
  if (res) res.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderTop10() {
  const el = document.getElementById("top10");
  if (!el) return;
  const top = PRODUCTS.filter(p => p.badge === "★ Más vendido");
  const rest = PRODUCTS.filter(p => p.badge !== "★ Más vendido");
  const list = top.concat(rest).slice(0, 10);
  render(list, "top10");
}

// Enlace personal del Amigo Invisible: el sorteo viaja en la propia URL,
// sin servidor. El contenido va ofuscado (invertido + base64url) para que
// no se lea a simple vista; no es cifrado: quien tenga el enlace verá el
// regalo de esa persona, por eso cada enlace es personal y no se reenvía.
function encodeAmigo(giver, receiver, budget) {
  const data = JSON.stringify(budget ? { g: giver, r: receiver, b: budget } : { g: giver, r: receiver });
  const b64 = btoa(unescape(encodeURIComponent(data))).split("").reverse().join("");
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function decodeAmigo(code) {
  try {
    let b64 = code.replace(/-/g, "+").replace(/_/g, "/").split("").reverse().join("");
    while (b64.length % 4) b64 += "=";
    const d = JSON.parse(decodeURIComponent(escape(atob(b64))));
    if (d && d.g && d.r && d.g !== d.r) return d;
  } catch (e) {}
  return null;
}
function amigoLink(giver) {
  const receiver = window._amigoPairs && window._amigoPairs[giver];
  if (!receiver) return "";
  return location.origin + "/?para=" + encodeAmigo(giver, receiver, window._amigoBudget) + "#amigo";
}
function amigoWaLink(giver) {
  const receiver = window._amigoPairs && window._amigoPairs[giver];
  if (!receiver) return "";
  const text = "🎁 ¡Hola " + giver + "! Aquí ves a quién te toca en el Amigo Invisible, con ideas de regalo (solo para ti, no lo reenvíes 🤫): " + amigoLink(giver);
  return "https://wa.me/?text=" + encodeURIComponent(text);
}
function copyAmigoLink(index, btn) {
  const giver = window._amigoNames[index];
  const link = amigoLink(giver);
  if (!link) return;
  const done = () => { if (btn) { btn.textContent = "¡Enlace copiado! ✓"; setTimeout(() => { btn.textContent = "Copiar mi enlace"; }, 2500); } };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(done).catch(() => fallbackCopy(link, done));
  } else { fallbackCopy(link, done); }
}
const BUDGET_LABEL = { "1": "menos de 25 €", "2": "25-50 €", "3": "50-100 €" };
let amigoIdeas = [], amigoPage = 0;
// Ideas para un amigo invisible: las del presupuesto acordado o, si no lo hay, hasta 50 €.
function ideasForAmigo(budget) {
  const fits = p => BUDGET_LABEL[budget] ? String(p.price) === String(budget) : p.price <= 2;
  return PRODUCTS.filter(p => p.for.includes("amigo") && fits(p));
}
function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function renderAmigoIdeas() { render(amigoIdeas.slice(amigoPage * 3, amigoPage * 3 + 3), "amigoIdeas"); }
function nextAmigoIdeas() {
  amigoPage = (amigoPage + 1) * 3 < amigoIdeas.length ? amigoPage + 1 : 0;
  renderAmigoIdeas();
  document.querySelector(".amigo-ideas-title").scrollIntoView({ behavior: "smooth", block: "start" });
}
// Al abrir un enlace personal (?para=...) mostrar solo el regalo de esa persona.
function revealAmigoFromLink() {
  const code = new URLSearchParams(location.search).get("para");
  if (!code) return;
  const d = decodeAmigo(code);
  const out = document.getElementById("amigoResult");
  if (!out) return;
  if (!d) {
    out.innerHTML = "<p class='empty'>Este enlace del Amigo Invisible no es válido. Pide a quien organizó el sorteo que te envíe tu enlace de nuevo.</p>";
  } else {
    amigoIdeas = shuffle(ideasForAmigo(d.b));
    amigoPage = 0;
    out.innerHTML = "<div class='amigo-reveal'><p class='amigo-who'>🎁 ¡Hola, " + esc(d.g) + "!</p>"
      + "<p class='amigo-who'>Tu Amigo Invisible es…</p>"
      + "<p class='amigo-gift'>🎁 " + esc(d.r) + "</p>"
      + "<p class='note'>Este enlace es solo para ti: no lo reenvíes, porque cualquiera que lo abra verá a quién te toca regalar.</p></div>"
      + "<h3 class='amigo-ideas-title'>Ideas para regalar a " + esc(d.r) + (BUDGET_LABEL[d.b] ? " (" + BUDGET_LABEL[d.b] + ")" : "") + "</h3>"
      + "<div id='amigoIdeas' class='grid'></div>"
      + "<div class='amigo-buttons amigo-more'><button class='btn ghost' type='button' onclick='nextAmigoIdeas()'>Ver otras ideas</button>"
      + "<a class='btn ghost' href='#quiz'>Afinar con el cuestionario</a></div>";
    renderAmigoIdeas();
    document.querySelectorAll(".amigo-organiza").forEach(e => { e.hidden = true; });
  }
  // Lo primero de la página: así no hay que buscarlo entre las demás secciones.
  document.getElementById("main").prepend(document.getElementById("amigo"));
  document.documentElement.style.scrollBehavior = "auto";
  document.getElementById("amigo").scrollIntoView({ block: "start" });
  document.documentElement.style.scrollBehavior = "";
}

function drawAmigo() {
  const ta = document.getElementById("amigoNames");
  const out = document.getElementById("amigoResult");
  if (!ta || !out) return;
  const names = ta.value.split(/[\n,;]+/).map(n => n.trim()).filter(Boolean);
  const unique = [...new Set(names)];
  if (unique.length < 2) { out.innerHTML = "<p class='empty'>Escribe al menos 2 nombres, uno por línea.</p>"; return; }
  let receivers = unique.slice();
  let tries = 0;
  do {
    for (let i = receivers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [receivers[i], receivers[j]] = [receivers[j], receivers[i]];
    }
    tries++;
  } while (receivers.some((r, i) => r === unique[i]) && tries < 1000);
  if (receivers.some((r, i) => r === unique[i])) {
    receivers = unique.slice(1).concat(unique.slice(0, 1));
  }
  // Sorteo secreto: nadie ve los emparejamientos de los demás.
  // Cada persona pulsa su nombre y ve SOLO a quién regala.
  window._amigoPairs = {};
  window._amigoNames = unique;
  const bs = document.getElementById("amigoBudget");
  window._amigoBudget = bs ? bs.value : "";
  unique.forEach((giver, i) => { window._amigoPairs[giver] = receivers[i]; });
  window._amigoSeen = {};
  out.innerHTML = "<p class='note'>Sorteo hecho. <strong>Envía a cada persona su enlace secreto por WhatsApp</strong> (al abrirlo verá solo a quién le toca), o pasad el móvil de uno en uno y que cada uno pulse su nombre.</p>"
    + "<div class='amigo-share-list'>" + unique.map(n => "<div class='amigo-share-row'><span>" + esc(n) + "</span><a class='btn ghost' target='_blank' rel='noopener' href='" + esc(amigoWaLink(n)) + "'>Enviar por WhatsApp</a></div>").join("") + "</div>"
    + "<div class='chips'>" + unique.map((n, i) => "<button type='button' onclick='revealAmigo(" + i + ", this)'>Soy " + esc(n) + "</button>").join("") + "</div>"
    + "<div id='amigoReveal' class='amigo-reveal' hidden></div>";
  out.scrollIntoView({ behavior: "smooth", block: "center" });
}
function revealAmigo(index, btn) {
  const giver = window._amigoNames && window._amigoNames[index];
  const receiver = window._amigoPairs && window._amigoPairs[giver];
  const box = document.getElementById("amigoReveal");
  if (!receiver || !box) return;
  window._amigoSeen[giver] = true;
  if (btn) btn.textContent = "✓ " + giver + " (ya visto)";
  box.hidden = false;
  box.innerHTML = "<p class='amigo-who'>" + esc(giver) + ", te toca regalar a…</p>"
    + "<p class='amigo-gift'>🎁 " + esc(receiver) + "</p>"
    + "<p class='note'>Que nadie más lo vea. Cuando lo tengas, ocúltalo antes de pasar el móvil.</p>"
    + "<button class='btn primary' type='button' onclick='copyMyAmigo(" + index + ", this)'>Copiar solo mi regalo</button> "
    + "<a class='btn ghost' target='_blank' rel='noopener' href='" + esc(amigoWaLink(giver)) + "'>Enviar mi enlace por WhatsApp</a> "
    + "<button class='btn ghost' type='button' onclick='copyAmigoLink(" + index + ", this)'>Copiar mi enlace</button> "
    + "<button class='btn ghost' type='button' onclick=\"hideAmigo()\">Ocultar</button>";
  box.scrollIntoView({ behavior: "smooth", block: "center" });
}
function hideAmigo() {
  const box = document.getElementById("amigoReveal");
  if (box) { box.hidden = true; box.innerHTML = ""; }
}
function copyMyAmigo(index, btn) {
  const giver = window._amigoNames[index];
  const receiver = window._amigoPairs && window._amigoPairs[giver];
  if (!receiver) return;
  const text = "🎁 Amigo Invisible: " + giver + " regala a " + receiver + " 🤫 ¡Secreto!";
  const done = () => { if (btn) { btn.textContent = "¡Copiado! ✓"; setTimeout(() => { btn.textContent = "Copiar solo mi regalo"; }, 2500); } };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else { fallbackCopy(text, done); }
}
function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); done(); } catch (e) {}
  document.body.removeChild(ta);
}

// Cuenta atrás Reyes 2027
function countdown() {
  const target = new Date("2027-01-06T00:00:00+01:00").getTime();
  const el = document.getElementById("countdown");
  if (!el) return;
  const diff = target - Date.now();
  if (diff <= 0) { el.textContent = "¡Felices Reyes!"; return; }
  const d = Math.floor(diff / 86400000), h = Math.floor(diff % 86400000 / 3600000), m = Math.floor(diff % 3600000 / 60000);
  el.innerHTML = "<span>👑 Faltan <b>" + d + " días</b>, " + h + " h y " + m + " min para Reyes</span>";
}

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const h = document.querySelector("header.topbar");
  if (!h) return;
  h.classList.remove("menu-open", "search-open");
  const b = document.getElementById("menuToggle");
  if (b) { b.setAttribute("aria-expanded", "false"); b.textContent = "☰"; }
});

document.addEventListener("DOMContentLoaded", () => {
  // Cabecera inteligente (móvil): el buscador aparece en la cabecera fija
  // solo cuando el hero ya no se ve al bajar; arriba no duplica nada.
  const heroEl = document.querySelector(".hero");
  const topbar = document.querySelector("header.topbar");
  if (heroEl && topbar && "IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      topbar.classList.toggle("scrolled", !entries[0].isIntersecting);
    }, { rootMargin: "-56px 0px 0px 0px" }).observe(heroEl);
  }

  render(PRODUCTS, "results");
  document.getElementById("resultCount").textContent = PRODUCTS.length + " ideas para Reyes";
  renderTop10();
  renderCats();
  revealAmigoFromLink();
  const si = document.getElementById("searchInput");
  if (si) si.addEventListener("input", () => onSearchInput(si.value));
  const ts = document.getElementById("topSearch");
  if (ts) ts.addEventListener("input", () => onSearchInput(ts.value));
  const hs = document.getElementById("heroSearch");
  if (hs) {
    hs.addEventListener("input", () => onSearchInput(hs.value));
    hs.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); heroSearchGo(); } });
  }
  const ss = document.getElementById("sortSelect");
  if (ss) ss.addEventListener("change", () => { state.sort = ss.value; applyFilters(false); });
  const cf = document.getElementById("clearFilters");
  if (cf) cf.addEventListener("click", clearFilters);
  const fc = document.getElementById("favChip");
  if (fc) fc.addEventListener("click", () => toggleFavFilter(fc));
  countdown(); setInterval(countdown, 60000);
});
