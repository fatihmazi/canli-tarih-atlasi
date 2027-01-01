import json,re
from shapely.geometry import shape,box
B=box(-12,10,62,56)
for y in "1279 1300 1400 1492 1500 1530 1600 1650 1700 1715 1783 1800 1815 1880 1900 1914 1920".split():
  try:d=json.load(open(f'/tmp/hb/{y}.json'))
  except Exception as e:print(y,'ERR');continue
  o=[]
  for f in d['features']:
    if not f['geometry']:continue
    p=f['properties'];g=shape(f['geometry']).buffer(0)
    s=' '.join(str(v) for v in p.values())
    if re.search('ottom|osman',s,re.I):o.append((p.get('NAME'),p.get('SUBJECTO'),p.get('PARTOF'),[round(v) for v in g.bounds],round(g.area)))
  print(y,o)
  if y in('1300','1400','1492'):print('   ',[f['properties'].get('NAME') for f in d['features'] if f['geometry'] and shape(f['geometry']).buffer(0).intersects(box(20,34,45,47))])
