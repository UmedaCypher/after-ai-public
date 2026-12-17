"""Étude « IA et emploi en Île-de-France » : calcule les indicateurs et la carte, écrit lib/etudes-idf/data.json.

Entrées (dossier DATA, voir README.md) : scores OIT 2025, matrice INSEE PCS 2020 → ISCO-08,
RP 2022 fichiers détail INDREG et INDCVI (parquet), composition EPT/EPCI 2024, populations légales 2022,
contours communaux IGN Admin Express (france-geojson). Sortie déterministe, arrondie.
"""
import json, os, sys
import pandas as pd, duckdb
from shapely.geometry import shape, mapping
from shapely.ops import unary_union

DATA = os.environ.get('DATA', '/tmp/data')
OUT = os.path.join(os.path.dirname(__file__), '../../lib/etudes-idf/data.json')
c = duckdb.connect()
pcs = pd.read_csv(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pcs_expo.csv'))
c.register('pcs', pcs)
INDREG = f'{DATA}/insee/indreg.parquet'; INDCVI = f'{DATA}/insee/indcvi.parquet'

# Libellés
lab = pd.read_csv(f'{DATA}/insee/varmod.csv', sep=';', dtype=str, header=None, names=['var','vlib','mod','mlib','t','l'])
lab['mod'] = lab['mod'].str.replace('\u200c', '')
PROF = lab[lab['var']=='PROF'].set_index('mod').mlib.to_dict()
CS = lab[lab['var']=='CS'].set_index('mod').mlib.to_dict()

# NA38 → NA17
na = {'AZ':'AZ','BZ':'DE','DZ':'DE','EZ':'DE','CA':'C1','CD':'C2','CI':'C3','CJ':'C3','CK':'C3','CL':'C4','FZ':'FZ','GZ':'GZ','HZ':'HZ','IZ':'IZ','JA':'JZ','JB':'JZ','JC':'JZ','KZ':'KZ','LZ':'LZ','MA':'MN','MB':'MN','MC':'MN','NZ':'MN','OZ':'OQ','PZ':'OQ','QA':'OQ','QB':'OQ','RZ':'RU','SZ':'RU','TZ':'RU','UZ':'RU'}
for k in ['CB','CC','CE','CF','CG','CH','CM']: na[k] = 'C5'
c.register('na', pd.DataFrame(list(na.items()), columns=['NA38','NA17']))

c.sql(f"""create table ind as select r.REGION, r.DEPT, r.GS, r.SEXE, r.PROF, coalesce(na.NA17,'ZZ') NA17, r.CS, r.IPONDI w, p.mu, p.p34, p.p14
  from '{INDREG}' r left join pcs p on r.PROF=p.PCS4 left join na on r.NA38=na.NA38 where r.TACT='11'""")

def ind(where):
    return c.sql(f"""select sum(w) emp, sum(w*mu)/sum(case when mu is not null then w end) mu,
      sum(w*p34)/sum(case when mu is not null then w end) p34, sum(w*p14)/sum(case when mu is not null then w end) p14
      from ind where {where}""").df().iloc[0]

def r1(x, n=3): return None if x is None or pd.isna(x) else round(float(x), n)
def rn(x): return int(round(float(x), -2))  # effectifs arrondis à la centaine

def bloc(row):
    return dict(emploi=rn(row.emp), score=r1(row.mu), forte=r1(row.p34), exposes=r1(row.p14))

france = ind('true'); idf = ind("REGION='11'")
sexe = {s: bloc(ind(f"REGION='11' and SEXE='{s}'")) for s in ['1','2']}
sexe_fr = {s: bloc(ind(f"SEXE='{s}'")) for s in ['1','2']}

# Régions (métropole + DOM) pour comparaison
REG = {'11':'Île-de-France','24':'Centre-Val de Loire','27':'Bourgogne-Franche-Comté','28':'Normandie','32':'Hauts-de-France','44':'Grand Est','52':'Pays de la Loire','53':'Bretagne','75':'Nouvelle-Aquitaine','76':'Occitanie','84':'Auvergne-Rhône-Alpes','93':"Provence-Alpes-Côte d'Azur",'94':'Corse'}
regions = [dict(code=k, nom=v, **bloc(ind(f"REGION='{k}'"))) for k, v in REG.items()]

def top_metiers(df, n=8):
    df = df.copy(); df['nexp'] = df.n * df.p34
    df = df[df.nexp > 0].sort_values('nexp', ascending=False).head(n)
    return [dict(code=p, libelle=PROF.get(p, p), emploi=rn(e), forte=r1(s)) for p, e, s in zip(df.PROF, df.n, df.p34)]

DEP = {'75':'Paris','77':'Seine-et-Marne','78':'Yvelines','91':'Essonne','92':'Hauts-de-Seine','93':'Seine-Saint-Denis','94':'Val-de-Marne','95':"Val-d'Oise"}
departements = []
for d, nom in DEP.items():
    b = bloc(ind(f"REGION='11' and DEPT='{d}'"))
    pr = c.sql(f"select PROF, sum(w) n, any_value(p34) p34 from ind where REGION='11' and DEPT='{d}' and mu is not null group by 1").df()
    sx = {s: r1(ind(f"REGION='11' and DEPT='{d}' and SEXE='{s}'").p34) for s in ['1','2']}
    departements.append(dict(code=d, nom=nom, **b, femmes=sx['2'], hommes=sx['1'], metiers=top_metiers(pr), mesure='directe'))

# Métiers à l'échelle régionale
pr = c.sql("select PROF, sum(w) n, any_value(p34) p34 from ind where REGION='11' and mu is not null group by 1").df()
metiers_idf = top_metiers(pr, 12)
fam = c.sql("select CS, sum(w) n, sum(w*p34) nexp from ind where REGION='11' and mu is not null group by 1 order by nexp desc").df()
familles_idf = [dict(code=k, libelle=CS.get(k, k), emploi=rn(n), forte=r1(e/n), part_des_exposes=r1(e/fam.nexp.sum())) for k, n, e in zip(fam.CS, fam.n, fam.nexp)][:8]

# --- Territoires : estimation synthétique (cellules département × groupe social × secteur) ---
c.sql("""create table cells as select DEPT, GS, NA17, sum(w) w, sum(w*mu)/sum(w) mu, sum(w*p34)/sum(w) p34, sum(w*p14)/sum(w) p14
  from ind where REGION='11' and mu is not null group by all""")
c.sql("create table rcells as select GS, NA17, sum(w*mu)/sum(w) mu, sum(w*p34)/sum(w) p34, sum(w*p14)/sum(w) p14 from cells group by all")
c.sql("""create table cellprof as select DEPT, GS, NA17, PROF, sum(w) w from ind where REGION='11' and mu is not null group by all""")
c.sql(f"create table cvi as select DEPT, substr(IRIS,1,5) com, GS, NA17, sum(IPONDI) n from '{INDCVI}' where REGION='11' and TACT='11' group by all")

def estimate(coms):
    lst = ','.join(f"'{x}'" for x in coms)
    e = c.sql(f"""select sum(n) emp, sum(n*coalesce(e.mu,r.mu))/sum(n) mu, sum(n*coalesce(e.p34,r.p34))/sum(n) p34, sum(n*coalesce(e.p14,r.p14))/sum(n) p14
      from cvi v left join cells e using (DEPT,GS,NA17) left join rcells r using (GS,NA17) where v.com in ({lst})""").df().iloc[0]
    pr = c.sql(f"""select cp.PROF, sum(v.n*cp.w/e.w) n from cvi v join cells e using (DEPT,GS,NA17) join cellprof cp using (DEPT,GS,NA17)
      where v.com in ({lst}) group by 1""").df().merge(pcs[['PCS4','p34']], left_on='PROF', right_on='PCS4')
    return e, pr

# Validation de l'estimation : départements estimés avec les seules cellules régionales
validation = []
for d, nom in DEP.items():
    est = c.sql(f"select sum(n*r.p34)/sum(n) p34 from cvi v join rcells r using (GS,NA17) where v.DEPT='{d}'").df().iloc[0].p34
    reel = next(x for x in departements if x['code']==d)['forte']
    validation.append(dict(code=d, nom=nom, mesure=reel, estimation=r1(est)))
ecart_max = max(abs(v['mesure']-v['estimation']) for v in validation)

comp = pd.read_csv(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'territoires_communes.csv'), dtype=str)
pop = pd.read_excel(f'{DATA}/geo/pop.xlsx', 'Communes', engine='calamine', skiprows=7, dtype=str)
pop['CODGEO'] = pop['Code département'] + pop['Code commune']; pop['pm'] = pop['Population municipale'].astype(int)
comp = comp.merge(pop[['CODGEO','pm']], on='CODGEO', how='left')
covered = set(c.sql("select distinct com from cvi").df().com)
T = [
  ('est-ensemble', 'Est Ensemble', 'Est Ensemble', 'Établissement public territorial'),
  ('plaine-commune', 'Plaine Commune', 'Plaine Commune', 'Établissement public territorial'),
  ('grand-orly-seine-bievre', 'Grand-Orly Seine Bièvre', 'Grand-Orly Seine Bièvre', 'Établissement public territorial'),
  ('cergy-pontoise', 'Cergy-Pontoise', "Communauté d'agglomération de Cergy-Pontoise", "Communauté d'agglomération"),
  ('saint-quentin-en-yvelines', 'Saint-Quentin-en-Yvelines', "Communauté d'agglomération de Saint-Quentin-en-Yvelines", "Communauté d'agglomération"),
  ('grand-paris-sud', 'Grand Paris Sud', "Communauté d'agglomération Grand Paris Sud Seine Essonne Sénart", "Communauté d'agglomération"),
]
territoires = []
p75 = next(x for x in departements if x['code']=='75')
territoires.append(dict(slug='paris', nom='Paris', type='Commune et département', communes=1, population=int(pop[pop.CODGEO.str[:2]=='75'].pm.sum()),
    couverture=1.0, mesure='directe', **{k: p75[k] for k in ['emploi','score','forte','exposes','metiers']}, departements=['75'], codes=['75']))
