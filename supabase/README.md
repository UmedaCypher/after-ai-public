# Supabase : mise en route

Base de données et comptes de l'Institut 1801. Tant que les variables Supabase ne sont pas définies,
le site fonctionne comme avant : formulaires dans D1, pages compte fermées.

## Contenu

- `migrations/20261212140000_schema_initial.sql` : tables, droits et règles RLS.
  - `profiles` (un par compte, créé automatiquement), `organizations`, `organization_members`
  - Académie : `courses` (copie du catalogue), `orders`, `subscriptions` (1801+), `enrollments`, `course_progress`
  - `diagnostic_results`
  - `waitlist`, `contact_requests` (reprises de D1, écrites seulement par le serveur)
- `migrations/20261212150000_poles.sql` : fonctions des quatre pôles.
  - Commun : organisations visibles par leurs membres, invitations, codes d'accès (licences entreprise ou territoire)
  - Observatoire : `reports` + bucket privé `rapports`, `report_access`, `observatory_contributions`,
    diagnostics anonymes et `diagnostic_stats()` (10 réponses minimum par métier)
  - Académie : `has_course_access()`, `certificates` (code vérifiable), `course_notifications` (« me prévenir »)
  - Business et Territoires : `engagements` (missions) et `engagement_steps`, `territories`, `events` et
    `event_registrations`, `engagement_report()` (chiffres du rapport final)
  - Un responsable d'organisation voit la progression de ses membres, jamais leurs diagnostics.
- `migrations/20261212160000_observatoire.sql` : base des métiers et compétences (`metiers`, `metier_tasks`,
  `skills`, `metier_skills`, `metier_bridges`), sources et références (`sources`, `source_links` vers articles,
  rapports et fiches), demandes d'étude (`study_requests`, formulaire de la page Observatoire, recopiées dans D1).
- `seed-observatoire.sql` : fiches métiers et sources des articles, générées depuis `content/` par
  `npm run supabase:observatoire`. Rejouable : met à jour sans effacer ce qui a été ajouté à la main.
- `seed-courses.sql` : catalogue de l'Académie, généré depuis `lib/catalogue.ts` par `npm run supabase:courses`.

Ce qui touche à l'argent (commandes, abonnements, accès payants) n'est jamais écrit par le navigateur :
seul le serveur, avec la clé secrète, peut le faire. Une personne connectée ne lit que ses propres lignes.

## Première installation

1. Créer le projet Supabase (région Europe, Paris `eu-west-3` de préférence).
2. **SQL Editor** : exécuter les fichiers de `migrations/` dans l'ordre, puis `seed-courses.sql` et `seed-observatoire.sql`.
3. **Authentication > URL Configuration** :
   - Site URL : `https://institut1801.fr`
   - Redirect URLs : `https://institut1801.fr/auth/callback/**`, `https://after-ai.reliques-contact.workers.dev/auth/callback/**` et `http://localhost:3000/auth/callback/**`
4. **Authentication > Emails > SMTP** : le serveur d'envoi par défaut de Supabase n'écrit qu'aux membres
   de l'équipe du projet, avec un plafond très bas. Brancher Brevo (Authentication > Emails > SMTP Settings,
   *Enable custom SMTP*) : hôte `smtp-relay.brevo.com`, port `587`, identifiant = « Login » affiché dans Brevo >
   SMTP & API, mot de passe = une clé SMTP créée au même endroit (saisie seulement dans Supabase), expéditeur
   `contact@institut1801.fr`, nom « Institut 1801 ». Le domaine doit d'abord être authentifié dans Brevo.
   Modèles de mails (Authentication > Emails > Templates) : `templates/connexion.html` (Magic Link), `templates/confirmation.html` (Confirm signup), `templates/mot-de-passe.html` (Reset Password).
   Comptes avec mot de passe : Authentication > Sign In / Providers > Email, garder « Confirm email » activé ; longueur minimale du mot de passe : 10.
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

## Gestion courante (en attendant une interface d'administration)

Depuis le Table Editor de Supabase :
- **Mission** : ligne dans `organizations` (si nouvelle), puis `engagements` et ses `engagement_steps`.
  Les membres de l'organisation la voient dans Mon compte > Mon organisation.
- **Places de formation** : champ `seats` de l'organisation ; les responsables les attribuent eux-mêmes.
- **Codes d'accès** : ligne dans `access_codes` (code en majuscules, `max_uses`, et soit `course_slug`,
  soit `access_until` pour ouvrir 1801+ jusqu'à cette date). Rattacher `engagement_id` pour le rapport final.
- **Événement** : ligne dans `events` avec `is_public = true` et `status = 'ouvert'` pour ouvrir les inscriptions
  (route `/api/evenements/inscription/`).
- **Rapport** : fichier déposé dans le bucket `rapports`, ligne dans `reports` avec `file_path`, puis
  `status = 'publie'`. Téléchargement par `/api/rapports/<slug>/`.
- **Demandes d'étude** : table `study_requests` (statut `nouveau` → `qualifie` → `devis` → `signe` ou `perdu` ;
  `engagement_id` relie la mission une fois signée). Elles apparaissent aussi dans le tableau de prospection.
- **Sources** : compléter `publisher`, `published_on`, `kind` et `reliability` (1 = donnée publique ou méthode publiée,
  3 = à recouper) ; `internal_notes` n'est jamais visible du public.
- **Accès aux formations** (virement, en attendant Stripe) : table `access_requests`. À réception du virement
  portant la référence (`I1801-XXXXXX`), passer `status` à `paye`. Cela crée le droit dans `course_grants` pour
  l'e-mail, et l'inscription dans `enrollments` dès que la personne a (ou crée) un compte avec cette adresse.
  En attendant l'ouverture des comptes, envoyer la valeur de la colonne `lien` (ouvre la formation sur
  `max_devices` appareils ; augmenter ce nombre si besoin). Pour une organisation, ajouter une ligne dans
  `course_grants` par apprenant (e-mail en minuscules, `course_slug`). Le contrôle est fait côté serveur
  (middleware) : seul le premier module d'une formation payante est libre.
- **Chiffres** : `select * from diagnostic_stats();` et `select * from engagement_report('<id de la mission>');`

## Code administrateur (relecture des formations)

Secret `ADMIN_ACCESS_CODE` du Worker (Cloudflare > Workers > after-ai > Settings > Variables and secrets, type Secret) : 16 à 32 caractères, lettres, chiffres et tirets. Saisi dans « Un code d'accès ? » sur /compte/ (connecté), il ouvre toutes les formations payantes sur l'appareil, sans rien écrire en base. Changer le secret suffit à le révoquer pour les prochaines saisies ; un appareil déjà ouvert le reste jusqu'à effacement de ses cookies.
