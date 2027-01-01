# lokanta düzenlemeleri: yemek/<ad>.json. Yerli: SymbTr ezgileri; yabancı: Mutopia notalarının MIDI çıktısı
import sys,os,re,json,math,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from arac import *
import mido
CK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'yemek');os.makedirs(CK,exist_ok=True)
MID='/tmp/nota/mid2/'
def yaz(k,p):duzeyle(k,p);json.dump(p,open(f'{CK}/{k}.json','w'),separators=(',',':'))
# ================= YERLİ =================
GRP={9:[2,2,2,3],10:[3,2,2,3],7:[3,2,2],5:[2,3],6:[3,3],8:[4,4],4:[2,2],12:[3,3,3,3],3:[3],2:[2],16:[4,4,4,4]}
def yerli(k,f,mel,hiz=1,kay=-500,uz=150,grp=None,no=1,bas=True,ted=None):
    d=symb(f);p=Parca(no);h=hiz;N=d['N'];O=d['O'];T=d['T'];ker=N[-1][2]
    KN=[('pi','piyano',0,.34),('gt','gitar',0,.44),('kb','kontrbasp',0,.42),('ud','ud',0,.44),('kn','kanun',0,.32),('ny','ney',0,.33),('ke','keman',0,.25),('kl','klarnet',0,.22),('vc','viyolonsel',0,.24),('pd','yaylid',0,.07),('vur','vur',0,.24)]
    for a in KN:p.kanal(*a)
    # bitiş: süre uzunsa karar sesinde biten ilk ölçü sonunda durulur
    son=T
    if T*h>uz+15:
        ad=[i for i in range(4,int(O[-1][0])+1) if uz*.62<sure_of(O,i)*h<uz+12]
        iyi=[]
        for i in ad:
            t=sure_of(O,i);on=[n for n in N if n[0]<t-1e-3]
            if on and abs(on[-1][2]-ker)<=1:iyi.append(t)
        if iyi:son=iyi[-1]
        else:
            z=[n[0]+n[1] for n in N if abs(n[2]-ker)<=1 and n[1]>.55 and uz*.55<n[0]*h<uz+10]
            if z:son=z[-1]
    N=[n for n in N if n[0]<son-1e-3]
    # armoni: ölçü bölükleri için kök ve beşli (üçlü yalnız makamın kendi sesiyse)
    pc=lambda c:c%1200
    dz=sorted({round(pc(K(n[2]))) for n in d['N']});yak=lambda c,e=22:[x for x in dz if min(abs(x-c)%1200,1200-abs(x-c)%1200)<=e]
    kr=pc(K(ker));A_=[]
    for q,b in((0,1.25),(500,1.0),(700,1.0),(1000,.82),(300,.72),(800,.7),(200,.6)):
        r=(kr+q)%1200
        if q==0 or yak(r,26):A_.append((yak(r,26)[0] if yak(r,26) else r,b))
    G=[];m0=int(O[0][0]);M=int(O[-1][0])+1
    for m in range(m0,M):
        u=[x for x in d['U'] if x[0]<=m+.01][-1];py,pd_=u[1],u[2];n=py*8//pd_ if pd_<16 else py
        kac=1
        if n>12:
            kac=max(1,round(n/8));n8=n/kac
            if n8!=int(n8):kac=1;n8=n
            n=int(n8)
        gr=(grp or GRP.get(n)) or [n]
        if sum(gr)!=n:gr=[n]
        for j in range(kac):
            a0=m+j/kac;x=0
            for g in gr:G.append((a0+x/n/kac,a0+(x+g)/n/kac,g,x==0,1/n/kac));x+=g
    G=[g for g in G if g[0]<O[-1][0]-1e-6 and sure_of(O,g[0])<son-.02]
    # iki bölük bir armoni
    H_=[];i=0;once=None
    while i<len(G):
        j=i+1
        while j<len(G) and not G[j][3] and len(G)-j>0 and (j-i)<2:j+=1
        a,b=sure_of(O,G[i][0]),min(son,sure_of(O,G[j-1][1]));w=[]
        for r,bi in A_:
            s=0
            for n in N:
                o=min(b,n[0]+n[1])-max(a,n[0])
                if o>0:
                    x=pc(K(n[2])-r);s+=o*(1.15 if x<25 or x>1175 else 1 if abs(x-700)<25 else .8 if 270<x<420 else .18 if abs(x-1000)<30 else -.25)*(1.3 if n[0]<a+.05 else 1)
            w.append((s*(bi if s>0 else 1)+(.06 if r==once else 0),r))
        once=max(w)[1]
        if j>=len(G):once=A_[0][0]
        H_+=[once]*(j-i);i=j
    t0=.3
    def akor(r,bas=4300):# kök, beşli, sekizli, üçlü
        y=bas-bas%1200+r
        while y<bas-500:y+=1200
        while y>bas+700:y-=1200
        u=[x for x in dz if 280<=(x-r)%1200<=420 and (abs((x-r)%1200-300)<32 or abs((x-r)%1200-400)<32)]
        return y+kay%1200*0,(u[0]-r)%1200 if u else None
    for gi,((a,b,g,ol,br),r) in enumerate(zip(G,H_)):
        x=t0+sure_of(O,a)*h;L=(min(son,sure_of(O,b))-sure_of(O,a))*h;r2=(r+kay)%1200
        ko=r2+4800
        while ko>5350:ko-=1200
        while ko<4150:ko+=1200
        uc=[z for z in dz if 268<=(z-r)%1200<=432 and min(abs((z-r)%1200-300),abs((z-r)%1200-400))<32];uc=(uc[0]-r)%1200 if uc else None
        vg=1 if ol else .86
        if bas:
            kb=ko-1200 if ko>4700 else ko
            if kb<2850:kb+=1200
            p.ek('kb',x,L*.92,kb,.62*vg)
        sesler=[ko,ko+700,ko+1200]+([ko+1200+uc] if uc else [ko+1900])+[ko+1200,ko+700]
        u=L/g;ad=max(1,round(.16/u)) if u<.16 else 1;k_=0
        for q in range(0,g,ad):
            p.ek('gt',x+q*u,min(L-q*u+.25,1.6),sesler[k_%len(sesler)],(.5 if q==0 else .34)*vg);k_+=1
            if u>.5 and k_<8:p.ek('gt',x+(q+.5)*u,.6,sesler[k_%len(sesler)],.28);k_+=1
        if ol:p.vur('vur',x,'benD',.34)
        else:p.vur('vur',x,'benT',.16)
        if g>=3 and L>.7:p.vur('vur',x+(g-1)*u,'kudK',.13)
    # ezgi bölümleri
    tm=[sure_of(O,i) for i in range(m0,M)]+[son];tm=[t for t in tm if t<=son+.01];nb=len(mel);sin=[0]+[min(tm,key=lambda t:abs(t-son*i/nb)) for i in range(1,nb)]+[son]
    US={'pi':('okt',0),'gt':('tel',0),'ud':('tel',-1),'kn':('okt',0),'ny':('uf',0),'ke':('duz',0),'kl':('duz',0),'vc':('duz',-1)}
    o=Osm.__new__(Osm);o.d={**d,'N':N};o.p=p;o.kay=kay;o.h=h;o.t=t0;o.diz=sorted({n[2] for n in N})
    for i,M_ in enumerate(mel):
        kat=[]
        for j,z in enumerate(M_.split('+')):
            us,ok=US[z];kat.append((z,ok,us,(.62 if j==0 else .46)))
        o.bolum(sin[i],sin[i+1],kat)
        if i and len(M_.split('+'))>1:
            for (a,b,g,ol,br),r in zip(G,H_):
                s=sure_of(O,a)
                if sin[i]-.01<=s<sin[i+1]-.02 and ol:
                    L=.0
                    e=min([sure_of(O,q[0]) for q in G if q[3] and q[0]>a+1e-6]+[sin[i+1]]);r2=(r+kay)%1200+4800
                    for c in(r2,r2+700):p.ek('pd',t0+s*h,(e-s)*h,c,.5)
    Tn=t0+son*h
    for ad in('pi','ud','kn','ny','ke','kl','vc'):
        L=p.b[ad]
        if L:
            n=max(L,key=lambda n:n[0])
            if n[0]>Tn-4:n[1]+=.8
    k0=(kr+kay)%1200+3600;k0+=1200 if k0<4150 else 0
    for i,c in enumerate((k0,k0+700,k0+1200,k0+1900)):p.ek('gt',Tn+.12+i*.09,1.8,c,.38)
    p.ek('kb',Tn+.12,1.6,k0-(1200 if k0>4300 else 0),.5)
    for ad in('pi','gt','kb','ud','kn','vur'):p.insan(ad,.007,.06)
    p.agirlas(Tn-2.2,Tn,1.3);yaz(k,p.cikti(1,2.4));return p
