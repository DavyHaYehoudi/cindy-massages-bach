# Site Cindy Pantoustier — HTML / CSS / JS natif

## 1. Structure

```
cindy-pantoustier/
├── firebase.json            → configuration d'hébergement Firebase
└── public/                  → TOUT le site (c'est ce dossier qui est mis en ligne)
    ├── index.html           → Accueil
    ├── massages.html
    ├── fleurs-de-bach.html
    ├── art-du-soin.html
    ├── reserver.html        → Calendly + formulaire EmailJS
    ├── mentions-legales.html
    ├── 404.html
    ├── css/style.css        → toute la charte (couleurs en haut du fichier)
    ├── js/main.js           → menu mobile, vidéo, apparitions douces
    ├── js/contact.js        → envoi du formulaire via EmailJS
    └── assets/              → médias à déposer (voir ci-dessous)
```

## 2. Médias à déposer (respecter exactement les noms)

| Dossier | Fichiers |
|---|---|
| `assets/video/` | `video-accueil.mp4` (renommer « vidéo-accueil.mp4 » **sans accent**) |
| `assets/img/accueil/` | `video-poster.jpg`, `accueil-massages.jpg`, `page-accueil-vers-plus-serenite.jpg`, `page-accueil-art-du-soin.jpg` |
| `assets/img/massages/` | `page-massage-ouverture.jpg`, `massage-signature.jpg`, `photo-rituelvisage.jpg`, `rituel-dos-nuque.jpg` |
| `assets/img/fleurs-de-bach/` | `bandeau-fleurs.jpg`, `photo-flacon.jpg` |
| `assets/img/art-du-soin/` | `photo-artdusoin-premiere.jpg`, `photo-artdusoin-deux.jpg` |
| `assets/favicon/` | `favicon-16x16.png` (déjà en place) |

**Important :**
- La vidéo d'accueil s'affiche en bandeau horizontal pleine largeur. La vidéo actuelle étant filmée à la verticale, seule sa partie centrale est visible : une vidéo tournée **à l'horizontale** donnera un meilleur rendu. Le cadrage se règle avec `--hero-focus` en haut de `style.css`.
- Compresse les photos avant la mise en ligne, par exemple avec https://squoosh.app : 1920 px de large au maximum, qualité 75-80, idéalement moins de 300 Ko chacune.

### Vidéo (pour qu'elle démarre vite)
⚠ La vidéo doit être encodée en **H.264** : les vidéos de téléphone en HEVC/H.265 ne s'affichent pas dans Chrome ni dans Edge.
La version actuelle (`assets/video/video-accueil.mp4`, 2 Mo) est déjà convertie.

Avec ffmpeg :
```bash
# Vidéo web optimisée, sans son, démarrage rapide
ffmpeg -i video-source.mp4 -an -vf "scale=1920:-2" -c:v libx264 -preset veryfast -crf 26 -movflags +faststart video-accueil.mp4
# Image affichée avant le chargement (1re image de la vidéo)
ffmpeg -i video-accueil.mp4 -frames:v 1 -q:v 3 video-poster.jpg
# (Facultatif) version verticale pour mobile
ffmpeg -i video-source.mp4 -an -vf "crop=ih*9/16:ih,scale=720:-2" -c:v libx264 -preset veryfast -crf 27 -movflags +faststart video-accueil-mobile.mp4
```
Pour utiliser la version mobile, ajoute `data-src-mobile="assets/video/video-accueil-mobile.mp4"` sur la balise `<video>` de `index.html`.
Pour ajuster le cadrage, modifie `--hero-focus` en haut de `style.css` (par ex. `50% 30%`).

## 3. Lancer en local (VS Code)
1. Ouvre le dossier `cindy-pantoustier` dans VS Code.
2. Installe l'extension **Live Server** (Ritwick Dey).
3. Clic droit sur `public/index.html`, puis **Open with Live Server**.

## 4. EmailJS
Les clés sont déjà renseignées dans `js/contact.js`. Dans le tableau de bord EmailJS, configure le modèle `template_3z1d1cg` :
- **Subject** : `Nouveau message de {{firstname}} {{name}}`
- **Content** :
  ```
  Nom : {{name}}
  Prénom : {{firstname}}
  E-mail : {{email}}
  Téléphone : {{tel}}

  {{message}}
  ```
- **Reply To** : `{{reply_to}}` (pour répondre directement à la personne)
- **To Email** : l'adresse professionnelle de Cindy

Sécurité conseillée : dans *Account → Security*, limite l'utilisation aux domaines du site (localhost pendant les tests, puis le domaine Firebase et le domaine final).
Anti-spam en place : champ piège invisible, délai minimal avant envoi, blocage des navigateurs automatisés et une limite d'un envoi toutes les 10 secondes.

## Mise à jour du CSS ou du JS
Après toute modification de `style.css`, `main.js` ou `contact.js`, augmente le numéro `?v=4` (→ `?v=5`…) dans les balises `<link>` et `<script>` des pages, pour que les visiteurs reçoivent la nouvelle version.

## 5. Calendly
L'adresse utilisée est `https://calendly.com/cindypantoustier`. Pour ouvrir directement l'unique prestation, remplace-la dans `reserver.html` par le lien de l'événement (par ex. `https://calendly.com/cindypantoustier/nom-du-rdv`).
Les couleurs (blanc / brun) sont transmises à Calendly, mais leur prise en compte dépend de l'offre Calendly souscrite.

## 6. Mise en ligne sur Firebase
```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # choisir le projet ; dossier public : "public" ; SPA : Non ; ne PAS écraser index.html
firebase deploy
```
`firebase.json` active les URL sans `.html` (`/massages`) et la mise en cache des médias.

## 7. À compléter avant la mise en ligne
- `mentions-legales.html` : vérifier l'adresse contact@cindy-naturopathe.com.
- `fleurs-de-bach.html` : la durée et le tarif (1 h 15 / 60 €) viennent de la maquette et doivent être confirmés par Cindy.
- RGPD : les polices proviennent de Google Fonts. Pour une conformité maximale, on peut les héberger localement (https://gwfh.mranftl.com).
