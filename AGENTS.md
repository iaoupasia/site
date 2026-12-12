# Consignes de reprise pour Codex — IA OU PAS IA

Avant toute modification du site ou de la boutique, lire **[PASSATION-CODEX-P1-RECONCILIATION-WORK-2026-12-12.md](PASSATION-CODEX-P1-RECONCILIATION-WORK-2026-12-12.md)** et les dossiers `DEPLOIEMENT-CLOUDFLARE-GRATUIT.md` et `P1-OUVERTURE-BOUTIQUE-CLOUDFLARE.md`.

- **Ne pas confondre les 3 fiches ajoutées le 12/12 avec le catalogue complet créé dans Work le 11/12.**
- Préserver les 6 catégories boutique, les offres professionnelles, le studio, les formulaires et les pages historiques.
- Rechercher/rapprocher d'abord les sources privées Work/Netlify `site-xrm9` / `p1-version-privee` ; elles ne sont pas prouvées entièrement présentes dans GitHub.
- Ne jamais publier de médias privés, fichiers personnels, photos de mineurs, clés Stripe/Resend ou données de paiement dans ce dépôt public.
- Les paiements réels restent verrouillés. Ne pas modifier `ENABLE_REAL_PAYMENTS` ni activer la vente sans essais et validation complète.
- Préférer une branche et une PR avec diff/inventaire des ajouts plutôt que réécrire ou remplacer le travail du 11/12. Préserver le plan gratuit Cloudflare Pages.
- Lancer `npm test`, `npm run build` et la CI GitHub, puis vérifier les pages et API de production. Une HTTP 200 ne valide pas les transactions ni la rétractation.


## Source privee Work du 11/12/2026 — recuperation en local
Deux fichiers nommes par le proprietaire : `p1-version-privee-2026-12-11.bundle` et `compte-rendu-work-11-decembre.md`. Ils etaient servis sur un hote temporaire `preview.chatgpt.site`, inaccessible aux outils Chat actuels. **Ne pas confondre l'existence des liens avec l'inspection de leurs octets**.

Dans l'environnement **Work/Codex d'origine**, localiser les deux fichiers. Si le premier est un Git bundle, executer sans publier :
```bash
bash scripts/audit-work-bundle.sh /chemin/prive/p1-version-privee-2026-12-11.bundle
```
Le script valide les objets, importe uniquement sous `refs/remotes/work-recovery/`, et cree des rapports sous `.work-private-audit/` ignores par Git. Il ne fait aucun checkout, merge ni push. Si le bundle n'est pas valide ou si les objets manquent, stopper et documenter, sans improviser.

Lire egalement le compte rendu du 11/12 localement. Produire une **matrice de concordance complete des offres, pages, produits, variantes, prix, materiaux et tests** avant toute PR de recuperation. **Ne pas ajouter les fichiers prives ni les rapports a ce depot public**.
