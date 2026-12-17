'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { canvasToPdf, download, drawCertificate } from '@/lib/academie/certificate';
import { useProgress } from './useProgress';
import { site } from '@/lib/site';

export function Certificate({ course, title, duration, modules, pending = 0 }: { course: string; title: string; duration: string; modules: string[]; pending?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [busy, setBusy] = useState(false);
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

  const host = new URL(site.url).host;
  const complete = ready && remaining.length === 0 && pending === 0;
  useEffect(() => {
    if (!complete || !canvas.current) return;
    const t = setTimeout(() => {
      drawCertificate(canvas.current!, { name: name.trim(), title, duration, modules: modules.length, date, code: proof.code, host, org: site.name });
    }, 150);
    return () => clearTimeout(t);
  }, [complete, name, title, duration, modules.length, date, proof.code, host]);

  const file = `attestation-${course}${proof.code ? `-${proof.code}` : ''}`;
  async function exportAs(kind: 'pdf' | 'png') {
    if (!canvas.current) return;
    setBusy(true);
    await drawCertificate(canvas.current, { name: name.trim(), title, duration, modules: modules.length, date, code: proof.code, host, org: site.name });
    if (kind === 'pdf') download(canvasToPdf(canvas.current, `Attestation · ${title}`), `${file}.pdf`);
    else await new Promise<void>((res) => canvas.current!.toBlob((b) => { if (b) download(b, `${file}.png`); res(); }, 'image/png'));
    setBusy(false);
  }

  if (!ready) return <div className="h-96" />;

  if (ready && pending > 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line-strong bg-steel-50 p-8 sm:p-12">
        <p className="text-xl font-semibold tracking-tight">Formation en préparation</p>
        <p className="mt-3 text-base text-ink-2">{pending} module{pending > 1 ? 's' : ''} reste{pending > 1 ? 'nt' : ''} à publier. L&apos;attestation s&apos;ouvrira quand la formation sera complète ; les modules que vous validez dès maintenant restent acquis.</p>
        <Link href={`/academie/${course}/`} className="btn-primary mt-8">Retour à la formation <span aria-hidden="true">→</span></Link>
      </div>
    );
  }

  if (remaining.length > 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line-strong bg-steel-50 p-8 sm:p-12">
        <p className="text-xl font-semibold tracking-tight">Encore {remaining.length} module{remaining.length > 1 ? 's' : ''} à valider</p>
        <p className="mt-3 text-base text-ink-2">L&apos;attestation se débloque quand les {modules.length} modules sont validés. Un module déjà validé dans une autre formation compte aussi.</p>
        <Link href={`/academie/${course}/${remaining[0]}/`} className="btn-primary mt-8">Continuer le parcours <span aria-hidden="true">→</span></Link>
      </div>
    );
  }

  return (
    <div>
      <label className="block max-w-md text-[15px] font-medium">
        Votre nom, tel qu&apos;il doit apparaître
        <input value={name} onChange={(e) => { setName(e.target.value); localStorage.setItem('afterai:name', e.target.value); }}
          placeholder="Prénom Nom" autoComplete="name" className="field" />
      </label>

      <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_1px_0_rgba(11,14,20,0.04),0_24px_48px_-24px_rgba(11,14,20,0.18)]">
        <canvas ref={canvas} role="img" aria-label={`Attestation de réussite de ${name || 'votre nom'} pour la formation ${title}`} className="block h-auto w-full" width={2480} height={1754} />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="button" onClick={() => exportAs('pdf')} disabled={!name.trim() || busy} className="btn-primary disabled:opacity-40">Télécharger en PDF</button>
        <button type="button" onClick={() => exportAs('png')} disabled={!name.trim() || busy} className="btn-secondary disabled:opacity-40">Télécharger l&apos;image</button>
        <button type="button" onClick={makeVerifiable} disabled={!name.trim() || proof.status === 'sending' || proof.status === 'ok'} className="btn-secondary disabled:opacity-40">
          {proof.status === 'ok' ? 'Attestation vérifiable' : 'Rendre vérifiable (QR code)'}
        </button>
        <button type="button" onClick={reset} className="btn-secondary">Recommencer le parcours</button>
      </div>
      <div className="mt-3 text-sm" role="status">
        {proof.status === 'idle' && <p className="text-muted">« Rendre vérifiable » ajoute un code et un QR code : n&apos;importe qui peut alors vérifier l&apos;attestation sur {host}. Compte requis.</p>}
        {proof.status === 'ok' && <p className="text-ink-2">Code de vérification : <a className="underline underline-offset-2" href={`/attestation/${proof.code}/`}>{proof.code}</a>. Téléchargez à nouveau pour l&apos;inclure.</p>}
        {proof.status === 'error' && <p className="text-red-700">{proof.msg} {proof.login && <a className="underline underline-offset-2" href={`/connexion/?suite=/academie/${course}/attestation/`}>Se connecter</a>}</p>}
      </div>
    </div>
  );
}
