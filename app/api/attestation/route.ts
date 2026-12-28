import { inscrit } from '@/lib/paiement/acces';
import { getCourse } from '@/lib/courses';
import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { clean, json, randomCode, readJson } from '@/lib/supabase/http';

/**
 * Délivre (ou retrouve) l'attestation vérifiable d'un parcours terminé.
 * POST { cours, nom } → { code, url } ; vérification publique sur /attestation/<code>/.
 */
export async function POST(request: Request) {
  const body = await readJson(request);
  const course = getCourse(clean(body?.cours, 80));
  if (!course) return json({ ok: false, error: 'Parcours inconnu.' }, 404);
  const name = clean(body?.nom, 120);
  if (name.length < 2) return json({ ok: false, error: 'Indiquez votre prénom et votre nom.' }, 422);

  const { supabase, user } = await currentUser();
  const admin = createAdminClient();
  if (!supabase || !admin) return json({ ok: false, error: 'Service indisponible.' }, 503);
  if (!user) return json({ ok: false, connected: false, error: 'Connectez-vous pour obtenir une attestation vérifiable.' }, 401);

  if (!course.free && !(await inscrit(course.slug))) return json({ ok:false, error:'Inscription requise.' },403);
  if (course.upcoming?.length) return json({ ok: false, error: 'Cette formation n’est pas encore complète.' }, 409);
  // Un module validé dans une autre formation compte aussi (modules partagés).
  const { data: done } = await supabase.from('course_progress').select('module_slug').eq('user_id', user.id).in('module_slug', course.modules.map((m) => m.slug));
  const doneSet = new Set((done ?? []).map((r) => r.module_slug));
  if (!course.modules.every((m) => doneSet.has(m.slug))) {
    return json({ ok: false, error: 'Tous les modules doivent être validés dans votre compte.' }, 409);
  }

  const existing = await admin.from('certificates').select('code').eq('user_id', user.id).eq('course_slug', course.slug).maybeSingle();
  let code = existing.data?.code;
  if (code) {
    await admin.from('certificates').update({ full_name: name }).eq('user_id', user.id).eq('course_slug', course.slug);
  } else {
    for (let i = 0; i < 3 && !code; i++) {
      const candidate = `${randomCode(4)}-${randomCode(4)}`;
      const { error } = await admin.from('certificates').insert({ code: candidate, user_id: user.id, course_slug: course.slug, full_name: name });
      if (!error) code = candidate;
      else if (error.code !== '23505') {
        console.error('attestation: création impossible', error.code);
        return json({ ok: false, error: 'Attestation non créée. Réessayez.' }, 500);
      }
    }
  }
  if (!code) return json({ ok: false, error: 'Attestation non créée. Réessayez.' }, 500);
  return json({ ok: true, code, url: `/attestation/${code}/` });
}
