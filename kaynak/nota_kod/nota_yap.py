# bütün parçaları kurar -> nota.json
import sys,os,re,json,math,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from arac import *
P={};G='/tmp/nota/g/'
# ===================== BATI TARZI SARAY MÜZİĞİ =====================
class Bati:
    def __init__(s,no,Q,n):s.p=Parca(no);s.Q=Q;s.n=n;s.t=.3
    def kur(s,L):
        for a in L:s.p.kanal(*a)
        return s
    def mel(s,ad,B,v=.6,ok=0,art=.94,t=None,ust=0,sonuz=0):
        """B: ölçü metinleri. ust=1: akorun yalnız en üst sesi"""
        t=s.t if t is None else t;Q=s.Q
        for b in B:
            for bt,d,C,g in ses(b)[0]:
                x=t+bt*Q;q=d*Q*art;vv=v*(1.1 if bt==0 else 1.04 if bt*2==s.n else .95)
                if g is not None:
                    gs=min(.07,q*.3);s.p.ek(ad,x-.01,gs,g+1200*ok,vv*.7);x+=gs-.01;q-=gs-.01
                for c in (C if not ust else C[-1:]):s.p.ek(ad,x,q,c+1200*ok,vv*(1 if c==C[-1] else .78))
            t+=s.n*Q
        return t
    def es(s,ba,ak,B,vb=.5,va=.36,art=.8,bok=0,aok=0,t=None,artb=None):
        """B: 'C2 C3+E3+G3' biçiminde; her ölçüde n parça. / ile bölünür, - sus, b: öneki bas sayar"""
        t=s.t if t is None else t;Q=s.Q
        for b in B:
            W=b.split();u=s.n/len(W)
            for i,w in enumerate(W):
                h=w.split('/')
                for j,c in enumerate(h):
                    if c=='-':continue
                    Cn=[nc(x) for x in c.split('+')];x=t+(i+j/len(h))*u*Q;d=u*Q/len(h)
                    bas=i==0 and j==0 or min(Cn)<4800
                    for y in Cn:
                        if bas and y==min(Cn):
                            for k in ba:s.p.ek(k,x,d*(artb or art),y+1200*bok,vb)
                        elif len(Cn)>1 or not bas:
                            for k in ak:s.p.ek(k,x,d*art,y+1200*aok,va)
            t+=s.n*Q
    def dav(s,pat,nb,v=.5,t=None,ad='vur'):
        """pat: {çalgı:[vuruş,...]}"""
        t=s.t if t is None else t
        for m in range(nb):
            for k,V in pat.items():
                for x in V:
                    b,g=(x if isinstance(x,tuple) else (x,1));s.p.vur(ad,t+(m*s.n+b)*s.Q,k,v*g)
    def ileri(s,n):s.t+=n*s.n*s.Q
# --- 1. Davet Valsi, saray orkestrası (nota: vals.py'deki doğrulanmış çevriyazı)
V={};src=open('/home/claude/w/vals.py').read();exec(src[:src.index('N=[];E=[];t=0')],V)
def davet():
    w=Bati(11,.395,3).kur([('pi','piyano',-.12,.5),('pib','piyano',.05,.42),('kb','kontrbasp',.25,.5),('ke','yayli',-.35,.3),('ke2','yayli',-.15,.17),('fl','flut',.32,.3),('kl','klarnet',.18,.3),('ko','kornod',.4,.13),('vc','viyolonsel',.3,.3),('ar','arp',-.5,.42),('pad','yaylid',.1,.1),('vur','vur',.1,.3)])
    f=lambda L:[V_(x) for x in L]
    def V_(b):# ölçü içindeki ~ biçimi aynı
        return b
    A,B,C1,C2,R=V['A'],V['B'],V['C1'],V['C2'],V['R'];bA,bB,bC1,bC2,bR=V['bA'],V['bB'],V['bC1'],V['bC2'],V['bR']
    def esl(b,ba=('pib','kb'),ak=('pib',),vb=.5,va=.34):w.es(ba,ak,b,vb,va,art=.72)
    def pad(b,v=.5):# ölçü başı uyum zemini
        t=w.t
        for x in b:
            cs=sorted({nc(c) for q in x.split() for h in q.split('/') for c in h.split('+') if c!='-'})
            cs=[c for c in cs if c>=4800][:4]
            for c in cs:w.p.ek('pad',t,3*w.Q*.97,c,v)
            t+=3*w.Q
    w.mel('pi',A,.6);esl(bA);w.ileri(8)
    w.mel('ke',A,.62);w.mel('pi',A,.3,1);esl(bA);w.mel('fl',['-:3']*3+A[3:5]+['-:3']*2+A[7:],.5,0);w.ileri(8)
    w.mel('kl',B,.6);pad(bB,.45);esl(bB);w.ileri(8)
    w.mel('ke',B,.6);w.mel('fl',B,.5,1);pad(bB,.5);esl(bB);w.ileri(8)
    w.mel('ke',A,.66);w.mel('ke2',A,.5,-1);w.mel('kl',A,.42);esl(bA);w.ileri(8)
    w.mel('vc',C1,.66,-1);w.mel('ar',C1,.5);pad(bC1,.5);esl(bC1,va=.28);w.ileri(8)
    w.mel('ke',C2,.62);w.mel('fl',C2,.5,1);w.mel('ar',C2,.42);pad(bC2,.5);esl(bC2,va=.3);w.ileri(8)
    w.mel('kl',R,.62);w.mel('vc',R,.6,-1);w.es(('kb',),('pib',),bR,.42,.26,art=.6);w.dav({'ucgen':[0]},6,.3);w.ileri(6)
    w.mel('kl',R,.62);w.mel('ke',R,.5);w.mel('ko',R,.55,-1);w.es(('kb',),('pib',),bR,.46,.3,art=.6);w.ileri(6)
    w.mel('pi',A,.62);w.mel('ar',A,.42,1);esl(bA);w.ileri(8)
    w.mel('kl',B,.6);w.mel('vc',B,.42,-1);pad(bB,.45);esl(bB);w.ileri(8)
    w.mel('ke',B,.7);w.mel('ke2',B,.5,-1);w.mel('fl',B,.55,1);pad(bB,.6);esl(bB,vb=.6,va=.42);w.dav({'ucgen':[0]},8,.35);w.ileri(8)
    w.mel('ke',A,.72);w.mel('ke2',A,.55,-1);w.mel('fl',A,.5,1);w.mel('pi',A,.5);pad(bA,.6);esl(bA,vb=.62,va=.44);w.dav({'ucgen':[0],'basD':[(0,.5)]},8,.4);w.ileri(8)
    for a,c in(('ke','D5'),('pi','D5'),('ke2','F4'),('pad','D4'),('pad','A3'),('kb','D2'),('pib','D3')):w.p.ek(a,w.t-.79,1.9,nc(c),.6)
    for a in('pi','pib','kb','ar','vur'):w.p.insan(a,.005)
    w.p.agirlas(w.t-4.5,w.t,1.5);return w.p.cikti()
