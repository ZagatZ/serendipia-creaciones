for (const panel of document.querySelectorAll("[data-back]")) {
  const photo = panel.querySelector("img");
  const front = { src: photo.src, alt: photo.alt };
  const toggleSide = document.createElement("button");
  toggleSide.type = "button";
  toggleSide.className = "side-toggle";
  function showSide(back) {
    photo.src = back
      ? "assets/images/" + panel.dataset.back + ".webp"
      : front.src;
    photo.alt = back ? "Vista de espalda · " + front.alt : front.alt;
    toggleSide.textContent = back ? "Ver frente" : "Ver espalda";
    toggleSide.setAttribute(
      "aria-label",
      toggleSide.textContent + " · " + front.alt,
    );
    panel.classList.toggle("showing-back", back);
  }
  toggleSide.addEventListener("click", () =>
    showSide(!panel.classList.contains("showing-back")),
  );
  showSide(false);
  panel.append(toggleSide);
}
