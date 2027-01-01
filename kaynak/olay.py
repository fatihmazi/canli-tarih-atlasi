import json,subprocess,re
subprocess.run(['python3','ev.py'],check=True);subprocess.run(['python3','bilgin.py'],check=True)
E=json.load(open('site/olaylar.json'))
s=json.load(open('sira.json'));n=[l.split('|') for l in open('ns.txt').read().strip().split('\n')]
assert len(s)==len(n)==len(E)
key=lambda e:(e[1],int(e[0]))
B={key(a):b for a,b in zip(s,n)};assert len(B)==len(s)
c=0
for l in open('derin.txt'):
    a,b=l.strip().split('|');m=[x for x in s if x[1].startswith(a)];assert len(m)==1,(a,m);B[key(m[0])].append(b);c+=1
S6=[];S7=[];PG={};YUR={'Hz. Âdem': 'kisi:adem', 'Hz. İdris': 'kisi:idris', 'Hz. Nuh ve': 'kisi:nuh', 'Hz. Hud': 'kisi:hud', 'Hz. Salih': 'kisi:salih', 'Hz. İbrahim': 'kisi:ibrahim', 'Hz. Lut': 'kisi:lut', 'Hz. İsmail': 'kisi:ismail', 'Hz. İshak': 'kisi:ishak', 'Hz. Yakub': 'kisi:yakub', 'Hz. Yusuf': 'kisi:yusuf', 'Hz. Eyyub': 'kisi:eyyub', 'Hz. Şuayb': 'kisi:suayb', 'Hz. Musa': 'kisi:musa', 'Hz. Harun': 'kisi:harun', 'Hz. Davud': 'kisi:davud', 'Hz. Süleyman': 'kisi:suleyman', 'Hz. İlyas': 'kisi:ilyas', 'Hz. Elyesa': 'kisi:elyesa', 'Hz. Yunus': 'kisi:yunus', 'Hz. Zülkifl': 'kisi:zulkifl', 'Hz. Zekeriya': 'kisi:zekeriya', "Hz. İsa'nın doğumu": 'kisi:meryem', 'Hz. Yahya': 'kisi:yahya', "Hz. İsa'nın daveti": 'kisi:isa', "Hz. Muhammed'in hayatı": 'deve'}
KU=[l.rstrip('\n').split('|') for l in open('kunye.txt') if l.strip()];assert all(len(k)==7 for k in KU),[k for k in KU if len(k)!=7]
KUL=set();EK={}
for b in (open('ek1.txt').read()+'\n'+open('ek2.txt').read()).split('#')[1:]:
    LL=b.strip().split('\n');EK[LL[0]]=[l.split('~') for l in LL[1:]]
EKL=set()
for blok in re.split(r'^@',open('peygamber.txt').read()+open('islam.txt').read(),flags=re.M):
    if not blok.strip():continue
    LL=blok.strip().split('\n');h=LL[0].split('|');du=[];ky=[];ekl=[]
    for l in LL[1:]:
        if l[0]=='+':p1,p2=l[1:].split('~');ekl.append([len(du)-1,p1,p2])
        elif l[1]==':':ky.append(l[2:])
        else:
            p1,p2,p3,p4=l.split('~');lo,la=map(float,p1.split());du.append([lo,la,p2,p3,p4])
    PG[(h[1],int(float(h[0])))]=1;
    k=next((k for k in KU if h[1].startswith(k[0])),None);nes={}
    if k:
        KUL.add(k[0]);m=k[1].split(',');assert len(m)==len(du),(h[1],len(m),len(du));nes={'nesne':m,'yuruyen':YUR.get(k[0],'asa'),'kun':k[2:6],'soz':[q.split('~') for q in k[6].split('¦')]}
    elif h[1].startswith('Hicret'):nes={'nesne':['kabe','','','','mescit','','mescit'],'yuruyen':'deve'}
    k=next((k for k in EK if h[1].startswith(k)),None)
    if k:EKL.add(k);nes['ek']=[[int(a),b,c] for a,b,c in EK[k]];assert max(x[0] for x in nes['ek'])<len(du),h[1]
    if ekl:nes['ek']=ekl
    if not k and 'yuruyen' not in nes and not ky:nes['yuruyen']='asa' if re.search(r'Ali|Hasan|Osman|Ebubekir',h[1]) else 'flama:#1f766a';nes['nesne']=['' for _ in du]
    zt=[(b,c) for a,b,c in (l.rstrip('\n').split('|') for l in open('zaman.txt') if l.strip()) if h[1].startswith(a)]
    if zt:
        bas={x[3] for x in du}|{x[1] for x in nes.get('ek',[])}
        assert all(b in bas for b,c in zt),(h[1],[b for b,c in zt if b not in bas]);nes['zt']=dict(zt)
    S7.append([float(h[0]),h[1],du,ky or None,nes])
    if len(h)==6:
        lo,la=map(float,h[2].split());y=float(h[0]);e=[y if y%1 else int(y),h[1],'N','O',h[3],la,lo];E.append(e);B[key(e)]=[h[4],h[5]]
