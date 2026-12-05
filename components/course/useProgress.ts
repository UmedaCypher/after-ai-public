'use client';

import { useCallback, useEffect, useState } from 'react';

// Progression gardée dans le navigateur en attendant les comptes utilisateurs.
const key = (course: string) => `afterai:progress:${course}`;
const EVENT = 'afterai:progress';

function read(course: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(key(course)) ?? '[]');
  } catch {
    return [];
  }
}

export function useProgress(course: string) {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setDone(read(course));
    sync();
    setReady(true);
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [course]);

  const markDone = useCallback((module: string) => {
    const next = Array.from(new Set([...read(course), module]));
    localStorage.setItem(key(course), JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, [course]);

  const reset = useCallback(() => {
    localStorage.removeItem(key(course));
    window.dispatchEvent(new Event(EVENT));
  }, [course]);

  return { done, ready, markDone, reset };
}
