import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';
import { ldJson, ogImage, orgId, websiteId } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icon-512.png', sizes: '512x512', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  manifest: '/manifest.webmanifest',
  openGraph: { type: 'website', locale: 'fr_FR', siteName: site.name, images: [ogImage] },
  twitter: { card: 'summary_large_image' },
  alternates: { types: { 'application/rss+xml': [{ url: '/actualites/rss.xml', title: `Actualités · ${site.name}` }] } },
  // site.indexable (lib/site.ts) ouvre ou ferme l'indexation de tout le site, robots.txt compris.
  robots: site.indexable
    ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } }
    : { index: false, follow: false },
  verification: site.verification,
};

/** Identité de l'Institut pour Google et les moteurs IA : qui publie, sous quel nom, avec quel site. */
const identite = ldJson({
  '@graph': [
    {
      '@type': ['Organization', 'EducationalOrganization'], '@id': orgId, name: site.name, alternateName: 'Institut 1801 (institut1801.fr)',
      url: `${site.url}/`, description: site.description,
      logo: { '@type': 'ImageObject', url: `${site.url}/icon-512.png`, width: 512, height: 512 },
      image: `${site.url}${ogImage.url}`, areaServed: { '@type': 'Country', name: 'France' }, inLanguage: 'fr-FR',
      knowsAbout: ['Intelligence artificielle', 'Avenir du travail', 'Transformation des métiers', 'Reconversion professionnelle', 'Formation à l’IA', 'Automatisation', 'Emploi et IA'],
      ...(site.email ? { email: site.email, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: site.email, availableLanguage: 'French' } } : {}),
      ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
    },
    { '@type': 'WebSite', '@id': websiteId, url: `${site.url}/`, name: site.name, description: site.description, inLanguage: 'fr-FR', publisher: { '@id': orgId } },
  ],
});

export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: identite }} />
        <Header />
        <main id="contenu" className="flex-1 pt-16 lg:pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
