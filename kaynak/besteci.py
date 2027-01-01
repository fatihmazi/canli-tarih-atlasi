# besteciler.txt -> site/besteci.js (liste) + site/besteci_nota.json (bilgisayarın çaldığı Türk eserleri)
import csv,json,hashlib,urllib.parse,os
SR=json.load(open('besteci_sure.json'));D='/home/claude/nota/SymbTr/txt/';G=[];N={}
def url(f):
    u=f.replace(' ','_');u=u[0].upper()+u[1:];h=hashlib.md5(u.encode()).hexdigest();q=urllib.parse.quote(u)
    return f'{h[0]}/{h[:2]}/{q}' if u.lower().endswith('.mp3') else f'transcoded/{h[0]}/{h[:2]}/{q}/{q}.mp3'
DG=None
for l in [*open('besteciler.txt'),'@@',*open('dunya.txt')]:
    if l=='@@':DG=len(G);continue
    l=l.rstrip('\n')
    if l[0]=='#':p=l[1:].split('|',3);G.append([*p,[]]);continue
    ad,y,f=l.split('|')
    if f[0]=='%':G[-1][4].append([ad,y,'',int(f[1:]),0]);continue
    if f[0]=='*':
        V=json.load(open('vals.json'));N[f[1:]]=V[f[1:]];N[f[1:]+'#']=V[f[1:]+'#'];G[-1][4].append([ad,y,'',f[1:],round(sum(V[f[1:]][1::2])/100)]);continue
    if f[0]=='@':
        a=[x for x in os.listdir(D) if x.startswith(f[1:])];n=[];k0=G[-1][0]
        from_=dict(zip('ığüşöçİ','igusoci'));s=''.join(from_.get(c,c) for c in k0.lower()).replace('.','').replace('i̇','i').split()
        a=[x for x in a if all(w in x for w in s if w not in('bey','han','efendi'))] or a
        assert len(a)==1,(l,a)
        for r in csv.DictReader(open(D+a[0],encoding='utf-8-sig'),delimiter='\t'):
            ms=int(r['Ms'] or 0);k=int(r['Koma53'] or 0)
            if ms<=0 or r['Kod']=='51':continue
            if k<=0:
                if n:n.append([None,ms])
            elif n and n[-1][0]==k and ms<70:n[-1][1]+=ms
            else:n.append([k,ms])
        N[a[0][:-4]]=[v for x in n for v in((x[0]-305 if x[0] else 99),round(x[1]/10))];G[-1][4].append([ad,y,'',a[0][:-4],round(sum(x[1] for x in n)/1000)])
    else:
        bl=f[0]=='~';f=f.lstrip('~');G[-1][4].append([ad,y,url(f),f.replace(' ','_'),SR.get(f,0),*([1] if bl else [])])
open('site/besteci.js','w').write('window.BESTE='+json.dumps(G[:DG],ensure_ascii=False,separators=(',',':'))+';window.DUNYA='+json.dumps(G[DG:],ensure_ascii=False,separators=(',',':'))+';')
json.dump(N,open('site/besteci_nota.json','w'),separators=(',',':'))
print(len(G)-DG,'bölge',sum(len(g[4]) for g in G[DG:]),'ezgi;',len(G),'besteci',sum(len(g[4]) for g in G),'eser',[(g[0],len(g[4])) for g in G if len(g[4])<6])
