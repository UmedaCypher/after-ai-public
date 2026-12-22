'use client';
import { useState } from 'react';


const options = [
  'Écris un e-mail de relance.',
  'Tu es assistante dans une PME. Rédige une relance courtoise pour une facture de 1 200 € en retard de 15 jours, en 5 lignes.',
  'Relance client facture.',
];


export function Atelier(){
  const [picked,choose]=useState<number|null>(null);
  const done=picked===1;
  return <div className="ac-lab" data-done={done}>
    <svg className="ac-steps" viewBox="0 0 500 158" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ac-glass" x2="1" y2=".6"><stop stopColor="white"/><stop offset="1" stopColor="#f3f6ff" stopOpacity=".5"/></linearGradient>
        <radialGradient id="ac-orb" cx=".28" cy=".2" r=".82"><stop stopColor="#fff"/><stop offset=".32" stopColor="#6fcfff"/><stop offset=".7" stopColor="#2455ed"/><stop offset="1" stopColor="#4520ac"/></radialGradient>
      </defs>
      <path d="M15 124L480 24M15 144L480 44" stroke="#688dd9" strokeDasharray="1 5"/>
      {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${42+i*79} ${115-i*19})`} stroke={['#479ecf','#2365de','#304adc','#594ed8','#7646ce'][i]}>
        <path d="M0 0L45 22 98 0 53 -22Z" fill="url(#ac-glass)"/>
        <path d="M0 0V10L45 32V22Z" fill="currentColor" fillOpacity=".17"/>
        <path d="M45 22V32L98 10V0Z" fill="currentColor" fillOpacity=".32"/>
        <path d="M12 0L53 -17 86 0 45 17Z" strokeDasharray="1 3"/>
        <circle cx="49" r="3" fill="white"/>
      </g>)}
      <path d="M91 115Q127 55 170 96T249 77Q289 21 328 58T407 39" stroke="#415ed3" strokeDasharray="3 4" opacity=".65"/>
      <g className="ac-ball"><ellipse cx="170" cy="96" rx="14" ry="5" fill="#3556c3" opacity=".14"/><circle cx="170" cy="78" r="15" fill="url(#ac-orb)"/></g>
    </svg>
    <div className="ac-sheet">
      <div className="ac-module"><span>Module 2 sur 5 · Écrire une bonne demande</span><span>{done?60:40} %</span></div>
      <div className="ac-rail" aria-hidden="true"><div/></div>
      <p>Quelle demande donnera la meilleure réponse ?</p>
      <div className="ac-answers">{options.map((o,i)=>
        <button key={i} type="button" aria-pressed={i===picked} onClick={()=>choose(i===picked?null:i)}>
          <span>{String.fromCharCode(65+i)}</span>{o}
          {i===picked && <b aria-label={done?'Bonne réponse':'Réessayer'}>{done?'✓':'×'}</b>}
        </button>)}</div>
      <div className="ac-feedback" role="status" hidden={!done}><span><span aria-hidden="true">✓</span> <strong>Bonne réponse.</strong> Un rôle, un contexte, un format : l&apos;IA sait exactement quoi produire.</span></div>
    </div>
  </div>;
}
