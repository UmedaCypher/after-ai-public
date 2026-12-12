'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { sendLoginLink, type LoginState } from '@/app/(site)/connexion/actions';

export function LoginForm({ suite }: { suite: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(sendLoginLink, { status: 'idle' });

  if (state.status === 'sent') {
    return (
      <div role="status" className="card">
        <h2 className="font-sans text-lg font-semibold">Vérifiez votre boîte mail</h2>
        <p className="mt-2 text-ink-2">
          Si l’adresse {state.email ? <strong className="text-ink">{state.email}</strong> : 'indiquée'} est valide, un lien de connexion vient d’y être envoyé.
          Ouvrez-le depuis ce navigateur. Il expire au bout d’une heure.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="card space-y-5" noValidate>
      <input type="hidden" name="suite" value={suite} />
      <label className="block">
        <span className="text-sm font-medium">Adresse e-mail</span>
        <input name="email" type="email" required autoComplete="email" defaultValue={state.email} placeholder="vous@exemple.fr"
          aria-invalid={state.status === 'error'} aria-describedby={state.status === 'error' ? 'login-error' : undefined}
          className="mt-2 h-11 w-full rounded-md border border-line-strong bg-white px-4 text-[15px] focus:border-blue focus:outline-none" />
      </label>
      <fieldset>
        <legend className="text-sm font-medium">Vous êtes</legend>
        <div className="mt-2 flex flex-wrap gap-4 text-[15px]">
          <label className="flex items-center gap-2"><input type="radio" name="account_type" value="particulier" defaultChecked className="accent-[#2f6bff]" /> Un particulier</label>
          <label className="flex items-center gap-2"><input type="radio" name="account_type" value="pro" className="accent-[#2f6bff]" /> Une organisation</label>
        </div>
        <p className="mt-1.5 text-[13px] text-muted">Utile seulement à la création du compte. Modifiable ensuite.</p>
      </fieldset>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state.status === 'error' && <p id="login-error" role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button type="submit" className="btn-primary w-full" disabled={pending}>{pending ? 'Envoi…' : 'Recevoir mon lien de connexion'}</button>
      <p className="text-[13px] leading-snug text-muted">
        Pas de mot de passe : un lien à usage unique vous est envoyé par e-mail. Le compte est créé à la première connexion.{' '}
        <Link href="/politique-de-confidentialite/" className="underline underline-offset-2">Données personnelles</Link>
      </p>
    </form>
  );
}
