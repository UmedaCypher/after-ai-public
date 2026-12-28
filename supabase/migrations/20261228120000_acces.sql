-- ===========================================================================
-- Accès aux formations payantes, réglées par virement puis par Stripe.
-- Parcours : demande sur le site (access_requests, statut « demande ») → virement reçu → Quentin passe la ligne
-- en « paye » dans le Table Editor → un droit est créé pour l'e-mail (course_grants) → l'inscription (enrollments)
-- est créée tout de suite si le compte existe, sinon à la création du compte avec cette adresse.
-- En attendant l'ouverture des comptes, la colonne « lien » donne un lien d'accès personnel à envoyer au client.
-- Aucune politique RLS : ces tables ne sont lues et écrites que par le serveur (clé secrète).
-- ===========================================================================

-- Les formations telles que les parcours les nomment (lib/courses), nécessaires aux clés étrangères.
insert into public.courses (slug, title, status, price_cents) values
  ('l-ia-par-ou-commencer', 'L''IA, par où commencer ?', 'disponible', 0),
  ('utiliser-l-ia-au-travail', 'Utiliser l’IA au travail', 'disponible', 4900),
  ('ia-agents-service-public', 'L’IA pour les agents du service public', 'disponible', 7900),
  ('accompagner-ses-publics-face-a-l-ia', 'Accompagner ses publics face à l’IA', 'disponible', 7900),
  ('chercher-un-emploi-avec-l-ia', 'Chercher un emploi avec l’IA', 'disponible', 4900),
  ('comptes-rendus-de-reunion', 'Comptes rendus de réunion avec l’IA', 'disponible', 1900),
  ('comprendre-l-ia-et-son-metier', 'Comprendre l’IA et ses conséquences sur son métier', 'disponible', 4900),
  ('utiliser-l-ia-en-securite', 'Utiliser l’IA en sécurité au travail', 'disponible', 1900),
  ('ecrire-plus-vite-et-mieux', 'Écrire plus vite et mieux avec l’IA', 'disponible', 1900),
  ('analyser-documents-et-chiffres', 'Analyser documents et chiffres avec l’IA', 'disponible', 1900),
  ('rechercher-et-verifier-l-information', 'Rechercher et vérifier l’information avec l’IA', 'disponible', 1900),
  ('creer-son-assistant-ia', 'Créer son assistant IA', 'disponible', 1900),
  ('automatiser-ses-taches-administratives', 'Automatiser ses tâches administratives', 'disponible', 1900),
  ('devenir-un-professionnel-augmente', 'Devenir un professionnel augmenté par l’IA', 'disponible', 4900),
  ('ia-metiers-administratifs', 'L’IA pour les métiers administratifs', 'disponible', 7900),
  ('ia-relation-client', 'L’IA pour la relation client', 'disponible', 7900),
  ('ia-comptabilite-gestion', 'L’IA pour la comptabilité et la gestion', 'disponible', 7900),
  ('ia-ressources-humaines', 'L’IA pour les ressources humaines', 'disponible', 7900),
  ('ia-communication-marketing', 'L’IA pour la communication et le marketing', 'disponible', 7900),
  ('ia-commerciaux', 'L’IA pour les commerciaux', 'disponible', 7900),
  ('ia-juridique', 'L’IA pour les métiers du droit', 'disponible', 7900),
  ('coder-avec-l-ia', 'Développer avec l’IA', 'disponible', 7900),
  ('ia-managers', 'Manager une équipe qui travaille avec l’IA', 'disponible', 7900),
  ('piloter-l-ia-dans-sa-pme', 'Piloter l’IA dans sa PME', 'disponible', 9900),
  ('elus-decideurs-ia-emploi-territoire', 'Élus et décideurs publics : l’IA, l’emploi et le territoire', 'disponible', 0),
  ('preparer-une-reconversion', 'Préparer une évolution ou une reconversion', 'disponible', 4900),
  ('debuter-sa-carriere', 'Décrocher un premier emploi à l’heure de l’IA', 'disponible', 4900)
on conflict (slug) do update set title = excluded.title, status = excluded.status, price_cents = excluded.price_cents;

create table public.access_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (reference ~ '^I1801-[A-Z0-9]{6}$'),
  course_slug text not null references public.courses (slug),
  course_title text not null,
  price_label text not null,
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  buyer text not null check (buyer in ('particulier', 'organisation')),
  organisation text check (char_length(organisation) <= 160),
  places integer not null default 1 check (places between 1 and 1000),
  message text check (char_length(message) <= 2000),
  status text not null default 'demande' check (status in ('demande', 'paye', 'annule')),
  token text not null unique check (token ~ '^[a-f0-9]{36}$'),
  max_devices integer not null default 3 check (max_devices > 0),
  uses integer not null default 0,
  lien text generated always as ('https://institut1801.fr/acces/' || token || '/') stored,
  consent_at timestamptz not null,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index access_requests_status on public.access_requests (status, created_at desc);
alter table public.access_requests enable row level security;

-- Droit d'accès d'une adresse e-mail à une formation (virement, puis Stripe, ou ajout à la main pour une organisation).
create table public.course_grants (
  email text not null check (email = lower(email)),
  course_slug text not null references public.courses (slug),
  request_id uuid references public.access_requests (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (email, course_slug)
);
alter table public.course_grants enable row level security;

-- Passage en « paye » : date de paiement et droit d'accès.
create or replace function private.access_request_paid()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'paye' and old.status is distinct from 'paye' then
    new.paid_at := coalesce(new.paid_at, now());
    insert into public.course_grants (email, course_slug, request_id)
    values (lower(new.email), new.course_slug, new.id)
    on conflict (email, course_slug) do nothing;
  end if;
  return new;
end;
$$;
revoke all on function private.access_request_paid() from public;
create trigger access_requests_paid before update on public.access_requests
  for each row execute function private.access_request_paid();

-- Un droit crée l'inscription si le compte existe déjà.
create or replace function private.grant_enroll()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.enrollments (user_id, course_slug, source)
  select u.id, new.course_slug, 'purchase' from auth.users u where lower(u.email) = new.email
  on conflict (user_id, course_slug) do nothing;
  return new;
end;
$$;
revoke all on function private.grant_enroll() from public;
create trigger course_grants_enroll after insert on public.course_grants
  for each row execute function private.grant_enroll();

-- Un nouveau compte reprend les droits de son adresse e-mail.
create or replace function private.enroll_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.enrollments (user_id, course_slug, source)
  select new.id, g.course_slug, 'purchase' from public.course_grants g where g.email = lower(new.email)
  on conflict (user_id, course_slug) do nothing;
  return new;
end;
$$;
revoke all on function private.enroll_new_user() from public;
create trigger on_auth_user_enroll after insert on auth.users
  for each row execute function private.enroll_new_user();
