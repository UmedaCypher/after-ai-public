import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.title}`, template: `%s — ${site.name}` },
  description: site.description,
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', locale: 'fr_FR', siteName: site.name },
  // Pas d'indexation tant que le lancement public n'est pas décidé (voir site.indexable).
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main id="contenu" className="flex-1 pt-16 lg:pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
