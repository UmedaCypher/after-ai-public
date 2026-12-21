'use client';
import { useState, type ReactNode } from 'react';

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
type Entry = { slug: string; words: string; topic: string; card: ReactNode };
export function Fil({ items, topics }: { items: Entry[]; topics: { slug: string; label: string }[] }) {
  const [query, search] = useState('');
  const [topic, select] = useState('');
  const terms = normalize(query).split(' ');
  const matches = items.filter(
    (item) => (!topic || item.topic === topic) && terms.every((word) => normalize(item.words).includes(word)),
  );
  return (
    <>
      <div className="i-tools">
        <label>
          <span className="sr-only">Rechercher dans les articles</span>
          <input
            type="search"
            placeholder="Rechercher un sujet, un métier…"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <select aria-label="Rubrique" value={topic} onChange={(e) => select(e.target.value)}>
          <option value="">Toutes les rubriques</option>
          {topics.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.label}
            </option>
          ))}
        </select>
        <span role="status">
          {matches.length} article{matches.length === 1 ? '' : 's'}
        </span>
      </div>
      <div className="i-log">
        {matches.map((item) => (
          <div key={item.slug}>{item.card}</div>
        ))}
      </div>
      {!matches.length && (
        <button
          className="i-clear"
          onClick={() => {
            search('');
            select('');
          }}
        >
          Aucun résultat · Effacer les filtres
        </button>
      )}
    </>
  );
}