P['davet_saray']=davet()
# --- 2. Aziziye Marşı, Guatelli
def aziziye():
    w=Bati(22,.475,4).kur([('tp','trompet',-.25,.3),('kl','klarnet',-.35,.26),('kl2','klarnet',.1,.2),('fl','flut',.3,.24),('ko','kornod',.35,.12),('tb','tuba',.15,.5),('fg','fagot',.3,.22),('kb','kontrbasp',.05,.42),('yy','yayli',-.15,.24),('vur','vur',0,.5)])
    I=olc(['C5:1 C5:.5 Eb5:.5 Ab5:1 G5:1','F#5:1 G5:1 -:2','Eb5:1 C5:.5 D5:.5 Eb5:1 D5:.5 C5:.5','B4:.5 D5:.5 G4:2 -:1','C5:1 C5:.5 Eb5:.5 Ab5:1 G5:1','F5:1 Ab5:1 -:2','-:.5 G5:.5 F#5:.5 F5:.5 E5:.5 Eb5:.5 D5:.5 Db5:.5','C5:1 -:3'],4)
    Ib=olc(['C3:1 C3:.5 Eb3:.5 Ab3:1 G3:1','F#3:1 G3:1 -:2','Ab3:1 Ab2:3','G3:1 G2:2 -:1','C3:1 C3:.5 Eb3:.5 Ab3:1 G3:1','F3:1 Ab3:1 -:2','G3:1 -:3','-:4'],4)
    A=olc(['G4:.5 C5:.5 D5:2 Eb5:1','C5:.5 Eb5:.5 F#5:2 G5:1','Ab5:.5 B5:.5 D6:2 C6:1','C6:.5 G5:.25 -:.25 G5:2 G5:1','F5:.5 D6:.5 G5:2 F5:1','Eb5:.5 C6:.5 F5:2 Eb5:1','D5:.5 B5:.5 Eb5:2 D5:1','C5:.5 B4:.5 C5:.5 D5:.5 G4:1 -:1','G4:.5 C5:.5 D5:2 Eb5:1','C5:.5 Eb5:.5 F#5:2 G5:1','Ab5:.5 B5:.5 C6:.5 B5:.5 D6:.5 C6:.5 F5:.5 Ab5:.5','Ab5:.5 G5:.25 -:.25 G5:2 G5:1','G5:.5 Bb5:.5 Ab5:1.5 F5:.5 Eb5:.5 D5:.5','F#5:.5 Ab5:.5 G5:1.5 Eb5:.5 D5:.5 C5:.5','G5:.5 F#5:.5 G5:.5 Ab5:.5 G5:.5 F#5:.5 Eb5:.5 D5:.5','C5:.5 Eb5:.5 G5:.5 C6:.5 C5:1 -:1'],4)
    cm='C4+Eb4+G4';g7='B3+D4+G4'
    bA=[f'C3 {cm} C3 {cm}']*4+[f'G2 {g7} G2 {g7}',f'C3 {cm} C3 {cm}','G2 B3+F4+G4 G2 B3+F4+G4',f'C3 {cm} {cm} {cm}']+[f'C3 {cm} C3 {cm}']*2+['C3 C4+F4+Ab4 C3 C4+F4+Ab4',f'C3 {cm} C3 {cm}',f'F2 {cm} F2 D4+F4+Ab4',f'G2 C4+Eb4+Ab4 G2 {cm}','G2+B3+D4+G4 - G2+B3+F4+G4 -',f'C3+{cm} C3+{cm} C3+{cm} -']
    B=olc(['G5+Bb5:1.5 Bb5+D6:.5 Ab5+C6:1 F5+Ab5:1','Eb5+G5:1 Ab5+C6:1 G5+Bb5:2','Bb4:.5 G5:.5 F5:.5 E5:.5 F5:1.5 Ab4:.5','G4:.5 C5:.5 Bb4:.5 A4:.5 Bb4:2','G5+Bb5:1.5 Bb5+D6:.5 Ab5+C6:1 F5+Ab5:1','Eb5+G5:1 Ab5+C6:1 G5+Bb5:2','Ab4:.5 C5:.5 B4:.5 Ab4:.5 Bb4:1.5 G4:.5','G4:.5 Eb5:.5 D5:.5 C#5:.5 D5:1.5 G4:.5','G4:.5 Eb5:.5 D5:.5 C#5:.5 D5:1.5 G4:.5','G4:.5 F5:.5 Eb5:.5 D5:.5 Eb5:1.5 Ab4:.5','G4:.5 G5:.5 F5:.5 E5:.5 F5:1.5 G4:.5','G4:.5 Ab5:.5 G5:.5 F#5:.5 G5:.5 G5:.5 G5:.5 G5:.5','G5:.5 Bb5:.5 Ab5:1.5 F5:.5 Eb5:.5 D5:.5','F#5:.5 Ab5:.5 G5:1.5 Eb5:.5 D5:.5 C5:.5','G5:.5 Eb5:.5 F5:.5 D5:.5 Eb5:.5 C5:.5 D5:.5 B4:.5','C5:1 Eb5:.5 G5:.5 C6:1 -:1'],4)
    bB=['Bb2 Bb3+G4 Bb2+Ab3 Bb2+F4','Eb2+G4 Eb3+C4 Eb3+Bb3+Eb4 -','Bb2 Bb3+D4+Ab4 Bb2 Bb3+D4+Ab4','Eb3 Bb3+Eb4+G4 Bb3+Eb4+G4 Bb3+Eb4+G4','Bb2 Bb3+G4 Bb2+Ab3 Bb2+F4','Eb2+G4 Eb3+C4 Eb3+Bb3+Eb4 -','D3 Bb3+D4+F4 D3 Bb3+D4+F4',f'C3 {cm} C3 {cm}','B2 D4+F4+G4 B2 D4+F4+G4',f'C3 {cm} C3 {cm}','D3 B3+F4+G4 D3 B3+F4+G4',f'Eb3 {cm} {cm} {cm}','F2 D4+F4+Ab4 F2 D4+F4+Ab4',f'G2 {cm} G2 {cm}',f'G2 {g7} G2 D4+F4+G4',f'C3+{cm} C3+{cm} C3+{cm} -']
    C=olc(['G5:1.5 G5:.5 Eb5:1 C5:1','G4+G5:1.5 G4+G5:.5 Eb4+Eb5:1 C4+C5:1','G4:1.5 G4:.5 Eb4:1 C4:1','G3:2 -:2','D5+F5:1.5 F5+Ab5:.5 Eb5+G5:1 D5+F5:1','C5+Eb5:1.5 Eb5+G5:.5 D5+F5:1 C5+Eb5:1','B4+D5:1.5 G4+G5:.5 G4+Eb5:1 F4+D5:1'],4)
    Cb=olc(['-:4','G3:1.5 G3:.5 Eb3:1 C3:1','G3:1.5 G3:.5 Eb3:1 C3:1','G2:2 -:2','G2:1 G#2:1 A2:1 B2:1','C3:1 D3:1 Eb3:1 E3:1','G3:1 G#3:1 A3:1 B3:1'],4)
    u='2/3'
    T3=lambda s:' '.join(f'{x}:{u}' for x in s.split())
    T=olc(['E5:4',T3('E5 G5 C5 F5 A4 C5'),'G4:4',T3('G4 E4 F4 G4 B4 A4'),'F4:4',T3('F4 D4 E4 F4 A4 G4'),'E4:4',T3('E4 D#4 E4 G4 C5 D5'),'E5:4',T3('E5 G5 C5 D5 C5 B4'),'A4:4',T3('A4 D5 E5 F5 E5 D5'),T3('G5 C6 B5 C6 C5 E5'),T3('D5 A5 G#5 A5 B4 D5'),'C5:1 D5:.5 E5:.5 F5:.5 G5:.5 A5:.5 B5:.5','C6:1 C6:1 C6:1 -:1'],4)
    cc='G3+C4+E4';gg='G3+B3+D4'
    def uz(b,c,b2=None,c2=None):return [f'{b}+{c} {c} {c} {c}',f'{b}+{c} - {b2 or b}+{c2 or c} -']
    bT=uz('C3',cc)+uz('G2',cc,'C3')+uz('G2',gg)+uz('C3',cc)+uz('C3',cc,'C3','G#3+C4+E4')+uz('F2','A3+D4+F4')+[f'G2+{cc} - G2+{cc} -',f'G2+G3+B3+F4 - G2+G3+B3+F4 -',f'C3+C4+E4 - G2+G3+B3+F4 -',f'C3+{cc} C3+{cc} C3+{cc} -']
    mar={'basD':[0,2],'tram':[(1,.7),(3,.7),(3.5,.4)],'tramH':[(1.5,.5),(2.5,.4)]};hafif={'basD':[(0,.6),(2,.45)],'tramH':[(1,.5),(3,.5)]}
    E=lambda b,vb=.55,va=.4:w.es(('tb','kb'),('ko',),b,vb,va,art=.55)
    # giriş: tutti
    for a,v,o in(('tp',.62,0),('kl',.6,0),('yy',.6,0),('fl',.5,1)):w.mel(a,I,v,o)
    for a,v,o in(('fg',.6,0),('tb',.55,0),('kb',.6,0)):w.mel(a,Ib,v,o)
    w.p.ek('ko',w.t+8*w.Q,w.Q*.9,nc('Ab3'),.4);w.p.ek('ko',w.t+8*w.Q,w.Q*.9,nc('Eb4'),.4)
    w.dav({'basD':[0,1],'orkZ':[(0,.5)]},1,.55);w.dav({'basD':[0],'orkZ':[(0,.45)]},1,.6,w.t+4*w.Q);w.es(('tb','kb'),('ko',),[f'- {cm} C3 {cm}'],.5,.36,.55,t=w.t+7*4*w.Q);w.dav(hafif,1,.4,w.t+7*4*w.Q);w.ileri(8)
    # A: klarnet ve keman, tekrarında flüt
    w.mel('kl',A,.62);w.mel('yy',A[:8]+A[8:],.48);E(bA,.5,.34);w.dav(hafif,16,.45);w.mel('fl',['-:4']*8+A[8:],.5,0);w.ileri(16)
    # B: trompetler
    w.mel('tp',B,.6);w.mel('kl',B,.5);w.mel('yy',B,.4,ust=1);w.mel('fl',B[:2]+['-:4']*2+B[4:6]+['-:4']*4+B[10:],.42,0,ust=1);E(bB,.6,.42);w.dav(mar,16,.5);w.dav({'orkZ':[(0,.4)]},2,.5);w.ileri(16)
    # C: borular tek başına, yanıt
    w.mel('tp',C,.66,0,.85);w.mel('kl',C,.5,0,.85);w.mel('yy',C[:3]+C[3:],.5);w.mel('fg',Cb,.6);w.mel('tb',Cb,.5);w.mel('kb',Cb,.6);w.dav({'basD':[0,(1.5,.6),2,3]},3,.5);w.dav({'tram':[(0,.6),(1,.5),(2,.6),(3,.7)],'basD':[0]},3,.45,w.t+16*w.Q);w.ileri(7)
    # üçlü bölüm: korno-yaylı şarkısı
    w.mel('yy',T,.66);w.mel('kl2',T,.55);w.mel('fl',['-:4']*8+T[8:],.5,1);w.mel('tp',['-:4']*12+T[12:],.5);E(bT,.5,.36);w.dav({'basD':[(0,.6),(2,.4)],'tramH':[(1,.35),(3,.35)]},12,.4);w.dav(mar,3,.5,w.t+48*w.Q);w.dav({'basD':[0,1,2],'orkZ':[(0,.5),(2,.6)],'tram':[0,1,2]},1,.6,w.t+60*w.Q);w.ileri(16)
    w.p.insan('vur',.004);w.p.agirlas(w.t-2.6,w.t,1.35);return w.p.cikti()
