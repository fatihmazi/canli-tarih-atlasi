import json,sys
from shapely.geometry import shape,mapping,box
from shapely.ops import unary_union
from rules import *
d=json.load(open('ne/ne_10m_admin_1_states_provinces.json'));out=[];seen=set()
for f in d['features']:
  p=f['properties'];cc=p['adm0_a3'];n=p['name'] or '?'
  if cc=='SAU' and n=='Ash Sharqiyah' or cc!='EGY' or 1:pass
  if cc=='ITA' and n!='Lecce':continue
  if cc=='DZA' and p['latitude']<34:continue
  iv=rule(cc,n);seen.add((cc,n))
  if not iv:continue
  g=shape(f['geometry']).buffer(0)
  if cc in CLIP:g=g.intersection(box(*CLIP[cc]))
  if (cc!='EGY') and n in CLIPN:g=g.intersection(box(*CLIPN[n]))
  if g.is_empty:continue
  out.append({'type':'Feature','properties':{'k':iv,'c':cc,'n':n},'geometry':mapping(g)})
print(len(out),'eşleşmeyen:',[k for k in used if k not in seen])
json.dump({'type':'FeatureCollection','features':out},open('sel.json','w'))