Y=[('uskudar','nihavent--turku--nimsofyan--uskudara_gider--',['pi','ke+pi','kl','ke+kn'],.8,-700),
('fikrimden','buselik--turku--semai--fikrimden_geceler--',['gt+ny','ke+pi'],.9,-500),
('sari_gelin','huseyni--turku--curcuna--sari_gelin--erzurum',['ny','ke+ud'],.95,-500),
('gesi','beyati--turku--nimsofyan--gesi_baglarinda--kayseri',['ud','ny+ud','ke+kn'],.95,-500),
('drama','ussak--turku--turkaksagi--drama_koprusu--',['kl','ud+ny','ke+kn'],1,-500),
('mayadag','hicaz--turku--turkaksagi--mayadagdan_kalkan--',['ud','kl+ud','ke+kn'],.95,-500),
('indim_havuz','huzzam--turku--sofyan--indim_havuz--istanbul',['kn','ny+ud','ke+kn'],.95,-700),
('feslegen','isfahan--turku--aksak--feslegen_ektim--tanburi_mustafa_cavus',['ud+kn','ny','ke+ud'],.95,-500),
('yemenim','mahur--turku--sofyan--yemenimde_hare_var--',['pi','ke+pi','ny+kn'],.95,-900),
('niksar','mahur--turku--sofyan--niksarin_fidanlari--tokat',['ud','ny+gt','ke+ud'],.95,-900),
('elif','kurdi--turku--agiraksak--elif_dedim--kutahya',['ny','vc+ud'],.95,-500),
('carsamba','hicaz--turku--turkaksagi--carsambayi_sel--',['ud','ny+kn','ke+ud'],.95,-500),
('cokertme','muhayyerkurdi--turku--sofyan--cokertmeden_ciktim_da--',['ud','ke+ud','ny+kn'],.95,-900),
('harmandali','hicaz--zeybek--agiraksak--harmandali--ege',['kl','ud+ny'],.95,-500),
('kordon','rast--zeybek--agiraksak--kordon_zeybegi--',['ud','ke+kn'],.95,-500),
('cemil_zeybek','nikriz--zeybek--aksak--1--tanburi_cemil_bey',['ud','ny+ud','ke+kn'],.9,-500),
('cemil_sirto','nikriz--sirto--nimsofyan----tanburi_cemil_bey',['kn','ke+ud'],1.1,-700),
('cemil_longa','nikriz--longa--nimsofyan----tanburi_cemil_bey',['kn+ud','kl','ke+kn'],1.12,-700),
('sehnaz_longa','sehnaz--longa--sofyan----santuri_ethem_efendi',['kn','ke+ud','kl+kn'],1.1,-900),
('sebuh_longa','kurdilihicazkar--longa--nimsofyan----kemani_sebuh',['ke','kn+ud','ke+kn'],1.1,-700),
('cecen','huseyni--oyunhavasi--nimsofyan--cecen_kizi--tanburi_cemil_bey',['ud','kn+ny'],1.1,-700),
('gulnihal','rast--sarki--semai--yine_bir_gulnihal--dede_efendi',['pi','ke+pi','ny+kn'],.95,-500),
('vucud','nihavent--sarki--yuruksemai_ii--vucud_ikliminin--haci_arif_bey',['ny','ke+pi'],.95,-500),
('gamzede','ussak--sarki--sofyan--gamzedeyim_deva--tatyos_efendi',['kl','ud+ke','ny+kn'],.95,-500),
('mani','hicazkar--sarki--kapali_curcuna--mani_oluyor--tatyos_efendi',['ud','ke+kn'],.95,-500),
('ferahfeza','ferahfeza--sazsemaisi--aksaksemai----tanburi_cemil_bey',['ny+ud','vc+kn','ke+ud'],.9,-700),
('acemkurdi','acemkurdi--sazsemaisi--aksaksemai----muallim_ismail_hakki_bey',['kn','ny+ud','ke+kn'],.9,-900),
('bin_gul','nihavent--sarki--senginsemai--bin_gul--lemi_atli',['vc+pi','ke+pi'],.95,-500)]
# ================= YABANCI =================
def oku(f,bpm=None):
    m=mido.MidiFile(MID+f+'.midi');tp=m.ticks_per_beat;S=[];bp=None
    for t in m.tracks:
        x=0;ac={};L=[]
        for e in t:
            x+=e.time
            if e.type=='set_tempo' and bp is None:bp=mido.tempo2bpm(e.tempo)
            if e.type=='note_on' and e.velocity:ac.setdefault(e.note,[]).append((x,e.velocity))
            elif e.type in('note_off','note_on') and ac.get(e.note):a,v=ac[e.note].pop(0);L.append([a/tp,(x-a)/tp,e.note*100,v/127])
        if L:S.append(sorted(L))
    return S,60/(bpm or bp)
