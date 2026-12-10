# Maison Élya — site vitrine

Site vitrine responsive, réalisé uniquement en **HTML, CSS et JavaScript natifs** pour un institut de beauté fictif à Créteil. Aucun framework, compilateur ou gestionnaire de paquets n’est nécessaire.

## Fichiers

- `index.html` : contenu et structure des sections.
- `styles.css` : identité visuelle, mise en page responsive et animations.
- `script.js` : menu mobile, tarifs interactifs, animations au défilement et formulaire.
- `config.js` : coordonnées, horaires, liens et informations à remplacer.
- `images/hero-spa.jpg` : image locale de la bannière d’accueil.

## Lancer le site en local

Ouvrez `index.html` dans un navigateur, ou lancez un serveur statique depuis le dossier du projet :

```bash
python3 -m http.server 8000
```

Puis ouvrez `http://localhost:8000`.

## Personnalisation avant publication

1. Remplacez les coordonnées fictives dans `config.js` : nom, ville, adresse, téléphone, WhatsApp, e-mail, horaires, carte et réseaux sociaux.
2. Modifiez les prestations et prix dans le tableau `priceCategories` de `script.js`.
3. Remplacez les avis d’exemple et les photos externes par des contenus autorisés de l’institut.
4. Complétez les mentions légales et la politique de confidentialité dans le pied de page.

Le formulaire applique la validation du navigateur et ouvre le logiciel de messagerie de la cliente avec un e-mail prérempli (`mailto:`). Pour recevoir les demandes sans dépendre de ce logiciel, il faudra le relier à un service de formulaire ou à une API.

## Publication sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` copie les fichiers statiques dans `dist/` et les déploie automatiquement à chaque mise à jour de `main`. Dans les paramètres du dépôt, choisissez **Settings → Pages → Build and deployment → Source → GitHub Actions**.

Site publié : <https://aya-aarjaoui.github.io/institut-beaute-website/>.
