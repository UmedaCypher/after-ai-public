'use client';

import Link from 'next/link';
import { useProgress } from './useProgress';

export function StartButton({ course, modules }: { course: string; modules: string[] }) {
  const { done, ready } = useProgress(course);
  const next = modules.find((m) => !done.includes(m));
  const started = ready && done.length > 0;
  const href = next ? `/academie/${course}/${next}/` : `/academie/${course}/attestation/`;
  const label = !started ? 'Commencer le parcours' : next ? 'Reprendre où j’en étais' : 'Voir mon attestation';
  return <Link href={href} className="btn-primary">{label} <span aria-hidden="true">→</span></Link>;
}
