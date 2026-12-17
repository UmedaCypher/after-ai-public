'use client';

import { useEffect, useState } from 'react';

/**
 * « Écouter ce module » : lecture à voix haute par la synthèse vocale du navigateur (gratuite, hors ligne).
 * En attendant des narrations enregistrées, chaque module devient écoutable. Masqué si le navigateur n'a pas de voix française.
 */
export function Listen({ text }: { text: string }) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle');

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const pickVoice = () => {
      const fr = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('fr'));
      setVoice(fr.find((v) => /google|natural|premium|enhanced|amélie|thomas/i.test(v.name)) ?? fr[0] ?? null);
    };
    pickVoice();
    speechSynthesis.addEventListener('voiceschanged', pickVoice);
    return () => { speechSynthesis.removeEventListener('voiceschanged', pickVoice); speechSynthesis.cancel(); };
  }, []);

  if (!voice) return null;

  function play() {
    if (state === 'paused') { speechSynthesis.resume(); setState('playing'); return; }
    speechSynthesis.cancel();
    // Découpage en phrases : certains navigateurs coupent les lectures longues.
    const parts = text.match(/[^.!?]+[.!?]+|\S[^.!?]*$/g) ?? [text];
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.trim());
      u.voice = voice; u.lang = voice!.lang; u.rate = 1;
      if (i === parts.length - 1) u.onend = () => setState('idle');
      speechSynthesis.speak(u);
    });
    setState('playing');
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {state !== 'playing'
        ? <button type="button" onClick={play} className="btn-secondary !min-h-10 !px-4 text-[14px]">
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
            {state === 'paused' ? 'Reprendre' : 'Écouter ce module'}
          </button>
        : <button type="button" onClick={() => { speechSynthesis.pause(); setState('paused'); }} className="btn-secondary !min-h-10 !px-4 text-[14px]">
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" /></svg>Pause
          </button>}
      {state !== 'idle' && <button type="button" onClick={() => { speechSynthesis.cancel(); setState('idle'); }} className="text-[14px] text-muted underline-offset-2 hover:underline">Arrêter</button>}
      <span className="label">Voix de synthèse de votre appareil</span>
    </div>
  );
}
