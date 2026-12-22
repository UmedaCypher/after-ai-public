'use client';

import Link from 'next/link';
import { useState } from 'react';

type State = { status: 'idle' | 'sending' | 'done' | 'error'; error?: string };

/** Inscription aux publications, enregistrée réellement (route /api/waitlist, table D1 `waitlist`). */
export function NewsletterForm({ source = 'publications', dark = false, topic = 'les publications' }: { source?: string; dark?: boolean; topic?: string }) {
  const [state, setState] = useState<State>({ status: 'idle' });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/waitlist/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: f.get('email'), consent: f.get('consent') === 'on', website: f.get('website'), source }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && body.ok) setState({ status: 'done' });
      else setState({ status: 'error', error: body.error ?? 'L’inscription n’a pas pu être enregistrée. Réessayez dans un instant.' });
    } catch {
      setState({ status: 'error', error: 'Connexion impossible. Vérifiez votre réseau et réessayez.' });
    }
  }

  const txt = dark ? 'text-steel-300' : 'text-ink-2';
  if (state.status === 'done') {
    return <p role="status" className={`text-[15px] ${dark ? 'text-white' : 'text-ink'}`}>Inscription enregistrée. Vous serez informé par e-mail.</p>;
  }
  return (
    <form onSubmit={submit} noValidate>
      <div className="flex gap-2">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Adresse e-mail</span>
          <input name="email" type="email" required autoComplete="email" placeholder="vous@organisation.fr"
            className={`h-11 w-full rounded-full border px-4 text-[15px] focus:border-blue focus:outline-none ${dark ? 'border-white/30 bg-white/5 text-white placeholder:text-steel-300' : 'border-line-strong bg-white text-ink placeholder:text-muted'}`} />
        </label>
        <button className={dark ? 'btn-inverse !px-5' : 'btn-primary !px-5'} type="submit" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? 'Envoi…' : 'S’inscrire'}
        </button>
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className={`mt-3 flex gap-2.5 text-[13px] leading-snug ${txt}`}>
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#2154d5]" />
        <span>J’accepte de recevoir {topic} par e-mail. Désinscription à tout moment. <Link href="/politique-de-confidentialite/" className="underline underline-offset-2">Données personnelles</Link></span>
      </label>
      {state.status === 'error' && <p role="alert" className="mt-3 text-[13px] text-red-500">{state.error}</p>}
    </form>
  );
}
