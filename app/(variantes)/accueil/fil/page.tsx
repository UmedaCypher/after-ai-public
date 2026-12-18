import type { Metadata } from 'next';
import { HomeSections } from '@/components/home/Home';
import { HeroFil } from '@/components/home/HeroFil';
import { AccentSwitch } from '@/components/home/AccentSwitch';

export const metadata: Metadata = { title: 'Accueil, piste Le fil' };

/**
 * Piste de charte « Le fil » : une couleur d'accent qui tranche (lime par défaut, à comparer)
 * et un héros centré avec un fil où pendent des fiches métier. Le reste de l'accueil est identique,
 * l'accent n'y touche que quelques points (pastilles, chiffres, bouton final).
 */
export default function FilPage() {
  return (
    <div data-accent-root className="piste-fil" style={{ ['--accent' as string]: '#d4ff3f', ['--accent-mark' as string]: '#d4ff3f', ['--accent-line' as string]: '#b9e81c' }}>
      <HeroFil />
      <HomeSections />
      <AccentSwitch />
    </div>
  );
}
