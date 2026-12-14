---
name: resume-culte
description: Produire le résumé d'un culte de l'église MPVAE Chapelle de Genève (page web, HTML autonome et PDF) avec le style, le logo et le lien Facebook validés. À utiliser quand l'utilisateur envoie un résumé de culte/prédication à mettre en forme.
---

# Résumé de culte – MPVAE Chapelle de Genève

Langue : français. Le texte de l'utilisateur est repris fidèlement, sans rien ajouter ni reformuler.

## Modèle validé
`assets/modele-culte.html` est le résumé du culte du 13/12/2026 « Dieu est sérieux » (même style que celui du 29/11/2026), approuvé par l'utilisateur (« J'aime bcp »). Il garde ce style : en-tête bleu nuit et or avec le logo, points numérotés, phrases clés en encadré doré, déclaration finale en bloc sombre, encadré « Suivez la page de notre église » (Facebook), thème clair/sombre automatique.

Éléments fixes à conserver : logo (déjà intégré en base64 dans l'en-tête, fichier seul : `assets/logo-mpvae.png`, fond transparent), polices Cormorant Garamond + Inter, lien Facebook `https://www.facebook.com/share/19i7iUkua2/`, pied de page.

## À changer à chaque culte
- `<title>` et titre de l'en-tête (thème), date, texte de base, orateur
- les sections `<section class="point">` (une par point du message, numérotées dans l'ordre réel), avec les classes `key` (phrase clé), `say` (citation), `ask` (question posée), `ul.give` (liste d'étiquettes) selon le contenu
- le bloc `.conclusion` (déclaration finale) ; si le message n'en a pas, le retirer
- le pied de page (date)
- la photo de l'orateur : le modèle l'affiche en filigrane plein page (`.wm`, fixe donc répété sur chaque page du PDF, `mix-blend-mode:multiply` en clair, `screen` en sombre, opacité ~0,2, fondu radial). Retouche (PIL) : recadrage 4:5 du buste, duotone marine/or crème + 15 % de couleur d'origine, JPEG ~60 Ko en base64. `assets/photo-orateur-filigrane.jpg` = exemple. Changer la photo seulement si l'utilisateur en fournit une ; sinon retirer le bloc `.wm`. Ne pas nommer la personne d'après son visage : l'orateur vient du texte envoyé.
Ne pas inventer de points : si le texte est court, il y a moins de sections.

## Livrables (les trois, dans l'ordre)
1. Page : copier le modèle dans le scratchpad, adapter, publier avec l'outil Artifact (fichier sans doctype/head/body, c'est le format artifact).
2. HTML autonome : préfixer `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, insérer `</head><body>` après `</style>`, terminer par `</body></html>`.
3. PDF A4 : `NODE_PATH=$(npm root -g) node assets/mkpdf.js <html absolu> <pdf absolu>` (Playwright/Chromium déjà installé). Vérifier le nombre de pages et que le pied de page ne reste pas seul sur la dernière page (ajuster les paddings d'impression dans mkpdf.js).
Envoyer le PDF et le HTML avec SendUserFile ; rappeler que la page artifact est privée tant qu'elle n'est pas partagée.
