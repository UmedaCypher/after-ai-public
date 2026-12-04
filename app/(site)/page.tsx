import Link from 'next/link';
import { getArticles } from '@/lib/content';
import { ArticleCard, CtaBand } from '@/components/ui';

const steps = [
  { n: '01', title: 'Comprendre', text: "L'actualité de l'IA expliquée sans jargon, ses effets par secteur et vos droits.", href: '/articles/' },
  { n: '02', title: 'Se situer', text: 'Un diagnostic de votre métier : ce qui change, ce qui reste, ce qu’il faut apprendre.', href: '/mon-metier/' },
  { n: '03', title: 'Se former', text: "Les parcours de l'Académie After ai et les formations CPF comparées.", href: '/academie/' },
  { n: '04', title: 'Agir', text: 'Changer de poste, se reconvertir, ou transformer son entreprise, accompagné.', href: '/reconversion/' },
];

const pillars = [
  { title: 'Académie After ai', text: 'Des parcours courts et concrets : bases de l’IA, outils du quotidien, usages par métier.', href: '/academie/', tag: 'Freemium' },
  { title: 'Annuaire des formations CPF', text: 'Les formations IA éligibles au CPF, classées par métier, niveau et prix.', href: '/formations-cpf/', tag: 'Gratuit' },
  { title: 'Se reconvertir', text: 'Métiers qui recrutent, passerelles depuis le vôtre, financements et coaching.', href: '/reconversion/', tag: 'Accompagnement' },
  { title: 'Communauté', text: 'Une lettre chaque semaine, des ateliers en direct et un espace d’entraide.', href: '/contact/?sujet=newsletter', tag: 'Bientôt' },
];

const preview = [
  { t: 'Saisie et lettrage', v: 85, c: 'bg-sun' },
  { t: 'Rapprochements bancaires', v: 75, c: 'bg-sun' },
  { t: 'Analyse et prévisionnel', v: 35, c: 'bg-[#d9b44a]' },
  { t: 'Conseil au dirigeant', v: 12, c: 'bg-forest' },
];

const Dot = () => <span className="text-sun" aria-hidden="true">●</span>;

