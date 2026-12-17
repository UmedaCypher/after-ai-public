import type { ReactNode } from 'react';

/** Cadre commun des exercices : étiquette, titre, consigne. */
export function Frame({ kind, title, instructions, children }: { kind: string; title: string; instructions?: string; children: ReactNode }) {
  return (
    <section className="my-12 rounded-3xl border border-line bg-white p-6 sm:p-8">
      <p className="flex items-center gap-2 font-mono text-[12.5px] text-blue-deep">
        <span className="inline-block h-2 w-2 rounded-full bg-blue" aria-hidden="true" />{kind}
      </p>
      <h3 className="mt-3 text-[1.375rem] font-semibold leading-tight tracking-tight text-ink">{title}</h3>
      {instructions && <p className="mt-2 text-base text-ink-2">{instructions}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function Feedback({ ok, children }: { ok: boolean; children: ReactNode }) {
  return <p className={`mt-2 text-[15px] ${ok ? 'text-blue-deep' : 'text-[#b8322a]'}`}>{children}</p>;
}
