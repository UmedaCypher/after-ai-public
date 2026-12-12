/** N'accepte qu'un chemin interne comme destination après connexion (évite les redirections ouvertes). */
export function safeNext(value: unknown, fallback = '/compte/') {
  const s = typeof value === 'string' ? value : '';
  return s.startsWith('/') && !s.startsWith('//') && !s.startsWith('/\\') ? s : fallback;
}