export default function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">Plateforme d&apos;adaptation à l&apos;IA</p>
            <h1 className="mt-5 text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[4.25rem]">
              L&apos;IA change le travail. <span className="italic text-forest">Changez avec elle.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              After ai aide les salariés, les personnes en reconversion et les entreprises à comprendre ce qui change, à se former et à agir. En français, sans jargon, sans catastrophisme.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/mon-metier/#diagnostic" className="btn-accent">Mon métier est-il exposé ?</Link>
              <Link href="/entreprises/" className="btn-ghost">Je suis une entreprise</Link>
            </div>
            <p className="mt-6 text-sm text-ink-soft">Diagnostic gratuit, 3 minutes, sans inscription.</p>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-mist" />
            <div className="rounded-2xl border border-line bg-white p-6 shadow-xl shadow-forest/10 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-ink-soft">Diagnostic métier</p>
                  <p className="mt-1 font-display text-2xl">Comptable</p>
                </div>
                <span className="rounded-full bg-sun-soft px-3 py-1 text-xs font-semibold text-[#9a4316]">Exposition forte</span>
              </div>
              <div className="mt-6 space-y-4">
                {preview.map((r) => (
                  <div key={r.t}>
                    <div className="flex justify-between text-sm"><span>{r.t}</span><span className="tabular-nums text-ink-soft">{r.v} %</span></div>
                    <div className="mt-1.5 h-2 rounded-full bg-paper-deep"><div className={`h-2 rounded-full ${r.c}`} style={{ width: `${r.v}%` }} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl bg-paper p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest">À développer</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['Analyse financière', "Outils d'automatisation", 'Conseil'].map((t) => <span key={t} className="tag !bg-white">{t}</span>)}
                </div>
              </div>
              <p className="mt-4 text-[11px] text-ink-soft">Part estimée des tâches automatisables. Exemple illustratif.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line/70 bg-white/50">
        <div className="container-page py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Un parcours simple</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">De l&apos;inquiétude à l&apos;action, en quatre étapes.</h2>
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="bg-paper">
                <Link href={s.href} className="group flex h-full flex-col p-7 transition-colors hover:bg-white">
                  <span className="font-display text-sm text-sun">{s.n}</span>
                  <h3 className="mt-3 text-2xl">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                  <span className="mt-6 text-sm font-semibold text-forest group-hover:underline">Découvrir →</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card flex flex-col !p-8 sm:!p-10">
            <p className="eyebrow">Pour vous</p>
            <h2 className="mt-4 text-3xl">Salarié, en reconversion ou simplement curieux</h2>
            <ul className="mt-6 space-y-3 text-ink-soft">
              <li className="flex gap-3"><Dot />Savoir ce que l&apos;IA change concrètement dans votre métier</li>
              <li className="flex gap-3"><Dot />Apprendre les outils utiles, à votre rythme</li>
              <li className="flex gap-3"><Dot />Trouver une formation financée par votre CPF</li>
              <li className="flex gap-3"><Dot />Être accompagné pour changer de voie</li>
            </ul>
            <div className="mt-auto pt-8"><Link href="/mon-metier/" className="btn-primary">Commencer gratuitement</Link></div>
          </div>
          <div className="flex flex-col rounded-2xl bg-ink p-8 text-paper sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sun">Pour les entreprises</p>
            <h2 className="mt-4 text-3xl text-paper">Dirigeants de TPE et PME, managers, RH</h2>
            <ul className="mt-6 space-y-3 text-paper/75">
              <li className="flex gap-3"><Dot />Un diagnostic IA express en une semaine</li>
              <li className="flex gap-3"><Dot />Des ateliers pour acculturer toute l&apos;équipe</li>
              <li className="flex gap-3"><Dot />Des licences Académie avec suivi de progression</li>
              <li className="flex gap-3"><Dot />Un accompagnement des postes qui évoluent</li>
            </ul>
            <div className="mt-auto pt-8"><Link href="/entreprises/" className="btn-accent">Voir l&apos;offre entreprises</Link></div>
          </div>
        </div>
      </section>

      <section className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">Tout au même endroit</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">S&apos;informer, se former et se reconvertir, sans chercher partout.</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {pillars.map((p) => (
            <Link key={p.title} href={p.href} className="card group flex flex-col !p-7 transition-colors hover:border-ink/30">
              <span className="tag self-start">{p.tag}</span>
              <h3 className="mt-4 text-2xl group-hover:text-forest">{p.title}</h3>
              <p className="mt-3 text-ink-soft">{p.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page mt-24">
        <figure className="mx-auto max-w-4xl text-center">
          <blockquote className="font-display text-3xl leading-snug sm:text-4xl">
            « Il n&apos;y aura pas de retour en arrière. Notre mission : que chacun puisse s&apos;adapter <span className="italic text-forest">au plus tôt</span>, et pas seulement ceux qui en ont les moyens. »
          </blockquote>
          <figcaption className="mt-6 text-sm text-ink-soft">
            After ai, entreprise à mission · <Link href="/a-propos/" className="font-semibold text-forest hover:underline">Notre engagement</Link>
          </figcaption>
        </figure>
      </section>

      <section className="container-page mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Comprendre</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">Derniers articles</h2>
          </div>
          <Link href="/articles/" className="text-sm font-semibold text-forest hover:underline">Tous les articles →</Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      <CtaBand
        title="Faites le point sur votre métier en 3 minutes."
        text="Un diagnostic gratuit pour savoir quelles tâches changent, lesquelles restent, et quoi apprendre en premier."
        href="/mon-metier/#diagnostic"
        label="Lancer le diagnostic"
        secondaryHref="/academie/"
        secondaryLabel="Voir l'Académie"
      />
    </>
  );
}
