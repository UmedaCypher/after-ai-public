'use client';

import { useCallback, useEffect, useState } from 'react';

/** Étapes cochées, gardées dans le navigateur seulement : { [tutoriel]: [numéros d'étape] }. Aucun compte, rien d'envoyé. */
const KEY = 'afterai:tutoriels';
const EVENT = 'afterai:tutoriels';

function readAll(): Record<string, number[]> {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

export function useEtapes(slug: string) {
  const [done, setDone] = useState<number[]>([]);

  useEffect(() => {
    const sync = () => {
      const mine = readAll()[slug];
      setDone(Array.isArray(mine) ? mine : []);
    };
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [slug]);

  const toggle = useCallback((n: number) => {
    const all = readAll();
    const mine = Array.isArray(all[slug]) ? all[slug] : [];
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...all, [slug]: mine.includes(n) ? mine.filter((x) => x !== n) : [...mine, n] }));
    } catch {
      /* stockage indisponible (navigation privée) : la case reste vide */
    }
    window.dispatchEvent(new Event(EVENT));
  }, [slug]);

  return { done, toggle };
}
