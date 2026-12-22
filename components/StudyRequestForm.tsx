'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { orgTypes } from '@/lib/contact';
import { LIMITS, budgets, deadlines, scopes } from '@/lib/etude';

type Field = 'name' | 'email' | 'organisation' | 'orgType' | 'scope' | 'subject' | 'objective' | 'consent';
type Errors = Partial<Record<Field, string>>;
type State = { status: 'idle' | 'sending' | 'done' | 'error'; error?: string };

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

/** Demande d'étude personnalisée, reliée à /api/observatoire/etude (enregistrement réel). */
export function StudyRequestForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ status: 'idle' });
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state.status === 'done') doneRef.current?.focus(); }, [state.status]);

  function validate(f: FormData): Errors {
    const e: Errors = {};
    const v = (k: string) => String(f.get(k) ?? '').trim();
    if (v('name').length < 2) e.name = 'Indiquez votre prénom et votre nom.';
    if (!EMAIL.test(v('email'))) e.email = 'Indiquez une adresse e-mail valide.';
    if (v('organisation').length < 2) e.organisation = 'Indiquez le nom de votre organisation.';
    if (!v('orgType')) e.orgType = 'Choisissez un type d’organisation.';
    if (!v('scope')) e.scope = 'Choisissez le périmètre de l’étude.';
    if (v('subject').length < 3) e.subject = 'Précisez le sujet (secteur, métiers…).';
    if (v('objective').length < 10) e.objective = 'Décrivez votre besoin en quelques phrases.';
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
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    setState({ status: 'sending' });
    try {
      const payload = Object.fromEntries(['name', 'email', 'organisation', 'role', 'orgType', 'scope', 'subject', 'territory', 'objective', 'deadline', 'budget', 'website'].map((k) => [k, f.get(k)]));
      const res = await fetch('/api/observatoire/etude/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, consent: f.get('consent') === 'on' }),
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
        <p className="mt-3 text-2xl font-semibold tracking-tight">Merci, nous étudions votre demande.</p>
        <p className="mt-3 max-w-lg text-ink-2">Nous revenons vers vous par e-mail pour un premier échange de cadrage, puis un devis.</p>
      </div>
    );
  }

  const err = (k: Field) => errors[k] ? <span id={`etude-err-${k}`} className="mt-1.5 block text-[13px] text-red-500">{errors[k]}</span> : null;
  const a11y = (k: Field) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `etude-err-${k}` : undefined });
  const lbl = 'text-[14px] font-medium text-ink';
  const opt = <span className="font-normal text-muted"> (facultatif)</span>;

  return (
    <form onSubmit={submit} noValidate className="grid gap-6">
      <p className="text-[13px] text-muted">Tous les champs sont obligatoires, sauf mention contraire.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className={lbl}>Périmètre</span>
          <select name="scope" required defaultValue="" className="field" {...a11y('scope')}>
            <option value="" disabled>Choisir…</option>
            {scopes.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>{err('scope')}</label>
        <label className="block"><span className={lbl}>Sujet</span>
          <input name="subject" required maxLength={LIMITS.subject} placeholder="Ex. : métiers de la comptabilité" className="field" {...a11y('subject')} />{err('subject')}</label>
      </div>
      <label className="block"><span className={lbl}>Territoire{opt}</span>
        <input name="territory" maxLength={LIMITS.territory} placeholder="Ex. : Seine-Saint-Denis, région Grand Est" className="field" /></label>
      <label className="block"><span className={lbl}>Ce que vous voulez savoir, et pour quoi faire</span>
        <textarea name="objective" rows={6} required maxLength={LIMITS.objective} className="field !h-auto py-3" {...a11y('objective')}
          placeholder="Vos questions, les décisions que l’étude doit éclairer, les données dont vous disposez déjà." />{err('objective')}</label>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className={lbl}>Échéance{opt}</span>
          <select name="deadline" defaultValue="" className="field">
            <option value="">Choisir…</option>
            {deadlines.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select></label>
        <label className="block"><span className={lbl}>Budget envisagé{opt}</span>
          <select name="budget" defaultValue="" className="field">
            <option value="">Choisir…</option>
            {budgets.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select></label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className={lbl}>Prénom et nom</span>
          <input name="name" required autoComplete="name" maxLength={LIMITS.name} className="field" {...a11y('name')} />{err('name')}</label>
        <label className="block"><span className={lbl}>Adresse e-mail professionnelle</span>
          <input name="email" type="email" required autoComplete="email" maxLength={LIMITS.email} className="field" {...a11y('email')} />{err('email')}</label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className={lbl}>Organisation</span>
          <input name="organisation" required autoComplete="organization" maxLength={LIMITS.organisation} className="field" {...a11y('organisation')} />{err('organisation')}</label>
        <label className="block"><span className={lbl}>Type d&apos;organisation</span>
          <select name="orgType" required defaultValue="" className="field" {...a11y('orgType')}>
            <option value="" disabled>Choisir…</option>
            {orgTypes.filter(([v]) => v !== 'particulier').map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>{err('orgType')}</label>
      </div>
      <label className="block"><span className={lbl}>Fonction{opt}</span>
        <input name="role" autoComplete="organization-title" maxLength={LIMITS.role} className="field" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div>
        <label className="flex gap-3 text-[14px] leading-relaxed text-ink-2">
          <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#2154d5]" {...a11y('consent')} />
          <span>J&apos;ai pris connaissance du fait que ces informations servent uniquement à traiter ma demande d&apos;étude et à en assurer le suivi. <Link href="/politique-de-confidentialite/" className="underline underline-offset-2 hover:text-ink">Politique de confidentialité</Link></span>
        </label>
        {err('consent')}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary disabled:opacity-60" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande d’étude'}
        </button>
        {state.status === 'error' && <p role="alert" className="text-[14px] text-red-500">{state.error}</p>}
      </div>
    </form>
  );
}
