import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap py-28 text-center">
      <p className="font-mono text-7xl text-blue">404</p>
      <h1 className="mt-4 text-3xl">Cette page n&apos;existe pas (encore).</h1>
      <p className="mt-3 text-ink-2">Le site est en construction. Revenez à l&apos;accueil pour trouver votre chemin.</p>
      <Link href="/" className="btn-primary mt-8">Retour à l&apos;accueil</Link>
    </section>
  );
}
