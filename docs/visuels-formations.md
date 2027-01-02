# Visuels des formations

Chaque visuel montre un mécanisme et se manipule. S'il ne fait que décorer, on s'en passe. Un à deux par module, à la place d'un texte ou de cartes, pas en plus.

Tout se déclare dans le contenu (`lib/courses/…`), sans écrire de composant. Types : `VisualBlock` dans `lib/courses/types.ts`.

| Bloc | Pour montrer | Exemple en place |
| --- | --- | --- |
| `flow` | un enchaînement, une synergie entre outils, une boucle d'amélioration, un point de contrôle humain | `automatiser.ts`, `agents-ia.ts` |
| `build` | une demande qui s'enrichit et le résultat qui change en face | `premiers-pas.ts`, module 4 |
| `views` | un même document vu de deux façons (avant / après, personne / agent) | `agents-ia.ts`, `premiers-pas.ts`, module 5 |
| `anatomy` | un texte annoté passage par passage | `verifier.ts` |
| `predict` | une phrase construite mot après mot | `premiers-pas.ts`, module 1 |
| `timeline` | des échéances datées ; « Aujourd'hui » se place tout seul d'après la date du lecteur | `ai-act-rgpd.ts`, `metier-comptabilite.ts` |
| `matrix` | un classement sur deux axes, avec un filtre qui écarte avant de classer | `cas-usage.ts` |
| `levels` | des niveaux (`pyramide`) ou des couches d'égale importance (`couches`) | `choisir-son-outil.ts`, `territoire-donnees.ts` |
| `share` | un pourcentage publié, en points sur cent ; le second groupe est compris dans le premier | `emploi-etudes.ts`, `veille-sources.ts` |
| `bars` | quelques valeurs comparées, avec ou sans seuil | `acheter-outil-ia.ts`, `manager-ia.ts` |
| `sheet` | un tableau, les cellules qu'une formule utilise et son résultat | `tableurs.ts` |

Options de blocs existants :

- `build` : `art: 'affiche'` dessine le résultat au lieu de le décrire seulement (`visuels.ts`).
- `cards` : `illus` sur chaque carte (13 vignettes, `VignetteName`). Toutes les cartes d'un groupe ou aucune.
- `chat` : `mark`, les passages que la relance a changés.
- `situation` : `scene` (4 scènes, `SceneName`). Une nouvelle scène se dessine dans `Scene.tsx`, cadre 480 × 200, textes de 14 px au moins.

## Écrire un `flow`

- 3 à 6 nœuds, libellés de deux mots au plus, `kind: 'humain'` quand une personne intervient.
- `steps` est le parcours réel : on peut repasser par un nœud (`at` plus petit que le précédent) et ajouter `loop` pour dessiner le retour.
- `sample` montre ce qui circule : une donnée, une phrase, un nom de fichier. C'est ce qui rend l'étape concrète.
- `gate` arrête le circuit jusqu'au clic du lecteur. À réserver à la validation humaine.

```ts
{
  t: 'flow',
  title: 'Former l’IA avant d’automatiser',
  nodes: [
    { label: 'Essai', icon: 'ia' },
    { label: 'Correction', icon: 'humain', kind: 'humain' },
    { label: 'Skill', icon: 'skill' },
    { label: 'Automatisation', icon: 'boucle' },
  ],
  steps: [
    { at: 0, text: 'Premier essai, guidé étape par étape.', sample: 'Compte rendu trop long, ton trop formel.' },
    { at: 1, text: 'Vous dites ce qui ne va pas, et pourquoi.' },
    { at: 0, text: 'Nouvel essai, avec vos corrections.' },
    { at: 1, text: 'Le résultat est bon, plusieurs fois de suite.', gate: 'Oui, je le signerais' },
    { at: 2, text: 'Vous enregistrez la méthode.' },
    { at: 3, text: 'Elle peut maintenant tourner seule, avec un contrôle régulier.' },
  ],
  loop: { from: 1, to: 0, label: 'Corriger' },
}
```

## Règles

- Un visuel ne donne pas les réponses de l'exercice qui le suit.
- Données, personnes et entreprises fictives signalées dans `caption`. Aucun chiffre présenté comme une mesure s'il est illustratif. `share` et `bars` portent une source ou la mention « exemple » dans `caption`.
- Les textes des visuels sont lus par « Écouter ce module » (`components/course/plain.ts`).
- Les figures démarrent à l'écran, s'arrêtent à la fin, ont pause et pas à pas. En mouvement réduit, rien ne démarre seul et les dessins affichent leur état final.
- Couleurs et styles : `app/(site)/visuels.css`. Fond des encarts : dégradé bleu vers blanc et petits points, accents bleu, marine et bleu gris. Pas de violet.

## Image et code long

- `image` : une capture ou un document réellement produit pendant le montage (fichier dans `public/academie/`). `minWidth` la fait défiler sur téléphone au lieu de la réduire. Ces fichiers sont publics : rien de confidentiel.
- `code` : au-delà d'une trentaine de lignes, le bloc défile sur place. Les scripts et workflows des formations expertes sont dans `lib/courses/modules/expert-code/` ; ils reprennent les fichiers exécutés pendant les essais.
