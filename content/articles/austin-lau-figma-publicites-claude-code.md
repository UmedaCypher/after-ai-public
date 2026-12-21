---
title: "Il ne savait pas ouvrir un terminal. Il a automatisé ses publicités dans Figma"
seoTitle: "Automatiser Figma avec Claude Code comme Austin Lau"
description: "Austin Lau passait son temps à copier des titres dans Figma. En une heure environ, il a créé un outil qui en décline des dizaines en un clic."
date: 2026-12-21
rubrique: temoignages
readingTime: 5
essentiel: "Austin Lau a créé une extension Figma qui applique une liste de titres à plusieurs maquettes. Son employeur, Anthropic, rapporte un passage de 30 minutes à 30 secondes par annonce pour cette étape."
faq: [{"q":"Faut-il confier tout le fichier Figma à une IA ?","a":"Pour préparer une première version, décrivez la structure d’une maquette fictive et les noms de ses calques. Testez le programme sur une copie sans visuels clients."},{"q":"Que faire si le texte dépasse du visuel ?","a":"Demandez à l’extension de signaler la variante concernée. Une personne pourra raccourcir le titre ou changer la composition sans réduire automatiquement la taille du texte."}]
author: "Rédaction Institut 1801"
keywords: ["automatiser Figma","Claude Code marketing"]
sources:
  - "Anthropic, le retour d’expérience d’Austin Lau|https://claude.com/resources/articles/how-anthropic-uses-claude-marketing"
limites: "Austin Lau travaille chez Anthropic, qui commercialise Claude Code. Les durées rapportées par son employeur concernent la production de variantes et ne mesurent pas la performance des campagnes."
---

La première chose qu’Austin Lau a dû chercher sur Google pour automatiser son travail, c’est comment ouvrir le terminal de son ordinateur. Il n’avait jamais écrit une ligne de code.

À l’époque, ce salarié du service marketing d’Anthropic a un problème que les graphistes connaissent bien. Les titres de ses publicités sont dans un document. Les visuels sont dans Figma. Et chaque nouveau titre doit rejoindre la bonne maquette, dans plusieurs formats.

## Une heure pour se débarrasser du copier-coller

Austin décrit à Claude Code les allers-retours entre ses fenêtres et lui demande de l’aider à construire une extension pour Figma. Selon son récit, il lui faut entre 45 minutes et une heure pour la créer.

Désormais, il colle une liste de titres depuis un tableur dans l’extension. Un clic suffit pour produire des dizaines de variantes. **Anthropic annonce un passage de 30 minutes à 30 secondes par publicité** sur ce travail de déclinaison.

Imaginez qu’un mot change la veille du lancement. Au lieu de rouvrir chaque format pour y reporter la correction, on peut relancer la série. Il reste à examiner les visuels. Un titre qui passe sur une bannière peut cacher la moitié du produit sur un écran de téléphone.

## Il a ensuite regardé ce qui se passait avant la maquette

Pour les annonces Google, Austin met au point un second outil. Il lui fournit les textes précédents, les mots-clés et les données de campagne. L’outil applique les règles de la marque et prépare un fichier avec quinze titres et quatre descriptions par annonce. Une personne relit le résultat avant l’import.

Les deux outils répondent à deux problèmes différents. Le premier reproduit une décision déjà prise. Le second propose des formulations qui engagent la marque. C’est le premier qu’on peut le plus facilement tester.

Pour tenter l’expérience dans votre équipe, prenez une ancienne campagne et changez une seule phrase dans tous ses formats. Chronométrez aussi la relecture. Vous saurez combien de temps prend réellement la dernière correction.

## Comment reproduire le principe sur vos propres visuels ?

Voici un exercice proposé par l’Institut 1801. Il reprend le principe décrit par Austin, sans chercher à reconstituer son code. Vous pouvez commencer avec trois rectangles, un tableur et une campagne fictive pour un atelier de réparation de vélos.

### Préparez trois maquettes et une seule variable

Créez un carré, un format vertical et une bannière. Dans chaque maquette, appelez le calque de texte « Titre ». Gardez le logo, le tarif et le bouton identiques. Cet effort de rangement évite au programme de devoir deviner quel texte remplacer.

Dans une colonne du tableur, écrivez « Révision de printemps », « Votre vélo est-il prêt pour demain ? » et « Un atelier près de chez vous ». Trois accroches sur trois formats donnent neuf visuels. Avant de commencer, dessinez sur une feuille les neuf cases attendues. C’est votre premier contrôle.

### Décrivez le résultat attendu à l’assistant

> Aide-moi à créer une extension locale pour Figma. Je sélectionne trois maquettes et je colle une liste de titres, un par ligne. Pour chaque titre, duplique chaque maquette et remplace uniquement le texte du calque nommé Titre dans la copie. Conserve les originaux. Ignore les lignes vides. Si le calque manque ou apparaît deux fois, indique le nom de la maquette concernée. Explique comment tester l’extension sur un fichier vierge. Aucun envoi de données vers un service externe.

Demandez d’abord à l’assistant comment il compte reconnaître les maquettes. S’il propose de remplacer tous les textes, vous venez d’éviter une série de bannières où le prix et le bouton affichent eux aussi « Révision de printemps ».

### Faites volontairement échouer le premier essai

Renommez un calque « Titre bis ». Relancez l’essai sur les trois originaux. Vous devez pouvoir identifier la maquette écartée, comprendre pourquoi et ne refaire que les variantes manquantes. Faites ensuite relire le code et vérifier ses autorisations avant tout usage sur un fichier partagé.

## À partir de combien de campagnes l’effort vaut-il la peine ?

Supposons que la mise au point prenne une heure. Si une série vous demandait 25 minutes et que la génération suivie du contrôle en prend désormais 10, vous récupérez 15 minutes par série. La quatrième rembourse l’heure investie. Si la charte change chaque semaine et oblige à tout reprendre, le calcul change aussi.

Pour transposer cette méthode à vos propres fichiers, ouvrez le module [Bien formuler une demande à l’IA](/academie/l-ia-par-ou-commencer/bien-formuler/). Reprenez la consigne ci-dessus et remplacez les trois formats par ceux de votre prochaine campagne.

À lire aussi, la [fiche métier de designer graphique](/carriere/metiers/designer-graphique/).
