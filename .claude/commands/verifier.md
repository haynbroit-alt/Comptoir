Lancer le test de sécurité de Comptoir et n’annoncer le succès que s’il est prouvé.

```bash
npm test
```

Exiger exactement `BILAN: 27 réussis, 0 échoués` et `erreurs JS: []`. Sur une PR ou un push, vérifier aussi que le workflow GitHub `Tests` est vert sur le commit. Ne pas déclarer victoire avec le seul test local.
