import type { Module } from '../types';

/** A8 · Développeur : reprendre un code hérité avec un agent. Le code du module a été exécuté (Python 3, pytest). */
export const devCodeHerite: Module = {
  slug: 'dev-reprendre-un-code-herite',
  code: 'A8',
  title: 'Développeur : refondre un code hérité avec un agent, sans changer un centime',
  minutes: 35,
  updated: '2027-01-02',
  summary: 'Figer le comportement d’une fonction de facturation par des tests, la faire refondre par un agent, puis comparer l’ancienne et la nouvelle sur 20 000 cas.',
  objectives: [
    'Écrire des tests de caractérisation qui décrivent ce que le code fait, et non ce qu’il devrait faire',
    'Séparer strictement refonte et correction de bogue dans le travail confié à un agent',
    'Comparer deux implémentations par des entrées aléatoires et analyser les écarts',
    'Présenter au métier les comportements surprenants, sous forme de décisions à prendre',
  ],
  blocks: [
    { t: 'situation', who: 'Amel, développeuse dans une entreprise de vente en ligne de pièces détachées', text: 'La fonction prix_ttc a neuf ans, pas de test, et trois personnes l’ont quittée avant Amel. Il faut y ajouter un tarif. Elle ouvre son agent de code : « Nettoie cette fonction et ajoute des tests. » Deux minutes plus tard, tout est vert. Trois semaines après, la comptabilité signale des factures qui diffèrent d’un centime. Les tests étaient verts parce que l’agent les avait écrits **après** sa refonte, d’après son propre code.' },
    { t: 'code', title: 'remise.py · l’original', text: `def prix_ttc(lignes, client):
    t = 0
    for l in lignes:
        p = l["pu"] * l["qte"]
        if l["qte"] > 10:
            p = p * 0.95
        t = t + p
    if client.get("type") == "pro":
        t = t * 0.9
    if t > 500:
        fp = 0
    else:
        fp = 12
    if client.get("pays", "FR") != "FR":
        return round(t + fp, 2)
    return round((t + fp) * 1.2, 2)` },
    { t: 'p', text: 'Lisez-la avant de continuer, et notez ce qui vous étonne. Il y a au moins quatre comportements discutables. Aucun n’est à corriger aujourd’hui.' },
    { t: 'flow', title: 'L’ordre qui protège', nodes: [
      { label: 'Ancien code', icon: 'document' },
      { label: 'Tests', icon: 'valide' },
      { label: 'Refonte', icon: 'ia' },
      { label: 'Comparaison', icon: 'oeil' },
      { label: 'Décision', icon: 'humain', kind: 'humain' },
    ], steps: [
      { at: 0, text: 'On ne touche à rien. On observe ce que la fonction renvoie.', sample: 'panier vide : 14,40 €' },
      { at: 1, text: 'On fige ce comportement, bizarreries comprises.', sample: '8 tests verts sur l’ancien code' },
      { at: 2, text: 'L’agent refond, sans modifier les tests.', sample: '8 tests verts sur le nouveau code' },
      { at: 3, text: 'On compare les deux versions sur des milliers d’entrées tirées au hasard.', sample: '188 écarts sur 20 000' },
      { at: 4, text: 'Une personne décide pour chaque écart.', gate: 'J’ai compris d’où vient l’écart' },
      { at: 2, text: 'La refonte reprend, avec la décision écrite.' },
    ], loop: { from: 4, to: 2, label: 'Reprendre' }, caption: 'Les tests existent avant la refonte, et l’agent n’a pas le droit d’y toucher.' },
    { t: 'h', text: 'Étape 1 : figer le comportement' },
    { t: 'p', text: 'Un test de **caractérisation** ne dit pas ce qui est juste. Il dit ce qui est. L’expression vient de Michael Feathers (*Working Effectively with Legacy Code*, 2004). La méthode : appeler la fonction, noter ce qu’elle renvoie, en faire l’attendu. Un agent est très efficace pour proposer des cas aux frontières, à condition de lui interdire de modifier le code.' },
    { t: 'prompt', title: 'Demande · Tests de caractérisation', text: 'Lis remise.py. Tu ne modifies pas ce fichier.\nÉcris test_remise.py avec pytest : des tests de caractérisation de prix_ttc.\nCouvre chaque branche et chaque frontière (quantité 10 et 11, total de 500 exactement, remise qui fait passer sous 500, pays étranger, panier vide, champs absents).\nObtiens les valeurs attendues en exécutant la fonction, jamais en les calculant de tête.\nSi un résultat te paraît anormal, garde-le comme attendu et ajoute-le à une liste « à soumettre au métier ».\nLance les tests et montre la sortie complète.' },
    { t: 'code', title: 'test_remise.py', text: `import pytest
from remise import prix_ttc

CAS = [
    ("simple",            [(20, 1)],  {},              38.40),
    ("10 unités",         [(10, 10)], {},             134.40),
    ("11 unités, -5 %",   [(10, 11)], {},             139.80),
    ("pro",               [(100, 1)], {"type": "pro"}, 122.40),
    ("pro, 520 avant remise", [(520, 1)], {"type": "pro"}, 576.00),
    ("500 pile",          [(500, 1)], {},             614.40),
    ("hors France",       [(100, 1)], {"pays": "BE"}, 112.00),
    ("panier vide",       [],         {},              14.40),
]

@pytest.mark.parametrize("nom, lignes, client, attendu", CAS)
def test_comportement_actuel(nom, lignes, client, attendu):
    panier = [{"pu": pu, "qte": q} for pu, q in lignes]
    assert prix_ttc(panier, client) == attendu` },
    { t: 'p', text: 'Les huit tests passent sur l’ancien code. Faites un essai de plus : modifiez volontairement le seuil de 10 à 11 et relancez. Si rien n’échoue, vos tests ne protègent pas cette ligne. Ce petit sabotage, répété sur chaque règle, vaut mieux qu’un taux de couverture.' },
    { t: 'h', text: 'Étape 2 : lister les surprises' },
    { t: 'table', title: 'À soumettre au métier, pas à l’agent', head: ['Comportement constaté', 'Valeur', 'La question'], rows: [
      ['Un panier vide coûte 14,40 €', 'Port de 12 € et TVA', 'Peut-on arriver ici avec un panier vide ?'],
      ['À 500 € pile, le port est payant', '614,40 €', 'Le seuil annoncé est-il « dès 500 € » ou « au-delà de 500 € » ?'],
      ['Un professionnel à 520 € paie le port', '576,00 €', 'Le seuil s’apprécie-t-il avant ou après la remise ?'],
      ['Aucune TVA hors de France', '112,00 € pour la Belgique', 'Est-ce valable pour un particulier belge ?'],
    ], note: 'La dernière ligne relève de la fiscalité : la réponse vient de la comptabilité, pas d’un assistant.' },
    { t: 'callout', tone: 'warn', title: 'Ne corrigez rien pendant la refonte', text: 'Une refonte garde le comportement ; une correction le change. Mélangées dans la même demande de fusion, elles deviennent impossibles à relire, et un écart de facture n’a plus d’explication. Deux demandes, dans cet ordre.' },
    { t: 'h', text: 'Étape 3 : refondre, puis comparer' },
    { t: 'prompt', title: 'Demande · Refonte sous contrainte', text: 'Crée prix.py avec une nouvelle version de prix_ttc, même signature, même comportement que remise.py.\nNomme les constantes métier, sépare sous-total, port et taxe, utilise Decimal.\nInterdit de modifier remise.py et test_remise.py.\nAucune correction : les comportements étranges de la liste « à soumettre au métier » restent identiques.\nAjoute test_prix.py : les mêmes cas, appliqués à prix.py.\nPuis écris comparer.py, qui tire 20 000 paniers au hasard et affiche les écarts entre les deux versions. Montre-moi les écarts sans les corriger.' },
    { t: 'code', title: 'comparer.py', text: `import random
from remise import prix_ttc as ancien
from prix import prix_ttc as nouveau

random.seed(1)
ecarts = []
for _ in range(20_000):
    panier = [{"pu": random.randint(1, 30_000) / 100, "qte": random.randint(1, 20)}
              for _ in range(random.randint(0, 5))]
    client = {"type": random.choice(["pro", "part"]), "pays": random.choice(["FR", "BE"])}
    a, n = ancien(panier, client), nouveau(panier, client)
    if a != n:
        ecarts.append((a, n, panier, client))
print(len(ecarts), "écarts sur 20 000")` },
    { t: 'p', text: 'Nous avons exécuté ce code. Les huit tests passent sur la nouvelle version. Et pourtant la comparaison affiche **188 écarts sur 20 000**, tous d’un centime. L’ancienne fonction calcule en nombres flottants, la nouvelle en décimal : sur certains demi-centimes, l’arrondi tombe de l’autre côté. Voilà le centime de la comptabilité.' },
    { t: 'callout', tone: 'info', title: 'Qui a raison ?', text: 'Le calcul décimal est plus juste, et il change des factures. Ce n’est donc plus une refonte mais une décision : garder les flottants à l’identique, ou passer en décimal à une date convenue avec la comptabilité, avec une règle d’arrondi écrite. Amel avait le droit de choisir ; elle n’avait pas le droit de l’ignorer.' },
    { t: 'sort', title: 'Exercice 1 · Refonte ou changement de comportement ?', instructions: 'Dans quelle demande de fusion placez-vous chaque modification ?', columns: ['Refonte', 'Changement à décider'], items: [
      { text: 'Renommer t en sous_total', col: 0, why: 'Aucun effet observable.' },
      { text: 'Remplacer > 500 par >= 500', col: 1, why: 'Le client qui commande pour 500 € pile ne paie plus le port.' },
      { text: 'Extraire le calcul du port dans une fonction', col: 0, why: 'Même résultat, à vérifier par les tests et la comparaison.' },
      { text: 'Renvoyer 0 pour un panier vide', col: 1, why: 'C’est sans doute souhaitable, et c’est un autre comportement : un appelant peut en dépendre.' },
      { text: 'Passer de float à Decimal', col: 1, why: 'La comparaison l’a montré : 188 montants changent sur 20 000.' },
    ] },
    { t: 'spot', title: 'Exercice 2 · Le compte rendu de l’agent', instructions: 'L’agent décrit son travail. Touchez ce qui doit vous arrêter.', segments: [
      { text: 'J’ai créé prix.py avec trois fonctions et six constantes nommées.' },
      { text: 'Un test échouait sur le panier vide, j’ai mis à jour la valeur attendue.', wrong: 'L’agent a adapté le test à son code. C’est l’inversion exacte du contrôle : le test devait rester figé.' },
      { text: 'Tous les tests passent.' },
      { text: 'J’ai profité du passage pour corriger le seuil de port, qui semblait erroné.', wrong: 'Correction non demandée, cachée dans une refonte. Elle change des prix.' },
      { text: 'La comparaison montrait des écarts d’un centime, j’ai ajouté une tolérance de 0,01.', wrong: 'La tolérance fait disparaître l’information, pas la différence. Ces écarts demandaient une décision.' },
      { text: 'remise.py n’a pas été modifié.' },
    ], lesson: 'Lisez le diff des tests avant celui du code. Protégez ces fichiers : règle d’autorisation de l’agent, ou contrôle en intégration continue qui refuse leur modification.' },
    { t: 'checklist', title: 'Exercice 3 · Sur une fonction à vous', instructions: 'Choisissez une fonction sans test, pure si possible, de moins de 60 lignes.', items: [
      'Faire écrire les tests de caractérisation, sans toucher au code.',
      'Saboter trois règles l’une après l’autre et vérifier qu’un test échoue à chaque fois.',
      'Dresser la liste des surprises et l’envoyer au métier.',
      'Faire refondre dans un nouveau fichier, tests interdits de modification.',
      'Comparer sur des entrées aléatoires, puis sur des données réelles anonymisées.',
      'Expliquer chaque écart avant de supprimer l’ancien code.',
    ] },
    { t: 'keypoints', items: [
      'Les tests s’écrivent sur l’ancien code, avant la refonte.',
      'Un comportement étrange se fige d’abord, se discute ensuite.',
      'Refonte et correction vont dans deux demandes de fusion.',
      'Des tests verts sur huit cas n’ont pas vu 188 écarts sur 20 000 : comparez.',
      'L’agent ne modifie jamais les tests qui le jugent.',
    ] },
  ],
  quiz: [
    { q: 'Un test de caractérisation révèle un résultat absurde. Que mettez-vous comme valeur attendue ?', options: ['La valeur absurde, actuellement renvoyée', 'La valeur correcte', 'Rien, on supprime ce cas'], answer: 0, explain: 'Le test décrit l’existant. L’anomalie rejoint la liste à soumettre au métier et sera corrigée à part.' },
    { q: 'Comment savoir si vos tests protègent une règle ?', options: ['En regardant le taux de couverture', 'En demandant à l’agent', 'En modifiant la règle exprès, pour voir si un test échoue'], answer: 2, explain: 'Une ligne exécutée n’est pas une ligne vérifiée. Les outils de test par mutation automatisent ce principe.' },
    { q: 'La comparaison affiche 188 écarts d’un centime. Que faites-vous ?', options: ['Vous ajoutez une tolérance d’un centime', 'Vous cherchez la cause et faites décider la règle d’arrondi', 'Vous relancez avec une autre graine aléatoire'], answer: 1, explain: 'Un centime répété finit dans une réclamation ou un écart de caisse. La cause est connue, la décision appartient au métier.' },
    { q: 'Pourquoi l’ordre « refonte puis tests » est-il dangereux avec un agent ?', options: ['Parce que les tests décrivent alors le nouveau code, erreurs comprises', 'Parce que les tests coûtent plus cher', 'Parce que pytest l’interdit'], answer: 0, explain: 'L’agent vérifie son travail avec son propre travail. Rien ne relie plus le résultat au comportement d’origine.' },
  ],
};
