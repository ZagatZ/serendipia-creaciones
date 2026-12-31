const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const easeOut = "cubic-bezier(.2,.75,.22,1)";
function animateIn(element, from, duration = 440, delay = 0) {
  if (reducedMotion.matches || !element.animate) return;
  element.animate([from, { opacity: 1, transform: "none" }], {
    duration,
    delay,
    easing: easeOut,
    fill: "backwards",
  });
}

// Mantener la foto anterior hasta que el navegador decodifique la siguiente.
function replacePhoto(image, url, alt, step) {
  const stage = image.parentElement;
  image.style.visibility = "";
  image.classList.add("changed");
  stage.querySelector(".outgoing")?.remove();
  const transition =
    step && !reducedMotion.matches && image.naturalWidth && image.animate;
  let outgoing;
  if (transition) {
    outgoing = image.cloneNode();
    outgoing.className = "outgoing";
    outgoing.setAttribute("aria-hidden", "true");
    outgoing.alt = "";
    image.after(outgoing);
  }
  image.getAnimations?.().forEach((animation) => animation.cancel());
  // Evitar que asome la foto nueva detrás de una prenda transparente.
  if (outgoing) image.style.visibility = "hidden";
  image.src = url;
  image.alt = alt;
  if (!outgoing) return;
  const reveal = () => {
    if (!outgoing.isConnected) return;
    image.style.visibility = "";
    if (reducedMotion.matches) return outgoing.remove();
    // Las dos imágenes viajan juntas, sin dejar el lienzo en blanco.
    const timing = {
      duration: stage.matches("figure") ? 840 : 560,
      easing: "cubic-bezier(.68,0,.18,1)",
    };
    image.animate(
      [
        { transform: "translateX(" + step * 100 + "%) scale(.86)" },
        { transform: "none" },
      ],
      timing,
    );
    const fade = outgoing.animate(
      [
        { transform: "none", opacity: 1 },
        {
          transform: "translateX(" + -step * 100 + "%) scale(.86)",
          opacity: 0.35,
        },
      ],
      { ...timing, fill: "forwards" },
    );
    fade.onfinish = fade.oncancel = () => outgoing.remove();
  };
  image.decode().then(reveal, reveal);
}

const slides = [
  ["portada-celeste", "Polerón celeste con cierre y mangas crema"],
  [
    "portada-americano-azul",
    "Polerón americano azul con mangas blancas y bordado CM",
  ],
  [
    "portada-deportivo",
    "Polerón deportivo negro y amarillo del club Barrio Norte",
  ],
  [
    "bordadora-marley",
    "Retrato de Bob Marley bordado en hilo negro sobre tela blanca en el taller",
  ],
];
const photo = document.querySelector(".hero figure img");
const carousel = document.querySelector(".carousel-toggle");
let current = 0;
let paused = reducedMotion.matches;
let visible = true;
let slideTimer;

function scheduleSlide() {
  clearTimeout(slideTimer);
  if (!paused && visible && !document.hidden) {
    slideTimer = setTimeout(() => moveSlide(1), 5000);
  }
}
function moveSlide(step) {
  current = (current + step + slides.length) % slides.length;
  const [src, alt] = slides[current];
  replacePhoto(photo, "assets/images/" + src + ".webp", alt, step);
  scheduleSlide();
}
function setPaused(value) {
  paused = value;
  carousel.classList.toggle("paused", paused);
  carousel.setAttribute(
    "aria-label",
    paused ? "Reproducir carrusel" : "Pausar carrusel",
  );
  scheduleSlide();
}
carousel.hidden = false;
for (const button of document.querySelectorAll(".carousel-arrow")) {
  button.hidden = false;
  button.addEventListener("click", () =>
    moveSlide(Number(button.dataset.step)),
  );
}
carousel.addEventListener("click", (event) => {
  if (event.detail === 0) setPaused(!paused);
});
carousel.parentElement.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    moveSlide(event.key === "ArrowLeft" ? -1 : 1);
  }
});
carousel.addEventListener("pointerdown", () => {
  clearTimeout(slideTimer);
});
for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
  carousel.addEventListener(event, scheduleSlide);
