# Comptoir

Terminal de caisse Solana **non-custodial** (prototype, TRL 3). Une seule page, `index.html` (~1100 lignes). Le client paie en EURC, USDC ou USDT via un QR Solana Pay ; les fonds vont directement dans le portefeuille du commerçant. Comptoir ne garde aucune clé et n’a pas de serveur d’encaissement.

État au 5 décembre 2026 : la PR #1 est fusionnée dans `main`, le contrôle GitHub `Tests` est vert (27 points). **La page n’est pas encore hébergée. Aucun vrai paiement n’a été testé de bout en bout.** Ne pas affirmer le contraire.

Données du commerçant : `localStorage` clé `comptoir.reel.v1` (PIN PBKDF2, journal chaîné SHA-256, historique scellé).

## Lancer

Aucune installation pour ouvrir la page :

```bash
# ouvrir index.html dans le navigateur, ou :
npx --yes serve -l 4173 .
```

Puis http://localhost:4173/. La lecture Solana et les taux BCE ne marchent pas dans un bac à sable qui bloque le réseau : dans ce cas l’app demande une confirmation manuelle.

## Tester

```bash
npm install
npx playwright install --with-deps chromium   # une fois
npm test
```

Résultat attendu, rien d’autre : `BILAN: 27 réussis, 0 échoués` et `erreurs JS: []`. Le fichier `tests/securite.cjs` simule le RPC Solana (aucun vrai réseau, aucun vrai jeton).

Le workflow `.github/workflows/test.yml` (`Tests`) relance la même commande à chaque push et chaque PR, sous Node 22. **Ne jamais dire que ça marche sans ce bilan local et le contrôle CI vert sur le commit.**

Si seuls des fichiers d’instructions (ce dossier, `CLAUDE.md`) changent, le test local n’est pas obligatoire : laisser la CI le relancer. Si `index.html` ou `tests/securite.cjs` changent, lancer `npm test` avant d’ouvrir ou de mettre à jour la PR.

## Déployer

Hébergement uniquement sur **Cloudflare Pages**. Jamais GitHub Pages, Vercel ou Netlify. Aucun déploiement public sans accord explicite du propriétaire. Voir la skill `deploy-cloudflare-pages`.

## Limites non négociables

- **Argent réel** : ne pas encaisser, ni faire un vrai paiement, ni passer un commerçant sur le réseau principal avec de vrais fonds, sans accord explicite du propriétaire. Dans le code, le réseau par défaut est `main` (mainnet) ; le réglage « Test » (devnet) est celui de l’entraînement. L’encaissement doit rester bloqué tant que le test d’adresse (~0,01) n’est pas fait.
- **Secrets** : ne jamais créer, coller ni commiter de clé privée, de phrase de récupération, de PIN, de `.env` ou de jeton d’API. Les adresses de jetons dans `index.html` sont publiques.
- **Droit et fiscalité** : ne pas inventer une règle fiscale ou un agrément. USDT n’est pas conforme MiCA (hors UE seulement). Une revue juridique est obligatoire avant de proposer Comptoir à d’autres commerçants. Toute règle citée doit être validée par un expert-comptable.
- **Déploiement et dépense** : pas de mise en ligne, pas d’achat, pas de nom de domaine, sans accord du propriétaire.
- **Modèle** : jamais Fable 5.2, ni un autre modèle Fable ou de rang Opus. Sonnet, effort moyen, pour tout. Si une tâche semble exiger un modèle plus gros, s’arrêter et le dire, sans changer de modèle. Détail : skill `save-usage`.

## Consommation

Le quota hebdomadaire a déjà été épuisé par Fable 5.2 : le préserver. Lire seulement les fichiers nécessaires (`index.html` par extraits et `grep`, jamais d’un bloc ; jamais `package-lock.json`, `node_modules/`, images, journaux). Plan court, puis action, modifications groupées. Une mission à la fois. `/compact` ou nouvelle session vers 60 % de contexte. S’arrêter dès que le résultat est prouvé, sans ajout non demandé.

Respecter `.claudeignore`.