HY=[]
for blok in re.split(r'^@',open('hayatlar.txt').read(),flags=re.M):
    if not blok.strip():continue
    LL=blok.strip().split('\n');h=LL[0].split('|');ad='Hayatı: '+h[0];du=[];zt={};bas=set()
    for l in LL[1:]:
        a,yr,yl,b,m,sh=l.split('~');lo,la=map(float,a.split())
        while any(abs(lo-d[0])<.12 and abs(la-d[1])<.12 for d in du):la+=.13;lo+=.06
        assert b not in bas,(ad,b);bas.add(b);du.append([lo,la,yr,b,m,sh]);zt[b]=yl
    HY.append([float(h[2]),ad,h[1],du,zt]);y=float(h[2]);e=[y if y%1 else int(y),ad,'H','O',h[3],du[0][1],du[0][0]];E.append(e);B[key(e)]=['','']
assert len(EKL)==len(EK),set(EK)-EKL
assert len(KUL)==len(KU),[k[0] for k in KU if k[0] not in KUL]
FL=('Bedir','Uhud','Hendek',"Hayber'in","Mekke'nin Fethi",'Mute','Huneyn')
for f in('pre.txt','din.txt','post.txt','yeni_olay.txt','bilgin_olay.txt'):
  for l in open(f):
    if not l.strip():continue
    y,ad,k,d,yer,la,lo,ne,so,sah,t1,m1,t2,m2,der=l.rstrip('\n').split('|')
    y=float(y);yy=y if y>=1908 else (int(y) if y==int(y) else y)
    e=[yy,ad,k,d,yer,float(la),float(lo)];E.append(e);q=key(e);assert q not in B,q
    B[q]=[ne,so]+([der] if der else []);c+=bool(der)
    if not ad.startswith(('Malazgirt','Miryokefalon')+FL) and key(e) not in PG:S6.append([y,ad,sah,[[t1,m1]]+([[t2,m2]] if t2 else [])])
E.sort(key=lambda e:e[0])
for ad,la,lo,yer in(('Salankamen',45.14,20.25,'Tuna, Sırbistan'),('Pasarofça',44.62,21.18,'Pasarofça ve İstanbul'),('Ecnadeyn',31.69,34.96,None),('Kadisiye',31.75,44.15,None),('Yermük Savaşı',32.8,35.95,'Yermük Vadisi, Ürdün'),('Cengiz Han ve',48.8,110.5,'Onon Irmağı, Moğolistan'),('Vasco da Gama',11.26,75.78,'Kalikut, Hindistan'),('Delhi Türk',28.61,77.21,'Lahor ve Delhi')):
    e=next(e for e in E if e[1].startswith(ad));e[5],e[6]=la,lo
    if yer:e[4]=yer
# aynı yıl içindeki doğru sıra
for a,b in(('Ayastefanos','Berlin Antlaşması'),('Gırnata düşer','İspanya'),('Gırnata düşer','Kolomb'),('Çeşme','Kartal')):
    i=next(i for i,e in enumerate(E) if e[1].startswith(a));j=next(j for j,e in enumerate(E) if e[1].startswith(b));assert E[i][0]==E[j][0],(a,b,E[i],E[j])
    if i>j:E.insert(j,E.pop(i))
names={}
for e in E:names.setdefault(e[1],[]).append(e)
json.dump(E,open('site/olaylar.json','w'),ensure_ascii=False,separators=(',',':'))
TR=[l.rstrip('\n').split('|') for l in open('tarih.txt') if l.strip()];kul=set()
for e in E:
    for a,b in TR:
        if e[1].startswith(a):
            v=B[key(e)]=list(B[key(e)]);v.extend(['']*(3-len(v)));v[3:]=[b];kul.add(a);break
assert len(kul)==len(TR),[a for a,b in TR if a not in kul]
json.dump([B[key(e)] for e in E],open('site/bilgi.json','w'),ensure_ascii=False,separators=(',',':'))
tir=lambda x:re.sub(r"(?<=\w)'(?=\w)","’",x)
open('site/s6.js','w').write(open('s6bas.js').read()+'for(const q of '+tir(json.dumps(S6,ensure_ascii=False,separators=(',',':')))+')kur(...q);\n'+open('s6son.js').read())
open('site/s7.js','w').write(open('mkt.js').read()+open('mktislam.js').read()+open('s7bas.js').read()+open('hayatbas.js').read()+'for(const q of '+tir(json.dumps(HY,ensure_ascii=False,separators=(',',':')))+')hayat(...HAYATKUR(...q));\n'+'for(const q of '+tir(json.dumps(S7,ensure_ascii=False,separators=(',',':')))+')hayat(...q);\n'+open('s7son.js').read())
print(len(E),'olay',c,'derin',len(S6))
# dönemin giysisi ve yapısı
DN={}
for f,k in(('giysi.tsv',0),('yapi.tsv',1)):
    for l in open(f):
        p=l.rstrip('\n').split('\t')
        if len(p)<2:continue
        i=next((i for i,e in enumerate(E) if e[1].replace('’',"'").startswith(p[0].replace('’',"'"))),None)
        if i is None:print('giysi/yapı eşleşmedi',p[0]);continue
        DN.setdefault(i,['',''])[k]=tir(p[1])
json.dump(DN,open('site/donem.json','w'),ensure_ascii=False,separators=(',',':'))
