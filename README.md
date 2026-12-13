# Maison Élégance – React Front-End

## Prérequis
- Node.js (version LTS)
- npm

## Installation
Ouvrir un terminal dans le dossier `maison-elegance-react`, puis exécuter :

```bash
npm install
npm run dev
```

Ouvrir l'adresse affichée par Vite (généralement http://localhost:5173).

## Compilation
```bash
npm run build
```

## Pages
- `/` : Accueil
- `/boutique` : Boutique, recherche et filtres
- `/produit/3` : Détail du vase (l'identifiant peut varier de 1 à 6)
- `/panier` : Panier
- `/commande` : Formulaire de commande et confirmation
- `/contact` : Contact

## Fonctionnalités
- Navigation avec React Router
- Produits locaux dans `src/data/products.js`
- Panier, quantités et favoris avec React state
- Persistance du panier et des favoris avec LocalStorage
- Formulaire de commande avec validation HTML
- Mise en page responsive desktop/mobile

## Personnalisation des images
Les images sont chargées depuis Unsplash via leurs URL. Une connexion Internet est nécessaire pour les afficher. Tu peux remplacer les URL dans `src/data/products.js` et `src/pages/Home.jsx` par tes propres images exportées depuis Figma.

## Images fournies
Les 15 images du fichier transmis sont intégrées localement dans `public/images/`.
Aucune image distante n'est nécessaire pour les photos de produits et la bannière.
Le Footer et les fonctions/commandes Favoris ont été retirés de l'interface.
