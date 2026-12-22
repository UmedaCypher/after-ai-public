'use client';

import { useState } from 'react';

const profiles = [
  ['salarie', 'Je suis salarié'],
  ['reconversion', 'Je veux me reconvertir'],
  ['entreprise', 'Je dirige ou je fais partie des RH'],
  ['autre', 'Autre'],
];

type State = { status: 'idle' | 'sending' | 'done' | 'error'; field?: string; error?: string };

export function WaitlistForm({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<State>({ status: 'idle' });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/waitlist/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: f.get('email'),
          profile: f.get('profile'),
          consent: f.get('consent') === 'on',
          website: f.get('website'),
          source: 'lancement',
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; field?: string; error?: string };
      if (res.ok && body.ok) setState({ status: 'done' });
      else setState({ status: 'error', field: body.field, error: body.error ?? 'Une erreur est survenue. Réessayez dans un instant.' });
    } catch {
      setState({ status: 'error', error: 'Connexion impossible. Vérifiez votre réseau et réessayez.' });
    }
  }

  if (state.status === 'done') {
    return (
      <div role="status" className={`rounded-2xl border p-6 ${dark ? 'border-white/15 bg-white/5' : 'border-line bg-white'}`}>
        <p className={`text-xl font-semibold tracking-tight ${dark ? 'text-white' : ''}`}>C&apos;est noté, merci.</p>
        <p className={`mt-2 text-base ${dark ? 'text-steel-300' : 'text-ink-2'}`}>Vous serez parmi les premiers prévenus de l&apos;ouverture de l&apos;Institut 1801.</p>
      </div>
    );
  }

  const fieldCls = dark
    ? 'h-12 w-full rounded-full border border-white/15 bg-white/5 px-5 text-base text-white placeholder:text-steel-300 focus:border-blue focus:outline-none'
    : 'h-12 w-full rounded-full border border-line-strong bg-white px-5 text-base text-ink placeholder:text-muted focus:border-blue focus:outline-none focus:ring-4 focus:ring-blue-soft';

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-xl">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label>
          <span className="sr-only">Adresse e-mail</span>
          <input name="email" type="email" required autoComplete="email" placeholder="vous@domaine.fr"
            aria-invalid={state.field === 'email'} aria-describedby={state.field === 'email' ? 'wl-error' : undefined} className={fieldCls} />
        </label>
        <button type="submit" disabled={state.status === 'sending'} className={`${dark ? 'btn-inverse' : 'btn-primary'} order-3 !h-12 disabled:opacity-60 sm:order-none`}>
          {state.status === 'sending' ? 'Envoi…' : 'Être prévenu'}
        </button>
        <label className="order-2 sm:order-none sm:col-span-2">
          <span className="sr-only">Votre situation</span>
          <select name="profile" defaultValue="" className={`${fieldCls} appearance-none`}>
            <option value="" disabled>Votre situation (facultatif)</option>
            {profiles.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>

      {/* Champ piège pour les robots, invisible pour les personnes */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />

      <label className={`mt-4 flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed ${dark ? 'text-steel-300' : 'text-ink-2'}`}>
        <input name="consent" type="checkbox" required aria-invalid={state.field === 'consent'} className="mt-1 h-4 w-4 shrink-0 accent-blue" />
        <span>J&apos;accepte de recevoir les e-mails de l&apos;Institut 1801 sur son lancement. Désinscription en un clic, adresse jamais revendue.</span>
      </label>

      {state.status === 'error' && (
        <p id="wl-error" role="alert" className="mt-3 text-[14px] font-medium text-[#d93a3a]">{state.error}</p>
      )}
    </form>
  );
}