def ust(L):# parçanın en üst çizgisi
    R=[];
    for n in L:
        if R and n[0]-R[-1][0]<.03:
            if n[2]>R[-1][2]:R[-1]=n
            continue
        R.append(n)
    T=[]
    for n in R:# üstte uzun ses sürerken alttan gelen dolgu sesler ezgi sayılmaz
        if T and n[0]<T[-1][0]+T[-1][1]-.06 and n[2]<T[-1][2]-200:continue
        if T:T[-1]=[T[-1][0],min(T[-1][1],n[0]-T[-1][0]),*T[-1][2:]]
        T.append(list(n))
    return [n for n in T if n[1]>.04]
def yabanci(k,f,duz,bpm=None,ped=0,tek=1,ob=0,no=1,ola=1.0,dur=None,vis=1,ag=4,dal=.03,ac=None):
    """duz(p,izler,ekle): kanallara dağıtır. ped: vuruş olarak pedal. tek: kaç kez çalınır"""
    S,q=oku(f,bpm);p=Parca(no)
    for a in[('pi','piyano',0,.46),('gt','gitar',0,.56),('ar','arp',0,.42),('kb','kontrbasp',0,.42),('ke','keman',0,.23),('vc','viyolonsel',0,.26),('fl','flut',0,.28),('kl','klarnet',0,.23),('yy','yayli',0,.16),('pd','yaylid',0,.07),('vur','vur',0,.24)]:p.kanal(*a)
    if dur:S=[[n for n in L if n[0]<dur-1e-3] for L in S]
    B=max(n[0]+n[1] for L in S for n in L)
    def sure(b):return b*q+dal*q*math.sin(b*.39)+dal*.6*q*math.sin(b*1.57+1)# çok hafif tempo esnemesi
    for tur in range(tek):
        t0=.3+tur*(sure(B)+.35)
        def ekle(ad,L,v=.5,ok=0,pe=0,ar=1,mono=0):
            for n in L:
                a,d,c,w=n
                if pe:
                    e=(math.floor(a/pe+1e-6)+1)*pe;d=max(d,min(e-a,d+pe))
                x=t0+sure(a);y=t0+sure(a+d*ar);vv=v*(1+.1*(abs(a/ (ob or 1)-round(a/(ob or 1)))<.02)+.07*math.sin(a*.196))*(.75+.5*w*.7)
                p.ek(ad,x,max(.05,y-x),c+1200*ok,vv)
        duz(S,ekle,tur,p)
    T=p.son()
    for ad in('pi','gt','ar','kb','vur'):p.insan(ad,.006,.05)
    p.agirlas(T-ag,T,1.35);yaz(k,p.cikti(1,2.2));return p
