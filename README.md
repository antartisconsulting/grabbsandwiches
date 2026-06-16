# Grab — Web oficial

Landing page responsive para **Grab**, marca de sándwiches grab & go de Madrid.
Estética urbana, retro-moderna y muy colorida, fiel a la identidad real de la marca
(naranja, crema, mostaza, marrón + acentos verde/azul/amarillo y patrón de damero).

## Estructura

```
Grab/
├── index.html        # Estructura + SEO + datos estructurados
├── css/styles.css    # Sistema de diseño y estilos
├── js/main.js        # Carta (7 clásicos), nav móvil, animaciones, fallback de fotos
└── images/           # Tus fotos reales (ver images/README.md)
```

## Cómo verla

Es estática: abre `index.html` en el navegador, o sírvela con cualquier servidor:

```bash
# opción rápida con Python
python -m http.server 5173
# luego abre http://localhost:5173
```

## Qué ya está hecho (datos reales, nada inventado)

- Titular, claim y subtítulo de marca.
- Los **7 clásicos** con nombres e ingredientes reales (editables en `js/main.js`).
- Historia real (Madeleine & Emerik, +30 obradores — Guía Repsol).
- Dirección: **Travesía de San Mateo 16, Madrid** + mapa embebido y botón "Cómo llegar".
- SEO básico (title, description, Open Graph, schema.org Restaurant), accesibilidad
  (skip-link, contraste, `prefers-reduced-motion`) y diseño responsive.

## Qué tienes que rellenar (marcado con `TODO` en el código)

1. **Fotos reales** → carpeta `images/` (ver `images/README.md`).
2. **Horarios oficiales** → `index.html`, sección `#ubicacion` (`<ul class="loc-meta">`).
3. **Teléfono e Instagram** → `index.html` (busca `<!-- TODO -->`).
4. **Enlace de delivery** real (Glovo / Uber Eats / Just Eat) → botón "Pedir a domicilio".

No se han inventado precios, horarios ni productos. Todo lo no confirmado queda como
campo editable, no como dato falso.

## Editar la carta

Toda la carta vive en el array `CLASSICS` de `js/main.js`: cambia nombre,
ingredientes, `extra`, la imagen o el color (`mustard: true/false`) sin tocar el HTML.
