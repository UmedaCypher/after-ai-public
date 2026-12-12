# Supabase : mise en route

Base de données et comptes de l'Institut 1801. Tant que les variables Supabase ne sont pas définies,
le site fonctionne comme avant : formulaires dans D1, pages compte fermées.

## Contenu

- `migrations/20261212140000_schema_initial.sql` : tables, droits et règles RLS.
  - `profiles` (un par compte, créé automatiquement), `organizations`, `organization_members`
  - Académie : `courses` (copie du catalogue), `orders`, `subscriptions` (1801+), `enrollments`, `course_progress`
  - `diagnostic_results`
  - `waitlist`, `contact_requests` (reprises de D1, écrites seulement par le serveur)
- `seed-courses.sql` : catalogue de l'Académie, généré depuis `lib/catalogue.ts` par `npm run supabase:courses`.

Ce qui touche à l'argent (commandes, abonnements, accès payants) n'est jamais écrit par le navigateur :
seul le serveur, avec la clé secrète, peut le faire. Une personne connectée ne lit que ses propres lignes.

## Première installation

1. Créer le projet Supabase (région Europe, Paris `eu-west-3` de préférence).
2. **SQL Editor** : exécuter `migrations/20261212140000_schema_initial.sql`, puis `seed-courses.sql`.
3. **Authentication > URL Configuration** :
   - Site URL : `https://after-ai.reliques-contact.workers.dev` (puis le domaine définitif)
   - Redirect URLs : `https://after-ai.reliques-contact.workers.dev/auth/callback/**` et `http://localhost:3000/auth/callback/**`
4. **Authentication > Emails > SMTP** : le serveur d'envoi par défaut de Supabase n'écrit qu'aux membres
   de l'équipe du projet, avec un plafond très bas. Avant d'ouvrir les comptes au public, brancher un
   SMTP (Brevo, Resend…) avec une adresse de l'Institut 1801.
5. **Clés** (Settings > API Keys) :
   - URL du projet et clé *publishable* : dans `wrangler.jsonc > vars` (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`), déjà renseignées.
   - Clé *secret* : uniquement en secret Cloudflare, tableau de bord > Workers > after-ai > Settings >
     Variables and Secrets > Add > type Secret, nom `SUPABASE_SECRET_KEY`. Jamais dans le dépôt.
6. Passer `comptes: true` dans `lib/site.ts` pour afficher « Mon compte » dans l'en-tête.

## Développement local

Copier `.dev.vars.example` en `.dev.vars` et le remplir (le fichier est ignoré par git).

## Évolutions du schéma

Ajouter un fichier daté dans `migrations/`, l'exécuter dans le SQL Editor, puis mettre à jour
`lib/supabase/types.ts`. Tester les règles RLS avant (voir la PR d'origine pour la méthode).
