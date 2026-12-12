# PASSATION P1 — IA OU PAS IA — reprise de Work/Codex (12 décembre 2026)

> **Priorité : récupérer le catalogue COMPLET réalisé dans Work le 11 décembre, sans le remplacer par les trois nouvelles fiches de figurines ajoutées en Chat le 12 décembre.** Ce document distingue les fichiers effectivement vérifiés et les éléments du travail privé qui restent à rapatrier. Le dépôt GitHub est PUBLIC : **n'y ajouter aucun contenu privé, mot de passe, clé, donnée personnelle ou média réservé.**

## 1. Sources de vérité et état de récupération

| Source | Vérifié / état | Instruction |
|---|---|---|
| GitHub `iaoupasia/site` branche `main` | Présente, mise à jour le 12/12/2026 ; PR #1, #2 et #3 fusionnées | Préserver le code existant et utiliser un diff avant toute modification |
| PR #1, `p1-finalisation-netlify-20261211` | Fusionnée le 12/12 ; 11 fichiers modifiés (catalogue, offres pro, multimédia et aperçu) | Incluse dans `main` |
| PR #2, `p1-cloudflare-paiements-securises` | Fusionnée le 12/12 ; base Cloudflare Functions, Stripe verrouillé, rétractation, D1, tests | Incluse dans `main` |
| PR #3, `p1-boutique-stripe-cloudflare-20261212` | Fusionnée le 12/12 ; **3 fiches ajoutées** et tunnel Stripe conditionnel | Simple ajout ; **pas une refonte de la boutique** |
| Anciennes branches GitHub | `p1-finalisation-netlify-20261211`, `preparation-boutique-netlify-20261211` et `p1-cloudflare-paiements-securises` sont toutes en retard de `main`, sans commits non fusionnés | Ne pas s'attendre à y retrouver un travail Work supplémentaire |
| **Brouillon privé Work / Netlify** | Projet Netlify `site-xrm9`, aperçu privé du 11/12 ; mention d'une branche locale `p1-version-privee` **non visible parmi les branches GitHub** | **INVENTAIRE ET RÉCUPÉRATION RESTENT À FAIRE depuis l'environnement Work/Netlify d'origine** |

**Alerte majeure :** pendant Work le 11/12, un livrable annonçait **6 catégories boutique, 16 pages et 10 parcours testés, 9 liens Stripe TEST**, ainsi que des contenus visuels. Les nombres et les parcours ne peuvent pas tous être retrouvés/confirmés à partir de la seule arborescence GitHub actuelle : **ne jamais prétendre qu'ils sont entièrement migrés avant comparaison du brouillon privé**.

## 2. Inventaire réellement présent dans le dépôt GitHub PUBLIC

- `index.html` : application historique à sections `red-drop`, `trust-challenge`, `creative-lab`, `trust-lab`, `ia-coins`, `lab`, `pros`, `a-venir`, `quiz`, `avent`, `pere-noel`, `arnaques`, `rejoindre`, `accompagnement`, `confiance`, `histoire`. Formulaires `f-creative`, `f-trust`, `f-boutique`, `f-pro`, `f-noel`, `f-rejoindre`.
- `catalogue.html`, `catalogue.css`, `parcours-boutique.js` : **six grandes familles d'offres** visibles : voix, vidéo, clips, détection IA, 3D, services professionnels ; offres pros : 10 / 100 / 300 €, VIP, GOLD.
- `studio-multimedia.html` et `public-media/POURQUOI_TOI_CLIP_FINAL_SYNC.mp4` : vitrine multimédia et exemple de clip public.
- `boutique-preparation.html` : catalogue 3D simulé (Lanterne Atlas, Grand Père Noël, Méga Bonhomme de neige, sur-mesure) ; `boutique-test.html` : 3 liens de paiement TEST pour trois figurines.
- `boutique-achat.html` : **trois nouvelles fiches ajoutées le 12/12** : Gardien du Temps, Lutin Étoilé, Fée Cyber-Magique. Uniquement ces 3 fiches sont branchées sur le tunnel Stripe conditionnel.
- `functions/api/checkout.js`, `stripe-webhook.js`, `catalogue-state.js`, `retractation.js`, `health.js` ; `database/schema.sql`, `lib/commerce-http.js`, `commande-confirmee.html` : infrastructure technique côté serveur.
- `scripts/build-preview.mjs`, `package.json`, `.github/workflows/validate-cloudflare-pages.yml`, `.github/workflows/controle-site-public-p1.yml`, `_routes.json` : build, tests et supervision.
- `P1-OUVERTURE-BOUTIQUE-CLOUDFLARE.md` et `DEPLOIEMENT-CLOUDFLARE-GRATUIT.md` : consignes de mise en service.

Le catalogue public est plus riche que trois figurines. **Ne pas confondre « trois SKU capables de déclencher le nouveau checkout » avec « trois produits au total »**.

## 3. Travail du 11 décembre à comparer impérativement avec Work privé

Éléments consignés lors de la session Work, **pas tous confirmés dans le GitHub actuel** :

