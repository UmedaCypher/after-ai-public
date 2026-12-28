import { inscrit } from '@/lib/paiement/acces';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { courses, getCourse } from '@/lib/courses';
import { Blocks } from '@/components/course/Blocks';
import { ModuleNav } from '@/components/course/ModuleNav';
import { Quiz } from '@/components/course/Quiz';
import { Listen } from '@/components/course/Listen';
import { plainText } from '@/components/course/plain';

export const dynamicParams = false;
export function generateStaticParams() {
  return courses.flatMap((c) => c.modules.map((m) => ({ course: c.slug, module: m.slug })));
}

type Props = { params: Promise<{ course: string; module: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const c = getCourse(p.course);
  const m = c?.modules.find((x) => x.slug === p.module);
  if (!c || !m) return {};
  const meta = pageMeta({ title: m.title, description: m.summary, path: `/academie/${c.slug}/${m.slug}/` });
  return c.draft ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function ModulePage({ params }: Props) {
  const p = await params;
  const c = getCourse(p.course);
  const idx = c?.modules.findIndex((x) => x.slug === p.module) ?? -1;
  if (!c || idx < 0) notFound();
  if (!c.free && !(await inscrit(c.slug))) redirect('/academie/' + c.slug + '/');
  const m = c.modules[idx];
  const prev = c.modules[idx - 1];
  const next = c.modules[idx + 1];
  const base = `/academie/${c.slug}`;
  const navItems = c.modules.map(({ slug, title, minutes }) => ({ slug, title, minutes }));
  const upcoming = c.upcoming ?? [];

  return (
    <div className="wrap pl-module pb-24 pt-10 sm:pt-14">
      <div className="grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-20">
        <aside className="order-2 lg:order-none lg:sticky lg:top-28 lg:self-start">
          <Link href={`${base}/`} className="text-[15px] font-medium text-ink">{c.title}</Link>
          <div className="mt-6"><ModuleNav course={c.slug} modules={navItems} upcoming={upcoming} current={m.slug} /></div>
        </aside>

        <article className="min-w-0 max-w-[720px]">
          <Link href={`${base}/`} className="text-[15px] text-muted transition-colors hover:text-ink lg:hidden">← Sommaire du parcours</Link>
          <div className="pl-steps" aria-hidden="true">
            {Array.from({ length: c.modules.length + upcoming.length }, (_, i) => <i key={i} data-current={i === idx} />)}
          </div>
          <p className="label-mono mt-6 lg:mt-0">Module {idx + 1} sur {c.modules.length + upcoming.length} · {m.minutes} min</p>
          <h1 className="mt-5 text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] leading-[1.06]">{m.title}</h1>
          <p className="t-lead mt-6 text-ink-2">{m.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Listen text={plainText(m)} />
            {m.updated && <span className="label">À jour au {new Date(m.updated).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>}
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-steel-50 p-6">
            <p className="text-[15px] font-semibold text-ink">Objectifs du module</p>
            <ul className="mt-3 space-y-2 text-base text-ink-2">
              {m.objectives.map((o) => <li key={o} className="flex gap-3"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />{o}</li>)}
            </ul>
          </div>

          <div className="mt-6"><Blocks blocks={m.blocks} /></div>

          <Quiz
            course={c.slug}
            module={m.slug}
            questions={m.quiz}
            nextHref={next ? `${base}/${next.slug}/` : c.upcoming?.length ? `${base}/` : `${base}/attestation/`}
            nextLabel={next ? 'Module suivant' : c.upcoming?.length ? 'Voir la formation' : 'Obtenir mon attestation'}
          />

          <nav aria-label="Navigation entre modules" className="mt-10 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <Link href={`${base}/${prev.slug}/`} className="card-link !p-5">
                <span className="label">← Module précédent</span>
                <span className="mt-1 block text-base font-medium">{prev.title}</span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`${base}/${next.slug}/`} className="card-link !p-5 text-right">
                <span className="label">Module suivant →</span>
                <span className="mt-1 block text-base font-medium">{next.title}</span>
              </Link>
            ) : (
              <Link href={`${base}/attestation/`} className="card-link !p-5 text-right">
                <span className="label">Fin du parcours →</span>
                <span className="mt-1 block text-base font-medium">Attestation de réussite</span>
              </Link>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
