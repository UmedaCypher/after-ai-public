import type { Module } from '../types';

/** A18 · Analyste de données : vérifier du SQL généré. Les requêtes ont été exécutées (SQLite). */
export const analysteSql: Module = {
  slug: 'analyste-verifier-une-requete-generee',
  code: 'A18',
  title: 'Analyste : la requête s’exécute, le chiffre est faux',
  minutes: 35,
  updated: '2027-01-02',
  summary: 'Trois pièges de SQL qui ne déclenchent aucune erreur : la jointure qui multiplie, le NULL qui efface, la date qui coupe. Les reproduire, les détecter, puis outiller sa relecture.',
  objectives: [
    'Repérer une jointure qui multiplie les lignes',
    'Reconnaître les pièges du NULL et des bornes de dates',
    'Fournir à un assistant le contexte qui évite ces erreurs',
    'Ajouter à chaque requête des contrôles qui peuvent échouer',
  ],
  blocks: [
    { t: 'situation', who: 'Karim, analyste dans une société de vente en ligne', text: 'Le comité demande le chiffre d’affaires de novembre et la part déjà encaissée. Karim décrit les tables à un assistant, qui écrit une requête élégante. Elle tourne en deux secondes : 1 150 € sur l’échantillon. La comptabilité annonce 550 €. Aucune erreur, aucun avertissement. L’entreprise vient d’ouvrir le paiement en trois fois.' },
    { t: 'p', text: 'Une requête fausse qui plante se corrige en une minute. Une requête fausse qui **répond** finit dans un tableau de bord. Voici un échantillon que vous pouvez recréer chez vous, dans SQLite ou dans votre base de test.' },
    { t: 'code', title: 'Échantillon', text: `create table commandes (id integer, jour text, montant real);
create table paiements (id integer, commande_id integer, montant real);

insert into commandes values
  (1, '2026-11-02', 120), (2, '2026-11-03', 80),
  (3, '2026-11-05', 300), (4, '2026-11-09', 50);

-- La commande 3 est payée en trois fois, la 4 ne l'est pas encore
insert into paiements values
  (1, 1, 120), (2, 2, 80),
  (3, 3, 100), (4, 3, 100), (5, 3, 100);` },
    { t: 'h', text: 'Piège 1 · La jointure qui multiplie' },
    { t: 'code', title: 'La requête générée', text: `select sum(c.montant) as chiffre_affaires, sum(p.montant) as encaisse
from commandes c
left join paiements p on p.commande_id = c.id;
-- chiffre_affaires : 1150     encaisse : 500` },
    { t: 'p', text: 'La commande 3 a trois paiements, donc trois lignes après la jointure. Ses 300 € sont comptés trois fois. Le total encaissé, lui, est juste, ce qui rend le résultat crédible. Un assistant qui ignore le paiement en trois fois n’a aucune raison de s’en méfier.' },
    { t: 'code', title: 'La version juste : agréger avant de joindre', text: `with par_commande as (
  select commande_id, sum(montant) as encaisse
  from paiements
  group by commande_id
)
select sum(c.montant) as chiffre_affaires,
       sum(coalesce(p.encaisse, 0)) as encaisse,
       count(*) as commandes
from commandes c
left join par_commande p on p.commande_id = c.id;
-- chiffre_affaires : 550     encaisse : 500     commandes : 4` },
    { t: 'callout', tone: 'warn', title: 'Le faux remède', text: 'Face au doublon, un assistant propose souvent « sum(distinct c.montant) ». Cela semble marcher, jusqu’au jour où deux commandes différentes valent 80 €. L’une des deux disparaît alors du total. On corrige le **grain**, c’est-à-dire ce que représente une ligne, pas le symptôme.' },
    { t: 'h', text: 'Piège 2 · Le NULL qui efface tout' },
    { t: 'p', text: 'On cherche les clients sans aucun achat. Trois clients existent, un seul a acheté. Mais une vente au comptoir a été enregistrée sans identifiant.' },
    { t: 'code', title: 'Deux écritures, deux réponses', text: `select count(*) from clients
where id not in (select client_id from ventes);
-- 0

select count(*) from clients c
where not exists (select 1 from ventes v where v.client_id = c.id);
-- 2` },
    { t: 'p', text: 'Avec « not in », un seul NULL dans la liste suffit : SQL ne peut plus affirmer que l’identifiant en est absent, et n’affiche personne. « Zéro client inactif » est une excellente nouvelle que personne ne songera à vérifier.' },
    { t: 'h', text: 'Piège 3 · La date qui coupe' },
    { t: 'code', title: 'Novembre, sans le 30', text: `-- jour contient la date et l'heure
where jour between '2026-11-01' and '2026-11-30'
-- 40 € : les ventes du 30 novembre ont disparu

where jour >= '2026-11-01' and jour < '2026-12-01'
-- 200 €` },
    { t: 'p', text: 'Comparé à un horodatage, « 2026-11-30 » signifie minuit au début de la journée. Le dernier jour du mois disparaît. Écrivez toujours une borne de fin **exclue**, au premier jour de la période suivante. Pensez aussi au fuseau horaire de la base.' },
    { t: 'h', text: 'Donner le contexte qui manque' },
    { t: 'build', title: 'Ce que chaque précision évite', base: 'Écris la requête du chiffre d’affaires et de l’encaissé de novembre', parts: [
      { label: 'Grain', text: 'commandes : une ligne par commande ; paiements : zéro à trois lignes par commande' },
      { label: 'Vides', text: 'client_id est vide pour les ventes au comptoir' },
      { label: 'Temps', text: 'jour est un horodatage en UTC ; le mois s’entend à l’heure de Paris' },
      { label: 'Contrôle', text: 'ajoute une requête de contrôle par table jointe' },
    ], resultLabel: 'Ce que devient la requête', result: [
      { part: 0, before: 'Jointure directe, commandes comptées trois fois', after: 'Paiements agrégés par commande avant la jointure' },
      { part: 1, before: 'not in, et aucun client affiché', after: 'not exists, et deux clients affichés' },
      { part: 2, before: 'between, et le 30 novembre perdu', after: 'Borne de fin exclue, conversion à l’heure de Paris' },
      { part: 3, before: 'Un total, à croire sur parole', after: 'Un total et quatre commandes sur quatre' },
    ], caption: 'Activez les précisions une par une. Exemple illustratif, d’après l’échantillon du module.' },
    { t: 'prompt', title: 'Demande · Requête avec contrôles', text: 'Avant d’écrire, rappelle le grain de chaque table et la cardinalité de chaque jointure. Si une information manque, pose la question au lieu de supposer.\nÉcris ensuite la requête, en agrégeant avant de joindre.\nAjoute trois contrôles séparés :\n1. nombre de lignes de la table principale avant et après les jointures ;\n2. total calculé sur la table seule, à comparer au total de la requête ;\n3. nombre de valeurs vides dans chaque clé de jointure.\nPour chaque contrôle, écris la valeur attendue et ce que signifierait un écart.' },
    { t: 'callout', tone: 'tip', title: 'Un jeu d’essai de dix lignes', text: 'Gardez un petit échantillon piégé : une commande payée en trois fois, une sans paiement, un identifiant vide, une vente le dernier soir du mois, deux montants égaux. Calculez la bonne réponse à la main, une fois. Toute requête générée passe d’abord par là.' },
    { t: 'spot', title: 'Exercice 1 · Relisez cette requête', instructions: 'But : ventes de décembre par commercial, y compris ceux qui n’ont rien vendu. Un commercial peut appartenir à plusieurs équipes. Touchez les lignes à corriger.', segments: [
      { text: 'select c.nom, sum(v.montant) as total' },
      { text: 'from commerciaux c' },
      { text: 'left join ventes v on v.commercial_id = c.id' },
      { text: 'join equipes_membres m on m.commercial_id = c.id', wrong: 'Un commercial membre de deux équipes voit ses ventes doublées. Cette table ne sert à rien ici.' },
      { text: 'where v.jour >= \'2026-12-01\' and v.jour < \'2027-01-01\'', wrong: 'Les bornes sont bonnes, la place est mauvaise. Dans le where, ce filtre élimine les commerciaux sans vente. Il doit passer dans la condition de la jointure.' },
      { text: 'group by c.nom', wrong: 'Deux homonymes seraient fusionnés. Regroupez par identifiant, puis affichez le nom.' },
      { text: 'order by total desc;' },
    ], lesson: 'Chaque ligne est valide. C’est la question posée, « y compris ceux qui n’ont rien vendu », qui révèle l’erreur de filtre.' },
    { t: 'checklist', title: 'Exercice 2 · Une requête de votre tableau de bord', instructions: 'Choisissez-en une qui joint au moins deux tables.', items: [
      'Écrire le grain de chaque table en une phrase.',
      'Compter les lignes avant et après chaque jointure.',
      'Recalculer le total principal sur une table seule.',
      'Chercher les valeurs vides dans les clés.',
      'Vérifier le premier et le dernier jour de la période.',
      'Travailler sur un accès en lecture seule, sans données personnelles dans la conversation.',
    ] },
    { t: 'keypoints', items: [
      'Une requête qui s’exécute n’est pas une requête juste.',
      'Agrégez avant de joindre quand une ligne en rencontre plusieurs.',
      'Préférez not exists à not in dès qu’une clé peut être vide.',
      'Écrivez une borne de fin exclue.',
      'Donnez le grain des tables, et exigez des contrôles.',
    ] },
  ],
  quiz: [
    { q: 'Après une jointure, le nombre de lignes passe de 10 000 à 13 400. Que faites-vous ?', options: ['Rien, la jointure a enrichi les données', 'Vous ajoutez distinct', 'Vous cherchez quelle clé correspond à plusieurs lignes'], answer: 2, explain: 'Des lignes ont été multipliées. Toute somme sur la table principale est désormais suspecte.' },
    { q: 'Une requête avec not in ne renvoie aucune ligne. Quelle est la première piste ?', options: ['Une valeur NULL dans la sous-requête', 'Un index manquant', 'Une faute de frappe dans un nom de table'], answer: 0, explain: 'Un NULL rend la comparaison indéterminée. Une faute de frappe aurait produit une erreur.' },
    { q: 'Pourquoi l’assistant a-t-il manqué le paiement en trois fois ?', options: ['Il ne sait pas écrire de jointure', 'Rien dans la demande ne disait qu’une commande peut avoir plusieurs paiements', 'La base était trop petite'], answer: 1, explain: 'La cardinalité est une règle de votre métier. Elle ne se lit pas toujours dans le nom des colonnes.' },
    { q: 'Quel contrôle aurait révélé l’erreur de Karim le plus vite ?', options: ['Relancer la requête', 'Demander à l’assistant s’il est sûr', 'Comparer avec la somme des commandes sans jointure'], answer: 2, explain: '550 contre 1 150 : l’écart saute aux yeux. Relancer donne le même résultat faux.' },
  ],
};
