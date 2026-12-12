-- Institut 1801 : schéma initial Supabase.
--
-- Règles :
-- - RLS activé sur toutes les tables du schéma public (exposé par l'API Data).
-- - Droits accordés table par table : rien n'est ouvert à `anon` sauf la lecture du catalogue.
-- - Tout ce qui touche à l'argent (commandes, abonnements, inscriptions payantes) et aux formulaires
--   publics n'est écrit que côté serveur, avec la clé secrète (qui contourne RLS).
-- - Les droits ne reposent jamais sur user_metadata (modifiable par l'utilisateur).

-- Fonctions internes, hors du schéma exposé.
create schema if not exists private;
revoke all on schema private from public;

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Profils : un par compte, créé automatiquement à l'inscription.
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text check (char_length(full_name) <= 120),
  account_type text not null default 'particulier' check (account_type in ('particulier', 'pro')),
  organisation text check (char_length(organisation) <= 160),
  job_title text check (char_length(job_title) <= 120),
  -- Fiche métier de l'Observatoire (/carriere/metiers/[slug]/), si la personne l'a choisie.
  metier_slug text check (char_length(metier_slug) <= 80),
  newsletter boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_updated_at before update on public.profiles
  for each row execute function private.set_updated_at();

-- Crée le profil à l'inscription. SECURITY DEFINER nécessaire (écrit dans public depuis auth),
-- rangée dans `private` pour ne pas être appelable par l'API. Aucune donnée de user_metadata
-- n'y sert à décider d'un droit : seul le nom et le type de compte sont repris.
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, account_type)
  values (
    new.id,
    left(new.raw_user_meta_data ->> 'full_name', 120),
    case when new.raw_user_meta_data ->> 'account_type' = 'pro' then 'pro' else 'particulier' end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function private.handle_new_user() from public;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

-- ---------------------------------------------------------------------------
-- Organisations (comptes pro : une entreprise, une collectivité, un OPCO…).
-- ---------------------------------------------------------------------------
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 160),
  org_type text check (char_length(org_type) <= 40),
  siret text check (siret ~ '^[0-9]{14}$'),
  -- Nombre de places de formation achetées pour les membres.
  seats integer not null default 0 check (seats >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger organizations_updated_at before update on public.organizations
  for each row execute function private.set_updated_at();

create table public.organization_members (
  organization_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);
create index organization_members_user on public.organization_members (user_id);

-- ---------------------------------------------------------------------------
-- Académie : catalogue, inscriptions, progression.
-- ---------------------------------------------------------------------------
-- Copie du catalogue (lib/catalogue.ts) pour rattacher achats et inscriptions.
-- Le contenu des formations reste dans le code (puis dans Payload).
create table public.courses (
  slug text primary key check (slug ~ '^[a-z0-9-]{2,80}$'),
  title text not null,
  status text not null default 'bientot' check (status in ('disponible', 'bientot', 'archive')),
  price_cents integer not null default 0 check (price_cents >= 0),
  currency text not null default 'EUR',
  included_in_plus boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger courses_updated_at before update on public.courses
  for each row execute function private.set_updated_at();

-- Commandes (formation à l'unité ou abonnement 1801+). Écrites par le serveur (paiement).
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  organization_id uuid references public.organizations (id) on delete set null,
  kind text not null check (kind in ('course', 'subscription', 'seats')),
  course_slug text references public.courses (slug),
  quantity integer not null default 1 check (quantity > 0),
  amount_cents integer not null check (amount_cents >= 0),
  currency text not null default 'EUR',
  status text not null default 'pending' check (status in ('pending', 'paid', 'refunded', 'failed', 'cancelled')),
  provider text not null default 'stripe',
  provider_ref text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (user_id is not null or organization_id is not null)
);
create index orders_user on public.orders (user_id);
create index orders_organization on public.orders (organization_id);
create index orders_course on public.orders (course_slug);
create trigger orders_updated_at before update on public.orders
  for each row execute function private.set_updated_at();

-- Abonnement 1801+.
create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null default 'plus' check (plan in ('plus')),
  status text not null check (status in ('trialing', 'active', 'past_due', 'cancelled', 'expired')),
  current_period_end timestamptz,
  provider text not null default 'stripe',
  provider_ref text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index subscriptions_user on public.subscriptions (user_id);
create trigger subscriptions_updated_at before update on public.subscriptions
  for each row execute function private.set_updated_at();

-- Accès d'une personne à une formation.
create table public.enrollments (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null references public.courses (slug),
  source text not null check (source in ('free', 'purchase', 'subscription', 'organization', 'gift')),
  order_id uuid references public.orders (id) on delete set null,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  primary key (user_id, course_slug)
);
create index enrollments_course on public.enrollments (course_slug);
create index enrollments_order on public.enrollments (order_id);

-- Modules terminés (remplace la progression gardée dans le navigateur).
create table public.course_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null references public.courses (slug),
  module_slug text not null check (char_length(module_slug) <= 80),
  quiz_score smallint check (quiz_score between 0 and 100),
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, module_slug)
);
create index course_progress_course on public.course_progress (course_slug);

-- ---------------------------------------------------------------------------
-- Diagnostic « Votre semaine, vue par l'IA » : résultats enregistrés par les comptes.
-- ---------------------------------------------------------------------------
create table public.diagnostic_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  metier_slug text check (char_length(metier_slug) <= 80),
  answers jsonb not null,
  result jsonb not null,
  created_at timestamptz not null default now(),
  check (pg_column_size(answers) < 20000 and pg_column_size(result) < 20000)
);
create index diagnostic_results_user on public.diagnostic_results (user_id, created_at desc);

