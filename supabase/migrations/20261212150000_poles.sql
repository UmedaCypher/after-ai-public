-- Institut 1801 : fonctions des quatre pôles (Observatoire, Académie, Business, Territoires).
-- Mêmes règles que le schéma initial : RLS partout, droits table par table, argent et formulaires
-- publics écrits uniquement par le serveur (clé secrète).

-- ---------------------------------------------------------------------------
-- Fonctions d'aide aux règles RLS (schéma privé, non exposé par l'API).
-- SECURITY DEFINER pour lire organization_members sans boucle de RLS ; elles ne renvoient
-- qu'un booléen sur la personne connectée (auth.uid()).
-- ---------------------------------------------------------------------------
grant usage on schema private to authenticated;

create or replace function private.is_org_member(org uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.organization_members m
                 where m.organization_id = org and m.user_id = (select auth.uid()));
$$;

create or replace function private.is_org_admin(org uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.organization_members m
                 where m.organization_id = org and m.user_id = (select auth.uid())
                   and m.role in ('owner', 'admin'));
$$;

-- Vrai si la personne connectée administre une organisation dont `member` fait partie.
create or replace function private.administers_user(member uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.organization_members a
                 join public.organization_members m on m.organization_id = a.organization_id
                 where a.user_id = (select auth.uid()) and a.role in ('owner', 'admin')
                   and m.user_id = member);
$$;

revoke all on function private.is_org_member(uuid), private.is_org_admin(uuid), private.administers_user(uuid) from public;
grant execute on function private.is_org_member(uuid), private.is_org_admin(uuid), private.administers_user(uuid) to authenticated;

-- ---------------------------------------------------------------------------
-- Commun : organisations (entreprises et collectivités), abonnements.
-- ---------------------------------------------------------------------------
alter table public.organizations
  add constraint organizations_org_type check (org_type is null or org_type in
    ('entreprise', 'collectivite', 'opco', 'branche', 'formation', 'emploi', 'institution', 'association', 'autre'));

-- Les membres voient toute leur organisation (et plus seulement leur propre ligne).
drop policy "Voir ses appartenances" on public.organization_members;
create policy "Voir les membres de ses organisations" on public.organization_members
  for select to authenticated using (private.is_org_member(organization_id));
drop policy "Voir ses organisations" on public.organizations;
create policy "Voir ses organisations" on public.organizations
  for select to authenticated using (private.is_org_member(id));

-- Un responsable voit le nom et la fonction des membres de son organisation.
create policy "Responsable : voir les profils des membres" on public.profiles
  for select to authenticated using (private.administers_user(id));

-- Abonnements : 1801+ (Académie) et Observatoire. `access_code` = accès offert par un code.
alter table public.subscriptions drop constraint subscriptions_plan_check;
alter table public.subscriptions add constraint subscriptions_plan_check check (plan in ('plus', 'observatoire'));
alter table public.orders drop constraint orders_kind_check;
alter table public.orders add constraint orders_kind_check
  check (kind in ('course', 'subscription', 'seats', 'report', 'engagement'));

-- Invitations dans une organisation. Le jeton n'est stocké que haché.
create table public.organization_invitations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  email text not null check (char_length(email) <= 254),
  role text not null default 'member' check (role in ('admin', 'member')),
  token_hash text not null unique,
  invited_by uuid references auth.users (id) on delete set null,
  expires_at timestamptz not null default now() + interval '14 days',
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);
create index organization_invitations_org on public.organization_invitations (organization_id);
create index organization_invitations_invited_by on public.organization_invitations (invited_by);

-- ---------------------------------------------------------------------------
-- Académie : accès, places attribuées par une organisation, attestations, « me prévenir ».
-- ---------------------------------------------------------------------------
alter table public.enrollments
  add column organization_id uuid references public.organizations (id) on delete set null;
create index enrollments_organization on public.enrollments (organization_id);

-- Un responsable suit la progression des membres de son organisation (pas leurs diagnostics).
create policy "Responsable : voir les inscriptions des membres" on public.enrollments
  for select to authenticated using (private.administers_user(user_id));
create policy "Responsable : voir la progression des membres" on public.course_progress
  for select to authenticated using (private.administers_user(user_id));

-- Accès à une formation pour la personne connectée : gratuite, inscription (achat, place, code),
-- ou abonnement 1801+ actif. SECURITY INVOKER : ne lit que ce que la personne peut lire.
create or replace function public.has_course_access(course text)
returns boolean language sql stable security invoker set search_path = ''
as $$
  select exists (select 1 from public.courses c where c.slug = course and c.price_cents = 0 and c.status = 'disponible')
      or exists (select 1 from public.enrollments e where e.course_slug = course and e.user_id = (select auth.uid()))
      or exists (select 1 from public.subscriptions s join public.courses c on c.slug = course and c.included_in_plus
                 where s.user_id = (select auth.uid()) and s.plan = 'plus' and s.status in ('trialing', 'active')
                   and (s.current_period_end is null or s.current_period_end > now()));
