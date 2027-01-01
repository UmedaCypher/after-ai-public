import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AccountHeader } from '@/components/compte/AccountHeader';
import { PasswordForm } from '@/components/compte/LoginForm';
import { currentUser } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Mot de passe', robots: { index: false } };

/** Nouveau mot de passe : après le lien « mot de passe oublié », ou pour en ajouter un depuis Mon compte. */
export default async function MotDePasse() {
  const { user } = await currentUser();
  if (!user) redirect('/connexion/?suite=/compte/mot-de-passe/');
  return (
    <>
      <AccountHeader title="Mot de passe" email={user.email} active="/compte/mot-de-passe/" />
      <section className="wrap py-8 sm:py-10">
        <div className="max-w-md">
          <p className="text-[15px] text-ink-2">Choisissez un nouveau mot de passe pour ce compte.</p>
          <div className="mt-5"><PasswordForm /></div>
        </div>
      </section>
    </>
  );
}