-- ---------------------------------------------------------------------------
-- Formulaires publics (repris de D1). Écrits uniquement par le serveur.
-- ---------------------------------------------------------------------------
create table public.waitlist (
  id bigint generated always as identity primary key,
  email text not null unique check (char_length(email) <= 254),
  profile text,
  source text,
  consent_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table public.contact_requests (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  organisation text,
  role text,
  org_type text not null,
  subject text not null,
  message text not null,
  consent_at timestamptz not null,
  status text not null default 'nouveau',
  created_at timestamptz not null default now()
);
create index contact_requests_created on public.contact_requests (created_at);

-- ---------------------------------------------------------------------------
-- Droits et RLS.
-- ---------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['profiles','organizations','organization_members','courses','orders','subscriptions',
                           'enrollments','course_progress','diagnostic_results','waitlist','contact_requests']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Catalogue : lecture publique.
grant select on public.courses to anon, authenticated;
create policy "Catalogue lisible par tous" on public.courses
  for select to anon, authenticated using (true);

-- Profil : chacun lit et modifie le sien. Pas d'insertion directe (trigger), pas de suppression
-- (on supprime le compte, le profil suit).
grant select, update (full_name, account_type, organisation, job_title, metier_slug, newsletter)
  on public.profiles to authenticated;
create policy "Lire son profil" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "Modifier son profil" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Organisations : visibles par leurs membres. Création et gestion côté serveur.
grant select on public.organizations, public.organization_members to authenticated;
create policy "Voir ses appartenances" on public.organization_members
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Voir ses organisations" on public.organizations
  for select to authenticated
  using (exists (
    select 1 from public.organization_members m
    where m.organization_id = organizations.id and m.user_id = (select auth.uid())
  ));

-- Commandes, abonnements : lecture seule de ses propres lignes.
grant select on public.orders, public.subscriptions to authenticated;
create policy "Voir ses commandes" on public.orders
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Voir ses abonnements" on public.subscriptions
  for select to authenticated using ((select auth.uid()) = user_id);

-- Inscriptions : lecture des siennes ; inscription directe permise seulement aux formations gratuites
-- et disponibles. Les accès payants sont créés par le serveur après paiement.
grant select, insert on public.enrollments to authenticated;
create policy "Voir ses inscriptions" on public.enrollments
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "S'inscrire à une formation gratuite" on public.enrollments
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and source = 'free'
    and order_id is null
    and completed_at is null
    and exists (
      select 1 from public.courses c
      where c.slug = course_slug and c.price_cents = 0 and c.status = 'disponible'
    )
  );

-- Progression : chacun gère la sienne, sur une formation où il est inscrit.
grant select, insert, update, delete on public.course_progress to authenticated;
create policy "Voir sa progression" on public.course_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Ajouter sa progression" on public.course_progress
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.enrollments e
      where e.user_id = (select auth.uid()) and e.course_slug = course_progress.course_slug
    )
  );
create policy "Modifier sa progression" on public.course_progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Effacer sa progression" on public.course_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Diagnostic : chacun enregistre, lit et supprime les siens.
grant select, insert, delete on public.diagnostic_results to authenticated;
create policy "Voir ses diagnostics" on public.diagnostic_results
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Enregistrer son diagnostic" on public.diagnostic_results
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Supprimer son diagnostic" on public.diagnostic_results
  for delete to authenticated using ((select auth.uid()) = user_id);

-- waitlist, contact_requests : RLS actif, aucune politique, aucun droit pour anon/authenticated.
-- Seul le serveur (clé secrète) y écrit et y lit.
