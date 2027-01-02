-- Formations expertes : lignes nécessaires aux demandes d'accès (clés étrangères sur courses.slug).
-- À exécuter dans l'éditeur SQL de Supabase. Peut être relancé sans risque.
insert into public.courses (slug, title, status, price_cents) values
  ('automatiser-demandes-gmail-jira-n8n', 'Automatiser les demandes clients avec Gmail, n8n et Jira', 'disponible', 14900),
  ('automatiser-rapport-excel-powerpoint', 'Automatiser un rapport mensuel, d’Excel à PowerPoint avec Claude Code', 'disponible', 14900),
  ('automatiser-production-visuels-adobe', 'Automatiser la production de visuels avec Jira, InDesign et Claude', 'disponible', 14900)
on conflict (slug) do update set title = excluded.title, status = excluded.status, price_cents = excluded.price_cents;
