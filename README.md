# Plateforme de livraison de design systems

Un espace par client : aperçus, code React et HTML, tokens, téléchargement complet. Site statique, sans compte ni base de données.

```bash
npm install
npm run dev      # prépare les design systems puis ouvre le site en local
npm run build    # crée le site dans dist/
npm test
```

## Deux vues, deux liens

- `#client-pauglam` : le client voit les composants, les valide ou demande un changement, puis copie son retour.
- `#pauglam` : le développeur a en plus l'installation, les props et le code source.

La vue client simplifie la lecture, elle ne cache rien : toute personne qui a le lien peut passer en vue développeur.

## Ajouter un design system

Un dossier par client dans `systems/`. Son nom sert d'adresse : minuscules et chiffres seulement.

1. **Le designer** crée `systems/<client>/system.json` (partir de celui de Pauglam) et y ajoute une ligne par composant :

   ```json
   { "name": "Button", "level": "Atoms", "node": "6687:21350", "image": "Button.png" }
   ```

   `node` est l'identifiant Figma, visible à la fin du lien (`node-id=6687-21350`). `image` est un export posé dans `systems/<client>/design/`. Le composant s'affiche déjà, avec la mention « Design prêt, code à venir ».

2. **Le développeur** ajoute deux fichiers du même nom, et le composant passe à « Prêt » :
   - `src/atoms/Button.tsx` : le composant. Le dossier porte le nom du `level`, en minuscules.
   - `docs/examples/Button.tsx` : ses exemples, chacun précédé de `/** Titre */`.

3. Lancer `npm install`, puis `npm run build`.

Pages de règles (facultatif) : la liste `guide` de `system.json` ajoute des pages au menu (cartes, couleurs, tableaux, images posées dans `design/`). Voir `systems/nekketsu/system.json`.

Réglages facultatifs d'un composant : `wide` (occupe toute la largeur), `bleed` (sans marge), `minHeight` (place pour un menu ou une fenêtre), `notes` (conseils).

Le paquet du design system doit avoir un script `npm run build` qui crée `dist/`, comme celui de Pauglam.

## Mettre en ligne sur Vercel

Envoyer ce dossier sur GitHub, l'importer dans Vercel et garder les réglages proposés : Vite, `npm run build`, dossier `dist`. Chaque envoi sur GitHub met le site à jour.

Sans protection, un site Vercel est public. Avant de livrer un client confidentiel, activer un mot de passe ou créer un projet séparé.

## Fichiers

| Fichier | Rôle |
|---|---|
| `scripts/read-system.mjs` | Lit un dossier `systems/` : exemples, tokens, sources, statut |
| `scripts/build.mjs` | Crée les aperçus, le HTML, le ZIP et le paquet npm |
| `preview/` | La page affichée dans chaque aperçu |
| `src/` | L'interface |
