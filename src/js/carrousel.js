// *** CARROUSEL DES ANIMAUX ***
// Visible sur la page d'accueil : /index.html (section « Ils cherchent un foyer »)
// Code généré avec l'IA — modèle : Claude Opus 5.5 (Anthropic)
// Prompt : « fais le carrousel avec boutons Précédent et Suivant, par rapport à mon cours :
//           scroll-snap en CSS, délégation d'événements et dataset en JS »
// Le défilement lui-même est fait en CSS (overflow, scroll-snap, scroll-behavior : voir .liste .cartes).

const carrousel = document.querySelector("#carrousel-animaux");
const navCarrousel = document.querySelector(".carrousel-boutons");
const boutonPrecedent = document.querySelector('.carrousel-boutons [data-sens="-1"]');
const boutonSuivant = document.querySelector('.carrousel-boutons [data-sens="1"]');

// Délégation d'événements : un seul écouteur, sur le parent des deux boutons
navCarrousel?.addEventListener("click", (evt) => {
  const sens = evt.target.dataset.sens; // "-1" (précédent) ou "1" (suivant)
  if (sens === undefined) {
    return; // le clic n'est pas sur un bouton : on ne fait rien
  }
  // Largeur d'une carte, mesurée avec getBoundingClientRect()
  const largeur = carrousel.firstElementChild.getBoundingClientRect().width;
  carrousel.scrollBy({ left: Number(sens) * largeur });
});

// Désactive « Précédent » sur la première carte et « Suivant » sur la dernière
function majBoutons() {
  const fin = carrousel.scrollWidth - carrousel.clientWidth;
  boutonPrecedent.disabled = carrousel.scrollLeft <= 0;
  // marge de 10 px : le scroll-snap peut s'arrêter juste avant la toute fin
  boutonSuivant.disabled = carrousel.scrollLeft >= fin - 10;
}

carrousel?.addEventListener("scroll", majBoutons);
if (carrousel) {
  majBoutons();
}
