'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/supabase/server';

export type ProfileState = { status: 'idle' | 'saved' | 'error'; error?: string };

const text = (v: FormDataEntryValue | null, max: number) => {
  const s = String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max);
  return s || null;
};

export async function updateProfile(_prev: ProfileState, form: FormData): Promise<ProfileState> {
  const { supabase, user } = await currentUser();
  if (!supabase || !user) return { status: 'error', error: 'Votre session a expiré. Reconnectez-vous.' };

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: text(form.get('full_name'), 120),
      account_type: form.get('account_type') === 'pro' ? 'pro' : 'particulier',
      organisation: text(form.get('organisation'), 160),
      job_title: text(form.get('job_title'), 120),
      newsletter: form.get('newsletter') === 'on',
    })
    .eq('id', user.id);

  if (error) {
    console.error('compte: mise à jour du profil impossible', error.code);
    return { status: 'error', error: 'Vos informations n’ont pas pu être enregistrées. Réessayez.' };
  }
  revalidatePath('/compte/');
  return { status: 'saved' };
}

export async function signOut() {
  const { supabase } = await currentUser();
  await supabase?.auth.signOut();
  redirect('/');
}

export async function deleteDiagnostic(form: FormData) {
  const { supabase, user } = await currentUser();
  if (!supabase || !user) return;
  await supabase.from('diagnostic_results').delete().eq('id', String(form.get('id') ?? '')).eq('user_id', user.id);
  revalidatePath('/compte/');
}
