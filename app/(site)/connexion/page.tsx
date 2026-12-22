import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { PageHero } from '@/components/ui';
import { LoginForm } from '@/components/compte/LoginForm';
import { currentUser } from '@/lib/supabase/server';
import { safeNext } from '@/lib/supabase/redirect';

// Rendu à chaque requête : dépend de la session et des variables du Worker.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Connexion', robots: { index: false } };

const erreurs: Record<string, string> = {
  lien: 'Ce lien de connexion n’est plus valide (déjà utilisé, expiré ou ouvert dans un autre navigateur). Demandez-en un nouveau.',
  indisponible: 'Les comptes ne sont pas encore ouverts.',
};

export default async function Connexion({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { suite, erreur } = await searchParams;
  const next = safeNext(suite);
  const { supabase, user } = await currentUser();
  if (user) redirect(next);

  return (
    <>
      <PageHero aside={<Planche sujet="prive" />} label="Mon compte" title="Connexion." lead="Retrouvez vos formations, votre progression et vos diagnostics." />
      <section className="wrap section-y">
        <div className="mx-auto max-w-md space-y-4">
          {erreur && erreurs[erreur] && <p role="alert" className="card text-sm text-red-700">{erreurs[erreur]}</p>}
          {supabase ? <LoginForm suite={next} /> : <p className="card text-ink-2">{erreurs.indisponible} Revenez bientôt.</p>}
        </div>
      </section>
    </>
  );
}
