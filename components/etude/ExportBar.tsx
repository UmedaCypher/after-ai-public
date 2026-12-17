'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Etude } from '@/lib/etudes/types';
import { telechargerPptx } from '@/lib/etudes/pptx';

/** Barre d'export, masquée à l'impression. PDF : impression du navigateur au format A4 (V1). */
export function ExportBar({ etude }: { etude: Etude }) {
  const [etat, setEtat] = useState<'idle' | 'busy' | 'error'>('idle');

  const pptx = async () => {
    setEtat('busy');
    try { await telechargerPptx(etude); setEtat('idle'); } catch (err) { console.error(err); setEtat('error'); }
  };

  return (
    <div className="etude-bar sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/territoires/" className="text-[14px] text-muted hover:text-ink">← Territoires</Link>
        <div className="flex flex-wrap items-center gap-2">
          {etat === 'error' && <span className="text-[13px] text-red-600">Le diaporama n’a pas pu être généré.</span>}
          <button type="button" onClick={() => window.print()} className="btn-secondary">Télécharger le PDF</button>
          <button type="button" onClick={pptx} disabled={etat === 'busy'} className="btn-primary">{etat === 'busy' ? 'Préparation…' : 'Télécharger le diaporama'}</button>
        </div>
      </div>
    </div>
  );
}
