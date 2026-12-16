import type { Metadata } from 'next';
import { HomeHero, HomeSections } from '@/components/home/Home';
import { LightBackground } from '@/components/crepuscule/LightBackground';

export const metadata: Metadata = { title: 'Accueil, piste Éclipse' };

/** L'accueil d'origine, à l'identique ; seul le fond du héros change. */
export default function EclipsePage() {
  return (
    <>
      <HomeHero dark background={<LightBackground kind="eclipse" />} />
      <HomeSections />
    </>
  );
}
