import type { Module } from '../types';

/** A7 · Monteur vidéo : dérushage par la transcription. Outils (Premiere) : revue trimestrielle. */
export const monteurDerushage: Module = {
  slug: 'monteur-derusher-par-la-transcription',
  code: 'A7',
  title: 'Monteur : dérusher six heures d’interviews sans trahir ce qui a été dit',
  minutes: 30,
  updated: '2027-01-02',
  summary: 'Chercher, sélectionner et assembler un ours à partir des transcriptions, vérifier le sens de chaque coupe, puis décider de ce qui peut être généré.',
  objectives: [
    'Préparer des rushes et des transcriptions reliées au timecode',
    'Faire proposer un plan de montage dont chaque extrait se retrouve dans les rushes',
    'Repérer une coupe qui change le sens d’un propos',
    'Fixer les limites des plans et des sons générés dans un film documentaire ou institutionnel',
  ],
  blocks: [
    { t: 'situation', who: 'Lucas, monteur indépendant, film de 6 minutes pour un hôpital', text: 'Sept interviews, six heures de rushes, un film de six minutes. Lucas donne les transcriptions à un assistant, qui propose une structure brillante. Il monte. À la projection, une infirmière blêmit. Le film lui fait dire : « On n’a plus le temps de parler aux patients. » La phrase complète était : « On n’a plus le temps de parler aux patients, c’est ce qu’on disait il y a trois ans. »' },
    { t: 'p', text: 'Le montage à partir du texte accélère la partie la plus ingrate du métier. Il fait aussi disparaître tout ce qui n’est pas écrit : le ton, le silence, le regard, la fin de la phrase. Ce module suit la fabrication du film en gardant une règle : **le texte sert à trouver, l’écoute sert à décider**.' },
    { t: 'h', text: 'Préparer la matière' },
    { t: 'list', ordered: true, items: [
      '**Un fichier par interview**, nommé avec la personne et la date, timecode continu.',
      '**Transcrire dans le logiciel de montage**, qui lie chaque mot à l’image. Premiere propose le montage à partir du texte et la détection des pauses. Corrigez les noms, les sigles et les termes de métier : ils serviront à la recherche.',
      '**Nommer les intervenants** : une parole attribuée à la mauvaise personne est la pire des erreurs.',
      '**Exporter un texte avec timecodes** pour l’assistant, si le client autorise cet envoi. À l’hôpital, une interview peut contenir des informations de santé : demandez avant.',
      '**Regarder une fois chaque interview en vitesse accélérée**, en posant des marqueurs à l’instinct. Cette étape ne se délègue pas : elle vous donne la matière que la transcription ne contient pas.',
    ] },
    { t: 'h', text: 'Demander un plan, pas un film' },
    { t: 'prompt', title: 'Demande · Trois structures, avec références', text: 'Voici les transcriptions de 7 interviews, avec timecodes et noms. Le film dure 6 minutes et répond à la question : « Qu’est-ce qui a changé au service des urgences en trois ans ? »\nPropose 3 structures différentes, chacune en 5 à 7 séquences.\nPour chaque séquence : l’idée en une ligne, puis 2 ou 3 extraits possibles avec nom, timecode d’entrée, timecode de sortie, texte exact.\nRecopie aussi la phrase qui précède et celle qui suit chaque extrait.\nN’assemble jamais deux morceaux de phrases différentes. Ne corrige pas la syntaxe orale.\nSignale les sujets importants qui n’apparaissent que chez une seule personne.' },
    { t: 'p', text: 'La phrase d’avant et la phrase d’après : voilà ce qui aurait protégé l’infirmière. Un extrait sorti du texte paraît toujours complet. Le contexte, lui, doit être demandé.' },
    { t: 'views', title: 'La même phrase, avec et sans son contexte', labels: ['Extrait proposé', 'Rushes'], notes: [
      'L’extrait est exact, mot pour mot. Il est fort, court, et il accuse l’hôpital.',
      'Dix secondes de plus, et le sens s’inverse : elle raconte un progrès.',
    ], lines: [
      ['INFIRMIÈRE ', { a: '', b: '(sourire) Il y avait une phrase qui revenait tout le temps :' }],
      ['« On n’a plus le temps de parler aux patients', { a: '. »', b: ', c’est ce qu’on disait il y a trois ans. »' }],
      [{ a: '', b: '« Maintenant, j’ai dix minutes par chambre. Ça change tout. »' }],
    ], caption: 'Une citation exacte peut mentir. Passez d’une vue à l’autre. Interview fictive.' },
    { t: 'table', title: 'Le tableau de dérushage de Lucas', head: ['Extrait', 'Texte retenu', 'Contexte immédiat', 'Écoute', 'Décision'], rows: [
      ['Infirmière, 00:14:22', '« On n’a plus le temps de parler aux patients »', '« …c’est ce qu’on disait il y a trois ans »', 'Sourire en fin de phrase', 'Garder la phrase entière'],
      ['Cadre, 00:31:05', '« Le tri, maintenant, c’est quatre minutes »', 'Cite une moyenne de service', 'Ton assuré', 'Garder, chiffre à vérifier'],
      ['Médecin, 00:08:47', '« Ça nous a sauvés »', 'Parle du logiciel, pas de l’équipe', 'Ironique', 'Écarter'],
    ], note: 'La colonne Écoute se remplit au casque. C’est la seule que personne ne peut remplir à votre place.' },
    { t: 'callout', tone: 'warn', title: 'Trois coupes qui mentent', text: '**La fin amputée** : « …c’est ce qu’on disait il y a trois ans ». **Le raccord de sens** : deux phrases de moments différents collées sous un plan de coupe. **La réponse déplacée** : une phrase juste, montée après une autre question. Aucune ne s’entend. Toutes se vérifient en réécoutant dix secondes avant et dix secondes après.' },
    { t: 'h', text: 'De l’ours au montage' },
    { t: 'p', text: 'Construisez l’ours avec des extraits trop longs : dix à douze minutes pour un film de six. Retirez ensuite les hésitations avec mesure. La suppression automatique des pauses et des « euh » rend le propos plus net et la personne moins vivante. Un silence avant une réponse difficile est une information.' },
    { t: 'sort', title: 'Exercice 1 · Couper ou garder ?', instructions: 'L’outil propose de supprimer ces passages dans les interviews du film.', columns: ['Supprimer', 'Garder'], items: [
      { text: 'Quatre « euh » pendant que le cadre cherche le nom d’un logiciel', col: 0, why: 'Hésitation sans signification. Un plan de coupe couvre le raccord.' },
      { text: 'Deux secondes de silence avant « oui, j’ai pensé à partir »', col: 1, why: 'Le silence porte la phrase. Sans lui, l’aveu devient une information.' },
      { text: '« Enfin, je dis ça, c’est mon avis »', col: 1, why: 'Cette précision change la portée du propos. L’enlever transforme un avis en fait.' },
      { text: 'Une phrase recommencée trois fois à l’identique', col: 0, why: 'Gardez la meilleure prise, entière.' },
    ] },
    { t: 'h', text: 'Ce qui peut être généré' },
    { t: 'p', text: 'Dans Premiere, l’extension générative ajoute au plus **deux secondes d’image** et jusqu’à **dix secondes de son** à un plan. C’est utile pour tenir un raccord ou prolonger une ambiance de couloir. Générer un plan entier est une autre décision, et elle dépend de la promesse du film.' },
    { t: 'table', title: 'Décider selon ce que le film affirme', head: ['Élément', 'Film institutionnel', 'Documentaire ou presse'], rows: [
      ['Prolonger une ambiance sonore', 'Oui', 'Oui, si rien de signifiant n’est ajouté'],
      ['Prolonger de 20 images un plan de coupe', 'Oui', 'À éviter ; coupez autrement'],
      ['Schéma ou animation générés', 'Oui, style clairement graphique', 'Oui, signalés'],
      ['Plan réaliste d’un couloir d’hôpital qui n’existe pas', 'Non : il laisse croire à l’établissement', 'Non'],
      ['Voix d’un intervenant recréée pour corriger un mot', 'Non, sauf accord écrit et mention', 'Non'],
    ], note: 'Un contenu réaliste qui peut passer pour authentique relève des obligations de transparence de l’article 50 du règlement européen sur l’IA.' },
    { t: 'callout', tone: 'tip', title: 'Le mot mal prononcé', text: 'L’intervenant dit « quatre » au lieu de « quatorze ». Recréer sa voix semble anodin : ce serait lui faire dire ce qu’il n’a pas dit. Un carton rectificatif, une voix off ou un appel de trente secondes pour enregistrer le bon chiffre règlent le problème proprement.' },
    { t: 'scenario', title: 'Exercice 2 · La veille de la projection', start: 'a', steps: {
      a: { text: 'Il manque une transition entre les séquences 3 et 4. L’assistant repère une phrase parfaite du médecin : « Et là, tout a changé. » Timecode 00:52:10. Que faites-vous ?', choices: [
        { label: 'La placer, le raccord est évident', next: 'b', feedback: 'Vous n’avez pas écouté ce qui précède.' },
        { label: 'Écouter de 00:52:00 à 00:52:25', next: 'c', feedback: 'Vingt-cinq secondes pour éviter un contresens.', good: true },
      ] },
      b: { text: 'À la projection, le médecin proteste : il parlait de la naissance de sa fille.', choices: [
        { label: 'Retirer la phrase et revoir toutes les transitions', next: 'd', feedback: 'Si une coupe ment, d’autres peuvent mentir.', good: true },
        { label: 'Plaider que personne ne le saura', next: 'z', feedback: 'Lui le sait, et ses collègues aussi.' },
      ] },
      c: { text: 'Il parlait de la naissance de sa fille. La phrase est inutilisable. Autre idée ?', choices: [
        { label: 'Un plan du nouveau poste d’accueil, tourné sur place, et trois secondes d’ambiance', next: 'd', feedback: 'L’image fait la transition. Le film respire.', good: true },
        { label: 'Générer une phrase de transition avec la voix du médecin', next: 'z', feedback: 'C’est un faux, même si le sens vous arrange.' },
      ] },
      d: { text: 'Le film est projeté. Avant l’export final, vous avez envoyé à chaque intervenant ses propres extraits, montés. Aucun n’a découvert ses paroles dans la salle.' },
      z: { text: 'L’hôpital retire le film. Reprenez, en vous demandant ce que chaque personne penserait assise au premier rang.' },
    } },
    { t: 'checklist', title: 'Exercice 3 · Sur votre prochain dérushage', instructions: 'Choisissez un projet avec au moins deux interviews.', items: [
      'Corriger les noms et sigles dans la transcription avant toute recherche.',
      'Demander trois structures, avec la phrase d’avant et la phrase d’après.',
      'Écouter dix secondes autour de chaque extrait retenu et noter le ton.',
      'Vérifier chaque chiffre prononcé auprès de la personne.',
      'Envoyer à chaque intervenant ses extraits montés avant la version finale.',
    ] },
    { t: 'keypoints', items: [
      'Le texte sert à trouver, l’écoute sert à décider.',
      'Demandez toujours la phrase qui précède et celle qui suit.',
      'Un silence ou une réserve peut être l’essentiel du propos.',
      'Prolonger une ambiance, oui ; fabriquer une parole, non.',
      'Chaque intervenant voit ses extraits montés avant le public.',
    ] },
  ],
  quiz: [
    { q: 'Quel élément la transcription ne vous donnera jamais ?', options: ['Le timecode d’un mot', 'L’ironie', 'Le nom de l’intervenant'], answer: 1, explain: '« Ça nous a sauvés » se lit comme un compliment. Seule l’écoute révèle le contraire.' },
    { q: 'De combien l’extension générative de Premiere peut-elle prolonger l’image d’un plan ?', options: ['Dix secondes', 'Trente secondes', 'Deux secondes au plus'], answer: 2, explain: 'Deux secondes pour l’image, jusqu’à dix pour le son, selon Adobe. C’est un outil de raccord, pas de tournage.' },
    { q: 'L’assistant assemble deux moitiés de phrases pour une formule très forte. Que faites-vous ?', options: ['Vous refusez et revenez aux phrases entières', 'Vous acceptez si les deux moitiés sont de la même personne', 'Vous masquez le raccord avec un plan de coupe'], answer: 0, explain: 'La phrase obtenue n’a jamais été prononcée. Le plan de coupe rend le faux invisible, pas acceptable.' },
    { q: 'Un intervenant s’est trompé de chiffre. Quelle solution est correcte ?', options: ['Recréer le mot avec sa voix', 'Couper le chiffre sans prévenir', 'Afficher la correction, ou réenregistrer la phrase avec lui'], answer: 2, explain: 'Les deux options respectent sa parole et informent le public.' },
  ],
};
