# Dependances du projet `e-commerce.mg`

## Objectif

Ce fichier liste les dependances du projet, leur role, et les commandes utiles pour les installer ou les maintenir.

## Dependances runtime

### `react`

- role : bibliotheque principale pour construire l'interface utilisateur ;
- usage : composants, hooks, rendu declaratif.

### `react-dom`

- role : rendu React dans le DOM navigateur ;
- usage : point d'entree de l'application.

### `react-router-dom`

- role : gestion des routes cote client ;
- usage : `NavLink`, `Outlet`, organisation multi-pages.

### `lucide-react`

- role : bibliotheque d'icones React basee sur des SVG optimises ;
- usage : icones UI comme utilisateur, panier, recherche, navigation ;
- avantage : tree-shaking, bonne lisibilite, API simple.

## Dependances de developpement

### `vite`

- role : serveur de developpement et outil de build ;
- usage : lancement local rapide et production build.

### `@vitejs/plugin-react`

- role : integration React pour Vite ;
- usage : support JSX, Fast Refresh et outillage React.

### `tailwindcss`

- role : systeme de classes utilitaires CSS ;
- usage : stylage rapide et coherent des composants.

### `eslint`

- role : analyse statique du code ;
- usage : detecter des problemes de qualite et de coherence.

### `@eslint/js`

- role : base de configuration ESLint pour JavaScript moderne ;
- usage : regles de base du linting.

### `eslint-plugin-react-hooks`

- role : validation des bonnes pratiques sur les hooks React ;
- usage : dependances des hooks, regles `useEffect`, etc.

### `eslint-plugin-react-refresh`

- role : regles liees a React Fast Refresh ;
- usage : securiser les exports et le comportement du hot reload.

### `globals`

- role : declarations de variables globales d'environnement ;
- usage : support de configuration ESLint.

### `babel-plugin-react-compiler`

- role : support du compilateur React dans l'ecosysteme du projet ;
- usage : optimisation et compatibilite avec l'outillage configure.

### `@types/react`

- role : types TypeScript pour React ;
- usage : utile meme dans un projet JS selon certains outils et dependances.

### `@types/react-dom`

- role : types TypeScript pour React DOM ;
- usage : support outillage et ecosysteme.

## Scripts du projet

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Installer une nouvelle dependance

Pour une dependance runtime :

```bash
npm install nom-du-package
```

Pour une dependance de developpement :

```bash
npm install -D nom-du-package
```

## Dependances actuellement declarees

### `dependencies`

```json
{
  "lucide-react": "^1.24.0",
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.12.0"
}
```

### `devDependencies`

```json
{
  "@eslint/js": "^9.39.1",
  "@types/react": "^19.2.5",
  "@types/react-dom": "^19.2.3",
  "@vitejs/plugin-react": "^5.1.1",
  "babel-plugin-react-compiler": "^1.0.0",
  "eslint": "^9.39.1",
  "eslint-plugin-react-hooks": "^7.0.1",
  "eslint-plugin-react-refresh": "^0.4.24",
  "globals": "^16.5.0",
  "tailwindcss": "^4.3.2",
  "vite": "^7.2.4"
}
```

## Recommandation d'usage

- garder `lucide-react` pour les icones UI principales ;
- reserver un autre pack seulement si un besoin de logos de marques apparait ;
- mettre a jour ce fichier a chaque ajout ou suppression de dependance.
