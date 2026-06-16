/* =====================================================================
   GRAB — main.js
   Menu data, mobile nav, scroll reveal, header state, photo fallbacks
   ===================================================================== */
(function () {
  "use strict";

  /* ----------------------------------------------------------------
     1) LOS 7 CLÁSICOS  (datos reales extraídos de la carta / stories)
        Para editar: cambia nombre, ingredientes, extra o el archivo
        de imagen. Las imágenes van en /images con ese nombre.
  ---------------------------------------------------------------- */
  var CLASSICS = [
    {
      num: "01", name: "Onion Soup", img: "images/onion-soup.jpg",
      desc: "Pan brioche, cebolla caramelizada, queso mozzarella y cebollino.",
      extra: "Extra: jugo de carne para dip", mustard: true
    },
    {
      num: "02", name: "Meatball", img: "images/meatball.jpg",
      desc: "Pan baguette, albóndigas en salsa de tomate, chimichurri y queso parmesano.",
      mustard: true
    },
    {
      num: "03", name: "French Dip", img: "images/french-dip.jpg",
      desc: "Pan baguette, carne de res desmechada, queso mozzarella y jugo de carne.",
      mustard: false
    },
    {
      num: "04", name: "Chicken Vodka", img: "images/chicken-vodka.jpg",
      desc: "Pan baguette, pollo crujiente, vodka sauce, stracciatella y pesto.",
      mustard: true
    },
    {
      num: "05", name: "Roast Beef Pepper Sauce", img: "images/roast-beef.jpg",
      desc: "Pan ciabatta, roast beef, salsa a la pimienta, cebolla encurtida y rúcula.",
      mustard: false
    },
    {
      num: "06", name: "Kimchi Chicken", img: "images/kimchi-chicken.jpg",
      desc: "Pan ciabatta, pollo, gochujang, kimchi, queso cheddar y mayonesa de lima.",
      mustard: true
    },
    {
      num: "07", name: "Parisian", img: "images/parisian.jpg",
      desc: "Pan baguette, mortadela italiana, jamón cocido y queso emmental.",
      mustard: false
    }
  ];

  var ARROW = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M5 12h12.2l-4.6-4.6L14 6l7 7-7 7-1.4-1.4 4.6-4.6H5z"/></svg>';

  function renderClassics() {
    var wrap = document.getElementById("cards");
    if (!wrap) return;
    wrap.innerHTML = CLASSICS.map(function (c) {
      return (
        '<article class="card' + (c.mustard ? " mustard" : "") + ' reveal">' +
          '<div class="card-top"><span class="card-num">' + c.num + '</span></div>' +
          '<h3 class="card-name">' + c.name + "</h3>" +
          '<div class="card-media">' +
            '<img src="' + c.img + '" alt="Sándwich ' + c.name + ' de Grab" ' +
            'data-label="' + c.name + '" loading="lazy">' +
          "</div>" +
          '<p class="card-desc">' + c.desc +
            (c.extra ? '<span class="card-extra">' + c.extra + "</span>" : "") +
          "</p>" +
          '<div class="card-foot"><a class="card-arrow" href="#pedir">Pídelo ' + ARROW + "</a></div>" +
        "</article>"
      );
    }).join("");
  }

  /* ----------------------------------------------------------------
     2) Fallback de fotos — placeholder en marca mientras no exista la
        imagen real. Cuando subas el .jpg con ese nombre, se ve solo.
  ---------------------------------------------------------------- */
  var BRAND = { cream: "#F7EFDC", mustard: "#EAA62C", orange: "#E8521E", brown: "#2C1A10" };

  function placeholderSVG(label) {
    var safe = (label || "Foto Grab").replace(/&/g, "&amp;").replace(/</g, "&lt;");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
        '<rect width="400" height="300" fill="' + BRAND.mustard + '"/>' +
        '<g fill="none" stroke="' + BRAND.orange + '" stroke-width="6" stroke-linecap="round" opacity=".55">' +
          '<path d="M-10 70 C90 30 150 110 220 70 290 30 360 100 410 60"/>' +
          '<path d="M-10 240 C90 200 150 280 220 240 290 200 360 270 410 230"/>' +
        "</g>" +
        '<g transform="translate(200 138)">' +
          '<circle r="34" fill="' + BRAND.cream + '"/>' +
          '<path transform="translate(-15 -15)" fill="' + BRAND.brown +
            '" d="M5 6h20a3 3 0 0 1 3 3c0 2-2 3-4 3H6c-2 0-4-1-4-3a3 3 0 0 1 3-3Zm-2 9h24l-2 9a4 4 0 0 1-4 3H9a4 4 0 0 1-4-3z"/>' +
        "</g>" +
        '<text x="200" y="205" font-family="Archivo, sans-serif" font-size="20" font-weight="800" ' +
          'fill="' + BRAND.brown + '" text-anchor="middle">' + safe + "</text>" +
        '<text x="200" y="232" font-family="Hanken Grotesk, sans-serif" font-size="13" font-weight="600" ' +
          'fill="' + BRAND.brown + '" opacity=".7" text-anchor="middle">Añade tu foto real aquí</text>' +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function attachFallbacks() {
    var imgs = document.querySelectorAll("img[data-label]");
    imgs.forEach(function (img) {
      img.addEventListener("error", function handle() {
        img.removeEventListener("error", handle);
        img.src = placeholderSVG(img.getAttribute("data-label"));
      });
      // Force the check for cached/instant-fail cases
      if (img.complete && img.naturalWidth === 0) {
        img.src = placeholderSVG(img.getAttribute("data-label"));
      }
    });
  }

  /* ----------------------------------------------------------------
     3) Navegación móvil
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
     4) Header con sombra al hacer scroll
  ---------------------------------------------------------------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ----------------------------------------------------------------
     5) Scroll reveal (IntersectionObserver)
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

  /* ----------------------------------------------------------------
     Init
  ---------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderClassics();
    attachFallbacks();   // after cards exist
    initNav();
    initHeader();
    initReveal();
    var yr = document.getElementById("year");
    if (yr) yr.textContent = String(new Date().getFullYear());
  });
})();
