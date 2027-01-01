import json,glob,re,sys
KF=[f for f in glob.glob('*.txt')+glob.glob('*.js')+['olay.py','ders.py']+glob.glob('site/*.js') if f not in('site/s6.js','site/s7.js','site/sahnesoru.js','site/three.min.js')]
T={f:open(f).read() for f in KF}
yaz='-y' in sys.argv;tot=ok=0;kal=[]
for n in range(11,12):
    try:B=json.load(open(f'denet/bulgu{n:02d}.json'))
    except Exception as e: print(n,e);continue
    for b in B:
        if b['olay'].startswith('Kadeş Antlaşması') or b['eski']=='1480’ler' or b['eski']=='On gün sonra' or b['eski']=='1272–1333': continue
        tot+=1;e,y=b['eski'],b['yeni']
        e=e.strip();y=y.strip()
        def bul(e):
            return [(f,T[f].count(e)) for f in T if e in T[f]]
        V=[(e,y),(e.replace("’","'"),y.replace("’","'")),(e.replace("’","\\'"),y.replace("’","\\'")),(re.sub(r'[“”]','"',e),re.sub(r'[“”]','"',y))]
        H=[]
        for a,c in V:
            H=bul(a)
            if H:break
        b['n']=n
        if sum(k for _,k in H)==1 or (H and all(k==1 for _,k in H) and len(H)<=3 and len(e)>24):
            ok+=1
            if yaz:
                for f,_ in H:T[f]=T[f].replace(a,c)
        else: kal.append((b,H))
print(tot,ok)
for b,H in kal: print(json.dumps({k:b[k] for k in('n','olay','eski','yeni')},ensure_ascii=False),H)
if yaz:
    for f in T:open(f,'w').write(T[f])
