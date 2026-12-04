# Programme Instagram · 7 décembre 2026 → 4 avril 2027 (17 semaines)

| Jour | Type | Heure |
|---|---|---|
| Lundi | Carrousel (page d'accueil + conseils + page contact) | 18h30 |
| Mercredi | Réel (vidéo verticale) | 12h30 |
| Vendredi | Publication (carrousel de 2 pages : accueil + visuel) | 18h30 |
| Dimanche | Photo avec le logo | 10h00 |

## Où trouver quoi
- `calendrier.pdf` : la vue d'ensemble des 4 mois, et les vidéos à filmer.
- `calendrier.xlsx` : une ligne par publication, avec la légende à copier et une colonne « Publié ✓ ».
- `contenus/S01-…/` à `contenus/S17-…/` : un dossier par semaine, avec les images numérotées
  dans l'ordre de publication, et `legendes.txt` (légendes prêtes à copier + scénario du réel).
- `mes-photos/` et `mes-videos/` : où déposer vos photos et vos vidéos.

## Publier un carrousel
Dans Instagram : **+ → Publication**, appuyez sur l'icône « plusieurs images », sélectionnez
`01.jpg`, `02.jpg`, `03.jpg`… dans l'ordre, format carré, puis collez la légende.

## Modifier un texte
Tout le texte est dans `programme.js`. Après modification :
`node reseaux-sociaux/generer.js && node reseaux-sociaux/calendrier.js && python3 reseaux-sociaux/calendrier_xlsx.py`
(ou demandez simplement à Claude).
