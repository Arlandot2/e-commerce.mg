# Cahier des charges - `e-commerce.mg`

## 1. Contexte

`e-commerce.mg` est un projet front-end en `React` destine a construire une boutique en ligne moderne, pedagogique et evolutive.

Le projet a deux finalites :

- produire une base e-commerce exploitable ;
- servir de support d'apprentissage progressif pour React, l'organisation de code et l'usage de `Tailwind CSS`.

## 2. Vision du projet

Le site doit permettre a un visiteur de :

- decouvrir la marque ;
- parcourir un catalogue clair ;
- rechercher et filtrer des produits ;
- consulter les details d'un article ;
- gerer une wishlist ;
- gerer un panier ;
- creer un compte ;
- se connecter ;
- preparer un parcours de commande complet.

## 3. Objectifs generaux

- construire une interface e-commerce complete et responsive ;
- appliquer une structure de projet commune, lisible et scalable ;
- utiliser `Tailwind CSS` comme systeme principal de stylage ;
- separer clairement UI, logique, donnees et configuration ;
- preparer le projet a une future integration backend.

## 4. Objectifs specifiques

- aligner le projet sur l'architecture definie dans `docs/ARCHITECTURE.md` ;
- organiser le code par domaines fonctionnels et responsabilites ;
- consolider la navigation avec `layouts/` et `routes/` ;
- generaliser les composants reutilisables dans `components/` ;
- centraliser les flux de donnees avec `hooks/`, `lib/` et `services/` ;
- standardiser les styles autour de `Tailwind CSS` et des tokens visuels ;
- garder une progression pedagogique simple pour l'apprentissage.

## 5. Public cible

- visiteurs souhaitant consulter une boutique en ligne ;
- clients finaux voulant acheter des produits ;
- developpeurs juniors ou intermediaires qui apprennent React sur un cas concret ;
- futurs contributeurs qui auront besoin d'une structure claire.

## 6. Perimetre fonctionnel global

La version cible doit couvrir :

- accueil ;
- navigation principale ;
- catalogue produit ;
- recherche ;
- filtres et tri ;
- fiche produit ;
- wishlist ;
- panier ;
- connexion ;
- inscription ;
- espace client ;
- checkout ;
- confirmation de commande ;
- pages d'information ;
- page `404`.

## 7. Exigences structurelles

Le projet doit suivre la structure commune suivante :

