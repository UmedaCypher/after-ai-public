import type { FamilleTuto, Tutoriel } from './types';
import { claude } from './claude';
import { chatgpt } from './chatgpt';
import { mistral } from './mistral';
import { notebooklm } from './notebooklm';
import { n8n } from './n8n';
import { claudeCode } from './claude-code';
import { codex } from './codex';
import { hermesAgent } from './hermes-agent';
import { deepseek } from './deepseek';
import { ollama } from './ollama';

export * from './types';

export const tutoriels: Tutoriel[] = [claude, chatgpt, mistral, notebooklm, n8n, claudeCode, codex, hermesAgent, deepseek, ollama];

export const famillesTuto: { slug: FamilleTuto; titre: string; text: string }[] = [
  { slug: 'assistants', titre: 'Assistants', text: 'Dans le navigateur, avec un compte gratuit. Le bon point de départ.' },
  { slug: 'automatiser', titre: 'Automatisation', text: 'Un enchaînement qui tourne sur votre ordinateur, avec votre validation au milieu.' },
  { slug: 'agents', titre: 'Agents', text: 'Ils lisent et écrivent dans vos dossiers. On commence toujours par régler ce qu’ils ont le droit de faire.' },
  { slug: 'local', titre: 'IA sur votre ordinateur', text: 'Le modèle tourne chez vous, même sans connexion.' },
];

export const tutoPath = (slug: string) => `/academie/tutoriels/${slug}/`;
export const getTutoriel = (slug: string) => tutoriels.find((t) => t.slug === slug);
