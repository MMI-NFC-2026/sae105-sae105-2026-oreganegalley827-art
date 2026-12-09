// Menu sur petit écran : le bouton ouvre et ferme le panneau.
// Sans JavaScript, le menu reste simplement affiché en liste.
document.documentElement.classList.add("js");

const bouton = document.querySelector(".menu-bouton");
const menu = document.getElementById("menu");

function fermer() {
  bouton.setAttribute("aria-expanded", "false");
  menu.classList.remove("ouvert");
  document.documentElement.classList.remove("menu-ouvert");
}

bouton.addEventListener("click", () => {
  const ouvert = bouton.getAttribute("aria-expanded") === "true";
  if (ouvert) {
    fermer();
  } else {
    bouton.setAttribute("aria-expanded", "true");
    menu.classList.add("ouvert");
    document.documentElement.classList.add("menu-ouvert");
  }
});

// La touche Échap ferme le menu et rend le focus au bouton
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
    fermer();
    bouton.focus();
  }
});
