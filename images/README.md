# Fotos de Grab — guía rápida

Todas las imágenes de esta carpeta son **fotos reales de Grab** (carta oficial,
packaging e Instagram @grab.sandwiches), recortadas y optimizadas para web.
No se ha generado comida con IA ni se ha usado stock.

## Sándwiches (fotos de carta, sobre su fondo real de marca)

| Archivo                  | Sándwich                     | Fondo    |
|--------------------------|------------------------------|----------|
| `parisian.jpg`           | Parisian                     | mostaza  |
| `onion-soup.jpg`         | Onion Soup                   | crema    |
| `kimchi-chicken.jpg`     | Kimchi Chicken               | crema    |
| `chicken-vodka.jpg`      | Chicken Vodka                | mostaza  |
| `meatball.jpg`           | Meatball                     | crema    |
| `roast-beef.jpg`         | Roast Beef Pepper Sauce      | crema    |
| `french-dip.jpg`         | French Dip                   | mostaza  |

> El *Croissant de Jamón y Queso* y el *Kimchi Melt* aparecen en la carta de
> precios pero no tienen foto propia de marca, así que se listan solo como texto.

## Marca y galería

| Archivo                  | Dónde aparece                                   |
|--------------------------|-------------------------------------------------|
| `gallery-roast.jpg`      | Hero · Roast Beef cortado a la mitad            |
| `gallery-pack.jpg`       | Historia + galería · packaging (cajas Grab)     |
| `gallery-meatball.jpg`   | Galería · Meatball sobre fondo naranja de marca |
| `gallery-carta.jpg`      | Galería · ilustración de la carta               |
| `hero-grab.jpg`          | Copia de `gallery-roast.jpg` (Open Graph)       |

## Cómo cambiar una foto

Sustituye el `.jpg` por otro con **el mismo nombre** y aparecerá solo. Si falta
una imagen, la web muestra un marcador con los colores de la marca (nunca stock
ni comida generada). La carta y los precios viven en `js/main.js` (arrays
`SANDWICHES` y `DRINKS`).
