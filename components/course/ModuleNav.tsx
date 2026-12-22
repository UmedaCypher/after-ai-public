'use client';

import Link from 'next/link';
import type { Course, PlannedModule } from '@/lib/courses';
import { useProgress } from './useProgress';

type Item = Pick<Course['modules'][number], 'slug' | 'title' | 'minutes'>;

export function ModuleNav({ course, modules, upcoming = [], current }: { course: string; modules: Item[]; upcoming?: PlannedModule[]; current?: string }) {
  const { done } = useProgress(course);
  const total = modules.length + upcoming.length;
  const pct = Math.round((done.filter((d) => modules.some((m) => m.slug === d)).length / total) * 100);
  return (
    <nav aria-label="Modules du parcours">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-medium text-ink">Progression</span>
        <span className="font-mono text-muted">{pct} %</span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-steel-100"><div className="h-1.5 rounded-full bg-spectre transition-[width] duration-500" style={{ width: `${pct}%` }} /></div>
      <ol className="mt-6 space-y-1">
        {modules.map((m, i) => {
          const isDone = done.includes(m.slug);
          const isCurrent = m.slug === current;
          return (
            <li key={m.slug}>
              <Link href={`/academie/${course}/${m.slug}/`} aria-current={isCurrent ? 'page' : undefined}
                className={`flex items-start gap-3 rounded-xl px-3 py-3 transition-colors ${isCurrent ? 'bg-steel-100' : 'hover:bg-steel-50'}`}>
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] ${isDone ? 'bg-blue text-white' : isCurrent ? 'bg-ink text-white' : 'border border-line-strong text-muted'}`}>
                  {isDone
                    ? <svg width="12" height="12" viewBox="0 0 16 16" aria-label="terminé"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    : i + 1}
                </span>
                <span className="min-w-0">
                  <span className={`block text-[15px] leading-snug ${isCurrent ? 'font-medium text-ink' : 'text-ink-2'}`}>{m.title}</span>
                  <span className="label mt-0.5 block">{m.minutes} min</span>
                </span>
              </Link>
            </li>
          );
        })}
        {upcoming.map((u, i) => (
          <li key={u.code} className="flex items-start gap-3 px-3 py-3 opacity-60">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-dashed border-line-strong font-mono text-[11px] text-muted">{modules.length + i + 1}</span>
            <span className="min-w-0">
              <span className="block text-[15px] leading-snug text-ink-2">{u.title}</span>
              <span className="label mt-0.5 block">En préparation · {u.minutes} min</span>
            </span>
          </li>
        ))}
        <li>
          <Link href={`/academie/${course}/attestation/`} aria-current={current === 'attestation' ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 transition-colors ${current === 'attestation' ? 'bg-steel-100' : 'hover:bg-steel-50'}`}>
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${pct === 100 ? 'bg-blue text-white' : 'border border-dashed border-line-strong text-muted'}`}>
              <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2l1.8 3.7 4 .6-2.9 2.8.7 4L8 11.2 4.4 13.1l.7-4L2.2 6.3l4-.6z" fill="currentColor" /></svg>
            </span>
            <span className="text-[15px] text-ink-2">Attestation de réussite</span>
          </Link>
        </li>
      </ol>
    </nav>
  );
}