$$;
revoke all on function public.has_course_access(text) from public;
grant execute on function public.has_course_access(text) to authenticated;

-- Attestations, vérifiables publiquement par leur code (via le serveur).
create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null references public.courses (slug),
  full_name text not null check (char_length(full_name) between 2 and 120),
  issued_at timestamptz not null default now(),
  unique (user_id, course_slug)
);
create index certificates_course on public.certificates (course_slug);

-- « Me prévenir à l'ouverture » d'une formation annoncée.
create table public.course_notifications (
  id bigint generated always as identity primary key,
  email text not null check (char_length(email) <= 254),
  course_slug text not null references public.courses (slug) on delete cascade,
  user_id uuid references auth.users (id) on delete set null,
  consent_at timestamptz not null,
  notified_at timestamptz,
  created_at timestamptz not null default now(),
  unique (email, course_slug)
);
create index course_notifications_course on public.course_notifications (course_slug);
create index course_notifications_user on public.course_notifications (user_id);

-- ---------------------------------------------------------------------------
-- Codes d'accès (licences Business et Territoires : « 100 accès pour les habitants »).
-- Sans formation précisée, le code ouvre 1801+ jusqu'à `access_until`.
-- ---------------------------------------------------------------------------
create table public.access_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9-]{6,32}$'),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  engagement_id uuid,
  label text check (char_length(label) <= 120),
  course_slug text references public.courses (slug),
  access_until timestamptz,
  max_uses integer not null check (max_uses > 0),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  check (course_slug is not null or access_until is not null)
);
create index access_codes_org on public.access_codes (organization_id);
create index access_codes_course on public.access_codes (course_slug);

create table public.access_code_redemptions (
  code_id uuid not null references public.access_codes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  redeemed_at timestamptz not null default now(),
  primary key (code_id, user_id)
);
create index access_code_redemptions_user on public.access_code_redemptions (user_id);

-- ---------------------------------------------------------------------------
-- Business et Territoires : missions (diagnostic, formation collective, programme territorial…).
-- ---------------------------------------------------------------------------
create table public.engagements (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  offer text not null check (offer in ('diagnostic', 'formation_collective', 'accompagnement', 'licence',
                                       'etude', 'conference', 'diagnostic_territorial', 'programme_territorial')),
  title text not null check (char_length(title) <= 160),
  status text not null default 'devis' check (status in ('devis', 'signe', 'en_cours', 'livre', 'annule')),
  amount_cents integer check (amount_cents >= 0),
  starts_on date,
  ends_on date,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index engagements_org on public.engagements (organization_id);
create trigger engagements_updated_at before update on public.engagements
  for each row execute function private.set_updated_at();
alter table public.access_codes
  add constraint access_codes_engagement_fk foreign key (engagement_id) references public.engagements (id) on delete set null;
create index access_codes_engagement on public.access_codes (engagement_id);

-- Étapes d'une mission (programme de 3 à 6 mois : diagnostic, sensibilisation, formation, bilan…).
create table public.engagement_steps (
  id uuid primary key default gen_random_uuid(),
  engagement_id uuid not null references public.engagements (id) on delete cascade,
  position smallint not null default 0,
  title text not null check (char_length(title) <= 160),
  status text not null default 'a_venir' check (status in ('a_venir', 'en_cours', 'fait')),
  due_on date,
  done_on date
);
create index engagement_steps_engagement on public.engagement_steps (engagement_id, position);

-- Territoire couvert par une collectivité cliente.
create table public.territories (
  organization_id uuid primary key references public.organizations (id) on delete cascade,
  level text not null check (level in ('commune', 'epci', 'departement', 'region', 'bassin')),
  insee_code text check (insee_code ~ '^[0-9AB]{2,9}$'),
  population integer check (population >= 0),
  region text check (char_length(region) <= 80)
);

-- Ateliers, conférences, webinaires.
create table public.events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations (id) on delete set null,
  engagement_id uuid references public.engagements (id) on delete set null,
  title text not null check (char_length(title) <= 160),
  kind text not null check (kind in ('atelier', 'conference', 'webinaire')),
  audience text check (char_length(audience) <= 160),
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text check (char_length(location) <= 200),
  online boolean not null default false,
  capacity integer check (capacity > 0),
  is_public boolean not null default false,
  status text not null default 'brouillon' check (status in ('brouillon', 'ouvert', 'complet', 'termine', 'annule')),
  created_at timestamptz not null default now()
);
create index events_org on public.events (organization_id);
create index events_engagement on public.events (engagement_id);
create index events_starts on public.events (starts_at);

