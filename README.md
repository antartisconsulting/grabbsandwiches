# Grab — Web oficial

Landing page responsive para **Grab**, marca de sándwiches grab & go de Madrid.
Estética urbana, retro-moderna y muy colorida, fiel a la identidad real de la marca
(naranja, crema, mostaza, marrón + acentos verde/azul/lila y patrón de damero).

## Estructura

```
Grab/
├── index.html        # Estructura + SEO + datos estructurados
├── css/styles.css    # Sistema de diseño y estilos
├── js/main.js        # Carta oficial (9 sándwiches + bebidas), nav, animaciones
└── images/           # Fotos reales de Grab (ver images/README.md)
```

## Cómo verla

Es estática: abre `index.html` en el navegador o sírvela con cualquier servidor:

```bash
python -m http.server 5173
# luego abre http://localhost:5173
```

## Qué incluye (datos reales, nada inventado)

- **Hero** con el Roast Beef cortado a la mitad y el claim de marca.
- **Los sándwiches**: 7 tarjetas con la foto real de carta, cada una sobre su
  fondo de marca (crema o mostaza), con precio e ingredientes oficiales.
- **Carta completa**: los **9 sándwiches** con precios y alérgenos + toda la
  carta de **bebidas** (café, iced, cold drinks, vino y cerveza) con precios.
- **Historia** real (Madeleine & Emerik, +30 obradores catados).
- **Galería** con packaging, producto y la ilustración de la carta.
- **Ubicación**: Travesía de San Mateo 16, 28004 Madrid + mapa y "Cómo llegar".
- **Contacto**: Instagram [@grab.sandwiches](https://www.instagram.com/grab.sandwiches/)
  y email grabsandwiches@gmail.com.
- SEO (title, description, Open Graph, schema.org Restaurant), accesibilidad
  (skip-link, contraste, `prefers-reduced-motion`) y diseño responsive.

## Editar la carta

Toda la carta vive en `js/main.js`:

- `SANDWICHES` → nombre, precio, ingredientes, alérgenos, foto y color de fondo.
- `DRINKS` → grupos de bebidas con sus precios.

Cambiar un dato ahí actualiza tanto las tarjetas destacadas como la lista de la
carta automáticamente, sin tocar el HTML.

## Notas

- Todas las fotos son reales de Grab (carta oficial / Instagram). No se usa IA
  para la comida, ni stock, ni se inventan productos o precios.
- Los precios y alérgenos provienen de la carta oficial fotografiada.
