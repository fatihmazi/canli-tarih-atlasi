# nota canlandırma araçları: nota dizilerini çok çalgılı parçaya çevirir
import csv,json,math,random,re
D='/home/claude/nota/SymbTr/txt/'
AD={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
VR='kudD kudT kudK benD benT defD defT parZ davD davT nakD nakT mehZ tram tramH basD orkZ ucgen kos taiko kakko soko tahta tefD tefT cerD cerT darD darT darK'.split()
def nc(n):
    a=AD[n[0]];i=1
    while n[i] in '#b':a+=1 if n[i]=='#' else -1;i+=1
    return (a+12*(int(n[i:])+1))*100
def ses(s):
    """'D5:.5 F5+A5:1 B4~C5:1 -:1' -> [(vuruş, süre, [sentler], çarpma)]"""
    L=[];t=0
    for w in s.split():
        n,d=w.split(':');d=eval(d);g=None
        if n!='-':
            if '~' in n:g,n=n.split('~');g=nc(g)
            L.append((t,d,[nc(x) for x in n.split('+')],g))
        t+=d
    return L,t
def olc(B,n):
    for i,b in enumerate(B):
        t=ses(b)[1];assert abs(t-n)<1e-6,(i+1,t,b)
    return B
class Parca:
    def __init__(s,no=1):s.b={};s.r=random.Random(no);s.yer={};s.duz={}
    def kanal(s,ad,c,p=0,g=.5):s.yer[ad]=(c,p,g);s.b.setdefault(ad,[])
    def ek(s,ad,t,d,c,v):
        assert ad in s.yer,ad
        s.b[ad].append([t,d,c,max(.05,min(1,v))])
    def vur(s,ad,t,k,v):s.b[ad].append([t,.1,VR.index(k),max(.05,min(1,v))])
    def insan(s,ad,zs=.006,gs=.05):
        for n in s.b[ad]:n[0]=max(0,n[0]+s.r.gauss(0,zs));n[3]=max(.05,min(1,n[3]*(1+s.r.gauss(0,gs))))
    def son(s):return max(n[0]+n[1] for L in s.b.values() for n in L)
    def buk(s,f):
        for L in s.b.values():
            for n in L:
                a,b=f(n[0]),f(n[0]+n[1]);n[0]=a;n[1]=b-a
    def agirlas(s,t1,t2,k=1.5):
        # t1-t2 arasında tempo giderek k katına ağırlaşır
        L=t2-t1
        def f(t):
            if t<=t1:return t
            u=min(t,t2)-t1;return t1+u+(k-1)*u*u/(2*L)+(max(0,t-t2))*k
        s.buk(f)
    def cikti(s,kat=1,kuyruk=2.2):
        B=[];gor={}
        for ad,L in s.b.items():
            if not L:continue
            c,p,g=s.yer[ad];p=YER.get(c,p);gor[c]=gor.get(c,0)+1
            if gor[c]>1 and c not in('piyano','vur','arp'):p=round(-p*.75 if abs(p)>.15 else p+.3,2)
            L=sorted(L,key=lambda n:(n[0],n[2]));o=[];e=0
            for t,d,q,v in L:
                x=round(t*200);o+=[x-e,max(1,round(d*200)),round(q),round(v*100)];e=x
            B.append({'c':c,'p':p,'g':g,'o':o})
        return {'s':round(s.son()+kuyruk,1),'k':kat,'b':B}
# sahne düzeni (sol -, sağ +): ud ve keman solda, kanun sağda, ney orta solda, çello ve kontrbas orta sağda
YER={'baglama':-.28,'kaval':.2,'kemane':.38,'karkemence':.34,'ud':-.5,'lavta':-.6,'gitar':-.34,'tanbur':-.25,'kanun':.5,'santur':.5,'ceng':-.5,'arp':-.4,'konghou':-.45,'koto':-.42,'pipa':-.15,'psalter':.45,'ney':-.15,'nisfiye':-.12,'keman':-.42,'yayli':-.34,'kemence':.3,'rebap':.34,'viel':-.32,'viyolonsel':.28,'kontrbasp':.24,'flut':.16,'blok':.3,'xiao':.2,'klarnet':.34,'obua':.1,'fagot':.3,'trompet':.4,'kornod':-.45,'tuba':.2,'piyano':0,'kadin':.04,'erkek':.02,'zurna':-.3,'boru':.15,'org':.2,'portatif':.25,'sho':.2,'hichiriki':-.22,'ryuteki':.28,'yaylid':-.05,'sapka':.1,'dem':0,'vur':0}
# ---- SymbTr okuma
def symb(f):
    R=list(csv.DictReader(open(D+f+'.txt',encoding='utf-8-sig'),delimiter='\t'));N=[];U=[];S=[];t=0;of=0;car=None
    for r in R:
        k=int(r['Koma53'] or 0);ms=int(r['Ms'] or 0)
        if r['Kod'] in('51','53'):
            if r['Kod']=='51':U.append((float(r['Offset']),int(r['Pay']),int(r['Payda'])))
            continue
        z=r['Soz1'].strip().upper()
        if re.search(r'HANE|TESL|MÜL',z):S.append((z,t))
        if ms<=0:
            if k>0:car=k
            continue
        if k>0:N.append([t,ms/1000,k,of,car]);
        car=None;of=float(r['Offset']);t+=ms/1000
    O=[(n[3],n[0]) for n in N]+[(of,t)]
    return {'N':N,'U':U,'S':S,'T':t,'O':O}
K=lambda k:6900+(k-305)*1200/53
def sure_of(O,x):
    import bisect
    i=bisect.bisect_right(O,(x,1e9))-1
    if i<0:return O[0][1]-(O[0][0]-x)*(O[1][1]-O[0][1])/max(1e-9,O[1][0]-O[0][0])
    if i>=len(O)-1:return O[-1][1]
    a,b=O[i],O[i+1]
    return a[1]+(x-a[0])/max(1e-9,b[0]-a[0])*(b[1]-a[1])
# usul kalıpları: birim sayısı, [(birim, D/T/K, güç)]
US={'aksaksemai':(10,[(0,'D',1),(3,'T',.7),(5,'D',.85),(7,'T',.75),(8,'K',.4),(9,'K',.4)]),'yuruksemai':(6,[(0,'D',1),(1,'T',.6),(2,'T',.65),(3,'D',.85),(4,'T',.7)]),'sofyan':(4,[(0,'D',1),(2,'T',.7),(3,'K',.45)]),'nimsofyan':(4,[(0,'D',1),(2,'T',.75),(3,'K',.4)]),'duyek':(8,[(0,'D',.9),(1,'T',.65),(3,'T',.7),(4,'D',1),(6,'T',.75),(7,'K',.35)]),'agir':(8,[(0,'D',1),(2,'T',.6),(4,'D',.8),(5,'D',.55),(6,'T',.7),(7,'K',.35)]),'aksak':(9,[(0,'D',1),(2,'T',.6),(3,'K',.45),(4,'D',.85),(6,'T',.7),(8,'T',.5)]),'evsat':(26,[(0,'D',1),(2,'T',.6),(5,'D',.8),(7,'T',.65),(10,'D',.8),(12,'D',.7),(14,'T',.7),(16,'T',.6),(18,'D',.85),(20,'T',.6),(22,'T',.7),(24,'K',.4),(25,'K',.4)]),'raksaksagi':(9,[(0,'D',1),(3,'T',.65),(5,'D',.85),(7,'T',.7),(8,'K',.4)])}
class Osm:
    """tek ezgili makam eseri: bölüm bölüm çalgı katmanları"""
    def __init__(s,f,no,kay=0,hiz=1,frk=None):
        s.d=symb(f);s.p=Parca(no);s.kay=kay;s.h=hiz;s.t=.3;s.diz=sorted({n[2] for n in s.d['N']});s.sonlar=[]
    def ust(s,k):
        a=[x for x in s.diz if k+3<x<=k+10];return a[0] if a else k+9
    def bolum(s,a,b,kat,usul=None,vg=.5,vk=('kudD','kudT','kudK')):
        """a-b: kaynak saniyeleri. kat: [(kanal, oktav, üslup, güç)]"""
        r=s.p.r;h=s.h;t0=s.t-a*h;N=[n for n in s.d['N'] if a-1e-4<=n[0]<b-1e-4];O=s.d['O']
        for ad,ok,us,g in kat:
            for i,(t,d,k,of,car) in enumerate(N):
                x=t0+t*h;q=d*h;c=K(k)+s.kay+1200*ok;f=of%1;v=g*(.86+.14*(f<.02)+.05*(d>.5)-.1*(d<.15));bs=x-t0<a*h+.01
                yeni=i==0 or t-(N[i-1][0]+N[i-1][1])>.03
                if us=='tel':
                    if car and q>.2:s.p.ek(ad,x-.055,.055,K(car)+s.kay+1200*ok,v*.6)
                    elif q>.3 and r.random()<.3:s.p.ek(ad,x-.05,.05,K(s.ust(k))+s.kay+1200*ok,v*.5)
                    s.p.ek(ad,x,q,c,v)
                    if q>.72:# uzun seste mızrap tazeleme
                        n=max(2,round(q/.26));z=q/n
                        for j in range(1,n):
                            if j%2 or r.random()<.55:s.p.ek(ad,x+j*z,z,c,v*(.5-.12*(j/n)))
                elif us=='okt':
                    s.p.ek(ad,x,q,c,v)
                    if q>.25:s.p.ek(ad,x+.012,q,c-1200,v*.5)
                    if q>.55 and r.random()<.6:
                        u=s.ust(k)
                        for j,(kk,w) in enumerate([(k,.45),(u,.42),(k,.5)]):s.p.ek(ad,x+q*.5+j*min(.11,q/8),min(.11,q/8),K(kk)+s.kay+1200*ok,v*w)
                elif us=='uf':
                    if yeni and q>.3:s.p.ek(ad,x,.07,c-200,v*.6);s.p.ek(ad,x+.07,q-.07,c,v)
                    elif car and q>.25:s.p.ek(ad,x,.06,K(car)+s.kay+1200*ok,v*.75);s.p.ek(ad,x+.06,q-.06,c,v)
                    elif q>.9 and r.random()<.6:# uzun seste küçük dönüş
                        s.p.ek(ad,x,q*.62,c,v);s.p.ek(ad,x+q*.62,.09,K(s.ust(k))+s.kay+1200*ok,v*.8);s.p.ek(ad,x+q*.62+.09,q*.38-.09,c,v*.9)
                    else:s.p.ek(ad,x,q,c,v)
                elif us=='duz':s.p.ek(ad,x,q,c,v)
                elif us=='kalin':# yalnız güçlü seslerde alttan destek
                    if q>.38 or f<.02:s.p.ek(ad,x,q,c,v)
        if usul:
            n,P=US[usul]
            for m in range(int(O[0][0]),int(O[-1][0])+2):
                u=[x for x in s.d['U'] if x[0]<=m+.01][-1];bo=u[1]/u[2]# tam ölçü, dörtlük*4
                br={'aksaksemai':1.25,'yuruksemai':.75,'sofyan':1,'nimsofyan':.5,'duyek':1 if u[2]==8 else 2,'agir':2,'aksak':1.125,'evsat':6.5,'raksaksagi':1.125}[usul];ka=max(1,round(bo/br))
                for j in range(ka):
                    for i,c,v in P:
                        x=sure_of(O,m+(j+i/n)/ka)
                        if a-.01<=x<b-.05 and m+(j+i/n)/ka<O[-1][0]:
                            if c=='K' and r.random()<.25:continue
                            s.p.vur('vur',t0+x*h,vk['DTK'.index(c)],v*vg*(.92 if j%2 else 1))
        s.t+=(b-a)*h
    def dem(s,ad,k,t0,t1,g,ok=-1,parca=6):
        t=t0
        while t<t1-.3:
            d=min(parca,t1-t);s.p.ek(ad,t,d,K(k)+s.kay+1200*ok,g);t+=d
    def bitir(s,kan,uz=1.6,k=None,dum='kudD',kat=1,ag=2.4,oran=1.45):
        N=s.d['N'];T=s.t
        # son notaları uzat
        for ad in kan:
            L=s.p.b[ad]
            if L:
                n=max(L,key=lambda n:n[0]);n[1]+=uz
        if dum and 'vur' in s.p.b:s.p.vur('vur',T-.02,dum,.55)
        for ad in s.p.b:
            if s.p.yer[ad][0] in('tanbur','ud','kanun','santur','ceng','lavta','vur'):s.p.insan(ad,.005,.05)
        s.p.agirlas(T-ag,T,oran)
        return s.p.cikti(kat)

# ölçümden gelen düzey ve sol-sağ denge ayarı (duzey.json: ad -> [çarpan, kayma])
import os as _os
try:_DZ=json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'duzey.json')))
except Exception:_DZ={}
def duzeyle(k,p):
    g,y=_DZ.get(k,(1,0));p['k']=g
    for b in p['b']:b['p']=round(max(-.8,min(.8,b['p']+y)),2)
