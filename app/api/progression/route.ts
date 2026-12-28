import { inscrit } from '@/lib/paiement/acces';
import { getCourse } from '@/lib/courses';
import { createAdminClient, currentUser } from '@/lib/supabase/server';

/**
 * Progression dans les parcours de l'Académie, pour une personne connectée.
 * GET  ?cours=slug           → { connected, done: [modules] } (modules validés dans n'importe quelle formation)
 * POST { cours, modules: [{ module, score? }] } → enregistre les modules validés (inscrit au passage)
 * DELETE ?cours=slug         → efface la progression du parcours
 * Sans session, répond { connected: false } : la progression reste alors dans le navigateur.
 */
const json = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET(request: Request) {
  const course = getCourse(new URL(request.url).searchParams.get('cours') ?? '');
  if (!course) return json({ error: 'Parcours inconnu.' }, 404);
  const { supabase, user } = await currentUser();
  if (!supabase || !user) return json({ connected: false });
  if (!course.free && !(await inscrit(course.slug))) return json({ error:'Inscription requise.' },403);
  // Un module validé dans une autre formation compte aussi ici (modules partagés entre formations).
  const { data, error } = await supabase.from('course_progress').select('module_slug').in('module_slug', course.modules.map((m) => m.slug));
  if (error) return json({ connected: true, done: [], error: 'Lecture impossible.' }, 500);
  return json({ connected: true, done: Array.from(new Set(data.map((r) => r.module_slug))) });
}

export async function POST(request: Request) {
  let body: { cours?: unknown; modules?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Requête invalide.' }, 400);
  }
  const course = getCourse(String(body.cours ?? ''));
  if (!course) return json({ error: 'Parcours inconnu.' }, 404);
  const known = new Set(course.modules.map((m) => m.slug));
  const items = (Array.isArray(body.modules) ? body.modules : [])
    .map((x) => x as { module?: unknown; score?: unknown })
    .filter((x) => typeof x.module === 'string' && known.has(x.module))
    .slice(0, course.modules.length);
  if (!items.length) return json({ error: 'Aucun module valide.' }, 422);

  const { supabase, user } = await currentUser();
  if (!supabase || !user) return json({ connected: false });
  if (!course.free && !(await inscrit(course.slug))) return json({ error:'Inscription requise.' },403);

  // Inscription au parcours (autorisée par RLS pour les formations gratuites ; déjà présente sinon).
  if (course.free) await supabase.from('enrollments').upsert(
    { user_id: user.id, course_slug: course.slug, source: 'free' },
    { onConflict: 'user_id,course_slug', ignoreDuplicates: true },
  );

  const rows = items.map((x) => ({
    user_id: user.id,
    course_slug: course.slug,
    module_slug: x.module as string,
    quiz_score: typeof x.score === 'number' && x.score >= 0 && x.score <= 100 ? Math.round(x.score) : null,
  }));
  const { error } = await supabase.from('course_progress').upsert(rows, { onConflict: 'user_id,course_slug,module_slug', ignoreDuplicates: true });
  if (error) {
    console.error('progression: enregistrement impossible', error.code);
    return json({ connected: true, error: 'Progression non enregistrée.' }, 500);
  }

  // Parcours terminé : date de fin sur l'inscription (colonne réservée au serveur).
  const { data: done } = await supabase.from('course_progress').select('module_slug').eq('course_slug', course.slug);
  const doneSet = new Set((done ?? []).map((r) => r.module_slug));
  if (course.modules.every((m) => doneSet.has(m.slug))) {
    await createAdminClient()
      ?.from('enrollments')
      .update({ completed_at: new Date().toISOString() })
      .eq('user_id', user.id)
      .eq('course_slug', course.slug)
      .is('completed_at', null);
  }
  return json({ connected: true, done: [...doneSet] });
}

export async function DELETE(request: Request) {
  const course = getCourse(new URL(request.url).searchParams.get('cours') ?? '');
  if (!course) return json({ error: 'Parcours inconnu.' }, 404);
  const { supabase, user } = await currentUser();
  if (!supabase || !user) return json({ connected: false });
  if (!course.free && !(await inscrit(course.slug))) return json({ error:'Inscription requise.' },403);
  await supabase.from('course_progress').delete().eq('course_slug', course.slug).eq('user_id', user.id);
  await createAdminClient()?.from('enrollments').update({ completed_at: null }).eq('user_id', user.id).eq('course_slug', course.slug);
  return json({ connected: true, done: [] });
}
