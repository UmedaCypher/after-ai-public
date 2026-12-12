-- Généré par scripts/supabase-courses.mjs depuis lib/catalogue.ts. Ne pas modifier à la main.
insert into public.courses (slug, title, status, price_cents) values
  ('l-ia-par-ou-commencer', 'L’IA, par où commencer ?', 'disponible', 0),
  ('comprendre-l-ia-et-son-metier', 'Comprendre l’IA et ses conséquences sur son métier', 'bientot', 4900),
  ('maitriser-les-outils-ia', 'Maîtriser les outils IA au quotidien', 'bientot', 4900),
  ('utiliser-l-ia-en-securite', 'Utiliser l’IA en sécurité au travail', 'bientot', 4900),
  ('ia-metiers-administratifs', 'L’IA pour les métiers administratifs', 'bientot', 7900),
  ('ia-relation-client', 'L’IA pour la relation client', 'bientot', 7900),
  ('ia-comptabilite-gestion', 'L’IA pour la comptabilité et la gestion', 'bientot', 7900),
  ('ia-ressources-humaines', 'L’IA pour les ressources humaines', 'bientot', 7900),
  ('ia-managers', 'Manager une équipe qui travaille avec l’IA', 'bientot', 7900),
  ('ia-communication-marketing', 'L’IA pour la communication et le marketing', 'bientot', 7900),
  ('ia-commerciaux', 'L’IA pour les commerciaux', 'bientot', 7900),
  ('ia-juridique', 'L’IA pour les métiers du droit', 'bientot', 7900),
  ('coder-avec-l-ia', 'Développer avec l’IA', 'bientot', 7900),
  ('automatiser-ses-taches-administratives', 'Automatiser ses tâches administratives', 'bientot', 9900),
  ('devenir-un-professionnel-augmente', 'Devenir un professionnel augmenté par l’IA', 'bientot', 9900),
  ('preparer-une-reconversion', 'Préparer une évolution ou une reconversion', 'bientot', 9900),
  ('debuter-sa-carriere', 'Décrocher un premier emploi à l’heure de l’IA', 'bientot', 4900)
on conflict (slug) do update set title = excluded.title, status = excluded.status, price_cents = excluded.price_cents;
