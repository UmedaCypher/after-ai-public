import Link from 'next/link';
import { Glow } from '@/components/Glow';
import { Orbit } from './Orbit';
import './spectre.css';

export function HeroFil() {
  return (
    <section className="hero-fil hero-spectre relative overflow-hidden border-b border-line">
      {/* Lavis de couleur, puis le quadrillage par-dessus (avec des repères en croix) */}
      <div aria-hidden="true" className="fil-halo pointer-events-none absolute inset-0" />
      <Glow />
      <svg
        aria-hidden="true"
        className="fil-cross pointer-events-none absolute inset-0 hidden h-full w-full md:block"
      >
        <defs>
          <pattern id="fil-cross" width="192" height="192" patternUnits="userSpaceOnUse">
            <path d="M56 64h16M64 56v16" stroke="rgb(11 14 20 / 0.28)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fil-cross)" />
      </svg>
      <div className="wrap relative pt-12 text-center lg:pt-16">
        <div className="enter mx-auto max-w-[54rem]">
          <h1
            className="t-h1-long mt-8 text-balance"
            aria-label="L’IA est inévitable. La subir ne l’est pas."
          >
            {['L’IA est inévitable.', 'La subir ne l’est pas.'].map((line, i) => (
              <span key={line} aria-hidden="true" className={i ? 'fil-mark' : 'constat'}>
                {Array.from(line, (letter, j) => (
                  <span key={j} style={{ '--j': j } as React.CSSProperties}>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="t-lead mx-auto mt-7 max-w-2xl text-ink-2">
            <strong>Dans les économies avancées, 60&nbsp;% des emplois sont exposés à l’IA.</strong>{' '}
            L’Institut 1801 aide salariés, entreprises et territoires à s’y préparer.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/carriere/diagnostic/#diagnostic" className="btn-primary fil-cta">
              Tester mon métier <span aria-hidden="true">→</span>
            </Link>
            <Link href="/business/" className="btn-secondary glass-btn">
              Auditer mon entreprise
            </Link>
          </div>
        </div>
      </div>

      <Orbit />
    </section>
  );
}
