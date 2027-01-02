# eski salon valsleri: ABC ezgisi + akorlar -> yemek/<ad>.json. GarageBand'da klarnet kanalı saksafon, obua kanalı klarnet olur (toplu_yap.py VALS)
import re,sys,os,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from arac import *
import json
CK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'yemek')
BN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
AN={'':{},'G':{'F':1},'Gm':{'B':-1,'E':-1}}
def abc(s,key,L):
    """-> [(vuruş, süre, midi)], [(vuruş, akor)], toplam. Yalnız en üst ses alınır"""
    s=re.sub(r'\{[^}]*\}','',s);T=re.findall(r'"[^"]*"|\[[^\]]*\]|[=^_]?[A-Ga-g][,\']*[\d/]*|z[\d/]*|[>|()-]',s);N=[];A=[];t=0;bar={};bag=False;kay=1;bt=0;olcu=[]
    def sur(x):
        if not x:return 1
        if '/' in x:a,b=x.split('/',1);return (int(a) if a else 1)/(int(b) if b else 2)
        return int(x)
    def nota(x):
        m=re.match(r'([=^_]?)([A-Ga-g])([,\']*)([\d/]*)',x);a,n,o,d=m.groups();U=n.upper();ok=5+(n.islower())-o.count(',')+o.count("'");k=(n,o)
        if a:bar[k]={'^':1,'_':-1,'=':0}[a]
        return ok*12+BN[U]+bar.get(k,AN[key].get(U,0)),sur(d)
    i=0
    while i<len(T):
        x=T[i]
        if x[0]=='"':A.append((t,x[1:-1]))
        elif x=='|':
            if t>bt+1e-6:olcu.append(round(t-bt,3));bt=t
            bar={}
        elif x=='-':bag=True
        elif x in'()':pass
        elif x=='>':
            kay=.5;n=N[-1];n[1]*=1.5;t=n[0]+n[1]
        else:
            if x[0]=='z':p,d=None,sur(x[1:])
            elif x[0]=='[':
                q=[nota(y) for y in re.findall(r'[=^_]?[A-Ga-g][,\']*[\d/]*',x)];p=max(a for a,_ in q);d=q[0][1]
            else:p,d=nota(x)
            d*=L*kay;kay=1
            if p is None:pass
            elif bag and N and N[-1][2]==p and abs(N[-1][0]+N[-1][1]-t)<1e-6:N[-1][1]+=d
            else:N.append([t,d,p])
            bag=False;t+=d
        i+=1
    return N,A,t,olcu
AK={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10)}
def akor(a):
    m=re.match(r'([A-G][#b]?)(m7|m|7)?(?:/([A-G][#b]?))?$',a);k=lambda n:(BN[n[0]]+(1 if n[1:]=='#' else -1 if n[1:]=='b' else 0))%12
    r=k(m[1]);return r,[(r+x)%12 for x in AK[m[2] or '']],k(m[3]) if m[3] else r
def ses_diz(pc,mer,en=3):# akoru orta bölgeye, öncekine yakın dizer
    c=[min((p+12*o for o in range(3,8)),key=lambda x:abs(x-mer)) for p in pc]
    if len(pc)>3:c=c[1:]
    return sorted(set(c))[:en]
