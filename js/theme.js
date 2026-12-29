// Se ejecuta en el head para aplicar la preferencia antes de pintar la página.
(() => {
  const key = "serendipia.theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  let preference;
  try {
    preference = localStorage.getItem(key);
  } catch {
    // El botón también funciona si el navegador bloquea el almacenamiento.
  }

  function render() {
    const dark =
      preference === "dark" || (preference !== "light" && system.matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    for (const button of document.querySelectorAll(".theme-toggle")) {
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
    }
  }

  render();
  document.addEventListener("DOMContentLoaded", () => {
    render();
    for (const button of document.querySelectorAll(".theme-toggle")) {
      button.addEventListener("click", () => {
        preference =
          document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        render();
        try {
          localStorage.setItem(key, preference);
        } catch {
          // Conservar la selección en esta página.
        }
      });
    }
  });
  system.addEventListener("change", render);
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) {
      preference = event.newValue;
      render();
    }
  });
})();
