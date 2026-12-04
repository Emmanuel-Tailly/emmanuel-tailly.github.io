# Portfolio - Emmanuel Tailly

Portfolio professionnel d'Emmanuel Tailly, étudiant en BUT Réseaux et Télécommunications (spécialisation cybersécurité) à l'IUT d'Auxerre.
Site statique en HTML, CSS et JavaScript, sans framework ni étape de compilation, hébergé gratuitement sur GitHub Pages.

## Organisation des fichiers

```
index.html                 Page principale (accueil, profil, compétences, projets, formations, CV, contact)
projet.html                Fiche détaillée d'un projet (projet.html?id=identifiant)
assets/js/content.js       TOUT LE CONTENU DU SITE : c'est le seul fichier à modifier au quotidien
assets/js/main.js          Affichage du contenu (pas besoin d'y toucher)
assets/css/style.css       Mise en forme ; couleurs et polices en haut du fichier
assets/img/                Favicon, image d'aperçu, illustration de l'accueil
assets/docs/               Dossiers techniques des projets (PDF)
assets/cv/                 Les deux CV en PDF
assets/fonts/              Police Inter (licence OFL)
cv-src/                    Sources HTML des CV, pour les régénérer en PDF
```

## Mettre le site en ligne (première fois)

1. Créer un compte sur https://github.com (identifiant conseillé : simple et professionnel, par exemple `emmanuel-tailly`).
2. Cliquer sur **New repository**. Nom du dépôt : exactement `IDENTIFIANT.github.io` (remplacer IDENTIFIANT par le vôtre). Visibilité : **Public**. Valider avec **Create repository**.
3. Sur la page du dépôt vide, cliquer sur **uploading an existing file**.
4. Décompresser l'archive du site sur l'ordinateur, ouvrir le dossier, sélectionner **tout son contenu** (pas le dossier lui-même) et le glisser dans la page. Valider avec **Commit changes**.
5. Aller dans **Settings > Pages**. Dans **Source**, choisir **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
6. Attendre une à deux minutes : le site est en ligne à l'adresse `https://IDENTIFIANT.github.io/`.

Ensuite, remplacer `VOTRE-IDENTIFIANT` par votre identifiant dans `index.html`, `robots.txt` et `sitemap.xml` (balises de référencement et d'aperçu LinkedIn), et renseigner `github` dans `assets/js/content.js`.

## Modifier le contenu

Tout se trouve dans `assets/js/content.js`. Sur GitHub, ouvrir le fichier, cliquer sur l'icône crayon, modifier, puis **Commit changes**. Le site se met à jour en une à deux minutes.

- **Disponibilité** : liste `disponibilite`. Mettre `etat: "indisponible"` pour un point gris, ou supprimer la ligne.
- **Ajouter un projet** : copier un bloc de la liste `projets`, changer son `id` (sans espace ni accent) et son contenu. Les champs vides (`""` ou `[]`) ne s'affichent pas.
- **Dossier technique** : déposer le PDF dans `assets/docs/`, puis indiquer son chemin dans le champ `dossier` du projet. Ne jamais publier un rapport contenant des mots de passe ou des flags.
- **Ordre des cartes** : l'ordre de la liste `projets` est l'ordre d'affichage ; la deuxième carte est la plus large.
- **Certification obtenue** : changer `type` et ajouter le lien de vérification (par exemple Credly) dans `lien`. N'utiliser le type « Certification » qu'avec un justificatif officiel.
- **Mettre à jour un CV** : remplacer le PDF dans `assets/cv/` en gardant le même nom de fichier.

## Activer le formulaire de contact (facultatif)

Sans configuration, la section Contact propose un bouton qui ouvre la messagerie. Pour un vrai formulaire :

1. Créer un compte gratuit sur https://formspree.io et un nouveau formulaire.
2. Copier son adresse (de la forme `https://formspree.io/f/xxxxxxx`).
3. La coller dans `contact.formulaire` dans `assets/js/content.js`.

Aucune clé secrète n'est nécessaire, et aucune ne doit être ajoutée au dépôt : il est public.

## Tester en local

Ouvrir un terminal dans le dossier du site, puis :

```
python3 -m http.server 8000
```

et aller sur http://localhost:8000.

## Régénérer les CV en PDF

Modifier `cv-src/cv-stage.html` ou `cv-src/cv-alternance.html`, les ouvrir dans Chrome, puis **Imprimer > Enregistrer au format PDF** (format A4, marges : aucune, en-têtes et pieds de page désactivés). Enregistrer dans `assets/cv/` sous le même nom.

## Confidentialité

Le dépôt est public : ne jamais y ajouter de mot de passe, de clé d'API, de flag de challenge ni de capture montrant des identifiants.
