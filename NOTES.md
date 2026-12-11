# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

J'ai travaillé la maquette sur Figma en m'appuyant sur les cours et avec l'aide de mes camarades, puis avec Claude (IA) pour relever la charte des templates, créer les variables (couleurs nommées par rôle, espacements, rayons, tailles) et finir les écrans. Le plus difficile a été d'organiser les pages pour que la navigation reste claire : j'ai gardé la structure imposée par les wireframes du kit 12. J'ai ajouté la page 404 (avec le formulaire de recherche), les boutons du carrousel et l'écran « photo en grand ». J'ai reporté dans Figma les deux demandes du client (parrainage d'Hector, photos en grand) pour que la maquette reste la référence.

## Le HTML

Je me suis appuyée sur les cours pour la structure des pages (en-tête, `main`, sections avec titres, pied de page). Claude m'a aidée sur certaines parties, notamment le bloc « Parrainer Hector », la page 404 et la fenêtre des photos en grand (`dialog`). Le formulaire de recherche de la 404 passe par DuckDuckGo, parce que le site est statique et n'a pas de serveur.

## Le CSS

Ma plus grosse difficulté a été de respecter la maquette : les marges, tailles et couleurs de mon CSS ne correspondaient pas exactement à Figma. Avec Claude, j'ai aligné les variables CSS sur la charte (7 couleurs, Work Sans pour le texte, Rubik pour les titres, aucun texte sous 14 px). J'ai retenu qu'il vaut mieux relever précisément les valeurs dans Figma avant de coder, et tout passer par des variables.

## Le défi de ma charte

Ma charte est « Rétro » : ombres décalées sans flou et boutons qui s'enfoncent au clic. En CSS : `box-shadow` sans flou (6 px pour les cartes, 4 px pour les boutons) et, sur `:active`, `transform: translate(4px, 4px)` avec l'ombre qui disparaît, comme si le bouton tombait à la place de son ombre. Les animations sont coupées avec `prefers-reduced-motion`.

## L'accessibilité

Les contrastes des couleurs de la charte ont été calculés : toutes les paires utilisées dépassent 4,5:1, sauf le rouge sur le sable (4,4:1), que je n'utilise donc pas pour du texte. Les boutons font au moins 48 px de haut, les boutons sans texte visible (carrousel, photos en grand) ont un nom pour les lecteurs d'écran, le menu fermé est caché au clavier, et la touche Échap ferme le menu et la fenêtre des photos.

## Le poids des pages

Les images sont en WebP, plus léger que le JPG. La vidéo de Pexels faisait 22,7 Mo en 4K : elle a été réduite en 720 × 1280, sans son, et ne pèse plus que 1 Mo. Le plan d'accès est en SVG (11 Ko).

## Les demandes du client

- Demande 1 (Lucie Perrin) : parrainage d'Hector — bloc « Parrainer Hector » sur `hector.html` et objet « Parrainage » dans le formulaire de `contact.html`.
- Demande 2 (Amina Haddad) : photos en grand sur `gaia.html` et `hector.html` (`src/js/lightbox.js`).

Les deux tickets sont fermés par le commit « closes #1, closes #2 ».

## Le JavaScript

Tout le JavaScript est dans `src/js/`, et chaque fichier indique en commentaire la page où on voit l'interaction :
- `menu.js` (toutes les pages) : menu rétractable, `ariaExpanded`, défilement bloqué quand il est ouvert, transition ;
- `carrousel.js` (accueil) : boutons Précédent / Suivant, délégation d'événements et `dataset` comme dans le cours R112, défilement en CSS avec `scroll-snap` ;
- `lightbox.js` (fiches Gaïa et Hector) : demande du client, basée sur le modèle « lightbox » du cours (`dialog`, `showModal`, `data-full-img`).

J'ai donné mon cours de R112 à Claude pour que le code suive les techniques vues en TP.

## L'IA

Outil : Claude (modèle Claude Opus 5.5, Anthropic). Tout le code venu de l'IA porte en commentaire le modèle et le prompt.

- **Maquette Figma** — « Fais ce qui est demandé dans le sujet et explique-moi par étapes », puis « Finis ma maquette en fonction des critères du brief » : relevé de la charte, variables, styles, page 404, composant du carrousel, fiche Hector.
- **Demande 1 (parrainage)** — « Ajoute le bloc Parrainer Hector et Parrainage dans le contact, sur la maquette et le site ».
- **Page 404** — « Fais en sorte que la page erreur fonctionne ».
- **CSS** — « Fais le style du site comme sur la maquette Figma ».
- **Menu et carrousel** — « Refais-les par rapport à mon cours » (j'ai fourni le cours R112).
- **Demande 2 (photos en grand)** — basée sur le modèle « lightbox » du cours.
- **Médias** — plan d'accès dessiné en SVG ; la vidéo, c'est moi qui l'ai choisie et téléchargée sur Pexels (Blue Bird), l'IA l'a compressée et a écrit les sous-titres.

Ce que j'ai fait moi-même : fournir mon cours et les demandes du client, choisir la vidéo, supprimer l'ancien dossier `js/`, faire les commits.
