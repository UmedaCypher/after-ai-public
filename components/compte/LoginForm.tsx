'use client';

import Link from 'next/link';
import { startTransition, useActionState, useState } from 'react';
import { requestReset, sendLoginLink, signIn, signUp, updatePassword, type LoginState } from '@/app/(site)/connexion/actions';

/** Envoi sans la remise à zéro automatique des formulaires de React 19 : rien n'est effacé si l'envoi est refusé. */
function submit(action: (data: FormData) => void) {
  return (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };
}

type Mode = 'connexion' | 'inscription' | 'oubli' | 'lien';

const field = 'mt-2 h-11 w-full rounded-md border border-line-strong bg-white px-4 text-[15px] focus:border-blue focus:outline-none';

function Field({ label, hint, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: React.ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3 text-sm font-medium">{label}{hint}</span>
      <input {...props} className={field} />
    </label>
  );
}

function Sent({ state }: { state: LoginState }) {
  const what = state.kind === 'inscription'
    ? { t: 'Confirmez votre adresse', x: 'un lien de confirmation vient d’y être envoyé. Ouvrez-le pour activer votre compte.' }
    : state.kind === 'oubli'
      ? { t: 'Vérifiez votre boîte mail', x: 'un lien pour choisir un nouveau mot de passe vient d’y être envoyé, si un compte existe à cette adresse.' }
      : { t: 'Vérifiez votre boîte mail', x: 'un lien de connexion vient d’y être envoyé, si un compte existe à cette adresse.' };
  return (
    <div role="status" className="card">
      <h2 className="font-sans text-lg font-semibold">{what.t}</h2>
      <p className="mt-2 text-ink-2">
        À l’adresse {state.email ? <strong className="text-ink">{state.email}</strong> : 'indiquée'}, {what.x} Le lien expire au bout d’une heure.
        Pensez à regarder dans les indésirables.
      </p>
    </div>
  );
}

