'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LIMITS, orgTypes, subjects } from '@/lib/contact';

type Errors = Partial<Record<'name' | 'email' | 'organisation' | 'orgType' | 'subject' | 'message' | 'consent', string>>;
type State = { status: 'idle' | 'sending' | 'done' | 'error'; error?: string };

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

/** Formulaire de contact relié à /api/contact (enregistrement réel en base). Aucun succès n'est simulé. */
export function ContactForm() {
  const [subject, setSubject] = useState('');
  const [orgType, setOrgType] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ status: 'idle' });
  const doneRef = useRef<HTMLDivElement>(null);

  // Sujet prérempli par le lien d'origine (ex. /contact/?sujet=diagnostic), lu côté client pour garder la page statique.
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('sujet');
    if (s && subjects.some(([v]) => v === s)) setSubject(s);
  }, []);
  useEffect(() => { if (state.status === 'done') doneRef.current?.focus(); }, [state.status]);

  const orgOptional = orgType === 'particulier' || orgType === 'recherche';

  function validate(f: FormData): Errors {
    const e: Errors = {};
    const v = (k: string) => String(f.get(k) ?? '').trim();
    if (v('name').length < 2) e.name = 'Indiquez votre prénom et votre nom.';
    if (!EMAIL.test(v('email'))) e.email = 'Indiquez une adresse e-mail valide, par exemple prenom.nom@organisation.fr.';
    if (!v('orgType')) e.orgType = 'Choisissez un type d’organisation.';
    if (!orgOptional && v('organisation').length < 2) e.organisation = 'Indiquez le nom de votre organisation.';
    if (!v('subject')) e.subject = 'Choisissez le sujet de votre demande.';
    if (v('message').length < 10) e.message = 'Votre message est trop court (10 caractères minimum).';
    if (f.get('consent') !== 'on') e.consent = 'Merci de confirmer avoir pris connaissance de l’information sur vos données.';
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const f = new FormData(form);
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) {
      setState({ status: 'error', error: 'Certains champs sont à corriger.' });
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
      return;
    }
    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.get('name'), email: f.get('email'), organisation: f.get('organisation'), role: f.get('role'),
          orgType: f.get('orgType'), subject: f.get('subject'), message: f.get('message'),
          consent: f.get('consent') === 'on', website: f.get('website'),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: Errors };
      if (res.ok && body.ok) { setState({ status: 'done' }); return; }
      if (body.errors) setErrors(body.errors);
      setState({ status: 'error', error: body.error ?? 'Votre demande n’a pas pu être envoyée. Réessayez dans quelques minutes.' });
    } catch {
      setState({ status: 'error', error: 'Connexion impossible : votre demande n’a pas été envoyée. Vérifiez votre réseau et réessayez.' });
    }
  }

  if (state.status === 'done') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rule-top outline-none">
        <p className="label-mono text-blue-deep">Demande enregistrée</p>
        <p className="mt-3 text-2xl font-semibold tracking-tight">Merci, votre demande a bien été reçue.</p>
        <p className="mt-3 max-w-lg text-ink-2">Nous revenons vers vous par e-mail à l&apos;adresse indiquée. Aucun e-mail de confirmation automatique n&apos;est envoyé pour le moment.</p>
        <button type="button" onClick={() => { setState({ status: 'idle' }); setErrors({}); }} className="btn-secondary mt-8">Envoyer une autre demande</button>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] ? <span id={`err-${k}`} className="mt-1.5 block text-[13px] text-red-500">{errors[k]}</span> : null;
  const a11y = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `err-${k}` : undefined });
  const lbl = 'text-[14px] font-medium text-ink';

  return (
    <form onSubmit={submit} noValidate className="grid gap-6" aria-describedby="form-note">
      <p id="form-note" className="text-[13px] text-muted">Tous les champs sont obligatoires, sauf mention contraire.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className={lbl}>Prénom et nom</span>
          <input name="name" required autoComplete="name" maxLength={LIMITS.name} className="field" {...a11y('name')} />{err('name')}</label>
        <label className="block"><span className={lbl}>Adresse e-mail professionnelle</span>
          <input name="email" type="email" required autoComplete="email" maxLength={LIMITS.email} className="field" {...a11y('email')} />{err('email')}</label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className={lbl}>Type d&apos;organisation</span>
          <select name="orgType" required value={orgType} onChange={(e) => setOrgType(e.target.value)} className="field" {...a11y('orgType')}>
            <option value="" disabled>Choisir…</option>
            {orgTypes.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>{err('orgType')}</label>
        <label className="block"><span className={lbl}>Organisation{orgOptional && <span className="font-normal text-muted"> (facultatif)</span>}</span>
          <input name="organisation" autoComplete="organization" maxLength={LIMITS.organisation} required={!orgOptional} className="field" {...a11y('organisation')} />{err('organisation')}</label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className={lbl}>Fonction <span className="font-normal text-muted">(facultatif)</span></span>
          <input name="role" autoComplete="organization-title" maxLength={LIMITS.role} className="field" /></label>
        <label className="block"><span className={lbl}>Sujet de la demande</span>
          <select name="subject" required value={subject} onChange={(e) => setSubject(e.target.value)} className="field" {...a11y('subject')}>
            <option value="" disabled>Choisir…</option>
            {subjects.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>{err('subject')}</label>
      </div>
      <label className="block"><span className={lbl}>Message</span>
        <textarea name="message" rows={7} required maxLength={LIMITS.message} className="field !h-auto py-3" {...a11y('message')}
          placeholder="Votre contexte, vos questions, ce que vous aimeriez explorer." />{err('message')}</label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div>
        <label className="flex gap-3 text-[14px] leading-relaxed text-ink-2">
          <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#2154d5]" {...a11y('consent')} />
          <span>J&apos;ai pris connaissance du fait que les informations saisies sont utilisées uniquement pour répondre à ma demande et assurer son suivi. Elles ne sont ni vendues ni cédées. <Link href="/politique-de-confidentialite/" className="underline underline-offset-2 hover:text-ink">Politique de confidentialité</Link></span>
        </label>
        {err('consent')}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary disabled:opacity-60" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}
        </button>
        {state.status === 'error' && <p role="alert" className="text-[14px] text-red-500">{state.error}</p>}
      </div>
    </form>
  );
}
