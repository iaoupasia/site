# P1 — Inventaire de réconciliation pour l’issue #4

**État du 12 décembre 2026.** Base publique auditée : `main` à `4eca002b7f8a120d3459dc702d8eaacf9f576163`. Le déploiement privé Netlify accessible correspond au commit historique `5b51f9da11c81a6f40e928fa3c4119121576be1d`. La comparaison avec ce déploiement est terminée. La branche locale et le livrable Work complet restent à retrouver.

## Sources et différences établies

| Source | Résultat |
| --- | --- |
| [PR #1](https://github.com/iaoupasia/site/pull/1) | Intégrée (`83d9470`). 11 fichiers. Catalogue, offres professionnelles, présélections, simulation 3D, studio et clip public. |
| [PR #2](https://github.com/iaoupasia/site/pull/2) | Intégrée (`0273c6a`). 15 fichiers. Fonctions Cloudflare, Stripe verrouillé, rétractation, D1 et tests. |
| [PR #3](https://github.com/iaoupasia/site/pull/3) | Intégrée (`9f5dc42`). 10 fichiers. Trois fiches consultables, trois SKU autorisés par le code de paiement et garde-fous du checkout. |
| Quatre branches de travail distantes | Toutes ancêtres de `main` au moment de l’audit. Aucun commit supplémentaire sur ces branches. |
| Branche Work `p1-version-privee` | Non retrouvée dans l’espace Cloud de cette reprise ni dans les références distantes. |
| Déploiement privé Netlify du 11 décembre | Vérifié dans le tableau de bord authentifié : Git, branche `main` au commit `5b51f9d`. Le manifeste de déploiement contient deux fichiers, `index.html` et `apercu.jpg`. |
| Version commerciale Netlify du 11 décembre | Tâche démarrée sur `5b51f9d`, interrompue avant génération de l’aperçu. L’historique consulté montre l’inventaire de l’existant et des échanges de cadrage. Netlify indique qu’aucun aperçu n’a été généré pour cette version. Le filtre des versions archivées ne renvoie aucune version. |

## Concordance avec le déploiement privé accessible

La [comparaison Git](https://github.com/iaoupasia/site/compare/5b51f9da11c81a6f40e928fa3c4119121576be1d...4eca002b7f8a120d3459dc702d8eaacf9f576163) confirme que `5b51f9d` est un ancêtre de la base auditée. Depuis ce commit, 30 fichiers ont été ajoutés et `index.html` a été modifié. Aucun chemin du déploiement historique n’a été supprimé ou renommé. Le blob d’`apercu.jpg` est identique. Le diff du HTML historique représente 27 lignes ajoutées et 14 retirées, principalement pour le référencement, les entrées vers le catalogue et le studio, les offres supplémentaires, la rétractation et la gestion des formulaires.

| Élément | Déploiement privé `5b51f9d` | `main` à `4eca002` |
| --- | --- | --- |
| Pages | 1 page HTML, 16 sections dans l’accueil et quatre dialogues légaux | Accueil et sections conservés. 7 pages HTML supplémentaires |
| Catalogue et familles | Lab 3D, Creative Lab, Trust Lab et offres professionnelles présentés dans l’accueil. Aucun catalogue à six familles dans le manifeste | Catalogue distinct à six familles, studio et simulation 3D |
| Lab 3D | Lanterne Atlas 49 €, lentilles 15 € et 19 €, Grand Père Noël 20 cm 24,90 €, bonhomme de neige et sur-mesure sur devis. Plans gratuits annoncés, galerie d’atelier vide | Mêmes offres et tarifs historiques. Simulation de remise et trois fiches de figurines ajoutées |
| Offres professionnelles | Diagnostic offert, session de 2 h à 10 € par commerce, coaching sur devis et prestations audiovisuelles déjà visibles | Offres historiques conservées. Paliers 100 €, 300 €, VIP et GOLD ajoutés avec détails à confirmer. Le cadrage commercial du 11 décembre décrit des prestations supplémentaires qui restent à rapprocher du livrable Work |
| Parcours | Navigation et formulaires historiques dans l’accueil. Journal des 10 parcours Work absent du déploiement | Formulaires historiques conservés. Dix présélections du catalogue supplémentaires |
| Paiement | Aucun lien Stripe TEST dans les deux fichiers déployés. Achat IAcoins désactivé | Trois liens Stripe TEST dans une page dédiée. Checkout réel verrouillé. Aucun des six liens supplémentaires annoncés n’a été retrouvé |
| Visuels et vidéos | Image d’aperçu et illustrations intégrées dans l’accueil. Aucun fichier vidéo dans le manifeste. Visuels d’impression annoncés | Aperçu et illustrations historiques conservés, clip public ajouté. Fichiers et droits des médias Work non établis |
| Noël et variantes | Calendrier et carte interactive. Le déploiement ne contient pas les fiches du Lutin, du Gardien ni de la Fée, ni la finition luminescente ou son tarif | Les trois fiches ajoutées ne permettent pas de déterminer les prix ou variantes du livrable Work. L’écart éventuel sur le Lutin reste à vérifier |
| Retrait, livraison et légal | Retrait à Thorigné-Fouillard, expédition métropolitaine et envoi des packs par e-mail annoncés. Mentions légales, confidentialité, règlement et charte dans l’accueil | Simulation France, Belgique, Suisse et retrait sous réserve de confirmation. Rétractation Cloudflare ajoutée et actuellement indisponible en ligne. CGV finales et médiation Work à retrouver |

Les éléments du 11 décembre uniquement annoncés dans la passation restent **non vérifiables** à partir de ce déploiement. La liste des 16 pages, le relevé des 10 tests et les 9 liens Stripe TEST exigent toujours la branche Work ou son export. Aucun fichier historique manquant à réintégrer n’a été identifié dans le manifeste vérifié.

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
- Comparaison locale en Chromium mobile des deux révisions de l’accueil, avec date de décembre fixe et réseau intercepté : navigation, 16 sections, formulaires, IAcoins verrouillés, présélection 3D et validation sans envoi, zoom Trust Challenge, quiz, calendrier, carte du Père Noël et confidentialité. Les vérifications passent sur les deux révisions. Ce sont des contrôles de régression de cette reprise.
- Contrôles Chromium en production : six familles et largeur mobile du catalogue, dix présélections, prix et boutons de paiement masqués pour les trois fiches, quatre articles × cinq remises dans le simulateur, dialogue de confidentialité, chargement des métadonnées du clip et affichage de l’indisponibilité de la rétractation.
- Les huit pages HTML, l’aperçu JPEG et le MP4 répondent HTTP 200 en production. Les trois API de lecture indiquent que les achats et la rétractation en ligne sont indisponibles.
- CI sur la base auditée : [validation Cloudflare](https://github.com/iaoupasia/site/actions/runs/49022351351) et [surveillance publique](https://github.com/iaoupasia/site/actions/runs/49022351396) réussies.
- Les différences avec le déploiement privé accessible sont documentées ci-dessus. La comparaison avec le livrable Work complet reste à établir sur sa source d’origine. La validation de l’issue dépend de cette comparaison et des tests de bout en bout en mode TEST. Les données, médias et preuves privés restent dans un espace privé.
