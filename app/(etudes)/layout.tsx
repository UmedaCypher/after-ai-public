import type { Metadata, Viewport } from 'next';
import './etudes.css';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Études · ${site.name}`, template: `%s · ${site.name}` },
  icons: { icon: '/favicon.svg' },
  // Études des clients : jamais indexées.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

/** Gabarit nu (sans en-tête ni pied du site) : la page est le document. */
export default function EtudesLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="etude-body">{children}</body>
    </html>
  );
}
