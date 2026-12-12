-- Institut 1801 : Observatoire, fonctions immédiates.
-- 1. Base des métiers et compétences (reprise des fiches métiers du site, enrichissable).
-- 2. Sources et références, liées aux articles, rapports et fiches métiers.
-- 3. Demandes d'étude personnalisée.

-- ---------------------------------------------------------------------------
-- 1. Métiers et compétences
-- ---------------------------------------------------------------------------
create table public.metiers (
  slug text primary key check (slug ~ '^[a-z0-9-]{2,80}$'),
  title text not null check (char_length(title) <= 160),
  family text not null check (char_length(family) <= 80),
  exposure text not null check (exposure in ('forte', 'moyenne', 'modérée')),
  summary text,
  aliases text[] not null default '{}',
  -- Code ROME de France Travail, pour croiser plus tard avec les données publiques de l'emploi.
  rome_code text check (rome_code ~ '^[A-N][0-9]{4}$'),
  status text not null default 'publie' check (status in ('brouillon', 'publie')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index metiers_family on public.metiers (family);
create trigger metiers_updated_at before update on public.metiers
  for each row execute function private.set_updated_at();

-- Tâches d'un métier : exposées à l'IA, ou qui restent humaines.
create table public.metier_tasks (
  metier_slug text not null references public.metiers (slug) on delete cascade on update cascade,
  kind text not null check (kind in ('exposee', 'preservee')),
  position smallint not null,
  label text not null check (char_length(label) <= 200),
  primary key (metier_slug, kind, position)
);

create table public.skills (
  slug text primary key check (slug ~ '^[a-z0-9-]{2,100}$'),
  label text not null unique check (char_length(label) <= 160),
  category text check (category in ('ia', 'numerique', 'relationnelle', 'metier', 'transversale')),
  description text,
  created_at timestamptz not null default now()
);

-- Compétences à renforcer pour un métier.
create table public.metier_skills (
  metier_slug text not null references public.metiers (slug) on delete cascade on update cascade,
  skill_slug text not null references public.skills (slug) on delete cascade on update cascade,
  position smallint not null default 0,
  primary key (metier_slug, skill_slug)
);
create index metier_skills_skill on public.metier_skills (skill_slug);

-- Passerelles vers d'autres métiers (fiche existante ou simple intitulé).
create table public.metier_bridges (
  metier_slug text not null references public.metiers (slug) on delete cascade on update cascade,
  position smallint not null,
  label text not null check (char_length(label) <= 160),
  target_slug text references public.metiers (slug) on delete set null on update cascade,
  primary key (metier_slug, position)
);
create index metier_bridges_target on public.metier_bridges (target_slug);

-- ---------------------------------------------------------------------------
-- 2. Sources et références
-- ---------------------------------------------------------------------------
create table public.sources (
  id uuid primary key default gen_random_uuid(),
  -- Référence complète telle qu'affichée (« Banque de France, Billet n° 463, 8 octobre 2026 »).
  label text not null check (char_length(label) <= 400),
  title text check (char_length(title) <= 300),
  publisher text check (char_length(publisher) <= 160),
  published_on date,
  url text unique check (url ~ '^https?://'),
  kind text not null default 'autre' check (kind in ('etude', 'rapport', 'statistique', 'institution', 'loi', 'presse', 'entreprise', 'autre')),
  -- Fiabilité : 1 = donnée publique ou étude à méthode publiée, 2 = source sérieuse, 3 = à recouper.
  reliability smallint check (reliability between 1 and 3),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index sources_label_sans_url on public.sources (label) where url is null;
create trigger sources_updated_at before update on public.sources
  for each row execute function private.set_updated_at();

-- Où une source est citée (articles du magazine, rapports, fiches métiers).
create table public.source_links (
  source_id uuid not null references public.sources (id) on delete cascade,
  target_type text not null check (target_type in ('article', 'report', 'metier')),
  target_slug text not null check (char_length(target_slug) <= 120),
  position smallint not null default 0,
  primary key (source_id, target_type, target_slug)
);
create index source_links_target on public.source_links (target_type, target_slug);

-- ---------------------------------------------------------------------------
-- 3. Demandes d'étude personnalisée (écrites par le serveur)
-- ---------------------------------------------------------------------------
create table public.study_requests (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete set null,
  name text not null check (char_length(name) <= 120),
  email text not null check (char_length(email) <= 254),
  organisation text not null check (char_length(organisation) <= 160),
  role text check (char_length(role) <= 120),
  org_type text not null check (char_length(org_type) <= 40),
  scope text not null check (scope in ('secteur', 'metiers', 'territoire', 'entreprise', 'autre')),
  subject text not null check (char_length(subject) <= 300),
  territory text check (char_length(territory) <= 160),
  objective text not null check (char_length(objective) between 10 and 5000),
  deadline text check (deadline in ('moins-3-mois', '3-6-mois', 'plus-6-mois', 'non-defini')),
  budget text check (budget in ('moins-5k', '5-15k', '15-50k', 'plus-50k', 'non-defini')),
  consent_at timestamptz not null,
  status text not null default 'nouveau' check (status in ('nouveau', 'qualifie', 'devis', 'signe', 'perdu')),
  engagement_id uuid references public.engagements (id) on delete set null,
  created_at timestamptz not null default now()
);
create index study_requests_user on public.study_requests (user_id);
create index study_requests_engagement on public.study_requests (engagement_id);
create index study_requests_created on public.study_requests (created_at);

-- ---------------------------------------------------------------------------
-- Droits et RLS
-- ---------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['metiers','metier_tasks','skills','metier_skills','metier_bridges','sources','source_links','study_requests']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Métiers et compétences : lecture publique des fiches publiées.
grant select on public.metiers, public.metier_tasks, public.skills, public.metier_skills, public.metier_bridges to anon, authenticated;
create policy "Métiers publiés" on public.metiers for select to anon, authenticated using (status = 'publie');
create policy "Tâches des métiers publiés" on public.metier_tasks for select to anon, authenticated
  using (exists (select 1 from public.metiers m where m.slug = metier_slug and m.status = 'publie'));
create policy "Compétences" on public.skills for select to anon, authenticated using (true);
create policy "Compétences des métiers publiés" on public.metier_skills for select to anon, authenticated
  using (exists (select 1 from public.metiers m where m.slug = metier_slug and m.status = 'publie'));
create policy "Passerelles des métiers publiés" on public.metier_bridges for select to anon, authenticated
  using (exists (select 1 from public.metiers m where m.slug = metier_slug and m.status = 'publie'));

-- Sources : lecture publique, sans les notes internes.
grant select (id, label, title, publisher, published_on, url, kind, reliability, created_at, updated_at)
  on public.sources to anon, authenticated;
grant select on public.source_links to anon, authenticated;
create policy "Sources" on public.sources for select to anon, authenticated using (true);
create policy "Liens des sources" on public.source_links for select to anon, authenticated using (true);

-- Demandes d'étude : chacun voit les siennes.
grant select on public.study_requests to authenticated;
create policy "Voir ses demandes d'étude" on public.study_requests
  for select to authenticated using ((select auth.uid()) = user_id);
