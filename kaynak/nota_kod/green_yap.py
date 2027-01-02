# Greensleeves, uzun düzenleme (yaklaşık 5,5 dakika): her turda başka çalgı ve hava
from vals_yap import *
A='A|"Am"c2d|e>fe|"G"d2B|G>AB|"Am"c2A|"F"A>^GA|"E"B2^G|E2A|"Am"c2d|e>fe|"G"d2B|G>AB|"Am"c>BA|"E"^G>^F^G|"Am"A3-|A2z|'
B='z|"C"g3|g>^fe|"G"d2B|G>AB|"Am"c2A|"F"A>^GA|"E"B2^G|E3|"C"g3|g>^fe|"G"d2B|G>AB|"Am"c>BA|"E"^G>^F^G|"Am"A3-|A2z|'
NA,AA,_,_=tirn(A,'',1,1);NB,AB,_,_=tirn(B,'',1,1)
NB=[[t+48,d,c] for t,d,c in NB];AB=[(t+48,a) for t,a in AB]
NA=[[t-1,d,c] for t,d,c in NA];NB=[[t-1,d,c] for t,d,c in NB]
TUM=(NA+NB,AA+AB,96);YARI=(NA,AA,48)
p=Parca(611)
for a in[('gt','gitar',-.1,.56),('ar','arp',-.4,.46),('fl','flut',.16,.32),('ob','obua',.1,.3),('kl','klarnet',-.14,.38),('ke','keman',-.42,.26),('vc','viyolonsel',.28,.3),('pi','piyano',0,.42),('kb','kontrbasp',.2,.42)]:p.kanal(*a)
zaman=.4
def tur(M,bpm,kim,f):
    """kim: [(kanal, güç, oktav, üslup)]; f(b0, akor, sonraki akor, çal) ölçü eşliği"""
    global zaman
    N,AK_,U=M;q=60/bpm;t0=zaman
    X=lambda b:t0+(b+.1*math.sin(b*math.pi/12)*.35)*q
    def cal(ad,b,d,c,v):p.ek(ad,max(0,X(b)),d*q,c*100,v)
    for ad,v,ok,us in kim:
        for i,(t,d,c) in enumerate(N):
            k=.9+.1*(t%6<.05)+.06*math.sin(t*math.pi/24)+(.04 if d>=2 else 0);c+=12*ok
            if us=='bol':# çeşitleme: uzun sesler komşu ve akor sesleriyle yürür
                r,pc,_=akor([a for z,a in AK_ if z<=max(0,t)+.01][-1]);sk=[c]
                n=max(1,round(d*2));ust=min(x for x in range(c+1,c+13) if x%12 in pc);alt=max(x for x in range(c-12,c) if x%12 in pc);H=[c,ust,c,alt,c,ust]
                if n>2 and i+1<len(N):H=[c,alt,c,ust,c,(c+N[i+1][2]+12*ok)//2 if 0 else alt]
                for j in range(n):cal(ad,t+j*d/n,d/n*1.1,H[j%6],v*k*(1 if j==0 else .74))
                continue
            if us=='ince' and d>=2 and i%2==0:p.ek(ad,max(0,X(t)-.06),.06,(c+(1 if c%12 in(4,11) else 2))*100,v*.55)
            cal(ad,t,d*(1.25 if ad in('gt','ar') else .97),c,v*k)
    for m in range(U//3):
        b=m*3;a=[x for z,x in AK_ if z<=b+.01][-1];f(b,a,cal,m,U//3)
    zaman+=U*q
def kok(a,lo=40):r=akor(a)[0];return min(x for x in range(lo,lo+12) if x%12==r)
def dagit(ad,v,bas=True,lo=45,sik=1):# kırık akor
    def f(b,a,cal,m,M):
        pc=akor(a)[1];k=kok(a,lo);C=[x for x in range(k+5,k+26) if x%12 in pc][:4];L=[k,C[0],C[1],C[2],C[1],C[0]]
        if m==M-1 and sik:L=[k]
        for j,c in enumerate(L):cal(ad,b+j*.5,1.6 if j else 2.6,c,v*(1 if j==0 else .68))
    return f
def basla(v=.42):
    def f(b,a,cal,m,M):
        k=kok(a,40);cal('kb',b,2.4,k,v)
        if m%2:cal('kb',b+2,.9,k+7 if k<45 else k-5,v*.7)
    return f
def yatak(v,iki=True):# yaylı zemin
    def f(b,a,cal,m,M):
        pc=akor(a)[1];C=[x for x in range(55,70) if x%12 in pc][:3]
        for c in C[-2:]:cal('ke',b,2.95,c,v)
        if iki:cal('vc',b,2.95,min(x for x in range(45,57) if x%12==pc[0]),v*1.1)
    return f
def vals(v):
    def f(b,a,cal,m,M):
        pc=akor(a)[1];k=kok(a,40);cal('kb',b,1.2,k if m%2==0 else (k+7 if k<45 else k-5),v*1.1)
        if m==M-1:return
        for j in(1,2):
            for c in ses_diz(pc,60):cal('pi',b+j-(.045 if j==1 else 0),.5,c,v*.8);cal('gt',b+j,.6,c,v*.7)
    return f
def hep(*F):return lambda *x:[f(*x) for f in F]
def coz(b,a,cal,m,M):# eşlik: her ölçünün başında arp akoru
    pc=akor(a)[1]
    for j,c in enumerate([x for x in range(52,77) if x%12 in pc][:4]):cal('ar',b+j*.06,2.5,c,.4)
# 1 yalnız gitar · 2 flüt · 3 viyolonsel ve arp · 4 koşan gitar çeşitlemesi · 5 yalnız yaylılar ve obua · 6 eski balo valsi · 7 hepsi · 8 gitar kapatır
tur(TUM,116,[('gt',.66,0,'duz')],dagit('gt',.4))
tur(TUM,119,[('fl',.66,1,'ince')],hep(dagit('gt',.46),basla(.38),))
tur(TUM,112,[('vc',.74,-1,'ince')],hep(dagit('ar',.46,lo=52),basla(.4)))
tur(TUM,124,[('gt',.62,0,'bol'),('ke',.3,1,'duz')],hep(dagit('ar',.3,lo=45),basla(.44),yatak(.2,False)))
tur(YARI,98,[('ob',.64,0,'ince')],yatak(.36))
tur(TUM,150,[('kl',.7,0,'ince'),('ke',.34,1,'duz')],vals(.46))
tur(TUM,124,[('ke',.66,1,'duz'),('fl',.44,1,'duz'),('vc',.42,-1,'duz')],hep(dagit('gt',.44),coz,basla(.5)))
tur(YARI,104,[('gt',.6,0,'duz')],dagit('gt',.36))
T=zaman
for j,c in enumerate((45,52,57,61,64,69)):p.ek('gt',T-.2+j*.09,4,c*100,.42)# son akor majöre açılır
for a in('gt','ar','pi','kb'):p.insan(a,.007,.05)
for a in('fl','ob','ke','vc','kl'):p.insan(a,.009,.035)
p.agirlas(T-5,T,1.45)
if __name__=='__main__':
    o=p.cikti(1,2.6);json.dump(o,open(f'{CK}/greensleeves_uzun.json','w'),separators=(',',':'));print('greensleeves_uzun',o['s'],[(b['c'],len(b['o'])//4) for b in o['b']])
