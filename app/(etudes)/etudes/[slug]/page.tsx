import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { etudes, getEtude } from '@/lib/etudes/exemple';
import { Rapport } from '@/components/etude/Rapport';
import { ExportBar } from '@/components/etude/ExportBar';

export const dynamicParams = false;
export const generateStaticParams = () => etudes.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = getEtude((await params).slug);
  return { title: e ? e.titre : 'Étude', robots: { index: false, follow: false } };
}

export default async function EtudePage({ params }: { params: Promise<{ slug: string }> }) {
  const e = getEtude((await params).slug);
  if (!e) notFound();
  return (
    <>
      <ExportBar etude={e} />
      <Rapport etude={e} />
    </>
  );
}
