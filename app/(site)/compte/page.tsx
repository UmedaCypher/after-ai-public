import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PageHero } from '@/components/ui';
import { ProfileForm } from '@/components/compte/ProfileForm';
import { currentUser } from '@/lib/supabase/server';
import { getFormation } from '@/lib/catalogue';
import { signOut } from './actions';

// Rendu à chaque requête : dépend de la session et des variables du Worker.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Mon compte', robots: { index: false } };

const date = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function Compte() {
  const { supabase, user } = await currentUser();
  if (!supabase || !user) redirect('/connexion/?suite=/compte/');

  const [profile, enrollments, diagnostics] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('enrollments').select('course_slug, source, completed_at, created_at').order('created_at', { ascending: false }),
    supabase.from('diagnostic_results').select('id, metier_slug, created_at').order('created_at', { ascending: false }).limit(10),
  ]);

  return (
    <>
      <PageHero label="Mon compte" title="Bonjour." lead={user.email ? `Connecté avec ${user.email}.` : 'Vous êtes connecté.'} />
      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="space-y-12">
            <div>
              <h2 className="t-h3">Mes formations</h2>
              {enrollments.data?.length ? (
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {enrollments.data.map((e) => {
                    const f = getFormation(e.course_slug);
                    return (
                      <li key={e.course_slug} className="flex items-center justify-between gap-4 py-4">
                        <div>
                          <p className="font-medium">{f?.title ?? e.course_slug}</p>
                          <p className="text-[13px] text-muted">{e.completed_at ? `Terminée le ${date(e.completed_at)}` : `Commencée le ${date(e.created_at)}`}</p>
                        </div>
                        {f?.href && <Link href={f.href} className="btn-secondary shrink-0">Reprendre</Link>}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-4 text-ink-2">Aucune formation pour l’instant. <Link href="/academie/" className="underline underline-offset-2">Voir le catalogue de l’Académie</Link></p>
              )}
            </div>
            <div>
              <h2 className="t-h3">Mes diagnostics</h2>
              {diagnostics.data?.length ? (
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {diagnostics.data.map((d) => (
                    <li key={d.id} className="py-4"><p className="font-medium">Diagnostic du {date(d.created_at)}</p></li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-ink-2">Aucun diagnostic enregistré. <Link href="/carriere/diagnostic/" className="underline underline-offset-2">Faire mon diagnostic</Link></p>
              )}
            </div>
            <div>
              <h2 className="t-h3">Mes informations</h2>
              <div className="mt-5">
                {profile.data ? <ProfileForm profile={profile.data} /> : <p className="text-ink-2">Profil introuvable. Déconnectez-vous puis reconnectez-vous.</p>}
              </div>
            </div>
          </div>
          <aside className="space-y-5 text-sm">
            <form action={signOut} className="card">
              <h2 className="font-sans text-base font-semibold">Session</h2>
              <p className="mt-2 text-ink-2">Sur un ordinateur partagé, pensez à vous déconnecter.</p>
              <button type="submit" className="btn-secondary mt-4 w-full">Se déconnecter</button>
            </form>
          </aside>
        </div>
      </section>
    </>
  );
}
