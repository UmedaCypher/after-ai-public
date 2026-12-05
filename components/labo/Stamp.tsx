import Link from 'next/link';

/** Pastille ronde au texte tournant, posée en travers d'un bloc. */
export function Stamp({ href, text, className = '' }: { href: string; text: string; className?: string }) {
  const t = `${text} · ${text} · `;
  return (
    <Link href={href} aria-label={text} className={`stamp group absolute z-10 flex h-32 w-32 items-center justify-center rounded-full bg-blue text-white shadow-[0_20px_50px_-15px_rgb(47_107_255_/_0.7)] ${className}`}>
      <svg viewBox="0 0 100 100" className="stamp-ring absolute inset-0 h-full w-full" aria-hidden="true">
        <defs><path id="stamp-c" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
        <text fontSize="10.5" fontFamily="var(--font-mono, monospace)" letterSpacing="2.4" fill="currentColor"><textPath href="#stamp-c">{t}</textPath></text>
      </svg>
      <span className="text-2xl transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
    </Link>
  );
}
