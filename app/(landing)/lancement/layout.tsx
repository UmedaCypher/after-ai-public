import type { Metadata, Viewport } from 'next';
import '../../(site)/globals.css';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: `${site.name} — Le travail change. Préparons l’avenir.`,
  description: `${site.name} accompagne les individus, les entreprises et les territoires face aux transformations du travail liées à l’IA. Inscrivez-vous pour être informé du lancement.`,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: site.name,
    title: site.signature,
    description: site.description,
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' };

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
