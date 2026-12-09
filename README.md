# Impact-X — quatre propositions de refonte

Catalogue unique réunissant quatre directions :

- **Directions 01–02** — deux sites complets et autonomes (accueil, journal,
  administration de démonstration), images locales dans `assets/img/`.
- **Directions 03–04** — deux explorations fonctionnelles au moteur partagé
  `core.js` (admin fonctionnel, contenu persistant dans le navigateur).

Le site est publié sur GitHub Pages :
**https://carmeldj.github.io/impactx-propositions/**

## Structure

```
index.html                 # galerie des quatre directions
concept-01-institut/       # accueil · blog · admin · css · js
concept-02-chaleur/
p1-editorial.html          # exploration éditoriale (hash routing)
p3-communaute.html         # exploration communauté
core.js                    # moteur partagé : contenu, routeur, admin
assets/img/                # photos et logo locaux
```

## Ouvrir en local

```bash
npx serve .
# ou
python -m http.server 8000
```

Un serveur local est préférable : les deux explorations fonctionnelles partagent le
même `localStorage` par origine, donc les articles publiés apparaissent dans
les deux blogs. En `file://`, chaque fichier a sa propre origine.

## Administration

- **01–02** : maquette interactive (navigation, éditeur, upload, aperçu,
  notifications). Les données ne sont pas persistées.
- **03–04** : admin fonctionnel. Ouvrir une exploration puis « Admin »
  (ou `#/admin`). Connexion de démo : n'importe quel email et mot de passe.
  Les articles, images et réglages sont conservés dans `localStorage` et
  partagés entre les deux blogs. Bouton de réinitialisation dans l'admin.

Pour la production : brancher l'interface sur un CMS headless
(WordPress REST, Strapi ou Supabase) en remplaçant la couche de stockage.

## Contenu et crédits

Photos, logo et visuels proviennent du site et de la page Facebook d'Impact-X.
Les textes reprennent les informations publiques de l'organisation ; noms
d'auteurs et statistiques de démonstration sont fictifs.

## Déploiement

GitHub Pages, branche `main`, racine du dépôt (fichier `.nojekyll` inclus) :

```bash
git add .
git commit -m "Mise à jour des propositions"
git push origin main
```

Le build Pages se déclenche automatiquement.
