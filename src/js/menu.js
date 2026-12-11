// *** MENU RÉTRACTABLE ***
// Visible sur toutes les pages, par exemple la page d'accueil : /index.html (bouton ☰ en haut à droite)
// Code de départ : le mien (js/menu.js). Modifié avec l'IA — modèle : Claude Opus 5.5 (Anthropic)
// Prompt : « refais le menu par rapport à mon cours : propriétés ARIA, contrôle du défilement, transition »
// Sans JavaScript, le menu reste simplement affiché en liste.
document.documentElement.classList.add("js");

const bouton = document.querySelector(".menu-bouton");
const menu = document.querySelector("#menu");

function fermer() {
  bouton.ariaExpanded = "false"; // propriété ARIA du cours (au lieu de setAttribute)
  menu.classList.remove("ouvert");
  // Contrôle du défilement : la page peut de nouveau défiler
  document.documentElement.classList.remove("menu-ouvert");
}

function ouvrir() {
  bouton.ariaExpanded = "true";
  menu.classList.add("ouvert");
  // Contrôle du défilement : la page ne défile plus derrière le menu (voir .menu-ouvert dans le CSS)
  document.documentElement.classList.add("menu-ouvert");
}

bouton.addEventListener("click", () => {
  if (bouton.ariaExpanded === "true") {
    fermer();
  } else {
    ouvrir();
  }
});

// La touche Échap ferme le menu et rend le focus au bouton
document.addEventListener("keydown", (evt) => {
  if (evt.key === "Escape" && bouton.ariaExpanded === "true") {
    fermer();
    bouton.focus();
  }
});
