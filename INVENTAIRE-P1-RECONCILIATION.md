# P1 — Inventaire de réconciliation pour l’issue #4

**État du 12 décembre 2026.** Base publique auditée : `main` à `4eca002b7f8a120d3459dc702d8eaacf9f576163`. L’inventaire de cette base est disponible ci-dessous. La concordance avec Work reste à établir sur les sources du 11 décembre.

## Sources et différences établies

| Source | Résultat |
| --- | --- |
| [PR #1](https://github.com/iaoupasia/site/pull/1) | Intégrée (`83d9470`). 11 fichiers. Catalogue, offres professionnelles, présélections, simulation 3D, studio et clip public. |
| [PR #2](https://github.com/iaoupasia/site/pull/2) | Intégrée (`0273c6a`). 15 fichiers. Fonctions Cloudflare, Stripe verrouillé, rétractation, D1 et tests. |
| [PR #3](https://github.com/iaoupasia/site/pull/3) | Intégrée (`9f5dc42`). 10 fichiers. Trois fiches consultables, trois SKU autorisés par le code de paiement et garde-fous du checkout. |
| Quatre branches de travail distantes | Toutes ancêtres de `main` au moment de l’audit. Aucun commit supplémentaire sur ces branches. |
| Branche Work `p1-version-privee` | Non retrouvée dans l’espace Cloud de cette reprise ni dans les références distantes. |
| Aperçu Netlify du 11 décembre | Accès réservé aux comptes invités. Le dépôt ne permet pas de reconstituer à lui seul l’arborescence ou le journal de tests privés. |

## Pages et surfaces publiques

| Page HTML suivie par Git | Surface observée |
| --- | --- |
| `index.html` | Accueil et navigation historiques, 16 sections identifiées, quatre dialogues légaux et six formulaires avec ID |
| `catalogue.html` | Six familles, trois figurines, cinq offres pro, retrait et livraison |
| `boutique-preparation.html` | Quatre produits 3D et simulateur de remise sans collecte ni paiement |
| `boutique-test.html` | Trois liens Stripe TEST, page `noindex` |
| `boutique-achat.html` | Fiche paramétrée par trois SKU, demande par e-mail en phase de préparation |
| `studio-multimedia.html` | Clip « Pourquoi toi ? », prestations audiovisuelles, chaîne YouTube |
| `retractation.html` | Formulaire et état serveur, contact par e-mail quand le service est indisponible |
| `commande-confirmee.html` | Page de retour de Stripe, état du règlement à confirmer par l’atelier |

Les huit fichiers HTML sont complétés par cinq fonctions sous `functions/api/` (`catalogue-state`, `checkout`, `health`, `retractation`, `stripe-webhook`), le schéma D1, le module HTTP partagé, les scripts de présélection et de build, les deux workflows et les fichiers de configuration. L’inventaire horodaté des 32 fichiers se trouve dans [l’arborescence Git](https://github.com/iaoupasia/site/tree/4eca002b7f8a120d3459dc702d8eaacf9f576163).

Les 16 sections de l’accueil sont RED DROP, Trust Challenge, Creative Lab, Trust Lab, IAcoins, Lab 3D, Pros, À venir, Quiz, Avent, Père Noël, Arnaques, Rejoindre, Accompagnement, Confiance et Histoire. Les dialogues sont Mentions légales, Confidentialité, Règlement et Charte. Formulaires identifiés : `f-creative`, `f-trust`, `f-boutique`, `f-pro`, `f-noel` et `f-rejoindre`. La liste exacte des 16 pages Work demeure non retrouvée.

## Six familles et dix présélections dans le catalogue public

| Famille | Offre et prix public | Paramètre `offre` | Bouton ou destination |
| --- | --- | --- | --- |
| Voix | Voix off sur brief, devis | `voix` | Devis voix → `f-creative` |
| Vidéo | Vidéo personnalisée, devis | `video` | Préparer une vidéo → `f-pro` |
| Clips | Clip court pour les réseaux, devis | `clip` | Devis clip → `f-creative` et lien vers le Studio |
| Détection de contenus IA | Trust Flash, 10 IAcoins | `trust` | Demander une vérification → `f-trust` |
| Impression 3D | Lanterne Atlas Noël, 49 € indicatifs | `atlas` | Réserver la lanterne → `f-boutique` |
| Services aux commerçants | Session découverte 2 h, 10 €/commerce | `pro10` | Demander une place → `f-pro` |
| Services aux commerçants | Palier 100 €, périmètre à confirmer | `pro100` | Se renseigner → `f-pro` |
| Services aux commerçants | Palier 300 €, périmètre à confirmer | `pro300` | Se renseigner → `f-pro` |
| Services aux commerçants | VIP, prix et contenu à confirmer | `vip` | Se renseigner → `f-pro` |
| Services aux commerçants | GOLD, prix et contenu à confirmer | `gold` | Se renseigner → `f-pro` |

Ces dix présélections sont définies par `parcours-boutique.js`. Le catalogue pro regroupe aussi les cinq paliers sous `#offres-pro`. Les dix liens publics ont été ouverts et leur présélection contrôlée en Chromium, en vue mobile de 390 px. L’accueil public prépare un e-mail pour les demandes concernées lorsque son URL de collecte est vide. Aucun formulaire n’a été envoyé pendant l’audit. La liste exacte des dix scénarios Work et leurs preuves de tests demeurent non retrouvées.

## Produits physiques, variantes et fichiers 3D

| Offre | Prix ou variante publique | SKU checkout | Surface et état |
| --- | --- | --- | --- |
| Lanterne Atlas Noël | 49 €. Lentilles Noël, Halloween, anniversaire, Saint-Valentin et LED fournie | — | Accueil, catalogue, simulation. Demande sans paiement |
| Lentille supplémentaire | 15 € | — | Accueil et formulaire de réservation |
| Lentille personnalisée avec photo | 19 € | — | Accueil et formulaire de réservation |
| Grand Père Noël rigolo | 20 cm, blanc à colorier, 24,90 € | — | Accueil et simulation. Demande sans paiement |
| Méga Bonhomme de neige | Grand format, blanc, sur devis | — | Accueil et simulation |
| Création 3D personnalisée | Couleur, gravure et dimensions sur demande. Devis sous 24 h annoncé | — | Accueil et simulation |
| Plans à usage personnel | Grand Père Noël 200/150 mm, Flexi-Atlas et Atlas le husky, gratuits | — | Plans annoncés. Formulaire pour les packs Père Noël et Flexi-Atlas. Aucun STL suivi dans Git |
| Gardien du Temps | 29,90 € | `gardien-temps` | Catalogue, fiche et lien TEST. Demande de disponibilité |
| Lutin Étoilé | 29,90 € | `lutin-etoile` | Catalogue, fiche et lien TEST. Demande de disponibilité. Prix Work et finition luminescente non vérifiables |
| Fée Cyber-Magique de Noël | 39,90 € | `fee-cyber-noel` | Catalogue, fiche et lien TEST. Demande de disponibilité |

Les trois fiches Stripe partagent la limite de quantité de 1 à 3, le retrait sur rendez-vous et un formulaire masqué tant que le serveur n’autorise pas le SKU. Les références de prix Stripe sont déjà documentées dans `P1-OUVERTURE-BOUTIQUE-CLOUDFLARE.md`. Aucune variante de finition tarifée ni photo de ces trois figurines n’est intégrée aux fiches publiques.

### Autres offres et tarifs de l’accueil

| Surface | Offre ou variantes | Prix affichés |
| --- | --- | --- |
| Creative Lab | Image Flash, Boost, Ultra. Ultra inclut une retouche | 10, 20, 40 IAcoins |
| Creative Lab | Retouche IA. Recadrage et contraste gratuits | Dès 10 IAcoins |
| Creative Lab | Voix 30 s, 60 s, 3 min. Annoncée à venir | 10, 20, 50 IAcoins |
| Creative Lab | Motion 4 s, 8 s, 12 s. Annoncée à venir | 40, 80, 120 IAcoins |
| Creative Lab | Retouche humaine ciblée, finition avancée, montage court | 9,90 €, 24,90 €, 59,90 € sur devis |
| Trust Lab | Flash, Boost, Profile | 10, 30, 50 IAcoins. Boost et Profile annoncés à venir |
| Trust Lab | Vidéo deepfake et signature humaine | Dès 100 IAcoins et dès 19,90 €, respectivement |
| IAcoins | Flash 10, Starter 55, Creator 120, Boost 250, Studio 650, Legend 1 400 | 0,99 €, 4,99 €, 9,99 €, 19,99 €, 49,99 €, 99,99 €. Les six emplacements de liens sont vides et le paiement historique désactivé |
| Pros | Diagnostic 30 min, coaching, Trust Lab Pro, 3D vitrine, accompagnement | Diagnostic offert. Devis ou prix à confirmer pour le reste |
| Pros | Visuel pub, lot de dix, spot 15–30 s, film 1–3 min, court-métrage | Dès 79 €, 199 €, 299 €, 990 €, 2 490 € HT. Long-métrage sur demande |

## Paiement, remise et rétractation

| Sujet | État public vérifié | État Work |
| --- | --- | --- |
| Stripe TEST | Trois liens uniques dans `boutique-test.html`, associés aux trois figurines et montants ci-dessus. Trois réponses HTTP 200 | Six liens supplémentaires et liste de référence non retrouvés. Achat et remboursement de bout en bout à vérifier |
| Retrait et livraison | Rendez-vous après confirmation. Simulateur : Comptoir BorD sous confirmation, autre retrait sur rendez-vous, France, Belgique, Suisse. Pas de total transport. L’accueil historique mentionne l’expédition en France, alors que le checkout ne permet que le retrait | Frais, modalités et délais du livrable privé non vérifiables |
| CGV et médiation | Fonctions qui exigent des CGV approuvées, URL de CGV nulle en production. Pas de page CGV dédiée dans Git | Version Work, médiation et preuves de validation non vérifiables |
| Rétractation et e-mails | Formulaire présent. API `available:false`, santé `withdrawal:not_configured`. Le webhook signé et l’envoi unique sont couverts par des tests simulés | Accusés, notifications et remboursement de bout en bout non vérifiables |
| Production | Cloudflare Pages. `checkoutEnabled:false`, aucun SKU vendable, `checkout:disabled` | Paiement réel verrouillé en attendant la validation |

## Visuels et vidéos

| Surface | Référence publique | État |
| --- | --- | --- |
| Aperçu social | `apercu.jpg` référencé dans l’accueil | Fichier suivi et servi en JPEG |
| Studio | `public-media/POURQUOI_TOI_CLIP_FINAL_SYNC.mp4` | Fichier suivi, servi en MP4, 1280 × 720, durée 2 min 25 s |
| Accueil | Mascottes SVG, quatre portraits de démonstration, trois images du quiz, avatar et carte Noël | Visuels intégrés à l’HTML et au JS. Mentions de domaine public pour deux photos du quiz. Aucune nouvelle publication d’images |
| Galeries | `/labs/galerie/`, `/labs/3d/` | Emplacements présents. Aucun fichier dans ces dossiers dans `main` |
| Noël et fabrication | PLA mentionné sur l’accueil. K1C mentionnée pour les plans | Modèles PLA+, photos d’impressions, film Creality et conte « Les Sept Étincelles » non retrouvés dans Git. Source, inventaire et droits Work à vérifier |
| Visuels privés et témoignages | Brouillon source indisponible | Recensement et droits à vérifier en privé |

## Contrôles de la base

- `npm test` : 8 réussis. Build production et build aperçu réussis. L’aperçu émet `X-Robots-Tag: noindex, nofollow`.
- Contrôles Chromium en production : six familles et largeur mobile du catalogue, dix présélections, prix et boutons de paiement masqués pour les trois fiches, quatre articles × cinq remises dans le simulateur, dialogue de confidentialité, chargement des métadonnées du clip et affichage de l’indisponibilité de la rétractation.
- Les huit pages HTML, l’aperçu JPEG et le MP4 répondent HTTP 200 en production. Les trois API de lecture indiquent que les achats et la rétractation en ligne sont indisponibles.
- CI sur la base auditée : [validation Cloudflare](https://github.com/iaoupasia/site/actions/runs/49022351351) et [surveillance publique](https://github.com/iaoupasia/site/actions/runs/49022351396) réussies.
- Les différences privées restent à établir par comparaison des fichiers et des parcours avec la version Work d’origine. La validation de l’issue dépend de cette comparaison et des tests de bout en bout en mode TEST. Les données, médias et preuves privés restent dans un espace privé.
