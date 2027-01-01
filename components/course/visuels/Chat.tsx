'use client';
import { nb } from '../typo';
import type { CSSProperties } from 'react';
import { useArm } from './useArm';

type Message = { role: 'user' | 'ai'; text: string; mark?: string[] };

function Marked({ text, mark }: Message) {
  if (!mark?.length) return <>{nb(text)}</>;
  const esc = mark.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return <>{text.split(new RegExp(`(${esc})`)).map((s, i) => (mark.includes(s) ? <mark key={i}>{nb(s)}</mark> : nb(s)))}</>;
}

/** Conversation : les messages arrivent l'un après l'autre, et ce que la relance a changé est surligné. */
export function Chat({ messages }: { messages: Message[] }) {
  const [ref, arm] = useArm<HTMLDivElement>(0.3);
  return (
    <div ref={ref} data-arm={arm} className="vz-chat my-8 space-y-3 rounded-2xl border border-line bg-steel-50 p-5 sm:p-6">
      <p className="label-mono">Exemple de conversation</p>
      {messages.map((m, j) => (
        <div key={j} style={{ '--d': `${j * 0.9}s` } as CSSProperties} className={`v-in flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
          <p className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${m.role === 'user' ? 'rounded-br-md bg-ink text-white' : 'rounded-bl-md border border-line bg-white text-ink'}`}>
            <Marked {...m} />
          </p>
        </div>
      ))}
    </div>
  );
}
