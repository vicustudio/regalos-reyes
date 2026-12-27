// Medición sin cookies con Vercel Web Analytics.
// Visitas: funciona en todos los planes cuando se activa Analytics en Vercel.
// Evento "Clic en Amazon": Vercel solo lo guarda en el plan Pro. En el gratuito,
// los clics se miran en los informes de Amazon Afiliados.
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

// Los enlaces del Amigo Invisible llevan nombres en ?para=: se quitan antes de enviar nada.
window.va("beforeSend", function (event) {
  try {
    const url = new URL(event.url);
    [...url.searchParams.keys()].forEach(k => { if (k.indexOf("utm_") !== 0) url.searchParams.delete(k); });
    url.hash = "";
    return Object.assign({}, event, { url: url.toString() });
  } catch (e) { return null; }
});

document.addEventListener("click", function (e) {
  const link = e.target.closest && e.target.closest('a[href*="amazon.es/"]');
  if (!link) return;
  const card = link.closest("article");
  const title = card && card.querySelector("h3") || document.querySelector("h1");
  window.va("event", {
    name: "Clic en Amazon",
    data: { producto: (title ? title.textContent.trim() : "").slice(0, 200), pagina: location.pathname }
  });
});

(function () {
  const s = document.createElement("script");
  s.defer = true;
  s.src = "/_vercel/insights/script.js";
  document.head.appendChild(s);
})();
