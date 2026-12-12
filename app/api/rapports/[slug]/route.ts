import { NextResponse } from 'next/server';
import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { json } from '@/lib/supabase/http';

/**
 * Téléchargement d'un rapport de l'Observatoire : lien signé de 10 minutes vers le bucket privé
 * `rapports`, si le rapport est en accès libre, acheté, ou couvert par un abonnement Observatoire.
 */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const admin = createAdminClient();
  if (!admin) return json({ error: 'Service indisponible.' }, 503);
  const { data: report } = await admin.from('reports').select('slug, access, status, file_path').eq('slug', slug).maybeSingle();
  if (!report || report.status !== 'publie' || !report.file_path) return json({ error: 'Rapport introuvable.' }, 404);

  if (report.access !== 'libre') {
    const { user } = await currentUser();
    if (!user) return NextResponse.redirect(new URL(`/connexion/?suite=${encodeURIComponent(`/api/rapports/${slug}/`)}`, request.url));
    const [bought, sub] = await Promise.all([
      admin.from('report_access').select('report_slug').eq('user_id', user.id).eq('report_slug', slug).maybeSingle(),
      admin.from('subscriptions').select('id, current_period_end').eq('user_id', user.id).eq('plan', 'observatoire').in('status', ['trialing', 'active']),
    ]);
    const subscribed = (sub.data ?? []).some((s) => !s.current_period_end || new Date(s.current_period_end) > new Date());
    const allowed = bought.data || (report.access === 'abonnes' && subscribed) || (report.access === 'payant' && subscribed);
    if (!allowed) return json({ error: 'Ce rapport est réservé aux acheteurs et aux abonnés de l’Observatoire.' }, 403);
  }

  const { data, error } = await admin.storage.from('rapports').createSignedUrl(report.file_path, 600, { download: true });
  if (error || !data) return json({ error: 'Fichier indisponible.' }, 500);
  return NextResponse.redirect(data.signedUrl);
}
