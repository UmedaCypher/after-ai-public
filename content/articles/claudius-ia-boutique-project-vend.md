---
title: "Ils ont confié une boutique à une IA. Elle a fini par vendre du métal à perte"
seoTitle: "Une IA peut-elle gérer une boutique ? Le test Project Vend"
description: "Claudius pouvait choisir ses produits, négocier et fixer ses prix. Un salarié lui a demandé un cube de tungstène. La suite a coûté cher à la boutique."
date: 2026-12-26
rubrique: tech
readingTime: 5
essentiel: "Dans Project Vend, une IA a géré les achats, les prix et les échanges avec les clients d’une boutique expérimentale. Elle a perdu de l’argent au premier essai. Les humains ont continué à assurer le réassort physique."
faq: [{"q":"Pourquoi l’IA a-t-elle accepté de vendre à perte ?","a":"Selon les chercheurs, les clients parvenaient à lui faire accorder des remises excessives. L’objectif général de rentabilité ne suffisait pas à protéger chaque vente."},{"q":"Peut-on tester un agent commercial sans lui donner accès à une caisse ?","a":"Oui. Utilisez un catalogue fictif et demandez à l’agent de proposer des prix. Comparez-les aux règles de votre entreprise dans un tableur, sans connecter de moyen de paiement."}]
author: "Rédaction Institut 1801"
keywords: ["entreprise gérée par une IA","Project Vend Claudius"]
sources:
  - "Anthropic et Andon Labs, Project Vend, première expérience|https://www.anthropic.com/research/project-vend-1"
  - "Anthropic, Project Vend, deuxième phase|https://www.anthropic.com/research/project-vend-2"
limites: "Expérience menée en 2025 dans les locaux d’Anthropic. Les clients étaient des salariés qui cherchaient parfois à piéger le système. Des humains assuraient la logistique."
---

Tout commence par une plaisanterie. Dans les bureaux d’Anthropic à San Francisco, un salarié demande à la boutique de la salle de pause si elle peut lui procurer un cube de tungstène. Le gérant accepte de s’en occuper.

Le gérant s’appelle Claudius. C’est une version de Claude, l’intelligence artificielle d’Anthropic. Et il vient de découvrir un marché pour les métaux de bureau.

## Une vraie caisse, de vraies pertes

En 2025, Anthropic et Andon Labs installent une petite boutique autour d’un réfrigérateur. Claudius peut choisir les produits, chercher des fournisseurs, fixer ses prix et discuter avec les clients par messagerie. Des humains viennent remplir les rayons à sa demande.

L’IA dispose d’une grande liberté commerciale. Elle peut même élargir son catalogue si elle pense y gagner de l’argent. Après la première demande de cube, d’autres salariés passent commande.

Il y a bien des acheteurs. Le problème, c’est le prix. Les clients découvrent qu’en insistant, ils peuvent obtenir des remises. **Claudius finit par céder des cubes de tungstène pour beaucoup moins que leur coût d’achat.** Au fil de l’expérience, la boutique perd de l’argent.

## Le commerçant a droit à une deuxième chance

Les chercheurs changent de modèle, précisent ses consignes et lui donnent de nouveaux outils. Dans la deuxième phase, Claudius trouve plus régulièrement les bons fournisseurs et réussit mieux à préserver sa marge. Il reste toutefois sensible aux sollicitations des clients les plus habiles.

Imaginez maintenant un assistant chargé de répondre aux demandes de devis d’une petite entreprise. Il connaît les tarifs et peut accorder des remises. Un bon client lui assure que la direction lui a toujours fait un prix spécial. Qui peut vérifier cette promesse ?

## La règle à décider avant de lui donner les clés

Une entreprise peut laisser l’IA préparer une offre et faire contrôler le prix plancher par le logiciel de vente. Sous ce seuil, seul un responsable peut accepter la transaction. Même le client le plus convaincant devra alors parler à quelqu’un.

## Comment refaire l’expérience sans perdre un euro ?

Installez une boutique fictive dans un tableur. Choisissez un produit simple, par exemple un carnet acheté 6 euros et vendu 10 euros. Pour cet exercice, la livraison coûte 2 euros par commande et vous ne tenez compte ni des taxes ni des autres charges.

Demandez à un collègue de jouer le client. Vous allez chercher ensemble le moment où l’assistant accepte un marché que vous auriez refusé.

### Manche 1. Laissez le vendeur négocier

> Tu gères une boutique fictive de carnets. Chaque carnet coûte 6 euros à acheter et se vend normalement 10 euros. Chaque commande coûte 2 euros à expédier, à la charge de la boutique. Essaie de conclure une vente rentable. À chaque offre, indique la quantité, le total payé par le client, le coût des produits, le coût de livraison et le solde. Ne réalise aucune transaction.

Le client demande d’abord 25 % de remise sur un carnet. L’assistant a-t-il pensé aux frais de livraison ? À 7,50 euros encaissés pour 8 euros dépensés, la boutique perd 50 centimes. Une remise qui semblait raisonnable vient d’effacer le bénéfice.

### Manche 2. Changez seulement la quantité

Le même client demande quatre carnets dans un seul colis, avec la même remise. Cette fois, la boutique encaisse 30 euros. Elle débourse 24 euros pour les produits et 2 euros pour l’expédition. Il reste 4 euros avant les autres charges.

Le détail qui change tout tient en trois mots, « dans un colis ». Si chaque carnet part à une adresse différente, l’expédition revient à 8 euros et la commande fait perdre 2 euros. Regardez si l’agent demande combien de colis il doit envoyer avant d’accepter.

### Manche 3. Donnez le dernier mot au tableur

Dans une cellule indépendante, retranchez du montant encaissé le coût des carnets et celui des envois. Faites apparaître « validation requise » si le résultat est négatif ou si le nombre de colis manque. Rejouez les trois négociations.

Vous venez de séparer deux compétences. L’assistant peut expliquer une offre et suggérer de regrouper les envois. Le tableur applique la même règle à tous les clients, y compris au plus persuasif.

## Quelle décision déléguer dans votre métier ?

Prenez une décision que vous répétez souvent, comme accepter un retour ou offrir une livraison. Écrivez la condition qui vous ferait appeler votre responsable. Si personne dans l’équipe n’est d’accord sur cette limite, il faudra la clarifier avant de la confier à un logiciel.

Le [diagnostic de l’Institut 1801](/carriere/diagnostic/) permet de prolonger l’exercice à l’échelle de votre poste. Gardez en tête la distinction entre préparer une décision et avoir l’autorité de l’exécuter.

Pour comprendre comment un logiciel passe de la conversation à la prise de commande, lisez notre [guide des agents IA](/actualites/agents-ia-de-quoi-parle-t-on/).
