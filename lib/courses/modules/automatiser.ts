import type { Module } from '../types';

/** T11 · Automatiser sans code : premiers scénarios. Module lié aux outils : revue trimestrielle. */
export const automatiser: Module = {
  slug: 'automatiser-sans-code',
  code: 'T11',
  title: 'Automatiser sans code : premiers scénarios',
  minutes: 20,
  updated: '2026-12-28',
  summary: 'Construire un premier enchaînement automatique (déclencheur, actions, contrôle) avec une étape d’IA, en protégeant les données personnelles et en gardant un humain au bon endroit.',
  objectives: [
    'Décomposer une tâche répétitive en déclencheur, actions et point de contrôle',
    'Savoir où une étape d’IA est utile dans un scénario, et où elle est risquée',
    'Limiter les données personnelles qui circulent d’un service à l’autre',
    'Placer une validation humaine avant toute action qui engage',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Karim, secrétaire général d’une association sportive',
      text: 'À chaque rentrée, Karim reçoit plus de 300 inscriptions par formulaire en ligne. Pour chacune, il recopie les informations dans un tableur, vérifie le certificat médical, puis envoie un courriel de confirmation. Il a entendu parler d’outils qui « font ça tout seuls », avec de l’IA en prime. Il voudrait gagner ses soirées, sans envoyer de confirmation erronée à une famille.',
    },
    { t: 'p', text: 'Les plateformes d’automatisation sans code relient vos applications entre elles : formulaire, messagerie, tableur, agenda, assistant d’IA. Elles portent des noms différents (Zapier parle de **Zaps**, Make de **scénarios** composés de **modules**, n8n de **workflows** faits de **nœuds**, Power Automate de **flux**), mais reposent toutes sur la même logique.' },
    { t: 'h', text: 'La grammaire d’une automatisation' },
    { t: 'cards', items: [
      { title: '1. Le déclencheur', text: 'L’événement qui lance tout : un formulaire envoyé, un courriel reçu, une ligne ajoutée, une heure fixe.' },
      { title: '2. Les actions', text: 'Ce que l’outil fait ensuite, dans l’ordre : copier une donnée, rédiger un texte avec une IA, créer un fichier, envoyer un message.' },
      { title: '3. Les conditions', text: 'Les aiguillages : « seulement si le champ est rempli », « si le montant dépasse 500 € ». Elles évitent d’agir sur un cas qui ne s’y prête pas.' },
      { title: '4. Le point de contrôle', text: 'Une pause où une personne relit et valide avant la suite. Indispensable avant tout envoi ou toute décision qui engage.' },
    ] },
    { t: 'callout', tone: 'info', title: 'Le contrôle humain existe dans les outils', text: 'Zapier propose une étape **Human in the Loop** qui met le Zap en pause pour demander une approbation ou un complément d’information. Power Automate dispose de l’action **Démarrer et attendre une approbation** : le flux attend la réponse des approbateurs avant de continuer (Microsoft Learn, 2026). n8n offre des opérations « envoyer et attendre une réponse ». Vérifiez dans votre outil comment la fonction se nomme aujourd’hui.' },
    { t: 'h', text: 'Où placer l’IA dans un scénario' },
    { t: 'p', text: 'Une étape d’IA est utile pour **transformer du texte** : classer un message par thème, résumer une demande, préparer un brouillon de réponse, extraire une date d’un courriel. Elle est risquée dès qu’elle **décide seule** de ce qui arrive à une personne : refuser, facturer, envoyer une réponse définitive.' },
    {
      t: 'compare',
      bad: { label: 'Scénario sans garde-fou', text: 'Formulaire reçu → l’IA lit le dossier et décide si l’inscription est complète → courriel de confirmation ou de refus envoyé automatiquement à la famille.' },
      good: { label: 'Scénario avec point de contrôle', text: 'Formulaire reçu → ligne ajoutée au tableur (sans les champs inutiles) → l’IA prépare un brouillon de courriel et signale les pièces manquantes → Karim valide ou corrige → envoi.' },
    },
    { t: 'h', text: 'Les données personnelles voyagent avec le scénario' },
    { t: 'list', items: [
      '**Chaque étape est un service tiers** : les données du formulaire passent par la plateforme d’automatisation, puis par l’assistant d’IA. Utilisez des comptes et des outils validés par votre structure, et informez la personne chargée de la protection des données.',
      '**Minimisez** : le RGPD impose de ne traiter que les données nécessaires à la finalité (principe de minimisation, article 5 ; CNIL). Ne transmettez à l’étape d’IA que le champ utile, pas le dossier entier.',
      '**Santé et données sensibles** : un certificat médical ne doit pas transiter par un assistant d’IA grand public. Gardez ces pièces hors du scénario, ou dans un outil explicitement autorisé.',
      '**Pas de décision entièrement automatisée qui affecte une personne** : l’article 22 du RGPD encadre strictement ces décisions et garantit notamment le droit d’obtenir une intervention humaine (CNIL, fiche « Profilage et décision entièrement automatisée »).',
    ] },
    {
      t: 'sort',
      title: 'Exercice 1 · Remettez les étapes à leur place',
      instructions: 'Voici les étapes du futur scénario de Karim, dans le désordre. Rangez chacune selon son rôle.',
      columns: ['Déclencheur', 'Action', 'Contrôle'],
      items: [
        { text: 'Un nouveau formulaire d’inscription est envoyé', col: 0, why: 'C’est l’événement qui lance le scénario.' },
        { text: 'Ajouter nom, catégorie et créneau choisi dans le tableur', col: 1, why: 'Une action de copie, limitée aux champs utiles.' },
        { text: 'L’IA rédige un brouillon de confirmation et liste les pièces manquantes', col: 1, why: 'Une action de transformation de texte : le résultat n’est pas encore envoyé.' },
        { text: 'Karim relit le brouillon et l’approuve ou le corrige', col: 2, why: 'Le point de contrôle humain, avant l’action qui engage.' },
        { text: 'Si le champ « certificat » est vide, s’arrêter et prévenir Karim', col: 2, why: 'Une condition qui évite d’agir sur un dossier incomplet.' },
        { text: 'Envoyer le courriel validé à la famille', col: 1, why: 'L’action finale, qui n’intervient qu’après validation.' },
        { text: 'Chaque lundi à 8 h, compiler les inscriptions de la semaine', col: 0, why: 'Un déclencheur planifié : le scénario part d’une heure fixe.' },
      ],
    },
    { t: 'h', text: 'Cinq questions avant d’activer' },
    { t: 'list', ordered: true, items: [
      '**Que se passe-t-il si une étape échoue ?** Prévoyez une alerte, pas un échec silencieux.',
      '**Que se passe-t-il si les données sont mal saisies ?** Testez avec un formulaire incomplet et un formulaire farfelu.',
      '**Quelles données passent par quels services ?** Notez-le en une ligne par étape.',
      '**Où est la validation humaine ?** Avant tout envoi externe, paiement ou suppression.',
      '**Qui surveille et qui peut arrêter le scénario ?** Une automatisation sans responsable devient vite une source d’erreurs en série.',
    ] },
    {
      t: 'scenario',
      title: 'Exercice 2 · Mise en situation',
      start: 'debut',
      steps: {
        debut: {
          text: 'Le scénario de Karim fonctionne depuis une semaine. Pour aller plus vite, un bénévole propose de supprimer l’étape de validation : « L’IA ne s’est pas trompée une seule fois. » Que faire ?',
          choices: [
            { label: 'Supprimer la validation, les résultats sont bons.', next: 'erreur', feedback: 'Une semaine sans erreur ne garantit rien : les cas difficiles arrivent plus tard, et l’erreur partira alors directement chez une famille.' },
            { label: 'Garder la validation pour les envois, et l’alléger ailleurs.', next: 'alleger', feedback: 'Bon arbitrage : le contrôle reste là où une erreur coûte cher.', good: true },
          ],
        },
        alleger: {
          text: 'Pour gagner du temps, le bénévole propose aussi d’envoyer tout le dossier, certificat médical compris, à l’assistant d’IA « pour qu’il vérifie tout d’un coup ». Que répondre ?',
          choices: [
            { label: 'Accepter : plus l’IA a d’informations, mieux elle travaille.', next: 'donnees', feedback: 'Un certificat médical est une donnée de santé : il n’a pas à transiter par l’étape d’IA, surtout si l’outil n’est pas explicitement autorisé.' },
            { label: 'Refuser : seul un champ « certificat fourni : oui / non » passe dans le scénario.', next: 'fin-ok', feedback: 'Exactement : c’est le principe de minimisation appliqué à une automatisation.', good: true },
          ],
        },
        'fin-ok': { text: 'Le scénario fait gagner plusieurs heures par semaine, ne transmet que le strict nécessaire, et aucune famille ne reçoit de message non relu. C’est la bonne mesure.' },
        erreur: { text: 'Trois semaines plus tard, une famille reçoit une confirmation pour un créneau complet. Recommencez pour trouver un meilleur chemin.' },
        donnees: { text: 'Des données de santé circulent désormais dans un service non prévu pour cela. Recommencez pour trouver un meilleur chemin.' },
      },
    },
    {
      t: 'checklist',
      title: 'Exercice 3 · Dessinez votre premier scénario',
      instructions: 'Sur papier, avant d’ouvrir le moindre outil. Comptez dix minutes.',
      items: [
        'Choisir une tâche répétitive de votre poste, qui revient au moins chaque semaine.',
        'Écrire le déclencheur en une phrase.',
        'Lister les actions dans l’ordre, une par ligne.',
        'Barrer toutes les données qui ne sont pas indispensables à chaque étape.',
        'Placer au moins un point de contrôle humain avant toute action qui engage.',
        'Prévoir ce qui se passe en cas d’erreur, et qui est prévenu.',
        'Faire valider le schéma par votre responsable ou votre service numérique avant de le construire.',
      ],
    },
    { t: 'keypoints', items: [
      'Toute automatisation se lit en trois temps : déclencheur, actions, contrôle.',
      'L’IA transforme du texte ; elle ne décide pas seule de ce qui arrive à une personne.',
      'Ne faites circuler que les données nécessaires, et jamais de donnée sensible sans outil autorisé.',
      'Une validation humaine précède tout envoi, paiement ou suppression.',
    ] },
  ],
  quiz: [
    { q: 'Dans « quand un formulaire est envoyé, ajouter une ligne au tableur », quel est le déclencheur ?', options: ['L’ajout de la ligne', 'L’envoi du formulaire', 'Le tableur'], answer: 1, explain: 'Le déclencheur est l’événement qui lance le scénario ; l’ajout de la ligne est l’action.' },
    { q: 'Où placer en priorité un point de contrôle humain ?', options: ['Juste avant l’envoi d’un message à l’extérieur', 'Juste après le déclencheur, à chaque fois', 'Nulle part si l’IA est fiable'], answer: 0, explain: 'Le contrôle se place avant l’action qui engage : envoi, paiement, suppression, décision.' },
    { q: 'Quelles données transmettre à l’étape d’IA d’un scénario ?', options: ['Le dossier complet, pour plus de précision', 'Uniquement les champs nécessaires à sa tâche', 'Aucune, l’IA devine'], answer: 1, explain: 'C’est le principe de minimisation du RGPD : seules les données nécessaires à la finalité.' },
    { q: 'Que garantit l’article 22 du RGPD face à une décision entièrement automatisée qui affecte une personne ?', options: ['Rien de particulier', 'Notamment le droit d’obtenir une intervention humaine', 'Le droit de choisir l’outil d’automatisation'], answer: 1, explain: 'Ces décisions sont strictement encadrées ; la personne peut notamment obtenir une intervention humaine et contester la décision (CNIL).' },
  ],
};