P['aziziye_marsi']=aziziye()
# --- 3. Sultan's Polka, Charles d'Albert
def polka():
    w=Bati(33,.53,2).kur([('pi','piyano',-.1,.5),('pib','piyano',.1,.46),('fl','flut',.35,.3),('ke','yayli',-.35,.3),('kl','klarnet',.2,.26),('kb','kontrbasp',.2,.44),('ko','kornod',.4,.11),('tp','trompet',-.2,.2),('vur','vur',0,.4)])
    I=['F#4+F#5:.5 -:1.5']*2+['F#4+F#5:.5 -:.5 F#4+F#5:.5 -:.5','F#4+F#5:.5 -:.5 F#4+F#5:1','F#4+F#5:2','F#4+F#5:1.5 -:.5'];Ib=['-:.5 F#3:.5 G3:1','G3:.5 G#3:.5 A3:1','A3:.5 A#3:1 B3:.5','B3:.5 C4:1 C#4:.5','-:2','-:2']
    a=lambda s:olc(['F#4+F#5:.5 -:.5 F#4+F#5:.75 F#4+E5:.25','F#4+E5:.5 F#4+D5:.5 F#4+D5:.75 F#4+E5:.25','F#4+E5:.5 F#4+F#5:.5 F#4+F#5:.5 A4+A5:.5','A4+A5:.5 G4+G5:.5 G4+G5:1',f'G4+C#5+G5:.5 -:.5 G4+C#5+G5:.75 G4+C#5+{s}:.25','G4+C#5+F#5:.5 G4+C#5+E5:.5 G4+C#5+E5:.75 G4+D5:.25','G4+D5:.5 G4+C#5:.5 G4+B4:.5 G4+C#5:.5','F#4+A4+D5:.5 F#4+A4+D5:.5 F#4+A4+D5:.5 -:.5'],2)
    A1,A2=a('G5'),a('F#5')
    d='D2/D3+F#3+A3+D4 D3+F#3+A3+D4';e='A2/E3+G3+A3 E3+G3+A3'
    bA=[d]*3+[e]*3+['A2/E3+G3+A3 A2/E3+G3+A3','D3+F#3+A3/D3+F#3+A3 D3+F#3+A3/-']
    b1='F#4+F#5:.5 C#5:.5 F#4+F#5:.5 C#5:.5';b2='F#4+F#5:.5 C#5:.25 D5:.25 C#5:.5 F#4:.5';b3='D5:.5 B4:.5 B4:.5 C#5:.5'
    B=olc([b1,b2,b3,'C#5:.5 F#4:.5 F#4:1',b1,b2,b3,'C#5:.5 A4:.5 A4:.5 -:.5']*2,2)
    f='F#3+A#3+C#4';bB=['F#2/- '+f,f'F#2/{f} {f}','B2+B3/D3+D4 D3+D4/C#3+C#4','C#3+C#4/F#2+F#3 F#2+F#3','F#2/- '+f,f'F#2/{f} {f}','B2+B3/D3+D4 D3+D4/E3+E4','F#3+F#4/F#3+F#4 F#3+F#4/-']*2
    T=olc(['D4:1 G4:.75 A4:.25','B4:1.5 B4:.5','C5:.5 C5:.5 E4:.5 C5:.5','B4:1.5 B4:.5','B4~D5:.5 D5:.5 A4:.5 A4:.5','A4~B4:.5 B4:.5 G4:.5 G4:.5','G4~A4:.5 A4:.5 E4:.5 E4:.5','E4~F#4:.5 F#4:.5 E4:.5 Eb4:.5','D4:1 G4:.75 A4:.25','B4:1.5 B4:.5','C5:.5 C5:.5 E4:.5 C5:.5','B4:1.5 B4:.5','B4~D5:.5 D5:.5 A4:.5 A4:.5','A4~B4:.5 B4:.5 G4:.5 G4:.5','G4~A4:.5 A4:.5 E4:.5 A4:.5','G4:.5 -:.5 G4:.5 -:.5'],2)
    g='G2/D3+G3+B3 D3+G3+B3';c='G2/E3+G3+C4 E3+G3+C4';d7='D2/D3+F#3+C4 D3+F#3+C4'
    bT=[g,g,c,g,d7,g,'A2/G3+A3+C#4 G3+A3+C#4','D3+F#3+A3+D4/D3+F#3+A3+D4 D3+F#3+A3+D4',g,g,c,g,d7,g,d7,'G3+B3/- G3+B3/-']
    E=lambda b,ba=('pib','kb'),ak=('pib',),vb=.5,va=.36:w.es(ba,ak,b,vb,va,art=.6)
    st=.6
    w.mel('pi',I,.45);w.mel('pib',Ib,.5);w.mel('kl',Ib,.42);w.ileri(6)
    w.mel('pi',A1+A2,.58,0,st);E(bA*2);w.mel('ke',['-:2']*8+A2,.5,0,st,ust=1);w.dav({'ucgen':[(0,.5)]},8,.3,w.t+16*w.Q);w.ileri(16)
    w.mel('ke',B,.6,0,.7);w.mel('pi',B,.42,0,.7);w.mel('tp',B[:8],.42,0,.6);w.mel('fl',['-:2']*8+B[8:],.5,1,.7,ust=1);E(bB,vb=.58,va=.4);w.dav({'basD':[0],'tram':[(.5,.5),(1,.6)]},16,.35);w.ileri(16)
    w.mel('fl',A2,.55,0,.7,ust=1);w.mel('ke',A2,.55,0,st);w.mel('pi',A2,.5,0,st);E(bA,vb=.58,va=.42);w.dav({'basD':[0],'tramH':[(.5,.5),(1,.5)],'ucgen':[(0,.5)]},8,.35);w.ileri(8)
    w.mel('kl',T,.6,0,.86);E(bT,va=.3);w.ileri(16)
    w.mel('ke',T,.6,1,.84);w.mel('fl',T,.46,1,.7);w.mel('kl',T,.44,0,.8);w.mel('pi',T,.4,1,.7);E(bT,vb=.58,va=.4);w.es((),('ko',),bT,0,.42,.5);w.dav({'basD':[0],'tramH':[(.5,.5),(1,.55)],'ucgen':[(1,.4)]},16,.36);w.ileri(16)
    w.mel('pi',A1,.55,0,st);w.mel('fl',A1,.45,0,.6,ust=1);E(bA);w.ileri(8)
    w.mel('ke',A2,.66,0,st);w.mel('tp',A2,.42,0,.55,ust=1);w.mel('fl',A2,.52,1,.6,ust=1);w.mel('pi',A2,.56,0,st);E(bA,vb=.62,va=.46);w.dav({'basD':[0],'tram':[(.5,.5),(1,.6)],'orkZ':[(0,.22)]},8,.4);w.ileri(8)
    for a_,c_ in(('pi','D5'),('pi','F#5'),('ke','D5'),('ke','F#4'),('pib','D3'),('pib','A3'),('kb','D2')):w.p.ek(a_,w.t,.9,nc(c_),.62)
    w.p.vur('vur',w.t,'basD',.4);w.p.vur('vur',w.t,'orkZ',.2)
    for a_ in('pi','pib','vur','kb'):w.p.insan(a_,.004)
    w.p.agirlas(w.t-1.6,w.t+.3,1.3);return w.p.cikti()
P['sultan_polka']=polka()
# --- 4. Sultan'ın Marşı, arp için (Donizetti, Parish-Alvars)
def arpmars():
    w=Bati(44,.56,4).kur([('ar','arp',-.15,.62),('arb','arp',.1,.5),('fl','flut',.35,.22),('yy','yayli',-.3,.2),('kl','klarnet',.3,.2),('pad','yaylid',.15,.085),('kb','kontrbasp',.2,.34),('vur','vur',0,.3)])
    p='C5+C6:.75 C5+C6:.25';b1='F5+F6:1.5 E6:.25 D6:.25 C6:.75 B5:.25 C6:.75 D6:.25'
    b2='C6:2 A5:.5 -:.25 A5+C6:.25 G5+Bb5:.75 F#5+A5:.25';b3='G5+Bb5:.75 F#5+A5:.25 G5+Bb5:1 -:.75 Bb5+D6:.25 A5+C6:.75 G#5+B5:.25';b4='A5+C6:.75 G#5+B5:.25 A5+C6:1 -:1 '+p
    b6='C6:2 A5:.5 -:.25 A5+F6:.25 G5+E6:.75 F5+D6:.25';b7='G5+G6:.75 E6:.25 E5+C6:1.75 G5+E6:.25 F5+D6:.75 D5+B5:.25';b8='E5+C6:.75 G5+E6:.25 E5+C6:.75 G5+E6:.25 E5+C6:1 '
    A=olc([b1,b2,b3,b4,b1,b6,b7,b8+p,b1,b2,b3,b4,b1,b6,b7,b8+'-:1'],4)
    F='F2 A3+C4+F4 A3+C4+F4 A3+C4+F4';F2='F2 A3+C4+F4/A3+C4+F4 A3+C4+F4 A3+C4+F4';Cc='C3 C3+G3+Bb3/C3+G3+Bb3 C3+G3+Bb3 C3+G3+Bb3'
    bA=[F,F2,Cc,F2,F,F2,'G2 G3+C4+E4 G3+C4+E4 G3+D4','C3 C3+G3+C4/C3+G3+C4 C3+G3+C4 -']*2
    con='C5+C6:1 C5:.75 C5:.25 C5:1 C5:1'
    B=olc([con,'Db5+Db6:2 C5+C6:.5 -:1.5',con,'B4+B5:2 C5+C6:.5 -:.5 '+p,b1,'C6:2 A5:.5 -:.25 D5+D6:.25 C5+C6:.75 B4+B5:.25','C5+C6:.75 F5+F6:.25 A5:1.75 C6:.25 Bb5:.75 G5:.25','F5:.75 C5+A5:.25 A4+F5:.75 C5+A5:.25 A4+F5:1 -:1'],4)
    bB=['C2 C3/C3 C3 C3','Db2 - C2 -','C2 C3/C3 C3 C3','B2 - C3 -',F,F2,'F2 A3+C4+F4/A3+C4+F4 A3+C4+F4 C3+C4','F2 F3 C3/A2 F2']
    t=w.t;w.mel('ar',['-:3 '+p],.6,0,1);w.t+=4*w.Q-.0
    E=lambda b,v=.5,a=.36:w.es(('arb',),('arb',),b,v,a,art=1)
    w.mel('ar',A,.62,0,1.1);E(bA)
    w.mel('fl',['-:4']*8+A[8:],.42,0,ust=1);w.es(('kb',),('pad',),['-']*8+bA[8:],.42,.55,.9);w.ileri(16)
    w.mel('ar',B,.68,0,1.1);E(bB,.58,.38);w.es(('kb',),(),bB,.5,0);w.dav({'ucgen':[(0,.5)]},8,.25);w.ileri(8)
    w.mel('ar',B,.6,0,1.1);w.mel('kl',B,.5,-1,ust=1);w.mel('yy',B,.5,0,ust=1);E(bB,.55,.36);w.es(('kb',),('pad',),bB,.5,.5,.9);w.ileri(8)
    p0=w.t-w.Q;w.mel('ar',['-:3 '+p],.6,0,1,t=w.t-4*w.Q)
    w.mel('ar',A[8:],.66,0,1.1);w.mel('yy',A[8:],.5,-1,ust=1);w.mel('fl',A[8:],.48,0,ust=1);E(bA[8:],.58,.4);w.es(('kb',),('pad',),bA[8:],.5,.6,.9);w.dav({'basD':[(0,.5)],'tramH':[(1,.4),(3,.4)]},8,.3);w.ileri(8)
    for i,c in enumerate(['F2','C3','F3','A3','C4','F4','A4','C5','F5','A5','C6','F6']):w.p.ek('ar',w.t-w.Q+i*.075,2.5,nc(c),.5+.015*i)
    for a in('ar','arb','kb'):w.p.insan(a,.006)
    w.p.agirlas(w.t-4,w.t-w.Q,1.4);return w.p.cikti()
