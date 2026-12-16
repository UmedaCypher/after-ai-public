import type { Metadata } from 'next';
import { HomeHero, HomeSections } from '@/components/home/Home';
import { Bustes } from '@/components/crepuscule/Bustes';

export const metadata: Metadata = { title: 'Accueil, piste Portraits' };

/** L'accueil d'origine, textes identiques ; la carte laisse place à deux portraits en particules. */
export default function PortraitsPage() {
  return (
    <>
      <HomeHero dark sansCarte background={<Bustes />} />
      <HomeSections />
    </>
  );
}
