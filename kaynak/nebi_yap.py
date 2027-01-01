import json,glob,os
S='adem idris nuh hud salih ibrahim lut ismail ishak yakub yusuf eyyub suayb musa harun davud suleyman ilyas elyesa yunus zulkifl zekeriya isa1 yahya isa2 lokman'.split()
o={}
for a in S:
    d=json.load(open(f'senaryo/{a}.json'));o[a]={'ad':d['ad'],'soz':d['soz'],'p':[[[b['b'],b['m'],b['k'].replace('Kaynak: ',''),b['z']] for b in p['bolum']] for p in d['perdeler']]}
    # aynı başlık iki kez geçmesin
    g=set()
    for p in o[a]['p']:
        for b in p:
            if b[0] in g:b[0]+=' (2)';print('yinelenen',a,b[0])
            g.add(b[0])
open('site/nebimetin.js','w').write('// Peygamber filmlerinin metinleri. nebi_yap.py ile senaryo/ klasöründen üretilir.\nconst NEBI='+json.dumps(o,ensure_ascii=False,separators=(',',':'))+';\n')
print(sum(len(p) for a in o for p in o[a]['p']),'bölüm',os.path.getsize('site/nebimetin.js'))
