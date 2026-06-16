/* =====================================================================
   GRAB — main.js
   Carta oficial (precios + alérgenos), bebidas, nav, animaciones, fallbacks
   Todos los datos provienen de la carta y el Instagram reales de Grab.
   ===================================================================== */
(function () {
  "use strict";

  /* ----------------------------------------------------------------
     1) CARTA OFICIAL — SÁNDWICHES (nombre, precio, ingredientes, alérgenos)
        bg: color de fondo real de la foto de marca ("cream" | "mustard").
        img: foto real recortada de la carta de Grab (null = sin foto propia).
  ---------------------------------------------------------------- */
  var SANDWICHES = [
    { num: "01", name: "Croissant de Jamón y Queso", price: "6,5", img: null, bg: "cream",
      ing: "Croissant a la plancha, jamón cocido, queso emmental.",
      al: ["gluten", "leche"] },
    { num: "02", name: "Parisian", price: "10,5", img: "images/parisian.jpg", bg: "mustard",
      ing: "Pan baguette, mantequilla salada, jamón cocido, queso emmental.",
      al: ["gluten", "leche"] },
    { num: "03", name: "Onion Soup", price: "11", img: "images/onion-soup.jpg", bg: "cream",
      ing: "Pan brioche, cebolla caramelizada, queso mozzarella, cebollino.",
      al: ["gluten", "leche"] },
    { num: "04", name: "Kimchi Chicken", price: "14", img: "images/kimchi-chicken.jpg", bg: "cream",
      ing: "Pan ciabatta, pollo desmenuzado, kimchi, queso cheddar, mayonesa de lima.",
      al: ["gluten", "huevos", "leche", "pescado", "moluscos"] },
    { num: "05", name: "Kimchi Melt", price: "13,5", img: null, bg: "cream",
      ing: "Pan ciabatta, kimchi, queso cheddar, mayonesa de lima.",
      al: ["gluten", "huevos", "leche", "pescado", "moluscos"] },
    { num: "06", name: "Chicken Vodka", price: "14", img: "images/chicken-vodka.jpg", bg: "mustard",
      ing: "Pan baguette, pollo desmenuzado, salsa vodka, stracciatella, pesto.",
      al: ["gluten", "leche", "frutos secos"] },
    { num: "07", name: "Meatball", price: "14,5", img: "images/meatball.jpg", bg: "cream",
      ing: "Pan baguette, albóndigas en salsa de tomate, chimichurri, queso mozzarella y parmesano.",
      al: ["gluten", "leche"] },
    { num: "08", name: "Roast Beef Pepper Sauce", price: "15", img: "images/roast-beef.jpg", bg: "cream",
      ing: "Pan ciabatta, roast beef, salsa a la pimienta, cebolla encurtida, rúcula.",
      al: ["gluten", "mostaza"] },
    { num: "09", name: "French Dip", price: "16", img: "images/french-dip.jpg", bg: "mustard",
      ing: "Pan baguette, carne de res desmechada, queso mozzarella, jugo de carne.",
      al: ["gluten", "leche"] }
  ];

  /* ----------------------------------------------------------------
     2) CARTA OFICIAL — BEBIDAS
  ---------------------------------------------------------------- */
  var DRINKS = [
    { group: "Café", items: [
      ["Espresso", "2,3"], ["Espresso doble", "3,0"], ["Cortado", "2,9"],
      ["Americano", "3,5"], ["Latte", "3,5"], ["Flat White", "3,9"],
      ["Capuccino", "3,2"], ["Matcha Latte", "4,5"] ] },
    { group: "Iced", items: [
      ["Iced Latte", "4,0"], ["Iced Americano", "3,8"], ["Iced Matcha Latte", "4,8"] ] },
    { group: "Cold drinks", items: [
      ["Living Things", "3,5"], ["Coca-Cola", "3,0"], ["Coca-Cola Zero", "3,0"],
      ["Agua con gas", "2,8"], ["Agua", "2,5"] ] },
    { group: "Vino", items: [
      ["Blanco · Blanc de Nuit", "5,0"], ["Tinto · Montepulciano d’Abruzzo", "4,5"] ] },
    { group: "Cerveza", items: [
      ["Brutus", "4,5"], ["Petricor", "4,5"], ["Naturpils", "4,5"] ] }
  ];

  var AL_LABEL = {
    gluten: "Gluten", huevos: "Huevos", "frutos secos": "Frutos secos",
    pescado: "Pescado", leche: "Leche", mostaza: "Mostaza", moluscos: "Moluscos"
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function alTags(list) {
    if (!list || !list.length) return "";
    return '<ul class="al" aria-label="Alérgenos">' + list.map(function (a) {
      return '<li class="al-' + a.replace(/\s/g, "-") + '">' + (AL_LABEL[a] || a) + "</li>";
    }).join("") + "</ul>";
  }

  /* ----------------------------------------------------------------
     2b) Carrusel del hero — los sándwiches van pasando uno a uno
  ---------------------------------------------------------------- */
  function initHeroSlider() {
    var stage = document.getElementById("hero-slides");
    var tag = document.getElementById("hero-tag");
    if (!stage) return;

    var list = SANDWICHES.filter(function (s) { return s.img; });
    stage.innerHTML = list.map(function (s, i) {
      return (
        '<div class="hero-slide bg-' + s.bg + (i === 0 ? " on" : "") + '">' +
          '<img src="' + s.img + '" alt="Sándwich ' + esc(s.name) + ' de Grab" ' +
            'data-label="' + esc(s.name) + '"' + (i === 0 ? "" : ' loading="lazy"') + ">" +
        "</div>"
      );
    }).join("");

    var slides = stage.querySelectorAll(".hero-slide");
    var i = 0;
    if (tag) tag.textContent = list[0].name;
    if (slides.length < 2) return;

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setInterval(function () {
      slides[i].classList.remove("on");
      i = (i + 1) % slides.length;
      slides[i].classList.add("on");
      if (tag) tag.textContent = list[i].name;
    }, reduce ? 6000 : 3200);
  }

  /* ----------------------------------------------------------------
     3) Tarjetas destacadas (los sándwiches con foto real de marca)
  ---------------------------------------------------------------- */
  function renderFeatured() {
    var wrap = document.getElementById("cards");
    if (!wrap) return;
    wrap.innerHTML = SANDWICHES.filter(function (s) { return s.img; }).map(function (s) {
      return (
        '<article class="dish bg-' + s.bg + ' reveal">' +
          '<div class="dish-media">' +
            '<span class="dish-num">' + s.num + "</span>" +
            '<img src="' + s.img + '" alt="Sándwich ' + esc(s.name) + ' de Grab" ' +
              'data-label="' + esc(s.name) + '" loading="lazy">' +
          "</div>" +
          '<div class="dish-body">' +
            '<div class="dish-head">' +
              '<h3 class="dish-name">' + esc(s.name) + "</h3>" +
              '<span class="dish-price">' + s.price + " €</span>" +
            "</div>" +
            '<p class="dish-ing">' + esc(s.ing) + "</p>" +
            alTags(s.al) +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ----------------------------------------------------------------
     4) Carta completa (lista de precios — todos los sándwiches)
  ---------------------------------------------------------------- */
  function renderCarta() {
    var wrap = document.getElementById("carta-list");
    if (!wrap) return;
    wrap.innerHTML = SANDWICHES.map(function (s) {
      return (
        '<li class="ci reveal">' +
          '<div class="ci-top">' +
            '<span class="ci-name">' + esc(s.name) + "</span>" +
            '<span class="ci-dots" aria-hidden="true"></span>' +
            '<span class="ci-price">' + s.price + " €</span>" +
          "</div>" +
          '<p class="ci-ing">' + esc(s.ing) + "</p>" +
          alTags(s.al) +
        "</li>"
      );
    }).join("");
  }

  /* ----------------------------------------------------------------
     5) Bebidas
  ---------------------------------------------------------------- */
  function renderDrinks() {
    var wrap = document.getElementById("drinks-list");
    if (!wrap) return;
    wrap.innerHTML = DRINKS.map(function (g) {
      var rows = g.items.map(function (it) {
        return (
          '<li class="di">' +
            '<span class="di-name">' + esc(it[0]) + "</span>" +
            '<span class="ci-dots" aria-hidden="true"></span>' +
            '<span class="di-price">' + it[1] + " €</span>" +
          "</li>"
        );
      }).join("");
      return (
        '<div class="dgroup reveal">' +
          '<h4 class="dgroup-title">' + esc(g.group) + "</h4>" +
          '<ul class="dlist">' + rows + "</ul>" +
        "</div>"
      );
    }).join("");
  }

  /* ----------------------------------------------------------------
     6) Fallback de fotos — placeholder de marca si faltara una imagen
  ---------------------------------------------------------------- */
  var BRAND = { cream: "#FEFCE3", mustard: "#CD9703", orange: "#E8521E", brown: "#2C1A10" };

  function placeholderSVG(label) {
    var safe = (label || "Foto Grab").replace(/&/g, "&amp;").replace(/</g, "&lt;");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
        '<rect width="400" height="300" fill="' + BRAND.mustard + '"/>' +
        '<g fill="none" stroke="' + BRAND.orange + '" stroke-width="6" stroke-linecap="round" opacity=".55">' +
          '<path d="M-10 70 C90 30 150 110 220 70 290 30 360 100 410 60"/>' +
          '<path d="M-10 240 C90 200 150 280 220 240 290 200 360 270 410 230"/>' +
        "</g>" +
        '<g transform="translate(200 140)">' +
          '<circle r="34" fill="' + BRAND.cream + '"/>' +
          '<path transform="translate(-15 -15)" fill="' + BRAND.brown +
            '" d="M5 6h20a3 3 0 0 1 3 3c0 2-2 3-4 3H6c-2 0-4-1-4-3a3 3 0 0 1 3-3Zm-2 9h24l-2 9a4 4 0 0 1-4 3H9a4 4 0 0 1-4-3z"/>' +
        "</g>" +
        '<text x="200" y="208" font-family="Archivo, sans-serif" font-size="20" font-weight="800" ' +
          'fill="' + BRAND.brown + '" text-anchor="middle">' + safe + "</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function attachFallbacks() {
    document.querySelectorAll("img[data-label]").forEach(function (img) {
      img.addEventListener("error", function handle() {
        img.removeEventListener("error", handle);
        img.src = placeholderSVG(img.getAttribute("data-label"));
      });
      if (img.complete && img.naturalWidth === 0) {
        img.src = placeholderSVG(img.getAttribute("data-label"));
      }
    });
  }

  /* ----------------------------------------------------------------
     6b) Cinta (marquee) — continua y sin huecos a cualquier ancho.
        Repetimos la secuencia hasta que CADA mitad supere el ancho de
        la pantalla; la animación mueve exactamente media pista (-50%),
        así el bucle es perfecto. La velocidad es lenta y constante.
  ---------------------------------------------------------------- */
  var TICKER_PHRASES = ["STREET FOOD", "HECHO EN MADRID", "GRAB & GO", "PAN PERFECTO", "CAFÉ DE ESPECIALIDAD"];

  function buildTicker() {
    var ticker = document.querySelector(".ticker");
    var track = document.querySelector(".ticker-track");
    if (!ticker || !track) return;

    var unit = TICKER_PHRASES.map(function (p) {
      return "<span>" + esc(p) + "</span><b>✶</b>";
    }).join("");

    var half = unit;
    track.innerHTML = half + half;
    var guard = 0;
    while (track.scrollWidth / 2 < ticker.offsetWidth + 80 && guard < 40) {
      half += unit;
      track.innerHTML = half + half;
      guard++;
    }
    // velocidad constante ~45 px/s (lenta) según el ancho de media pista
    var dur = Math.max(18, Math.round((track.scrollWidth / 2) / 45));
    track.style.setProperty("--tick", dur + "s");
  }

  function initTicker() {
    buildTicker();
    var t;
    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(buildTicker, 200);
    }, { passive: true });
  }

  /* ----------------------------------------------------------------
     7) Navegación móvil
  ---------------------------------------------------------------- */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("mobile-nav");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ----------------------------------------------------------------
     8) Header con sombra al hacer scroll
  ---------------------------------------------------------------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 12); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ----------------------------------------------------------------
     9) Scroll reveal (IntersectionObserver)
  ---------------------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initHeroSlider();
    renderFeatured();
    renderCarta();
    renderDrinks();
    attachFallbacks();
    initTicker();
    initNav();
    initHeader();
    initReveal();
    var yr = document.getElementById("year");
    if (yr) yr.textContent = String(new Date().getFullYear());
  });
})();
