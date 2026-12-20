# Regalos Reyes 2027

Recomendador de regalos de Reyes en español: por persona, presupuesto e intereses, con enlaces de afiliado a Amazon.es.

## Cómo funciona
- Web estática: `index.html` + `styles.css` + `app.js`. Sin build, sin base de datos.
- El quiz filtra 32 productos curados (tech, hogar, juegos, belleza, moda, niños y gourmet).
- Los enlaces van a la búsqueda de Amazon.es. Para activar la comisión, pon tu tag en `app.js`:
  ```js
  const AFFILIATE_TAG = "tu-tag-21";
  ```

## Despliegue en Vercel
1. Sube este proyecto a GitHub.
2. En Vercel: Add New → Project → importa el repositorio.
3. Framework: **Other**. No hay comando de build.
4. Deploy. Cada push a `main` redespliega automáticamente.

## Afiliación Amazon
- Date de alta en Amazon Afiliados (afiliados.amazon.es).
- Consigue 3 ventas cualificadas en 180 días para la aprobación.
- La web ya incluye el aviso obligatorio de afiliado en el pie.
- Los precios en Amazon cambian: la web muestra rangos, no precios exactos.

## Archivos
- `index.html` — estructura y SEO
- `styles.css` — diseño móvil primero
- `app.js` — datos de productos, quiz y cuenta atrás a Reyes
- `vercel.json` — configuración estática
