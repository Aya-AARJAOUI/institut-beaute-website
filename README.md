# Maison Élya — site vitrine

Site vitrine responsive pour un institut de beauté fictif à Créteil. Le nom, l’adresse, les coordonnées, les horaires et les liens de contact sont des exemples clairement identifiés ; ils se modifient depuis `src/config.ts`.

## Stack

- React 19 + TypeScript
- Vite
- Lucide React pour les icônes
- CSS responsive avec animations discrètes et prise en compte de `prefers-reduced-motion`

## Installation et lancement

Prérequis : Node.js 20 ou supérieur et npm.

```bash
npm install
npm run dev
```

Vite affiche l’adresse locale du site (par défaut `http://localhost:5173`). Pour compiler et tester la version de production :

```bash
npm run build
npm run preview
```

## Personnalisation avant publication

1. Remplacer les informations fictives dans `src/config.ts` : nom, ville, adresse, téléphone, WhatsApp, e-mail, horaires et réseaux sociaux.
2. Modifier prestations et prix dans `src/App.tsx` (tableaux `services` et `prices`). Les avis et témoignages sont des exemples à remplacer par des avis réels publiés avec l’accord des clientes.
3. Remplacer les photographies externes de démonstration par les photos autorisées de l’institut. La photo d’accueil générée pour ce projet est dans `public/images/hero-spa.jpg`.
4. Compléter les mentions légales et la politique de confidentialité avec les informations juridiques réelles de l’entreprise.

## Formulaire

Le formulaire effectue une validation HTML native, puis prépare un e-mail avec les informations saisies via le client de messagerie de la visiteuse (`mailto:`). Pour une réception sans application e-mail, connecter un service d’envoi de formulaires ou une API serveur avant la mise en production. Le lien WhatsApp et le lien téléphonique utilisent les coordonnées centralisées dans `src/config.ts`.

## Déploiement

Le projet peut être déployé sur Vercel, Netlify, GitHub Pages ou tout hébergeur statique compatible Vite. Commande de build : `npm run build`. Dossier à publier : `dist/`.

### GitHub Pages

Le workflow `.github/workflows/deploy.yml` compile l’application avec le chemin de base du dépôt puis publie `dist/` automatiquement à chaque mise à jour de `main`. Dans **Settings → Pages**, sélectionnez **GitHub Actions** comme source de publication (et non `Deploy from a branch`). L’adresse de ce dépôt est `https://aya-aarjaoui.github.io/institut-beaute-website/`. Pour un autre nom de dépôt, adaptez `VITE_BASE_PATH` dans le workflow.

Pour les autres hébergeurs, vérifiez le routage SPA, configurez un nom de domaine et HTTPS, et remplacez les coordonnées fictives avant lancement.
