/*
  plantilla.js
  Adaptación del archivo "restaurant.custom.js" de la plantilla Assan 3.8 (Classic Restaurant).
  Usa jQuery y los plugins incluidos en plugins.js (Bootstrap, Owl Carousel, Magnific Popup, WOW).
  Cambios respecto del original:
  - Se quitó el slider Revolution, Google Maps por API y smart-form (no se usan en el sitio).
  - Se agregó el carrusel "Nuestras creaciones" con flechas y textos en español.
  - Se configuró la galería con lightbox en español.
*/
$(function () {
  // Precargador de la plantilla
  $(window).preloader({ delay: 300 });

  // Cierra el menú móvil al elegir una opción
  $(".navbar a.nav-link").on("click", function () {
    $(".navbar-toggler:visible").click();
  });

  // Encabezado fijo al bajar (efecto original de la plantilla)
  $(document).on("scroll", function () {
    if ($(document).scrollTop() > 150) {
      $(".header-transparent").addClass("fixed-top");
    } else {
      $(".header-transparent").removeClass("fixed-top");
    }
  });

  // Galerías con lightbox (Magnific Popup)
  $(".gallery-row").each(function () {
    $(this).magnificPopup({
      delegate: "a",
      type: "image",
      mainClass: "mfp-with-zoom",
      tClose: "Cerrar (Esc)",
      tLoading: "Cargando...",
      gallery: {
        enabled: true,
        tPrev: "Anterior",
        tNext: "Siguiente",
        tCounter: "%curr% de %total%"
      },
      zoom: {
        enabled: true,
        duration: 300,
        easing: "ease-in-out",
        opener: function (el) {
          return el.is("img") ? el : el.find("img");
        }
      }
    });
  });

  // Botón "volver arriba"
  var $volver = $("#back-to-top");
  if ($volver.length) {
    var mostrarVolver = function () {
      $volver.toggleClass("show", $(window).scrollTop() > 100);
    };
    mostrarVolver();
    $(window).on("scroll", mostrarVolver);
    $volver.on("click", function (e) {
      e.preventDefault();
      $("html,body").animate({ scrollTop: 0 }, 700);
    });
  }

  // Carrusel de testimonios (plantilla)
  $(".carousel-testimonials").owlCarousel({
    loop: true,
    margin: 15,
    nav: false,
    autoplay: true,
    autoplayTimeout: 6000,
    autoplayHoverPause: true,
    items: 1
  });

  // Carrusel "Nuestras creaciones" (componente carousel-cards de la plantilla)
  $(".carousel-creaciones").owlCarousel({
    loop: true,
    margin: 15,
    nav: true,
    dots: false,
    navText: [
      '<i class="fa fa-chevron-left" aria-hidden="true"></i><span class="sr-only">Anterior</span>',
      '<i class="fa fa-chevron-right" aria-hidden="true"></i><span class="sr-only">Siguiente</span>'
    ],
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      1000: { items: 3 }
    }
  });
});
