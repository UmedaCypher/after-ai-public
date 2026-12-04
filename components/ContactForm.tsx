'use client';

import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

const sujets = [
  ['entreprise', 'Je suis une entreprise'],
  ['reconversion', 'Je souhaite me reconvertir'],
  ['academie', "L'Académie After ai"],
  ['abonnement', "L'abonnement After ai+"],
  ['newsletter', "M'inscrire à la lettre"],
  ['organisme', 'Je suis un organisme de formation'],
  ['partenariat', 'Partenariat'],
  ['autre', 'Autre'],
];

export function ContactForm() {
  const [sujet, setSujet] = useState('entreprise');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  // Lecture des paramètres côté client pour garder la page statique.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const s = p.get('sujet'); const e = p.get('email');
    if (s && sujets.some(([v]) => v === s)) setSujet(s);
    if (e) { setEmail(e); setSujet('newsletter'); }
  }, []);

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="card grid gap-5 !p-6 sm:!p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm"><span className="font-semibold">Nom</span>
          <input name="nom" required autoComplete="name" className="field" /></label>
        <label className="text-sm"><span className="font-semibold">E-mail</span>
          <input name="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" /></label>
      </div>
      <label className="text-sm"><span className="font-semibold">Sujet</span>
        <select name="sujet" value={sujet} onChange={(e) => setSujet(e.target.value)} className="field">
          {sujets.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select></label>
      <label className="text-sm"><span className="font-semibold">Message</span>
        <textarea name="message" rows={6} required className="field" /></label>
      <button type="submit" className="btn-primary justify-self-start">Envoyer</button>
      {sent && (
        <p className="rounded-xl bg-steel-100 px-4 py-3 text-sm text-ink" role="status">
          Merci ! Le formulaire n&apos;est pas encore relié : écrivez-nous directement à {site.email} en attendant.
        </p>
      )}
    </form>
  );
}