document.addEventListener("visibilitychange", scheduleSlide);
reducedMotion.addEventListener("change", () =>
  setPaused(reducedMotion.matches),
);
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    scheduleSlide();
  }).observe(carousel);
}
setPaused(paused);
const filters = document.querySelectorAll(".filters button");
for (const button of filters) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    let order = 0;
    const category = button.dataset.filter;
    for (const filter of filters)
      filter.setAttribute("aria-pressed", String(filter === button));
    for (const card of document.querySelectorAll("[data-category]")) {
      card.hidden = Boolean(category && card.dataset.category !== category);
      if (!card.hidden)
        animateIn(
          card,
          { opacity: 0, transform: "translateY(70px) scale(.88)" },
          680,
          order++ * 95,
        );
    }
  });
}

// Instagram comunica la altura real de cada publicación tras cargar y redimensionar.
const instagramFrames = [...document.querySelectorAll(".ig-card iframe")];
const pendingEmbeds = new Map();
const loadedEmbeds = new WeakSet();

function checkEmbed(frame) {
  if (pendingEmbeds.has(frame) || loadedEmbeds.has(frame)) return;
  const timer = setTimeout(() => {
    const status = document.createElement("p");
    status.className = "ig-status";
    status.textContent =
      "Instagram no responde. Puedes abrirlo con el enlace de abajo.";
    frame.before(status);
    frame.style.height = "1px";
    frame.tabIndex = -1;
  }, 15000);
  pendingEmbeds.set(frame, timer);
}

window.addEventListener("message", (event) => {
  if (event.origin !== "https://www.instagram.com" || !event.source) return;
  const frame = instagramFrames.find(
    (item) => item.contentWindow === event.source,
  );
  if (!frame) return;
  let message = event.data;
  if (typeof message === "string") {
    try {
      message = JSON.parse(message);
    } catch {
      return;
    }
  }
  // El perfil puede aplazar la medición hasta que vuelve a estar visible.
  if (
    message?.type === "MOUNTED" &&
    !frame.parentElement.querySelector(".ig-status")
  ) {
    clearTimeout(pendingEmbeds.get(frame));
    pendingEmbeds.delete(frame);
    loadedEmbeds.add(frame);
    return;
  }
  const height = message?.details?.height;
  if (
    message?.type !== "MEASURE" ||
    !Number.isFinite(height) ||
    height < 180 ||
    height > 2400
  )
    return;
  clearTimeout(pendingEmbeds.get(frame));
  pendingEmbeds.delete(frame);
  loadedEmbeds.add(frame);
  frame.parentElement.querySelector(".ig-status")?.remove();
  frame.removeAttribute("tabindex");
  frame.style.height = Math.ceil(height) + "px";
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      checkEmbed(entry.target);
      observer.unobserve(entry.target);
    }
  });
  instagramFrames.forEach((frame) => observer.observe(frame));
}

// Cada galería parte de la foto de portada de la tarjeta.
const productPhotos = {
  generacionales: [
    ["espalda-celeste", "Espalda del polerón celeste con mangas crema"],
    ["poleron-cafe", "Polerón generacional negro con mangas y capucha café"],
    ["espalda-cafe", "Espalda del polerón café y negro · Santy"],
    ["espalda-cafe-lete", "Espalda del polerón café y negro · Lete"],
    ["modelo-celeste", "Polerón celeste con mangas crema"],
    ["portada-americano-azul", "Americano azul con mangas blancas"],
    ["espalda-americano-azul", "Espalda del americano azul · Club Misterio"],
    ["modelo-americano", "Americano azul y blanco"],
    ["americano-negro", "Americano negro con botones a presión"],
    ["espalda-americano-negro", "Espalda del americano negro · Club Misterio"],
    ["poleron-americano", "Detalle del bordado Class of 2025"],
  ],
  deportes: [
    ["espalda-deportiva", "Espalda del polerón deportivo"],
    ["escudo-deportivo", "Detalle del escudo de Barrio Norte"],
  ],
  trabajo: [
    ["polera-pique", "Polera piqué azul marino con el logo de Serendipia bordado en el pecho"],
    ["pantalon-cargo", "Pantalón de trabajo tipo cargo con bolsillos laterales y bandas reflectantes"],
    ["chaqueta-reflectante", "Chaqueta de trabajo con bandas reflectantes"],
    ["camisa-trabajo", "Camisa de trabajo con bolsillos delanteros"],
  ],
  estandartes: [],
  bordados: [
    [
      "chaqueta-seguridad",
      "Insignia de seguridad bordada en chaqueta acolchada",
    ],
    ["bomberos-chillan", "Bordado en la espalda para Bomberos de Chillán"],
  ],
  parches: [
    ["parches", "Parches de Ingeniería Industrial y bandera de Canadá"],
    ["parches-personalizados", "Serie de parches bordados para El PanZón"],
  ],
  jockeys: [
    ["jockeys-grises", "Jockeys grises con visera plana"],
    ["jockey-bordado", "Jockey rojo con insignia bordada"],
    ["bordado-jockey", "Bordado de insignia en máquina"],
  ],
};
const viewer = document.querySelector("#product-viewer");
const viewerImage = viewer.querySelector("img");
const [closeViewer, previousPhoto, nextPhoto] =
  viewer.querySelectorAll(".viewer-bar button");
