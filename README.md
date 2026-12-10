# LUMEN — Starter examen blanc CODA B3

Ce projet est volontairement INCOMPLET. Il contient le démarrage Vite, la charte de base, les données et des fichiers de composants/pages à compléter. Aucune solution n'est fournie.

## Préparation

- Prérequis : Node.js et npm installés.
- `npm install`
- Terminal A : `npm run api` (JSON Server sur http://localhost:3001)
- Terminal B : `npm run dev` (Vite affiche son URL locale)
- Tester : http://localhost:3001/profils ; http://localhost:3001/ateliers ; http://localhost:3001/reservations
- Fin d'épreuve : `npm run build`

## Contraintes

- API en lecture seule : uniquement GET.
- État partagé du profil dans le parent commun.
- Interactions de sélection uniquement en mémoire React.
- Accessibilité, clavier et responsive attendus.
- Consulter le sujet officiel fourni séparément pour les exigences complètes.

## Remise

Compléter ce README : composants créés, choix techniques, commandes, tests effectués, éléments non terminés. Archiver le code sans node_modules ni dist.

J'ai fait en sorte d'avoir une page d'accueil, depuis laquel on peut selectionner un profile et voir le nombre d'activité reservé en fonction du profil selectionner, le profile choisis est garder en local storage. Il est possible de se déconnecter d'un profil

Une page atelier présentant tout les ateliers cependant je n'ai pas réussis a faire une bar de recherche fonctionnel

La page reservations fonctionne et affiche tout les ateliers reserver par le profil selectionner. le message change si jamais l'utilisateur n'est pas connecter

La navigation est possible grace a un header, je n'ai pas réussis a incorporer un menu déroulant dans le header
