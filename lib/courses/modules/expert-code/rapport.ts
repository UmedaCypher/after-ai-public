/** Chaîne « Le rapport mensuel ». Textes repris des fichiers exécutés pendant les essais : ne pas les retoucher sans les rejouer. */

export const contratJson = `{
  "feuille": "Ventes",
  "colonnes": ["date", "agence", "famille", "ca_ht", "cout"],
  "agences": ["Angers", "Nantes", "Rennes"],
  "familles": ["Location", "Vente", "Entretien"],
  "ecart_alerte": 0.40
}`;

export const historiqueJson = `{
  "2026-11": {
    "total": 118900,
    "Angers": 35600,
    "Nantes": 44100,
    "Rennes": 39200,
    "Location": 62800,
    "Vente": 39900,
    "Entretien": 16200,
    "taux_marge": 0.362
  }
}`;

export const controlerPy = `"""Étape 1. Refuse un fichier douteux avant tout calcul."""
import json, sys
from datetime import date, datetime
from pathlib import Path
from openpyxl import load_workbook

mois = sys.argv[1]                      # exemple : 2026-12
contrat = json.loads(Path("contrat.json").read_text(encoding="utf-8"))
lignes, erreurs, vues = [], [], set()

for agence in contrat["agences"]:
    fichier = Path("entrees") / mois / f"{agence}.xlsx"
    if not fichier.exists():
        erreurs.append(f"{agence} : fichier absent")
        continue
    classeur = load_workbook(fichier, data_only=True, read_only=True)
    if contrat["feuille"] not in classeur.sheetnames:
        erreurs.append(f"{agence} : feuille {contrat['feuille']} absente")
        continue
    table = classeur[contrat["feuille"]].iter_rows(values_only=True)
    entete = [str(c or "").strip().lower() for c in next(table, [])]
    if entete != contrat["colonnes"]:
        erreurs.append(f"{agence} : colonnes inattendues {entete}")
        continue
    for n, valeurs in enumerate(table, start=2):
        if all(v is None for v in valeurs):
            continue
        ligne, ou = dict(zip(entete, valeurs)), f"{agence} ligne {n}"
        jour = ligne["date"].date() if isinstance(ligne["date"], datetime) else ligne["date"]
        if not isinstance(jour, date):
            erreurs.append(f"{ou} : date illisible ({ligne['date']})")
        elif jour.strftime("%Y-%m") != mois:
            erreurs.append(f"{ou} : date hors du mois ({jour})")
        if ligne["agence"] != agence:
            erreurs.append(f"{ou} : agence {ligne['agence']}")
        if ligne["famille"] not in contrat["familles"]:
            erreurs.append(f"{ou} : famille inconnue ({ligne['famille']})")
        for champ in ("ca_ht", "cout"):
            if not isinstance(ligne[champ], (int, float)):
                erreurs.append(f"{ou} : {champ} n'est pas un nombre ({ligne[champ]})")
        if valeurs in vues:
            erreurs.append(f"{ou} : ligne en double")
        vues.add(valeurs)
        lignes.append({**ligne, "date": str(jour)})

if erreurs:
    print("\\n".join(erreurs))
    sys.exit(1)
Path("sortie/lignes.json").write_text(json.dumps(lignes, ensure_ascii=False), encoding="utf-8")
print(f"{len(lignes)} lignes acceptées")`;

