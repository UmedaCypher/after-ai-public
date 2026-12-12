import { Logo } from '@/components/Logo';
import { Glow } from '@/components/Glow';
import { WaitlistForm } from '@/components/WaitlistForm';

const points = [
  { n: '01', t: 'Savoir ce qui change', x: 'Un diagnostic gratuit de votre métier : les tâches que l’IA transforme, celles qui restent, ce qu’il faut apprendre.' },
  { n: '02', t: 'Se former simplement', x: 'Des parcours courts, en français et sans jargon et une attestation à la fin de chaque parcours.' },
  { n: '03', t: 'Être accompagné', x: 'Pour changer de voie, ou pour aider votre entreprise et vos équipes à passer le cap.' },
];

const preview = [
  { t: 'Saisie et lettrage', v: 85, c: 'bg-ink' },
  { t: 'Analyse et prévisionnel', v: 35, c: 'bg-blue' },
  { t: 'Conseil au dirigeant', v: 12, c: 'bg-steel-300' },
];

export default function Lancement() {
  return (
    <div className="flex min-h-svh flex-col">
      <section className="relative flex flex-1 flex-col overflow-hidden">
        <Glow />
        <header className="wrap relative flex h-20 items-center justify-between">
          <Logo />
          <span className="label-mono">Bientôt</span>
        </header>

        <div className="wrap relative grid flex-1 items-center gap-16 pb-20 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28">
          <div className="enter">
            <p className="label-mono">Ouverture prochaine · France</p>
            <h1 className="t-h1 mt-7">
              S&apos;adapter à l&apos;IA, <span className="text-steel-500">sans la subir.</span>
            </h1>
            <p className="t-lead measure mt-8 text-ink-2">
              L’Institut 1801 sera la plateforme française pour comprendre ce que l&apos;IA change dans votre métier, vous former et agir. Inscrivez-vous pour être prévenu de l&apos;ouverture et tester le diagnostic en avant-première.
            </p>
            <div className="mt-10">
              <WaitlistForm />
            </div>
          </div>

          <div className="enter relative hidden lg:block" aria-hidden="true">
            <div className="absolute -inset-10 rounded-full bg-blue/10 blur-3xl" />
            <div className="relative rotate-0 rounded-2xl border border-line bg-white/90 p-7 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <p className="label-mono">Diagnostic métier</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight">Comptable</p>
                </div>
                <span className="rounded-full bg-ink px-3 py-1 text-[13px] font-medium text-white">Exposition forte</span>
              </div>
              <div className="mt-8 space-y-5">
                {preview.map((r) => (
                  <div key={r.t}>
                    <div className="mb-2 flex justify-between text-[15px]">
                      <span>{r.t}</span>
                      <span className="font-mono text-[13px] text-muted">{r.v} %</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-steel-100"><div className={`h-1.5 rounded-full ${r.c}`} style={{ width: `${r.v}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ground-alt">
        <div className="wrap grid gap-10 py-20 md:grid-cols-3">
          {points.map((p) => (
            <div key={p.n}>
              <span className="font-mono text-[13px] text-blue">{p.n}</span>
              <h2 className="mt-5 text-xl font-semibold tracking-tight">{p.t}</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-2">{p.x}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-6 text-[13px] text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Institut 1801 · Projet en phase de lancement</p>
          <p>Vos données servent uniquement à vous prévenir du lancement.</p>
        </div>
      </footer>
    </div>
  );
}
