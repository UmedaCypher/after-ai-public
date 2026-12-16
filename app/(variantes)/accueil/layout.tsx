import type { Metadata, Viewport } from 'next';
import './variantes.css';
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

export const viewport: Viewport = { themeColor: '#0c0916', viewportFit: 'cover' };

export default function VariantesLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="theme-crepuscule">
      <body className="flex min-h-screen flex-col bg-sable text-encre">
        {children}
        <Footer />
        <VersionSwitch />
      </body>
    </html>
  );
}
