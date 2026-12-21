import type { Metadata } from 'next';
import Actualites from '../actualites/page';
import './magazine-preview.css';

export const metadata: Metadata = {
  title: 'Aperçu · Actualités',
  robots: { index: false, follow: false },
  alternates: { canonical: '/actualites/' },
};

// The published magazine owns all queries, ordering, links and forms.
export default function MagazinePreview() {
  return (
    <div className="mag1801">
      <Actualites />
    </div>
  );
}
