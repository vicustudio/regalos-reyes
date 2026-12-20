// Regalos Reyes — recomendador
// Para activar la afiliación: pon tu tag aquí, p. ej. "tutienda-21"
// y en Amazon Afiliados. Sin tag, los enlaces van a la búsqueda de Amazon.es.
const AFFILIATE_TAG = "atpgym-21";

function amazonLink(query) {
  const url = "https://www.amazon.es/s?k=" + encodeURIComponent(query);
  return AFFILIATE_TAG ? url + "&tag=" + encodeURIComponent(AFFILIATE_TAG) : url;
}

// Precio: 1 = menos de 25€, 2 = 25-50€, 3 = 50-100€, 4 = más de 100€
// Comisión orientativa Amazon.es: moda 6%, hogar/libros 5%, belleza/deporte 4%, resto 3%, videojuegos 1%
const PRODUCTS = [
  { name: "Echo Dot con Alexa", img: "https://callnerds.com/wp-content/uploads/2022/05/amazon-echo-dot.png", cat: "tech", price: 2, priceLabel: "25-50 €", for: ["madre","padre","pareja","amigo","abuelos"], tags: ["tech","musica","hogar"], why: "El regalo tech más vendido: música, temporizadores y domótica por poco dinero.", query: "Echo Dot Alexa" },
  { name: "Nintendo Switch 2", img: "https://images.hothardware.com/contentimages/newsitem/72004/content/16x9_2133x1200_highres-nintendo-switch-2.jpg", cat: "juegos", price: 4, priceLabel: "Más de 100 €", for: ["nino","pareja","amigo"], tags: ["juegos","tech"], why: "El regalo estrella de estas Navidades para jugar en familia.", query: "Nintendo Switch 2" },
  { name: "Kindle Paperwhite 16 GB", img: "https://images-na.ssl-images-amazon.com/images/S/mediaservice.woot.com/f5692708-4691-45d2-ade8-55db16fc80b8._AC_SR882,441_.jpg", cat: "tech", price: 3, priceLabel: "50-100 €", for: ["madre","padre","pareja","abuelos"], tags: ["lectura","tech"], why: "Para quien lee mucho: ligero, con luz y batería para semanas.", query: "Kindle Paperwhite" },
  { name: "JBL Flip 7, altavoz Bluetooth", img: "https://wish.lk/wp-content/uploads/2025/03/flip-7-1.jpeg", cat: "tech", price: 3, priceLabel: "50-100 €", for: ["pareja","amigo","nino"], tags: ["musica","tech","deporte"], why: "Sonido grande en tamaño pequeño, resistente al agua.", query: "JBL Flip 7 altavoz bluetooth" },
  { name: "Cascos Soundcore Q20i con cancelación de ruido", img: "https://www.gizmochina.com/wp-content/uploads/2026/10/Anker-Q20i.jpg", cat: "tech", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","padre","madre"], tags: ["musica","tech"], why: "De los más valorados en calidad-precio para viajar y trabajar.", query: "Soundcore Q20i cascos cancelacion ruido" },
  { name: "Fire TV Stick 4K", img: "https://www.update.nl/media/catalog/product/cache/d9e3f7c440ed5421c152dce69eb8830c/0/5/0541baaf3d4c1ec780df2f008f247256c7f0e495e5a49125a84f39f8209955a3.jpg.webp", cat: "tech", price: 2, priceLabel: "25-50 €", for: ["padre","madre","abuelos","pareja"], tags: ["tech","hogar"], why: "Convierte cualquier tele en Smart TV en 2 minutos.", query: "Fire TV Stick 4K" },
  { name: "Freidora de aire Cosori 5,7 L", img: "https://lh3.googleusercontent.com/-8GC7oVC27Cs/Yuv9iby0XaI/AAAAAAABQws/x4-dcUU7hgI2SvNFanunfuTPn9v6jSP6gCNcBGAsYHQ/s768/cosori-air.jpg", cat: "hogar", price: 3, priceLabel: "50-100 €", for: ["madre","padre","pareja","abuelos"], tags: ["cocina","hogar"], why: "La más comprada en España: cocina rápido, con poco aceite.", query: "Cosori freidora de aire 5,7 L" },
  { name: "Vaso térmico Stanley Quencher 1,18 L", img: "https://u-mercari-images.mercdn.net/photos/m43634410249_1.jpg?width=3840&quality=75&format=pjpg&auto=webp&_=1726960598", cat: "hogar", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","madre"], tags: ["deporte","hogar"], why: "El vaso que quieren todos: mantiene el frío horas.", query: "Stanley Quencher 1,18 L" },
  { name: "Cafetera De'Longhi Dedica Style", img: "https://boxedreturns.com/cdn/shop/files/61cinS7mAtL.jpg?v=1709151407&width=1050", cat: "hogar", price: 4, priceLabel: "Más de 100 €", for: ["padre","madre","pareja"], tags: ["cocina","hogar"], why: "Espresso de verdad en una cocina pequeña.", query: "De'Longhi Dedica Style cafetera espresso" },
  { name: "Manta eléctrica para el sofá", img: "https://a.storyblok.com/f/231733/720x540/0a50946a3c/heizdecke-cord-720x540.webp/m/1440x1080/filters:format(png):quality(70)", cat: "hogar", price: 2, priceLabel: "25-50 €", for: ["madre","abuelos","pareja"], tags: ["hogar"], why: "Cocooning total: calor en el sofá durante todo el invierno.", query: "manta electrica sofa" },
  { name: "Catan, juego de mesa", img: "https://toybook.com/wp-content/uploads/sites/4/2023/02/Catan2-1024x1024.jpg", cat: "juegos", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","nino","padre"], tags: ["juegos"], why: "El juego de mesa familiar por excelencia, 4,8 sobre 5.", query: "Catan juego de mesa Devir" },
  { name: "Exploding Kittens, juego de cartas", img: "https://admagic.com/wp-content/uploads/2016/09/image-1024x576.webp", cat: "juegos", price: 1, priceLabel: "Menos de 25 €", for: ["amigo","pareja","nino"], tags: ["juegos"], why: "Detalle barato, divertido y perfecto para amigo invisible.", query: "Exploding Kittens juego cartas" },
  { name: "Liar's UNO, juego de cartas", img: "https://images.mattel.net/images/w_1944,h_1944,f_auto,c_pad/shop-us-prod/products/pdecdal674tlk5kdesof/.jpg", cat: "juegos", price: 1, priceLabel: "Menos de 25 €", for: ["nino","amigo","pareja"], tags: ["juegos"], why: "Uno de los juguetes más deseados de Navidad 2026.", query: "Liar's UNO Mattel" },
  { name: "LEGO Botanicals, plantas de construcción", img: "https://it.brickfanatics.com/wp-content/uploads/2024/11/LEGO-Botanicals-10342-Pretty-Pink-Flower-Bouquet-5.webp", cat: "juegos", price: 2, priceLabel: "25-50 €", for: ["madre","pareja","amigo"], tags: ["juegos","hogar"], why: "Plantas que no se mueren y quedan preciosas en casa.", query: "LEGO Botanicals plantas" },
  { name: "Peluche interactivo Grogu (Star Wars)", img: "https://i5.walmartimages.com/asr/8faa6513-d883-4a41-af1f-3a837008e4a8.e991f400ab96254758f0e42e36404b03.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF", cat: "nino", price: 3, priceLabel: "50-100 €", for: ["nino"], tags: ["juegos"], why: "El peluche más pedido por los peques este año.", query: "peluche interactivo Grogu Star Wars" },
  { name: "Kit de robótica Betabot", img: "https://m.media-amazon.com/images/I/81Fv7yOC6CL.jpg", cat: "nino", price: 2, priceLabel: "25-50 €", for: ["nino"], tags: ["juegos","tech"], why: "Aprenden robótica jugando, uno de los favoritos de Amazon.", query: "kit robotica ninos Betabot" },
  { name: "Set de construcción Lamborghini Hot Wheels", img: "https://i.ebayimg.com/images/g/4soAAeSwCBlovV3X/s-l1200.jpg", cat: "nino", price: 3, priceLabel: "50-100 €", for: ["nino"], tags: ["juegos"], why: "Para fans de los coches: construir y exponer.", query: "Hot Wheels Lamborghini Miura construccion" },
  { name: "Lancôme La Vie Est Belle, eau de parfum", img: "https://40plusstyle.com/wp-content/uploads/2023/12/lancomeperfume.jpg", cat: "belleza", price: 3, priceLabel: "50-100 €", for: ["madre","pareja"], tags: ["belleza"], why: "Un clásico que nunca falla como regalo de Reyes.", query: "Lancome La Vie Est Belle eau de parfum" },
  { name: "Set de perfume / discovery set", img: "https://oxopackaging.com/assets/products/custom-perfume-gift-set-boxes.webp", cat: "belleza", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","madre"], tags: ["belleza"], why: "Los sets de perfume fueron el tipo de estuche más buscado en 2026.", query: "set perfume regalo mujer" },
  { name: "Calendario de adviento de maquillaje", img: "https://cdn.notinoimg.com/detail_main_mq/bell/5902082584056_08/advent-calendar-2025___251127.jpg", cat: "belleza", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","madre"], tags: ["belleza"], why: "24 sorpresas de belleza en un solo regalo.", query: "calendario adviento maquillaje" },
  { name: "Reloj Casio Collection clásico", img: "https://i.pinimg.com/originals/5e/0e/f9/5e0ef9d8f3817ec71043e4582e15e225.png", cat: "moda", price: 2, priceLabel: "25-50 €", for: ["padre","pareja","amigo"], tags: ["moda"], why: "El reloj digital clásico que nunca falla.", query: "Casio Collection reloj digital" },
  { name: "Pack de 3 bóxers Calvin Klein", img: "https://i.pinimg.com/originals/3a/cf/07/3acf07293d98022ed377cb09d4fdcbdd.jpg", cat: "moda", price: 2, priceLabel: "25-50 €", for: ["pareja","padre","amigo"], tags: ["moda"], why: "El básico que siempre se agradece.", query: "Calvin Klein pack 3 boxers hombre" },
  { name: "Bufanda de cachemira", img: "https://trendha.com/cdn/shop/files/e347eda6e7e21d493337edfb95f27bd4.jpg?v=1732526845&width=1080", cat: "moda", price: 3, priceLabel: "50-100 €", for: ["madre","pareja","abuelos"], tags: ["moda"], why: "La textura de la temporada: cachemira, suave y calentita.", query: "bufanda cachemira mujer regalo" },
  { name: "Zapatillas Skechers Uno Stand On Air", img: "https://www.tradeinn.com/f/13917/139173060_6/skechers-zapatillas-uno.webp", cat: "moda", price: 3, priceLabel: "50-100 €", for: ["madre","padre","pareja"], tags: ["moda","deporte"], why: "Cómodas para todos los días, de las más regaladas.", query: "Skechers Uno Stand On Air" },
  { name: "Xiaomi Smart Band 11", img: "https://i.blogs.es/e0adb1/xiaomi-smart-band-11-1/1200_800.jpeg", cat: "tech", price: 2, priceLabel: "25-50 €", for: ["pareja","amigo","padre","madre"], tags: ["deporte","tech"], why: "La pulsera de actividad más vendida en Amazon.", query: "Xiaomi Smart Band 11" },
  { name: "Kit de matcha para preparar en casa", img: "https://m.media-amazon.com/images/I/61sL5Wr8VKL.jpg", cat: "gourmet", price: 1, priceLabel: "Menos de 25 €", for: ["pareja","amigo","madre"], tags: ["cocina","gourmet"], why: "El ritual verde de 2026: matcha en casa, como en cafetería.", query: "kit matcha te ceremonia" },
  { name: "Pack de 15 salsas picantes del mundo", img: "https://m.media-amazon.com/images/I/713ypskqt8L.jpg", cat: "gourmet", price: 2, priceLabel: "25-50 €", for: ["amigo","pareja","padre"], tags: ["cocina","gourmet","juegos"], why: "El regalo que se juega en la mesa de Reyes.", query: "pack salsas picantes regalo" },
  { name: "Turrones El Almendro + bombones Lindor", img: "https://cdn0.uncomo.com/es/posts/5/8/5/que_es_el_turron_conoce_el_origen_y_la_historia_de_este_dulce_navideno_55585_orig.jpg", cat: "gourmet", price: 1, priceLabel: "Menos de 25 €", for: ["abuelos","madre","padre","amigo"], tags: ["gourmet"], why: "El detalle dulce que nunca sobra en Navidad.", query: "turron El Almendro bombones Lindor" },
  { name: "Vela aromática Marshmallow / de invierno", img: "https://honeycomb-collective.myporch.shop/product-collections/lifestyle-collection-1/product-07.jpg", cat: "hogar", price: 1, priceLabel: "Menos de 25 €", for: ["madre","pareja","amigo"], tags: ["hogar"], why: "Las velas festivas subieron un 335% en búsquedas este año.", query: "vela aromatica invierno marshmallow" },
  { name: "Agenda Moleskine 2027", img: "https://cdn01.pinkoi.com/product/Wy3RPjYt/0/1/1080x0.avif", cat: "hogar", price: 1, priceLabel: "Menos de 25 €", for: ["pareja","amigo","madre","padre"], tags: ["lectura","hogar"], why: "Para empezar el año organizado, un clásico.", query: "Agenda Moleskine 2027" },
  { name: "Libro 'La hora antes del alba', Isabel Allende", img: "https://img.txalaparta.eus/Articulos/med/La-hora-antes-del-alba.jpg", cat: "hogar", price: 1, priceLabel: "Menos de 25 €", for: ["madre","abuelos","pareja"], tags: ["lectura"], why: "Ganadora del Premio Planeta 2026.", query: "La hora antes del alba Isabel Allende libro" },
  { name: "Cámara instantánea Fujifilm Instax", img: "https://www.lydogbillede.dk/wp-content/uploads/2022/02/DSF4848-scaled-1-1140x760.jpeg", cat: "tech", price: 3, priceLabel: "50-100 €", for: ["pareja","amigo","nino"], tags: ["tech","juegos"], why: "Las búsquedas de cámaras instantáneas subieron un 190%.", query: "Fujifilm Instax camara instantanea" },
];

const CAT_LABEL = { tech:"Tecnología", hogar:"Hogar y cocina", juegos:"Juegos", belleza:"Belleza", moda:"Moda", nino:"Niños", gourmet:"Gourmet" };
const PERSON_LABEL = { madre:"Madre", padre:"Padre", pareja:"Pareja", amigo:"Amigo/a", nino:"Niño/a", abuelos:"Abuelos" };

let state = { person:"", budget:"", interest:"" };

function render(list, elId) {
  const el = document.getElementById(elId);
  if (!list.length) { el.innerHTML = "<p class='empty'>No hay coincidencias exactas. Prueba con otro presupuesto o interés.</p>"; return; }
  el.innerHTML = list.map(p => `
    <article class="card">
      <div class="card-top"><span class="badge">${CAT_LABEL[p.cat] || p.cat}</span><span class="price">${p.priceLabel}</span></div>
      <img src="${p.img}" alt="${p.name}" loading="lazy" class="card-img">
      <h3>${p.name}</h3>
      <p>${p.why}</p>
      <div class="card-actions">
        <a class="btn primary" href="${amazonLink(p.query)}" target="_blank" rel="nofollow sponsored noopener">Ver en Amazon →</a>
        <button class="btn ghost" onclick="shareProduct('${p.name.replace(/'/g,"")}')">Compartir</button>
      </div>
    </article>`).join("");
}

function shareProduct(name) {
  const text = "Idea de regalo para Reyes: " + name + " — " + location.href;
  const url = "https://wa.me/?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

function applyFilters() {
  let list = PRODUCTS.slice();
  if (state.person) list = list.filter(p => p.for.includes(state.person));
  if (state.budget) list = list.filter(p => String(p.price) === state.budget);
  if (state.interest) list = list.filter(p => p.tags.includes(state.interest));
  render(list, "results");
  document.getElementById("resultCount").textContent = list.length + " ideas para ti";
  const res = document.getElementById("resultsSection");
  if (res) res.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setFilter(key, value, btn) {
  state[key] = value;
  const group = btn.parentElement;
  group.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function filterByCat(cat) {
  render(PRODUCTS.filter(p => p.cat === cat), "results");
  document.getElementById("resultCount").textContent = "Categoría: " + (CAT_LABEL[cat] || cat);
  document.getElementById("resultsSection").scrollIntoView({ behavior: "smooth" });
}
function filterByBudget(price) {
  render(PRODUCTS.filter(p => p.price === price), "results");
  document.getElementById("resultCount").textContent = "Presupuesto seleccionado";
  document.getElementById("resultsSection").scrollIntoView({ behavior: "smooth" });
}
function showAll() { render(PRODUCTS, "results"); document.getElementById("resultCount").textContent = PRODUCTS.length + " ideas para Reyes"; }

// Cuenta atrás Reyes 2027
function countdown() {
  const target = new Date("2027-01-06T00:00:00+01:00").getTime();
  const el = document.getElementById("countdown");
  if (!el) return;
  const diff = target - Date.now();
  if (diff <= 0) { el.textContent = "¡Felices Reyes!"; return; }
  const d = Math.floor(diff / 86400000), h = Math.floor(diff % 86400000 / 3600000), m = Math.floor(diff % 3600000 / 60000);
  el.textContent = d + " días, " + h + " h y " + m + " min para Reyes";
}

document.addEventListener("DOMContentLoaded", () => {
  render(PRODUCTS.slice(0, 9), "results");
  document.getElementById("resultCount").textContent = "Nuestras 9 ideas destacadas · " + PRODUCTS.length + " en total";
  countdown(); setInterval(countdown, 60000);
  document.getElementById("year").textContent = new Date().getFullYear();
});
