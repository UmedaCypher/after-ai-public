---
title: "En deux heures, cet entrepreneur a créé un outil qui lui en fait gagner cinq par semaine"
seoTitle: "Automatiser le classement des factures avec ChatGPT"
description: "Morgan Sterling suit une trentaine de dossiers de chantier. Avec ChatGPT, il a créé un programme qui retrouve à quel chantier appartient chaque facture."
date: 2026-12-23
rubrique: temoignages
readingTime: 5
essentiel: "Avec l’aide de ChatGPT, Morgan Sterling a construit un programme qui lit les factures et les range par chantier. Il estime gagner cinq à six heures par semaine. Le premier test consiste à faire proposer un dossier sans déplacer de fichier."
faq: [{"q":"Est-ce que ChatGPT suffit pour trier mes pièces jointes ?","a":"Une conversation peut aider à définir les règles de classement. Pour déplacer les fichiers, un programme doit être relié à la messagerie et aux dossiers concernés, avec des droits adaptés."},{"q":"Que faire de deux factures portant le même numéro ?","a":"Commencez par comparer le fournisseur, le montant et la date. Deux entreprises peuvent utiliser la même numérotation. Conservez les deux pièces tant que le doublon n’est pas confirmé."}]
author: "Rédaction Institut 1801"
keywords: ["automatiser le traitement des factures","ChatGPT artisan"]
sources:
  - "OpenAI Academy, portrait de Morgan Sterling, Beach Cities Builder|https://academy.openai.com/public/blogs/how-chatgpt-became-a-contractors-back-office-2026-05-07"
limites: "Le gain de temps est une estimation de Morgan Sterling publiée par OpenAI. Le témoignage ne détaille pas tous les contrôles comptables ni le taux d’erreur mesuré."
---

Chez Morgan Sterling, une facture de sous-traitant déclenchait une petite enquête. À quel chantier correspond-elle ? Où faut-il la ranger ? Les réponses se trouvaient quelque part dans une trentaine de dossiers actifs.

À Hermosa Beach, en Californie, son entreprise Beach Cities Builder construit et rénove des maisons. Sur un chantier classique, Morgan fait intervenir dix à quinze sous-traitants. Plusieurs factures arrivent chaque jour.

## Le chemin d’une seule facture

Morgan ouvrait le document, retrouvait le projet, puis saisissait le fournisseur, le numéro de facture, le montant dû et les informations de paiement dans son logiciel de comptabilité. Il lui restait à classer la pièce dans le bon dossier Google Drive.

Un ami lui suggère qu’une partie du circuit pourrait fonctionner toute seule. Morgan demande de l’aide à ChatGPT. En deux heures environ, il obtient une première version d’un petit programme relié à sa messagerie.

Le programme rassemble les factures dans un dossier, lit chaque document, identifie le chantier et range la pièce au bon endroit. Morgan estime aujourd’hui avoir récupéré **cinq à six heures par semaine** sur ce travail administratif. Il dit consacrer ce temps à développer l’entreprise.

## Le prochain casse-tête tient dans son téléphone

Sur les chantiers, Morgan prend aussi des photos. Les sous-traitants accèdent déjà aux plans et aux documents techniques grâce à des codes QR affichés sur place. Il aimerait que chaque photo rejoigne le bon dossier en utilisant le lieu de prise de vue. Au moment du témoignage, c’est encore un projet.

Les photos et les factures ont un point commun. Pour chaque pièce, quelqu’un doit retrouver une adresse.

## Par où commencer si vous avez dix dossiers ouverts ?

Prenez dix factures fictives. Glissez dans le lot deux interventions du même plombier à des adresses différentes et une facture sans adresse. Demandez à l’outil de proposer un dossier et de montrer l’indice utilisé.

Le résultat le plus instructif sera sa réaction à la dernière facture. S’il choisit un chantier au hasard, prévoyez un bac « à vérifier » avant de lui confier le classement.

## Comment reproduire le classement avec deux chantiers fictifs ?

Commencez par une liste de référence. Attribuez le code A12 au 8 rue des Lilas et B07 au 18 rue des Lilas. Imaginez que la même entreprise de plomberie intervienne sur les deux chantiers. Une différence d’un seul chiffre suffit alors à envoyer une dépense sur le mauvais dossier.

### Première étape, conserver la preuve du choix

Créez un tableur avec cinq colonnes. Inscrivez le nom du fichier, le fournisseur, le chantier proposé, le passage qui justifie le choix et la décision finale. Remplissez cette dernière colonne vous-même avant le test, puis masquez-la à l’assistant.

> Voici deux chantiers fictifs, A12 au 8 rue des Lilas et B07 au 18 rue des Lilas. Pour chaque pièce, relève le numéro de facture et l’adresse d’intervention. Cite le passage utilisé. Propose un code seulement si l’adresse d’intervention ou la référence désigne un seul chantier. En cas de contradiction ou d’information absente, écris « à vérifier ». Ne te sers jamais de l’adresse du siège du fournisseur pour choisir.

Testez d’abord avec trois lignes de texte. « Intervention au 18 rue des Lilas » doit mener à B07. « Siège social, 8 rue des Lilas » ne suffit pas. « Chantier A12, intervention au 18 rue des Lilas » doit faire apparaître une contradiction. Si l’assistant tranche tout seul, la consigne mérite encore du travail.

### Deuxième étape, observer les erreurs sans toucher aux originaux

Sur un lot de copies fictives, faites produire un journal des déplacements proposés. Ouvrez les documents difficiles à lire, notamment ceux où l’adresse figure sur la deuxième page. Comparez le résultat à votre colonne cachée.

Séparez les erreurs de lecture des erreurs de décision. Si le logiciel lit « 8 » à la place de « 18 », améliorer le texte de la consigne ne rendra pas le scan plus net. Il faudra une meilleure copie ou un contrôle visuel.

### Troisième étape, choisir ce qui peut se faire seul

Une fois les cas limites compris, le programme peut déposer des copies dans un dossier de préparation. Gardez les originaux intacts et prévoyez un moyen de revenir sur chaque déplacement. Une facture correctement classée peut toujours comporter un montant erroné. Son règlement relève d’un contrôle distinct.

## Quel gain attendre dans votre entreprise ?

Pendant cinq jours, comptabilisez le temps passé à retrouver un chantier, puis celui consacré à vérifier les propositions. Ajoutez les corrections et le traitement des exceptions. C’est cette différence que vous pouvez comparer au temps de mise en place.

Pour adapter le test à des notes de frais ou des bons de commande, consultez le module [Ce que l’IA sait faire et ce qu’elle fait mal](/academie/l-ia-par-ou-commencer/forces-et-limites/). Repérez en particulier les champs où une erreur de lecture change le montant ou le destinataire.

Retrouvez [cinq autres automatisations pour une petite entreprise](/actualites/cinq-automatisations-tpe-sans-developpeur/).
