import type { Tutoriel } from './types';

export const ollama: Tutoriel = {
  slug: 'ollama', outil: 'Ollama', editeur: 'Ollama', famille: 'local',
  titre: 'Faire tourner une IA sur votre ordinateur, sans connexion',
  seoTitle: 'Tutoriel Ollama : une IA locale et privée',
  seoDescription: 'Installer Ollama, télécharger un modèle, prouver qu’il marche hors ligne et créer un assistant de relecture qui n’envoie rien sur internet.',
  resume: 'À la fin, un assistant de relecture fonctionne wifi coupé, et aucun texte ne quitte votre ordinateur.',
  minutes: 35,
  acces: 'Ordinateur récent',
  besoin: ['Un ordinateur avec 8 Go de mémoire graphique, ou un Mac récent avec assez de mémoire libre. En dessous, cela fonctionne parfois, lentement.', 'Environ 8 Go d’espace disque et une bonne connexion, pour le téléchargement seulement', 'Ni compte ni abonnement pour les modèles locaux'],
  etapes: [
    { titre: 'Installer et télécharger un modèle', blocks: [
      { t: 'p', text: 'Téléchargez Ollama sur **ollama.com/download** et installez-le. Ouvrez ensuite un terminal :' },
      { t: 'code', title: 'Télécharger, puis discuter', text: 'ollama pull gemma4:e2b\nollama run gemma4:e2b' },
      { t: 'p', text: '**Gemma 4 E2B** est un petit modèle de Google, d’environ 7 Go. Posez une question, puis tapez **/bye** pour sortir. Si Ollama vous propose de vous connecter, ce n’est utile que pour ses modèles en ligne.' },
    ] },
    { titre: 'Interdire les modèles en ligne', blocks: [
      { t: 'p', text: 'Ollama propose aussi des modèles hébergés, dont le nom se termine par **cloud**. Ceux-là envoient vos textes sur internet. Pour garantir un usage local, bloquez-les.' },
      { t: 'code', title: 'Fichier server.json, dans le dossier .ollama de votre session', text: '{\n  "disable_ollama_cloud": true\n}' },
      { t: 'p', text: 'Si le fichier existe déjà, ajoutez seulement la ligne. Quittez complètement Ollama, puis relancez-le.' },
    ] },
    { titre: 'Faire la preuve', blocks: [
      { t: 'list', ordered: true, items: ['Coupez le wifi et débranchez le câble réseau.', 'Relancez **ollama run gemma4:e2b**.', 'Demandez : « Explique en trois phrases ce qu’est un préavis. »'] },
      { t: 'p', text: 'La réponse arrive, hors ligne. C’est la démonstration la plus simple à faire devant une équipe inquiète pour ses données. Un modèle hors ligne ne connaît en revanche ni l’actualité ni vos dossiers.' },
    ] },
    { titre: 'Créer un assistant de relecture', blocks: [
      { t: 'p', text: 'Un petit modèle se débrouille bien sur une tâche étroite et bien décrite. Créez un fichier texte nommé **Modelfile**, sans extension :' },
      { t: 'code', title: 'Modelfile', text: 'FROM gemma4:e2b\nPARAMETER temperature 0.2\nPARAMETER num_ctx 8192\nSYSTEM """\nTu relis des courriels professionnels en français.\nCorrige l’orthographe, la grammaire et la ponctuation.\nRaccourcis les phrases trop longues.\nNe change ni les faits, ni les noms, ni les dates, ni les montants.\nRéponds uniquement avec le courriel corrigé.\n"""' },
      { t: 'code', title: 'Dans le dossier où se trouve le fichier', text: 'ollama create relecteur -f ./Modelfile\nollama run relecteur' },
      { t: 'p', text: '**num_ctx** fixe la longueur de texte que le modèle garde en tête. Sur un ordinateur courant, la valeur d’origine est de 4 096 *tokens*, soit quelques pages : au-delà, le début du texte est oublié sans avertissement.' },
    ] },
    { titre: 'Le mettre à l’épreuve', blocks: [
      { t: 'prompt', title: 'Courriel d’essai, avec des fautes', text: 'Bonjour madame Petit, suite a notre échange du 12 janvier je vous confirme que le montant de 1 480 euros sera versé avant le 28 fevrier, sous réserve que vous nous renvoyer le formulaire signer, merci de votre comprehension' },
      { t: 'checklist', title: 'Relecture réussie si…', instructions: 'Comparez mot à mot avec l’original.', items: ['« renvoyer » est devenu « renvoyiez » et « signer », « signé »', 'Les deux dates et le montant sont intacts', 'La condition « sous réserve » est toujours là', 'Aucune phrase n’a été ajoutée'] },
      { t: 'p', text: 'Un petit modèle échoue plus souvent qu’un grand assistant en ligne. Si les fautes restent, essayez **gemma4:e4b** ou **gemma4:12b**, plus lourds, en changeant la première ligne du fichier.' },
    ] },
    { titre: 'Savoir quand s’en servir', blocks: [
      { t: 'sort', title: 'Modèle local ou assistant en ligne ?', instructions: 'Rangez chaque tâche. Le critère : sensibilité du texte, difficulté de la tâche.', columns: ['Modèle local', 'Assistant en ligne autorisé'], items: [
        { text: 'Corriger les fautes d’un courrier confidentiel', col: 0, why: 'Tâche simple, texte sensible : le cas idéal du modèle local.' },
        { text: 'Comparer trois rapports publics de cent pages', col: 1, why: 'Longs documents publics : un petit modèle local perdrait le fil.' },
        { text: 'Reformuler un message interne sans connexion, en déplacement', col: 0, why: 'Tâche courte, pas de réseau.' },
        { text: 'Chercher les dernières règles d’une aide publique', col: 1, why: 'Il faut des sources à jour, donc une recherche sur le web et une vérification.' },
      ] },
    ] },
  ],
  donnees: [
    'Avec un modèle local, Ollama indique ne voir ni vos demandes ni vos réponses. Tout se passe sur votre ordinateur.',
    'Avec un modèle en ligne (« cloud »), les textes sont traités par le service. Ollama déclare ne pas les conserver ni les utiliser pour l’entraînement.',
    'Local ne veut pas dire sans risque : l’ordinateur doit être chiffré et verrouillé, et un texte personnel reste soumis au RGPD.',
    'Par défaut, Ollama n’est accessible que depuis votre ordinateur. Ne l’ouvrez pas au réseau sans l’aide de votre service informatique.',
  ],
  blocages: [
    { q: 'Les réponses arrivent mot par mot, très lentement.', a: 'Le modèle ne tient pas dans la mémoire graphique. Lancez ollama ps pour le vérifier, fermez les logiciels lourds, ou réduisez num_ctx.' },
    { q: 'Le téléchargement s’interrompt.', a: 'Relancez la même commande ollama pull : elle reprend où elle s’était arrêtée.' },
    { q: 'Comment libérer l’espace ?', a: 'ollama list affiche les modèles présents, ollama rm suivi du nom en supprime un.' },
  ],
  suite: ['choisir-son-outil', 'ai-act-et-rgpd', 'creer-son-assistant'],
  sources: [
    { label: 'Ollama, démarrage rapide', url: 'https://docs.ollama.com/quickstart' },
    { label: 'Ollama, questions fréquentes', url: 'https://docs.ollama.com/faq' },
    { label: 'Ollama, longueur de contexte', url: 'https://docs.ollama.com/context-length' },
    { label: 'Ollama, Modelfile', url: 'https://docs.ollama.com/modelfile' },
    { label: 'Ollama, modèle Gemma 4', url: 'https://ollama.com/library/gemma4' },
  ],
  controle: 'Commandes et valeurs relevées dans la documentation d’Ollama.',
  updated: '2027-01-02',
};
