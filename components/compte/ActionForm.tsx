'use client';

import { useActionState, type ReactNode } from 'react';
import type { OrgState } from '@/app/(site)/compte/organisation/actions';

/** Formulaire branché sur une action serveur, avec message de succès ou d'erreur. */
export function ActionForm({ action, children, submit, done = 'Enregistré.', className = 'space-y-4' }: {
  action: (prev: OrgState, form: FormData) => Promise<OrgState>;
  children: ReactNode;
  submit: string;
  done?: string;
  className?: string;
}) {
  const [state, run, pending] = useActionState<OrgState, FormData>(action, { status: 'idle' });
  return (
    <form action={run} className={className}>
      {children}
      <button type="submit" className="btn-primary" disabled={pending}>{pending ? 'Envoi…' : submit}</button>
      <div role="status" className="text-sm text-ink-2">
        {state.status === 'ok' && (state.link ? (
          <p>Invitation créée. Transmettez ce lien à la personne (valable 14 jours) :<br /><code className="break-all text-ink">{state.link}</code></p>
        ) : done)}
      </div>
      {state.status === 'error' && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
    </form>
  );
}
