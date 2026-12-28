import { inscrit } from '@/lib/paiement/acces';
import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { courses, getCourse } from '@/lib/courses';
import { Certificate } from '@/components/course/Certificate';

export const dynamicParams = false;
export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

type Props = { params: Promise<{ course: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).course);
  return c ? { title: `Attestation de réussite · ${c.title}`, robots: { index: false, follow: true } } : {};
}

export default async function AttestationPage({ params }: Props) {
  const c = getCourse((await params).course);
  if (!c) notFound();
  if (!c.free && !(await inscrit(c.slug))) redirect('/academie/' + c.slug + '/');
  return (
    <div className="wrap max-w-5xl pb-24 pt-14">
      <div className="print:hidden pl-split"><div>
        <Link href={`/academie/${c.slug}/`} className="text-[15px] text-muted transition-colors hover:text-ink">← {c.title}</Link>
        <p className="label-mono mt-8">Fin du parcours</p>
        <h1 className="mt-5 text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] leading-[1.06]">Votre attestation de réussite</h1>
        <p className="t-lead mt-6 text-ink-2">Bravo. Indiquez votre nom, puis téléchargez l&apos;attestation en PDF ou en image, par exemple pour l&apos;ajouter à votre profil LinkedIn.</p>
      </div>
      <Planche sujet="attestation" />
      </div>
      <div className="mt-10 print:mt-0">
        <Certificate course={c.slug} title={c.title} duration={c.duration} modules={c.modules.map((m) => m.slug)} pending={c.upcoming?.length ?? 0} />
      </div>
      <div className="mt-16 rounded-3xl bg-ground-dark p-8 text-white sm:p-12 print:hidden">
        <h2 className="text-2xl text-white">Et maintenant ?</h2>
        <p className="mt-3 max-w-xl text-base text-steel-300">Faites le diagnostic de votre métier pour savoir quelles compétences développer en priorité.</p>
        <Link href="/carriere/diagnostic/#diagnostic" className="btn-inverse mt-8">Faire le diagnostic</Link>
      </div>
    </div>
  );
}
