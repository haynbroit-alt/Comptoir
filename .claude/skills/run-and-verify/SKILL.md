---
name: run-and-verify
description: Lancer le test de sécurité Comptoir (27 points, RPC simulé) et n’affirmer un succès qu’avec le bilan attendu et le workflow GitHub Tests vert.
---

# Résultat attendu

`npm test` affiche `BILAN: 27 réussis, 0 échoués` et `erreurs JS: []`, et le contrôle GitHub **Tests** (`.github/workflows/test.yml`) est vert sur le même commit. Sans les deux, le succès est non prouvé.

## Commandes

```bash
npm install
npx playwright install --with-deps chromium   # seulement si Chromium Playwright n’est pas déjà là
npm test
```

Le test est `tests/securite.cjs` : il ouvre `index.html` via Playwright, intercepte `solana-rpc.publicnode.com`, et vérifie le PIN, le blocage sans test d’adresse, le verrouillage après 5 erreurs, la détection de falsification, le chaînage du journal, le changement d’adresse et l’effacement protégé.

La CI fait la même chose (Node 22). Elle exige aussi `grep -q "BILAN: 27 réussis, 0 échoués"` et aucun `FAIL`.

## Règles

- Ne jamais dire que « les tests passent » sans coller ou citer le bilan et l’URL du run CI vert.
- Si `index.html` ou `tests/securite.cjs` changent, lancer `npm test` en local avant la PR.
- Si seuls `CLAUDE.md` ou `.claude/` changent, laisser la CI faire le test complet.
- Si le nombre de points change, mettre à jour le `grep` du workflow, ce texte, et `CLAUDE.md` dans le même changement.
- Ne pas viser un vrai RPC ni de vrais jetons pour ce test.
