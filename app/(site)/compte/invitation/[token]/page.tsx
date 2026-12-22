import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { PageHero } from '@/components/ui';
import { acceptInvitation } from '../../organisation/actions';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Invitation', robots: { index: false } };

export default async function Invitation({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ erreur?: string }> }) {
  const { token } = await params;
  const { erreur } = await searchParams;
  return (
    <>
      <PageHero aside={<Planche sujet="reseau" />} label="Mon compte" title="Rejoindre une organisation." lead="Acceptez l’invitation pour accéder aux formations que votre organisation vous attribue." />
      <section className="wrap section-y">
        <form action={acceptInvitation} className="card mx-auto max-w-md space-y-4">
          <input type="hidden" name="token" value={token} />
          {erreur && <p role="alert" className="text-sm text-red-700">Invitation invalide ou expirée, ou adressée à une autre adresse e-mail que celle de votre compte.</p>}
          <p className="text-ink-2">Votre responsable verra votre progression dans les formations attribuées par l’organisation. Vos diagnostics restent privés.</p>
          <button type="submit" className="btn-primary w-full">Accepter l’invitation</button>
        </form>
      </section>
    </>
  );
}