export const calculerPy = `"""Étape 2. Tous les chiffres du rapport naissent ici, et nulle part ailleurs."""
import json, sys
from collections import defaultdict
from pathlib import Path

mois = sys.argv[1]
contrat = json.loads(Path("contrat.json").read_text(encoding="utf-8"))
lignes = json.loads(Path("sortie/lignes.json").read_text(encoding="utf-8"))
historique = json.loads(Path("historique.json").read_text(encoding="utf-8"))
annee, m = map(int, mois.split("-"))
precedent = historique[f"{annee - (m == 1)}-{(m - 2) % 12 + 1:02d}"]

def euros(x): return f"{round(x):,}".replace(",", "\\u202f") + "\\u00a0€"
def pct(x): return f"{x * 100:+.1f}".replace(".", ",").replace("-", "−") + "\\u00a0%"
def sens(x): return "stable" if abs(x) < 0.005 else "hausse" if x > 0 else "baisse"

ca, cout = defaultdict(float), 0.0
for l in lignes:
    ca[l["agence"]] += l["ca_ht"]
    ca[l["famille"]] += l["ca_ht"]
    ca["total"] += l["ca_ht"]
    cout += l["cout"]

faits, alertes = {}, []
for cle in ["total", *contrat["agences"], *contrat["familles"]]:
    evolution = ca[cle] / precedent[cle] - 1
    nom = cle.lower()
    if abs(evolution) > contrat["ecart_alerte"]:
        alertes.append(f"{cle} : {pct(evolution)} sur un mois, à vérifier avec l'agence")
    faits[f"ca_{nom}"] = {"libelle": f"CA {cle}", "affiche": euros(ca[cle])}
    faits[f"evol_{nom}"] = {"libelle": f"Évolution du CA {cle} sur un mois",
                            "affiche": pct(evolution), "sens": sens(evolution)}
taux = (ca["total"] - cout) / ca["total"]
ecart = taux - precedent["taux_marge"]
faits["taux_marge"] = {"libelle": "Taux de marge", "affiche": f"{taux * 100:.1f}".replace(".", ",") + "\\u00a0%"}
faits["evol_marge"] = {"libelle": "Évolution du taux de marge", "sens": sens(ecart),
                       "affiche": f"{ecart * 100:+.1f}".replace(".", ",").replace("-", "−") + "\\u00a0point"}

# Le total se recalcule par deux chemins : ils doivent tomber d'accord.
assert abs(sum(ca[a] for a in contrat["agences"]) - sum(ca[f] for f in contrat["familles"])) < 0.01

resultat = {"mois": mois, "faits": faits, "alertes": alertes,
            "graphique": {"categories": contrat["agences"],
                          "precedent": [round(precedent[a]) for a in contrat["agences"]],
                          "courant": [round(ca[a]) for a in contrat["agences"]]}}
Path("sortie/chiffres.json").write_text(json.dumps(resultat, ensure_ascii=False, indent=2), encoding="utf-8")
print("CA", faits["ca_total"]["affiche"], faits["evol_total"]["affiche"], "| marge", faits["taux_marge"]["affiche"])`;

export const consigneMd = `Tu rédiges le commentaire d'un rapport mensuel lu par un comité de direction.
Tu reçois un JSON : "faits" (chaque fait a un identifiant) et "alertes".

Règles
1. N'écris aucun chiffre. Pour citer une valeur, écris son identifiant entre accolades : {ca_total}, {evol_nantes}.
2. Chaque point s'appuie sur un seul fait "evol_…", que tu reportes dans "fait". Recopie son "sens".
3. Décris ce que montrent les faits. Aucune cause : tu ne la connais pas. Si une cause manque au lecteur, pose la question dans "questions".
4. Titre : une phrase de 70 caractères au plus. Trois points, de 140 caractères au plus chacun.
5. Ton neutre, phrases complètes, pas d'adjectif d'intensité.`;

export const schemaJson = `{
  "type": "object",
  "additionalProperties": false,
  "required": ["titre", "points", "questions"],
  "properties": {
    "titre": { "type": "string" },
    "points": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["fait", "sens", "texte"],
        "properties": {
          "fait": { "type": "string" },
          "sens": { "type": "string", "enum": ["hausse", "baisse", "stable"] },
          "texte": { "type": "string" }
        }
      }
    },
    "questions": { "type": "array", "items": { "type": "string" } }
  }
}`;

