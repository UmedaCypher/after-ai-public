'use client';
import type { CSSProperties, ReactNode } from 'react';
import type { SceneName } from '@/lib/courses';
import { useArm } from './useArm';

const B = '#2154d5', V = '#6528cd', L = '#b9c9ec', F = '#eef4ff';
const d = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;
const Cursor = () => <path d="M0 0l20 11.500-8.500 2.600L7.600 22z" fill="#091734" stroke="#fff" strokeWidth="1.6" />;

/** La situation vue par l'écran de la personne. Cadre 480 × 200, image finale lisible sans animation. */
const art: Record<SceneName, ReactNode> = {
  // Karim recopie, la pile ne baisse pas
  formulaires: <>
    {[5, 4, 3, 2, 1].map((i) => <rect key={i} x={36 + i * 5} y={34 - i * 5} width="118" height="132" rx="10" fill="#fff" stroke={L} />)}
    <rect x="36" y="34" width="118" height="132" rx="10" fill="#fff" stroke={B} strokeWidth="1.8" />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x="50" y={50 + i * 27} width="34" height="5" rx="2.500" fill={L} /><rect x="50" y={59 + i * 27} width="90" height="11" rx="4" fill={F} stroke={L} /></g>)}
    <text x="95" y="189" textAnchor="middle">300 inscriptions</text>
    <rect x="236" y="22" width="216" height="144" rx="10" fill="#fff" stroke={B} strokeWidth="1.8" /><path d="M236 46H452M308 22V166M384 22V166" stroke={L} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}>
      <path d={`M236 ${70 + i * 24}H452`} stroke={L} />
      {[246, 318, 394].map((x, c) => <rect key={x} className="v-grow" style={d(0.5 + i * 0.7 + c * 0.16)} x={x} y={55 + i * 24} width={[44, 52, 40][c] - (i % 2) * 8} height="6" rx="3" fill={i === 4 ? V : B} />)}
      <circle className="v-hop" style={d(0.15 + i * 0.7)} cx="236" cy={58 + i * 24} r="6" fill={B} />
    </g>)}
    <text x="344" y="189" textAnchor="middle">à recopier une par une</text>
  </>,
  // L'agent d'Hélène arrive sur le bouton de paiement
  'agent-paiement': <>
    <rect x="70" y="10" width="340" height="180" rx="14" fill="#fff" stroke={B} strokeWidth="1.8" /><path d="M70 38H410" stroke={L} />
    {[88, 102, 116].map((x) => <circle key={x} cx={x} cy="24" r="4" fill={L} />)}<rect x="140" y="17" width="200" height="14" rx="7" fill={F} />
    <text x="92" y="66" className="v-strong">Lyon – Paris</text><text x="388" y="66" textAnchor="end">89 €</text>
    <path d="M92 80H388" stroke={L} />
    <g className="v-in" style={d(1)}><rect x="92" y="92" width="18" height="18" rx="5" fill={V} /><path d="M96.500 101l3.500 3.500 6-7" stroke="#fff" strokeWidth="2" /></g>
    <text x="120" y="107">Option premium</text><text x="388" y="107" textAnchor="end" fill={V}>+ 45 €</text>
    <rect x="248" y="134" width="140" height="38" rx="19" fill={B} /><text x="318" y="159" textAnchor="middle" fill="#fff" className="v-strong">Payer 134 €</text>
    <path className="v-in" style={d(0.1)} d="M108 116C132 178 236 196 318 168" stroke={V} strokeWidth="1.600" strokeDasharray="2 6" />
    <g transform="translate(330 162)"><g className="v-cursor"><Cursor /></g></g>
  </>,
  // La note de Nadia cite une étude que personne ne trouve
  'source-introuvable': <>
    <rect x="40" y="14" width="168" height="172" rx="12" fill="#fff" stroke={B} strokeWidth="1.8" /><text x="58" y="42" className="v-strong">Note aux élus</text>
    {[130, 118, 132, 92].map((w, i) => <rect key={i} x="58" y={58 + i * 16} width={w} height="6" rx="3" fill={L} />)}
    <rect x="58" y="124" width="76" height="6" rx="3" fill={B} /><rect x="140" y="116" width="22" height="20" rx="6" fill={B} /><text x="151" y="131" textAnchor="middle" fill="#fff" className="v-small">1</text>
    {[120, 84].map((w, i) => <rect key={i} x="58" y={146 + i * 16} width={w} height="6" rx="3" fill={L} />)}
    <path className="v-draw" style={d(0.4)} pathLength={1} d="M164 126C232 126 214 90 274 90" stroke={V} strokeWidth="2" />
    <g className="v-in" style={d(1.1)}><rect x="278" y="34" width="162" height="114" rx="12" fill="#fff" fillOpacity=".6" stroke={V} strokeWidth="1.8" strokeDasharray="5 6" />
      <circle cx="353" cy="76" r="16" stroke={V} strokeWidth="2.500" /><path d="M365 88l13 13" stroke={V} strokeWidth="3.500" /><text x="359" y="130" textAnchor="middle" fill={V} className="v-strong">Étude introuvable</text></g>
  </>,
  // Une erreur dans le modèle d'annonce de Thomas, quarante annonces fausses
  'erreur-multipliee': <>
    <rect x="30" y="26" width="120" height="134" rx="10" fill="#fff" stroke={B} strokeWidth="1.8" /><rect x="42" y="38" width="96" height="48" rx="6" fill={F} stroke={L} />
    <path d="M70 80V62l20-13 20 13v18z" fill="#fff" stroke={B} strokeWidth="1.8" />
    <rect x="42" y="98" width="88" height="6" rx="3" fill={L} /><rect x="42" y="113" width="70" height="8" rx="4" fill={V} /><rect x="42" y="130" width="92" height="6" rx="3" fill={L} /><rect x="42" y="143" width="56" height="6" rx="3" fill={L} />
    <text x="90" y="188" textAnchor="middle" fill={V}>1 erreur</text>
    <path className="v-draw" style={d(0.2)} pathLength={1} d="M164 93H196M188 85l8 8-8 8" stroke={B} strokeWidth="2.2" />
    {Array.from({ length: 40 }, (_, i) => <g key={i} className="v-in" style={d(0.6 + i * 0.045)}><g transform={`translate(${212 + (i % 10) * 24.500} ${26 + Math.floor(i / 10) * 34.500})`}>
      <rect width="20" height="30" rx="3.500" fill="#fff" stroke={B} /><rect x="3.500" y="4" width="13" height="8" rx="1.500" fill={L} /><path d="M4 17H15M4 26H14" stroke={L} strokeWidth="2" /><path d="M4 21.500H13" stroke={V} strokeWidth="2.600" />
    </g></g>)}
    <text x="333" y="188" textAnchor="middle" fill={V}>40 annonces à reprendre</text>
  </>,
};

export function Scene({ name }: { name: SceneName }) {
  const [ref, arm] = useArm<SVGSVGElement>(0.7);
  return (
    <div className="vz-scene">
      <svg ref={ref} data-arm={arm} viewBox="0 0 480 200" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{art[name]}</svg>
    </div>
  );
}
