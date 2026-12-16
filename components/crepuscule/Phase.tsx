/** Une phase d'éclipse, de 0 (soleil libre) à 1 (totalité). Sert de pictogramme aux pôles. */
export function Phase({ p, size = 56, dark = false }: { p: number; size?: number; dark?: boolean }) {
  const off = (1 - p) * 26;
  const moon = dark ? '#0c0916' : '#fbf3ea';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {p >= 0.99 && <circle cx="32" cy="32" r="27" fill="none" stroke="#ffe4c4" strokeOpacity="0.55" strokeWidth="1" />}
      {p >= 0.99 && <circle cx="32" cy="32" r="31" fill="none" stroke="#ff2e7a" strokeOpacity="0.35" strokeWidth="1" />}
      <circle cx="32" cy="32" r="22" fill="#ff4f1a" />
      <circle cx={32 + off} cy={32 - off * 0.3} r="22.4" fill={moon} />
    </svg>
  );
}