export const commenterSh = `#!/usr/bin/env bash
# Étape 3. Le modèle rédige, sans outil ni accès aux fichiers.
set -euo pipefail
if [ "\${MOTEUR:-claude}" = "claude" ]; then
  claude --bare -p "$(cat consigne.md)" --tools "" --model claude-opus-5-6 \\
    --max-budget-usd 1 --output-format json --json-schema "$(cat schema.json)" \\
    < sortie/chiffres.json > sortie/brut.json
  jq -e 'select(.is_error == false) | .structured_output // empty' \\
    sortie/brut.json > sortie/commentaire.json ||
    { echo "Pas de commentaire exploitable, voir sortie/brut.json" >&2; exit 1; }
else
  { cat consigne.md; echo; cat sortie/chiffres.json; } |
    codex exec --sandbox read-only --skip-git-repo-check --ephemeral \\
      --output-schema schema.json -o sortie/commentaire.json -
fi`;

export const verifierPy = `"""Étape 4. Le commentaire doit tenir face aux chiffres, sinon on s'arrête."""
import json, re, sys
from pathlib import Path

faits = json.loads(Path("sortie/chiffres.json").read_text(encoding="utf-8"))["faits"]
texte = json.loads(Path("sortie/commentaire.json").read_text(encoding="utf-8"))
erreurs = []

def remplir(phrase, limite, ou):
    libre = re.sub(r"\\{\\w+\\}", "", phrase)
    if re.search(r"\\d", libre):
        erreurs.append(f"{ou} : chiffre écrit à la main")
    for cle in re.findall(r"\\{(\\w+)\\}", phrase):
        if cle not in faits:
            erreurs.append(f"{ou} : fait inconnu {{{cle}}}")
    rendu = re.sub(r"\\{(\\w+)\\}", lambda m: faits.get(m[1], {}).get("affiche", "?"), phrase)
    if len(rendu) > limite:
        erreurs.append(f"{ou} : {len(rendu)} caractères, {limite} au plus")
    return rendu

final = {"titre": remplir(texte["titre"], 90, "titre"), "points": [], "questions": texte["questions"]}
if len(texte["points"]) != 3:
    erreurs.append(f"{len(texte['points'])} points au lieu de 3")
for i, p in enumerate(texte["points"], start=1):
    final["points"].append(remplir(p["texte"], 160, f"point {i}"))
    attendu = faits.get(p["fait"], {}).get("sens")
    if attendu is None:
        erreurs.append(f"point {i} : {p['fait']} n'est pas une évolution")
    elif p["sens"] != attendu:
        erreurs.append(f"point {i} : annonce une {p['sens']}, le calcul dit {attendu}")
    if "{" + p["fait"] + "}" not in p["texte"]:
        erreurs.append(f"point {i} : ne cite pas {p['fait']}")

if erreurs:
    print("\\n".join(erreurs))
    sys.exit(1)
Path("sortie/texte.json").write_text(json.dumps(final, ensure_ascii=False, indent=2), encoding="utf-8")
print("commentaire vérifié")`;