P['sultan_arp']=arpmars()
# --- 5. Rossini, Sultan Abdülmecid Marşı
def rossini():
    w=Bati(55,.5,2).kur([('tp','trompet',-.25,.26),('kl','klarnet',-.35,.26),('fl','flut',.32,.3),('yy','yayli',-.12,.26),('ob','obua',.15,.2),('ko','kornod',.38,.12),('fg','fagot',.3,.26),('tb','tuba',.15,.42),('kb','kontrbasp',.05,.46),('pi','piyano',0,.3),('vur','vur',0,.42)])
    I=olc(['E5+G5+C6:1 E5+G5+C6:.75 E5+G5+C6:.25','E5+G5+C6:.75 G5:.25 A5:.25 B5:.25 C6:.25 D6:.25','G5+C6+E6:1 G5+C6+E6:.75 G5+C6+E6:.25','G5+C6+E6:.75 B5:.25 C6:.25 D6:.25 E6:.25 F6:.25','G6:1 A6:.75 F#6:.25','G6:1 F6:.75 D#6:.25','E6:1 D6:.75 G5:.25','C6:1 -:1'],2)
    cc='G3+C4+E4';bI=[f'C3+{cc} C3+{cc}',f'C3+{cc} -']*2+['C3+E4+G4 C3+Eb4+F#4','B2+D4+G4 A2+C4+F4','G2+G3+C4+E4 G2+G3+B3+F4',f'C3+{cc} -']
    A=olc(['E6:1.5 D6:.5','C6:.5 B5:.5 A5:.5 G#5:.5','A5:.5 B5:.5 C6:.5 D6:.5','C6:.5 B5:.5 A5:.5 -:.5','D6:1.5 C6:.5','B5:.5 A5:.5 G5:.5 F#5:.5','G5:.5 A5:.5 B5:.5 C6:.5','B5:.5 A5:.5 G5:.5 -:.5'],2)
    bA=['E2/G#3+B3 F#3+A3/G#3+B3','E3/A3+C4 G#3+B3/B3+D4','E3/C4+E4 G#3+B3/E4','A2/A3+C4 A3+C4/-','D3/F#3+A3 E3+G3/F#3+A3','D3/G3+B3 F#3+A3/A3+C4','D3/B3+D4 F#3+A3/D4','G2/G3+B3 G3+B3/-']
    K_=olc(['Ab4:1 D5:.5 F5:.5','G4:1 D5:.5 F5:.5','Ab4:1 D5:.5 F5:.5','G4:.25 F#4:.25 G4:.25 F#4:.25 G4:.5 -:.5','F4:1 B4:.5 D5:.5','E4:1 G4:.5 C5:.5','D4:1 F4:.5 G4:.5','C4:.5 -:1.5'],2)
    bK=['Ab2/F3+B3+D4 F3+B3+D4/F3+B3+D4','G2/F3+B3+D4 F3+B3+D4/F3+B3+D4','Ab2/F3+B3+D4 F3+B3+D4/F3+B3+D4','G2/F3+B3+D4 F3+B3+D4/-','F2/G3+B3 G3+B3/-','E2/G3+C4 G3+C4/-','D2/F3+G3+B3 F3+G3+B3/-','C3/E3+G3+C4 C3/E3+G3+C4']
    x='E5:.5 E5:.25 D5:.25 C5:.5 B4:.5';y='B4~A4:.5 G4:.5 G4:.5 G4:.5';z='B4~A4:.5 G4:.5 B4~A4:.5 G4:.5';q='F5:.5 F5:.25 E5:.25 D5:.5 B4:.5'
    T=olc([x,y,z,'C5:.5 E5:.5 G5:.5 G4:.5',x,y,z,'B4:.5 D5:.5 G5:.5 G4:.5',q,y,z,'B4:.5 D5:.5 G5:.5 G4:.5',q,y,'G5:.5 C#5:.5 D5:.5 F5:.5'],2);son=['E5:.5 D5:.5 C5:.5 G4:.5']
    c=f'C3/{cc} C3/{cc}';g='G2/G3+B3+D4+F4 G2/G3+B3+D4+F4';bT=[c]*7+[g]*8+[c]
    kos=olc(['C3:.5 D3:.5 E3:.5 F3:.5','F#3:.5 G3:.5 A3:.5 G3:.5','C4:.5 G3:.5 E3:.5 C3:.5','G2:.5 C3:.5 E3:.5 -:.5','C3:.5 D3:.5 E3:.5 F3:.5','F#3:.5 G3:.5 A3:.5 G3:.5','C4:.5 G3:.5 E3:.5 C3:.5','G2:.5 B2:.5 D3:.5 -:.5','G2:.5 A2:.5 B2:.5 C3:.5','C#3:.5 D3:.5 E3:.5 D3:.5','G3:.5 F3:.5 D3:.5 B2:.5','G2:.5 B2:.5 D3:.5 -:.5','G2:.5 A2:.5 B2:.5 C3:.5','C#3:.5 D3:.5 E3:.5 D3:.5','G3:.5 F3:.5 D3:.5 B2:.5'],2)
    r1='E5:.5 D5:.25 C5:.25 B4:.5 A4:.25 B4:.25';r2='C5:.5 B4:.25 C5:.25 D5:.5 C5:.25 D5:.25'
    Co=olc([r1,r2,r1,r2,'Eb5:1.25 C5:.25 A4:.25 F#4:.25','C5:1.25 A4:.25 F#4:.25 Eb4:.25','G5:.25 F#5:.25 G5:.25 F#5:.25 G5:.25 F#5:.25 G5:.25 F#5:.25','G5:.25 F#5:.25 G5:.25 F#5:.25 G5:.25 F5:.25 E5:.25 D5:.25','C5:.5 -:.75 G4:.25 C5:.25 E5:.25','G4+B4+D5+G5:2','G4+C5+E5:.5 -:.75 G4:.25 C5:.25 E5:.25','G4+B4+D5+G5:2','G4+C5:1 -:1','G4+C5:1 -:1','G4+C5:1 -:1'],2)
    bCo=['C3+G3+C4+E4 G#2+B3+D4+E4','A2+A3+C4+E4 B2+G3+D4+F4']*2+['A2+F#3+A3+C4+Eb4 F#3+A3+C4+Eb4/-','F#2+A3+C4+Eb4 A3+C4+Eb4/-','G2+C4+E4+G4 C4+E4+G4','G2+B3+D4+F4+G4 B3+D4+F4+G4','C3+C4+E4 -','G2+B3+D4+F4 G2+B3+D4+F4','C3+C4+E4 -','G2+B3+D4+F4 G2+B3+D4+F4']+['C3+G3+C4+E4 -']*3
    E=lambda b,vb=.52,va=.36,art=.5:w.es(('kb','tb'),('ko',),b,vb,va,art=art)
    E2=lambda b,vb=.5,va=.34:w.es(('kb','pi'),('pi',),b,vb,va,art=.5)
    mar={'basD':[0,1],'tram':[(.5,.6),(1.5,.6)]}
    for a,v,o in(('tp',.62,0),('kl',.58,0),('yy',.62,0),('fl',.5,0)):w.mel(a,I,v,o-(1 if a=='tp' else 0),.85)
    E(bI,.62,.46,.8);w.dav({'basD':[0,1],'tram':[1,(1.75,.6)],'orkZ':[(0,.4)]},4,.42);w.dav({'basD':[0],'tram':[(1,.6)]},3,.4,w.t+8*w.Q);w.ileri(8)
    w.mel('yy',A,.62,0,.75);w.mel('ob',A,.5,-1,.75);E2(bA);w.ileri(8)
    w.mel('kl',A,.6,-1,.75);w.mel('fl',A,.5,0,.7);w.mel('yy',A,.5,-1,.7);E2(bA);w.dav({'tramH':[(.5,.5),(1,.4),(1.5,.5)]},8,.35);w.ileri(8)
    w.mel('kl',K_,.58,0,.8);w.mel('fg',K_,.58,-1,.8);w.mel('ob',K_[:4]+['-:2']*4,.5,0,.8);E2(bK);w.dav({'ucgen':[0]},3,.3);w.ileri(8);
    w.mel('fl',['-:1.5 G4:.5'],.5,1,.7);w.es(('kb','pi'),('pi',),[c],.42,.3,art=.5);w.ileri(1)
    w.mel('fl',T+son,.58,1,.62);E2(bT,.42,.28);w.dav({'ucgen':[(0,.5)]},16,.25);w.ileri(16)
    w.mel('fl',T,.62,1,.66);w.mel('kl',T,.56,0,.66);w.mel('yy',T,.56,0,.66);w.mel('tp',T,.36,0,.55)
    w.mel('fg',kos,.62,0,.7);w.mel('tb',kos,.5,0,.6);w.mel('kb',kos,.6,0,.7);w.es((),('ko',),[b.replace('C3/','-/').replace('G2/','-/') for b in bT[:15]],0,.5,art=.5);w.dav(mar,15,.45);w.dav({'orkZ':[(0,.35)]},1,.5);w.ileri(15)
    for a,v,o in(('yy',.62,0),('fl',.55,1),('kl',.56,0),('tp',.5,0)):w.mel(a,Co,v,o,.8)
    E(bCo,.62,.46,.7);w.dav(mar,8,.45);w.dav({'basD':[0],'tram':[(1,.5),(1.5,.6)]},4,.45,w.t+16*w.Q);w.dav({'basD':[0],'tram':[0],'orkZ':[(0,.5)]},3,.5,w.t+24*w.Q);w.ileri(15)
    for a_ in('pi','kb','vur'):w.p.insan(a_,.004)
    w.p.agirlas(w.t-3,w.t,1.25);return w.p.cikti()
