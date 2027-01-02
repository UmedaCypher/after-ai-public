import type { Module } from '../types';

/** A15 · Chercheur : analyse statistique avec un assistant. Le code et les résultats du module ont été exécutés (Python 3, SciPy). */
export const chercheurAnalyse: Module = {
  slug: 'chercheur-analyser-ses-donnees',
  code: 'A15',
  title: 'Chercheur : quand l’assistant trouve p = 0,0001 et que la bonne réponse est 0,16',
  minutes: 35,
  updated: '2027-01-02',
  summary: 'Une expérience, deux analyses, deux conclusions opposées : décrire son plan d’expérience à un assistant, figer l’analyse à l’avance et garder un résultat reproductible.',
  objectives: [
    'Identifier l’unité expérimentale et éviter la pseudo-réplication',
    'Rédiger une description de plan d’expérience qui évite un test inadapté',
    'Fixer un plan d’analyse avant de regarder les résultats',
    'Livrer une analyse qu’un autre peut relancer et contester',
  ],
  blocks: [
    { t: 'situation', who: 'Rémi, postdoctorant en biologie cellulaire', text: 'Trois souris témoins, trois souris traitées, cinq cellules mesurées par souris. Rémi dépose le tableau de 30 lignes dans un assistant : « Y a-t-il un effet du traitement ? » L’assistant lance un test de Student et répond : « Différence très significative, **p = 0,0001**. » La figure est prête, avec ses étoiles. En réunion, une collègue demande : « Ton n, c’est 15 ou c’est 3 ? »' },
    { t: 'p', text: 'C’est toute la question. Le traitement a été donné à des **souris**, pas à des cellules. Cinq cellules d’une même souris se ressemblent : elles répètent la mesure, pas l’expérience. Compter quinze observations indépendantes, c’est prétendre en savoir cinq fois plus que l’on n’en sait. On parle de **pseudo-réplication**.' },
    { t: 'h', text: 'Les deux analyses, sur les mêmes données' },
    { t: 'code', title: 'analyse.py', text: `from statistics import mean
from scipy.stats import ttest_ind

temoin = {"S1": [10.1, 10.4, 9.8, 10.2, 10.0],
          "S2": [12.0, 11.7, 12.3, 12.1, 11.9],
          "S3": [10.9, 11.2, 11.0, 10.8, 11.1]}
traite = {"S4": [12.6, 12.9, 12.5, 12.8, 12.7],
          "S5": [11.2, 11.5, 11.1, 11.4, 11.3],
          "S6": [13.1, 13.4, 13.0, 13.2, 13.3]}

# Analyse A : chaque cellule compte comme une observation
a = ttest_ind(sum(temoin.values(), []), sum(traite.values(), []), equal_var=False)
# Analyse B : chaque souris compte comme une observation
b = ttest_ind([mean(v) for v in temoin.values()], [mean(v) for v in traite.values()], equal_var=False)

print(f"A, 15 contre 15 cellules : p = {a.pvalue:.4f}")
print(f"B, 3 contre 3 souris     : p = {b.pvalue:.2f}")` },
    { t: 'code', title: 'Résultat', text: 'A, 15 contre 15 cellules : p = 0.0001\nB, 3 contre 3 souris     : p = 0.16' },
    { t: 'p', text: 'Mêmes mesures, même écart entre les moyennes (11,0 contre 12,4). Seule change la réponse à « qu’est-ce qu’une observation ? ». Regardez les souris : S2, témoin, est à 12,0 ; S5, traitée, à 11,3. La variation entre animaux est du même ordre que l’effet cherché. L’analyse A ne la voit pas.' },
    { t: 'views', title: 'Le même tableau, compté de deux façons', labels: ['Par cellule', 'Par souris'], notes: [
      'Quinze observations par groupe : l’écart paraît indiscutable, p = 0,0001.',
      'Trois observations par groupe. S2, témoin, dépasse S5, traitée : p = 0,16, on ne peut pas conclure.',
    ], lines: [
      ['Témoins : ', { a: '15 valeurs, de 9,8 à 12,3', b: 'S1 10,1 ; S2 12,0 ; S3 11,0' }],
      ['Traitées : ', { a: '15 valeurs, de 11,1 à 13,4', b: 'S4 12,7 ; S5 11,3 ; S6 13,2' }],
      ['Moyennes : 11,0 contre 12,4'],
      ['Ce que l’on annonce : ', { a: 'n = 15 par groupe', b: 'n = 3 par groupe, 5 cellules par souris' }],
    ], caption: 'Aucune mesure n’a changé d’une vue à l’autre. Données fictives.' },
    { t: 'p', text: 'L’analyse B n’est pas la seule possible. Un **modèle mixte**, avec la souris en effet aléatoire, utilise toutes les mesures sans tricher sur leur indépendance. Avec trois souris par groupe, il ne fera pas de miracle : la vraie solution est d’ajouter des animaux, pas des cellules. Et p = 0,16 ne démontre pas l’absence d’effet. Cela dit que cette expérience ne permet pas de conclure.' },
    { t: 'h', text: 'Décrire l’expérience avant les données' },
    { t: 'p', text: 'L’assistant n’a pas commis de faute de calcul. Il a reçu un tableau sans histoire. Dites-lui comment les données sont nées, et demandez-lui de **contester** votre analyse avant de la lancer.' },
    { t: 'prompt', title: 'Demande · Choisir l’analyse sans les résultats', text: 'Je ne te donne pas les données, seulement le plan.\nQuestion : le traitement X augmente-t-il l’intensité de fluorescence ?\nCe qui a été tiré au sort : 6 souris, 3 par groupe. Traitement donné à la souris.\nMesures : 5 cellules par souris, choisies par la même personne, qui connaissait le groupe.\nMêmes jour, lot de réactif et microscope.\n1. Quelle est l’unité expérimentale ? Quel est le n de chaque groupe ?\n2. Quelles analyses respectent cette structure ? Donne deux options, avec leurs hypothèses.\n3. Quelles analyses courantes seraient fausses ici, et pourquoi ?\n4. Quels biais ce plan laisse-t-il ouverts, que l’analyse ne corrigera pas ?\n5. Que peut-on conclure au mieux avec ce n ?' },
    { t: 'p', text: 'La quatrième question fera remonter un problème que les statistiques ne répareront pas : la personne qui choisissait les cellules connaissait le groupe. Pour la prochaine expérience, la mesure doit se faire **en aveugle**.' },
    { t: 'table', title: 'Reconnaître son unité expérimentale', head: ['Expérience', 'Ce qui reçoit le traitement', 'n'], rows: [
      ['Méthode pédagogique testée dans 4 classes de 25 élèves', 'La classe', '4, pas 100'],
      ['Engrais sur 6 parcelles, 10 plants mesurés par parcelle', 'La parcelle', '6, pas 60'],
      ['Médicament chez 40 patients, mesuré à trois dates', 'Le patient', '40, pas 120'],
      ['Deux alliages, 3 coulées chacun, 8 éprouvettes par coulée', 'La coulée', '3 par alliage, pas 24'],
    ], note: 'Le piège est identique dans un laboratoire de biologie, d’agronomie, de sciences sociales ou de matériaux.' },
    { t: 'h', text: 'Le danger de la conversation' },
    { t: 'p', text: 'Un assistant ne se lasse jamais. « Et si on retire ce point ? Et en logarithme ? Et seulement les femelles ? » Chaque essai prend dix secondes. Or, avec dix tests indépendants sans aucun effet réel, la probabilité d’obtenir au moins un p inférieur à 0,05 atteint **40 %** ; avec vingt tests, **64 %**. La conversation garde la trace de tous ces essais. L’article, en général, n’en montre qu’un.' },
    { t: 'callout', tone: 'tip', title: 'Une page, datée, avant d’ouvrir les données', text: 'Écrivez l’hypothèse, le critère principal, l’unité expérimentale, le test, les règles d’exclusion et ce que vous ferez si les hypothèses du test ne tiennent pas. Déposez cette page (préenregistrement, ou simple fichier daté dans votre dépôt). Tout le reste devient **exploratoire**, et s’annonce comme tel. L’exploration est légitime ; la déguiser ne l’est pas.' },
    { t: 'sort', title: 'Exercice 1 · Prévu, exploratoire ou à refuser ?', instructions: 'Le plan de Rémi prévoit : comparaison des moyennes par souris, exclusion des cellules saturées (intensité maximale du capteur).', columns: ['Prévu', 'Exploratoire, à annoncer', 'À refuser'], items: [
      { text: 'Retirer deux cellules saturées, dans les deux groupes', col: 0, why: 'Règle écrite à l’avance, appliquée partout.' },
      { text: 'Retirer la souris S5 parce qu’elle « ne répond pas »', col: 2, why: 'On exclut un résultat, pas une erreur. Sans motif technique indépendant, c’est fabriquer l’effet.' },
      { text: 'Regarder si l’effet dépend de la taille des cellules', col: 1, why: 'Question intéressante, née des données. Elle appelle une nouvelle expérience.' },
      { text: 'Essayer cinq tests et garder le plus significatif', col: 2, why: 'Le seuil de 5 % n’a plus de sens après sélection.' },
      { text: 'Comparer les moyennes par souris avec un test de Welch', col: 0, why: 'C’est l’analyse annoncée.' },
    ] },
    { t: 'h', text: 'Un résultat que l’on peut relancer' },
    { t: 'p', text: 'Un chiffre obtenu dans une conversation n’est pas reproductible : ni vous ni l’assistant ne referez exactement le même chemin. Demandez toujours un **script**, pas un résultat, puis exécutez-le vous-même.' },
    { t: 'prompt', title: 'Demande · Script d’analyse reproductible', text: 'Écris analyse.py selon le plan ci-joint, sans t’en écarter.\nLis donnees_brutes.csv sans le modifier. Chaque exclusion est écrite dans exclusions.csv avec son motif.\nAffiche : n par groupe AU NIVEAU DE LA SOURIS, moyennes, écart avec intervalle de confiance à 95 %, puis p.\nFigure : un point par souris, et les cellules en clair derrière.\nFixe les graines aléatoires et écris les versions des bibliothèques dans un fichier.\nSi une hypothèse du test n’est pas vérifiable avec ce n, écris-le au lieu de conclure.' },
    { t: 'p', text: 'La figure demandée fait la moitié du travail. Avec six points au lieu de trente, le lecteur voit immédiatement ce que vaut la conclusion. Un diagramme en barres avec des étoiles le cacherait.' },
    { t: 'spot', title: 'Exercice 2 · Le paragraphe de résultats', instructions: 'L’assistant a rédigé ceci à partir de l’analyse B. Touchez les passages à corriger.', segments: [
      { text: 'L’intensité moyenne était de 12,4 chez les souris traitées et de 11,0 chez les témoins.' },
      { text: '(n = 15 par groupe).', wrong: 'L’unité est la souris : n = 3 par groupe, 5 cellules mesurées par souris.' },
      { text: 'La différence n’atteignait pas le seuil fixé (test de Welch, p = 0,16).' },
      { text: 'Le traitement n’a donc aucun effet sur l’intensité.', wrong: 'Une absence de preuve n’est pas une preuve d’absence. Avec trois animaux par groupe, un effet réel peut passer inaperçu.' },
      { text: 'On observe toutefois une forte tendance à la significativité.', wrong: 'Formule creuse. Donnez l’écart et son intervalle de confiance, et laissez le lecteur juger.' },
      { text: 'Les cellules ont été choisies par une personne connaissant le groupe, ce qui limite l’interprétation.' },
    ], lesson: 'Le calcul était bon, la rédaction l’a trahi deux fois, dans deux sens opposés. Relisez chaque phrase en demandant : quel nombre la soutient ?' },
    { t: 'checklist', title: 'Exercice 3 · Sur vos données', instructions: 'Choisissez une analyse déjà faite, de préférence publiée ou présentée.', items: [
      'Écrire en une phrase ce qui a reçu le traitement ou la condition.',
      'Compter n à ce niveau, et comparer avec le n annoncé.',
      'Décrire le plan à un assistant sans les données, et lire ses objections.',
      'Faire produire un script et vérifier qu’il redonne le résultat connu.',
      'Lister tous les tests essayés, y compris ceux que vous n’avez pas montrés.',
      'Vérifier que les données envoyées ne contiennent rien de personnel ni de confidentiel.',
    ] },
    { t: 'keypoints', items: [
      'Demandez-vous ce qui a reçu le traitement : c’est votre n.',
      'Donnez le plan d’expérience avant les données.',
      'Dix essais sans effet réel donnent 40 % de chances d’un faux positif.',
      'Demandez un script, pas un résultat.',
      'p = 0,16 signifie « nous ne pouvons pas conclure », pas « aucun effet ».',
    ] },
  ],
  quiz: [
    { q: 'Un engrais est testé sur 8 parcelles (4 par groupe), avec 20 plants mesurés par parcelle. Quel est le n par groupe ?', options: ['80', '20', '4'], answer: 2, explain: 'L’engrais est appliqué à la parcelle. Les 80 plants précisent la valeur de chaque parcelle, ils ne créent pas de répétitions.' },
    { q: 'Comment augmenter vraiment la puissance de l’expérience de Rémi ?', options: ['Ajouter des souris', 'Mesurer 50 cellules par souris', 'Essayer un test plus sensible'], answer: 0, explain: 'La variation entre souris domine. Davantage de cellules précise la moyenne de trois animaux qui restent trois.' },
    { q: 'Vous testez quinze sous-groupes et l’un donne p = 0,03. Que faites-vous ?', options: ['Vous le présentez comme résultat principal', 'Vous le signalez comme exploratoire, avec le nombre de tests réalisés', 'Vous n’en parlez pas'], answer: 1, explain: 'Un résultat de ce type est attendu par hasard. Il peut orienter une nouvelle expérience, à condition d’être présenté comme tel.' },
    { q: 'Pourquoi demander l’analyse sans montrer les données ?', options: ['Pour économiser du temps de calcul', 'Parce que l’assistant ne sait pas lire un tableau', 'Pour choisir la méthode d’après le plan, et non d’après le résultat'], answer: 2, explain: 'Vous évitez de préférer, même sans le vouloir, l’analyse qui arrange.' },
  ],
};
