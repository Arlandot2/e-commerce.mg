# Architecture du projet `e-commerce.mg`

## Objectif

Cette architecture organise le front-end React pour qu'il reste :

- simple a lire ;
- facile a faire evoluer ;
- compatible avec une montee en charge progressive ;
- adaptee a une integration future avec des APIs reelles ;
- coherente avec une utilisation de `Tailwind CSS`.

Le projet suit une separation claire entre :

- l'affichage ;
- la logique metier ;
- l'acces aux donnees ;
- les styles ;
- la configuration.

## Structure cible commune

```text
src/
├── assets/
│   ├── icons/
│   ├── images/
│   └── illustrations/
├── components/
│   ├── common/
│   ├── navigation/
│   ├── product/
│   ├── cart/
│   ├── account/
│   └── checkout/
├── config/
├── constants/
├── contexts/
├── data/
│   └── mocks/
├── hooks/
├── layouts/
├── lib/
├── pages/
├── routes/
├── services/
│   ├── api/
│   └── mappers/
├── store/
├── styles/
├── utils/
├── App.jsx
├── index.css
└── main.jsx
```

## Structure actuelle du projet

```text
src/
├── assets/
│   └── react.svg
├── components/
│   ├── common/
│   │   └── SectionHeading.jsx
│   ├── navigation/
│   │   ├── Navbar.jsx
│   │   └── SearchBar.jsx
│   └── product/
│       ├── ProductCard.jsx
│       └── ProductGrid.jsx
├── config/
│   └── appConfig.js
├── constants/
│   ├── productFilters.js
│   └── routes.js
├── contexts/
│   └── StorefrontContext.jsx
├── data/
│   └── mocks/
│       └── products.js
├── hooks/
│   └── useProducts.js
├── layouts/
│   └── MainLayout.jsx
├── lib/
│   └── productsRepository.js
├── pages/
│   ├── AboutPage.jsx
│   ├── CartPage.jsx
│   ├── ContactPage.jsx
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── NotFoundPage.jsx
│   ├── RegisterPage.jsx
│   └── WishlistPage.jsx
├── routes/
│   └── index.js
├── services/
│   ├── api/
│   │   └── productsApi.js
│   └── mappers/
│       └── productMapper.js
├── store/
│   └── storefrontStore.js
├── styles/
│   └── tokens.css
├── utils/
│   └── formatPrice.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Role des dossiers

### `assets/`

Contient les ressources statiques :

- images produits ;
- icones ;
- illustrations marketing ;
- logos ;
- fichiers media de presentation.

### `components/`

Contient les composants UI reutilisables, organises par domaine fonctionnel.

- `common/` : composants transversaux comme titres de section, boutons, cartes, loaders ;
- `navigation/` : navbar, recherche, navigation mobile, liens de compte ;
- `product/` : cartes produit, grilles, badges promo, galerie ;
- `cart/` : resume panier, lignes de commande, quantites ;
- `account/` : connexion, inscription, profil ;
- `checkout/` : recapitulatif et formulaires de commande.

### `config/`

Regroupe la configuration front-end :

- URLs d'API ;
- noms de marque ;
- options globales d'application ;
- variables de comportement non metier.

### `constants/`

Stocke les constantes stables :

- noms de routes ;
- filtres disponibles ;
- libelles partages ;
- enums UI.

### `contexts/`

Centralise les contextes React utilises pour partager un etat global simple :

- session utilisateur ;
- panier ;
- wishlist ;
- parametres storefront.

### `data/mocks/`

Heberge les donnees fictives de pratique. Cette couche permet :

- de construire les ecrans sans backend ;
- de valider les cas UX ;
- de preparer le remplacement progressif par de vraies APIs.

### `hooks/`

Contient la logique reutilisable liee au front :

- lecture des produits ;
- gestion des filtres ;
- synchronisation du panier ;
- etat de chargement ;
- erreurs ;
- interactions de recherche.

Exemple actuel : `useProducts.js` orchestre le chargement et expose `products`, `isLoading` et `error`.

### `layouts/`

Definit la structure commune des pages.

Exemple actuel :

- `MainLayout.jsx` rend la `Navbar`, puis un `<main>` avec `Outlet`.

Cette couche doit rester mince : elle compose la page, elle ne porte pas la logique metier.

### `lib/`

Contient les fonctions techniques ou passerelles de donnees qui ne sont ni des composants ni des hooks.

Exemple actuel :

- `productsRepository.js` sert de point d'entree pour recuperer les produits depuis les mocks ou une API.

### `pages/`

Chaque page represente un ecran relie a une route :

- accueil ;
- panier ;
- wishlist ;
- connexion ;
- inscription ;
- contact ;
- a propos ;
- 404.

Les pages orchestrent les hooks et composent les composants, sans contenir trop de logique bas niveau.

### `routes/`

Centralise la definition des routes de l'application, pour garder un point unique de navigation.

### `services/`

Prepare l'integration avec les donnees reelles.

- `api/` : appels HTTP ;
- `mappers/` : transformation des reponses backend vers un format stable pour l'UI.

### `store/`

Zone reservee a une evolution vers un etat global plus structure si le projet grandit.

### `styles/`

Contient les styles transversaux :

- tokens visuels ;
- themes ;
- surcharges globales ;
- futures couches utilitaires si necessaire.

### `utils/`

Fonctions pures et reutilisables :

- formatage de prix ;
- dates ;
- helpers de presentation ;
- validations simples.

## Organisation Tailwind CSS

Le projet adopte `Tailwind CSS` comme base principale de stylage utilitaire.

### Principes d'usage

- utiliser les classes utilitaires Tailwind dans les composants ;
- conserver `index.css` pour les imports globaux et le socle de styles ;
- conserver `styles/tokens.css` pour les variables de design communes ;
- limiter `App.css` aux cas transitoires ou le supprimer progressivement si `Tailwind` couvre le besoin ;
- garder les composants lisibles en factorisant les motifs repetitifs dans des composants UI.

### Repartition recommandee

- `src/index.css` : point d'entree global et import des tokens ;
- `src/styles/tokens.css` : couleurs, espacements, rayons, ombres, couches thematiques ;
- composants React : classes Tailwind au plus pres du markup ;
- `components/common/` : extraction des patterns repetes en composants presentiels.

### Regles pratiques

- privilegier les utilitaires Tailwind aux classes CSS ad hoc ;
- eviter les longues chaines de classes dupliquees dans plusieurs composants ;
- transformer les motifs repetes en composants reutilisables ;
- garder une convention visuelle stable pour les boutons, cartes, sections et formulaires.

## Flux de donnees recommande

### Flux de pratique

```text
data/mocks/ -> lib/ -> hooks/ -> pages/ -> components/
```

### Flux cible avec API

```text
services/api/ -> services/mappers/ -> lib/ -> hooks/ -> pages/ -> components/
```

## Flux d'une interaction utilisateur

```text
Utilisateur interagit avec une page
    ↓
