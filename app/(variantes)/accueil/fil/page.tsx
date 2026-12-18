import type { Metadata } from 'next';
import { HomeSections } from '@/components/home/Home';
import { HeroFil } from '@/components/home/HeroFil';

export const metadata: Metadata = { title: 'Accueil, piste Le fil' };

/**
 * Piste de charte « Le fil » : une palette violet + ambre (essai du 18/12, après le lime)
 * et un héros centré avec un fil où pendent des fiches métier. Le reste de l'accueil est identique,
 * l'accent n'y touche que quelques points (pastilles, chiffres, bouton final).
 */
export default function FilPage() {
  return (
    <div className="piste-fil" style={{ ['--accent' as string]: '#ffb21a', ['--accent-mark' as string]: '#ffc94d', ['--accent-line' as string]: '#f5a300' }}>
      <HeroFil />
      <HomeSections />
    </div>
  );
}
