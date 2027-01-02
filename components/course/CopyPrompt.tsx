'use client';

import { useState } from 'react';

export function CopyPrompt({ title, text, code }: { title: string; text: string; code?: boolean }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible : le texte reste sélectionnable */
    }
  }
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-line bg-ground-dark">
      <figcaption className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="font-mono text-[12.5px] text-steel-300">{title}</span>
        <button type="button" onClick={copy} className="inline-flex h-9 items-center gap-2 rounded-full border border-white/15 px-4 text-[13px] font-medium text-white transition-colors hover:border-white/40" aria-live="polite">
          {copied ? 'Copié' : 'Copier'}
        </button>
      </figcaption>
      <pre className={`${code ? 'max-h-[30rem] overflow-auto whitespace-pre' : 'whitespace-pre-wrap'} px-5 py-5 font-mono text-[14px] leading-relaxed text-steel-100`} tabIndex={code ? 0 : undefined}>{text}</pre>
    </figure>
  );
}
