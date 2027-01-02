# Bilgisayar sesli bütün müzikleri GarageBand için uzun MIDI dosyalarına dizer
import json,mido,math,random,re,subprocess
W='/home/claude/w/site/';O='/home/claude/w/arac/garageband/toplu/'
yuk=lambda p:json.load(open(W+p))
IZ={'P':('Piyano',0,64),'G':('Klasik gitar',24,42),'S':('Akustik gitar',25,52),'A':('Arp',46,88),'F':('Flut',73,72),'O':('Obua',68,80),'K':('Klarnet',71,84),'B':('Fagot',70,50),'Y':('Yaylilar',48,44),'Z':('Yaylilar 2',48,82),'C':('Koro',52,64),'T':('Trompet',56,80),'H':('Korno',60,46),'N':('Org',19,64),'X':('Kontrbas',32,64),
 'Q':('Alto saksafon',65,74),
 'e':('Erhu',48,46),'g':('Guzheng',46,82),'k':('Koto',24,44),'p':('Pipa',25,84)}
TR=dict(zip(IZ,['piyano','klasik gitar','akustik gitar','arp','flüt','obua','klarnet','fagot','yaylılar','yaylılar','koro','trompet','korno','org','kontrbas','saksafon','erhu','guzheng','koto','pipa']))
ALT={'Q':4900,'F':6000,'O':5800,'T':5400,'K':5000,'Y':5500,'Z':4300,'C':4800,'H':4100,'G':4000,'S':4000,'A':3600,'P':3000,'N':3600,'X':2800,'B':3500,'e':6200,'g':5000,'k':5000,'p':5700}
TEL=set('GSAPgkp')
TAV=212
import sys,glob,os
YENI='yeni' in sys.argv # yalnız henüz kaydı olmayanlar; dosya numarası kaldığı yerden sürer
VAR=set();SON=0
if YENI:
    for f in glob.glob(O+'yer*.json'):VAR|=set(json.load(open(f))['parca']);SON=max(SON,int(re.search(r'yer(\d+)',f)[1]))
def yer(t,c):
    while c<ALT[t]:c+=1200
    return c
def perk(stl):
    if stl in('mehter',):return{'D':['basD','orkZ'],'T':['tram'],'k':['tram'],'z':['orkZ']}
    if stl in('bando','trampet','cumhuriyet','amerika','senfoni'):return{'b':['basD'],'s':['tram'],'t':['basD'],'z':['ucgen'],'D':['basD'],'T':['tram'],'k':['tram']}
    if stl in('rumeli','azeri','kibris','zeybek','arap','kafkas'):return{'D':['darD'],'T':['darT'],'k':['darK'],'z':['parZ']}
    return{'D':['cerD'],'T':['cerT'],'k':['cerT'],'z':['parZ'],'b':['cerD'],'s':['cerT'],'t':['cerD'],'h':['darK']}
