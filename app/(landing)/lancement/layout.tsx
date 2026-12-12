import type { Metadata, Viewport } from 'next';
import '../../(site)/globals.css';

export const metadata: Metadata = {
  title: "Institut 1801 · La plateforme pour s'adapter à l'IA arrive",
  description: "Diagnostic métier, formations et accompagnement pour traverser la transition vers l'IA. Inscrivez-vous pour être prévenu de l'ouverture.",
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Institut 1801',
    title: "La plateforme pour s'adapter à l'IA arrive",
    description: "Diagnostic métier, formations et accompagnement. Soyez prévenu de l'ouverture.",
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
