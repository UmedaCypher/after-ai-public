import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-page py-28 text-center">
      <p className="font-display text-7xl text-sun">404</p>
      <h1 className="mt-4 text-3xl">Cette page n&apos;existe pas (encore).</h1>
      <p className="mt-3 text-ink-soft">Le site est en construction. Revenez à l&apos;accueil pour trouver votre chemin.</p>
      <Link href="/" className="btn-primary mt-8">Retour à l&apos;accueil</Link>
    </section>
  );
}
