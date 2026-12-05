---
name: save-usage
description: Réduire la consommation de jetons dans ce dépôt. Interdit Fable 5.2 et tout modèle Fable ou de rang Opus ; rester sur Sonnet à effort moyen.
---

# Résultat attendu

La tâche est faite avec Sonnet à effort moyen, le moins de contexte possible, et s’arrête dès que le résultat est prouvé.

## Modèle — non négociable

Fable 5.2 a déjà épuisé le quota hebdomadaire. **Ne jamais utiliser Fable 5.2, ni un autre modèle Fable, ni un modèle de rang Opus, dans ce dépôt.**

Sonnet, effort moyen, pour tout (code, relecture, rédaction). Si une tâche semble exiger un modèle plus gros, s’arrêter et le dire au propriétaire. Ne pas changer de modèle tout seul.

Dans l’interface Claude Code, laisser le modèle sur Sonnet. Ne pas sélectionner Fable ni Opus. `.claude/settings.json` fixe `"model": "sonnet"`.

## Lire peu

- Ouvrir seulement les fichiers utiles à la tâche.
- Pour `index.html` (~1100 lignes), utiliser `grep` et des plages de lignes, jamais le fichier entier.
- Ne pas lire `package-lock.json`, `node_modules/`, les images (`sec_end.png`, captures), les journaux, ni les fichiers listés dans `.claudeignore`.

## Agir court

- Planifier en quelques lignes, puis agir. Regrouper les modifications.
- Une mission à la fois. Ne pas ouvrir un second chantier dans la même session.
- Si `index.html` ou les tests changent : lancer `npm test` seulement. Si seuls les fichiers d’instructions changent : laisser la CI jouer la suite.
- Ne pas recoller ni résumer de longues sorties. Citer le bilan ou l’URL qui prouve le résultat.
- S’arrêter dès que c’est prouvé. Pas d’extra non demandé (refacto, docs, « pour plus tard »).
- Vers 60 % de contexte : `/compact` ou une session neuve, plutôt que continuer à tout relire.
