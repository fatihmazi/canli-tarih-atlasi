import json,re
s=open('bilginler.txt').read()
s=re.sub(r'(;|(?<=\|))(kaya|mum|daktilo|agaciri|kartlar|ucgen:#2b2622|nur)[^;|]* \.0?1(?=[;|])','',s).replace('nur 0 0 0 .2;','').replace('kazan 4.6','kuvet 4.6').replace('B|K|İstanköy','D|K|İstanköy').replace('@1788.5','@1789').replace('@1905.1','@1905').replace('Savaş kısalır','Savaşın kısaldığı kabul edilir')
def olc(m):
    t,x,z,y,k=m.group(1,2,3,4,5);f={'kitap':.5,'terazi':.6,'balik':.25,'kalabalik':1.6}[t.split(':')[0]];return f'{t} {x} {z} {y} {float(k)*f:.2f}'
s=re.sub(r'((?:kitap|terazi|balik|kalabalik)(?::\S+)?) (\S+) (\S+) (\S+) ([\d.]+)(?=[ ;|])',olc,s)
s=re.sub(r'(?<=[;|])masa ','tezgah ',s)
ev=[];js=[]
for bl in re.split(r'^(?=[@=])',s,flags=re.M):
    if not bl.strip():continue
    L=bl.strip().split('\n');h=L[0][1:].split('|');q=L[1].split('|');yz=[l.split('~') for l in L[2:]]
    assert len(q)==5 and all(len(y)==2 for y in yz),(h,len(q),yz);q[1]=q[1].replace('-','') if q[1]=='-' else q[1]
    ap=lambda t:t.replace("'",'’')
    js.append('bilgin('+','.join(json.dumps(x,ensure_ascii=False) for x in[ap(h[1] if L[0][0]=='@' else h[0]),*q,[[ap(a),ap(b)] for a,b in yz],[int(float(h[0])//1),float(h[5]),float(h[6])] if L[0][0]=='@' else None])+');')
    if L[0][0]=='@':
        assert len(h)==10,h;y,ad,k,d,yer,la,lo,ne,so,der=h
        ev.append('|'.join([y,ad,k,d,yer,la,lo,ne,so,'L:lider',yz[0][0],yz[0][1],'','',der]))
open('bilgin_olay.txt','w').write('\n'.join(ev)+'\n')
open('site/bilgin.js','w').write(open('bilginbas.js').read()+'\n'.join(js)+'\n}\n')
print(len(ev),len(js))
