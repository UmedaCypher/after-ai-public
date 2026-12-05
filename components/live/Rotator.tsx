'use client';
import { useEffect, useState } from 'react';

/** Mot qui change en glissant, dans un titre. */
export function Rotator({ words, interval = 2200 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="rotator relative inline-grid overflow-hidden align-bottom text-blue">
      <span className="sr-only">{words[0]}</span>
      {words.map((w, n) => (
        <span key={w} aria-hidden="true" className={`rotator-word col-start-1 row-start-1 whitespace-nowrap ${n === i ? 'is-on' : n === (i - 1 + words.length) % words.length ? 'is-off' : ''}`}>{w}</span>
      ))}
    </span>
  );
}
