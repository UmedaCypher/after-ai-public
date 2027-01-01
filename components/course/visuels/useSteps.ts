'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/** Temps de lecture confortable d'un texte, en ms. */
export const readingTime = (text: string) => Math.max(2600, 1400 + text.length * 42);

/**
 * Avance pas à pas : démarre quand la figure est à l'écran, s'arrête à la fin (jamais de boucle infinie),
 * se met en pause hors écran et dès que le lecteur prend la main. Aucun départ automatique en mouvement réduit.
 */
export function useSteps(count: number, delay: (i: number) => number, hold?: (i: number) => boolean) {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const touched = useRef(false);
  const last = count - 1;
  const held = hold?.(i) ?? false;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Zone centrale de l'écran plutôt qu'un pourcentage de la figure, qui peut dépasser un écran de téléphone.
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting && !touched.current && !reduced) { touched.current = true; setPlaying(true); }
    }, { rootMargin: '-35% 0px -35% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ms = delay(i);
  useEffect(() => {
    if (!playing || !visible || held) return;
    if (i >= last) { setPlaying(false); return; }
    const t = setTimeout(() => setI(i + 1), ms);
    return () => clearTimeout(t);
  }, [playing, visible, held, i, last, ms]);

  const go = useCallback((n: number) => {
    touched.current = true;
    setPlaying(false);
    setI(Math.min(last, Math.max(0, n)));
  }, [last]);
  const play = useCallback((from?: number) => {
    touched.current = true;
    if (from !== undefined) setI(from);
    setPlaying(true);
  }, []);
  const pause = useCallback(() => { touched.current = true; setPlaying(false); }, []);

  return { ref, i, last, playing: playing && !held, held, go, play, pause };
}
export type Steps = ReturnType<typeof useSteps>;
