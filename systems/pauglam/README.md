# Pauglam UI

Le design system Pauglam en React, TypeScript et Tailwind CSS v4. Codé à partir de la page « 04_DESIGN SYSTEM » du fichier Figma : 24 atoms, 37 blocs et 26 modules.

## Démarrer

```bash
npm install
npm run dev      # ouvre la documentation interactive
```

La documentation montre chaque composant en desktop et en mobile, avec son code et ses props.

## L'utiliser dans un site

```bash
# ici, une seule fois
npm run build

# dans le dossier du site (React 19)
npm install --install-links ../pauglam-ui
```

```tsx
import '@pauglam/ui/styles.css' // une fois, à la racine du site
import { Button, Price } from '@pauglam/ui'

export function Achat() {
  return (
    <>
      <Price amount={8} size="lg" />
      <Button leadingIcon="shop-bag">Ajouter au panier</Button>
    </>
  )
}
```

Avec Next.js, un fichier qui passe `onClick` ou `onChange` à un composant commence par `'use client'`.

## Organisation

| Dossier | Contenu |
|---|---|
| `tokens/tokens.json` | Les 156 variables Figma. La source des valeurs. |
| `src/styles/` | `tokens.css` (généré), `theme.css` (classes Tailwind), polices |
| `src/atoms/` | Boutons, champs simples, badges, icônes, mascotte |
| `src/blocs/` | Champs complets, cartes, lignes de liste |
| `src/modules/` | Zones de page : en-tête, panier, formulaires |
| `docs/` | La documentation. `docs/examples/` contient un fichier par composant. |
| `tests/` | Affichage et accessibilité de chaque exemple, comportements clés |

## Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | Documentation en local |
| `npm run build` | Librairie dans `dist/` |
| `npm run docs` | Documentation en une seule page, `docs-dist/index.html` |
| `npm test` | Tous les tests |
| `npm run tokens` | Régénère `tokens.css` après une modification de `tokens.json` |
| `npm run icons` | Ajoute les SVG déposés dans `src/assets/icons` |

## Règles

- Pas de couleur ni d'espacement en dur : toujours une classe issue des tokens (`bg-brand`, `gap-md`, `type-h2`).
- Un seul seuil d'écran, `desktop:`, à 1024 px.
- Le parent garde les valeurs de l'application (`value`, `onChange`). Le composant garde ce qui est purement visuel.
- Quand un composant Figma contredit les fondations, les fondations l'emportent. La page « Écarts avec Figma » liste chaque cas.

## Ajouter un composant

1. Créer le fichier dans `src/atoms`, `src/blocs` ou `src/modules`, avec un commentaire `/** ... */` sur le composant et sur chaque prop.
2. L'exporter dans `src/index.ts`.
3. Ajouter un fichier du même nom dans `docs/examples` et une ligne dans `docs/catalog.ts`.
4. Lancer `npm test`.