let gallery = [];
let photoIndex = 0;
function changePhoto(step) {
  if (step && gallery.length === 1) return;
  photoIndex = (photoIndex + step + gallery.length) % gallery.length;
  const [url, description] = gallery[photoIndex];
  resetZoom();
  replacePhoto(viewerImage, url, description, step);
  const steps = viewer.querySelector(".photo-steps");
  steps.replaceChildren(
    ...gallery.map((_, index) => {
      const dot = document.createElement("span");
      dot.classList.toggle("current", index === photoIndex);
      return dot;
    }),
  );
  viewer.querySelector("p").textContent =
    photoIndex + 1 + " / " + gallery.length + " · " + description;
}
for (const button of document.querySelectorAll(".gallery-open")) {
  const cover = button.querySelector("img");
  const front = [cover.src, cover.alt];
  button.addEventListener("click", () => {
    gallery = [
      front,
      ...productPhotos[button.dataset.gallery].map(([file, alt]) => [
        "assets/images/" + file + ".webp",
        alt,
      ]),
    ];
    viewer.querySelector("h3").textContent = button
      .closest("article")
      .querySelector("h3")
      .textContent.replace("↗", "")
      .trim();
    previousPhoto.hidden = nextPhoto.hidden = gallery.length === 1;
    photoIndex = cover.src === front[0] ? 0 : 1;
    changePhoto(0);
    viewer.showModal();
  });
}
previousPhoto.addEventListener("click", () => changePhoto(-1));
nextPhoto.addEventListener("click", () => changePhoto(1));
closeViewer.addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") changePhoto(-1);
  if (event.key === "ArrowRight") changePhoto(1);
});

// El zoom se aplica solo a la foto. Fuera del visor se conserva el gesto del navegador.
const stage = viewer.querySelector(".viewer-stage");
const zoomControl = viewer.querySelector(".zoom-control");
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
let scale = 1,
  offsetX = 0,
  offsetY = 0;
function transformPhoto(zoom, x, y, smooth = false) {
  if (zoom > 1) {
    stage.querySelector(".outgoing")?.remove();
    viewerImage.getAnimations?.().forEach((animation) => animation.cancel());
  }
  scale = Math.max(1, Math.min(4, zoom));
  const ratio = Math.min(
    stage.clientWidth / (viewerImage.naturalWidth || 1),
    stage.clientHeight / (viewerImage.naturalHeight || 1),
  );
  const limitX = Math.max(
    0,
    (viewerImage.naturalWidth * ratio * scale - stage.clientWidth) / 2,
  );
  const limitY = Math.max(
    0,
    (viewerImage.naturalHeight * ratio * scale - stage.clientHeight) / 2,
  );
  offsetX = clamp(x, limitX);
  offsetY = clamp(y, limitY);
  viewerImage.style.transition =
    smooth && !reducedMotion.matches ? "transform 240ms " + easeOut : "none";
  viewerImage.style.transform =
    scale === 1
      ? "none"
      : "translate(" + offsetX + "px," + offsetY + "px) scale(" + scale + ")";
  stage.classList.toggle("zoomed", scale > 1);
  zoomControl.setAttribute("aria-pressed", String(scale > 1));
  zoomControl.setAttribute(
    "aria-label",
    scale > 1 ? "Restablecer tamaño" : "Ampliar foto",
  );
}
function resetZoom() {
  transformPhoto(1, 0, 0);
}
function toggleZoom(x = 0, y = 0) {
  transformPhoto(scale > 1 ? 1 : 2.5, -x * 1.5, -y * 1.5, true);
}
zoomControl.addEventListener("click", () => toggleZoom());
viewer.addEventListener("close", resetZoom);
window.addEventListener("resize", () => {
  if (viewer.open) resetZoom();
});

