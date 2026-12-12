import { compute, tasks, questions, type Answers, type TaskId } from '@/lib/diagnostic';
import { getMetier } from '@/lib/content';
import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { clean, json, readJson } from '@/lib/supabase/http';

/**
 * Enregistre un diagnostic « Votre semaine, vue par l'IA ».
 * Rattaché au compte si la personne est connectée, anonyme sinon (aucune donnée personnelle).
 * Les chiffres sont recalculés ici à partir des réponses : on ne fait pas confiance au navigateur.
 * Ils alimentent les statistiques de l'Observatoire (fonction diagnostic_stats, 10 réponses minimum par métier).
 */
const TASK_IDS = new Set<string>(tasks.map((t) => t.id));

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return json({ ok: false, error: 'Requête invalide.' }, 400);

  const hours = Number(body.hours);
  if (!Number.isFinite(hours) || hours < 1 || hours > 80) return json({ ok: false, error: 'Heures invalides.' }, 422);
  const alloc: Partial<Record<TaskId, number>> = {};
  for (const [k, v] of Object.entries((body.alloc as Record<string, unknown>) ?? {})) {
    const n = Number(v);
    if (TASK_IDS.has(k) && Number.isFinite(n) && n >= 0 && n <= 80) alloc[k as TaskId] = n;
  }
  const picks: Record<string, number> = {};
  for (const q of questions) {
    const n = Number((body.picks as Record<string, unknown> | undefined)?.[q.id]);
    if (Number.isInteger(n) && n >= 0 && n < q.choices.length) picks[q.id] = n;
  }
  const answers: Answers = { hours, alloc, picks };
  const r = compute(answers);
  const slug = clean(body.metier, 80);
  const metier = slug && getMetier(slug) ? slug : null;

  const admin = createAdminClient();
  if (!admin) return json({ ok: true, saved: false });
  const { user } = await currentUser();
  const { data, error } = await admin
    .from('diagnostic_results')
    .insert({
      user_id: user?.id ?? null,
      metier_slug: metier,
      answers,
      result: { low: r.low, high: r.high, share: Math.round(r.share * 1000) / 1000, daysPerYear: r.daysPerYear },
      hours_week: hours,
      gain_low: r.low,
      gain_high: r.high,
    })
    .select('id')
    .single();
  if (error) {
    console.error('diagnostic: enregistrement impossible', error.code);
    return json({ ok: false, error: 'Diagnostic non enregistré.' }, 500);
  }
  return json({ ok: true, saved: true, id: data.id, account: Boolean(user) });
}
