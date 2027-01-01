import type { ReactNode } from 'react';
import Link from 'next/link';
import { Segments } from './Segments';

/** La formation mise en avant dans « Mon compte », à reprendre ou à commencer : fond nuit, sans bordure, une seule action. */
export function Vedette({ title, total, done, href, action, children }: { title: string; total: number; done: number; href: string; action: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl bg-night p-6 text-white sm:p-10">
      <h2 className="max-w-xl font-sans text-[26px] font-semibold leading-[1.12] tracking-tight text-balance text-white sm:text-4xl">{title}</h2>
      {children}
      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
        <Link href={href} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold text-ink transition-colors duration-150 hover:bg-[#dce7ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{action}</Link>
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div className="min-w-0 flex-1"><Segments total={total} done={done} label={`Progression : ${title}`} dark /></div>
          <span className="shrink-0 text-[14px] tabular-nums text-[#c2d7ff]">{done}/{total} modules</span>
        </div>
      </div>
    </div>
  );
}
