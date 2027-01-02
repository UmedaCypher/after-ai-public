-- Formations avancées par métier : lignes nécessaires aux demandes d'accès (clés étrangères sur courses.slug).
-- À exécuter dans l'éditeur SQL de Supabase. Peut être relancé sans risque.
insert into public.courses (slug, title, status, price_cents) values
  ('ia-graphistes', 'L’IA pour les graphistes : cas avancés', 'disponible', 7900),
  ('ia-photographes', 'L’IA pour les photographes : cas avancés', 'disponible', 7900),
  ('ia-designers-ux', 'L’IA pour les designers UX et UI : cas avancés', 'disponible', 7900),
  ('ia-monteurs-video', 'L’IA pour les monteurs et vidéastes : cas avancés', 'disponible', 7900),
  ('ia-developpeurs-cas-avances', 'L’IA pour les développeurs : cas avancés', 'disponible', 7900),
  ('ia-ingenieurs', 'L’IA pour les ingénieurs : cas avancés', 'disponible', 7900),
  ('ia-chercheurs', 'L’IA pour les chercheurs : cas avancés', 'disponible', 7900),
  ('ia-analystes-donnees', 'L’IA pour les analystes de données : cas avancés', 'disponible', 7900),
  ('ia-architecture-travaux', 'L’IA pour l’architecture et les travaux : cas avancés', 'disponible', 7900),
  ('ia-journalistes', 'L’IA pour les journalistes : cas avancés', 'disponible', 7900),
  ('ia-traducteurs', 'L’IA pour les traducteurs : cas avancés', 'disponible', 7900),
  ('ia-formateurs', 'L’IA pour les formateurs : cas avancés', 'disponible', 7900)
on conflict (slug) do update set title = excluded.title, status = excluded.status, price_cents = excluded.price_cents;