1. Boutique complète à 6 catégories ; prestations et offres professionnelles **10 €, 100 €, 300 €, VIP et GOLD**.
2. **16 pages et 10 parcours testés** annoncés par Codex ; **9 liens Stripe en mode TEST** annoncés fonctionnels. Reconstituer la liste EXACTE depuis les fichiers/journaux Work avant de confirmer l'intégration.
3. Contenus Noël : figurines, modèles PLA+, visuels des impressions réelles, film de fabrication Creality, conte **Les Sept Étincelles**, catalogue détaillé.
4. Retrait sur rendez-vous au **Comptoir BorD** lorsque confirmé ; livraison étudiée (France, Belgique, Suisse) et frais simulés, **pas encore une tarification transport contractuelle**.
5. Variantes de produits et prix de finition, notamment option luminescente ; **divergences possibles entre les prix du brouillon Work et ceux du Stripe actuel**. Le Lutin Étoilé est un cas à comparer en premier. **Ne pas imposer les trois prix récents aux fiches Work sans audit des SKU, variantes et conditions de vente.**
6. Rétractation, CGV, médiation, accusé de réception, notifications e-mail, tests d'achat et de remboursement ; comparer les versions Work et Cloudflare à la fonctionnalité réelle.
7. Médias privés ou en attente de validation : **interdiction de publier automatiquement sur le dépôt GitHub public**. Remonter seulement une liste de références/chemins et les éléments autorisés à être publiés. Pas de visage réel de mineur.

## 4. État de production vérifié le 12 décembre

- Hébergement choisi : **Cloudflare Pages Free** (sans abonnement payant au lancement), depuis la branche `main`.
- Domaine : `iaoupasia.com` et `www.iaoupasia.com`, Cloudflare DNS géré depuis Squarespace.
- Tests externes GitHub Actions : pages accueil, catalogue, nouvelle fiche et studio, ainsi que 3 API, ont répondu HTTP 200. Les workflows de build/essais ont réussi.
- **État API lors du dernier contrôle** : `/api/catalogue-state` → `checkoutEnabled:false` ; `/api/health` → `checkout:disabled`, `withdrawal:not_configured` ; `/api/retractation` → `available:false`.
- Stripe live : produits/prix présents, mais **aucun endpoint webhook live enregistré** lors de l'audit du 12/12 ; les liens de paiement live connus sont inactifs. L'état du compte Stripe permet techniquement de recevoir des paiements, mais la boutique ne doit pas encaisser avant validation.
- Resend : domaine d'envoi `notification.iaoupasia.com` vérifié ; variables de Cloudflare, base D1, e-mails et webhook pas encore validés bout en bout.
- **Ne pas déverrouiller `ENABLE_REAL_PAYMENTS`**, ni autres variables `SELLER_READY`, `WITHDRAWAL_READY`, `CHECKOUT_VALIDATED`, sans revues légale et fonctionnelle.
- **Attention build Cloudflare** : le premier déploiement affichait command vide / sortie racine ; les scripts du dépôt nécessitent `npm run build` et `dist`. Vérifier les réglages réellement appliqués au projet avant de changer quoi que ce soit, en ne perturbant pas le site public.

## 5. Mission demandée à Codex / Work — ordre de traitement

1. **Récupérer le brouillon privé** Netlify `site-xrm9` du 11/12 et, si elle existe dans l'espace Work d'origine, la branche locale `p1-version-privee`. Sauvegarder la liste des fichiers/sections/parcours, sans exporter les médias privés vers GitHub public.
2. **Produire un inventaire exhaustif en tableau** : chaque produit/variation, SKU Stripe, prix, droit d'utilisation des médias, catégorie, page, boutons, état fonctionnel et source (`main` vs Work privé). Décrire concrètement les **16 pages, 10 parcours et 9 liens tests** ou indiquer « non retrouvé ».
3. **Comparer les deux versions par diff**, documenter chaque élément présent dans Work mais absent de GitHub. Détecter conflits de tarification (ex. Lutin), fiches Noël, impression 3D/PLA+, liens, formulaires, CGV, tarifs livraison, témoignages, films et médias.
4. **Récupérer/adapter de manière additive** : ne pas effacer l'accueil historique, la boutique Work, les six catégories, les offres professionnelles, les formulaires, les pages multimédia, le calendrier, le Trust Lab ou le code Cloudflare.
5. **Ne pas fusionner automatiquement des médias sensibles**. Obtenir la validation des visuels privés et garder les données d'essais de paiement et secrets hors du dépôt public.
6. Préparer une **PR de réconciliation** distincte avec liste des ajouts/manques et captures des tests sur une prévisualisation privée ; **ne pas activer les paiements réels**.
7. Vérifier 100% des parcours : accueil, menus, catalogue, réservation, simulation, version mobile, confidentialité, rétractation, confirmations, SEO, livraison, formulaire et Stripe TEST. Valider que les modifications n'entraînent aucune perte des acquis du 11/12.

## 6. Liens de suivi

- Référentiel : https://github.com/iaoupasia/site
- Travail boutique/aperçu du 11/12 (PR #1) : https://github.com/iaoupasia/site/pull/1
- Backend sécurisé (PR #2) : https://github.com/iaoupasia/site/pull/2
- Ajout des trois fiches (PR #3) : https://github.com/iaoupasia/site/pull/3
- Documentation de déploiement : `DEPLOIEMENT-CLOUDFLARE-GRATUIT.md`
- Inventaire de l'infrastructure commerciale : `P1-OUVERTURE-BOUTIQUE-CLOUDFLARE.md`

**Définition de « terminé » : une matrice de concordance Work privé ↔ GitHub public démontrant que tout contenu approuvé est présent, qu'aucune fiche n'a été perdue, qu'aucun contenu privé n'a été publié et que les paiements réels restent verrouillés en attendant la validation.**