```text
src/
├── assets/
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

Cette structure doit devenir la reference commune du projet, meme si certains sous-dossiers sont encore vides.

## 8. Etat actuel pris en compte

Le projet contient deja notamment :

- `components/common/`, `components/navigation/`, `components/product/` ;
- `config/appConfig.js` ;
- `constants/productFilters.js` et `constants/routes.js` ;
- `contexts/StorefrontContext.jsx` ;
- `data/mocks/products.js` ;
- `hooks/useProducts.js` ;
- `layouts/MainLayout.jsx` ;
- `lib/productsRepository.js` ;
- `services/api/productsApi.js` ;
- `services/mappers/productMapper.js` ;
- `store/storefrontStore.js` ;
- `styles/tokens.css`.

La documentation doit donc guider l'evolution sans nier la structure deja en place.

## 9. Exigences Tailwind CSS

Le projet doit utiliser `Tailwind CSS` comme base principale de stylage.

### Attendus

- usage des utilitaires directement dans les composants React ;
- conservation de `src/index.css` comme point d'entree global ;
- maintien de `src/styles/tokens.css` pour les variables visuelles partagees ;
- reduction progressive des styles disperses dans `App.css` ;
- harmonisation des composants autour de patterns visuels communs.

### Bonnes pratiques

- privilegier les classes utilitaires a des classes CSS locales inutiles ;
- extraire les motifs repetitifs dans des composants reutilisables ;
- garder les combinaisons Tailwind lisibles ;
- centraliser les couleurs et rythmes visuels dans les tokens.

## 10. Pages a prevoir

Le site doit inclure au minimum :

- `HomePage` ;
- `CatalogPage` ou equivalent catalogue ;
- `ProductDetailPage` ;
- `WishlistPage` ;
- `CartPage` ;
- `LoginPage` ;
- `RegisterPage` ;
- `ProfilePage` ;
- `CheckoutPage` ;
- `OrderConfirmationPage` ;
- `ContactPage` ;
- `AboutPage` ;
- `NotFoundPage`.

Certaines pages existent deja, d'autres restent a implementer.

## 11. Fonctionnalites front-end attendues

### Navigation

- menu principal lisible ;
- liens actifs visibles ;
- structure commune via `MainLayout` ;
- compatibilite desktop et mobile ;
- centralisation des routes dans `routes/`.

### Recherche

- champ de recherche accessible dans le header ;
- recherche par mot-cle ;
- affichage d'un etat vide si aucun resultat ;
- futur support du debounce ou de l'auto-completion.

### Catalogue

- grille de produits ;
- cartes produit reutilisables ;
- tri ;
- filtres ;
- chargement depuis mocks puis API plus tard.

### Fiche produit

- galerie ou image principale ;
- titre, prix, description ;
- disponibilite ;
- ajout au panier ;
- ajout aux favoris ;
- recommandations ou produits similaires a terme.

### Wishlist

- ajout et suppression ;
- compteur dans la navigation ;
- stockage local ou via contexte ;
- preparation d'une synchronisation future.

### Panier

- ajout ;
- suppression ;
- variation de quantites ;
- sous-total ;
- recapitulatif avant checkout.

### Authentification

- formulaire de connexion ;
- formulaire d'inscription ;
- validation des champs ;
- base extensible vers une authentification reelle.

### Checkout

- recapitulatif du panier ;
- informations client ;
- adresse de livraison ;
- mode de paiement ;
- confirmation finale.

## 12. Exigences de donnees

Le projet doit pouvoir fonctionner avec deux sources :

- `data/mocks/` pour la phase de pratique ;
- `services/api/` pour la phase d'integration reelle.

Les transformations de donnees doivent passer par `services/mappers/` pour garder une interface stable cote composants.

Flux de pratique :

```text
data/mocks/ -> lib/ -> hooks/ -> pages/ -> components/
```

Flux cible :

```text
services/api/ -> services/mappers/ -> lib/ -> hooks/ -> pages/ -> components/
```

## 13. Exigences pedagogiques

Les apprentissages externes doivent se traduire dans le projet par une progression concrete :

1. maitriser les composants et les props ;
2. gerer l'etat local avec `useState` ;
3. afficher des listes, filtres et tris ;
4. extraire la logique avec des hooks metier ;
5. partager l'etat avec `contexts/` ;
6. consolider une navigation multi-pages ;
7. appliquer `Tailwind CSS` de facon coherente sur tout le front.

Le projet doit rester suffisamment simple pour servir de support d'apprentissage, meme quand il gagne en modularite.

## 14. Exigences UX/UI

- interface moderne ;
- hierarchie visuelle claire ;
- navigation evidente ;
- feedback utilisateur lisible ;
- lisibilite forte sur mobile ;
- composants visuellement coherents ;
- experience fluide du catalogue au panier.

## 15. Exigences responsive

- header adaptable ;
- navigation mobile lisible ;
- grilles qui se reconfigurent selon la largeur ;
- formulaires confortables sur mobile ;
- sections marketing qui restent lisibles sur petits ecrans.

## 16. Exigences techniques

- utiliser `React` ;
- utiliser `React Router` ;
- utiliser `Tailwind CSS` ;
- garder des composants petits et reutilisables ;
- centraliser les donnees et la logique metier ;
- respecter `ESLint` ;
- maintenir une separation claire entre presentation, logique et donnees.

## 17. Exigences non fonctionnelles

- code maintenable ;
- architecture comprehensible rapidement ;
- bonne reutilisabilite ;
- base compatible avec un backend futur ;
- performances correctes sur les ecrans standards ;
- accessibilite minimum correcte ;
- documentation a jour.

## 18. Composants prioritaires

- `Navbar`
- `SearchBar`
- `SectionHeading`
- `ProductCard`
- `ProductGrid`
- `WishlistButton`
- `CartButton`
- `AccountActions`
- `FilterSidebar`
- `SortBar`
- `CartSummary`
- `CheckoutForm`
- `Footer`

## 19. Livrables attendus

- une architecture documentee et appliquee ;
- un cahier des charges a jour ;
- une base React structuree ;
- une UI coherente avec `Tailwind CSS` ;
- des pages principales du parcours client ;
- des composants reutilisables ;
- des donnees mockees exploitables ;
- une base prete a evoluer vers des APIs.

## 20. Priorites de realisation

1. stabiliser l'architecture commune ;
2. harmoniser les styles avec `Tailwind CSS` ;
3. consolider le layout principal et la navigation ;
4. finaliser le catalogue, la wishlist et le panier ;
5. brancher proprement les hooks sur les sources de donnees ;
6. preparer les pages de compte et de checkout ;
7. ouvrir la voie a une integration backend.

## 21. Criteres de validation

Le projet sera considere conforme si :

- la structure du code suit l'architecture de reference ;
- `Tailwind CSS` est utilise comme base principale de stylage ;
- les routes principales sont identifiees et structurees ;
- le layout commun est en place ;
- les composants sont separables et reutilisables ;
- les donnees peuvent venir des mocks sans casser l'UI ;
- la documentation explique clairement comment evoluer le projet.

## 22. Evolutions futures

- detail produit complet ;
- espace client ;
- commandes ;
- checkout avance ;
- authentification reelle ;
- store global plus riche si necessaire ;
- branchement API ;
- dashboard d'administration ;
- systeme de promotions ;
- notifications et suivi de commande.
