# Portfolio — SAÉ 105, kit 12 « Les Grands Prés »

Oregane Galley — BUT MMI 1, compétence « Développer pour le web et les médias numériques »

Site en ligne : https://lesgrandspres-retro.netlify.app

## Me positionner sur les apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | Je sais l'expliquer | Mes commits du dépôt, du 9 au 11 décembre (`page html`, `modif cours`, `deuxieme demande`, `closes #2`) ; le tag `v1` posé pour le rendu. |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | `index.html` : `header` l. 13, `nav` avec `aria-label` l. 22, `main` l. 32, `footer` l. 117 ; `hector.html` : `article` l. 41, liste de définitions `dl` l. 55, `section` parrainage l. 88 ; `css/style.css` : `@media (min-width: 48rem)` l. 1085. |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Je sais l'expliquer | `src/js/menu.js` l. 19 et 35 (`ariaExpanded`, fermeture avec Échap) ; `src/js/carrousel.js` l. 14–15 (délégation d'événements et `dataset.sens`), l. 21 (`scrollBy`) ; `src/js/lightbox.js` (demande 2 du client). |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d'hébergement standard | Fait seul | Site publié sur Netlify : https://lesgrandspres-retro.netlify.app — commit `netlify` du 11 décembre. |

## Ma trace : le menu et le carrousel refaits

**Quoi, quand, où.** Dans la nuit du 10 au 11 décembre (commit `modif cours`), j'ai refait le menu de toutes les pages et le carrousel de l'accueil (`index.html`, `src/js/menu.js`, `src/js/carrousel.js`) pour qu'ils suivent les techniques du cours R112.

**Pourquoi, comment, et ce que je ferais autrement.** Mes premières versions marchaient, mais elles ne suivaient pas ce qui est évalué en R112 : l'accessibilité du menu, le contrôle du défilement et la transition. J'ai repris mon cours et je l'ai fourni à l'IA pour que le code utilise les mêmes outils que les TP : `ariaExpanded` au lieu de `setAttribute`, la délégation d'événements et `dataset` pour les boutons Précédent / Suivant, `scroll-snap` en CSS pour le défilement. Le menu bloque maintenant le défilement de la page quand il est ouvert et se ferme avec Échap. La prochaine fois, je partirais du cours dès le début au lieu de refaire le menu et le carrousel après coup.

**Composante essentielle illustrée.** Développer en se conformant aux standards du Web et aux normes d'accessibilité.
