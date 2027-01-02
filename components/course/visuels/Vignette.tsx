'use client';
import type { CSSProperties, ReactNode } from 'react';
import type { VignetteName } from '@/lib/courses';
import { useArm } from './useArm';

const B = '#2154d5', V = '#6528cd', L = '#b9c9ec', F = '#eef4ff';
const d = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;

/** Trait de texte qui s'écrit. */
const Ln = ({ x, y, w, c = L, t = 0, h = 5 }: { x: number; y: number; w: number; c?: string; t?: number; h?: number }) =>
  <rect className="v-grow" style={d(t)} x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
const Page = ({ x, y = 12, w = 72, h = 88, children }: { x: number; y?: number; w?: number; h?: number; children?: ReactNode }) =>
  <g><rect x={x} y={y} width={w} height={h} rx="8" fill="#fff" stroke={B} strokeWidth="1.5" />{children}</g>;
const Draw = ({ p, c = B, t = 0, w = 2 }: { p: string; c?: string; t?: number; w?: number }) =>
  <path className="v-draw" style={d(t)} d={p} pathLength={1} stroke={c} strokeWidth={w} />;

/** Chaque dessin montre ce que fait l'idée, pas un symbole. Cadre 240 × 112, image finale lisible sans animation. */
const art: Record<VignetteName, ReactNode> = {
  // Des notes éparses deviennent une page
  rediger: <>
    {[[18, 24, 34], [34, 48, 26], [14, 72, 38]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height="12" rx="6" fill={F} stroke={L} />)}
    <Draw p="M84 56H118" t={0.2} /><Draw p="M111 50l7 6-7 6" t={0.5} />
    <Page x={138} w={84}>{[56, 60, 52, 60, 34].map((w, i) => <Ln key={i} x={150} y={26 + i * 14} w={w} c={i ? L : B} t={0.6 + i * 0.16} />)}</Page>
  </>,
  // Dix lignes, trois restent
  resumer: <>
    <Page x={24} w={80}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x="34" y={21 + i * 8.400} width={i % 3 === 2 ? 40 : 60} height="4" rx="2" fill={[1, 4, 7].includes(i) ? B : L} />)}</Page>
    {[1, 4, 7].map((n, i) => <Draw key={n} p={`M100 ${23 + n * 8.400}C132 ${23 + n * 8.400} 122 ${42 + i * 15} 150 ${42 + i * 15}`} t={0.2 + i * 0.2} w={1.5} />)}
    <Page x={142} y={28} w={76} h={56}>{[0, 1, 2].map((i) => <Ln key={i} x={154} y={39.500 + i * 15} w={[52, 44, 50][i]} c={B} t={0.7 + i * 0.2} />)}</Page>
  </>,
  // Même idée, trait redressé
  reformuler: <>
    <path d="M20 34c14-20 22 18 36 0s22 18 36 0 22 18 36 0 22 18 36 0 22 18 36 0h20" stroke={L} strokeWidth="5" />
    <Draw p="M120 50v18" t={0.2} /><Draw p="M114 62l6 7 6-7" t={0.5} />
    <Draw p="M20 88H220" t={0.7} w={5} />
  </>,
  traduire: <>
    <path d="M18 16H112a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H42L28 66V54H18a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z" fill="#fff" stroke={B} strokeWidth="1.5" />
    <text x="65" y="41" textAnchor="middle">Bonjour</text>
    <g className="v-in" style={d(0.7)}><path d="M128 48H222a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-10v12L198 86H128a8 8 0 0 1-8-8V56a8 8 0 0 1 8-8z" fill={B} /><text x="175" y="73" textAnchor="middle" fill="#fff">Hello</text></g>
  </>,
  // Un point de départ, plusieurs pistes
  idees: <>
    {[16, 42, 70, 96].map((y, i) => <g key={y}><Draw p={`M44 56C96 56 92 ${y} 142 ${y}`} t={0.15 * i} c={i === 2 ? V : B} w={i === 2 ? 2.500 : 1.500} /><g className="v-in" style={d(0.5 + 0.15 * i)}><rect x="146" y={y - 8} width={[62, 46, 72, 54][i]} height="16" rx="8" fill={i === 2 ? V : F} stroke={i === 2 ? V : L} /></g></g>)}
    <circle cx="36" cy="56" r="11" fill={B} />
  </>,
  // Un nœud qui se dénoue
  expliquer: <>
    <Draw p="M14 56C30 56 34 20 58 24S92 84 62 88 32 44 66 34 112 66 88 76 48 60 76 50 120 56 134 56H226" t={0} w={2.500} />
    {[156, 184, 212].map((x, i) => <g key={x} className="v-in" style={d(0.9 + i * 0.15)}><circle cx={x} cy="56" r="7" fill="#fff" stroke={B} strokeWidth="2" /></g>)}
  </>,
  // Trois références solides, une qui n'existe pas
  invente: <>
    {[0, 1, 2, 3].map((i) => i === 2
      ? <g key={i} className="v-in" style={d(0.6)}><rect x="74" y={10 + i * 24} width="146" height="18" rx="6" fill="none" stroke={V} strokeWidth="1.6" strokeDasharray="4 4" /><path d={`M86 ${19 + i * 24}h86`} stroke={V} strokeWidth="4" strokeDasharray="2 7" /></g>
      : <g key={i}><rect x="74" y={10 + i * 24} width="146" height="18" rx="6" fill="#fff" stroke={L} /><path d={`M86 ${19 + i * 24}h${[104, 78, 0, 92][i]}`} stroke={L} strokeWidth="4" /><Draw p={`M44 ${19 + i * 24}H70`} t={0.1 + i * 0.1} w={1.5} /><circle cx="38" cy={19 + i * 24} r="6" fill={B} /></g>)}
    <circle className="v-in" style={d(0.6)} cx="38" cy="67" r="6" fill="none" stroke={V} strokeWidth="1.6" strokeDasharray="3 3" />
  </>,
  // Ce que le modèle a lu s'arrête à une date
  date: <>
    <Draw p="M16 66H144" w={5} /><path d="M152 66H226" stroke={L} strokeWidth="5" strokeDasharray="1 10" />
    {[36, 68, 100, 132].map((x, i) => <Ln key={x} x={x - 9} y={46 - (i % 2) * 8} w={18} t={0.2 + i * 0.12} />)}
    <path d="M148 26V86" stroke={V} strokeWidth="2" /><text x="148" y="104" textAnchor="middle" className="v-small">Fin de l’entraînement</text>
    <g className="v-in" style={d(0.8)}><circle cx="194" cy="38" r="13" fill="#fff" stroke={V} strokeWidth="1.6" /><text x="194" y="44" textAnchor="middle" fill={V}>?</text></g>
  </>,
  // Le faisceau n'éclaire que ce qu'on lui a dit
  contexte: <>
    {Array.from({ length: 24 }, (_, i) => { const x = 22 + (i % 8) * 28, y = 22 + Math.floor(i / 8) * 34, on = Math.hypot(x - 92, y - 56) < 48; return <rect key={i} x={x - 8} y={y - 7} width="16" height="14" rx="4" fill={on ? B : '#fff'} stroke={on ? B : L} />; })}
    <g className="v-in" style={d(0.2)}><circle cx="92" cy="56" r="49" fill={B} fillOpacity=".08" stroke={B} strokeWidth="1.5" /></g>
  </>,
  // L'IA mène au carrefour, la personne choisit
  jugement: <>
    <path d="M14 56H108C146 56 138 26 176 26H224M108 56C146 56 138 86 176 86H224" stroke={L} strokeWidth="5" />
    <Draw p="M14 56H84" w={5} /><Draw p="M116 56C146 56 138 26 176 26H224" t={0.8} c={V} w={5} />
    <circle cx="104" cy="56" r="19" fill="#fff" stroke={V} strokeWidth="1.8" /><circle cx="104" cy="50" r="5" fill={V} /><path d="M94 65c2-8 18-8 20 0" fill={V} />
  </>,
  modele: <>
    {[[40, [28, 56, 84]], [100, [18, 43, 69, 94]], [160, [28, 56, 84]]].flatMap(([x, ys], c, all) => c === 2 ? [] : (ys as number[]).flatMap((y, i) => (all[c + 1][1] as number[]).map((y2, j) => <Draw key={`${c}${i}${j}`} p={`M${x} ${y}L${all[c + 1][0]} ${y2}`} c={(i + j) % 3 ? L : B} t={c * 0.3} w={1.2} />)))}
    <Draw p="M160 56H212" t={0.7} />
    {[[40, 28], [40, 56], [40, 84], [100, 18], [100, 43], [100, 69], [100, 94], [160, 28], [160, 56], [160, 84]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill="#fff" stroke={B} strokeWidth="1.8" />)}
    <circle cx="214" cy="56" r="9" fill={V} />
  </>,
  assistant: <>
    <rect x="44" y="10" width="152" height="92" rx="10" fill="#fff" stroke={B} strokeWidth="1.5" /><path d="M44 28H196" stroke={L} /><circle cx="56" cy="19" r="2.500" fill={L} /><circle cx="65" cy="19" r="2.500" fill={L} />
    <g className="v-in" style={d(0.2)}><rect x="118" y="37" width="66" height="18" rx="9" fill={B} /></g>
    <g className="v-in" style={d(0.7)}><rect x="56" y="63" width="96" height="28" rx="9" fill={F} stroke={L} /></g><Ln x={66} y={70} w={74} t={0.9} /><Ln x={66} y={80} w={50} t={1.1} />
  </>,
  prompt: <>
    <rect x="18" y="34" width="204" height="44" rx="22" fill="#fff" stroke={B} strokeWidth="1.5" />
    <Ln x={38} y={53} w={52} c={B} h={6} t={0.2} /><Ln x={96} y={53} w={34} c={B} h={6} t={0.5} /><Ln x={136} y={53} w={22} c={B} h={6} t={0.8} />
    <circle cx="200" cy="56" r="14" fill={B} /><path d="M200 63V50M194 55.500l6-6 6 6" stroke="#fff" strokeWidth="2" />
  </>,
};

export function Vignette({ name }: { name: VignetteName }) {
  const [ref, arm] = useArm<SVGSVGElement>();
  return (
    <svg ref={ref} data-arm={arm} className="vz-vignette" viewBox="0 0 240 112" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {art[name]}
    </svg>
  );
}
