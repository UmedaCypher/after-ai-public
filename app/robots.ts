import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

/** Pages privées ou de travail : inutiles dans les résultats de recherche. */
const prive = ['/api/', '/auth/', '/compte/', '/connexion/', '/attestation/', '/accueil/', '/lancement/', '/etudes/'];

/**
 * Moteurs de recherche et moteurs de réponse IA (ChatGPT, Claude, Perplexity, Gemini, Copilot…) sont tous
 * acceptés : l'Institut veut être lu et cité. Tant que site.indexable vaut false, tout est fermé.
 */
const robotsIA = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'DuckAssistBot', 'MistralAI-User', 'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: prive },
      { userAgent: robotsIA, allow: '/', disallow: prive },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