P['rossini_sultan']=rossini()
# ===================== OSMANLI MAKAM MÜZİĞİ =====================
def duz(o,L):
    for a in L:o.p.kanal(*a)
    return o
def seyfeddin():
    o=duz(Osm('beyati--pesrev--hafif----seyfettin_osmanoglu',101,-500,.86),[('kn','kanun',-.35,.34),('tb','tanbur',-.1,.5),('km','kemence',.3,.3),('ny','ney',.12,.34),('ud','ud',.35,.34),('pi','dem',0,.1),('vur','vur',0,.36)]);S=[b for a,b in o.d['S']]
    o.bolum(S[0],S[1],[('tb',-1,'tel',.62),('ny',0,'uf',.6)],'agir',.42)
    o.bolum(S[1],S[2],[('tb',-1,'tel',.58),('km',0,'uf',.6),('kn',0,'okt',.5),('ud',-1,'duz',.42)],'agir',.5)
    o.bolum(S[3],S[3]+(S[4]-S[3]),[('tb',-1,'tel',.56),('km',0,'duz',.56),('ny',0,'uf',.52),('kn',0,'okt',.5),('ud',-1,'duz',.42)],'agir',.55)
    o.dem('pi',305,.3,o.t,.4);return o.bitir(['ny','km'])
P['seyfeddin_beyati']=seyfeddin()
def dil1():
    o=duz(Osm('evcara--sazsemaisi--aksaksemai----dilhayat_kalfa',102,-500,.82),[('tb','tanbur',-.15,.52),('ny','ney',.15,.34),('km','kemence',.32,.28),('st','santur',-.38,.28),('vur','vur',0,.36)]);S=[b for a,b in o.d['S']]
    o.bolum(S[0],S[1],[('tb',-1,'tel',.64),('ny',0,'uf',.5)],'aksaksemai',.4)
    o.bolum(S[1],S[2],[('tb',-1,'tel',.58),('ny',0,'uf',.56),('st',0,'duz',.45)],'aksaksemai',.5)
    o.bolum(S[9],S[10],[('tb',-1,'tel',.56),('km',0,'duz',.6),('st',0,'duz',.4)],'yuruksemai',.5)
    o.bolum(S[10],S[11],[('tb',-1,'tel',.56),('km',0,'duz',.5),('ny',0,'uf',.55),('st',0,'okt',.42)],'aksaksemai',.55)
    return o.bitir(['ny','km'])
P['dilhayat_evcara']=dil1()
def dil2():
    o=duz(Osm('eski_sipihr--pesrev--muhammes----dilhayat_kalfa',103,-500,.85),[('tb','tanbur',-.1,.55),('cg','ceng',-.4,.4),('rb','rebap',.3,.28),('ny','ney',.15,.33),('vur','vur',0,.34)]);S=[b for a,b in o.d['S']]
    o.bolum(S[0],S[1],[('tb',-1,'tel',.64),('rb',-1,'uf',.5)],'agir',.4)
    o.bolum(S[1],o.d['T'],[('tb',-1,'tel',.58),('ny',0,'uf',.56),('cg',0,'duz',.42)],'agir',.5)
    o.bolum(S[1],o.d['T'],[('tb',-1,'tel',.56),('ny',0,'uf',.56),('rb',-1,'duz',.5),('cg',0,'okt',.46)],'agir',.55)
    return o.bitir(['ny','rb'])
P['dilhayat_sipihr']=dil2()
def reftar():
    o=duz(Osm('nigar--sazsemaisi--aksaksemai----tanburi_reftar_kalfa',104,-500,.95),[('tb','tanbur',-.12,.55),('ny','ney',.2,.33),('cg','ceng',-.4,.4),('rb','rebap',.34,.26),('vur','vur',0,.36)]);S=[b for a,b in o.d['S']];T=o.d['T']
    o.bolum(S[0],S[1],[('tb',-1,'tel',.66)],'aksaksemai',.34,('defD','defT','defT'))
    o.bolum(S[1],S[2],[('tb',-1,'tel',.58),('ny',0,'uf',.55)],'aksaksemai',.44)
    o.bolum(S[2],S[3],[('cg',0,'okt',.5),('rb',-1,'uf',.55)],'aksaksemai',.4,('defD','defT','defT'))
    o.bolum(S[3],S[4],[('tb',-1,'tel',.56),('cg',0,'duz',.42),('rb',-1,'duz',.5)],'aksaksemai',.48)
    o.bolum(S[6],S[7],[('tb',-1,'tel',.56),('ny',0,'uf',.56),('cg',0,'duz',.4)],'aksaksemai',.5)
    o.bolum(S[7],T,[('tb',-1,'tel',.58),('ny',0,'uf',.56),('cg',0,'okt',.44),('rb',-1,'duz',.5)],'aksaksemai',.55)
    return o.bitir(['ny','rb'])
P['reftar_nigar']=reftar()
def behram():
    o=duz(Osm('peykinesat--pesrev--yuruksemai_ii----nefiri_behram_aga',105,-500,.9),[('ny','ney',.18,.36),('ud','ud',-.15,.5),('cg','ceng',-.4,.42),('rb','rebap',.34,.27),('vur','vur',0,.38)]);S=[b for a,b in o.d['S']]
    o.bolum(S[0],S[1],[('ud',-1,'tel',.64)],'yuruksemai',.36,('defD','defT','defT'))
    o.bolum(S[1],S[2],[('ud',-1,'tel',.56),('ny',0,'uf',.58)],'yuruksemai',.44,('defD','defT','defT'))
    o.bolum(S[2],S[3],[('cg',0,'okt',.5),('rb',-1,'uf',.56)],'yuruksemai',.42,('kudD','kudT','kudK'))
    o.bolum(S[3],S[4],[('ud',-1,'tel',.54),('cg',0,'duz',.42),('rb',-1,'duz',.5),('ny',0,'uf',.54)],'yuruksemai',.5)
    o.bolum(S[6],S[7],[('ny',0,'uf',.6),('ud',-1,'kalin',.5)],'yuruksemai',.4,('defD','defT','defT'))
    o.bolum(S[7],o.d['T'],[('ud',-1,'tel',.58),('cg',0,'okt',.46),('rb',-1,'duz',.52),('ny',0,'uf',.58)],'yuruksemai',.56)
    return o.bitir(['ny','rb'])
P['behram_peykinesat']=behram()
def kan1():
    o=duz(Osm('acemtarab--pesrev--havi----kantemiroglu',106,-700,.8),[('tb','tanbur',-.12,.56),('ny','ney',.18,.34),('st','santur',-.38,.28),('rb','rebap',.34,.26),('vur','vur',0,.36)]);S=[b for a,b in o.d['S']]
    o.bolum(S[0],S[1],[('tb',-1,'tel',.64),('ny',0,'uf',.52)],'agir',.4)
    o.bolum(S[1],S[2],[('tb',-1,'tel',.58),('ny',0,'uf',.56),('st',0,'duz',.44),('rb',-1,'duz',.46)],'agir',.5)
    o.bolum(S[3],S[4],[('tb',-1,'tel',.56),('st',0,'okt',.46),('ny',0,'uf',.55),('rb',-1,'duz',.5)],'agir',.55)
    return o.bitir(['ny','rb'])