class Vals:
    def __init__(s,no,bpm):
        s.p=Parca(no);s.q=60/bpm;s.t=0
        for a in[('kl','klarnet',-.12,.4),('ak','obua',.3,.3),('ke','keman',-.4,.25),('vc','viyolonsel',.3,.27),('fl','flut',.15,.3),('gt','gitar',-.25,.42),('pi','piyano',0,.42),('kb','kontrbasp',0,.44)]:s.p.kanal(*a)
        s.on=None
    def x(s,b):# valsin hafif salınımı: ikinci vuruş bir tutam erken
        o=b%3;e=-.045*math.sin(math.pi*min(o,2)/2) if 0<o<2 else 0
        return .3+(b+e)*s.q
    def eslik(s,A,U,g=.44,pi=True,yy=0,ak=0,son=False):
        bar=round(U/3)
        for m in range(bar):
            b=m*3;a=[n for t,n in A if t<=b+.01];a=a[-1] if a else A[0][1];r,pc,bs=akor(a);T=s.t+b
            k=36+bs;k=k+12 if k<40 else k
            if m%2 and bs==r and not(son and m>=bar-2):k=36+(r+7)%12;k=k+12 if k<40 else k
            s.p.ek('kb',s.x(T),s.q*1.25,k*100,g*1.1)
            C=ses_diz(pc,60)
            for v in(1,2):
                a2=[n for t,n in A if t<=b+v+.01][-1:] or [a];C2=ses_diz(akor(a2[0])[1],60)
                if son and m>=bar-1:continue
                for c in C2:
                    if pi:s.p.ek('pi',s.x(T+v),s.q*.5,c*100,g*(.82 if v==1 else .7))
                    if ak:s.p.ek('gt',s.x(T+v)+.008*(c%5),s.q*.6,c*100,ak*1.5*(1 if v==1 else .82))
            if yy and m%2==0:# uzun tutulan iç ses
                c=min((p+12*o for p in pc for o in range(3,6)),key=lambda c:abs(c-(s.on or 55)));s.on=c
                d=6 if (m+1<bar and [n for t,n in A if t<=b+3.01][-1:]==[a]) else 3
                s.p.ek('vc',s.x(T),d*s.q*.97,c*100,yy)
                if d==3 and m+1<bar:
                    n2=[n for t,n in A if t<=b+3.01][-1];pc2=akor(n2)[1];c=min((p+12*o for p in pc2 for o in range(3,6)),key=lambda c:abs(c-s.on));s.on=c;s.p.ek('vc',s.x(T+3),3*s.q*.97,c*100,yy)
    def ezgi(s,N,kim,v,ok=0,kay=0,us='duz',on=0):
        for i,(t,d,c) in enumerate(N):
            b=s.t+t-on;k=.9+.1*((t-on)%3<.05)+.07*math.sin((t-on)*math.pi/24)+(.05 if d>=3 else 0);c+=12*ok+kay
            x=s.x(b);y=s.x(b+d)
            if us=='ince' and d>=2 and i%3==0:s.p.ek(kim,x-.055,.055,(c-1)*100,v*.55)# çarpma
            s.p.ek(kim,x,max(.07,(y-x)*(.97 if d>=1 else .86)),c*100,v*k)
    def bitir(s,ag=4.5):
        T=s.p.son()
        for a in('pi','kb','gt'):s.p.insan(a,.007,.05)
        for a in('kl','ak','ke','fl','vc'):s.p.insan(a,.009,.035)
        s.p.agirlas(T-ag,T,1.5);return s.p.cikti(1,2.4)
def tirn(s,key,L,on=0):
    N,A,U,ol=abc(s,key,L)
    kt=[x for x in ol[(1 if on else 0):-1] if abs(x-3)>.01];assert not kt,(ol,)
    return N,[(max(0,a-on),b) for a,b in A],U-on,on
def calis(ad,no,bpm,giris,BL,kay=0,son=None):
    """BL: [(ezgi, çalgı düzeni)]; düzen adı aşağıda"""
    V=Vals(no,bpm);g0=giris;V.eslik(g0,12,.42,yy=.3);V.t=12
    for j,((N,A,U,on),d) in enumerate(BL):
        sn=j==len(BL)-1
        K={'sak':[('kl',.72,0,'ince')],'yay':[('ke',.66,1,'duz'),('ak',.34,0,'duz')],'akor':[('ak',.66,0,'ince')],'fl':[('fl',.62,1,'duz'),('kl',.4,0,'duz')],'sakyay':[('kl',.66,0,'ince'),('ke',.5,1,'duz')],'hep':[('kl',.62,0,'duz'),('ke',.64,1,'duz'),('ak',.42,0,'duz'),('fl',.34,1,'duz')],'pes':[('vc',.7,-1,'duz')],'kem':[('ke',.66,0,'duz')]}[d]
        for kim,v,ok,us in K:
            V.ezgi(N,kim,v,ok,0,us,on)
        V.eslik(A,U,{'sak':.42,'hep':.52}.get(d,.46),yy=0 if d=='pes' else {'sak':.24,'hep':.36}.get(d,.3),ak=.26 if d in('sak','fl','kem','sakyay') else 0,son=sn);V.t+=round(U/3)*3
    return V
def yaz(k,V,kay=0):
    p=V.bitir()
    json.dump(p,open(f'{CK}/{k}.json','w'),separators=(',',':'));print(k,p['s'],'sn')
