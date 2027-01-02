import type { Module } from '../types';

/** A24 · Traducteur : terminologie et cohérence. Le script et son résultat ont été exécutés (Python 3). */
export const traducteurTerminologie: Module = {
  slug: 'traducteur-tenir-la-terminologie',
  code: 'A24',
  title: 'Traducteur : tenir une terminologie sur 80 000 mots',
  minutes: 30,
  updated: '2027-01-02',
  summary: 'Construire un glossaire qui lève les ambiguïtés, le donner à la machine, puis contrôler par un script ce qu’elle en a fait.',
  objectives: [
    'Extraire les candidats termes d’un corpus et faire le tri',
    'Rédiger une fiche qui précise quand ne pas utiliser un équivalent',
    'Contrôler l’application du glossaire sur tous les segments',
    'Gérer les exceptions sans dégrader le texte',
  ],
  blocks: [
    { t: 'situation', who: 'Thomas, traducteur pour un fabricant de pompes industrielles', text: '80 000 mots de manuels, trois traducteurs, un modèle de langue. À la relecture, « bearing » est devenu « palier », « roulement » et « portée ». « Lockout » est rendu par « verrouillage », alors que l’usine parle de consignation, une procédure de sécurité précise. Chaque phrase, prise seule, est défendable. Ensemble, elles décrivent une machine qui n’existe pas.' },
    { t: 'p', text: 'Un modèle traduit segment par segment, ou par blocs. Il choisit chaque fois l’équivalent le plus probable, pas celui que votre client a choisi. Lui fournir un glossaire aide beaucoup, sans rien garantir. Il faut donc trois choses : des termes **décidés**, une consigne **claire** et un contrôle **systématique**.' },
    { t: 'h', text: 'Décider les termes' },
    { t: 'prompt', title: 'Demande · Candidats termes', text: 'Voici 20 pages du manuel source et 40 segments déjà validés par le client.\nRelève les termes techniques qui reviennent au moins trois fois.\nPour chacun : deux contextes cités avec le numéro de segment, équivalent déjà employé dans les segments validés (ou « aucun »), ambiguïté possible.\nClasse à part les termes liés à la sécurité.\nNe propose un équivalent que si un segment validé le montre.' },
    { t: 'p', text: 'Thomas passe de 210 candidats à 64 termes. Il écarte les mots courants, et fait trancher les termes de sécurité par le service technique du client. La colonne la plus utile de ses fiches est celle que personne ne remplit : **quand ne pas l’utiliser**.' },
    { t: 'table', title: 'Trois fiches du glossaire', head: ['Terme', 'Équivalent', 'Domaine', 'Ne pas utiliser quand'], rows: [
      ['bearing', 'palier', 'Ligne d’arbre de la pompe', 'Il s’agit de la pièce à billes : « roulement ». Dans « bearing load » : « charge sur palier »'],
      ['lockout', 'consignation', 'Sécurité, interventions', 'Il s’agit du verrouillage du clavier de commande'],
      ['seal', 'garniture mécanique', 'Étanchéité de l’arbre', 'Il s’agit d’un joint plat ou torique : « joint »'],
    ], note: 'Choix fictifs d’un client fictif. Chaque entreprise a son usage.' },
    { t: 'compare', bad: { label: 'Glossaire à deux colonnes', text: 'bearing = palier\nseal = garniture mécanique\nlockout = consignation' }, good: { label: 'Glossaire qui décide', text: 'seal = garniture mécanique (étanchéité de l’arbre tournant). Exception : « O-ring seal » et « flange seal » = joint. Terme validé par le service technique le 12 mars.' } },
    { t: 'h', text: 'Contrôler par un script' },
    { t: 'p', text: 'Les logiciels de traduction assistée ont un contrôle terminologique intégré : utilisez-le. Le script ci-dessous en montre le principe, et sert quand vous ne recevez qu’un tableau. Le fichier « segments.csv » contient deux colonnes, « source » et « cible ».' },
    { t: 'code', title: 'termes.py', text: `import csv

glossaire = {"bearing": "palier", "shaft": "arbre", "lockout": "consignation"}

with open("segments.csv", encoding="utf-8") as f:
    for n, ligne in enumerate(csv.DictReader(f), start=1):
        source, cible = ligne["source"].lower(), ligne["cible"].lower()
        for terme, attendu in glossaire.items():
            if terme in source and attendu not in cible:
                print(f"segment {n} : « {terme} » sans « {attendu} »")` },
    { t: 'table', title: 'Six segments d’essai', head: ['N°', 'Source', 'Cible', 'Signalé ?'], rows: [
      ['1', 'Remove the bearing cover.', 'Déposer le couvercle de palier.', 'Non'],
      ['2', 'Check the bearing temperature.', 'Contrôler la température du roulement.', '**Oui**, à juste titre'],
      ['3', 'Apply lockout before opening.', 'Procéder au verrouillage avant ouverture.', '**Oui**, erreur de sécurité'],
      ['4', 'The shaft must not rotate.', 'L’arbre ne doit pas tourner.', 'Non'],
      ['5', 'Lubricate both bearings.', 'Graisser les deux paliers.', 'Non'],
      ['6', 'Bearing load: 12 kN.', 'Charge portante : 12 kN.', '**Oui**, et le glossaire prévoyait le cas'],
    ], note: 'Résultat obtenu en exécutant le script.' },
    { t: 'p', text: 'Trois alertes, trois vraies erreurs. Sur 80 000 mots, le script produira aussi des **fausses alertes** : pronom à la place du nom, pluriel irrégulier (« travaux » pour « travail »), synonyme voulu. Et il laissera passer l’essentiel : un terme juste dans une phrase fausse. C’est un filet, pas une relecture.' },
    { t: 'flow', title: 'Une décision, appliquée partout', nodes: [
      { label: 'Corpus', icon: 'document' },
      { label: 'Glossaire', icon: 'humain', kind: 'humain' },
      { label: 'Traduction', icon: 'ia' },
      { label: 'Script', icon: 'tableur' },
      { label: 'Livraison', icon: 'valide', kind: 'humain' },
    ], steps: [
      { at: 0, text: 'Les termes candidats sont relevés avec leurs contextes.', sample: '210 candidats' },
      { at: 1, text: 'Le traducteur et le client tranchent.', sample: '64 termes, avec exceptions', gate: 'Les termes de sécurité sont validés' },
      { at: 2, text: 'Le modèle traduit avec le glossaire.' },
      { at: 3, text: 'Le script signale chaque écart.', sample: 'segment 6 : « bearing » sans « palier »' },
      { at: 1, text: 'L’écart révèle une fiche incomplète. On précise l’exception.', sample: 'bearing load = charge sur palier' },
      { at: 3, text: 'Le contrôle repasse sur tous les segments.' },
      { at: 4, text: 'Le glossaire est livré avec la traduction.' },
    ], loop: { from: 3, to: 1, label: 'Préciser' }, caption: 'Chaque alerte améliore soit le texte, soit le glossaire. Projet fictif.' },
    { t: 'callout', tone: 'tip', title: 'Donner le glossaire utile, pas le glossaire entier', text: 'Pour chaque lot, ne joignez que les termes présents dans ce lot, avec leurs exceptions. La consigne reste courte, et le modèle la suit mieux. Ajoutez le segment validé qui montre le terme en situation.' },
    { t: 'callout', tone: 'warn', title: 'Le piège du remplacement global', text: 'Remplacer partout « joint » par « garniture mécanique » crée « une garniture mécanique torique », et des accords faux : « le joint usé » devient « le garniture mécanique usé ». Corrigez segment par segment, à partir de la liste d’alertes.' },
    { t: 'spot', title: 'Exercice 1 · Appliquez le glossaire', instructions: 'Avec les trois fiches ci-dessus, touchez les passages fautifs.', segments: [
      { text: 'Avant toute intervention, procéder à la consignation de la pompe.' },
      { text: 'Déposer la garniture mécanique torique du couvercle.', wrong: 'Source : « O-ring seal ». L’exception s’applique : joint torique.' },
      { text: 'Vérifier que l’arbre tourne librement dans ses paliers.' },
      { text: 'Pour éviter une saisie involontaire, activer la consignation du clavier.', wrong: 'Source : « keypad lockout ». C’est un verrouillage, pas une procédure de sécurité.' },
      { text: 'Remplacer les billes du palier si elles sont marquées.', wrong: 'La pièce à billes est un roulement.' },
    ], lesson: 'Les trois fautes viennent d’un glossaire appliqué sans ses exceptions. Un script à deux colonnes les aurait toutes validées.' },
    { t: 'checklist', title: 'Exercice 2 · Votre prochain glossaire', instructions: 'Commencez petit : vingt termes bien décidés valent mieux que deux cents listés.', items: [
      'Relever les candidats dans la source et dans les traductions déjà validées.',
      'Faire valider les termes de sécurité par le client, par écrit.',
      'Remplir la colonne « ne pas utiliser quand ».',
      'Lancer un contrôle sur tous les segments.',
      'Corriger la fiche avant de corriger le texte, si l’alerte vient d’elle.',
      'Préciser dans le contrat à qui appartient le glossaire.',
    ] },
    { t: 'keypoints', items: [
      'Le modèle choisit le mot probable, pas celui du client.',
      'Une bonne fiche dit aussi quand ne pas utiliser le terme.',
      'Contrôlez tous les segments, pas un échantillon.',
      'Un script repère les termes absents, pas les phrases fausses.',
      'Jamais de remplacement global.',
    ] },
  ],
  quiz: [
    { q: 'Le script ne signale rien sur un chapitre. Que savez-vous ?', options: ['Le chapitre est bien traduit', 'Les équivalents attendus apparaissent là où le terme source apparaît', 'Le glossaire est complet'], answer: 1, explain: 'Rien de plus. Une négation perdue ou un terme absent du glossaire passe sans alerte.' },
    { q: 'Dix alertes concernent le même terme, et vos dix traductions vous semblent justes. Que faites-vous ?', options: ['Vous complétez la fiche avec l’exception', 'Vous supprimez le terme du glossaire', 'Vous remplacez partout par le terme du glossaire'], answer: 0, explain: 'L’usage réel révèle une fiche incomplète. Faites confirmer l’exception par le client.' },
    { q: 'Qui doit trancher entre « verrouillage » et « consignation » ?', options: ['Le modèle, selon la fréquence', 'Le traducteur, selon son goût', 'Le service technique du client'], answer: 2, explain: 'Le mot désigne une procédure de sécurité dans l’usine. Le traducteur pose la question, le client décide.' },
    { q: 'Pourquoi joindre un segment validé avec chaque terme ?', options: ['Pour allonger la consigne', 'Pour montrer le terme dans une vraie phrase, avec sa construction', 'Pour éviter de relire'], answer: 1, explain: 'L’exemple fixe l’article, la préposition et le registre, qu’une paire de mots ne donne pas.' },
  ],
};