function enableGestures(surface, move, canZoom = false, onTap = null) {
  const points = new Map();
  let start, pinch, lastTap;
  function position(event) {
    const rect = surface.getBoundingClientRect();
    return {
      x: event.clientX - rect.left - rect.width / 2,
      y: event.clientY - rect.top - rect.height / 2,
    };
  }
  function pair() {
    const [a, b] = points.values();
    return {
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2,
      distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
    };
  }
  surface.addEventListener("pointerdown", (event) => {
    if (
      event.button !== 0 ||
      (canZoom && event.target.closest("button")) ||
      points.size >= (canZoom ? 2 : 1)
    )
      return;
    surface.setPointerCapture(event.pointerId);
    const point = position(event);
    points.set(event.pointerId, point);
    if (points.size === 1) {
      start = { ...point, x0: offsetX, y0: offsetY, time: event.timeStamp };
    } else {
      pinch = { ...pair(), scale, x0: offsetX, y0: offsetY };
      lastTap = null;
    }
  });
  surface.addEventListener("pointermove", (event) => {
    if (!points.has(event.pointerId)) return;
    const point = position(event);
    points.set(event.pointerId, point);
    if (!canZoom) return;
    if (points.size === 2) {
      const center = pair();
      const zoom = Math.min(
        4,
        Math.max(1, (pinch.scale * center.distance) / pinch.distance),
      );
      // Mantener bajo los dedos la zona que se está ampliando.
      transformPhoto(
        zoom,
        center.x - ((pinch.x - pinch.x0) * zoom) / pinch.scale,
        center.y - ((pinch.y - pinch.y0) * zoom) / pinch.scale,
      );
    } else if (scale > 1) {
      transformPhoto(
        scale,
        start.x0 + point.x - start.x,
        start.y0 + point.y - start.y,
      );
    }
  });
  function release(event) {
    if (!points.delete(event.pointerId)) return;
    if (points.size) {
      start = { ...points.values().next().value, x0: offsetX, y0: offsetY };
      return;
    }
    if (pinch || event.type !== "pointerup") {
      pinch = null;
      lastTap = null;
      if (canZoom && scale < 1.08) resetZoom();
      return;
    }
    const point = position(event);
    const dx = point.x - start.x,
      dy = point.y - start.y;
    if (
      (!canZoom || scale === 1) &&
      Math.abs(dx) > Math.max(36, Math.min(surface.clientWidth * 0.13, 78)) &&
      Math.abs(dx) > Math.abs(dy) * 1.35
    ) {
      lastTap = null;
      move(dx < 0 ? 1 : -1);
    } else if (onTap && Math.hypot(dx, dy) < 10) {
      onTap();
    } else if (
      canZoom &&
      Math.hypot(dx, dy) < 9 &&
      event.timeStamp - start.time < 320
    ) {
      if (
        event.pointerType === "mouse" ||
        (lastTap &&
          event.timeStamp - lastTap.time < 320 &&
          Math.hypot(point.x - lastTap.x, point.y - lastTap.y) < 35)
      ) {
        toggleZoom(point.x, point.y);
        lastTap = null;
      } else lastTap = { ...point, time: event.timeStamp };
    }
  }
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
    surface.addEventListener(name, release);
}
enableGestures(carousel, moveSlide, false, () => setPaused(!paused));
enableGestures(stage, changePhoto, true);

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealSections = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        revealSections.unobserve(target);
        if (reducedMotion.matches || !target.animate) continue;
        if (target.matches("article")) {
          const visual = target.querySelector(".gallery-open,.reference");
          visual.animate(
            [
              {
                clipPath: "inset(0 0 100% 0 round 18px)",
                transform: "scale(.91)",
              },
              { clipPath: "inset(0 0 0 0 round 18px)", transform: "scale(1)" },
            ],
            {
              duration: 850,
              easing: "cubic-bezier(.5,0,.18,1)",
              delay:
                (Array.from(target.parentNode.children).indexOf(target) % 3) *
                80,
              fill: "backwards",
            },
          );
        } else {
          animateIn(target, { opacity: 0, transform: "translateY(58px)" }, 800);
        }
      }
    },
    { rootMargin: "0px 0px -5% 0px" },
  );
  document
    .querySelectorAll(
      "#portafolio,article[data-category],.ig-intro,#proceso li,#faq h2,#contacto .wrap",
    )
    .forEach((el) => revealSections.observe(el));
}
