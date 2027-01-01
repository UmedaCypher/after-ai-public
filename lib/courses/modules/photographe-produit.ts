import type { Module } from '../types';

/** A4 · Photographe : décor généré, produit réel. Outils et règles des plateformes : revue trimestrielle. */
export const photographeProduit: Module = {
  slug: 'photographe-produit-decor-genere',
  code: 'A4',
  title: 'Photographe : générer le décor, garder le produit vrai',
  minutes: 30,
  updated: '2027-01-02',
  summary: 'Photographier un produit une fois, l’installer dans plusieurs décors générés, et prouver que le produit vendu est bien celui de l’image.',
  objectives: [
    'Préparer une prise de vue pensée pour recevoir un décor généré',
    'Raccorder lumière, perspective, ombre de contact et couleur',
    'Contrôler par superposition que le produit n’a pas été modifié',
    'Savoir ce qu’il faut signaler selon l’usage : fiche produit, publicité, place de marché',
  ],
  blocks: [
    { t: 'situation', who: 'Théo, photographe de produit pour une marque de maroquinerie', text: 'Douze sacs, quatre ambiances, 48 images. Un tournage en décors réels coûterait trois jours et une location. Théo photographie les douze sacs en studio et génère les décors. Les images sont belles. Puis le service client appelle : « Sur la photo, la boucle est dorée et il y a cinq œillets. Le sac en a quatre, argentés. »' },
    { t: 'p', text: 'Le générateur n’a pas « raté » le sac : il l’a redessiné, comme tout le reste. La règle de ce module tient en une phrase. **Aucun pixel du produit ne passe par la génération.** Tout le reste peut être inventé, à condition de ne pas tromper l’acheteur sur ce qu’il recevra.' },
    { t: 'h', text: 'Le décor se décide avant la prise de vue' },
    { t: 'p', text: 'Un sac éclairé de face ne tiendra jamais dans une scène de fin de journée. Commencez par choisir les décors, même sous forme de vignettes générées en dix minutes, et notez pour chacun quatre paramètres. Ils deviennent votre plan de prise de vue.' },
    { t: 'table', title: 'Le plan de Théo', head: ['Ambiance', 'Lumière principale', 'Hauteur et focale', 'Sol', 'Ce que le produit doit refléter'], rows: [
      ['Café le matin', 'Latérale gauche, douce', 'À hauteur du sac, 85 mm', 'Bois clair', 'Une fenêtre à gauche'],
      ['Quai de gare', 'Diffuse, du dessus', 'Légère plongée, 50 mm', 'Béton', 'Un ciel gris'],
      ['Fin de journée', 'Dure, arrière droite', 'À hauteur du sac, 85 mm', 'Pierre', 'Un liseré chaud à droite'],
      ['Fond uni', 'Deux boîtes à lumière', 'À hauteur du sac, 100 mm', 'Papier', 'Rien de reconnaissable'],
    ], note: 'Quatre éclairages, réglés une seule fois chacun, servent aux douze sacs : la prise de vue tient en une journée.' },
    { t: 'list', items: [
      'Posez le sac sur une surface **de la même teinte que le futur sol** : elle se reflète dans le cuir et les pièces métalliques.',
      'Photographiez une **charte de couleurs** à chaque changement de lumière.',
      'Faites une vue de l’**ombre de contact** seule, sur fond clair. C’est elle qui pose l’objet ; une ombre inventée le fait flotter.',
      'Gardez le trépied en place pour les douze sacs : même point de vue, donc même décor réutilisable.',
    ] },
    { t: 'h', text: 'Générer autour, jamais dessus' },
    { t: 'list', ordered: true, items: [
      '**Détourez** le sac et vérifiez le masque à 100 % : anses, coutures, espace sous la poignée.',
      '**Dupliquez et verrouillez** le calque du produit d’origine. Il servira de témoin.',
      '**Générez le décor seul**, sans sac dans la demande, avec l’emplacement laissé vide.',
      '**Placez le produit**, puis l’ombre de contact photographiée, en mode Produit.',
      '**Accordez la couleur du décor au produit**, et non l’inverse. Une teinte générale légère peut couvrir l’ensemble ; la couleur du cuir doit rester dans la tolérance convenue avec la marque.',
    ] },
    { t: 'prompt', title: 'Demande · Décor sans produit', text: 'Table de café en chêne clair au premier plan, vide, vue à hauteur de la table.\nFenêtre hors champ à gauche, lumière du matin douce, ombres orientées vers la droite.\nArrière-plan flou : salle calme, tons crème et vert sourd.\nLaisse libre le tiers central de la table, aucun objet posé, aucun reflet marqué.\nPas de personne, pas de texte, pas de marque.\nPoint de vue équivalent à un objectif de 85 mm.' },
    { t: 'callout', tone: 'warn', title: 'Attention aux outils qui « harmonisent »', text: 'Photoshop propose une fonction d’harmonisation qui fond un objet dans une scène en ajustant couleurs, lumière et ombres. Elle fait gagner du temps, et elle peut modifier l’aspect du produit. Utilisez-la sur un calque séparé, puis comparez au témoin verrouillé. Si le cuir a changé de ton, ne gardez que l’effet sur le décor.' },
    { t: 'h', text: 'La preuve par superposition' },
    { t: 'p', text: 'Voici le contrôle qui aurait évité l’appel du service client. Il prend une minute par image et ne demande aucune IA.' },
    { t: 'list', ordered: true, items: [
      'Dans le fichier final, placez le calque témoin au-dessus, aligné au pixel près.',
      'Passez-le en mode de fusion **Différence**.',
      'Regardez la zone du produit. **Noir uniforme** : rien n’a changé. **Gris uniforme** : seule la teinte a bougé, à mesurer. **Formes claires** (une boucle, un œillet, une couture) : le produit a été redessiné.',
      'Exportez cette vue de contrôle et rangez-la avec le fichier livré.',
    ] },
    { t: 'callout', tone: 'tip', title: 'Un témoin qui parle au client', text: 'Joignez l’image de différence à la livraison, avec une ligne d’explication. Peu de prestataires le font. C’est aussi votre meilleure défense si un acheteur conteste la photo.' },
    { t: 'spot', title: 'Exercice 1 · Le contrôle qualité', instructions: 'Un retoucheur décrit son travail sur une image. Touchez les étapes à refuser.', segments: [
      { text: 'J’ai détouré le sac et gardé une copie verrouillée.' },
      { text: 'La poignée était un peu courte dans le masque, je l’ai complétée par remplissage génératif.', wrong: 'Le produit est redessiné. Il fallait reprendre le masque sur la photo d’origine.' },
      { text: 'J’ai généré le décor sans objet, puis posé le sac.' },
      { text: 'L’ombre manquait, j’ai utilisé celle photographiée en studio.' },
      { text: 'J’ai retiré une éraflure présente sur le prototype.' },
      { text: 'Le grain du cuir me semblait plat, j’ai lancé un agrandissement par IA sur tout le fichier.', wrong: 'L’agrandissement invente une texture : le grain affiché n’est plus celui du cuir vendu. Limitez-le au décor.' },
      { text: 'La marque voulait une impression de grand volume, j’ai agrandi le sac de 15 % par rapport à la main.', wrong: 'L’image ment sur la taille, une caractéristique essentielle du produit. C’est le type d’écart qui peut relever de la pratique commerciale trompeuse.' },
    ], lesson: 'Retirer un défaut propre à l’exemplaire photographié reste une retouche courante, si les sacs vendus ne l’ont pas. Modifier forme, matière, couleur ou taille change l’offre.' },
    { t: 'h', text: 'Que faut-il signaler ?' },
    { t: 'table', title: 'Selon l’usage de l’image', head: ['Cas', 'Le risque', 'Ce que fait Théo'], rows: [
      ['Fiche produit, décor généré', 'Tromper sur ce qui est livré', 'Produit réel, accessoires non inclus mentionnés, une vue neutre du sac dans la galerie'],
      ['Décor réaliste d’un lieu connu', 'Laisser croire à une présence réelle (hypertrucage)', 'Décor imaginaire, ou mention claire que la scène est générée'],
      ['Mannequin généré portant le sac', 'Silhouette irréelle, obligations des plateformes', 'Vérifie les règles de chaque canal ; Amazon a annoncé en 2026 l’obligation de signaler les personnes générées dans les images de produits'],
      ['Mannequin réel dont la silhouette est retouchée', 'Obligation légale en publicité', 'Mention « Photographie retouchée » (Code de la santé publique, art. L. 2133-2)'],
    ], note: 'L’article L. 121-2 du Code de la consommation vise les présentations fausses ou de nature à induire en erreur sur les caractéristiques essentielles d’un bien.' },
    { t: 'scenario', title: 'Exercice 2 · Le sac bordeaux n’est pas arrivé', start: 'a', steps: {
      a: { text: 'Le jour de la prise de vue, le modèle bordeaux est bloqué en douane. La marque vous envoie la photo du modèle noir et un code couleur : « Vous pouvez le recolorer, non ? »', choices: [
        { label: 'Recolorer le noir en bordeaux et livrer', next: 'b', feedback: 'Un cuir noir absorbe la lumière autrement : reflets et grain seront faux, et personne n’a vérifié la teinte.' },
        { label: 'Proposer une image provisoire recolorée, réservée à la présentation interne, et une prise de vue dès réception', next: 'c', feedback: 'La marque avance, et aucun acheteur ne voit une couleur non vérifiée.', good: true },
      ] },
      b: { text: 'L’image est en ligne. Les premiers retours clients disent : « plus foncé en vrai ».', choices: [
        { label: 'Retirer l’image et photographier le sac reçu', next: 'd', feedback: 'C’est la seule correction solide.', good: true },
        { label: 'Éclaircir le fichier à l’œil', next: 'z', feedback: 'Vous remplacez une approximation par une autre.' },
      ] },
      c: { text: 'Le sac arrive cinq jours plus tard. La lumière du studio a été démontée.', choices: [
        { label: 'Remonter le plan de lumière noté au tableau et rephotographier avec la charte', next: 'd', feedback: 'Votre plan sert exactement à cela : le décor généré est réutilisable tel quel.', good: true },
        { label: 'Garder la version recolorée, désormais « presque bonne »', next: 'z', feedback: 'La version interne devient publique sans contrôle. C’est un glissement très courant.' },
      ] },
      d: { text: 'Le bordeaux publié est celui du cuir. Les quatre décors existants ont servi sans modification, et la reprise a coûté une heure.' },
      z: { text: 'La marque rembourse une partie des commandes et vous demande des comptes. Reprenez la situation.' },
    } },
    { t: 'keypoints', items: [
      'Aucun pixel du produit ne passe par la génération, l’agrandissement ou l’harmonisation.',
      'Le décor se choisit avant la prise de vue, car il dicte la lumière.',
      'L’ombre de contact se photographie.',
      'Contrôle en mode Différence contre un calque témoin, archivé avec la livraison.',
      'Forme, matière, couleur et taille doivent être celles de l’objet vendu ; personnes et lieux générés se signalent selon le canal.',
    ] },
  ],
  quiz: [
    { q: 'En mode Différence, une boucle apparaît en clair sur la zone du sac. Que conclure ?', options: ['La boucle a été modifiée par rapport à la photo', 'L’alignement est parfait', 'Le décor est trop lumineux'], answer: 0, explain: 'Une forme claire localisée signale un écart entre le témoin et l’image finale. Vérifiez d’abord l’alignement, puis restaurez la zone depuis le témoin.' },
    { q: 'Pourquoi photographier le sac sur un support de la teinte du futur sol ?', options: ['Pour faciliter le détourage', 'Parce que le sol se reflète dans le cuir et le métal', 'Pour éviter la charte de couleurs'], answer: 1, explain: 'Un reflet blanc de studio sur une scène en bois sombre trahit le montage. Ce détail se règle à la prise de vue.' },
    { q: 'Quel élément peut être entièrement généré ?', options: ['La couture visible au premier plan', 'Le grain du cuir', 'Le mur flou à l’arrière-plan'], answer: 2, explain: 'L’arrière-plan ne décrit pas l’offre. Grain et couture sont des caractéristiques du produit.' },
    { q: 'La marque veut que le sac paraisse plus grand dans la main. Votre réponse ?', options: ['Accepter, c’est une convention publicitaire', 'Refuser, et proposer un cadrage serré ou les dimensions dans la légende', 'Accepter si la différence est inférieure à 20 %'], answer: 1, explain: 'La taille est une caractéristique essentielle. Un cadrage peut valoriser sans fausser l’échelle.' },
  ],
};
