// *** PHOTOS EN GRAND (LIGHTBOX) ***
// Visible sur les fiches : /gaia.html et /hector.html (toucher la grande photo ou une photo de la galerie)
// Demande du client (Amina Haddad) : ouvrir chaque photo en grand, avec précédente / suivante / fermer et la légende.
// Basé sur le modèle « LIGHTBOX » du cours R112 (dialog, showModal, data-full-img, délégation sur body).
// Complété avec l'IA — modèle : Claude Opus 5.5 (Anthropic)
// Prompt : « fais la demande du client (photos en grand sur Gaïa et Hector) par rapport à mon cours »

const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox img");
const lightboxLegende = document.querySelector("#lightbox figcaption");

// Toutes les photos qu'on peut agrandir, dans l'ordre de la page
const photos = document.querySelectorAll("[data-full-img]");
let position = 0; // numéro de la photo affichée

function afficher(numero) {
  // On revient au début après la dernière photo, et à la fin avant la première
  position = (numero + photos.length) % photos.length;
  const bouton = photos[position];
  const img = bouton.querySelector("img");
  lightboxImg.src = bouton.dataset.fullImg;
  lightboxImg.alt = img.alt;
  // La légende : celle de la figure qui contient la photo, s'il y en a une
  const legende = bouton.closest("figure")?.querySelector("figcaption");
  lightboxLegende.textContent = legende ? legende.textContent : "";
  lightboxLegende.hidden = !legende;
}

// Délégation d'événements (comme dans le cours) : un seul écouteur sur body
document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  afficher([...photos].indexOf(evt.target));
  lightbox.showModal(); // par-dessus la page ; Échap ferme aussi
});

// Les trois boutons de la lightbox : un seul écouteur, on lit data-action
lightbox?.addEventListener("click", (evt) => {
  // Un clic sur le fond sombre (en dehors de la photo et des boutons) referme aussi
  if (evt.target === lightbox) {
    lightbox.close();
    return;
  }
  const action = evt.target.dataset.action;
  if (action === undefined) return;
  if (action === "fermer") {
    lightbox.close(); // le focus revient sur la photo touchée : on retrouve la fiche au même endroit
  } else {
    afficher(position + Number(action)); // "-1" précédente, "1" suivante
  }
});

// Flèches du clavier pour passer d'une photo à l'autre
lightbox?.addEventListener("keydown", (evt) => {
  if (evt.key === "ArrowLeft") afficher(position - 1);
  if (evt.key === "ArrowRight") afficher(position + 1);
});
