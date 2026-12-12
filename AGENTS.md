# Consignes de reprise pour Codex — IA OU PAS IA

Avant toute modification du site ou de la boutique, lire **[PASSATION-CODEX-P1-RECONCILIATION-WORK-2026-12-12.md](PASSATION-CODEX-P1-RECONCILIATION-WORK-2026-12-12.md)** et les dossiers `DEPLOIEMENT-CLOUDFLARE-GRATUIT.md` et `P1-OUVERTURE-BOUTIQUE-CLOUDFLARE.md`.

- **Ne pas confondre les 3 fiches ajoutées le 12/12 avec le catalogue complet créé dans Work le 11/12.**
- Préserver les 6 catégories boutique, les offres professionnelles, le studio, les formulaires et les pages historiques.
- Rechercher/rapprocher d'abord les sources privées Work/Netlify `site-xrm9` / `p1-version-privee` ; elles ne sont pas prouvées entièrement présentes dans GitHub.
- Ne jamais publier de médias privés, fichiers personnels, photos de mineurs, clés Stripe/Resend ou données de paiement dans ce dépôt public.
- Les paiements réels restent verrouillés. Ne pas modifier `ENABLE_REAL_PAYMENTS` ni activer la vente sans essais et validation complète.
- Préférer une branche et une PR avec diff/inventaire des ajouts plutôt que réécrire ou remplacer le travail du 11/12. Préserver le plan gratuit Cloudflare Pages.
- Lancer `npm test`, `npm run build` et la CI GitHub, puis vérifier les pages et API de production. Une HTTP 200 ne valide pas les transactions ni la rétractation.
