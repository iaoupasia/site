# IA OU PAS IA — ouverture commerciale contrôlée (Cloudflare Pages)

État : code GitHub, présentation commerciale. **Les paiements réels doivent rester désactivés tant que TOUS les prérequis ci-dessous ne sont pas prouvés.** Aucun abonnement d'hébergement requis sur Cloudflare Free dans les quotas.

## Correctif prioritaire à appliquer dans Cloudflare
Le projet Pages `site` a été créé avec le champ Build command **vide** et le répertoire de sortie **.** sur les captures de lancement. Ce réglage a permis de servir les fichiers racine, mais il **n'exécute pas** `scripts/build-preview.mjs`, qui filtre les fichiers publics, crée `dist/_routes.json` et maintient `noindex` sur les branches d'aperçu.

Dans **Workers & Pages > site > Settings > Build** :
- Production branch : `main`
- Framework : None
- **Build command : `npm run build`**
- **Build output directory : `dist`**
- Root directory : vide (racine)
- Sauvegarder puis **Redeploy** la branche `main`.
- Vérifier le résultat avant de changer les noms de domaine.

## Commandes et URL
- Catalogue : `https://www.iaoupasia.com/catalogue.html`
- Articles physiques proposés à l'étude : `/boutique-achat.html?produit=gardien-temps`, `?produit=lutin-etoile`, `?produit=fee-cyber-noel`.
- Le bouton de paiement reste caché tant que `/api/catalogue-state` indique `checkoutEnabled:false`.
- La fonction de paiement `/api/checkout` vérifie côté serveur les SKU et prix autorisés. Le client ne choisit pas le montant.
- Rétractation : `/retractation.html` et `/api/retractation`.
- Santé : `/api/health`.

## D1, obligatoire pour la rétractation et les commandes
1. Créer une base D1, par exemple `iaoupasia-commandes`, sur le **Free plan**.
2. Exécuter le SQL dans `database/schema.sql` avec le panneau D1 (ou Wrangler authentifié).
3. Dans Pages `site` > Settings > Bindings, ajouter une **D1 database binding** nommée exactement `DB` pour la production.
4. Redéployer pour que le binding soit disponible.
5. Conserver les données de commande et de rétractation conformément à la politique RGPD ; limiter l'accès administrateur.

## Resend
Le domaine `notification.iaoupasia.com` a été vérifié avec **envoi activé** en décembre 2026.
Dans Pages > Settings > Variables and Secrets :
- `RESEND_API_KEY` : **secret**, clé API serveur Resend (jamais dans GitHub).
- `RESEND_FROM` : adresse expéditrice vérifiée sous `notification.iaoupasia.com`.
- `ATELIER_EMAIL` : boîte de notification interne des commandes.
Valider un accusé réel de test et la réception des notifications.

## Stripe — bloqué par défaut
Stripe : compte professionnel `IA ou PAS IA`, paiements techniques acceptés. **Au dernier inventaire, 0 webhook en production** : le flux de commande n'est donc pas complet.
Les références de prix Stripe *existantes* doivent être activées seulement après vérification de la disponibilité et du prix :
- Gardien du Temps : SKU `gardien-temps`, prix Stripe `price_1UjRfLA4SzBpomiLrGoAs09a`, 29,90 €.
- Lutin Étoilé : SKU `lutin-etoile`, prix Stripe `price_1UjRfJA4SzBpomiL93ATqoDk`, 29,90 €.
- Fée Cyber-Magique de Noël : SKU `fee-cyber-noel`, prix Stripe `price_1UjRfHA4SzBpomiL6Lk9JYtw`, 39,90 €.

Le vendeur doit contrôler stocks, délais, qualité, retrait, CGV, médiation, information précontractuelle, droit de rétractation, RGPD et information obligatoire de l'éditeur.

Dans Cloudflare (secrets et variables **production**) :
- `STRIPE_SECRET_KEY` : clé secrète `sk_live_...`, **secret**.
- `STRIPE_WEBHOOK_SECRET` : secret de signature webhook `whsec_...`, **secret**.
- `PRICES_JSON` : table de références Stripe approuvées exclusivement pour les figurines vendables. Ex. `{"gardien-temps":"price_1UjRfLA4SzBpomiLrGoAs09a","lutin-etoile":"price_1UjRfJA4SzBpomiL93ATqoDk","fee-cyber-noel":"price_1UjRfHA4SzBpomiL6Lk9JYtw"}` ; retirer toute référence indisponible.
- `PUBLIC_BASE_URL` : `https://www.iaoupasia.com`.
- `CGV_URL` : URL HTTPS **réelle** sur `iaoupasia.com` présentant les CGV finalisées, pas un document provisoire.
- `CGV_VERSION` : version validée.
- `SELLER_READY` : `true` seulement après vérification administrative.
- `WITHDRAWAL_READY` : `true` seulement après test de rétractation et d'accusé.
- `CHECKOUT_VALIDATED` : `true` après validation end-to-end.
- `ENABLE_REAL_PAYMENTS` : **laisser `false`** jusqu'à la dernière décision d'ouverture, puis `true` après tous les tests.

Configurer sur Stripe **Developers > Webhooks** le point de terminaison **`https://www.iaoupasia.com/api/stripe-webhook`**, au minimum pour `checkout.session.completed`. Vérifier des événements signés, D1, accusé client, notification atelier et absence de doublons. Ne pas publier des liens de paiement existants inactifs à la place du parcours de commande.
**Attention :** le descripteur de relevé du compte Stripe a été lu comme « LAMIA FEMME BERBÈRE » : vérifier son adéquation avec l'identité commerciale de la boutique pour éviter des contestations. Ne pas changer à l'aveugle s'il sert à d'autres activités.

## Avant de déverrouiller
- Test des routes /api en condition réelle, certificat HTTPS sur www et sans www.
- Test du retrait en main propre (et ne pas proposer livraison avant avoir un transporteur et des frais validés).
- Test du formulaire de rétractation avec enregistrement en D1 et accusé effectif par email.
- Validation du webhook Stripe signé et du suivi des commandes.
- Pour toute commande numérique, prévoir la livraison du fichier et les consentements légaux spécifiques, distincts des figurines.
- Confirmer les informations légales publiées et le médiateur.
- Utiliser Stripe en **mode test** pour un achat complet et un remboursement, avant toute vraie carte.
- Activer le paiement réel seulement à la fin, en connaissance des risques et obligations.