La page compose les composants et declenche un hook
    ↓
Le hook appelle lib/ ou services/
    ↓
Les donnees sont chargees puis normalisees
    ↓
Le hook expose loading, error et data
    ↓
La page rend l'etat adequat
    ↓
Les composants affichent l'interface finale
```

## Regles d'architecture

- un composant UI n'appelle pas directement une API ;
- une page coordonne, un composant affiche ;
- un hook expose la logique et l'etat ;
- un mapper adapte les donnees backend ;
- les mocks et les APIs doivent fournir un format compatible ;
- la structure des dossiers doit suivre les domaines metier avant de suivre les styles techniques.

## Progression d'apprentissage integree au projet

Les apprentissages du dossier de reference s'appliquent ainsi :

1. commencer par les composants reutilisables dans `components/` ;
2. passer ensuite a l'etat local avec `useState` dans les cartes et formulaires ;
3. travailler les listes, filtres et tris dans `pages/` et `hooks/` ;
4. centraliser les chargements dans des hooks comme `useProducts` ;
5. partager les etats globaux via `contexts/` puis, si besoin, `store/` ;
6. consolider la navigation avec `routes/` et `layouts/` ;
7. uniformiser l'UI avec `Tailwind CSS` et les tokens.

## Avantages de cette architecture

- lisibilite immediate du projet ;
- evolution simple vers plus de pages et de modules ;
- isolation claire entre UI, logique et donnees ;
- compatibilite avec une integration backend progressive ;
- meilleure reutilisation des composants ;
- base solide pour generaliser Tailwind CSS sans detruire l'organisation.
