'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const FORMATIONS_COOKIE = 'i1801_formations';

/** Formations ouvertes sur cet appareil (cookie d'affichage ; le contrôle réel est fait côté serveur). */
function useHasAccess(course: string) {
  const [has, setHas] = useState(false);
  useEffect(() => {
    const raw = document.cookie.split('; ').find((c) => c.startsWith(`${FORMATIONS_COOKIE}=`))?.split('=')[1] ?? '';
    setHas(decodeURIComponent(raw).split(',').includes(course));
  }, [course]);
  return has;
}

const notices: Record<string, string> = {
  reserve: 'Ce module fait partie de la formation complète. Le premier module reste en accès libre.',
  ouvert: 'Votre accès est ouvert sur cet appareil. Bonne formation !',
  invalide: 'Ce lien d’accès n’est pas valide, ou le paiement n’a pas encore été enregistré. Écrivez-nous si le problème persiste.',
  limite: 'Ce lien a déjà servi sur le nombre d’appareils prévu. Écrivez-nous pour en ajouter un.',
  indisponible: 'L’ouverture de l’accès a échoué. Réessayez dans quelques minutes.',
};

/** Message lié au paramètre ?acces= (retour du lien d'accès ou d'un module réservé). */
export function AccessNotice() {
  const [key, setKey] = useState<string | null>(null);
  useEffect(() => setKey(new URLSearchParams(window.location.search).get('acces')), []);
  if (!key || !notices[key]) return null;
  const ok = key === 'ouvert';
  return (
    <p role="status" className={`border-b border-line py-3 text-center text-[14px] ${ok ? 'bg-blue-soft text-blue-deep' : 'bg-ground-alt text-ink-2'}`}>{notices[key]}</p>
  );
}

type Props = { course: string; title: string; price: string; firstModule: string };
type State = { status: 'idle' | 'sending' | 'done' | 'error'; reference?: string; error?: string; errors?: Record<string, string> };

/** Demande d'accès à une formation payante : formulaire court, puis explication de la suite (virement, lien). */
export function AccessRequest({ course, title, price, firstModule }: Props) {
  const has = useHasAccess(course);
  const [buyer, setBuyer] = useState<'particulier' | 'organisation'>('particulier');
  const [state, setState] = useState<State>({ status: 'idle' });

  if (has) {
    return (
      <div>
        <p className="text-[15px] font-semibold">Votre accès est ouvert</p>
        <p className="mt-1 text-sm text-ink-2">Tous les modules de la formation sont disponibles sur cet appareil.</p>
        <Link href={`/academie/${course}/${firstModule}/`} className="btn-primary mt-4 w-full">Reprendre la formation</Link>
      </div>
    );
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/acces/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          course, buyer, name: f.get('name'), email: f.get('email'), organisation: f.get('organisation'),
          places: f.get('places'), message: f.get('message'), consent: f.get('consent') === 'on', website: f.get('website'),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; error?: string; errors?: Record<string, string> };
      if (res.ok && body.ok) setState({ status: 'done', reference: body.reference });
      else setState({ status: 'error', error: body.error ?? 'La demande n’a pas pu être envoyée.', errors: body.errors });
    } catch {
      setState({ status: 'error', error: 'Connexion impossible. Vérifiez votre réseau et réessayez.' });
    }
  }

  if (state.status === 'done') {
    return (
      <div role="status">
        <p className="label-mono">Demande enregistrée</p>
        <p className="mt-3 text-[15px] text-ink">Votre référence : <strong className="font-mono">{state.reference}</strong></p>
        <ol className="mt-5 space-y-3 text-sm text-ink-2">
          <li><span className="font-semibold text-ink">1. Sous un jour ouvré</span>, vous recevez par e-mail le montant et les coordonnées de virement.</li>
          <li><span className="font-semibold text-ink">2. Indiquez la référence</span> dans le libellé du virement.</li>
          <li><span className="font-semibold text-ink">3. Dès réception</span>, vous recevez votre accès à la formation complète, et une facture sur demande.</li>
        </ol>
        <Link href={`/academie/${course}/${firstModule}/`} className="btn-secondary mt-5 w-full">Commencer le premier module</Link>
      </div>
    );
  }

  const err = state.errors ?? {};
  const field = 'h-11 w-full rounded-xl border border-line-strong bg-white px-3.5 text-[15px] text-ink placeholder:text-muted focus:border-blue focus:outline-none';
  return (
    <form onSubmit={submit} noValidate aria-label={`Demander l’accès à ${title}`}>
      <p className="text-[15px] font-semibold">Accéder à la formation complète</p>
      <p className="mt-1 text-sm text-ink-2">{price}. Règlement par virement ; l’accès est ouvert dès réception.</p>
      <div className="mt-4 grid grid-cols-2 gap-1 rounded-full border border-line p-1 text-[13px] font-medium" role="radiogroup" aria-label="Vous êtes">
        {(['particulier', 'organisation'] as const).map((b) => (
          <button key={b} type="button" role="radio" aria-checked={buyer === b} onClick={() => setBuyer(b)}
            className={`h-9 rounded-full transition-colors ${buyer === b ? 'bg-ink text-white' : 'text-ink-2 hover:text-ink'}`}>
            {b === 'particulier' ? 'Pour moi' : 'Pour une organisation'}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        <label className="block"><span className="label">Prénom et nom</span><input name="name" required autoComplete="name" className={`${field} mt-1`} />{err.name && <span className="mt-1 block text-[13px] text-red-600">{err.name}</span>}</label>
        <label className="block"><span className="label">E-mail</span><input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.fr" className={`${field} mt-1`} />{err.email && <span className="mt-1 block text-[13px] text-red-600">{err.email}</span>}</label>
        {buyer === 'organisation' && (
          <div className="grid grid-cols-[1fr_96px] gap-3">
            <label className="block"><span className="label">Organisation</span><input name="organisation" autoComplete="organization" className={`${field} mt-1`} />{err.organisation && <span className="mt-1 block text-[13px] text-red-600">{err.organisation}</span>}</label>
            <label className="block"><span className="label">Places</span><input name="places" type="number" min={1} max={1000} defaultValue={1} className={`${field} mt-1`} /></label>
          </div>
        )}
        {buyer === 'organisation' && (
          <label className="block"><span className="label">Précisions (facultatif)</span><textarea name="message" rows={3} placeholder="Bon de commande, adresse de facturation, calendrier…" className={`${field} mt-1 h-auto py-2.5`} /></label>
        )}
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="mt-4 flex gap-2.5 text-[13px] leading-snug text-ink-2">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#2154d5]" />
        <span>Mes coordonnées servent uniquement à traiter cette demande. <Link href="/politique-de-confidentialite/" className="underline underline-offset-2">Données personnelles</Link></span>
      </label>
      {err.consent && <p className="mt-1 text-[13px] text-red-600">{err.consent}</p>}
      <button type="submit" className="btn-primary mt-4 w-full" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Envoi…' : 'Demander l’accès'}</button>
      {state.status === 'error' && !Object.keys(err).length && <p role="alert" className="mt-3 text-[13px] text-red-600">{state.error}</p>}
      <p className="mt-4 text-[13px] text-muted">Le premier module est en accès libre, sans inscription.</p>
    </form>
  );
}
