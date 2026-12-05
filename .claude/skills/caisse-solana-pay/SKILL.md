---
name: caisse-solana-pay
description: Modifier la logique de caisse Comptoir (QR Solana Pay, vérification on-chain, remise, fidélité, PIN, journal) sans casser les 27 tests ni le modèle non-custodial.
---

# Résultat attendu

Un changement dans `index.html` qui conserve le flux actuel : QR dynamique, vérification du paiement, verrous de sécurité, et `BILAN: 27 réussis, 0 échoués`.

## Ce que fait le code

Toute l’appli est dans `index.html`. Points d’ancrage, à lire par extraits, pas le fichier entier :

- Stockage `KEY = 'comptoir.reel.v1'`. Défauts dans `D.cfg` : remise `disc: 5`, réseau `net: 'main'`.
- Réseaux et jetons : objet `NET` (mainnet EURC/USDC/USDT à 6 décimales ; devnet USDC seulement).
- QR : `newSale()` construit `solana:<adresse>?amount=&spl-token=&reference=&label=`. Référence unique, durée `VALID = 300000` ms (5 minutes), puis QR expiré.
- Vérification : `getSignaturesForAddress` sur la référence, puis `getTransaction` ; contrôle du montant, du jeton et de la destination. Le portefeuille payeur lu dans la transaction alimente les tampons de fidélité.
- Si le RPC échoue : confirmation manuelle, jamais un « payé » inventé.
- PIN (PBKDF2), historique scellé, journal chaîné SHA-256, alerte et blocage si les réglages sont falsifiés hors de l’app.
- 11 devises, 6 langues (fr, en, es, pt, de, ar avec `rtl`). Taux BCE en direct, taux de secours datés du 27/11/2026 si le réseau manque.
- Écran client plein écran ; sortie par appui long.

## Règles

- Ne pas prendre garde des clés, ne pas ajouter de serveur qui voit les fonds.
- Ne pas contourner le test d’adresse, le PIN, le scellé ou le chaînage du journal.
- Après toute retouche de `index.html` ou de `tests/securite.cjs`, lancer `npm test` (skill `run-and-verify`).
- Si un contrôle est ajouté ou retiré, aligner le `grep` CI qui attend 27 réussites.
- Lire `index.html` par `grep` et plages de lignes. Ne pas charger les images ni `node_modules`.
