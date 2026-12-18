import type { Metadata } from 'next';
import { HomeSections } from '@/components/home/Home';
import { HeroFil } from '@/components/home/HeroFil';

export const metadata: Metadata = { title: 'Accueil, piste Le fil' };

/**
 * Piste de charte « Le fil » : le bleu du site + un accent bleu glacier (choisi par Quentin le 18/12)
 * et un héros centré avec un fil où pendent des fiches métier. Le reste de l'accueil est identique,
 * l'accent n'y touche que quelques points (pastilles, chiffres, bouton final).
 */
export default function FilPage() {
  return (
    <div className="piste-fil" style={{ ['--accent' as string]: '#9eeaff', ['--accent-mark' as string]: '#b4efff', ['--accent-line' as string]: '#39424f' }}>
      <HeroFil />
      <HomeSections />
    </div>
  );
}
