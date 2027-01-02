import type { Module } from '../types';

/** T8 · Traduire et rédiger en langue étrangère. Tâche transverse. */
export const traduire: Module = {
  slug: 'traduire-et-rediger-en-langue-etrangere',
  code: 'T8',
  title: 'Traduire et rédiger en langue étrangère',
  minutes: 10,
  updated: '2026-12-28',
  summary: 'Obtenir une traduction adaptée à son destinataire, la contrôler sans parler couramment la langue, et savoir quand un professionnel reste indispensable.',
  objectives: [
    'Donner le contexte qui fait une bonne traduction : destinataire, registre, termes imposés',
    'Contrôler une traduction par la retraduction et la relecture ciblée',
    'Identifier les documents qui exigent un relecteur natif ou un traducteur agréé',
    'Protéger les contenus confidentiels lors d’une traduction',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Inès, assistante commerciale dans une entreprise de mobilier de bureau',
      text: 'Un client allemand réclame un délai de livraison ferme et une remise. Inès lit l’anglais, pas l’allemand. Elle doit répondre aujourd’hui, avec la position validée par sa responsable : nouvelle date ferme, pas de remise, mais les frais de port offerts.',
    },
    { t: 'p', text: 'Les assistants et les outils de traduction automatique produisent aujourd’hui des textes fluides dans les langues courantes. La fluidité est justement le piège : une traduction peut être **parfaitement naturelle et fausse** sur un point décisif, comme une négation, un délai, un montant ou un niveau d’engagement.' },
    { t: 'h', text: 'Voir faire : traduire avec du contexte' },
    { t: 'compare',
      bad: { label: 'Demande sans contexte', text: 'Traduis en allemand : nous ne pouvons pas accorder de remise mais nous offrons les frais de port.' },
      good: { label: 'Demande avec contexte', text: 'Traduis ce courriel en allemand pour un client professionnel, acheteur dans une entreprise. Registre : vouvoiement (Sie), ton courtois et ferme. Garde exactement la date et les montants. « Frais de port » doit être rendu par « Versandkosten ». Ensuite, retraduis ta version en français, mot à mot, pour que je vérifie le sens.' },
    },
    {
      t: 'flow', title: 'La retraduction : faire revenir le texte en français',
      nodes: [
        { label: 'Français', icon: 'document' }, { label: 'Allemand', icon: 'ia' }, { label: 'Retour', icon: 'boucle' },
        { label: 'Comparaison', icon: 'humain', kind: 'humain' }, { label: 'Envoi', icon: 'envoi' },
      ],
      loop: { from: 3, to: 1, label: 'Corriger' },
      steps: [
        { at: 0, text: 'La position validée par la responsable d’Inès.', sample: '« Nous ne pouvons pas accorder de remise. »' },
        { at: 1, text: 'La traduction est fluide. Inès ne lit pas l’allemand : elle ne peut pas savoir si elle est juste.', sample: '« Wir könnten einen Rabatt in Erwägung ziehen. »' },
        { at: 2, text: 'Elle demande à l’outil de retraduire sa version en français, mot à mot.', sample: '« Nous pourrions envisager une remise. »' },
        { at: 3, text: 'La traduction a **changé sa position**. À comparer en priorité : les chiffres, les dates, les négations et les verbes d’engagement (« nous garantissons », « nous pourrions »).' },
        { at: 1, text: 'Elle signale l’écart et demande une correction.', sample: '« Wir können keinen Rabatt gewähren. »' },
        { at: 3, text: 'Nouveau retour en français : « Nous ne pouvons pas accorder de remise. »', gate: 'Le sens est le même' },
        { at: 4, text: 'Le courriel part, avec la bonne date et la bonne position.' },
      ],
      caption: 'Exemple fictif. Un contrôle à la portée de tous, même sans connaître la langue. Pour un document engageant, il ne remplace pas un traducteur.',
    },
    { t: 'h', text: 'Trois limites à connaître' },
    { t: 'cards', items: [
      { title: 'Les documents engageants', text: 'Contrat, conditions générales, offre chiffrée, communication publique : faites relire par une personne de langue maternelle ou un traducteur professionnel. Une nuance mal rendue peut engager votre organisation.' },
      { title: 'Les documents officiels', text: 'Pour un acte ou un document à produire devant une administration ou un tribunal, une traduction par un traducteur agréé (expert inscrit auprès d’une cour d’appel) peut être exigée. Service-public.gouv.fr explique comment en trouver un.' },
      { title: 'La confidentialité', text: 'Un texte collé dans un outil part chez son éditeur. La politique de confidentialité de DeepL indique par exemple que les textes de sa version gratuite peuvent servir à améliorer ses modèles, contrairement à ceux de sa version Pro. Utilisez l’outil autorisé par votre organisation.' },
    ] },
    {
      t: 'rewrite',
      title: 'Exercice · Rédigez la demande de traduction',
      instructions: 'Écrivez la demande qu’Inès devrait faire à l’IA pour sa réponse au client allemand. Son brouillon en français : « Nous vous confirmons une livraison ferme le 12 février. Nous ne pouvons pas accorder de remise, mais nous prenons en charge les frais de port. »',
      criteria: [
        { label: 'Préciser le destinataire et le registre', keywords: ['client', 'professionnel', 'vouvoi', 'sie', 'registre', 'ton', 'formel'] },
        { label: 'Exiger la fidélité des dates, montants et engagements', keywords: ['date', 'exact', 'fidèle', 'montant', 'sens', 'sans ajouter', 'rien ajouter'] },
        { label: 'Demander une retraduction pour contrôler', keywords: ['retradu', 'en français', 'traduction inverse', 'vérifier le sens'] },
        { label: 'Signaler les points ambigus', keywords: ['ambigu', 'signale', 'doute', 'hésit', 'incertain'] },
      ],
      model: 'Traduis en allemand le courriel ci-dessous, destiné à un acheteur professionnel. Registre formel, vouvoiement (Sie), ton courtois et ferme. Garde exactement la date du 12 février et le sens de chaque engagement : livraison ferme, pas de remise, frais de port pris en charge. N’ajoute aucune formule qui adoucirait le refus. Signale les tournures où tu as hésité. Puis retraduis ta version en français pour que je puisse vérifier le sens. Texte : « Nous vous confirmons une livraison ferme le 12 février. Nous ne pouvons pas accorder de remise, mais nous prenons en charge les frais de port. »',
    },
    { t: 'callout', tone: 'tip', title: 'Rédiger directement dans l’autre langue', text: 'Pour un message courant, écrivez en français ce que vous voulez dire, puis demandez une version « comme l’écrirait un professionnel natif » plutôt qu’une traduction littérale. Gardez un glossaire de vos termes métier et collez-le dans la demande : vos documents resteront cohérents.' },
    { t: 'keypoints', items: [
      'Donnez le destinataire, le registre et les termes imposés : la traduction s’adapte à la situation.',
      'Contrôlez par la retraduction : chiffres, dates, négations et verbes d’engagement d’abord.',
      'Document engageant : relecture par un natif ou un professionnel ; document officiel : traducteur agréé si exigé.',
      'Ne collez un texte confidentiel que dans un outil autorisé par votre organisation.',
    ] },
  ],
  quiz: [
    { q: 'Vous ne lisez pas la langue cible. Quel est le contrôle le plus simple ?', options: ['Faire retraduire le texte en français et comparer avec l’original', 'Vérifier que le texte est fluide', 'Compter le nombre de mots'], answer: 0, explain: 'La retraduction révèle les changements de sens, notamment sur les négations et les engagements. La fluidité ne prouve rien.' },
    { q: 'Quel document justifie une relecture par un professionnel ou un natif ?', options: ['Un message pour confirmer une heure de réunion', 'Les conditions générales de vente traduites pour un nouveau marché', 'Une réponse à une demande de documentation'], answer: 1, explain: 'Un document engageant peut créer des obligations ; une nuance mal rendue a des conséquences juridiques ou commerciales.' },
    { q: 'Vous devez traduire un contrat confidentiel. Que faites-vous ?', options: ['Je le colle dans le premier traducteur gratuit venu', 'Je le traduis par morceaux dans plusieurs outils', 'J’utilise l’outil autorisé par mon organisation, et je fais relire par un professionnel'], answer: 2, explain: 'Les versions gratuites de certains outils peuvent réutiliser les textes. Un contrat demande en plus une relecture professionnelle.' },
  ],
};
