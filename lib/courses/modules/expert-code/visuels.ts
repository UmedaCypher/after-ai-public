/** Chaîne « La production de visuels ». Textes repris des fichiers exécutés pendant les essais : ne pas les retoucher sans les rejouer. */

export const formatsJson = `{
  "A4":    { "page_pt": [595.28, 841.89], "photo_px": [1654, 1170], "accroche_max": 42, "sortie": "pdf" },
  "carre": { "page_pt": [1080, 1080],     "photo_px": [1080, 720],  "accroche_max": 32, "sortie": "jpg" }
}`;

export const productionCsv = `ticket,produit,format,accroche,prix,mention,photo
CREA-41,nacelle,A4,Prenez de la hauteur,149 €,Prix HT par jour,nacelle.jpg
CREA-41,nacelle,carre,Prenez de la hauteur,149 €,Prix HT par jour,nacelle.jpg
CREA-41,pelle,A4,Creusez sans attendre,210 €,Prix HT par jour,pelle.jpg
CREA-41,pelle,carre,Creusez sans attendre,210 €,Prix HT par jour,pelle.jpg`;

export const preparerPy = `"""Vérifie le tableau de production, puis écrit un CSV de fusion par format."""
import csv, json, re, sys
from pathlib import Path
from PIL import Image

formats = json.loads(Path("formats.json").read_text(encoding="utf-8"))
with open("production.csv", encoding="utf-8-sig", newline="") as f:
    lignes = list(csv.DictReader(f))
erreurs, par_format, noms = [], {}, set()

for n, l in enumerate(lignes, start=2):
    ou, fmt = f"ligne {n}", formats.get(l["format"])
    if fmt is None:
        erreurs.append(f"{ou} : format inconnu ({l['format']})")
        continue
    vides = [c for c, v in l.items() if not (v or "").strip()]
    if vides:
        erreurs.append(f"{ou} : champ vide ({', '.join(vides)})")
    if len(l["accroche"]) > fmt["accroche_max"]:
        erreurs.append(f"{ou} : accroche de {len(l['accroche'])} caractères, {fmt['accroche_max']} au plus")
    if not re.fullmatch(r"\\d{1,3}(?:[ \\u00a0\\u202f]?\\d{3})*(?:,\\d{2})?[ \\u00a0\\u202f]€", l["prix"]):
        erreurs.append(f"{ou} : prix mal écrit ({l['prix']})")
    photo = Path("photos") / l["photo"]
    if not photo.is_file():
        erreurs.append(f"{ou} : photo absente ({l['photo']})")
    else:
        with Image.open(photo) as image:
            if any(a < b for a, b in zip(image.size, fmt["photo_px"])):
                erreurs.append(f"{ou} : photo de {image.size[0]} × {image.size[1]} px, "
                               f"il faut {fmt['photo_px'][0]} × {fmt['photo_px'][1]}")
    l["fichier"] = f"{l['ticket']}_{l['produit']}_{l['format']}"
    if l["fichier"] in noms:
        erreurs.append(f"{ou} : doublon ({l['fichier']})")
    noms.add(l["fichier"])
    par_format.setdefault(l["format"], []).append(l)

if erreurs:
    print("\\n".join(erreurs))
    sys.exit(1)

Path("fusion").mkdir(exist_ok=True)
for nom, groupe in par_format.items():
    # Le CSV est rangé à côté des photos : InDesign les retrouve par leur nom.
    with open(f"photos/fusion-{nom}.csv", "w", encoding="utf-16", newline="") as f:
        sortie = csv.writer(f)
        sortie.writerow(["accroche", "prix", "mention", "@photo"])
        sortie.writerows([l["accroche"], l["prix"], l["mention"], l["photo"]] for l in groupe)
    Path(f"fusion/{nom}.json").write_text(json.dumps(groupe, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{nom} : {len(groupe)} visuels")`;

export const controlerVisuelsPy = `"""Compare chaque page exportée à la ligne qui l'a produite, puis nomme et range."""
import json, shutil, subprocess, sys
from pathlib import Path
from pypdf import PdfReader, PdfWriter

formats = json.loads(Path("formats.json").read_text(encoding="utf-8"))
erreurs, a_ecrire = [], []
net = lambda s: "".join(s.split()).lower()      # les coupures de ligne ne comptent pas

for plan in sorted(Path("fusion").glob("*.json")):
    nom, fmt = plan.stem, formats[plan.stem]
    lignes = json.loads(plan.read_text(encoding="utf-8"))
    export = Path("exports") / f"{nom}.pdf"
    if not export.is_file():
        erreurs.append(f"{nom} : export absent")
        continue
    pages = PdfReader(export).pages
    if len(pages) != len(lignes):
        erreurs.append(f"{nom} : {len(pages)} pages pour {len(lignes)} lignes")
        continue
    for page, ligne in zip(pages, lignes):
        texte, boite = net(page.extract_text()), page.trimbox
        for champ in ("accroche", "prix", "mention"):
            if net(ligne[champ]) not in texte:
                erreurs.append(f"{ligne['fichier']} : {champ} introuvable ou tronqué ({ligne[champ]})")
        taille = (float(boite.width), float(boite.height))
        if any(abs(a - b) > 1 for a, b in zip(taille, fmt["page_pt"])):
            erreurs.append(f"{ligne['fichier']} : page de {taille[0]:.0f} × {taille[1]:.0f} pt")
        a_ecrire.append((ligne["fichier"], page, fmt))

if erreurs:
    print("\\n".join(erreurs))
    sys.exit(1)

lot = Path("livraison")
shutil.rmtree(lot, ignore_errors=True)
lot.mkdir()
for fichier, page, fmt in a_ecrire:
    pdf = lot / f"{fichier}.pdf"
    sortie = PdfWriter()
    sortie.add_page(page)
    sortie.write(pdf)
    if fmt["sortie"] == "jpg":
        l, h = fmt["page_pt"]
        subprocess.run(["pdftoppm", "-jpeg", "-singlefile", "-cropbox", "-scale-to-x", str(l),
                        "-scale-to-y", str(h), str(pdf), str(lot / fichier)], check=True)
        pdf.unlink()
print(f"{len(a_ecrire)} fichiers dans {lot}/")`;

export const planchePy = `"""Une page HTML autonome : le lot entier se valide d'un regard."""
import base64, html, json, subprocess
from pathlib import Path

cartes = []
for plan in sorted(Path("fusion").glob("*.json")):
    for l in json.loads(plan.read_text(encoding="utf-8")):
        source = next(Path("livraison").glob(l["fichier"] + ".*"))
        vignette = Path("fusion") / l["fichier"]
        if source.suffix == ".pdf":
            subprocess.run(["pdftoppm", "-jpeg", "-singlefile", "-scale-to", "600", str(source), str(vignette)], check=True)
            image = vignette.with_suffix(".jpg")
        else:
            image = source
        donnees = base64.b64encode(image.read_bytes()).decode()
        cartes.append(f'<figure><img src="data:image/jpeg;base64,{donnees}" alt="">'
                      f'<figcaption><b>{html.escape(l["fichier"])}</b><br>{html.escape(l["accroche"])}'
                      f' · {html.escape(l["prix"])}</figcaption></figure>')
Path("livraison/planche.html").write_text(
    '<!doctype html><meta charset="utf-8"><title>Planche de validation</title><style>body{font:14px sans-serif;'
    'display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px;padding:24px}figure{margin:0}'
    'img{width:100%;border:1px solid #ccd}</style>' + "".join(cartes), encoding="utf-8")
print("livraison/planche.html")`;
