import type { Metadata } from 'next';
import { HomeHero, HomeSections } from '@/components/home/Home';
import { Beams } from '@/components/crepuscule/Beams';
import { ScrollReveal } from '@/components/crepuscule/ScrollReveal';

export const metadata: Metadata = { title: 'Accueil, piste Faisceaux' };

/** L'accueil d'origine ; le fond du héros change et une transition au défilement mène à la bande des métiers. */
export default function FaisceauxPage() {
  return (
    <>
      <HomeHero dark background={<Beams />} />
      <HomeSections
        avantMetiers={
          <ScrollReveal label="Chaque métier change à sa façon">
            <p className="max-w-4xl text-[clamp(2.25rem,1.5rem+3.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-white">
              Chaque métier change <span className="text-[#9db4e8]">à sa façon.</span>
            </p>
          </ScrollReveal>
        }
      />
    </>
  );
}
