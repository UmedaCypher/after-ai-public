import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { HomeHero, HomeSections } from '@/components/home/Home';

export const metadata: Metadata = pageMeta({
  title: `${site.name} · L’IA et l’avenir des métiers`,
  description: site.description,
  path: '/',
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeSections />
    </>
  );
}