for slug, nom, key, typ in T:
    g = comp[comp.terr==key]
    coms = [x for x in g.CODGEO if x in covered]
    e, pr = estimate(coms)
    territoires.append(dict(slug=slug, nom=nom, type=typ, communes=len(g), population=int(g.pm.sum()),
        couverture=r1(g[g.CODGEO.isin(coms)].pm.sum()/g.pm.sum()), mesure='estimation', **bloc(e),
        metiers=top_metiers(pr.rename(columns={'n':'n'}), 6), departements=sorted(set(g.CODGEO.str[:2])), codes=sorted(g.CODGEO.tolist())))

# --- Carte : projection, simplification, contours ---
import glob
feats = {}
for f in glob.glob(f'{DATA}/geojson/fg/departements/*/communes-*.geojson'):
    for ft in json.load(open(f))['features']:
        feats[ft['properties']['code']] = shape(ft['geometry'])
# Fusions communales postérieures au contour 2018 : rattacher les anciennes communes
FUSIONS = {'91182': '91228'}  # Courcouronnes → Évry-Courcouronnes (2019)
for old, new in FUSIONS.items():
    if old in feats: feats[new] = unary_union([feats.pop(old), feats.get(new)]) if new in feats else feats.pop(old)
import math
allg = unary_union(list(feats.values()))
minx, miny, maxx, maxy = allg.bounds
k = math.cos(math.radians((miny+maxy)/2))
W = 1000; sc = W/((maxx-minx)*k); H = round((maxy-miny)*sc)
def proj(geom):
    import shapely
    return shapely.ops.transform(lambda x, y, z=None: ((x-minx)*k*sc, (maxy-y)*sc), geom)
