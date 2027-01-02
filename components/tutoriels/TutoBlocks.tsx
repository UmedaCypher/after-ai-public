import type { ReactNode } from 'react';
import type { Block } from '@/lib/courses';
import type { TutoBlock } from '@/lib/tutoriels';
import { Blocks } from '@/components/course/Blocks';

/** Blocs d'un tutoriel : ceux des modules, plus les captures d'écran et les fichiers d'entraînement. */
export function TutoBlocks({ blocks }: { blocks: TutoBlock[] }) {
  const out: ReactNode[] = [];
  let run: Block[] = [];
  const flush = () => {
    if (run.length) out.push(<Blocks key={out.length} blocks={run} />);
    run = [];
  };
  for (const b of blocks) {
    if (b.t === 'capture') {
      flush();
      out.push(
        <figure key={out.length} className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" className="h-auto w-full rounded-xl shadow-[0_18px_50px_-24px_#091734a0]" />
          <figcaption className="mt-3 text-[14.5px] text-muted">{b.caption}</figcaption>
        </figure>,
      );
    } else if (b.t === 'fichier') {
      flush();
      out.push(
        <div key={out.length} className="my-8 flex flex-col gap-4 rounded-2xl bg-blue-soft p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="break-all text-[15px] font-semibold text-ink">{b.nom}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{b.text}</p>
          </div>
          <a href={b.href} download={b.nom} className="btn-primary shrink-0">Télécharger</a>
        </div>,
      );
    } else run.push(b);
  }
  flush();
  return <>{out}</>;
}
