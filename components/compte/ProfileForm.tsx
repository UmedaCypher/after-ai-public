'use client';

import { useActionState } from 'react';
import { updateProfile, type ProfileState } from '@/app/(site)/compte/actions';
import type { Profile } from '@/lib/supabase/types';

const input = 'mt-2 h-11 w-full rounded-md border border-line-strong bg-white px-4 text-[15px] focus:border-blue focus:outline-none';

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, action, pending] = useActionState<ProfileState, FormData>(updateProfile, { status: 'idle' });
  return (
    <form action={action} className="space-y-5">
      <label className="block">
        <span className="text-sm font-medium">Prénom et nom</span>
        <input name="full_name" defaultValue={profile.full_name ?? ''} maxLength={120} autoComplete="name" className={input} />
        <span className="mt-1.5 block text-[13px] text-muted">Affiché sur vos attestations de formation.</span>
      </label>
      <fieldset>
        <legend className="text-sm font-medium">Type de compte</legend>
        <div className="mt-2 flex flex-wrap gap-4 text-[15px]">
          <label className="flex items-center gap-2"><input type="radio" name="account_type" value="particulier" defaultChecked={profile.account_type === 'particulier'} className="accent-[#2154d5]" /> Particulier</label>
          <label className="flex items-center gap-2"><input type="radio" name="account_type" value="pro" defaultChecked={profile.account_type === 'pro'} className="accent-[#2154d5]" /> Organisation</label>
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Organisation <span className="font-normal text-muted">(facultatif)</span></span>
          <input name="organisation" defaultValue={profile.organisation ?? ''} maxLength={160} autoComplete="organization" className={input} />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Fonction <span className="font-normal text-muted">(facultatif)</span></span>
          <input name="job_title" defaultValue={profile.job_title ?? ''} maxLength={120} autoComplete="organization-title" className={input} />
        </label>
      </div>
      <label className="flex gap-2.5 text-[14px] leading-snug text-ink-2">
        <input type="checkbox" name="newsletter" defaultChecked={profile.newsletter} className="mt-0.5 h-4 w-4 shrink-0 accent-[#2154d5]" />
        <span>Recevoir la lettre de l’Institut 1801 par e-mail.</span>
      </label>
      <div className="flex items-center gap-4">
        <button type="submit" className="btn-primary" disabled={pending}>{pending ? 'Enregistrement…' : 'Enregistrer'}</button>
        <p role="status" className="text-sm text-ink-2">{state.status === 'saved' ? 'Enregistré.' : ''}</p>
      </div>
      {state.status === 'error' && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
    </form>
  );
}
