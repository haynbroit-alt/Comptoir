# Comptoir

Terminal de caisse **Solana non-custodial** pour boutiques. Le client paie en EURC, USDC ou USDT en scannant un QR Solana Pay ; l'argent va **directement dans le portefeuille du commerçant**. Comptoir ne touche jamais les fonds et ne garde aucune clé.

> **État : prototype (niveau TRL 3, preuve de concept).** Aucun vrai paiement n'a été testé de bout en bout. Ne pas utiliser avec de l'argent réel avant d'avoir fait le test décrit plus bas.

## Ce que fait l'application

- **Caisse** : prix saisi comme sur un terminal, 11 devises, remise de 5 % (réglable) si paiement en stablecoin.
- **QR dynamique** : nouvelle référence à chaque vente, valable 5 minutes, puis expiré.
- **Écran client plein écran** : montant en grand, remise bien visible, QR, « Merci ! » à la fin. Sortie par appui long.
- **Vérification sur le réseau** : le paiement est lu sur la chaîne (montant, jeton, destination). Le portefeuille du client est lu dans la transaction, ce qui donne les tampons de fidélité.
- **Test d'adresse obligatoire** : un micro-paiement (≈ 0,01) depuis un autre portefeuille doit prouver que l'argent arrive. Sans ce test, l'encaissement est bloqué.
- **Sécurité des réglages** : code PIN (PBKDF2), historique des modifications scellé, journal des ventes chaîné par SHA-256, alerte si les réglages sont modifiés hors de l'application.
- **Journal et export CSV comptable**, part des ventes payées par QR (seuils 10 % / 30 % du test de marché).
- **6 langues** : français, anglais, espagnol, portugais, allemand, arabe (lecture de droite à gauche).

## Utiliser

Ouvrir `index.html` (ou l'héberger sur une page statique, par exemple GitHub Pages). Aucune installation, aucun serveur, aucune clé API.

1. **Réglages** : adresse du portefeuille, réseau (**Test** pour s'entraîner), création du PIN.
2. **Tester l'adresse** (micro-paiement).
3. **Caisse** : saisir le prix, encaisser, afficher l'écran client.

La lecture du réseau Solana et les taux de change en direct (BCE) exigent que la page soit **hébergée hors d'un bac à sable qui bloque le réseau**. Sinon, le test d'adresse et les ventes se confirment à la main, et c'est indiqué à l'écran.

## Limites à connaître

- Les protections (PIN, scellés) **détectent** les changements faits hors de l'application ; elles n'arrêtent pas quelqu'un qui maîtrise les outils du navigateur. Les données sont stockées dans le navigateur du téléphone : copier l'export CSV de temps en temps.
- Les adresses de jetons (USDC, EURC, USDT) ont été vérifiées sur le réseau (6 décimales) mais leur identité exacte est à confirmer sur les sites des émetteurs.
- USDT n'est pas conforme MiCA : à réserver aux pays hors UE.
- Les traductions ont été écrites sans relecture par des natifs.
- **Fiscalité et droit** : l'étude préalable (France) est une information générale. Toute règle citée doit être validée par un expert-comptable. Proposer Comptoir à d'autres commerçants demande une revue juridique (agréments MiCA et services de paiement) qui n'a pas été faite.
- Pour recevoir en euros sur un compte bancaire, un prestataire agréé doit faire la conversion. Comptoir ne la fait pas.

## Tests

```bash
npm install
npm test
```

`tests/securite.cjs` simule le réseau Solana et vérifie 27 points : blocage sans test d'adresse, PIN, verrouillage après 5 erreurs, détection de falsification des réglages et du journal, changement d'adresse confirmé et tracé, effacement protégé. Résultat attendu : `BILAN: 27 réussis, 0 échoués`, `erreurs JS: []`. Un contrôle GitHub (`Tests`) relance ce test à chaque modification.

## Données et confidentialité

Dépôt public : aucune clé, aucune donnée personnelle. Les seules adresses présentes sont des adresses de jetons publiques. Rien n'est envoyé à un serveur de Comptoir.