export const presenterPy = `"""Étape 5. Remplit le modèle PowerPoint : textes et graphique restent modifiables."""
import json, sys
from pathlib import Path
from pptx import Presentation
from pptx.chart.data import CategoryChartData

mois = sys.argv[1]
chiffres = json.loads(Path("sortie/chiffres.json").read_text(encoding="utf-8"))
texte = json.loads(Path("sortie/texte.json").read_text(encoding="utf-8"))
MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août",
        "septembre", "octobre", "novembre", "décembre"]
annee, m = map(int, mois.split("-"))

contenu = {"titre": texte["titre"], "periode": f"{MOIS[m - 1].capitalize()} {annee}"}
contenu |= {f"point_{i}": p for i, p in enumerate(texte["points"], start=1)}
contenu |= {cle: fait["affiche"] for cle, fait in chiffres["faits"].items()}

def ecrire(forme, valeur):
    """Remplace le texte sans perdre la police, la taille ni la couleur du modèle."""
    premier, *autres = forme.text_frame.paragraphs[0].runs
    premier.text = valeur
    for reste in autres:
        reste.text = ""

presentation, remplis = Presentation("modele.pptx"), set()
for diapo in presentation.slides:
    for forme in diapo.shapes:
        if forme.has_chart and forme.name == "graphique_agences":
            g, donnees = chiffres["graphique"], CategoryChartData()
            donnees.categories = g["categories"]
            donnees.add_series("Mois précédent", g["precedent"])
            donnees.add_series("Mois du rapport", g["courant"])
            forme.chart.replace_data(donnees)
            remplis.add(forme.name)
        elif forme.has_text_frame and forme.name in contenu:
            ecrire(forme, contenu[forme.name])
            remplis.add(forme.name)

attendus = {"titre", "periode", "point_1", "point_2", "point_3", "ca_total", "evol_total",
            "taux_marge", "graphique_agences"}
if attendus - remplis:
    sys.exit(f"Zones absentes du modèle : {sorted(attendus - remplis)}")
sortie = f"sortie/rapport-{mois}-a-valider.pptx"
presentation.save(sortie)
# Ce qui demande un œil humain voyage à côté du rapport, pas dedans.
liste = [f"[ ] Alerte. {a}" for a in chiffres["alertes"]] + [f"[ ] Question. {q}" for q in texte["questions"]]
Path(f"sortie/a-verifier-{mois}.txt").write_text("\\n".join(liste) or "Rien à signaler", encoding="utf-8")
print(sortie)`;

export const rapportSh = `#!/usr/bin/env bash
# Une commande, cinq étapes. La première qui échoue arrête tout.
set -euo pipefail
cd "$(dirname "$0")"
dernier="from datetime import date, timedelta as t; print(f'{date.today().replace(day=1) - t(1):%Y-%m}')"
mois="\${1:-$(python3 -c "$dernier")}"
rm -rf sortie && mkdir sortie        # aucun reste du passage précédent
python3 controler.py "$mois"
python3 calculer.py "$mois"
bash commenter.sh
python3 verifier.py
python3 presenter.py "$mois"`;

export const cloturerPy = `"""Après validation seulement : le mois validé devient la base de comparaison du suivant."""
import json, sys
from collections import defaultdict
from pathlib import Path

mois, chemin = sys.argv[1], Path("historique.json")
historique = json.loads(chemin.read_text(encoding="utf-8"))
if mois in historique:
    sys.exit(f"{mois} est déjà clôturé")
if json.loads(Path("sortie/chiffres.json").read_text(encoding="utf-8"))["mois"] != mois:
    sys.exit(f"Le dossier sortie ne contient pas {mois}")
ca, cout = defaultdict(float), 0.0
for l in json.loads(Path("sortie/lignes.json").read_text(encoding="utf-8")):
    for cle in ("total", l["agence"], l["famille"]):
        ca[cle] += l["ca_ht"]
    cout += l["cout"]
historique[mois] = {c: round(v, 2) for c, v in ca.items()} | {"taux_marge": round((ca["total"] - cout) / ca["total"], 4)}
chemin.write_text(json.dumps(historique, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"{mois} clôturé")`;

export const livrerSh = `#!/usr/bin/env bash
# Prend les fichiers dans Drive, fabrique le rapport en local, dépose le résultat dans Drive.
set -euo pipefail
cd "$(dirname "$0")"
drive="\${DRIVE:?Indiquez le dossier Drive synchronisé, par exemple DRIVE=\\"\\$HOME/Mon Drive/Rapports\\"}"
dernier="from datetime import date, timedelta as t; print(f'{date.today().replace(day=1) - t(1):%Y-%m}')"
mois="\${1:-$(python3 -c "$dernier")}"   # sans précision : le mois écoulé
mkdir -p "entrees/$mois"
rm -f "entrees/$mois"/*.xlsx
cp "$drive/$mois"/*.xlsx "entrees/$mois/"
bash rapport.sh "$mois"
cp "sortie/rapport-$mois-a-valider.pptx" "sortie/a-verifier-$mois.txt" "$drive/$mois/"
echo "Déposé dans $drive/$mois"`;
