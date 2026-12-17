"""Étape 1 : exposition à l'IA générative de chaque profession PCS 2020 (scores OIT 2025 × matrice INSEE PCS → ISCO).
Sortie : pcs_expo.csv (PCS4, mu = score moyen, p34 = part niveaux 3-4, p14 = part niveaux 1-4, cover)."""
import os
import pandas as pd
DATA = os.environ.get('DATA', '/tmp/data')
HERE = os.path.dirname(os.path.abspath(__file__))
d=pd.read_excel(f'{DATA}/ilo/Final_Scores_ISCO08_Gmyrek_et_al_2025.xlsx')
o=d.groupby('ISCO_08').agg(title=('Title','first'),mu=('mean_score_2025','first'),sd=('SD_2025','first'),cat=('potential25','first')).reset_index()
o['ISCO_08']=o.ISCO_08.astype(str).str.zfill(4)
o['g']=o.cat.map({'Exposed: Gradient 4':4,'Exposed: Gradient 3':3,'Exposed: Gradient 2':2,'Exposed: Gradient 1':1,'Minimal Exposure':0,'Not Exposed':-1})
# impute n.e.c. codes absent from ILO list: mean of 3-digit siblings (documented)
m=pd.read_csv(f'{DATA}/insee/matrice.csv',sep=';',dtype=str)
m['pct']=pd.to_numeric(m.PCT.str.replace(',','.'),errors='coerce')
m=m.dropna(subset=['pct'])
missing=sorted(set(m.ISCO4)-set(o.ISCO_08))
imp=[]
for c in missing:
    sib=o[o.ISCO_08.str[:3]==c[:3]]
    if len(sib) and not c.startswith('0'):
        mu=sib.mu.mean()
        imp.append(dict(ISCO_08=c,title='(imputé) moyenne du groupe '+c[:3],mu=mu,g=None,imputed=True))
o['imputed']=False
o=pd.concat([o,pd.DataFrame(imp)],ignore_index=True)
x=m.merge(o,left_on='ISCO4',right_on='ISCO_08',how='inner')
x['w']=x.pct
def agg(gr):
    w=gr.w.sum()
    known=gr[gr.g.notna()]
    return pd.Series(dict(mu=(gr.mu*gr.w).sum()/w,
        p34=(known.w*(known.g>=3)).sum()/known.w.sum(), p14=(known.w*(known.g>=1)).sum()/known.w.sum(),
        cover=w/100))
pcs=x.groupby('PCS4').apply(agg,include_groups=False).reset_index()
pcs.to_csv(f'{HERE}/pcs_expo.csv',index=False)
print(pcs.describe()); print('imputed',[i['ISCO_08'] for i in imp])
