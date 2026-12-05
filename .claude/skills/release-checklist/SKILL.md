---
name: release-checklist
description: Vérifier qu’une PR ou une mise en ligne Comptoir est vraiment prête : tests, CI, secrets, prototype, hébergement Cloudflare, accord du propriétaire.
---

# Résultat attendu

Une liste cochée avec preuves (commandes, URL de run CI, URL de page). Rien n’est « terminé » ou « en production » sans ça.

## Avant de dire qu’une PR est prête

1. Si `index.html` ou `tests/securite.cjs` ont changé : `npm test` → `BILAN: 27 réussis, 0 échoués`, `erreurs JS: []`.
2. Le workflow GitHub **Tests** est vert sur le SHA de la PR. Le test local ne suffit pas.
3. Le diff ne contient ni clé, ni phrase de récupération, ni PIN, ni `.env`, ni jeton.
4. Le texte ne prétend pas qu’un vrai paiement a été prouvé, ni que l’app est hébergée, si ça n’a pas été vérifié.
5. Pas de branchement GitHub Pages, Vercel ou Netlify.
6. Aucune nouvelle affirmation fiscale ou juridique non validée par un expert.

Ne pas fusionner une PR sauf demande explicite du propriétaire.

## Avant une mise en ligne

- Accord explicite du propriétaire.
- Hébergement Cloudflare Pages seulement (skill `deploy-cloudflare-pages`).
- URL ouverte et page vérifiée.
- Réseau d’entraînement = Test / devnet, tant qu’un vrai paiement de bout en bout n’a pas été fait et approuvé.
- Le store Solana n’est pas une étape actuelle : il exigerait des pages légales déjà en HTTPS, un certificat distinct, et des paiements de test réels. Ne pas y pousser sans accord.
