// NAVBAR EFFECT

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(2,7,23,.92)";
  } else {
    navbar.style.background = "rgba(255,255,255,.05)";
  }

});

// PAGE LOADER

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// AOS

AOS.init({
  duration: 1200,
  once: true
});

// PARTICLES

if (window.tsParticles) {

  tsParticles.load("particles-js", {

    fpsLimit: 60,
    detectRetina: true,

    particles: {

      number: {
        value: window.innerWidth < 768 ? 30 : 60,
        density: { enable: true, area: 900 }
      },

      color: {
        value: "#00c2ff"
      },

      links: {
        enable: true,
        color: "#00c2ff",
        distance: 150,
        opacity: 0.25,
        width: 1
      },

      move: {
        enable: true,
        speed: 0.8,
        direction: "none",
        random: false,
        straight: false,
        outModes: { default: "out" }
      },

      size: {
        value: { min: 1, max: 2.5 }
      },

      opacity: {
        value: { min: 0.2, max: 0.5 }
      }

    },

    interactivity: {

      events: {
        onHover: {
          enable: true,
          mode: "grab"
        }
      },

      modes: {
        grab: {
          distance: 160,
          links: { opacity: 0.5 }
        }
      }

    },

    background: {
      color: "transparent"
    }

  });

}

// CURSOR GLOW

const glow = document.querySelector(".cursor-glow");

if (glow) {

  document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

  });

}

// TYPING EFFECT

const typingText = document.getElementById("typing-text");

if (typingText) {

  const text = "MSYSTEMS TECH";

  let i = 0;

  function typing() {

    if (i < text.length) {

      typingText.innerHTML += text.charAt(i);

      i++;

      setTimeout(typing, 120);

    }

  }

  typing();

}

// COUNTERS

const counters = document.querySelectorAll(".stats h3");

counters.forEach(counter => {

  const targetText = counter.innerText.replace(/\+/g, "");

  const target = parseInt(targetText) || 100;

  let count = 0;

  const updateCounter = () => {

    const increment = target / 50;

    if (count < target) {

      count += increment;

      counter.innerText = Math.floor(count) + "+";

      requestAnimationFrame(updateCounter);

    } else {

      counter.innerText = target + "+";

    }

  };

  updateCounter();

});

// VANILLA TILT

if (window.VanillaTilt) {

  VanillaTilt.init(document.querySelectorAll(".service-card, .benefit-card"), {

    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2

  });

}

// LENIS SMOOTH SCROLL

if (window.Lenis) {

  const lenis = new Lenis();

  function raf(time) {

    lenis.raf(time);

    requestAnimationFrame(raf);

  }

  requestAnimationFrame(raf);

}

console.log("MSYSTEMS TECH PREMIUM cargado correctamente.");

//abrir y cerrar hamburguesa

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

  const menuIcon = menuToggle.querySelector("i");

  const setMenu = (open) => {
    navLinks.classList.toggle("active", open);
    if (menuIcon) {
      menuIcon.classList.toggle("fa-bars", !open);
      menuIcon.classList.toggle("fa-times", open);
    }
    document.body.style.overflow = open ? "hidden" : "";
  };

  menuToggle.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("active"));
  });

  // Cerrar el menú al hacer clic en un enlace
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

}

