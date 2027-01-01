'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

/** Saisie d'un code d'accès fourni par un employeur ou une collectivité. */
export function CodeForm() {
  const router = useRouter();
  const [state, setState] = useState<{ status: 'idle' | 'sending' | 'ok' | 'error'; msg?: string }>({ status: 'idle' });
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: 'sending' });
    const res = await fetch('/api/codes/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: new FormData(e.currentTarget).get('code') }) }).catch(() => null);
    const body = (await res?.json().catch(() => ({}))) as { ok?: boolean; admin?: boolean; error?: string } | undefined;
    if (res?.ok && body?.ok) {
      setState({ status: 'ok', msg: body.admin ? 'Accès administrateur : toutes les formations sont ouvertes sur cet appareil.' : 'Code activé. Vos formations sont disponibles.' });
      router.refresh();
    } else setState({ status: 'error', msg: body?.error ?? 'Connexion impossible. Réessayez.' });
  }
  return (
    <form onSubmit={submit} className="space-y-3">
      <label className="block">
        <span className="text-sm font-medium">Code d’accès</span>
        <input name="code" required autoComplete="off" spellCheck={false} placeholder="EX : VILLE-2027-AB12"
          className="mt-2 h-11 w-full rounded-md border border-line-strong bg-white px-4 font-mono text-[15px] uppercase focus:border-blue focus:outline-none" />
      </label>
      <button type="submit" className="btn-secondary w-full" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Vérification…' : 'Activer'}</button>
      {state.status === 'ok' && <p role="status" className="text-sm text-ink-2">{state.msg}</p>}
      {state.status === 'error' && <p role="alert" className="text-sm text-red-700">{state.msg}</p>}
    </form>
  );
}