def path(geom, tol=0.6):
    g = proj(geom).simplify(tol, preserve_topology=True)
    polys = [g] if g.geom_type=='Polygon' else list(g.geoms)
    out = []
    for p in polys:
        for ring in [p.exterior, *p.interiors]:
            pts = list(ring.coords)
            out.append('M' + 'L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + 'Z')
    return ''.join(out)
dep_geom = {d: unary_union([g for code, g in feats.items() if code[:2]==d]) for d in DEP}
carte = dict(largeur=W, hauteur=H,
    departements=[dict(code=d, d=path(g, 0.8), cx=round(proj(g).representative_point().x), cy=round(proj(g).representative_point().y)) for d, g in dep_geom.items()],
    territoires=[])
for t in territoires:
    codes = t['codes'] if t['slug']!='paris' else [c_ for c_ in feats if c_.startswith('75')]
    missing = [x for x in codes if x not in feats]
    if missing: print('contour manquant', t['slug'], missing, file=sys.stderr)
    g = unary_union([feats[x] for x in codes if x in feats]).buffer(0.0005).buffer(-0.0005)
    p = proj(g).representative_point()
    carte['territoires'].append(dict(slug=t['slug'], d=path(g, 0.7), cx=round(p.x), cy=round(p.y)))
tb = unary_union([proj(unary_union([feats[x] for x in (t['codes'] if t['slug']!='paris' else [c_ for c_ in feats if c_.startswith('75')]) if x in feats])) for t in territoires]).bounds
pad = 40
carte['cadre'] = [round(tb[0]-pad), round(tb[1]-pad), round(tb[2]-tb[0]+2*pad), round(tb[3]-tb[1]+2*pad)]
for t in territoires: t.pop('codes')

out = dict(
    titre='IA et emploi en Île-de-France', millesime='Décembre 2026',
    france=bloc(france), idf=bloc(idf), sexe_idf={'hommes': sexe['1'], 'femmes': sexe['2']}, sexe_france={'hommes': sexe_fr['1'], 'femmes': sexe_fr['2']},
    regions=regions, departements=departements, territoires=territoires, metiers_idf=metiers_idf, familles_idf=familles_idf,
    validation=dict(ecart_max=r1(ecart_max), departements=validation), carte=carte)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=1)
print('ok', OUT, os.path.getsize(OUT))