// ============================================================
// FORMULARIO DE CONTACTO  (envío a correo vía FormSubmit, sin backend)
// ============================================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  // Correo destino. Si cambias de correo, solo edita esta línea.
  const CORREO_DESTINO = "contacmsystemsservices@gmail.com";
  const ENDPOINT = "https://formsubmit.co/ajax/" + CORREO_DESTINO;

  const submitBtn = contactForm.querySelector(".form-submit");
  const feedback = document.getElementById("formFeedback");
  const successBox = document.getElementById("formSuccess");
  const sendAnother = document.getElementById("sendAnother");

  // --- Helpers de error por campo ---
  const setError = (id, msg) => {
    const group = document.getElementById(id).closest(".form-group");
    const span = contactForm.querySelector('.field-error[data-for="' + id + '"]');
    if (group) group.classList.add("invalid");
    if (span) span.textContent = msg;
  };

  const clearError = (id) => {
    const group = document.getElementById(id).closest(".form-group");
    const span = contactForm.querySelector('.field-error[data-for="' + id + '"]');
    if (group) group.classList.remove("invalid");
    if (span) span.textContent = "";
  };

  // Limpiar el error cuando el usuario corrige
  ["nombre", "email", "telefono", "mensaje"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => clearError(id));
  });

  // --- Validación ---
  const validate = (data) => {
    let ok = true;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = (data.telefono.match(/\d/g) || []).length;

    if (data.nombre.trim().length < 2) { setError("nombre", "Ingresa tu nombre."); ok = false; }
    if (!emailRe.test(data.email.trim())) { setError("email", "Ingresa un correo válido."); ok = false; }
    if (phoneDigits < 7) { setError("telefono", "Ingresa un teléfono válido."); ok = false; }
    if (data.mensaje.trim().length < 10) { setError("mensaje", "Cuéntanos un poco más (mín. 10 caracteres)."); ok = false; }

    return ok;
  };

  const showFeedback = (type, html) => {
    feedback.className = "form-feedback show " + type;
    feedback.innerHTML = html;
  };

  const setLoading = (loading) => {
    submitBtn.classList.toggle("is-loading", loading);
    submitBtn.disabled = loading;
  };

  // --- Envío ---
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot: si un bot lo rellena, fingimos éxito y no enviamos nada.
    if (contactForm._honey && contactForm._honey.value) {
      contactForm.hidden = true;
      successBox.hidden = false;
      return;
    }

    feedback.className = "form-feedback";
    feedback.innerHTML = "";

    const data = {
      nombre: document.getElementById("nombre").value,
      email: document.getElementById("email").value,
      telefono: document.getElementById("telefono").value,
      mensaje: document.getElementById("mensaje").value
    };

    if (!validate(data)) return;

    setLoading(true);

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          nombre: data.nombre,
          email: data.email,
          telefono: data.telefono,
          mensaje: data.mensaje,
          _subject: "Nuevo mensaje desde la web — MSYSTEMS SERVICES",
          _template: "table",
          _captcha: "false"
        })
      });

      const result = await res.json().catch(() => ({}));

      if (res.ok && (result.success === "true" || result.success === true)) {
        contactForm.hidden = true;
        successBox.hidden = false;
      } else {
        throw new Error(result.message || "Respuesta no exitosa");
      }

    } catch (err) {
      console.error("Error al enviar el formulario:", err);
      showFeedback(
        "error",
        'No se pudo enviar el mensaje en este momento. ' +
        'Escríbenos por <a href="https://wa.me/573226859810" target="_blank" rel="noopener">WhatsApp</a> ' +
        'o al correo <a href="mailto:' + CORREO_DESTINO + '">' + CORREO_DESTINO + '</a>.'
      );
    } finally {
      setLoading(false);
    }
  });

  // --- Enviar otro mensaje ---
  if (sendAnother) {
    sendAnother.addEventListener("click", () => {
      contactForm.reset();
      ["nombre", "email", "telefono", "mensaje"].forEach(clearError);
      feedback.className = "form-feedback";
      feedback.innerHTML = "";
      successBox.hidden = true;
      contactForm.hidden = false;
      document.getElementById("nombre").focus();
    });
  }

}

// ===== FILTROS DE SOLUCIONES =====
const filterChips = document.querySelectorAll(".filter-chip");

if (filterChips.length) {
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      const cat = chip.dataset.cat;
      const items = document.querySelectorAll("[data-solution]");
      items.forEach((item) => {
        const mostrar = cat === "todas" || item.dataset.solution === cat;
        item.style.display = mostrar ? "" : "none";
      });
    });
  });
}

