import type { Metadata } from 'next';
import { HomeHero, HomeSections } from '@/components/home/Home';
import { LightBackground } from '@/components/crepuscule/LightBackground';

export const metadata: Metadata = { title: 'Accueil, piste Horizon solaire' };

/** L'accueil d'origine, à l'identique ; seul le fond du héros change. */
export default function HorizonPage() {
  return (
    <>
      <HomeHero dark background={<LightBackground kind="horizon" />} />
      <HomeSections />
    </>
  );
}
