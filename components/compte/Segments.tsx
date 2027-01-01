/** Progression par module : un segment par module, rempli quand il est validé. Le texte donne la même information. */
export function Segments({ total, done, label, dark = false }: { total: number; done: number; label: string; dark?: boolean }) {
  if (total <= 0) return null;
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-valuetext={`${done} module${done > 1 ? 's' : ''} validé${done > 1 ? 's' : ''} sur ${total}`} className="flex gap-1">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-1.5 min-w-0 flex-1 rounded-full ${i < done ? (dark ? 'bg-white' : 'bg-spectre') : dark ? 'bg-white/25' : 'bg-line'}`} />
      ))}
    </div>
  );
}
