# Étude « IA et emploi en Île-de-France » : calculs

Tous les chiffres de l'étude (page `/observatoire/ia-emploi-ile-de-france/`, fiches territoire, rapport PDF) viennent de `lib/etudes-idf/data.json`, produit par ces scripts à partir de données publiques. Aucun chiffre n'est saisi à la main.

## Données (dossier `$DATA`, `/tmp/data` par défaut)

| Fichier | Source | Licence |
|---|---|---|
| `ilo/Final_Scores_ISCO08_Gmyrek_et_al_2025.xlsx` | `git clone https://github.com/pgmyrek/2025_GenAI_scores_ISCO08 ilo` (OIT, document de travail n° 140) | CC BY 4.0 |
| `insee/matrice.csv` | https://www.insee.fr/fr/statistiques/fichier/8292892/Matrice_PCS_ISCO_pour_programmes.csv | Licence ouverte |
| `insee/indreg.parquet`, `insee/varmod.csv` | RP 2022, « Individus localisés à la région » : https://www.insee.fr/fr/statistiques/8590183 (`RP2022_indreg.parquet`, `varmod_indreg_2022.csv`) | Licence ouverte |
| `insee/indcvi.parquet` | RP 2022, « Individus localisés au canton-ou-ville » : https://www.insee.fr/fr/statistiques/8647104 (`RP2022_indcvi.parquet`) | Licence ouverte |
| `geo/pop.xlsx` | Populations légales 2022 : https://www.insee.fr/fr/statistiques/fichier/8290591/ensemble.xlsx | Licence ouverte |
| `geojson/fg/departements/*/communes-*.geojson` | https://github.com/gregoiredavid/france-geojson (IGN Admin Express) | Licence ouverte |

`territoires_communes.csv` (dans ce dossier) liste les communes de chaque territoire, extraite des fichiers INSEE de composition des EPT et EPCI au 1er janvier 2024 (https://www.insee.fr/fr/information/2510634).

## Étapes

```bash
pip install pandas duckdb pyarrow python-calamine shapely openpyxl
python3 scripts/etude-idf/1_exposition_metiers.py     # → pcs_expo.csv
python3 scripts/etude-idf/2_construire_donnees.py     # → lib/etudes-idf/data.json (indicateurs + carte)
npm run dev                                            # puis, dans un autre terminal :
node scripts/etude-idf/3_pdf.mjs http://localhost:3000 # → public/rapports/*.pdf (Playwright requis)
```

## Méthode (résumé)

1. Score de chaque métier ISCO-08 (OIT 2025) ; niveaux 3-4 = « fortement exposé », 1-4 = « au moins une exposition ». Codes « n.c.a. » absents (1439, 3139, 3435, 5249, 7319, 8189) : moyenne du groupe à 3 chiffres, sans niveau (exclus du calcul des parts). Forces armées exclues.
2. Chaque profession PCS 2020 reçoit la moyenne pondérée de ses correspondances ISCO (matrice INSEE ; cases « ns » ignorées).
3. Départements, régions, France : actifs occupés (TACT = 11) du fichier INDREG, pondérés par IPONDI, au lieu de résidence.
4. Intercommunalités : estimation synthétique. Exposition moyenne par cellule département × groupe socioprofessionnel (GS) × secteur NA17 (INDREG), appliquée aux effectifs des communes du territoire (INDCVI, communes identifiées par leur code IRIS). Validation : chaque département estimé avec les seules cellules régionales, comparé à sa mesure directe (écart maximal dans `data.json` → `validation`).

Les effectifs sont arrondis à la centaine. Les métiers cités pour une intercommunalité sont des estimations (répartition des métiers de chaque cellule dans le département).
