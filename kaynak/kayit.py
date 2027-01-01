import hashlib,json,re
from urllib.parse import quote
E=json.load(open('site/olaylar.json'));K=[];bos=[]
for l in open('kayit.txt'):
    p=l.rstrip('\n').split('|');f,ad,kim,kt,li,y0,y1=p[:7];r=p[7:];ses=0
    if r[-1]=='ses':ses=1;r.pop()
    bas=int(r.pop());n=f.replace(' ','_');h=hashlib.md5(n.encode()).hexdigest();q=quote(n,safe="!*(),;:@-_.~$'").replace("'",'%27').replace('(','%28').replace(')','%29').replace('!','%21').replace(',','%2C').replace(';','%3B')
    u=f'{h[0]}/{h[:2]}/{q}' if f.endswith('.mp3') else f'transcoded/{h[0]}/{h[:2]}/{q}/{q}.mp3'
    rg='|'.join(re.escape(x) if 0 else x.replace('.','\\.') for x in r)
    for x in r:
        m=[e[1] for e in E if float(y0)<=e[0]<=float(y1) and re.search(x.replace('.','\\.'),e[1].replace("'",'’'))]
        if not m:bos.append((ad,x))
    K.append([ad,kim,kt,li,float(y0),float(y1),rg,u,n,bas,ses])
open('site/kayit.js','w').write('window.KAYIT='+json.dumps(K,ensure_ascii=False,separators=(',',':'))+';\n');print(len(K),'kayıt; eşleşmeyen',bos)
