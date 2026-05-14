(function () {
  const cfg = window.TORRE_MADISON_CONFIG || {};
  const contact = cfg.contact || {};
  const progress = Math.min(
    100,
    Math.max(0, Number(cfg.progressPercent) || 0)
  );

  const DEFAULT_MILESTONES = [
    {
      pct: 0,
      title: "Lanzamiento del proyecto",
      text: "Definición de producto, estudios de mercado y presentación preliminar a inversores.",
    },
    {
      pct: 10,
      title: "Planificación y permisos",
      text: "Anteproyecto, gestión municipal y documentación técnica base.",
    },
    {
      pct: 20,
      title: "Movimiento de suelos",
      text: "Excavación, pilotines y preparación de la caja para fundaciones.",
    },
    {
      pct: 30,
      title: "Fundaciones y estructura baja",
      text: "Hormigón armado, columnas planta baja y instalaciones enterradas.",
    },
    {
      pct: 40,
      title: "Estructura en altura",
      text: "Avance de losas y núcleo de circulación vertical (ascensores / escaleras).",
    },
    {
      pct: 50,
      title: "Cerramiento y fachada",
      text: "Muros, aberturas, cerramientos térmicos y primeras líneas de diseño exterior.",
    },
    {
      pct: 60,
      title: "Instalaciones",
      text: "Electricidad, sanitarias, climatización y previsiones para domótica.",
    },
    {
      pct: 70,
      title: "Terminaciones comunes",
      text: "Hall, amenities, portería y espacios compartidos con estándar premium.",
    },
    {
      pct: 80,
      title: "Terminaciones de unidades",
      text: "Pisos, cocinas, baños y detalles de cada departamento según brochure.",
    },
    {
      pct: 90,
      title: "Pruebas y puesta a punto",
      text: "Chequeos técnicos, limpieza final y habilitaciones.",
    },
    {
      pct: 100,
      title: "Entrega",
      text: "Recepción de unidades, escrituración y bienvenida a propietarios.",
    },
  ];

  const milestones =
    Array.isArray(cfg.milestones) && cfg.milestones.length
      ? cfg.milestones
      : DEFAULT_MILESTONES;

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildMediaHtml(m, state) {
    const med = m.media;
    if (!med) return "";
    const dim = state === "upcoming" ? " timeline-node__media--dim" : "";

    if (med.type === "image" && med.src) {
      const cap = med.caption
        ? `<figcaption class="timeline-node__caption">${escapeHtml(
            med.caption
          )}</figcaption>`
        : "";
      return `<div class="timeline-node__media${dim}"><figure class="timeline-node__figure"><img src="${escapeHtml(
        med.src
      )}" alt="${escapeHtml(
        med.alt || m.title
      )}" loading="lazy" decoding="async" />${cap}</figure></div>`;
    }

    if (med.type === "video") {
      if (med.src) {
        const poster = med.poster
          ? ` poster="${escapeHtml(med.poster)}"`
          : "";
        const mime = escapeHtml(med.mimeType || "video/mp4");
        const cap = med.caption
          ? `<p class="timeline-node__caption">${escapeHtml(
              med.caption
            )}</p>`
          : "";
        return `<div class="timeline-node__media${dim}"><video class="timeline-node__video" controls playsinline preload="metadata"${poster}><source src="${escapeHtml(
          med.src
        )}" type="${mime}" /></video>${cap}</div>`;
      }
      if (med.poster) {
        const cap = med.caption
          ? `<figcaption class="timeline-node__caption">${escapeHtml(
              med.caption
            )}</figcaption>`
          : "";
        return `<div class="timeline-node__media${dim}"><figure class="timeline-node__figure timeline-node__figure--poster-only"><img src="${escapeHtml(
          med.poster
        )}" alt="" loading="lazy" decoding="async" /><span class="timeline-node__video-badge" aria-hidden="true">Video pendiente</span>${cap}</figure></div>`;
      }
      return "";
    }

    return "";
  }

  function waHref(extra) {
    const num = contact.whatsappPhone || "";
    const base =
      cfg.whatsappDefaultMessage ||
      "Hola Peyras, quiero consultar por Torre Madison.";
    const text = encodeURIComponent(extra ? `${base} ${extra}` : base);
    return `https://wa.me/${num.replace(/\D/g, "")}?text=${text}`;
  }

  /** Silueta oficial compacta (Simple Icons, viewBox 24) — ideal sobre fondo verde. */
  const WA_ICON_MONO_PATH =
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

  /** Burbuja + auricular blanco (basado en el SVG de Wikimedia Commons, sin sombra). */
  const WA_ICON_BUBBLE_D =
    "M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.313-6.179 22.558 23.146-6.069 2.235 1.324c9.387 5.571 20.15 8.517 31.126 8.523h.023c33.707 0 61.14-27.426 61.153-61.135a60.75 60.75 0 0 0-17.895-43.251 60.75 60.75 0 0 0-43.235-17.928z";
  const WA_ICON_PHONE_D =
    "M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.981-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647";

  function createWaIconFullColor() {
    const NS = "http://www.w3.org/2000/svg";
    const gradId = `wa-grad-${Math.random().toString(36).slice(2, 11)}`;
    const span = document.createElement("span");
    span.className = "btn__wa-ico btn__wa-ico--fullcolor";
    span.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 175.216 175.552");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("focusable", "false");

    const defs = document.createElementNS(NS, "defs");
    const lg = document.createElementNS(NS, "linearGradient");
    lg.setAttribute("id", gradId);
    lg.setAttribute("x1", "85.915");
    lg.setAttribute("x2", "86.535");
    lg.setAttribute("y1", "32.567");
    lg.setAttribute("y2", "137.092");
    lg.setAttribute("gradientUnits", "userSpaceOnUse");
    const s0 = document.createElementNS(NS, "stop");
    s0.setAttribute("offset", "0");
    s0.setAttribute("stop-color", "#57d163");
    const s1 = document.createElementNS(NS, "stop");
    s1.setAttribute("offset", "1");
    s1.setAttribute("stop-color", "#23b33a");
    lg.appendChild(s0);
    lg.appendChild(s1);
    defs.appendChild(lg);
    svg.appendChild(defs);

    const bubble = document.createElementNS(NS, "path");
    bubble.setAttribute("fill", `url(#${gradId})`);
    bubble.setAttribute("d", WA_ICON_BUBBLE_D);

    const phone = document.createElementNS(NS, "path");
    phone.setAttribute("fill", "#fff");
    phone.setAttribute("fill-rule", "evenodd");
    phone.setAttribute("d", WA_ICON_PHONE_D);

    svg.appendChild(bubble);
    svg.appendChild(phone);
    span.appendChild(svg);
    return span;
  }

  function createWaIconOnGreen() {
    const NS = "http://www.w3.org/2000/svg";
    const span = document.createElement("span");
    span.className = "btn__wa-ico btn__wa-ico--mono";
    span.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS(NS, "path");
    path.setAttribute("fill", "currentColor");
    path.setAttribute("d", WA_ICON_MONO_PATH);
    svg.appendChild(path);
    span.appendChild(svg);
    return span;
  }

  function createWaIconForElement(el) {
    const onGreenBg =
      el.classList.contains("btn--wa") ||
      el.classList.contains("fab__btn--wa");
    return onGreenBg ? createWaIconOnGreen() : createWaIconFullColor();
  }

  function decorateWhatsAppIcons() {
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const fabIcon = el.querySelector(".fab__icon");
      if (fabIcon) {
        if (fabIcon.querySelector("svg")) return;
        fabIcon.textContent = "";
        fabIcon.appendChild(createWaIconForElement(el));
        return;
      }
      if (el.querySelector(".btn__wa-ico")) return;
      el.insertBefore(createWaIconForElement(el), el.firstChild);
    });
  }

  function bindContactLinks() {
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      el.setAttribute("href", waHref());
      el.setAttribute(
        "aria-label",
        "Consultar Torre Madison por WhatsApp con Peyras"
      );
    });
    document.querySelectorAll("[data-tel-mobile]").forEach((el) => {
      if (contact.phoneTel) el.setAttribute("href", `tel:${contact.phoneTel}`);
    });
    document.querySelectorAll("[data-tel-land]").forEach((el) => {
      if (contact.landlineTel)
        el.setAttribute("href", `tel:${contact.landlineTel}`);
    });
  }

  function renderTimeline() {
    const track = document.getElementById("timeline-track");
    const fill = document.getElementById("timeline-fill");
    if (!track || !fill) return;

    fill.style.width = `${progress}%`;

    const snapped = Math.min(
      100,
      Math.max(0, Math.floor(progress / 10) * 10)
    );

    milestones.forEach((m) => {
      const row = document.createElement("article");
      row.className = "timeline-node";
      let state = "upcoming";
      if (progress >= 100) {
        state = "done";
      } else {
        if (m.pct < snapped) state = "done";
        else if (m.pct === snapped) state = "current";
        else state = "upcoming";
      }

      row.dataset.state = state;
      const mediaHtml = buildMediaHtml(m, state);
      row.innerHTML = `
        <div class="timeline-node__marker" aria-hidden="true"></div>
        <div class="timeline-node__body">
          <span class="timeline-node__pct">${m.pct}%</span>
          <h3 class="timeline-node__title">${escapeHtml(m.title)}</h3>
          <details class="timeline-node__details">
            <summary class="timeline-node__summary">
              <span class="timeline-node__summary-more">Ver contenido</span>
              <span class="timeline-node__summary-less">Ocultar</span>
            </summary>
            <div class="timeline-node__panel">
              <p class="timeline-node__text">${escapeHtml(m.text)}</p>
              ${mediaHtml}
              ${
                state === "current"
                  ? `<a class="btn btn--ghost btn--small" data-wa-link href="#">Consultar este avance por WhatsApp</a>`
                  : ""
              }
            </div>
          </details>
        </div>
      `;
      track.appendChild(row);
    });

    track.addEventListener(
      "toggle",
      (e) => {
        const el = e.target;
        if (
          !(el instanceof HTMLDetailsElement) ||
          !el.classList.contains("timeline-node__details")
        )
          return;
        if (!el.open)
          el.querySelectorAll("video").forEach((v) => {
            v.pause();
          });
      },
      true
    );
  }

  function headerShadow() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("site-header--scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function revealOnScroll() {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  function yearFooter() {
    const y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function mobileNav() {
    const btn = document.querySelector("[data-nav-toggle]");
    const panel = document.getElementById("nav-panel");
    if (!btn || !panel) return;
    btn.addEventListener("click", () => {
      const open = panel.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        panel.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const progressLabel = document.getElementById("progress-label");
    if (progressLabel) {
      progressLabel.textContent = `${progress}% completado`;
    }
    renderTimeline();
    bindContactLinks();
    decorateWhatsAppIcons();
    headerShadow();
    revealOnScroll();
    yearFooter();
    mobileNav();
  });
})();
