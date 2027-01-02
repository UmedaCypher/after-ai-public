/** L'affiche du module « visuels » : chaque partie de la demande (format, sujet, style, contraintes) change le dessin. */
export function Affiche({ on: [format, sujet, style, contraintes] }: { on: boolean[] }) {
  const [fond, a, b] = style ? ['#f3f7ff', '#0b2c6b', '#7fa4ee'] : ['#ffe9c7', '#c9417d', '#39b88d'];
  const [x, y, w, h] = format ? [60, 10, 200, 283] : [20, 66, 280, 180];
  const cy = format ? 190 : 165;
  return (
    <svg viewBox="0 0 320 303" role="img" className="vz-affiche"
      aria-label={[format ? 'Affiche verticale' : 'Image horizontale', sujet ? 'un cadenas posé sur un ordinateur portable' : 'des formes sans sujet clair', style ? 'bleu marine et blanc' : 'couleurs disparates', contraintes ? 'le tiers supérieur libre pour le titre' : 'un texte illisible dans l’image'].join(', ')}>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fond} stroke="#c9d6ef" />
      {style ? <path d={`M${x + 14} ${y + h - 30}h${w - 28}`} stroke={b} strokeWidth="2" strokeLinecap="round" />
        : <g opacity=".55"><circle cx={x + 30} cy={y + h - 34} r="26" fill="#ffb02e" /><path d={`M${x + w - 70} ${y + h}l30-44 40 44z`} fill="#4f7cff" /></g>}
      {sujet ? (
        <g key="s" className="swap-in">
          <rect x="106" y={cy - 46} width="108" height="72" rx="6" fill={a} /><rect x="113" y={cy - 39} width="94" height="58" rx="2" fill={fond} />
          <path d={`M92 ${cy + 28}h136l-8 11H100z`} fill={a} />
          <path d={`M148 ${cy - 14}v-8a12 12 0 0 1 24 0v8`} fill="none" stroke={b} strokeWidth="6" /><rect x="140" y={cy - 15} width="40" height="29" rx="5" fill={a} />
          <circle cx="160" cy={cy - 3} r="4" fill={fond} /><path d={`M160 ${cy - 2}v8`} stroke={fond} strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : (
        <g key="v" className="swap-in">
          <circle cx="136" cy={cy - 6} r="30" fill={a} opacity=".85" /><circle cx="172" cy={cy + 2} r="36" fill={b} opacity=".8" /><path d={`M128 ${cy - 4}l20 20 34-38`} fill="none" stroke={fond} strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
      {contraintes ? (
        <g key="c" className="swap-in"><rect x={x + 18} y={y + 16} width={w - 36} height={format ? 66 : 30} rx="5" fill="none" stroke={a} strokeWidth="1.5" strokeDasharray="5 5" /><text x="160" y={y + (format ? 54 : 36)} textAnchor="middle" fill={a}>Votre titre ici</text></g>
      ) : <text key="t" x="160" y={y + (format ? 50 : 34)} textAnchor="middle" fill={a} className="v-faux swap-in">SÉCURTIÉ IMFORNA</text>}
    </svg>
  );
}
