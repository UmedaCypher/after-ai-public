import type { Module } from '../types';

/** A27 · Monteur : sous-titres. Limites de la charte de 2011 ; script et résultat exécutés (Python 3). */
export const monteurSousTitres: Module = {
  slug: 'monteur-sous-titrer-pour-etre-lu',
  code: 'A27',
  title: 'Monteur : des sous-titres que l’on a le temps de lire',
  minutes: 30,
  updated: '2027-01-02',
  summary: 'La transcription automatique est presque juste, et presque illisible. Condenser sans trahir, contrôler la vitesse de lecture par un script et préparer les versions étrangères.',
  objectives: [
    'Distinguer transcription et sous-titrage',
    'Appliquer les limites de durée et de longueur de la charte française',
    'Contrôler un fichier SRT entier avec un script',
    'Préparer une traduction qui tient dans le même temps',
  ],
  blocks: [
    { t: 'situation', who: 'Léo, monteur d’un court documentaire de 26 minutes', text: 'Le logiciel a créé 412 sous-titres en quatre minutes. Les mots sont bons. À la projection test, une spectatrice sourde explique : « J’ai lu le film, je ne l’ai pas vu. » Les sous-titres suivent chaque « euh », débordent sur trois lignes et changent au milieu des phrases. Et rien ne signale la porte qui claque, alors que toute la scène en dépend.' },
    { t: 'p', text: 'Une **transcription** garde tous les mots. Un **sous-titre** donne le sens dans le temps disponible. On parle plus vite qu’on ne lit en regardant une image. Le logiciel fait bien la première étape. La seconde est un travail de montage.' },
    { t: 'h', text: 'Le temps de lire' },
    { t: 'p', text: 'En France, la référence pour le sous-titrage destiné aux personnes sourdes ou malentendantes reste la **charte de décembre 2011**, signée sous l’égide du CSA, devenu l’Arcom. Pour un programme enregistré, elle prévoit deux lignes au plus et des longueurs maximales selon la durée, avec une tolérance de 20 %.' },
    { t: 'table', title: 'Combien de signes, espaces compris ?', head: ['Durée affichée', 'Repère', 'Avec la tolérance de 20 %'], rows: [
      ['1 seconde', '12', '14'],
      ['2 secondes', '20', '24'],
      ['3 secondes', '36', '43'],
      ['4 secondes', '60', '72'],
    ], note: 'Les diffuseurs et les plateformes ont leurs propres cahiers des charges, parfois différents. Demandez celui du destinataire avant de commencer.' },
    { t: 'views', title: 'La même réplique, deux secondes à l’écran', labels: ['Transcrite', 'Sous-titrée'], notes: [
      '65 signes à lire en deux secondes, pour 24 au plus. Le spectateur décroche, ou ne regarde plus l’image.',
      '23 signes. Le refus et le moment sont gardés. Le reste passe par le visage de la comédienne.',
    ], lines: [
      [{ a: 'Je ne suis pas sûre que ce soit une bonne idée d’y aller ce soir.', b: 'Mauvaise idée, ce soir.' }],
    ], caption: 'Passez d’une vue à l’autre. Réplique d’exemple.' },
    { t: 'callout', tone: 'warn', title: 'Condenser n’est pas adoucir', text: 'Coupez les répétitions, les hésitations et ce que l’image montre déjà. Gardez la négation, le doute, le tutoiement, un gros mot s’il compte. Dans un documentaire, vous écrivez les paroles d’une personne réelle : si une coupe change sa position, allongez le sous-titre ou le plan.' },
    { t: 'h', text: 'Contrôler 412 sous-titres d’un coup' },
    { t: 'p', text: 'Exportez le fichier au format SRT. Ce script lit chaque bloc, calcule sa durée, et applique les repères du tableau. Entre deux repères, il suppose une progression régulière. Au-delà de quatre secondes, il prolonge à 15 signes par seconde : c’est notre choix, pas celui de la charte.' },
    { t: 'code', title: 'srt.py', text: `import re, sys

LIMITES = [(1, 12), (2, 20), (3, 36), (4, 60)]  # secondes, caractères
TOLERANCE = 1.20

def maxi(duree):
    if duree <= 1:
        return 12 * duree * TOLERANCE
    for (d1, c1), (d2, c2) in zip(LIMITES, LIMITES[1:]):
        if duree <= d2:
            return (c1 + (c2 - c1) * (duree - d1) / (d2 - d1)) * TOLERANCE
    return 15 * duree * TOLERANCE

def secondes(t):
    h, m, s = t.replace(",", ".").split(":")
    return int(h) * 3600 + int(m) * 60 + float(s)

for bloc in re.split(r"\\n\\s*\\n", open(sys.argv[1], encoding="utf-8-sig").read().strip()):
    numero, temps, *lignes = bloc.splitlines()
    debut, fin = (secondes(t) for t in temps.split(" --> "))
    signes, permis = sum(map(len, lignes)), maxi(fin - debut)
    if signes > permis or len(lignes) > 2:
        print(f"n° {numero} : {signes} signes, {permis:.0f} au plus, {len(lignes)} ligne(s)")` },
    { t: 'code', title: 'Résultat sur trois sous-titres d’essai', text: 'n° 1 : 64 signes, 24 au plus, 2 ligne(s)\nn° 2 : 19 signes, 18 au plus, 1 ligne(s)' },
    { t: 'p', text: 'Le numéro 1 est à réécrire : 64 signes sur deux lignes, pour deux secondes. Le numéro 2 dépasse d’un signe : prolongez-le de quelques images si le plan le permet. Le troisième est conforme. Sur le film entier, Léo passe de 412 sous-titres à relire à l’aveugle à une liste triée par urgence.' },
    { t: 'flow', title: 'Du son au sous-titre', nodes: [
      { label: 'Transcription', icon: 'ia' },
      { label: 'Condensation', icon: 'action', kind: 'humain' },
      { label: 'Script', icon: 'tableur' },
      { label: 'Projection', icon: 'oeil', kind: 'humain' },
      { label: 'Export', icon: 'valide' },
    ], steps: [
      { at: 0, text: 'Le logiciel transcrit et cale les textes.', sample: '412 sous-titres' },
      { at: 1, text: 'Noms propres corrigés, phrases condensées, coupes placées sur le sens.' },
      { at: 2, text: 'Le script liste les sous-titres trop rapides.', sample: 'n° 1 : 64 signes, 24 au plus' },
      { at: 1, text: 'Ceux-là seulement sont repris.' },
      { at: 2, text: 'La liste est vide.' },
      { at: 3, text: 'Visionnage sans le son, du début à la fin.', gate: 'J’ai suivi le film sans l’entendre' },
      { at: 4, text: 'Fichier séparé pour la diffusion, version incrustée pour les réseaux.' },
    ], loop: { from: 2, to: 1, label: 'Condenser' }, caption: 'Le script mesure la vitesse. Seule la projection montre si l’on comprend. Projet fictif.' },
    { t: 'h', text: 'Ce que le son raconte sans paroles' },
    { t: 'p', text: 'La charte associe une couleur à chaque source : **blanc** pour un personnage visible, **jaune** hors champ, **rouge** pour les sons, **magenta** pour la musique, **cyan** pour les pensées ou un commentaire, **vert** pour une langue étrangère. Un tiret marque le changement de locuteur. La transcription automatique ignore presque tout cela. N’indiquez que les sons utiles au récit : « Porte qui claque » compte ici, le bruit de circulation probablement pas.' },
    { t: 'h', text: 'Passer à l’anglais' },
    { t: 'p', text: 'Traduire le sous-titre condensé, sans le contexte, produit des contresens. Donnez à l’assistant la réplique complète **et** la contrainte de longueur.' },
    { t: 'prompt', title: 'Demande · Sous-titres traduits sous contrainte', text: 'Langue cible : anglais britannique.\nTableau joint : numéro, durée, nombre maximal de signes, réplique complète, sous-titre français, qui parle à qui, ce que montre l’image.\nPour chaque ligne, propose un sous-titre qui respecte le maximum, sur deux lignes au plus.\nCoupe les lignes entre deux groupes de mots, jamais entre un article et son nom.\nSi le sens ne tient pas, écris « TROP COURT », la version minimale et le nombre de signes nécessaire.\nNe change ni les numéros ni les durées. Signale chaque jeu de mots et chaque référence locale.' },
    { t: 'callout', tone: 'tip', title: 'Recomptez', text: 'Les modèles de langue comptent mal les signes. Repassez le script sur le fichier traduit, puis faites relire par une personne dont l’anglais est la langue maternelle.' },
    { t: 'spot', title: 'Exercice 1 · Relisez ces sous-titres', instructions: 'Documentaire, deux interlocuteurs. L’homme dit : « Franchement, le maire, moi, je lui en veux pas, il a fait ce qu’il a pu. » Touchez les problèmes.', segments: [
      { text: '« Je n’en veux pas au maire. » (1,8 s)', wrong: '26 signes pour environ 22 au plus à cette durée. Prolongez-le, ou condensez davantage.' },
      { text: '« Il a fait ce qu’il a pu. » (2,5 s)' },
      { text: '« Le maire a bien travaillé. » (2,5 s)', wrong: 'Contresens : « ce qu’il a pu » n’est pas un compliment.' },
      { text: '[Porte qui claque], en rouge' },
      { text: '« Elle est arrivée avec le / dossier sous le bras. »', wrong: 'La coupe sépare l’article de son nom. Coupez après « arrivée ».' },
    ], lesson: 'Trois défauts différents : la vitesse, le sens et la coupe. Le script n’aurait trouvé que le premier.' },
    { t: 'checklist', title: 'Exercice 2 · Sur trois minutes de votre film', instructions: 'Choisissez une scène dialoguée, avec un son important hors champ.', items: [
      'Demander le cahier des charges du diffuseur.',
      'Corriger d’abord tous les noms propres.',
      'Condenser, puis lancer le script.',
      'Visionner sans le son, en entier.',
      'Faire relire par une personne sourde ou malentendante, et la rémunérer.',
      'Conserver le fichier SRT à part, même si les sous-titres sont incrustés.',
    ] },
    { t: 'keypoints', items: [
      'Transcrire n’est pas sous-titrer.',
      'Deux secondes à l’écran : une vingtaine de signes.',
      'Condensez la forme, gardez la position de la personne.',
      'Le script mesure la vitesse, pas le sens.',
      'Visionnez sans le son avant de livrer.',
    ] },
  ],
  quiz: [
    { q: 'Un sous-titre de 50 signes reste trois secondes. Que faites-vous ?', options: ['Rien, il est conforme', 'Vous condensez, ou vous l’affichez plus longtemps', 'Vous réduisez la taille du texte'], answer: 1, explain: 'Trois secondes permettent 36 signes, 43 avec la tolérance.' },
    { q: 'Que vérifie le script ?', options: ['La longueur selon la durée, et le nombre de lignes', 'L’orthographe', 'La fidélité aux paroles'], answer: 0, explain: 'Le sens, les noms et les sons utiles demandent un visionnage.' },
    { q: 'Un personnage parle depuis la pièce voisine. Quelle couleur, selon la charte ?', options: ['Blanc', 'Rouge', 'Jaune'], answer: 2, explain: 'Blanc pour un personnage visible, jaune hors champ, rouge pour les sons.' },
    { q: 'Pourquoi donner la réplique complète pour traduire, et pas seulement le sous-titre ?', options: ['Pour obtenir un texte plus long', 'Parce que la condensation a pu retirer une information utile au sens', 'Pour que l’assistant compte mieux les signes'], answer: 1, explain: 'Le traducteur doit condenser à partir du sens, pas à partir d’un résumé.' },
  ],
};