def bas(L,lim=5300,ara=.9):# en pes sesler, kontrbas için
    R=[]
    for n in L:
        if n[2]<lim and(not R or n[0]-R[-1][0]>=ara) and n[2]<=min([m[2] for m in L if abs(m[0]-n[0])<.03]):R.append(n)
    return [[a,max(d,.8),c-1200 if c>=4600 else c,w] for a,d,c,w in R]
def zem(L,adim,ekle,v=.5,lo=4800,hi=6700):# ölçü uyumundan yaylı zemin
    E=max(n[0]+n[1] for n in L);t=0
    while t<E-.1:
        c=sorted({n[2] for n in L if t-.01<=n[0]<t+adim-.01 and lo<=n[2]<=hi})[:3]
        ekle('pd',[[t,adim,x,.7] for x in c],v);t+=adim
W={}
def d1(S,e,t,p):e('gt',S[1],.5,0,3);e('kb',bas(S[1]),.55);e('ke',ust(S[0]),.62);e('gt',[n for n in S[0] if n[2]<7000],.3,0,3)
W['satie_gym1']=('gymnopedie_1',d1,dict(bpm=66,ob=3))
def d2(S,e,t,p):e('pi',S[1],.46,0,3);e('pi',S[0],.36,0,0);e('fl',ust(S[0]),.56);e('kb',bas(S[1]),.45)
W['satie_gym3']=('gymnopedie_3',d2,dict(bpm=66,ob=3))
def d3(S,e,t,p):e('pi',S[1],.46,0,2);e('vc',ust(S[0]),.6);e('pi',S[0],.28);e('kb',bas(S[1],5400,3.9),.42)
W['satie_gno1']=('no_1',d3,dict(bpm=92,ob=4,dal=.05))
def d4(S,e,t,p):e('gt',S[1],.46,0,3);e('kl',ust(S[0]),.58);e('gt',S[0],.26);e('kb',bas(S[1],5400,2.9),.4)
W['satie_gno2']=('no_2',d4,dict(bpm=66,ob=6))
def d5(S,e,t,p):
    L=S[0];e('gt',L,.52,0,3);e('kb',bas(L,5400,2.9),.42)
    if t:e('ke',[n for n in ust(L) if n[1]>.3],.5)