P['kantemir_acemtarab']=kan1()
def kan2():
    o=duz(Osm('rast--sazsemaisi--aksaksemai----kantemiroglu',107,-700,.92),[('tb','tanbur',-.15,.55),('ny','ney',.18,.34),('st','santur',-.38,.27),('rb','rebap',.34,.27),('vur','vur',0,.38)]);S=[b for a,b in o.d['S']]
    o.bolum(S[0],S[1],[('tb',-1,'tel',.64)],'aksaksemai',.36)
    o.bolum(S[1],S[2],[('tb',-1,'tel',.56),('ny',0,'uf',.58)],'aksaksemai',.44)
    o.bolum(S[3],S[4],[('rb',-1,'uf',.58),('st',0,'duz',.46)],'aksaksemai',.42)
    o.bolum(S[4],S[5],[('tb',-1,'tel',.56),('ny',0,'uf',.56),('st',0,'duz',.42)],'aksaksemai',.5)
    o.bolum(S[9],S[10],[('ny',0,'uf',.6),('tb',-1,'tel',.5)],'aksaksemai',.44)
    o.bolum(S[11],o.d['T'],[('tb',-1,'tel',.58),('ny',0,'uf',.56),('st',0,'okt',.44),('rb',-1,'duz',.5)],'aksaksemai',.56)
    return o.bitir(['ny','rb'])
