import type { Metadata } from 'next';
import { HomeHero, HomeSections } from '@/components/home/Home';
import { Glyphs } from '@/components/crepuscule/Glyphs';

export const metadata: Metadata = { title: 'Accueil, piste Caractères' };

/** L'accueil d'origine, à l'identique ; seul le fond du héros change. */
export default function CaracteresPage() {
  return (
    <>
      <HomeHero dark sansCarte background={<Glyphs />} />
      <HomeSections />
    </>
  );
}
