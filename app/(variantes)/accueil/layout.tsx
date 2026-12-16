import type { Metadata, Viewport } from 'next';
import './variantes.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { VersionSwitch } from '@/components/crepuscule/Chrome';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Pistes d'accueil`, template: `%s · ${site.name}` },
  icons: { icon: '/favicon.svg' },
  // Pistes de travail : jamais indexées.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' };

/** Même gabarit que le site ; seules les couleurs d'accent et le fond du héros changent. */
export default function VariantesLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="theme-crepuscule">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main id="contenu" className="flex-1 pt-16 lg:pt-[72px]">{children}</main>
        <Footer />
        <VersionSwitch />
      </body>
    </html>
  );
}
