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
    "hero",
    "Polerones generacionales",
    "Polerón azul con bordado de generación",
  ],
  ["item1", "Buzos escolares", "Chaqueta azul con escudo bordado"],
  ["item2", "Ropa de trabajo", "Chaqueta de trabajo con logo en el bolsillo"],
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
const posts = document.querySelector("#posts");
posts.addEventListener("toggle", () => {
  const template = posts.querySelector("template");
  if (posts.open && template) template.replaceWith(template.content);
});
