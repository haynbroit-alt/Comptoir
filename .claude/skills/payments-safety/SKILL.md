---
name: payments-safety
description: Travailler sur les paiements Comptoir en mode test uniquement, sans vrai encaissement, sans clé, et sans commiter de secret.
---

# Résultat attendu

Aucun fonds réel déplacé, aucune clé privée créée ou commitée, l’encaissement toujours bloqué tant que le test d’adresse n’est pas conclu.

## État prouvé

Aucun vrai paiement de bout en bout n’a été fait. Le dire clairement. Le test automatique (`npm test`) **simule** le RPC : ce n’est pas une preuve de paiement réel.

## Règles non négociables

- Pas de vrai encaissement, pas de micro-paiement réel, pas de passage d’un commerçant sur le réseau principal avec de vrais fonds, sans accord explicite du propriétaire.
- Dans `index.html`, le défaut est `net: 'main'` (mainnet, RPC `https://solana-rpc.publicnode.com`). Le réseau « Test » est le devnet (`https://api.devnet.solana.com`, USDC de test seulement). Pour tout essai, rester sur Test, sauf ordre contraire écrit du propriétaire.
- Ne jamais retirer le verrou : sans test d’adresse (~0,01 depuis un autre portefeuille), l’encaissement reste bloqué.
- Ne jamais créer, afficher, journaliser ni commiter de clé privée, phrase de récupération, PIN en clair, `.env` ou jeton d’API. Comptoir est non-custodial : il n’a pas à détenir de clé.
- Les adresses de jetons dans `NET` (EURC, USDC, USDT mainnet ; USDC devnet) sont publiques. Ne pas les traiter comme des secrets, et ne pas les utiliser comme adresse de commerçant en production.
- USDT n’est pas conforme MiCA : le laisser hors UE, comme l’interface l’indique déjà.
- Ne pas envoyer de données client ou de journal de ventes vers un serveur (il n’y en a pas). Tout reste dans le navigateur.

En cas de doute, s’arrêter et demander au propriétaire plutôt que de tester « pour voir » sur le réseau principal.
