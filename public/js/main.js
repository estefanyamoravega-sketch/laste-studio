(function () {
  "use strict";
  var toggle = document.getElementById("menu-toggle");
  var header = document.querySelector(".header");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Cierra el menú móvil al elegir un enlace o al pulsar Escape
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () { if (toggle) toggle.checked = false; });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle && toggle.checked) { toggle.checked = false; toggle.focus(); }
  });

  // Sombra sutil en el encabezado al desplazarse
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Aparición suave de secciones
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  // Respeta "reducir movimiento": el video no se reproduce solo
  var video = document.querySelector(".hero-image video");
  if (video && reduce) { video.removeAttribute("autoplay"); video.pause(); }
  // Carrusel del hero: las imágenes pasan una por una
  var slides = document.querySelectorAll(".hero-image img");
  if (slides.length > 1 && !reduce) {
    var current = 0;
    setInterval(function () {
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }, 4500);
  }
})();
