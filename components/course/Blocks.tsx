import Link from 'next/link';
import type { Block } from '@/lib/courses';
import { Inline } from './Inline';
import { CopyPrompt } from './CopyPrompt';
import { AudioBlock, VideoBlock } from './Media';
import { Sort } from './exercises/Sort';
import { Spot } from './exercises/Spot';
import { Rewrite } from './exercises/Rewrite';
import { Scenario } from './exercises/Scenario';
import { Checklist } from './exercises/Checklist';
import { Flow } from './visuels/Flow';
import { Predict } from './visuels/Predict';
import { Build } from './visuels/Build';
import { Views } from './visuels/Views';
import { Anatomy } from './visuels/Anatomy';
import { Timeline } from './visuels/Timeline';
import { Matrix } from './visuels/Matrix';
import { Levels } from './visuels/Levels';
import { Share } from './visuels/Share';
import { Bars } from './visuels/Bars';
import { Sheet } from './visuels/Sheet';
import { Chat } from './visuels/Chat';
import { Vignette } from './visuels/Vignette';
import { Scene } from './visuels/Scene';

const tones = {
  info: { box: 'border-line bg-steel-50', dot: 'bg-ink' },
  tip: { box: 'border-blue-ice bg-blue-soft', dot: 'bg-blue' },
  warn: { box: 'border-[#f1d3cf] bg-[#fdf3f2]', dot: 'bg-[#d93a3a]' },
};

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[1.0625rem] leading-[1.75] text-ink-2">
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'p':
            return <p key={i} className="my-5"><Inline text={b.text} /></p>;
          case 'h':
            return <h2 key={i} className="mb-4 mt-14 text-[1.625rem] leading-tight">{b.text}</h2>;
          case 'list': {
            const Tag = b.ordered ? 'ol' : 'ul';
            return (
              <Tag key={i} className="my-6 space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-4">
                    {b.ordered
                      ? <span className="mt-[3px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[12px] text-white">{j + 1}</span>
                      : <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-steel-300" />}
                    <span><Inline text={it} /></span>
                  </li>
                ))}
              </Tag>
            );
          }
          case 'callout': {
            const t = tones[b.tone];
            return (
              <aside key={i} className={`my-8 rounded-2xl border p-6 ${t.box}`}>
                <p className="flex items-center gap-2.5 text-[15px] font-semibold text-ink"><span className={`h-2 w-2 rounded-full ${t.dot}`} />{b.title}</p>
                <p className="mt-2 text-base"><Inline text={b.text} /></p>
                {b.liens && (
                  <ul className="mt-3 space-y-1.5 text-base">
                    {b.liens.map((l) => <li key={l.href}><Link href={l.href} className="font-medium text-ink underline underline-offset-4">{l.label}</Link></li>)}
                  </ul>
                )}
              </aside>
            );
          }
          case 'prompt':
            return <CopyPrompt key={i} title={b.title} text={b.text} />;
          case 'code':
            return <CopyPrompt key={i} title={b.title} text={b.text} code />;
          case 'image':
            return (
              <figure key={i} className="my-8 overflow-hidden rounded-2xl border border-line bg-white">
                <div className="overflow-x-auto" tabIndex={b.minWidth ? 0 : undefined} role={b.minWidth ? 'region' : undefined} aria-label={b.minWidth ? b.alt : undefined}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" className="block h-auto w-full max-w-none" style={{ minWidth: b.minWidth }} />
                </div>
                <figcaption className="border-t border-line px-5 py-4 text-[15px] text-ink-2"><Inline text={b.caption} /></figcaption>
              </figure>
            );
          case 'table':
            return (
              <figure key={i} className="my-8 overflow-hidden rounded-2xl border border-line bg-white">
                <figcaption className="border-b border-line px-5 py-4 text-[15px] font-semibold text-ink">{b.title}<span className="mt-1 block text-[13px] font-normal text-muted sm:hidden">Faites glisser pour voir toutes les colonnes</span></figcaption>
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={b.title}>
                  <table className="w-full min-w-[34rem] border-collapse text-left text-[14.5px] leading-snug">
                    <thead>
                      <tr className="bg-steel-50 text-ink">{b.head.map((h, j) => <th key={j} scope="col" className="px-5 py-3 align-bottom font-semibold">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r, j) => (
                        <tr key={j} className="border-t border-line align-top">
                          {r.map((c, k) => (k === 0
                            ? <th key={k} scope="row" className="px-5 py-3 font-medium text-ink"><Inline text={c} /></th>
                            : <td key={k} className="px-5 py-3"><Inline text={c} /></td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.note && <p className="border-t border-line px-5 py-3 text-[14px] text-muted"><Inline text={b.note} /></p>}
              </figure>
            );
          case 'compare':
            return (
              <div key={i} className="my-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white p-6">
                  <p className="label-mono">{b.bad.label}</p>
                  <p className="mt-3 text-base text-muted line-through decoration-steel-300">{b.bad.text}</p>
                </div>
                <div className="rounded-2xl border border-blue bg-blue-soft/50 p-6">
                  <p className="font-mono text-[12.5px] text-blue-deep">{b.good.label}</p>
                  <p className="mt-3 text-base text-ink">{b.good.text}</p>
                </div>
              </div>
            );
          case 'cards':
            return (
              <div key={i} className="my-8 grid gap-3 sm:grid-cols-2">
                {b.items.map((c, j) => (
                  <div key={j} className="overflow-hidden rounded-2xl border border-line bg-white p-5">
                    {c.illus && <Vignette name={c.illus} />}
                    <p className="text-base font-semibold tracking-tight text-ink">{c.title}</p>
                    <p className="mt-2 text-[15px] leading-relaxed"><Inline text={c.text} /></p>
                  </div>
                ))}
              </div>
            );
          case 'chat':
            return <Chat key={i} messages={b.messages} />;
          case 'flow':
            return <Flow key={i} {...b} />;
          case 'predict':
            return <Predict key={i} {...b} />;
          case 'build':
            return <Build key={i} {...b} />;
          case 'views':
            return <Views key={i} {...b} />;
          case 'anatomy':
            return <Anatomy key={i} {...b} />;
          case 'timeline':
            return <Timeline key={i} {...b} />;
          case 'matrix':
            return <Matrix key={i} {...b} />;
          case 'levels':
            return <Levels key={i} {...b} />;
          case 'share':
            return <Share key={i} {...b} />;
          case 'bars':
            return <Bars key={i} {...b} />;
          case 'sheet':
            return <Sheet key={i} {...b} />;
          case 'situation':
            return (
              <aside key={i} className="relative my-10 overflow-hidden rounded-2xl border border-line bg-white p-6 sm:p-8">
                {b.scene ? <Scene name={b.scene} /> : <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-blue" />}
                <p className="label-mono">Situation</p>
                <p className="mt-3 text-[15px] font-semibold text-ink">{b.who}</p>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink">{b.text}</p>
              </aside>
            );
          case 'audio':
            return <AudioBlock key={i} {...b} />;
          case 'video':
            return <VideoBlock key={i} {...b} />;
          case 'sort':
            return <Sort key={i} {...b} />;
          case 'spot':
            return <Spot key={i} {...b} />;
          case 'rewrite':
            return <Rewrite key={i} {...b} />;
          case 'scenario':
            return <Scenario key={i} {...b} />;
          case 'checklist':
            return <Checklist key={i} {...b} />;
          case 'keypoints':
            return (
              <div key={i} className="my-10 rounded-2xl bg-night p-6 text-steel-200 sm:p-8">
                <p className="font-mono text-[12.5px] text-steel-300">L&apos;essentiel</p>
                <ul className="mt-4 space-y-3">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-3 text-base">
                      <svg width="16" height="16" viewBox="0 0 16 16" className="mt-1.5 shrink-0 text-[#8fb8ff]" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      <span><Inline text={it} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            );
        }
      })}
    </div>
  );
}