# stil: ezgiyi götüren çalgılar sırayla
SC={'tasavvuf':'FYG','erken':'GAF','saray':'GFAY','mehter':'OTK','halk':'SFG','rumeli':'KYS','arap':'GFA','bando':'TKH','cumhuriyet':'KYP','zeybek':'KSG','klasik':'PYF','azeri':'SOG','kafkas':'OYS','yunan':'AOF','hacli':'CNY','ortacag':'FAG','barok':'YPO','senfoni':'YHO','trampet':'FTK','rus':'YOS','amerika':'SYK','caz':'KPT','japon':'kFg','cin':'gep','mezopotamya':'AFO','misir':'AFO','roma':'TOA','anadolu':'AFS','bozkir':'SYF','hint':'SFA','selcuklu':'YGF','latin':'GTK','tango':'YKP','anadolurock':'SKG','kibris':'SYK','modern':'PFY'}
BATI=set('klasik barok senfoni trampet bando rus amerika caz cumhuriyet hacli ortacag latin tango modern'.split())
def tekses(N,stl,pat='',ml=0,kes=True,tekrar=45,dem=None):
    """N: [[sn,süre,sent]]; düzenleme: dört bölümde çalgı değişir"""
    R=random.Random(len(N)*7+int(sum(n[1] for n in N)*10));son=max(n[0]+n[1] for n in N);tk=1
    if son<tekrar:tk=min(4,math.ceil(tekrar/son))
    V=[];ses=SC.get(stl,'GFA');br=son*tk
    for t in range(tk):V+=[[n[0]+t*son,n[1],n[2]] for n in N]
    if br>TAV and kes:V=[n for n in V if n[0]+n[1]<TAV-1];br=V[-1][0]+V[-1][1]
    P={};ek=lambda t,s,d,c,v:P.setdefault(t,[]).append([s,d,c,v])
    a,b=ses[0],ses[1];c3=ses[2] if len(ses)>2 else None;ALC=min(n[2] for n in V)
    ot={t:(1200 if ALC<ALT[t] else 0) for t in ses}
    for i,(s,d,c) in enumerate(V):
        q=min(3,int(s/br*4)) if tk==1 else min(3,int(s/br*tk))*(4//tk if tk<4 else 1)
        k={0:[(a,.62)],1:[(a,.56),(b,.5)],2:[(b,.64),(a,.3)]+([(c3,.34)] if c3 and c3 in TEL else []),3:[(a,.6),(b,.52)]+([(c3,.46)] if c3 else [])}[q]
        vurgu=.06 if (i==0 or d>.5) else 0
        for t,g in k:
            x=s+R.uniform(0,.014)+(.012 if t!=k[0][0] else 0);cc=c+ot[t];g+=vurgu+R.uniform(-.04,.04)
            if t in TEL:
                if d>.95 and stl not in BATI:
                    ek(t,x,d/2,cc,g);ek(t,x+d/2,d/2,cc,g*.72)
                elif d>.38 and R.random()<.16 and stl not in BATI:# çarpma
                    sonr=V[i-1][2]+ot[t] if i else cc
                    if 60<abs(sonr-cc)<320:ek(t,x,.06,sonr,g*.7);ek(t,x+.06,d-.06,cc,g)
                    else:ek(t,x,d,cc,g)
                else:ek(t,x,d,cc,g)
            else:ek(t,x,d*1.0,cc,g)
    kar=V[-1][2] if dem is None else dem
    if stl not in BATI and 'X' not in ses:
        bar=ml if ml>1 else 2.4;x=0;m=kar
        while m>4000:m-=1200
        while m<2850:m+=1200
        sol=m+ (700 if m+700<4300 else -500)
        i=0
        while x<br-.3:ek('X',x,min(bar*.9,2.2),m,.42 if i%4 else .5);x+=bar;i+=1
    vu=[]
    if pat and ml>.3:
        H=perk(stl);x=0;i=0
        while x<br-.2:
            k=pat[i%len(pat)]
            for z in H.get(k,[]):vu.append([round(x,3),z,(.62 if k in'Dbt' else .45)*(1.12 if i%len(pat)==0 else 1)])
            x+=ml/len(pat);i+=1
    return P,vu,br
VALS={k:{'klarnet':'Q','obua':'K'} for k in('tuna','mancurya','dalgalar','patenciler')};VALS['greensleeves_uzun']={'klarnet':'Q','fagot':'K'}
def cok(nb,ozel={},TAV=TAV):
    """nota.json biçimi çok sesli eser"""
    E={'tanbur':'GS','ud':'GSX','lavta':'SG','kanun':'AS','santur':'ASP','ceng':'ASG','ney':'FO','nisfiye':'FO','flut':'FO','blok':'FO','xiao':'F','kemence':'YZ','rebap':'YZB','keman':'YZ','viyolonsel':'ZYB','yayli':'YZ','yaylid':'ZY','viel':'YZ','klarnet':'KO','zurna':'OK','boru':'T','trompet':'T','kornod':'H','tuba':'X','fagot':'B','obua':'O','kontrbasp':'X','piyano':'P','gitar':'GS','arp':'A','psalter':'AS','dem':'ZYN','erkek':'CH','kadin':'CF','portatif':'N','pipa':'p','konghou':'g','sho':'N','koto':'k','hichiriki':'O','ryuteki':'F'}
    E.update(ozel);tam=True
    for b in nb['b']:
        if b['c']=='vur':continue
        for c in b['o'][2::4]:
            if min(c%100,100-c%100)>3:tam=False;break
    P={};vu=[];son=0;cal={}
    VR=['kudD','kudT','kudK','benD','benT','defD','defT','parZ','davD','davT','nakD','nakT','mehZ','tram','tramH','basD','orkZ','ucgen','kos','taiko','kakko','soko','tahta','tefD','tefT','cerD','cerT','darD','darT','darK']
    ES={'kudD':'cerD','kudT':'cerT','kudK':'cerT','benD':'cerD','benT':'cerT','defD':'cerD','defT':'cerT','davD':'basD','davT':'cerT','tefD':'darD','tefT':'darT','nakD':'tram','nakT':'tram','mehZ':'orkZ','kos':'basD','taiko':'basD','kakko':'darT','tahta':'darK','tramH':'tram','soko':'parZ'}
    for b in nb['b']:
        x=0
        if b['c']=='vur':
            for i in range(0,len(b['o']),4):
                x+=b['o'][i]/200;k=VR[int(b['o'][i+2])];vu.append([round(x,3),ES.get(k,k),b['o'][i+3]/100*.8])
            continue
        if b['c'] not in E:continue
        t=next((q for q in E[b['c']] if q not in P or tam and q in'PGAYZXFKO'),None)
        if not t:continue
        cal[t]=b['c'];mn=min(b['o'][2::4]);ot=1200 if mn<ALT[t]-250 and t in'FOTKYC' else 0;g=min(1.25,max(.6,b['g']/.34))
        for i in range(0,len(b['o']),4):
            x+=b['o'][i]/200
            if x>TAV-1:break
            P.setdefault(t,[]).append([x,b['o'][i+1]/200,b['o'][i+2]+ot,b['o'][i+3]/100*g]);son=max(son,x+b['o'][i+1]/200)
    return P,[v for v in vu if v[0]<son],son,cal
frk=1200*math.log2(207.652/440)+6900
def cift(q):
    al=min(x for x in q[::2] if x!=99);x=0;N=[]
    for i in range(0,len(q),2):
        if q[i]!=99:N.append([x/100,q[i+1]/100,frk+(q[i]-al)*1200/53])
        x+=q[i+1]
    return N
IS=[] # (anahtar, parçalar, vurmalı, süre, grup)
ez=yuk('ezgi.json');tam=yuk('ezgi_tam.json');bn=yuk('besteci_nota.json');es={}
for i,x in enumerate(ez):
    q=tam.get(str(i)) or x[7];es[json.dumps(q)]=f'e{i}'
    P,v,s=tekses(cift(q),x[6],x[8] or '',x[9]/100,tekrar=48);IS.append((f'e{i}',P,v,s,'D' if x[6] in('japon','cin') else 'B' if x[6] in BATI or x[6] in('yunan','roma','misir','mezopotamya') else 'T'))
AY={}
for k,v in bn.items():
    if k.endswith('#'):continue
    j=json.dumps(v)
    if j in es:AY['n_'+k]=es[j];continue
    st='tasavvuf' if re.search('ilahi|tekbir|salati',k) else 'zeybek' if 'zeybek' in k else 'rumeli' if re.search('longa|oyunhavasi|sirto|kocekce|tavsanca',k) else 'halk' if 'ninni' in k else 'selcuklu' if re.search('farabi|veled|meragi',k) else None
    if not st:st=['saray','arap','erken'][sum(map(ord,k))%3]
    es[j]='n_'+k;P,u,s=tekses(cift(v),st,kes='kar_i_natik' not in k);IS.append(('n_'+k,P,u,s,'N'))
for k,v in yuk('nota.json').items():
    P,u,s,c=cok(v);IS.append(('c_'+k,P,u,s,'D' if k in('dunhuang_ay','sukosi') else 'B' if k in('davet_saray','aziziye_marsi','sultan_polka','sultan_arp','rossini_sultan','cantiga_166','hildegard_virtus') else 'T'))
D=[l for l in open(W+'nota_yemek.js').read().split('D=[')[1].split(']')[0].replace('"','').split(', ')]
for k in D:
    P,u,s,c=cok(yuk(f'yemek/{k}.json'),VALS.get(k,{}),400 if k=='greensleeves_uzun' else TAV);IS.append(('y_'+k,P,u,s,'W'))
# atlas için üretilen dönem ezgileri
js=open(W+'ses.js').read();ML=re.search(r'const ML=(\{.*?\]\});?\n',js,re.S);ST=re.search(r'const ST=(\{.*?\]\});\nfunction stil',js,re.S)
ms,sts=json.loads(subprocess.check_output(['node','-e',f'const ML={ML.group(1)},ST={ST.group(1)};console.log(JSON.stringify([ML,ST]))']))
def bestele(no,m,d,ol):
    q=[(no*7919+131)%2147483647]
    def r():q[0]=q[0]*16807%2147483647;return q[0]/2147483647
    n=len(ms[d]);az=m=='huzun'
    def cumle(b,son):
        c=[];p=b;kal=ol
        while kal>0:
            s=[2,3,4,1][int(r()*4)] if az else [1,1,2,.5,.5][int(r()*5)]
            if s==.5:
                if kal<1:s=kal
                else:
                    c.append([p,.5]);p+=1 if r()<.5 else -1;c.append([p,.5]);kal-=1;p+=-1 if r()<.6 else 1;continue
            s=min(s,kal)
            if kal-s<=0:p=son
            c.append([p,s]);kal-=s;z=r();p+=-1 if z<.38 else 1 if z<.72 else 2 if z<.84 else -2 if z<.94 else 0
            if p>n+2:p-=3
            if p<-1:p+=2
        return c
    a=cumle(round(n*.5),round(n*.57));b=cumle(n-1,round(n*.29));c=cumle(round(n*.57),0);return a+b+[*a]+c
for sti,S in sts.items():
    for m in('','huzun'):
        tmp=.42 if m else .28;L=ms[S[0]];kok=1200*math.log2(S[1]/440)+6900;cn=lambda n:kok+(n//len(L))*1200+L[n%len(L)];u=len(S[4]);ol=u*(4 if u==4 else 2);N=[];x=0
        for no in((11,12,11) if not m else (21,22)):
            for d,s in bestele(no,m,S[0],ol):N.append([x,s*tmp,cn(int(d))]);x+=s*tmp
        P,v,s=tekses(N,sti,'' if m or S[3]=='yok' else S[4],u*tmp,tekrar=40,dem=kok)
        if sti in BATI:# akor eşliği
            t={'hacli':'N','senfoni':'Z','barok':'P','rus':'Z','tango':'P','ortacag':'A'}.get(sti,'P' if sti not in('bando','trampet','amerika','latin') else {'bando':'H','trampet':'B','amerika':'G','latin':'S'}[sti]);y=0;i=0
            while y<s-.1:
                kk=[0,0,3,4][i%4] if len(L)>5 else [0,0,2,0][i%4]
                for j in(0,2,4):
                    c=cn(kk+j)-(1200 if t in'PZNHBGSA' else 0);P.setdefault(t if t not in SC[sti][:2] else 'Z' if t=='P' and 'Z' not in SC[sti] else t,[]).append([y+(j*.03 if t in TEL else 0),u*tmp*.95,max(c,ALT.get(t,3600)) if 0 else c,.3])
                y+=u*tmp;i+=1
        IS.append(('s_'+sti+('_h' if m else ''),P,v,s,'D' if sti in('japon','cin') else 'S'))
if YENI:IS=[x for x in IS if x[0] not in VAR]
# gruplara böl: her dosya en çok 62 dakika
G={};[G.setdefault(x[4],[]).append(x) for x in IS]
DS=[];sira=sum([G.get(g,[]) for g in'TNBSW'],[]);cur=[];t=0
for x in sira:
    if t+x[3]+5>3720:DS.append(cur);cur=[];t=0
    cur.append(x);t+=x[3]+5
DS.append(cur)
if G.get('D'):DS.append(G['D'])
T=lambda s:round(s*960);top=0
for no,L in enumerate(DS,SON+1):
    off=2.0;EV={};Y={}
    for ad,P,v,s,g in L:
        for t,N in P.items():
            N.sort(key=lambda n:n[0]);mik=any(min(n[2]%100,100-n[2]%100)>3 for n in N)
            for i,(x,d,c,q) in enumerate(N):
                n=round(c/100);pb=max(-8191,min(8191,round((c-n*100)/200*8192)))
                if mik and i+1<len(N) and N[i+1][0]>x+.012:d=min(d,N[i+1][0]-x-.003)
                if not mik:pb=0
                e=EV.setdefault(t,[]);e.append((T(off+x),0,'b',pb));e.append((T(off+x),1,'n',max(0,min(127,n)),max(18,min(118,round(q*122)))));e.append((T(off+x+max(.05,d)),-1,'f',max(0,min(127,n))))
        Y[ad]=[round(off,3),round(s,3),sorted({TR[t] for t in P}),v];off=float(math.ceil(off+s+5))
    M=mido.MidiFile(ticks_per_beat=480);S=[t for t in IZ if t in EV];iz=[]
    for k,t in enumerate(S):
        ch=k if k<9 else k+1;q=mido.MidiTrack();M.tracks.append(q);q.append(mido.MetaMessage('track_name',name=IZ[t][0]))
        if not k:q.append(mido.MetaMessage('set_tempo',tempo=500000))
        q.append(mido.Message('program_change',channel=ch,program=IZ[t][1]));p=0;sb=None
        for e in sorted(EV[t],key=lambda e:(e[0],e[1])):
            if e[2]=='b':
                if e[3]==sb:continue
                sb=e[3];m=mido.Message('pitchwheel',channel=ch,pitch=e[3])
            elif e[2]=='n':m=mido.Message('note_on',channel=ch,note=e[3],velocity=e[4])
            else:m=mido.Message('note_off',channel=ch,note=e[3])
            q.append(m.copy(time=e[0]-p));p=e[0]
        iz.append([IZ[t][0],IZ[t][2],len(EV[t])//3])
    M.save(O+f'atlas{no}.mid');json.dump({'iz':iz,'parca':Y},open(O+f'yer{no}.json','w'),ensure_ascii=False);top+=off;print(no,len(L),'parça',round(off/60,1),'dk',iz)
json.dump(AY,open(O+'ayni.json','w'),ensure_ascii=False);print('toplam',len(IS),'parça',round(top/3600,2),'saat; aynı olan',len(AY))