/** Connexion et création de compte : mot de passe par défaut, lien par e-mail en second choix. */
export function LoginForm({ suite, initial = 'connexion' }: { suite: string; initial?: Mode }) {
  const [mode, setMode] = useState<Mode>(initial);
  // Champs contrôlés : React vide les champs non contrôlés après chaque envoi, même refusé.
  const [v, setV] = useState({ full_name: '', email: '', password: '', account_type: 'particulier', consent: false });
  const bind = (k: 'full_name' | 'email' | 'password') => ({ value: v[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setV((o) => ({ ...o, [k]: e.target.value })) });
  const [inState, inAction, inPending] = useActionState<LoginState, FormData>(signIn, { status: 'idle' });
  const [upState, upAction, upPending] = useActionState<LoginState, FormData>(signUp, { status: 'idle' });
  const [reState, reAction, rePending] = useActionState<LoginState, FormData>(requestReset, { status: 'idle' });
  const [liState, liAction, liPending] = useActionState<LoginState, FormData>(sendLoginLink, { status: 'idle' });

  const current = { connexion: inState, inscription: upState, oubli: reState, lien: liState }[mode];
  if (current.status === 'sent') return <Sent state={current} />;
  const error = current.status === 'error' ? current.error : undefined;

  const tabs = (
    <div className="grid grid-cols-2 gap-1 rounded-full border border-line p-1 text-[14px] font-medium" role="tablist" aria-label="Compte">
      {([['connexion', 'Se connecter'], ['inscription', 'Créer un compte']] as const).map(([m, l]) => (
        <button key={m} type="button" role="tab" aria-selected={mode === m || (m === 'connexion' && (mode === 'oubli' || mode === 'lien'))} onClick={() => setMode(m)}
          className={`h-10 rounded-full transition-colors ${mode === m || (m === 'connexion' && (mode === 'oubli' || mode === 'lien')) ? 'bg-ink text-white' : 'text-ink-2 hover:text-ink'}`}>
          {l}
        </button>
      ))}
    </div>
  );
  const alert = error && <p role="alert" className="text-sm text-red-700">{error}</p>;
  const hidden = (<><input type="hidden" name="suite" value={suite} /><input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" /></>);
  const linkBtn = 'text-[13px] font-normal text-ink-2 underline underline-offset-2 hover:text-ink';

  if (mode === 'inscription') {
    return (
      <form onSubmit={submit(upAction)} className="card space-y-4" noValidate>
        {tabs}{hidden}
        <Field label="Prénom et nom" name="full_name" required autoComplete="name" {...bind('full_name')} />
        <Field label="Adresse e-mail" name="email" type="email" required autoComplete="email" placeholder="vous@exemple.fr" {...bind('email')} />
        <Field label="Mot de passe" name="password" type="password" required minLength={10} autoComplete="new-password" {...bind('password')} hint={<span className="text-[13px] font-normal text-muted">10 caractères minimum</span>} />
        <fieldset>
          <legend className="text-sm font-medium">Vous êtes</legend>
          <div className="mt-2 flex flex-wrap gap-4 text-[15px]">
            <label className="flex items-center gap-2"><input type="radio" name="account_type" value="particulier" checked={v.account_type === 'particulier'} onChange={() => setV((o) => ({ ...o, account_type: 'particulier' }))} className="accent-[#2154d5]" /> Un particulier</label>
            <label className="flex items-center gap-2"><input type="radio" name="account_type" value="pro" checked={v.account_type === 'pro'} onChange={() => setV((o) => ({ ...o, account_type: 'pro' }))} className="accent-[#2154d5]" /> Une organisation</label>
          </div>
        </fieldset>
        <label className="flex gap-2.5 text-[13px] leading-snug text-ink-2">
          <input type="checkbox" name="consent" required checked={v.consent} onChange={(e) => setV((o) => ({ ...o, consent: e.target.checked }))} className="mt-0.5 h-4 w-4 shrink-0 accent-[#2154d5]" />
          <span>J’ai pris connaissance de l’information sur mes <Link href="/politique-de-confidentialite/" className="underline underline-offset-2">données personnelles</Link>.</span>
        </label>
        {alert}
        <button type="submit" className="btn-primary w-full" disabled={upPending}>{upPending ? 'Création…' : 'Créer mon compte'}</button>
      </form>
    );
  }

  if (mode === 'oubli' || mode === 'lien') {
    const reset = mode === 'oubli';
    return (
      <form onSubmit={submit(reset ? reAction : liAction)} className="card space-y-4" noValidate>
        {tabs}{hidden}
        <p className="text-[15px] text-ink-2">{reset ? 'Indiquez votre adresse : vous recevrez un lien pour choisir un nouveau mot de passe.' : 'Indiquez votre adresse : vous recevrez un lien qui vous connecte sans mot de passe.'}</p>
        <Field label="Adresse e-mail" name="email" type="email" required autoComplete="email" placeholder="vous@exemple.fr" {...bind('email')} />
        {alert}
        <button type="submit" className="btn-primary w-full" disabled={reset ? rePending : liPending}>{(reset ? rePending : liPending) ? 'Envoi…' : reset ? 'Recevoir le lien' : 'Recevoir mon lien de connexion'}</button>
        <button type="button" onClick={() => setMode('connexion')} className={linkBtn}>Revenir à la connexion par mot de passe</button>
      </form>
    );
  }

  return (
    <form onSubmit={submit(inAction)} className="card space-y-4" noValidate>
      {tabs}{hidden}
      <Field label="Adresse e-mail" name="email" type="email" required autoComplete="email" placeholder="vous@exemple.fr" {...bind('email')} />
      <Field label="Mot de passe" name="password" type="password" required autoComplete="current-password" {...bind('password')}
        hint={<button type="button" onClick={() => setMode('oubli')} className={linkBtn}>Mot de passe oublié ?</button>} />
      {alert}
      <button type="submit" className="btn-primary w-full" disabled={inPending}>{inPending ? 'Connexion…' : 'Se connecter'}</button>
      <button type="button" onClick={() => setMode('lien')} className={linkBtn}>Recevoir plutôt un lien de connexion par e-mail</button>
    </form>
  );
}

/** Choix d'un nouveau mot de passe (page /compte/mot-de-passe/). */
export function PasswordForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(updatePassword, { status: 'idle' });
  const [pw, setPw] = useState({ password: '', confirm: '' });
  return (
    <form onSubmit={submit(action)} className="card space-y-4" noValidate>
      <Field label="Nouveau mot de passe" name="password" type="password" required minLength={10} autoComplete="new-password" value={pw.password} onChange={(e) => setPw((o) => ({ ...o, password: e.target.value }))} hint={<span className="text-[13px] font-normal text-muted">10 caractères minimum</span>} />
      <Field label="Confirmer le mot de passe" name="confirm" type="password" required autoComplete="new-password" value={pw.confirm} onChange={(e) => setPw((o) => ({ ...o, confirm: e.target.value }))} />
      {state.status === 'error' && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button type="submit" className="btn-primary w-full" disabled={pending}>{pending ? 'Enregistrement…' : 'Enregistrer'}</button>
    </form>
  );
}
