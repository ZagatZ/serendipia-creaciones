const toggle = document.querySelector("#toggle");
const menu = document.querySelector("#menu");
function showMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
document.addEventListener("click", (event) =>
  showMenu(toggle.contains(event.target) && !menu.classList.contains("open")),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    showMenu(false);
    toggle.focus();
  }
});
const slides = [
  [
    "americano-azul",
    "Polerones generacionales",
    "Polerón americano azul con mangas blancas y bordado CM",
  ],
  [
    "deportivo",
    "Buzos escolares y deportivos",
    "Polerón deportivo negro y amarillo del club Barrio Norte",
  ],
  [
    "chaqueta-seguridad",
    "Ropa de trabajo",
    "Insignia de seguridad bordada en chaqueta acolchada",
  ],
];
let current = 0;
const photo = document.querySelector("figure img");
const caption = document.querySelector("figcaption span");
document.querySelectorAll("figcaption button").forEach((button, index) => {
  button.addEventListener("click", () => {
    current = (current + (index ? 1 : -1) + slides.length) % slides.length;
    const [src, name, alt] = slides[current];
    photo.src = "assets/images/" + src + ".webp";
    photo.alt = alt;
    caption.replaceChildren(
      Object.assign(document.createElement("small"), {
        textContent: "0" + (current + 1) + " / 03",
      }),
      name,
    );
  });
});
const filters = document.querySelectorAll(".filters button");
for (const button of filters) {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    for (const filter of filters)
      filter.setAttribute("aria-pressed", String(filter === button));
    for (const card of document.querySelectorAll("[data-category]")) {
      card.hidden = Boolean(category && card.dataset.category !== category);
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
    [
      "modelo-celeste",
      "Modelo generado con IA · Polerón celeste con mangas crema",
    ],
    ["americano-azul", "Americano azul con mangas blancas"],
    ["modelo-americano", "Modelo generado con IA · Americano azul y blanco"],
    ["americano-negro", "Americano negro con botones a presión"],
    ["poleron-americano", "Detalle del bordado Class of 2025"],
  ],
  deportes: [
    ["escudo-deportivo", "Detalle del escudo de Barrio Norte"],
    ["espalda-deportiva", "Espalda del polerón deportivo"],
  ],
  trabajo: [
    ["bomberos-chillan", "Bordado en la espalda para Bomberos de Chillán"],
  ],
  bordados: [
    ["parche-bordado", "Parche bordado sobre tela oscura"],
    ["parches", "Parches e insignias textiles"],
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
  viewer.querySelectorAll("button");
let gallery = [];
let photoIndex = 0;
function changePhoto(step) {
  photoIndex = (photoIndex + step + gallery.length) % gallery.length;
  const [url, description] = gallery[photoIndex];
  viewerImage.src = url;
  viewerImage.alt = description;
  viewer.querySelector("p").textContent =
    photoIndex + 1 + " / " + gallery.length + " · " + description;
}
for (const button of document.querySelectorAll(".gallery-open")) {
  button.addEventListener("click", () => {
    const cover = button.querySelector("img");
    gallery = [
      [cover.src, cover.alt],
      ...productPhotos[button.dataset.gallery].map(([file, alt]) => [
        "assets/images/" + file + ".webp",
        alt,
      ]),
    ];
    viewer.querySelector("h3").textContent = button
      .closest("article")
      .querySelector("h3").textContent;
    photoIndex = 0;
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