P['kantemir_rast']=kan2()
def kara():
    # karabatak: az sesli ve kalabalık bölükler dalıp çıkar
    o=duz(Osm('segah--pesrev--sakil--karabatak--hizir_aga',108,-500,.92),[('tb','tanbur',-.15,.52),('ny','ney',.18,.34),('kn','kanun',-.38,.33),('km','kemence',.34,.27),('ud','ud',.25,.3),('vur','vur',0,.4)]);S=[b for a,b in o.d['S']]+[o.d['T']];O=o.d['O']
    for h in(0,1,3):
        for j in range(6):
            a,b=sure_of(O,h+j/6),sure_of(O,h+(j+1)/6);a=S[h] if j==0 else a;b=S[h+1] if j==5 else b
            if j%2==0:kat=[[('tb',-1,'tel',.64)],[('kn',0,'okt',.56)],[('ny',0,'uf',.62)],[('km',0,'uf',.62)]][(h+j//2)%4];v=.34
            else:kat=[('tb',-1,'tel',.56),('ny',0,'uf',.52),('kn',0,'duz',.46),('km',0,'duz',.48),('ud',-1,'duz',.44)];v=.56
            o.bolum(a,b,kat,'agir',v)
    return o.bitir(['ny','km'])
P['hizir_karabatak']=kara()
def osmandede():
    o=duz(Osm('beyati--sazsemaisi--aksaksemai----nayi_osman_dede',109,-500,.92),[('ny','ney',.1,.4),('tb','tanbur',-.2,.46),('rb','rebap',.34,.26),('dm','dem',0,.13),('vur','vur',0,.3)]);S=[b for a,b in o.d['S']];T=o.d['T']
    o.bolum(S[0],S[1],[('ny',0,'uf',.64)],'aksaksemai',.34,('benD','benT','kudK'))
    o.bolum(S[1],S[2],[('ny',0,'uf',.6),('tb',-1,'tel',.54)],'aksaksemai',.42,('benD','benT','kudK'))
    o.bolum(S[3],S[4],[('rb',-1,'uf',.58),('tb',-1,'tel',.52)],'aksaksemai',.42)
    o.bolum(S[6],S[7],[('ny',0,'uf',.62),('tb',-1,'kalin',.5)],'aksaksemai',.42,('benD','benT','kudK'))
    o.bolum(S[11],T,[('ny',0,'uf',.6),('tb',-1,'tel',.54),('rb',-1,'duz',.5)],'aksaksemai',.5)
    o.dem('dm',305,.3,o.t,.5);return o.bitir(['ny','rb'],dum='benD')
P['osman_dede_beyati']=osmandede()
def zurnazen():
    o=duz(Osm('ussak--pesrev--cenber----zurnazen_ibrahim_aga',110,-200,.88),[('zr','zurna',-.25,.2),('zr2','zurna',.3,.15),('br','boru',.1,.24),('kv','rebap',0,.12),('vur','vur',0,.62)]);S=[b for a,b in o.d['S']];T=o.d['T'];vk=('davD','nakT','nakT')
    t=o.t
    for i in range(8):o.p.vur('vur',t+i*.46,['davD','nakT','davT','nakT'][i%4],.5 if i%4 else .7)
    o.p.vur('vur',t,'mehZ',.3);o.t=t+8*.46
    def tut(a,b,k,v):o.bolum(a,b,k,'agir',v,vk)
    def zil(a):
        n=o.t
        x=a
        while x<n-.3:
            o.p.vur('vur',x,'mehZ',.34);o.p.vur('vur',x,'kos',.42);x+=.526*o.h*4
    for a,b,k,v in[(S[0],S[1],[('zr',0,'duz',.6)],.5),(S[1],S[2],[('zr',0,'duz',.56),('zr2',-1,'duz',.5),('br',-1,'kalin',.5)],.6),(S[2],S[3],[('zr',0,'uf',.58),('br',-1,'kalin',.46)],.55),(S[3],S[4],[('zr',0,'duz',.56),('zr2',-1,'duz',.5),('br',-1,'kalin',.54)],.62),(S[5],T,[('zr',0,'duz',.58),('zr2',-1,'duz',.54),('br',-1,'kalin',.56)],.66)]:
        x=o.t;tut(a,b,k,v);zil(x)
    return o.bitir(['zr','zr2','br'],dum='davD',uz=1.2)
P['zurnazen_ussak']=zurnazen()
def ufki():
    o=duz(Osm('rast--ilahi--evsat--ya_rabbi--ali_ufki',111,-500,.72),[('er','erkek',0,.27),('ny','ney',.25,.33),('tb','tanbur',-.25,.46),('dm','dem',0,.12),('vur','vur',0,.34)]);T=o.d['T'];O=o.d['O'];M=[sure_of(O,i) for i in range(int(O[-1][0])+1)]+[T];n=len(M)-1;y=M[max(1,n//2)]
    o.bolum(0,y,[('ny',0,'uf',.62),('tb',-1,'kalin',.5)],'evsat',.36,('benD','benT','kudK'))
    o.bolum(y,T,[('er',-1,'duz',.66),('tb',-1,'tel',.46)],'evsat',.42,('benD','benT','kudK'))
    o.bolum(y,T,[('er',-1,'duz',.64),('ny',0,'uf',.56),('tb',-1,'tel',.5)],'evsat',.48,('benD','benT','kudK'))
    o.dem('dm',296,.3,o.t,.5);return o.bitir(['er','ny'],dum='benD')
P['ufki_rast']=ufki()
def leyla():
    o=duz(Osm('hicazkar--sarki--aksak--nerdesin--leyla_saz',112,-500,.86),[('ke','keman',.3,.26),('ud','ud',-.2,.46),('kn','kanun',-.4,.33),('kd','kadin',.02,.24),('ny','ney',.18,.2),('vc','viyolonsel',.4,.16),('vur','vur',0,.34)]);N=o.d['N'];T=o.d['T'];O=o.d['O'];M=[sure_of(O,i) for i in range(int(round(O[-1][0]))+1)];n=len(M)-1;print('leyla ölçü',n)
    q=[0,M[8],M[24] if n>24 else M[n//2],T]
    o.bolum(q[0],q[1],[('ke',0,'duz',.6),('ud',-1,'tel',.54),('kn',0,'okt',.5)],'aksak',.44,('benD','defT','kudK'))
    b=M[min(n,40)] if n>40 else T
    o.bolum(q[1],q[2],[('kd',0,'duz',.64),('ud',-1,'tel',.48),('kn',0,'duz',.38)],'aksak',.4,('benD','defT','kudK'))
    o.bolum(q[2],b,[('kd',0,'duz',.64),('ke',0,'duz',.44),('ud',-1,'tel',.5),('kn',0,'okt',.42),('vc',-2,'kalin',.5)],'aksak',.46,('benD','defT','kudK'))
    if b<T:o.bolum(b,T,[('kd',0,'duz',.6),('ke',0,'duz',.5),('ny',0,'uf',.5),('ud',-1,'tel',.5),('kn',0,'okt',.45),('vc',-2,'kalin',.5)],'aksak',.5,('benD','defT','kudK'))
    return o.bitir(['kd','ke','ny'],dum='benD')
P['leyla_nerdesin']=leyla()
def sebuh():
    o=duz(Osm('hicazkar--sirto--nimsofyan----kemani_sebuh',113,-700,.98),[('ke','keman',-.2,.3),('kl','klarnet',.3,.22),('kn','kanun',-.4,.36),('ud','ud',.2,.46),('lv','lavta',.38,.34),('vur','vur',0,.42)]);S=[b for a,b in o.d['S']]+[o.d['T']];vk=('defD','defT','defT')
    R=[[('ke',0,'duz',.62),('ud',-1,'duz',.5)],[('ke',0,'duz',.56),('kn',0,'okt',.5),('ud',-1,'duz',.48),('lv',-1,'kalin',.46)],[('kl',0,'duz',.6),('ud',-1,'duz',.5),('lv',-1,'kalin',.46)],[('ke',0,'duz',.56),('kl',0,'duz',.44),('kn',0,'okt',.5),('ud',-1,'duz',.48)],[('kn',0,'okt',.62),('ud',-1,'kalin',.5),('lv',-1,'duz',.4)],[('ke',0,'duz',.6),('kl',0,'duz',.48),('kn',0,'okt',.52),('ud',-1,'duz',.5),('lv',-1,'kalin',.48)]]
    for i in range(6):o.bolum(S[i],S[i+1],R[i],'nimsofyan',.46+.03*(i%2),vk)
    return o.bitir(['ke','kl'],uz=.9,dum='defD',ag=1.6)
P['sebuh_sirto']=sebuh()
def cavus():
    o=duz(Osm('hisarbuselik--tavsanca--raksaksagi--dok_zulfunu--tanburi_mustafa_cavus',114,-500,.88),[('tb','tanbur',-.1,.52),('sn','santur',-.38,.28),('ke','kemence',.3,.28),('ny','nisfiye',.18,.26),('er','erkek',0,.2),('vur','vur',0,.42)]);T=o.d['T'];O=o.d['O'];n=int(round(O[-1][0]));M=[sure_of(O,i) for i in range(n)]+[T];print('çavuş ölçü',n);vk=('defD','defT','parZ');c=[0,n//5,2*n//5,3*n//5,4*n//5,n]
    K_=[[('tb',-1,'tel',.64),('sn',0,'duz',.42)],[('er',-1,'duz',.62),('tb',-1,'tel',.5)],[('ke',0,'duz',.58),('sn',0,'okt',.46),('tb',-1,'kalin',.48)],[('er',-1,'duz',.6),('ny',0,'uf',.5),('tb',-1,'tel',.5)],[('tb',-1,'tel',.56),('ke',0,'duz',.52),('ny',0,'uf',.5),('sn',0,'okt',.46),('er',-1,'duz',.48)]]
    for i in range(5):o.bolum(M[c[i]],M[c[i+1]],K_[i],'raksaksagi',.44+.03*(i%2),vk)
    return o.bitir(['ke','ny','er'],dum='defD')
P['cavus_tavsanca']=cavus()
# ===================== DÜNYA =====================
def cantiga():
    s=Parca(201)
    for a in[('vl','viel',-.3,.33),('bf','blok',.32,.3),('ps','psalter',-.4,.36),('lt','lavta',.25,.44),('kd','kadin',.05,.25),('ht','sapka',0,.11),('vur','vur',.1,.36)]:s.kanal(*a)
    NT={'C':4800+1200,'D':6200,'E':6400,'F':6500,'G':6700,'A':6900,'B':7100,'c':7200,'d':7400};NT['C']=6000
    def abc(x):
        L=[];t=0
        for m in re.finditer(r"([A-Ga-gz])(\d*)(/?)",x.replace('|','')):
            d=(int(m[2]) if m[2] else 1)*(.5 if m[3] else 1)
            if m[1]!='z':L.append((t,d,NT[m[1]]))
            t+=d
        return L,t
    Rf='zFF|FED F2G|A2 A2 AA|cBc d2 c/B/|A2 A2 AG|FED F2G|A2 A2 AG|FED EDC|D2 D2';St='cc|cBG A2B|c2 c2 cd|cBG A2B|G2 G2 cc|cBG A2B|c2 c2 cd|cBG A2B|G2 G2 AG';R2='FED F2G|A2 A2 AA|cBc d2 c/B/|A2 A2 AG|FED F2G|A2 A2 AG|FED EDC|D2 D2'
    e=.205
    def cal(L,t,ad,ok,v,art=.95,sus=0):
        for x,d,c in L:
            b=x%6
            if sus and d>=2 and s.r.random()<.5:s.ek(ad,t+x*e,.055,c+200+1200*ok,v*.6);s.ek(ad,t+x*e+.055,d*e*art-.055,c+1200*ok,v);continue
            if sus>1 and d>=2 and s.r.random()<.4:s.ek(ad,t+x*e,e*art,c+1200*ok,v);s.ek(ad,t+(x+1)*e,(d-1)*e*art,c+1200*ok,v*.75);continue
            s.ek(ad,t+x*e,d*e*art,c+1200*ok,v)
    def tef(t,n,v):
        for m in range(n):
            for k,h,g in((0,'tefD',1),(2,'tefT',.5),(3,'tefD',.65),(4,'tefT',.45),(5,'tefT',.6)):s.vur('vur',t+(m*6+k)*e,h,v*g)
    a,na=abc(Rf);b,nb=abc(St);c,nc_=abc(R2)
    t=.3;s.ek('ht',t,6*e*3+.2,5000,.5);s.ek('ht',t,6*e*3+.2,5700,.45);t+=6*e*1
    for ad,f in((('ps','lt'),0),):pass
    T0=t
    # 1: yalnız viyel; 2: blok flüt; 3: birlikte
    cal(a,t,'vl',0,.62,.97,1);tef(t+3*e+12*e,7,.34);t+=na*e;cal(b,t,'bf',1,.55,.9,1);cal(b,t,'lt',-1,.46,1);tef(t+2*e,8,.4);t+=nb*e;cal(c,t,'vl',0,.58,.97,1);cal(c,t,'lt',0,.44);cal(c,t,'ps',0,.42,1,2);tef(t,8,.44);t+=nc_*e-2*e
    a2=[x for x in a if 1];cal(a2[2:] if 0 else a,t-e*0,'ps',0,.55,1,2);cal(a,t,'lt',-1,.44);tef(t+3*e,8,.36);t+=na*e;cal(b,t,'kd',0,.62,.98);cal(b,t,'lt',0,.42,1,2);tef(t+2*e,8,.4);t+=nb*e;cal(c,t,'kd',0,.62,.98);cal(c,t,'vl',0,.44,.97,1);cal(c,t,'ps',0,.38,1,2);tef(t,8,.46);t+=nc_*e-2*e
    cal(a,t,'vl',0,.56,.97,1);cal(a,t,'bf',1,.5,.9,1);cal(a,t,'kd',0,.5,.98);cal(a,t,'ps',0,.42,1,2);cal(a,t,'lt',-1,.5);tef(t+3*e,8,.52);t+=na*e
    x=T0
    while x<t-.5:
        d=min(6*e*4,t-x);s.ek('ht',x,d,5000,.5);s.ek('ht',x,d,5700,.42);x+=d
    for ad in('vl','bf','kd'):
        n=max(s.b[ad],key=lambda n:n[0]);
        if n[0]>t-3:n[1]+=.9
    s.vur('vur',t+.05,'tefD',.4)
    for ad in('ps','lt','vur'):s.insan(ad,.006)
    s.agirlas(t-2.5,t,1.5);return s.cikti()
P['cantiga_166']=cantiga()
def hilde():
    s=Parca(202)
    for a in[('kd','kadin',-.12,.33),('kd2','kadin',.3,.17),('dm','dem',0,.11),('og','portatif',.2,.1),('ar','psalter',-.4,.2)]:s.kanal(*a)
    g=open(G+'hildegard-symphonia/o-virtus-sapientie/o-virtus-sapientie.gabc').read().split('%%')[1]
    dz=[0,2,4,5,7,9,11]
    def per(l):# c3: üçüncü çizgi (h) Do5
        i='abcdefghijklm'.index(l)-'abcdefghijklm'.index('h');o,r=divmod(i,7);return 7200+1200*o+100*dz[r]
    t=.8;cm=[];son=None
    for w,nn in re.findall(r'([^()]*)\(([^)]*)\)',g):
        if nn.startswith('c3'):continue
        L=[per(x.lower()) for x in re.findall(r'[a-mA-M]',re.sub(r'[wvxy~!<>-]','',nn))]
        bit=bool(re.search(r'[,.:]',w))
        for i,p in enumerate(L):
            d=.46 if len(L)==1 else .33
            if i==len(L)-1:d=.62 if len(L)>2 else d+.08
            if i==0 and len(L)>4:d=.5
            if bit and i==len(L)-1:d=1.15
            s_=.62+.06*math.sin(t*.35)+(.05 if i==0 else 0)
            cm.append((t,d,p-500,s_));t+=d
        if bit:t+=.55
    for i,(a,d,p,v) in enumerate(cm):
        s.ek('kd',a,d,p,v)
        if a>cm[-1][0]*.33:s.ek('kd2',a,d,p,v*(.9 if a<cm[-1][0]*.66 else 1))
    b=5900# karar: Mi, beş ses aşağı Si
    x=.3
    while x<t:
        d=min(7,t+.6-x);s.ek('dm',x,d,b-1200,.5)
        if x>t*.3:s.ek('dm',x,d,b-500,.36)
        x+=d
    # org yalnız cümle sonlarında ses tutar, psalteryum girişte ve aralarda karar sesini verir
    for i in range(1,len(cm)):
        if cm[i][0]-(cm[i-1][0]+cm[i-1][1])>.4:
            s.ek('og',cm[i-1][0]-.3,1.5,cm[i-1][2]-1200,.45)
            for j,c in enumerate((b-1200,b-500,b)):s.ek('ar',cm[i-1][0]+cm[i-1][1]*.5+j*.16,2,c,.4)
    for j,c in enumerate((b-1200,b-500,b,b+700)):s.ek('ar',.15+j*.17,2,c,.42)
    n=s.b['kd'][-1];n[1]+=.8;s.b['kd2'][-1][1]+=.8;s.agirlas(t-5,t,1.25);return s.cikti(1,3)
P['hildegard_virtus']=hilde()
def dunhuang():
    s=Parca(203)
    for a in[('pp','pipa',-.12,.56),('kh','konghou',-.4,.4),('xi','xiao',.2,.34),('sh','sho',.35,.1),('rb','rebap',.32,.2),('vur','vur',0,.34)]:s.kanal(*a)
    TN=[nc(x)+500 for x in('A2','C3','E3','A3')];FR=[0,200,300,400,500]
    R=[l.split(':',1)[1] for l in open(G+'dunhuang-notation/data/p3808_rows.txt') if l.startswith('T13 ')]
    def oku(x):
        N=[]
        for k in re.findall(r'\[[^\]]*\]\??|\{[^}]*\}|\S+',x):
            if k[0]=='{' or k in'()':continue
            if k=='T':N[-1]['T']+=1;continue
            if k=='o':N[-1]['o']=1;continue
            if k=='.':N[-1]['n']=1;continue
            if k=='R':N.append({**N[-1],'n':0,'o':0,'T':0});continue
            z=k[k.index(']')+1:] if k[0]=='[' else k;sg=re.findall(r'\d\d',k)
            N.append({'s':[TN[int(a[0])-1]+FR[int(a[1])] for a in sg],'n':'.' in z,'o':'o' in z,'T':0,'k':k[0]=='s'})
        # noktalı im önceki imle bir vuruşu paylaşır, T bir vuruş uzatır
        z=[];c=-1
        for i,n in enumerate(N):
            if not(n['n'] and i):c+=1
            z.append((i,c))
            for _ in range(n['T']):c+=1;z.append((i,c))
        sy={}
        for i,k in z:sy[k]=sy.get(k,0)+1
        for n in N:n['d']=0
        for i,k in z:N[i]['d']+=1/sy[k]
        return N
    al=' '.join(R);bas,ara=al.split('{1.}');bir,ik=ara.split('{2.}');ik=ik
    B=.66;t=.4
    for i,c in enumerate((nc('C3')+500,nc('G3')+500,nc('C4')+500)):s.ek('pp',t+i*.12,1.5,c,.5)
    t+=B*2
    def cal(N,t,kat,v,ok):
        bt=0
        for n in N:
            x=t+bt*B;d=n['d']*B
            for ad,us,g in kat:
                if us=='tel':
                    for j,c in enumerate(n['s']):s.ek(ad,x+j*.045,d,c+ok.get(ad,0),g*(1.06 if n['o'] else 1)*(.8 if n['k'] else 1))
                    if d>B*1.4 or (n['o'] and d>=B*.9 and s.r.random()<.45):
                        m=int(d/.085)
                        for j in range(3,m-1):s.ek(ad,x+j*.085,.085,n['s'][-1]+ok.get(ad,0),g*(.3+.28*math.sin(math.pi*j/m)))
                elif us=='uf':
                    c=n['s'][-1]+ok.get(ad,0)
                    if n['o'] and d>.4:s.ek(ad,x,.07,c-200,g*.6);s.ek(ad,x+.07,d-.07,c,g)
                    else:s.ek(ad,x,d,c,g)
                elif us=='seyrek':
                    if n['o'] or d>=B:s.ek(ad,x,max(d,B),n['s'][-1]+ok.get(ad,0),g)
            if n['o']:s.vur('vur',x,'tahta',v*.9);s.vur('vur',x,'taiko',v*.5)
            elif round(bt*2)%4==2 and abs(bt-round(bt))<.01:s.vur('vur',x,'kakko',v*.4)
            bt+=n['d']
        return t+bt*B
    N1,N2,N3=oku(bas),oku(bir),oku(ik);ok={'xi':1200,'kh':1200,'rb':0,'pp':0}
    t=cal(N1,t,[('pp','tel',.66)],.34,ok);t=cal(N2,t,[('pp','tel',.64),('xi','uf',.5)],.36,ok)
    a=t;t=cal(N1,t,[('pp','tel',.58),('xi','uf',.58),('kh','seyrek',.4)],.42,ok);t=cal(N3,t,[('pp','tel',.6),('xi','uf',.56),('kh','seyrek',.42),('rb','uf',.44)],.46,ok)
    x=a
    while x<t-1:
        d=min(8*B,t-x);[s.ek('sh',x,d,nc(c)+500,.42) for c in('G4','C5','D5')];x+=d
    for ad in('xi','rb'):s.b[ad][-1][1]+=1.2
    for ad in('pp','kh','vur'):s.insan(ad,.007)
    s.agirlas(t-4,t,1.5);return s.cikti(1,2.8)
P['dunhuang_ay']=dunhuang()
def sukosi():
    s=Parca(204)
    for a in[('hc','hichiriki',-.2,.25),('ry','ryuteki',.25,.22),('sh','sho',.1,.14),('kt','koto',-.4,.38),('bw','pipa',.38,.34),('vur','vur',0,.5)]:s.kanal(*a)
    HP={'舌':6700,'五':6900,'工':7100,'凢':7200,'六':7400,'四':7600,'一':7800,'丄':7900,'丅':8100}
    x=open(glob.glob(G+'GagakuXML/g06Hichiriki/*/g06_06_08.xml')[0]).read();x=x[x.index('<body>'):]
    C=[]
    for c in re.findall(r'<cell.*?</cell>',x,re.S):
        h=re.search(r'<hyoshi type="(\w+)"',c);f=re.search(r'<fuji type="(\w+)"[^>]*label="(.)"',c);g=re.search(r'<shoga type="(\w+)"[^>]*label="(.)"',c)
        C.append({'h':h and h[1],'f':f and f[2],'fk':f and f[1],'k':g and g[1]=='small','n':bool(g) and g[2] in'．.','tt':'<tataku' in c})
    print('şukoşi göze',len(C),'vuruş',sum(1 for c in C if c['h']),'büyük',sum(1 for c in C if c['h']=='large'),sorted({c['f'] for c in C if c['f']}))
    G_=[];
    for c in C:
        if c['h']:G_.append([])
        if G_:G_[-1].append(c)
    B=1.06;N=[];t=0
    for g in G_:
        w=[0 if c['n'] else .5 if c['k'] else 1 for c in g];T=sum(w) or 1;x_=t
        for c,q in zip(g,w):
            d=q/T*B
            if c['f']:N.append([x_,d,HP[c['f']],c['tt'],g[0]['h']])
            elif N:
                if c['tt']:N.append([x_,d,N[-1][2],1,0])
                else:N[-1][1]+=d
            x_+=d
        t+=B
    U=t;k=-700;t0=.6
    def cal(t,kat,pv):
        for a,d,p,tt,h in N:
            for ad,ok,v in kat:
                q=p+k+1200*ok
                if tt and d>.25:s.ek(ad,t+a,.09,q-200,v*.75);s.ek(ad,t+a+.09,d-.09,q,v)
                else:s.ek(ad,t+a,d,q,v)
        m=0
        for i,g in enumerate(G_):
            x=t+i*B
            b=g[0]['h']=='large'
            if b:s.vur('vur',x,'taiko',pv*1.0)
            elif i%4==0:s.vur('vur',x,'taiko',pv*.4)
            if i%2==0:s.vur('vur',x+B/2,'soko',pv*.34)
            s.vur('vur',x,'kakko',pv*.42)
            if i%4==3:
                y=0;z=.24
                for j in range(6):s.vur('vur',x+B*.15+y,'kakko',pv*(.2+.03*j));y+=z;z*=.72
            c=[n for n in N if n[0]<=i*B+.01][-1][2]+k
            if i%2==0 and 'kt' in s.yer and pv>.35:
                for j,q in enumerate((c-2400,c-1200)):s.ek('kt',x+j*.06,B*2,q,.5)
                s.ek('kt',x+B,B,c-1200,.36);s.ek('kt',x+B*1.5,B*.5,c,.34)
            if b or i%4==0:
                for j,q in enumerate((c-2400,c-1700,c-1200,c)):s.ek('bw',x-.02+j*.055,B*2,q,.42+.04*j)
    # giriş: ryuteki tek başına başlar, sonra bütün takım
    sho=[6900,7100,7400,7600,7900]
    cal(t0,[('ry',1,.56)],.34);half=U
    cal(t0+U,[('hc',0,.6),('ry',1,.5)],.46)
    x=t0+U*.5
    i=0
    while x<t0+2*U:
        d=min(B*4,t0+2*U-x+.5)
        for c in(sho if i%2==0 else [6700+200,7100,7400,7600,8100]):s.ek('sh',x,d,c+k+1200,.42)
        x+=B*4;i+=1
    T=t0+2*U
    for ad in('hc','ry'):s.b[ad][-1][1]+=1
    for j,q in enumerate((5500,6200,6700)):s.ek('bw',T+.3+j*.14,2,q+k+700,.45)
    s.insan('kt',.006);s.insan('bw',.006);s.agirlas(T-6,T,1.3);return s.cikti(1,3)
P['sukosi']=sukosi()
if __name__=='__main__':
    for k,p in P.items():
        duzeyle(k,p)
        for b in p['b']:b['g']=round(b['g'],3)
    yol=sys.argv[1] if len(sys.argv)>1 else '/home/claude/w/nota_site/nota.json'
    json.dump(P,open(yol,'w'),separators=(',',':'),ensure_ascii=False)
    print(len(P),'parça',os.path.getsize(yol)//1024,'KB');[print(k,p['s'],'sn',sum(len(b['o'])//4 for b in p['b']),'ses',[b['c'] for b in p['b']]) for k,p in P.items()]
