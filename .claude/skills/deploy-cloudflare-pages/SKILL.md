---
name: deploy-cloudflare-pages
description: Héberger Comptoir uniquement sur Cloudflare Pages, après accord explicite du propriétaire, et prouver l’URL. Jamais GitHub Pages, Vercel ou Netlify.
---

# Résultat attendu

Une URL Cloudflare Pages qui charge `index.html`, seulement après un oui explicite du propriétaire. Aujourd’hui la page n’est pas hébergée (`has_pages` GitHub est faux ; aucun projet Pages n’est branché sur ce dépôt).

## Règles non négociables

- **Uniquement Cloudflare Pages.** Jamais GitHub Pages, Vercel, Netlify, ni un autre hébergeur.
- **Aucun déploiement public sans accord explicite du propriétaire.** Un `wrangler deploy` ou un branchement du dépôt est visible par tout le monde. S’arrêter au plan et au brouillon de commande tant que le oui n’est pas là.
- Le README de `main` mentionne encore GitHub Pages : cette phrase est caduque pour tout agent. Ne pas l’activer, ne pas la suivre.
- Ne pas acheter de domaine, ne pas lier un nom payant, sans accord.

## Comment faire (après accord)

Site statique à la racine du dépôt (`index.html`). Sur le compte Cloudflare déjà utilisé pour les autres sites du propriétaire, créer un projet Pages branché sur `haynbroit-alt/Comptoir`, branche `main` (ou le commit validé), répertoire `/`, sans commande de build.

`wrangler.toml` n’est pas sur `main`. Ne pas en inventer un ni lancer `wrangler deploy` pour « avancer ». S’il faut un fichier de config, le proposer dans une PR, attendre l’accord, puis déployer.

Après déploiement : donner l’URL, ouvrir la page, vérifier que la caisse s’affiche. Ne pas dire « c’est en ligne » sans cette preuve. La lecture Solana et les taux exigent un hébergement qui n’est pas un bac à sable réseau.