W['romance']=('spanish-romance',d5,dict(tek=2,ob=3))
def d6(S,e,t,p):e('gt',S[0],.5,0,1);e('kb',bas(S[0],5300,2.9),.36)
W['recuerdos']=('recuerdos-a4',d6,dict(ob=3))
def d7(S,e,t,p):e('gt',S[0],.54,0,1);e('kb',bas(S[0],5300,1.9),.36)
W['capricho']=('capricho-arabe',d7,dict(ob=4))
def d8(S,e,t,p):
    e('gt',S[0],.54,0,1);e('kb',bas(S[0],5300,2.9),.36)
    if t:e('fl',ust(S[0]),.44)
W['adelita']=('adelita',d8,dict(tek=2,bpm=76,ob=3))
def d9(S,e,t,p):e('pi',S[0],.5);e('gt',S[1],.5,0,1.5);e('kb',bas(S[1],5400,1.4),.42)
W['elise']=('fur_Elise_WoO59',d9,dict(bpm=68,ob=1.5))
def d10(S,e,t,p):e('pi',S[0]+S[1],.44,0,2);zem(S[0],4,e,.5);e('vc',[n for n in ust(S[0]) if n[1]>.9 or n[2]>6800],.36,-1)
W['ayisigi1']=('moonlight1-a4',d10,dict(bpm=62,ob=4))
def d11(S,e,t,p):e('pi',S[0]+S[1],.4,0,.5);e('vc' if t==0 else 'ke',ust(S[0]),.5);e('kb',bas(S[1],5400,.9),.34)
W['patetik2']=('pathetique-2',d11,dict(bpm=38,ob=2))
def d12(S,e,t,p):e('pi',S[1],.38,0,1);e('pi',S[0],.5);e('kb',bas(S[1],5400,2.8),.42);e('fl',[n for n in ust(S[0]) if n[0]%96>=48],.34)
W['chopin_vals']=('w10-h-moll-cfi',d12,dict(bpm=138,ob=3))
def d13(S,e,t,p):e('pi',S[1],.36,0,0);e('vc',ust(S[0]),.62,-1 if 0 else 0);e('pi',S[0],.34);e('kb',bas(S[1],5600,3.9),.36)
W['chopin_mi']=('Chop-28-4',d13,dict(bpm=54,ob=4))
def d14(S,e,t,p):e('pi',S[0]+S[1],.44 if t==0 else .4,0,1);e('kb',bas(S[1],5400,2.8),.4);(e('ke',ust(S[0]),.5) if t else None)
W['brahms_vals']=('waltz-op39-15',d14,dict(tek=2,ob=3))
def d15(S,e,t,p):e('pi',S[1],.38,0,1.5);e('pi',S[0],.56);zem(S[1],6,e,.34)
W['field_noc']=('Field_Nocturne_5',d15,dict(bpm=66,ob=3))
def d16(S,e,t,p):
    a,b=(S[0],S[1]) if sum(n[2] for n in S[0])/len(S[0])>sum(n[2] for n in S[1])/len(S[1]) else (S[1],S[0]);e('gt',b,.5,0,1);e('fl',ust(a),.58);e('kb',bas(b,5400,1.9),.42);zem(b,4,e,.34)
