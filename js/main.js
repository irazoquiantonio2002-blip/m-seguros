document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LOADER_DURATION = reducedMotion ? 500 : 4000;

    document.documentElement.classList.add("is-loading");

    window.setTimeout(() => {
      loader.classList.add("is-hidden");
      document.documentElement.classList.remove("is-loading");
      loader.addEventListener("transitionend", () => loader.remove(), { once: true });
    }, LOADER_DURATION);
  }

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  const backdrop = document.querySelector(".nav-backdrop");

  if (!toggle || !nav || !backdrop) return;

  const closeMenu = () => {
    toggle.classList.remove("is-open");
    nav.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    toggle.classList.add("is-open");
    nav.classList.add("is-open");
    backdrop.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    isOpen ? closeMenu() : openMenu();
  });

  backdrop.addEventListener("click", closeMenu);

  nav.querySelectorAll(".main-nav__link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });

  const header = document.querySelector(".site-header");
  if (header) {
    const SCROLL_THRESHOLD = 40;
    const syncHeaderState = () => {
      header.classList.toggle("site-header--solid", window.scrollY > SCROLL_THRESHOLD);
    };
    syncHeaderState();
    window.addEventListener("scroll", syncHeaderState, { passive: true });
  }

  const WHATSAPP_NUMBER = "5214421897275";
  const contactForm = document.getElementById("contacto-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const data = new FormData(contactForm);
      const nombre = data.get("nombre").trim();
      const telefono = data.get("telefono").trim();
      const correo = data.get("correo").trim();
      const interes = data.get("interes").trim();
      const mensaje = data.get("mensaje").trim();

      const lines = [
        "Hola, me gustaría recibir información sobre sus servicios.",
        `Nombre: ${nombre}`,
        `Teléfono: ${telefono}`,
      ];
      if (correo) lines.push(`Correo: ${correo}`);
      if (interes) lines.push(`Interés: ${interes}`);
      if (mensaje) lines.push(`Mensaje: ${mensaje}`);

      const text = encodeURIComponent(lines.join("\n"));
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
    });
  }
});
