# python3 edeb_yap.py a  → senaryo/edeb/a/*.json dosyalarından site/edebmetin_a.js üretir
import json,glob,sys,os
x=sys.argv[1];o={}
for f in sorted(glob.glob(f'/home/claude/w/senaryo/edeb/{x}/*.json')):
    d=json.load(open(f));a=os.path.basename(f)[:-5];g=set();P=[]
    for p in d['perdeler']:
        L=[]
        for b in p['bolum']:
            assert b['b'] not in g,('yinelenen başlık',a,b['b']);g.add(b['b']);assert len(b['b'])<=34,(a,b['b']);assert 110<=len(b['m'])<=250,(a,b['b'],len(b['m']));L.append([b['b'],b['m'],b.get('k',''),b.get('z','')])
        P.append(L)
    o[a]={'ad':d['ad'],'soz':d.get('soz',[]),'p':P};print(a,len(P),[len(p) for p in P])
open(f'/home/claude/w/site/edebmetin_{x}.js','w').write('// edeb_yap.py üretir\nObject.assign(NEBI,'+json.dumps(o,ensure_ascii=False,separators=(',',':'))+');\n')