E={}
# 1. Tuna Dalgaları
A='"D7"D3-|D^FG|A3-|A^FD|"Gm"B3-|BAG|d3-|"G7"d3|"Cm"e3-|edc|"Gm"d3-|dcB|"D7"A3-|ABA|"Gm"G3-|G3|'
B='"Eb"g g>g|g g>g|"Bb"g f>=e|f3|"Cm"e e>e|e e>e|"Gm"e d>^c|d3|"D7"c c>c|c c>c|"Gm"c B>A|G2 g|"Cm"e c A|"D7"B2 A|"Gm"G3-|G3|'
a,b=tirn(A,'Gm',1),tirn(B,'Gm',1)
E['tuna']=calis('tuna',501,158,[(0,'Gm'),(6,'D7'),(9,'Gm')],[(a,'sak'),(a,'yay'),(b,'akor'),(b,'hep'),(a,'sakyay'),(a,'pes'),(b,'fl'),(b,'yay'),(a,'hep'),(a,'sak')])
# 2. Mançurya Tepelerinde
A='A,/B,/C/D/|"Am"E3-|ECD|"E7"E3-|E3|DE^G|c2B|"Am"A3-|A3|EAc|^G2A|"Dm"BAF|B2A|"Am"EAB|"E7"c2B|"Am"A3-|A z2|'
B='E/^D/E/F/|"E7"E>B,B,|zCD|"Am"E3-|E G/^F/G/A/|"G7"G>DD|zEF|"C"G3-|GG"E7"^G|"Am"A>EE|F/E/^DE|"Dm"G2F-|FCD|"Am"EDC|"E7"B,2C|"Am"A,3-|A, z2|'
C='A^G|"A7"A2_B|A2G|"Dm"G2F|FED|"G7"G2A|G2F|"C"FE^D|"E7"E3|"Am"A,CE|Ac>B|"Dm"AGF|A2F|"Am"CED|"E7"B,2C|"Am"A,3-|A, z2|'
a,b,c=[tirn(x,'',1,2) for x in(A,B,C)]
E['mancurya']=calis('mancurya',502,152,[(0,'Am'),(6,'E7'),(9,'Am')],[(a,'sak'),(a,'yay'),(b,'akor'),(b,'fl'),(a,'sakyay'),(c,'kem'),(c,'hep'),(a,'pes'),(a,'hep'),(a,'sak')])
# 3. Dalgaların Üzerinde
A='"C"E6|^D2E2G2|c6-|c2B2c2|d2c2B2|c2E2G2|"G7"B6-|B2z2z2|E6|E2F2G2|B6-|B2^A2B2|c2B2^A2|B2F2A2|"C"E6-|E2z2z2|E6|^D2E2G2|c6-|c2B2c2|d2c2B2|"C7"c2B2_B2|"Dm"A6-|A2z2z2|A6|d2f2a2|"C"g6-|g2f2e2|"G7"e2d2c2|B2c2d2|"C"c6-|c2z2z2|'
B='"C"e2^d2e2|c\'2b3z/a/|c\'6-|c\'2b2a2|e2^d2e2|a2g3z/c/|"G7"B6-|B2z2A2|A2B2d2|f2a3f|a6-|a2g2f2|B2A2B2|f2e2d2|"C"A6-|A2z2z2|e2^d2e2|c\'2b3z/a/|c\'6-|c\'2b2a2|e2^d2e2|a2g2B2|"Dm"A6-|A2z2z2|A2^G2A2|f2e2d2|"C"c6-|c2B2A2|"G7"G2B2f2|a2g3B|"C"c3cc2|c2z2z2|'
a,b=tirn(A,'',.5),tirn(B,'',.5)
E['dalgalar']=calis('dalgalar',503,172,[(0,'C'),(6,'G7'),(9,'C')],[(a,'akor'),(a,'sakyay'),(b,'kem'),(b,'hep'),(a,'hep')])
# 4. Patenciler
A='"G"B,3|D2E|"D7"E3-|E3|C3|E2F|"G"F3-|F3|"Em"A3|G2B,|"Am"D3|C2B,|"D"B,3|"D7"A,3|'
A1=A+'"G"G,ED|"D7"CB,A,|';A2=A+'"G"G,3-|G,3|'
B='"G"d/g/e/g/d/g/|e/g/d/g/e/g/|"D7"df/z/f/z/|df/z/f/z/|d/a/e/a/d/a/|e/a/d/a/e/a/|"G"dg/z/g/z/|dg/z/g/z/|d/g/e/g/d/g/|e/g/d/g/e/g/|"Bm"df/z/f/z/|df/z/f/z/|"F#"fff|fff|"Bm"fff|"D7"fff|"G"d/g/e/g/d/g/|e/g/d/g/e/g/|"D7"df/z/f/z/|df/z/f/z/|d/a/e/a/d/a/|e/a/d/a/d/a/|"G"dg/z/g/z/|dg/z/g/z/|"G7"GAG|AGA|"C"GAG|AG"Cm"A|"G/D"B/d/B/d/B/d/|"D7"c/d/c/d/c/d/|"G"B/d/B/d/B/d/|gz2|'
a1,a2,b=tirn(A1,'G',1),tirn(A2,'G',1),tirn(B,'G',1)
E['patenciler']=calis('patenciler',504,168,[(0,'G'),(6,'D7')],[(a1,'sak'),(a2,'yay'),(b,'akor'),(a1,'sakyay'),(a2,'hep'),(b,'fl'),(a1,'kem'),(a2,'hep')])
for k,V in (E.items() if __name__=="__main__" else []):
    for n in V.p.b.values():
        for q in n:q[0]=max(0,q[0])
    yaz(k,V)
