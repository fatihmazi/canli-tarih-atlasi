import json,re
E=json.load(open('site/olaylar.json'));t=lambda x:re.sub(r"(?<=\w)'(?=\w)","’",x)
U=[]
for l in open('unite.txt'):
    i,ad,f,s=l.rstrip('\n').split('|');U.append(dict(id=i,ad=ad,sinif=[int(x) for x in s.split(',')],f=f,ol=[],not_=[],soru=[]))
I={u['id']:u for u in U}
def oku(p):
    c=None
    for l in open(p):
        l=l.strip()
        if not l:continue
        if l[0]=='#':c=I[l[1:]];continue
        yield c,l.split('|')
for c,p in oku('notlar.txt'):
    assert len(p)==2,p;c['not_'].append([t(x) for x in p])
S=set()
for c,p in oku('soru.txt'):
    assert len(p)==6,(len(p),p);assert len(set(p[1:5]))==4,p;assert p[0] not in S,p;S.add(p[0]);c['soru'].append([t(x) for x in p])
kap=set()
for u in U:
    f=u['f']
    if not f:continue
    if f[0]=='=':
        for a in f[1:].split(';'):
            m=[i for i,e in enumerate(E) if e[1].startswith(a)]
            if u['id'] in('u16',):m=[i for i in m if 1922<E[i][0]<1940]
            if a=='I. Haçlı' or a=='İzmir' :m=m[:1]
            assert m,(u['id'],a);u['ol']+=m
    else:
        k=None
        if f[0] in 'DBNI':k=f[0];f=f[1:]
        f,*ekk=f.split(';');a,b=map(float,f.split(','));u['ol']=[i for i,e in enumerate(E) if a<=e[0]<=b and ((k is None and e[2]!='N') or e[2]==k or (k=='I' and not re.search(r'Göktürk|Kürşad|Orhun|Hazar|Uygur|Tolun|Karahan|Gazneli|İtil|Hanef|Malik|Şafii|Hanbel|Buhari|Eş.ari|Maturidi|Ezher|Cafer',e[1])))and not(k is None and e[2]=='D' and 1453<e[0]<1910 and u['id'] in('u8','u10','u11'))]
    if f[0]!='=':
        for a2 in ekk:
            m=[i for i,e in enumerate(E) if e[1].startswith(a2)];assert m,a2;u['ol']+=m
    u['ol']=sorted(set(u['ol']));kap|=set(u['ol'])
print('kapsanmayan',[ (int(E[i][0]),E[i][1]) for i in range(len(E)) if i not in kap])
json.dump([dict(id=u['id'],ad=t(u['ad']),sinif=u['sinif'],ol=u['ol'],n=u['not_'],s=u['soru']) for u in U],open('site/ders.json','w'),ensure_ascii=False,separators=(',',':'))
for u in U:print(u['id'],u['ad'],len(u['ol']),len(u['not_']),len(u['soru']))
print(len(S))
