'use client';

import { useCallback, useEffect, useState } from 'react';

/**
 * Progression dans un parcours.
 * Toujours gardée dans le navigateur ; recopiée dans le compte quand la personne est connectée
 * (route /api/progression/). À la première visite connectée, ce qui avait été fait sans compte
 * est repris dans le compte, et ce qui est dans le compte revient dans le navigateur.
 */
const key = (course: string) => `afterai:progress:${course}`;
/** Modules validés, toutes formations confondues : un module partagé validé une fois compte partout. */
const GLOBAL = 'afterai:modules';
const EVENT = 'afterai:progress';
const API = '/api/progression/';

function parse(k: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(k) ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function read(course: string): string[] {
  return Array.from(new Set([...parse(key(course)), ...parse(GLOBAL)]));
}

function write(course: string, modules: string[]) {
  localStorage.setItem(key(course), JSON.stringify(Array.from(new Set([...parse(key(course)), ...modules]))));
  localStorage.setItem(GLOBAL, JSON.stringify(Array.from(new Set([...parse(GLOBAL), ...modules]))));
  window.dispatchEvent(new Event(EVENT));
}

// Une seule synchronisation par parcours et par page, même si plusieurs composants utilisent le hook.
const syncs = new Map<string, Promise<void>>();

async function syncWithAccount(course: string) {
  const res = await fetch(`${API}?cours=${encodeURIComponent(course)}`, { credentials: 'same-origin' });
  if (!res.ok) return;
  const remote = (await res.json()) as { connected?: boolean; done?: string[] };
  if (!remote.connected) return;
  const local = read(course);
  const missing = local.filter((m) => !remote.done?.includes(m));
  if (missing.length) {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cours: course, modules: missing.map((module) => ({ module })) }),
    });
  }
  const merged = Array.from(new Set([...local, ...(remote.done ?? [])]));
  if (merged.length !== local.length) write(course, merged);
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
    if (!syncs.has(course)) syncs.set(course, syncWithAccount(course).catch(() => {}));
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [course]);

  const markDone = useCallback((module: string, score?: number) => {
    write(course, [module]);
    // Sans compte, la route répond { connected: false } et rien n'est enregistré côté serveur.
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cours: course, modules: [{ module, score }] }),
    }).catch(() => {});
  }, [course]);

  const reset = useCallback(() => {
    // Les modules validés dans ce parcours sont oubliés ; ceux validés ailleurs restent acquis.
    const mine = new Set(parse(key(course)));
    localStorage.setItem(GLOBAL, JSON.stringify(parse(GLOBAL).filter((m) => !mine.has(m))));
    localStorage.removeItem(key(course));
    window.dispatchEvent(new Event(EVENT));
    fetch(`${API}?cours=${encodeURIComponent(course)}`, { method: 'DELETE' }).catch(() => {});
  }, [course]);

  return { done, ready, markDone, reset };
}
