import type { Module } from '../types';

/** A12 · Ingénieur : dépouiller un essai avec un script généré. Le code et les résultats du module ont été exécutés. */
export const ingenieurEssais: Module = {
  slug: 'ingenieur-depouiller-un-essai',
  code: 'A12',
  title: 'Ingénieur : dépouiller un essai avec un script que l’on peut défendre',
  minutes: 35,
  updated: '2027-01-02',
  summary: 'Un essai de traction, un module d’Young à 51 GPa pour de l’acier : faire écrire le dépouillement par une IA, puis le vérifier par les unités, l’ordre de grandeur et un cas connu.',
  objectives: [
    'Demander un script de dépouillement lisible, avec unités et hypothèses explicites',
    'Repérer une erreur physique dans un calcul qui s’exécute sans message',
    'Valider un script sur des données dont on connaît la réponse',
    'Documenter un résultat pour qu’un collègue le refasse dans un an',
  ],
  blocks: [
    { t: 'situation', who: 'Bastien, ingénieur d’essais dans un bureau d’études en mécanique', text: 'Dix points de mesure, une éprouvette d’acier de 10 mm de diamètre. Bastien charge le fichier dans un assistant et demande le module d’Young. Réponse : « **51,4 GPa**, avec un R² de 0,99996, ce qui traduit une excellente qualité de mesure. » Une belle courbe l’accompagne. Le rapport est presque prêt. L’acier est à environ 210.' },
    { t: 'p', text: 'Le R² est vrai. Il dit que les points sont alignés, pas que la pente est juste. L’erreur est ailleurs : le script a pris le diamètre pour un rayon, la section est quatre fois trop grande, la contrainte et le module quatre fois trop petits. Rien n’a planté, et rien n’a prévenu.' },
    { t: 'h', text: 'Les données' },
    { t: 'code', title: 'traction.csv', text: `force_kN,allongement_mm
2,0.0066
4,0.0126
6,0.0187
8,0.0250
10,0.0312
12,0.0371
14,0.0436
16,0.0497
18,0.0560
20,0.0622` },
    { t: 'p', text: 'Force en kilonewtons, allongement en millimètres mesuré par un extensomètre de 50 mm de base. Ces deux phrases valent autant que le fichier. Un assistant qui ne les connaît pas choisira une unité, et ne vous dira pas toujours laquelle.' },
    { t: 'compare', bad: { label: 'Demande risquée', text: 'Voici mon essai de traction, calcule le module d’Young et fais un graphique.' }, good: { label: 'Demande défendable', text: 'Écris un script Python, bibliothèque standard seulement. Entrée : traction.csv, force en kN, allongement en mm sur une base de 50 mm. Éprouvette cylindrique, DIAMÈTRE 10,0 mm. Convertis en N, mm et MPa, en écrivant l’unité à côté de chaque grandeur. Module par régression sur les 10 points, domaine élastique. Affiche section, contrainte maximale, module, ordonnée à l’origine et plus grand résidu. Ne commente pas la qualité de l’essai.' } },
    { t: 'code', title: 'module_young.py', text: `import csv, math

D0_MM = 10.0   # diamètre mesuré au pied à coulisse
L0_MM = 50.0   # base de l'extensomètre

section_mm2 = math.pi * D0_MM**2 / 4
with open("traction.csv") as f:
    lignes = [(float(l["force_kN"]), float(l["allongement_mm"])) for l in csv.DictReader(f)]

contrainte = [f * 1000 / section_mm2 for f, _ in lignes]   # N / mm² = MPa
deformation = [a / L0_MM for _, a in lignes]               # sans unité

n = len(lignes)
me, mc = sum(deformation) / n, sum(contrainte) / n
pente = (sum((e - me) * (c - mc) for e, c in zip(deformation, contrainte))
         / sum((e - me) ** 2 for e in deformation))
ordonnee = mc - pente * me
residus = [c - (pente * e + ordonnee) for e, c in zip(deformation, contrainte)]

print(f"Section            {section_mm2:.2f} mm²")
print(f"Contrainte max     {contrainte[-1]:.1f} MPa")
print(f"Module (pente)     {pente / 1000:.1f} GPa")
print(f"Ordonnée à 0       {ordonnee:.2f} MPa")
print(f"Résidu le plus grand {max(map(abs, residus)):.2f} MPa")` },
    { t: 'code', title: 'Ce que le script affiche', text: 'Section            78.54 mm²\nContrainte max     254.6 MPa\nModule (pente)     205.8 GPa\nOrdonnée à 0       -0.98 MPa\nRésidu le plus grand 1.09 MPa' },
    { t: 'h', text: 'Quatre contrôles, dans cet ordre' },
    { t: 'table', title: 'De dix secondes à dix minutes', head: ['Contrôle', 'Ce que l’on fait', 'Ce qu’il attrape ici'], rows: [
      ['1. Unité', 'N ÷ mm² = MPa ; déformation sans unité ; pente en MPa', 'Un oubli du facteur 1 000 entre kN et N'],
      ['2. Ordre de grandeur', '20 000 N ÷ 78,5 mm² ≈ 255 MPa, à la main', 'La section quatre fois trop grande (63,7 MPa)'],
      ['3. Valeur connue', 'Acier : environ 200 à 210 GPa', '51,4 GPa est impossible pour cet acier'],
      ['4. Cas témoin', 'Des données fabriquées avec un module de 100 GPa', 'Toute erreur de formule, même sur un matériau inconnu'],
    ] },
    { t: 'p', text: 'Le quatrième contrôle est le seul qui fonctionne encore quand vous ne connaissez pas la réponse, par exemple sur un composite nouveau. Fabriquez un fichier dont vous avez **choisi** le résultat, passez-le dans le script, et vérifiez qu’il le retrouve.' },
    { t: 'prompt', title: 'Demande · Fichier témoin', text: 'Écris un script séparé qui génère temoin.csv, au même format que traction.csv, pour un matériau fictif : module 100 GPa exactement, diamètre 10 mm, base 50 mm, dix forces de 2 à 20 kN.\nCalcule l’allongement à partir de la loi de Hooke, sans importer ni relire module_young.py.\nAjoute une seconde version avec un bruit de ±0,0002 mm.\nJe lancerai module_young.py sur les deux fichiers et j’attends 100,0 GPa, puis une valeur proche.' },
    { t: 'callout', tone: 'tip', title: '« Sans relire module_young.py »', text: 'Si le témoin est écrit à partir du script, il reproduit son erreur et le contrôle réussit à tort. Ouvrez une nouvelle conversation, ou écrivez la formule vous-même : allongement = F × L0 ÷ (E × S).' },
    { t: 'h', text: 'Les détails qui changent un résultat' },
    { t: 'p', text: 'Le script est juste. Il reste à savoir ce que vaut 205,8. Trois points méritent votre attention, et aucun assistant ne les devinera depuis le fichier.' },
    { t: 'list', items: [
      '**Pente ou rapport ?** Contrainte divisée par déformation au premier point donne 192,9 GPa, au lieu de 205,8 par la pente. L’écart vient d’un léger décalage à l’origine, visible dans l’ordonnée de −0,98 MPa. La pente s’en affranchit.',
      '**Le diamètre.** Une incertitude de ±0,02 mm sur 10 mm fait ±0,4 % sur la section, donc environ ±0,8 GPa sur le module. Écrire « 205,775 GPa » n’a aucun sens.',
      '**Le domaine.** La régression suppose que les dix points sont élastiques. Regardez les résidus : s’ils dessinent une courbe en fin de chargement, le dernier point est peut-être déjà au-delà.',
    ] },
    { t: 'flow', title: 'Du fichier au chiffre signé', nodes: [
      { label: 'Mesures', icon: 'tableur' },
      { label: 'Script', icon: 'ia' },
      { label: 'Témoin', icon: 'oeil' },
      { label: 'Calcul main', icon: 'humain', kind: 'humain' },
      { label: 'Rapport', icon: 'document' },
    ], steps: [
      { at: 0, text: 'Le fichier brut est conservé, en lecture seule, avec ses unités.', sample: 'traction.csv · kN et mm' },
      { at: 1, text: 'L’assistant écrit un script court, unités en commentaire.', sample: 'module : 51,4 GPa' },
      { at: 2, text: 'Le script passe sur un matériau fictif dont la réponse est connue.', sample: 'attendu 100 · obtenu 25' },
      { at: 1, text: 'Un facteur quatre : le diamètre servait de rayon. Correction.', sample: 'section = π d² / 4' },
      { at: 2, text: 'Nouveau passage du témoin.', sample: 'attendu 100 · obtenu 100' },
      { at: 3, text: 'Vous refaites un point à la main.', sample: '20 000 N ÷ 78,5 mm² = 255 MPa', gate: 'Mon calcul tombe sur le même chiffre' },
      { at: 4, text: 'Le résultat part avec son incertitude, sa méthode et la version du script.', sample: '206 ± 1 GPa' },
    ], loop: { from: 2, to: 1, label: 'Corriger' }, caption: 'Un script qui s’exécute n’est pas un script juste : le témoin fait la différence. L’incertitude affichée ne couvre ici que le diamètre.' },
    { t: 'spot', title: 'Exercice 1 · Relisez ce dépouillement', instructions: 'Un assistant commente un essai de débit de pompe : 120 L/min mesurés, tuyau de 25 mm de diamètre intérieur. Touchez les passages faux.', segments: [
      { text: 'Débit : 120 L/min, soit 2,0 L/s, soit 0,002 m³/s.' },
      { text: 'Section du tuyau : π × 0,025² = 0,00196 m².', wrong: 'Le diamètre est utilisé comme rayon. Section correcte : π × 0,025² ÷ 4 = 0,000491 m².' },
      { text: 'Vitesse : débit divisé par section.' },
      { text: 'Soit 1,0 m/s, valeur usuelle en refoulement.', wrong: 'Avec la bonne section, la vitesse est de 4,1 m/s. La phrase « valeur usuelle » rassure sur un résultat faux.' },
      { text: 'Les cinq mesures sont très proches (écart de 0,4 %).' },
      { text: 'Le débitmètre est donc exact à 0,4 %.', wrong: 'Confusion entre répétabilité et justesse. Un débitmètre mal étalonné peut donner cinq fois la même valeur fausse.' },
    ], lesson: 'Méfiez-vous des adjectifs : « usuelle », « excellente », « cohérente ». Ils remplacent un contrôle par une impression.' },
    { t: 'h', text: 'Laisser une trace' },
    { t: 'table', title: 'Ce que contient le dossier de l’essai', head: ['Élément', 'Pourquoi'], rows: [
      ['Fichier brut, jamais modifié', 'Revenir au point de départ'],
      ['Script et numéro de version', 'Refaire le calcul à l’identique'],
      ['Fichier témoin et son résultat', 'Montrer que le script a été validé'],
      ['Un point calculé à la main', 'Prouver qu’une personne a compris'],
      ['Mention de l’outil d’IA et de la relecture', 'Dire qui répond du résultat'],
    ], note: 'Dans un laboratoire accrédité ISO/IEC 17025, la validation des logiciels et feuilles de calcul fait partie des exigences. Voyez votre responsable qualité avant d’introduire un script généré.' },
    { t: 'checklist', title: 'Exercice 2 · Sur un essai déjà rendu', instructions: 'Reprenez un dépouillement ancien dont le résultat est validé.', items: [
      'Écrire les deux phrases qui décrivent les colonnes et les unités.',
      'Faire produire le script, sans donner le résultat attendu.',
      'Comparer avec le rapport d’origine.',
      'Fabriquer un fichier témoin dans une conversation séparée.',
      'Introduire une erreur de facteur 1 000 et vérifier lequel de vos contrôles l’attrape.',
      'Estimer l’incertitude due à la cote la moins bien connue.',
    ] },
    { t: 'keypoints', items: [
      'Un R² de 0,9999 ne dit rien de la justesse du résultat.',
      'Unité, ordre de grandeur, valeur connue, cas témoin : dans cet ordre.',
      'Le témoin se construit indépendamment du script.',
      'Un chiffre s’écrit avec son incertitude, pas avec toutes ses décimales.',
      'Conservez brut, script, témoin et calcul à la main.',
    ] },
  ],
  quiz: [
    { q: 'Votre module est quatre fois trop faible. Quelle erreur vérifiez-vous en premier ?', options: ['Un diamètre pris pour un rayon', 'Un oubli de conversion kN vers N', 'Un mauvais réglage du graphique'], answer: 0, explain: 'La section varie avec le carré du diamètre : doubler donne un facteur 4. Un oubli kN/N donnerait un facteur 1 000.' },
    { q: 'Comment valider un script sur un matériau inconnu ?', options: ['En regardant le R²', 'En demandant à l’assistant de relire son code', 'En l’appliquant à des données fabriquées dont la réponse est connue'], answer: 2, explain: 'Le cas témoin est indépendant du matériau. La relecture par l’outil qui a écrit le code n’est pas un contrôle indépendant.' },
    { q: 'Cinq mesures donnent 12,01 – 12,02 – 12,01 – 12,00 – 12,01. Que savez-vous ?', options: ['Que la valeur vraie est 12,01', 'Que la mesure est répétable', 'Que l’appareil est bien étalonné'], answer: 1, explain: 'La répétabilité ne dit rien d’un décalage systématique. Il faut un étalon.' },
    { q: 'Comment présenter un module calculé à 205,775 avec ±0,8 GPa d’incertitude ?', options: ['205,775 GPa', '200 GPa', '206 ± 1 GPa, avec la source de l’incertitude'], answer: 2, explain: 'Les décimales affichées doivent correspondre à ce que l’on sait. Précisez aussi ce que l’incertitude ne couvre pas.' },
  ],
};
