# IA OU PAS IA — déploiement sans abonnement (Cloudflare Pages)

État: code sur GitHub `iaoupasia/site` / `main`. Les déploiements Netlify sont bloqués par le quota; ne pas payer d'abonnement pour publier ici.

## Cloudflare Pages Free
- Créer un projet **Workers & Pages > Create > Pages > Connect to Git**, dépôt GitHub `iaoupasia/site`.
- Nom proposé : `iaoupasia` (si disponible).
- Production branch : `main`.
- Framework preset : **None**.
- Build command : `node scripts/build-preview.mjs`.
- Build output directory : `dist`.
- Root directory : `/`.
- Vérifier d'abord les URL `*.pages.dev`, en particulier `/catalogue.html`, `/studio-multimedia.html` et `/public-media/POURQUOI_TOI_CLIP_FINAL_SYNC.mp4`.
- Aucun jeton Cloudflare ni clé Stripe dans GitHub.

## Domaine Squarespace
- Ne pas modifier les DNS tant que le site `pages.dev` n'est pas validé.
- Pour `www.iaoupasia.com`, Cloudflare Pages > Custom domains puis CNAME `www` vers le sous-domaine `*.pages.dev` fourni par Cloudflare.
- Pour `iaoupasia.com` sans www, Cloudflare Pages requiert la migration de la zone DNS vers Cloudflare (nameservers), sans transfert obligatoire du registraire.
- Avant les noms de serveurs, sauvegarder et reproduire tous les enregistrements (A, AAAA, CNAME, MX, TXT SPF/DKIM/DMARC, Resend, vérifications Google et Stripe).
- Ne jamais déplacer le DNS avant test fonctionnel du nouveau site.

## Vente réelle — à valider AVANT toute activation
- Le dépôt courant comporte une vitrine et des liens Stripe **test**. Les pages et fonctions commerciales complètes du brouillon privé Netlify doivent être récupérées et portées sur Cloudflare avant lancement.
- Les liens de paiement **live** repérés dans Stripe sont inactifs à la dernière vérification; ne pas les activer tant que le catalogue, les prix, stocks, retraits, livraison, CGV, médiation, RGPD, rétractation et emails ne sont pas validés.
- Prévoir serveur pour validation des prix/frais, webhooks Stripe signés, accusés, commandes et rétractation durable. Une simple redirection vers Stripe n'assure pas le suivi des commandes.
- Pour l'ouverture initiale, privilégier **retrait sur rendez-vous** si officiellement confirmé. Ne pas facturer d'expédition sans tarifs et poids validés.
- La formule gratuite Cloudflare ne facture pas l'hébergement dans ses limites; Stripe facture les transactions. Vérifier les quotas actuels avant le lancement.

## Sécurité/SEO
- Le script `scripts/build-preview.mjs` écrit `_headers` avec `noindex` sur les branches d'aperçu; la branche `main` Cloudflare n'est pas bloquée.
- La CI GitHub `.github/workflows/validate-cloudflare-pages.yml` vérifie les pages et le fichier MP4.
- Les pages de simulation doivent rester séparées des achats réels. Ne jamais copier de secrets dans le dépôt.
