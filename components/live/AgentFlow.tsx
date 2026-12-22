/** Schéma vivant : l'équipe confie des tâches à des agents IA, qui livrent des résultats validés par l'équipe. */
const team = [['Direction', 70], ['Comptabilité', 170], ['Commercial', 270]] as const;
const outs = [['Synthèses', 70], ['Relances', 170], ['Devis', 270]] as const;

export function AgentFlow() {
  const hub = { x: 230, y: 170 };
  const inPath = (y: number) => `M118 ${y} C 170 ${y}, 170 ${hub.y}, ${hub.x - 34} ${hub.y}`;
  const outPath = (y: number) => `M${hub.x + 34} ${hub.y} C 290 ${hub.y}, 290 ${y}, 342 ${y}`;
  return (
    <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur">
      <div className="mb-2 flex items-center justify-between px-1">
        <p className="flex items-center gap-2 font-mono text-[12.5px] text-steel-300"><span className="live-dot" />Votre entreprise, outillée</p>
        <p className="font-mono text-[12.5px] text-steel-300">exemple</p>
      </div>
      <svg viewBox="0 0 460 340" className="w-full" role="img" aria-label="L'équipe confie des tâches aux agents IA, qui livrent des résultats relus par l'équipe.">
        <defs><linearGradient id="af-hub" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1482e6" /><stop offset=".5" stopColor="#3a52ee" /><stop offset="1" stopColor="#7a3fe0" /></linearGradient></defs>
        {team.map(([, y], i) => <path key={`i${i}`} id={`in${i}`} d={inPath(y)} fill="none" stroke="rgba(230,235,245,.16)" strokeWidth="1.2" />)}
        {outs.map(([, y], i) => <path key={`o${i}`} id={`out${i}`} d={outPath(y)} fill="none" stroke="rgba(140,170,255,.45)" strokeWidth="1.2" />)}
        {team.map(([, y], i) => (
          <circle key={`pi${i}`} r="3.5" fill="#e6eeff">
            <animateMotion dur="2.6s" begin={`${i * 0.85}s`} repeatCount="indefinite"><mpath href={`#in${i}`} /></animateMotion>
          </circle>
        ))}
        {outs.map(([, y], i) => (
          <circle key={`po${i}`} r="3.5" fill="#8fd6ff">
            <animateMotion dur="2.6s" begin={`${1.3 + i * 0.85}s`} repeatCount="indefinite"><mpath href={`#out${i}`} /></animateMotion>
          </circle>
        ))}
        {team.map(([t, y]) => (
          <g key={t}>
            <rect x="8" y={y - 17} width="110" height="34" rx="17" fill="#0b1c42" stroke="rgba(230,235,245,.18)" />
            <circle cx="27" cy={y} r="6" fill="#e6eeff" />
            <text x="40" y={y + 4.5} fontSize="12.5" fill="#e6eeff" fontFamily="var(--font-sans)">{t}</text>
          </g>
        ))}
        <g>
          <circle cx={hub.x} cy={hub.y} r="58" fill="#6f8dff" opacity=".14"><animate attributeName="r" values="44;62;44" dur="3s" repeatCount="indefinite" /></circle>
          <rect x={hub.x - 34} y={hub.y - 34} width="68" height="68" rx="18" fill="url(#af-hub)" stroke="#ffffff55" />
          {[[-12, -12], [12, -12], [-12, 12], [12, 12]].map(([dx, dy], i) => (
            <rect key={i} x={hub.x + dx - 6} y={hub.y + dy - 6} width="12" height="12" rx="3" fill="#fff" opacity=".9">
              <animate attributeName="opacity" values=".35;1;.35" dur="1.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
            </rect>
          ))}
          <text x={hub.x} y={hub.y + 56} textAnchor="middle" fontSize="11.5" fill="#c5d8ff" fontFamily="var(--font-mono)">agents IA</text>
        </g>
        {outs.map(([t, y], i) => (
          <g key={t}>
            <rect x="342" y={y - 17} width="110" height="34" rx="8" fill="#0b1c42" stroke="rgba(140,170,255,.55)" />
            <text x="356" y={y + 4.5} fontSize="12.5" fill="#e6eeff" fontFamily="var(--font-sans)">{t}</text>
            <circle cx="436" cy={y} r="7" fill="#4a5cf0" opacity="0">
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.55;.62;.9;1" dur="2.6s" begin={`${1.3 + i * 0.85}s`} repeatCount="indefinite" />
            </circle>
            <path d={`M432.5 ${y} l2.5 2.5 4.5 -4.5`} stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0">
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.55;.62;.9;1" dur="2.6s" begin={`${1.3 + i * 0.85}s`} repeatCount="indefinite" />
            </path>
          </g>
        ))}
      </svg>
      <p className="px-1 pt-1 text-[13px] text-steel-300">Chaque livrable est relu par l&apos;équipe avant de partir.</p>
    </div>
  );
}
