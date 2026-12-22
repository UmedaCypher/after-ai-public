import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { PageHero } from '@/components/ui';
import { createAdminClient } from '@/lib/supabase/server';
import { getCourse } from '@/lib/courses';
import { site } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Vérifier une attestation', robots: { index: false } };

/** Vérification publique d'une attestation : nom, parcours, date. Rien d'autre n'est révélé. */
export default async function Verifier({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const clean = code.toUpperCase();
  const admin = createAdminClient();
  const cert = /^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(clean) && admin
    ? (await admin.from('certificates').select('full_name, course_slug, issued_at').eq('code', clean).maybeSingle()).data
    : null;
  return (
    <>
      <PageHero aside={<Planche sujet="attestation" />} label="Académie" title="Vérifier une attestation." lead={`Attestations délivrées par l’${site.name}.`} />
      <section className="wrap section-y">
        <div className="card mx-auto max-w-lg">
          {cert ? (
            <>
              <p className="label-mono">Attestation valide · {clean}</p>
              <p className="mt-4 text-xl font-semibold">{cert.full_name}</p>
              <p className="mt-2 text-ink-2">a suivi et validé le parcours « {getCourse(cert.course_slug)?.title ?? cert.course_slug} »,
                le {new Date(cert.issued_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
            </>
          ) : (
            <p className="text-ink-2">Aucune attestation ne correspond au code <strong className="text-ink">{clean}</strong>.</p>
          )}
        </div>
      </section>
    </>
  );
}
