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