W['faure_pavane']=('GF_pavane50',d16,dict(bpm=66,ob=4))
def d17(S,e,t,p):e('gt',S[1],.48,0,1);e('fl',S[0],.58);e('kb',bas(S[1],5300,1.9),.38)
W['faure_dolly']=('faure_dolly_berceuse',d17,dict(ob=2))
def d18(S,e,t,p):e('gt',S[1],.48,0,1.5);e('fl',S[0],.58);e('kb',bas(S[1],5300,1.4),.4)
W['bach_siciliano']=('bach_siciliano_bmv_1031',d18,dict(ob=3))
def d19(S,e,t,p):e('pi',S[0]+S[1],.46);e('kb',bas(S[1],5600,2.9),.32);(zem(S[1],3,e,.36) if t else None)
W['goldberg']=('bwv-988-aria',d19,dict(bpm=54,ob=3))
def d20(S,e,t,p):e('pi',S[1]+S[2],.4,0,2);e('ke',S[0],.58);e('kb',bas(S[2],5400,1.9),.34)
W['gounod_ave']=('AveMaria-PianoViolin-1',d20,dict(bpm=66,ob=4))
def d21(S,e,t,p):e('pi',S[0]+S[1],.44,0,1.5);e('kl',[n for n in ust(S[0]) if n[2]<8300],.3);e('kb',bas(S[1],5300,2.9),.36)
W['mendel_gondol']=('Lieder-ohne-Worte-Venetianisches-Gondellied-Op19-No6',d21,dict(bpm=66,ob=3))
def d22(S,e,t,p):e('pi',S[0]+S[1],.42,0,1);e('vc',[n for n in ust(S[0]) if n[1]>.2],.44,-1);e('kb',bas(S[1],5300,1.9),.34)
W['mendel_sarki']=('Lieder-ohne-Worte-Op19-No1',d22,dict(bpm=66,ob=4))
def d23(S,e,t,p):
    e('fl',S[0],.54);e('gt',S[2],.44,0,1);e('pi',S[3],.44);e('kb',bas(S[3],5400,.9),.42)
    for n in S[1]:p.vur('vur',.3+n[0]*60/76,'tefT',.13)
W['napoliten']=('dansenapolitaine',d23,dict(bpm=76,ob=2,dal=0))
def d24(S,e,t,p):
    e('gt',S[1],.46,0,1);e('gt',S[0],.4);e('kl' if t==0 else 'ke',ust(S[0]),.52);e('kb',bas(S[1],5600,1.9),.38)
W['eski_fransiz']=('16OldFrenchSong',d24,dict(tek=2,bpm=66,ob=2))
def d25(S,e,t,p):e('pi',S[0]+S[1],.46,0,0);e('kb',bas(S[1],5200,2.9),.44);e('kl',[n for n in ust(S[0]) if 192<=n[0]<384 and n[2]<8500],.3,0)
W['bethena']=('joplin_bethena',d25,dict(bpm=132,ob=3))
def d26(S,e,t,p):e('pi',S[0]+S[1],.46);e('kb',bas(S[1],5200,.9),.42);[p.vur('vur',.3+(i+.5)*60/66*1.0,'kudK',.0) for i in range(0)]
W['eugenia']=('eugenia',d26,dict(bpm=64,ob=2))
def d27(S,e,t,p):
    e('gt',S[1],.46,0,3);e('kb',bas(S[1],5300,2.9),.4);e(['gt','fl','ke'][t],S[0],[.58,.54,.52][t])
W['greensleeves']=('GreensleevesAcc',d27,dict(tek=3,bpm=128,ob=3))
def d28(S,e,t,p):e('gt',S[0]+S[1]+S[2],.5,0,3);e('kb',bas(S[1],5300,2.9),.36);(e('vc',ust(S[0]),.42,-1) if t else None)
W['sor_si']=('sorf_op35_no22',d28,dict(tek=2,bpm=96,ob=3))
if __name__=='__main__':
    sec=set(sys.argv[1:])
    # yerli parçalar yerli_yap.py içinde kurulur
    for i,(k,(f,dz,o)) in enumerate(W.items()):
        if not sec or k in sec:
            try:p=yabanci(k,f,dz,no=400+i,**o);print(k,round(p.son()),'sn',os.path.getsize(f'{CK}/{k}.json')//1024,'KB')
            except Exception as x:print('HATA',k,repr(x))
