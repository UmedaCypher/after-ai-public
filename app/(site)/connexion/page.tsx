import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Glow } from '@/components/Glow';
import { LoginForm } from '@/components/compte/LoginForm';
import { currentUser } from '@/lib/supabase/server';
import { safeNext } from '@/lib/supabase/redirect';

// Rendu à chaque requête : dépend de la session et des variables du Worker.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Connexion', robots: { index: false } };

const erreurs: Record<string, string> = {
  lien: 'Ce lien de connexion n’est plus valide (déjà utilisé, expiré ou ouvert dans un autre navigateur). Demandez-en un nouveau.',
  indisponible: 'La connexion est indisponible pour le moment.',
};

export default async function Connexion({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { suite, erreur, mode } = await searchParams;
  const next = safeNext(suite);
  const { supabase, user } = await currentUser();
  if (user) redirect(next);

  // Une seule vue : le formulaire est visible sans défiler, l'illustration l'accompagne à droite sur grand écran.
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Glow />
      <div className="wrap relative grid items-center gap-12 py-12 sm:py-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20 lg:py-12">
        <div className="enter">
          <p className="label-mono">Mon compte</p>
          <h1 className="t-h2 mt-4">Connexion</h1>
          <p className="mt-3 text-[15px] text-ink-2">Retrouvez vos formations, votre progression et vos attestations. Connectez-vous, ou créez votre compte en une minute.</p>
          <div className="mt-8 space-y-4">
            {erreur && erreurs[erreur] && <p role="alert" className="card text-sm text-red-700">{erreurs[erreur]}</p>}
            {supabase ? <LoginForm suite={next} initial={mode === 'inscription' ? 'inscription' : 'connexion'} /> : <p className="card text-ink-2">{erreurs.indisponible}</p>}
          </div>
        </div>
        <div className="enter relative hidden w-full max-w-2xl justify-self-end [animation-delay:200ms] lg:block [&_svg]:h-auto [&_svg]:w-full"><Planche sujet="prive" /></div>
      </div>
    </section>
  );
}
