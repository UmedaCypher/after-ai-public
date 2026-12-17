import type { Metadata } from 'next';
import '../(site)/globals.css';
import './rapport.css';

/** Versions imprimables (A4) des études : sources des PDF, jamais indexées. */
export const metadata: Metadata = {
  title: 'Rapport · Institut 1801',
  robots: { index: false, follow: false },
};

export default function RapportLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="rapport">{children}</body>
    </html>
  );
}