create table public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  user_id uuid references auth.users (id) on delete set null,
  name text not null check (char_length(name) <= 120),
  email text not null check (char_length(email) <= 254),
  attended boolean,
  consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  unique (event_id, email)
);
create index event_registrations_user on public.event_registrations (user_id);

-- ---------------------------------------------------------------------------
-- Observatoire : rapports, accès, contributions, statistiques des diagnostics.
-- ---------------------------------------------------------------------------
create table public.reports (
  slug text primary key check (slug ~ '^[a-z0-9-]{2,80}$'),
  title text not null check (char_length(title) <= 200),
  summary text,
  status text not null default 'brouillon' check (status in ('brouillon', 'publie')),
  access text not null default 'libre' check (access in ('libre', 'payant', 'abonnes')),
  price_cents integer not null default 0 check (price_cents >= 0),
  -- Chemin du fichier dans le bucket privé `rapports` (lien signé délivré par le serveur).
  file_path text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger reports_updated_at before update on public.reports
  for each row execute function private.set_updated_at();

create table public.report_access (
  user_id uuid not null references auth.users (id) on delete cascade,
  report_slug text not null references public.reports (slug) on delete cascade,
  source text not null check (source in ('purchase', 'organization', 'gift')),
  order_id uuid references public.orders (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (user_id, report_slug)
);
create index report_access_report on public.report_access (report_slug);
create index report_access_order on public.report_access (order_id);

create table public.observatory_contributions (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete set null,
  name text check (char_length(name) <= 120),
  email text check (char_length(email) <= 254),
  metier text check (char_length(metier) <= 120),
  sector text check (char_length(sector) <= 120),
  kind text not null check (kind in ('temoignage', 'donnees', 'usage', 'autre')),
  message text not null check (char_length(message) between 10 and 5000),
  may_publish boolean not null default false,
  consent_at timestamptz not null,
  status text not null default 'nouveau' check (status in ('nouveau', 'lu', 'retenu', 'ecarte')),
  created_at timestamptz not null default now()
);
create index observatory_contributions_user on public.observatory_contributions (user_id);

-- Diagnostics anonymes (sans compte) acceptés, écrits par le serveur ; chiffres recalculés côté serveur.
alter table public.diagnostic_results alter column user_id drop not null;
alter table public.diagnostic_results
  add column hours_week numeric(5,1) check (hours_week between 0 and 100),
  add column gain_low numeric(5,1) check (gain_low >= 0),
  add column gain_high numeric(5,1) check (gain_high >= 0);
create index diagnostic_results_metier on public.diagnostic_results (metier_slug, created_at);

-- Statistiques par métier, réservées au serveur. Un métier n'apparaît qu'à partir de 10 diagnostics,
-- pour qu'aucune réponse ne soit reconnaissable.
create or replace function public.diagnostic_stats(since timestamptz default now() - interval '365 days')
returns table (metier_slug text, responses bigint, hours_week numeric, gain_low numeric, gain_high numeric)
language sql stable security invoker set search_path = ''
as $$
  select d.metier_slug, count(*), round(avg(d.hours_week), 1), round(avg(d.gain_low), 1), round(avg(d.gain_high), 1)
  from public.diagnostic_results d
  where d.metier_slug is not null and d.created_at >= since and d.hours_week is not null
  group by d.metier_slug
  having count(*) >= 10
  order by count(*) desc;
$$;
revoke all on function public.diagnostic_stats(timestamptz) from public;

-- Bilan d'une mission (rapport final d'un programme territorial ou d'une licence), réservé au serveur.
create or replace function public.engagement_report(engagement uuid)
returns table (registrations bigint, attended bigint, codes_redeemed bigint, learners bigint, courses_completed bigint, modules_validated bigint)
language sql stable security invoker set search_path = ''
as $$
  with learners as (
    select distinct r.user_id from public.access_code_redemptions r
    join public.access_codes c on c.id = r.code_id where c.engagement_id = engagement
  )
  select
    (select count(*) from public.event_registrations er join public.events e on e.id = er.event_id where e.engagement_id = engagement),
    (select count(*) from public.event_registrations er join public.events e on e.id = er.event_id where e.engagement_id = engagement and er.attended),
    (select count(*) from public.access_code_redemptions r join public.access_codes c on c.id = r.code_id where c.engagement_id = engagement),
    (select count(*) from learners),
    (select count(*) from public.enrollments en where en.user_id in (select user_id from learners) and en.completed_at is not null),
    (select count(*) from public.course_progress p where p.user_id in (select user_id from learners));
$$;
revoke all on function public.engagement_report(uuid) from public;

-- ---------------------------------------------------------------------------
-- Droits et RLS des nouvelles tables.
-- ---------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['organization_invitations','certificates','course_notifications','access_codes',
                           'access_code_redemptions','engagements','engagement_steps','territories','events',
                           'event_registrations','reports','report_access','observatory_contributions']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Invitations : gérées par les responsables de l'organisation (le jeton reste côté serveur).
grant select (id, organization_id, email, role, invited_by, expires_at, accepted_at, created_at), delete
  on public.organization_invitations to authenticated;
create policy "Responsable : voir les invitations" on public.organization_invitations
  for select to authenticated using (private.is_org_admin(organization_id));
create policy "Responsable : annuler une invitation" on public.organization_invitations
  for delete to authenticated using (private.is_org_admin(organization_id) and accepted_at is null);

-- Attestations : chacun voit les siennes ; un responsable, celles de ses membres.
grant select on public.certificates to authenticated;
create policy "Voir ses attestations" on public.certificates
  for select to authenticated using ((select auth.uid()) = user_id or private.administers_user(user_id));

-- « Me prévenir » : chacun voit et retire ses demandes.
grant select, delete on public.course_notifications to authenticated;
create policy "Voir ses alertes" on public.course_notifications
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Retirer ses alertes" on public.course_notifications
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Codes d'accès : visibles par les responsables de l'organisation ; utilisations : les siennes.
grant select on public.access_codes, public.access_code_redemptions to authenticated;
create policy "Responsable : voir ses codes" on public.access_codes
  for select to authenticated using (private.is_org_admin(organization_id));
create policy "Voir ses utilisations de code" on public.access_code_redemptions
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Responsable : voir les utilisations de ses codes" on public.access_code_redemptions
  for select to authenticated using (exists (
    select 1 from public.access_codes c where c.id = code_id and private.is_org_admin(c.organization_id)));

-- Missions et étapes : visibles par les membres de l'organisation, sans les notes internes.
grant select (id, organization_id, offer, title, status, amount_cents, starts_on, ends_on, created_at, updated_at)
  on public.engagements to authenticated;
create policy "Voir les missions de son organisation" on public.engagements
  for select to authenticated using (private.is_org_member(organization_id));
grant select on public.engagement_steps, public.territories to authenticated;
create policy "Voir les étapes des missions" on public.engagement_steps
  for select to authenticated using (exists (
    select 1 from public.engagements e where e.id = engagement_id and private.is_org_member(e.organization_id)));
create policy "Voir son territoire" on public.territories
  for select to authenticated using (private.is_org_member(organization_id));

-- Événements : publics s'ils sont publiés ; sinon visibles par l'organisation concernée.
grant select on public.events to anon, authenticated;
create policy "Événements publics" on public.events
  for select to anon, authenticated using (is_public and status in ('ouvert', 'complet', 'termine'));
create policy "Événements de son organisation" on public.events
  for select to authenticated using (organization_id is not null and private.is_org_member(organization_id));
grant select on public.event_registrations to authenticated;
create policy "Voir ses inscriptions aux événements" on public.event_registrations
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Responsable : voir les inscrits" on public.event_registrations
  for select to authenticated using (exists (
    select 1 from public.events e where e.id = event_id and e.organization_id is not null and private.is_org_admin(e.organization_id)));

-- Rapports : fiches publiées lisibles par tous (le fichier passe par le serveur).
grant select (slug, title, summary, status, access, price_cents, published_at) on public.reports to anon, authenticated;
create policy "Rapports publiés" on public.reports
  for select to anon, authenticated using (status = 'publie');
grant select on public.report_access to authenticated;
create policy "Voir ses accès aux rapports" on public.report_access
  for select to authenticated using ((select auth.uid()) = user_id);

-- Contributions : chacun voit les siennes ; écriture par le serveur.
grant select on public.observatory_contributions to authenticated;
create policy "Voir ses contributions" on public.observatory_contributions
  for select to authenticated using ((select auth.uid()) = user_id);

-- Bucket privé des rapports (sur Supabase uniquement ; ignoré sans le schéma storage).
do $$
begin
  if exists (select 1 from pg_namespace where nspname = 'storage') then
    insert into storage.buckets (id, name, public) values ('rapports', 'rapports', false) on conflict (id) do nothing;
  end if;
end $$;
