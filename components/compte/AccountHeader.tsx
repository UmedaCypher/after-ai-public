import Link from 'next/link';
import { signOut } from '@/app/(site)/compte/actions';

const tabs = [
  { href: '/compte/', label: 'Tableau de bord' },
  { href: '/compte/organisation/', label: 'Organisation' },
  { href: '/compte/mot-de-passe/', label: 'Mot de passe' },
] as const;

/** En-tête sobre de l'espace connecté : pas de héros, seulement le titre, l'adresse et la navigation du compte. */
export function AccountHeader({ title, email, active }: { title: string; email?: string | null; active: (typeof tabs)[number]['href'] }) {
  return (
    <div className="border-b border-line bg-white">
      <div className="wrap flex flex-col gap-5 pt-8 sm:pt-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="label-mono">Mon compte</p>
          <h1 className="t-h3 mt-3 truncate">{title}</h1>
          {email && <p className="mt-1 truncate text-[14px] text-muted">{email}</p>}
        </div>
        <form action={signOut} className="hidden lg:block lg:pb-5">
          <button type="submit" className="text-[14px] text-ink-2 underline underline-offset-2 hover:text-ink">Se déconnecter</button>
        </form>
      </div>
      <nav aria-label="Mon compte" className="wrap mt-6 flex gap-6 overflow-x-auto text-[14px] font-medium">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} aria-current={t.href === active ? 'page' : undefined}
            className={`-mb-px shrink-0 border-b-2 pb-3 ${t.href === active ? 'border-ink text-ink' : 'border-transparent text-ink-2 hover:text-ink'}`}>
            {t.label}
          </Link>
        ))}
        <form action={signOut} className="ml-auto shrink-0 lg:hidden">
          <button type="submit" className="pb-3 text-ink-2 hover:text-ink">Se déconnecter</button>
        </form>
      </nav>
    </div>
  );
}
