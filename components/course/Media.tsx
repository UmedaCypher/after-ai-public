'use client';

import { useRef, useState } from 'react';
import type { MediaBlock } from '@/lib/courses';

type Audio = Extract<MediaBlock, { t: 'audio' }>;
type Video = Extract<MediaBlock, { t: 'video' }>;

function Transcript({ lines }: { lines?: string[] }) {
  if (!lines?.length) return null;
  return (
    <details className="group mt-4">
      <summary className="cursor-pointer list-none text-[14px] font-medium text-ink-2 hover:text-ink">
        <span className="group-open:hidden">Lire la transcription</span><span className="hidden group-open:inline">Masquer la transcription</span>
      </summary>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-2">{lines.map((l, i) => <p key={i}>{l}</p>)}</div>
    </details>
  );
}

const Synthetic = ({ on }: { on?: boolean }) => on ? <span className="chip">Voix de synthèse</span> : null;

export function AudioBlock({ title, src, duration, transcript, synthetic }: Audio) {
  return (
    <figure className="my-10 rounded-2xl border border-line bg-white p-5 sm:p-6">
      <figcaption className="flex flex-wrap items-center gap-2">
        <span className="label-mono">Écouter</span>
        <span className="text-[15px] font-semibold text-ink">{title}</span>
        {duration && <span className="label">· {duration}</span>}
        <Synthetic on={synthetic} />
      </figcaption>
      <audio controls preload="none" src={src} className="mt-4 w-full">Votre navigateur ne lit pas l’audio.</audio>
      <Transcript lines={transcript} />
    </figure>
  );
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function VideoBlock({ title, src, embed, poster, captions, duration, chapters, transcript, synthetic }: Video) {
  const ref = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(0);
  return (
    <figure className="my-10">
      <div className="overflow-hidden rounded-2xl border border-line bg-ground-dark">
        {embed ? (
          <iframe src={embed} title={title} loading="lazy" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture" allowFullScreen className="aspect-video w-full border-0" />
        ) : (
          <video ref={ref} controls preload="metadata" playsInline poster={poster} className="aspect-video w-full" onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}>
            <source src={src} type="video/mp4" />
            {captions && <track kind="captions" src={captions} srcLang="fr" label="Français" default />}
          </video>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[15px] font-semibold text-ink">{title}</span>
        {duration && <span className="label">· {duration}</span>}
        <Synthetic on={synthetic} />
      </figcaption>
      {chapters && !embed && (
        <ol className="mt-3 flex flex-wrap gap-2" aria-label="Chapitres">
          {chapters.map((c, i) => {
            const active = now >= c.at && (chapters[i + 1]?.at ?? Infinity) > now;
            return (
              <li key={c.at}>
                <button type="button" onClick={() => { if (ref.current) { ref.current.currentTime = c.at; ref.current.play(); } }}
                  className={`rounded-full border px-3 py-1.5 text-[13.5px] transition-colors ${active ? 'border-ink bg-ink text-white' : 'border-line text-ink-2 hover:border-ink'}`}>
                  <span className="font-mono">{fmt(c.at)}</span> {c.label}
                </button>
              </li>
            );
          })}
        </ol>
      )}
      <Transcript lines={transcript} />
    </figure>
  );
}
