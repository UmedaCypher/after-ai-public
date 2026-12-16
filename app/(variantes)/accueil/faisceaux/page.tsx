import type { Metadata } from 'next';
import { HomeHero, HomeSections } from '@/components/home/Home';
import { Beams } from '@/components/crepuscule/Beams';

export const metadata: Metadata = { title: 'Accueil, piste Faisceaux' };

/** L'accueil d'origine, à l'identique ; seul le fond du héros change. */
export default function FaisceauxPage() {
  return (
    <>
      <HomeHero dark background={<Beams />} />
      <HomeSections />
    </>
  );
}