// ============================================================
// CARRUSEL 3D DE SOLUCIONES  (aislado · solo corre si existe en la página)
// ============================================================
(function () {
  const root = document.querySelector("[data-ms-carousel]");
  if (!root) return; // En páginas sin carrusel, no hace nada.

  const viewport = root.querySelector(".ms-carousel-viewport");
  const cards = Array.from(root.querySelectorAll(".ms-carousel-card"));
  const dotsWrap = root.querySelector("[data-ms-dots]");
  const prevBtn = root.querySelector(".ms-carousel-prev");
  const nextBtn = root.querySelector(".ms-carousel-next");
  if (!viewport || cards.length === 0) return;

  const N = cards.length;
  let active = 0;
  let timer = null;
  const AUTOPLAY_MS = 4500;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Dots ----
  const dots = [];
  if (dotsWrap) {
    cards.forEach((_, i) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "ms-carousel-dot";
      d.setAttribute("aria-label", "Ir a la solución " + (i + 1));
      d.addEventListener("click", () => { goTo(i); restart(); });
      dotsWrap.appendChild(d);
      dots.push(d);
    });
  }

  // ---- Distribución 3D ----
  function layout() {
    const w = viewport.clientWidth || 1;
    const stepX = Math.min(w * 0.34, 230); // separación horizontal, con tope

    cards.forEach((card, i) => {
      // desfase circular más corto (permite bucle infinito)
      let off = i - active;
      if (off > N / 2) off -= N;
      if (off < -N / 2) off += N;
      const abs = Math.abs(off);
      const dir = off < 0 ? -1 : 1;

      let x, z, ry, scale, op, pe;

      if (abs > 2) {
        // fuera de vista
        x = dir * stepX * 2.4; z = -440; ry = dir * -38; scale = 0.6; op = 0; pe = "none";
      } else if (abs === 0) {
        x = 0; z = 0; ry = 0; scale = 1.06; op = 1; pe = "auto";
      } else if (abs === 1) {
        x = off * stepX; z = -180; ry = dir * -24; scale = 0.86; op = 0.62; pe = "auto";
      } else { // abs === 2
        x = off * stepX; z = -340; ry = dir * -34; scale = 0.72; op = 0.32; pe = "auto";
      }

      card.style.transform =
        "translateX(" + x + "px) translateZ(" + z + "px) rotateY(" + ry + "deg) scale(" + scale + ")";
      card.style.opacity = op;
      card.style.zIndex = String(100 - abs);
      card.style.pointerEvents = pe;
      card.classList.toggle("is-active", abs === 0);
      card.setAttribute("aria-hidden", abs > 2 ? "true" : "false");
      const zoomBtn = card.querySelector(".ms-carousel-zoom");
      if (zoomBtn) zoomBtn.tabIndex = (abs === 0 ? 0 : -1);
    });

    dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
  }

  function goTo(i) {
    active = ((i % N) + N) % N; // normaliza
    layout();
  }
  function next() { goTo(active + 1); }
  function prev() { goTo(active - 1); }

  // ---- Autoplay ----
  function start() {
    if (reduceMotion || timer) return;
    timer = setInterval(next, AUTOPLAY_MS);
  }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  // ---- Controles ----
  if (prevBtn) prevBtn.addEventListener("click", () => { prev(); restart(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { next(); restart(); });

  // Pausa al pasar el cursor
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);

  // ---- Navegación de cada tarjeta ----
  function openCard(card) {
    // Abre el modal de proyecto si está disponible; si no, navega al data-url.
    if (window.MSProjectModal && typeof window.MSProjectModal.open === "function") {
      window.MSProjectModal.open(card);
      return;
    }
    const url = card.getAttribute("data-url");
    if (url && url !== "#") window.location.href = url;
  }

  cards.forEach((card, i) => {
    // Clic en la tarjeta: si es lateral, la centra; si ya está activa, abre su enlace.
    card.addEventListener("click", () => {
      if (dragMoved) return;            // fue un swipe, ignorar clic
      openCard(card);                   // cualquier tarjeta abre su ventana de proyecto
    });
    // Clic en la lupa: siempre abre el enlace de esa tarjeta.
    const zoom = card.querySelector(".ms-carousel-zoom");
    if (zoom) {
      zoom.addEventListener("click", (e) => { e.stopPropagation(); openCard(card); });
    }
  });

  // ---- Arrastre / swipe (mouse + táctil vía Pointer Events) ----
  // La captura del puntero se hace SOLO cuando empieza un arrastre real (umbral 8px).
  // Así un clic simple llega a la tarjeta y abre su modal (la captura desviaría el click).
  let dragging = false, startX = 0, dragMoved = false, captured = false, pid = null;

  viewport.addEventListener("pointerdown", (e) => {
    dragging = true; dragMoved = false; captured = false; pid = e.pointerId; startX = e.clientX;
    stop();
  });
  viewport.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    if (!dragMoved && Math.abs(e.clientX - startX) > 8) {
      dragMoved = true;
      try { viewport.setPointerCapture(pid); captured = true; } catch (_) { }
    }
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    if (captured) { try { viewport.releasePointerCapture(pid); } catch (_) { } captured = false; }
    const dx = e.clientX - startX;
    if (dx <= -50) next();
    else if (dx >= 50) prev();
    start();
    // permite que el clic se procese tras un swipe falso; resetea en el siguiente tick
    setTimeout(() => { dragMoved = false; }, 0);
  }
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", () => { dragging = false; captured = false; start(); });

  // ---- Teclado (accesible) ----
  viewport.setAttribute("tabindex", "0");
  viewport.setAttribute("role", "group");
  viewport.setAttribute("aria-label", "Carrusel de soluciones tecnológicas");
  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { prev(); restart(); }
    else if (e.key === "ArrowRight") { next(); restart(); }
  });

  // ---- Recalcular al redimensionar ----
  let rT;
  window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(layout, 120); });

  // Exponer control de pausa para coordinar con el modal de proyecto
  window.MSSolutionsCarousel = { pause: stop, resume: start };

  // ---- Init ----
  layout();
  start();
})();

