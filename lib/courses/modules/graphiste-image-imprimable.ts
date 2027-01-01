import type { Module } from '../types';

/** A2 · Graphiste : intégrer une image générée dans une commande imprimée. Outils : revue trimestrielle. */
export const graphisteImageImprimable: Module = {
  slug: 'graphiste-image-generee-fichier-imprimable',
  code: 'A2',
  title: 'Graphiste : de l’image générée au fichier que l’imprimeur accepte',
  minutes: 30,
  updated: '2027-01-02',
  summary: 'Une affiche de théâtre de bout en bout : pistes, éléments générés, composition, résolution réelle, couleurs imprimables et clauses à prévoir avec le client.',
  objectives: [
    'Calculer la résolution effective d’une image générée à sa taille d’impression',
    'Composer une image à partir d’éléments séparés plutôt que d’accepter une image finie',
    'Anticiper la conversion en CMJN des couleurs d’écran',
    'Documenter la part humaine et informer le client sur les droits et les métadonnées',
  ],
  blocks: [
    { t: 'situation', who: 'Malik, directeur artistique dans un studio de trois personnes', text: 'Un théâtre commande une affiche A2 pour une pièce sur une ville inondée. Malik a obtenu une image superbe : une salle à manger sous l’eau, des chaises qui flottent, une lumière bleu électrique. Le théâtre valide sur écran. L’imprimeur répond : « Image à 88 dpi, bleus hors gamme. On imprime ou vous reprenez ? »' },
    { t: 'p', text: 'L’image générée est un excellent point de départ et un mauvais point d’arrivée. Elle arrive à plat, en couleurs d’écran, dans une définition pensée pour le web, avec des détails faux que la taille va révéler. Le travail du graphiste commence là.' },
    { t: 'h', text: 'Le calcul à faire avant de montrer quoi que ce soit' },
    { t: 'p', text: 'La résolution effective est le nombre de pixels divisé par la taille imprimée en pouces. Un pouce vaut 2,54 cm. Le grand côté d’un A2 mesure 59,4 cm, soit 23,4 pouces. Une image de 2 048 pixels de haut y donne 2 048 ÷ 23,4 = **88 pixels par pouce**.' },
    { t: 'table', title: 'Ce que devient une image de 2 048 px sur son grand côté', head: ['Format imprimé', 'Pixels nécessaires à 300 ppp', 'Résolution effective', 'Verdict'], rows: [
      ['A5 (programme)', '1 748 × 2 480', '248 ppp', 'Utilisable, à contrôler'],
      ['A4 (flyer)', '2 480 × 3 508', '175 ppp', 'Juste : acceptable pour une image douce, pas pour du détail'],
      ['A2 (affiche)', '4 961 × 7 016', '88 ppp', 'Insuffisant pour une affiche lue de près'],
      ['120 × 176 cm (abribus)', '7 087 × 10 394 à 150 ppp', '30 ppp', 'Insuffisant ; demandez la résolution attendue par l’afficheur'],
    ], note: 'En janvier 2026, Adobe a porté à 2K la sortie du remplissage et de l’extension génératifs de Photoshop. La définition exacte dépend du modèle choisi : lisez toujours la taille du fichier obtenu.' },
    { t: 'p', text: 'L’agrandissement par IA comble une partie de l’écart. Dans Photoshop 2026, l’agrandissement génératif propose plusieurs modèles ; le modèle Topaz Gigapixel monte jusqu’à environ 56 mégapixels, davantage que les 35 mégapixels d’un A2 à 300 ppp. Mais agrandir ainsi, c’est **inventer du détail** : un tissu devient une texture plausible, une main peut gagner une articulation. Relisez à 100 %, zone par zone, puis sur une épreuve à l’échelle.' },
    { t: 'h', text: 'Générer des éléments, composer soi-même' },
    { t: 'p', text: 'Malik repart de son image comme d’un croquis. Il en tire une intention, puis reconstruit l’affiche en calques. Ce choix règle trois problèmes à la fois : chaque élément est généré à sa propre définition, chaque défaut se corrige isolément, et la composition est bien la sienne.' },
    { t: 'list', ordered: true, items: [
      '**Brief visuel en une phrase** : « une table dressée, sous un mètre d’eau, comme si le dîner continuait ».',
      '**Douze vignettes rapides**, pour choisir un cadrage et une lumière. Aucune ne sera livrée.',
      '**Éléments séparés** : la salle vide, les chaises une par une sur fond neutre, la surface de l’eau.',
      '**Photographie quand c’est possible** : la table et les verres du théâtre, pris au studio en une heure, avec la bonne lumière.',
      '**Composition dans Photoshop**, avec des calques nommés : source, outil, date.',
      '**Titre et textes en vectoriel** dans InDesign ou Illustrator, jamais dans l’image.',
    ] },
    { t: 'prompt', title: 'Demande · Générer un élément exploitable', text: 'Une seule chaise de bistrot en bois sombre, vue de trois quarts arrière, légèrement inclinée comme si elle flottait.\nLumière douce venant du haut à gauche, pas de contre-jour.\nObjet entier dans le cadre, marge tout autour, fond gris uni et uniforme.\nAucune ombre portée au sol, aucun autre objet, aucun texte.\nRendu photographique, profondeur de champ nette sur toute la chaise.' },
    { t: 'callout', tone: 'tip', title: 'Pourquoi un fond gris uni', text: 'Le détourage est plus propre, aucune couleur parasite ne borde l’objet, et la lumière se raccorde mieux. Notez la direction de la lumière dans le brief et répétez-la à l’identique dans chaque demande : c’est le défaut de montage que l’œil repère en premier.' },
    { t: 'h', text: 'Les bleus d’écran n’existent pas sur papier' },
    { t: 'p', text: 'Les générateurs produisent des images RVB, souvent très saturées. Les bleus électriques, les verts vifs et les violets lumineux sortent de la gamme imprimable en CMJN. N’attendez pas la conversion finale pour le découvrir.' },
    { t: 'list', items: [
      'Demandez à l’imprimeur son **profil** (pour du papier couché, souvent un profil de la famille PSO Coated) et sa consigne de fond perdu.',
      'Travaillez en RVB avec l’**épreuve des couleurs** activée sur ce profil, et l’avertissement de gamme pour localiser les zones perdues.',
      'Présentez au client la **version simulée**. S’il valide le bleu électrique de l’écran, il sera déçu par l’affiche.',
      'Si ce bleu porte toute l’idée, parlez d’un **ton direct** avec l’imprimeur, et chiffrez-le.',
    ] },
    { t: 'h', text: 'Ce que vous pouvez promettre au client' },
    { t: 'p', text: 'Un contrat de création cède habituellement des droits d’auteur. Or une image produite sans intervention humaine significative n’est pas protégée, selon le rapport remis au CSPLA en juillet 2026. Vous ne pouvez pas céder une exclusivité que vous n’avez pas. La composition, le choix, le montage et le dessin que vous apportez peuvent, eux, être défendus, à condition de pouvoir les montrer.' },
    { t: 'table', title: 'Le dossier de création de Malik', head: ['Élément', 'Ce qu’il conserve', 'À quoi cela sert'], rows: [
      ['Fichier en calques', 'Calques nommés, versions datées', 'Montrer les choix de composition'],
      ['Journal', 'Outil et modèle utilisés pour chaque élément généré', 'Répondre à une question du client ou d’un tiers'],
      ['Conditions de l’outil', 'Copie des conditions d’usage à la date du projet', 'Prouver que l’usage commercial était permis'],
      ['Devis et cession', 'Mention des éléments générés, exclusivité limitée à la création du studio', 'Éviter une promesse impossible à tenir'],
    ], note: 'Modèle de travail, à faire relire par un juriste pour vos conditions générales.' },
    { t: 'callout', tone: 'info', title: 'Le fichier parle', text: 'Depuis décembre 2026, Adobe indique que des métadonnées **C2PA** (Content Credentials) sont attachées automatiquement aux contenus créés ou modifiés par IA générative dans ses produits. Le client, un média ou une plateforme pourra donc le voir. Dites-le avant la livraison. Et vérifiez le modèle employé : Photoshop et Illustrator donnent accès à des modèles partenaires, et Adobe précise que c’est à vous de juger si un modèle convient à votre projet.' },
    { t: 'scenario', title: 'Exercice 1 · Vendredi, 16 heures', start: 'a', steps: {
      a: { text: 'L’affiche A2 part chez l’imprimeur lundi. L’image validée mesure 1 638 × 2 048 pixels et existe en un seul calque. Par quoi commencez-vous ?', choices: [
        { label: 'Changer la valeur de résolution à 300 dans Photoshop, avec rééchantillonnage', next: 'b', feedback: 'Le nombre change, pas l’information : les pixels ajoutés sont une moyenne des voisins. L’image sera molle.' },
        { label: 'Isoler ce qui doit être net (chaises, table) et le refaire en éléments séparés', next: 'c', feedback: 'Oui : le fond flou supporte un agrandissement, les sujets non.', good: true },
      ] },
      b: { text: 'L’épreuve montre des chaises baveuses. Il reste une heure. Que faites-vous ?', choices: [
        { label: 'Reprendre les sujets un par un et garder le fond agrandi', next: 'c', feedback: 'Vous rattrapez l’erreur, avec moins de marge.', good: true },
        { label: 'Livrer : à deux mètres, cela ne se verra pas', next: 'z', feedback: 'Une affiche de théâtre se lit aussi de près, dans un hall ou une vitrine.' },
      ] },
      c: { text: 'Le fond est agrandi, les sujets sont nets. Le client demande de garder « exactement ce bleu ».', choices: [
        { label: 'Lui envoyer l’épreuve simulée et proposer un ton direct chiffré', next: 'd', feedback: 'Il décide en connaissance de cause, avant l’impression.', good: true },
        { label: 'Promettre que l’imprimeur s’en occupera', next: 'z', feedback: 'L’imprimeur convertira, et le bleu se ternira. La déception sera pour vous.' },
      ] },
      d: { text: 'Le théâtre choisit le bleu simulé, sans surcoût. Le fichier part avec titre vectoriel, fond perdu et profil de l’imprimeur. Vous conservez le fichier en calques et le journal.' },
      z: { text: 'L’affiche est imprimée, le client est mécontent et vous prenez la réimpression à votre charge. Reprenez la situation pour trouver le moment où tout se jouait.' },
    } },
    { t: 'rewrite', title: 'Exercice 2 · La clause du devis', instructions: 'Le devis type du studio dit : « Le studio cède au client la propriété exclusive de tous les visuels. » Réécrivez-le pour une affiche qui contient des éléments générés.', start: 'Le studio cède au client la propriété exclusive de tous les visuels.', criteria: [
      { label: 'Signale que des éléments sont générés par IA', keywords: ['généré', 'IA', 'intelligence artificielle'] },
      { label: 'Limite l’exclusivité à ce que le studio a créé', keywords: ['composition', 'création du studio', 'apport', 'limité', 'porte sur'] },
      { label: 'Précise les usages, la durée et le territoire', keywords: ['durée', 'territoire', 'supports', 'usage'] },
      { label: 'Mentionne les métadonnées ou la conservation des sources', keywords: ['métadonnées', 'C2PA', 'sources', 'conserve', 'journal'] },
    ], model: 'L’affiche est une composition originale du studio, qui intègre des éléments générés par IA (décor et mobilier), listés en annexe. La cession porte sur les droits du studio sur cette composition, pour l’affichage, l’imprimé et le web, en France, pendant deux saisons. Les éléments générés pris isolément ne font pas l’objet d’une garantie d’exclusivité. Le fichier livré contient des métadonnées signalant l’usage d’IA générative. Le studio conserve les sources et le journal de création. (Texte à faire valider par un juriste.)' },
    { t: 'keypoints', items: [
      'Pixels divisés par pouces : faites le calcul avant de présenter une image.',
      'Un agrandissement par IA invente du détail, qui se relit à 100 %.',
      'Générez des éléments, composez en calques, gardez le texte en vectoriel.',
      'Faites valider la couleur simulée sur le profil de l’imprimeur.',
      'Ne cédez pas une exclusivité sur ce qui n’est pas protégeable, et prévenez que le fichier porte des métadonnées.',
    ] },
  ],
  quiz: [
    { q: 'Une image de 3 000 px de large est imprimée sur 30 cm. Quelle est sa résolution effective ?', options: ['100 ppp', 'Environ 254 ppp', '300 ppp'], answer: 1, explain: '30 cm font 11,8 pouces ; 3 000 ÷ 11,8 = 254 ppp.' },
    { q: 'Que produit un agrandissement par IA ?', options: ['Le détail présent dans l’original, mieux affiché', 'Une image identique, en plus lourd', 'Un détail plausible qui n’était pas dans l’image'], answer: 2, explain: 'C’est utile, et c’est une invention : mains, textures et inscriptions doivent être relues.' },
    { q: 'Quand faut-il montrer au client les couleurs simulées en CMJN ?', options: ['Avant la validation du visuel', 'Après l’impression', 'Seulement s’il pose la question'], answer: 0, explain: 'Il doit valider ce qu’il recevra. Un bleu d’écran hors gamme ne sera pas imprimable en quadrichromie.' },
    { q: 'Qu’apporte le fichier en calques, au-delà du confort de travail ?', options: ['Il supprime les métadonnées C2PA', 'Il documente vos choix de création', 'Il garantit l’exclusivité des éléments générés'], answer: 1, explain: 'Il montre la part humaine : sélection, montage, dessin. Il ne crée pas de droits sur un élément généré isolé.' },
  ],
};
