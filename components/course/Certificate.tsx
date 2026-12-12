'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Logo } from '../Logo';
import { useProgress } from './useProgress';
import { site } from '@/lib/site';

export function Certificate({ course, title, duration, modules }: { course: string; title: string; duration: string; modules: string[] }) {
  const { done, ready, reset } = useProgress(course);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [proof, setProof] = useState<{ status: 'idle' | 'sending' | 'ok' | 'error'; code?: string; msg?: string; login?: boolean }>({ status: 'idle' });
  async function makeVerifiable() {
    setProof({ status: 'sending' });
    const res = await fetch('/api/attestation/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cours: course, nom: name }) }).catch(() => null);
    const body = (await res?.json().catch(() => ({}))) as { ok?: boolean; code?: string; error?: string; connected?: boolean } | undefined;
    if (body?.ok && body.code) setProof({ status: 'ok', code: body.code });
    else setProof({ status: 'error', msg: body?.error ?? 'Connexion impossible. Réessayez.', login: body?.connected === false });
  }
  useEffect(() => {
    setDate(new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()));
    setName(localStorage.getItem('afterai:name') ?? '');
  }, []);
  const remaining = modules.filter((m) => !done.includes(m));

  if (!ready) return <div className="h-96" />;

  if (remaining.length > 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line-strong bg-steel-50 p-8 sm:p-12">
        <p className="text-xl font-semibold tracking-tight">Encore {remaining.length} module{remaining.length > 1 ? 's' : ''} à valider</p>
        <p className="mt-3 text-base text-ink-2">L&apos;attestation se débloque quand les quiz des cinq modules sont réussis.</p>
        <Link href={`/academie/${course}/${remaining[0]}/`} className="btn-primary mt-8">Continuer le parcours <span aria-hidden="true">→</span></Link>
      </div>
    );
  }

  return (
    <div>
      <label className="block max-w-md text-[15px] font-medium print:hidden">
        Votre nom, tel qu&apos;il doit apparaître
        <input value={name} onChange={(e) => { setName(e.target.value); localStorage.setItem('afterai:name', e.target.value); }}
          placeholder="Prénom Nom" autoComplete="name" className="field" />
      </label>

      <div id="attestation" className="relative mt-8 overflow-hidden rounded-3xl border border-line bg-white p-8 sm:p-14 print:mt-0 print:rounded-none print:border-0">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue/15 blur-3xl print:hidden" />
        <div className="relative flex items-center justify-between">
          <Logo />
          <span className="label-mono">Attestation de suivi</span>
        </div>
        <p className="relative mt-16 text-[15px] text-muted">L’Institut 1801 atteste que</p>
        <p className="relative mt-3 min-h-[1.2em] border-b border-line pb-3 text-[clamp(2rem,1.5rem+2vw,3rem)] font-semibold tracking-tight">{name || 'Votre nom'}</p>
        <p className="relative mt-6 max-w-xl text-base leading-relaxed text-ink-2">
          a suivi l&apos;intégralité du parcours <strong className="font-semibold text-ink">« {title} »</strong> de l&apos;Académie de l’Institut 1801 ({duration}, {modules.length} modules) et validé chacun de ses quiz.
        </p>
        <div className="relative mt-14 flex flex-wrap items-end justify-between gap-6 text-[14px] text-ink-2">
          <p>Délivrée le {date}</p>
          <p className="max-w-xs text-right text-[13px] text-muted">
            Attestation de suivi, non certifiante.
            {proof.code && <><br />Vérifiable sur {new URL(site.url).host}/attestation/{proof.code}/</>}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row print:hidden">
        <button type="button" onClick={() => window.print()} disabled={!name.trim()} className="btn-primary disabled:opacity-40">Imprimer ou enregistrer en PDF</button>
        <button type="button" onClick={makeVerifiable} disabled={!name.trim() || proof.status === 'sending' || proof.status === 'ok'} className="btn-secondary disabled:opacity-40">
          {proof.status === 'ok' ? 'Attestation vérifiable' : 'Rendre vérifiable'}
        </button>
        <button type="button" onClick={reset} className="btn-secondary">Recommencer le parcours</button>
      </div>
      <div className="mt-3 text-sm print:hidden" role="status">
        {proof.status === 'ok' && <p className="text-ink-2">Code de vérification : <a className="underline underline-offset-2" href={`/attestation/${proof.code}/`}>{proof.code}</a></p>}
        {proof.status === 'error' && <p className="text-red-700">{proof.msg} {proof.login && <a className="underline underline-offset-2" href={`/connexion/?suite=/academie/${course}/attestation/`}>Se connecter</a>}</p>}
      </div>
    </div>
  );
}
