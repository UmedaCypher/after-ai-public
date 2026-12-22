# After ai

Plateforme d'adaptation à l'IA : comprendre, se situer, se former, agir.
Front end en Next.js + Tailwind CSS, déployé sur Cloudflare Workers via [OpenNext](https://opennext.js.org/cloudflare).

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement Next.js |
| `npm run build` | Build Next.js |
| `npm run preview` | Build OpenNext + aperçu local dans le runtime Workers |
| `npm run deploy` | Build OpenNext + déploiement sur Cloudflare |

## Structure

```
app/(site)/        pages publiques (accueil, diagnostic, Académie, CPF, reconversion, entreprises, articles…)
components/        en-tête, pied de page, diagnostic, annuaire CPF, formulaire de contact
content/           articles et fiches métier en Markdown (provisoire, remplacé par Payload)
lib/               données du site et accès au contenu
scripts/           conversion du Markdown en JSON au build
```

Le groupe de routes `app/(site)/` laisse la place à `app/(payload)/` pour l'administration Payload CMS.

## La une d'Actualités

Le haut de `/actualites/` affiche automatiquement les articles les plus récents (champ `date`).
Pour garder un article en tête, ajouter `epingle: true` dans son en-tête Markdown, puis retirer
la ligne pour revenir à l'ordre automatique. Si plusieurs articles sont épinglés, le plus récent l'emporte.

## Prochaines étapes

- Backend : Payload CMS (articles, fiches métier, annuaire CPF), comptes particulier et pro, recherche, vidéo.
- Brancher le formulaire de contact et la lettre d'information.
- Version anglaise.
- Retirer le `noindex` au lancement.
