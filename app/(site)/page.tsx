import { HomeMotion } from '@/components/home/HomeMotion';
import '@/components/home/home.css';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { HomeSections } from '@/components/home/Home';
import { HeroFil } from '@/components/home/HeroFil';

export const metadata: Metadata = pageMeta({
  title: `${site.name} · L’IA et l’avenir des métiers`,
  description: site.description,
  path: '/',
  absoluteTitle: true,
});

export default function Home() {
  return (
    <HomeMotion>
      <div className="accueil">
        <HeroFil />
        <HomeSections />
      </div>
    </HomeMotion>
  );
}
