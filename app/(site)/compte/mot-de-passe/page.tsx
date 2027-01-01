import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Glow } from '@/components/Glow';
import { PasswordForm } from '@/components/compte/LoginForm';
import { currentUser } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Mot de passe', robots: { index: false } };

/** Nouveau mot de passe : après le lien « mot de passe oublié », ou pour en ajouter un depuis Mon compte. */
export default async function MotDePasse() {
  const { user } = await currentUser();
  if (!user) redirect('/connexion/?suite=/compte/mot-de-passe/');
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Glow />
      <div className="wrap relative py-12 sm:py-16">
        <div className="enter max-w-md">
          <p className="label-mono">Mon compte</p>
          <h1 className="t-h2 mt-4">Choisir un mot de passe</h1>
          <p className="mt-3 text-[15px] text-ink-2">Pour le compte {user.email}.</p>
          <div className="mt-8"><PasswordForm /></div>
        </div>
      </div>
    </section>
  );
}
