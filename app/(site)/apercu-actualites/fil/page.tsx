import type { Metadata } from 'next';
import { Magazine } from '../Magazine';

export const metadata: Metadata = {
  title: 'Actualités · Le Fil',
  robots: { index: false, follow: false },
  alternates: { canonical: '/actualites/' },
};

export default function Preview() {
  return <Magazine edition="fil" />;
}