// ============================================================
// MODAL DE PROYECTO  (aislado · se rellena desde los data-* de la tarjeta)
// ============================================================
(function () {
  function initProjectModal() {
    const modal = document.querySelector("[data-ms-modal]");
    if (!modal) return;

    const panel = modal.querySelector(".ms-modal-panel");
    const gTrack = modal.querySelector("[data-ms-gtrack]");
    const gDots = modal.querySelector("[data-ms-gdots]");
    const gCounter = modal.querySelector("[data-ms-gcounter]");
    const gPrev = modal.querySelector(".ms-modal-gprev");
    const gNext = modal.querySelector(".ms-modal-gnext");

    const elCat = modal.querySelector("[data-ms-category]");
    const elClient = modal.querySelector("[data-ms-client]");
    const elDate = modal.querySelector("[data-ms-date]");
    const elUrl = modal.querySelector("[data-ms-url]");
    const urlRow = modal.querySelector("[data-ms-urlrow]");
    const elTitle = modal.querySelector("[data-ms-title]");
    const elDesc = modal.querySelector("[data-ms-desc]");
    const cta = modal.querySelector("[data-ms-cta]");
    const closers = modal.querySelectorAll("[data-ms-close]");
    const projBar = modal.querySelector("[data-ms-projects]");
    const ptabs = modal.querySelector("[data-ms-ptabs]");

    let gi = 0, gN = 0, lastFocus = null, historyPushed = false;
    let projects = [], pi = 0, category = "";

    // Imagen de respaldo (en línea) por si una imagen de galería no carga: evita el ícono de "imagen rota".
    const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 300'>" +
      "<rect width='480' height='300' fill='#0a1734'/>" +
      "<g fill='none' stroke='#3f6bb0' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'>" +
      "<rect x='188' y='104' width='104' height='80' rx='8'/><circle cx='214' cy='136' r='10'/>" +
      "<path d='M194 182l30-28 18 16 24-24 22 26'/></g>" +
      "<text x='240' y='224' fill='#6f8bbf' font-family='Inter,sans-serif' font-size='17' text-anchor='middle'>Imagen no disponible</text></svg>"
    );

    // ---- Galería interna ----
    function buildGallery(images) {
      gTrack.innerHTML = "";
      gDots.innerHTML = "";
      gN = images.length;
      gi = 0;

      images.forEach((src, i) => {

        const slide = document.createElement("div");
        slide.className = "ms-modal-gslide";

        // Obtener la extensión del archivo
        const ext = src.split(".").pop().toLowerCase();

        // ==========================
        // Si es un video
        // ==========================
        if (["mp4", "webm", "ogg"].includes(ext)) {

          const video = document.createElement("video");
          video.src = src;
          video.controls = true;
          video.loop = false;
          video.muted = true;
          video.playsInline = true;
          video.preload = "metadata";

          slide.appendChild(video);

        }
        // ==========================
        // Si es una imagen
        // ==========================
        else {

          const img = document.createElement("img");
          img.alt = "Vista " + (i + 1);
          img.loading = "lazy";

          img.addEventListener("error", function onErr() {
            img.removeEventListener("error", onErr);
            img.src = FALLBACK_IMG;
          });

          img.src = src;

          slide.appendChild(img);
        }

        gTrack.appendChild(slide);

        // Crear indicador
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "ms-modal-gdot";
        dot.setAttribute("aria-label", "Elemento " + (i + 1));
        dot.addEventListener("click", () => gGo(i));
        gDots.appendChild(dot);

      });

      const multi = gN > 1;
      gPrev.style.display = multi ? "" : "none";
      gNext.style.display = multi ? "" : "none";
      gDots.style.display = multi ? "" : "none";

      gLayout();
    }

    function gLayout() {

      gTrack.style.transform = "translateX(" + (-gi * 100) + "%)";

      Array.from(gDots.children).forEach((d, i) =>
        d.classList.toggle("is-active", i === gi)
      );

      // Pausar todos los videos
      document.querySelectorAll(".ms-modal-gslide video").forEach(v => {
        v.pause();
      });

      // Reproducir el video de la diapositiva activa
      const activeSlide = gTrack.children[gi];
      if (activeSlide) {
        const video = activeSlide.querySelector("video");
        if (video) {
          video.play().catch(() => { });
        }
      }

      if (gCounter) {
        gCounter.textContent = (gi + 1) + " / " + gN;
      }
    }

    function gGo(i) {
      if (!gN) return;
      gi = ((i % gN) + gN) % gN;
      gLayout();
    }

    // Avanzar/retroceder imágenes; al pasar el límite, cambia de proyecto (si hay varios).
    function imgNext() {
      if (gN && gi < gN - 1) gGo(gi + 1);
      else if (projects.length > 1) goProject(pi + 1, "first");
      else gGo(gi + 1);
    }
    function imgPrev() {
      if (gi > 0) gGo(gi - 1);
      else if (projects.length > 1) goProject(pi - 1, "last");
      else gGo(gi - 1);
    }
    if (gPrev) gPrev.addEventListener("click", imgPrev);
    if (gNext) gNext.addEventListener("click", imgNext);

    // ---- Proyectos (varios por tarjeta) ----
    function readProjects(card) {
      category = card.dataset.category || ((card.querySelector(".ms-carousel-name") || {}).textContent || "");
      const tpl = card.querySelector("template.ms-projects") || card.querySelector(".ms-projects");
      let list = [];
      if (tpl) {
        const root = tpl.content ? tpl.content : tpl;
        list = Array.from(root.querySelectorAll(".ms-project")).map((n) => ({
          title: n.dataset.title || "",
          client: n.dataset.client || "",
          date: n.dataset.date || "",
          url: n.dataset.url || "#",
          desc: n.dataset.desc || "",
          images: (n.dataset.images || "").split(",").map((s) => s.trim()).filter(Boolean)
        }));
      }
      if (!list.length) {
        // compatibilidad: un proyecto desde data-* planos de la tarjeta
        const d = card.dataset;
        const imgs = (d.gallery || "").split(",").map((s) => s.trim()).filter(Boolean);
        list = [{ title: d.title || "", client: d.client || "", date: d.date || "", url: d.url || "#", desc: d.desc || "", images: imgs }];
      }
      // si un proyecto no trae imágenes, usa la portada de la tarjeta como respaldo
      const coverEl = card.querySelector(".ms-carousel-img");
      const cover = coverEl ? coverEl.getAttribute("src") : "";
      list.forEach((p) => { if (!p.images.length && cover) p.images = [cover]; });
      return list;
    }

    function buildProjectTabs() {
      if (!ptabs) return;
      ptabs.innerHTML = "";
      projects.forEach((p, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ms-modal-ptab";
        b.setAttribute("role", "tab");
        const label = p.title || ("Proyecto " + (idx + 1));
        b.title = label;
        b.textContent = label;
        b.addEventListener("click", () => { if (idx !== pi) goProject(idx, "first"); });
        ptabs.appendChild(b);
      });
      if (projBar) projBar.hidden = projects.length < 2; // barra visible solo con 2+ proyectos
    }

    function renderProject(startImage) {
      const p = projects[pi] || {};
      elCat.textContent = category || "";
      elClient.textContent = p.client || "";
      elDate.textContent = p.date || "";
      elTitle.textContent = p.title || "";
      elDesc.textContent = p.desc || "";

      const url = (p.url && p.url !== "#") ? p.url : "";
      if (url) {
        elUrl.textContent = url; elUrl.href = url;
        cta.href = url; cta.hidden = false; urlRow.hidden = false;
      } else {
        cta.hidden = true; urlRow.hidden = true; elUrl.removeAttribute("href"); elUrl.textContent = "";
      }

      buildGallery(p.images || []);              // reinicia gi=0 y gN
      if (startImage === "last" && gN) gGo(gN - 1);

      if (ptabs) {
        Array.from(ptabs.children).forEach((t, idx) => t.classList.toggle("is-active", idx === pi));
        const tab = ptabs.children[pi];
        if (tab) ptabs.scrollLeft = tab.offsetLeft - (ptabs.clientWidth - tab.offsetWidth) / 2; // centra la pestaña activa
      }
    }

    function goProject(i, startImage) {
      if (!projects.length) return;
      pi = ((i % projects.length) + projects.length) % projects.length;
      renderProject(startImage);
    }

    // arrastre/swipe dentro de la galería
    let gd = false, gx = 0, gm = false;
    const gvp = modal.querySelector(".ms-modal-gallery-viewport");
    if (gvp) {
      gvp.addEventListener("pointerdown", (e) => { gd = true; gm = false; gx = e.clientX; try { gvp.setPointerCapture(e.pointerId); } catch (_) { } });
      gvp.addEventListener("pointermove", (e) => { if (gd && Math.abs(e.clientX - gx) > 8) gm = true; });
      gvp.addEventListener("pointerup", (e) => {
        if (!gd) return; gd = false;
        const dx = e.clientX - gx;
        if (dx <= -50) imgNext();
        else if (dx >= 50) imgPrev();
      });
      gvp.addEventListener("pointercancel", () => { gd = false; });
    }

    // ---- Abrir / cerrar ----
    function openModal(card) {
      // Carga los proyectos de la tarjeta y muestra el primero.
      projects = readProjects(card);
      pi = 0;
      buildProjectTabs();
      renderProject("first");

      lastFocus = document.activeElement;
      modal.removeAttribute("hidden");
      modal.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => modal.classList.add("is-open"));
      document.body.style.overflow = "hidden";
      document.body.classList.add("ms-modal-open");
      // Integra el botón/gesto "Atrás" (móvil): al abrir, agrega una entrada al historial.
      if (!historyPushed) {
        try { history.pushState({ msModal: true }, ""); historyPushed = true; } catch (_) { }
      }
      if (window.MSSolutionsCarousel) window.MSSolutionsCarousel.pause();

      const x = modal.querySelector(".ms-modal-x");
      if (x) x.focus();
    }

    // Cierre visual real del modal.
    function doClose() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      document.body.classList.remove("ms-modal-open");
      historyPushed = false;
      if (window.MSSolutionsCarousel) window.MSSolutionsCarousel.resume();

      const hide = () => { if (!modal.classList.contains("is-open")) modal.setAttribute("hidden", ""); };
      const onEnd = () => { hide(); panel.removeEventListener("transitionend", onEnd); };
      panel.addEventListener("transitionend", onEnd);
      setTimeout(hide, 360); // respaldo

      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    // Cierre solicitado por el usuario (X, fondo, Esc): retrocede en el historial
    // para que la entrada que agregamos al abrir se elimine y "Atrás" quede consistente.
    function closeModal() {
      if (historyPushed) history.back();  // dispara popstate -> doClose
      else doClose();
    }

    // Botón/gesto "Atrás" del navegador o de Android.
    window.addEventListener("popstate", () => {
      if (modal.classList.contains("is-open")) doClose();
    });

    closers.forEach((c) => c.addEventListener("click", closeModal));

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") imgPrev();
      else if (e.key === "ArrowRight") imgNext();
    });

    // API pública para el carrusel
    window.MSProjectModal = { open: openModal, close: closeModal };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initProjectModal);
  else initProjectModal();
})();
